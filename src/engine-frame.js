/* @NC0_PROTECTED src/engine-frame.js */
(function(){
const _0xv7dfeca=["KaahBBNiqAyLm2qJ1uhMj9mrAZPZmd25nAIQNjrwxF9yrnSN3OpgiYMmkug=","iunDDRU5Mk4ryBwKnUXmUIojEwrh6cYaNZZcifS6bWiKmqzgeZBsMzXeJ4ZuQQ==","6byZFA==","YoYPH2LLJsBtaNuo9ZkNu5G8hp15H0w=","o8FaSQE=","2GYOsk4=","T5/oBD3gV2gL8Q==","pV9Shw==","+J/Yfz0z","8w22C6Y5/X21D7jQCw0=","/aOI910F","Mu4hHFlHv2uLStxm","jw==","","ZF8bZgjO","1Jq5Qn1t9zMxZRr/0Q==","cHiM/l6RDxYs0RIcgqULumt6","Bw==","dDhQq6F+","jRerGCE=","BY90m2I=","i3ypRS5rU3XpoenBfPG3DTPefCbGShofcD8=","1tpN3d0Pr5Fh1CEB78EC","iw==","yDRfXb55LA==","UgL+WnE=","2EbyB/3Y2RRvCGDDNvYY15X2r89/whfQ7np++P91BqAd","3F5oXTXeTHH3oy9a68Q810DoHA==","6uuD4J6vBoXpA3qksXT0gTHDf/FZZ4G/YT4=","AykL3+kaOxGx8orKsPZipoYtoB2oKX9fKknWVwas","E8x6","WoJjHd0EcuLGr8aHsKMNpKa9P6elg8QMNisBS6xsWfu66Ws=","O6a/FBQ=","kfnBHRM7aw==","7reRFN4=","RZgI","kN1WXg==","6G0Es1g=","eZHtEwHjTHQT8A==","nU5LgzUNdp+nyA==","z4A=","1wK2Cw==","4rc=","YaMlFlNb","juDHDNca","4qb5rg==","Z0QHawPb","w5GhWH9173Y=","ZnOA4kY=","RH8muy11Bg==","dSlQu61irw==","gQu/GHM=","Dolpnwtlri4/fUOsuHU=","32G+RyI2","0cta2Q==","/NT2zykOVEhtlCKo9Ew=","yTpXWA==","bQb2Xyh/numerwoh","8VPvFvjfxA5xTQ==","1Ut1TBDZUWvp5mxN+MU7wB7y","yvqY7IW9BpnvA3KktX2xsFL+T51cZYmvCGr+0k7+ojFmkwpti2wsTyknxK8=","IzgQ0/IIOw238pPEr/gnh80pqQL7BH1Mb0CEUwiykwLgWeM=","FcpnJhbEtr5FTY/PW3NNEm5XII7RIyAQBlKVkb10kYEKoGD2VgO/8K9CGg==","aohiHslQdeLcr9uSvLRZ0ZGcBcKsgoMTOSJUWeM=","LKa7Dwxk7hCR1GeD3eQfsrWRKrnWnZumjgZIYiPsmwQ2","j+nZBgo/dFIxhxEAlkm1a845CwmizsUFI5JRzqz7dGTe","872BHt0NLmdb9m4IzMzBb0HnRYXpAHoqI1kF5Pk=","W4cIE3HQINo0LtmztA==","g9sbXwBVMnk1","/GFLrFLVhMZP251p","eJvpBRLmRg==","i1ZelTRCeJi7w14zA8TWOCOAoQ==","xZ7DaA==","2w2jArgx8Q==","9bSD4Fpc+VQ7Og==","dbMlFlQe72eKSQ=="];const _0xk9c72ee="6TUofC7nd/S6SJcAa5wWu1HcEYxNzUVhFrYQcfzv2eg=";const _0xcf28dab=new Map();function _0xde27e91(idx){if(_0xcf28dab.has(idx))return _0xcf28dab.get(idx);const b=(s)=>{const r=atob(s);const u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u;};const kb=b(_0xk9c72ee),eb=b(_0xv7dfeca[idx]),st=new Uint8Array(256);for(let i=0;i<256;i++)st[i]=i;let j=0;for(let i=0;i<256;i++){j=(j+st[i]+kb[(i+idx)%kb.length])&255;const t=st[i];st[i]=st[j];st[j]=t;}const out=new Uint8Array(eb.length);let a=0,c=0;for(let k=0;k<eb.length;k++){a=(a+1)&255;c=(c+st[a])&255;const t=st[a];st[a]=st[c];st[c]=t;out[k]=eb[k]^st[(st[a]+st[c])&255];}const res=new TextDecoder('utf-8').decode(out);_0xcf28dab.set(idx,res);return res;}
(function(){'use strict';const _0x1a0=_0xde27e91(0);const _0x1a1=_0xde27e91(1);const _0x1a2=(0x2ead^0x5b9d);const _0x1a3=(0x1d86^0x1de8);const _0x1a4=3;let _0x1a5=null;let state=_0xde27e91(2);let searching=false;let _0x1a6=null;let queued=null;let _0x1a7=null;let _0x1a8=0;let _0x1a9=0;let _0x1aa=null;let integrityPromise=null;let integrityOk=false;async function _0x1ab(){const CA=globalThis.ChessArrow;if(!CA||!CA.Guard){_0x1af(_0xde27e91(3));return false;}
const _0x1ac=CA.Guard.checkRuntimeModules([_0xde27e91(4),_0xde27e91(5),_0xde27e91(6),_0xde27e91(7),_0xde27e91(8)]);if(!_0x1ac.ok){_0x1af(_0x1ac.reason);return false;}
if(!integrityPromise){integrityPromise=CA.Guard.verifyLocalFiles().then((res)=>{if(!res.ok){integrityOk=false;_0x1af(res.reason||_0xde27e91(9));return false;}
integrityOk=true;return true;});}
return integrityPromise;}


function _0x1ad(ev){const err=ev&&ev.error;if(err&&typeof err===_0xde27e91(10)){if(err.message)return String(err.message)+(err.status?_0xde27e91(11)+err.status+_0xde27e91(12):_0xde27e91(13));if(err.name)return String(err.name);}
if(ev&&ev.message)return String(ev.message);if(typeof err===_0xde27e91(14)&&err)return err;return _0xde27e91(15);}

function post(msg){try{parent.postMessage(Object.assign({source:_0xde27e91(16)},msg),_0xde27e91(17));}catch(err){}
}

function _0x1ae(next,message){state=next;post({type:_0xde27e91(18),state:next,message:message||null});}

function _0x1af(message){clearTimeout(_0x1a7);if(_0x1a5){try{_0x1a5.terminate();}catch(err){}
_0x1a5=null;}
searching=false;_0x1a6=null;_0x1ae(_0xde27e91(19),message);post({type:_0xde27e91(19),message});}





async function _0x1b0(){const _0x1b1=chrome.runtime.getURL(_0x1a0);const _0x1b2=chrome.runtime.getURL(_0x1a1);const _0x1b3=await fetch(_0x1b1);if(!_0x1b3.ok)throw new Error(_0xde27e91(20)+_0x1b3.status+_0xde27e91(21));const source=await _0x1b3.text();const _0x1b4=URL.createObjectURL(new Blob([source],{type:_0xde27e91(22)}));return new Worker(_0x1b4+_0xde27e91(23)+encodeURIComponent(_0x1b2));}

function _0x1b5(){if(state===_0xde27e91(24)||state===_0xde27e91(25))return;_0x1ab().then((ok)=>{if(!ok)return;if(state===_0xde27e91(24)||state===_0xde27e91(25))return;if(_0x1a5){try{_0x1a5.terminate();}catch(err){}
_0x1a5=null;}
searching=false;_0x1a6=null;_0x1aa=null;_0x1ae(_0xde27e91(24));const _0x1b6=++_0x1a9;clearTimeout(_0x1a7);_0x1a7=setTimeout(()=>{if(state===_0xde27e91(24)&&_0x1b6===_0x1a9)_0x1af(_0xde27e91(26));},_0x1a2);_0x1b0()
.then((nextWorker)=>{if(_0x1b6!==_0x1a9||state!==_0xde27e91(24)){nextWorker.terminate();return;}
_0x1a5=nextWorker;_0x1a5.onmessage=(ev)=>_0x1c1(ev.data);_0x1a5.onerror=(ev)=>{const _0x1b7=state===_0xde27e91(25);const _0x1b8=_0x1aa||_0x1ad(ev);_0x1af((_0x1b7?_0xde27e91(27):_0xde27e91(28))+_0x1b8);};_0x1a5.onmessageerror=()=>_0x1af(_0xde27e91(29));_0x1a5.postMessage(_0xde27e91(30));})
.catch((err)=>{if(_0x1b6===_0x1a9){_0x1af(_0xde27e91(31)+(err&&err.message?err.message:err));}
});});}


function _0x1b9(_0x1c2){const _0x1ba=_0x1c2.split(/\s+/);if(_0x1ba[1]===_0xde27e91(14))return null;const info={depth:null,multipv:1,score:null,nodes:null,nps:null,timeMs:null,pv:null,};for(let i=1;i<_0x1ba.length;i++){const _0x1b6=_0x1ba[i];if(_0x1b6===_0xde27e91(32))info.depth=Number(_0x1ba[++i]);else if(_0x1b6===_0xde27e91(33))info.multipv=Number(_0x1ba[++i]);else if(_0x1b6===_0xde27e91(34))info.nodes=Number(_0x1ba[++i]);else if(_0x1b6===_0xde27e91(35))info.nps=Number(_0x1ba[++i]);else if(_0x1b6===_0xde27e91(36))info.timeMs=Number(_0x1ba[++i]);else if(_0x1b6===_0xde27e91(37)){const kind=_0x1ba[++i];const value=Number(_0x1ba[++i]);let bound=null;if(_0x1ba[i+1]===_0xde27e91(38)||_0x1ba[i+1]===_0xde27e91(39))bound=_0x1ba[++i];if((kind===_0xde27e91(40)||kind===_0xde27e91(41))&&Number.isFinite(value))info.score={type:kind,value,bound};}else if(_0x1b6===_0xde27e91(42)){info.pv=_0x1ba.slice(i+1).filter(Boolean);break;}
}
return info;}

function _0x1bb(target,force){if(!target||target.superseded||target.lines.size===0)return;const _0x1bc=performance.now();if(!force&&_0x1bc-_0x1a8<_0x1a3)return;_0x1a8=_0x1bc;const lines=Array.from(target.lines.values()).sort((a,b)=>a.multipv-b.multipv);post({type:_0xde27e91(43),id:target.id,fen:target.fen,depth:target.depth,nodes:target.nodes,nps:target.nps,timeMs:target.timeMs,lines,});}

function _0x1bd(_0x1c2){const info=_0x1b9(_0x1c2);if(!info||!_0x1a6||_0x1a6.superseded)return;if(Number.isFinite(info.nodes))_0x1a6.nodes=info.nodes;if(Number.isFinite(info.nps))_0x1a6.nps=info.nps;if(Number.isFinite(info.timeMs))_0x1a6.timeMs=info.timeMs;if(Number.isFinite(info.depth)&&info.depth>_0x1a6.depth)_0x1a6.depth=info.depth;if(info.pv&&info.pv.length&&Number.isFinite(info.depth)&&info.score){const multipv=Math.min(_0x1a4,Math.max(1,info.multipv||1));_0x1a6.lines.set(multipv,{multipv,depth:info.depth,score:info.score,pv:info.pv});}
_0x1bb(_0x1a6,false);}

function _0x1be(_0x1c2){const _0x1bf=_0x1c2.split(/\s+/);const raw=_0x1bf[1];const move=raw&&raw!==_0xde27e91(44)&&raw!==_0xde27e91(45)?raw:null;const ponder=_0x1bf[2]===_0xde27e91(46)?_0x1bf[3]:null;const finished=_0x1a6;_0x1a6=null;searching=false;if(finished&&!finished.superseded){_0x1bb(finished,true);post({type:_0xde27e91(47),id:finished.id,move,ponder});}
if(queued){const next=queued;queued=null;_0x1c4(next);}
}

function _0x1c0(){if(state!==_0xde27e91(24))return;clearTimeout(_0x1a7);_0x1ae(_0xde27e91(25));if(queued){const next=queued;queued=null;_0x1c4(next);}
}

function _0x1c1(_0x1cc){if(typeof _0x1cc!==_0xde27e91(14))return;for(const raw of _0x1cc.split(/\r?\n/)){const _0x1c2=raw.trim();if(!_0x1c2)continue;if(_0x1c2===_0xde27e91(48)){if(_0x1a5)_0x1a5.postMessage(_0xde27e91(49));}else if(_0x1c2===_0xde27e91(50)){_0x1c0();}else if(_0x1c2.startsWith(_0xde27e91(47))){_0x1be(_0x1c2);}else if(_0x1c2.startsWith(_0xde27e91(51))){if(_0x1c2.includes(_0xde27e91(52))){const _0x1c3=/Reason:\s*(.+)$/.exec(_0x1c2);_0x1aa=_0x1c3?_0x1c3[1].trim():_0x1c2.replace(/^info string\s*/,_0xde27e91(13)).trim();}
_0x1bd(_0x1c2);}
}
}

async function _0x1c4(req){if(!req||typeof req.fen!==_0xde27e91(14)||!Number.isFinite(Number(req.value)))return;if(!(await _0x1ab())||!integrityOk)return;if(req.engine===_0xde27e91(53)&&globalThis.ChessArrow&&globalThis.ChessArrow.Torch4){if(searching&&_0x1a6&&_0x1a5){_0x1a6.superseded=true;_0x1a5.postMessage(_0xde27e91(54));}
searching=true;_0x1ae(_0xde27e91(25));setTimeout(()=>{try{const res=globalThis.ChessArrow.Torch4.search(req,(prog)=>{post({type:_0xde27e91(43),id:req.id,fen:req.fen,depth:prog.depth,nodes:prog.nodes,nps:prog.nps,timeMs:prog.timeMs,lines:prog.lines,});});searching=false;post({type:_0xde27e91(43),id:req.id,fen:req.fen,depth:res.depth,nodes:res.nodes,nps:res.nps,timeMs:res.timeMs,lines:res.lines,});post({type:_0xde27e91(47),id:req.id,move:res.move,ponder:null});}catch(err){searching=false;post({type:_0xde27e91(19),message:_0xde27e91(55)+String((err&&err.message)||err)});}
},0);return;}
if(req.engine===_0xde27e91(56)&&globalThis.ChessArrow&&globalThis.ChessArrow.Maia){if(searching&&_0x1a6&&_0x1a5){_0x1a6.superseded=true;_0x1a5.postMessage(_0xde27e91(54));}
searching=true;_0x1ae(_0xde27e91(25));setTimeout(()=>{try{const res=globalThis.ChessArrow.Maia.search(req,(prog)=>{post({type:_0xde27e91(43),id:req.id,fen:req.fen,depth:prog.depth,nodes:prog.nodes,nps:prog.nps,timeMs:prog.timeMs,lines:prog.lines,});});searching=false;post({type:_0xde27e91(43),id:req.id,fen:req.fen,depth:res.depth,nodes:res.nodes,nps:res.nps,timeMs:res.timeMs,lines:res.lines,});post({type:_0xde27e91(47),id:req.id,move:res.move,ponder:null});}catch(err){searching=false;post({type:_0xde27e91(19),message:_0xde27e91(57)+String((err&&err.message)||err)});}
},0);return;}
if(req.engine===_0xde27e91(58)&&globalThis.ChessArrow&&globalThis.ChessArrow.ZarrNative){if(searching&&_0x1a6&&_0x1a5){_0x1a6.superseded=true;_0x1a5.postMessage(_0xde27e91(54));}
searching=true;_0x1ae(_0xde27e91(25));setTimeout(()=>{try{const res=globalThis.ChessArrow.ZarrNative.search(req,(prog)=>{post({type:_0xde27e91(43),id:req.id,fen:req.fen,depth:prog.depth,nodes:prog.nodes,nps:prog.nps,timeMs:prog.timeMs,lines:prog.lines,});});searching=false;post({type:_0xde27e91(43),id:req.id,fen:req.fen,depth:res.depth,nodes:res.nodes,nps:res.nps,timeMs:res.timeMs,lines:res.lines,});post({type:_0xde27e91(47),id:req.id,move:res.move,ponder:null});}catch(err){searching=false;post({type:_0xde27e91(19),message:_0xde27e91(59)+String((err&&err.message)||err)});}
},0);return;}
if(state===_0xde27e91(24)){queued=req;return;}
if(state!==_0xde27e91(25)){queued=req;_0x1b5();return;}
if(searching){if(_0x1a6)_0x1a6.superseded=true;queued=req;_0x1a5.postMessage(_0xde27e91(54));return;}
const _0x1c5=req.engine===_0xde27e91(56);const _0x1c6=req.engine===_0xde27e91(58);const _0x1c7=_0x1c5||_0x1c6
?Math.max(3,Math.min(_0x1a4,Math.round(Number(req.multiPv)||3)))
:Math.min(_0x1a4,Math.max(1,Math.round(Number(req.multiPv)||1)));const value=Math.round(Number(req.value));const _0x1c8=Number(req.elo);const _0x1c9=_0x1c5
?Number.isFinite(_0x1c8)
?Math.min((0x5bc3^0x5caf),Math.max((0x696e^0x6d22),Math.round(_0x1c8)))
:1500
:_0x1c6
?Number.isFinite(_0x1c8)
?Math.min((0x3211^0x38e1),Math.max((0x3d26^0x3ece),Math.round(_0x1c8)))
:2000
:Number.isFinite(_0x1c8)
?Math.min((0x209^0xe89),Math.max((0x7456^0x77be),Math.round(_0x1c8)))
:(0x346f^0x38ef);_0x1a6={id:req.id,fen:req.fen,depth:0,nodes:0,nps:0,timeMs:0,lines:new Map(),superseded:false,};searching=true;_0x1a8=0;_0x1aa=null;if(!_0x1c5&&_0x1c9>=(0x6d13^0x6193)){_0x1a5.postMessage(_0xde27e91(60));_0x1a5.postMessage(_0xde27e91(61));}else if(_0x1c9>=(0x3ce1^0x39c9)){_0x1a5.postMessage(_0xde27e91(61));_0x1a5.postMessage(_0xde27e91(62));_0x1a5.postMessage(_0xde27e91(63)+Math.min((0x196f^0x1519),_0x1c9));}else{const _0x1ca=Math.round(((_0x1c9-(0x470^0x798))/(0x4396^0x42d6))*5);_0x1a5.postMessage(_0xde27e91(62));_0x1a5.postMessage(_0xde27e91(64));_0x1a5.postMessage(_0xde27e91(65)+Math.min(5,Math.max(0,_0x1ca)));}
_0x1a5.postMessage(_0xde27e91(66)+_0x1c7);_0x1a5.postMessage(_0xde27e91(67)+req.fen);if(req.mode===_0xde27e91(32)){_0x1a5.postMessage(_0xde27e91(68)+Math.min((0x4e88^0x4eb4),Math.max(1,value)));}else{_0x1a5.postMessage(_0xde27e91(69)+Math.min((0x1c040^0x1480),Math.max((0x6aee^0x6adc),value)));}
}

function _0x1cb(){queued=null;if(searching&&_0x1a6&&_0x1a5){_0x1a6.superseded=true;_0x1a5.postMessage(_0xde27e91(54));}
}

window.addEventListener(_0xde27e91(70),(ev)=>{if(ev.source!==parent)return;const _0x1cc=ev.data;if(!_0x1cc||_0x1cc.source!==_0xde27e91(71))return;if(_0x1cc.type===_0xde27e91(72))_0x1b5();else if(_0x1cc.type===_0xde27e91(73))_0x1c4(_0x1cc);else if(_0x1cc.type===_0xde27e91(54))_0x1cb();else if(_0x1cc.type===_0xde27e91(74)){_0x1ab().then((ok)=>{const CA=globalThis.ChessArrow;const sig=ok&&CA&&CA.Guard?CA.Guard.signChallenge(_0x1cc.nonce,CA.Guard.MASTER_HASH):_0xde27e91(13);post({type:_0xde27e91(75),ok:!!ok,sig});});}
});})();
})();
