/* @NC0_PROTECTED src/chess.js */
(function(){
const _0xv13fe58=["5tUMI/84FuU=","nw==","Vg==","tQ==","Ig==","2A==","zJbhl24O","T4c0EX8FL2Qqp5/utMJScGDZgaSxofK0/2zk","WA==","iVO4im2lQs2wOoWd+tWK0kQhV0MAKFb4F/Tp","HA==","EA==","+jBnQS1R","V/BK5qRtZ5dH2Dl7stXH0jtD","3ZmGikYCFhayq02fJKsv4Sp3Zr3ZKblM","mZZyYEtZVoeZGoMCEQZHW3EnviBmPm1R","","Xw==","hbXsOA==","yCYdGr2NEqoU6rnFZnJ4A1YKjXgwF/iWsXw=","k8KbnXWWXi30FnGCwCSFcTs2Evf/QgwQ7FcuDXk=","YUFTVDXB/89Os68xxiSCwFZ5fUIs/7L7tw==","2w==","4Q==","yZc=","3w==","1kY=","kg==","s8w=","rUI=","QMjqL5yjnIGq0cjGLe9N0s9808Kma/Imv6g=","Tg==","ydhPN/M7EuiBiRfF","oWcc","a5V0ktM=","rw==","cQ==","jA==","lA==","aqofUnoNK3Q8","NJi+WhxkhGCi","vWOaz3w=","XtIHt+Joz1Pe","e1UfFlcyqIt/","7DdjRyUXcGFWNQ==","WPda87Epbth3+FcptdjM","/ZmDnkwNG1Wdi23Le6cg/m9yZrjB","mZZ3dEFWW8S2OqNWQgJCSjQhuGFn","1ECGKEGa","HxE7Mw==","rZQ=","9CYPHreNGO82"];const _0xk736cd5="Qi15zpP8sZD0I9p6LvhxYfE7QdgtHlgOhIBqoCgqGao=";const _0xc4f6c69=new Map();function _0xd6854a9(idx){if(_0xc4f6c69.has(idx))return _0xc4f6c69.get(idx);const b=(s)=>{const r=atob(s);const u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u;};const kb=b(_0xk736cd5),eb=b(_0xv13fe58[idx]),st=new Uint8Array(256);for(let i=0;i<256;i++)st[i]=i;let j=0;for(let i=0;i<256;i++){j=(j+st[i]+kb[(i+idx)%kb.length])&255;const t=st[i];st[i]=st[j];st[j]=t;}const out=new Uint8Array(eb.length);let a=0,c=0;for(let k=0;k<eb.length;k++){a=(a+1)&255;c=(c+st[a])&255;const t=st[a];st[a]=st[c];st[c]=t;out[k]=eb[k]^st[(st[a]+st[c])&255];}const res=new TextDecoder('utf-8').decode(out);_0xc4f6c69.set(idx,res);return res;}
(function(root){'use strict';const CA=root.ChessArrow||(root.ChessArrow={});const _0x1a0=_0xd6854a9(0);const KNIGHT_OFFSETS=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];const _0x1a1=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];const BISHOP_DIRS=[[1,1],[1,-1],[-1,1],[-1,-1]];const ROOK_DIRS=[[1,0],[-1,0],[0,1],[0,-1]];const _0x1a2=[_0xd6854a9(1),_0xd6854a9(2),_0xd6854a9(3),_0xd6854a9(4)];const _0x1a3=(sq)=>sq&7;const _0x1a4=(sq)=>sq>>3;const sqAt=(file,_0x1a6)=>_0x1a6*8+file;const _0x1a5=(color)=>(color===_0xd6854a9(5)?_0xd6854a9(3):_0xd6854a9(5));function squareName(sq){return _0x1a0[sq&7]+((sq>>3)+1);}

function parseSquare(name){if(typeof name!==_0xd6854a9(6)||name.length<2)return-1;const file=_0x1a0.indexOf(name[0]);const _0x1a6=name.charCodeAt(1)-(0x3d30^0x3d01);return file>=0&&_0x1a6>=0&&_0x1a6<8?_0x1a6*8+file:-1;}

function parseFen(fen){const _0x1a7=String(fen).trim().split(/\s+/);if(_0x1a7.length<4)throw new Error(_0xd6854a9(7));const _0x1a8=_0x1a7[0].split(_0xd6854a9(8));if(_0x1a8.length!==8)throw new Error(_0xd6854a9(9));const board=new Array((0x5351^0x5311)).fill(null);for(let i=0;i<8;i++){let file=0;const _0x1a6=7-i;for(const _0x1a9 of _0x1a8[i]){if(_0x1a9>=_0xd6854a9(10)&&_0x1a9<=_0xd6854a9(11)){file+=_0x1a9.charCodeAt(0)-(0x54b7^0x5487);}else{const _0x1aa=_0x1a9.toLowerCase();if(!_0xd6854a9(12).includes(_0x1aa)||file>7)throw new Error(_0xd6854a9(13)+_0x1a8[i]);board[sqAt(file,_0x1a6)]=(_0x1a9===_0x1aa?_0xd6854a9(3):_0xd6854a9(5))+_0x1aa;file++;}
}
if(file!==8)throw new Error(_0xd6854a9(14)+_0x1a8[i]);}
if(_0x1a7[1]!==_0xd6854a9(5)&&_0x1a7[1]!==_0xd6854a9(3))throw new Error(_0xd6854a9(15));let castling=_0xd6854a9(16);if(_0x1a7[2]!==_0xd6854a9(17)){for(const _0x1a9 of _0x1a7[2]){if(!_0xd6854a9(18).includes(_0x1a9)||castling.includes(_0x1a9))throw new Error(_0xd6854a9(19));castling+=_0x1a9;}
}
let ep=null;if(_0x1a7[3]!==_0xd6854a9(17)){ep=parseSquare(_0x1a7[3]);if(ep<0)throw new Error(_0xd6854a9(20));}
const halfmove=_0x1a7[4]!==undefined?Number(_0x1a7[4]):0;const fullmove=_0x1a7[5]!==undefined?Number(_0x1a7[5]):1;if(!Number.isInteger(halfmove)||halfmove<0||!Number.isInteger(fullmove)||fullmove<1){throw new Error(_0xd6854a9(21));}
return{board,turn:_0x1a7[1],castling,ep,halfmove,fullmove};}

function findKing(board,color){const _0x1ab=color+_0xd6854a9(22);for(let sq=0;sq<(0x7e58^0x7e18);sq++)if(board[sq]===_0x1ab)return sq;return-1;}

function isSquareAttacked(board,sq,by){const file=_0x1a3(sq);const _0x1a6=_0x1a4(sq);const _0x1ac=by===_0xd6854a9(5)?_0x1a6-1:_0x1a6+1;if(_0x1ac>=0&&_0x1ac<8){for(const _0x1ad of[-1,1]){const _0x1ae=file+_0x1ad;if(_0x1ae>=0&&_0x1ae<8&&board[_0x1ac*8+_0x1ae]===by+_0xd6854a9(23))return true;}
}
for(const[_0x1ad,dr]of KNIGHT_OFFSETS){const _0x1af=file+_0x1ad;const _0x1b0=_0x1a6+dr;if(_0x1af>=0&&_0x1af<8&&_0x1b0>=0&&_0x1b0<8&&board[_0x1b0*8+_0x1af]===by+_0xd6854a9(4))return true;}
for(const[_0x1ad,dr]of _0x1a1){const _0x1b1=file+_0x1ad;const _0x1b2=_0x1a6+dr;if(_0x1b1>=0&&_0x1b1<8&&_0x1b2>=0&&_0x1b2<8&&board[_0x1b2*8+_0x1b1]===by+_0xd6854a9(22))return true;}
for(const[_0x1ad,dr]of ROOK_DIRS){let f=file+_0x1ad;let r=_0x1a6+dr;while(f>=0&&f<8&&r>=0&&r<8){const p=board[r*8+f];if(p){if(p===by+_0xd6854a9(2)||p===by+_0xd6854a9(1))return true;break;}
f+=_0x1ad;r+=dr;}
}
for(const[_0x1ad,dr]of BISHOP_DIRS){let f=file+_0x1ad;let r=_0x1a6+dr;while(f>=0&&f<8&&r>=0&&r<8){const p=board[r*8+f];if(p){if(p===by+_0xd6854a9(3)||p===by+_0xd6854a9(1))return true;break;}
f+=_0x1ad;r+=dr;}
}
return false;}

function _0x1b3(move,piece,captured){return{from:move.from,to:move.to,piece,captured:captured||null,promotion:move.promotion||null,castle:move.castle||null,ep:!!move.ep,double:!!move.double,};}

function generateMoves(pos){const _0x1b4=pos.turn;const _0x1b5=_0x1a5(_0x1b4);const board=pos.board;const _0x1b6=[];for(let sq=0;sq<(0xd7b^0xd3b);sq++){const piece=board[sq];if(!piece||piece[0]!==_0x1b4)continue;const type=piece[1];const file=_0x1a3(sq);const _0x1a6=_0x1a4(sq);if(type===_0xd6854a9(23)){const _0x1b7=_0x1b4===_0xd6854a9(5)?1:-1;const _0x1b8=_0x1b4===_0xd6854a9(5)?1:6;const _0x1b9=_0x1b4===_0xd6854a9(5)?7:0;const _0x1ba=_0x1a6+_0x1b7;if(_0x1ba>=0&&_0x1ba<8){const one=sqAt(file,_0x1ba);if(!board[one]){if(_0x1ba===_0x1b9){for(const promo of _0x1a2)_0x1b6.push(_0x1b3({from:sq,to:one,promotion:promo},piece,null));}else{_0x1b6.push(_0x1b3({from:sq,to:one},piece,null));const twoRank=_0x1a6+2*_0x1b7;if(_0x1a6===_0x1b8&&!board[sqAt(file,twoRank)]){_0x1b6.push(_0x1b3({from:sq,to:sqAt(file,twoRank),double:true},piece,null));}
}
}
for(const _0x1ad of[-1,1]){const _0x1bb=file+_0x1ad;if(_0x1bb<0||_0x1bb>7)continue;const to=sqAt(_0x1bb,_0x1ba);const _0x1ab=board[to];if(_0x1ab&&_0x1ab[0]===_0x1b5){if(_0x1ba===_0x1b9){for(const promo of _0x1a2)_0x1b6.push(_0x1b3({from:sq,to,promotion:promo},piece,_0x1ab));}else{_0x1b6.push(_0x1b3({from:sq,to},piece,_0x1ab));}
}else if(!_0x1ab&&pos.ep===to){const _0x1bc=sqAt(_0x1bb,_0x1a6);const _0x1bd=board[_0x1bc];if(_0x1bd&&_0x1bd===_0x1b5+_0xd6854a9(23))_0x1b6.push(_0x1b3({from:sq,to,ep:true},piece,_0x1bd));}
}
}
continue;}

if(type===_0xd6854a9(4)||type===_0xd6854a9(22)){const _0x1be=type===_0xd6854a9(4)?KNIGHT_OFFSETS:_0x1a1;for(const[_0x1ad,dr]of _0x1be){const _0x1bb=file+_0x1ad;const _0x1bf=_0x1a6+dr;if(_0x1bb<0||_0x1bb>7||_0x1bf<0||_0x1bf>7)continue;const to=sqAt(_0x1bb,_0x1bf);const _0x1ab=board[to];if(!_0x1ab||_0x1ab[0]===_0x1b5)_0x1b6.push(_0x1b3({from:sq,to},piece,_0x1ab));}
continue;}

const _0x1c0=type===_0xd6854a9(3)?BISHOP_DIRS:type===_0xd6854a9(2)?ROOK_DIRS:type===_0xd6854a9(1)?BISHOP_DIRS.concat(ROOK_DIRS):[];for(const[_0x1ad,dr]of _0x1c0){let _0x1bb=file+_0x1ad;let _0x1bf=_0x1a6+dr;while(_0x1bb>=0&&_0x1bb<8&&_0x1bf>=0&&_0x1bf<8){const to=sqAt(_0x1bb,_0x1bf);const _0x1ab=board[to];if(!_0x1ab){_0x1b6.push(_0x1b3({from:sq,to},piece,null));}else{if(_0x1ab[0]===_0x1b5)_0x1b6.push(_0x1b3({from:sq,to},piece,_0x1ab));break;}
_0x1bb+=_0x1ad;_0x1bf+=dr;}
}
}


const _0x1c1=_0x1b5;if(_0x1b4===_0xd6854a9(5)&&board[4]===_0xd6854a9(24)){if(pos.castling.includes(_0xd6854a9(25))&&board[7]===_0xd6854a9(26)&&!board[5]&&!board[6]&&!isSquareAttacked(board,4,_0x1c1)&&!isSquareAttacked(board,5,_0x1c1)&&!isSquareAttacked(board,6,_0x1c1)){_0x1b6.push(_0x1b3({from:4,to:6,castle:_0xd6854a9(25)},_0xd6854a9(24),null));}
if(pos.castling.includes(_0xd6854a9(27))&&board[0]===_0xd6854a9(26)&&!board[1]&&!board[2]&&!board[3]&&!isSquareAttacked(board,4,_0x1c1)&&!isSquareAttacked(board,3,_0x1c1)&&!isSquareAttacked(board,2,_0x1c1)){_0x1b6.push(_0x1b3({from:4,to:2,castle:_0xd6854a9(27)},_0xd6854a9(24),null));}
}else if(_0x1b4===_0xd6854a9(3)&&board[(0x2fa7^0x2f9b)]===_0xd6854a9(28)){if(pos.castling.includes(_0xd6854a9(22))&&board[(0x5c1^0x5fe)]===_0xd6854a9(29)&&!board[(0x2fd0^0x2fed)]&&!board[(0x5df7^0x5dc9)]&&!isSquareAttacked(board,(0x1109^0x1135),_0x1c1)&&!isSquareAttacked(board,(0x483f^0x4802),_0x1c1)&&!isSquareAttacked(board,(0x149c^0x14a2),_0x1c1)){_0x1b6.push(_0x1b3({from:(0x522^0x51e),to:(0x4304^0x433a),castle:_0xd6854a9(25)},_0xd6854a9(28),null));}
if(pos.castling.includes(_0xd6854a9(1))&&board[(0x2568^0x2550)]===_0xd6854a9(29)&&!board[(0x4f3^0x4ca)]&&!board[(0x6f33^0x6f09)]&&!board[(0x5b27^0x5b1c)]&&!isSquareAttacked(board,(0xe2d^0xe11),_0x1c1)&&!isSquareAttacked(board,(0x49cf^0x49f4),_0x1c1)&&!isSquareAttacked(board,(0x5e10^0x5e2a),_0x1c1)){_0x1b6.push(_0x1b3({from:(0x6639^0x6605),to:(0xa3f^0xa05),castle:_0xd6854a9(27)},_0xd6854a9(28),null));}
}

const _0x1c2=[];for(const move of _0x1b6){const _0x1c3=applyMove(pos,move);const kingSq=findKing(_0x1c3.board,_0x1b4);if(kingSq>=0&&!isSquareAttacked(_0x1c3.board,kingSq,_0x1b5))_0x1c2.push(move);}
return _0x1c2;}

function applyMove(pos,move){const _0x1b4=pos.turn;const _0x1b5=_0x1a5(_0x1b4);const board=pos.board.slice();const piece=board[move.from];if(!piece)throw new Error(_0xd6854a9(30)+squareName(move.from));board[move.from]=null;let captured=board[move.to];if(move.ep){const _0x1bc=sqAt(_0x1a3(move.to),_0x1a4(move.from));captured=board[_0x1bc];board[_0x1bc]=null;}
board[move.to]=move.promotion?_0x1b4+move.promotion:piece;if(move.castle){const _0x1a6=_0x1a4(move.from);const from=move.castle===_0xd6854a9(25)?sqAt(7,_0x1a6):sqAt(0,_0x1a6);const to=move.castle===_0xd6854a9(25)?sqAt(5,_0x1a6):sqAt(3,_0x1a6);board[to]=board[from];board[from]=null;}

let castling=pos.castling;const _0x1c4=(flag)=>{castling=castling.replace(flag,_0xd6854a9(16));};if(piece===_0xd6854a9(24)){_0x1c4(_0xd6854a9(25));_0x1c4(_0xd6854a9(27));}else if(piece===_0xd6854a9(28)){_0x1c4(_0xd6854a9(22));_0x1c4(_0xd6854a9(1));}

if(move.from===7||move.to===7)_0x1c4(_0xd6854a9(25));if(move.from===0||move.to===0)_0x1c4(_0xd6854a9(27));if(move.from===(0x1871^0x184e)||move.to===(0x5eb6^0x5e89))_0x1c4(_0xd6854a9(22));if(move.from===(0xdad^0xd95)||move.to===(0x54f^0x577))_0x1c4(_0xd6854a9(1));let ep=null;if(piece[1]===_0xd6854a9(23)&&Math.abs(_0x1a4(move.to)-_0x1a4(move.from))===2){ep=sqAt(_0x1a3(move.from),(_0x1a4(move.from)+_0x1a4(move.to))/2);}

return{board,turn:_0x1b5,castling,ep,halfmove:piece[1]===_0xd6854a9(23)||captured?0:pos.halfmove+1,fullmove:_0x1b4===_0xd6854a9(3)?pos.fullmove+1:pos.fullmove,};}

function toFen(pos){const _0x1a8=[];for(let _0x1a6=7;_0x1a6>=0;_0x1a6--){let _0x1c5=_0xd6854a9(16);let _0x1c6=0;for(let file=0;file<8;file++){const piece=pos.board[sqAt(file,_0x1a6)];if(!piece){_0x1c6++;continue;}
if(_0x1c6){_0x1c5+=_0x1c6;_0x1c6=0;}
_0x1c5+=piece[0]===_0xd6854a9(5)?piece[1].toUpperCase():piece[1];}
if(_0x1c6)_0x1c5+=_0x1c6;_0x1a8.push(_0x1c5);}
return[_0x1a8.join(_0xd6854a9(8)),pos.turn,pos.castling||_0xd6854a9(17),pos.ep==null?_0xd6854a9(17):squareName(pos.ep),pos.halfmove,pos.fullmove,].join(_0xd6854a9(31));}

function moveFromUci(pos,uci,_0x1c2){if(typeof uci!==_0xd6854a9(6)||uci.length<4)return null;const from=parseSquare(uci.slice(0,2));const to=parseSquare(uci.slice(2,4));let promo=uci.length>=5?uci[4].toLowerCase():null;if(!_0x1a2.includes(promo))promo=null;const _0x1c7=_0x1c2||generateMoves(pos);return _0x1c7.find((m)=>m.from===from&&m.to===to&&(m.promotion||null)===promo)||null;}

function moveToSan(pos,move,_0x1c2){const _0x1c7=_0x1c2||generateMoves(pos);const piece=pos.board[move.from];if(!piece)throw new Error(_0xd6854a9(32)+squareName(move.from));const type=piece[1];let san;if(move.castle){san=move.castle===_0xd6854a9(25)?_0xd6854a9(33):_0xd6854a9(34);}else if(type===_0xd6854a9(23)){san=(move.captured?_0x1a0[_0x1a3(move.from)]+_0xd6854a9(35):_0xd6854a9(16))+squareName(move.to);if(move.promotion)san+=_0xd6854a9(36)+move.promotion.toUpperCase();}else{let _0x1c8=_0xd6854a9(16);const _0x1c9=_0x1c7.filter((o)=>o.to===move.to&&o.from!==move.from&&pos.board[o.from]===piece);if(_0x1c9.length){const _0x1ca=_0x1c9.some((o)=>_0x1a3(o.from)===_0x1a3(move.from));const _0x1cb=_0x1c9.some((o)=>_0x1a4(o.from)===_0x1a4(move.from));if(!_0x1ca)_0x1c8=_0x1a0[_0x1a3(move.from)];else if(!_0x1cb)_0x1c8=String(_0x1a4(move.from)+1);else _0x1c8=squareName(move.from);}
san=type.toUpperCase()+_0x1c8+(move.captured?_0xd6854a9(35):_0xd6854a9(16))+squareName(move.to);}

const _0x1c3=applyMove(pos,move);const opponentKing=findKing(_0x1c3.board,_0x1c3.turn);if(opponentKing>=0&&isSquareAttacked(_0x1c3.board,opponentKing,piece[0])){san+=generateMoves(_0x1c3).length===0?_0xd6854a9(37):_0xd6854a9(38);}
return san;}

function uciToSan(fen,uci){try{const pos=parseFen(fen);const _0x1c2=generateMoves(pos);const move=moveFromUci(pos,uci,_0x1c2);return move?moveToSan(pos,move,_0x1c2):null;}catch{return null;}
}



function lineToSan(fen,uciMoves){const san=[];let pos;try{pos=parseFen(fen);}catch{return{san,complete:false};}
for(const uci of uciMoves){const _0x1c2=generateMoves(pos);const move=moveFromUci(pos,uci,_0x1c2);if(!move)return{san,complete:false};san.push(moveToSan(pos,move,_0x1c2));pos=applyMove(pos,move);}
return{san,complete:true};}


function isInsufficientMaterial(board){const _0x1cc=[];let _0x1cd=0;let _0x1ce=0;for(let sq=0;sq<(0x6ef0^0x6eb0);sq++){const piece=board[sq];if(!piece||piece[1]===_0xd6854a9(22))continue;if(piece[1]===_0xd6854a9(3)){_0x1cd++;_0x1cc.push({type:_0xd6854a9(3),shade:((sq&7)+(sq>>3))&1});}else if(piece[1]===_0xd6854a9(4)){_0x1ce++;_0x1cc.push({type:_0xd6854a9(4)});}else{return false;}
}
if(_0x1cc.length===0)return true;if(_0x1cc.length===1)return true;if(_0x1ce===0&&_0x1cd>0&&_0x1cc.every((m)=>m.shade===_0x1cc[0].shade))return true;return false;}



function getOutcome(input){let pos=input;try{if(typeof input===_0xd6854a9(6))pos=parseFen(input);}catch{return null;}
if(!pos||!Array.isArray(pos.board))return null;const _0x1b4=pos.turn;const kingSq=findKing(pos.board,_0x1b4);if(kingSq<0)return null;const _0x1c2=generateMoves(pos);const _0x1cf=isSquareAttacked(pos.board,kingSq,_0x1a5(_0x1b4));if(_0x1c2.length===0){if(_0x1cf){return{type:_0xd6854a9(39),winner:_0x1a5(_0x1b4),terminal:true,detail:_0xd6854a9(40),source:_0xd6854a9(41)};}
return{type:_0xd6854a9(42),winner:null,terminal:true,detail:_0xd6854a9(43),source:_0xd6854a9(41)};}
if(pos.halfmove>=(0x7faa^0x7fce)){return{type:_0xd6854a9(44),winner:null,terminal:true,detail:_0xd6854a9(45),source:_0xd6854a9(41)};}
if(isInsufficientMaterial(pos.board)){return{type:_0xd6854a9(46),winner:null,terminal:true,detail:_0xd6854a9(47),source:_0xd6854a9(41)};}
return null;}


function positionKey(fen){return String(fen).trim().split(/\s+/).slice(0,4).join(_0xd6854a9(31));}



function winPercent(score){if(!score||typeof score.value!==_0xd6854a9(48)||!Number.isFinite(score.value))return null;if(score.type===_0xd6854a9(49))return score.value>0?100:score.value<0?0:(0x4fe8^0x4fda);if(score.type!==_0xd6854a9(50))return null;const p=(0x2a0^0x292)+(0x5048^0x507a)*(2/(1+Math.exp(-0.00368208*score.value))-1);return Math.max(0,Math.min((0x7709^0x776d),p));}

CA.Chess={squareName,parseSquare,parseFen,toFen,findKing,isSquareAttacked,generateMoves,applyMove,moveFromUci,moveToSan,uciToSan,lineToSan,isInsufficientMaterial,getOutcome,positionKey,winPercent,};})(typeof globalThis!==_0xd6854a9(51)?globalThis:self);
})();
