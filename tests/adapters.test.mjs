import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/chess.js';
import '../src/adapters.js';
import '../src/overlay.js';

const { Chess, Adapters: A, arrowPoints } = globalThis.ChessArrow;
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

function piecesFromFen(fen) {
  const pos = Chess.parseFen(fen);
  const pieces = [];
  for (let sq = 0; sq < 64; sq++) {
    const p = pos.board[sq];
    if (p) pieces.push({ color: p[0], type: p[1], file: sq & 7, rank: sq >> 3 });
  }
  return pieces;
}

const sq = (name) => {
  const i = Chess.parseSquare(name);
  return { file: i & 7, rank: i >> 3 };
};

function withoutPiece(pieces, name) {
  const target = sq(name);
  return pieces.filter((p) => !(p.file === target.file && p.rank === target.rank));
}

test('buildFen: starting position', () => {
  const out = A.buildFen({ pieces: piecesFromFen(START) });
  assert.equal(out.ok, true);
  assert.equal(out.fen, START);
  assert.equal(out.turn, 'w');
  assert.equal(out.turnSource, 'default');
});

test('buildFen: last-move highlight gives side to move and en passant', () => {
  const fen = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
  const out = A.buildFen({ pieces: piecesFromFen(fen), highlights: [sq('e2'), sq('e4')] });
  assert.equal(out.ok, true);
  assert.equal(out.turn, 'b');
  assert.equal(out.turnSource, 'last-move');
  // White just played e2-e4: the occupied highlight (e4) marks the mover, so black is to move.
  assert.equal(out.fen, 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1');
});

test('buildFen: clocks beat highlights, manual override beats clocks', () => {
  const fen = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
  const pieces = piecesFromFen(fen);
  const highlights = [sq('e2'), sq('e4')];

  const byClock = A.buildFen({ pieces, highlights, clockTurn: 'w' });
  assert.equal(byClock.turn, 'w');
  assert.equal(byClock.turnSource, 'clock');

  const byManual = A.buildFen({ pieces, highlights, clockTurn: 'w', sideOverride: 'b' });
  assert.equal(byManual.turn, 'b');
  assert.equal(byManual.turnSource, 'manual');
  assert.ok(byManual.fen.includes(' b KQkq e3 '));

  // Manual override to the mover's own colour: the en-passant square would be on
  // the wrong rank for the side to move and Stockfish rejects such a FEN, so it is dropped.
  const byManualWhite = A.buildFen({ pieces, highlights, sideOverride: 'w' });
  assert.equal(byManualWhite.fen, 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1');
});

test('buildFen: en passant target for a black double push requires White to move', () => {
  const fen = 'rnbqkbnr/ppp1pppp/8/3p4/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const pieces = piecesFromFen(fen);
  const highlights = [sq('d7'), sq('d5')];
  const auto = A.buildFen({ pieces, highlights });
  assert.equal(auto.turn, 'w');
  assert.equal(auto.fen, 'rnbqkbnr/ppp1pppp/8/3p4/8/8/PPPPPPPP/RNBQKBNR w KQkq d6 0 1');
  const manualBlack = A.buildFen({ pieces, highlights, sideOverride: 'b' });
  assert.equal(manualBlack.fen, 'rnbqkbnr/ppp1pppp/8/3p4/8/8/PPPPPPPP/RNBQKBNR b KQkq - 0 1');
});

test('buildFen: infer castling rights from king and rook home squares', () => {
  const pieces = withoutPiece(piecesFromFen(START), 'a1');
  const out = A.buildFen({ pieces });
  assert.equal(out.ok, true);
  assert.ok(out.fen.includes(' w Kkq '));
});

test('buildFen: rejects incomplete or overlapping boards', () => {
  const pieces = piecesFromFen(START);
  const noBlackKing = withoutPiece(pieces, 'e8');
  const bad = A.buildFen({ pieces: noBlackKing });
  assert.equal(bad.ok, false);
  assert.match(bad.error, /king/i);

  const overlap = pieces.concat([{ color: 'w', type: 'q', file: 0, rank: 0 }]);
  assert.equal(A.buildFen({ pieces: overlap }).ok, false);
});

test('findLastMove ignores ambiguous highlight sets', () => {
  const fen = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
  const pieces = piecesFromFen(fen);
  const out = A.buildFen({ pieces, highlights: [sq('e2'), sq('e7'), sq('e4')] });
  assert.equal(out.turnSource, 'default');
  assert.ok(out.fen.includes(' - 0 1'));
});

test('class parsers match live chess.com and lichess markup', () => {
  assert.deepEqual(A.parseChesscomPieceClass('piece br square-88'), { color: 'b', type: 'r' });
  assert.deepEqual(A.parseChesscomPieceClass('piece wp square-52'), { color: 'w', type: 'p' });
  assert.equal(A.parseChesscomPieceClass('piece'), null);
  assert.deepEqual(A.parseSquareToken('highlight square-52'), { file: 4, rank: 1 });
  assert.equal(A.parseSquareToken('square-99'), null);

  assert.deepEqual(A.parseLichessPieceClass('white pawn'), { color: 'w', type: 'p' });
  assert.deepEqual(A.parseLichessPieceClass('black knight'), { color: 'b', type: 'n' });
  assert.equal(A.parseLichessPieceClass('ghost'), null);
});

test('geometry: visual cell mapping for both orientations', () => {
  const rect = { left: 350, top: 65, width: 712, height: 712 };
  // Live lichess TV sample: black king drawn at visual column 4, row 6 on a flipped board.
  const { col, row } = A.cellFromRect(rect, { left: 706, top: 599, width: 89, height: 89 });
  assert.deepEqual({ col, row }, { col: 4, row: 6 });
  assert.deepEqual(A.visualToBoard(col, row, 'black'), { file: 3, rank: 6 });
  assert.deepEqual(A.visualToBoard(col, row, 'white'), { file: 4, rank: 1 });

  for (const orientation of ['white', 'black']) {
    for (let file = 0; file < 8; file++) {
      for (let rank = 0; rank < 8; rank++) {
        const visual = A.boardToVisual(file, rank, orientation);
        assert.deepEqual(A.visualToBoard(visual.col, visual.row, orientation), { file, rank });
      }
    }
  }
});

test('arrow geometry stays inside the diagonal for adjacent squares', () => {
  const pts = arrowPoints({ col: 0.5, row: 0.5 }, { col: 1.5, row: 0.5 });
  assert.ok(pts && pts.length === 7);
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  assert.ok(Math.min(...xs) >= 0.5 && Math.max(...xs) <= 1.5);
  assert.ok(Math.min(...ys) >= 0 && Math.max(...ys) <= 1);
  assert.equal(arrowPoints({ col: 0, row: 0 }, { col: 0, row: 0 }), null);
});

test('knight arrows are drawn as an L with the two-square leg first', () => {
  const { knightArrowPoints, ARROW_COLORS } = globalThis.ChessArrow;
  // g1 -> f3: two squares up, one left; the corner sits at (g1.col, f3.row).
  const from = { col: 6.5, row: 7.5 };
  const to = { col: 5.5, row: 5.5 };
  const pts = knightArrowPoints(from, to);
  assert.equal(pts.length, 9);
  assert.ok(Array.isArray(ARROW_COLORS) && ARROW_COLORS.length === 3);
  assert.notEqual(ARROW_COLORS[0], '#15781b');

  // Every point stays near the two legs' bounding box.
  for (const p of pts) {
    assert.ok(p.x >= 5.5 && p.x <= 6.65, 'x in range: ' + p.x);
    assert.ok(p.y >= 5.2 && p.y <= 7.45, 'y in range: ' + p.y);
  }
  // The first leg runs along g1's file from row 7.4 up to the corner, then turns:
  // the mitred corner joins the vertical first leg with the horizontal second leg.
  const startPlus = pts[0];
  assert.ok(Math.abs(startPlus.x - (from.col + 0.085)) < 0.01 && Math.abs(startPlus.y - 7.4) < 0.01);
  const cornerPlus = pts[1];
  assert.ok(Math.abs(cornerPlus.x - (from.col + 0.085)) < 0.01 && Math.abs(cornerPlus.y - (to.row - 0.085)) < 0.01);
  // The arrow head is perpendicular to the horizontal second leg.
  assert.ok(Math.abs(pts[3].y - (to.row - 0.25)) < 0.01 && Math.abs(pts[5].y - (to.row + 0.25)) < 0.01);
  // The tip points at the destination square.
  const tip = pts[4];
  assert.ok(Math.abs(tip.x - (to.col + 0.07)) < 0.01 && Math.abs(tip.y - to.row) < 0.01);

  // All four knight orientations produce nine points inside the board.
  for (const [dc, dr] of [[1, 2], [2, 1], [1, -2], [-2, -1], [-1, 2], [2, -1]]) {
    const a = { col: 3.5, row: 3.5 };
    const b = { col: 3.5 + dc, row: 3.5 + dr };
    const k = knightArrowPoints(a, b);
    assert.equal(k.length, 9);
    for (const p of k) {
      assert.ok(p.x >= 1.0 && p.x <= 6.25, 'in board x: ' + p.x);
      assert.ok(p.y >= 1.0 && p.y <= 6.25, 'in board y: ' + p.y);
    }
  }
  // Non-knight moves fall back to the straight arrow.
  assert.equal(knightArrowPoints({ col: 0.5, row: 0.5 }, { col: 1.5, row: 0.5 }).length, 7);
});

test('parseOutcome: lichess and chess.com status lines', () => {
  const cases = [
    [{ text: 'White resigned', result: '0-1' }, 'resignation', 'b'],
    [{ text: 'Black resigned', result: '1-0' }, 'resignation', 'w'],
    [{ text: 'Checkmate • Black is victorious', result: '0-1' }, 'checkmate', 'b'],
    [{ text: 'Checkmate • White is victorious', result: '1-0' }, 'checkmate', 'w'],
    [{ text: 'Time out • White is victorious', result: '1-0' }, 'timeout', 'w'],
    [{ text: 'Time out • Black is victorious', result: '0-1' }, 'timeout', 'b'],
    [{ text: 'Draw agreed', result: '1/2-1/2' }, 'agreement', null],
    [{ text: 'Stalemate', result: '½-½' }, 'stalemate', null],
    [{ text: 'Threefold repetition', result: '½-½' }, 'threefold-repetition', null],
    [{ text: 'Insufficient material', result: '½-½' }, 'insufficient-material', null],
    [{ text: 'Fifty-move rule', result: '½-½' }, 'fifty-move', null],
    [{ text: 'Game Aborted', result: '0-1' }, 'aborted', 'b'],
    [{ text: 'Game Aborted resignwhite', result: '0-1' }, 'resignation', 'b'],
    [{ text: 'resignblack', result: '1-0' }, 'resignation', 'w'],
    [{ text: 'White is victorious', result: '1-0' }, 'result', 'w'],
    [{ text: 'Black won', result: '' }, 'result', 'b'],
    [{ text: 'right now', result: '' }, null, null],
    [{ text: '', result: '' }, null, null],
  ];
  for (const [input, type, winner] of cases) {
    const out = A.parseOutcome(input);
    if (type === null) {
      assert.equal(out, null, JSON.stringify(input));
    } else {
      assert.ok(out, 'expected outcome for ' + JSON.stringify(input));
      assert.equal(out.type, type, JSON.stringify(input));
      assert.equal(out.winner, winner, JSON.stringify(input));
      assert.equal(out.terminal, true);
    }
  }
});
