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
import { makeSoftJiggle } from '../src/softjiggle.js?v=685';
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

let SoftJiggle = null, soft = null, vrmFor = null, idFor = null, av = null, shakeAt = null, shk = null, why = '';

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
  if (soft?.active) { try { soft.update(dt); } catch (e) { console.warn('smart jiggle', e); soft.enable(false); soft = null; } }
}

// ---------- Wardrobe: Classic | Smart | Both, a Shake button, and each engine's own sliders
const SHAKE_SVG = '<svg viewBox="0 0 24 24"><path d="M3 12h2l2-5 3 10 3-12 3 12 2-5h3"/></svg>';
const PICK = `<div class="jeng"><div class="jseg" role="radiogroup" aria-label="Physics engine"><i class="jhl"></i><button type="button" role="radio" data-e="classic">Classic</button><button type="button" role="radio" data-e="smart">Smart</button><button type="button" role="radio" data-e="both">Both</button></div><button type="button" class="jshake" aria-label="Shake her to see it">${SHAKE_SVG}</button></div><p class="jcap jcc">Classic springs</p>`;
const slider = (cls, label) => `<div class="jin"><span class="jsp"></span><div class="jsl ${cls}" role="slider" aria-label="${label}" tabindex="0"><i class="tr"></i><i class="fi"></i><i class="th"></i></div></div>`;
const SMART = `<div class="jsm"><p class="jcap">Smart physics</p>${slider('jsf', 'Smart physics firmness')}<div class="jends"><span>Firm</span><span>Soft</span></div>${slider('jxl', 'Exaggerate')}<div class="jends"><span>Real</span><span>Max</span></div></div>`;
const SOFT_WORDS = ['Still', 'Subtle', 'Natural', 'Soft', 'Bouncy'];
function sync() {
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
  wireSlider(jbi.querySelector('.jxl'), () => exOf(charId()), v => { store.set('jigx_' + charId(), v); soft?.setExaggerate(v); });
  wireSlider(jbi.querySelector('.jsf'), () => smartSoftOf(charId()), v => { store.set('jigsoft_' + charId(), v); soft?.setSoft(v); });
  // releasing the engine's own (classic) Firm/Soft slider shows her moving too
  const cl = jbi.querySelector(':scope > .jin .jsl'); cl?.addEventListener('pointerup', () => { sync(); shake(); }); cl?.addEventListener('pointermove', () => { if (cl.classList.contains('on')) sync(); });
  sync();
}
if (typeof window !== 'undefined') {
  window.__softJig = { tick, shake, available, save, get state() { return soft; }, get why() { return why; } };
  // the wardrobe panel is made the first time it opens; add the controls then, and refresh them on every open
  new MutationObserver(() => { mount(); const sh = document.getElementById('wardsheet'); if (sh && !sh.hidden && sh.__sjSeen !== sh.className) { sh.__sjSeen = sh.className; ensure(); sync(); } })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
}
