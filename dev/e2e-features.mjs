// End-to-end feature check with the unpacked extension (headed Chrome).
// Covers: LC0 CHESS branding/icon, dark-red theme, MultiPV 1-3 (arrows + % labels +
// panel rows), win% bar, Show-arrows toggle, toolbar toggle via the background service
// worker, Auto off + board move + manual Analyze, depth mode, side-to-move override,
// settings persistence, engine crash recovery, checkmate / threefold / insufficient
// material outcomes, knight L-arrows, Autoplay on lichess analysis and on chess.com.
// Usage: node dev/e2e-features.mjs
import { launch, sleep } from './cdp.mjs';
import { resolve } from 'node:path';

const extPath = resolve(import.meta.dirname, '..');
const SHOT_DIR = process.env.SHOT_DIR || 'C:/Users/lenovo/AppData/Local/Temp';
const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const E4_FEN = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1';
const COLORS = ['#8b0000', '#c0392b', '#9f3a5c'];
const CHESSCOM_START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const KNIGHT_URL =
  'https://lichess.org/analysis/standard/r3k2r/pppqpppp/8/4N3/8/8/PPPPPPPP/R3K2R_w_KQkq_-_0_1';
const KINGS_URL = 'https://lichess.org/analysis/standard/8/8/8/4k3/8/8/4K3/8_w_-_-_0_1';

const b = await launch({
  headless: false,
  args: ['--enable-unsafe-extension-debugging', '--disable-blink-features=AutomationControlled'],
});
const { id: extId } = await b.send('Extensions.loadUnpacked', { path: extPath });
console.log('extension', extId);

const p = await b.page();
await p.s('Page.addScriptToEvaluateOnNewDocument', {
  source: 'Object.defineProperty(navigator, "webdriver", { get: () => undefined });',
});

const snapshot = `(() => {
  const panel = document.getElementById('chess-arrow-panel-host');
  const ov = document.getElementById('chess-arrow-overlay-host');
  const sr = panel && panel.shadowRoot;
  const os = ov && ov.shadowRoot;
  const q = (sel) => sr ? sr.querySelector(sel) : null;
  const polys = os ? [...os.querySelectorAll('polygon')] : [];
  const labelNodes = os ? [...os.querySelectorAll('.arrow-label')] : [];
  const logo = q('.logo');
  return {
    panelDisplay: panel ? panel.style.display : null,
    overlayDisplay: ov ? ov.style.display : null,
    title: q('.title')?.textContent || null,
    tag: q('.tag')?.textContent || null,
    logo: logo ? logo.getAttribute('src') : null,
    logoLoaded: logo ? logo.complete && logo.naturalWidth > 0 : false,
    panelBackground: q('.panel') ? getComputedStyle(q('.panel')).backgroundImage : null,
    status: q('.status-text')?.textContent || null,
    eval: q('.eval')?.textContent || null,
    meta: q('.meta')?.textContent || null,
    pv: q('.pv')?.textContent || null,
    outcomeVisible: q('.outcome') ? q('.outcome').classList.contains('visible') && !q('.outcome').hidden : false,
    outcomeClass: q('.outcome') ? q('.outcome').className : null,
    outcomeTitle: q('.outcome-title')?.textContent || '',
    outcomeDetail: q('.outcome-detail')?.textContent || '',
    barw: q('.barw')?.textContent || '',
    barb: q('.barb')?.textContent || '',
    fill: q('.fill')?.style.width || '',
    linesVisible: q('.lines')?.classList.contains('visible') || false,
    lines: sr ? [...sr.querySelectorAll('.line')].map((l) => ({
      text: l.innerText,
      pct: l.querySelector('.linepct')?.textContent || null,
      eval: l.querySelector('.lineeval')?.textContent || null,
      chip: l.querySelector('.chip')?.style.background || null,
    })) : [],
    fen: q('.fen')?.value || null,
    controls: sr ? {
      auto: sr.querySelector('[data-set="auto"]')?.checked,
      showArrows: sr.querySelector('[data-set="showArrows"]')?.checked,
      autoplay: sr.querySelector('[data-set="autoplay"]')?.checked,
      mode: sr.querySelector('[data-set="mode"]')?.value,
      multiPv: sr.querySelector('[data-set="multiPv"]')?.value,
      sideOverride: sr.querySelector('[data-set="sideOverride"]')?.value,
      value: sr.querySelector('[data-set="value"]')?.value,
      valueLabel: sr.querySelector('.value-label')?.textContent,
      analyzeText: sr.querySelector('[data-act="analyze"]')?.textContent,
      analyzeDisabled: sr.querySelector('[data-act="analyze"]')?.disabled,
    } : null,
    polygons: polys.map((el) => ({
      points: el.getAttribute('points'),
      fill: el.getAttribute('fill'),
      shape: el.getAttribute('data-shape'),
    })),
    labels: labelNodes.map((g) => ({
      text: g.querySelector('text')?.textContent || '',
      fill: g.querySelector('rect')?.getAttribute('fill') || '',
    })),
    boardRect: (() => { const bd = document.querySelector('cg-board'); return bd ? (r => [r.left, r.top, r.width, r.height])(bd.getBoundingClientRect()) : null; })(),
    wrap: document.querySelector('.cg-wrap')?.className || null,
  };
})()`;

