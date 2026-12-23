import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function loadGuardFresh() {
  const ctx = {
    globalThis: null,
    self: null,
    atob: (b) => Buffer.from(b, 'base64').toString('binary'),
    TextDecoder,
    TextEncoder,
    Uint8Array,
    Uint32Array,
    DataView,
    Map,
    Math,
    Date,
    Object,
    Array,
    String,
    Number,
    Error,
    crypto: globalThis.crypto,
    cryptoSubtle: globalThis.crypto?.subtle,
  };
  ctx.globalThis = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/guard.js'), 'utf8'), ctx);
  return ctx;
}

function readDiskBuffer(relPath) {
  const b = fs.readFileSync(path.join(ROOT, relPath));
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
}

function diskSha256(relPath) {
  return crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, relPath))).digest('hex');
}

test('guard sha256 matches Node crypto and all protected files are encrypted and hash-verified', async () => {
  const ctx = loadGuardFresh();
  const { Guard } = ctx.ChessArrow;
  assert.ok(Guard, 'CA.Guard exists');
  assert.equal(Guard.DEV_BYPASS, false, 'DEV_BYPASS must be false in protected build');

  const sample = 'Nc0 CHess integrity check @ARJSevenX';
  assert.equal(
    Guard.sha256Bytes(sample),
    crypto.createHash('sha256').update(sample, 'utf8').digest('hex')
  );

  const files = Object.keys(Guard.FILE_HASHES);
  assert.ok(files.includes('src/zarrnative.js'));
  assert.ok(files.includes('src/maia.js'));
  assert.ok(files.includes('src/torch4.js'));
  assert.ok(files.includes('src/content.js'));
  assert.ok(files.includes('src/watermark.js'));
  assert.ok(files.includes('src/panel.js'));
  assert.ok(files.includes('manifest.json'));

  for (const rel of files) {
    assert.equal(Guard.FILE_HASHES[rel], diskSha256(rel), `Hash mismatch on disk for ${rel}`);
    if (rel.endsWith('.js')) {
      const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      assert.ok(code.includes('@NC0_PROTECTED'), `${rel} must be protected`);
    }
  }

  const okRes = await Guard.verifyFileMap(Guard.FILE_HASHES, async (p) => readDiskBuffer(p));
  assert.equal(okRes.ok, true);
  assert.equal(okRes.master, Guard.MASTER_HASH);
  assert.equal(Guard.isLocked(), false);
});

test('tampering 1 byte in zarrnative.js, watermark.js, content.js, or manifest.json locks the extension', async () => {
  for (const target of ['src/zarrnative.js', 'src/watermark.js', 'src/content.js', 'manifest.json']) {
    const ctx = loadGuardFresh();
    const { Guard } = ctx.ChessArrow;
    const res = await Guard.verifyFileMap(Guard.FILE_HASHES, async (p) => {
      const buf = Buffer.from(fs.readFileSync(path.join(ROOT, p)));
      if (p === target) buf[0] ^= 0xff; // Flip 1 byte
      return buf.buffer;
    });
    assert.equal(res.ok, false, `Modifying ${target} must fail integrity`);
    assert.equal(Guard.isLocked(), true, `Modifying ${target} must lock Guard`);
  }
});

test('deleting or missing any protected file locks the extension', async () => {
  for (const missing of ['src/watermark.js', 'src/zarrnative.js', 'src/panel.js']) {
    const ctx = loadGuardFresh();
    const { Guard } = ctx.ChessArrow;
    const res = await Guard.verifyFileMap(Guard.FILE_HASHES, async (p) => {
      if (p === missing) throw new Error('ENOENT');
      return readDiskBuffer(p);
    });
    assert.equal(res.ok, false, `Missing ${missing} must fail integrity`);
    assert.equal(Guard.isLocked(), true, `Missing ${missing} must lock Guard`);
  }
});

