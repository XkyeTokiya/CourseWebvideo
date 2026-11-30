// Per-episode capture: navigate /play/<id>, walk every chapter to its final
// step through the real progress bar, assert the runtime state, then capture
// the stage as a 1920×1080 PNG.
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { CAPTURE_HEIGHT, CAPTURE_WIDTH } from "./cli.mjs";
import { delay, withTimeout } from "./cdp.mjs";
import {
  countEntryStatuses,
  failedEntry,
  isReusableEntry,
  mergeManifest,
  successfulEntry,
} from "./manifest.mjs";
import { captureFileName, errorCaptureFileName, episodeCaptureDir } from "./naming.mjs";
import { parsePngSize, sha256, validateCapturePng } from "./png.mjs";
import { summarizeStabilization } from "./stability.mjs";

const PLAYER_VIEW = "player";

// ───────────────────────────── in-page scripts ─────────────────────────────
// These functions are serialized with Function#toString, so they may only
// reference browser globals.

function pageReadiness() {
  return {
    readyState: document.readyState,
    view: document.documentElement.dataset.webvideoView ?? null,
    hasStageFrame: Boolean(document.querySelector(".stage-frame")),
    hasScene: Boolean(document.querySelector(".stage-frame .scene")),
    chapterCount: document.querySelectorAll(".pb-chapter").length,
    routeError: document.querySelector(".route-error")?.textContent?.trim() ?? null,
    routeLoading: Boolean(document.querySelector(".route-loading")),
    viteOverlay: Boolean(document.querySelector("vite-error-overlay")),
  };
}

function pageInstallCaptureCss() {
  const id = "__capture-final-steps-css";
  const css = [
    "html, body, #root { margin: 0 !important; padding: 0 !important; width: 1920px !important; height: 1080px !important; overflow: hidden !important; }",
    ".app-shell { position: fixed !important; inset: 0 !important; display: block !important; }",
    ".stage-fitter { position: absolute !important; top: 0 !important; left: 0 !important; width: 1920px !important; height: 1080px !important; }",
    ".stage-frame { position: absolute !important; top: 0 !important; left: 0 !important; transform: scale(1) !important; box-shadow: none !important; }",
    ".pb-hover, .at-hover, .auto-gate, .exit-player { display: none !important; }",
  ].join("\n");
  let style = document.getElementById(id);
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    document.head.appendChild(style);
  }
  style.textContent = css;
  return true;
}

function pageAssertGeometry() {
  const frame = document.querySelector(".stage-frame");
  if (!frame) return { ok: false, error: "缺少 .stage-frame" };
  const rect = frame.getBoundingClientRect();
  const tolerance = 0.5;
  const frameOk = Math.abs(rect.x) <= tolerance
    && Math.abs(rect.y) <= tolerance
    && Math.abs(rect.width - 1920) <= tolerance
    && Math.abs(rect.height - 1080) <= tolerance;
  const viewport = {
    width: window.innerWidth,
    height: window.innerHeight,
    devicePixelRatio: window.devicePixelRatio,
  };
  const viewportOk = viewport.width === 1920 && viewport.height === 1080 && viewport.devicePixelRatio === 1;
  const chromeSelectors = [".pb-hover", ".at-hover", ".auto-gate", ".exit-player"];
  const chrome = chromeSelectors.map((selector) => {
    const element = document.querySelector(selector);
    if (!element) return { selector, present: false, hidden: true };
    const style = getComputedStyle(element);
    const hidden = style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0;
    return { selector, present: true, hidden };
  });
  const stage = frame;
  const outside = [];
  for (const element of document.body.querySelectorAll("*")) {
    if (element === stage || stage.contains(element) || element.contains(stage)) continue;
    const style = getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) continue;
    if (style.position !== "fixed" && style.position !== "absolute") continue;
    const box = element.getBoundingClientRect();
    if (box.width <= 0 || box.height <= 0) continue;
    if (box.left < 1920 && box.right > 0 && box.top < 1080 && box.bottom > 0) {
      outside.push({
        tag: element.tagName,
        className: String(element.className || "").slice(0, 120),
        box: { x: box.x, y: box.y, width: box.width, height: box.height },
      });
    }
  }
  return {
    ok: frameOk && viewportOk && chrome.every((item) => item.hidden) && outside.length === 0,
    frameRect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
    viewport,
    chrome,
    outside,
  };
}

