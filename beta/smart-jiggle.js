// V6.11.0 Body Mass: body physics for adult characters. The wardrobe has one row at the end of its list (on/off, Bounce, the studio);
// everything to tune lives in the studio, in two halves that work on their own:
//   Chest:         Classic (the spring bones she came with), Smart (../src/softjiggle.js) or Both, as before.
//   Butt & thighs: Body Mass (../src/bodymass.js: hips, butt and thighs as one connected soft mass, no butt bones
//                  needed), Smart Jiggle (../src/flesh.js: a real volume of soft tissue, squashes and ripples) or Original (her own butt bones, moved by the engine picked for the chest, as before).
//   Body shape:    (V6.28.12 hips, V6.28.14 shoulders) not physics: how her hips and shoulders are shaped when she moves (hip-shape.js),
//                  one switch for both, with its own cameras and test moves (workout.js). It only lives in this studio. Turning Jiggle physics off doesn't turn it off.
// V6.66.0 True Weight: her chest also rests the way gravity wants it in any pose (../src/softjiggle.js, weigh), in Classic, Smart and Both.
// No switch: it is part of the jiggle, and Classic's or Smart's own sliders say how much she gives.
// Only for characters marked 18+ in the Cast, never for the built-in Shibu: for everyone else the chest and butt hold
// still and the card isn't shown (hair and clothes move as always). start.js gives __betaAdult() and calls
// window.__softJig.tick(avatar, dt) each frame, after her pose is set and before the hair and cloth springs run.
import { makeSoftJiggle } from '../src/softjiggle.js?v=6660';
import { makeBodyMass } from '../src/bodymass.js?v=61336';
import { makeFlesh } from '../src/flesh.js?v=61336';
import { records } from './storage.js?v=535';
import * as core from './body-core.js?v=6150';
import * as shape from './hip-shape.js?v=62820';
import { play as playMove, MOVES } from './workout.js?v=62820';
import { dance } from './studio-dance.js?v=6610';

// Settings live in memory first (shared with the engine's own settings), so a tap always takes effect, even when
// the phone's browser storage is full and refuses writes. They're also saved to the beta's database, which has room.
const mem = () => window.__betaMem || (window.__betaMem = new Map());
const store = {
  get(k, d) { try { const m = mem(), t = m.has(k) ? m.get(k) : localStorage.getItem('cmp_' + k); return t ? JSON.parse(t) : d; } catch { return d; } },
  set(k, v) { const t = JSON.stringify(v); mem().set(k, t); try { localStorage.setItem('cmp_' + k, t); } catch { } save(); },
};
const DB_KEY = 'settings/jiggle';
let saveT = 0, ready = false;
function save() {   // every jiggle setting (ours and the engine's Firm/Soft) in one record, a moment after the last change
  clearTimeout(saveT); if (!ready) return;   // not before the saved ones are back, or it would write over the other characters' settings
  saveT = setTimeout(() => {
    const all = {}; for (const [k, t] of mem()) if (/^jig/.test(k)) all[k] = t;
    records('readwrite', s => s.put(all, DB_KEY)).catch(() => { });
  }, 400);
}
records('readonly', s => s.get(DB_KEY)).then(all => {   // bring back what was saved (memory wins over a stale or full storage)
  if (!all || typeof all !== 'object') return;
  const m = mem(); for (const [k, t] of Object.entries(all)) if (!m.has(k) && typeof t === 'string') m.set(k, t);
  idFor = null; sync();
}).catch(() => { }).finally(() => { ready = true; save(); });
const charId = () => { try { return window.__betaChar?.() || ''; } catch { return ''; } };
const ENGINES = ['classic', 'smart', 'both'];
const isShibu = () => { const m = window.__av?.vrm?.meta; return /shibu/i.test((m?.title || '') + (m?.name || '')); };   // also when her file is imported under another name
const adult = () => { try { return window.__betaAdult?.() === true && !isShibu(); } catch { return false; } };
const onOf = id => store.get('jigon_' + id, true) !== false;
const BODY = ['old', 'mass', 'flesh'], bodyOf = id => { const v = store.get('jigbody_' + id, 'mass'); return BODY.includes(v) ? v : 'mass'; };
const engineOf = id => {
  const e = store.get('jigengine_' + id, null); if (ENGINES.includes(e)) return e;
  const sm = !!store.get('jigsmart_' + id, false), pl = store.get('jigplain_' + id, true) !== false;   // from V6.8.3's two switches
  return sm ? (pl ? 'both' : 'smart') : 'classic';
};
const exOf = id => store.get('jigx_' + id, 0), smartSoftOf = id => store.get('jigsoft_' + id, 0.5);
// the classic Firm/Soft knob belongs to the engine, which keeps it under its own name
const classicOf = id => { const v = +store.get('jiggle_' + id, 0.5); return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0.5; };
const bodySoftOf = id => store.get('jigbsoft_' + id, 0.5), bodyExOf = id => store.get('jigbx_' + id, 0.4);
const EX_WORDS = ['Real', 'Lively', 'Bouncy', 'Bold', 'Max'];

