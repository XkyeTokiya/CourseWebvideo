// Overview contact sheets: after all screenshots are collected, compose each
// episode's captures into labelled JPEG sheets with chromium (no image deps).
import { createServer } from "node:http";
import { readFile, readdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { isOverviewFileName, overviewFileName, overviewLabel, planOverviewSheets } from "./naming.mjs";
import { isJpeg } from "./png.mjs";

const SHEET_WIDTH = 1920;
const PAGE_PADDING = 20;
const COLUMN_GAP = 16;
const LABEL_HEIGHT = 56;
const MAX_PAGE_HEIGHT = 12000;
const MIN_JPEG_BYTES = 10 * 1024;
// Readability cap: at most 4 rows (2 columns × 4 rows = 8 cells) per sheet.
const OVERVIEW_MAX_ROWS = 4;

async function removeStaleOverviewFiles(dir) {
  let names = [];
  try {
    names = await readdir(dir);
  } catch {
    return;
  }
  for (const name of names) {
    if (!isOverviewFileName(name)) continue;
    try {
      await unlink(path.join(dir, name));
    } catch {
      /* ignore */
    }
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));
}

export function overviewCellGeometry(columns = 2) {
  const cellWidth = (SHEET_WIDTH - PAGE_PADDING * 2 - COLUMN_GAP * (columns - 1)) / columns;
  const imageHeight = cellWidth * 1080 / 1920;
  return {
    cellWidth,
    imageHeight,
    rowHeight: Math.round(imageHeight + LABEL_HEIGHT),
  };
}

const SHEET_CSS = `
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #0b0f14; }
body { width: ${SHEET_WIDTH}px; overflow: hidden; }
main { padding: ${PAGE_PADDING}px; display: grid; column-gap: ${COLUMN_GAP}px; row-gap: ${COLUMN_GAP}px; }
figure { margin: 0; background: #111820; border: 1px solid #22303c; border-radius: 6px; overflow: hidden; }
figure img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: contain; background: #05080b; }
figcaption { padding: 7px 10px 9px; display: flex; flex-direction: column; gap: 2px; height: ${LABEL_HEIGHT}px; }
figcaption .k { font: 600 19px/1.3 "IBM Plex Mono", "Noto Sans SC", "Noto Sans CJK SC", ui-monospace, monospace; color: #eaf2f8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
figcaption .s { font: 400 16px/1.3 "IBM Plex Mono", "Noto Sans SC", "Noto Sans CJK SC", ui-monospace, monospace; color: #9fb2c2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
`;

export function renderOverviewSheetHtml({ episode, date, cells, columns, sheetIndex, sheetCount }) {
  const figures = cells.map((cell) => {
    const label = overviewLabel({
      episode,
      chapterIndex: cell.chapterIndex,
      totalChapters: cell.totalChapters,
      chapterId: cell.chapterId,
      chapterTitle: cell.chapterTitle,
      stepNo: cell.stepNo,
      totalSteps: cell.totalSteps,
    });
    return [
      "<figure>",
      `<img src="/shot/${encodeURIComponent(cell.file)}" alt="${escapeHtml(label.primary)}">`,
      `<figcaption><span class="k">${escapeHtml(label.primary)}</span><span class="s">${escapeHtml(label.secondary)}</span></figcaption>`,
      "</figure>",
    ].join("");
  }).join("\n");
  return [
    "<!doctype html><html lang=\"zh-CN\"><head><meta charset=\"utf-8\">",
    `<title>${escapeHtml(episode)} 末态总览 ${sheetIndex + 1}/${sheetCount} · ${escapeHtml(date)}</title>`,
    `<style>${SHEET_CSS}</style></head><body>`,
    `<main style="grid-template-columns: repeat(${columns}, 1fr)">`,
    figures,
    "</main></body></html>",
  ].join("\n");
}

