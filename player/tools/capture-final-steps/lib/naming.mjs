// Deterministic output paths and capture/overview file names.
import path from "node:path";
import { MAX_OVERVIEW_CELLS } from "./cli.mjs";

export function pad(value, width = 2) {
  return String(value).padStart(width, "0");
}

export function sanitizeFileSegment(value) {
  const cleaned = String(value ?? "")
    .trim()
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || "unnamed";
}

/** `03-04-dns-analogy-limits-step05of05.png` — 1-based chapter order and step number. */
export function captureFileName({ chapterIndex, chapterId, stepNo, totalSteps }) {
  return [
    pad(chapterIndex + 1),
    sanitizeFileSegment(chapterId),
    `step${pad(stepNo)}of${pad(totalSteps)}`,
  ].join("-").concat(".png");
}

export function errorCaptureFileName() {
  return "error-loading.png";
}

/**
 * Single sheet keeps `overview.jpg`; split sheets become `overview-1.jpg`,
 * `overview-2.jpg`, … (Lead request: cap each sheet at 4 rows / 8 cells).
 */
export function overviewFileName(sheetIndex, sheetCount) {
  if (sheetCount <= 1) return "overview.jpg";
  return `overview-${sheetIndex + 1}.jpg`;
}

/** True for any overview sheet name this tool owns (used to clean stale sheets). */
export function isOverviewFileName(name) {
  return /^overview(?:-\d+)?\.jpg$/.test(String(name));
}

export function episodeCaptureDir({ outDir, episode, date }) {
  return path.join(outDir, episode, `final-steps-${date}`);
}

export function episodeManifestPath({ outDir, episode, date }) {
  return path.join(episodeCaptureDir({ outDir, episode, date }), "manifest.json");
}

export function batchCaptureDir({ outDir, date }) {
  return path.join(outDir, `batch-check-${date}`, "capture");
}

export function batchSummaryPath({ outDir, date }) {
  return path.join(batchCaptureDir({ outDir, date }), "summary.json");
}

/**
 * Split overview cells into JPEG sheets.
 *
 * Limits: at most MAX_OVERVIEW_CELLS cells per sheet (hard requirement) and a
 * maximum pixel height so chromium can screenshot the whole sheet without
 * hitting texture limits. Cells are laid out left-to-right, top-to-bottom.
 */
export function planOverviewSheets({
  cellCount,
  columns = 2,
  rowHeight,
  maxRows = 4,
  maxCellsPerSheet = MAX_OVERVIEW_CELLS,
  maxPageHeight = 12000,
  pagePadding = 20,
  rowGap = 16,
}) {
  if (!Number.isInteger(cellCount) || cellCount < 0) {
    throw new Error(`cellCount 必须是非负整数：${cellCount}`);
  }
  if (!Number.isInteger(columns) || columns < 1 || columns > 4) {
    throw new Error(`columns 必须在 1–4：${columns}`);
  }
  if (!Number.isFinite(rowHeight) || rowHeight <= 0) throw new Error(`rowHeight 非法：${rowHeight}`);
  if (cellCount === 0) return [];

  const rowsForHeight = Math.max(
    1,
    Math.floor((maxPageHeight - pagePadding * 2 + rowGap) / (rowHeight + rowGap)),
  );
  const maxCells = Math.max(
    columns,
    Math.min(maxCellsPerSheet, maxRows * columns, rowsForHeight * columns),
  );
  const sheets = [];
  for (let start = 0; start < cellCount; start += maxCells) {
    const cells = Math.min(maxCells, cellCount - start);
    sheets.push({ start, count: cells, rows: Math.ceil(cells / columns) });
  }
  return sheets;
}

/** Overview label lines: 期/章/步 with readable chapter title. */
export function overviewLabel({ episode, chapterIndex, totalChapters, chapterId, chapterTitle, stepNo, totalSteps }) {
  return {
    primary: `期 ${episode} · 章 ${pad(chapterIndex + 1)}/${pad(totalChapters)} ${chapterId}`,
    secondary: `步 ${pad(stepNo)}/${pad(totalSteps)}${chapterTitle ? ` · ${chapterTitle}` : ""}`,
  };
}
