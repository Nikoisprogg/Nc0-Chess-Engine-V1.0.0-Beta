/* @NC0_PROTECTED src/torch4.js */
(function(){
const _0xv19f427=["CT4ffmElTExAk37YFMBL+Z5eTYMWkxS3BJyudYG3iiurwQu4u4ERzGkwD0ygKtsTjIt1tA==","Tpe9rQ==","b1U1yw==","JpYCHA==","PUsFKRgaq4QeI71/ch0FBnyxRkiJFyX4gqMaIlgC5iHWw2ZmvczIAGb739unLr31jeKxAzxh1Q==","i7JbNw==","KQYUlg==","/67Qbw==","9HTc7GN4LkTzCz4Zc17kRynM7iFZWjS4kDQ3OoNjI6vALU2dVNU45de+NYDNW3L9Fk6GSRSamw==","FaLGlQ==","aTGGXw==","xJcwtgtL24XX5nrcq56re5tJ0kM5FjS6KCL4V1xb248K+KXPuuM+gYG20G7bukldWTjIY2WWXN3X","03dmcA==","Ne9xVA==","YDqa5A==","iEneXdjSmneDT7lQvkfyDe6gtVzHcPEClugxI2ibmG1Nr1Dm99QICDV/Myf7IdWtg99ZmQOJZTmT","kd83sSj3kYx00ua32d34+PSpew9df8D6Mo27Q5MCr1lRBNnKfRied6O2bK01BMB+KtJQm9uulAuyMmz0","LO6/LA==","uy8VNw==","","5g==","tw==","Rg==","rA==","xw==","AQ==","jw==","tDmVJCE=","xIWogQ==","3wA=","nwbLc41O5Uo=","nnIt1PTqttEE"];const _0xk892638="kVDIq1VCuGkfqrYP4txW8xOi25FHErl3QdDpnoNoHCU=";const _0xc15c3c2=new Map();function _0xd42d278(idx){if(_0xc15c3c2.has(idx))return _0xc15c3c2.get(idx);const b=(s)=>{const r=atob(s);const u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u;};const kb=b(_0xk892638),eb=b(_0xv19f427[idx]),st=new Uint8Array(256);for(let i=0;i<256;i++)st[i]=i;let j=0;for(let i=0;i<256;i++){j=(j+st[i]+kb[(i+idx)%kb.length])&255;const t=st[i];st[i]=st[j];st[j]=t;}const out=new Uint8Array(eb.length);let a=0,c=0;for(let k=0;k<eb.length;k++){a=(a+1)&255;c=(c+st[a])&255;const t=st[a];st[a]=st[c];st[c]=t;out[k]=eb[k]^st[(st[a]+st[c])&255];}const res=new TextDecoder('utf-8').decode(out);_0xc15c3c2.set(idx,res);return res;}
(function(root){'use strict';const CA=root.ChessArrow||(root.ChessArrow={});const _0x1a0=(0x57e3^0x22d3);const _0x1a1=(0x6966^0x182e);const _0x1a2={p:(0x71fa^0x719e),n:(0x7f2d^0x7e68),b:(0x51f0^0x50a4),r:(0x2574^0x248a),q:(0x2249^0x21d1),k:0};const _0x1a3=[0,0,0,0,0,0,0,0,(0x1a37^0x1a00),(0x617a^0x614d),(0x6fd6^0x6fe1),(0x363b^0x3607),(0x3a14^0x3a28),(0x24b2^0x2485),(0x60e2^0x60d5),(0x3a12^0x3a25),12,14,(0xa6c^0xa74),(0x5805^0x5827),(0x729a^0x72b8),(0x6611^0x6609),14,12,6,8,14,(0xcaa^0xcb4),(0x63e0^0x63fe),14,8,6,2,4,8,(0x34f3^0x34e9),(0x3084^0x309e),8,4,2,4,-4,-10,0,0,-10,-4,4,6,10,10,-(0x66c4^0x66dc),-(0x65a3^0x65bb),10,10,6,0,0,0,0,0,0,0,0,];const _0x1a4=[-(0x70fa^0x70c8),-(0x501d^0x5035),-(0x337a^0x3364),-(0x6171^0x616f),-(0x2671^0x266f),-(0x2149^0x2157),-(0x2192^0x21ba),-(0x2f73^0x2f41),-(0x49b9^0x4991),-(0x2e57^0x2e43),0,8,8,0,-(0x7a72^0x7a66),-(0x6957^0x697f),-(0x66b^0x675),8,(0x215b^0x2149),(0x4328^0x433e),(0x4f1d^0x4f0b),(0x5dbc^0x5dae),8,-(0x7341^0x735f),-(0x5078^0x5066),4,(0x29ef^0x29fb),(0x7beb^0x7bf1),(0x5ba4^0x5bbe),(0x7fd6^0x7fc2),4,-(0x46a5^0x46bb),-(0x28b8^0x28a6),8,(0x47b3^0x47a7),(0x5fd6^0x5fcc),(0x3174^0x316e),(0xd47^0xd53),8,-(0x2cc3^0x2cdd),-(0x33e^0x320),2,14,(0x71fd^0x71ef),(0x8e2^0x8f0),14,2,-(0x313c^0x3122),-(0xc1b^0xc33),-(0x7501^0x7515),0,6,6,0,-(0x6762^0x6776),-(0x1890^0x18b8),-(0x3be2^0x3bd0),-(0x10f2^0x10da),-(0x73aa^0x73b4),-(0x2e81^0x2e9f),-(0x39fc^0x39e2),-(0xbb6^0xba8),-(0x3ac6^0x3aee),-(0x7b69^0x7b5b),];const _0x1a5=[-(0x2bbd^0x2ba9),-10,-10,-10,-10,-10,-10,-(0x5b17^0x5b03),-10,8,0,0,0,0,8,-10,-10,12,14,(0x7873^0x7863),(0x3de2^0x3df2),14,12,-10,-10,2,14,(0x5a59^0x5a4b),(0x3933^0x3921),14,2,-10,-10,6,12,(0x527c^0x526e),(0x265c^0x264e),12,6,-10,-10,2,8,12,12,8,2,-10,-10,10,0,0,0,0,10,-10,-(0x33e8^0x33fc),-10,-10,-10,-10,-10,-10,-(0x4724^0x4730),];const _0x1a6=[0,0,0,6,6,0,0,0,(0x7ea^0x7fa),(0x55b4^0x55a2),(0x55a5^0x55b3),(0x53aa^0x53bc),(0x2825^0x2833),(0x487b^0x486d),(0x317e^0x3168),(0x3660^0x3670),-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,6,12,12,6,0,0,];const _0x1a7=[-(0x3f89^0x3f9d),-10,-10,-5,-5,-10,-10,-(0x4e0b^0x4e1f),-10,0,6,2,2,0,0,-10,-10,6,8,8,8,6,0,-10,-5,0,6,8,8,6,0,-5,0,0,6,8,8,6,0,-5,-10,0,6,6,6,6,0,-10,-10,0,0,0,0,0,0,-10,-(0x13b4^0x13a0),-10,-10,-5,-5,-10,-10,-(0x48f6^0x48e2),];const _0x1a8={[_0xd42d278(0)]:[_0xd42d278(1),_0xd42d278(2),_0xd42d278(3)],[_0xd42d278(4)]:[_0xd42d278(5),_0xd42d278(6),_0xd42d278(7)],[_0xd42d278(8)]:[_0xd42d278(9),_0xd42d278(10)],[_0xd42d278(11)]:[_0xd42d278(12),_0xd42d278(13),_0xd42d278(14)],[_0xd42d278(15)]:[_0xd42d278(12),_0xd42d278(2),_0xd42d278(14)],[_0xd42d278(16)]:[_0xd42d278(17),_0xd42d278(18),_0xd42d278(2)],};function _0x1a9(m){return CA.Chess.squareName(m.from)+CA.Chess.squareName(m.to)+(m.promo||_0xd42d278(19));}

function _0x1aa(_0x1b4,color){const _0x1ab=_0x1b4&7;const rank=_0x1b4>>3;return(color===_0xd42d278(20)?7-rank:rank)*8+_0x1ab;}

function evaluate(pos){const Chess=CA.Chess;const b=pos.board;let score=0;let _0x1ac=0;let _0x1ad=0;const _0x1ae=Chess.findKing(b,_0xd42d278(20));const _0x1af=Chess.findKing(b,_0xd42d278(21));const _0x1b0=_0x1ae>=0?_0x1ae&7:4;const _0x1b1=_0x1ae>=0?_0x1ae>>3:0;const _0x1b2=_0x1af>=0?_0x1af&7:4;const _0x1b3=_0x1af>=0?_0x1af>>3:7;for(let _0x1b4=0;_0x1b4<(0x315c^0x311c);_0x1b4++){const p=b[_0x1b4];if(!p)continue;const c=p[0];const t=p[1];const _0x1b5=c===_0xd42d278(20)?1:-1;const idx=_0x1aa(_0x1b4,c);let _0x1b6=_0x1a2[t]||0;if(t===_0xd42d278(22))_0x1b6+=_0x1a3[idx];else if(t===_0xd42d278(23))_0x1b6+=_0x1a4[idx];else if(t===_0xd42d278(21)){if(c===_0xd42d278(20))_0x1ac++;else _0x1ad++;_0x1b6+=_0x1a5[idx];}else if(t===_0xd42d278(24))_0x1b6+=_0x1a6[idx];else if(t===_0xd42d278(25))_0x1b6+=_0x1a7[idx];if(t!==_0xd42d278(22)&&t!==_0xd42d278(26)){const f=_0x1b4&7;const r=_0x1b4>>3;const _0x1b7=c===_0xd42d278(20)?Math.max(Math.abs(f-_0x1b2),Math.abs(r-_0x1b3)):Math.max(Math.abs(f-_0x1b0),Math.abs(r-_0x1b1));if(_0x1b7<=2)_0x1b6+=(0x4483^0x4493);else if(_0x1b7===3)_0x1b6+=7;}

score+=_0x1b5*_0x1b6;}

if(_0x1ac>=2)score+=(0x3809^0x382b);if(_0x1ad>=2)score-=(0x7df6^0x7dd4);return pos.turn===_0xd42d278(20)?score:-score;}

function _0x1b8(pos,m,ttUci,k1,_0x1d0){const u=_0x1a9(m);if(u===ttUci)return(0x18191^0x731);const _0x1b9=pos.board[m.to];if(_0x1b9){const _0x1ba=pos.board[m.from];return(0x8805^0x4b55)+(_0x1a2[_0x1b9[1]]||(0x2c2e^0x2c4a))*10-(_0x1ba?_0x1a2[_0x1ba[1]]||100:(0x5240^0x5224));}
if(m.promo)return(0xcc0c^0x504c)+(_0x1a2[m.promo]||0);if(u===k1)return(0x2f7b^0x5a4b);if(u===_0x1d0)return(0x39c3^0x488b);const _0x1bb=pos.board[m.from];if(_0x1bb&&_0x1bb[1]===_0xd42d278(26)&&Math.abs((m.to&7)-(m.from&7))===2)return(0x5f98^0x6928);return 0;}

function search(req,onProgress){const Chess=CA.Chess;const pos=Chess.parseFen(req.fen);const _0x1bc=Chess.generateMoves(pos);if(!_0x1bc.length){return{move:null,lines:[],depth:0,nodes:0,nps:0,timeMs:0};}

const _0x1bd=Math.min((0x4f98^0x4318),Math.max((0x3cbc^0x3f54),Math.round(Number(req.elo)||(0x7c4d^0x70cd))));const _0x1be=Math.min(3,Math.max(1,Math.round(Number(req.multiPv)||3)));const _0x1bf=req.mode===_0xd42d278(27);const _0x1c0=_0x1bf
?Math.min(12,Math.max(2,Math.round(Number(req.value)||6)))
:_0x1bd<(0x205c^0x2524)
?3
:_0x1bd<(0x66^0x7b6)
?5
:8;const _0x1c1=_0x1bf
?15000
:Math.min((0xa9^0x27b9),Math.max((0x2c78^0x2c28),Math.round(Number(req.value)||(0x2b4^0x15c))));const _0x1c2=performance.now();const _0x1c3=_0x1c2+_0x1c1;const _0x1c4=new Map();const _0x1c5=Array.from({length:(0x6599^0x65b9)},()=>[null,null]);let nodes=0;let _0x1c6=false;function _0x1c7(){if((nodes&(0x2fc7^0x2c38))===0&&performance.now()>=_0x1c3)_0x1c6=true;return _0x1c6;}

function _0x1c8(p,alpha,beta,qd){nodes++;if(_0x1c7())return 0;const _0x1c9=evaluate(p);if(_0x1c9>=beta)return beta;if(alpha<_0x1c9)alpha=_0x1c9;if(qd<=-4)return alpha;const _0x1ca=Chess.generateMoves(p).filter((m)=>p.board[m.to]||m.promo);_0x1ca.sort((a,b)=>_0x1b8(p,b,null,null,null)-_0x1b8(p,a,null,null,null));for(let i=0;i<_0x1ca.length;i++){const sc=-_0x1c8(Chess.applyMove(p,_0x1ca[i]),-beta,-alpha,qd-1);if(_0x1c6)return 0;if(sc>=beta)return beta;if(sc>alpha)alpha=sc;}
return alpha;}

function _0x1cb(p,depth,ply,alpha,beta){if(_0x1c7())return 0;const _0x1cc=Chess.positionKey(Chess.toFen(p));const _0x1cd=_0x1c4.get(_0x1cc);if(_0x1cd&&_0x1cd.depth>=depth){if(_0x1cd.flag===0)return _0x1cd.score;if(_0x1cd.flag===1&&_0x1cd.score>=beta)return beta;if(_0x1cd.flag===2&&_0x1cd.score<=alpha)return alpha;}
if(depth<=0)return _0x1c8(p,alpha,beta,0);nodes++;const _0x1ce=Chess.generateMoves(p);const k=Chess.findKing(p.board,p.turn);const _0x1cf=k>=0&&Chess.isSquareAttacked(p.board,k,p.turn===_0xd42d278(20)?_0xd42d278(21):_0xd42d278(20));if(!_0x1ce.length)return _0x1cf?-(_0x1a1-ply):0;const ttUci=_0x1cd?_0x1cd.best:null;const k1=_0x1c5[ply]?_0x1c5[ply][0]:null;const _0x1d0=_0x1c5[ply]?_0x1c5[ply][1]:null;_0x1ce.sort((a,b)=>_0x1b8(p,b,ttUci,k1,_0x1d0)-_0x1b8(p,a,ttUci,k1,_0x1d0));const _0x1d1=alpha;let bestScore=-_0x1a0;let bestUci=_0x1a9(_0x1ce[0]);for(let i=0;i<_0x1ce.length;i++){const m=_0x1ce[i];const _0x1d2=Chess.applyMove(p,m);const _0x1d3=_0x1cf&&depth<=4?1:0;let sc;if(i>=4&&depth>=3&&!_0x1cf&&!p.board[m.to]&&!m.promo){sc=-_0x1cb(_0x1d2,depth-2,ply+1,-alpha-1,-alpha);if(!_0x1c6&&sc>alpha)sc=-_0x1cb(_0x1d2,depth-1+_0x1d3,ply+1,-beta,-alpha);}else{sc=-_0x1cb(_0x1d2,depth-1+_0x1d3,ply+1,-beta,-alpha);}
if(_0x1c6)return 0;if(sc>bestScore){bestScore=sc;bestUci=_0x1a9(m);}
if(sc>alpha)alpha=sc;if(alpha>=beta){if(!p.board[m.to]&&_0x1c5[ply]){_0x1c5[ply][1]=_0x1c5[ply][0];_0x1c5[ply][0]=_0x1a9(m);}
break;}
}

if(_0x1c4.size>(0x8207^0x1e47))_0x1c4.clear();const flag=bestScore<=_0x1d1?2:bestScore>=beta?1:0;_0x1c4.set(_0x1cc,{depth,score:bestScore,flag,best:bestUci});return bestScore;}

function extractPv(rootPos,firstMove,maxLen){const pv=[_0x1a9(firstMove)];let _0x1d4=Chess.applyMove(rootPos,firstMove);const _0x1d5=new Set();for(let _0x1d6=1;_0x1d6<maxLen;_0x1d6++){const _0x1cc=Chess.positionKey(Chess.toFen(_0x1d4));if(_0x1d5.has(_0x1cc))break;_0x1d5.add(_0x1cc);const _0x1d7=_0x1c4.get(_0x1cc);if(!_0x1d7||!_0x1d7.best)break;const m=Chess.moveFromUci(_0x1d4,_0x1d7.best);if(!m)break;const _0x1d8=Chess.generateMoves(_0x1d4).some((lm)=>lm.from===m.from&&lm.to===m.to&&(lm.promo||_0xd42d278(19))===(m.promo||_0xd42d278(19))
);if(!_0x1d8)break;pv.push(_0x1d7.best);_0x1d4=Chess.applyMove(_0x1d4,m);}
return pv;}

function toScore(sc){if(Math.abs(sc)>=_0x1a1-(0x4c51^0x4c35)){const _0x1d9=_0x1a1-Math.abs(sc);return{type:_0xd42d278(28),value:(sc>0?1:-1)*Math.max(1,Math.ceil(_0x1d9/2))};}
return{type:_0xd42d278(29),value:sc};}

const _0x1da=Chess.positionKey(req.fen);const _0x1db=_0x1a8[_0x1da];let _0x1dc=_0x1bc.slice();if(_0x1db&&_0x1db.length){_0x1dc.sort((a,b)=>{const _0x1dd=_0x1db.indexOf(_0x1a9(a));const _0x1de=_0x1db.indexOf(_0x1a9(b));if(_0x1dd>=0&&_0x1de>=0)return _0x1dd-_0x1de;if(_0x1dd>=0)return-1;if(_0x1de>=0)return 1;return 0;});}

let bestLines=[];let _0x1df=0;for(let depth=1;depth<=_0x1c0;depth++){const _0x1e0=[];for(let i=0;i<_0x1dc.length;i++){const m=_0x1dc[i];const _0x1d2=Chess.applyMove(pos,m);const sc=-_0x1cb(_0x1d2,depth-1,1,-_0x1a0,_0x1a0);if(_0x1c6)break;let bookBonus=0;if(_0x1db){const _0x1e1=_0x1db.indexOf(_0x1a9(m));if(_0x1e1>=0)bookBonus=(0x676d^0x677b)-_0x1e1*7;}
_0x1e0.push({move:m,score:sc,rankScore:sc+bookBonus});}
if(_0x1c6||!_0x1e0.length)break;_0x1e0.sort((a,b)=>b.rankScore-a.rankScore);_0x1dc=_0x1e0.map((s)=>s.move);_0x1df=depth;bestLines=_0x1e0.slice(0,_0x1be).map((s,idx)=>({multipv:idx+1,depth,score:toScore(s.score),pv:extractPv(pos,s.move,8),}));const elapsed=Math.max(1,Math.round(performance.now()-_0x1c2));if(typeof onProgress===_0xd42d278(30)){onProgress({depth,nodes,nps:Math.round((nodes*(0x4f76^0x4c9e))/elapsed),timeMs:elapsed,lines:bestLines,});}
if(performance.now()>=_0x1c3)break;if(bestLines[0]&&bestLines[0].score.type===_0xd42d278(28)&&Math.abs(bestLines[0].score.value)<=2)break;}

if(!bestLines.length){const _0x1e2=_0x1dc[0];bestLines=[{multipv:1,depth:1,score:toScore(-evaluate(Chess.applyMove(pos,_0x1e2))),pv:[_0x1a9(_0x1e2)]},];_0x1df=1;}

const _0x1e3=Math.max(1,Math.round(performance.now()-_0x1c2));return{move:bestLines[0].pv[0],lines:bestLines,depth:_0x1df,nodes,nps:Math.round((nodes*(0x3194^0x327c))/_0x1e3),timeMs:_0x1e3,};}

CA.Torch4={search,evaluate};})(typeof globalThis!==_0xd42d278(31)?globalThis:self);
})();
