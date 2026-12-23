// Minimal Chrome DevTools Protocol driver using Node's built-in WebSocket.
// Used by dev probes and the end-to-end test; not shipped in the extension.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean);

export function findChrome() {
  for (const p of CHROME_CANDIDATES) if (existsSync(p)) return p;
  throw new Error('Chrome/Edge not found; set CHROME_PATH');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch({ headless = true, extension = null, port = 0, userDataDir = null, args = [] } = {}) {
  const dir = userDataDir || mkdtempSync(join(tmpdir(), 'chess-arrow-chrome-'));
  const chromeArgs = [
    headless ? '--headless=new' : '--start-maximized',
    '--remote-debugging-port=0',
    `--user-data-dir=${dir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows',
    '--window-size=1400,1000',
    ...args,
  ];
  if (extension) {
    chromeArgs.push(`--disable-extensions-except=${extension}`, `--load-extension=${extension}`);
  }
  const proc = spawn(findChrome(), chromeArgs, { stdio: 'ignore' });

  const portFile = join(dir, 'DevToolsActivePort');
  const deadline = Date.now() + 20000;
  while (!existsSync(portFile)) {
    if (Date.now() > deadline) {
      proc.kill();
      throw new Error('Chrome did not expose a DevTools port');
    }
    await sleep(100);
  }
  const [realPort] = readFileSync(portFile, 'utf8').split('\n');
  const base = `http://127.0.0.1:${realPort}`;
  let version;
  for (let i = 0; i < 50; i++) {
    try {
      version = await (await fetch(`${base}/json/version`)).json();
      break;
    } catch {
      await sleep(100);
    }
  }
  if (!version) throw new Error('DevTools endpoint not reachable');

  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true });
    ws.addEventListener('error', rej, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  const listeners = new Set();
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id !== undefined) {
      const p = pending.get(msg.id);
      if (!p) return;
      pending.delete(msg.id);
      if (msg.error) p.reject(new Error(`${msg.error.message} (${p.method})`));
      else p.resolve(msg.result);
    } else {
      for (const l of listeners) l(msg);
    }
  });

  const send = (method, params = {}, sessionId = undefined) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject, method });
      ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });

  const page = async (url, { width = 1400, height = 1000 } = {}) => {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const s = (method, params) => send(method, params, sessionId);
    const errors = [];
    const onMsg = (msg) => {
      if (msg.sessionId !== sessionId) return;
      if (msg.method === 'Runtime.exceptionThrown') {
        errors.push(msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text);
      }
    };
    listeners.add(onMsg);
    await s('Page.enable');
    await s('Runtime.enable');
    await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    const evaluate = async (expression, { awaitPromise = true, timeout = 30000 } = {}) => {
      const r = await s('Runtime.evaluate', {
        expression,
        awaitPromise,
        returnByValue: true,
        timeout,
        userGesture: true,
      });
      if (r.exceptionDetails) {
        throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      }
      return r.result?.value;
    };
    const goto = async (u, { wait = 3000, ready = null } = {}) => {
      const loaded = new Promise((resolve) => {
        const l = (msg) => {
          if (msg.sessionId === sessionId && msg.method === 'Page.loadEventFired') {
            listeners.delete(l);
            resolve();
          }
        };
        listeners.add(l);
      });
      await s('Page.navigate', { url: u });
      await Promise.race([loaded, sleep(30000)]);
      await sleep(wait);
      if (ready) {
        const end = Date.now() + 25000;
        while (Date.now() < end) {
          try {
            if (await evaluate(ready)) break;
          } catch {
            /* page may be mid-navigation */
          }
          await sleep(400);
        }
      }
    };
    const screenshot = async (path) => {
      const { data } = await s('Page.captureScreenshot', { format: 'png' });
      const { writeFileSync } = await import('node:fs');
      writeFileSync(path, Buffer.from(data, 'base64'));
    };
    const close = async () => {
      listeners.delete(onMsg);
      await send('Target.closeTarget', { targetId }).catch(() => {});
    };
    return { s, evaluate, goto, screenshot, close, errors, targetId, sessionId };
  };

  const close = async () => {
    try {
      await send('Browser.close');
    } catch {
      /* already gone */
    }
    await sleep(300);
    try {
      proc.kill();
    } catch {
      /* already gone */
    }
    if (!userDataDir) {
      for (let i = 0; i < 10; i++) {
        try {
          rmSync(dir, { recursive: true, force: true });
          break;
        } catch {
          await sleep(300);
        }
      }
    }
  };

  return { send, page, close, base, ws };
}

export { sleep };
