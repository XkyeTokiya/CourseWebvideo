import { access, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import {
  evaluateStringArray,
  InventoryError,
  parseEntrySource,
  resolveNarrationsFile,
} from "./capture-final-steps/lib/inventory.mjs";

const root = path.resolve(process.env.PLAYER_ROOT ?? process.cwd());
const episodesRoot = path.join(root, "episodes");

async function exists(file) {
  try { await access(file); return true; } catch { return false; }
}
async function chapterIds(episodeDir) {
  const chapters = path.join(episodeDir, "src", "chapters");
  const dirs = await readdir(chapters, { withFileTypes: true });
  return dirs.filter((entry) => entry.isDirectory()).sort((a, b) => a.name.localeCompare(b.name));
}
function parseNarrations(source, label) {
  const declaration = /export\s+const\s+narrations\b/.exec(source);
  if (!declaration) throw new InventoryError(`${label}: 未找到 narrations 数组`);
  return evaluateStringArray(source.slice(declaration.index), label);
}
async function readRegisteredNarrations(episodeDir, spec) {
  const file = await resolveNarrationsFile(episodeDir, spec);
  const source = await readFile(file, "utf8");
  return { file, narrations: parseNarrations(source, path.relative(episodeDir, file)) };
}
async function extractRegistered(episodeDir, id) {
  const entryFile = path.join(episodeDir, "src", "entry.tsx");
  const source = await readFile(entryFile, "utf8");
  const entry = parseEntrySource(source);
  if (entry.id !== id) throw new InventoryError(`${id}: entry.tsx 导出的 id 为 ${entry.id ?? "缺失"}，与目录名不一致`);
  if (entry.chapters.length === 0) throw new InventoryError(`${id}: CHAPTERS 注册为空，拒绝覆盖现有清单`);
  const chapters = [];
  let silent = 0;
  for (const chapter of entry.chapters) {
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(chapter.id) || chapter.id === ".." || chapter.id === ".") {
      throw new InventoryError(`${id}: 章节 id 不安全：${chapter.id}`);
    }
    const { narrations } = await readRegisteredNarrations(episodeDir, chapter.narrSpec);
    const chapterId = chapter.id;
    if (narrations.length === 0) throw new InventoryError(`${id}/${chapterId}: narrations 为空`);
    narrations.forEach((text, index) => {
      if (!text.trim()) { silent += 1; return; }
      chapters.push({
        chapter: chapterId,
        step: index + 1,
        text,
        audio: `${chapterId}/${index + 1}.mp3`,
      });
    });
  }
  return { segments: chapters, silent };
}

async function extractLegacyDraft(episodeDir, id) {
  console.log(`${id}: 未找到 CHAPTERS 注册，按旧草稿目录提取（仅兼容 in-progress 草稿）`);
  const segments = [];
  let silent = 0;
  for (const folder of await chapterIds(episodeDir)) {
    const file = path.join(episodeDir, "src", "chapters", folder.name, "narrations.ts");
    if (!(await exists(file))) continue;
    const source = await readFile(file, "utf8");
    const narrations = parseNarrations(source, path.relative(root, file));
    const chapter = folder.name.replace(/^\d+-/, "");
    narrations.forEach((text, index) => {
      if (!text.trim()) { silent += 1; return; }
      segments.push({ chapter, step: index + 1, text, audio: `${chapter}/${index + 1}.mp3` });
    });
  }
  return { segments, silent };
}
async function extract(id) {
  const episodeDir = path.join(episodesRoot, id);
  const projectPath = path.join(episodeDir, "project.json");
  const project = JSON.parse(await readFile(projectPath, "utf8"));
  if (project.status === "planned") {
    console.log(`${id}: skipped planned instance`);
    return;
  }
  const entryFile = path.join(episodeDir, "src", "entry.tsx");
  const entrySource = await exists(entryFile) ? await readFile(entryFile, "utf8") : "";
  const registered = /export\s+const\s+CHAPTERS\b[^=]*=\s*\[/.test(entrySource);
  if (!registered && project.status !== "in-progress") {
    throw new Error(`${id}: ready 实例未找到 CHAPTERS 注册`);
  }
  let result;
  if (registered) result = await extractRegistered(episodeDir, id);
  else result = await extractLegacyDraft(episodeDir, id);
  const output = path.join(episodeDir, "audio-segments.json");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, `${JSON.stringify(result.segments, null, 2)}\n`);
  console.log(`${id}: extracted ${result.segments.length} segments, skipped ${result.silent} silent steps`);
}

const args = process.argv.slice(process.argv[2] === "--" ? 3 : 2);
const [flag, requested] = args;
if (args.length !== 2 || flag !== "--episode" || !/^episode-\d{2}$/.test(requested)) {
  console.error("请指定单集。用法：pnpm audio:extract -- --episode episode-XX");
  process.exitCode = 1;
} else if (!(await exists(episodesRoot))) {
  console.error("找不到 episodes/ 目录");
  process.exitCode = 1;
} else {
  await extract(requested);
}
