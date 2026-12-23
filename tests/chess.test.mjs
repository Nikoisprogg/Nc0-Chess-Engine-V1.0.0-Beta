import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/chess.js';

const { Chess } = globalThis.ChessArrow;
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

function perft(fen, depth) {
  const pos = Chess.parseFen(fen);
  return count(pos, depth);
}

function count(pos, depth) {
  const moves = Chess.generateMoves(pos);
  if (depth <= 1) return moves.length;
  let nodes = 0;
  for (const move of moves) nodes += count(Chess.applyMove(pos, move), depth - 1);
  return nodes;
}

test('FEN round-trips', () => {
  assert.equal(Chess.toFen(Chess.parseFen(START)), START);
  const kiwipete = 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1';
  assert.equal(Chess.toFen(Chess.parseFen(kiwipete)), kiwipete);
});

test('perft matches known node counts', () => {
  assert.equal(perft(START, 1), 20);
  assert.equal(perft(START, 2), 400);
  assert.equal(perft(START, 3), 8902);
  assert.equal(perft(START, 4), 197281);

  const kiwipete = 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1';
  assert.equal(perft(kiwipete, 1), 48);
  assert.equal(perft(kiwipete, 2), 2039);
  assert.equal(perft(kiwipete, 3), 97862);

  const pos3 = '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1';
  assert.equal(perft(pos3, 1), 14);
  assert.equal(perft(pos3, 2), 191);
  assert.equal(perft(pos3, 3), 2812);
  assert.equal(perft(pos3, 4), 43238);

  const pos4 = 'r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1';
  assert.equal(perft(pos4, 1), 6);
  assert.equal(perft(pos4, 2), 264);
  assert.equal(perft(pos4, 3), 9467);

  const pos5 = 'rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8';
  assert.equal(perft(pos5, 1), 44);
  assert.equal(perft(pos5, 2), 1486);
  assert.equal(perft(pos5, 3), 62379);

  const pos6 = 'r4rk1/1pp1qppp/p1np1n2/2b1p1B1/2B1P1b1/P1NP1N2/1PP1QPPP/R4RK1 w - - 0 10';
  assert.equal(perft(pos6, 1), 46);
  assert.equal(perft(pos6, 2), 2079);
  assert.equal(perft(pos6, 3), 89890);
});

