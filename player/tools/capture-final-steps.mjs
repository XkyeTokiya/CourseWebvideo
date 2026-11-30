#!/usr/bin/env node
// Batch capture of every chapter's final-step stage frame for the player.
//
//   node tools/capture-final-steps.mjs --help
//   node tools/capture-final-steps.mjs --dry-run
//   node tools/capture-final-steps.mjs --episodes episode-06 --out ../.tmp/validation --date 20261126
//
// The inventory comes from each episode's runtime src/entry.tsx registration.
// Screenshots are captured through the real /play route (progress-bar clicks),
// then validated and turned into paged overview.jpg contact sheets.
import { access, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { captureEpisode } from "./capture-final-steps/lib/capture.mjs";
import { CdpBrowser } from "./capture-final-steps/lib/cdp.mjs";
import {
  capturePaths,
  CliError,
  derivePort,
  HELP_TEXT,
  parseCliArgs,
} from "./capture-final-steps/lib/cli.mjs";
import { ensureDevServer } from "./capture-final-steps/lib/dev-server.mjs";
import {
  discoverInventory,
  InventoryError,
  selectChapters,
  selectEpisodes,
} from "./capture-final-steps/lib/inventory.mjs";
import { buildBatchSummary, buildSelfCheck } from "./capture-final-steps/lib/manifest.mjs";
import { batchSummaryPath } from "./capture-final-steps/lib/naming.mjs";
import { composeEpisodeOverviews } from "./capture-final-steps/lib/overview.mjs";
import {
  buildDryRunReport,
  createLogger,
  formatDuration,
  formatDryRunText,
  formatEpisodeSummary,
  formatFailures,
} from "./capture-final-steps/lib/report.mjs";

async function assertPlayerRoot(playerRoot) {
  const required = [
    path.join(playerRoot, "package.json"),
    path.join(playerRoot, "tools", "dev.mjs"),
    path.join(playerRoot, "episodes"),
  ];
  for (const target of required) {
    try {
      await access(target);
    } catch {
      throw new CliError(`不是 player/ 根目录（缺少 ${target}）；请在 player/ 下运行或使用 --player-root`);
    }
  }
  let packageName = null;
  try {
    packageName = JSON.parse(await readFile(path.join(playerRoot, "package.json"), "utf8")).name;
  } catch {
    packageName = null;
  }
  if (packageName !== "webvideo-studio") {
    throw new CliError(`playerRoot 的 package.json.name 不是 webvideo-studio：${playerRoot}`);
  }
  return playerRoot;
}

function excludedLine(excluded) {
  if (excluded.length === 0) return "排除：无";
  return `排除：${excluded.map((item) => `${item.episode}（${item.reason}）`).join("、")}`;
}

async function writeJsonAtomic(filePath, value) {
  const temporary = `${filePath}.tmp-${process.pid}`;
  await writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, "utf8");
  await rename(temporary, filePath);
}

