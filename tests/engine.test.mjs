// Integration check: FENs produced by the adapters must be accepted by the real
// Stockfish WASM build. Stockfish 19 terminates the process on an invalid FEN
// (e.g. an en-passant square on the wrong rank for the side to move), so this
// guards the adapter <-> engine contract end to end.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import '../src/chess.js';
import '../src/adapters.js';
import '../src/zarrnative.js';
import '../src/maia.js';
import '../src/torch4.js';

const { Chess, Adapters: A, ZarrNative, Maia, Torch4 } = globalThis.ChessArrow;
const ENGINE = join(dirname(fileURLToPath(import.meta.url)), '..', 'vendor', 'stockfish', 'stockfish-19-lite-single.js');

function runEngine(fen, depth) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [ENGINE], { stdio: ['pipe', 'pipe', 'pipe'] });
    let buffer = '';
    let stderr = '';
    let finished = false;
    let critical = null;
    const finish = (result) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      try {
        child.kill();
      } catch {
        /* already gone */
      }
      resolve(result);
    };
    const timer = setTimeout(() => finish({ ok: false, reason: 'engine timeout' }), 25000);
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });
    child.on('error', (err) => finish({ ok: false, reason: String(err) }));
    child.on('exit', (code) => {
      finish({ ok: false, reason: critical || `engine exited with code ${code}: ${stderr.slice(0, 200)}` });
    });
    let started = false;
    child.stdout.on('data', (chunk) => {
      // The WASM build attaches its stdin reader lazily; send "uci" once it is up
      // (the banner line arrives only after the module has initialised).
      if (!started) {
        started = true;
        child.stdin.write('uci\n');
      }
      buffer += chunk;
      let index;
      while ((index = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, index).trim();
        buffer = buffer.slice(index + 1);
        if (line === 'uciok') {
          child.stdin.write('isready\n');
        } else if (line === 'readyok') {
          child.stdin.write(`setoption name MultiPV value 1\nposition fen ${fen}\ngo depth ${depth}\n`);
        } else if (line.startsWith('bestmove')) {
          finish({ ok: true, bestmove: line });
        } else if (line.includes('CRITICAL ERROR')) {
          critical = line;
        }
      }
    });
  });
}

function piecesFromFen(fen) {
  const pos = Chess.parseFen(fen);
  const pieces = [];
  for (let sq = 0; sq < 64; sq++) {
    const piece = pos.board[sq];
    if (piece) pieces.push({ color: piece[0], type: piece[1], file: sq & 7, rank: sq >> 3 });
  }
  return pieces;
}

const keep = (name) => {
  const index = Chess.parseSquare(name);
  return { file: index & 7, rank: index >> 3 };
};

const scenarios = [
  {
    label: 'starting position',
    build: () => A.buildFen({ pieces: piecesFromFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1') }),
  },
  {
    label: '1.e4 with en-passant square e3 (Black to move)',
    build: () =>
      A.buildFen({
        pieces: piecesFromFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1'),
        highlights: [keep('e2'), keep('e4')],
      }),
  },
  {
    label: '1.e4 with a manual White-to-move override (en-passant square dropped)',
    build: () =>
      A.buildFen({
        pieces: piecesFromFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1'),
        highlights: [keep('e2'), keep('e4')],
        sideOverride: 'w',
      }),
  },
  {
    label: '1.e4 d5 with en-passant square d6 (White to move)',
    build: () =>
      A.buildFen({
        pieces: piecesFromFen('rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2'),
        highlights: [keep('d7'), keep('d5')],
      }),
  },
  {
    label: '1.e4 d5 with a manual Black-to-move override (en-passant square dropped)',
    build: () =>
      A.buildFen({
        pieces: piecesFromFen('rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2'),
        highlights: [keep('d7'), keep('d5')],
        sideOverride: 'b',
      }),
  },
  {
    label: 'open middlegame with castling rights (Kiwipete)',
    build: () =>
      A.buildFen({
        pieces: piecesFromFen('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1'),
        highlights: [keep('h2'), keep('h3')],
      }),
  },
];

test('Stockfish accepts FENs built by the adapters and returns a move', async () => {
  for (const scenario of scenarios) {
    const built = scenario.build();
    assert.equal(built.ok, true, `${scenario.label}: buildFen failed: ${built.error}`);
    const result = await runEngine(built.fen, 6);
    assert.equal(result.ok, true, `${scenario.label}: Stockfish rejected "${built.fen}": ${result.reason}`);
    assert.match(result.bestmove, /^bestmove [a-h][1-8][a-h][1-8]/, `${scenario.label}: unexpected ${result.bestmove}`);
    console.log(`  ok - ${scenario.label}: ${built.fen} -> ${result.bestmove}`);
  }
});

test('ZarrNative standalone engine finds opening moves and mate-in-1 without Stockfish', () => {
  const start = ZarrNative.search({
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    mode: 'depth',
    value: 3,
    multiPv: 3,
    elo: 2400,
  });
  assert.match(start.move, /^[a-h][1-8][a-h][1-8]/);
  assert.equal(start.lines.length, 3);
  assert.ok(start.nodes > 0);

  // Scholar's mate in 1: Qxf7#
  const mate = ZarrNative.search({
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
    mode: 'depth',
    value: 3,
    multiPv: 2,
    elo: 2400,
  });
  assert.equal(mate.move, 'h5f7');
  assert.equal(mate.lines[0].score.type, 'mate');
  assert.equal(mate.lines[0].score.value, 1);
});

test('Maia standalone engine finds human-like opening moves and mate-in-1 without Stockfish', () => {
  const start = Maia.search({
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    mode: 'time',
    value: 500,
    multiPv: 3,
    elo: 1500,
  });
  assert.match(start.move, /^[a-h][1-8][a-h][1-8]/);
  assert.equal(start.lines.length, 3);
  assert.ok(start.nodes > 0);

  const mate = Maia.search({
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
    mode: 'time',
    value: 500,
    multiPv: 2,
    elo: 1700,
  });
  assert.equal(mate.move, 'h5f7');
  assert.equal(mate.lines[0].score.type, 'mate');
  assert.equal(mate.lines[0].score.value, 1);
});

test('Torch4 standalone engine finds opening moves and mate-in-1 without Stockfish', () => {
  const start = Torch4.search({
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    mode: 'depth',
    value: 3,
    multiPv: 3,
    elo: 3200,
  });
  assert.match(start.move, /^[a-h][1-8][a-h][1-8]/);
  assert.equal(start.lines.length, 3);
  assert.ok(start.nodes > 0);

  const mate = Torch4.search({
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
    mode: 'depth',
    value: 3,
    multiPv: 2,
    elo: 3200,
  });
  assert.equal(mate.move, 'h5f7');
  assert.equal(mate.lines[0].score.type, 'mate');
  assert.equal(mate.lines[0].score.value, 1);
});
