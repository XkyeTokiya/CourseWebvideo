// CLI argument parsing for tools/capture-final-steps.mjs.
// Pure functions only: no filesystem, no browser, no process exit.
import path from "node:path";
import process from "node:process";

export const DEFAULT_BASE_URL = "http://127.0.0.1:5199";
export const DEFAULT_OUT = "../.tmp/validation";
export const DEFAULT_SETTLE_MS = 500;
export const DEFAULT_TIMEOUT_MS = 20000;
export const DEFAULT_CONCURRENCY = 1;
export const DEFAULT_OVERVIEW_COLUMNS = 2;
export const MAX_CONCURRENCY = 4;
export const MAX_OVERVIEW_COLUMNS = 4;
export const MAX_OVERVIEW_CELLS = 72;
export const CAPTURE_WIDTH = 1920;
export const CAPTURE_HEIGHT = 1080;
export const CAPTURE_DEVICE_SCALE_FACTOR = 1;
export const MIN_PNG_BYTES = 10 * 1024;
export const DEFAULT_BROWSER_PATH = "/usr/bin/chromium";

export class CliError extends Error {
  constructor(message) {
    super(message);
    this.name = "CliError";
  }
}

export const HELP_TEXT = `批量采集每期每章最后一步的 1920×1080 舞台截图（含封面）。

用法：
  node tools/capture-final-steps.mjs [选项]

选项：
  --base-url <url>         dev server 地址（默认 ${DEFAULT_BASE_URL}）
  --episodes <all|ids>     all 或逗号分隔期次，如 episode-25,episode-06（默认 all）
  --chapters <all|ids>     all 或逗号分隔章节 id，如 cover,a001（默认 all）
  --out <dir>              输出根目录（默认 ${DEFAULT_OUT}，相对 player/）
  --date <YYYYMMDD>        输出日期戳（默认今天）
  --settle-ms <n>          稳定等待毫秒（默认 ${DEFAULT_SETTLE_MS}）
  --timeout-ms <n>         页面/单章等待超时毫秒（默认 ${DEFAULT_TIMEOUT_MS}）
  --concurrency <n>        并行采集期数（默认 ${DEFAULT_CONCURRENCY}，最大 ${MAX_CONCURRENCY}）
  --overview-columns <n>   overview.jpg 列数（默认 ${DEFAULT_OVERVIEW_COLUMNS}，最大 ${MAX_OVERVIEW_COLUMNS}）
  --force                  覆盖已有且校验通过的截图
  --dry-run                只打印期-章-步清单与预计张数，不启动浏览器 / dev server
  --json                   --dry-run 输出 JSON 清单；采集结束输出 summary JSON
  --keep-server            采集结束后保留本工具启动的 dev server
  --browser <path>         Chromium 可执行文件（默认 ${DEFAULT_BROWSER_PATH}）
  --player-root <dir>      播放器根目录（默认当前目录，供测试使用）
  -h, --help               显示本帮助

产物：
  <out>/<episode>/final-steps-<date>/*.png + manifest.json + overview*.jpg
  <out>/batch-check-<date>/capture/summary.json
  服务日志与 PID：.tmp/runtime/player/capture-dev-<port>.log / .pid

清单口径：
  - 期：episodes/episode-* 且 project.json.status ∈ {in-progress, ready} 且存在 src/entry.tsx；
    排除 _shared、episode-design-reference、planned。
  - 章：运行时 src/entry.tsx 注册的 CHAPTERS（含 cover），按注册顺序，不扫描目录、不推断进度。
  - 最终 step：该章 narrations 的最后一项；文件名与报告使用 1 基步号。

行为：
  - 复用单个专用 dev server（默认 5199），结束停止；并发运行不重复启动。
  - 每期新建浏览器上下文并清空 localStorage；裁切 .stage-frame（严格 0,0,1920,1080）。
  - 稳定等待会先把有限 CSS 动画 / 过渡 finish 到终态（最多 5 轮），避免长 delay 入场未完成；无限循环动画不受影响，再叠加 --settle-ms。
  - 单章失败记录 error 并继续；有失败时退出码非 0，末尾打印失败清单。
  - 截图完成后再批量拼 overview.jpg；原图保留。`;

function todayStamp(now = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
}

function parseInteger(raw, flag, { min, max }) {
  if (!/^-?\d+$/.test(String(raw))) {
    throw new CliError(`${flag} 需要整数，收到：${raw}`);
  }
  const value = Number(raw);
  if (value < min || value > max) {
    throw new CliError(`${flag} 必须在 ${min}–${max} 之间，收到：${raw}`);
  }
  return value;
}

