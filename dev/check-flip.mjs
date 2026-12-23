// Verifies that flipping the board on lichess mirrors the arrow but keeps the FEN.
import { launch, sleep } from './cdp.mjs';
import { resolve } from 'node:path';

const extPath = resolve(import.meta.dirname, '..');
const b = await launch({
  headless: false,
  args: ['--enable-unsafe-extension-debugging', '--disable-blink-features=AutomationControlled'],
});
function bbox(points) {
  const pts = points.trim().split(/\s+/).map((p) => p.split(',').map(Number));
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
}
try {
  await b.send('Extensions.loadUnpacked', { path: extPath });
  const p = await b.page();
  await p.s('Page.addScriptToEvaluateOnNewDocument', {
    source: 'Object.defineProperty(navigator, "webdriver", { get: () => undefined });',
  });
  await p.goto('https://lichess.org/analysis', { wait: 4000, ready: '!!document.querySelector("cg-board piece")' });
  const snap = `(() => {
    const sr = document.getElementById('chess-arrow-panel-host').shadowRoot;
    const ov = document.getElementById('chess-arrow-overlay-host').shadowRoot;
    const poly = ov.querySelector('polygon');
    return {
      wrap: document.querySelector('.cg-wrap').className,
      status: sr.querySelector('.status-text').textContent,
      fen: sr.querySelector('.fen').value,
      points: poly ? poly.getAttribute('points') : null,
    };
  })()`;
  const waitReady = async (label) => {
    for (let i = 0; i < 60; i++) {
      const s = await p.evaluate(snap);
      if (s.status.startsWith('Analysis ready') && s.points) return s;
      await sleep(400);
    }
    throw new Error('timeout waiting for ' + label);
  };
  const before = await waitReady('initial');
  console.log('before flip:', JSON.stringify({ wrap: before.wrap, fen: before.fen, points: before.points, bbox: bbox(before.points) }));

  // Lichess listens for keydown 'f' on the page; give the page focus first.
  await p.evaluate(`document.querySelector('cg-board').dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))`);
  await p.s('Input.dispatchKeyEvent', { type: 'keyDown', key: 'f', code: 'KeyF', text: 'f', windowsVirtualKeyCode: 70, nativeVirtualKeyCode: 70 });
  await p.s('Input.dispatchKeyEvent', { type: 'keyUp', key: 'f', code: 'KeyF', windowsVirtualKeyCode: 70, nativeVirtualKeyCode: 70 });
  await sleep(400);
  const after = await waitReady('flipped');
  console.log('after flip:', JSON.stringify({ wrap: after.wrap, fen: after.fen, points: after.points, bbox: bbox(after.points) }));

  // Flipping the board is a 180-degree rotation of the drawn board (x, y) -> (8 - x, 8 - y),
  // so every arrow vertex must land on the rotated vertex of the original arrow.
  const parsePts = (s) => s.trim().split(/\s+/).map((p) => p.split(',').map(Number));
  const bp = parsePts(before.points);
  const ap = parsePts(after.points);
  const sameFen = before.fen === after.fen;
  const rotated =
    bp.length === ap.length &&
    bp.every((p, i) => Math.abs(8 - p[0] - ap[i][0]) < 0.01 && Math.abs(8 - p[1] - ap[i][1]) < 0.01);
  const flipped = after.wrap.includes('orientation-black');
  console.log(JSON.stringify({ sameFen, rotated, flipped, before: bbox(before.points), after: bbox(after.points) }));
  if (!sameFen || !rotated || !flipped) throw new Error('flip check failed');
  await p.screenshot('C:/Users/lenovo/AppData/Local/Temp/chess-arrow-lichess-flipped.png');
  console.log('OK flip');
  await p.close();
} finally {
  await b.close();
}