let BodyMass = null, Flesh = null, body = null, bodyFor = null, made = {};   // made: the engines already measured for this model
let cam = null, SoftJiggle = null, soft = null, vrmFor = null, idFor = null, av = null, shakeAt = null, shk = null, why = '';

function build(a) {
  if (soft && vrmFor !== a.vrm) { try { soft.setPlain(true); soft.enable(false); soft.release(); } catch { } }   // hand the old model back as it was
  vrmFor = a.vrm; soft = null; why = '';
  const vrm = a.vrm; if (!vrm) return; av = a; if (!a.jig?.length) { why = 'no chest or glute bones'; idFor = null; apply(); return; }
  if (!SoftJiggle) { const c = a.camera; SoftJiggle = makeSoftJiggle({ Vector3: c.position.constructor, Quaternion: c.quaternion.constructor, Matrix4: c.matrixWorld.constructor }); }
  const raw = n => { try { return vrm.humanoid.getRawBoneNode(n); } catch { return null; } };
  try {
    soft = new SoftJiggle(a.jig.map(x => x.j), vrm.springBoneManager, { hips: raw('hips'), chest: raw('chest'), upperChest: raw('upperChest'), leftUpperLeg: raw('leftUpperLeg'), rightUpperLeg: raw('rightUpperLeg') });
    if (!soft.items.length) { soft = null; why = 'no chest or glute bones'; }
  } catch (e) { console.warn('smart jiggle', e); soft = null; why = String(e?.message || e); }
  idFor = null; apply();
}
// Made the first time Body is picked for this model: measuring her takes a moment, and most frames don't need it
function bodyOn(on) {
  const vrm = av?.vrm || window.__av?.vrm; if (!vrm) return;
  if (bodyFor !== vrm) { for (const b of Object.values(made)) try { b?.dispose(); } catch { } made = {}; body = null; bodyFor = vrm; }
  const kind = bodyOf(charId()) === 'flesh' ? 'flesh' : 'mass';
  if (on && !(kind in made)) {
    made[kind] = null;
    try {
      if (!BodyMass) {
        const a = av || window.__av; let sk = null, geo = null; vrm.scene.traverse(o => { if (o.isSkinnedMesh) { sk ||= o.skeleton; if (o.geometry.index) geo ||= o.geometry; } });
        if (!sk || !geo) throw Error('no skinned mesh'); if (!sk.boneTexture) sk.computeBoneTexture();
        let BA = geo.index.constructor; while (Object.getPrototypeOf(BA).prototype?.isBufferAttribute) BA = Object.getPrototypeOf(BA);   // the plain BufferAttribute, not Uint16BufferAttribute
        const T = { Vector3: a.camera.position.constructor, Matrix4: a.camera.matrixWorld.constructor, BufferAttribute: BA, DataTexture: sk.boneTexture.constructor };
        BodyMass = makeBodyMass(T); Flesh = makeFlesh(T, BodyMass);
      }
      const t0 = performance.now(), b = new (kind === 'flesh' ? Flesh : BodyMass)(vrm); if (b.ok) made[kind] = b; else console.warn('body physics', b.why);
      const first = Object.values(made).find(x => x && x !== b); if (b.ok && first) b.share(first);   // both drive the same skin
      console.debug('body physics', kind, 'ms', Math.round(performance.now() - t0));
    } catch (e) { console.warn('body physics', e); }
  }
  for (const [k, b] of Object.entries(made)) if (b && (!on || k !== kind)) b.enable(false);
  body = made[kind] || null;
  if (body) { const id = charId(); body.setSoft(bodySoftOf(id)); body.setExaggerate(bodyExOf(id)); body.enable(on); }
}
// which character and switch the settings were last applied for
const keyNow = () => charId() + (adult() ? '+' : '');
function apply() {
  const id = charId(), e = engineOf(id), on = adult() && onOf(id), mass = on && bodyOf(id) !== 'old'; idFor = keyNow();
  bodyOn(mass);
  if (soft) {
    soft.setSoft(smartSoftOf(id)); soft.setExaggerate(exOf(id)); soft.setDroop(classicOf(id));
    soft.setPart('chest', on); soft.setPart('glute', on && !(mass && body));   // her own butt bones rest while Body Mass moves her
    soft.setPlain(on && e !== 'smart'); soft.enable(on && e !== 'classic');
  }
  if (!on) closeStudio();
  sync();
}
// The model on stage may have changed since the last frame: catch up
function ensure() { const a = window.__av; if (a) { av = a; if (a.vrm !== vrmFor) build(a); else if (keyNow() !== idFor) apply(); } }
export function available() { ensure(); return adult() && (!!soft || !!body); }
export function shake() { if (!adult()) return; shakeAt = performance.now(); }

