// Encrypts and obfuscates all extension JS files and embeds SHA-256 integrity
// locks across guard.js and background.js so any tampering or missing file
// prevents the extension from running.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');

const PROTECTED_CORE_FILES = [
  'manifest.json',
  'icons/panel-logo.png',
  'src/engine-frame.html',
  'src/popup.html',
  'src/chess.js',
  'src/adapters.js',
  'src/overlay.js',
  'src/panel.js',
  'src/watermark.js',
  'src/zarrnative.js',
  'src/maia.js',
  'src/torch4.js',
  'src/engine-frame.js',
  'src/popup.js',
  'src/content.js',
];

const JS_TARGETS = [
  'src/chess.js',
  'src/adapters.js',
  'src/overlay.js',
  'src/panel.js',
  'src/watermark.js',
  'src/zarrnative.js',
  'src/maia.js',
  'src/torch4.js',
  'src/engine-frame.js',
  'src/popup.js',
  'src/content.js',
];

const BUILTIN_SAFE = new Set([
  'arguments', 'undefined', 'NaN', 'Infinity', 'isFinite', 'isNaN', 'parseInt', 'parseFloat',
  'decodeURIComponent', 'encodeURIComponent', 'decodeURI', 'encodeURI', 'atob', 'btoa',
  'globalThis', 'window', 'self', 'parent', 'document', 'location', 'navigator', 'console',
  'chrome', 'fetch', 'URL', 'Blob', 'Worker', 'MutationObserver', 'PointerEvent', 'MouseEvent',
  'Event', 'performance', 'crypto', 'TextEncoder', 'TextDecoder', 'DataView', 'ArrayBuffer',
  'Int8Array', 'Uint8Array', 'Int16Array', 'Uint16Array', 'Int32Array', 'Uint32Array',
  'Math', 'Number', 'String', 'Boolean', 'Array', 'Object', 'Map', 'Set', 'Date', 'JSON',
  'Promise', 'Error', 'TypeError', 'RegExp', 'Intl', 'setTimeout', 'clearTimeout',
  'setInterval', 'clearInterval', 'getComputedStyle', 'importScripts', 'eval', 'Function',
  'ChessArrow', 'CA', 'Chess', 'Adapters', 'Overlay', 'Panel', 'ZarrNative', 'Maia', 'Torch4', 'Guard',
  'playLichessInPage',
]);

const KEYWORDS = new Set([
  'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default', 'delete',
  'do', 'else', 'export', 'extends', 'false', 'finally', 'for', 'function', 'if', 'import',
  'in', 'instanceof', 'let', 'new', 'null', 'of', 'return', 'static', 'super', 'switch',
  'this', 'throw', 'true', 'try', 'typeof', 'var', 'void', 'while', 'with', 'yield', 'async', 'await',
]);

const REGEX_PRECEDERS = new Set([
  '(', '[', '{', ',', ';', ':', '=', '+=', '-=', '*=', '/=', '%=', '??=', '||=', '&&=',
  '==', '===', '!=', '!==', '<', '>', '<=', '>=', '+', '-', '*', '/', '%', '**',
  '&', '|', '^', '~', '!', '?', '&&', '||', '??', '=>', '...',
]);

const REGEX_KEYWORD_PRECEDERS = new Set([
  'return', 'throw', 'case', 'in', 'of', 'typeof', 'void', 'delete', 'await', 'yield', 'new', 'else', 'do',
]);

function unescapeStringContent(raw, isTemplate) {
  let out = '';
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch !== '\\') {
      out += ch;
      continue;
    }
    const next = raw[++i];
    if (next === undefined) break;
    if (next === '\n') continue;
    if (next === '\r') {
      if (raw[i + 1] === '\n') i++;
      continue;
    }
    if (next === 'n') out += '\n';
    else if (next === 'r') out += '\r';
    else if (next === 't') out += '\t';
    else if (next === 'b') out += '\b';
    else if (next === 'f') out += '\f';
    else if (next === 'v') out += '\v';
    else if (next === '0') out += '\0';
    else if (next === 'x') {
      out += String.fromCharCode(parseInt(raw.slice(i + 1, i + 3), 16));
      i += 2;
    } else if (next === 'u') {
      if (raw[i + 1] === '{') {
        const end = raw.indexOf('}', i + 2);
        out += String.fromCodePoint(parseInt(raw.slice(i + 2, end), 16));
        i = end;
      } else {
        out += String.fromCharCode(parseInt(raw.slice(i + 1, i + 5), 16));
        i += 4;
      }
    } else if (isTemplate && (next === '`' || next === '$')) {
      out += next;
    } else {
      out += next;
    }
  }
  return out;
}