function pageReadInitialCursor() {
  const entries = [];
  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i);
    entries.push({ key, value: localStorage.getItem(key) });
  }
  let cursor = null;
  for (const entry of entries) {
    try {
      const parsed = JSON.parse(entry.value);
      if (parsed && Number.isInteger(parsed.chapter) && Number.isInteger(parsed.step)) cursor = parsed;
    } catch {
      /* non-cursor storage entries are ignored */
    }
  }
  return { count: entries.length, keys: entries.map((entry) => entry.key), cursor };
}

function pageClickChapter(index) {
  const buttons = Array.from(document.querySelectorAll(".pb-chapter"));
  const button = buttons[index];
  if (!button) return { ok: false, error: `没有第 ${index + 1} 个 .pb-chapter（共 ${buttons.length} 个）` };
  button.click();
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve({ ok: true, chapterCount: buttons.length })));
  });
}

function pageClickLastPip() {
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const pips = Array.from(document.querySelectorAll(".pb-chapter.pb-active .pb-pips .pb-pip"));
      if (pips.length === 0) {
        resolve({ ok: false, error: "当前激活章没有 .pb-pips .pb-pip" });
        return;
      }
      pips[pips.length - 1].click();
      requestAnimationFrame(() => requestAnimationFrame(() => resolve({ ok: true, pipCount: pips.length })));
    }));
  });
}

function pageCursorState() {
  const chapters = Array.from(document.querySelectorAll(".pb-chapter"));
  const activeIndex = chapters.findIndex((chapter) => chapter.classList.contains("pb-active"));
  const active = activeIndex >= 0 ? chapters[activeIndex] : null;
  const pips = active ? Array.from(active.querySelectorAll(".pb-pips .pb-pip")) : [];
  return {
    chapterCount: chapters.length,
    activeIndex,
    pipCount: pips.length,
    pipsOn: pips.filter((pip) => pip.classList.contains("pb-pip-on")).length,
  };
}

function pageStabilize() {
  const timeout = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const nextFrames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  // Finite CSS animations/transitions may reveal content after a long
  // transition-delay (3.5–23 s), so instead of waiting we finish them to their
  // terminal state. Keep in sync with lib/stability.mjs.
  const isFinishableAnimation = (animation) => {
    if (!animation) return false;
    let playState = "";
    try {
      playState = animation.playState;
    } catch {
      return false;
    }
    if (playState === "finished") return false;
    try {
      const timing = animation.effect?.getTiming?.();
      return timing?.iterations !== Infinity;
    } catch {
      return false;
    }
  };
  return (async () => {
    if (document.fonts?.ready) {
      try {
        await Promise.race([document.fonts.ready, timeout(8000)]);
      } catch {
        /* fonts may fail to load off-network; layout still settles */
      }
    }
    const stage = document.querySelector(".stage-frame");
    const images = stage ? Array.from(stage.querySelectorAll("img")) : [];
    const pending = images.filter((img) => !(img.complete && img.naturalWidth > 0));
    if (pending.length > 0) {
      await Promise.race([
        Promise.all(pending.map((img) => new Promise((resolve) => {
          const done = () => {
            img.removeEventListener("load", done);
            img.removeEventListener("error", done);
            resolve();
          };
          img.addEventListener("load", done);
          img.addEventListener("error", done);
        }))),
        timeout(8000),
      ]);
    }
    const brokenImages = images.filter((img) => !img.complete || img.naturalWidth === 0).length;

    // Push finite animations to their end state; finishing can schedule new
    // animations, so scan again (bounded rounds to stay deterministic).
    const maxRounds = 5;
    let finishedAnimations = 0;
    let rounds = 0;
    while (rounds < maxRounds) {
      let animations = [];
      try {
        animations = (stage?.getAnimations?.({ subtree: true }) ?? []).filter(isFinishableAnimation);
      } catch {
        animations = [];
      }
      if (animations.length === 0) break;
      let finishedThisRound = 0;
      for (const animation of animations) {
        try {
          animation.finish();
          finishedThisRound += 1;
        } catch {
          /* e.g. zero playback rate: leave it to settle-ms */
        }
      }
      if (finishedThisRound === 0) break;
      finishedAnimations += finishedThisRound;
      rounds += 1;
      await nextFrames();
    }

    let remainingRunning = 0;
    try {
      remainingRunning = (stage?.getAnimations?.({ subtree: true }) ?? []).filter((animation) => {
        if (animation.playState !== "running") return false;
        try {
          return animation.effect?.getTiming?.()?.iterations === Infinity;
        } catch {
          return false;
        }
      }).length;
    } catch {
      remainingRunning = 0;
    }
    await nextFrames();
    return {
      brokenImages,
      pendingImages: pending.length,
      finishedAnimations,
      remainingRunning,
      rounds,
      fontsStatus: document.fonts?.status ?? null,
    };
  })();
}