// V6.63.4 Soft Touch (touch-soft.js): a finger on a soft area. Adult characters only (adult() excludes Shibu),
// and only while Jiggle physics is on for her — its switch still means off. Smart/Both already run the mass
// the touch moves. Classic-only borrows Smart for the touch and the settle (about 1.6 s, tips keep their
// classic swing, so it looks like Both), then apply() hands her back exactly as she was.
let touchRestoreAt = 0;
const softItems = () => { ensure(); if (!adult() || !soft || !onOf(charId())) return null; const it = soft.items.filter(x => x.kind === 'chest'); return it.length ? it : null; };
function softAt(a, x, y) {   // is the finger on a soft mass? Returns which one, or null (then the torso push has it)
  const items = softItems(); if (!items || !a?.camera) return null;
  let best = null;
  for (let i = 0; i < items.length; i++) {
    const it = items[i]; it.parent.updateWorldMatrix(true, false);
    const c = soft.middle(it, it.centre.clone());
    const out = it.out.clone().applyQuaternion(it.parent.getWorldQuaternion(a.camera.quaternion.clone()));
    if (out.dot(a.camera.position.clone().sub(c)) <= 0) continue;   // her back is to you: nothing to touch
    const dist = c.distanceTo(a.camera.position), p = c.clone().project(a.camera);
    const cx = (p.x + 1) / 2 * innerWidth, cy = (1 - p.y) / 2 * innerHeight;
    const r = Math.max(38, Math.min(115, it.size * innerHeight / (2 * Math.tan(a.camera.fov * Math.PI / 360) * dist / a.camera.zoom) * 1.15));
    const d = Math.hypot(x - cx, y - cy);
    if (d <= r && (!best || d < best.d)) best = { i, d, dist, size: it.size };
  }
  return best;
}
function softTouch(a, i, phase, dx, dy, vx, vy, scale) {
  const items = softItems(); const it = items?.[i]; if (!it) return false;
  if (engineOf(charId()) === 'classic') { soft.setPlain(true); soft.enable(true); touchRestoreAt = performance.now() + 1600; }
  it.parent.updateWorldMatrix(true, false);
  const Q = it.parent.getWorldQuaternion(a.camera.quaternion.clone());
  const out = it.out.clone().applyQuaternion(Q), up = it.up.clone().applyQuaternion(Q);
  const right = new out.constructor(1, 0, 0).transformDirection(a.camera.matrixWorld);
  const camUp = new out.constructor(0, 1, 0).transformDirection(a.camera.matrixWorld);
  if (phase === 'down') soft.nudge(it, out.clone().multiplyScalar(-1).addScaledVector(up, .18), .36);   // the dent
  else if (phase === 'drag') {
    const off = right.multiplyScalar(dx * scale).addScaledVector(camUp, -dy * scale);
    off.addScaledVector(out, Math.min(Math.hypot(dx, dy) * scale * .35, it.size * .18));   // dragging also brings it a little toward you
    soft.holdTo(it, off);
  } else if (phase === 'tap') { soft.holdTo(it, null); soft.nudge(it, out.addScaledVector(up, .35), .52); }   // the return off your finger
  else if (phase === 'throw') {
    soft.holdTo(it, null);
    const dir = right.multiplyScalar(vx * scale).addScaledVector(camUp, -vy * scale).addScaledVector(out, .22);
    soft.nudge(it, dir, Math.min(.55, Math.hypot(vx, vy) * scale + .16));
  } else soft.holdTo(it, null);
  if (touchRestoreAt) touchRestoreAt = performance.now() + 1600;
  return true;
}

