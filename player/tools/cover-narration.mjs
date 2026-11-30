/**
 * 封面口播（cover-narration/v1）下游共享实现。
 *
 * 唯一权威规范：仓库根 `.agents/skills/rewrite-course-narration/references/
 * cover-narration-v1-author-contract.md`。本模块只消费已发布的正式输入
 * `episodes/<episode-id>/inputs/approved-cover-narration.txt`，不创作、不改写文本。
 *
 * 覆盖三处状态：
 * - `src/chapters/00-cover/narrations.ts`：数组必须逐字等于该文本，长度 1；
 * - `outline.md`：封面行写 `## 0. cover — 封面（1 step · ~<T>s）`；
 * - `src/entry.tsx`：封面章节对象不再设置 `stepDurationsMs`（音频/文末回退驱动时长）。
 *
 * 没有该输入的旧实例保持静默 15 秒封面，三处都保持 legacy 状态。
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export const COVER_NARRATION_CONTRACT = "cover-narration/v1";
export const COVER_INPUT_FILENAME = "approved-cover-narration.txt";
export const COVER_CHAPTER_FOLDER = "00-cover";
export const COVER_CHAPTER_IDS = Object.freeze(["cover", "00-cover"]);
export const SILENT_COVER_HEADING = "## 0. cover — 封面（1 silent step · fixed 15s）";

/** 与 A-page v6 相同的 timing_model；封面口播不进入 A-page timing/统计。 */
export const COVER_TIMING_MODEL = Object.freeze({
  han_weight: 1,
  fullwidth_punctuation_weight: 0,
  other_non_whitespace_weight: 0.5,
  chars_per_minute: Object.freeze({ minimum: 220, target: 230, maximum: 240 }),
});

/** 与 A-page v6 Fullwidth 集合逐字一致。 */
export const COVER_FULLWIDTH_PUNCTUATION = "，。！？；：、‘’“”（）《》〈〉【】〔〕［］｛｝—…·～";

/** 作者契约 §6：target_seconds 机械接受窗口与推荐窗口。 */
export const COVER_ACCEPTANCE_SECONDS = Object.freeze({ minimum: 10, maximum: 22 });
export const COVER_RECOMMENDED_SECONDS = Object.freeze({ minimum: 12, maximum: 20 });

export const COVER_STRUCTURE_CODES = Object.freeze({
  EMPTY: "COVER_EMPTY",
  MULTI_PARAGRAPH: "COVER_MULTI_PARAGRAPH",
  MARKER_FORBIDDEN: "COVER_MARKER_FORBIDDEN",
});

export class CoverNarrationError extends Error {
  constructor(code, pathName, expected, actual) {
    super(`${code}: ${pathName}`);
    this.name = "CoverNarrationError";
    this.detail = { code, path: pathName, expected, actual };
  }
}

export function narratedCoverHeading(targetSeconds) {
  return `## 0. cover — 封面（1 step · ~${targetSeconds}s）`;
}

export function coverPaths(root, episodeId) {
  const playerRoot = path.resolve(root);
  const episodeDir = path.join(playerRoot, "episodes", episodeId);
  const inputsDir = path.join(episodeDir, "inputs");
  const chapterDir = path.join(episodeDir, "src", "chapters", COVER_CHAPTER_FOLDER);
  return {
    playerRoot,
    episodeId,
    episodeDir,
    inputsDir,
    chapterDir,
    coverNarrationInput: path.join(inputsDir, COVER_INPUT_FILENAME),
    coverNarrationValidation: path.join(inputsDir, `${episodeId}-cover-narration-validation.json`),
    narrations: path.join(chapterDir, "narrations.ts"),
    entry: path.join(episodeDir, "src", "entry.tsx"),
    outline: path.join(episodeDir, "outline.md"),
    templateOutline: path.join(playerRoot, "templates", "episode", "outline.md"),
  };
}

