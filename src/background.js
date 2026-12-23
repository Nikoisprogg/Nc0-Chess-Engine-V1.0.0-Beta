/* @NC0_PROTECTED src/background.js */
const _0xvb67c2f=["r/bC/3KBh/g=","dBoVNC9H+btHikiv8KYS6Ghxo6VLpJf7zv26UBYOkUgpoEjeOuZ2ztY8lCFlOWtaL7vSn6yGabtNdvCxRYlWLw==","XRdbywm//OFV/NjAZvJoTV0+w6Y=","","F/Nw+utFf4nlvvSw","+z5N2YdiI/Q=","GOMXFVhMN58xmle6YgYcAknnKHZ8jHiY/3qauJ9VTgAw5M/t","55Oj3/HMEry0w4BYjLWHOywTGdNAdGKqFCw=","n7FQ","Ht+FEt0gTA==","MFXrfw0/060UYS0O55ezGsfx","Rq+W","yp65q/9jUaeDesmfI/m2eg==","x6JpZXhygC2KElzi8P1ChZ1PZ94bBX1C","jc9Qxg9moJ2XYg==","LC0B6riP8QplQL7h","BHE3jg==","8dgJURnSWL7SkUXGdw==","4p1OFgpHTdU=","5YNmrV1QuxSNbQ==","MaXvG15xdB5lUEpcigR2QA==","m/6QMBLV9iBR09z/ANBlng==","T6lxDlM8phVsJ4h1yg==","49N9i2mWhrw/2pN4CSrgwwmXgNiUzHMS","kUKiPg==","eeaqhuJM4Ibk3waLtyJgNpVONQ=="];const _0xk7ae97d="vKKfdzJmopiTRG0Ox0XxXrUDImh9Ybk3UuuHvAvVinU=";const _0xcde2b73=new Map();function _0xda688ab(idx){if(_0xcde2b73.has(idx))return _0xcde2b73.get(idx);const b=(s)=>{const r=atob(s);const u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u;};const kb=b(_0xk7ae97d),eb=b(_0xvb67c2f[idx]),st=new Uint8Array(256);for(let i=0;i<256;i++)st[i]=i;let j=0;for(let i=0;i<256;i++){j=(j+st[i]+kb[(i+idx)%kb.length])&255;const t=st[i];st[i]=st[j];st[j]=t;}const out=new Uint8Array(eb.length);let a=0,c=0;for(let k=0;k<eb.length;k++){a=(a+1)&255;c=(c+st[a])&255;const t=st[a];st[a]=st[c];st[c]=t;out[k]=eb[k]^st[(st[a]+st[c])&255];}const res=new TextDecoder('utf-8').decode(out);_0xcde2b73.set(idx,res);return res;}
importScripts(_0xda688ab(0));const _0x1a0=false;const _0x1a1=_0xda688ab(1);async function verifyBundleFromBackground(){const CA=globalThis.ChessArrow;if(!CA||!CA.Guard){return{ok:false,error:_0xda688ab(2)};}
const _0x1a2=await CA.Guard.verifyLocalFiles();if(!_0x1a2.ok)return _0x1a2;if(_0x1a0)return{ok:true,dev:true,master:_0xda688ab(3)};try{const _0x1a3=await(await fetch(chrome.runtime.getURL(_0xda688ab(4)),{cache:_0xda688ab(5)})).arrayBuffer();const _0x1a4=await CA.Guard.digestBufferHex(_0x1a3);if(_0x1a4!==_0x1a1){CA.Guard.lock(_0xda688ab(6));return{ok:false,error:_0xda688ab(6)};}
}catch(err){CA.Guard.lock(_0xda688ab(7));return{ok:false,error:_0xda688ab(7)};}
return{ok:true,master:_0x1a2.master};}

