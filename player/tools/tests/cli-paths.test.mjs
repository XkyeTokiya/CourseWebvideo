import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, rm, symlink } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

test("CLI entry points run through a linked checkout", async (t) => {
  const base = path.resolve(import.meta.dirname, "../../../.tmp/tests/cli-paths");
  await mkdir(base, { recursive: true });
  const root = await mkdtemp(path.join(base, "checkout-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const player = path.join(root, "player");
  for (const file of [
    "tools/audit-audio.mjs", "tools/capture-final-steps/lib/inventory.mjs",
    "tools/courseplay-handoff.mjs", "docs/handoff-v4-error-catalog.json",
    "tools/courseplay-phase1.mjs", "tools/cover-narration.mjs",
  ]) {
    await mkdir(path.dirname(path.join(player, file)), { recursive: true });
    await copyFile(path.resolve(import.meta.dirname, "../..", file), path.join(player, file));
  }
  await mkdir(path.join(player, "episodes"));
  await symlink(player, path.join(root, "linked"), "junction");
  for (const [tool, expected, pattern] of [
    ["courseplay-phase1", 1, /PHASE1_INPUT_MISSING/],
    ["courseplay-handoff", 1, /HV4_INPUT_MISSING/],
    ["audit-audio", 0, /steps: 0/],
  ]) {
    await t.test(tool, () => {
      const result = spawnSync(process.execPath, [`linked/tools/${tool}.mjs`], { cwd: root, encoding: "utf8" });
      assert.equal(result.status, expected, result.stderr);
      assert.match(result.stdout + result.stderr, pattern);
    });
  }
});
