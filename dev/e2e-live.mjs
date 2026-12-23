// Live end-to-end check against lichess.org and chess.com with the unpacked extension loaded.
// Usage: node dev/e2e-live.mjs [lichess|tv|chesscom|all]
import { launch, sleep } from './cdp.mjs';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';

const extPath = resolve(import.meta.dirname, '..');
const which = process.argv[2] || 'all';
const SHOT_DIR = process.env.SHOT_DIR || 'C:/Users/lenovo/AppData/Local/Temp';
const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

const b = await launch({
  headless: false,
  args: ['--enable-unsafe-extension-debugging', '--disable-blink-features=AutomationControlled'],
});
const { id: extId } = await b.send('Extensions.loadUnpacked', { path: extPath });
console.log('extension', extId);

async function newPage() {
  const p = await b.page();
  await p.s('Page.addScriptToEvaluateOnNewDocument', {
    source: 'Object.defineProperty(navigator, "webdriver", { get: () => undefined });',
  });
  const errors = [];
  b.ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.sessionId !== p.sessionId) return;
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      errors.push(d.exception?.description || d.text);
    }
  });
  p.pageErrors = errors;
  return p;
}

const snapshot = `(() => {
  const panel = document.getElementById('chess-arrow-panel-host');
  const ov = document.getElementById('chess-arrow-overlay-host');
  const sr = panel && panel.shadowRoot;
  const parse = (sel) => sr ? sr.querySelector(sel) : null;
  const polys = ov && ov.shadowRoot ? [...ov.shadowRoot.querySelectorAll('polygon')] : [];
  const svg = ov && ov.shadowRoot ? ov.shadowRoot.querySelector('svg') : null;
  return {
    panel: !!panel,
    status: parse('.status-text')?.textContent || null,
    eval: parse('.eval')?.textContent || null,
    meta: parse('.meta')?.textContent || null,
    pv: parse('.pv')?.textContent || null,
    lines: sr ? [...sr.querySelectorAll('.line')].map((l) => l.textContent) : [],
    fen: parse('.fen')?.value || null,
    polygons: polys.map((p) => ({ points: p.getAttribute('points'), fill: p.getAttribute('fill') })),
    svgBox: svg ? [svg.style.left, svg.style.top, svg.style.width, svg.style.height] : null,
    panelRect: panel ? (r => [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)])(panel.getBoundingClientRect()) : null,
    boardRect: (() => { const bd = document.querySelector('cg-board') || document.querySelector('wc-chess-board'); return bd ? (r => [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)])(bd.getBoundingClientRect()) : null; })(),
  };
})()`;

async function waitFor(p, predicate, timeoutMs, label) {
  const end = Date.now() + timeoutMs;
  let last = null;
  while (Date.now() < end) {
    last = await p.evaluate(snapshot);
    if (predicate(last)) return last;
    await sleep(400);
  }
  throw new Error('Timed out waiting for ' + label + ': ' + JSON.stringify(last));
}

async function checkLichessAnalysis() {
  const p = await newPage();
  try {
    await p.goto('https://lichess.org/analysis', { wait: 4000, ready: '!!document.querySelector("cg-board piece")' });
    const settled = await waitFor(p, (s) => s.status && s.status.startsWith('Analysis ready') && s.polygons.length > 0, 30000, 'lichess analysis');
    console.log('\n[lichess analysis]', JSON.stringify(settled, null, 2));
    if (settled.fen !== 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1') throw new Error('unexpected start FEN');
    if (!settled.pv.startsWith('1. e4')) throw new Error('unexpected PV: ' + settled.pv);
    if (settled.panelRect[0] < settled.boardRect[0] + settled.boardRect[2]) throw new Error('panel overlaps board at default viewport');
    await p.screenshot(`${SHOT_DIR}/chess-arrow-lichess-analysis.png`);
    if (p.pageErrors.length) throw new Error('page errors: ' + p.pageErrors.join(' | '));
    console.log('OK lichess analysis');
  } finally {
    await p.close();
  }
}

async function checkLichessTv() {
  const p = await newPage();
  try {
    await p.goto('https://lichess.org/tv', { wait: 5000, ready: '!!document.querySelector("cg-board piece")' });
    const settled = await waitFor(p, (s) => s.status && (s.status.startsWith('Analysis ready') || s.status.startsWith('Auto is off')) && s.polygons.length >= 0 && s.status.startsWith('Analysis ready'), 30000, 'lichess tv');
    console.log('\n[lichess tv]', JSON.stringify(settled, null, 2));
    if (settled.polygons.length < 1) throw new Error('no arrow on flipped TV board');
    await p.screenshot(`${SHOT_DIR}/chess-arrow-lichess-tv.png`);
    console.log('OK lichess tv');
  } finally {
    await p.close();
  }
}

async function clickSquare(p, boardRect, sq, orientation) {
  const file = 'abcdefgh'.indexOf(sq[0]);
  const rank = Number(sq[1]) - 1;
  const col = orientation === 'black' ? 7 - file : file;
  const row = orientation === 'black' ? rank : 7 - rank;
  const x = boardRect[0] + ((col + 0.5) * boardRect[2]) / 8;
  const y = boardRect[1] + ((row + 0.5) * boardRect[3]) / 8;
  for (const type of ['mousePressed', 'mouseReleased']) {
    await p.s('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mousePressed' ? 1 : 0, clickCount: 1 });
    await sleep(80);
  }
}

