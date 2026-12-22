// V6.10.0 Pool Night: opens the 3D pool table (beta/pool/) over the app and hands it the character on stage:
// her model, her name, what she's wearing and her voice. The app's own 3D rests while the table is open.
import { records } from './storage.js?v=535';

let frame = null, was = false, day = { d: '', n: 0 };
const id = () => { try { return window.__betaChar?.() || 'shibu'; } catch { return 'shibu'; } };
const XP = [6, 10, 15];

window.__poolHost = {
  id, sample: 'shibu.vrm', clips: 'anims/', moves: 'beta/pool/moves.json?v=6106',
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

// The way out, inside her world: the camera itself travels sideways past her, slowly and then faster and faster, so you see
// her from the side as you leave. The light behind her stays where it is in the room. Then black, and a shot in the dark.
const css = document.createElement('style'); css.textContent = `@font-face{font-family:PoolI;src:url(${new URL('./pool/titles.woff2', import.meta.url).href}) format("woff2")}
#poolblack{position:fixed;inset:0;z-index:89;background:#000;opacity:0;pointer-events:auto;display:grid;place-content:center;justify-items:center;gap:20px;color:#f4f1ea}
#poolblack p{margin:0;font:400 25px/1.2 PoolI,Georgia,serif;letter-spacing:.005em}#poolblack span{position:relative;width:116px;height:1px;background:rgba(255,255,255,.16);overflow:hidden}
#poolblack span::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,#f4f1ea,transparent);animation:poolsweep 1.5s cubic-bezier(.5,0,.5,1) infinite}@keyframes poolsweep{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
#poolblack>*{opacity:0;transition:opacity .6s}#poolblack.poolsay>*{opacity:1}
body.poolgo>:not(#scene,#stage,#stagedim,#poolblack,#poolframe){opacity:0!important;pointer-events:none!important;transition:opacity .4s!important}
body.poolgo #scene::before{translate:var(--poolx,0) 0}`; document.head.append(css);
let dark = null, unhook = null;
const soundsOff = () => { try { return JSON.parse(localStorage.getItem('pool:v1:' + id()) || '{}').sound === false; } catch { return false; } };
const wait = ms => new Promise(r => setTimeout(r, ms));
async function slide() {
  const av = window.__av, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, scene = document.querySelector('#scene');
  dark = document.createElement('div'); dark.id = 'poolblack'; dark.innerHTML = '<p>Preparing the table</p><span></span>'; document.body.append(dark); document.body.classList.add('poolgo');
  const pic = backdrop(); let snd = null; import(new URL('../src/pool/sound.js?v=6106', import.meta.url).href).then(async m => { await m.unlock(window.__voice?.ctx); m.fadeIn(); snd = m; }).catch(e => console.warn('pool sound', e));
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
    await new Promise(done => { const t0 = performance.now(), tick = () => { const k = Math.min(1, (performance.now() - t0) / T); d = far * k * k * k; window.__poolSlide = d; dark.style.opacity = Math.max(0, Math.min(1, (k - .54) / .36)); k < 1 ? requestAnimationFrame(tick) : done(); }; tick(); });
  }
  dark.style.opacity = 1; dark.classList.add('poolsay'); if (snd && !soundsOff()) snd.darkShot(); await Promise.all([pic, wait(snd ? 2650 : 700)]); snd?.fadeOut(.25); await wait(260);   // let it ring out before the table opens
}
function undo() { unhook?.(); document.body.classList.remove('poolgo'); dark?.remove(); dark = null; }

// Phones can't hold two 3D scenes: the browser ran out of memory and restarted the app. So there the game opens as its
// own page, the app lets go of its 3D first, and coming back starts the app fresh.
const phone = () => matchMedia('(pointer:coarse)').matches;
function leave() {
  try { sessionStorage.removeItem('pool:boot'); sessionStorage.setItem('pool:go', JSON.stringify({ id: id(), name: window.__poolHost.name(), wear: window.__poolHost.wear(), bg })); } catch { try { sessionStorage.setItem('pool:go', JSON.stringify({ id: id(), name: window.__poolHost.name(), wear: window.__poolHost.wear() })); } catch { } }
  const av = window.__av; try { window.__voice?.stop?.(); } catch { }
  if (av) { av.paused = true; try { av.mixer?.stopAllAction?.(); av.unload?.(); av.renderer?.forceContextLoss?.(); } catch (e) { console.warn(e); } }
  setTimeout(() => { location.href = 'beta/pool/index.html?v=6106'; }, 60);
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
  frame = document.createElement('iframe'); frame.id = 'poolframe'; frame.title = 'Pool Night'; frame.allow = 'autoplay'; frame.src = 'beta/pool/index.html?v=6106';
  frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:90;background:#000';
  document.body.append(frame); const av = window.__av; if (av) { was = !!av.paused; av.paused = true; } going = false;
}
function close() { if (!frame) return; try { window.__voice?.stop?.(); } catch { } frame.remove(); frame = null; undo(); const av = window.__av; if (av) av.paused = was; }
window.__pool = { open, close };
