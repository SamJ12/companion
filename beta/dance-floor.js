// V6.13.11 · True Depth (V6.13.3 · Curtain Call, first made as V6.13.2 · Record Shelf): the Dance Floor's song picker and its results screen.
//
// Picker: the engine's Cover Flow (same movement), redrawn as record sleeves. Every sleeve carries its name in a face that
// fits how the song sounds. Your best score sits underneath. Your own songs can be pulled up: the cover leans with your
// finger, its reflection stays on the floor, a ring under it fills; let go when it's red and you're asked. Removed covers
// leap, spin into a point and burst, then the shelf closes the gap.
// Light: she stays in her own room under her own spotlight. Only the colour of the stage lamps, of her rim light and of a
// thin wash in front of the darkened room follows the song in the middle.
// Results: her photo, the grade, the score, your hits as one bar and your best on every level.
//
// V6.13.15: the Sing button next to Dance. She learns a song of yours in the background and sings it here, over its music
// (singing.js does the work, this file only shows it).
//
// V6.13.19: a song she has learned opens as karaoke (karaoke.js); while she learns, a sheet shows how far she is.
//
// The engine's closure is passed in (ctx, made in start.js), so nothing here reaches into minified names.

import { create as singer, KEY_URL, REPO_URL } from './singing.js?v=61328';
import { create as karaoke, credit } from './karaoke.js?v=61334';
import { tally, suggest, news, find, brief } from './karaoke-mind.js?v=61331';