function startStaticServer({ html, dir }) {
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url ?? "/", "http://127.0.0.1");
      if (url.pathname === "/sheet.html") {
        response.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
        response.end(html);
        return;
      }
      if (url.pathname.startsWith("/shot/")) {
        const name = decodeURIComponent(url.pathname.slice("/shot/".length));
        if (!name || name.includes("/") || name.includes("\\") || name.includes("..")) {
          response.writeHead(400);
          response.end();
          return;
        }
        const data = await readFile(path.join(dir, name));
        response.writeHead(200, { "content-type": "image/png", "cache-control": "no-store" });
        response.end(data);
        return;
      }
      response.writeHead(404);
      response.end();
    } catch {
      response.writeHead(500);
      response.end();
    }
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolve({
        origin: `http://127.0.0.1:${address.port}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

function pageSheetReady() {
  const timeout = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  return (async () => {
    if (document.fonts?.ready) {
      try {
        await Promise.race([document.fonts.ready, timeout(8000)]);
      } catch {
        /* labels fall back to system fonts */
      }
    }
    const images = Array.from(document.images);
    await Promise.all(images.map((image) => (image.complete ? null : new Promise((resolve) => {
      image.addEventListener("load", resolve, { once: true });
      image.addEventListener("error", resolve, { once: true });
    }))));
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return {
      brokenImages: images.filter((image) => !image.complete || image.naturalWidth === 0).length,
      imageCount: images.length,
      contentHeight: Math.ceil(document.documentElement.scrollHeight),
      contentWidth: Math.ceil(document.documentElement.scrollWidth),
    };
  })();
}

async function captureSheetJpeg(session, contentHeight) {
  const height = Math.min(contentHeight, 16000);
  const primary = await session.send("Page.captureScreenshot", {
    format: "jpeg",
    quality: 86,
    fromSurface: true,
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: SHEET_WIDTH, height, scale: 1 },
  }, { timeoutMs: 120000 });
  if (typeof primary?.data === "string" && primary.data.length > 0) {
    return Buffer.from(primary.data, "base64");
  }
  throw new Error("overview 截图返回空数据");
}

/**
 * Compose overview JPEGs for one captured episode. Returns the written file
 * names (relative to the episode capture dir). Never throws for a single sheet:
 * failures are reported through the returned `failures` array.
 */
export async function composeEpisodeOverviews({ browser, result, options, logger }) {
  const dir = result.dir;
  const entries = (result.manifest?.entries ?? []).filter((entry) => entry.file && entry.status !== "pending");
  const usable = [];
  for (const entry of entries) {
    try {
      const info = await stat(path.join(dir, entry.file));
      if (info.isFile() && info.size > 1024) usable.push({ ...entry, totalChapters: result.plan.totalChapters });
    } catch {
      /* missing file: skip cell */
    }
  }
  const output = { files: [], failures: [] };
  if (usable.length === 0) return output;

  const columns = options.overviewColumns;
  const { rowHeight } = overviewCellGeometry(columns);
  const sheets = planOverviewSheets({
    cellCount: usable.length,
    columns,
    rowHeight,
    maxRows: OVERVIEW_MAX_ROWS,
    maxPageHeight: MAX_PAGE_HEIGHT,
  });
  // Re-runs may have produced differently-paginated sheets: drop stale ones.
  await removeStaleOverviewFiles(dir);
  let contextId = null;
  let page = null;
  try {
    contextId = await browser.createContext();
    page = await browser.openPage(contextId);
    const { session } = page;
    await session.send("Page.enable");
    await session.send("Runtime.enable");
    await session.send("Emulation.setDeviceMetricsOverride", {
      width: SHEET_WIDTH,
      height: 1080,
      deviceScaleFactor: 1,
      mobile: false,
    });

    for (let index = 0; index < sheets.length; index += 1) {
      const sheet = sheets[index];
      const cells = usable.slice(sheet.start, sheet.start + sheet.count);
      const html = renderOverviewSheetHtml({
        episode: result.episode,
        date: options.date,
        cells,
        columns,
        sheetIndex: index,
        sheetCount: sheets.length,
      });
      const fileName = overviewFileName(index, sheets.length);
      const server = await startStaticServer({ html, dir });
      try {
        await session.send("Page.navigate", { url: `${server.origin}/sheet.html?i=${index}` }, { timeoutMs: options.timeoutMs });
        const meta = await session.evaluate(pageSheetReady, undefined, { timeoutMs: options.timeoutMs });
        if (meta?.brokenImages > 0) throw new Error(`${meta.brokenImages}/${meta.imageCount} 张原图无法载入拼图`);
        if (!meta?.contentHeight) throw new Error("拼图页面高度为 0");
        const buffer = await captureSheetJpeg(session, meta.contentHeight);
        if (!isJpeg(buffer) || buffer.length <= MIN_JPEG_BYTES) {
          throw new Error(`overview JPEG 无效（${buffer.length} 字节）`);
        }
        await writeFile(path.join(dir, fileName), buffer);
        output.files.push(fileName);
        await logger.info(`${result.episode} 拼图 ${fileName}（${cells.length} 格，第 ${index + 1}/${sheets.length} 张，${buffer.length} 字节）`);
      } catch (error) {
        output.failures.push({ episode: result.episode, file: fileName, error: String(error?.message ?? error) });
        await logger.error(`${result.episode} 拼图 ${fileName} 失败：${error?.message ?? error}`);
      } finally {
        await server.close();
      }
    }
  } catch (error) {
    output.failures.push({ episode: result.episode, file: null, error: `拼图环境失败：${String(error?.message ?? error)}` });
    await logger.error(`${result.episode} 拼图失败：${error?.message ?? error}`);
  } finally {
    if (page) {
      try {
        await browser.closePage(page.session, page.targetId);
      } catch {
        /* ignore */
      }
    }
    if (contextId) await browser.disposeContext(contextId);
  }
  return output;
}