// ─────────────────────────────── helpers ───────────────────────────────

class ErrorLog {
  constructor() {
    this.items = [];
  }

  add(item) {
    this.items.push({ ...item, at: new Date().toISOString() });
  }

  from(index) {
    return this.items.slice(index);
  }
}

function formatException(params) {
  const details = params?.exceptionDetails ?? {};
  const exception = details.exception ?? {};
  const text = exception.description ?? exception.value ?? details.text ?? "未知异常";
  return String(text).split("\n").slice(0, 3).join(" | ");
}

function formatConsole(params) {
  const args = (params?.args ?? [])
    .map((arg) => arg.value ?? arg.description ?? arg.unserializableValue ?? "")
    .filter((value) => value !== "");
  return args.join(" ") || "console.error";
}

function summarizeErrors(errors) {
  return errors
    .map((error) => `[${error.kind}] ${String(error.message).replace(/\s+/g, " ").slice(0, 300)}`)
    .join("；");
}

function describeGeometry(geometry) {
  if (!geometry) return "无结果";
  const parts = [];
  if (geometry.frameRect) {
    const { x, y, width, height } = geometry.frameRect;
    parts.push(`stage=${x.toFixed(1)},${y.toFixed(1)},${width.toFixed(1)},${height.toFixed(1)}`);
  }
  if (geometry.viewport) {
    parts.push(`viewport=${geometry.viewport.width}×${geometry.viewport.height}@${geometry.viewport.devicePixelRatio}`);
  }
  if (geometry.chrome) {
    const visible = geometry.chrome.filter((item) => !item.hidden).map((item) => item.selector);
    if (visible.length > 0) parts.push(`未隐藏=${visible.join(",")}`);
  }
  if (geometry.outside?.length) parts.push(`舞台外可见元素=${JSON.stringify(geometry.outside.slice(0, 5))}`);
  return parts.join(" ");
}

async function evaluateSafe(session, fn, arg, options = {}) {
  let lastError = null;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      return await session.evaluate(fn, arg, options);
    } catch (error) {
      lastError = error;
      const message = String(error?.message ?? error);
      if (!/Execution context|Cannot find context|Target closed|Inspector.targetCrashed|detached/i.test(message)) throw error;
      await delay(150);
    }
  }
  throw lastError;
}

async function waitForPageReady({ session, isCrashed, timeoutMs }) {
  const startedAt = Date.now();
  let last = null;
  while (Date.now() - startedAt < timeoutMs) {
    if (isCrashed()) return { ok: false, error: "目标页在加载期崩溃" };
    try {
      last = await evaluateSafe(session, pageReadiness, undefined, { timeoutMs: 10000 });
    } catch (error) {
      last = { error: String(error?.message ?? error) };
      await delay(100);
      continue;
    }
    if (last?.viteOverlay) return { ok: false, error: "Vite 编译错误浮层出现（模块报错）" };
    if (last?.routeError) return { ok: false, error: `路由错误：${last.routeError}` };
    if (
      last?.readyState === "complete"
      && last?.view === PLAYER_VIEW
      && last?.hasStageFrame
      && last?.hasScene
      && last?.chapterCount > 0
      && !last?.routeLoading
    ) {
      return { ok: true, state: last };
    }
    await delay(100);
  }
  return { ok: false, error: `页面未就绪（${timeoutMs}ms）：${JSON.stringify(last)}` };
}

