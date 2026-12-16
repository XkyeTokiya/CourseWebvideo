import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import test from "node:test";

import {
  CAPTURE_DEVICE_SCALE_FACTOR,
  CAPTURE_HEIGHT,
  CAPTURE_WIDTH,
  CliError,
  DEFAULT_BASE_URL,
  DEFAULT_OVERVIEW_COLUMNS,
  DEFAULT_SETTLE_MS,
  DEFAULT_TIMEOUT_MS,
  derivePort,
  MAX_OVERVIEW_CELLS,
  parseCliArgs,
  parseSelection,
} from "../capture-final-steps/lib/cli.mjs";
import {
  discoverInventory,
  evaluateStringArray,
  extractBalanced,
  parseEntrySource,
  selectChapters,
  selectEpisodes,
  summarizePlans,
} from "../capture-final-steps/lib/inventory.mjs";
import {
  buildBatchSummary,
  buildSelfCheck,
  collectFailures,
  countEntryStatuses,
  ENTRY_FIELDS,
  isReusableEntry,
  mergeManifest,
  pendingEntry,
  successfulEntry,
} from "../capture-final-steps/lib/manifest.mjs";
import {
  batchSummaryPath,
  captureFileName,
  episodeCaptureDir,
  isOverviewFileName,
  overviewFileName,
  overviewLabel,
  planOverviewSheets,
  sanitizeFileSegment,
} from "../capture-final-steps/lib/naming.mjs";
import { parsePngSize, sha256, validateCapturePng } from "../capture-final-steps/lib/png.mjs";
import { buildDryRunReport, formatDryRunText, formatFailures, formatDuration } from "../capture-final-steps/lib/report.mjs";
import {
  DEFAULT_MAX_STABILIZE_ROUNDS,
  isFinishableAnimation,
  planStabilizeRound,
  selectFinishTargets,
  summarizeStabilization,
} from "../capture-final-steps/lib/stability.mjs";

const execFileAsync = promisify(execFile);
const playerRoot = path.resolve(import.meta.dirname, "../..");
const tool = path.join(playerRoot, "tools", "capture-final-steps.mjs");

async function write(file, content) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

/** A valid-enough PNG header: 8-byte signature + IHDR width/height. */
function makePng(width, height, totalBytes = 32) {
  const buffer = Buffer.alloc(Math.max(totalBytes, 24));
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(buffer, 0);
  buffer.writeUInt32BE(13, 8);
  buffer.write("IHDR", 12, "ascii");
  buffer.writeUInt32BE(width, 16);
  buffer.writeUInt32BE(height, 20);
  return buffer;
}