chrome.runtime.onInstalled.addListener(()=>{verifyBundleFromBackground().then((r)=>{if(!r.ok&&chrome.action&&chrome.action.setBadgeText){chrome.action.setBadgeText({text:_0xda688ab(8)}).catch(()=>{});chrome.action.setBadgeBackgroundColor({color:_0xda688ab(9)}).catch(()=>{});}
});});chrome.runtime.onStartup.addListener(()=>{verifyBundleFromBackground().then((r)=>{if(!r.ok&&chrome.action&&chrome.action.setBadgeText){chrome.action.setBadgeText({text:_0xda688ab(8)}).catch(()=>{});chrome.action.setBadgeBackgroundColor({color:_0xda688ab(9)}).catch(()=>{});}
});});chrome.action.onClicked.addListener((tab)=>{if(!tab.id)return;chrome.tabs.sendMessage(tab.id,{type:_0xda688ab(10)}).catch(()=>{});});function playLichessInPage(uci){try{if(!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(uci)){return{ok:false,error:'Invalid UCI move: '+uci};}
const orig=uci.slice(0,2);const dest=uci.slice(2,4);const prom=uci[4]||undefined;const analysis=(window.lichess&&window.lichess.analysis)||(window.site&&window.site.analysis)||null;if(analysis&&typeof analysis.playUci==='function'){analysis.playUci(uci);return{ok:true,via:'lichess.analysis.playUci'};}


const round=(window.lichess&&window.lichess.round)||(window.site&&window.site.round)||null;if(round){if(typeof round.sendMove==='function'){round.sendMove(orig,dest,prom);return{ok:true,via:'lichess.round.sendMove'};}
if(round.chessground&&typeof round.chessground.apiMove==='function'){round.chessground.apiMove(orig,dest);return{ok:true,via:'lichess.round.chessground.apiMove'};}
}


const isRoundPage=!!document.querySelector('.round__app, .rclock, .game__meta');const socket=window.lichess&&window.lichess.socket;if(isRoundPage&&socket&&typeof socket.send==='function'){socket.send('move',{u:uci,b:1,a:1});return{ok:true,via:'lichess.socket.send'};}

return{ok:false,error:'Lichess board controller not available on this page'};}catch(err){return{ok:false,error:String((err&&err.message)||err)};}
}

const _0x1a5=new Set();chrome.debugger.onDetach.addListener((source)=>{if(source&&source.tabId)_0x1a5.delete(source.tabId);});async function _0x1a6(tabId){if(_0x1a5.has(tabId))return;try{await chrome.debugger.attach({tabId},_0xda688ab(11));_0x1a5.add(tabId);}catch(err){const msg=String((err&&err.message)||err||_0xda688ab(3));if(msg.includes(_0xda688ab(12))){_0x1a5.add(tabId);return;}
throw err;}
}

async function _0x1a7(tabId,x,y){const px=Math.round(x);const py=Math.round(y);await chrome.debugger.sendCommand({tabId},_0xda688ab(13),{type:_0xda688ab(14),x:px,y:py,});await chrome.debugger.sendCommand({tabId},_0xda688ab(13),{type:_0xda688ab(15),x:px,y:py,button:_0xda688ab(16),clickCount:1,});await new Promise((r)=>setTimeout(r,(0x5317^0x5334)));await chrome.debugger.sendCommand({tabId},_0xda688ab(13),{type:_0xda688ab(17),x:px,y:py,button:_0xda688ab(16),clickCount:1,});}

async function _0x1a8(tabId,msg){await _0x1a6(tabId);await _0x1a7(tabId,msg.fromX,msg.fromY);await new Promise((r)=>setTimeout(r,(0x27fc^0x27c0)));await _0x1a7(tabId,msg.toX,msg.toY);if(msg.promoX!=null&&msg.promoY!=null){await new Promise((r)=>setTimeout(r,(0x2efc^0x2e48)));await _0x1a7(tabId,msg.promoX,msg.promoY);}
return{ok:true,via:_0xda688ab(18)};}

chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{if(!msg)return undefined;if(msg.type===_0xda688ab(19)){verifyBundleFromBackground()
.then((res)=>{if(!res.ok){sendResponse({ok:false,error:res.error||res.reason||_0xda688ab(20)});return;}
const sig=globalThis.ChessArrow.Guard.signChallenge(msg.nonce,res.master);sendResponse({ok:true,sig});})
.catch((err)=>{sendResponse({ok:false,error:String((err&&err.message)||err)});});return true;}
if(msg.type!==_0xda688ab(21))return undefined;const tabId=sender&&sender.tab&&sender.tab.id;if(!tabId){sendResponse({ok:false,error:_0xda688ab(22)});return false;}
verifyBundleFromBackground()
.then((v)=>{if(!v.ok){sendResponse({ok:false,error:v.error||v.reason||_0xda688ab(23)});return;}
return chrome.scripting
.executeScript({target:{tabId},world:_0xda688ab(24),func:playLichessInPage,args:[String(msg.uci||_0xda688ab(3))],})
.then(async(results)=>{const _0x1a9=results&&results[0]?results[0].result:null;if(_0x1a9&&_0x1a9.ok){sendResponse(_0x1a9);return;}
if(Number.isFinite(msg.fromX)&&Number.isFinite(msg.toX)){try{const _0x1aa=await _0x1a8(tabId,msg);sendResponse(_0x1aa);return;}catch(dbgErr){sendResponse({ok:false,error:String((dbgErr&&dbgErr.message)||dbgErr)});return;}
}
sendResponse(_0x1a9||{ok:false,error:_0xda688ab(25)});});})
.catch((err)=>{sendResponse({ok:false,error:String((err&&err.message)||err)});});return true;});