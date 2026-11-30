// Reporting helpers: dry-run table, failure lists and the run logger.
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

function stamp(now = new Date()) {
  const pad = (value, width = 2) => String(value).padStart(width, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

/** Pure: turn selected plans into the --dry-run report payload. */
export function buildDryRunReport(plans) {
  const rows = plans.map((plan) => ({
    episode: plan.episode,
    status: plan.status,
    theme: plan.theme,
    chapterCount: plan.selectedChapters.length,
    totalChapters: plan.totalChapters,
    steps: plan.selectedSteps,
    chapterSteps: plan.chapters.filter((chapter) => chapter.selected).map((chapter) => chapter.totalSteps),
    chapterIds: plan.selectedChapters.map((chapter) => chapter.id),
  }));
  return {
    totals: {
      // One final-step screenshot per registered chapter, so screenshots
      // equal chapter count; `steps` keeps the full baseline step total.
      episodes: rows.length,
      chapters: rows.reduce((sum, row) => sum + row.chapterCount, 0),
      steps: rows.reduce((sum, row) => sum + row.steps, 0),
      screenshots: rows.reduce((sum, row) => sum + row.chapterCount, 0),
    },
    rows,
  };
}

/** Pure: human-readable dry-run text (one row per episode, like inventory.md). */
export function formatDryRunText(report) {
  const lines = [];
  lines.push(`期-章-步清单（预计 ${report.totals.screenshots} 张截图）`);
  lines.push("");
  for (const row of report.rows) {
    const chapterSuffix = row.chapterCount === row.totalChapters ? "" : ` / 全部 ${row.totalChapters}`;
    lines.push(
      `${row.episode}  ${row.status}  ${row.chapterCount} 章${chapterSuffix} / ${row.steps} 步   [${row.chapterSteps.join(", ")}]`,
    );
  }
  lines.push("");
  lines.push(
    `合计：${report.totals.episodes} 期 / ${report.totals.chapters} 章 / ${report.totals.steps} 步`,
  );
  lines.push(
    `预计截图：${report.totals.screenshots} 张（每章末步 1 张）`,
  );
  return lines.join("\n");
}

/** Pure: failure list text for the end of a run. */
export function formatFailures(failures) {
  const lines = [`失败清单（${failures.length}）：`];
  if (failures.length === 0) {
    lines.push("  （无）");
    return lines.join("\n");
  }
  for (const failure of failures) {
    const where = failure.chapterId
      ? `${failure.episode} 章 ${failure.chapterIndex + 1} ${failure.chapterId}${failure.stepNo ? ` 步 ${failure.stepNo}` : ""}`
      : failure.episode;
    lines.push(`  - ${where}：${String(failure.error ?? "未知错误").replace(/\s+/g, " ").slice(0, 400)}`);
  }
  return lines.join("\n");
}

/** Pure: summary line for a single episode. */
export function formatEpisodeSummary({ episode, counts, durationMs }) {
  const seconds = durationMs === null || durationMs === undefined ? "?" : (durationMs / 1000).toFixed(1);
  const skipped = counts.skipped > 0 ? `，跳过 ${counts.skipped}` : "";
  return `${episode}: ok ${counts.ok}，error ${counts.error}${skipped}（${seconds}s）`;
}

export function formatDuration(durationMs) {
  if (typeof durationMs !== "number" || !Number.isFinite(durationMs)) return "?";
  const total = Math.round(durationMs / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return minutes > 0 ? `${minutes}m${String(seconds).padStart(2, "0")}s` : `${seconds}s`;
}

/** Run logger: timestamped lines to stdout (or stderr with --json) and a log file. */
export function createLogger({ json = false, logFile = null, now = () => new Date() } = {}) {
  const stream = json ? process.stderr : process.stdout;
  let initialized = false;
  async function initialize() {
    if (initialized) return;
    initialized = true;
    if (logFile) await mkdir(path.dirname(logFile), { recursive: true });
  }

  async function write(level, message) {
    await initialize();
    const line = `[${stamp(now())}] ${level} ${message}`;
    stream.write(`${line}\n`);
    if (logFile) {
      try {
        await appendFile(logFile, `${line}\n`, "utf8");
      } catch {
        /* logging must never fail the run */
      }
    }
  }

  return {
    logFile,
    info: (message) => write("INFO", message),
    warn: (message) => write("WARN", message),
    error: (message) => write("ERROR", message),
    flush: () => initialize(),
  };
}
