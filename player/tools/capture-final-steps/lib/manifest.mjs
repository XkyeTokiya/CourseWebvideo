// Manifest / summary assembly for capture-final-steps.
//
// A per-episode manifest holds one entry per runtime chapter (including
// entries that were not part of this run, so partial re-runs keep the rest).
import {
  CAPTURE_DEVICE_SCALE_FACTOR,
  CAPTURE_HEIGHT,
  CAPTURE_WIDTH,
  MIN_PNG_BYTES,
} from "./cli.mjs";
import { captureFileName } from "./naming.mjs";

export const ENTRY_FIELDS = [
  "episode",
  "chapterIndex",
  "chapterId",
  "chapterTitle",
  "stepIndex",
  "stepNo",
  "totalSteps",
  "file",
  "width",
  "height",
  "bytes",
  "sha256",
  "status",
  "error",
  "capturedAt",
];

export function pendingEntry({ episode, chapter }) {
  return {
    episode,
    chapterIndex: chapter.index,
    chapterId: chapter.id,
    chapterTitle: chapter.title,
    stepIndex: chapter.totalSteps - 1,
    stepNo: chapter.totalSteps,
    totalSteps: chapter.totalSteps,
    file: captureFileName({
      chapterIndex: chapter.index,
      chapterId: chapter.id,
      stepNo: chapter.totalSteps,
      totalSteps: chapter.totalSteps,
    }),
    width: null,
    height: null,
    bytes: null,
    sha256: null,
    status: "pending",
    error: null,
    capturedAt: null,
    skipped: false,
  };
}

export function successfulEntry({ episode, chapter, file, width, height, bytes, sha256, capturedAt, skipped = false, durationMs = null, consoleErrors = [], stability = null }) {
  return {
    ...pendingEntry({ episode, chapter }),
    file,
    width,
    height,
    bytes,
    sha256,
    status: "ok",
    error: null,
    capturedAt,
    skipped,
    ...(durationMs === null ? {} : { durationMs }),
    ...(consoleErrors.length > 0 ? { consoleErrors } : {}),
    ...(stability
      ? {
          finishedAnimations: stability.finishedAnimations ?? 0,
          remainingRunning: stability.remainingRunning ?? 0,
          stabilizeRounds: stability.stabilizeRounds ?? 0,
        }
      : {}),
  };
}

export function failedEntry({ episode, chapter, file = null, width = null, height = null, bytes = null, sha256 = null, error, capturedAt = null, durationMs = null }) {
  return {
    ...pendingEntry({ episode, chapter }),
    file,
    width,
    height,
    bytes,
    sha256,
    status: "error",
    error: String(error ?? "未知错误"),
    capturedAt,
    skipped: false,
    ...(durationMs === null ? {} : { durationMs }),
  };
}

/**
 * Merge freshly captured chapter entries into an existing manifest.
 *
 * Entries are keyed by runtime chapterIndex; stale entries whose chapter id no
 * longer matches the current registration are dropped. Chapters not touched by
 * this run keep their previous entry when it is still structurally valid.
 */
export function mergeManifest({ existing = null, episode, plan, results, date, baseUrl }) {
  const previous = new Map();
  for (const entry of existing?.entries ?? []) {
    if (entry && Number.isInteger(entry.chapterIndex)) previous.set(entry.chapterIndex, entry);
  }
  const fresh = new Map();
  for (const result of results) fresh.set(result.chapterIndex, result);

  const entries = plan.chapters.map((chapter) => {
    const captured = fresh.get(chapter.index);
    if (captured) return captured;
    const kept = previous.get(chapter.index);
    if (kept && kept.chapterId === chapter.id && kept.totalSteps === chapter.totalSteps) return kept;
    return pendingEntry({ episode, chapter });
  });

  return {
    episode,
    date,
    baseUrl,
    viewport: {
      width: CAPTURE_WIDTH,
      height: CAPTURE_HEIGHT,
      deviceScaleFactor: CAPTURE_DEVICE_SCALE_FACTOR,
    },
    totalChapters: plan.totalChapters,
    totalSteps: plan.totalSteps,
    selectedChapters: plan.chapters.filter((chapter) => chapter.selected).length,
    updatedAt: new Date().toISOString(),
    entries,
  };
}

/** Reuse an existing OK entry when the file on disk still matches it. */
export function isReusableEntry(entry, probe) {
  if (!entry || entry.status !== "ok" || !entry.file) return false;
  if (!probe || !probe.exists) return false;
  const width = probe.width ?? entry.width;
  const height = probe.height ?? entry.height;
  const bytes = probe.bytes ?? entry.bytes;
  if (width !== CAPTURE_WIDTH || height !== CAPTURE_HEIGHT) return false;
  if (typeof bytes !== "number" || bytes <= MIN_PNG_BYTES) return false;
  if (typeof entry.sha256 === "string" && typeof probe.sha256 === "string" && entry.sha256 !== probe.sha256) return false;
  return true;
}

export function countEntryStatuses(entries) {
  const counts = { ok: 0, error: 0, pending: 0, skipped: 0 };
  for (const entry of entries) {
    if (entry.status === "ok") counts.ok += 1;
    else if (entry.status === "error") counts.error += 1;
    else counts.pending += 1;
    if (entry.skipped) counts.skipped += 1;
  }
  return counts;
}