async function runBatch({ options, plans, report, paths, logger }) {
  const startedAt = new Date();
  const port = derivePort(options.baseUrl);
  const episodeResults = [];
  const overviewFiles = [];
  const overviewFailures = [];
  let devServer = null;
  let browser = null;
  let interrupted = false;

  const stopEverything = async () => {
    if (browser) {
      try {
        await browser.close();
      } catch {
        /* ignore */
      }
      browser = null;
    }
    if (devServer && !options.keepServer) {
      try {
        await devServer.stop();
      } catch {
        /* ignore */
      }
      devServer = null;
    }
  };
  const onSignal = () => {
    interrupted = true;
    logger.warn("收到中断信号，停止浏览器与 dev server…");
    stopEverything().finally(() => process.exit(130));
  };
  process.once("SIGINT", onSignal);
  process.once("SIGTERM", onSignal);

  try {
    devServer = await ensureDevServer({
      playerRoot: paths.playerRoot,
      port,
      baseUrl: options.baseUrl,
      runtimeDir: paths.runtimeDir,
      logger,
    });
    browser = await CdpBrowser.launch({
      executablePath: options.browserPath,
      userDataDir: path.join(paths.runtimeDir, `chromium-profile-${port}`),
      logPath: path.join(paths.runtimeDir, `capture-chromium-${options.date}.log`),
    });

    let nextIndex = 0;
    const worker = async () => {
      while (!interrupted) {
        const index = nextIndex;
        nextIndex += 1;
        if (index >= plans.length) return;
        const plan = plans[index];
        await logger.info(`开始采集 ${plan.episode}（${plan.selectedChapters.length} 章 / ${plan.selectedSteps} 张）`);
        const result = await captureEpisode({
          browser,
          baseUrl: options.baseUrl,
          plan,
          options,
          outDir: paths.outDir,
          logger,
        });
        episodeResults[index] = result;
        await logger.info(formatEpisodeSummary({
          episode: result.episode,
          counts: result.counts,
          durationMs: result.durationMs,
        }));
        if (result.loadError) await logger.error(`${result.episode} 页面级失败：${result.loadError}`);
      }
    };
    const workerCount = Math.max(1, Math.min(options.concurrency, plans.length));
    await Promise.all(Array.from({ length: workerCount }, worker));
    const results = episodeResults.filter(Boolean);

    // Contact sheets are built only after the whole capture batch is done.
    for (const result of results) {
      if (interrupted) break;
      const composed = await composeEpisodeOverviews({ browser, result, options, logger });
      result.overviewFiles = composed.files;
      overviewFiles.push(...composed.files.map((file) => path.join(result.dir, file)));
      overviewFailures.push(...composed.failures);
    }

    const finishedAt = new Date();
    const selfCheck = buildSelfCheck({
      episodes: results.map((result) => ({ episode: result.episode, manifest: result.manifest })),
      overviewCount: overviewFiles.length,
      chapterPlanCount: report.totals.chapters,
      screenshotPlanCount: report.totals.screenshots,
    });
    const summary = buildBatchSummary({
      date: options.date,
      baseUrl: options.baseUrl,
      startedAt: startedAt.toISOString(),
      finishedAt: finishedAt.toISOString(),
      episodes: results.map((result) => ({
        episode: result.episode,
        status: result.status,
        manifest: result.manifest,
        durationMs: result.durationMs,
        manifestDir: result.dir,
        overviewFiles: result.overviewFiles ?? [],
      })),
      overviews: overviewFiles,
      selfCheck,
      devServer: {
        port,
        baseUrl: options.baseUrl,
        logPath: devServer?.logPath ?? null,
        pid: devServer?.pid ?? null,
        adopted: devServer?.adopted ?? false,
        stopped: !options.keepServer,
      },
    });
    summary.playerRoot = paths.playerRoot;
    summary.outDir = paths.outDir;
    summary.chapterPlanCount = report.totals.chapters;
    summary.screenshotPlanCount = report.totals.screenshots;
    summary.overviewFailures = overviewFailures;
    summary.runLogPath = logger.logFile ?? null;
    summary.interrupted = interrupted;
    await mkdir(paths.batchDir, { recursive: true });
    await writeJsonAtomic(batchSummaryPath({ outDir: paths.outDir, date: options.date }), summary);
    return { summary, results, overviewFiles, overviewFailures };
  } finally {
    process.removeListener("SIGINT", onSignal);
    process.removeListener("SIGTERM", onSignal);
    await stopEverything();
  }
}

