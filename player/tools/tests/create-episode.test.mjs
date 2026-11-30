import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import test from "node:test";
import { inspectCoverEntry, parseNarrationsArray } from "../cover-narration.mjs";

const execFileAsync = promisify(execFile);
const playerRoot = path.resolve(import.meta.dirname, "../..");
const cli = path.join(playerRoot, "tools", "create-episode.mjs");
const coverText = "企业节点里存着注册、业务、主数据这些内容，真正的难题是让它们在节点之间持续可管理、可上报、可追溯。";

async function fixture() {
  const root = await mkdtemp(path.join(tmpdir(), "episode-new-"));
  await mkdir(path.join(root, ".agents", "skills", "web-video-presentation", "themes", "fixture"), { recursive: true });
  await writeFile(path.join(root, ".agents", "skills", "web-video-presentation", "themes", "fixture", "theme.json"), "{}\n");
  await writeFile(path.join(root, ".agents", "skills", "web-video-presentation", "themes", "fixture", "tokens.css"), ":root {}\n");
  await cp(path.join(playerRoot, "templates", "episode"), path.join(root, "templates", "episode"), { recursive: true });
  return { root, cleanup: () => rm(root, { recursive: true, force: true }) };
}

async function createEpisode(ctx, id) {
  return execFileAsync(process.execPath, [cli, "--id", id, "--theme", "fixture"], {
    env: { ...process.env, PLAYER_ROOT: ctx.root },
  });
}

async function seedCoverInput(ctx, id, content) {
  const inputs = path.join(ctx.root, "episodes", id, "inputs");
  await mkdir(inputs, { recursive: true });
  await writeFile(path.join(inputs, "approved-cover-narration.txt"), content);
}

const episodeEntry = (root, id) => readFile(path.join(root, "episodes", id, "src", "entry.tsx"), "utf8");
const episodeNarrations = (root, id) => readFile(path.join(root, "episodes", id, "src", "chapters", "00-cover", "narrations.ts"), "utf8");

test("episode:new applies an already-published cover narration after copying the template", async (t) => {
  const ctx = await fixture(); t.after(ctx.cleanup);
  const id = "episode-with-cover";
  await seedCoverInput(ctx, id, `${coverText}\n`);
  const { stdout } = await createEpisode(ctx, id);
  assert.match(stdout, /已创建 episodes\/episode-with-cover/u);
  assert.match(stdout, /封面口播：已接入（1 step · ~\d+s）/u);
  assert.match(stdout, /outline\.md 仍是原始模板/u);
  const project = JSON.parse(await readFile(path.join(ctx.root, "episodes", id, "project.json"), "utf8"));
  assert.equal(project.id, id);
  assert.equal(project.status, "planned");
  const parsed = parseNarrationsArray(await episodeNarrations(ctx.root, id));
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.narrations, [coverText]);
  const entry = inspectCoverEntry(await episodeEntry(ctx.root, id));
  assert.equal(entry.ok, true);
  assert.equal(entry.hasStepDurationsMs, false, "narrated cover must drop stepDurationsMs");
  // outline 保持原始模板，Phase 1 init 再生成封面行
  assert.equal(
    await readFile(path.join(ctx.root, "episodes", id, "outline.md"), "utf8"),
    await readFile(path.join(playerRoot, "templates", "episode", "outline.md"), "utf8"),
  );
});

test("episode:new keeps the silent legacy cover when no input exists", async (t) => {
  const ctx = await fixture(); t.after(ctx.cleanup);
  const id = "episode-no-cover";
  const { stdout } = await createEpisode(ctx, id);
  assert.doesNotMatch(stdout, /封面口播：已接入/u);
  const parsed = parseNarrationsArray(await episodeNarrations(ctx.root, id));
  assert.deepEqual(parsed.narrations, [""]);
  const entry = inspectCoverEntry(await episodeEntry(ctx.root, id));
  assert.equal(entry.hasStepDurationsMs, true);
  assert.equal(entry.stepDurationsMs, "[15000]");
});

test("episode:new fails fast on malformed cover input but keeps the created instance", async (t) => {
  const ctx = await fixture(); t.after(ctx.cleanup);
  const id = "episode-bad-cover";
  await seedCoverInput(ctx, id, "第一段。\n\n第二段。\n");
  await assert.rejects(
    () => createEpisode(ctx, id),
    (error) => error.code === 1
      && /封面口播接入失败/u.test(error.stderr)
      && /COVER_MULTI_PARAGRAPH/u.test(error.stderr)
      && /pnpm cover:narration -- --episode episode-bad-cover/u.test(error.stderr),
  );
  const project = JSON.parse(await readFile(path.join(ctx.root, "episodes", id, "project.json"), "utf8"));
  assert.equal(project.id, id);
  const parsed = parseNarrationsArray(await episodeNarrations(ctx.root, id));
  assert.deepEqual(parsed.narrations, [""], "invalid input must not be written into narrations.ts");
});