export function parseSelection(raw, flag) {
  const text = String(raw ?? "").trim();
  if (!text) throw new CliError(`${flag} 不能为空`);
  if (text === "all") return { mode: "all", ids: [] };
  const ids = [];
  for (const part of text.split(",")) {
    const id = part.trim();
    if (!id) throw new CliError(`${flag} 含空项：${raw}`);
    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) {
      throw new CliError(`${flag} 项格式不合法：${id}（只允许小写字母、数字、连字符）`);
    }
    if (!ids.includes(id)) ids.push(id);
  }
  if (ids.length === 0) throw new CliError(`${flag} 未解析出有效项：${raw}`);
  return { mode: "list", ids };
}

export function derivePort(baseUrl) {
  let url;
  try {
    url = new URL(baseUrl);
  } catch {
    throw new CliError(`--base-url 不是合法 URL：${baseUrl}`);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new CliError(`--base-url 只支持 http/https：${baseUrl}`);
  }
  if (url.port) return Number(url.port);
  return url.protocol === "https:" ? 443 : 80;
}

export function parseCliArgs(argv = process.argv.slice(2), { now = new Date() } = {}) {
  const options = {
    help: false,
    baseUrl: DEFAULT_BASE_URL,
    episodes: { mode: "all", ids: [] },
    chapters: { mode: "all", ids: [] },
    out: DEFAULT_OUT,
    date: todayStamp(now),
    settleMs: DEFAULT_SETTLE_MS,
    timeoutMs: DEFAULT_TIMEOUT_MS,
    concurrency: DEFAULT_CONCURRENCY,
    overviewColumns: DEFAULT_OVERVIEW_COLUMNS,
    force: false,
    dryRun: false,
    json: false,
    keepServer: false,
    browserPath: process.env.CHROME_PATH || DEFAULT_BROWSER_PATH,
    playerRoot: null,
  };

  const args = [...argv];
  if (args[0] === "--") args.shift();

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    let flag = arg;
    let value = null;
    if (arg.startsWith("--") && arg.includes("=")) {
      flag = arg.slice(0, arg.indexOf("="));
      value = arg.slice(arg.indexOf("=") + 1);
    }
    const takeValue = () => {
      if (value !== null) return value;
      i += 1;
      if (i >= args.length) throw new CliError(`${flag} 缺少取值`);
      return args[i];
    };

    switch (flag) {
      case "-h":
      case "--help":
        options.help = true;
        break;
      case "--base-url":
        options.baseUrl = takeValue();
        break;
      case "--episodes":
        options.episodes = parseSelection(takeValue(), "--episodes");
        break;
      case "--chapters":
        options.chapters = parseSelection(takeValue(), "--chapters");
        break;
      case "--out":
        options.out = takeValue();
        break;
      case "--date": {
        const raw = takeValue();
        if (!/^\d{8}$/.test(raw)) throw new CliError(`--date 需要 YYYYMMDD，收到：${raw}`);
        options.date = raw;
        break;
      }
      case "--settle-ms":
        options.settleMs = parseInteger(takeValue(), "--settle-ms", { min: 0, max: 30000 });
        break;
      case "--timeout-ms":
        options.timeoutMs = parseInteger(takeValue(), "--timeout-ms", { min: 1000, max: 600000 });
        break;
      case "--concurrency":
        options.concurrency = parseInteger(takeValue(), "--concurrency", { min: 1, max: MAX_CONCURRENCY });
        break;
      case "--overview-columns":
        options.overviewColumns = parseInteger(takeValue(), "--overview-columns", { min: 1, max: MAX_OVERVIEW_COLUMNS });
        break;
      case "--force":
        options.force = true;
        break;
      case "--dry-run":
        options.dryRun = true;
        break;
      case "--json":
        options.json = true;
        break;
      case "--keep-server":
        options.keepServer = true;
        break;
      case "--browser":
        options.browserPath = takeValue();
        break;
      case "--player-root":
        options.playerRoot = takeValue();
        break;
      default:
        throw new CliError(`未知参数：${arg}（--help 查看用法）`);
    }
  }

  if (options.help) return options;

  derivePort(options.baseUrl);
  if (!options.out.trim()) throw new CliError("--out 不能为空");
  if (!options.browserPath.trim()) throw new CliError("--browser 不能为空");
  options.out = path.normalize(options.out);
  return options;
}

export function capturePaths(options, playerRoot) {
  const outDir = path.isAbsolute(options.out) ? options.out : path.resolve(playerRoot, options.out);
  return {
    outDir,
    batchDir: path.join(outDir, `batch-check-${options.date}`, "capture"),
    runtimeDir: path.join(playerRoot, "..", ".tmp", "runtime", "player"),
  };
}