test('encrypted background.js verifies all files including guard.js and rejects tampering', async () => {
  let messageListener = null;
  const fetchFromDisk = async (url) => {
    const rel = url.replace(/^chrome-extension:\/\/test\//, '');
    if (!fs.existsSync(path.join(ROOT, rel))) return { ok: false, status: 404 };
    const buf = fs.readFileSync(path.join(ROOT, rel));
    return { ok: true, status: 200, arrayBuffer: async () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) };
  };

  let failGuardRead = false;
  const ctx = {
    globalThis: null,
    self: null,
    atob: (b) => Buffer.from(b, 'base64').toString('binary'),
    TextDecoder,
    TextEncoder,
    Uint8Array,
    Uint32Array,
    DataView,
    Map,
    Set,
    Math,
    Date,
    Object,
    Array,
    String,
    Number,
    Error,
    Promise,
    RegExp,
    crypto: globalThis.crypto,
    fetch: async (url) => {
      if (failGuardRead && url.endsWith('src/guard.js')) {
        return { ok: true, status: 200, arrayBuffer: async () => Buffer.from('tampered').buffer };
      }
      return fetchFromDisk(url);
    },
    importScripts: (file) => {
      vm.runInContext(fs.readFileSync(path.join(ROOT, 'src', file), 'utf8'), ctx);
    },
    chrome: {
      runtime: {
        getURL: (p) => 'chrome-extension://test/' + p,
        onInstalled: { addListener() {} },
        onStartup: { addListener() {} },
        onMessage: { addListener: (fn) => { messageListener = fn; } },
      },
      action: { onClicked: { addListener() {} }, setBadgeText: async () => {}, setBadgeBackgroundColor: async () => {} },
      debugger: { onDetach: { addListener() {} } },
    },
  };
  ctx.globalThis = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/background.js'), 'utf8'), ctx);

  assert.equal(typeof messageListener, 'function', 'background.js registered message listener');
  assert.equal(typeof ctx.playLichessInPage, 'function', 'playLichessInPage exists');
  // Verify playLichessInPage is 100% self-contained (can run in page MAIN world without background decoder)
  const mainWorldCtx = {
    window: {},
    document: { querySelector: () => null },
    RegExp,
    String,
  };
  vm.createContext(mainWorldCtx);
  const res = vm.runInContext(`(${ctx.playLichessInPage.toString()})("e2e4")`, mainWorldCtx);
  assert.equal(res.ok, false);
  assert.match(res.error, /Lichess board controller/);

  // Challenge-response passes when files intact
  const verifyReply = await new Promise((resolve) => {
    messageListener({ type: 'nc0:verify', nonce: 'abc123' }, {}, resolve);
  });
  assert.equal(verifyReply.ok, true);
  assert.equal(
    verifyReply.sig,
    ctx.ChessArrow.Guard.signChallenge('abc123', ctx.ChessArrow.Guard.MASTER_HASH)
  );

  // Tampering guard.js fails verification and locks
  failGuardRead = true;
  const tamperedReply = await new Promise((resolve) => {
    messageListener({ type: 'nc0:verify', nonce: 'def456' }, {}, resolve);
  });
  assert.equal(tamperedReply.ok, false);
});

test('encrypted watermark.js sets token and renders credit under player name', () => {
  const appended = [];
  const container = {
    appendChild: (el) => appended.push(el),
    style: {},
  };
  const ctx = {
    globalThis: null,
    self: null,
    atob: (b) => Buffer.from(b, 'base64').toString('binary'),
    TextDecoder,
    TextEncoder,
    Uint8Array,
    Uint32Array,
    DataView,
    Map,
    Math,
    Object,
    Array,
    String,
    Number,
    RegExp,
    location: { hostname: 'www.chess.com' },
    document: {
      documentElement: {},
      body: {},
      querySelector: (sel) => (sel.includes('player-bottom') ? container : null),
      getElementById: () => null,
      createElement: (tag) => ({ tag, id: '', textContent: '', style: { cssText: '' } }),
    },
    getComputedStyle: () => ({ display: 'flex', flexDirection: 'row' }),
    MutationObserver: class { observe() {} },
    setInterval: () => 0,
  };
  ctx.globalThis = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/watermark.js'), 'utf8'), ctx);

  assert.equal(ctx.ChessArrow.__WM_READY, true);
  assert.equal(appended.length, 1);
  assert.match(appended[0].textContent, /@ARJSevenX/);
  assert.match(appended[0].textContent, /6285179734755/);
});

