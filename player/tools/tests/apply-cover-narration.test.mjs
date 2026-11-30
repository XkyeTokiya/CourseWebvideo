import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import test from "node:test";
import {
  applyCoverNarration,
  checkCoverNarration,
  CoverNarrationError,
} from "../cover-narration.mjs";

const execFileAsync = promisify(execFile);
const playerRoot = path.resolve(import.meta.dirname, "../..");
const cli = path.join(playerRoot, "tools", "apply-cover-narration.mjs");
const episodeId = "episode-test";
const coveredText = "工厂里早就有了控制系统，为什么还要提出工业互联网？这一期从单点信息化的局限讲起。";

const ENTRY_FIXTURE = `import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import { narrations as alphaNarrations } from "./chapters/01-a001/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "cover",
    title: "封面",
    narrations: coverNarrations,
    stepDurationsMs: [15000],
    Component: Cover,
  },
  {
    id: "a001",
    title: "第一页",
    narrations: alphaNarrations,
    stepDurationsMs: [5000],
    Component: Alpha,
  },
];
`;

const SHELL_OUTLINE = `# Video Outline

> **编译状态**：in-progress

## 0. cover — 封面（1 silent step · fixed 15s）

<!-- CHAPTER:A001:BEGIN tx=pending -->
## 1. a001 — 测试（1 steps · ~10s）
<!-- CHAPTER:A001:END -->
`;

async function fixture({ coverInput, outline = "shell", narrationsSource, entrySource } = {}) {
  const root = await mkdtemp(path.join(tmpdir(), "cover-apply-"));
  const episodeDir = path.join(root, "episodes", episodeId);
  const inputsDir = path.join(episodeDir, "inputs");
  const chapterDir = path.join(episodeDir, "src", "chapters", "00-cover");
  await mkdir(inputsDir, { recursive: true });
  await mkdir(chapterDir, { recursive: true });
  await cp(path.join(playerRoot, "templates", "episode"), path.join(root, "templates", "episode"), { recursive: true });
  await writeFile(path.join(episodeDir, "project.json"), `${JSON.stringify({ id: episodeId, status: "in-progress" })}\n`);
  await writeFile(path.join(episodeDir, "src", "entry.tsx"), entrySource ?? ENTRY_FIXTURE);
  await writeFile(
    path.join(chapterDir, "narrations.ts"),
    narrationsSource ?? await readFile(path.join(playerRoot, "templates", "episode", "src", "chapters", "00-cover", "narrations.ts"), "utf8"),
  );
  if (outline === "shell") await writeFile(path.join(episodeDir, "outline.md"), SHELL_OUTLINE);
  if (outline === "template") {
    await cp(path.join(playerRoot, "templates", "episode", "outline.md"), path.join(episodeDir, "outline.md"));
  }
  if (coverInput !== undefined) await writeFile(path.join(inputsDir, "approved-cover-narration.txt"), coverInput);
  const files = {
    entry: path.join(episodeDir, "src", "entry.tsx"),
    narrations: path.join(chapterDir, "narrations.ts"),
    outline: path.join(episodeDir, "outline.md"),
  };
  const snapshot = async () => ({
    entry: await readFile(files.entry, "utf8"),
    narrations: await readFile(files.narrations, "utf8"),
    outline: await readFile(files.outline, "utf8"),
  });
  return { root, episodeDir, inputsDir, files, snapshot, cleanup: () => rm(root, { recursive: true, force: true }) };
}

async function expectCoverError(action, code) {
  await assert.rejects(action, (error) => error instanceof CoverNarrationError && error.detail.code === code);
}

function expectedHeading(targetSeconds) {
  return `## 0. cover — 封面（1 step · ~${targetSeconds}s）`;
}