async function waitForCursor(session, expected, timeoutMs) {
  const startedAt = Date.now();
  let last = null;
  while (Date.now() - startedAt < timeoutMs) {
    last = await evaluateSafe(session, pageCursorState, undefined, { timeoutMs: 10000 });
    if (
      last
      && last.activeIndex === expected.chapterIndex
      && last.pipCount === expected.pipCount
      && last.pipsOn === expected.pipsOn
    ) {
      return last;
    }
    await delay(50);
  }
  throw new Error(`等待进度条状态超时：期望章 ${expected.chapterIndex + 1}（pip ${expected.pipsOn}/${expected.pipCount}），实际 ${JSON.stringify(last)}`);
}

async function takePngScreenshot(session) {
  const result = await session.send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    captureBeyondViewport: false,
    clip: { x: 0, y: 0, width: CAPTURE_WIDTH, height: CAPTURE_HEIGHT, scale: 1 },
  }, { timeoutMs: 30000 });
  if (typeof result?.data !== "string" || result.data.length === 0) {
    throw new Error("Page.captureScreenshot 返回空数据");
  }
  return Buffer.from(result.data, "base64");
}

async function writeJsonAtomic(filePath, value) {
  const temporary = `${filePath}.tmp-${process.pid}`;
  await writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, "utf8");
  await rename(temporary, filePath);
}

async function readJsonIfExists(filePath) {
  try {
    return JSON.parse(await readFile(filePath, "utf8"));
  } catch {
    return null;
  }
}

async function probeExistingFile(filePath) {
  try {
    const buffer = await readFile(filePath);
    const size = parsePngSize(buffer);
    return {
      exists: true,
      bytes: buffer.length,
      width: size?.width ?? null,
      height: size?.height ?? null,
      sha256: sha256(buffer),
    };
  } catch {
    return { exists: false };
  }
}

async function saveErrorScreenshot({ session, dir, logger }) {
  const fileName = errorCaptureFileName();
  const filePath = path.join(dir, fileName);
  const existing = await probeExistingFile(filePath);
  if (existing.exists) {
    await logger.info(`保留已有 P0 错误截图：${filePath}`);
    return fileName;
  }
  try {
    const result = await session.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false,
    }, { timeoutMs: 20000 });
    if (typeof result?.data === "string" && result.data.length > 0) {
      await writeFile(filePath, Buffer.from(result.data, "base64"));
      await logger.error(`已保存 P0 错误截图：${filePath}`);
      return fileName;
    }
  } catch (error) {
    await logger.error(`P0 错误截图失败：${error.message}`);
  }
  return null;
}

// ─────────────────────────── chapter + episode ───────────────────────────