function tokenize(src) {
  const tokens = [];
  let i = 0;
  const n = src.length;
  let lastSig = null;
  let noExtRefDepth = 0;
  let inNoExtRef = false;
  let pendingNoExtMarker = false;

  const isIdentStart = (c) => (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c === '_' || c === '$';
  const isIdentPart = (c) => isIdentStart(c) || (c >= '0' && c <= '9');

  while (i < n) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t' || ch === '\r') {
      i++;
      continue;
    }
    if (ch === '\n') {
      tokens.push({ type: 'nl', raw: '\n', noExt: inNoExtRef });
      i++;
      continue;
    }
    // Line comment
    if (ch === '/' && src[i + 1] === '/') {
      i += 2;
      while (i < n && src[i] !== '\n') i++;
      continue;
    }
    // Block comment
    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      const commentBody = end < 0 ? src.slice(i) : src.slice(i, end + 2);
      if (commentBody.includes('@nc0-no-ext-ref')) pendingNoExtMarker = true;
      i = end < 0 ? n : end + 2;
      continue;
    }
    // String literal
    if (ch === "'" || ch === '"') {
      const quote = ch;
      let j = i + 1;
      while (j < n && src[j] !== quote) {
        if (src[j] === '\\') j += 2;
        else j++;
      }
      const raw = src.slice(i, j + 1);
      const value = unescapeStringContent(src.slice(i + 1, j), false);
      const tok = { type: 'str', raw, value, noExt: inNoExtRef };
      tokens.push(tok);
      lastSig = tok;
      i = j + 1;
      continue;
    }
    // Template literal (converted recursively into parts)
    if (ch === '`') {
      const parts = [];
      let j = i + 1;
      let curRaw = '';
      while (j < n) {
        if (src[j] === '\\') {
          curRaw += src[j] + (src[j + 1] || '');
          j += 2;
        } else if (src[j] === '$' && src[j + 1] === '{') {
          parts.push({ kind: 'str', value: unescapeStringContent(curRaw, true) });
          curRaw = '';
          j += 2;
          let depth = 1;
          const exprStart = j;
          while (j < n && depth > 0) {
            const c = src[j];
            if (c === "'" || c === '"') {
              const q = c;
              j++;
              while (j < n && src[j] !== q) j += src[j] === '\\' ? 2 : 1;
              j++;
            } else if (c === '`') {
              j++;
              while (j < n && src[j] !== '`') {
                if (src[j] === '\\') j += 2;
                else if (src[j] === '$' && src[j + 1] === '{') {
                  j += 2;
                  let inner = 1;
                  while (j < n && inner > 0) {
                    if (src[j] === '{') inner++;
                    else if (src[j] === '}') inner--;
                    j++;
                  }
                } else j++;
              }
              j++;
            } else if (c === '/' && src[j + 1] === '/') {
              while (j < n && src[j] !== '\n') j++;
            } else if (c === '/' && src[j + 1] === '*') {
              const end = src.indexOf('*/', j + 2);
              j = end < 0 ? n : end + 2;
            } else if (c === '{') {
              depth++;
              j++;
            } else if (c === '}') {
              depth--;
              if (depth > 0) j++;
            } else {
              j++;
            }
          }
          const exprSrc = src.slice(exprStart, j);
          parts.push({ kind: 'expr', tokens: tokenize(exprSrc) });
          j++; // skip '}'
        } else if (src[j] === '`') {
          parts.push({ kind: 'str', value: unescapeStringContent(curRaw, true) });
          j++;
          break;
        } else {
          curRaw += src[j];
          j++;
        }
      }
      const isTagged =
        lastSig &&
        ((lastSig.type === 'id' && !KEYWORDS.has(lastSig.raw)) ||
          (lastSig.type === 'punc' && (lastSig.raw === ')' || lastSig.raw === ']')));
      const tok = { type: 'tpl', raw: src.slice(i, j), parts, tagged: !!isTagged, noExt: inNoExtRef };
      tokens.push(tok);
      lastSig = tok;
      i = j;
      continue;
    }
    // Regex literal check
    if (ch === '/') {
      const canBeRegex =
        !lastSig ||
        (lastSig.type === 'punc' && REGEX_PRECEDERS.has(lastSig.raw)) ||
        (lastSig.type === 'id' && REGEX_KEYWORD_PRECEDERS.has(lastSig.raw));
      if (canBeRegex) {
        let j = i + 1;
        let inClass = false;
        while (j < n) {
          const c = src[j];
          if (c === '\\') {
            j += 2;
          } else if (c === '[') {
            inClass = true;
            j++;
          } else if (c === ']') {
            inClass = false;
            j++;
          } else if (c === '/' && !inClass) {
            j++;
            break;
          } else {
            j++;
          }
        }
        while (j < n && isIdentPart(src[j])) j++;
        const tok = { type: 'regex', raw: src.slice(i, j), noExt: inNoExtRef };
        tokens.push(tok);
        lastSig = tok;
        i = j;
        continue;
      }
    }
    // Number
    if ((ch >= '0' && ch <= '9') || (ch === '.' && src[i + 1] >= '0' && src[i + 1] <= '9')) {
      let j = i;
      if (ch === '0' && (src[i + 1] === 'x' || src[i + 1] === 'X' || src[i + 1] === 'b' || src[i + 1] === 'o')) {
        j += 2;
        while (j < n && /[0-9a-fA-F_]/.test(src[j])) j++;
      } else {
        while (j < n && ((src[j] >= '0' && src[j] <= '9') || src[j] === '.')) j++;
        if ((src[j] === 'e' || src[j] === 'E') && j < n) {
          j++;
          if (src[j] === '+' || src[j] === '-') j++;
          while (j < n && src[j] >= '0' && src[j] <= '9') j++;
        }
      }
      const tok = { type: 'num', raw: src.slice(i, j), noExt: inNoExtRef };
      tokens.push(tok);
      lastSig = tok;
      i = j;
      continue;
    }
    // Identifier / keyword
    if (isIdentStart(ch)) {
      let j = i + 1;
      while (j < n && isIdentPart(src[j])) j++;
      const word = src.slice(i, j);
      const tok = { type: 'id', raw: word, noExt: inNoExtRef };
      tokens.push(tok);
      lastSig = tok;
      i = j;
      continue;
    }
    // Punctuators (3-char, 2-char, 1-char)
    const three = src.slice(i, i + 3);
    const two = src.slice(i, i + 2);
    let punc = ch;
    if (['===', '!==', '>>>', '...', '??=', '||=', '&&='].includes(three)) punc = three;
    else if (
      ['==', '!=', '<=', '>=', '&&', '||', '??', '=>', '++', '--', '+=', '-=', '*=', '/=', '%=', '<<', '>>', '?.', '**'].includes(two)
    ) {
      punc = two;
    }
    if (punc === '{') {
      if (pendingNoExtMarker) {
        inNoExtRef = true;
        noExtRefDepth = 1;
        pendingNoExtMarker = false;
      } else if (inNoExtRef) {
        noExtRefDepth++;
      }
    } else if (punc === '}' && inNoExtRef) {
      noExtRefDepth--;
      if (noExtRefDepth <= 0) {
        inNoExtRef = false;
        noExtRefDepth = 0;
      }
    }
    const tok = { type: 'punc', raw: punc, noExt: inNoExtRef || (punc === '}' && noExtRefDepth === 0 && pendingNoExtMarker) };
    tokens.push(tok);
    lastSig = tok;
    i += punc.length;
  }
  return tokens;
}