function printSummary({ summary, options }) {
  const lines = [];
  lines.push("");
  lines.push("采集完成");
  lines.push(`  期 / 章 / 张数：${summary.totals.episodes} / ${summary.totals.chapters} / ${summary.totals.screenshots}（计划 ${summary.screenshotPlanCount}）`);
  lines.push(`  manifest：ok ${summary.totals.ok}，error ${summary.totals.error}，pending ${summary.totals.pending}，跳过 ${summary.totals.skipped}`);
  lines.push(`  页面级失败：${summary.totals.loadErrors}`);
  lines.push(`  overview：${summary.totals.overviews} 张，失败 ${summary.overviewFailures.length}`);
  lines.push(`  总耗时：${formatDuration(summary.durationMs)}`);
  lines.push(`  汇总：${batchSummaryPath({ outDir: summary.outDir, date: summary.date })}`);
  lines.push(`  dev server 日志：${summary.devServer?.logPath ?? "（未启动）"}`);
  lines.push(`  运行日志：${summary.runLogPath ?? "（无）"}`);
  lines.push("");
  if (summary.selfCheck) {
    lines.push(`自检：${summary.selfCheck.ok ? "通过" : "未通过"}${summary.selfCheck.problems.length > 0 ? `（${summary.selfCheck.problems.join("；")}）` : ""}`);
    lines.push(`  截图文件 ${summary.selfCheck.screenshotFiles}，尺寸 ${JSON.stringify(summary.selfCheck.dimensions)}，overview ${summary.selfCheck.overviewCount}`);
  }
  const failures = [...summary.failures];
  for (const failure of summary.overviewFailures) {
    failures.push({ episode: failure.episode, error: `overview：${failure.error}` });
  }
  lines.push("");
  lines.push(formatFailures(failures));
  if (options.keepServer) lines.push("dev server 按 --keep-server 保留。");
  return lines.join("\n");
}

async function main() {
  let options;
  try {
    options = parseCliArgs();
  } catch (error) {
    if (error instanceof CliError) {
      process.stderr.write(`${error.message}\n`);
      process.exitCode = 2;
      return;
    }
    throw error;
  }
  if (options.help) {
    process.stdout.write(`${HELP_TEXT}\n`);
    return;
  }

  const playerRoot = path.resolve(options.playerRoot ?? process.cwd());
  await assertPlayerRoot(playerRoot);
  const paths = capturePaths(options, playerRoot);
  paths.playerRoot = playerRoot;
  await mkdir(paths.runtimeDir, { recursive: true });
  const logger = createLogger({
    json: options.json,
    logFile: path.join(paths.runtimeDir, `capture-final-steps-${options.date}.log`),
  });

  try {
    const inventory = await discoverInventory(path.join(playerRoot, "episodes"));
    const plans = selectChapters(selectEpisodes(inventory, options.episodes), options.chapters);
    const report = buildDryRunReport(plans);

    if (options.dryRun) {
      if (options.json) {
        process.stdout.write(`${JSON.stringify({
          date: options.date,
          outDir: paths.outDir,
          totals: report.totals,
          rows: report.rows,
          excluded: inventory.excluded,
        }, null, 2)}\n`);
      } else {
        process.stdout.write(`${formatDryRunText(report)}\n${excludedLine(inventory.excluded)}\n`);
      }
      return;
    }

    await logger.info(`清单：${report.totals.episodes} 期 / ${report.totals.chapters} 章 / ${report.totals.steps} 步；预计 ${report.totals.screenshots} 张末步截图`);
    await logger.info(`输出：${paths.outDir}`);
    const { summary, results } = await runBatch({ options, plans, report, paths, logger });
    if (options.json) {
      process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
    } else {
      process.stdout.write(`${printSummary({ summary, options })}\n`);
    }
    const failed = summary.failures.length > 0
      || summary.overviewFailures.length > 0
      || (summary.selfCheck && !summary.selfCheck.ok)
      || results.some((result) => result.status !== "ok")
      || summary.interrupted;
    process.exitCode = failed ? 1 : 0;
  } catch (error) {
    if (error instanceof InventoryError || error instanceof CliError) {
      await logger.error(error.message);
    } else {
      await logger.error(`采集失败：${error?.stack ?? error}`);
    }
    process.exitCode = 1;
  } finally {
    await logger.flush();
  }
}

await main();