async function captureChapter({ session, plan, chapter, options, dir, logger, errorLog, isCrashed }) {
  const startedAt = Date.now();
  const errorStart = errorLog.items.length;
  const fileName = captureFileName({
    chapterIndex: chapter.index,
    chapterId: chapter.id,
    stepNo: chapter.totalSteps,
    totalSteps: chapter.totalSteps,
  });
  const filePath = path.join(dir, fileName);
  const bookkeeping = {
    episode: plan.episode,
    chapter,
  };
  let buffer = null;
  let failure = null;
  let stabilityInfo = null;

  try {
    await withTimeout(async () => {
      if (isCrashed()) throw new Error("目标页已崩溃");
      const clickChapter = await evaluateSafe(session, pageClickChapter, chapter.index);
      if (!clickChapter?.ok) throw new Error(clickChapter?.error ?? "点击 .pb-chapter 失败");
      await waitForCursor(session, {
        chapterIndex: chapter.index,
        pipCount: chapter.totalSteps,
        pipsOn: 1,
      }, options.timeoutMs);

      const clickPip = await evaluateSafe(session, pageClickLastPip);
      if (!clickPip?.ok) throw new Error(clickPip?.error ?? "点击最后一个 .pb-pip 失败");
      await waitForCursor(session, {
        chapterIndex: chapter.index,
        pipCount: chapter.totalSteps,
        pipsOn: chapter.totalSteps,
      }, options.timeoutMs);

      const stability = summarizeStabilization(await evaluateSafe(session, pageStabilize, undefined, { timeoutMs: options.timeoutMs }));
      stabilityInfo = stability;
      if (stability.brokenImages > 0) {
        throw new Error(`舞台内有 ${stability.brokenImages} 张图片未加载完成`);
      }
      if (options.settleMs > 0) await delay(options.settleMs);

      const geometry = await evaluateSafe(session, pageAssertGeometry, undefined, { timeoutMs: 10000 });
      if (!geometry?.ok) throw new Error(`裁切校验失败：${describeGeometry(geometry)}`);
    }, options.timeoutMs, `章 ${chapter.id} 最终步定位/稳定等待超时`);
    buffer = await takePngScreenshot(session);
  } catch (error) {
    failure = String(error?.message ?? error);
    try {
      buffer = await takePngScreenshot(session);
    } catch {
      buffer = null;
    }
  }

  const durationMs = Date.now() - startedAt;
  if (!buffer) {
    const entry = failedEntry({
      ...bookkeeping,
      error: failure ?? "截图失败",
      durationMs,
    });
    await logger.error(`${plan.episode} 章 ${chapter.index + 1} ${chapter.id}：${entry.error}`);
    return entry;
  }

  const validation = validateCapturePng(buffer);
  const digest = sha256(buffer);
  if (validation.ok) await writeFile(filePath, buffer);

  const runtimeErrors = errorLog.from(errorStart);
  const exceptions = runtimeErrors.filter((error) => error.kind === "exception");
  const consoleErrors = runtimeErrors.filter((error) => error.kind === "console").map((error) => error.message);
  let entry;
  if (failure) {
    entry = failedEntry({
      ...bookkeeping,
      file: validation.ok ? fileName : null,
      width: validation.width,
      height: validation.height,
      bytes: validation.bytes,
      sha256: validation.ok ? digest : null,
      error: `${failure}${validation.ok ? `（已保存失败状态截图 ${fileName}）` : ""}`,
      capturedAt: new Date().toISOString(),
      durationMs,
    });
  } else if (!validation.ok) {
    entry = failedEntry({
      ...bookkeeping,
      file: null,
      width: validation.width,
      height: validation.height,
      bytes: validation.bytes,
      error: `截图自检失败：${validation.error}`,
      durationMs,
    });
  } else if (exceptions.length > 0) {
    entry = failedEntry({
      ...bookkeeping,
      file: fileName,
      width: validation.width,
      height: validation.height,
      bytes: validation.bytes,
      sha256: digest,
      error: `页面异常：${summarizeErrors(exceptions)}`,
      capturedAt: new Date().toISOString(),
      durationMs,
    });
  } else {
    entry = successfulEntry({
      ...bookkeeping,
      file: fileName,
      width: validation.width,
      height: validation.height,
      bytes: validation.bytes,
      sha256: digest,
      capturedAt: new Date().toISOString(),
      durationMs,
      consoleErrors,
      stability: stabilityInfo,
    });
  }

  if (entry.status === "error") await logger.error(`${plan.episode} 章 ${chapter.index + 1} ${chapter.id}：${entry.error}`);
  return entry;
}

/**
 * Capture one episode. Returns a result object; never throws for chapter-level
 * problems so a single bad chapter cannot abort the batch.
 */
