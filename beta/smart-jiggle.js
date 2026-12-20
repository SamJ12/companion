// V6.8.5 Tap Fix (V6.8.4 Engine Picker): chest and glute physics, two engines, one picker.
//
// The physics itself lives in ../src/softjiggle.js (shared with the main app). Two engines:
//   Classic: the spring bones she came with (the engine's own Firm/Soft knob tunes them).
//   Smart:   each chest/glute bone carries a weighted point that lags behind her body, soft going up and firm
//            going down, moving in every direction, hanging from a high pivot so the top stays firm and the
//            bottom swings, with squash and stretch. Its own Firm/Soft and Exaggerate.
//   Both:    Smart moves the base of each chain, Classic swings the tips on top (they never drive the same bone).
// The wardrobe's Jiggle physics panel gets a Classic | Smart | Both picker; each engine keeps its own sliders,
// per character, so you can tune one, flip to the other and compare. start.js calls window.__softJig.tick(avatar, dt)
// each frame, after her pose is set and before the hair and cloth springs run.
import { makeSoftJiggle } from '../src/softjiggle.js?v=688';
import { records } from './storage.js?v=535';

// Settings live in memory first (shared with the engine's own settings), so a tap always takes effect, even when
// the phone's browser storage is full and refuses writes. They're also saved to the beta's database, which has room.
const mem = () => window.__betaMem || (window.__betaMem = new Map());
const store = {
  get(k, d) { try { const m = mem(), t = m.has(k) ? m.get(k) : localStorage.getItem('cmp_' + k); return t ? JSON.parse(t) : d; } catch { return d; } },
  set(k, v) { const t = JSON.stringify(v); mem().set(k, t); try { localStorage.setItem('cmp_' + k, t); } catch { } save(); },
};
const DB_KEY = 'settings/jiggle';
let saveT = 0;
function save() {   // every jiggle setting (ours and the engine's Firm/Soft) in one record, a moment after the last change
  clearTimeout(saveT); saveT = setTimeout(() => {
    const all = {}; for (const [k, t] of mem()) if (/^jig/.test(k)) all[k] = t;
    records('readwrite', s => s.put(all, DB_KEY)).catch(() => { });
  }, 400);
}
records('readonly', s => s.get(DB_KEY)).then(all => {   // bring back what was saved (memory wins over a stale or full storage)
  if (!all || typeof all !== 'object') return;
  const m = mem(); for (const [k, t] of Object.entries(all)) if (!m.has(k) && typeof t === 'string') m.set(k, t);
  idFor = null; sync();
}).catch(() => { });
const charId = () => { try { return window.__betaChar?.() || ''; } catch { return ''; } };
const ENGINES = ['classic', 'smart', 'both'];
const engineOf = id => {
  const e = store.get('jigengine_' + id, null); if (ENGINES.includes(e)) return e;
  const sm = !!store.get('jigsmart_' + id, false), pl = store.get('jigplain_' + id, true) !== false;   // from V6.8.3's two switches
  return sm ? (pl ? 'both' : 'smart') : 'classic';
};
const exOf = id => store.get('jigx_' + id, 0), smartSoftOf = id => store.get('jigsoft_' + id, 0.5);
// the classic Firm/Soft knob belongs to the engine, which keeps it under its own name
const classicOf = id => { const v = +store.get('jiggle_' + id, 0.5); return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0.5; };
const EX_WORDS = ['Real', 'Lively', 'Bouncy', 'Bold', 'Max'];

let cam = null, SoftJiggle = null, soft = null, vrmFor = null, idFor = null, av = null, shakeAt = null, shk = null, why = '';

function build(a) {
  if (soft && vrmFor !== a.vrm) { try { soft.setPlain(true); soft.enable(false); } catch { } }   // hand the old model back as it was
  vrmFor = a.vrm; soft = null; why = '';
  const vrm = a.vrm; if (!vrm) return; if (!a.jig?.length) { why = 'no chest or glute bones'; return; }
  if (!SoftJiggle) { const c = a.camera; SoftJiggle = makeSoftJiggle({ Vector3: c.position.constructor, Quaternion: c.quaternion.constructor, Matrix4: c.matrixWorld.constructor }); }
  const raw = n => { try { return vrm.humanoid.getRawBoneNode(n); } catch { return null; } };
  try {
    soft = new SoftJiggle(a.jig.map(x => x.j), vrm.springBoneManager, { hips: raw('hips'), chest: raw('chest'), upperChest: raw('upperChest'), leftUpperLeg: raw('leftUpperLeg'), rightUpperLeg: raw('rightUpperLeg') });
    if (!soft.items.length) { soft = null; why = 'no chest or glute bones'; }
  } catch (e) { console.warn('smart jiggle', e); soft = null; why = String(e?.message || e); }
  idFor = null; apply();
}
function apply() {
  if (!soft) { sync(); return; } const id = charId(), e = engineOf(id); idFor = id;
  soft.setSoft(smartSoftOf(id)); soft.setExaggerate(exOf(id));
  soft.setPlain(e !== 'smart'); soft.enable(e !== 'classic');
  sync();
}
// The model on stage may have changed since the last frame: catch up
function ensure() { const a = window.__av; if (a) { av = a; if (a.vrm !== vrmFor) build(a); else if (soft && charId() !== idFor) apply(); } }
export function available() { ensure(); return !!soft; }
export function shake() { shakeAt = performance.now(); }