async function checkChesscom() {
  const p = await newPage();
  try {
    await p.goto('https://www.chess.com/play/computer', { wait: 6000, ready: '!!document.querySelector("wc-chess-board .piece")' });
    const start = await waitFor(p, (s) => s.status && s.status.startsWith('Analysis ready') && s.polygons.length > 0, 30000, 'chess.com start');
    console.log('\n[chess.com start]', JSON.stringify(start, null, 2));
    if (!start.fen || !start.fen.startsWith('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w')) throw new Error('unexpected chess.com FEN: ' + start.fen);
    await p.screenshot(`${SHOT_DIR}/chess-arrow-chesscom-start.png`);

    // Guest visitors land on a "Play the bots" intro modal. Its Start button only
    // dismisses the modal; the sidebar "Play" button actually starts the game.
    const clickVisibleButton = (label) =>
      p.evaluate(`(() => {
        const buttons = [...document.querySelectorAll('button')].filter((el) => el.textContent.trim() === ${JSON.stringify(label)} && el.getBoundingClientRect().width > 0);
        if (buttons.length) { buttons[buttons.length - 1].click(); return true; }
        return false;
      })()`);
    const clickedStart = await clickVisibleButton('Start');
    await sleep(1200);
    const clickedPlay = await clickVisibleButton('Play');
    console.log('start modal clicked:', clickedStart, '| play clicked:', clickedPlay);
    if (clickedPlay) {
      for (let i = 0; i < 40; i++) {
        const playing = await p.evaluate(`![...document.querySelectorAll('button')].some((el) => el.textContent.trim() === 'Play' && el.getBoundingClientRect().width > 0)`);
        if (playing) break;
        await sleep(250);
      }
    }
    await sleep(700);

    const fresh = await p.evaluate(snapshot);
    const boardRect = fresh.boardRect;
    await clickSquare(p, boardRect, 'e2', 'white');
    await sleep(400);
    await clickSquare(p, boardRect, 'e4', 'white');
    // The bot may already have replied (e.g. 1...c5) by the time the engine finishes,
    // so accept any ready position where White's pawn has reached e4.
    const moved = (s) => s.fen && s.fen !== START_FEN && s.fen.includes('4P3') && s.status.startsWith('Analysis ready') && s.polygons.length > 0;
    let afterMove;
    try {
      afterMove = await waitFor(p, moved, 15000, 'chess.com after 1.e4');
    } catch (err) {
      // One retry: the first click pair may have been swallowed while the board was still activating.
      await clickSquare(p, boardRect, 'e2', 'white');
      await sleep(400);
      await clickSquare(p, boardRect, 'e4', 'white');
      afterMove = await waitFor(p, moved, 20000, 'chess.com after 1.e4 (retry)');
    }
    console.log('\n[chess.com after 1.e4]', JSON.stringify(afterMove, null, 2));
    if (!afterMove.fen.startsWith('rnbqkbnr/pp')) throw new Error('unexpected chess.com FEN after e4: ' + afterMove.fen);
    if (afterMove.fen.includes(' b ')) {
      // Bot has not replied yet: Black to move and e3 must be the en-passant target.
      if (!afterMove.fen.startsWith('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3')) throw new Error('unexpected black-to-move FEN: ' + afterMove.fen);
    }
    await p.screenshot(`${SHOT_DIR}/chess-arrow-chesscom-e4.png`);
    console.log('OK chess.com');
  } finally {
    await p.close();
  }
}

try {
  if (which === 'all' || which === 'lichess') await checkLichessAnalysis();
  if (which === 'all' || which === 'tv') await checkLichessTv();
  if (which === 'all' || which === 'chesscom') await checkChesscom();
} finally {
  await b.close();
}
