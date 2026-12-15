// Read-only comparison. Match by chapter and step, never by array position.
import { readFile, readdir, stat } from "node:fs/promises";
import { realpathSync } from "node:fs";
import path from "node:path";
import { parseEntrySource, readNarrations } from "./capture-final-steps/lib/inventory.mjs";

import { fileURLToPath } from "node:url";

export async function audit(root) {
  const ids = (await readdir(root)).filter(id => /^episode-\d{2}$/.test(id)).sort();
  let steps = 0, mismatches = 0, missing = 0, differences = 0, extras = 0;
  for (const id of ids) {
    const dir = path.join(root, id);
    const read = file => readFile(path.join(dir, file), "utf8");
    if (JSON.parse(await read("project.json")).status === "planned") continue;
    const entry = parseEntrySource(await read("src/entry.tsx"));
    const segments = JSON.parse(await read("audio-segments.json").catch(error => {
      if (error.code === "ENOENT") return "[]";
      throw error;
    }));
    const index = new Map(segments.map(row => [row.chapter + "/" + row.step, row]));
    if (index.size !== segments.length) throw new Error(id + " 分段键重复");
    const registered = new Set(entry.chapters.map(c => c.id));
    const before = [mismatches, missing, differences];
    for (const chapter of entry.chapters) {
      const { narrations, file: source } = await readNarrations(dir, chapter.narrSpec);
      for (const [i, text] of narrations.entries()) {
        if (!text.trim()) continue;
        steps++;
        const key = chapter.id + "/" + (i + 1);
        const legacy = path.basename(path.dirname(source)).replace(/^\d+-/, "");
        const lookup = index.has(key) || registered.has(legacy) ? key : legacy + "/" + (i + 1);
        const segment = index.get(lookup);
        index.delete(lookup);
        if (segment?.chapter !== chapter.id || segment?.audio !== key + ".mp3") mismatches++;
        if (segment?.text !== text) differences++;
        const file = await stat(path.join(dir, "media/audio", key + ".mp3")).catch(error => {
          if (error.code !== "ENOENT") throw error;
        });
        if (!file?.isFile() || !file.size) missing++;
      }
    }
    extras += index.size;
    const counts = [mismatches - before[0], missing - before[1], differences - before[2], index.size];
    if (counts.some(Boolean)) console.log(id, "清单路径 / 播放路径缺文件 / 文本差异或缺段 / 多余分段", ...counts);
  }
  return { steps, mismatches, missing, differences, extras };
}

const isMain = import.meta.main ?? (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url));
if (isMain) {
  const result = await audit(path.resolve(import.meta.dirname, "../episodes"));
  console.log(result);
  if (result.mismatches || result.missing || result.differences || result.extras) process.exitCode = 1;
}