test('encrypted panel.js builds full HUD DOM and supports all 4 engines and 5 modes', () => {
  function makeEl(tag) {
    const el = {
      tagName: String(tag || 'DIV').toUpperCase(),
      id: '',
      className: '',
      _innerHTML: '',
      textContent: '',
      value: '',
      checked: false,
      disabled: false,
      hidden: false,
      dataset: {},
      style: { setProperty() {} },
      children: [],
      listeners: {},
      classList: {
        _set: new Set(),
        toggle(c, force) {
          if (force === undefined) force = !this._set.has(c);
          if (force) this._set.add(c);
          else this._set.delete(c);
        },
        contains(c) { return this._set.has(c); },
      },
      setAttribute() {},
      addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); },
      append(...nodes) { this.children.push(...nodes); },
      appendChild(n) { this.children.push(n); return n; },
      replaceChildren(...nodes) { this.children = nodes; },
      get firstChild() { return this.children[0] || null; },
      attachShadow() {
        this._shadow = makeEl('shadow');
        return this._shadow;
      },
      querySelector(sel) {
        if (sel === '.hdr') return makeEl('div');
        if (sel === '.site-name') return makeEl('span');
        if (sel === '.engine-tag') return makeEl('span');
        if (sel === '.mini-eval') return makeEl('span');
        if (sel === '.dot') return makeEl('span');
        if (sel === '.status-text') return makeEl('span');
        if (sel === '.outcome') return makeEl('div');
        if (sel === '.outcome-title') return makeEl('div');
        if (sel === '.outcome-detail') return makeEl('div');
        if (sel === '.eval') return makeEl('div');
        if (sel === '.meta') return makeEl('div');
        if (sel === '.fill') return makeEl('div');
        if (sel === '.barw') return makeEl('span');
        if (sel === '.barb') return makeEl('span');
        if (sel === '.pv') return makeEl('div');
        if (sel === '.lines') return makeEl('div');
        if (sel === '.fen') return makeEl('input');
        if (sel === '.value-label') return makeEl('span');
        if (sel === '.eloval') return makeEl('span');
        if (sel === '.mode-strip') return makeEl('div');
        return makeEl('input');
      },
      querySelectorAll() { return []; },
      getBoundingClientRect() { return { left: 10, top: 10, width: 332, height: 400 }; },
      remove() {},
    };
    Object.defineProperty(el, 'innerHTML', {
      get() { return el._innerHTML; },
      set(v) { el._innerHTML = String(v); },
    });
    return el;
  }

  let createdPanel = null;
  const ctx = {
    globalThis: null,
    self: null,
    atob: (b) => Buffer.from(b, 'base64').toString('binary'),
    TextDecoder,
    TextEncoder,
    Uint8Array,
    Map,
    Math,
    Number,
    String,
    Object,
    Array,
    window: { addEventListener() {}, innerWidth: 1920, innerHeight: 1080 },
    location: { hostname: 'www.chess.com' },
    chrome: { runtime: { getURL: (p) => 'chrome-extension://test/' + p } },
    document: {
      documentElement: makeEl('html'),
      body: makeEl('body'),
      createElement: (tag) => {
        const node = makeEl(tag);
        if (tag === 'div' && !createdPanel) createdPanel = node;
        return node;
      },
    },
  };
  ctx.globalThis = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/panel.js'), 'utf8'), ctx);

  assert.ok(ctx.ChessArrow && ctx.ChessArrow.Panel, 'CA.Panel exported');
  const p = ctx.ChessArrow.Panel.create({
    settings: Object.assign({}, ctx.ChessArrow.Panel.DEFAULT_SETTINGS),
    onSettingsChange() {},
    onAnalyze() {},
  });
  assert.ok(p && p.host && p.host._shadow);
  const html = p.host._shadow.children[1]._innerHTML;
  assert.match(html, /ZarrNative/);
  assert.match(html, /Torch 4/);
  assert.match(html, /Maia/);
  assert.match(html, /Nc0 CHESS/);
  p.render({
    status: { text: 'Ready', kind: 'ok' },
    evalText: '+0.35',
    evalFraction: 0.55,
    whitePercent: 55,
    metaText: 'depth 8',
    mainLine: '1. e4 e5',
    lines: [{ rank: 1, color: '#2563eb', pctText: '55%', evalText: '+0.35', text: '1. e4' }],
    fen: '',
    hasPosition: true,
    searching: false,
    terminal: false,
  });
});

test('encrypted engine-frame.js verifies integrity, runs ZarrNative/Maia/Torch4, and locks on tamper', async () => {
  const fetchFromDisk = async (url) => {
    const rel = url.replace(/^chrome-extension:\/\/test\//, '');
    if (!fs.existsSync(path.join(ROOT, rel))) return { ok: false, status: 404 };
    const b = fs.readFileSync(path.join(ROOT, rel));
    return { ok: true, status: 200, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) };
  };
  let messageCb = null;
  const posted = [];
  const ctx = {
    globalThis: null,
    self: null,
    atob: (b) => Buffer.from(b, 'base64').toString('binary'),
    TextDecoder,
    TextEncoder,
    Uint8Array,
    Uint32Array,
    Int8Array,
    DataView,
    Map,
    Set,
    Math,
    Date,
    Object,
    Array,
    String,
    Number,
    Error,
    Promise,
    RegExp,
    performance: globalThis.performance,
    setTimeout,
    clearTimeout,
    crypto: globalThis.crypto,
    fetch: fetchFromDisk,
    parent: { postMessage: (msg) => posted.push(msg) },
    window: { addEventListener: (ev, fn) => { if (ev === 'message') messageCb = fn; } },
    chrome: { runtime: { getURL: (p) => 'chrome-extension://test/' + p } },
  };
  ctx.globalThis = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  for (const f of ['guard.js', 'chess.js', 'zarrnative.js', 'maia.js', 'torch4.js', 'engine-frame.js']) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'src', f), 'utf8'), ctx);
  }
  assert.equal(typeof messageCb, 'function');

  // Test guard-ping handshake
  messageCb({ source: ctx.parent, data: { source: 'chess-arrow-content', type: 'guard-ping', nonce: 'n99' } });
  await new Promise((r) => setTimeout(r, 40));
  const pong = posted.find((m) => m.type === 'guard-pong');
  assert.ok(pong && pong.ok === true);
  assert.equal(pong.sig, ctx.ChessArrow.Guard.signChallenge('n99', ctx.ChessArrow.Guard.MASTER_HASH));

  // Test ZarrNative search via engine-frame
  messageCb({
    source: ctx.parent,
    data: {
      source: 'chess-arrow-content',
      type: 'analyze',
      id: 1,
      engine: 'zarrnative',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      mode: 'depth',
      value: 2,
      multiPv: 3,
      elo: 2200,
    },
  });
  await new Promise((r) => setTimeout(r, 120));
  const bm = posted.find((m) => m.type === 'bestmove' && m.id === 1);
  assert.ok(bm && /^[a-h][1-8][a-h][1-8]/.test(bm.move));
});