// Each frame, from the engine (after her pose, before the other springs)
function tick(a, dt) {
  av = a;
  if (a.vrm !== vrmFor) build(a);
  if (soft && charId() !== idFor) apply();
  const vrm = a.vrm; if (!vrm) return;
  if (shakeAt != null || shk) {   // the Shake test: a hop, a sway and a twist, about 1.6 s
    const st = shakeAt != null ? (performance.now() - shakeAt) / 1000 : 9, on = st < 1.6, e = on ? Math.sin(Math.PI * Math.min(1, st / 1.6)) : 0;
    const y = on ? 0.045 * Math.abs(Math.sin(2 * Math.PI * 1.9 * st)) * e : 0, x = on ? 0.03 * Math.sin(2 * Math.PI * 1.25 * st) * e : 0, ry = on ? 0.22 * Math.sin(2 * Math.PI * 1.25 * st + 1) * e : 0, o = shk || { x: 0, y: 0, ry: 0 };
    vrm.scene.position.x += x - o.x; vrm.scene.position.y += y - o.y; vrm.scene.rotation.y += ry - o.ry;
    shk = on ? { x, y, ry } : null; if (!on) shakeAt = null;
    vrm.scene.updateMatrixWorld(true);
  }
  if (cam) camTick(a, dt);
  if (soft?.active) { try { soft.update(dt); } catch (e) { console.warn('smart jiggle', e); soft.enable(false); soft = null; } }
}

