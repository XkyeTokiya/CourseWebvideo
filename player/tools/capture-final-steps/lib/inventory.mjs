// Inventory resolution for capture-final-steps.
//
// The chapter list is derived from the runtime registration in each episode's
// src/entry.tsx (`export const CHAPTERS: ChapterDef[] = [...]`), never from
// directory scans or project progress. `narrations` is imported as an
// identifier, so the referenced module is parsed to count its entries.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export const EXCLUDED_EPISODE_DIRS = new Set(["_shared", "episode-design-reference"]);
export const PLAYABLE_STATUSES = new Set(["in-progress", "ready"]);
const EPISODE_DIR_PATTERN = /^episode-[a-z0-9-]+$/;

export class InventoryError extends Error {
  constructor(message) {
    super(message);
    this.name = "InventoryError";
  }
}

async function pathExists(file) {
  try {
    await readFile(file);
    return true;
  } catch {
    return false;
  }
}

/** Extract a balanced [...] / {...} block starting at `openIndex`, ignoring quoted text. */
export function extractBalanced(text, openIndex, open = "[", close = "]") {
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = openIndex; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === open) depth += 1;
    else if (ch === close) {
      depth -= 1;
      if (depth === 0) return text.slice(openIndex, i + 1);
    }
  }
  return null;
}

/** Split the top-level `{...}` objects of a `[{...}, {...}]` array literal. */
export function splitTopLevelObjects(arraySource) {
  const blocks = [];
  let depth = 0;
  let quote = null;
  let escaped = false;
  let start = -1;
  for (let i = 0; i < arraySource.length; i += 1) {
    const ch = arraySource[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === "{") {
      depth += 1;
      if (depth === 1) start = i;
    } else if (ch === "}") {
      depth -= 1;
      if (depth === 0 && start >= 0) {
        blocks.push(arraySource.slice(start, i + 1));
        start = -1;
      }
    }
  }
  return blocks;
}

function matchStringLiteral(block, property) {
  const match = new RegExp(`\\b${property}\\s*:\\s*("(?:[^"\\\\]|\\\\.)*")`).exec(block);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch {
    return match[1].slice(1, -1);
  }
}

/** Map local binding -> module specifier for every import statement. */
export function parseImports(source) {
  const imports = new Map();
  const pattern = /import\s+(type\s+)?([\s\S]*?)\s+from\s+"([^"]+)"/g;
  for (const match of source.matchAll(pattern)) {
    if (match[1]) continue; // `import type` has no runtime binding
    const clause = match[2].trim();
    const spec = match[3];
    const namedMatch = clause.match(/\{([\s\S]*)\}/);
    const defaultPart = clause.replace(/\{[\s\S]*\}/, "").replace(/,/g, "").trim();
    if (defaultPart) imports.set(defaultPart.split(/\s+/)[0], spec);
    if (namedMatch) {
      for (const raw of namedMatch[1].split(",")) {
        const named = raw.trim();
        if (!named) continue;
        const parts = named.split(/\s+as\s+/);
        imports.set((parts[1] ?? parts[0]).trim(), spec);
      }
    }
  }
  return imports;
}

/** Parse the runtime CHAPTERS array into per-chapter source-level facts. */
export function parseEntrySource(source) {
  const idMatch = /export\s+const\s+id\s*=\s*("(?:[^"\\]|\\.)*")/.exec(source);
  const titleMatch = /export\s+const\s+title\s*=\s*("(?:[^"\\]|\\.)*")/.exec(source);
  const declaration = /export\s+const\s+CHAPTERS\b[^=]*=\s*\[/.exec(source);
  if (!declaration) throw new InventoryError("src/entry.tsx 未找到 `export const CHAPTERS ... = [`");
  // The match itself ends with the array opener; `[` inside a type annotation
  // such as `ChapterDef[]` must not be mistaken for it.
  const openIndex = declaration.index + declaration[0].lastIndexOf("[");
  const arraySource = extractBalanced(source, openIndex);
  if (!arraySource) throw new InventoryError("src/entry.tsx 的 CHAPTERS 数组括号不闭合");

  const imports = parseImports(source);
  const chapters = splitTopLevelObjects(arraySource).map((block, index) => {
    const chapterId = matchStringLiteral(block, "id");
    if (!chapterId) throw new InventoryError(`CHAPTERS[${index}] 缺少字符串 id`);
    const chapterTitle = matchStringLiteral(block, "title") ?? "";
    const narrRef = matchStringLiteral(block, "narrations") ?? null;
    const narrIdentifier = narrRef === null
      ? (/\bnarrations\s*:\s*([A-Za-z_$][\w$]*)/.exec(block)?.[1] ?? null)
      : null;
    if (!narrIdentifier) {
      throw new InventoryError(`CHAPTERS[${index}] (${chapterId}) 的 narrations 不是可解析的标识符`);
    }
    const narrSpec = imports.get(narrIdentifier);
    if (!narrSpec) {
      throw new InventoryError(`CHAPTERS[${index}] (${chapterId}) 的 narrations 导入 ${narrIdentifier} 未找到`);
    }
    const durationsMatch = /\bstepDurationsMs\s*:\s*(\[[^\]]*\])/.exec(block);
    let stepDurationsMs = null;
    if (durationsMatch) {
      try {
        const value = Function(`"use strict"; return (${durationsMatch[1]});`)();
        if (Array.isArray(value) && value.every((item) => typeof item === "number")) {
          stepDurationsMs = value;
        }
      } catch {
        stepDurationsMs = null;
      }
    }
    return { index, id: chapterId, title: chapterTitle, narrRef: narrIdentifier, narrSpec, stepDurationsMs };
  });

  const ids = new Set();
  for (const chapter of chapters) {
    if (ids.has(chapter.id)) throw new InventoryError(`CHAPTERS 出现重复章节 id：${chapter.id}`);
    ids.add(chapter.id);
  }
  return {
    id: idMatch ? JSON.parse(idMatch[1]) : null,
    title: titleMatch ? JSON.parse(titleMatch[1]) : null,
    chapters,
  };
}