async function snap() {
  return p.evaluate(snapshot);
}

async function waitFor(label, predicate, timeoutMs = 30000) {
  const end = Date.now() + timeoutMs;
  let last = null;
  while (Date.now() < end) {
    last = await snap();
    if (predicate(last)) return last;
    await sleep(250);
  }
  throw new Error(`Timed out waiting for ${label}: ${JSON.stringify(last, null, 1)}`);
}

const ready = (s, arrows = 1) =>
  s.status &&
  s.status.startsWith('Analysis ready') &&
  s.controls &&
  s.controls.analyzeText === 'Analyze' &&
  s.polygons.length === arrows;

async function setControl(expr) {
  return p.evaluate(`(() => {
    const sr = document.getElementById('chess-arrow-panel-host').shadowRoot;
    ${expr}
  })()`);
}
const setSelect = (name, value) =>
  setControl(`const el = sr.querySelector('[data-set="${name}"]'); el.value = ${JSON.stringify(value)}; el.dispatchEvent(new Event('change', { bubbles: true })); return el.value;`);
const setCheck = (name, checked) =>
  setControl(`const el = sr.querySelector('[data-set="${name}"]'); el.checked = ${JSON.stringify(checked)}; el.dispatchEvent(new Event('change', { bubbles: true })); return el.checked;`);
const setValue = (value) =>
  setControl(`const el = sr.querySelector('[data-set="value"]'); el.value = ${JSON.stringify(String(value))}; el.dispatchEvent(new Event('change', { bubbles: true })); return el.value;`);
const clickAct = (act) =>
  setControl(`const el = sr.querySelector('[data-act="${act}"]'); el.click(); return true;`);

async function clickSquare(boardRect, square) {
  const file = 'abcdefgh'.indexOf(square[0]);
  const rank = Number(square[1]) - 1;
  const col = file;
  const row = 7 - rank;
  const x = boardRect[0] + ((col + 0.5) * boardRect[2]) / 8;
  const y = boardRect[1] + ((row + 0.5) * boardRect[3]) / 8;
  for (const type of ['mousePressed', 'mouseReleased']) {
    await p.s('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mousePressed' ? 1 : 0, clickCount: 1 });
    await sleep(90);
  }
}

// Trusted CDP click-click move on the lichess analysis board; waits until the panel
// reads the expected FEN (and, if asked, until the outcome banner is shown).
async function clickMove(from, to, expectedFen, label, expectOutcome = false) {
  const cur = await snap();
  await clickSquare(cur.boardRect, from);
  await sleep(170);
  await clickSquare(cur.boardRect, to);
  return waitFor(label, (x) => x.fen === expectedFen && (!expectOutcome || x.outcomeVisible), 9000);
}

function assert(cond, message) {
  if (!cond) throw new Error('ASSERT: ' + message);
  console.log('  ok - ' + message);
}

