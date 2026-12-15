import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { audit } from "../audit-audio.mjs";

test("audio audit distinguishes legacy segment keys, silent steps and missing playback files", async t => {
  const base = path.resolve("../.tmp/tests/audio-audit");
  await mkdir(base, { recursive: true });
  const root = await mkdtemp(path.join(base, "sample-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const dir = path.join(root, "episode-01");
  await mkdir(path.join(root, "episode-design-reference"));
  await mkdir(path.join(dir, "src/chapters/01-a001"), { recursive: true });
  await writeFile(path.join(dir, "project.json"), '{"status":"ready"}');
  await writeFile(path.join(dir, "src/entry.tsx"), [
    'import { narrations } from "./chapters/01-a001/narrations";',
    'export const id = "episode-01";',
    'export const CHAPTERS = [{ id: "01-a001", narrations: narrations }];',
  ].join("\n"));
  await writeFile(path.join(dir, "src/chapters/01-a001/narrations.ts"), 'export const narrations = ["", "hello"];');
  const segments = path.join(dir, "audio-segments.json");
  await writeFile(segments, '[{"chapter":"a001","step":2,"text":"hello","audio":"a001/2.mp3"}]');
  assert.deepEqual(await audit(root), { steps: 1, mismatches: 1, missing: 1, differences: 0, extras: 0 });
  await mkdir(path.join(dir, "media/audio/01-a001"), { recursive: true });
  await writeFile(path.join(dir, "media/audio/01-a001/2.mp3"), "fixture");
  await writeFile(segments, '[{"chapter":"01-a001","step":2,"text":"hello","audio":"01-a001/2.mp3"}]');
  assert.deepEqual(await audit(root), { steps: 1, mismatches: 0, missing: 0, differences: 0, extras: 0 });
});