async function createFixturePlayerRoot() {
  const root = await mkdtemp(path.join(tmpdir(), "capture-final-steps-"));
  await write(path.join(root, "package.json"), `${JSON.stringify({ name: "webvideo-studio", private: true })}\n`);
  await write(path.join(root, "tools", "dev.mjs"), "// fixture\n");
  await write(path.join(root, "episodes", "episode-01", "project.json"), `${JSON.stringify({
    id: "episode-01",
    title: "Fixture One",
    status: "in-progress",
    theme: "fixture",
    progress: { completed: 3, total: 3, current: null },
    updatedAt: "2026-11-26",
  })}\n`);
  await write(path.join(root, "episodes", "episode-01", "src", "entry.tsx"), [
    'import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";',
    'import Cover from "./chapters/00-cover/Cover";',
    'import { narrations as coverNarrations } from "./chapters/00-cover/narrations";',
    'import Alpha from "./chapters/01-a001/Alpha";',
    'import { narrations as alphaNarrations } from "./chapters/01-a001/narrations";',
    'import Beta from "./chapters/02-a002/Beta";',
    'import { narrations as betaNarrations } from "./chapters/02-a002/narrations";',
    "",
    'export const id = "episode-01";',
    'export const title = "Fixture One";',
    "",
    "export const CHAPTERS: ChapterDef[] = [",
    '  { id: "cover", title: "封面", narrations: coverNarrations, stepDurationsMs: [15000], Component: Cover },',
    '  { id: "a001", title: "第一页", narrations: alphaNarrations, Component: Alpha },',
    '  { id: "a002", title: "第二页", narrations: betaNarrations, Component: Beta },',
    "];",
    "",
  ].join("\n"));
  await write(path.join(root, "episodes", "episode-01", "src", "chapters", "00-cover", "narrations.ts"), 'export const narrations = [""];\n');
  await write(path.join(root, "episodes", "episode-01", "src", "chapters", "01-a001", "narrations.ts"), 'export const narrations = ["a", "b"];\n');
  await write(path.join(root, "episodes", "episode-01", "src", "chapters", "02-a002", "narrations.ts"), 'export const narrations = ["c", "d", "e"];\n');

  await write(path.join(root, "episodes", "episode-02", "project.json"), `${JSON.stringify({
    id: "episode-02",
    title: "Fixture Two",
    status: "planned",
    theme: "fixture",
    progress: { completed: 0, total: 0, current: null },
    updatedAt: "2026-11-26",
  })}\n`);
  await write(path.join(root, "episodes", "episode-02", "src", "entry.tsx"), "export const CHAPTERS = [];\n");

  await write(path.join(root, "episodes", "episode-03", "project.json"), `${JSON.stringify({
    id: "episode-03",
    title: "Fixture Three",
    status: "ready",
    theme: "fixture",
    progress: { completed: 1, total: 1, current: null },
    updatedAt: "2026-11-26",
  })}\n`);

  await write(path.join(root, "episodes", "episode-04", "project.json"), "{ not json\n");
  await write(path.join(root, "episodes", "episode-04", "src", "entry.tsx"), "export const CHAPTERS = [];\n");

  await write(path.join(root, "episodes", "episode-design-reference", "project.json"), `${JSON.stringify({
    id: "episode-design-reference",
    title: "Reference",
    status: "ready",
    theme: "fixture",
    progress: { completed: 1, total: 1, current: null },
    updatedAt: "2026-11-26",
  })}\n`);
  await write(path.join(root, "episodes", "episode-design-reference", "src", "entry.tsx"), "export const CHAPTERS = [];\n");
  return root;
}

function withSelection(plans) {
  return plans.map((plan) => ({
    ...plan,
    selectedChapters: plan.chapters.filter((chapter) => chapter.selected),
  }));
}

// ─────────────────────────────── CLI ───────────────────────────────

test("cli parses documented defaults", () => {
  const options = parseCliArgs([], { now: new Date(2026, 10, 26) });
  assert.equal(options.baseUrl, DEFAULT_BASE_URL);
  assert.equal(options.date, "20261126");
  assert.equal(options.settleMs, DEFAULT_SETTLE_MS);
  assert.equal(options.timeoutMs, DEFAULT_TIMEOUT_MS);
  assert.equal(options.overviewColumns, DEFAULT_OVERVIEW_COLUMNS);
  assert.equal(options.concurrency, 1);
  assert.equal(options.dryRun, false);
  assert.deepEqual(options.episodes, { mode: "all", ids: [] });
});

test("cli parses lists, equals-form values and booleans", () => {
  const options = parseCliArgs([
    "--episodes", "episode-25,episode-06,episode-25",
    "--chapters=cover,a001",
    "--out=../.tmp/validation",
    "--date", "20261126",
    "--settle-ms", "750",
    "--timeout-ms", "30000",
    "--concurrency", "2",
    "--overview-columns", "3",
    "--force",
    "--dry-run",
    "--json",
  ]);
  assert.deepEqual(options.episodes, { mode: "list", ids: ["episode-25", "episode-06"] });
  assert.deepEqual(options.chapters, { mode: "list", ids: ["cover", "a001"] });
  assert.equal(options.settleMs, 750);
  assert.equal(options.timeoutMs, 30000);
  assert.equal(options.concurrency, 2);
  assert.equal(options.overviewColumns, 3);
  assert.equal(options.force, true);
  assert.equal(options.dryRun, true);
  assert.equal(options.json, true);
});