/** Resolve a relative narrations import specifier to a real file inside the episode. */
export async function resolveNarrationsFile(episodeDir, spec) {
  if (!spec.startsWith(".")) {
    throw new InventoryError(`narrations 必须从期内部相对导入，收到：${spec}`);
  }
  const base = path.resolve(episodeDir, "src", spec);
  const candidates = [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")];
  for (const candidate of candidates) {
    if (path.extname(candidate) === "" && candidate === base) continue;
    if (await pathExists(candidate)) {
      const relative = path.relative(episodeDir, candidate);
      if (relative.startsWith("..")) throw new InventoryError(`narrations 越出期目录：${candidate}`);
      return candidate;
    }
  }
  throw new InventoryError(`narrations 文件不存在：${spec}`);
}

/** Evaluate a static string array source (e.g. narrations.ts) and return its values. */
export function evaluateStringArray(source, fileLabel = "narrations.ts") {
  const declaration = /(?:export\s+)?const\s+\w+\s*(?::[^=]+)?=\s*\[/.exec(source);
  if (!declaration) throw new InventoryError(`${fileLabel} 未找到静态数组声明`);
  const openIndex = declaration.index + declaration[0].lastIndexOf("[");
  const arraySource = extractBalanced(source, openIndex);
  if (!arraySource) throw new InventoryError(`${fileLabel} 数组括号不闭合`);
  let value;
  try {
    value = Function(`"use strict"; return (${arraySource});`)();
  } catch (error) {
    throw new InventoryError(`${fileLabel} 数组无法求值：${error.message}`);
  }
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    throw new InventoryError(`${fileLabel} 必须全部是字符串`);
  }
  return value;
}

export async function readNarrations(episodeDir, spec) {
  const file = await resolveNarrationsFile(episodeDir, spec);
  const source = await readFile(file, "utf8");
  const narrations = evaluateStringArray(source, path.relative(episodeDir, file));
  return { file, narrations };
}

/** Read project.json + src/entry.tsx and resolve chapter narration counts. */
export async function readEpisodePlan(episodesRoot, dirName) {
  const episodeDir = path.join(episodesRoot, dirName);
  const projectFile = path.join(episodeDir, "project.json");
  let project;
  try {
    project = JSON.parse(await readFile(projectFile, "utf8"));
  } catch (error) {
    return { dirName, episodeDir, excluded: { episode: dirName, status: null, entryExists: false, reason: `project.json 无法解析：${error.message}` } };
  }
  const status = typeof project.status === "string" ? project.status : null;
  const entryFile = path.join(episodeDir, "src", "entry.tsx");
  const entryExists = await pathExists(entryFile);
  if (!PLAYABLE_STATUSES.has(status)) {
    return {
      dirName,
      episodeDir,
      excluded: { episode: dirName, status, entryExists, reason: status === "planned" ? "planned 实例" : `status=${status ?? "缺失"} 不在 {in-progress, ready}` },
    };
  }
  if (!entryExists) {
    return { dirName, episodeDir, excluded: { episode: dirName, status, entryExists, reason: "无 src/entry.tsx" } };
  }

  let entry;
  try {
    entry = parseEntrySource(await readFile(entryFile, "utf8"));
  } catch (error) {
    throw new InventoryError(`${dirName}: ${error.message}`);
  }
  if (entry.id !== dirName) {
    throw new InventoryError(`${dirName}: entry.tsx 导出的 id 为 ${entry.id ?? "缺失"}，与目录名不一致`);
  }
  const chapters = [];
  let totalSteps = 0;
  for (const chapter of entry.chapters) {
    const { narrations, file } = await readNarrations(episodeDir, chapter.narrSpec);
    const totalStepsInChapter = narrations.length;
    if (totalStepsInChapter === 0) {
      throw new InventoryError(`${dirName}/${chapter.id}: narrations 为空`);
    }
    chapters.push({
      index: chapter.index,
      id: chapter.id,
      title: chapter.title,
      narrationsFile: path.relative(episodeDir, file),
      totalSteps: totalStepsInChapter,
      stepDurationsMs: chapter.stepDurationsMs,
    });
    totalSteps += totalStepsInChapter;
  }
  return {
    dirName,
    episodeDir,
    episode: dirName,
    project,
    status,
    title: entry.title ?? project.title ?? dirName,
    theme: typeof project.theme === "string" ? project.theme : null,
    chapters,
    totalChapters: chapters.length,
    totalSteps,
    excluded: null,
  };
}

/** Discover playable episodes under episodes/ and parse their registrations. */
export async function discoverInventory(episodesRoot) {
  const entries = await readdir(episodesRoot, { withFileTypes: true });
  const dirNames = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => EPISODE_DIR_PATTERN.test(name) && !EXCLUDED_EPISODE_DIRS.has(name))
    .sort((a, b) => a.localeCompare(b));

  const episodes = [];
  const excluded = [];
  for (const name of dirNames) {
    const plan = await readEpisodePlan(episodesRoot, name);
    if (plan.excluded) excluded.push(plan.excluded);
    else episodes.push(plan);
  }
  return {
    episodesRoot,
    episodes,
    excluded,
    totals: {
      episodes: episodes.length,
      chapters: episodes.reduce((sum, plan) => sum + plan.totalChapters, 0),
      steps: episodes.reduce((sum, plan) => sum + plan.totalSteps, 0),
    },
  };
}