function rc4Encrypt(str, keyBytes, index) {
  const plain = Buffer.from(str, 'utf8');
  const s = new Uint8Array(256);
  for (let i = 0; i < 256; i++) s[i] = i;
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + s[i] + keyBytes[(i + index) % keyBytes.length]) & 255;
    const tmp = s[i];
    s[i] = s[j];
    s[j] = tmp;
  }
  const out = Buffer.allocUnsafe(plain.length);
  let a = 0;
  let b = 0;
  for (let k = 0; k < plain.length; k++) {
    a = (a + 1) & 255;
    b = (b + s[a]) & 255;
    const tmp = s[a];
    s[a] = s[b];
    s[b] = tmp;
    out[k] = plain[k] ^ s[(s[a] + s[b]) & 255];
  }
  return out.toString('base64');
}

function collectRenamableIdentifiers(tokens) {
  const declared = new Set();
  const unsafe = new Set(BUILTIN_SAFE);
  const sig = tokens.filter((t) => t.type !== 'nl');

  for (let i = 0; i < sig.length; i++) {
    const t = sig[i];
    const prev = sig[i - 1];
    const next = sig[i + 1];

    if (t.noExt && t.type === 'id') unsafe.add(t.raw);
    if (t.type !== 'id' || KEYWORDS.has(t.raw)) continue;

    // Declarations: const/let/var/function/class
    if (prev && prev.type === 'id' && ['const', 'let', 'var', 'function', 'class'].includes(prev.raw)) {
      if (t.noExt) unsafe.add(t.raw);
      else declared.add(t.raw);
    }

    // Never rename property names after '.' or '?.'
    if (prev && prev.type === 'punc' && (prev.raw === '.' || prev.raw === '?.')) continue;

    // Conservative unsafe detection:
    // 1. Followed by ':' (object keys, ternary branches, labels)
    if (next && next.type === 'punc' && next.raw === ':') unsafe.add(t.raw);
    // 2. Destructuring or shorthand property `{ a, b }`
    if (prev && prev.type === 'punc' && (prev.raw === '{' || prev.raw === ',')) {
      if (next && next.type === 'punc' && (next.raw === ',' || next.raw === '}' || next.raw === '=')) {
        unsafe.add(t.raw);
      }
    }
    // 3. Any declaration inside destructuring / object literal: `{ ... }` after const/let/var/=/( /,/:/=>
    const prev2 = sig[i - 2];
    if (
      prev &&
      prev.type === 'punc' &&
      prev.raw === '{' &&
      prev2 &&
      ((prev2.type === 'id' && ['const', 'let', 'var'].includes(prev2.raw)) ||
        (prev2.type === 'punc' && ['(', ',', '=', ':', '=>'].includes(prev2.raw)))
    ) {
      let j = i;
      let d = 1;
      while (j < sig.length && d > 0) {
        if (sig[j].type === 'punc' && sig[j].raw === '{') d++;
        else if (sig[j].type === 'punc' && sig[j].raw === '}') d--;
        else if (sig[j].type === 'id') unsafe.add(sig[j].raw);
        if (d > 4 || sig[j].raw === ';') break;
        j++;
      }
    }
  }

  const map = new Map();
  let counter = 0x1a0;
  for (const name of declared) {
    if (unsafe.has(name)) continue;
    // Also skip very short names like 'i', 'm', 'p', 'e' if they might collide with single-char destructuring
    if (name.length <= 1) continue;
    map.set(name, '_0x' + (counter++).toString(16));
  }
  return map;
}