const $ = (r, s) => r.querySelector(s), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mm = matchMedia('(prefers-reduced-motion: reduce)'), calm = () => mm.matches;
const LV = [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']], EASE = 'cubic-bezier(.2,.9,.25,1)';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nf = n => Math.round(n).toLocaleString('en-US');
const buzz = n => { try { navigator.vibrate?.(n); } catch { } };

/* ---------- the lettering ---------- */
const UI = '-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif';
const TYPE = {
  play: { w: 900, i: 1, z: .225, lh: .84, sp: -.03 }, shri: { z: .215, lh: .86, sp: -.01 }, syne: { w: 800, z: .21, up: 1, each: 1, sp: -.03 }, six: { z: .4, up: 1, lh: .92, sp: .03 },
  inst: { i: 1, z: .25, lh: .8, sp: -.03 }, dafoe: { z: .27, lh: .76, rot: -.1 }, gloo: { z: .2, lh: .92, sp: -.03 }, bodo: { w: 900, i: 1, z: .215, lh: .88, sp: -.035 }, add: { f: 'inst', i: 1, z: .165, lh: .86, sp: -.025 },
};
const FACE = { mirror: ['play', 'bodo'], waves: ['shri', 'dafoe'], grid: ['syne', 'dafoe'], rays: ['six', 'gloo'], halftone: ['inst', 'bodo'] };
const fam = k => `Cover-${TYPE[k].f || k}`;
const fontUrl = k => new URL(`./fonts/cover-${k}.woff2`, import.meta.url).href;
const loadFont = k => { try { return document.fonts.load(`${TYPE[k].i ? 'italic ' : ''}${TYPE[k].w || 400} 60px ${fam(k)}`).catch(() => { }); } catch { return Promise.resolve(); } };

// the ways to break a name into lines; the one that lets the letters be biggest wins
function breaks(t) {
  const w = t.split(' ').filter(Boolean), out = [[w.join(' ')]];
  for (let n = 2; n <= Math.min(4, w.length); n++) {
    const goal = t.length / n, lines = []; let cur = '';
    w.forEach((x, i) => { const next = cur ? cur + ' ' + x : x; if (cur && lines.length < n - 1 && (Math.abs(next.length - goal) > Math.abs(cur.length - goal) || w.length - i <= n - 1 - lines.length)) { lines.push(cur); cur = x; } else cur = next; });
    lines.push(cur); out.push(lines);
  }
  return out;
}
// "Ready": a flat stripe in the song's own light colour
function ribbon(x, W, c) {
  x.save(); x.translate(W * .152, W * .152); x.rotate(-Math.PI / 4); x.fillStyle = c; x.fillRect(-W * .4, -W * .049, W * .8, W * .098); x.globalAlpha = 1; x.fillStyle = '#0e0b15'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 ${W * .056}px ${UI}`; try { x.letterSpacing = -W * .0006 + 'px'; } catch { } x.fillText('Ready', 0, W * .003); x.restore();
}
function lettering(x, W, s) {
  let g = x.createLinearGradient(0, W * .42, 0, W); g.addColorStop(0, 'rgba(6,4,12,0)'); g.addColorStop(.62, 'rgba(6,4,12,.6)'); g.addColorStop(1, 'rgba(6,4,12,.86)'); x.fillStyle = g; x.fillRect(0, 0, W, W);
  g = x.createLinearGradient(0, 0, 0, W * .24); g.addColorStop(0, 'rgba(6,4,12,.6)'); g.addColorStop(1, 'rgba(6,4,12,0)'); x.fillStyle = g; x.fillRect(0, 0, W, W * .24);
  const m = W * .075, room = W - m * 2, sp = v => { try { x.letterSpacing = v + 'px'; } catch { } };
  x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; x.font = `500 ${W * .045}px ${UI}`; sp(0); x.globalAlpha = .62; x.textAlign = 'left'; if (!s.ready) x.fillText(s.top[0], m, W * .1); x.textAlign = 'right'; x.fillText(s.top[1], W - m, W * .1); x.globalAlpha = 1; x.textAlign = 'left';
  const T = TYPE[s.face], F = fam(s.face), font = f => { x.font = `${T.i ? 'italic ' : ''}${T.w || 400} ${f}px ${F},${UI}`; sp(f * (T.sp || 0)); };
  const wide = l => { font(100); const b = x.measureText(l); return Math.max(1, b.actualBoundingBoxLeft + b.actualBoundingBoxRight) / 100; };
  let best = null;
  for (const lines of breaks(T.up ? s.title.toUpperCase() : s.title)) {
    const tall = W * .74, lh = T.lh || .8; let fs = lines.map(l => Math.min(W * T.z, room / wide(l))); if (!T.each) fs = fs.map(() => Math.min(...fs));
    const h = fs.reduce((a, f) => a + f * lh, 0); if (h > tall) fs = fs.map(f => f * tall / h);
    const score = Math.min(...fs) * (T.each ? lines.length ** .35 : 1) * .84 ** Math.max(0, lines.length - 2); if (!best || score > best.score * 1.02) best = { lines, fs, score };
  }
  const { lines, fs } = best; x.save(); if (T.rot) { x.translate(m, W - m); x.rotate(T.rot); x.translate(-m, m - W); }
  g = x.createLinearGradient(0, W * .45, W * .3, W); g.addColorStop(0, '#fff'); g.addColorStop(.45, '#fff'); g.addColorStop(1, s.c[2]); x.fillStyle = g; x.shadowColor = 'rgba(4,2,10,.45)'; x.shadowBlur = W * .03; x.shadowOffsetY = W * .006;
  let y = W - m; for (let i = lines.length - 1; i >= 0; i--) { font(fs[i]); const b = x.measureText(lines[i]); if (i === lines.length - 1) y -= Math.min(b.actualBoundingBoxDescent, fs[i] * .16); x.fillText(lines[i], m + b.actualBoundingBoxLeft, y); y -= T.each ? b.actualBoundingBoxAscent + W * .035 : fs[i] * T.lh; }
  x.restore(); x.shadowBlur = 0; x.shadowOffsetY = 0; sp(0);
}
// The name on its own, for the start of a karaoke song: bold and slanted, the same letters for every song, a small line above it
function plate(s, sub) {
  const W = 2048, c = document.createElement('canvas'), x = c.getContext('2d'), T = TYPE[s.face], F = fam(s.face), sp = v => { try { x.letterSpacing = v + 'px'; } catch { } }, font = f => { x.font = `${T.i ? 'italic ' : ''}${T.w || 400} ${f}px ${F},${UI}`; sp(f * (T.sp || 0)); }, room = W * .97, top = W * .1;
  const size = l => { font(100); const b = x.measureText(l); return Math.max(1, b.actualBoundingBoxLeft + b.actualBoundingBoxRight) / 100; }; let best = null;
  for (const ls of breaks(T.up ? s.title.toUpperCase() : s.title)) { const lh = Math.max(.84, T.lh || .84); let f = Math.min(W * .36, ...ls.map(l => room / size(l))); if (f * lh * ls.length > W * .6) f = W * .6 / lh / ls.length; const score = f * .8 ** Math.max(0, ls.length - 2); if (!best || score > best.score * 1.02) best = { ls, f, lh, score }; }
  const { ls, f, lh } = best; c.width = W; c.height = Math.ceil(top + f * (.8 + lh * (ls.length - 1)) + f * .27); x.textBaseline = 'alphabetic'; x.fillStyle = 'rgba(255,255,255,.88)'; x.font = `500 ${W * .05}px ${UI}`; sp(0); x.textAlign = 'center'; x.fillText(sub, W / 2, W * .056);
  const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(.2, '#fff'); g.addColorStop(1, s.c[2]); x.fillStyle = g; font(f); x.textAlign = 'left'; ls.forEach((l, i) => { const b = x.measureText(l); x.fillText(l, W / 2 + (b.actualBoundingBoxLeft - b.actualBoundingBoxRight) / 2, top + f * (.8 + lh * i)); }); return c;
}
function record(x, W) {   // the empty sleeve: a quiet, unprinted record
  const cx = W / 2, cy = W * .395, R = W * .245; x.save(); x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fillStyle = 'rgba(8,6,16,.55)'; x.fill(); x.clip();
  x.lineWidth = W * .0016; for (let i = 0; i < 17; i++) { x.strokeStyle = `rgba(255,255,255,${i % 5 ? .055 : .1})`; x.beginPath(); x.arc(cx, cy, W * (.1 + i * .0088), 0, 7); x.stroke(); }
  for (const a of [-.95, 2.19]) for (let i = 0; i < 16; i++) { const w = .26 * (1 - i / 16); x.fillStyle = 'rgba(255,255,255,.012)'; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, R, a - w, a + w); x.fill(); }
  x.restore(); x.strokeStyle = 'rgba(255,255,255,.2)'; x.lineWidth = W * .002; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke(); x.beginPath(); x.arc(cx, cy, W * .078, 0, 7); x.fillStyle = '#403c4c'; x.fill();
}

/* ---------- styles ---------- */
const CSS = `
${['play', 'shri', 'syne', 'six', 'inst', 'dafoe', 'gloo', 'bodo'].map(k => `@font-face{font-family:Cover-${k};font-weight:${TYPE[k].w || 400};font-style:${TYPE[k].i ? 'italic' : 'normal'};src:url(${fontUrl(k)}) format('woff2');font-display:swap}`).join('')}
#dfglow,#dfglow i{position:fixed;inset:0;pointer-events:none;opacity:0;transition:opacity .9s ease}#dfglow.on{opacity:1}#dfglow i{position:absolute}#dfglow i.on{opacity:1}
#rhpick,#rhend{font:400 15px/1.35 ${UI};letter-spacing:-.011em;color:#fff;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;overflow:hidden}
#rhpick{position:fixed;inset:0;z-index:6;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .4s ease,visibility 0s .4s}#rhpick.on{opacity:1;visibility:visible;pointer-events:auto;transition:opacity .4s ease}
#rhpick button,#rhend button{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;touch-action:manipulation}
#rhpick button:focus-visible,#rhend button:focus-visible{outline:2px solid #fff;outline-offset:3px}
#rhpick .df-floor{position:absolute;inset:auto 0 0;height:62%;pointer-events:none;background:linear-gradient(180deg,rgba(7,6,12,0),rgba(7,6,12,.62) 34%,rgba(7,6,12,.93) 66%)}
#rhpick .df-bar{position:absolute;left:16px;right:16px;top:calc(var(--st) + 10px);height:44px;display:grid;grid-template-columns:44px 1fr 44px;align-items:center;text-align:center;z-index:4;transition:opacity .35s}#rhpick .df-bar p{margin:0;font-size:17px;font-weight:600}
#rhpick .df-c{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.13);display:grid;place-items:center;transition:scale .4s cubic-bezier(.3,1.4,.4,1),opacity .25s}#rhpick .df-c:active{scale:.9}#rhpick .df-c svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
#rhpick .df-bin{opacity:0;scale:.5;pointer-events:none;transition:opacity .25s,scale .5s cubic-bezier(.3,1.6,.4,1)}#rhpick .df-bin.on{opacity:1;scale:1;pointer-events:auto}
#rhpick .df-flow{position:absolute;left:0;right:0;top:var(--cy);height:var(--cs);z-index:2;touch-action:none;cursor:grab;outline:none;transform-style:preserve-3d}
#rhpick .df-cv{position:absolute;left:50%;top:0;width:var(--cs);height:var(--cs);margin-left:calc(var(--cs)/-2);border-radius:17px;will-change:transform;background:#14111c}
#rhpick .df-cv canvas,#rhpick .df-cv .df-sh,#rhpick .df-cv u{position:absolute;inset:0;width:100%;height:100%;border-radius:17px}
#rhpick .df-cv::after{content:"";position:absolute;inset:0;border-radius:17px;box-shadow:inset 0 0 0 .75px rgba(255,255,255,.26),inset 0 1px 0 rgba(255,255,255,.35)}#rhpick .df-flow:focus-visible .df-cv::after{box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6)}
#rhpick .df-cv u{background:#07060c;opacity:0}#rhpick .df-cv .df-bk{display:none}#rhpick .df-cv.turned .df-bk{display:block}#rhpick .df-cv.turned :is(.df-plus,.df-load){visibility:hidden}
#rhpick .df-cv .df-sh{opacity:0;background:linear-gradient(112deg,rgba(255,255,255,0) 38%,rgba(255,255,255,.32) 50%,rgba(255,255,255,0) 62%) 50% 0/300% 100% no-repeat}
#rhpick .df-cv .df-plus{position:absolute;left:45%;top:34.5%;width:10%;height:10%;stroke:#fff;stroke-width:3;stroke-linecap:round;fill:none}
#rhpick .df-cv .df-load{position:absolute;inset:0;transform:rotate(-90deg);transform-origin:50% 39.5%;fill:none;stroke:#fff;stroke-width:1.1;stroke-linecap:round;transition:opacity .3s}#rhpick .df-load circle{stroke-dasharray:54.1;stroke-dashoffset:54.1;transition:stroke-dashoffset 11s cubic-bezier(.1,.7,.3,1)}#rhpick .hearing .df-load circle{stroke-dashoffset:5}#rhpick .heard .df-load circle{stroke-dashoffset:0;transition:stroke-dashoffset .3s ease-out}#rhpick .open .df-load{opacity:0}
#rhpick .df-cv .df-fresh{clip-path:circle(0 at 50% 39.5%);transition:clip-path .85s cubic-bezier(.3,.8,.2,1)}#rhpick .df-cv.open .df-fresh{clip-path:circle(110% at 50% 39.5%)}
#rhpick .df-rf{position:absolute;left:50%;top:calc(100% + 6px);width:var(--cs);height:calc(var(--cs)*.4545);margin-left:calc(var(--cs)/-2);pointer-events:none}#rhpick .df-rf canvas{width:100%;height:100%;display:block;border-radius:17px 17px 0 0}
#rhpick .df-pool{position:absolute;left:50%;top:calc(var(--cy) + var(--cs) - 11px);width:calc(var(--cs)*1.15);height:26px;margin-left:calc(var(--cs)*-.575);z-index:1;opacity:0;pointer-events:none;background:radial-gradient(50% 50% at 50% 50%,rgba(255,255,255,.5),rgba(255,255,255,.12) 45%,rgba(255,255,255,0) 72%)}
#rhpick .df-ring{--k:0;position:absolute;left:50%;top:calc(var(--cy) + var(--cs) - 28px);width:56px;height:56px;margin-left:-28px;z-index:2;opacity:0;pointer-events:none}
#rhpick .df-ring::before{content:"";position:absolute;inset:3px;border-radius:50%;background:rgba(255,255,255,.12);transition:background .2s,scale .45s cubic-bezier(.3,1.7,.4,1)}#rhpick .df-ring.armed::before{background:#e5203c;scale:1.12}
#rhpick .df-ring svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round}#rhpick .df-ring .o{stroke-width:2.2;stroke-dasharray:163.4;stroke-dashoffset:calc(163.4px*(1 - var(--k)));transform:rotate(-90deg);transform-origin:50% 50%;transition:opacity .2s}#rhpick .df-ring.armed .o{opacity:0}#rhpick .df-ring .lid{transition:transform .4s cubic-bezier(.3,1.7,.4,1);transform-origin:36px 25px}#rhpick .df-ring.armed .lid{transform:rotate(16deg) translateY(-2.5px)}
#rhpick .df-fx{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none}
#rhpick .df-dim{position:absolute;inset:0;background:#050409;opacity:0;pointer-events:none;z-index:1}#rhpick.asking .df-dim{pointer-events:auto}
#rhpick :is(.df-info,.df-ask){position:absolute;left:20px;right:20px;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);max-width:440px;margin:0 auto;text-align:center;z-index:3}
#rhpick .df-info{transition:opacity .28s,transform .5s ${EASE}}#rhpick.lifting .df-info{opacity:0;transform:translateY(18px);pointer-events:none}#rhpick:is(.arriving,.going) .df-info{opacity:0;transform:translateY(18px);pointer-events:none}#rhpick.lifting .df-bar{opacity:0;pointer-events:none}
#rhpick .df-hero{height:22px;display:flex;justify-content:center;align-items:center;gap:7px;font-size:16px;line-height:22px;font-weight:600;letter-spacing:-.015em}
#rhpick .df-gr{background:linear-gradient(170deg,#fff 25%,var(--g,#fff));-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:1px}
#rhpick .df-num{display:flex;height:22px;overflow:hidden;font-variant-numeric:tabular-nums}#rhpick .df-num span{height:22px;overflow:hidden}#rhpick .df-num b{display:block;font-weight:600;transition:transform .75s cubic-bezier(.2,.95,.25,1)}#rhpick .df-num em{display:block;font-style:normal;height:22px}#rhpick .df-num i{font-style:normal}
#rhpick .df-word{display:none}#rhpick .df-info:not([data-m=score]) :is(.df-gr,.df-num){display:none}#rhpick .df-info:not([data-m=score]) .df-word{display:block}
#rhpick .df-cap{margin:0 0 15px;font-size:12.5px;color:#b0adbc}
#rhpick .df-seg{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));height:48px;border-radius:24px;background:rgba(255,255,255,.12);margin:0 0 12px;transition:opacity .3s}
#rhpick .df-seg i{position:absolute;left:4px;top:4px;bottom:4px;width:calc((100% - 8px)/3);border-radius:20px;background:rgba(255,255,255,.18);transition:transform .5s cubic-bezier(.3,1.25,.4,1)}#rhpick .df-seg button{position:relative;font-size:15px;font-weight:500;color:#bfbcc9;transition:color .3s}#rhpick .df-seg [aria-pressed=true]{color:#fff}
#rhpick :is(.df-hero,.df-cap){translate:0 0;transition:translate .5s ${EASE}}#rhpick .df-info:is([data-m=add],[data-m=busy]) :is(.df-hero,.df-cap){translate:0 34px}#rhpick .df-info:is([data-m=add],[data-m=busy]) .df-seg{opacity:0;pointer-events:none}
#rhpick .df-cta,#rhend .df-cta{display:block;width:100%;height:56px;border-radius:28px;background:#fff;color:#0c0a12;font-size:17px;font-weight:600;transition:scale .45s cubic-bezier(.3,1.4,.4,1),opacity .3s}:is(#rhpick,#rhend) .df-cta:active{scale:.97;transition-duration:.12s}#rhpick .df-cta:disabled{opacity:.3}
#rhpick .df-go{display:flex;gap:10px}#rhpick .df-go .df-cta{flex:1;min-width:0}
#rhpick .df-mic{--p:0;position:relative;flex:none;width:118px;height:56px;border-radius:28px;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;gap:7px;font-size:17px;font-weight:600;overflow:hidden;transition:scale .45s cubic-bezier(.3,1.4,.4,1),background .35s,color .35s}#rhpick .df-mic[hidden]{display:none}#rhpick .df-mic:active{scale:.95}
#rhpick .df-mic svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}#rhpick .df-mic>*{position:relative}
#rhpick .df-mic::before{content:"";position:absolute;inset:0;background:rgba(255,255,255,.2);transform:scaleX(var(--p));transform-origin:0 50%;transition:transform .8s linear;opacity:0}#rhpick .df-mic:is([data-s=learning],.more)::before{opacity:1}
#rhpick .df-mic[data-s=learning]{font-size:15px}#rhpick .df-mic[data-s=learning] svg{animation:dfmic 1.6s ease-in-out infinite}@keyframes dfmic{50%{opacity:.35}}
#rhpick.kara .df-seg{opacity:0;pointer-events:none}#rhpick.kara .df-info :is(.df-hero,.df-cap){translate:0 34px!important}#rhpick .df-mic.more{font-size:15px}#rhpick .df-mic[data-s=ready]:not(.more){background:var(--c,#fff);color:#0c0a12}#rhpick .df-mic:is([data-s=singing],[data-s=opening]){background:#fff;color:#0c0a12}#rhpick .df-mic[data-s=silent]{opacity:.45}
@media(max-height:660px){#rhpick .df-mic{height:50px}}@media(prefers-reduced-motion:reduce){#rhpick .df-mic svg{animation:none!important}}
#rhpick .df-key{position:absolute;inset:0;z-index:8;display:flex;align-items:flex-end;justify-content:center;background:rgba(5,4,9,.72);opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s}#rhpick .df-key.on{opacity:1;visibility:visible;transition:opacity .3s}
#rhpick .df-key form{width:100%;max-width:460px;max-height:86dvh;overflow-y:auto;box-sizing:border-box;padding:24px 20px calc(env(safe-area-inset-bottom,0px) + 18px);border-radius:28px 28px 0 0;background:#1a1722;transform:translateY(40px);transition:transform .5s ${EASE}}#rhpick .df-key.on form{transform:none}
#rhpick .df-key h2{margin:0 0 6px;font-size:24px;line-height:1.2;font-weight:600;letter-spacing:-.03em}#rhpick .df-key p{margin:0 0 16px;font-size:15px;line-height:1.4;color:#c4c1cf}#rhpick .df-key ol{margin:0 0 14px;padding:0;list-style:none;display:grid;gap:8px}
#rhpick .df-key li a{display:block;padding:13px 16px;border-radius:18px;background:rgba(255,255,255,.1);color:#fff;text-decoration:none;font-weight:600}#rhpick .df-key li small{display:block;margin-top:3px;font-size:13.5px;line-height:1.35;font-weight:400;color:#b9b6c4}
#rhpick .df-key input{width:100%;box-sizing:border-box;height:52px;padding:0 16px;border:0;border-radius:18px;background:rgba(255,255,255,.1);color:#fff;font:400 16px ${UI};outline-offset:-2px}#rhpick .df-key output{display:block;min-height:20px;margin:8px 2px 12px;font-size:14px;line-height:1.4;color:#ffb3bd}#rhpick .df-key .df-two .df-ok{background:#fff;color:#0c0a12}#rhpick .df-key button:disabled{opacity:.5}
#rhpick .df-learn h2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;padding-bottom:2px}#rhpick .df-lbar{display:flex;align-items:baseline;justify-content:space-between;font-size:15px;color:#c4c1cf;margin:2px 0 9px}#rhpick .df-lbar b{font-size:34px;line-height:1;font-weight:600;letter-spacing:-.045em;color:#fff;font-variant-numeric:tabular-nums}
#rhpick .df-lway{height:8px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden;margin-bottom:16px}#rhpick .df-lway i{display:block;height:100%;border-radius:4px;background:var(--c,#fff);transform:scaleX(var(--p,0));transform-origin:0 50%;transition:transform 1s linear}#rhpick .df-learn .df-two.one{grid-template-columns:1fr}
#rhpick .df-ask{visibility:hidden;pointer-events:none;transition:visibility 0s .3s}#rhpick.asking .df-ask{visibility:visible;pointer-events:auto;transition:none}
#rhpick .df-ask>*{opacity:0;transform:translateY(26px);transition:opacity .22s,transform .3s}#rhpick.asking .df-ask>*{opacity:1;transform:none;transition:opacity .4s,transform .6s cubic-bezier(.2,1.1,.3,1)}#rhpick.asking .df-ask p{transition-delay:.05s}#rhpick.asking .df-ask .df-two{transition-delay:.1s}
#rhpick .df-ask h2{margin:0;font-size:27px;line-height:1.15;font-weight:600;letter-spacing:-.035em;text-wrap:balance;overflow-wrap:anywhere}#rhpick .df-ask p{margin:9px auto 24px;font-size:15px;line-height:1.4;color:#c4c1cf;max-width:300px;text-wrap:balance}
:is(#rhpick,#rhend) .df-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
:is(#rhpick,#rhend) .df-two button{height:56px;border-radius:28px;background:rgba(255,255,255,.14);font-size:17px;font-weight:600;transition:scale .4s cubic-bezier(.3,1.4,.4,1)}:is(#rhpick,#rhend) .df-two button:active{scale:.96}#rhpick .df-two .df-red{background:#e5203c}
#rhend{position:fixed;inset:0;z-index:7;opacity:0;visibility:hidden;pointer-events:none;background:#07060c;transition:opacity .35s ease,visibility 0s .35s}#rhend.on{opacity:1;visibility:visible;pointer-events:auto;transition:none}
#rhend .df-photo{position:absolute;left:0;right:0;top:0;height:var(--ph);width:100%;display:block;overflow:hidden;transition:transform .55s ${EASE}}
#rhend .df-photo canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%}#rhend .df-photo .df-styled{opacity:0;transition:opacity .4s}#rhend .df-photo .df-styled{object-fit:contain}#rhend.wide .df-photo .df-styled{opacity:1}#rhend .df-photo .df-plain{transition:opacity .4s}#rhend.wide .df-photo .df-plain{opacity:0}
#rhend .df-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,6,12,.35),rgba(7,6,12,0) 22%,rgba(7,6,12,0) 40%,rgba(7,6,12,.82) 84%,#07060c);transition:opacity .4s}#rhend.wide .df-photo::after{opacity:0}
#rhend .df-intro{position:absolute;inset:0;display:none;overflow:hidden;z-index:1}#rhend.intro .df-intro{display:block}#rhend.intro :is(.df-photo,.df-card){visibility:hidden}
#rhend .df-intro>*{position:absolute;left:50%;top:46%}#rhend .df-wash{width:200vmax;height:200vmax;margin:-100vmax 0 0 -100vmax;background:radial-gradient(circle,var(--a) 0,var(--b) 17%,transparent 40%)}
#rhend .df-halo{width:120vw;height:120vw;margin:-60vw 0 0 -60vw;background:radial-gradient(circle,var(--l) 0,transparent 62%)}
#rhend .df-sleeve{--w:min(58vw,270px);width:var(--w);height:var(--w);margin:calc(var(--w)*-.4) 0 0 calc(var(--w)/-2)}#rhend .df-sleeve :is(canvas,i,b){position:absolute;inset:0;width:100%;height:100%;display:block}
#rhend .df-front{position:absolute;inset:0;border-radius:20px;overflow:hidden;box-shadow:0 26px 60px rgba(4,2,10,.5),0 -10px 26px rgba(4,2,10,.4)}#rhend .df-front::after{content:"";position:absolute;inset:0;border-radius:20px;box-shadow:inset 0 0 0 .75px rgba(255,255,255,.28)}#rhend .df-front b{background:linear-gradient(112deg,rgba(255,255,255,0) 40%,rgba(255,255,255,.34) 50%,rgba(255,255,255,0) 60%);transform:translateX(-100%)}
#rhend .df-disc{position:absolute;inset:3%;border-radius:50%}#rhend .df-disc i{border-radius:50%;background:linear-gradient(125deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.2) 46%,rgba(255,255,255,.02) 56%,rgba(255,255,255,0) 70%)}#rhend .df-sleeve .df-under{top:calc(100% + 8px);height:45.45%;border-radius:20px 20px 0 0}
#rhend .df-flash{z-index:2;position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#rhend .df-card{position:absolute;left:20px;right:20px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);max-width:440px;margin:0 auto;transition:transform .5s ${EASE},opacity .35s}#rhend.wide .df-card{transform:translateY(105%);opacity:0;pointer-events:none}
#rhend .df-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
#rhend .df-grade{font-size:min(23vh,170px);line-height:.74;font-weight:600;letter-spacing:-.07em;padding:0 14px 4px 0;margin-left:-6px;background:linear-gradient(170deg,#fff 30%,var(--g2,#fff));-webkit-background-clip:text;background-clip:text;color:transparent}
#rhend .df-score{display:flex;flex-direction:column;align-items:flex-end;text-align:right;min-width:0;text-shadow:0 1px 12px rgba(7,6,12,.6)}#rhend .df-score b{font-size:37px;line-height:1.05;font-weight:600;letter-spacing:-.045em;font-variant-numeric:tabular-nums}#rhend .df-score .df-of{font-size:14.5px;line-height:1.3;color:#d5d2dd;margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#rhend .df-tag{margin:0 0 7px;padding:5px 11px;border-radius:14px;background:#fff;color:#0c0a12;font-size:13.5px;line-height:1.35;font-weight:600;text-shadow:none}#rhend .df-tag[hidden]{display:none}
#rhend .rsay{margin:16px 0 13px;min-height:22px;font-size:16.5px;line-height:1.35;color:#fff;text-wrap:balance;opacity:0;transform:translateY(8px);transition:opacity .5s,transform .6s ${EASE}}#rhend .rsay.on{opacity:1;transform:none}
#rhend .df-hits{display:flex;gap:3px;height:8px}#rhend .df-hits i{border-radius:4px;flex:1 1 0;min-width:4px;transform-origin:0 50%}
#rhend .df-nums{display:flex;justify-content:space-between;gap:8px;margin:9px 0 14px;font-size:13.5px;color:#b9b6c4;white-space:nowrap}#rhend .df-nums b{font-weight:600;color:#fff;font-variant-numeric:tabular-nums;margin-right:4px}#rhend .df-nums i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px}
#rhend .df-bests{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-radius:20px;background:rgba(255,255,255,.1);padding:10px 0 11px;margin-bottom:12px;text-align:center;font-size:13.5px;color:#b9b6c4}#rhend .df-bests div+div{box-shadow:-.5px 0 rgba(255,255,255,.18)}#rhend .df-bests b{display:block;font-size:16px;font-weight:600;color:#fff;margin-top:1px;font-variant-numeric:tabular-nums}#rhend .df-bests .no b{color:#8d8a99;font-weight:400}#rhend .df-bests em{font-style:normal;color:#b9b6c4;font-weight:400;margin-left:5px}
#rhend .df-two{margin-top:10px}#rhend .df-two button{height:52px;font-size:16px}
@media(max-height:660px){#rhend .rsay{margin:11px 0 9px}#rhend .df-nums{margin:8px 0 10px}#rhend .df-grade{font-size:108px}#rhpick .df-cap{margin-bottom:11px}#rhpick .df-seg{margin-bottom:9px}#rhpick .df-cta,#rhend .df-cta{height:50px}}
`;

export function create(ctx) {
  const X = ctx.flow();   // the engine's own Cover Flow numbers: pos, vel, target, n, drag, cur
  let E = null, C = [], L = null, P = null, W = 390, H = 750, CS = 200, CY = 280, raf = 0, last = 0, pending = null, starting = false, shown = '', taught = false, dpr = 2;
  let kmode = false, kcur = 0;   // opened as Karaoke from the games menu: only your own songs, and the big button sings
  const level = () => Math.max(0, LV.findIndex(l => l[0] === ctx.diff())), A = () => ctx.avatar;
  const song = () => C[X.cur]?.s.song, S = singer({ db: ctx.db, voice: ctx.voice, avatar: ctx.avatar, unlock: ctx.unlock, quiet: ctx.quiet, music: ctx.music }), K = karaoke({ ...ctx, singer: S, plate: async (m, sub) => { await loadFont('bodo'); return plate({ ...wrap(m), face: 'bodo' }, sub); } }), bests = s => LV.map(l => ctx.best()[s.id + ':' + l[0]] || null);

  function mount() {
    if (E) return E; const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
    const g = document.createElement('div'); g.id = 'dfglow'; g.setAttribute('aria-hidden', 'true'); g.innerHTML = '<i></i><i></i>'; document.getElementById('stagedim').after(g);
    const n = ctx.ui(), r = n.pick, file = n.file, bin = '<path d="M4.5 7h15M9 7V4.800h6V7M6.500 7l.9 12.200h9.200L17.500 7"/>';
    r.innerHTML = `<div class="df-floor"></div><div class="df-dim"></div><div class="df-bar"><button class="df-c" data-x aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><p>Dance Floor</p><button class="df-c df-bin" aria-label="Remove this song"><svg viewBox="0 0 24 24" aria-hidden="true">${bin}</svg></button></div>
<div class="df-pool" aria-hidden="true"></div><div class="df-ring" aria-hidden="true"><svg viewBox="0 0 56 56"><circle class="o" cx="28" cy="28" r="26"/><g stroke-width="1.8"><path d="M20.500 25l.9 12.500h13.200L35.500 25"/><path class="lid" d="M18.500 24.500h19M24.500 24.500v-2.500h7v2.500"/></g></svg></div>
<div class="df-flow" tabindex="0" role="listbox" aria-label="Songs"></div>
<section class="df-info" data-m="none"><div class="df-hero"><span class="df-gr"></span><span class="df-num" role="img"></span><span class="df-word"></span></div><p class="df-cap" aria-live="polite">&nbsp;</p><div class="df-seg"><i></i>${LV.map(l => `<button data-lv="${l[0]}">${l[1]}</button>`).join('')}</div><div class="df-go"><button class="df-cta" data-go>Dance</button><button class="df-mic" data-sing hidden><svg viewBox="0 0 24 24" aria-hidden="true"><g class="m"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></g></svg><span>Sing</span></button></div></section>
<section class="df-ask" role="dialog" aria-label="Remove a song"><h2></h2><p></p><div class="df-two"><button data-keep>Keep it</button><button class="df-red" data-drop>Remove</button></div></section><canvas class="df-fx" aria-hidden="true"></canvas>
<div class="df-key" role="dialog" aria-label="Teach her your songs"><form novalidate><h2>Teach her your songs</h2><p>She practises on a free GitHub machine, in a private place only you can open. You set this up once.</p><ol><li><a href="${REPO_URL}" target="_blank" rel="noopener">1. Make the private place<small>Everything is filled in. Tap Create repository.</small></a></li><li><a href="${KEY_URL}" target="_blank" rel="noopener">2. Make the key<small>Choose Only select repositories, then companion-songs. Generate it and copy it.</small></a></li></ol><input type="password" placeholder="3. Paste the key here" aria-label="GitHub key" autocomplete="off" autocapitalize="none" spellcheck="false"><output role="status"></output><div class="df-two"><button type="button" data-nokey>Not now</button><button class="df-ok">Save</button></div></form></div>
<div class="df-key df-learn" role="dialog" aria-label="She is learning this song"><form novalidate><h2></h2><p></p><div class="df-lbar"><b></b><span></span></div><div class="df-lway"><i></i></div><div class="df-two"><button type="button" data-hook>Hear the hook</button><button type="button" class="df-ok" data-later>Okay</button></div></form></div>`;
    r.append(file);
    n.end.innerHTML = `<div class="df-intro" aria-hidden="true"><div class="df-wash"></div><div class="df-halo"></div><div class="df-sleeve"><canvas class="df-under"></canvas><div class="df-disc"><canvas></canvas><i></i></div><div class="df-front"><canvas></canvas><b></b></div></div></div><button class="df-photo" aria-label="See the whole photo"><canvas class="df-plain"></canvas><canvas class="df-styled"></canvas></button><div class="df-flash"></div><div class="df-card"><div class="df-head"><div class="df-grade"></div><div class="df-score"><span class="df-tag"></span><b>0</b><span class="df-of"></span></div></div><p class="rsay"></p><div class="df-hits"></div><div class="df-nums"></div><div class="df-bests"></div><button class="df-cta" data-a="again">Dance again</button><div class="df-two"><button data-a="songs">Songs</button><button data-a="done">Done</button></div></div>`;
    E = { root: r, end: n.end, file, glow: g, fl: $(r, '.df-flow'), info: $(r, '.df-info'), dim: $(r, '.df-dim'), pool: $(r, '.df-pool'), ring: $(r, '.df-ring'), bin: $(r, '.df-bin'), ask: $(r, '.df-ask'), fx: $(r, '.df-fx'), mic: $(r, '.df-mic'), key: $(r, '.df-key'), learn: $(r, '.df-learn') };
    wire(); S.on(() => { shown = ''; marks(); info(); }, (uid, why) => ctx.toast(why, 5000)); return E;
  }

  /* ---------- one cover ---------- */
  function wrap(m) {   // what a song looks like
    const f = FACE[m.p] || FACE.halftone; return { id: m.id, title: m.title, song: m, mine: !!m.user, c: m.cpal, base: m.base, p: m.p, bpm: +m.bpm || 0, top: [m.user ? `${m.bpm} BPM` : `${m.vibe}, ${m.bpm} BPM`, ctx.mmss(m.dur)], face: f[m.user ? ctx.hash(m.title) % 2 : 0] };
  }
  const ADD = { id: '+', title: 'Add your music', add: true, c: ['#6d6886', '#47435e', '#ffffff'], base: '#211e2c', p: 'record', top: ['', ''], face: 'add' };
  function paint(cv, s, words = true, px = CS) {
    const Q = cv.width = cv.height = Math.round(Math.min(760, px * Math.min(dpr, 2.6))), x = cv.getContext('2d'); if (!x) return cv; const r = ctx.rnd(ctx.hash(s.id) * 977 + 13);
    let g = x.createLinearGradient(0, 0, 0, Q); g.addColorStop(0, s.base); g.addColorStop(1, '#09060f'); x.fillStyle = g; x.fillRect(0, 0, Q, Q);
    g = x.createRadialGradient(Q * .7, Q * .1, 0, Q * .7, Q * .1, Q * .9); g.addColorStop(0, s.c[0] + '66'); g.addColorStop(1, s.c[0] + '00'); x.fillStyle = g; x.fillRect(0, 0, Q, Q);
    if (s.p === 'record') record(x, Q); else { x.save(); ctx.pat[s.p](x, Q, s.c, r); x.restore(); } if (words) { lettering(x, Q, s); if (s.ready) ribbon(x, Q, s.c[2]); } return cv;
  }
  function mirror(to, from) {   // the reflection is its own small picture, so it can stay on the floor
    const w = to.width = 264, h = to.height = 120, x = to.getContext('2d'); if (!x) return; x.save(); x.translate(0, w); x.scale(1, -1); x.drawImage(from, 0, 0, w, w); x.restore();
    x.globalCompositeOperation = 'destination-in'; const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,.36)'); g.addColorStop(.5, 'rgba(0,0,0,.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  }
  function make(s) {
    const e = document.createElement('div'), r = document.createElement('div'); e.className = 'df-cv'; r.className = 'df-rf'; e.setAttribute('role', 'option'); e.setAttribute('aria-label', s.title);
    e.innerHTML = `<canvas class="a" width="1" height="1"></canvas>${s.add ? '<svg class="df-plus" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 9v22M9 20h22"/></svg>' : ''}<canvas class="df-bk" width="1" height="1"></canvas><div class="df-sh"></div><u></u>`; r.innerHTML = '<canvas width="1" height="1"></canvas>';
    return { s, e, r, a: $(e, '.a'), sh: $(e, '.df-sh'), u: $(e, 'u'), off: 0, v: 0, hold: 0, sc: 1, scv: 0, press: 1, spin: 0, back: false, drawn: false };
  }
  // V6.13.10: a sleeve is out of the picture until place() has given it its spot in 3D; nothing else may show one
  const tuck = c => { c.hid = true; c.e.style.display = c.r.style.display = 'none'; };
  const draw = c => { paint(c.a, c.s); mirror(c.r.firstChild, c.a); c.drawn = true; c.look = lookOf(c.s); }, lookOf = s => [s.id, s.title, s.face, s.p, s.c.join(), s.top.join(), !!s.ready].join('|');
  const free = c => { for (const q of [c.a, c.r.firstChild, $(c.e, '.df-bk')]) q.width = q.height = 1; c.drawn = false; };
  const put = (c, i) => { tuck(c); C.splice(i, 0, c); E.fl.append(c.r, c.e); X.n = C.length; };
  // only the covers near the middle are kept painted (a phone has little memory for pictures); a new one at most every frame.
  // V6.15.1: they stay painted when the shelf closes, and are painted ahead while the app is quiet, so the shelf opens at once
  function tend() { let got = null, d = 9; C.forEach((c, i) => { const o = Math.abs(i - X.pos); if (!c.drawn && o < 8 && o < d) { d = o; got = c; } else if (c.drawn && o > 11 && !c.busy) free(c); }); if (got) { draw(got); still = false; } }

  /* ---------- light: her spotlight stays; the lamps, her rim light and a thin wash take the song's colour ---------- */
  let tint = null, washed = '', side = 0;
  function light(dt) {
    const a = clamp(X.pos, 0, C.length - 1), i = Math.floor(a), f = a - i, p = C[i]?.s.c, q = (C[i + 1] || C[i])?.s.c, av = A(), S = av.stageCol, U = av.stageFx?.userData; if (!p) return;
    const near = C[clamp(Math.round(X.pos), 0, C.length - 1)].s.c, key = near.join(); if (key !== washed) { washed = key; const l = E.glow.children; side = 1 - side; l[side].style.background = `radial-gradient(95% 46% at 50% 38%,${near[0]}3a,${near[0]}00 74%),radial-gradient(90% 56% at 50% 0%,${near[1]}2e,${near[1]}00 76%)`; l[side].classList.add('on'); l[1 - side].classList.remove('on'); }
    if (!S || !U || !av.stage?.on || av.stageStyle === 'keyart') return; const Col = S.A.constructor; tint ||= { a: new Col(), b: new Col(), t: new Col(), w: new Col(1, 1, 1) };
    tint.a.set(p[0]).lerp(tint.t.set(q[0]), f); tint.b.set(p[1]).lerp(tint.t.set(q[1]), f); const k = 1 - Math.exp(-6 * dt); S.A.lerp(tint.a, k); S.B.lerp(tint.b, k);
    const lamp = (l, c, m) => { const u = l.userData.m.material.uniforms; u.halo.value.copy(c); if (m) u.core.value.copy(c).lerp(tint.w, m); };
    lamp(U.left, S.A, .5); lamp(U.right, S.B, .5); U.top.userData.m.material.uniforms.halo.value.copy(S.A).lerp(tint.w, .35); U.bg.material.uniforms.a.value.copy(S.A); U.bg.material.uniforms.b.value.copy(S.B); U.pool.material.color.copy(S.A).lerp(tint.w, .6);
    const B = av.heroBase, e = av.stageE || 0; if (B && av.heroK1 && !(e > 0 && e < 1)) { av.heroK1.color.set(0xc9dcff).lerp(av.rimBase || tint.w, .3).lerp(S.A, e * .5); av.heroK2.color.set(0xffd7b8).lerp(av.key.color, .25).lerp(S.B, e * .45); }
  }

  /* ---------- where everything stands ---------- */
  // The shelf builds itself: the covers sweep in from the right, fast and then slower, one just after the other. Those that
  // belong on the left swing open as they pass the middle; the chosen one lands last with a small breath.
  // V6.15.1: it starts as soon as the sleeves are painted. It used to wait for her to run smoothly first (up to 1.5 s); now the
  // phone's compositor plays the movement (see `fly`), so it doesn't matter how busy she keeps the page.
  let build = 0, away = 0, seen = 0;   // seen: when the shelf began to fade in. The sweep waits for that, or half of it would pass unseen
  // build: seconds since the sweep began (0 = waiting for the pictures, -1 = standing); away: 0..1, a song was chosen
  const LAG = .1, SWEEP = 1.35, order = i => { const from = Math.max(0, Math.round(X.pos) - 6), k = i - from, mid = Math.round(X.pos) - from; return k < mid ? k : k === mid ? mid + .8 : mid + .3 + (k - mid) * .8; };
  const arrived = i => build < 0 ? 1 : build === 0 ? 0 : (u => u >= 1 ? 1 : (1 - 2 ** (-9 * u)) / (1 - 2 ** -9))(clamp((build - order(i) * LAG) / SWEEP));
  function building(dt, tell) {
    if (build < 0) return; const near = C.filter((c, i) => Math.abs(i - X.pos) < 7); if (build === 0 && near.some(c => !c.drawn && !c.busy)) return;
    if (build === 0) { if (performance.now() - seen < 350) return; if (calm()) { build = -1; E.root.classList.remove('arriving'); return; } }
    const was = build, last = order(Math.round(X.pos)) * LAG; build += Math.max(dt, .001); if (was < last + .75 && build >= last + .75) { const c = C[Math.round(X.pos)]; if (c) c.scv = .75; tell('land'); }
    if (was <= last + .5 && build > last + .5) tell('arrived'); if (build > (near.length + 1) * LAG + SWEEP) build = -1;
  }
  // V6.13.11: the depth is part of every sleeve's own transform. As `perspective` on the shelf around them, Safari could put it
  // in late: the whole sweep ran flat and then snapped into 3D. Same picture: a sleeve's middle is the shelf's middle, and
  // the reflections (`fall` lower) look from that same point.
  const DEEP = 'perspective(900px)';
  // V6.15.2: which sleeve is in front is part of the movement too. As a z-index only the page could change it, so it came late
  // when she kept the page busy, and one sleeve lay over another for a moment. Now every sleeve carries its place in the pile
  // as real depth, squeezed flat (so two sleeves never cut through each other); it changes nothing about where it is drawn.
  const pile = v => `translateZ(${v.toFixed(3)}px) scaleZ(.0001) `;
  // where one sleeve and its reflection are right now, as plain values
  const shape = () => { const k = CS / 200, fall = 6 + CS * .72725; return { k, look: `translateY(${(-fall).toFixed(2)}px) ${DEEP} translateY(${fall.toFixed(2)}px)` }; };
  function pose(c, i, { k, look }) {
    const come = arrived(i), late = 1 - come, o = i - X.pos + c.off + late * 3.2, m = L?.c === c ? L : null; if (come === 0 || Math.abs(i - X.pos + c.off) > 6.6) return null;
    const a = clamp(o, -1, 1), far = o - a, dark = L && !m ? L.dim * .8 : 0, x = (a * 112 + far * 38) * k + (m?.x || 0) + late * W * .85 + (away && Math.abs(i - X.pos) > .5 ? Math.sign(i - X.pos) * away * away * W * .8 : 0), z = -Math.abs(a) * 150 - Math.abs(far) * 14 - late * 130, y = m?.y || 0, s = (m?.s ?? 1) * c.sc, ry = -a * 64 + (m?.rot || 0) + c.spin - late * 22, up = (m ? 200 : 100 - Math.abs(o) * 10) + i * .002;
    return { m, y, ry, zi: m ? 200 : 100 - Math.round(Math.abs(o) * 10), op: m?.op ?? 1, shade: (1 - (1 - Math.min(.5, Math.abs(o) * .32)) * (1 - dark)).toFixed(3),
      t: `${pile(up)}${DEEP} translate3d(${x.toFixed(3)}px,${(-y).toFixed(3)}px,${(z + (m ? 70 * clamp(y / 60) : 0)).toFixed(3)}px) rotateX(${(m?.rx || 0).toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateZ(${(m?.tilt || 0).toFixed(3)}deg) scale(${s.toFixed(4)})`,
      // the floor stays the floor: when a cover goes up, its mirror image sinks away underneath and fades
      rt: `${pile(up - 1)}${look} translate3d(${x.toFixed(3)}px,${(y * .9).toFixed(3)}px,${z.toFixed(3)}px) rotateY(${ry.toFixed(3)}deg) rotateZ(${(-(m?.tilt || 0)).toFixed(3)}deg) scale(${s.toFixed(4)})`, ro: m ? (clamp(1 - y / (CS * .42)) * (m.op ?? 1)).toFixed(3) : ((1 - dark) * come * (1 - away)).toFixed(3) };
  }
  const visible = (c, on) => { if (c.hid === !on) return; c.hid = !on; c.e.style.display = c.r.style.display = on ? '' : 'none'; };
  function wear(c, q) {
    c.e.style.transform = q.t; c.e.style.zIndex = q.zi; c.e.style.opacity = q.op; c.u.style.opacity = q.shade; c.r.style.transform = q.rt; c.r.style.zIndex = q.zi - 1; c.r.style.opacity = q.ro;
    const back = Math.cos(q.ry * Math.PI / 180) < 0; if (back !== c.back) { c.back = back; if (back && $(c.e, '.df-bk').width < 2) paint($(c.e, '.df-bk'), c.s, false); c.e.classList.toggle('turned', back); }
    const m = q.m; if (m) { c.sh.style.opacity = clamp(q.y / 90).toFixed(2); c.sh.style.backgroundPosition = `${(50 - m.rot * 1.6 - m.tilt * 5 - m.rx * 2).toFixed(1)}% 0`; }
  }
  function place() {
    const S = shape(); C.forEach((c, i) => { const q = c.a.width < 2 ? null : pose(c, i, S); visible(c, !!q); if (q) wear(c, q); });
    E.dim.style.opacity = L ? (L.dim * .74).toFixed(3) : 0;
    if (L) { const y = L.y, q = L.asked ? 0 : clamp((y - 34) / 34); E.pool.style.opacity = (clamp(y / 50) * .9 * (L.op ?? 1) * (L.gone ? clamp(L.s) : 1)).toFixed(3); E.pool.style.transform = `translateX(${L.x.toFixed(1)}px) scaleX(${(1.05 - clamp(y / 260) * .4).toFixed(3)})`; E.ring.style.opacity = q; E.ring.style.transform = `translateY(${(-y / 2).toFixed(1)}px) scale(${(.6 + .4 * q).toFixed(3)})`; E.ring.style.setProperty('--k', L.k); } else E.pool.style.opacity = E.ring.style.opacity = 0;
  }
  function chosen() { const c = clamp(Math.round(X.pos), 0, C.length - 1); if (c !== X.cur) { X.cur = c; if (kmode) { kcur = c; K.carry(true, C[c].s.c[0]); } else ctx.cur(c); S.stop(); info(); } }

  // one step of everything that moves by itself; true while something still does
  function move(dt, tell) {
    building(dt, tell); if (starting) away = Math.min(1, away + dt / .3); let going = build >= 0 || starting || X.drag;
    if (!X.drag && !L) { X.vel += (-90 * (X.pos - X.target) - 18 * X.vel) * dt; X.pos += X.vel * dt; if (Math.abs(X.pos - X.target) < 1e-4 && Math.abs(X.vel) < 1e-3) { X.pos = X.target; X.vel = 0; } else going = true; }
    for (const c of C) {
      for (let n = 0; n < 3; n++) { const h = dt / 3; if (c.hold > 0) c.hold -= h; else if (c.off || c.v) { c.v += (-150 * c.off - 14.5 * c.v) * h; c.off += c.v * h; if (Math.abs(c.off) < 5e-4 && Math.abs(c.v) < 5e-3) c.off = c.v = 0; } if (c.scv || c.sc !== c.press) { c.scv += (-420 * (c.sc - c.press) - 24 * c.scv) * h; c.sc += c.scv * h; if (Math.abs(c.sc - c.press) < 2e-4 && Math.abs(c.scv) < 2e-3) { c.sc = c.press; c.scv = 0; } } }
      if (c.spin) { c.spin *= Math.exp(-7 * dt); if (Math.abs(c.spin) < .2) c.spin = 0; } if (c.off || c.v || c.hold > 0 || c.scv || c.spin) going = true;
    }
    return going;
  }
  // V6.15.1: a movement nobody is holding (the sweep, the shelf rolling to a stop) is worked out once, ahead, with the very same
  // steps, and handed to the phone's compositor as a finished animation. It then runs at the screen's full rate even while the page
  // is busy with her. The page only follows along; touching the shelf takes over from exactly where it is.
  const KEYS = ['off', 'v', 'hold', 'sc', 'scv', 'spin'], keep = () => ({ pos: X.pos, vel: X.vel, build, c: C.map(c => KEYS.map(k => c[k])) }), put_ = q => { X.pos = q.pos; X.vel = q.vel; build = q.build; q.c.forEach((v, i) => C[i] && KEYS.forEach((k, j) => { C[i][k] = v[j]; })); };
  let F = null; const STEP = 1 / 60, EVERY = 1;
  function fly() {
    if (F || L || P || starting || pending || calm() || C.some(c => c.spin || c.busy) || !E.fl.animate) return false;
    const S = shape(), from = keep(), states = [], events = [], rows = C.map(() => []); let going = true, n = 0;
    for (; going && n < 240; n++) { if (n % EVERY === 0) { states.push(keep()); C.forEach((c, i) => rows[i].push(c.a.width < 2 ? null : pose(c, i, S))); } going = move(STEP, e => events.push([n * STEP, e])); }
    states.push(keep()); C.forEach((c, i) => rows[i].push(c.a.width < 2 ? null : pose(c, i, S))); const T = (states.length - 1) * STEP * EVERY * 1000; put_(from); if (states.length < 4) return false;
    const how = { duration: T, easing: 'linear' }, anims = [];
    C.forEach((c, i) => {
      const q = rows[i], some = q.some(Boolean); visible(c, some); if (!some) return; let next = null; for (let j = q.length - 1; j >= 0; j--) if (q[j]) next = q[j]; else q[j] = next ? { ...next, gone: true } : null; let was = next; for (let j = 0; j < q.length; j++) if (q[j]) was = q[j]; else q[j] = { ...was, gone: true };
      wear(c, q.at(-1).gone ? { ...q.at(-1), op: 0, ro: 0 } : q.at(-1)); const line = (el, f) => { const k = q.map(f), a = k[0], same = k.every(x => Object.keys(a).every(z => x[z] === a[z])); if (!same) anims.push(el.animate(k, how)); };
      line(c.e, x => ({ transform: x.t })); if (q.some(x => x.gone)) line(c.e, x => ({ opacity: x.gone ? 0 : 1 })); line(c.u, x => ({ opacity: x.shade })); line(c.r, x => ({ transform: x.rt })); line(c.r, x => ({ opacity: x.gone ? 0 : x.ro }));
    });
    F = { t: performance.now(), T, states, events, rows, anims }; E.dim.style.opacity = E.pool.style.opacity = E.ring.style.opacity = 0; return true;
  }
  const said = e => { if (e === 'land') buzz(6); if (e === 'arrived') E.root.classList.remove('arriving'); };
  function follow(now) {   // the page catches up with what is on screen
    const at = F.anims[0]?.startTime ?? F.t, u = Math.min(F.T, Math.max(0, now - at)), j = Math.min(F.states.length - 1, Math.round(u / (STEP * EVERY * 1000))); F.at = u; put_(F.states[j]); while (F.events.length && F.events[0][0] * 1000 <= u) said(F.events.shift()[1]);
    if (u >= F.T) land();
  }
  function land() { if (!F) return; const f = F; F = null; for (const e of f.events) if (e[0] * 1000 <= f.at) said(e[1]); f.anims.forEach(a => { try { a.cancel(); } catch { } }); place(); }
  const take = () => { if (F) { follow(performance.now()); land(); } };   // a finger, a removed song: from here on by hand

  // While a finger moves the shelf, the covers have to keep up with the finger. Only on a phone that can't do both at once (under
  // 45 pictures a second) she lets up to two pictures go by; the covers get that time
  let slim = 0, skip = 0, pace = .016; const ease = on => { const av = A(); if (!av) return; if (on && !slim && av.paused) return; if (on) { slim = 1; skip = pace > .022 && skip < 2 ? skip + 1 : 0; av.paused = skip > 0; } else if (slim) { slim = skip = 0; av.paused = false; } };
  let still = false;
  function tick(now) {
    if (!E.root.classList.contains('on')) { raf = 0; ease(false); if (F) land(); return; } raf = requestAnimationFrame(tick); const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; pace += (dt - pace) * .15; tend(); ease(X.drag);
    if (F) follow(now); else { const going = move(dt, said) || !!L; if (L) L.step?.(dt); if (going && !X.drag && build !== 0 && fly()) { still = false; } else if (going || !still) { place(); still = !going && !C.some(c => !c.drawn && !c.busy); } }
    chosen(); light(dt); sparks(dt);
  }

  /* ---------- the last moment of a removed cover ---------- */
  let bits = [], lit = false;
  function burst(x, y, c) {
    if (calm()) return; E.fx.width = W * 2; E.fx.height = H * 2; bits = [{ k: 'ring', x, y, t: 0, d: .55, c: c[2] }, { k: 'star', x, y, t: 0, d: .5, c: '#fff', r: 44, a: 0, w: 3 }];
    for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283 + Math.random() * .3, v = 90 + Math.random() * 210; bits.push({ k: i % 3 ? 'dot' : 'star', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, t: 0, d: .6 + Math.random() * .5, c: i % 4 ? c[i % 3] : '#fff', r: i % 3 ? 2.2 + Math.random() * 2.4 : 7 + Math.random() * 5, a: Math.random() * 3, w: (Math.random() - .5) * 9 }); }
  }
  function sparks(dt) {
    if (!bits.length) { if (lit) { E.fx.width = E.fx.height = 1; lit = false; } return; } lit = true; const x = E.fx.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, W, H); bits = bits.filter(b => (b.t += dt) < b.d);
    for (const b of bits) {
      const u = b.t / b.d; if (b.vx !== undefined) { const f = Math.exp(-3.2 * dt); b.vx *= f; b.vy = b.vy * f + 190 * dt; b.x += b.vx * dt; b.y += b.vy * dt; } b.a = (b.a || 0) + (b.w || 0) * dt; x.save(); x.translate(b.x, b.y); x.globalAlpha = b.k === 'ring' ? (1 - u) * .8 : 1 - u * u; x.fillStyle = x.strokeStyle = b.c; x.beginPath();
      if (b.k === 'ring') { x.lineWidth = 3 * (1 - u) + .4; x.arc(0, 0, 8 + 74 * (1 - (1 - u) ** 3), 0, 7); x.stroke(); } else { x.rotate(b.a); const r = Math.max(.1, b.vx === undefined ? b.r * Math.sin(Math.PI * Math.min(1, u * 1.1 + .12)) : b.r * (1 - u)); if (b.k === 'star') for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .2 : r; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } else x.arc(0, 0, r, 0, 7); x.fill(); } x.restore();
    }
  }

  /* ---------- under the covers ---------- */
  function digits(n) {   // each figure rolls to its new value
    const box = $(E.info, '.df-num'), str = nf(n); if (box.dataset.len !== String(str.length)) { box.dataset.len = str.length; box.innerHTML = [...str].map(c => /\d/.test(c) ? `<span><b>${[...'0123456789'].map(d => `<em>${d}</em>`).join('')}</b></span>` : `<i>${c}</i>`).join(''); box.offsetWidth; }
    const d = str.replace(/\D/g, ''); box.querySelectorAll('b').forEach((b, i) => { b.style.transitionDelay = i * 35 + 'ms'; b.style.transform = `translateY(${-d[i] * 10}%)`; }); box.setAttribute('aria-label', str);
  }
  function info() {
    const c = C[X.cur]; if (!c) return; const s = c.s, lv = level(), b = s.add || c.busy || kmode ? null : bests(s)[lv], own = ctx.count(), key = [kmode, S.state(s.song).s, s.id, c.busy, c.step, lv, b?.s, b?.g, own].join('|'); if (key === shown) return; const was = E.info.dataset.m, mode = s.add ? 'add' : c.busy ? 'busy' : b ? 'score' : 'none'; shown = key; E.info.dataset.m = mode;
    if (mode === 'score') { const g = $(E.info, '.df-gr'); g.textContent = b.g; g.style.setProperty('--g', s.c[0]); digits(b.s); } else $(E.info, '.df-word').textContent = mode === 'add' ? `${own} of 30` : mode === 'busy' ? 'Listening' : 'No score yet';
    const cap = $(E.info, '.df-cap'); cap.textContent = mode === 'add' ? 'Your songs stay on this phone' : mode === 'busy' ? (c.step && c.step !== 'Listening' ? c.step : 'Hearing your song once') : mode === 'score' ? `Your best on ${LV[lv][1]}` : `Set your first on ${LV[lv][1]}`;
    if (!calm()) (was === mode && mode === 'score' ? [cap] : [$(E.info, '.df-hero'), cap]).forEach((e, i) => e.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 45, fill: 'backwards', easing: EASE }));
    E.info.querySelectorAll('.df-seg button').forEach((q, i) => q.setAttribute('aria-pressed', i === lv)); $(E.info, '.df-seg i').style.transform = `translateX(${lv * 100}%)`; const go = $(E.info, '[data-go]'); go.textContent = s.add ? 'Choose a song' : 'Dance'; go.disabled = !!c.busy;
    const q = mic(c); if (kmode) return kinfo(c, q, go, cap); if (q.s === 'learning') cap.textContent = learning(q); else if (q.note) cap.textContent = q.note;
    const on = !!s.mine && !c.busy; E.bin.classList.toggle('on', on); E.bin.tabIndex = on ? 0 : -1; if (on && !taught && !calm()) { taught = true; setTimeout(nudge, 520); }
  }
  // the same shelf as Karaoke: what she knows, and one button
  function kinfo(c, q, go, cap) {
    const s = c.s, word = $(E.info, '.df-word'), on = !!s.mine && !c.busy, live = q.p !== undefined && q.s !== 'singing' && q.s !== 'opening'; E.mic.hidden = true; E.bin.classList.toggle('on', on); E.bin.tabIndex = on ? 0 : -1;
    if (s.add) { if (C.length === 1) { word.textContent = 'Add your first song'; cap.textContent = 'She learns to sing it with you'; } else cap.textContent = 'The same songs as on the Dance Floor'; return; } if (c.busy) return;
    const T = { new: q.hook ? ['She only knows the hook', 'Teach her the rest, then sing it together', 'Teach her the whole song'] : ['She doesn\'t know this song yet', 'She needs about 15 minutes to learn it', 'Teach her this song'], silent: ['Nobody sings in this one', 'Pick a song with a singer', 'Sing'], learning: [`${Math.round((q.p || 0) * 100)}% learned`, learning(q), 'See how far she is'], ready: ['Ready to sing', 'Take turns, then sing together', 'Sing'], singing: ['The hook', 'Tap to stop', 'Stop'], opening: ['The hook', 'One moment', 'Stop'] }[live ? 'learning' : q.s] || ['', '', 'Sing'];
    word.textContent = T[0]; cap.textContent = T[1]; go.textContent = T[2]; go.disabled = q.s === 'silent';
  }
  // Songs she can sing wear a ribbon across the corner. It is part of the picture, so it goes wherever the cover goes.
  function mark(c) {
    const q = c.s.add || c.busy || !c.s.mine ? null : S.state(c.s.song), on = !!q && ['ready', 'singing', 'opening'].includes(q.s) && !q.hook; if (on === !!c.s.ready) return;
    c.s.ready = on; c.drawn = false; c.e.setAttribute('aria-label', c.s.title + (on ? ', ready to sing' : '')); if (on && !calm() && c.told) c.scv = 1.2; c.told = true;
  }
  const marks = () => C.forEach(mark);
  // the Sing button: Sing, how far she is with learning it, or Stop
  const MIC = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>', HALT = '<rect x="7" y="7" width="10" height="10" rx="2"/>';
  let sung = '';
  function mic(c) {
    const q = c.busy || c.s.add ? { s: 'none' } : S.state(c.s.song), b = E.mic, on = q.s === 'singing' || q.s === 'opening'; b.hidden = q.s === 'none'; b.dataset.s = q.s; b.style.setProperty('--c', c.s.c[2]); b.style.setProperty('--p', q.p || 0);
    const word = on ? 'Stop' : q.s === 'learning' || q.hook && q.p !== undefined ? 'Learning' : 'Sing'; b.classList.toggle('more', !!q.hook && q.p !== undefined && !on); if ($(b, 'span').textContent !== word) $(b, 'span').textContent = word; const pic = on ? 'halt' : 'mic'; if (b.dataset.i !== pic) { b.dataset.i = pic; $(b, 'g').innerHTML = on ? HALT : MIC; }
    b.setAttribute('aria-label', on ? 'Stop singing' : q.s === 'learning' ? `She is learning this song. ${q.text}` : `Let her sing ${c.s.title}`); sung = q.s; return q;
  }
  const micTick = () => { if (E?.root.classList.contains('on')) marks(); const c = C[X.cur]; if (E?.root.classList.contains('on') && c && (sung === 'learning' || sung === 'singing' || E.mic.classList.contains('more'))) { const q = mic(c); if (q.s === 'learning' || q.note) $(E.info, '.df-cap').textContent = q.note || learning(q); if (kmode) kinfo(c, q, $(E.info, '[data-go]'), $(E.info, '.df-cap')); } if (E?.learn.classList.contains('on')) learnSheet(); };
  const learning = q => q.near ? `${q.text}. Keep the app open` : q.text;
  function keySheet(on) { E.key.classList.toggle('on', on); if (!on) { $(E.key, 'input').value = ''; $(E.key, 'output').textContent = ''; document.activeElement?.blur?.(); } }
  // while she learns: how far she is, and that you don't have to wait here
  let told = null;
  function learnSheet(show) {
    const f = E.learn; if (show !== undefined) { told = show ? song() : null; f.classList.toggle('on', !!show); if (show) f.style.setProperty('--c', C[X.cur].s.c[2]); } if (!told) return; const q = S.state(told), n = (document.querySelector('#cname')?.textContent || '').trim() || 'She', done = q.s === 'ready' && q.p === undefined && !q.hook, live = q.p !== undefined; if (!live && !done) { if (q.s !== 'singing' && q.s !== 'opening') learnSheet(false); return; }
    $(f, 'h2').textContent = done ? `${n} knows ${told.title}` : `${n} is learning ${told.title}`; $(f, 'p').textContent = done ? 'Your duet is ready.' : q.near ? 'The song is on its way to her practice room. Keep the app open until it is there.' : 'This takes about 15 minutes. You can close the app and come back later, she keeps practising.';
    $(f, '.df-lbar b').textContent = Math.round((done ? 1 : q.p) * 100) + '%'; $(f, '.df-lbar span').textContent = done ? 'Ready' : q.text; $(f, '.df-lway i').style.setProperty('--p', done ? 1 : q.p); $(f, '[data-hook]').hidden = !q.hook; $(f, '[data-hook]').style.display = q.hook ? '' : 'none'; $(f, '.df-two').classList.toggle('one', !q.hook); $(f, '[data-later]').textContent = done ? 'Sing it now' : 'Okay'; f.dataset.done = done ? 1 : '';
  }
  function sing() {   // the duet: this shelf steps aside and comes back afterwards
    const c = C[X.cur], zoom = mine; if (!c || c.busy || c.s.add) return; learnSheet(false); S.stop(); E.root.classList.remove('on'); E.glow.classList.remove('on'); document.body.classList.add('dancepick');
    K.open(c.s.song, c.s.c, () => { A().setFraming('full'); open(); mine = zoom; });
  }
  function singIt() { const s = song(); if (!s || L || P || starting || E.root.classList.contains('arriving')) return; const say = S.tap({ ...s, groove: { name: 'arms_hiphop', speed: tempo(s.bpm) } }); if (say === 'connect') keySheet(true); else if (say === 'learning') learnSheet(true); else if (say === 'karaoke') sing(); else if (say) ctx.toast(say, 5000); }
  const tempo = bpm => { let v = bpm / 86; while (v > 1.45) v /= 2; while (v < .7) v *= 2; return clamp(v, .85, 1.2); };
  // the first time you land on a song of yours it hops a little: it can be lifted
  function nudge() { const c = C[X.cur]; if (L || P || X.drag || starting || build >= 0 || !c?.s.mine || c.busy || !E.root.classList.contains('on')) return; const me = grab(c); let t = 0; me.step = dt => { t += dt / .62; me.y = 20 * Math.sin(Math.PI * Math.min(1, t)) ** 1.4; me.rx = me.y * .35; if (t >= 1) L = null; }; }
  function layout() {
    if (!E) return; take(); still = false; W = innerWidth; H = E.root.clientHeight || innerHeight; dpr = devicePixelRatio || 1; const top = E.info.offsetTop || H - 250, gap = Math.min(62, H * .08), was = CS; CS = Math.round(.9 * clamp(Math.min(W * .58, top - gap - H * .385), 130, 260)); CY = Math.round(top - gap - CS);
    for (const [k, v] of [['--cs', CS], ['--cy', CY]]) E.root.style.setProperty(k, v + 'px'); E.end.style.setProperty('--ph', Math.round(Math.min(H * .72, W * 1.36)) + 'px'); if (Math.abs(was - CS) > 24) C.forEach(c => { if (!c.busy) c.drawn = false; });
  }

  /* ---------- touch ---------- */
  const armAt = () => Math.max(165, H * .26), band = r => { const d = H * .5; return d * (1 - 1 / (r * .8 / d + 1)); };
  const grab = c => (take(), still = false, L = { c, x: 0, y: 0, s: 1, tilt: 0, rot: 0, rx: 0, dim: 0, k: 0 }), hide = on => E.root.classList.toggle('lifting', on);
  function wire() {
    const fl = E.fl;
    fl.addEventListener('pointerdown', e => { if (L || P || starting) return; take(); still = false; const el = e.target.closest('.df-cv'); P = { id: e.pointerId, x: e.clientX, y: e.clientY, p: X.pos, lx: e.clientX, ly: e.clientY, t: performance.now(), v: 0, vy: 0, mode: '', c: C.find(c => c.e === el) }; if (P.c) P.c.press = .965; try { fl.setPointerCapture(e.pointerId); } catch { } });
    fl.addEventListener('pointermove', e => {
      if (!P || e.pointerId !== P.id) return; const dx = e.clientX - P.x, dy = e.clientY - P.y, now = performance.now(), dt = Math.max(4, now - P.t) / 1000;
      if (!P.mode && Math.hypot(dx, dy) > 8) { if (P.c) P.c.press = 1; P.mode = -dy > Math.abs(dx) * 1.15 ? (P.c && P.c === C[Math.round(X.pos)] && P.c.s.mine && !P.c.busy ? 'pull' : 'still') : Math.abs(dy) > Math.abs(dx) * 1.15 ? 'still' : 'swipe'; if (P.mode === 'pull') { const me = grab(P.c); me.aim = { y: 0, x: 0, tilt: 0, rx: 0, rot: 0 }; me.step = dt => { const f = 1 - Math.exp(-26 * dt), g = 1 - Math.exp(-11 * dt); me.y += (me.aim.y - me.y) * f; me.x += (me.aim.x - me.x) * f; for (const q of ['tilt', 'rx', 'rot']) me[q] += (me.aim[q] - me[q]) * g; }; hide(true); } }
      P.v = .7 * P.v + .3 * (-(e.clientX - P.lx) / 90 / dt); P.vy = .6 * P.vy + .4 * (P.ly - e.clientY) / dt; P.lx = e.clientX; P.ly = e.clientY; P.t = now;
      if (P.mode === 'swipe') { X.drag = true; X.pos = clamp(P.p - dx / 90, -.4, C.length - .6); }
      if (P.mode === 'pull' && L) { const raw = Math.max(0, -dy), k = clamp(raw / armAt()), was = !!L.armed; Object.assign(L.aim, { y: band(raw), x: dx * .3, tilt: clamp(dx * .04, -7, 7), rot: clamp(dx * .22, -26, 26), rx: 6 * k + clamp(P.vy * .012, -12, 14) }); L.s = 1 + .05 * k; L.k = k; L.dim = k ** .8; L.armed = raw >= armAt(); E.ring.classList.toggle('armed', L.armed); if (L.armed !== was) { L.c.scv = L.armed ? 1.5 : -.8; if (L.armed) buzz(9); } }
    });
    const up = e => {
      if (!P || e.pointerId !== P.id) return; const p = P, ok = e.type === 'pointerup'; P = null; X.drag = false; if (p.c) p.c.press = 1;
      if (p.mode === 'pull') return void (L && (ok && L.armed ? ask() : back(p.vy * .4)));
      if (p.mode === 'swipe') { X.vel = clamp(p.v, -14, 14); X.target = clamp(Math.round(X.pos + clamp(p.v * .2, -2, 2)), 0, C.length - 1); return; }
      if (ok && !p.mode && p.c) { const i = C.indexOf(p.c); if (i < 0) return; if (i !== Math.round(X.pos)) X.target = i; else press(); }
    };
    fl.addEventListener('pointerup', up); fl.addEventListener('pointercancel', up); fl.addEventListener('lostpointercapture', up);
    fl.addEventListener('keydown', e => { if (L) return; take(); still = false; if (e.key === 'ArrowRight') X.target = Math.min(C.length - 1, X.target + 1); if (e.key === 'ArrowLeft') X.target = Math.max(0, X.target - 1); if (e.key === 'Enter') press(); });
    E.root.addEventListener('click', e => {
      const b = e.target.closest('button'); if (e.target === E.dim) { if (L?.asked && !L.gone) back(); return; } if (!b) return; if (b.dataset.lv) { ctx.diff(b.dataset.lv); info(); }
      if ('x' in b.dataset && !starting) ctx.leave(); if ('go' in b.dataset) press(); if ('sing' in b.dataset) singIt(); if ('nokey' in b.dataset) keySheet(false); if ('later' in b.dataset) { if (E.learn.dataset.done) sing(); else learnSheet(false); } if ('hook' in b.dataset) { learnSheet(false); S.sing(song(), { dance: { name: 'arms_hiphop', speed: tempo(song().bpm) } }); } if (b === E.bin && !L && !P) ask(); if ('keep' in b.dataset && L && !L.gone) back(); if ('drop' in b.dataset) drop();
    });
    $(E.key, 'form').addEventListener('submit', async e => {
      e.preventDefault(); const f = E.key, ok = $(f, '.df-ok'), out = $(f, 'output'); ok.disabled = true; out.textContent = ''; ok.textContent = 'Checking';
      try { await S.connect($(f, 'input').value); keySheet(false); singIt(); } catch (x) { out.textContent = x.message; } ok.disabled = false; ok.textContent = 'Save';
    });
    E.key.addEventListener('click', e => { if (e.target === E.key) keySheet(false); }); E.learn.addEventListener('click', e => { if (e.target === E.learn) learnSheet(false); }); setInterval(micTick, 1000);
    addEventListener('keydown', e => { if (e.key === 'Escape' && L?.asked && !L.gone) back(); }); addEventListener('resize', () => { if (E.root.classList.contains('on') || E.end.classList.contains('on')) layout(); });
    $(E.end, '.df-photo').addEventListener('click', () => { const w = E.end.classList.toggle('wide'), p = $(E.end, '.df-photo'); p.style.transform = w ? `translateY(${Math.round((innerHeight - p.offsetHeight) / 2)}px)` : ''; });
  }
  function press() {
    if (kmode && !C[Math.round(X.pos)]?.s.add) { if (!C[Math.round(X.pos)]?.busy) singIt(); return; }
    S.stop();
    const c = C[Math.round(X.pos)]; if (!c || c.busy || L || starting || build === 0 || !E.root.classList.contains('on')) return;
    if (c.s.add) { if (ctx.count() >= 30) return ctx.toast('Your dance list is full (30 songs). Remove one first.'); if (pending) return ctx.toast('One moment, I\'m still listening to your last song.'); E.file.value = ''; E.file.click(); return; }
    ctx.unlock();   // inside your tap: lets your own song play on iPhone
    take(); still = false; starting = true; c.press = 1.12; build = -1; E.root.classList.add('going'); setTimeout(() => { starting = false; c.press = 1; ctx.begin(c.s.song); }, 320);
  }

  /* ---------- taking a song off the shelf ---------- */
  function spring(to, k, c, v = 0) { const vel = { y: v }; return new Promise(ok => { const me = L; if (calm()) { Object.assign(me, to); me.step = null; return ok(); } me.step = dt => { let go = false; for (let n = 0; n < 4; n++) for (const q in to) { vel[q] = (vel[q] || 0) + (-k * (me[q] - to[q]) - c * (vel[q] || 0)) * dt / 4; me[q] += vel[q] * dt / 4; } for (const q in to) { const f = q === 'x' || q === 'y' ? .4 : q === 's' || q === 'dim' ? .004 : .1; if (Math.abs(me[q] - to[q]) > f || Math.abs(vel[q]) > f * 9) go = true; } if (!go) { Object.assign(me, to); me.step = null; ok(); } }; }); }
  async function back(v = 0) { const me = L; if (!me) return; E.root.classList.remove('asking'); hide(false); me.asked = false; me.k = 0; E.ring.classList.remove('armed'); await spring({ y: 0, x: 0, s: 1, tilt: 0, rot: 0, rx: 0, dim: 0 }, 260, 22, v); if (L === me) { L = null; me.c.scv = -.55; } }
  async function ask() {
    const c = L?.c || C[Math.round(X.pos)]; if (!c?.s.mine || c.busy || starting) return; S.stop(); const me = L || grab(c); hide(true); me.asked = true; E.ring.classList.remove('armed'); const top = bests(c.s).filter(Boolean).sort((a, b) => b.s - a.s)[0];
    $(E.ask, 'h2').textContent = `Remove ${c.s.title}?`; $(E.ask, 'p').textContent = (top ? `Your best score of ${nf(top.s)} goes with it.` : 'You have no scores on it yet.') + ' The file on your phone stays.'; E.root.classList.add('asking');
    const Y = Math.min(CS * .5, CY - 40 - (parseFloat(getComputedStyle(E.root).getPropertyValue('--st')) || 0)); await spring({ y: Y, x: 0, s: 1.04, tilt: 0, rot: 0, rx: 0, dim: 1 }, 210, 19); if (L !== me || me.gone || !me.asked || calm()) return; let t = 0; me.step = dt => { t += dt; const q = Math.min(1, t / 1.2); me.y = Y + Math.sin(t * 1.7) * 5 * q; me.rot = Math.sin(t * 1.1) * 13 * q; me.rx = Math.sin(t * 1.35) * 4 * q; };   // it hovers while you decide
  }
  // gone: it crouches, leaps, spins faster and faster into a point, bursts; then the shelf closes up
  async function drop() {
    const me = L; if (!me?.asked || me.gone) return; me.gone = true; const c = me.c;
    try { await ctx.erase(c.s.song); S.forget(c.s.song.uid); } catch (e) { console.warn('Song removal', e); me.gone = false; $(E.ask, 'p').textContent = 'Could not remove this song. Try again.'; return; }
    E.root.classList.remove('asking'); const y0 = me.y, r0 = me.rot, rx0 = me.rx, s0 = me.s; let t = 0;
    const end = () => {
      const i = C.indexOf(c), next = !!C[i + 1] && !C[i + 1].s.add; C.splice(i, 1); c.e.remove(); c.r.remove(); free(c); X.n = C.length; if (L === me) L = null; X.vel = 0; X.cur = -1; shown = ''; const to = next ? i : Math.max(0, i - 1); X.pos = X.target = to;
      C.forEach((q, j) => { const right = j >= i; if (next ? right : !right) { q.off = next ? 1 : -1; q.v = 0; q.hold = Math.abs(j - to) * .07; } }); hide(false);
    };
    me.end = end; if (calm() || !E.root.classList.contains('on')) return end();
    me.step = dt => {
      t += dt; const a = .24, b = .82; if (t < a) { const e = Math.sin(t / a * Math.PI / 2); me.y = y0 - 20 * e; me.s = s0 + .08 * e; me.rot = r0 * (1 - e) - 24 * e; me.rx = rx0 * (1 - e) - 10 * e; return; }
      const u = clamp((t - a) / b); me.y = y0 - 20 + (H * .1 + 20) * (1 - (1 - u) ** 2); me.rot = -24 + 1464 * u ** 1.75; me.s = Math.max(.012, (s0 + .08) * (1 - u ** 2.3)); me.rx = -10 + 22 * u; me.dim = 1 - .75 * clamp((u - .55) / .45);
      if (u >= 1) { burst(W / 2 + me.x, CY + CS / 2 - me.y * 900 / 830, c.s.c); buzz(14); me.op = 0; let w = 0; const d0 = me.dim; me.step = dt => { w += dt; me.dim = d0 * (1 - clamp(w / .16)); if (w > .16) end(); }; }
    };
  }

  // how long a file is, without unpacking it (a three-hour mix would not fit in the phone's memory)
  const lasts = file => new Promise(ok => { const a = document.createElement('audio'), u = URL.createObjectURL(file), end = v => { clearTimeout(t); URL.revokeObjectURL(u); a.removeAttribute('src'); ok(v); }, t = setTimeout(() => end(0), 4000); a.preload = 'metadata'; a.onloadedmetadata = () => end(isFinite(a.duration) ? a.duration : 0); a.onerror = () => end(0); a.src = u; });
  /* ---------- your own music: the plus sleeve turns over into your song, listens, and its art opens out of the record ---------- */
  async function add(file) {
    mount(); if (ctx.count() >= 30) return ctx.toast('Your dance list is full (30 songs). Remove one first.'); if (pending) return;
    const secs = await lasts(file); if (pending) return; if (secs > 720) return ctx.toast(`That one is ${Math.round(secs / 60)} minutes long. One song of up to 12 minutes works.`, 5000); if (file.size > 150e6) return ctx.toast('That file is too big for one song. Try an MP3 or M4A.', 5000);
    const name = (file.name || 'My song').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/_+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40) || 'My song', i = C.length - 1, plus = C[i];
    take(); still = false; const c = pending = make({ ...ADD, id: 'tmp', add: false, title: name, face: 'add', top: ['Your music', ''] }); c.busy = true; c.step = ''; c.a.insertAdjacentHTML('afterend', '<svg class="df-load" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="39.500" r="8.600"/></svg>');
    put(c, i); c.spin = calm() ? 0 : -180; plus.off = -1; plus.hold = .12; X.pos = X.target = i; X.vel = 0; X.cur = -1; shown = ''; requestAnimationFrame(() => requestAnimationFrame(() => c.e.classList.add('hearing')));
    const t0 = performance.now();
    try {
      const m = await ctx.read(file, name, s => { c.step = s; if (C[X.cur] === c) info(); }), s = wrap(m); await Promise.all([loadFont(s.face), new Promise(r => setTimeout(r, Math.max(0, 1300 - (performance.now() - t0))))]);
      c.e.classList.add('heard'); await new Promise(r => setTimeout(r, 300)); const fresh = document.createElement('canvas'); fresh.className = 'df-fresh'; c.s = s; paint(fresh, s); $(c.e, '.df-load').after(fresh); mirror(c.r.firstChild, fresh); $(c.e, '.df-bk').width = 1; c.e.setAttribute('aria-label', s.title); fresh.offsetWidth; c.e.classList.add('open'); c.scv = 1.4; c.busy = false; c.drawn = true; pending = null; mark(c); washed = ''; shown = ''; if (C[X.cur] === c) info();
      setTimeout(() => { c.a.remove(); $(c.e, '.df-load')?.remove(); fresh.className = 'a'; c.a = fresh; c.e.classList.remove('open', 'hearing', 'heard'); }, 950);
    } catch (e) {
      console.warn(e); pending = null; const at = C.indexOf(c); if (at >= 0) { C.splice(at, 1); c.e.remove(); c.r.remove(); X.n = C.length; plus.off = 1; X.pos = X.target = Math.min(X.target, C.length - 1); X.cur = -1; shown = ''; }
      ctx.toast(e.message === 'short' ? 'That song is too short to dance to.' : 'I couldn\'t read that file. Try an MP3, M4A or WAV.', 5000);
    }
  }

  /* ---------- in and out ---------- */
  let mine = 'upper';   // the zoom you had before
  // the sleeves of the songs there are now: those already made and painted are kept
  function stock() {
    const old = new Map(C.map(c => [c.s.id, c])), all = ctx.songs().filter(s => !kmode || s.user).map(wrap); C = [];
    [...all, ADD].forEach((s, i) => { const c = old.get(s.id); if (!c || c.busy) return void put(make(s), i); old.delete(s.id); const ready = c.s.ready; c.s = s === ADD ? s : { ...s, ready }; if (c.drawn && c.look !== lookOf(c.s)) c.drawn = false; Object.assign(c, { off: 0, v: 0, hold: 0, sc: 1, scv: 0, press: 1, spin: 0 }); if (c.back) { c.back = false; c.e.classList.remove('turned'); } put(c, i); });
    for (const c of old.values()) { free(c); c.e.remove(); c.r.remove(); } X.n = C.length; X.pos = X.target = clamp(kmode ? kcur : ctx.cur(), 0, all.length);
  }
  // Ahead of time: while she just stands there, the lettering is loaded and the sleeves around the chosen song are painted, one at a time
  function warm(left = 40) {
    const again = t => setTimeout(() => warm(left - 1), t); if (left <= 0) return; const a = A(), busy = document.hidden || !a?.vrm || a.paused || a.performing || a.talking > .05 || pending || document.body.matches('.dance,.dancepick,.kara-on,.poolgo,.game') || E?.root.classList.contains('on') || E?.end.classList.contains('on'); if (busy) return again(4000);
    mount(); layout(); if (!C.length) { stock(); C.forEach(tuck); marks(); } const near = C.map((c, i) => [Math.abs(i - X.pos), c]).filter(([d, c]) => d < 7 && !c.drawn && !c.busy).sort((p, q) => p[0] - q[0])[0]?.[1]; if (!near) return;
    loadFont(near.s.face).then(() => { if (!E.root.classList.contains('on') && !near.drawn && C.includes(near)) draw(near); again(350); });
  }
  setTimeout(warm, 9000);
  function open() {
    mount(); E.root.classList.toggle('kara', kmode); $(E.root, '.df-bar p').textContent = kmode ? 'Karaoke' : 'Dance Floor'; E.end.classList.remove('on', 'wide'); L = P = null; starting = false; away = 0; if (F) land(); still = false; build = 0; E.root.classList.remove('asking', 'lifting', 'going'); E.root.classList.add('arriving'); C.forEach(tuck);
    if (!pending) stock();
    marks(); X.vel = 0; X.cur = -1; X.drag = false; shown = ''; washed = ''; const near = C[Math.round(X.pos)].s;
    A().setStage(true, near.c[0], 'spotlight'); if (A().framing !== 'full' && !document.body.classList.contains('dance')) mine = A().framing; else if (!document.body.classList.contains('dance')) mine = 'full'; A().setFraming('full'); document.body.classList.add('dancepick'); E.root.classList.add('on'); seen = performance.now(); E.glow.classList.add('on'); layout(); last = 0;
    // the sleeves are drawn as soon as their lettering is there (or without waiting longer than a moment)
    const faces = [...new Set(C.map(c => c.s.face))].map(loadFont), all = Promise.all(faces); let early = false; const go = () => { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } };
    if (C.every((c, i) => c.drawn || Math.abs(i - X.pos) >= 7)) go(); else Promise.race([all.then(() => 1), new Promise(r => setTimeout(r, 900))]).then(ok => { early = !ok; layout(); go(); }); all.then(() => { if (early) C.forEach(c => { if (!c.busy) c.drawn = false; }); });
  }
  function close() {
    if (!E) return; S.stop(); keySheet(false); learnSheet(false); if (K.on) return; K.carry(false); kmode = false; if (L?.end && L.gone) L.end(); else if (L) { L.c.e.style.opacity = ''; L = null; } P = null; starting = false; X.drag = false; ease(false); bits = []; E.root.classList.remove('on', 'asking', 'lifting'); E.glow.classList.remove('on'); document.body.classList.remove('dancepick');
    setTimeout(() => { if (!E.root.classList.contains('on')) C.forEach((c, i) => { tuck(c); if (!c.busy && Math.abs(i - X.pos) >= 7) free(c); }); }, 600);
  }

  /* ---------- the results ---------- */
  // her photo has no room behind her: she gets the song's light instead
  function backdrop(to, src, s, ratio, drop, w = src.width) {
    const h = Math.round(w * ratio), x = (to.width = w, to.height = h, to.getContext('2d')), glow = (X, Y, R, c, a) => { const g = x.createRadialGradient(X * w, Y * h, 0, X * w, Y * h, R * w); g.addColorStop(0, c + a); g.addColorStop(1, c + '00'); x.fillStyle = g; x.fillRect(0, 0, w, h); };
    x.fillStyle = s.base; x.fillRect(0, 0, w, h); glow(.5, .34, .95, s.c[0], '9c'); glow(.04, .08, .8, s.c[1], '9c'); glow(.96, .7, .7, s.c[1], '70');
    const t = document.createElement('canvas'), dh = Math.round(w * src.height / src.width); t.width = w; t.height = dh; const y = t.getContext('2d'); y.drawImage(src, 0, 0, w, dh); if (drop) { y.globalCompositeOperation = 'destination-in'; const g = y.createLinearGradient(0, 0, 0, dh * .1); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); y.fillStyle = g; y.fillRect(0, 0, w, dh); }
    x.drawImage(t, 0, h * drop); t.width = t.height = 1;
  }
  let res = null; const INTRO = 2700;
  function result(d) {   // everything is prepared while the song fades out
    mount(); layout(); res = d; const s = wrap(d.song), end = E.end, n = ['perfect', 'great', 'good', 'miss'].map(k => d.counts[k]), col = [s.c[2], s.c[0], s.c[1], '#6d6a78'], names = ['Perfect', 'Great', 'Good', 'Miss'];
    end.classList.remove('intro'); const it = $(end, '.df-intro'), cover = $(it, '.df-front canvas'), done = () => { paint(cover, s, true, side); mirror($(it, '.df-under'), cover); vinyl($(it, '.df-disc canvas'), s, side); }, side = Math.min(W * .64, 300); for (const [k, v] of [['--a', s.c[0]], ['--b', s.c[1]], ['--l', s.c[2]]]) it.style.setProperty(k, v); done(); loadFont(s.face).then(() => { if (res === d) done(); });
    const pc = $(end, '.df-plain'), fc = $(end, '.df-styled'), src = d.photoHi || d.photo; end.classList.remove('wide'); $(end, '.df-photo').style.transform = '';
    if (src) backdrop(pc, src, s, Math.min(H * .72, W * 1.36) / W, .07), backdrop(fc, src, s, 1.25, 0, 480);
    else { pc.width = 8; pc.height = 10; const x = pc.getContext('2d'), g = x.createRadialGradient(4, 4, 0, 4, 4, 8); g.addColorStop(0, s.c[0]); g.addColorStop(.6, s.c[1]); g.addColorStop(1, s.base); x.fillStyle = g; x.fillRect(0, 0, 8, 10); fc.width = fc.height = 1; }
    if (src && d.fx) Promise.race([Promise.all(['700 25px Fredoka', 'italic 600 54px Fraunces', "italic 120px 'Silk Serif'"].map(f => document.fonts.load(f).catch(() => { }))), new Promise(r => setTimeout(r, 1200))]).then(() => { try { d.fx(fc); } catch (e) { console.warn('photo fx', e); } });
    const g = $(end, '.df-grade');   // (her styled photo, with its doodles and date, shows when you tap)
    g.textContent = d.grade; g.style.setProperty('--g2', d.grade === 'S' ? '#ffc94a' : s.c[0]); $(end, '.df-score b').textContent = '0'; $(end, '.df-of').textContent = `${s.title}, ${LV.find(l => l[0] === d.diff)?.[1] || ''}, ${d.pct}%`;
    const tag = $(end, '.df-tag'); tag.hidden = !d.isNew; tag.textContent = d.prev ? `New best, +${nf(d.score - d.prev.s)}` : 'First score'; const say = $(end, '.rsay'); say.classList.remove('on'); say.textContent = '';
    $(end, '.df-hits').innerHTML = n.map((v, i) => v ? `<i style="background:${col[i]};flex-grow:${v}"></i>` : '').join(''); $(end, '.df-nums').innerHTML = n.map((v, i) => `<span><i style="background:${col[i]}"></i><b>${v}</b>${names[i]}</span>`).join('');
    $(end, '.df-bests').innerHTML = LV.map(([k, l]) => { const b = ctx.best()[d.song.id + ':' + k]; return `<div class="${b ? '' : 'no'}">${l}<b>${b ? nf(b.s) + `<em>${esc(b.g)}</em>` : 'Not yet'}</b></div>`; }).join('');
  }
  function vinyl(cv, s, px) {   // the record inside the sleeve; its label is cut from the song's own art
    const Q = cv.width = cv.height = Math.round(Math.min(700, px * Math.min(dpr, 2.6))), x = cv.getContext('2d'), c = Q / 2, art = paint(document.createElement('canvas'), s, false, px * .5), disc = (R, f) => { x.beginPath(); x.arc(c, c, R * Q, 0, 7); x.fillStyle = f; x.fill(); };
    disc(.5, '#0b0a10'); for (let R = .2; R < .485; R += .0062) { x.strokeStyle = `rgba(255,255,255,${.035 + .05 * Math.abs(Math.sin(R * 61))})`; x.lineWidth = Q * .0016; x.beginPath(); x.arc(c, c, R * Q, 0, 7); x.stroke(); }
    x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = Q * .003; x.beginPath(); x.arc(c, c, Q * .4975, 0, 7); x.stroke();
    x.save(); x.beginPath(); x.arc(c, c, Q * .17, 0, 7); x.clip(); x.drawImage(art, c - Q * .17, c - Q * .17, Q * .34, Q * .34); x.fillStyle = s.c[0] + '55'; x.fillRect(0, 0, Q, Q); x.restore(); disc(.017, '#07060c'); art.width = 1;
  }
  // First the record you danced to has its moment: the sleeve turns in, the vinyl rises out of it and spins, slips back, and
  // the sleeve bursts into the results. Only a soft glow in the song's colour behind it (no light rays). A tap skips it.
  function show() {
    const d = res, end = E.end; if (!d) return; end.classList.add('on'); if (calm()) return reveal(); end.classList.add('intro');
    const it = $(end, '.df-intro'), q = c => $(it, '.df-' + c), T = INTRO, beat = clamp(60 / (+d.song.bpm || 110), .4, .62) * 1000, n = Math.ceil(T / beat) + 1, all = [], an = (e, k, o) => { const a = e.animate(k, { fill: 'both', easing: EASE, ...o }); all.push(a); return a; };
    an(it, [{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
    an(q('sleeve'), [{ transform: 'perspective(1000px) translateY(50vh) rotateY(-200deg) scale(.5)', easing: 'cubic-bezier(.12,.75,.2,1)' }, { transform: 'perspective(1000px) rotateY(0deg) scale(1)', offset: .38 }, { transform: 'scale(1.02)', offset: .84, easing: 'cubic-bezier(.4,0,.6,1)' }, { transform: 'scale(.9)', offset: .94, easing: 'cubic-bezier(.7,0,1,.6)' }, { transform: 'scale(1.12)' }], { duration: T, easing: 'linear' });
    an(q('disc'), [{ transform: 'none' }, { transform: 'none', offset: .32, easing: 'cubic-bezier(.2,1.25,.35,1)' }, { transform: 'translateY(-52%)', offset: .56 }, { transform: 'translateY(-52%)', offset: .76, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: 'none', offset: .88 }, { transform: 'none' }], { duration: T, easing: 'linear' });
    an($(it, '.df-disc canvas'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(760deg)' }], { duration: T, easing: 'linear' });
    an($(it, '.df-front b'), [{ transform: 'translateX(-100%)' }, { transform: 'translateX(100%)' }], { duration: 850, delay: T * .4, easing: 'cubic-bezier(.4,0,.3,1)' }); an(q('under'), [{ opacity: 0 }, { opacity: 0, offset: .28 }, { opacity: .9, offset: .46 }, { opacity: .9 }], { duration: T, easing: 'linear' });
    an(q('wash'), [{ opacity: .62, transform: 'scale(.9)' }, { opacity: .42, transform: 'scale(.84)' }], { duration: beat, iterations: n, easing: 'ease-out' }); an(q('halo'), [{ opacity: .34, transform: 'scale(1)' }, { opacity: .16, transform: 'scale(.94)' }], { duration: beat, iterations: n, easing: 'ease-out' });
    let done = false; const boom = () => {
      if (done) return; done = true; clearTimeout(timer); it.removeEventListener('pointerdown', boom); if (res !== d || !end.classList.contains('on')) { end.classList.remove('intro'); all.forEach(a => a.cancel()); return; }
      buzz([14, 40, 22]); reveal(); end.classList.remove('intro'); it.style.display = 'block'; it.style.pointerEvents = 'none';   // the burst plays over the results as they appear
      ['wash', 'halo'].forEach(c => q(c).getAnimations().forEach(a => a.pause())); an(q('sleeve'), [{ transform: 'scale(1.12)', opacity: 1 }, { transform: 'scale(3.4)', opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.15,.8,.3,1)' });
      an(it, [{ opacity: 1 }, { opacity: 0 }], { duration: 560, easing: 'ease-out' }).finished.catch(() => { }).then(() => { it.style.display = it.style.pointerEvents = ''; all.forEach(a => a.cancel()); });
    }; const timer = setTimeout(boom, T); setTimeout(() => it.addEventListener('pointerdown', boom), 250);
  }
  function reveal() {   // the flash, the photo settles, the grade lands, the rest follows
    const d = res, end = E.end; if (!d) return; layout(); const still = calm(), an = (e, k, o) => e && e.animate(k, { easing: EASE, fill: 'backwards', ...o, ...(still ? { duration: 1, delay: 0 } : {}) }), up = [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], b = $(end, '.df-score b');
    if (!still) an($(end, '.df-flash'), [{ opacity: .8 }, { opacity: 0 }], { duration: 480, easing: 'ease-out' }); an($(end, '.df-plain'), [{ transform: 'scale(1.13)' }, { transform: 'none' }], { duration: 1900, easing: 'cubic-bezier(.12,.8,.2,1)' }); an($(end, '.df-grade'), [{ opacity: 0, transform: 'translateY(46px) scale(1.25)' }, { opacity: 1, transform: 'none' }], { duration: 850, delay: 420 });
    ['.df-score', '.df-hits', '.df-nums', '.df-bests', '.df-cta', '.df-two'].forEach((q, i) => an($(end, q), up, { duration: 650, delay: 560 + i * 85 })); end.querySelectorAll('.df-hits i').forEach((e, i) => an(e, [{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 700, delay: 850 + i * 90 })); an($(end, '.df-tag'), [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'scale(1.06)', offset: .7 }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 1900 });
    const t0 = performance.now(); (function count() { if (res !== d) return; const u = still ? 1 : clamp((performance.now() - t0 - 620) / 1250); b.textContent = nf(d.score * (1 - (1 - u) ** 3)); if (u < 1 && end.classList.contains('on')) requestAnimationFrame(count); })();
  }
  const line = t => { const e = $(E.end, '.rsay'); e.textContent = t; e.classList.add('on'); };

  // the games menu's card for Karaoke (see the top of game-hub.js)
  // Singing, for the rest of the app: her brain (smart-brain.js), the bubbles, today's tasks, her hello and the games menu.
  const info4 = s => { const c = credit(s.title); return { uid: s.uid, name: c.name, by: c.by, learned: S.learned(s) }; }, own = () => ctx.songs().filter(s => s.user).map(s => ({ s, q: S.state(s) })), known = q => ['ready', 'singing', 'opening'].includes(q.s);
  const ready = () => own().filter(x => known(x.q)).map(x => info4(x.s));
  window.__betaKaraoke = {
    loaded: false, songs: ready, stats: () => tally(K.sung()), suggest: (n = 3) => suggest(ready(), tally(K.sung()), n), news: () => news(ready(), tally(K.sung())), find: (text, loose) => find(text, ready(), loose),
    teach: () => S.able() ? own().filter(x => x.q.s === 'new').length : 0,   // songs she could learn next
    brief() { const l = own(), rest = l.filter(x => x.q.s === 'new'); return brief({ ready: ready(), learning: l.filter(x => x.q.s === 'learning').map(x => ({ ...info4(x.s), p: x.q.p })), rest: rest.map(x => info4(x.s)), T: tally(K.sung()), credit }); },
    open: openSong
  };
  S.loaded.then(() => { window.__betaKaraoke.loaded = true; });
  S.onLearned(uid => window.__daily?.event({ kind: 'learned', uid }));
  K.hooks.add(e => { if (e.type !== 'end' && e.type !== 'left') return; const c = credit(e.song.title); window.__together?.karaoke?.({ done: e.type === 'end', shy: !!e.shy, uid: e.song.uid, title: c.name, by: c.by, n: e.n, total: e.total, lead: e.lead, you: e.you, both: e.both, her: e.her, fav: !!e.favourite && e.favourite === e.song.uid, part: e.part }); });
  // Karaoke's shelf. With a song she knows: straight to its duet, the shelf waits behind it.
  function openSong(uid) {
    if (E?.root.classList.contains('on') || K.on) return; kmode = true; const list = ctx.songs().filter(s => s.user), at = uid ? list.findIndex(s => s.uid === uid) : -1; if (at >= 0) kcur = at; window.__dance.start();
    const i = at < 0 ? -1 : C.findIndex(c => c.s.song?.uid === uid); if (i < 0) return; X.pos = X.target = X.cur = i; if (known(S.state(C[i].s.song))) sing(); else X.cur = -1;
  }
  window.__hubKaraoke = { card: () => K.card(), open: openSong };
  return { view: () => mine, open, close, add, result, show, line, mount, singing: S, karaoke: K, _: { state: () => ({ C, L, X, CS, CY, pending: !!pending }) } };
}
