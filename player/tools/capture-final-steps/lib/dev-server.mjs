// Dedicated dev-server lifecycle for the capture run.
//
// A single Vite instance is reused for the whole batch. The process is spawned
// detached (own process group) so the whole tree can be terminated, and its PID
// + log always land in .tmp/runtime/player/. Servers this tool did not start are
// never killed: if the port is busy without a matching PID file the run fails.
import { spawn } from "node:child_process";
import { createWriteStream } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { delay, isPidAlive, isHttpAvailable, waitForHttp } from "./cdp.mjs";

const START_TIMEOUT_MS = 180000;
const STOP_TIMEOUT_MS = 15000;

function devServerLogNote(stream, message) {
  stream.write(`=== [${new Date().toISOString()}] ${message} ===\n`);
}

async function healthCheck(baseUrl, { timeoutMs = 3000 } = {}) {
  try {
    const response = await fetch(new URL("/", baseUrl), { signal: AbortSignal.timeout(timeoutMs) });
    if (!response.ok) return false;
    const text = await response.text();
    return text.includes("/@vite/client") || text.includes('id="root"');
  } catch {
    return false;
  }
}

async function readPidFile(pidPath) {
  try {
    return JSON.parse(await readFile(pidPath, "utf8"));
  } catch {
    return null;
  }
}

async function writePidFile(pidPath, payload) {
  await writeFile(pidPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
}

function pidPaths(runtimeDir, port) {
  return {
    logPath: path.join(runtimeDir, `capture-dev-${port}.log`),
    pidPath: path.join(runtimeDir, `capture-dev-${port}.pid`),
  };
}

export async function ensureDevServer({ playerRoot, port, baseUrl, runtimeDir, logger }) {
  await mkdir(runtimeDir, { recursive: true });
  const { logPath, pidPath } = pidPaths(runtimeDir, port);

  if (await healthCheck(baseUrl)) {
    const recorded = await readPidFile(pidPath);
    if (recorded && isPidAlive(recorded.pid)) {
      await logger.info(`复用已运行的专用 dev server：pid=${recorded.pid} port=${port} log=${logPath}`);
      return {
        pid: recorded.pid,
        port,
        baseUrl,
        logPath,
        pidPath,
        adopted: true,
        stop: () => stopDevServer({ pid: recorded.pid, port, baseUrl, logPath, pidPath, logger }),
      };
    }
    throw new Error(`端口 ${port} 已被其他进程占用（不是本工具记录的服务）；请释放端口或改用 --base-url`);
  }

  const logStream = createWriteStream(logPath, { flags: "a" });
  devServerLogNote(logStream, `start dedicated dev server port=${port}`);
  // `tools/dev.mjs` spawns the `vite` bin, which is only on PATH when invoked
  // through pnpm. Running it directly with node requires node_modules/.bin.
  const binDir = path.join(playerRoot, "node_modules", ".bin");
  const childEnv = {
    ...process.env,
    PATH: `${binDir}${path.delimiter}${process.env.PATH ?? ""}`,
  };
  const child = spawn(
    process.execPath,
    ["tools/dev.mjs", "--host", "127.0.0.1", "--port", String(port), "--strictPort"],
    { cwd: playerRoot, detached: true, env: childEnv, stdio: ["ignore", "pipe", "pipe"] },
  );
  child.stdout.pipe(logStream, { end: false });
  child.stderr.pipe(logStream, { end: false });
  child.on("exit", (code, signal) => {
    devServerLogNote(logStream, `dev server exit code=${code} signal=${signal}`);
    logStream.end();
  });
  if (child.pid === undefined) throw new Error("无法启动 dev server");
  await writePidFile(pidPath, {
    pid: child.pid,
    port,
    baseUrl,
    logPath,
    command: `${process.execPath} tools/dev.mjs --host 127.0.0.1 --port ${port} --strictPort`,
    startedAt: new Date().toISOString(),
    stoppedAt: null,
  });
  const exitedEarly = new Promise((resolve) => {
    child.once("exit", (code, signal) => resolve(new Error(`dev server 启动即退出（code=${code} signal=${signal}），日志见 ${logPath}`)));
  });
  try {
    await Promise.race([
      waitForHttp(new URL("/", baseUrl).href, {
        timeoutMs: START_TIMEOUT_MS,
        accept: (text) => text.includes("/@vite/client") || text.includes('id="root"'),
      }),
      exitedEarly.then((error) => Promise.reject(error)),
    ]);
  } catch (error) {
    await stopDevServer({ pid: child.pid, port, baseUrl, logPath, pidPath, logger });
    throw new Error(`dev server 启动失败：${error.message}；日志见 ${logPath}`);
  }
  await logger.info(`已启动专用 dev server：pid=${child.pid} port=${port} log=${logPath}`);
  return {
    pid: child.pid,
    port,
    baseUrl,
    logPath,
    pidPath,
    adopted: false,
    stop: () => stopDevServer({ pid: child.pid, port, baseUrl, logPath, pidPath, logger }),
  };
}

export async function stopDevServer({ pid, port, baseUrl, logPath, pidPath, logger }) {
  const signalTree = (signal) => {
    try {
      process.kill(-pid, signal);
      return;
    } catch {
      /* not a process-group leader (e.g. adopted from an older run) */
    }
    try {
      process.kill(pid, signal);
    } catch {
      /* already gone */
    }
  };

  const alive = isPidAlive(pid);
  if (alive) {
    signalTree("SIGTERM");
    const startedAt = Date.now();
    while (Date.now() - startedAt < STOP_TIMEOUT_MS) {
      if (!isPidAlive(pid) && !(await isHttpAvailable(new URL("/", baseUrl), { timeoutMs: 1000 }))) break;
      await delay(200);
    }
    if (isPidAlive(pid)) {
      signalTree("SIGKILL");
      await delay(300);
    }
  }
  if (pidPath) {
    try {
      const previous = await readPidFile(pidPath);
      await writePidFile(pidPath, {
        ...(previous ?? { pid, port, baseUrl }),
        stoppedAt: new Date().toISOString(),
      });
    } catch {
      /* pid file is best effort */
    }
  }
  const serving = await isHttpAvailable(new URL("/", baseUrl), { timeoutMs: 1500 });
  if (serving) {
    await logger.warn(`dev server 停用后端口 ${port} 仍在响应；保留 ${logPath}`);
  } else {
    await logger.info(`已停止专用 dev server：pid=${pid} port=${port}`);
  }
  return { stopped: !serving };
}