function obfuscateJs(source, label, options = {}) {
  const keyBytes = crypto.randomBytes(32);
  const vault = [];
  const vaultIndex = new Map();

  const decFnName = '_0xd' + crypto.randomBytes(3).toString('hex');
  const vaultName = '_0xv' + crypto.randomBytes(3).toString('hex');
  const keyName = '_0xk' + crypto.randomBytes(3).toString('hex');
  const cacheName = '_0xc' + crypto.randomBytes(3).toString('hex');

  function addString(str) {
    if (vaultIndex.has(str)) return vaultIndex.get(str);
    const idx = vault.length;
    vault.push(rc4Encrypt(str, keyBytes, idx));
    vaultIndex.set(str, idx);
    return idx;
  }

  const tokens = tokenize(source);
  const renameMap = options.noRename ? new Map() : collectRenamableIdentifiers(tokens);

  function renderTokens(toks, isTop) {
    let out = '';
    let prevSig = null;
    const isWordChar = (c) => (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9') || c === '_' || c === '$';
    let lastEmitChar = '';

    const emit = (chunk) => {
      if (!chunk) return;
      const first = chunk[0];
      if (lastEmitChar && isWordChar(lastEmitChar) && isWordChar(first)) {
        out += ' ';
      } else if (
        (lastEmitChar === '+' && first === '+') ||
        (lastEmitChar === '-' && first === '-') ||
        (lastEmitChar === '/' && first === '/') ||
        (lastEmitChar === '/' && first === '*')
      ) {
        out += ' ';
      }
      out += chunk;
      lastEmitChar = chunk[chunk.length - 1];
    };

    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      const nextSig = (() => {
        for (let j = i + 1; j < toks.length; j++) if (toks[j].type !== 'nl') return toks[j];
        return null;
      })();

      if (t.type === 'nl') {
        if (lastEmitChar && ![';', '{', ',', '(', '[', '+', '-', '*', '/', '%', '&', '|', '^', '!', '?', ':', '='].includes(lastEmitChar)) {
          out += '\n';
          lastEmitChar = '\n';
        }
        continue;
      }

      if (t.type === 'str') {
        if (t.value === 'use strict' || t.noExt) {
          emit(t.raw);
        } else if (prevSig && prevSig.type === 'punc' && (prevSig.raw === '{' || prevSig.raw === ',') && nextSig && nextSig.type === 'punc' && nextSig.raw === ':') {
          const idx = addString(t.value);
          emit('[' + decFnName + '(' + idx + ')]');
        } else {
          const idx = addString(t.value);
          emit(decFnName + '(' + idx + ')');
        }
        prevSig = t;
        continue;
      }

      if (t.type === 'tpl') {
        if (t.tagged || t.noExt) {
          emit(t.raw);
        } else {
          const pieces = t.parts.map((part) => {
            if (part.kind === 'str') {
              return decFnName + '(' + addString(part.value) + ')';
            }
            return '(' + renderTokens(part.tokens, false) + ')';
          });
          emit('(' + (pieces.length ? pieces.join('+') : decFnName + '(' + addString('') + ')') + ')');
        }
        prevSig = t;
        continue;
      }

      if (t.type === 'num') {
        if (!t.noExt && /^\d+$/.test(t.raw)) {
          const val = Number(t.raw);
          const isPropAccess = prevSig && prevSig.type === 'punc' && prevSig.raw === '.';
          const isColon = nextSig && nextSig.type === 'punc' && nextSig.raw === ':';
          if (!isPropAccess && !isColon && Number.isSafeInteger(val) && val >= 16 && val <= 0x7fffffff) {
            const mask = crypto.randomInt(0x100, 0x7fff);
            const masked = val ^ mask;
            emit('(0x' + masked.toString(16) + '^0x' + mask.toString(16) + ')');
            prevSig = t;
            continue;
          }
        }
        emit(t.raw);
        prevSig = t;
        continue;
      }

      if (t.type === 'id') {
        const isMember = prevSig && prevSig.type === 'punc' && (prevSig.raw === '.' || prevSig.raw === '?.');
        const isColon = nextSig && nextSig.type === 'punc' && nextSig.raw === ':';
        if (!t.noExt && !isMember && !isColon && renameMap.has(t.raw)) {
          emit(renameMap.get(t.raw));
        } else {
          emit(t.raw);
        }
        prevSig = t;
        continue;
      }

      emit(t.raw);
      prevSig = t;
    }
    return out;
  }

  const body = renderTokens(tokens, true);
  if (!vault.length) {
    return '/* @NC0_PROTECTED ' + label + ' */\n' + body;
  }

  const keyB64 = keyBytes.toString('base64');
  const decoderHeader =
    `/* @NC0_PROTECTED ${label} */\n` +
    `const ${vaultName}=${JSON.stringify(vault)};` +
    `const ${keyName}=${JSON.stringify(keyB64)};` +
    `const ${cacheName}=new Map();` +
    `function ${decFnName}(idx){` +
    `if(${cacheName}.has(idx))return ${cacheName}.get(idx);` +
    `const b=(s)=>{const r=atob(s);const u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u;};` +
    `const kb=b(${keyName}),eb=b(${vaultName}[idx]),st=new Uint8Array(256);` +
    `for(let i=0;i<256;i++)st[i]=i;` +
    `let j=0;for(let i=0;i<256;i++){j=(j+st[i]+kb[(i+idx)%kb.length])&255;const t=st[i];st[i]=st[j];st[j]=t;}` +
    `const out=new Uint8Array(eb.length);let a=0,c=0;` +
    `for(let k=0;k<eb.length;k++){a=(a+1)&255;c=(c+st[a])&255;const t=st[a];st[a]=st[c];st[c]=t;out[k]=eb[k]^st[(st[a]+st[c])&255];}` +
    `const res=new TextDecoder('utf-8').decode(out);${cacheName}.set(idx,res);return res;}\n`;

  // Wrap file-level decoder inside an IIFE except for service worker background.js (needs importScripts at top)
  if (options.topLevel) {
    return decoderHeader + body;
  }
  return `/* @NC0_PROTECTED ${label} */\n(function(){\n${decoderHeader.slice(decoderHeader.indexOf('\n') + 1)}${body}\n})();\n`;
}