// Each frame, from the engine (after her pose, before the other springs)
function tick(a, dt) {
  av = a;
  if (a.vrm !== vrmFor) build(a);
  if (keyNow() !== idFor) apply();
  const vrm = a.vrm; if (!vrm) return;
  if (shakeAt != null || shk) {   // the Shake test: a hop, a sway and a twist, about 1.6 s
    const st = shakeAt != null ? (performance.now() - shakeAt) / 1000 : 9, on = st < 1.6, e = on ? Math.sin(Math.PI * Math.min(1, st / 1.6)) : 0;
    const y = on ? 0.045 * Math.abs(Math.sin(2 * Math.PI * 1.9 * st)) * e : 0, x = on ? 0.03 * Math.sin(2 * Math.PI * 1.25 * st) * e : 0, ry = on ? 0.22 * Math.sin(2 * Math.PI * 1.25 * st + 1) * e : 0, o = shk || { x: 0, y: 0, ry: 0 };
    vrm.scene.position.x += x - o.x; vrm.scene.position.y += y - o.y; vrm.scene.rotation.y += ry - o.ry;
    shk = on ? { x, y, ry } : null; if (!on) shakeAt = null;
    vrm.scene.updateMatrixWorld(true);
  }
  if (touchRestoreAt && performance.now() > touchRestoreAt) { touchRestoreAt = 0; apply(); }   // V6.63.4: Classic resumes
  if (cam) camTick(a, dt);
  const pr = window.__jigProbe, t0 = pr ? performance.now() : 0;   // physics-check.js: which part costs what
  if (soft?.alive) { try { soft.update(dt); } catch (e) { console.warn('smart jiggle', e); soft.enable(false); soft.release(); soft = null; } }
  if (body?.on && !pr && window.__danceAhead?.still(a)) { const D = body.data, k = Math.exp(-dt * 6); for (let i = 0; i < D.length; i++) D[i] *= k; body.ready = false; }   // V6.25.0: Low, in a song, dances not prepared yet
  else if (body?.on && (!pr || pr.sim)) { try { if (!core.step(body, dt)) { vrm.scene.updateMatrixWorld(true); body.update(dt); } } catch (e) { console.warn('body physics', e); body.enable(false); } }
  if (pr) { if (body?.U) body.U.on.value = body.on && pr.skin ? 1 : 0; pr.cpu += performance.now() - t0; pr.n++; }
}