test("cli rejects invalid input", () => {
  assert.throws(() => parseCliArgs(["--nope"]), CliError);
  assert.throws(() => parseCliArgs(["--date", "2026-11-26"]), /YYYYMMDD/);
  assert.throws(() => parseCliArgs(["--settle-ms", "abc"]), /整数/);
  assert.throws(() => parseCliArgs(["--concurrency", "0"]), /1–4/);
  assert.throws(() => parseCliArgs(["--episodes", "episode-06,,episode-07"]), /空项/);
  assert.throws(() => parseSelection("Episode-06", "--episodes"), /格式不合法/);
});

test("cli help flag short-circuits validation", () => {
  const options = parseCliArgs(["--help"]);
  assert.equal(options.help, true);
});

test("cli derives the dev-server port from the base url", () => {
  assert.equal(derivePort("http://127.0.0.1:5199"), 5199);
  assert.equal(derivePort("http://127.0.0.1:5199/"), 5199);
  assert.equal(derivePort("https://example.test"), 443);
  assert.equal(derivePort("http://example.test"), 80);
  assert.throws(() => derivePort("ws://127.0.0.1:5199"), /http/);
});

// ───────────────────────────── inventory ─────────────────────────────

test("inventory parses CHAPTERS registration order and narration counts", async () => {
  const root = await createFixturePlayerRoot();
  try {
    const inventory = await discoverInventory(path.join(root, "episodes"));
    assert.equal(inventory.totals.episodes, 1);
    assert.equal(inventory.totals.chapters, 3);
    assert.equal(inventory.totals.steps, 6);
    // `episode-design-reference` is excluded by policy before the status check,
    // mirroring the Lead's baseline inventory (only planned/missing-entry show up).
    assert.deepEqual(
      inventory.excluded.map((item) => item.episode),
      ["episode-02", "episode-03", "episode-04"],
    );
    const plan = inventory.episodes[0];
    assert.deepEqual(plan.chapters.map((chapter) => chapter.id), ["cover", "a001", "a002"]);
    assert.deepEqual(plan.chapters.map((chapter) => chapter.totalSteps), [1, 2, 3]);
    assert.equal(plan.episodeDir, path.join(root, "episodes", "episode-01"));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("inventory filters episodes and chapters without losing runtime indexes", async () => {
  const root = await createFixturePlayerRoot();
  try {
    const inventory = await discoverInventory(path.join(root, "episodes"));
    const plans = withSelection(selectChapters(selectEpisodes(inventory, { mode: "all", ids: [] }), { mode: "list", ids: ["a002", "cover"] }));
    assert.equal(plans.length, 1);
    assert.deepEqual(plans[0].selectedChapters.map((chapter) => chapter.id), ["cover", "a002"]);
    assert.deepEqual(plans[0].selectedChapters.map((chapter) => chapter.index), [0, 2]);
    assert.deepEqual(summarizePlans(plans), { episodes: 1, chapters: 2, steps: 4 });
    assert.throws(
      () => selectEpisodes(inventory, { mode: "list", ids: ["episode-02"] }),
      /episode-02（planned 实例）/,
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("inventory helpers are quote aware and reject non-string narrations", () => {
  assert.equal(extractBalanced('x = ["a]", "b"];', 4), '["a]", "b"]');
  const parsed = parseEntrySource([
    'export const id = "episode-x";',
    'import { narrations as n } from "./chapters/00-cover/narrations";',
    "export const CHAPTERS: ChapterDef[] = [",
    '  { id: "cover", title: "A \\"quoted\\" title", narrations: n, Component: Cover },',
    "];",
  ].join("\n"));
  assert.equal(parsed.chapters.length, 1);
  assert.equal(parsed.chapters[0].title, 'A "quoted" title');
  assert.equal(parsed.chapters[0].index, 0);
  assert.throws(() => evaluateStringArray('export const narrations = [1, 2];'), /全部是字符串/);
});

// ───────────────────────────── naming ─────────────────────────────

test("capture file names use 1-based chapter and step numbers", () => {
  assert.equal(
    captureFileName({ chapterIndex: 4, chapterId: "dns-analogy-limits", stepNo: 5, totalSteps: 5 }),
    "05-dns-analogy-limits-step05of05.png",
  );
  assert.equal(
    captureFileName({ chapterIndex: 0, chapterId: "cover", stepNo: 1, totalSteps: 1 }),
    "01-cover-step01of01.png",
  );
  assert.equal(sanitizeFileSegment("a/b c"), "a-b-c");
});

test("paths and overview names follow the output contract", () => {
  assert.equal(
    episodeCaptureDir({ outDir: "/out", episode: "episode-06", date: "20261126" }),
    path.join("/out", "episode-06", "final-steps-20261126"),
  );
  assert.equal(
    batchSummaryPath({ outDir: "/out", date: "20261126" }),
    path.join("/out", "batch-check-20261126", "capture", "summary.json"),
  );
  assert.equal(overviewFileName(0, 1), "overview.jpg");
  assert.equal(overviewFileName(0, 3), "overview-1.jpg");
  assert.equal(overviewFileName(2, 3), "overview-3.jpg");
  assert.equal(isOverviewFileName("overview.jpg"), true);
  assert.equal(isOverviewFileName("overview-2.jpg"), true);
  assert.equal(isOverviewFileName("overview.png"), false);
  assert.equal(isOverviewFileName("13-from-code-to-info-step04of04.png"), false);
  const label = overviewLabel({
    episode: "episode-06",
    chapterIndex: 4,
    totalChapters: 13,
    chapterId: "dns-analogy-limits",
    chapterTitle: "类比到哪里为止",
    stepNo: 5,
    totalSteps: 5,
  });
  assert.equal(label.primary, "期 episode-06 · 章 05/13 dns-analogy-limits");
  assert.equal(label.secondary, "步 05/05 · 类比到哪里为止");
});

test("overview sheets cap at 4 rows / 8 cells and keep the 72-cell and height caps", () => {
  const sheets = planOverviewSheets({ cellCount: 100, columns: 2, rowHeight: 577 });
  assert.ok(sheets.every((sheet) => sheet.count <= MAX_OVERVIEW_CELLS));
  assert.ok(sheets.every((sheet) => sheet.rows <= 4));
  assert.deepEqual(sheets.map((sheet) => sheet.count), [8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 4]);
  assert.deepEqual(sheets.map((sheet) => sheet.start), [0, 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96]);
  assert.deepEqual(planOverviewSheets({ cellCount: 13, columns: 2, rowHeight: 577 }), [
    { start: 0, count: 8, rows: 4 },
    { start: 8, count: 5, rows: 3 },
  ]);
  assert.deepEqual(planOverviewSheets({ cellCount: 6, columns: 2, rowHeight: 577 }), [{ start: 0, count: 6, rows: 3 }]);
  assert.deepEqual(planOverviewSheets({ cellCount: 0, columns: 2, rowHeight: 577 }), []);
});

// ─────────────────────────────── PNG ───────────────────────────────

test("png helpers read IHDR dimensions and validate captures", () => {
  const valid = makePng(CAPTURE_WIDTH, CAPTURE_HEIGHT, 20000);
  assert.deepEqual(parsePngSize(valid), { width: CAPTURE_WIDTH, height: CAPTURE_HEIGHT });
  assert.deepEqual(validateCapturePng(valid), {
    ok: true,
    error: null,
    bytes: 20000,
    width: CAPTURE_WIDTH,
    height: CAPTURE_HEIGHT,
  });
  assert.equal(parsePngSize(Buffer.from("not a png")), null);
  assert.match(validateCapturePng(makePng(1280, 720, 20000)).error, /不是 1920×1080/);
  assert.match(validateCapturePng(makePng(CAPTURE_WIDTH, CAPTURE_HEIGHT, 2048)).error, /PNG 只有/);
  assert.equal(sha256(Buffer.from("abc")), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
});

// ──────────────────────────── stability ────────────────────────────

test("stability filters infinite and already finished animations", () => {
  assert.equal(isFinishableAnimation({ playState: "running", iterations: 1 }), true);
  assert.equal(isFinishableAnimation({ playState: "paused", iterations: 2 }), true);
  assert.equal(isFinishableAnimation({ playState: "finished", iterations: 1 }), false);
  assert.equal(isFinishableAnimation({ playState: "running", iterations: Infinity }), false);
  assert.equal(isFinishableAnimation({}), true);
  assert.deepEqual(
    selectFinishTargets([
      { playState: "running", iterations: 1 },
      { playState: "running", iterations: Infinity },
      { playState: "finished", iterations: 1 },
      { playState: "idle", iterations: 0 },
    ]),
    [0, 3],
  );
});

test("stabilize rounds stop on no work, no progress and the round limit", () => {
  assert.equal(DEFAULT_MAX_STABILIZE_ROUNDS, 5);
  assert.deepEqual(planStabilizeRound({ round: 0, finishedThisRound: 0, animations: [] }), {
    action: "stop",
    reason: "no-finite-animations",
    targets: [],
    nextRound: 0,
  });
  assert.equal(
    planStabilizeRound({ round: 0, finishedThisRound: 0, animations: [{ playState: "running", iterations: 1 }] }).reason,
    "no-progress",
  );
  const continuing = planStabilizeRound({ round: 0, finishedThisRound: 2, animations: [{ playState: "running", iterations: 1 }] });
  assert.equal(continuing.action, "continue");
  assert.equal(continuing.nextRound, 1);
  const limited = planStabilizeRound({
    round: DEFAULT_MAX_STABILIZE_ROUNDS,
    finishedThisRound: 1,
    animations: [{ playState: "running", iterations: 1 }],
  });
  assert.equal(limited.action, "stop");
  assert.equal(limited.reason, "round-limit");
});

test("stabilization summary clamps raw browser values", () => {
  assert.deepEqual(
    summarizeStabilization({ finishedAnimations: 3, remainingRunning: 2, rounds: 2, brokenImages: 0, pendingImages: 1, fontsStatus: "loaded" }),
    { finishedAnimations: 3, remainingRunning: 2, stabilizeRounds: 2, brokenImages: 0, pendingImages: 1 },
  );
  assert.deepEqual(summarizeStabilization({}), {
    finishedAnimations: 0,
    remainingRunning: 0,
    stabilizeRounds: 0,
    brokenImages: 0,
    pendingImages: 0,
  });
  assert.deepEqual(summarizeStabilization({ finishedAnimations: -4, remainingRunning: 1.9, rounds: Number.NaN }), {
    finishedAnimations: 0,
    remainingRunning: 1,
    stabilizeRounds: 0,
    brokenImages: 0,
    pendingImages: 0,
  });
});

// ───────────────────────────── manifest ─────────────────────────────

const fixturePlanChapters = [
  { index: 0, id: "cover", title: "封面", totalSteps: 1, selected: true },
  { index: 1, id: "a001", title: "第一页", totalSteps: 2, selected: true },
  { index: 2, id: "a002", title: "第二页", totalSteps: 3, selected: true },
];

function fixturePlan() {
  return {
    episode: "episode-01",
    chapters: fixturePlanChapters,
    totalChapters: 3,
    totalSteps: 6,
  };
}

test("manifest entries expose the documented fields and 1-based step numbers", () => {
  const sample = pendingEntry({ episode: "episode-01", chapter: fixturePlanChapters[1] });
  for (const field of ENTRY_FIELDS) assert.ok(field in sample, `missing ${field}`);
  assert.equal(sample.stepNo, 2);
  assert.equal(sample.stepIndex, 1);
  assert.equal(sample.totalSteps, 2);
  assert.equal(sample.status, "pending");
  assert.equal(sample.file, "02-a001-step02of02.png");
});

test("successful manifest entries record stabilization fields", () => {
  const chapter = fixturePlanChapters[0];
  const entry = successfulEntry({
    episode: "episode-01",
    chapter,
    file: "01-cover-step01of01.png",
    width: 1920,
    height: 1080,
    bytes: 20000,
    sha256: "d".repeat(64),
    capturedAt: "2026-11-26T00:00:00.000Z",
    stability: { finishedAnimations: 4, remainingRunning: 1, stabilizeRounds: 2 },
  });
  assert.equal(entry.finishedAnimations, 4);
  assert.equal(entry.remainingRunning, 1);
  assert.equal(entry.stabilizeRounds, 2);
  for (const field of ENTRY_FIELDS) assert.ok(field in entry, `missing ${field}`);
  const withoutStability = successfulEntry({
    episode: "episode-01",
    chapter,
    file: "01-cover-step01of01.png",
    width: 1920,
    height: 1080,
    bytes: 20000,
    sha256: "d".repeat(64),
    capturedAt: "2026-11-26T00:00:00.000Z",
  });
  assert.equal("finishedAnimations" in withoutStability, false);
});

test("manifest merge keeps untouched chapters and drops stale ones", () => {
  const plan = fixturePlan();
  const cover = successfulEntry({
    episode: "episode-01",
    chapter: plan.chapters[0],
    file: "01-cover-step01of01.png",
    width: 1920,
    height: 1080,
    bytes: 20000,
    sha256: "a".repeat(64),
    capturedAt: "2026-11-26T00:00:00.000Z",
  });
  const stale = { ...cover, chapterIndex: 3, chapterId: "gone", file: "04-gone-step01of01.png" };
  const merged = mergeManifest({
    existing: { entries: [cover, stale] },
    episode: "episode-01",
    plan,
    results: [cover],
    date: "20261126",
    baseUrl: "http://127.0.0.1:5199",
  });
  assert.deepEqual(merged.entries.map((entry) => entry.chapterId), ["cover", "a001", "a002"]);
  assert.equal(merged.entries[0].status, "ok");
  assert.equal(merged.entries[1].status, "pending");
  assert.equal(merged.selectedChapters, 3);
  assert.equal(merged.viewport.deviceScaleFactor, CAPTURE_DEVICE_SCALE_FACTOR);
});

test("manifest reuse requires a matching, non-trivial file on disk", () => {
  const entry = {
    status: "ok",
    file: "01-cover-step01of01.png",
    width: CAPTURE_WIDTH,
    height: CAPTURE_HEIGHT,
    bytes: 20000,
    sha256: "b".repeat(64),
  };
  assert.equal(isReusableEntry(entry, { exists: true, width: 1920, height: 1080, bytes: 20000, sha256: "b".repeat(64) }), true);
  assert.equal(isReusableEntry(entry, { exists: false }), false);
  assert.equal(isReusableEntry({ ...entry, status: "error" }, { exists: true, width: 1920, height: 1080, bytes: 20000 }), false);
  assert.equal(isReusableEntry(entry, { exists: true, width: 1280, height: 720, bytes: 20000 }), false);
  assert.equal(isReusableEntry(entry, { exists: true, width: 1920, height: 1080, bytes: 1024 }), false);
  assert.equal(isReusableEntry(entry, { exists: true, width: 1920, height: 1080, bytes: 20000, sha256: "c".repeat(64) }), false);
});

test("batch summary aggregates counts, failures and self-check problems", () => {
  const plan = fixturePlan();
  const okEntry = successfulEntry({
    episode: "episode-01",
    chapter: plan.chapters[0],
    file: "01-cover-step01of01.png",
    width: 1920,
    height: 1080,
    bytes: 20000,
    sha256: "a".repeat(64),
    capturedAt: "2026-11-26T00:00:00.000Z",
    skipped: true,
  });
  const errorEntry = {
    ...pendingEntry({ episode: "episode-01", chapter: plan.chapters[1] }),
    status: "error",
    error: "定位失败：超时",
  };
  const manifest = {
    episode: "episode-01",
    selectedChapters: 3,
    totalChapters: 3,
    entries: [okEntry, errorEntry, pendingEntry({ episode: "episode-01", chapter: plan.chapters[2] })],
  };
  assert.deepEqual(countEntryStatuses(manifest.entries), { ok: 1, error: 1, pending: 1, skipped: 1 });
  assert.deepEqual(collectFailures(manifest), [{
    episode: "episode-01",
    chapterIndex: 1,
    chapterId: "a001",
    stepNo: 2,
    status: "error",
    error: "定位失败：超时",
  }]);
  const summary = buildBatchSummary({
    date: "20261126",
    baseUrl: "http://127.0.0.1:5199",
    startedAt: "2026-11-26T00:00:00.000Z",
    finishedAt: "2026-11-26T00:01:00.000Z",
    episodes: [{ episode: "episode-01", status: "error", manifest, durationMs: 60000 }],
    overviews: ["overview.jpg"],
  });
  assert.equal(summary.totals.episodes, 1);
  assert.equal(summary.totals.chapters, 3);
  assert.equal(summary.totals.skipped, 1);
  assert.equal(summary.durationMs, 60000);
  assert.equal(summary.failures.length, 1);

  const selfCheck = buildSelfCheck({
    episodes: [{ episode: "episode-01", manifest }],
    overviewCount: 1,
    chapterPlanCount: 3,
    screenshotPlanCount: 3,
  });
  assert.equal(selfCheck.ok, false);
  assert.ok(selfCheck.problems.some((problem) => problem.includes("1 张截图状态为 error")));
});

// ─────────────────────────────── report ───────────────────────────────

test("dry-run report mirrors the baseline inventory shape", () => {
  const plans = withSelection([{
    episode: "episode-06",
    status: "ready",
    theme: "active-identification-note",
    chapters: fixturePlanChapters,
    totalChapters: 3,
    totalSteps: 6,
    selectedChapters: null,
    selectedSteps: 6,
  }]);
  const report = buildDryRunReport(plans);
  assert.deepEqual(report.totals, { episodes: 1, chapters: 3, steps: 6, screenshots: 3 });
  const text = formatDryRunText(report);
  assert.match(text, /合计：1 期 \/ 3 章 \/ 6 步/);
  assert.match(text, /预计截图：3 张（每章末步 1 张）/);
  assert.match(text, /\[1, 2, 3\]/);
  assert.match(formatFailures([]), /（无）/);
  assert.match(formatFailures([{ episode: "episode-06", chapterIndex: 4, chapterId: "a001", stepNo: 2, error: "超时" }]), /episode-06 章 5 a001 步 2：超时/);
  assert.equal(formatDuration(65000), "1m05s");
  assert.equal(formatDuration(9000), "9s");
});

// ───────────────────────────── CLI end-to-end ─────────────────────────────

test("CLI --help exits zero", async () => {
  const result = await execFileAsync(process.execPath, [tool, "--help"], { cwd: playerRoot });
  assert.match(result.stdout, /用法：/);
  assert.match(result.stdout, /--dry-run/);
  assert.match(result.stdout, /finish 到终态/);
  assert.equal(result.stderr, "");
});

test("CLI --dry-run against a fixture player root reports planned counts", async () => {
  const root = await createFixturePlayerRoot();
  try {
    const result = await execFileAsync(process.execPath, [
      tool,
      "--player-root", root,
      "--dry-run",
      "--json",
      "--date", "20261126",
      "--out", path.join(root, "out"),
    ], { cwd: playerRoot });
    const payload = JSON.parse(result.stdout);
    assert.deepEqual(payload.totals, { episodes: 1, chapters: 3, steps: 6, screenshots: 3 });
    assert.deepEqual(payload.rows[0].chapterSteps, [1, 2, 3]);
    assert.equal(payload.excluded.length, 3);
    assert.equal(result.stderr, "");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI dry-run output matches the batch baseline when run on the repository", async () => {
  // Baseline verified against the tracked episode inventory on 2026-12-16.
  // When production content changes, review the chapter and step counts before updating this assertion.
  const result = await execFileAsync(process.execPath, [tool, "--dry-run", "--json", "--date", "20261126"], { cwd: playerRoot });
  const payload = JSON.parse(result.stdout);
  assert.deepEqual(payload.totals, { episodes: 51, chapters: 626, steps: 1895, screenshots: 626 });
});