function sha256File(relPath) {
  const buf = fs.readFileSync(path.join(ROOT, relPath));
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function sha256Text(text) {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

function main() {
  for (const rel of [...JS_TARGETS, 'src/guard.js', 'src/background.js']) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    if (src.includes('@NC0_PROTECTED')) {
      throw new Error(`${rel} is already encrypted/protected; run protect.mjs only on clean source.`);
    }
  }

  // Stage 1: Encrypt & obfuscate the 11 core JS files.
  for (const rel of JS_TARGETS) {
    const full = path.join(ROOT, rel);
    const raw = fs.readFileSync(full, 'utf8');
    const out = obfuscateJs(raw, rel, { topLevel: false });
    fs.writeFileSync(full, out, 'utf8');
    console.log(`Encrypted ${rel} (${raw.length} -> ${out.length} bytes)`);
  }

  // Stage 2: Compute SHA-256 of all 15 protected files (including manifest, html, icons, and the 11 JS files).
  const fileHashes = {};
  const pairs = [];
  for (const rel of PROTECTED_CORE_FILES.slice().sort()) {
    const h = sha256File(rel);
    fileHashes[rel] = h;
    pairs.push(rel + ':' + h);
  }
  const masterHash = sha256Text(pairs.join('|'));
  const challengeSalt = crypto.randomBytes(32).toString('hex');

  // Stage 3: Embed hashes into src/guard.js, encrypt src/guard.js, and hash it.
  const guardPath = path.join(SRC, 'guard.js');
  let guardRaw = fs.readFileSync(guardPath, 'utf8');
  guardRaw = guardRaw
    .replace('/* @NC0_DEV_BYPASS */ true', 'false')
    .replace("'/* @NC0_MASTER_HASH */'", JSON.stringify(masterHash))
    .replace("'/* @NC0_CHALLENGE_SALT */'", JSON.stringify(challengeSalt))
    .replace('/* @NC0_FILE_HASHES */ {}', JSON.stringify(fileHashes));
  const guardEnc = obfuscateJs(guardRaw, 'src/guard.js', { topLevel: false });
  fs.writeFileSync(guardPath, guardEnc, 'utf8');
  const guardHash = sha256File('src/guard.js');
  console.log(`Encrypted src/guard.js (${guardRaw.length} -> ${guardEnc.length} bytes, sha256=${guardHash.slice(0, 12)}...)`);

  // Stage 4: Embed guard hash into src/background.js and encrypt it.
  const bgPath = path.join(SRC, 'background.js');
  let bgRaw = fs.readFileSync(bgPath, 'utf8');
  bgRaw = bgRaw
    .replace('/* @NC0_DEV_BYPASS */ true', 'false')
    .replace("'/* @NC0_GUARD_HASH */'", JSON.stringify(guardHash));
  const bgEnc = obfuscateJs(bgRaw, 'src/background.js', { topLevel: true });
  fs.writeFileSync(bgPath, bgEnc, 'utf8');
  console.log(`Encrypted src/background.js (${bgRaw.length} -> ${bgEnc.length} bytes)`);
  console.log(`Master Integrity Hash: ${masterHash}`);
}

main();