export function collectFailures(manifest) {
  const failures = [];
  if (manifest.loadError) {
    failures.push({
      episode: manifest.episode,
      chapterIndex: null,
      chapterId: null,
      stepNo: null,
      status: "error",
      error: manifest.loadError,
    });
  }
  for (const entry of manifest.entries ?? []) {
    if (entry.status === "error") {
      failures.push({
        episode: manifest.episode,
        chapterIndex: entry.chapterIndex,
        chapterId: entry.chapterId,
        stepNo: entry.stepNo,
        status: entry.status,
        error: entry.error,
      });
    }
  }
  return failures;
}

/**
 * Aggregate every per-episode manifest into the batch summary written to
 * <out>/batch-check-<date>/capture/summary.json.
 */
export function buildBatchSummary({ date, baseUrl, startedAt, finishedAt, episodes, overviews = [], selfCheck = null, devServer = null }) {
  const totals = {
    episodes: episodes.length,
    chapters: 0,
    screenshots: 0,
    ok: 0,
    error: 0,
    pending: 0,
    skipped: 0,
    loadErrors: 0,
    overviews: overviews.length,
  };
  const failures = [];
  const episodeSummaries = [];
  for (const item of episodes) {
    const manifest = item.manifest;
    const counts = countEntryStatuses(manifest?.entries ?? []);
    const expected = manifest?.selectedChapters ?? 0;
    totals.chapters += expected;
    totals.screenshots += manifest?.entries?.length ?? 0;
    totals.ok += counts.ok;
    totals.error += counts.error;
    totals.pending += counts.pending;
    totals.skipped += counts.skipped;
    if (manifest?.loadError) totals.loadErrors += 1;
    failures.push(...collectFailures(manifest ?? {}));
    episodeSummaries.push({
      episode: item.episode,
      status: item.status,
      loadError: manifest?.loadError ?? null,
      totalChapters: manifest?.totalChapters ?? null,
      selectedChapters: manifest?.selectedChapters ?? null,
      counts,
      durationMs: item.durationMs ?? null,
      manifestDir: item.manifestDir ?? null,
      overviewFiles: item.overviewFiles ?? [],
    });
  }
  return {
    generatedAt: new Date().toISOString(),
    date,
    baseUrl,
    viewport: {
      width: CAPTURE_WIDTH,
      height: CAPTURE_HEIGHT,
      deviceScaleFactor: CAPTURE_DEVICE_SCALE_FACTOR,
    },
    startedAt,
    finishedAt,
    durationMs: finishedAt ? new Date(finishedAt).getTime() - new Date(startedAt).getTime() : null,
    totals,
    failures,
    selfCheck,
    devServer,
    episodes: episodeSummaries,
  };
}

/** Human-readable self-check across the whole batch. */
export function buildSelfCheck({ episodes, overviewCount, chapterPlanCount, screenshotPlanCount }) {
  const problems = [];
  let screenshotFiles = 0;
  let ok = 0;
  let error = 0;
  let oversized = 0;
  const dimensions = new Map();
  for (const item of episodes) {
    for (const entry of item.manifest?.entries ?? []) {
      if (entry.file && entry.status !== "pending") {
        screenshotFiles += 1;
        if (entry.status === "ok") ok += 1;
        if (entry.status === "error") error += 1;
        if (entry.width !== null || entry.height !== null) {
          const key = `${entry.width}×${entry.height}`;
          dimensions.set(key, (dimensions.get(key) ?? 0) + 1);
        }
        if (typeof entry.bytes === "number" && entry.bytes <= MIN_PNG_BYTES) oversized += 1;
      }
    }
  }
  if (chapterPlanCount !== null && screenshotFiles !== chapterPlanCount) {
    problems.push(`截图数 ${screenshotFiles} ≠ 清单章节数 ${chapterPlanCount}`);
  }
  if (screenshotPlanCount !== null && screenshotPlanCount !== screenshotFiles && error === 0) {
    problems.push(`截图数 ${screenshotFiles} ≠ 计划张数 ${screenshotPlanCount}`);
  }
  for (const [dimension, count] of dimensions) {
    if (dimension !== `${CAPTURE_WIDTH}×${CAPTURE_HEIGHT}`) {
      problems.push(`出现非 ${CAPTURE_WIDTH}×${CAPTURE_HEIGHT} 截图 ${count} 张（${dimension}）`);
    }
  }
  if (dimensions.size === 0) problems.push("没有可用截图尺寸记录");
  if (oversized > 0) problems.push(`${oversized} 张 PNG ≤ ${MIN_PNG_BYTES} 字节`);
  if (overviewCount === 0 && screenshotFiles > 0) problems.push("未生成 overview.jpg");
  if (error > 0) problems.push(`${error} 张截图状态为 error`);
  return {
    ok: problems.length === 0,
    problems,
    screenshotFiles,
    okCount: ok,
    errorCount: error,
    dimensions: Object.fromEntries(dimensions),
    overviewCount,
  };
}
