/* @NC0_PROTECTED src/watermark.js */
(function(){
const _0xv5565b6=["mYZuS7qsFvx0c6R/ylbYOiE16iU=","Nujr+cdo1g6bCKQogyxJJJmopvCJww6+PBEGYPoT9p2jfB9B39s=","95hqhvuJN7eQ7+GVPizSGFLpImxzAz8=","","f4fFOo4YpJSNjhUDsHMgKwRh4TIyEw426Cxz7mPAVl9RpZXMHv7k1UN2h6/9a3IAeUFceGsUwTM=","DA5pMWReHr/p7UUXTw==","QXQvGg==","c1zt","y6Ukng==","991L","sYZVZGOGzfsuDjKC/yc=","8A41IpNx2kCVRpD7tbUPYQ==","xRvY7sZSeCiGIss=","sN5di76KpIqqYKr23Zqz","j8GSyrcuaETPhC85p9zNsNY=","VvgeMg3tMq3+r4+kFq58","UzJOSqP+Da7chqWzImfUvQ==","0KeQDicfI0bbYbc+1nCXfIzXdmLPzQ==","m/xLt27EDvB1MnJwlu5hDNr1c/KrWiprt9WHBPF507I=","TaRSawESNaFJM9+YRjVPJqI7seVVPtjSIrrh3G47A63xtRdu8jWuAG9B","IrvwqjrxqxZHPjowtnArYkWHEI8=","MN5IO0DTDUCxFwXxX6EfHvk=","ASK4tbIAashmRgybeJJLig==","kQg=","1OzEbUcLdjIm"];const _0xk7f85a6="SDWEiQ53tagY1jtXvQLxGRbuKN5xAA7Fr2nGib28ck4=";const _0xcff9be9=new Map();function _0xdcf576d(idx){if(_0xcff9be9.has(idx))return _0xcff9be9.get(idx);const b=(s)=>{const r=atob(s);const u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u;};const kb=b(_0xk7f85a6),eb=b(_0xv5565b6[idx]),st=new Uint8Array(256);for(let i=0;i<256;i++)st[i]=i;let j=0;for(let i=0;i<256;i++){j=(j+st[i]+kb[(i+idx)%kb.length])&255;const t=st[i];st[i]=st[j];st[j]=t;}const out=new Uint8Array(eb.length);let a=0,c=0;for(let k=0;k<eb.length;k++){a=(a+1)&255;c=(c+st[a])&255;const t=st[a];st[a]=st[c];st[c]=t;out[k]=eb[k]^st[(st[a]+st[c])&255];}const res=new TextDecoder('utf-8').decode(out);_0xcff9be9.set(idx,res);return res;}
(function(root){'use strict';const CA=root.ChessArrow||(root.ChessArrow={});const _0x1a0=_0xdcf576d(0);const _0x1a1=_0xdcf576d(1);CA.__WM_READY=true;CA.__WM_SIG=_0xdcf576d(2);function _0x1a2(){const _0x1a3=(location.hostname||_0xdcf576d(3)).toLowerCase();if(/chess\.com$/.test(_0x1a3)){return document.querySelector(_0xdcf576d(4));}
if(/lichess\.org$/.test(_0x1a3)){return document.querySelector(_0xdcf576d(5));}
return null;}

function _0x1a4(){if(CA.Guard&&CA.Guard.isLocked()){const _0x1a5=document.getElementById(_0x1a0);if(_0x1a5)_0x1a5.remove();return;}
const _0x1a6=_0x1a2();const _0x1a7=document.getElementById(_0x1a0);if(!_0x1a6){if(_0x1a7)_0x1a7.remove();return;}
if(_0x1a7&&_0x1a7.parentElement===_0x1a6){if(_0x1a7.textContent!==_0x1a1)_0x1a7.textContent=_0x1a1;return;}
if(_0x1a7)_0x1a7.remove();const _0x1a8=getComputedStyle(_0x1a6);if(_0x1a8.display.includes(_0xdcf576d(6))&&_0x1a8.flexDirection===_0xdcf576d(7)){_0x1a6.style.flexWrap=_0xdcf576d(8);}

const _0x1a9=document.createElement(_0xdcf576d(9));_0x1a9.id=_0x1a0;_0x1a9.textContent=_0x1a1;_0x1a9.style.cssText=[_0xdcf576d(10),_0xdcf576d(11),_0xdcf576d(12),_0xdcf576d(13),_0xdcf576d(14),_0xdcf576d(15),_0xdcf576d(16),_0xdcf576d(17),_0xdcf576d(18),_0xdcf576d(19),_0xdcf576d(20),_0xdcf576d(21),_0xdcf576d(22),].join(_0xdcf576d(23));_0x1a6.appendChild(_0x1a9);}

_0x1a4();const _0x1aa=new MutationObserver(()=>_0x1a4());_0x1aa.observe(document.documentElement||document.body,{childList:true,subtree:true});setInterval(_0x1a4,(0x6b3a^0x6ee6));})(typeof globalThis!==_0xdcf576d(24)?globalThis:self);
})();
