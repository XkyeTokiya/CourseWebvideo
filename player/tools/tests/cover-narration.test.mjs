import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import {
  COVER_ACCEPTANCE_SECONDS,
  COVER_FULLWIDTH_PUNCTUATION,
  COVER_NARRATION_CONTRACT,
  COVER_RECOMMENDED_SECONDS,
  COVER_STRUCTURE_CODES,
  COVER_TIMING_MODEL,
  computeCharEquivalent,
  computeCoverTiming,
  inspectCoverNarration,
  narratedCoverHeading,
  parseNarrationsArray,
  readCoverNarrationFile,
  renderNarratedNarrations,
  SILENT_COVER_HEADING,
  inspectCoverEntry,
  stripCoverStepDurations,
} from "../cover-narration.mjs";

const playerRoot = path.resolve(import.meta.dirname, "../..");
const examplesDir = path.join(playerRoot, "..", ".agents", "skills", "rewrite-course-narration", "references", "examples", "cover-narration");
const hasExamples = existsSync(path.join(examplesDir, "expected-timings.json"));

test("timing model and fullwidth set match the author contract", () => {
  assert.equal(COVER_NARRATION_CONTRACT, "cover-narration/v1");
  assert.deepEqual(COVER_TIMING_MODEL, {
    han_weight: 1,
    fullwidth_punctuation_weight: 0,
    other_non_whitespace_weight: 0.5,
    chars_per_minute: { minimum: 220, target: 230, maximum: 240 },
  });
  assert.equal(COVER_FULLWIDTH_PUNCTUATION, "，。！？；：、‘’“”（）《》〈〉【】〔〕［］｛｝—…·～");
  assert.deepEqual(COVER_ACCEPTANCE_SECONDS, { minimum: 10, maximum: 22 });
  assert.deepEqual(COVER_RECOMMENDED_SECONDS, { minimum: 12, maximum: 20 });
});

test("char equivalent weights whitespace and fullwidth punctuation as zero", () => {
  // 4 个汉字 + 1 个全角标点 + 1 个空格 + 2 个半角字母
  assert.equal(computeCharEquivalent("标识解析， 算力ab"), 4 + 2 + 1); // 4 Han + 2 Han + 2×0.5
  assert.equal(computeCharEquivalent("，。！？；：、"), 0);
  assert.equal(computeCharEquivalent("～—…·"), 0);
  assert.equal(computeCharEquivalent("中文"), 2);
  // 繁体扩展区、CJK 扩展 B 区同属 Han
  assert.equal(computeCharEquivalent("㐀"), 1);
  assert.equal(computeCharEquivalent("𠀀"), 1);
});

test("timing formula uses ceil min/max and clamped round-half-up target", () => {
  const cases = [
    { equivalent: 38, min: 10, target: 10, max: 11 },
    { equivalent: 46, min: 12, target: 12, max: 13 },
    { equivalent: 59, min: 15, target: 15, max: 17 },
    { equivalent: 70, min: 18, target: 18, max: 20 },
    { equivalent: 77, min: 20, target: 20, max: 21 },
    { equivalent: 85, min: 22, target: 22, max: 24 },
  ];
  for (const expected of cases) {
    assert.deepEqual(computeCoverTiming("工".repeat(expected.equivalent)), {
      char_equivalent: expected.equivalent,
      min_seconds: expected.min,
      target_seconds: expected.target,
      max_seconds: expected.max,
    });
  }
});

test("timing matches canonical example expected-timings.json", { skip: !hasExamples && "canonical examples not present" }, async () => {
  const expected = JSON.parse(await readFile(path.join(examplesDir, "expected-timings.json"), "utf8"));
  assert.equal(expected.contract, COVER_NARRATION_CONTRACT);
  for (const [episodeId, timing] of Object.entries(expected.examples)) {
    const text = await readFile(path.join(examplesDir, `${episodeId}.txt`), "utf8");
    assert.deepEqual(computeCoverTiming(text.trim()), {
      char_equivalent: timing.char_equivalent,
      min_seconds: timing.min_seconds,
      target_seconds: timing.target_seconds,
      max_seconds: timing.max_seconds,
    }, episodeId);
  }
});

test("structural validation accepts one trimmed paragraph with optional newline/BOM/CRLF", () => {
  for (const raw of [
    "企业节点里存着注册、业务、主数据这些内容。",
    "企业节点里存着注册、业务、主数据这些内容。\n",
    "\uFEFF企业节点里存着注册、业务、主数据这些内容。\r\n",
    "  企业节点里存着注册、业务、主数据这些内容。  \n\n",
  ]) {
    const result = inspectCoverNarration(raw);
    assert.equal(result.ok, true, raw);
    assert.equal(result.text, "企业节点里存着注册、业务、主数据这些内容。");
  }
});

