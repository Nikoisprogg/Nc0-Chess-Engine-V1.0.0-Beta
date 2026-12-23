/* @NC0_PROTECTED src/adapters.js */
(function(){
const _0xv0de9eb=["35zx4g==","5wegVGxh","s5mLPVFg","tC8+lA==","SZWRFtk=","6/IeAQ==","KA==","KA==","ew==","9Q==","Kw==","3Q==","edBViug=","","rnhyPZc=","lg==","mAw=","Gu0=","lg==","yw==","k2c=","Efg=","zw==","pcE+Gg==","dw+BzXkxUhTqmPg/RnbQCwKIN++hkN0lWXto8yR3pQ==","hAhzFzVRwxEw+C4tySyCiTJzM7gfSw==","zlms2ZWZ4AJCbLV8kq/pJyxdcrCL","s3wDd8EoCJ5aSHMfZQ==","J9xUf6+QDHw6+NTa","oc7pN19GtA==","7dBRXVW5","A8M41pE=","w5z1+DhIJe1G","4Qa/Vil5o8w0","/g==","5g==","W4fZEdgfnnQ=","8PIVBek=","FrOQWijRMknAcfGbTKT0nGd9SsfaBQ==","aEVIIsgbzig=","du7YYnFHg2HCLnxtkBozspo=","901ZAPf0zJaF6yjv3X09uP+X7DExa9iujlojHDAMRgFzqfxiS9YTTQ==","Obb45cU=","xaLiVZYs4koLBOp8PEuYlw==","Nc5Xhezn3zF70EBsqhKh","jN+jESmiMB9HPrcn","q3N3JpEzEPspt31+","jQuc6E2Qqg==","wQnZFYP7t/9x8jZNBd4FE1P4Th5C7eIdLQ0fdhffpwaHF6FEWLTKj5wUHTM11ZhN+kA=","Cf4Qa4t3pog=","qpHILnzy3xWxvxlcD94=","tA43h3Os","v2PkRfp2Sq8t0Xr3joMTIxUbYyYiuQcg","FeZHNj+3dA==","zHqcprX2wr0=","6sQjEJKP3k8UwZTUSvPu","DAmDxH4qVVPyhQ==","/hxwWCZTiwI56ncnzWSEkCFt","71qiyJqU/hkLcb4=","8GcEfd5gSplSRX8=","Kd1Uca+QAWA7/8eW4GBJS2FDxePOc3h393A=","psPqJVkEo15q","88VeRFG431wp","CcEkwJxgAXZXxEugCjzU10m9e9BK","25X06XBDJfdH7EnH/Y1qfOZP7mM=","6gCvR304p9A2BA==","sJeKMFt9kD68","ojIwiA==","XA==","sbZA","KrnDXybcO1jabb8=","Mk9CatAc2w==","evTUZHReg2HO","5kZTEea/zA==","KL/q49pc","xbrjUQ==","NdtVhObb63Js0U8i7Q+yt/ONDaioI1HMvUR30zszSLkVN+l6U8ByLjAWTUG6Xgdz1QZC+VpiJGnQKq0DqiroOWnL2aiZwHzZkgc17c/m/WlJ/HdUuDOxX9AiPhWlj5qVQTHzOTj3PNr+WiACN8NuJfrfnbkWQyCady3VI41RuxhdsgEJZhQ=","0NuuEy/kbw1cIq82KIvuFVQEu9jwnflZqYsTW+vKOVUsb1UXNfeN","93d6JJd1Uu8gpDN43+mUzQnVQ0QYUk0q0wWgZFAIDWElWrZG4knBHru2e5jmLmPI+crXqjYt7eM6Lhih7W5UcTqN6A==","zwOR6UWCravC7TVomDQOoA==","gw7VGYOmt7Ry5TI=","Q/MNac5iuYJnKUfw","85GNKGfkggXzsA==","+RY7kWOqlG8=","pGK3U+JjVq5313G63YgIJw==","BuRKIym7fvTq"];const _0xkbf38c7="lCgzthSWg4nEzCkkPldMzzQm0v34QZZyKNa/VB3y8sc=";const _0xcf19791=new Map();function _0xdad7505(idx){if(_0xcf19791.has(idx))return _0xcf19791.get(idx);const b=(s)=>{const r=atob(s);const u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u;};const kb=b(_0xkbf38c7),eb=b(_0xv0de9eb[idx]),st=new Uint8Array(256);for(let i=0;i<256;i++)st[i]=i;let j=0;for(let i=0;i<256;i++){j=(j+st[i]+kb[(i+idx)%kb.length])&255;const t=st[i];st[i]=st[j];st[j]=t;}const out=new Uint8Array(eb.length);let a=0,c=0;for(let k=0;k<eb.length;k++){a=(a+1)&255;c=(c+st[a])&255;const t=st[a];st[a]=st[c];st[c]=t;out[k]=eb[k]^st[(st[a]+st[c])&255];}const res=new TextDecoder('utf-8').decode(out);_0xcf19791.set(idx,res);return res;}
(function(root){'use strict';const CA=root.ChessArrow||(root.ChessArrow={});const Chess=CA.Chess;const _0x1a0=new Set([_0xdad7505(0),_0xdad7505(1),_0xdad7505(2),_0xdad7505(3),_0xdad7505(4),_0xdad7505(5)]);const _0x1a1={pawn:_0xdad7505(6),knight:_0xdad7505(7),bishop:_0xdad7505(8),rook:_0xdad7505(9),queen:_0xdad7505(10),king:_0xdad7505(11)};const _0x1a2=/^([wb])([pnbrqk])$/;const _0x1a3=/^square-([1-8])([1-8])$/;function boardToVisual(file,rank,orientation){return orientation===_0xdad7505(12)
?{col:7-file,row:rank}
:{col:file,row:7-rank};}

function visualToBoard(col,row,orientation){return orientation===_0xdad7505(12)
?{file:7-col,rank:row}
:{file:col,rank:7-row};}


function cellFromRect(boardRect,rect){const col=Math.floor((((rect.left+rect.width/2)-boardRect.left)/boardRect.width)*8);const row=Math.floor((((rect.top+rect.height/2)-boardRect.top)/boardRect.height)*8);return{col,row};}

function parseSquareToken(classString){for(const _0x1a4 of String(classString||_0xdad7505(13)).split(/\s+/)){const m=_0x1a3.exec(_0x1a4);if(m)return{file:Number(m[1])-1,rank:Number(m[2])-1};}
return null;}

function parseChesscomPieceClass(classString){let color=null;let type=null;for(const _0x1a4 of String(classString||_0xdad7505(13)).split(/\s+/)){const m=_0x1a2.exec(_0x1a4);if(m){color=m[1];type=m[2];}
}
return color?{color,type}:null;}

function parseLichessPieceClass(classString){const _0x1a5=String(classString||_0xdad7505(13)).split(/\s+/);const color=_0x1a5.includes(_0xdad7505(14))?_0xdad7505(15):_0x1a5.includes(_0xdad7505(12))?_0xdad7505(8):null;const _0x1a6=_0x1a5.find((t)=>_0x1a0.has(t));if(!color||!_0x1a6)return null;return{color,type:_0x1a1[_0x1a6]};}

function inferCastling(grid){let _0x1a7=_0xdad7505(13);if(grid[4]===_0xdad7505(16)){if(grid[7]===_0xdad7505(17))_0x1a7+=_0xdad7505(18);if(grid[0]===_0xdad7505(17))_0x1a7+=_0xdad7505(19);}
if(grid[(0x723a^0x7206)]===_0xdad7505(20)){if(grid[(0x63ab^0x6394)]===_0xdad7505(21))_0x1a7+=_0xdad7505(11);if(grid[(0x77c4^0x77fc)]===_0xdad7505(21))_0x1a7+=_0xdad7505(10);}
return _0x1a7||_0xdad7505(22);}

function _0x1a8(a,b){return a&&b&&a.file===b.file&&a.rank===b.rank;}



function findLastMove(grid,highlights){const _0x1a9=[];for(const h of highlights||[]){if(!h||h.file<0||h.file>7||h.rank<0||h.rank>7)continue;if(!_0x1a9.some((m)=>_0x1a8(m,h)))_0x1a9.push({file:h.file,rank:h.rank});}
if(_0x1a9.length!==2)return null;const _0x1aa=_0x1a9.filter((m)=>grid[m.rank*8+m.file]);if(_0x1aa.length!==1)return null;const to=_0x1aa[0];const from=_0x1a9.find((m)=>!_0x1a8(m,to));const mover=grid[to.rank*8+to.file][0];return{from,to,mover};}

function buildFen({pieces,highlights=[],clockTurn=null,moveListTurn=null,sideOverride=_0xdad7505(23)}){const grid=new Array((0x4578^0x4538)).fill(null);for(const p of pieces||[]){if(!p||!(p.file>=0&&p.file<8&&p.rank>=0&&p.rank<8))continue;const _0x1ab=p.color+p.type;if(!/^[wb][pnbrqk]$/.test(_0x1ab))return{ok:false,error:_0xdad7505(24)};const sq=p.rank*8+p.file;if(grid[sq])return{ok:false,error:_0xdad7505(25)+Chess.squareName(sq)};grid[sq]=_0x1ab;}
let _0x1ac=0;let _0x1ad=0;for(const p of grid){if(p===_0xdad7505(16))_0x1ac++;else if(p===_0xdad7505(20))_0x1ad++;}
if(_0x1ac!==1||_0x1ad!==1){return{ok:false,error:(_0xdad7505(26)+(_0x1ac)+_0xdad7505(27)+(_0x1ad)+_0xdad7505(28))};}

const lastMove=findLastMove(grid,highlights);let turn=_0xdad7505(15);let turnSource=_0xdad7505(29);if(sideOverride===_0xdad7505(15)||sideOverride===_0xdad7505(8)){turn=sideOverride;turnSource=_0xdad7505(30);}else if(clockTurn===_0xdad7505(15)||clockTurn===_0xdad7505(8)){turn=clockTurn;turnSource=_0xdad7505(31);}else if(lastMove){turn=lastMove.mover===_0xdad7505(15)?_0xdad7505(8):_0xdad7505(15);turnSource=_0xdad7505(32);}else if(moveListTurn===_0xdad7505(15)||moveListTurn===_0xdad7505(8)){turn=moveListTurn;turnSource=_0xdad7505(33);}






let ep=_0xdad7505(22);if(lastMove&&turn!==lastMove.mover){const _0x1ae=lastMove.to.rank*8+lastMove.to.file;const _0x1af=grid[_0x1ae];if(_0x1af&&_0x1af[1]===_0xdad7505(6)&&lastMove.from.file===lastMove.to.file&&Math.abs(lastMove.to.rank-lastMove.from.rank)===2){const _0x1b0=(lastMove.from.rank+lastMove.to.rank)/2;ep=Chess.squareName(_0x1b0*8+lastMove.to.file);}
}

const _0x1b1=[];for(let rank=7;rank>=0;rank--){let row=_0xdad7505(13);let _0x1b2=0;for(let file=0;file<8;file++){const _0x1b3=grid[rank*8+file];if(!_0x1b3){_0x1b2++;continue;}
if(_0x1b2){row+=_0x1b2;_0x1b2=0;}
row+=_0x1b3[0]===_0xdad7505(15)?_0x1b3[1].toUpperCase():_0x1b3[1];}
if(_0x1b2)row+=_0x1b2;_0x1b1.push(row);}

const fen=[_0x1b1.join(_0xdad7505(34)),turn,inferCastling(grid),ep,0,1].join(_0xdad7505(35));return{ok:true,fen,turn,turnSource,lastMove,grid};}



function _0x1b4(_0x1b7){let best=null;let _0x1b5=0;for(const el of _0x1b7){const rect=el.getBoundingClientRect();if(rect.width<(0x665e^0x661e)||rect.height<(0x1389^0x13c9))continue;const _0x1b6=rect.width*rect.height;if(_0x1b6>_0x1b5){best={el,rect};_0x1b5=_0x1b6;}
}
return best;}

function extractLichess(doc,options={}){const _0x1b7=Array.from(doc.querySelectorAll(_0xdad7505(36))).filter((b)=>b.querySelector(_0xdad7505(37)));const _0x1b8=_0x1b4(_0x1b7);if(!_0x1b8)return{ok:false,error:_0xdad7505(38),retry:true};const{el:board,rect:boardRect}=_0x1b8;const _0x1b9=board.closest(_0xdad7505(39));const orientation=_0x1b9&&_0x1b9.classList.contains(_0xdad7505(40))?_0xdad7505(12):_0xdad7505(14);if(board.querySelector(_0xdad7505(41))){return{ok:false,unstable:true,boardEl:board,boardRect,orientation};}

const pieces=[];for(const el of board.querySelectorAll(_0xdad7505(37))){const parsed=parseLichessPieceClass(el.getAttribute(_0xdad7505(42)));if(!parsed)continue;const rect=el.getBoundingClientRect();if(rect.width<=0||rect.height<=0)continue;const{col,row}=cellFromRect(boardRect,rect);if(col<0||col>7||row<0||row>7){return{ok:false,unstable:true,boardEl:board,boardRect,orientation};}
const{file,rank}=visualToBoard(col,row,orientation);pieces.push({color:parsed.color,type:parsed.type,file,rank});}

const highlights=[];for(const el of board.querySelectorAll(_0xdad7505(43))){const rect=el.getBoundingClientRect();if(rect.width<=0||rect.height<=0)continue;const{col,row}=cellFromRect(boardRect,rect);if(col<0||col>7||row<0||row>7)continue;highlights.push(visualToBoard(col,row,orientation));}

const _0x1ba=doc.querySelector(_0xdad7505(44));let clockTurn=null;if(_0x1ba){if(_0x1ba.classList.contains(_0xdad7505(45)))clockTurn=_0xdad7505(15);else if(_0x1ba.classList.contains(_0xdad7505(46)))clockTurn=_0xdad7505(8);}

const _0x1bb=buildFen({pieces,highlights,clockTurn,sideOverride:options.sideOverride});if(!_0x1bb.ok)return{..._0x1bb,boardEl:board,boardRect,orientation};return{..._0x1bb,boardEl:board,boardRect,orientation,site:_0xdad7505(47),clockTurn,siteOutcome:extractLichessOutcome(doc),};}

function chesscomMoveListTurn(doc){const _0x1bc=doc.querySelector(_0xdad7505(48));if(!_0x1bc)return null;const _0x1bd=Number(_0x1bc.getAttribute(_0xdad7505(49)));if(!Number.isInteger(_0x1bd)||_0x1bd<0)return null;return _0x1bd%2===1?_0xdad7505(8):_0xdad7505(15);}

function extractChesscom(doc,options={}){const _0x1b7=Array.from(doc.querySelectorAll(_0xdad7505(50))).filter((b)=>b.querySelector(_0xdad7505(51)));const _0x1b8=_0x1b4(_0x1b7);if(!_0x1b8)return{ok:false,error:_0xdad7505(52),retry:true};const{el:board,rect:boardRect}=_0x1b8;const _0x1be=board.classList.contains(_0xdad7505(53))||!!board.closest(_0xdad7505(54));const orientation=_0x1be?_0xdad7505(12):_0xdad7505(14);if(board.querySelector(_0xdad7505(55))){return{ok:false,unstable:true,boardEl:board,boardRect,orientation};}

const pieces=[];for(const el of board.querySelectorAll(_0xdad7505(51))){const parsed=parseChesscomPieceClass(el.getAttribute(_0xdad7505(42)));if(!parsed)continue;let sq=parseSquareToken(el.getAttribute(_0xdad7505(42)));if(!sq){const rect=el.getBoundingClientRect();if(rect.width<=0||rect.height<=0)continue;const{col,row}=cellFromRect(boardRect,rect);if(col<0||col>7||row<0||row>7){return{ok:false,unstable:true,boardEl:board,boardRect,orientation};}
sq=visualToBoard(col,row,orientation);}
pieces.push({color:parsed.color,type:parsed.type,file:sq.file,rank:sq.rank});}

let highlights=[];for(const el of board.querySelectorAll(_0xdad7505(56))){const sq=parseSquareToken(el.getAttribute(_0xdad7505(42)));if(sq)highlights.push(sq);}

if(highlights.length>2)highlights=[];const _0x1ba=doc.querySelector(_0xdad7505(57));let clockTurn=null;if(_0x1ba){if(_0x1ba.classList.contains(_0xdad7505(58)))clockTurn=_0xdad7505(15);else if(_0x1ba.classList.contains(_0xdad7505(59)))clockTurn=_0xdad7505(8);else{const _0x1bf=_0x1ba.closest(_0xdad7505(60));if(_0x1bf)clockTurn=_0x1bf.classList.contains(_0xdad7505(58))?_0xdad7505(15):_0xdad7505(8);}
}

const _0x1bb=buildFen({pieces,highlights,clockTurn,moveListTurn:clockTurn?null:chesscomMoveListTurn(doc),sideOverride:options.sideOverride,});if(!_0x1bb.ok)return{..._0x1bb,boardEl:board,boardRect,orientation};return{..._0x1bb,boardEl:board,boardRect,orientation,site:_0xdad7505(61),clockTurn,siteOutcome:extractChesscomOutcome(doc),};}



function _0x1c0(el){if(!el)return _0xdad7505(13);const rect=el.getBoundingClientRect();if(!rect||rect.width<=0||rect.height<=0)return _0xdad7505(13);return(el.textContent||_0xdad7505(13)).replace(/\s+/g,_0xdad7505(35)).trim();}

const _0x1c1=new Set([_0xdad7505(62),_0xdad7505(63),_0xdad7505(64),_0xdad7505(65),_0xdad7505(66),_0xdad7505(67)]);function parseOutcome(input){const text=String((input&&input.text)||_0xdad7505(13)).replace(/\s+/g,_0xdad7505(35)).trim();const _0x1c2=text.toLowerCase();const _0x1c3=String((input&&input.result)||_0xdad7505(13)).trim();let result=null;if(/^(1-0|1\s*-\s*0)$/.test(_0x1c3))result=_0xdad7505(15);else if(/^(0-1|0\s*-\s*1)$/.test(_0x1c3))result=_0xdad7505(8);else if(/^(1\/2-1\/2|½-½|0\.5-0\.5|draw)$/i.test(_0x1c3))result=_0xdad7505(68);if(!result){const _0x1a4=/\b(1-0|0-1)\b/.exec(text);if(_0x1a4)result=_0x1a4[1]===_0xdad7505(69)?_0xdad7505(15):_0xdad7505(8);else if(/½-½|1\/2-1\/2/.test(text))result=_0xdad7505(68);}
if(!text&&!result)return null;let winner=result===_0xdad7505(15)?_0xdad7505(15):result===_0xdad7505(8)?_0xdad7505(8):null;let _0x1c4=null;if(/(?:^|\b)(?:white|w)\s+(?:is\s+)?(?:victorious|won|wins)\b/.test(_0x1c2)||/\bwhite won\b/.test(_0x1c2))_0x1c4=_0xdad7505(15);else if(/(?:^|\b)(?:black|b)\s+(?:is\s+)?(?:victorious|won|wins)\b/.test(_0x1c2)||/\bblack won\b/.test(_0x1c2))_0x1c4=_0xdad7505(8);let type=null;if(/resign/.test(_0x1c2)){type=_0xdad7505(70);if(/white\s*resign|resignwhite|\bw\s+resigned\b/.test(_0x1c2))winner=_0xdad7505(8);else if(/black\s*resign|resignblack|\bb\s+resigned\b/.test(_0x1c2))winner=_0xdad7505(15);else if(_0x1c4)winner=_0x1c4;}else if(/time\s*out|timeout|time forfeit|ran out of time|\bflagged\b|lost on time/.test(_0x1c2)){type=_0xdad7505(71);if(/white\s+(?:ran out of time|timed out|forfeited|lost on time)/.test(_0x1c2))winner=_0xdad7505(8);else if(/black\s+(?:ran out of time|timed out|forfeited|lost on time)/.test(_0x1c2))winner=_0xdad7505(15);else if(_0x1c4)winner=_0x1c4;}else if(/checkmate|checkmated/.test(_0x1c2)){type=_0xdad7505(72);if(_0x1c4)winner=_0x1c4;}else if(/stalemate/.test(_0x1c2)){type=_0xdad7505(62);}else if(/insufficient/.test(_0x1c2)){type=_0xdad7505(63);}else if(/threefold|repetition/.test(_0x1c2)){type=_0xdad7505(64);}else if(/fifty[\s-]*move|50[\s-]*move/.test(_0x1c2)){type=_0xdad7505(65);}else if(/agreement|agreed/.test(_0x1c2)){type=_0xdad7505(66);}else if(/abort/.test(_0x1c2)){type=_0xdad7505(73);}else if(/\bdraw\b|drawn|½-½|1\/2-1\/2/.test(_0x1c2)){type=_0xdad7505(67);}

if(!type){if(result===_0xdad7505(68))type=_0xdad7505(67);else if(_0x1c4){type=_0xdad7505(74);winner=_0x1c4;}else if(winner)type=_0xdad7505(74);else return null;}
if(_0x1c1.has(type)){winner=null;}else if(type===_0xdad7505(73)){if(result===_0xdad7505(68))winner=null;else winner=result===_0xdad7505(15)?_0xdad7505(15):result===_0xdad7505(8)?_0xdad7505(8):null;}else if(type===_0xdad7505(70)&&!winner){winner=_0x1c4;}
return{type,winner,terminal:true,source:_0xdad7505(75),note:text.slice(0,(0x7fe2^0x7f86))};}

function extractLichessOutcome(doc){const _0x1c5=doc.querySelectorAll(_0xdad7505(76)
);let text=_0xdad7505(13);let result=_0xdad7505(13);for(const el of _0x1c5){const t=_0x1c0(el);if(!t)continue;if(/^(1-0|0-1|½-½|1\/2-1\/2)$/.test(t))result=t;else if(!text.includes(t))text+=(text?_0xdad7505(35):_0xdad7505(13))+t;}
if(!text&&!result)return null;return parseOutcome({text,result});}

function extractChesscomOutcome(doc){let result=_0xdad7505(13);for(const el of doc.querySelectorAll(_0xdad7505(77))){const rect=el.getBoundingClientRect();if(!rect||rect.width<=0||rect.height<=0)continue;const m=/\b(1-0|0-1)\b|½-½|1\/2-1\/2/.exec(_0x1c0(el));if(m){result=m[0];break;}
}
let text=_0xdad7505(13);const _0x1c6=doc.querySelector(_0xdad7505(78));const _0x1c7=_0x1c0(_0x1c6);if(_0x1c7)text=_0x1c7;for(const el of doc.querySelectorAll(_0xdad7505(79))){const rect=el.getBoundingClientRect();if(!rect||rect.width<=0||rect.height<=0)continue;const _0x1c8=_0xdad7505(35)+String(el.getAttribute(_0xdad7505(42))||_0xdad7505(13))+_0xdad7505(35);const _0x1a4=/\b(resign(?:white|black)|checkmate|stalemate|timeout|draw)\b/.exec(_0x1c8);if(_0x1a4&&!text.includes(_0x1a4[1]))text+=(text?_0xdad7505(35):_0xdad7505(13))+_0x1a4[1];}
if(!text&&!result)return null;return parseOutcome({text,result});}

function getAdapter(loc){const _0x1c9=String((loc&&loc.hostname)||_0xdad7505(13)).toLowerCase();if(_0x1c9===_0xdad7505(80)||_0x1c9.endsWith(_0xdad7505(81)))return{id:_0xdad7505(47),extract:extractLichess};if(_0x1c9===_0xdad7505(61)||_0x1c9.endsWith(_0xdad7505(82)))return{id:_0xdad7505(83),extract:extractChesscom};return null;}

function extractPosition(doc,loc,options={}){const _0x1ca=getAdapter(loc);if(!_0x1ca)return{ok:false,error:_0xdad7505(84)};return _0x1ca.extract(doc,options);}

CA.Adapters={boardToVisual,visualToBoard,cellFromRect,parseSquareToken,parseChesscomPieceClass,parseLichessPieceClass,inferCastling,findLastMove,buildFen,extractLichess,extractChesscom,extractLichessOutcome,extractChesscomOutcome,parseOutcome,getAdapter,extractPosition,};})(typeof globalThis!==_0xdad7505(85)?globalThis:self);
})();
