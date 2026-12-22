// V6.10.0 Pool Night: opens the 3D pool table (beta/pool/) over the app and hands it the character on stage:
// her model, her name, what she's wearing and her voice. The app's own 3D rests while the table is open.
import { records } from './storage.js?v=535';

let frame = null, was = false, day = { d: '', n: 0 };
const id = () => { try { return window.__betaChar?.() || 'shibu'; } catch { return 'shibu'; } };
const XP = [6, 10, 15];

window.__poolHost = {
  id, sample: 'shibu.vrm', clips: 'anims/',
  name: () => (document.querySelector('#cname')?.textContent || '').trim() || 'Shibu',
  model: async () => { try { return (await records('readonly', s => s.get('m:' + id())))?.blob || null; } catch { return null; } },
  // which pieces of her are showing right now (wardrobe switches), in the order they appear in her model
  wear: () => {
    const root = window.__av?.vrm?.scene, out = []; if (!root) return null;
    root.traverse(o => { if (!o.isMesh) return; let v = true; for (let x = o; x && x !== root; x = x.parent) if (x.visible === false) v = false; out.push({ n: o.name, v, m: [].concat(o.material || []).map(m => m?.visible !== false) }); });
    return out;
  },
  speak: text => { try { window.__voice?.speak(text)?.catch?.(() => {}); } catch { } },
  win: level => { const d = new Date().toDateString(); if (day.d !== d) day = { d, n: 0 }; day.n++; try { window.__betaXP?.(Math.max(1, Math.round((XP[level] || 6) * (day.n > 3 ? .5 : 1)))); } catch { } },   // after 3 wins a day: half
  close
};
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

// The way out: the buttons fade, the camera slides straight off to the left, slowly and then faster, and it goes black.
// A shot is heard in the dark while the table is made ready.
const css = document.createElement('style'); css.textContent = `#poolblack{position:fixed;inset:0;z-index:89;background:#000;opacity:0;pointer-events:auto}
body.poolgo :is(header,nav,#chips,#composer,#caption,#gplay,#wardbtn,#face-tools){opacity:0!important;pointer-events:none!important;transition:opacity .4s!important}`; document.head.append(css);
let dark = null, clips = null;
async function shot() {
  try {
    const ctx = window.__voice?.ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume?.()?.catch?.(() => {}); if (JSON.parse(localStorage.getItem('pool:v1:' + id()) || '{}').sound === false) return;
    clips ||= (await import(new URL('../src/pool/clips.js?v=6103', import.meta.url).href)).default; const buf = {};
    for (const k of ['cue', 'ball', 'pocket']) buf[k] = await ctx.decodeAudioData(Uint8Array.from(atob(clips[k]), c => c.charCodeAt(0)).buffer);
    for (const [k, at, v] of [['cue', 0, .6], ['ball', .26, .8], ['ball', .39, .4], ['ball', .61, .16], ['pocket', .98, .55]]) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf[k]; g.gain.value = v; s.connect(g).connect(ctx.destination); s.start(ctx.currentTime + at); }
  } catch (e) { console.warn('pool sound', e); }
}
async function slide() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, stage = document.querySelector('#stage');
  dark = document.createElement('div'); dark.id = 'poolblack'; document.body.append(dark); document.body.classList.add('poolgo'); const pic = backdrop();
  if (calm || !stage) dark.style.opacity = 1;
  else {
    const T = 1750, frames = Array.from({ length: 25 }, (_, i) => { const k = i / 24; return { transform: `translateX(${(k * k * k * 135).toFixed(2)}vw)` }; });   // only sideways
    stage.animate(frames, { duration: T, fill: 'forwards' }).id = 'pool'; await dark.animate([{ opacity: 0 }, { opacity: 0, offset: .5 }, { opacity: 1, offset: .92 }, { opacity: 1 }], { duration: T, fill: 'forwards' }).finished; dark.style.opacity = 1;
  }
  shot(); await pic;
}
function undo() { document.querySelector('#stage')?.getAnimations().forEach(a => a.id === 'pool' && a.cancel()); document.body.classList.remove('poolgo'); dark?.remove(); dark = null; }

// Phones can't hold two 3D scenes: the browser ran out of memory and restarted the app. So there the game opens as its
// own page, the app lets go of its 3D first, and coming back starts the app fresh.
const phone = () => matchMedia('(pointer:coarse)').matches;
function leave() {
  try { sessionStorage.removeItem('pool:boot'); sessionStorage.setItem('pool:go', JSON.stringify({ id: id(), name: window.__poolHost.name(), wear: window.__poolHost.wear(), bg })); } catch { try { sessionStorage.setItem('pool:go', JSON.stringify({ id: id(), name: window.__poolHost.name(), wear: window.__poolHost.wear() })); } catch { } }
  const av = window.__av; try { window.__voice?.stop?.(); } catch { }
  if (av) { av.paused = true; try { av.mixer?.stopAllAction?.(); av.unload?.(); av.renderer?.forceContextLoss?.(); } catch (e) { console.warn(e); } }
  setTimeout(() => { location.href = 'beta/pool/index.html?v=6103'; }, 1250);
}
addEventListener('pageshow', e => { if (e.persisted && window.__av?.paused && !frame) location.reload(); });   // swiped back: start the app again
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
  await slide(); if (phone()) return leave();
  frame = document.createElement('iframe'); frame.id = 'poolframe'; frame.title = 'Pool Night'; frame.allow = 'autoplay'; frame.src = 'beta/pool/index.html?v=6103';
  frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:90;background:#000';
  document.body.append(frame); const av = window.__av; if (av) { was = !!av.paused; av.paused = true; } going = false;
}
function close() { if (!frame) return; try { window.__voice?.stop?.(); } catch { } frame.remove(); frame = null; undo(); const av = window.__av; if (av) av.paused = was; }
window.__pool = { open, close };