test("structural validation rejects empty, multi-paragraph, separators and markers", () => {
  const codes = (raw) => inspectCoverNarration(raw).issues.map((issue) => issue.code);
  assert.deepEqual(codes(""), [COVER_STRUCTURE_CODES.EMPTY]);
  assert.deepEqual(codes(" \n\t \n"), [COVER_STRUCTURE_CODES.EMPTY]);
  assert.deepEqual(codes("第一段。\n\n第二段。"), [COVER_STRUCTURE_CODES.MULTI_PARAGRAPH]);
  assert.deepEqual(codes("第一行\n第二行"), [COVER_STRUCTURE_CODES.MULTI_PARAGRAPH]);
  assert.deepEqual(codes("---"), [COVER_STRUCTURE_CODES.MARKER_FORBIDDEN]);
  assert.ok(codes("# 标题\n正文").includes(COVER_STRUCTURE_CODES.MARKER_FORBIDDEN));
  assert.ok(codes("正文 <!-- CHAPTER:A001:BEGIN -->").includes(COVER_STRUCTURE_CODES.MARKER_FORBIDDEN));
  assert.ok(codes("【开场导入】正文").includes(COVER_STRUCTURE_CODES.MARKER_FORBIDDEN));
  // 结构规则必须比上游 verify_cover_narration.py 更宽松或一致：这些上游未判失败，
  // 下游也不能拒绝（章节编号 / 列表由上游作为 warning 或内容审查处理）。
  assert.deepEqual(codes("- 列表项"), []);
  assert.deepEqual(codes("1. 编号项"), []);
});

test("readCoverNarrationFile treats a missing input as legacy and computes timing when present", async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), "cover-input-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const file = path.join(root, "approved-cover-narration.txt");
  const missing = await readCoverNarrationFile(file);
  assert.equal(missing.present, false);
  assert.equal(missing.timing, null);
  const written = "工".repeat(59);
  await writeFile(file, `${written}\n`);
  const present = await readCoverNarrationFile(file);
  assert.equal(present.present, true);
  assert.equal(present.timing.target_seconds, 15);
  assert.equal(present.text, written);
  assert.deepEqual(present.timing, computeCoverTiming(written));
});

test("cover headings are canonical strings", () => {
  assert.equal(SILENT_COVER_HEADING, "## 0. cover — 封面（1 silent step · fixed 15s）");
  assert.equal(narratedCoverHeading(15), "## 0. cover — 封面（1 step · ~15s）");
  assert.equal(narratedCoverHeading(18), "## 0. cover — 封面（1 step · ~18s）");
});

const MULTILINE_ENTRY = `import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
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

test("entry edits are scoped to the cover chapter object", () => {
  const inspected = inspectCoverEntry(MULTILINE_ENTRY);
  assert.equal(inspected.ok, true);
  assert.equal(inspected.hasStepDurationsMs, true);
  assert.equal(inspected.stepDurationsMs, "[15000]");
  const result = stripCoverStepDurations(MULTILINE_ENTRY);
  assert.equal(result.changed, true);
  assert.doesNotMatch(result.content, /narrations: coverNarrations,\s*\n\s*stepDurationsMs/u);
  // 非封面章节的 stepDurationsMs 必须原样保留
  assert.match(result.content, /id: "a001",[\s\S]*stepDurationsMs: \[5000\]/u);
  assert.match(result.content, /id: "cover",\n\s*title: "封面",\n\s*narrations: coverNarrations,\n\s*Component: Cover,/u);
  // 再次执行应为 no-op
  const again = stripCoverStepDurations(result.content);
  assert.equal(again.changed, false);
  assert.equal(again.content, result.content);
});

test("single-line cover chapter objects are also handled without touching other chapters", () => {
  const source = 'export const CHAPTERS = [\n  { id: "cover", title: "封面", narrations: coverNarrations, stepDurationsMs: [15000], Component: Cover },\n  { id: "a001", title: "一", narrations: alphaNarrations, stepDurationsMs: [5000], Component: Alpha },\n];\n';
  const result = stripCoverStepDurations(source);
  assert.match(result.content, /\{ id: "cover", title: "封面", narrations: coverNarrations,\s*Component: Cover \}/u);
  assert.match(result.content, /id: "a001"[\s\S]*stepDurationsMs: \[5000\]/u);
});

test("unexpected cover step duration is rejected instead of silently rewritten", () => {
  const source = MULTILINE_ENTRY.replace("stepDurationsMs: [15000]", "stepDurationsMs: [12000]");
  assert.throws(() => stripCoverStepDurations(source), (error) => error.detail.code === "COVER_ENTRY_STEP_DURATION_UNEXPECTED");
});

test("narrations writes preserve comments and are idempotent", () => {
  const source = '// 封面说明\nexport const narrations = [""];\n';
  const text = '他说"这是引用"，还有反斜杠 \\ 与换行符';
  const once = renderNarratedNarrations(source, text);
  assert.equal(once.changed, true);
  assert.match(once.content, /^\/\/ 封面说明\nexport const narrations = \["/u);
  const parsed = parseNarrationsArray(once.content);
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.narrations, [text]);
  const twice = renderNarratedNarrations(once.content, text);
  assert.equal(twice.changed, false);
  assert.equal(twice.content, once.content);
});