function isHan(character) {
  const point = character.codePointAt(0);
  return (point >= 0x3400 && point <= 0x4dbf)
    || (point >= 0x4e00 && point <= 0x9fff)
    || (point >= 0x20000 && point <= 0x3134f);
}

/** 与 a_page_contract.compute_char_equivalent 同一公式。 */
export function computeCharEquivalent(text) {
  let total = 0;
  for (const character of text) {
    if (/\s/u.test(character) || COVER_FULLWIDTH_PUNCTUATION.includes(character)) continue;
    total += isHan(character) ? 1 : 0.5;
  }
  return total;
}

/** 与 a_page_contract.compute_timing 同一公式（round half up + clamp）。 */
export function computeCoverTiming(text) {
  const charEquivalent = computeCharEquivalent(text);
  const minSeconds = Math.ceil((charEquivalent * 60) / 240);
  const maxSeconds = Math.ceil((charEquivalent * 60) / 220);
  const est = Math.floor((charEquivalent * 60) / 230 + 0.5);
  const targetSeconds = Math.max(minSeconds, Math.min(est, maxSeconds));
  return {
    char_equivalent: charEquivalent,
    min_seconds: minSeconds,
    target_seconds: targetSeconds,
    max_seconds: maxSeconds,
  };
}

function normalizeText(raw) {
  return String(raw ?? "").replace(/^\uFEFF/u, "").replace(/\r\n?/gu, "\n");
}

/**
 * 只做下游结构校验：非空、单一自然段、无分隔线 / HTML 注释 / Markdown 标题 / 【】 标记。
 * 红线词、内部编号、与正文去重、时长窗口属于上游黑盒验证器，不在下游重复实现。
 * 结构规则对齐上游 verify_cover_narration.py，避免拒绝上游已发布的合法文件。
 */
export function inspectCoverNarration(raw) {
  const text = normalizeText(raw).trim();
  const issues = [];
  const seen = new Set();
  const add = (code, detail) => {
    const key = `${code}:${detail}`;
    if (seen.has(key)) return;
    seen.add(key);
    issues.push({ code, detail });
  };
  if (!text) {
    add(COVER_STRUCTURE_CODES.EMPTY, "文件为空或只有空白");
    return { ok: false, text, issues };
  }
  // 与上游 verify_cover_narration.py 的 COVER_MULTI_PARAGRAPH / COVER_MARKER_FORBIDDEN
  // 接受集合保持一致：下游只能比上游更宽松，不能拒绝上游已发布的合法文件。
  if (text.includes("\n")) {
    add(COVER_STRUCTURE_CODES.MULTI_PARAGRAPH, "必须是 1 个自然段；不能包含空行或换行分段");
  }
  const markers = ["---", "<!--", "## ", "# "].filter((marker) => text.includes(marker));
  if (markers.length || text.startsWith("【") || text.startsWith("#")) {
    add(COVER_STRUCTURE_CODES.MARKER_FORBIDDEN, "不能包含分隔线 ---、HTML 注释、Markdown 标题或 【】 章节标记");
  }
  return { ok: issues.length === 0, text, issues };
}

async function readOptional(file) {
  try {
    return await readFile(file, "utf8");
  } catch (error) {
    if (error?.code === "ENOENT") return null;
    throw error;
  }
}

/** 读取可选正式输入；不存在即 legacy 静默封面。 */
export async function readCoverNarrationFile(file) {
  const raw = await readOptional(file);
  if (raw === null) {
    return { present: false, path: file, raw: null, text: null, timing: null, issues: [] };
  }
  const inspection = inspectCoverNarration(raw);
  return {
    present: true,
    path: file,
    raw,
    text: inspection.text,
    issues: inspection.issues,
    timing: inspection.ok ? computeCoverTiming(inspection.text) : null,
  };
}

function inputError(input) {
  return new CoverNarrationError(
    "COVER_NARRATION_INVALID",
    input.path,
    "UTF-8 单自然段封面口播（无空行、无 ---、无 marker）",
    input.issues,
  );
}