test("apply writes narrations.ts, outline cover heading and entry without stepDurationsMs", async (t) => {
  const ctx = await fixture({ coverInput: `${coveredText}\n` });
  t.after(ctx.cleanup);
  const result = await applyCoverNarration({ root: ctx.root, episodeId });
  assert.equal(result.status, "applied");
  assert.deepEqual(result.changed.sort(), ["outline.md", "src/chapters/00-cover/narrations.ts", "src/entry.tsx"]);
  assert.equal(result.timing.char_equivalent > 0, true);
  const target = result.timing.target_seconds;
  const narrations = await readFile(ctx.files.narrations, "utf8");
  assert.match(narrations, /\/\/ 封面章节默认/u, "template comment must be preserved");
  assert.match(narrations, /export const narrations = \["工厂里早就有了控制系统/u);
  const outline = await readFile(ctx.files.outline, "utf8");
  assert.ok(outline.includes(expectedHeading(target)), outline);
  assert.ok(outline.includes("<!-- CHAPTER:A001:BEGIN tx=pending -->"), "unrelated outline content must be preserved");
  const entry = await readFile(ctx.files.entry, "utf8");
  assert.match(entry, /id: "cover",\n\s*title: "封面",\n\s*narrations: coverNarrations,\n\s*Component: Cover,/u);
  assert.match(entry, /id: "a001",[\s\S]*stepDurationsMs: \[5000\]/u);
  assert.doesNotMatch(entry, /narrations: coverNarrations,\n\s*stepDurationsMs/u);
});

test("apply is idempotent and reports no changes on the second run", async (t) => {
  const ctx = await fixture({ coverInput: `${coveredText}\n` });
  t.after(ctx.cleanup);
  const first = await applyCoverNarration({ root: ctx.root, episodeId });
  const before = await ctx.snapshot();
  const second = await applyCoverNarration({ root: ctx.root, episodeId });
  assert.equal(second.status, "unchanged");
  assert.deepEqual(second.changed, []);
  assert.deepEqual(await ctx.snapshot(), before);
  assert.equal(first.timing.target_seconds, second.timing.target_seconds);
});

test("re-apply after the published text changes keeps all three files in sync", async (t) => {
  const ctx = await fixture({ coverInput: `${coveredText}\n` });
  t.after(ctx.cleanup);
  await applyCoverNarration({ root: ctx.root, episodeId });
  const longer = "企业节点里存着注册、业务、主数据这些内容，真正的难题是让它们在节点之间持续可管理、可上报、可追溯。";
  await writeFile(path.join(ctx.inputsDir, "approved-cover-narration.txt"), `${longer}\n`);
  const result = await applyCoverNarration({ root: ctx.root, episodeId });
  assert.equal(result.status, "applied");
  const check = await checkCoverNarration({ root: ctx.root, episodeId });
  assert.equal(check.status, "ok");
  assert.deepEqual(check.issues, []);
  const narrations = await readFile(ctx.files.narrations, "utf8");
  assert.ok(narrations.includes(JSON.stringify([longer])));
  assert.ok((await readFile(ctx.files.outline, "utf8")).includes(expectedHeading(result.timing.target_seconds)));
});

test("legacy episodes without the input are a no-op with a warning", async (t) => {
  const ctx = await fixture();
  t.after(ctx.cleanup);
  const before = await ctx.snapshot();
  const result = await applyCoverNarration({ root: ctx.root, episodeId });
  assert.equal(result.status, "legacy-silent");
  assert.deepEqual(result.changed, []);
  assert.deepEqual(await ctx.snapshot(), before);
  const check = await checkCoverNarration({ root: ctx.root, episodeId });
  assert.equal(check.status, "legacy-silent");
  assert.deepEqual(check.issues, []);
  assert.ok(check.warnings.some((warning) => warning.code === "COVER_LEGACY_SILENT"));
});

test("apply keeps the outline untouched while it is still the pristine template", async (t) => {
  const ctx = await fixture({ coverInput: `${coveredText}\n`, outline: "template" });
  t.after(ctx.cleanup);
  const template = await readFile(path.join(playerRoot, "templates", "episode", "outline.md"), "utf8");
  const result = await applyCoverNarration({ root: ctx.root, episodeId });
  assert.equal(result.outline, "pending-phase1-init");
  assert.deepEqual(result.changed.sort(), ["src/chapters/00-cover/narrations.ts", "src/entry.tsx"]);
  assert.equal(await readFile(ctx.files.outline, "utf8"), template);
  const check = await checkCoverNarration({ root: ctx.root, episodeId });
  assert.equal(check.status, "ok");
  assert.ok(check.warnings.some((warning) => warning.code === "COVER_OUTLINE_PENDING_INIT"));
});

test("malformed inputs are rejected before any file is written", async (t) => {
  for (const [raw, code] of [
    ["", "COVER_EMPTY"],
    ["第一段。\n\n第二段。", "COVER_MULTI_PARAGRAPH"],
    ["---\n正文", "COVER_MARKER_FORBIDDEN"],
    ["<!-- CHAPTER:A001:BEGIN -->\n正文", "COVER_MARKER_FORBIDDEN"],
  ]) {
    const ctx = await fixture({ coverInput: raw });
    t.after(ctx.cleanup);
    const before = await ctx.snapshot();
    await expectCoverError(() => applyCoverNarration({ root: ctx.root, episodeId }), "COVER_NARRATION_INVALID");
    const error = await applyCoverNarration({ root: ctx.root, episodeId }).catch((caught) => caught);
    assert.ok(error.detail.actual.some((issue) => issue.code === code), `${raw} -> ${code}`);
    assert.deepEqual(await ctx.snapshot(), before);
  }
});

test("check detects drift in each of the three states", async (t) => {
  const ctx = await fixture({ coverInput: `${coveredText}\n` });
  t.after(ctx.cleanup);
  const applied = await applyCoverNarration({ root: ctx.root, episodeId });

  await writeFile(ctx.files.outline, SHELL_OUTLINE);
  let check = await checkCoverNarration({ root: ctx.root, episodeId });
  assert.equal(check.status, "mismatch");
  assert.ok(check.issues.some((issue) => issue.code === "COVER_OUTLINE_MISMATCH"));
  await writeFile(ctx.files.outline, (await readFile(ctx.files.outline, "utf8")).replace("1 silent step · fixed 15s", `1 step · ~${applied.timing.target_seconds}s`));

  const narratedEntry = await readFile(ctx.files.entry, "utf8");
  await writeFile(ctx.files.entry, narratedEntry.replace("narrations: coverNarrations,", "narrations: coverNarrations,\n    stepDurationsMs: [15000],"));
  check = await checkCoverNarration({ root: ctx.root, episodeId });
  assert.ok(check.issues.some((issue) => issue.code === "COVER_ENTRY_STEP_DURATION_PRESENT"));

  await writeFile(ctx.files.entry, narratedEntry);
  await writeFile(ctx.files.narrations, 'export const narrations = ["改写后的文本"];\n');
  check = await checkCoverNarration({ root: ctx.root, episodeId });
  assert.equal(check.status, "mismatch");
  assert.ok(check.issues.some((issue) => issue.code === "COVER_NARRATIONS_MISMATCH"));
});

test("check reports invalid input and a missing cover chapter", async (t) => {
  const invalid = await fixture({ coverInput: "第一段。\n\n第二段。" });
  t.after(invalid.cleanup);
  const invalidCheck = await checkCoverNarration({ root: invalid.root, episodeId });
  assert.equal(invalidCheck.status, "invalid");
  assert.ok(invalidCheck.issues.some((issue) => issue.code === "COVER_MULTI_PARAGRAPH"));

  const missing = await fixture({ coverInput: `${coveredText}\n` });
  t.after(missing.cleanup);
  await rm(path.join(missing.episodeDir, "src", "chapters", "00-cover"), { recursive: true, force: true });
  const missingCheck = await checkCoverNarration({ root: missing.root, episodeId });
  assert.equal(missingCheck.status, "mismatch");
  assert.ok(missingCheck.issues.some((issue) => issue.code === "COVER_CHAPTER_ABSENT"));
});

test("legacy check flags a half-migrated cover", async (t) => {
  const ctx = await fixture();
  t.after(ctx.cleanup);
  const entry = await readFile(ctx.files.entry, "utf8");
  await writeFile(ctx.files.entry, entry.replace("    stepDurationsMs: [15000],\n", ""));
  const check = await checkCoverNarration({ root: ctx.root, episodeId });
  assert.equal(check.status, "mismatch");
  assert.ok(check.issues.some((issue) => issue.code === "COVER_ENTRY_STEP_DURATION_MISMATCH"));

  const ctx2 = await fixture();
  t.after(ctx2.cleanup);
  await rm(path.join(ctx2.episodeDir, "src", "chapters", "00-cover"), { recursive: true, force: true });
  const skipped = await checkCoverNarration({ root: ctx2.root, episodeId });
  assert.equal(skipped.status, "legacy-silent");
  assert.ok(skipped.warnings.some((warning) => warning.code === "COVER_CHAPTER_ABSENT"));
});

test("CLI applies, checks, and fails with exit code 1 on drift", async (t) => {
  const ctx = await fixture({ coverInput: `${coveredText}\n` });
  t.after(ctx.cleanup);
  const env = { ...process.env, PLAYER_ROOT: ctx.root };
  const applied = await execFileAsync(process.execPath, [cli, "--episode", episodeId], { env });
  assert.match(applied.stdout, /已接入封面口播（1 step · ~\d+s）/u);
  const checked = await execFileAsync(process.execPath, [cli, "--episode", episodeId, "--check"], { env });
  assert.match(checked.stdout, /封面口播一致（1 step · ~\d+s）/u);

  await writeFile(ctx.files.narrations, 'export const narrations = [""];\n');
  await assert.rejects(
    () => execFileAsync(process.execPath, [cli, "--episode", episodeId, "--check"], { env }),
    (error) => error.code === 1 && /COVER_NARRATIONS_MISMATCH/u.test(error.stderr),
  );
});

test("CLI treats legacy episodes as pass-with-warning and invalid inputs as failure", async (t) => {
  const ctx = await fixture();
  t.after(ctx.cleanup);
  const env = { ...process.env, PLAYER_ROOT: ctx.root };
  const legacy = await execFileAsync(process.execPath, [cli, "--episode", episodeId, "--check"], { env });
  assert.match(legacy.stdout, /静默 15 秒旧实例（legacy）；检查通过/u);
  assert.match(legacy.stderr, /COVER_LEGACY_SILENT/u);
  const noop = await execFileAsync(process.execPath, [cli, "--episode", episodeId], { env });
  assert.match(noop.stdout, /保持 15 秒静默封面（legacy），未改动/u);

  await writeFile(path.join(ctx.inputsDir, "approved-cover-narration.txt"), "第一段。\n\n第二段。\n");
  await assert.rejects(
    () => execFileAsync(process.execPath, [cli, "--episode", episodeId], { env }),
    (error) => error.code === 1 && /COVER_MULTI_PARAGRAPH/u.test(error.stderr),
  );
  await assert.rejects(
    () => execFileAsync(process.execPath, [cli, "--episode", episodeId, "--check"], { env }),
    (error) => error.code === 1 && /封面口播输入无效/u.test(error.stderr),
  );
});

test("CLI requires --episode", async () => {
  await assert.rejects(
    () => execFileAsync(process.execPath, [cli], { env: { ...process.env } }),
    (error) => error.code === 1 && /--episode/u.test(error.stderr),
  );
});