// Background service worker helpers (used for the toolbar toggle and storage checks).
let swSession = null;
async function swEvaluate(expression) {
  if (!swSession) {
    const { targetInfos } = await b.send('Target.getTargets');
    const sw = targetInfos.find((t) => t.type === 'service_worker' && t.url.includes('/src/background.js'));
    if (!sw) throw new Error('background service worker not found');
    swSession = (await b.send('Target.attachToTarget', { targetId: sw.targetId, flatten: true })).sessionId;
    await b.send('Runtime.enable', {}, swSession);
  }
  const r = await b.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, swSession);
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result?.value;
}
const sendToggle = () =>
  swEvaluate(`new Promise((resolve) => {
    chrome.tabs.query({}, (tabs) => {
      let pending = tabs.length;
      const out = [];
      if (!pending) { resolve(out); return; }
      for (const t of tabs) {
        chrome.tabs.sendMessage(t.id, { type: 'chess-arrow:toggle' }, (r) => {
          out.push({ id: t.id, url: t.url, r: r || null, err: chrome.runtime.lastError ? chrome.runtime.lastError.message : null });
          if (--pending === 0) resolve(out);
        });
      }
    });
  })`);

try {
  await p.goto('https://lichess.org/analysis', { wait: 4000, ready: '!!document.querySelector("cg-board piece")' });
  let s = await waitFor('initial analysis', (x) => ready(x, 1));
  assert(s.title === 'LC0 CHESS', 'panel title is LC0 CHESS');
  assert(s.tag === 'Stockfish 19', 'panel keeps the honest Stockfish 19 engine tag');
  assert(typeof s.logo === 'string' && s.logo.endsWith('/icons/icon48.png') && s.logoLoaded, 'user-supplied icon is shown as the panel logo');
  assert(/rgb\(27,\s*14,\s*16\)/.test(s.panelBackground || ''), 'panel uses the dark-red theme: ' + s.panelBackground);
  assert(s.fen === START_FEN, 'start FEN read from lichess analysis board');
  assert(s.lines.length === 0 && !s.linesVisible, 'single line: no extra MultiPV rows');
  assert(s.polygons[0].fill === COLORS[0], 'best-move arrow uses the dark-red primary colour');
  assert(s.labels.length === 0, 'single line: no percentage pills on the arrow');
  assert(/^\d+%$/.test(s.barw) && /^\d+%$/.test(s.barb), 'win-percentage bar shows both percentages: ' + s.barw + ' / ' + s.barb);
  assert(parseInt(s.barw, 10) + parseInt(s.barb, 10) === 100, 'white% + black% adds up to 100');
  console.log('baseline:', s.status, '|', s.eval, '|', s.barw, '/', s.barb, '|', s.pv);

  // --- MultiPV -------------------------------------------------------------
  console.log('\n[1] Engine lines 1 -> 2 -> 3 -> 1');
  await setSelect('multiPv', '2');
  s = await waitFor('MultiPV 2', (x) => ready(x, 2) && x.lines.length === 2 && x.linesVisible && x.labels.length === 2);
  // Polygons are appended back-to-front, so the DOM order is the reverse of the ranking.
  assert(s.polygons.map((x) => x.fill).join(',') === [COLORS[1], COLORS[0]].join(','), 'MultiPV 2: best move (dark red) drawn on top of crimson');
  assert(s.polygons[0].points !== s.polygons[1].points, 'MultiPV 2: arrows are distinct moves');
  assert(s.lines.every((l) => l.text.trim().length > 0), 'MultiPV 2: two panel rows with moves');
  assert(s.lines.every((l) => /^\d+%$/.test(l.pct || '') && /^[+-]?M?\d/.test(l.eval || '')), 'MultiPV 2: every row shows a percentage and an eval');
  assert(s.labels.map((l) => l.text).join(',') === s.lines.map((l) => l.pct).join(','), 'MultiPV 2: arrow pills match the panel row percentages');
  assert(s.labels.map((l) => l.fill).join(',') === [COLORS[0], COLORS[1]].join(','), 'MultiPV 2: arrow pills use their line colour');
  assert(s.fen === START_FEN, 'MultiPV 2: FEN unchanged');
  console.log('  pv:', s.pv, '\n  rows:', JSON.stringify(s.lines.map((l) => l.text)));

  await setSelect('multiPv', '3');
  s = await waitFor('MultiPV 3', (x) => ready(x, 3) && x.lines.length === 3 && x.linesVisible && x.labels.length === 3);
  assert(s.polygons.map((x) => x.fill).join(',') === [COLORS[2], COLORS[1], COLORS[0]].join(','), 'MultiPV 3: wine, crimson, then dark red (best) on top');
  const distinct = new Set(s.polygons.map((x) => x.points)).size;
  assert(distinct === 3, 'MultiPV 3: three distinct arrows');
  assert(s.lines.length === 3 && s.lines.every((l) => /^\d+%$/.test(l.pct || '')), 'MultiPV 3: three panel rows, each with a percentage');
  assert(s.labels.length === 3 && s.labels.every((l) => /^\d+%$/.test(l.text)), 'MultiPV 3: three arrows, each with a percentage pill');
  assert(s.labels.map((l) => l.text).join(',') === s.lines.map((l) => l.pct).join(','), 'MultiPV 3: arrow pills match panel row percentages');
  assert(s.labels.map((l) => l.fill).join(',') === COLORS.join(','), 'MultiPV 3: pill colours follow rank order');
  assert(s.controls.multiPv === '3', 'MultiPV 3: select shows 3');
  await p.screenshot(`${SHOT_DIR}/chess-arrow-multipv3.png`);

  await setSelect('multiPv', '1');
  s = await waitFor('MultiPV back to 1', (x) => ready(x, 1) && x.lines.length === 0 && !x.linesVisible && x.labels.length === 0);
  assert(s.controls.multiPv === '1', 'MultiPV 1: select restored and percentage pills removed');

  // --- Show arrows checkbox ------------------------------------------------
  console.log('\n[2] Arrows toggle');
  await setCheck('showArrows', false);
  s = await waitFor('arrows hidden', (x) => x.controls && x.controls.showArrows === false && x.polygons.length === 0 && x.pv && x.pv !== '—');
  assert(s.status.startsWith('Analysis ready'), 'hiding arrows keeps the analysis in the panel');
  await setCheck('showArrows', true);
  s = await waitFor('arrows shown again', (x) => x.controls.showArrows === true && x.polygons.length === 1);
  assert(true, 'arrows come back without re-running the search');

  // --- Toolbar toggle through the background service worker ---------------
  console.log('\n[3] Toolbar toggle (chrome.runtime message via service worker)');
  const firstToggle = await sendToggle();
  console.log('  response:', JSON.stringify(firstToggle.filter((r) => r.r || !/Receiving end/.test(r.err || ''))));
  s = await waitFor('panel hidden by toolbar toggle', (x) => x.panelDisplay === 'none' && x.overlayDisplay === 'none' && x.polygons.length === 0);
  assert(true, 'first toggle hides panel and arrows');
  const secondToggle = await sendToggle();
  const answered = secondToggle.find((r) => r.r && r.r.enabled === true);
  assert(!!answered, 'second toggle reports enabled=true');
  s = await waitFor('panel shown again by toolbar toggle', (x) => x.panelDisplay === 'block' && ready(x, 1));
  assert(s.polygons.length === 1, 're-enabling restores panel and re-runs analysis');

  // --- Auto off, play a move, manual Analyze -------------------------------
  console.log('\n[4] Auto off + move on the board + Analyze button');
  await setCheck('auto', false);
  s = await snap();
  assert(s.controls.auto === false, 'Auto checkbox unchecked');
  const boardRect = s.boardRect;
  await clickSquare(boardRect, 'e2');
  await clickSquare(boardRect, 'e4');
  s = await waitFor('position after 1.e4 with auto off', (x) => x.fen === E4_FEN && x.status.startsWith('Auto is off'));
  assert(s.polygons.length === 0, 'Auto off: no arrows for the new position until Analyze');
  assert(s.eval === '—' && s.pv.trim() === '—', 'Auto off: eval/PV cleared for the unanalyzed position');
  await clickAct('analyze');
  s = await waitFor('manual Analyze after 1.e4', (x) => ready(x, 1) && x.fen === E4_FEN);
  assert(s.pv.startsWith('1… '), 'manual Analyze: PV is formatted for Black to move (' + s.pv.slice(0, 24) + '…)');
  assert(s.controls.analyzeText === 'Analyze', 'button returns to "Analyze" after the manual run');

  // --- Depth mode ----------------------------------------------------------
  console.log('\n[5] Depth mode');
  await setSelect('mode', 'depth');
  s = await waitFor('depth mode label', (x) => x.controls.mode === 'depth' && x.controls.valueLabel === 'Depth (plies)');
  await setValue(12);
  // Auto is still off, so the changed depth waits for a manual Analyze press.
  s = await waitFor('cleared after depth change with auto off', (x) => x.controls.value === '12' && x.polygons.length === 0 && x.status.startsWith('Auto is off') && /^depth 12\b/.test(x.meta || '') === false && x.controls.analyzeText === 'Analyze');
  assert(s.meta === '—', 'Auto off: changing depth clears the previous result');
  await clickAct('analyze');
  s = await waitFor('depth 12 search', (x) => ready(x, 1) && /^depth 12\b/.test(x.meta || '') && x.controls.value === '12' && x.fen === E4_FEN);
  assert(s.pv.startsWith('1… '), 'depth mode finished at depth 12 for the e4 position');
  console.log('  meta:', s.meta);

  // --- Re-enable Auto (should immediately analyze the current position) ----
  console.log('\n[6] Auto back on');
  await setCheck('auto', true);
  s = await waitFor('auto on triggers fresh analysis', (x) => x.controls.auto === true && ready(x, 1) && x.fen === E4_FEN && /^depth 12\b/.test(x.meta || '') && x.lines.length === 0);
  assert(true, 'turning Auto on immediately analyzes the current position');

  // --- Side to move override ----------------------------------------------
  console.log('\n[7] Side to move override (auto analysis on)');
  await setSelect('sideOverride', 'w');
  // With White (the side that just pushed e2-e4) put on move manually, the en-passant
  // square must be dropped: Stockfish rejects a FEN with an en-passant square on the wrong rank.
  s = await waitFor('manual White to move', (x) => x.controls.sideOverride === 'w' && / w KQkq - 0 1$/.test(x.fen || '') && /^depth 12\b/.test(x.meta || '') && ready(x, 1));
  assert(s.status === 'Analysis ready · White to move', 'manual override: status says White to move');
  assert(!s.pv.startsWith('1… '), 'manual override: engine analyzed the position with White to move (' + s.pv.slice(0, 24) + '…)');
  await setSelect('sideOverride', 'auto');
  s = await waitFor('auto side detection', (x) => x.controls.sideOverride === 'auto' && x.fen === E4_FEN && ready(x, 1) && /^depth 12\b/.test(x.meta || ''));
  assert(s.status === 'Analysis ready · Black to move', 'auto override: Black to move detected from the board');

  // --- Persistence across reload --------------------------------------------
  console.log('\n[8] MultiPV 2 + persistence across reload');
  await setSelect('multiPv', '2');
  s = await waitFor('MultiPV 2 at depth 12', (x) => ready(x, 2) && x.fen === E4_FEN && /^depth 12\b/.test(x.meta || '') && x.lines.length === 2);
  assert(s.lines.length === 2, 'MultiPV 2 rows at depth 12');

  const stored = await swEvaluate(`chrome.storage.local.get('settings').then((r) => r.settings)`);
  console.log('  stored settings:', JSON.stringify(stored));
  assert(stored.mode === 'depth' && stored.depth === 12 && stored.multiPv === 2 && stored.auto === true && stored.sideOverride === 'auto' && stored.autoplay === false, 'settings persisted to chrome.storage.local');
  assert(!('enabled' in stored), 'panel visibility is per tab and not persisted');

  await p.goto('https://lichess.org/analysis', { wait: 4000, ready: '!!document.querySelector("cg-board piece")' });
  s = await waitFor('restored settings after reload', (x) => ready(x, 2) && x.lines.length === 2 && /^depth 12\b/.test(x.meta || '') && x.fen === START_FEN);
  assert(s.controls.mode === 'depth' && s.controls.value === '12' && s.controls.multiPv === '2' && s.controls.auto === true, 'controls restored from storage after reload');
  await p.screenshot(`${SHOT_DIR}/chess-arrow-depth12-multipv2.png`);

  // --- Engine crash recovery ------------------------------------------------
  console.log('\n[9] Engine crash recovery');
  // Feed the engine frame a malformed FEN with an id the content script ignores.
  // Stockfish exits on an invalid FEN; the panel must show the error and Analyze must recover.
  await p.evaluate(`(() => {
    const frame = document.getElementById('chess-arrow-engine-frame');
    frame.contentWindow.postMessage({ source: 'chess-arrow-content', type: 'analyze', id: 987654321, fen: 'not a fen', mode: 'depth', value: 6, multiPv: 1 }, '*');
    return true;
  })()`);
  s = await waitFor('engine error surfaced', (x) => x.status.startsWith('Engine error') && x.controls.analyzeText === 'Analyze');
  assert(/^Engine error: Stockfish crashed: Invalid FEN/.test(s.status), 'crash is reported with the engine reason: ' + s.status);
  await clickAct('analyze');
  s = await waitFor('engine recovered after Analyze', (x) => ready(x, 2) && x.fen === START_FEN && /^depth 12\b/.test(x.meta || '') && x.lines.length === 2);
  assert(true, 'Analyze restarts Stockfish after a crash and restores arrows/rows');

  // --- Outcomes: checkmate, threefold repetition, insufficient material ------
  console.log('\n[10] Outcome detection: checkmate, threefold repetition, insufficient material');
  await setCheck('auto', false);
  await setSelect('mode', 'time');
  await setValue(400);
  await setSelect('multiPv', '1');
  await p.goto('https://lichess.org/analysis', { wait: 4000, ready: '!!document.querySelector("cg-board piece")' });
  // Loading the page always runs one analysis (forceNext); with Auto off later moves wait for Analyze.
  s = await waitFor('fresh board for outcome test', (x) => x.fen === START_FEN && x.controls && x.controls.auto === false && x.status.startsWith('Analysis ready'));

  // Fool's mate: 1. f3 e5 2. g4 Qh4#
  // (The adapter always emits "0 1" move counters because the board DOM has none.)
  const FOOLS_MATE = [
    ['f2', 'f3', 'rnbqkbnr/pppppppp/8/8/8/5P2/PPPPP1PP/RNBQKBNR b KQkq - 0 1'],
    ['e7', 'e5', 'rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq e6 0 1'],
    ['g2', 'g4', 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 1'],
    ['d8', 'h4', 'rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 0 1'],
  ];
  for (let i = 0; i < FOOLS_MATE.length; i++) {
    const [from, to, fen] = FOOLS_MATE[i];
    s = await clickMove(from, to, fen, `Fool's mate move ${from}${to}`, i === FOOLS_MATE.length - 1);
  }
  assert(s.outcomeVisible && s.outcomeTitle === 'CHECKMATE', 'checkmate banner shown');
  assert(s.outcomeDetail === 'Black wins by checkmate · 0-1', 'banner explains winner and result: ' + s.outcomeDetail);
  assert(s.eval === '0-1', 'eval area shows 0-1 instead of blank');
  assert(s.barw === '0%' && s.barb === '100%', 'win bar reads 0% / 100%: ' + s.barw + ' / ' + s.barb);
  assert(s.pv === 'Game over — Black wins by checkmate · 0-1', 'PV box explains the game over: ' + s.pv);
  assert(s.polygons.length === 0 && s.labels.length === 0, 'no arrows are drawn on a finished game');
  assert(s.lines.length === 0 && !s.linesVisible, 'no stale engine lines under the banner');
  assert(s.status.startsWith('Game over · Black wins by checkmate'), 'status line reports game over: ' + s.status);
  assert(s.controls.analyzeDisabled === true, 'Analyze button disabled at a terminal position');
  await p.screenshot(`${SHOT_DIR}/chess-arrow-checkmate.png`);

  // Threefold repetition with knight shuffles: 1. Nf3 Nf6 2. Ng1 Ng8 3. Nf3 Nf6 4. Ng1 Ng8
  await p.goto('https://lichess.org/analysis', { wait: 4000, ready: '!!document.querySelector("cg-board piece")' });
  s = await waitFor('fresh board for repetition test', (x) => x.fen === START_FEN && x.controls && x.controls.auto === false && x.status.startsWith('Analysis ready'));
  const REPETITION = [
    ['g1', 'f3', 'rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq - 0 1'],
    ['g8', 'f6', 'rnbqkb1r/pppppppp/5n2/8/8/5N2/PPPPPPPP/RNBQKB1R w KQkq - 0 1'],
    ['f3', 'g1', 'rnbqkb1r/pppppppp/5n2/8/8/8/PPPPPPPP/RNBQKBNR b KQkq - 0 1'],
    ['f6', 'g8', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'],
    ['g1', 'f3', 'rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq - 0 1'],
    ['g8', 'f6', 'rnbqkb1r/pppppppp/5n2/8/8/5N2/PPPPPPPP/RNBQKB1R w KQkq - 0 1'],
    ['f3', 'g1', 'rnbqkb1r/pppppppp/5n2/8/8/8/PPPPPPPP/RNBQKBNR b KQkq - 0 1'],
    ['f6', 'g8', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'],
  ];
  for (let i = 0; i < REPETITION.length; i++) {
    const [from, to, fen] = REPETITION[i];
    s = await clickMove(from, to, fen, `repetition move ${from}${to}`, i === REPETITION.length - 1);
  }
  assert(s.outcomeVisible && s.outcomeTitle === 'DRAW', 'threefold repetition is detected as a draw');
  assert(s.outcomeDetail === 'Threefold repetition ½-½', 'draw banner names the reason: ' + s.outcomeDetail);
  assert(s.outcomeClass.includes('draw'), 'draw banner uses the neutral draw style');
  assert(s.eval === '½-½' && s.barw === '50%' && s.barb === '50%', 'draw shown as ½-½ with a 50% / 50% bar');
  assert(s.pv === 'Game over — Threefold repetition ½-½', 'PV box explains the draw: ' + s.pv);
  assert(s.status.startsWith('Game over · Threefold repetition'), 'status line reports the draw: ' + s.status);
  assert(s.polygons.length === 0 && s.lines.length === 0 && s.controls.analyzeDisabled === true, 'draw: no arrows, no rows, Analyze disabled');
  await p.screenshot(`${SHOT_DIR}/chess-arrow-threefold.png`);

  // Insufficient material: bare kings loaded through a lichess analysis FEN URL.
  await p.goto(KINGS_URL, { wait: 4000, ready: '!!document.querySelector("cg-board piece")' });
  s = await waitFor('bare-kings board', (x) => x.fen === '8/8/8/4k3/8/8/4K3/8 w - - 0 1' && x.outcomeVisible, 15000);
  assert(s.outcomeTitle === 'DRAW' && s.outcomeDetail === 'Insufficient material · ½-½', 'insufficient material detected without engine: ' + s.outcomeDetail);
  assert(s.eval === '½-½' && s.barw === '50%' && s.barb === '50%', 'insufficient material shown as a ½-½ draw');
  assert(s.pv === 'Game over — Insufficient material · ½-½', 'insufficient material explained in the PV box');

  // --- Knight arrows drawn as an L ------------------------------------------
  console.log('\n[11] Knight arrows are L-shaped');
  await setSelect('mode', 'depth');
  await setValue(8);
  await p.goto(KNIGHT_URL, { wait: 4000, ready: '!!document.querySelector("cg-board piece")' });
  const knightFen = 'r3k2r/pppqpppp/8/4N3/8/8/PPPPPPPP/R3K2R w KQkq - 0 1';
  s = await waitFor('knight-fork board loaded', (x) => x.fen === knightFen, 15000);
  assert(s.outcomeVisible === false, 'knight-fork board is a playable position');
  await setCheck('auto', true);
  s = await waitFor('knight position analysis', (x) => ready(x, 1) && x.fen === knightFen && /^depth 8\b/.test(x.meta || ''), 25000);
  assert(/^1\. N/.test(s.pv), 'engine best move is a knight move: ' + s.pv.slice(0, 40));
  assert(s.polygons[0].shape === 'knight', 'knight arrow is rendered with the L-shaped geometry');
  assert((s.polygons[0].points.match(/[^ ]+/g) || []).length === 9, 'knight L polygon has 9 points (straight arrows have 7)');
  assert(s.polygons[0].fill === COLORS[0], 'knight arrow uses the dark-red primary colour');
  await p.screenshot(`${SHOT_DIR}/chess-arrow-knight.png`);

  // --- Autoplay on lichess analysis ------------------------------------------
  console.log('\n[12] Autoplay on lichess analysis + cancellation');
  await setCheck('auto', true);
  await setSelect('mode', 'time');
  await setValue(700);
  await p.goto('https://lichess.org/analysis', { wait: 4000, ready: '!!document.querySelector("cg-board piece")' });
  s = await waitFor('fresh board before autoplay', (x) => x.fen === START_FEN && x.controls && x.controls.mode === 'time' && x.controls.value === '700' && x.controls.auto === true && ready(x, 1), 20000);
  assert(s.controls.autoplay === false, 'Autoplay starts off');
  await setCheck('autoplay', true);
  s = await waitFor('autoplay status indicator', (x) => x.status.startsWith('Analysis ready') && x.status.endsWith('Autoplay'), 15000);
  assert(s.controls.autoplay === true && s.status.endsWith('Autoplay'), 'Autoplay checkbox on and status mentions it: ' + s.status);
  s = await waitFor('first autoplay move', (x) => x.fen !== START_FEN && x.controls && x.controls.autoplay === true, 15000);
  const fen1 = s.fen;
  console.log('  first autoplay FEN:', fen1);
  assert(fen1 !== START_FEN && fen1.split(' ').length === 6, 'engine played a move on the board by itself');
  await sleep(200);
  s = await waitFor('second autoplay move', (x) => x.fen !== fen1 && x.fen !== START_FEN && x.controls && x.controls.autoplay === true, 15000);
  const fen2 = s.fen;
  console.log('  second autoplay FEN:', fen2);
  assert(fen2 !== fen1, 'autoplay keeps playing the next position automatically');
  await p.screenshot(`${SHOT_DIR}/chess-arrow-autoplay.png`);
  await setCheck('autoplay', false);
  await sleep(500);
  const off = await snap();
  assert(off.controls.autoplay === false, 'Autoplay checkbox switched off');
  await sleep(2800);
  s = await snap();
  assert(s.fen === off.fen, 'Autoplay off: board stops moving (' + off.fen.slice(0, 26) + '…)');
  s = await waitFor('settled after autoplay off', (x) => x.status.startsWith('Analysis ready') && !x.status.includes('Autoplay') && x.polygons.length === 1, 15000);
  assert(!s.status.includes('Autoplay'), 'status no longer shows Autoplay: ' + s.status);

  // --- Autoplay on chess.com (content-script clicks) --------------------------
  console.log('\n[13] Autoplay on chess.com /play/computer');
  await p.goto('https://www.chess.com/play/computer', { wait: 6000, ready: '!!document.querySelector("wc-chess-board .piece")' });
  const clickVisibleButton = (label) =>
    p.evaluate(`(() => {
      const buttons = [...document.querySelectorAll('button')].filter((el) => el.textContent.trim() === ${JSON.stringify(label)} && el.getBoundingClientRect().width > 0);
      if (buttons.length) { buttons[buttons.length - 1].click(); return true; }
      return false;
    })()`);
  await clickVisibleButton('Start');
  await sleep(1200);
  const clickedPlay = await clickVisibleButton('Play');
  console.log('  start modal/play clicked:', clickedPlay);
  for (let i = 0; i < 40; i++) {
    const playing = await p.evaluate(`![...document.querySelectorAll('button')].some((el) => el.textContent.trim() === 'Play' && el.getBoundingClientRect().width > 0)`);
    if (playing) break;
    await sleep(250);
  }
  await sleep(900);
  assert((await setValue(500)) === '500', 'time mode set to 500 ms');
  s = await waitFor('chess.com ready before autoplay', (x) => x.fen === CHESSCOM_START && x.controls && x.controls.auto === true && x.controls.autoplay === false && ready(x, 1), 25000);
  assert(s.fen === CHESSCOM_START, 'chess.com start position analyzed with Autoplay off');
  await setCheck('autoplay', true);
  s = await waitFor('chess.com autoplay move', (x) => x.controls && x.controls.autoplay === true && x.fen && x.fen !== CHESSCOM_START, 30000);
  console.log('  chess.com autoplay FEN:', s.fen);
  assert(s.fen !== CHESSCOM_START, 'Autoplay played an engine move on the chess.com board');
  await sleep(300);
  s = await snap();
  assert(s.fen !== CHESSCOM_START && s.fen.startsWith('rnbqkbnr/'), 'chess.com accepted the synthetic click move (' + s.fen.slice(0, 30) + '…)');
  await p.screenshot(`${SHOT_DIR}/chess-arrow-chesscom-autoplay.png`);
  await setCheck('autoplay', false);
  s = await waitFor('chess.com autoplay off', (x) => x.controls && x.controls.autoplay === false);
  assert(s.controls.autoplay === false, 'Autoplay switched off on chess.com');

  const storedFinal = await swEvaluate(`chrome.storage.local.get('settings').then((r) => r.settings)`);
  assert(storedFinal.autoplay === false, 'Autoplay off persisted to storage');

  if (p.errors.length) throw new Error('page errors: ' + p.errors.join(' | '));
  console.log('\nALL FEATURE CHECKS PASSED');
} finally {
  await p.close().catch(() => {});
  await b.close();
}