export async function captureEpisode({ browser, baseUrl, plan, options, outDir, logger }) {
  const startedAt = Date.now();
  const dir = episodeCaptureDir({ outDir, episode: plan.episode, date: options.date });
  await mkdir(dir, { recursive: true });
  const manifestPath = path.join(dir, "manifest.json");
  const existing = await readJsonIfExists(manifestPath);

  const results = [];
  const errorLog = new ErrorLog();
  let loadError = null;
  let errorScreenshot = null;
  let crashed = false;
  let contextId = null;
  let session = null;
  let targetId = null;
  let manifest = mergeManifest({
    existing,
    episode: plan.episode,
    plan,
    results,
    date: options.date,
    baseUrl,
  });

  try {
    contextId = await browser.createContext();
    const opened = await browser.openPage(contextId);
    session = opened.session;
    targetId = opened.targetId;
    session.on("Runtime.exceptionThrown", (params) => {
      errorLog.add({ kind: "exception", message: formatException(params) });
    });
    session.on("Runtime.consoleAPICalled", (params) => {
      if (params.type === "error") errorLog.add({ kind: "console", message: formatConsole(params) });
    });
    session.on("Inspector.targetCrashed", () => {
      crashed = true;
    });
    session.on("Page.javascriptDialogOpening", () => {
      session.send("Page.handleJavaScriptDialog", { accept: true }).catch(() => null);
    });

    await session.send("Page.enable");
    await session.send("Runtime.enable");
    try {
      await session.send("Inspector.enable");
    } catch {
      /* Inspector domain is optional */
    }
    await session.send("Emulation.setDeviceMetricsOverride", {
      width: CAPTURE_WIDTH,
      height: CAPTURE_HEIGHT,
      deviceScaleFactor: 1,
      mobile: false,
      screenWidth: CAPTURE_WIDTH,
      screenHeight: CAPTURE_HEIGHT,
    });
    await session.send("Storage.clearDataForOrigin", {
      origin: new URL(baseUrl).origin,
      storageTypes: "local_storage",
    }).catch(() => null);

    const playUrl = new URL(`/play/${plan.episode}`, baseUrl).href;
    const navigation = await session.send("Page.navigate", { url: playUrl }, { timeoutMs: options.timeoutMs });
    if (navigation?.errorText) throw new Error(`页面导航失败：${navigation.errorText}`);

    const ready = await waitForPageReady({
      session,
      isCrashed: () => crashed,
      timeoutMs: options.timeoutMs,
    });

    if (!ready.ok) {
      loadError = ready.error;
      errorScreenshot = await saveErrorScreenshot({ session, dir, logger });
    } else if (errorLog.items.length > 0) {
      loadError = `页面加载期错误：${summarizeErrors(errorLog.items)}`;
      errorScreenshot = await saveErrorScreenshot({ session, dir, logger });
    } else if (crashed) {
      loadError = "页面在加载期崩溃";
      errorScreenshot = await saveErrorScreenshot({ session, dir, logger });
    } else {
      await session.evaluate(pageInstallCaptureCss);
      const geometry = await session.evaluate(pageAssertGeometry);
      if (!geometry?.ok) {
        loadError = `裁切环境校验失败：${describeGeometry(geometry)}`;
        errorScreenshot = await saveErrorScreenshot({ session, dir, logger });
      } else {
        const storage = await session.evaluate(pageReadInitialCursor);
        if (storage?.cursor && (storage.cursor.chapter !== 0 || storage.cursor.step !== 0)) {
          loadError = `localStorage 未重置：${JSON.stringify(storage.cursor)}`;
          errorScreenshot = await saveErrorScreenshot({ session, dir, logger });
        }
      }
    }

    if (!loadError) {
      const existingByIndex = new Map((existing?.entries ?? []).map((entry) => [entry.chapterIndex, entry]));
      for (const chapter of plan.selectedChapters) {
        if (crashed) break;
        if (!options.force) {
          const previous = existingByIndex.get(chapter.index);
          if (previous && previous.chapterId === chapter.id && previous.totalSteps === chapter.totalSteps) {
            const probe = await probeExistingFile(path.join(dir, previous.file));
            if (isReusableEntry(previous, probe)) {
              results.push({ ...previous, skipped: true, status: "ok", error: null });
              manifest = mergeManifest({
                existing: manifest,
                episode: plan.episode,
                plan,
                results,
                date: options.date,
                baseUrl,
              });
              continue;
            }
          }
        }
        const entry = await captureChapter({
          session,
          plan,
          chapter,
          options,
          dir,
          logger,
          errorLog,
          isCrashed: () => crashed,
        });
        results.push(entry);
        manifest = mergeManifest({
          existing: manifest,
          episode: plan.episode,
          plan,
          results,
          date: options.date,
          baseUrl,
        });
        await writeJsonAtomic(manifestPath, manifest);
      }
      if (crashed) loadError = "页面在采集中崩溃";
    }
  } catch (error) {
    loadError = loadError ?? `采集异常：${String(error?.message ?? error)}`;
  } finally {
    if (session) {
      try {
        await browser.closePage(session, targetId);
      } catch {
        /* ignore */
      }
    }
    if (contextId) await browser.disposeContext(contextId);
  }

  manifest = mergeManifest({
    existing: manifest,
    episode: plan.episode,
    plan,
    results,
    date: options.date,
    baseUrl,
  });
  manifest.loadError = loadError ?? null;
  if (errorScreenshot) manifest.errorScreenshot = errorScreenshot;
  await writeJsonAtomic(manifestPath, manifest);
  const counts = countEntryStatuses(manifest.entries);

  return {
    episode: plan.episode,
    status: loadError ? "error" : "ok",
    plan,
    manifest,
    manifestPath,
    dir,
    durationMs: Date.now() - startedAt,
    counts,
    loadError,
  };
}

export { writeJsonAtomic, readJsonIfExists };
