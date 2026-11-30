import path from "node:path";
import process from "node:process";
import {
  applyCoverNarration,
  checkCoverNarration,
  CoverNarrationError,
} from "./cover-narration.mjs";

function parseArgs(argv) {
  if (argv[0] === "--") argv = argv.slice(1);
  const values = { check: false, help: false };
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value === "--help" || value === "-h") {
      values.help = true;
      continue;
    }
    if (value === "--check") {
      values.check = true;
      continue;
    }
    if (!value?.startsWith("--")) continue;
    const [key, inline] = value.slice(2).split("=", 2);
    values[key.replace(/-([a-z])/gu, (_, letter) => letter.toUpperCase())] = inline ?? argv[++index] ?? "";
  }
  return values;
}

function usage() {
  return `封面口播接入（cover-narration/v1）

Usage:
  pnpm cover:narration -- --episode <episode-id> [--check]

说明:
  读取 episodes/<id>/inputs/approved-cover-narration.txt（已批准正式输入），
  把封面章节接入为 1 个口播 step：
    - src/chapters/00-cover/narrations.ts 逐字写入该文本，数组长度为 1；
    - outline.md 封面行改为 ## 0. cover — 封面（1 step · ~<T>s）；
    - src/entry.tsx 封面章节对象移除 stepDurationsMs: [15000]。
  没有该文件的旧实例保持 15 秒静默封面；apply 为 no-op。

  --check  只校验输入与三处状态是否同步；不一致时退出码 1。

退出码:
  0  已接入 / 已同步 / legacy 静默封面
  1  输入无效、实例结构缺失或三处状态不一致
`;
}

function formatTiming(timing) {
  return timing ? `1 step · ~${timing.target_seconds}s` : "1 step";
}

function warn(episodeId, warning) {
  console.warn(`WARN  ${episodeId}: [${warning.code}] ${warning.detail}`);
}

function printIssues(episodeId, issues) {
  console.error(`${episodeId}: 封面口播状态不一致（--check 失败）`);
  for (const issue of issues) {
    const detail = issue.detail ?? `expected=${JSON.stringify(issue.expected)} actual=${JSON.stringify(issue.actual)}`;
    console.error(`  - [${issue.code}] ${issue.path}: ${detail}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(usage());
    return 0;
  }
  if (!args.episode) {
    console.error(usage());
    return 1;
  }
  const root = path.resolve(process.env.PLAYER_ROOT ?? process.cwd());
  const episodeId = args.episode;
  if (args.check) {
    const result = await checkCoverNarration({ root, episodeId });
    for (const warning of result.warnings) {
      warn(episodeId, warning);
    }
    if (result.status === "invalid") {
      console.error(`${episodeId}: 封面口播输入无效（${result.input}）`);
      for (const issue of result.issues) console.error(`  - [${issue.code}] ${issue.detail}`);
      return 1;
    }
    if (result.status === "mismatch") {
      printIssues(episodeId, result.issues);
      return 1;
    }
    if (result.status === "legacy-silent") {
      console.log(`${episodeId}: 无 approved-cover-narration.txt，静默 15 秒旧实例（legacy）；检查通过`);
      return 0;
    }
    console.log(`${episodeId}: 封面口播一致（${formatTiming(result.timing)}）`);
    return 0;
  }
  const result = await applyCoverNarration({ root, episodeId });
  for (const warning of result.warnings) warn(episodeId, warning);
  if (result.status === "legacy-silent") {
    console.log(`${episodeId}: 未找到 approved-cover-narration.txt，保持 15 秒静默封面（legacy），未改动`);
    return 0;
  }
  if (result.status === "unchanged") {
    console.log(`${episodeId}: 封面口播已同步，无改动（${formatTiming(result.timing)}）`);
    return 0;
  }
  console.log(`${episodeId}: 已接入封面口播（${formatTiming(result.timing)}）：${result.changed.join(", ")}`);
  return 0;
}

try {
  process.exitCode = await main();
} catch (error) {
  const detail = error instanceof CoverNarrationError
    ? `[${error.detail.code}] ${error.detail.path}: expected=${JSON.stringify(error.detail.expected)} actual=${JSON.stringify(error.detail.actual)}`
    : error?.stack ?? String(error);
  console.error(`封面口播处理失败：${detail}`);
  process.exitCode = 1;
}