// ---------- Wardrobe: Classic | Smart | Both, a Shake button, and each engine's own sliders
const SHAKE_SVG = '<svg viewBox="0 0 24 24"><path d="m2 8 2 2-2 2 2 2-2 2"/><path d="m22 8-2 2 2 2-2 2 2 2"/><rect x="8" y="5" width="8" height="14" rx="2"/></svg>';
const STUDIO_SVG = '<svg viewBox="0 0 24 24"><path d="m12.296 3.464 3.02 3.956"/><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m6.18 5.276 3.1 3.899"/></svg>';
// The last section of the wardrobe's own list: a row like every other, and when it's on, one small line under it
const ROW = `<h5>Physics</h5><label class="wrow jxr"><span>Jiggle physics</span><span class="wsw"><input type="checkbox" class="wsi jxon" aria-label="Jiggle physics"><i class="tr"></i><b class="kn"></b></span></label>
<div class="jxb"><div class="jxbi"><div class="jxl"><p>Her body has weight. Bounce her, or fine-tune it in the studio.</p>
<button type="button" class="jxt" aria-label="Bounce her">${SHAKE_SVG}</button><button type="button" class="jxgo" aria-label="Open the studio, Goon Ultra Vision">${STUDIO_SVG}<span>Studio</span></button></div></div></div>`;
const SOFT_WORDS = ['Still', 'Subtle', 'Natural', 'Soft', 'Bouncy'];
const hasChest = () => !!soft?.kinds.includes('chest'), hasButt = () => !!soft?.kinds.includes('glute');
function sync() {
  syncStudio();
  const box = document.querySelector('#wardsheet .jx'); if (!box) return;
  const ok = adult(), on = ok && onOf(charId());
  box.hidden = !ok; box.classList.toggle('on', on); box.querySelector('.jxon').checked = on; box.querySelector('.jxb').inert = !on;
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
// The engine redraws the list whenever clothes change, so the section is put back at its end each time. (Its own folded
// panel below the list has to stay in the page, because the engine keeps updating it; it isn't shown.)
function mount() {
  const list = document.querySelector('#wardsheet .wlist'); if (!list || list.querySelector('.jx')) return;
  const box = document.createElement('div'); box.className = 'jx'; box.innerHTML = ROW; list.appendChild(box);
  box.querySelector('.jxon').addEventListener('change', ev => {
    ev.stopPropagation(); const on = ev.target.checked; ensure(); store.set('jigon_' + charId(), on); apply(); buzz(8); if (!on) return;
    shake(); setTimeout(() => list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' }), 320);   // the line that just opened comes into view
  });
  box.querySelector('.jxt').addEventListener('click', () => { buzz(8); shake(); });
  box.querySelector('.jxgo').addEventListener('click', () => openStudio());
  sync();
}
if (typeof window !== 'undefined') {
  window.__softJig = { tick, apply, softAt, softTouch, core: core.info, signature() { const id = charId(); return !adult() || !onOf(id) ? 'off' : [engineOf(id), smartSoftOf(id), exOf(id), classicOf(id), bodyOf(id), bodySoftOf(id), bodyExOf(id), 'weight'].join(); }, chest(on) { soft?.setPart('chest', on); }, shake, available, save, openStudio, closeStudio, view: v => goView(v), settle(vrm) { try { return soft && vrm === vrmFor ? soft.settle() : null; } catch (e) { console.warn('weight', e); return null; } }, step(vrm, dt) { if (soft?.alive && vrm === vrmFor) soft.update(dt); }, get state() { return soft; }, get body() { return body; }, get why() { return why; } };
  // the wardrobe panel is made the first time it opens; add the controls then, and refresh them on every open
  // V6.48.0: only the wardrobe itself is watched. Before, it was the whole page, and every changing number in a dance set this off
  const fresh = () => { mount(); const sh = document.getElementById('wardsheet'); if (sh && !sh.hidden && sh.__sjSeen !== sh.className) { sh.__sjSeen = sh.className; ensure(); sync(); } };
  const look = () => { const sh = document.getElementById('wardsheet'); if (!sh) return void setTimeout(look, 500); new MutationObserver(fresh).observe(sh, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] }); fresh(); };
  look();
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
// Butt & thighs has its own cameras. They all circle her butt, centred in the free space above the card.
// [name, label, icon, yaw (180 = behind), height in thigh lengths that fits in the free space, camera height per metre of distance]
const BVIEWS = [
  ['b-back', 'Behind', VIEWS[4][2], 180, 2.1, .06],
  ['b-close', 'Close-up', '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="3"/>', 180, 1.3, .03],
  ['b-angle', 'Angle', VIEWS[2][2], 142, 1.65, .16],
  ['b-low', 'Low', '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>', 198, 1.65, -.22],
  ['b-side', 'Side', VIEWS[3][2], 92, 1.65, .04],
];
// Body shape: the same cameras, first one far enough away for a whole squat or toe touch. After an arm exercise they look at her shoulders
const SVIEWS = [
  ['s-full', 'Whole', VIEWS[0][2], 112, 4.7, .05],
  ['s-side', 'Side', VIEWS[3][2], 92, 2.5, .04],
  ['s-angle', 'Angle', VIEWS[2][2], 142, 2.3, .14],
  ['s-back', 'Behind', VIEWS[4][2], 180, 2.5, .05],
  ['s-close', 'Close-up', BVIEWS[1][2], 128, 1.6, .06],
];
const ARMVIEWS = { 's-full': [0, 5.4, .04], 's-side': [92, 3.6, .02], 's-angle': [38, 3.6, .06], 's-back': [180, 3.6, .04], 's-close': [150, 2.5, .05] };
let onArms = false;
const partView = { chest: 'chest', body: 'b-back', shape: 's-full' };   // each half remembers the camera you left it on
const D2R = Math.PI / 180;
let studio = null, view = 'full';
function bonesOf(a) {
  const H = a.vrm?.humanoid; if (!H) return null;
  const n = k => { try { return H.getNormalizedBoneNode(k); } catch { return null; } };
  const V = a.camera.position.constructor, at = b => b ? b.getWorldPosition(new V()) : null;
  const hips = at(n('hips')), chest = at(n('upperChest') || n('chest') || n('spine')), head = at(n('head'));
  return hips && chest && head ? { hips, chest, head, V } : null;
}
const LIFT = 0.14;   // how far the picture itself is moved up while the studio is open
function buttView(a, v) {
  const row = [...BVIEWS, ...SVIEWS].find(b => b[0] === v), H = a.vrm?.humanoid; if (!row || !H) return null;
  const V = a.camera.position.constructor, at = n => { const b = H.getRawBoneNode(n); return b ? b.getWorldPosition(new V()) : null; };
  const l = at('leftUpperLeg'), r = at('rightUpperLeg'), k = at('leftLowerLeg'); if (!l || !r || !k) return null;
  const L = body?.L || l.distanceTo(k), look = l.clone().add(r).multiplyScalar(.5), up = onArms && ARMVIEWS[v]; let [, , , yaw, tall, rise] = row; if (up) [yaw, tall, rise] = up;
  look.y += ((body?.apex ?? 0) - .06) * L; const back = 180 * D2R; look.x += Math.sin(back) * .12 * L; look.z += Math.cos(back) * .12 * L;
  if (up) { const a1 = at('leftUpperArm'), a2 = at('rightUpperArm'); if (a1 && a2) { look.x = (a1.x + a2.x) / 2; look.z = (a1.z + a2.z) / 2; look.y = (a1.y + a2.y) / 2 + (v === 's-full' ? -.35 : .35) * L; } }
  const card = document.querySelector('#jstudio .jsc')?.offsetHeight || 0, covered = Math.min(.65, (card + 10) / innerHeight), tan = Math.tan(a.camera.fov * D2R / 2);
  const dist = tall * L / (1 - covered) / (2 * tan);
  look.y -= Math.max(0, covered - 2 * LIFT) * tan * dist;   // up into the middle of what the card leaves free
  return { yaw, dist, up: Math.max(rise * dist, .1 - look.y), look };
}
// where each view looks from: yaw (0 = in front of her), distance, height above the look point, look point
function viewOf(a, v) {
  if (v.startsWith('b-') || v.startsWith('s-')) return buttView(a, v);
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
  const a = window.__av; if (!a?.vrm || v !== 'full' && !adult()) return;
  const t = viewOf(a, v); if (!t) return; view = v; if (document.body.classList.contains('jstudio-on')) partView[part] = v;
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
const seg = (cls, label, opts) => `<div class="jseg ${cls}" role="radiogroup" aria-label="${label}" style="--n:${opts.length}"><i class="jhl"></i>${opts.map(([v, l]) => `<button type="button" role="radio" data-e="${v}">${l}</button>`).join('')}</div>`;
const CHEST_NOTES = { classic: 'The springs she came with.', smart: 'Weighted: soft going up, caught on the way down.', both: 'Smart moves the base, Classic swings the tips.' };
const MASS_NOTE = 'Hips, butt and thighs move as one soft mass. Steps ripple through it.';
const FLESH_NOTE = 'Real soft tissue: it squashes, bulges and ripples, each side on its own.';
const SHAPE_NOTE = 'Round hips and natural shoulders when she moves. Stays on, even with Jiggle physics off.';
let part = 'chest';
const cams = (p, list) => `<div class="jcams jpane" data-p="${p}">${list.map(([v, l, d]) => `<button type="button" class="jcam" data-v="${v}" aria-pressed="false"><svg viewBox="0 0 24 24">${d}</svg><span>${l}</span></button>`).join('')}</div>`;
function studioHTML() {
  const row = (cls, label) => `<div class="jrw ${cls}w"><span class="jrl">${label}</span><div class="jsl ${cls}" role="slider" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" tabindex="0"><i class="tr"></i><i class="fi"></i><i class="th"></i></div><span class="jrv"></span></div>`;
  return `<div class="jsc glass"><div class="jst"><b>Goon Ultra Vision</b><button type="button" class="jsdone">Done</button></div>
<div class="jtabs" role="tablist"><button type="button" role="tab" data-p="chest">Chest</button><button type="button" role="tab" data-p="body">Butt &amp; thighs</button><button type="button" role="tab" data-p="shape">Body shape</button></div>
${cams('chest', VIEWS)}${cams('body', BVIEWS)}${cams('shape', SVIEWS)}
<div class="jpane" data-p="chest"><div class="jeng">${seg('jsc1', 'Chest engine', [['classic', 'Classic'], ['smart', 'Smart'], ['both', 'Both']])}</div><p class="jnote"></p><div class="jrows">${row('jcl', 'Classic')}${row('jsf', 'Softness')}${row('jxl', 'Bounce')}</div></div>
<div class="jpane" data-p="body"><div class="jeng">${seg('jsc2', 'Butt and thighs engine', [['old', 'Original'], ['mass', 'Body Mass'], ['flesh', 'Smart Jiggle']])}</div><p class="jnote"></p><div class="jrows">${row('jbs', 'Softness')}${row('jbx', 'Bounce')}</div></div>
<div class="jpane" data-p="shape"><label class="jshp"><span>Body shape</span><span class="wsw"><input type="checkbox" class="wsi jshon" aria-label="Body shape"><i class="tr"></i><b class="kn"></b></span></label><p class="jnote">${SHAPE_NOTE}</p>
<div class="jmoves">${Object.entries(MOVES).map(([k, m]) => `<button type="button" class="jbig" data-m="${k}">${m.label}</button>`).join('')}</div></div>
<button type="button" class="jbig jbounce">${SHAKE_SVG}<span>Bounce her</span></button></div>`;
}
function syncStudio() {
  const st = document.getElementById('jstudio'); if (!st || st.hidden) return;
  const id = charId(), e = engineOf(id), m = bodyOf(id), c = st.querySelector('.jsc'), $ = q => c.querySelector(q);
  c.querySelector('.jshon').checked = shape.isOn();
  c.dataset.engine = e; c.dataset.body = m; c.dataset.part = part;
  c.querySelectorAll('.jtabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.p === part));
  const segTo = (q, v, i) => { $(q).style.setProperty('--ei', i); $(q).querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', b.dataset.e === v)); };
  segTo('.jsc1', e, ENGINES.indexOf(e)); segTo('.jsc2', m, BODY.indexOf(m));
  const val = (cls, v, words) => { const s = $('.' + cls), w = words[Math.round(v * 4)]; s.style.setProperty('--p', v); s.setAttribute('aria-valuenow', Math.round(v * 100)); s.setAttribute('aria-valuetext', w); s.closest('.jrw').querySelector('.jrv').textContent = w; };
  val('jcl', classicOf(id), SOFT_WORDS); val('jsf', smartSoftOf(id), SOFT_WORDS); val('jxl', exOf(id), EX_WORDS); val('jbs', bodySoftOf(id), SOFT_WORDS); val('jbx', bodyExOf(id), EX_WORDS);
  $('.jpane[data-p=chest] .jnote').textContent = hasChest() ? CHEST_NOTES[e] : 'This model has no chest bones, so there is nothing to move here.';
  $('.jpane[data-p=body] .jnote').textContent = m !== 'old' ? (body ? m === 'flesh' ? FLESH_NOTE : MASS_NOTE : 'This model could not be measured. Original still works if she has butt bones.') : hasButt() ? 'Her own butt bones, moved by the engine picked under Chest.' : 'This model has no butt bones, so Original does nothing here.';
}
function buildStudio() {
  let st = document.getElementById('jstudio'); if (st) return st;
  st = document.createElement('div'); st.id = 'jstudio'; st.hidden = true; st.innerHTML = studioHTML(); document.body.appendChild(st);
  st.querySelector('.jsdone').addEventListener('click', closeStudio);
  st.querySelectorAll('.jcam').forEach(b => b.addEventListener('click', () => { goView(b.dataset.v); buzz(8); }));
  st.querySelector('.jbounce').addEventListener('click', () => { buzz(8); shake(); });
  st.querySelectorAll('.jmoves button').forEach(b => b.addEventListener('click', () => { buzz(8); const a = !!MOVES[b.dataset.m].arms; if (playMove(b.dataset.m) && a !== onArms) { onArms = a; goView(partView.shape); } }));
  st.querySelector('.jshon').addEventListener('change', ev => { shape.setOn(ev.target.checked); buzz(8); });
  st.querySelectorAll('.jtabs button').forEach(b => b.addEventListener('click', () => { if (part === b.dataset.p) return; onArms = false; part = b.dataset.p; syncStudio(); goView(partView[part]); dance(part === 'body'); buzz(8); }));
  const pick = (q, key, get) => st.querySelectorAll(q + ' button').forEach(b => b.addEventListener('click', () => { ensure(); const id = charId(); if (get(id) === b.dataset.e) return; store.set(key + id, b.dataset.e); apply(); buzz(8); shake(); }));
  pick('.jsc1', 'jigengine_', engineOf); pick('.jsc2', 'jigbody_', bodyOf);
  const sl = (cls, get, put) => wireSlider(st.querySelector('.' + cls), () => get(charId()), v => put(v, charId()));
  sl('jcl', classicOf, (v, id) => { store.set('jiggle_' + id, v); try { window.__av?.setJiggle(v); } catch { } });
  sl('jsf', smartSoftOf, (v, id) => { store.set('jigsoft_' + id, v); soft?.setSoft(v); });
  sl('jxl', exOf, (v, id) => { store.set('jigx_' + id, v); soft?.setExaggerate(v); });
  sl('jbs', bodySoftOf, (v, id) => { store.set('jigbsoft_' + id, v); body?.setSoft(v); });
  sl('jbx', bodyExOf, (v, id) => { store.set('jigbx_' + id, v); body?.setExaggerate(v); });
  return st;
}
export function openStudio() {
  ensure(); if (!adult() || !onOf(charId())) return;
  const sh = document.getElementById('wardsheet'), fc = sh ? getComputedStyle(sh).getPropertyValue('--fc') : '';
  if (sh && !sh.hidden) sh.click();   // the wardrobe steps aside (a tap on its backdrop closes it)
  const st = buildStudio(); if (fc) st.style.setProperty('--fc', fc.trim());
  setTimeout(() => {
    st.hidden = false; document.body.classList.add('jstudio-on'); syncStudio();
    requestAnimationFrame(() => st.classList.add('open'));
    try { window.__av?.setLift(LIFT, 1); } catch { }
    goView(partView[part]); dance(part === 'body');
  }, sh && !sh.hidden ? 380 : 0);
}
export function closeStudio() {
  const st = document.getElementById('jstudio'); if (!st || st.hidden) return;
  st.classList.remove('open'); document.body.classList.remove('jstudio-on'); dance(false);
  try { window.__av?.setLift(0, 1); } catch { }
  onArms = false; goView('full'); if (cam) cam.release = true;
  setTimeout(() => { if (!st.classList.contains('open')) st.hidden = true; }, 420);
}