/** 在 entry.tsx 中定位封面章节对象；对象必须是扁平字面量（无嵌套花括号）。 */
export function findCoverChapterObject(source) {
  const match = /\{[^{}]*\bid:\s*(["'])(?:cover|00-cover)\1[^{}]*\}/u.exec(source);
  if (!match) return null;
  const idMatch = /\bid:\s*(["'])(cover|00-cover)\1/u.exec(match[0]);
  return { text: match[0], index: match.index, id: idMatch?.[2] ?? "cover" };
}

function coverNarrationsAlias(source) {
  const match = /import\s*\{\s*narrations(?:\s+as\s+(\w+))?\s*\}\s*from\s*(["'])([^"']*chapters\/00-cover\/narrations)\2/u.exec(source);
  if (!match) return null;
  return { alias: match[1] ?? "narrations", specifier: match[3] };
}

export function inspectCoverEntry(source) {
  const chapter = findCoverChapterObject(source);
  if (!chapter) {
    return { ok: false, issues: [{ code: "COVER_ENTRY_CHAPTER_MISSING", detail: 'entry.tsx 中未找到 id 为 "cover" 的封面章节对象' }] };
  }
  const issues = [];
  const alias = coverNarrationsAlias(source);
  if (!alias) {
    issues.push({ code: "COVER_ENTRY_IMPORT_MISSING", detail: "entry.tsx 未从 chapters/00-cover/narrations 导入 narrations" });
  } else if (!new RegExp(`narrations:\\s*${alias.alias}\\b`, "u").test(chapter.text)) {
    issues.push({ code: "COVER_ENTRY_IMPORT_MISSING", detail: `封面章节对象未绑定 narrations: ${alias.alias}` });
  }
  const stepDurations = /stepDurationsMs:/.exec(chapter.text);
  return {
    ok: issues.length === 0,
    chapter,
    alias,
    hasStepDurationsMs: Boolean(stepDurations),
    stepDurationsMs: stepDurations
      ? /stepDurationsMs:\s*(\[[^\]]*\])/u.exec(chapter.text)?.[1] ?? null
      : null,
    issues,
  };
}

/** 只移除封面章节对象内的 stepDurationsMs，保持对象内其他字段与其余章节原样。 */
export function stripCoverStepDurations(source) {
  const inspected = inspectCoverEntry(source);
  if (!inspected.chapter) {
    const issue = inspected.issues[0];
    throw new CoverNarrationError(issue.code, "src/entry.tsx", 'chapter object id "cover"', issue.detail);
  }
  if (!inspected.hasStepDurationsMs) return { content: source, changed: false, chapter: inspected.chapter };
  if (!/^\[\s*15000\s*\]$/u.test(inspected.stepDurationsMs ?? "")) {
    throw new CoverNarrationError(
      "COVER_ENTRY_STEP_DURATION_UNEXPECTED",
      "src/entry.tsx",
      "stepDurationsMs: [15000]",
      inspected.stepDurationsMs,
    );
  }
  const object = inspected.chapter.text;
  const nextObject = object.includes("\n")
    ? object.replace(/^[ \t]*stepDurationsMs:[^\n]*\r?\n/mu, "")
    : object.replace(/[ \t]*stepDurationsMs:\s*\[[^\]]*\],?[ \t]*/u, "");
  const content = `${source.slice(0, inspected.chapter.index)}${nextObject}${source.slice(inspected.chapter.index + object.length)}`;
  return { content, changed: true, chapter: { ...inspected.chapter, text: nextObject } };
}

const NARRATIONS_ASSIGNMENT = /export\s+const\s+narrations\s*=\s*(\[[\s\S]*?\])\s*;/u;

/** 解析静态 narrations 数组；失败返回 ok:false，不猜测文件内容。 */
export function parseNarrationsArray(source) {
  const match = NARRATIONS_ASSIGNMENT.exec(source);
  if (!match) return { ok: false, reason: "未找到 `export const narrations = [...]`" };
  let narrations;
  try {
    narrations = Function(`"use strict"; return (${match[1]});`)();
  } catch {
    return { ok: false, reason: "narrations 必须是静态字符串数组" };
  }
  if (!Array.isArray(narrations) || narrations.some((text) => typeof text !== "string")) {
    return { ok: false, reason: "narrations 必须全部是字符串" };
  }
  return { ok: true, narrations, match };
}

export function renderNarratedNarrations(source, text) {
  const parsed = parseNarrationsArray(source);
  if (!parsed.ok) {
    throw new CoverNarrationError("COVER_NARRATIONS_INVALID", "src/chapters/00-cover/narrations.ts", "static string array", parsed.reason);
  }
  if (parsed.narrations.length === 1 && parsed.narrations[0] === text) {
    return { content: source, changed: false };
  }
  const literal = JSON.stringify([text]);
  const replaceFrom = parsed.match.index + parsed.match[0].indexOf(parsed.match[1]);
  const content = `${source.slice(0, replaceFrom)}${literal}${source.slice(replaceFrom + parsed.match[1].length)}`;
  return { content, changed: true };
}

export function readCoverHeading(text) {
  const pattern = /^##[ \t]+0\.[ \t]+cover\b[^\n]*$/gmu;
  const matches = [...text.matchAll(pattern)];
  if (matches.length > 1) {
    throw new CoverNarrationError("COVER_OUTLINE_DUPLICATE_HEADING", "outline.md", "1 cover heading", matches.length);
  }
  if (!matches.length) return null;
  return { line: matches[0][0], index: matches[0].index };
}

function writeCoverHeading(text, heading) {
  const found = readCoverHeading(text);
  if (!found) return { content: text, changed: false, missing: true };
  if (found.line === heading) return { content: text, changed: false, missing: false };
  const content = `${text.slice(0, found.index)}${heading}${text.slice(found.index + found.line.length)}`;
  return { content, changed: true, missing: false };
}

function legacyNarrationsOk(narrations) {
  return narrations.length === 1 && narrations[0].trim() === "";
}

async function isPristineTemplateOutline(paths) {
  const [outline, template] = await Promise.all([readOptional(paths.outline), readOptional(paths.templateOutline)]);
  if (outline === null || template === null) return false;
  return normalizeText(outline) === normalizeText(template);
}

function timingWarnings(timing) {
  const warnings = [];
  if (!timing) return warnings;
  const { target_seconds: target } = timing;
  if (target < COVER_ACCEPTANCE_SECONDS.minimum || target > COVER_ACCEPTANCE_SECONDS.maximum) {
    warnings.push({
      code: "COVER_TARGET_OUTSIDE_ACCEPTANCE_WINDOW",
      detail: `target_seconds=${target} 不在契约 §6 机械接受窗口 ${COVER_ACCEPTANCE_SECONDS.minimum}–${COVER_ACCEPTANCE_SECONDS.maximum}s；上游验证应已失败，需重新批准`,
    });
  } else if (target < COVER_RECOMMENDED_SECONDS.minimum || target > COVER_RECOMMENDED_SECONDS.maximum) {
    warnings.push({
      code: "COVER_OUTSIDE_RECOMMENDED_RANGE",
      detail: `target_seconds=${target} 不在推荐 ${COVER_RECOMMENDED_SECONDS.minimum}–${COVER_RECOMMENDED_SECONDS.maximum}s`,
    });
  }
  return warnings;
}

/**
 * 把已发布封面口播接入实例：narrations.ts / outline.md / entry.tsx。
 * 输入不存在时 no-op（legacy 静默封面）。
 */
export async function applyCoverNarration({ root = process.cwd(), episodeId } = {}) {
  const paths = coverPaths(root, episodeId);
  const input = await readCoverNarrationFile(paths.coverNarrationInput);
  const result = {
    contract: COVER_NARRATION_CONTRACT,
    episode_id: episodeId,
    status: "legacy-silent",
    input: paths.coverNarrationInput,
    timing: input.timing,
    changed: [],
    warnings: [],
  };
  if (!input.present) {
    return { ...result, message: "未找到 approved-cover-narration.txt，保持 15 秒静默封面（legacy），未改动" };
  }
  if (input.issues.length) throw inputError(input);
  const [narrationsSource, entrySource, outlineSource] = await Promise.all([
    readOptional(paths.narrations), readOptional(paths.entry), readOptional(paths.outline),
  ]);
  const missing = [
    [!narrationsSource, "src/chapters/00-cover/narrations.ts"],
    [!entrySource, "src/entry.tsx"],
    [!outlineSource, "outline.md"],
  ].filter(([absent]) => absent).map(([, label]) => label);
  if (missing.length) {
    throw new CoverNarrationError("COVER_INSTANCE_STRUCTURE_MISSING", paths.episodeDir, "00-cover narrations.ts, entry.tsx, outline.md", missing);
  }

  const narrations = renderNarratedNarrations(narrationsSource, input.text);
  const entry = stripCoverStepDurations(entrySource);
  const templateOutline = await isPristineTemplateOutline(paths);
  let outline = { content: outlineSource, changed: false, missing: false };
  if (!templateOutline) {
    outline = writeCoverHeading(outlineSource, narratedCoverHeading(input.timing.target_seconds));
    if (outline.missing) {
      throw new CoverNarrationError(
        "COVER_OUTLINE_HEADING_MISSING",
        "outline.md",
        SILENT_COVER_HEADING,
        "未找到 `## 0. cover — 封面（...）` 封面行；Phase 1 尚未初始化且不是原始模板",
      );
    }
  }
  if (narrations.changed) {
    await writeFile(paths.narrations, narrations.content);
    result.changed.push("src/chapters/00-cover/narrations.ts");
  }
  if (entry.changed) {
    await writeFile(paths.entry, entry.content);
    result.changed.push("src/entry.tsx");
  }
  if (outline.changed) {
    await writeFile(paths.outline, outline.content);
    result.changed.push("outline.md");
  }
  if (templateOutline) {
    result.outline = "pending-phase1-init";
    result.warnings.push({
      code: "COVER_OUTLINE_PENDING_INIT",
      detail: "outline.md 仍是原始模板；Phase 1 init 会按口播时长生成封面行",
    });
  }
  return {
    ...result,
    status: result.changed.length ? "applied" : "unchanged",
    message: result.changed.length ? "已接入封面口播" : "封面口播已同步，无改动",
  };
}

/**
 * 校验正式输入与 narrations.ts / outline.md / entry.tsx 三处是否同步。
 * 输入不存在时按 legacy 静默封面校验，并以 warning 说明。
 */
export async function checkCoverNarration({ root = process.cwd(), episodeId } = {}) {
  const paths = coverPaths(root, episodeId);
  const input = await readCoverNarrationFile(paths.coverNarrationInput);
  const result = {
    contract: COVER_NARRATION_CONTRACT,
    episode_id: episodeId,
    status: "ok",
    input: paths.coverNarrationInput,
    timing: input.timing,
    issues: [],
    warnings: [],
  };
  const [narrationsSource, entrySource, outlineSource] = await Promise.all([
    readOptional(paths.narrations), readOptional(paths.entry), readOptional(paths.outline),
  ]);
  const chapterPresent = Boolean(narrationsSource && entrySource);
  const addIssue = (code, pathName, expected, actual) => result.issues.push({ code, path: pathName, expected, actual });
  const addEntryIssues = (entry) => {
    for (const issue of entry.issues) addIssue(issue.code, "src/entry.tsx", "cover chapter object", issue.detail);
  };

  if (input.issues.length) {
    return { ...result, status: "invalid", issues: input.issues.map(({ code, detail }) => ({ code, path: `${episodeId}/inputs/${COVER_INPUT_FILENAME}`, detail })) };
  }

  if (!input.present) {
    result.status = "legacy-silent";
    result.warnings.push({ code: "COVER_LEGACY_SILENT", detail: "无 approved-cover-narration.txt：保持 15 秒静默封面（契约 §10 旧实例兼容）" });
    if (!chapterPresent) {
      result.warnings.push({ code: "COVER_CHAPTER_ABSENT", detail: "实例没有 00-cover 章节，无 legacy 状态可校验（planned 实例属正常）" });
      return result;
    }
    if (outlineSource !== null) {
      const heading = readCoverHeading(outlineSource);
      if (heading && heading.line !== SILENT_COVER_HEADING) {
        addIssue("COVER_OUTLINE_MISMATCH", "outline.md", SILENT_COVER_HEADING, heading.line);
      }
    }
    const parsedNarrations = parseNarrationsArray(narrationsSource);
    if (!parsedNarrations.ok) addIssue("COVER_NARRATIONS_INVALID", "src/chapters/00-cover/narrations.ts", "static string array", parsedNarrations.reason);
    else if (!legacyNarrationsOk(parsedNarrations.narrations)) {
      addIssue("COVER_NARRATIONS_MISMATCH", "src/chapters/00-cover/narrations.ts", [""], parsedNarrations.narrations);
    }
    const entry = inspectCoverEntry(entrySource);
    if (!entry.ok) addEntryIssues(entry);
    else if (!entry.hasStepDurationsMs || !/15000/u.test(entry.stepDurationsMs ?? "")) {
      addIssue("COVER_ENTRY_STEP_DURATION_MISMATCH", "src/entry.tsx", "stepDurationsMs: [15000]", entry.stepDurationsMs);
    }
    result.status = result.issues.length ? "mismatch" : "legacy-silent";
    return result;
  }

  if (!chapterPresent) {
    addIssue("COVER_CHAPTER_ABSENT", paths.chapterDir, "00-cover narrations.ts and entry.tsx", null);
    return { ...result, status: "mismatch" };
  }

  const parsedNarrations = parseNarrationsArray(narrationsSource);
  if (!parsedNarrations.ok) {
    addIssue("COVER_NARRATIONS_INVALID", "src/chapters/00-cover/narrations.ts", "static string array", parsedNarrations.reason);
  } else if (parsedNarrations.narrations.length !== 1 || parsedNarrations.narrations[0] !== input.text) {
    addIssue("COVER_NARRATIONS_MISMATCH", "src/chapters/00-cover/narrations.ts", [input.text], parsedNarrations.narrations);
  }
  const entry = inspectCoverEntry(entrySource);
  if (!entry.ok) addEntryIssues(entry);
  else if (entry.hasStepDurationsMs) {
    addIssue("COVER_ENTRY_STEP_DURATION_PRESENT", "src/entry.tsx", "no stepDurationsMs in cover chapter", entry.stepDurationsMs);
  }
  const templateOutline = await isPristineTemplateOutline(paths);
  if (outlineSource === null) {
    addIssue("COVER_OUTLINE_MISSING", "outline.md", "Phase 1 outline with cover heading", null);
  } else if (templateOutline) {
    result.warnings.push({ code: "COVER_OUTLINE_PENDING_INIT", detail: "outline.md 仍是原始模板；Phase 1 init 会按口播时长生成封面行" });
  } else {
    const heading = readCoverHeading(outlineSource);
    const expected = narratedCoverHeading(input.timing.target_seconds);
    if (!heading) addIssue("COVER_OUTLINE_HEADING_MISSING", "outline.md", expected, null);
    else if (heading.line !== expected) addIssue("COVER_OUTLINE_MISMATCH", "outline.md", expected, heading.line);
  }
  result.warnings.push(...timingWarnings(input.timing));
  result.status = result.issues.length ? "mismatch" : "ok";
  return result;
}
