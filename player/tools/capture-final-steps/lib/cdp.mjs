// Minimal Chrome DevTools Protocol client.
//
// Uses Node's built-in global WebSocket (Node >= 22) so the capture tool needs
// no extra dependencies. Browser-level commands are sent on the browser
// WebSocket; page commands go through flattened sessions
// (Target.attachToTarget + flatten: true).
import { spawn } from "node:child_process";
import { createWriteStream } from "node:fs";
import { mkdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

export class CdpError extends Error {
  constructor(message, { method = null, code = null, data = null } = {}) {
    super(message);
    this.name = "CdpError";
    this.method = method;
    this.code = code;
    this.data = data;
  }
}

export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function withTimeout(task, timeoutMs, label) {
  let timer = null;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label}（${timeoutMs}ms）`)), timeoutMs);
  });
  try {
    return await Promise.race([Promise.resolve().then(task), timeout]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function failureMessage(error) {
  return error instanceof Error ? error.message : String(error);
}

/** Poll an HTTP endpoint until `accept` returns true. */
export async function waitForHttp(url, { timeoutMs = 120000, intervalMs = 200, accept = () => true } = {}) {
  const startedAt = Date.now();
  let lastError = null;
  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (response.ok) {
        const text = await response.text();
        if (accept(text, response)) return text;
        lastError = new Error("响应内容不符合预期");
      } else {
        lastError = new Error(`HTTP ${response.status}`);
      }
    } catch (error) {
      lastError = error;
    }
    await delay(intervalMs);
  }
  throw new Error(`等待 ${url} 就绪超时（${timeoutMs}ms）：${failureMessage(lastError)}`);
}

export async function isHttpAvailable(url, { timeoutMs = 2000 } = {}) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
    await response.arrayBuffer();
    return response.ok;
  } catch {
    return false;
  }
}

class CdpConnection {
  static async connect(wsUrl, { timeoutMs = 15000 } = {}) {
    const socket = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        try {
          socket.close();
        } catch {
          /* ignore */
        }
        reject(new CdpError(`CDP WebSocket 连接超时：${wsUrl}`));
      }, timeoutMs);
      socket.addEventListener("open", () => {
        clearTimeout(timer);
        resolve();
      }, { once: true });
      socket.addEventListener("error", () => {
        clearTimeout(timer);
        reject(new CdpError(`CDP WebSocket 连接失败：${wsUrl}`));
      }, { once: true });
    });
    return new CdpConnection(socket);
  }

  constructor(socket) {
    this.socket = socket;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.closed = false;
    socket.addEventListener("message", (event) => this.#handleMessage(event));
    socket.addEventListener("close", () => {
      this.closed = true;
      for (const entry of this.pending.values()) {
        clearTimeout(entry.timer);
        entry.reject(new Error("CDP 连接已关闭"));
      }
      this.pending.clear();
    });
    socket.addEventListener("error", () => {
      /* close handler reports the failure */
    });
  }

  #handleMessage(event) {
    let message;
    try {
      message = JSON.parse(typeof event.data === "string" ? event.data : String(event.data));
    } catch {
      return;
    }
    if (typeof message.id === "number") {
      const entry = this.pending.get(message.id);
      if (!entry) return;
      this.pending.delete(message.id);
      clearTimeout(entry.timer);
      if (message.error) {
        entry.reject(new CdpError(`${entry.method} 失败：${message.error.message}`, {
          method: entry.method,
          code: message.error.code,
          data: message.error.data,
        }));
      } else {
        entry.resolve(message.result ?? {});
      }
      return;
    }
    if (typeof message.method === "string") this.#emit(message);
  }

  #emit(message) {
    const key = `${message.sessionId ?? ""}\u0001${message.method}`;
    const handlers = this.listeners.get(key);
    if (!handlers) return;
    for (const handler of [...handlers]) {
      try {
        handler(message.params ?? {});
      } catch {
        /* listener errors are not protocol errors */
      }
    }
  }

  send(method, params = {}, sessionId, { timeoutMs = 30000 } = {}) {
    if (this.closed) return Promise.reject(new CdpError(`CDP 连接已关闭，无法发送 ${method}`));
    const id = this.nextId;
    this.nextId += 1;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new CdpError(`CDP 命令超时：${method}（${timeoutMs}ms）`, { method }));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer, method });
      const payload = sessionId
        ? { id, method, params, sessionId }
        : { id, method, params };
      try {
        this.socket.send(JSON.stringify(payload));
      } catch (error) {
        clearTimeout(timer);
        this.pending.delete(id);
        reject(new CdpError(`CDP 发送失败：${method}：${failureMessage(error)}`, { method }));
      }
    });
  }

  on(sessionId, method, handler) {
    const key = `${sessionId ?? ""}\u0001${method}`;
    let handlers = this.listeners.get(key);
    if (!handlers) {
      handlers = new Set();
      this.listeners.set(key, handlers);
    }
    handlers.add(handler);
    return () => handlers.delete(handler);
  }

  close() {
    try {
      this.socket.close();
    } catch {
      /* ignore */
    }
  }
}

export class CdpSession {
  constructor(connection, sessionId, targetId) {
    this.connection = connection;
    this.sessionId = sessionId;
    this.targetId = targetId;
    this.offs = [];
  }

  send(method, params = {}, options = {}) {
    return this.connection.send(method, params, this.sessionId, options);
  }

  on(method, handler) {
    const off = this.connection.on(this.sessionId, method, handler);
    this.offs.push(off);
    return off;
  }

  once(method, { timeoutMs = 30000 } = {}) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        off();
        reject(new Error(`等待 CDP 事件 ${method} 超时（${timeoutMs}ms）`));
      }, timeoutMs);
      const off = this.on(method, (params) => {
        clearTimeout(timer);
        off();
        resolve(params);
      });
    });
  }

  /**
   * Evaluate a function (serialized through toString) or an expression string
   * in the page. Functions must only reference browser globals.
   */
  async evaluate(fnOrExpression, arg, { awaitPromise = true, returnByValue = true, timeoutMs = 30000, userGesture = true } = {}) {
    let expression;
    if (typeof fnOrExpression === "function") {
      const source = `(${fnOrExpression.toString()})`;
      expression = arg === undefined ? `${source}()` : `${source}(${JSON.stringify(arg)})`;
    } else {
      expression = String(fnOrExpression);
    }
    const result = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise,
      returnByValue,
      userGesture,
    }, { timeoutMs });
    if (result.exceptionDetails) {
      const details = result.exceptionDetails;
      const description = details.exception?.description
        ?? details.exception?.value
        ?? details.text
        ?? "未知页面异常";
      throw new Error(`页面执行出错：${String(description).split("\n")[0]}`);
    }
    return result.result ? result.result.value : undefined;
  }

  detach() {
    for (const off of this.offs) off();
    this.offs = [];
  }
}

export class CdpBrowser {
  static async launch({ executablePath, userDataDir, logPath, extraArgs = [], timeoutMs = 30000 }) {
    await rm(userDataDir, { recursive: true, force: true });
    await mkdir(userDataDir, { recursive: true });
    await mkdir(path.dirname(logPath), { recursive: true });
    const logStream = createWriteStream(logPath, { flags: "a" });
    logStream.write(`\n=== [${new Date().toISOString()}] launch chromium ===\n`);
    const args = [
      "--headless=new",
      "--remote-debugging-port=0",
      "--remote-debugging-address=127.0.0.1",
      `--user-data-dir=${userDataDir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--hide-scrollbars",
      "--mute-audio",
      "--force-device-scale-factor=1",
      "--window-size=1920,1080",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
      "--disable-backgrounding-occluded-windows",
      "--disable-features=Translate,MediaRouter,OptimizationHints",
      ...extraArgs,
    ];
    const child = spawn(executablePath, args, { stdio: ["ignore", "pipe", "pipe"] });
    child.stdout.pipe(logStream, { end: false });
    child.stderr.pipe(logStream, { end: false });
    child.on("exit", (code, signal) => {
      logStream.write(`=== [${new Date().toISOString()}] chromium exit code=${code} signal=${signal} ===\n`);
      logStream.end();
    });
    if (child.pid === undefined) throw new Error(`无法启动浏览器：${executablePath}`);

    const portFile = path.join(userDataDir, "DevToolsActivePort");
    const startedAt = Date.now();
    let port = null;
    let wsPath = null;
    while (Date.now() - startedAt < timeoutMs) {
      if (child.exitCode !== null) throw new Error(`浏览器启动即退出（code=${child.exitCode}），日志见 ${logPath}`);
      try {
        const content = await readFile(portFile, "utf8");
        const [portLine, pathLine] = content.split("\n");
        if (portLine && pathLine) {
          port = Number(portLine.trim());
          wsPath = pathLine.trim();
          break;
        }
      } catch {
        /* file not written yet */
      }
      await delay(100);
    }
    if (!port || !wsPath) {
      child.kill("SIGKILL");
      throw new Error(`浏览器未在 ${timeoutMs}ms 内暴露 DevTools 端口，日志见 ${logPath}`);
    }
    const connection = await CdpConnection.connect(`ws://127.0.0.1:${port}${wsPath}`);
    return new CdpBrowser({ child, connection, port, logPath, executablePath });
  }

  constructor({ child, connection, port, logPath, executablePath }) {
    this.child = child;
    this.connection = connection;
    this.port = port;
    this.logPath = logPath;
    this.executablePath = executablePath;
  }

  send(method, params = {}, options = {}) {
    return this.connection.send(method, params, undefined, options);
  }

  async createContext() {
    const result = await this.send("Target.createBrowserContext", { disposeOnDetach: false }, { timeoutMs: 15000 });
    return result.browserContextId;
  }

  async disposeContext(browserContextId) {
    try {
      await this.send("Target.disposeBrowserContext", { browserContextId }, { timeoutMs: 10000 });
    } catch {
      /* context may already be gone after a crash */
    }
  }

  async openPage(browserContextId) {
    const { targetId } = await this.send("Target.createTarget", {
      url: "about:blank",
      browserContextId,
    }, { timeoutMs: 15000 });
    const { sessionId } = await this.send("Target.attachToTarget", {
      targetId,
      flatten: true,
    }, { timeoutMs: 15000 });
    return { session: new CdpSession(this.connection, sessionId, targetId), targetId };
  }

  async closePage(session, targetId) {
    session.detach();
    try {
      await this.send("Target.closeTarget", { targetId }, { timeoutMs: 5000 });
    } catch {
      /* ignore */
    }
  }

  async close() {
    try {
      await this.send("Browser.close", {}, { timeoutMs: 5000 });
    } catch {
      /* ignore */
    }
    this.connection.close();
    await waitForExit(this.child, 8000);
    if (this.child.exitCode === null) {
      try {
        this.child.kill("SIGKILL");
      } catch {
        /* ignore */
      }
      await waitForExit(this.child, 3000);
    }
  }
}

export async function waitForExit(child, timeoutMs) {
  if (child.exitCode !== null || child.signalCode !== null) return true;
  const exited = await Promise.race([
    new Promise((resolve) => child.once("exit", () => resolve(true))),
    delay(timeoutMs).then(() => false),
  ]);
  return exited;
}

export function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error?.code === "EPERM";
  }
}
