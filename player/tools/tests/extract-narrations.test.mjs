import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";

const execFileAsync = promisify(execFile);
const script = fileURLToPath(new URL("../extract-narrations.mjs", import.meta.url));

test("audio extraction uses available narration directories without inspecting chapter registration", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "webvideo-extract-"));
  const episode = path.join(root, "episodes", "episode-99");
  const chapters = path.join(episode, "src", "chapters");
  try {
    for (const name of ["01-opening", "02-extra", "03-empty"]) {
      await mkdir(path.join(chapters, name), { recursive: true });
    }
    await writeFile(path.join(episode, "project.json"), JSON.stringify({ status: "in-progress" }));
    await writeFile(path.join(episode, "src", "entry.tsx"), "export const CHAPTERS = buildChapters();\n");
    await writeFile(path.join(chapters, "01-opening", "narrations.ts"), 'export const narrations = ["【开场导入】\\n正文"];\n');
    await writeFile(path.join(chapters, "02-extra", "narrations.ts"), 'export const narrations = ["【本期总结】总结"];\n');
    const output = path.join(episode, "audio-segments.json");
    await writeFile(output, "old segments\n");

    await execFileAsync(process.execPath, [script, "--episode", "episode-99"], { env: { ...process.env, PLAYER_ROOT: root } });
    assert.match(await readFile(script, "utf8"), /未找到 CHAPTERS 注册，按旧草稿目录提取/);
    assert.deepEqual(JSON.parse(await readFile(output, "utf8")), [
      { chapter: "opening", step: 1, text: "【开场导入】\n正文", audio: "opening/1.mp3" },
      { chapter: "extra", step: 1, text: "【本期总结】总结", audio: "extra/1.mp3" },
    ]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("ready dynamic instances are rejected and planned instances do not overwrite output", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "webvideo-extract-"));
  try {
    const ready = path.join(root, "episodes", "episode-99");
    await mkdir(path.join(ready, "src", "chapters", "01-draft"), { recursive: true });
    await writeFile(path.join(ready, "project.json"), JSON.stringify({ status: "ready" }));
    await writeFile(path.join(ready, "src", "entry.tsx"), "export const CHAPTERS = buildChapters();\n");
    await writeFile(path.join(ready, "src", "chapters", "01-draft", "narrations.ts"), 'export const narrations = ["draft"];\n');
    await assert.rejects(
      execFileAsync(process.execPath, [script, "--episode", "episode-99"], { env: { ...process.env, PLAYER_ROOT: root } }),
      /ready 实例未找到 CHAPTERS 注册/,
    );

    const planned = path.join(root, "episodes", "episode-98");
    await mkdir(path.join(planned, "src"), { recursive: true });
    await writeFile(path.join(planned, "project.json"), JSON.stringify({ status: "planned" }));
    const output = path.join(planned, "audio-segments.json");
    await writeFile(output, "keep planned output\n");
    await execFileAsync(process.execPath, [script, "--episode", "episode-98"], { env: { ...process.env, PLAYER_ROOT: root } });
    assert.equal(await readFile(output, "utf8"), "keep planned output\n");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("registered chapters use CHAPTERS order, ids, and narrSpec, including silent steps", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "webvideo-extract-"));
  const episode = path.join(root, "episodes", "episode-99");
  const chapters = path.join(episode, "src", "chapters");
  try {
    await mkdir(path.join(chapters, "01-folder-name"), { recursive: true });
    await mkdir(path.join(chapters, "09-other-folder"), { recursive: true });
    await writeFile(path.join(episode, "project.json"), JSON.stringify({ status: "ready" }));
    await writeFile(path.join(episode, "src", "entry.tsx"), `
      export const id = "episode-99";
      import { narrations as later } from "./chapters/09-other-folder/narrations";
      import { narrations as first } from "./chapters/01-folder-name/narrations";
      export const CHAPTERS = [
        { id: "registered-later", narrations: later },
        { id: "registered-first", narrations: first },
      ];
    `);
    await writeFile(path.join(chapters, "01-folder-name", "narrations.ts"), `export const narrations = ["", "first"];
`);
    await writeFile(path.join(chapters, "09-other-folder", "narrations.ts"), `export const narrations = ["later"];
`);

    await execFileAsync(process.execPath, [script, "--episode", "episode-99"], { env: { ...process.env, PLAYER_ROOT: root } });
    assert.deepEqual(JSON.parse(await readFile(path.join(episode, "audio-segments.json"), "utf8")), [
      { chapter: "registered-later", step: 1, text: "later", audio: "registered-later/1.mp3" },
      { chapter: "registered-first", step: 2, text: "first", audio: "registered-first/2.mp3" },
    ]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("registered parse failures abort without falling back or overwriting output", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "webvideo-extract-"));
  const episode = path.join(root, "episodes", "episode-99");
  const chapters = path.join(episode, "src", "chapters", "01-folder");
  try {
    await mkdir(chapters, { recursive: true });
    await writeFile(path.join(episode, "project.json"), JSON.stringify({ status: "ready" }));
    await writeFile(path.join(episode, "src", "entry.tsx"), `
      export const id = "episode-99";
      import { narrations } from "./chapters/01-folder/narrations";
      export const CHAPTERS = [{ id: "registered", narrations: narrations }];
    `);
    await writeFile(path.join(chapters, "narrations.ts"), `export const narrations = [notStatic];
`);
    const output = path.join(episode, "audio-segments.json");
    await writeFile(output, "keep this output\n");

    await assert.rejects(
      execFileAsync(process.execPath, [script, "--episode", "episode-99"], { env: { ...process.env, PLAYER_ROOT: root } }),
      /narrations 不是可解析的标识符|数组无法求值|notStatic/,
    );
    assert.equal(await readFile(output, "utf8"), "keep this output\n");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("invalid episode arguments leave every manifest untouched", async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), "webvideo-extract-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const ids = ["episode-01", "episode-02", "_shared", "episode-design-reference", "unknown"];
  const manifest = (id) => path.join(root, "episodes", id, "audio-segments.json");
  for (const id of ids) {
    const dir = path.dirname(manifest(id));
    await mkdir(path.join(dir, "src", "chapters"), { recursive: true });
    await writeFile(path.join(dir, "project.json"), JSON.stringify({ status: "in-progress" }));
  }
  for (const args of [
    [], ["--episode"], ["--episode", ""], ["--episode", "--all"],
    ["--episode", "_shared"], ["--episode", "episode-design-reference"],
    ["--episode", "unknown"], ["--episode", "episode-01/../episode-02"],
    ["--episode", "episode-01", "--episode", "episode-02"],
  ]) {
    await t.test(JSON.stringify(args), async () => {
      for (const id of ids) await writeFile(manifest(id), id);
      const result = await execFileAsync(process.execPath, [script, ...args], {
        env: { ...process.env, PLAYER_ROOT: root },
      }).catch((error) => error);
      for (const id of ids) assert.equal(await readFile(manifest(id), "utf8"), id);
      assert.equal(result.code, 1);
      assert.match(result.stderr, /pnpm audio:extract -- --episode episode-XX/);
    });
  }
});
