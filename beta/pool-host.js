// V6.10.0 Pool Night: opens the 3D pool table (beta/pool/) over the app and hands it the character on stage:
// her model, her name, what she's wearing and her voice. The app's own 3D rests while the table is open.
import { record, keepRecord } from './keep.js?v=61205';
import { records } from './storage.js?v=535';

import * as gestures from './gesture-bank.js?v=631';   // the same one the app uses: nothing is loaded twice
let remarks = [], frame = null, was = false, day = { d: '', n: 0 };
const id = () => { try { return window.__betaChar?.() || 'shibu'; } catch { return 'shibu'; } };
const XP = [6, 10, 15];

window.__poolHost = {
  id, sample: 'shibu.vrm', clips: 'anims/', moves: 'beta/pool/moves.json?v=61314',
  name: () => (document.querySelector('#cname')?.textContent || '').trim() || 'Shibu',
  model: async () => { try { return (await records('readonly', s => s.get('m:' + id())))?.blob || null; } catch { return null; } },
  // which pieces of her are showing right now (wardrobe switches), in the order they appear in her model
  wear: () => {
    const root = window.__av?.vrm?.scene, out = []; if (!root) return null;
    root.traverse(o => { if (!o.isMesh) return; let v = true; for (let x = o; x && x !== root; x = x.parent) if (x.visible === false) v = false; out.push({ n: o.name, v, m: [].concat(o.material || []).map(m => m?.visible !== false) }); });
    return out;
  },
  // V6.70.3: how she looks right now, beyond her file: the points of her shaped body (Body Studio), the hip and glute shape, and her tail. Noted in open(), while she still stands there
  body: () => state, tail: (K, a) => state?.tail ? window.__tail.guest(K, a) : null,
  // her voice, her brain, your conversation and your music all stay in the app; the table talks to them through here
  app: () => window.__poolApp || null, keep: { get: record, set: keepRecord },   // the table's scores, safe when the phone's small storage is full
  gestures, gesture: null, gestureEnd: null,
  mouth: () => { const a = window.__av; return a?.talkTarget ? a.mouthTarget : null; },
  live: f => { window.__poolLive = f; },
  mic: () => document.querySelector('#mic')?.classList.contains('live') || false, heard: () => (document.querySelector('#mic')?.classList.contains('live') && document.querySelector('#caption')?.innerText.replace(/^You\s*/, '').trim()) || '',
  notice: () => { const t = document.querySelector('#toast'); return t && !t.classList.contains('off') ? t.textContent.trim() : ''; },
  keyboard: () => { const v = window.visualViewport; return v ? Math.max(0, Math.round(innerHeight - v.height - v.offsetTop)) : 0; },
  music: { has: () => !!window.__poolApp?.music()?.el, on: () => !window.__poolMute, set: v => { window.__poolMute = !v; } },
  result: r => window.__together?.pool?.(r),
  remember: text => { const t = window.__betaTranscript?.(); if (!t || !text) return; const r = { role: 'assistant', content: text }; if (!remarks.length || t.at(-1) !== remarks.at(-1)) remarks = []; remarks.push(r); t.push(r); if (remarks.length > 3) { const i = t.indexOf(remarks.shift()); if (i >= 0) t.splice(i, 1); } try { window.__betaSaveHistory?.(); } catch { } },   // her last 3 unanswered remarks stay, so she knows what she said and you can answer any of them
  win: level => { const d = new Date().toDateString(); if (day.d !== d) day = { d, n: 0 }; day.n++; try { window.__betaXP?.(Math.max(1, Math.round((XP[level] || 6) * (day.n > 3 ? .5 : 1)))); } catch { } },   // after 3 wins a day: half
  close
};
let state = null;
function looks() {
  const v = window.__av?.vrm, out = { hip: false, tail: false, points: null }; if (!v) return out;
  try { out.hip = !!window.__hipShape?.info()?.on; const t = window.__tail?.worn; out.tail = !!t && !t.out; } catch (e) { console.warn('pool looks', e); }
  try { if (Object.values(window.__bodyStudio?.state.now || {}).some(x => Math.abs(x) > .004)) { out.points = []; v.scene.traverse(o => { if (o.isMesh) out.points.push({ n: o.name, pos: o.isSkinnedMesh && o.geometry?.attributes.position || null, nor: o.geometry?.attributes.normal || null }); }); } } catch (e) { console.warn('pool looks', e); }
  return out;
}
// The background you have in the app right now, for behind the table. Your own pictures travel as a small copy.
let bg = null;
async function backdrop() {
  const sc = document.querySelector('#scene'), s = sc?.dataset.s || 'black', light = document.documentElement.dataset.tone === 'light'; bg = { s: s === 'custom' ? 'black' : s, light };
  const url = s === 'custom' && /url\((["']?)(.*?)\1\)/.exec(sc.style.getPropertyValue('--bgimg'))?.[2]; if (!url) { if (s === 'custom') bg.light = false; return; }
  try {
    const im = new Image(); im.src = url; await Promise.race([im.decode(), new Promise((_, no) => setTimeout(no, 1500))]);
    const q = Math.min(1, 1280 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = im.naturalWidth * q; c.height = im.naturalHeight * q; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    bg = { s: 'custom', light, img: c.toDataURL('image/jpeg', .8) }; c.width = c.height = 0;
  } catch { bg.light = false; }   // a video or a picture that won't open: plain black
}
window.__poolHost.bg = () => bg;

// The way out, inside her world: the camera itself travels sideways past her, slowly and then faster and faster, so you see
// her from the side as you leave. The light behind her stays where it is in the room. It all sinks into black on the way.
const css = document.createElement('style'); css.textContent = `
#poolblack{position:fixed;inset:0;z-index:89;background:#000;opacity:0;pointer-events:auto;display:grid;place-content:center;justify-items:center;gap:20px;color:#f4f1ea}
#poolblack p{margin:0;font:500 15px/1.4 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;color:rgba(255,255,255,.72)}#poolblack span{position:relative;width:116px;height:1px;background:rgba(255,255,255,.16);overflow:hidden}
#poolblack span::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,#f4f1ea,transparent);animation:poolsweep 1.5s cubic-bezier(.5,0,.5,1) infinite}@keyframes poolsweep{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
#poolblack>*{opacity:0;transition:opacity .6s}#poolblack.poolsay>*{opacity:1}
body.poolgo>:not(#scene,#stage,#stagedim,#poolblack,#poolframe){opacity:0!important;pointer-events:none!important;transition:opacity .4s!important}
body.poolgo #scene::before{translate:var(--poolx,0) 0}`; document.head.append(css);
let dark = null, unhook = null;
const wait = ms => new Promise(r => setTimeout(r, ms));
async function slide() {
  const av = window.__av, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, scene = document.querySelector('#scene');
  dark = document.createElement('div'); dark.id = 'poolblack'; dark.innerHTML = '<p>Preparing the table</p><span></span>'; document.body.append(dark); document.body.classList.add('poolgo');
  const pic = backdrop();
  if (!calm && av?.camera && av.renderer) {
    const R = av.renderer, real = R.render, own = Object.hasOwn(R, 'render'), plain = scene?.dataset.s !== 'custom'; let d = 0;
    // each frame, just before it is drawn, the app's own camera is moved along its left; it keeps looking straight ahead
    R.render = function (s, c) {
      if (c !== av.camera || !d) return real.call(R, s, c); const e = c.matrixWorld.elements, keep = c.position.clone(); c.updateMatrixWorld(); const l = Math.hypot(e[0], e[2]) || 1; c.position.x -= e[0] / l * d; c.position.z -= e[2] / l * d; c.updateMatrixWorld();
      if (plain && scene) { const z = Math.max(.6, Math.hypot(keep.x, keep.z)), x = d / z * innerHeight / 2 / Math.tan(c.fov * Math.PI / 360) * (c.zoom || 1) * .4; scene.style.backgroundPositionX = x + 'px'; scene.style.setProperty('--poolx', x + 'px'); }
      try { real.call(R, s, c); } finally { c.position.copy(keep); c.updateMatrixWorld(); }
    };
    unhook = () => { if (own) R.render = real; else delete R.render; if (scene) { scene.style.backgroundPositionX = ''; scene.style.removeProperty('--poolx'); } unhook = null; };
    await wait(260); const T = 2100, far = Math.min(4.2, (av.bd?.R || 9) * .8);
    await new Promise(done => { const t0 = performance.now(), tick = () => { const k = Math.min(1, (performance.now() - t0) / T); d = far * k * k * k; window.__poolSlide = d; const x = Math.max(0, Math.min(1, (k - .2) / .52)); dark.style.opacity = x * x * (3 - 2 * x);   /* the black comes while she is still sliding out of the picture */ k < 1 ? requestAnimationFrame(tick) : done(); }; tick(); });
  }
  dark.style.opacity = 1; dark.classList.add('poolsay'); await Promise.all([pic, wait(900)]);
}
function undo() { unhook?.(); document.body.classList.remove('poolgo'); dark?.remove(); dark = null; }

// Two full 3D scenes at once are too much for a phone. So while the table is open, everything of the app's own scene is taken
// off the graphics chip; it goes back by itself the moment the app draws again. The app stays awake underneath: that is why
// her voice, the conversation and the music carry on. Should a phone still run out of memory, that is noticed at the next
// start, and from then on the table opens as a page of its own there (without voice and talk).
const phone = () => matchMedia('(pointer:coarse)').matches, get = k => { try { return localStorage.getItem(k) || sessionStorage.getItem(k); } catch { return null; } };
// "pool:in" is only there while the table is open and on screen, so a phone that cleared the app away in the background is
// not mistaken for one that ran out of memory.
try { if (sessionStorage.getItem('pool:in')) { sessionStorage.removeItem('pool:in'); try { localStorage.setItem('pool:solo', '1'); } catch { } } } catch { }
const mark = on => { try { on ? sessionStorage.setItem('pool:in', '1') : sessionStorage.removeItem('pool:in'); } catch { } };
addEventListener('pagehide', () => mark(false)); document.addEventListener('visibilitychange', () => { if (frame) mark(!document.hidden); });
const solo = () => phone() && !!get('pool:solo');
// Her voice and your music play through the app's own sound, and at the table so do the balls: one sound, so if you hear one
// you hear all. Every tap at the table wakes it, and it is looked after while you play.
const listening = () => document.querySelector('#mic')?.classList.contains('live') || false;
window.__poolHost.wake = () => { const v = window.__voice; if (!v) return null; if (!listening()) try { v.unlock(); } catch { } return v.ctx || null; };
setInterval(() => { const c = window.__voice?.ctx; if (!frame || document.hidden || listening() || !c) return; if (c.state !== 'running') c.resume()?.catch?.(() => { }); const m = window.__poolApp?.music(); if (m?.el?.paused) m.el.play().catch(() => { }); }, 1200);
function lighten() {
  const av = window.__av; if (!av?.renderer) return; av.paused = true; const seen = new Set();
  try {
    av.scene.traverse(o => { if (o.isLight && o.shadow?.map) { o.shadow.map.dispose(); o.shadow.map = null; } o.geometry?.dispose?.(); for (const m of [].concat(o.material || [])) for (const t of [...Object.values(m || {}), ...Object.values(m?.uniforms || {}).map(u => u?.value)]) if (t?.isTexture && !t.isRenderTargetTexture && t.image && !seen.has(t)) { seen.add(t); t.dispose(); } if (o.skeleton?.boneTexture) { o.skeleton.boneTexture.dispose(); o.skeleton.boneTexture = null; } });
    av.renderer.renderLists?.dispose?.(); av.renderer.setSize(2, 2, false);
  } catch (e) { console.warn('pool lighten', e); }
}
// For a phone that can't hold both: she is taken out of the app's scene completely while you play. The app itself (voice,
// brain, music) stays; it starts afresh when you leave the table.
function empty() { const av = window.__av; try { av.mixer?.stopAllAction?.(); av.clips = null; av.unload?.(); } catch (e) { console.warn('pool empty', e); } }
let bare = false;
// XP won while the game was its own page
(async () => {
  let won = []; try { won = JSON.parse(sessionStorage.getItem('pool:won') || '[]'); } catch { } if (!won.length) return;
  for (let i = 0; i < 240 && !(window.__betaXP && window.__av?.vrm); i++) await new Promise(r => setTimeout(r, 500));
  if (!window.__betaXP) return; try { sessionStorage.removeItem('pool:won'); } catch { }
  await new Promise(r => setTimeout(r, 1500)); let n = 0; for (const w of won) if (w.id === id()) n += Math.round((XP[w.level] || 6) * (++day.n > 3 ? .5 : 1)); if (n) window.__betaXP(n);
})();
let going = false;
async function open() {
  if (frame || going) return; going = true;
  try { window.__voice?.unlock?.(); window.__voice?.stop?.(); } catch { }
  window.__poolOn = true; window.__poolMute = false; try { window.__poolApp?.home(); } catch { }
  bare = solo();
  was = !!window.__av?.paused; const wear = window.__poolHost.wear(); state = looks(); await slide();
  unhook?.(); lighten(); if (bare) { const w = window.__poolHost.wear; window.__poolHost.wear = () => wear || w(); empty(); } mark(true);
  frame = document.createElement('iframe'); frame.id = 'poolframe'; frame.title = 'Pool Night'; frame.allow = 'autoplay; microphone'; frame.src = 'beta/pool/index.html?v=6703';
  // V6.13.32: a page that is still arriving is white for a moment on iPhones. So it stays unseen, behind the black, until it says that its own black is on screen.
  const f = frame, show = () => { if (!f.dataset.on) { f.dataset.on = 1; f.style.opacity = 1; requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transition = 'opacity .5s'; })); } };
  window.__poolHost.shown = show; f.addEventListener('load', () => setTimeout(show, 400));   // in case the page can't say it
  frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:90;background:#000;color-scheme:dark;opacity:0';
  document.body.append(frame); going = false;
}
async function close() {
  if (!frame) return; const f = frame; frame = null; try { window.__voice?.stop?.(); window.__poolApp?.stopMic(); } catch { } window.__poolLive = null; remarks = [];
  mark(false); f.style.opacity = 0; await wait(520); if (bare) return location.reload(); f.remove(); window.__poolMute = false;
  const av = window.__av; state = null; if (av) { av.paused = was; try { av.resize(); } catch { } } await wait(350); window.__poolOn = false; document.body.classList.remove('poolgo'); const d = dark; dark = null; if (d) { d.classList.remove('poolsay'); d.style.transition = 'opacity .9s'; d.style.opacity = 0; d.style.pointerEvents = 'none'; setTimeout(() => d.remove(), 950); } undo();
}
window.__pool = { open, close };