export function selectEpisodes(inventory, selection) {
  if (selection.mode === "all") return inventory.episodes;
  const byName = new Map(inventory.episodes.map((plan) => [plan.episode, plan]));
  const excludedByName = new Map(inventory.excluded.map((item) => [item.episode, item]));
  const selected = [];
  const missing = [];
  for (const id of selection.ids) {
    const plan = byName.get(id);
    if (plan) {
      selected.push(plan);
      continue;
    }
    const exclusion = excludedByName.get(id);
    missing.push(exclusion ? `${id}（${exclusion.reason}）` : id);
  }
  if (missing.length > 0) {
    throw new InventoryError(`--episodes 指定的期次不可采集：${missing.join("、")}`);
  }
  return selected;
}

/**
 * Apply --chapters to every episode plan. Chapter `index` always stays the
 * runtime registration index; filtering only marks `selected`.
 * Episodes with zero selected chapters are dropped.
 */
export function selectChapters(plans, selection) {
  const wanted = selection.mode === "all" ? null : new Set(selection.ids);
  const result = [];
  for (const plan of plans) {
    const chapters = plan.chapters.map((chapter) => ({ ...chapter, selected: !wanted || wanted.has(chapter.id) }));
    const selectedChapters = chapters.filter((chapter) => chapter.selected);
    if (selectedChapters.length === 0) continue;
    result.push({
      ...plan,
      chapters,
      selectedChapters,
      selectedSteps: selectedChapters.reduce((sum, chapter) => sum + chapter.totalSteps, 0),
    });
  }
  if (wanted && result.length === 0) {
    throw new InventoryError(`--chapters 指定的章节 id 在选定期内均不存在：${[...wanted].join("、")}`);
  }
  return result;
}

export function summarizePlans(plans) {
  return {
    episodes: plans.length,
    chapters: plans.reduce((sum, plan) => sum + plan.selectedChapters.length, 0),
    steps: plans.reduce((sum, plan) => sum + plan.selectedSteps, 0),
  };
}

/** Build the report rows used by --dry-run (and by tests). */
export function buildDryRunRows(plans) {
  return plans.map((plan) => ({
    episode: plan.episode,
    status: plan.status,
    theme: plan.theme,
    chapterCount: plan.selectedChapters.length,
    totalChapters: plan.totalChapters,
    steps: plan.selectedSteps,
    chapterSteps: plan.chapters
      .filter((chapter) => chapter.selected)
      .map((chapter) => chapter.totalSteps),
  }));
}