test('applyMove produces the expected FEN', () => {
  let pos = Chess.parseFen(START);
  for (const uci of ['e2e4', 'e7e5', 'g1f3']) {
    const move = Chess.moveFromUci(pos, uci);
    assert.ok(move, 'legal move ' + uci);
    pos = Chess.applyMove(pos, move);
  }
  assert.equal(Chess.toFen(pos), 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2');
});

test('SAN: basic moves, checks, mates, castling, promotion, en passant', () => {
  assert.equal(Chess.uciToSan(START, 'g1f3'), 'Nf3');
  assert.equal(Chess.uciToSan(START, 'e2e4'), 'e4');
  assert.equal(Chess.uciToSan('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', 'a1a8'), 'Ra8#');
  assert.equal(Chess.uciToSan('8/P7/8/8/8/8/8/K6k w - - 0 1', 'a7a8q'), 'a8=Q+');
  assert.equal(Chess.uciToSan('rnbqkbnr/ppp1pppp/8/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 2', 'e5d6'), 'exd6');
  assert.equal(Chess.uciToSan('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1g1'), 'O-O');
  assert.equal(Chess.uciToSan('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1c1'), 'O-O-O');
  assert.equal(Chess.uciToSan('4k3/8/8/8/8/4k3/4r3/4K3 w - - 0 1', 'e1e2'), null, 'king cannot capture a defended rook');
});

test('SAN: disambiguation by file and by rank', () => {
  const knights = '4k3/8/8/8/8/2N1N3/8/4K3 w - - 0 1';
  assert.equal(Chess.uciToSan(knights, 'c3d5'), 'Ncd5');
  assert.equal(Chess.uciToSan(knights, 'e3d5'), 'Ned5');

  const rooks = '4k3/8/8/8/8/R7/8/R3K3 w - - 0 1';
  assert.equal(Chess.uciToSan(rooks, 'a1a2'), 'R1a2');
  assert.equal(Chess.uciToSan(rooks, 'a3a2'), 'R3a2');
});

test('getOutcome: checkmate, stalemate and rule draws', () => {
  const mate = Chess.getOutcome('rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3');
  assert.equal(mate.type, 'checkmate');
  assert.equal(mate.winner, 'b');
  assert.equal(mate.terminal, true);
  // White delivering mate
  const mateWhite = Chess.getOutcome('R5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1');
  assert.equal(mateWhite.type, 'checkmate');
  assert.equal(mateWhite.winner, 'w');

  const stale = Chess.getOutcome('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');
  assert.equal(stale.type, 'stalemate');
  assert.equal(stale.winner, null);

  assert.equal(Chess.getOutcome(START), null);
  assert.equal(Chess.getOutcome('not a fen'), null);
});

test('getOutcome: insufficient material and fifty-move rule', () => {
  assert.equal(Chess.getOutcome('8/8/8/4k3/8/8/4K3/8 w - - 0 1').type, 'insufficient-material');
  assert.equal(Chess.getOutcome('8/8/8/4k3/8/8/4K3/5B2 w - - 0 1').type, 'insufficient-material');
  assert.equal(Chess.getOutcome('8/8/8/4k3/8/8/4K3/5N2 w - - 0 1').type, 'insufficient-material');
  // Same-colour bishops cannot mate.
  assert.equal(Chess.getOutcome('8/8/2b5/4k3/8/8/2B1K3/8 w - - 0 1').type, 'insufficient-material');
  // Opposite-colour bishops can, and two knights keep mating potential.
  assert.equal(Chess.getOutcome('8/8/2b5/4k3/8/8/8/2B1K3 w - - 0 1'), null);
  assert.equal(Chess.getOutcome('8/8/8/4k3/8/8/4K3/5NN1 w - - 0 1'), null);
  assert.equal(Chess.getOutcome('8/8/8/4k3/8/8/4P3/4K3 w - - 0 1'), null);

  const fifty = Chess.getOutcome('8/8/8/4k3/8/8/4K3/4R3 w - - 100 80');
  assert.equal(fifty.type, 'fifty-move');
  assert.equal(fifty.winner, null);
});

test('winPercent: logistic cp curve and mate bounds', () => {
  assert.equal(Chess.winPercent(null), null);
  assert.equal(Chess.winPercent({ type: 'cp', value: 'x' }), null);
  const even = Chess.winPercent({ type: 'cp', value: 0 });
  assert.ok(Math.abs(even - 50) < 1e-9);
  const plus = Chess.winPercent({ type: 'cp', value: 100 });
  assert.ok(plus > 58 && plus < 60, 'cp 100 -> ~59.1%, got ' + plus);
  const minus = Chess.winPercent({ type: 'cp', value: -100 });
  assert.ok(Math.abs(plus + minus - 100) < 1e-9, 'curve is symmetric');
  assert.ok(Chess.winPercent({ type: 'cp', value: 10000 }) > 99.9);
  assert.equal(Chess.winPercent({ type: 'mate', value: 3 }), 100);
  assert.equal(Chess.winPercent({ type: 'mate', value: -2 }), 0);
  assert.equal(Chess.winPercent({ type: 'mate', value: 0 }), 50);
});

test('positionKey ignores move counters', () => {
  assert.equal(
    Chess.positionKey('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
    Chess.positionKey('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 7 42')
  );
});

test('lineToSan converts a principal variation and stops on illegal moves', () => {
  const line = Chess.lineToSan(START, ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6', 'b5a4', 'g8f6', 'e1g1']);
  assert.equal(line.complete, true);
  assert.deepEqual(line.san, ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O']);

  const broken = Chess.lineToSan(START, ['e2e4', 'e2e4']);
  assert.equal(broken.complete, false);
  assert.deepEqual(broken.san, ['e4']);
});