// ---------- Wardrobe: Classic | Smart | Both, a Shake button, and each engine's own sliders
const SHAKE_SVG = '<svg viewBox="0 0 24 24"><path d="m2 8 2 2-2 2 2 2-2 2"/><path d="m22 8-2 2 2 2-2 2 2 2"/><rect x="8" y="5" width="8" height="14" rx="2"/></svg>';
const STUDIO_SVG = '<svg viewBox="0 0 24 24"><path d="m12.296 3.464 3.02 3.956"/><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m6.18 5.276 3.1 3.899"/></svg>';
const PICK = `<div class="jeng"><div class="jseg" role="radiogroup" aria-label="Physics engine"><i class="jhl"></i><button type="button" role="radio" data-e="classic">Classic</button><button type="button" role="radio" data-e="smart">Smart</button><button type="button" role="radio" data-e="both">Both</button></div><button type="button" class="jshake" aria-label="Shake her to see it">${SHAKE_SVG}</button><button type="button" class="jshake jgo" aria-label="Open Goon Ultra Vision">${STUDIO_SVG}</button></div><p class="jcap jcc">Classic springs</p>`;
const slider = (cls, label) => `<div class="jin"><span class="jsp"></span><div class="jsl ${cls}" role="slider" aria-label="${label}" tabindex="0"><i class="tr"></i><i class="fi"></i><i class="th"></i></div></div>`;
const SMART = `<div class="jsm"><p class="jcap">Smart physics</p>${slider('jsf', 'Smart physics firmness')}<div class="jends"><span>Firm</span><span>Soft</span></div>${slider('jxl', 'Exaggerate')}<div class="jends"><span>Real</span><span>Max</span></div></div>`;
const SOFT_WORDS = ['Still', 'Subtle', 'Natural', 'Soft', 'Bouncy'];
function sync() {
  syncStudio();
  const w = document.querySelector('#wardsheet .wjig'), box = w?.querySelector('.jsm'); if (!box) return;
  const id = charId(), e = engineOf(id), x = exOf(id), sv = smartSoftOf(id), i = ENGINES.indexOf(e);
  w.dataset.engine = e; w.style.setProperty('--x', x); w.style.setProperty('--s', sv); w.style.setProperty('--ei', i);
  w.querySelectorAll('.jseg button').forEach(b => b.setAttribute('aria-checked', b.dataset.e === e));
  const xl = box.querySelector('.jxl'); xl.setAttribute('aria-valuenow', Math.round(x * 100)); xl.setAttribute('aria-valuetext', EX_WORDS[Math.round(x * 4)]);
  const sf = box.querySelector('.jsf'); sf.setAttribute('aria-valuenow', Math.round(sv * 100)); sf.setAttribute('aria-valuetext', SOFT_WORDS[Math.round(sv * 4)]);
  w.querySelector('.jv').textContent = e === 'smart' ? 'Smart · ' + EX_WORDS[Math.round(x * 4)] : e === 'both' ? 'Both' : 'Classic · ' + SOFT_WORDS[Math.round(classicOf(id) * 4)];
}
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch { } };
// a slider that follows the finger exactly (the knob stays 14 px inside each end)
function wireSlider(el, get, put) {
  let step = -1;
  const at = ev => { const r = el.getBoundingClientRect(); return (ev.clientX - r.left - 14) / (r.width - 28); };
  const set = v => { v = Math.round(Math.max(0, Math.min(1, v)) * 100) / 100; put(v); sync(); const s = Math.round(v * 4); if (s !== step) { if (step >= 0) buzz(6); step = s; } };
  el.addEventListener('pointerdown', ev => { ensure(); el.setPointerCapture?.(ev.pointerId); el.classList.add('on'); step = Math.round(get() * 4); set(at(ev)); });
  el.addEventListener('pointermove', ev => { if (el.classList.contains('on')) set(at(ev)); });
  const up = () => { if (!el.classList.contains('on')) return; el.classList.remove('on'); shake(); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('keydown', ev => { const d = ev.key === 'ArrowRight' ? 0.05 : ev.key === 'ArrowLeft' ? -0.05 : 0; if (!d) return; ev.preventDefault(); set(get() + d); shake(); });
}
function mount() {
  const jbi = document.querySelector('#wardsheet .wjig .jbi'); if (!jbi || jbi.querySelector('.jsm')) return;
  jbi.insertAdjacentHTML('afterbegin', PICK); jbi.insertAdjacentHTML('beforeend', SMART);
  jbi.querySelectorAll('.jseg button').forEach(b => b.addEventListener('click', () => {
    ensure(); const id = charId(); if (engineOf(id) === b.dataset.e) return;
    store.set('jigengine_' + id, b.dataset.e); apply(); buzz(8); shake();
  }));
  jbi.querySelector('.jshake').addEventListener('click', shake);
  jbi.querySelector('.jgo').addEventListener('click', openStudio);
  wireSlider(jbi.querySelector('.jxl'), () => exOf(charId()), v => { store.set('jigx_' + charId(), v); soft?.setExaggerate(v); });
  wireSlider(jbi.querySelector('.jsf'), () => smartSoftOf(charId()), v => { store.set('jigsoft_' + charId(), v); soft?.setSoft(v); });
  // releasing the engine's own (classic) Firm/Soft slider shows her moving too
  const cl = jbi.querySelector(':scope > .jin .jsl'); cl?.addEventListener('pointerup', () => { sync(); shake(); }); cl?.addEventListener('pointermove', () => { if (cl.classList.contains('on')) sync(); });
  sync();
}
if (typeof window !== 'undefined') {
  window.__softJig = { tick, shake, available, save, openStudio, closeStudio, view: v => goView(v), get state() { return soft; }, get why() { return why; } };
  // the wardrobe panel is made the first time it opens; add the controls then, and refresh them on every open
  new MutationObserver(() => { mount(); const sh = document.getElementById('wardsheet'); if (sh && !sh.hidden && sh.__sjSeen !== sh.className) { sh.__sjSeen = sh.className; ensure(); sync(); } })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
}

// Icons: Lucide (lucide.dev, ISC license): person-standing, shirt, rotate-3d, iteration-cw, redo-2, vibrate, clapperboard.
// ---------- Physics studio: a small card instead of the whole wardrobe, and camera views that glide around her
// The camera is flown on an arc (angle, height, distance, look-at point eased separately), so going from her front
// to behind her swings around her instead of cutting through her. Dragging to look around still works on top.
const VIEWS = [
  ['full', 'Full', '<path d="M12 8v6"/><path d="m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21"/><path d="M5 6s3.5 2 7 2 7-2 7-2"/><circle cx="12" cy="4" r="1" fill="currentColor"/>'],
  ['chest', 'Chest', '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"/>'],
  ['angle', 'Angle', '<path d="m15.194 13.707 3.814 1.86-1.86 3.814"/><path d="M16.472 7.528A5 10 0 1 0 13 21.798"/><path d="M21.798 11A10 5 0 1 0 19 15.57"/>'],
  ['side', 'Side', '<path d="M4 10a8 8 0 1 1 8 8H4"/><path d="m8 22-4-4 4-4"/>'],
  ['back', 'Behind', '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"/>'],
];
const D2R = Math.PI / 180;
let studio = null, view = 'full';
function bonesOf(a) {
  const H = a.vrm?.humanoid; if (!H) return null;
  const n = k => { try { return H.getNormalizedBoneNode(k); } catch { return null; } };
  const V = a.camera.position.constructor, at = b => b ? b.getWorldPosition(new V()) : null;
  const hips = at(n('hips')), chest = at(n('upperChest') || n('chest') || n('spine')), head = at(n('head'));
  return hips && chest && head ? { hips, chest, head, V } : null;
}
// where each view looks from: yaw (0 = in front of her), distance, height above the look point, look point
function viewOf(a, v) {
  const B = bonesOf(a); if (!B) return null;
  const fov = a.camera.fov * D2R, fit = h => h / (2 * Math.tan(fov / 2)), hy = B.head.y, full = fit(a.camera.aspect < 0.8 ? 2.3 : 1.9);
  const mid = (p, q, t) => new B.V().copy(p).lerp(q, t);
  switch (v) {
    case 'chest': return { yaw: 0, dist: fit(0.72), up: 0.06, look: mid(B.chest, B.head, 0.05).setX(0).setZ(0) };
    case 'angle': return { yaw: 38, dist: fit(1.15), up: 0.12, look: mid(B.hips, B.chest, 0.55).setX(0).setZ(0) };
    case 'side': return { yaw: 90, dist: fit(1.2), up: 0.05, look: mid(B.hips, B.chest, 0.5).setX(0).setZ(0) };
    case 'back': return { yaw: 180, dist: fit(0.85), up: 0.14, look: mid(B.hips, B.chest, 0.1).setX(0).setZ(0) };
    default: return { yaw: 0, dist: full, up: hy * 0.95 - hy * 0.52, look: new B.V(0, hy * 0.52, 0) };
  }
}
function goView(v) {
  const a = window.__av; if (!a?.vrm) return;
  view = v; const t = viewOf(a, v); if (!t) return;
  if (!cam) {   // start from wherever the camera is now
    const p = a.camera.position, l = a.camLook || t.look;
    cam = { yaw: Math.atan2(p.x - l.x, p.z - l.z) / D2R, dist: Math.hypot(p.x - l.x, p.z - l.z), up: p.y - l.y, look: l.clone(), t };
  }
  cam.t = t; cam.release = false;
  document.querySelectorAll('#jstudio .jcam').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
}
function camTick(a, dt) {
  const t = cam.t; if (!t) return;
  const live = viewOf(a, view); if (live) t.look.lerp(live.look, 1 - Math.exp(-dt * 2));   // follow her gently if she moves
  const k = 1 - Math.exp(-dt * 3.2), dy = ((t.yaw - cam.yaw + 540) % 360) - 180;
  cam.yaw += dy * k; cam.dist += (t.dist - cam.dist) * k; cam.up += (t.up - cam.up) * k; cam.look.lerp(t.look, k);
  // a little extra distance mid-swing, so the camera arcs wide around her instead of brushing past
  const swing = Math.min(1, Math.abs(dy) / 120), d = cam.dist + 0.35 * swing * Math.sin(Math.min(1, Math.abs(dy) / 180) * Math.PI);
  const pos = new cam.look.constructor(Math.sin(cam.yaw * D2R) * d, cam.up, Math.cos(cam.yaw * D2R) * d).add(cam.look);
  a.camTarget = { pos: pos.clone(), look: cam.look.clone() }; a.camBase = pos.clone(); a.camLook = cam.look.clone();
  if (cam.release && Math.abs(dy) < 0.5 && Math.abs(t.dist - cam.dist) < 0.01) { cam = null; try { a.frame(); } catch { } }   // back home: hand the camera back
}
function studioHTML() {
  const row = (cls, label, eng) => `<div class="jrw" data-eng="${eng}"><span class="jrl">${label}</span><div class="jsl ${cls}" role="slider" aria-label="${label}" tabindex="0"><i class="tr"></i><i class="fi"></i><i class="th"></i></div><span class="jrv"></span></div>`;
  return `<div class="jsc glass"><div class="jst"><b>Goon Ultra Vision</b><button type="button" class="jsdone">Done</button></div>
<div class="jcams">${VIEWS.map(([v, l, d]) => `<button type="button" class="jcam" data-v="${v}" aria-pressed="false"><svg viewBox="0 0 24 24">${d}</svg><span>${l}</span></button>`).join('')}</div>
<div class="jeng"><div class="jseg" role="radiogroup" aria-label="Physics engine"><i class="jhl"></i><button type="button" role="radio" data-e="classic">Classic</button><button type="button" role="radio" data-e="smart">Smart</button><button type="button" role="radio" data-e="both">Both</button></div><button type="button" class="jshake" aria-label="Shake her to see it">${SHAKE_SVG}</button></div>
<div class="jrows">${row('jcl', 'Classic', 'classic')}${row('jsf', 'Softness', 'smart')}${row('jxl', 'Bounce', 'smart')}</div></div>`;
}
function syncStudio() {
  const st = document.getElementById('jstudio'); if (!st || st.hidden) return;
  const id = charId(), e = engineOf(id), x = exOf(id), sv = smartSoftOf(id), cv = classicOf(id), c = st.querySelector('.jsc');
  c.dataset.engine = e; c.style.setProperty('--x', x); c.style.setProperty('--s', sv); c.style.setProperty('--v', cv); c.style.setProperty('--ei', ENGINES.indexOf(e));
  c.querySelectorAll('.jseg button').forEach(b => b.setAttribute('aria-checked', b.dataset.e === e));
  c.querySelector('.jcl').closest('.jrw').querySelector('.jrv').textContent = SOFT_WORDS[Math.round(cv * 4)];
  c.querySelector('.jsf').closest('.jrw').querySelector('.jrv').textContent = SOFT_WORDS[Math.round(sv * 4)];
  c.querySelector('.jxl').closest('.jrw').querySelector('.jrv').textContent = EX_WORDS[Math.round(x * 4)];
}
function buildStudio() {
  let st = document.getElementById('jstudio'); if (st) return st;
  st = document.createElement('div'); st.id = 'jstudio'; st.hidden = true; st.innerHTML = studioHTML(); document.body.appendChild(st);
  st.querySelector('.jsdone').addEventListener('click', closeStudio);
  st.querySelectorAll('.jcam').forEach(b => b.addEventListener('click', () => { goView(b.dataset.v); buzz(8); }));
  st.querySelector('.jshake').addEventListener('click', shake);
  st.querySelectorAll('.jseg button').forEach(b => b.addEventListener('click', () => {
    ensure(); const id = charId(); if (engineOf(id) === b.dataset.e) return;
    store.set('jigengine_' + id, b.dataset.e); apply(); buzz(8); shake();
  }));
  wireSlider(st.querySelector('.jcl'), () => classicOf(charId()), v => { store.set('jiggle_' + charId(), v); try { window.__av?.setJiggle(v); } catch { } });
  wireSlider(st.querySelector('.jsf'), () => smartSoftOf(charId()), v => { store.set('jigsoft_' + charId(), v); soft?.setSoft(v); });
  wireSlider(st.querySelector('.jxl'), () => exOf(charId()), v => { store.set('jigx_' + charId(), v); soft?.setExaggerate(v); });
  return st;
}
export function openStudio() {
  ensure();
  const sh = document.getElementById('wardsheet'), fc = sh ? getComputedStyle(sh).getPropertyValue('--fc') : '';
  if (sh && !sh.hidden) sh.click();   // the wardrobe steps aside (a tap on its backdrop closes it)
  const st = buildStudio(); if (fc) st.style.setProperty('--fc', fc.trim());
  setTimeout(() => {
    st.hidden = false; document.body.classList.add('jstudio-on'); syncStudio();
    requestAnimationFrame(() => st.classList.add('open'));
    try { window.__av?.setLift(0.14, 1); } catch { }
    goView(view === 'full' ? 'chest' : view);
  }, sh && !sh.hidden ? 380 : 0);
}
export function closeStudio() {
  const st = document.getElementById('jstudio'); if (!st || st.hidden) return;
  st.classList.remove('open'); document.body.classList.remove('jstudio-on');
  try { window.__av?.setLift(0, 1); } catch { }
  goView('full'); view = 'full'; if (cam) cam.release = true;
  setTimeout(() => { if (!st.classList.contains('open')) st.hidden = true; }, 420);
}
