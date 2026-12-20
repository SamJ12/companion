// V6.8.0 Smart Jiggle: chest and glute physics with real weight, a switch and an Exaggerate slider in the wardrobe.
//
// The physics itself lives in ../src/softjiggle.js (shared with the main app): each chest/glute bone carries a
// weighted point that lags behind her body, soft going up and firm going down, moving in every direction, hanging
// from a high pivot so the top stays firm and the bottom swings, with squash and stretch. This file plugs it into
// the pinned engine: start.js calls window.__softJig.tick(avatar, dt) each frame, after her pose is set and before
// the hair and cloth springs run. Settings are kept per character, next to the engine's own Firm/Soft knob.
import { makeSoftJiggle } from '../src/softjiggle.js?v=682';

const store = {
  get(k, d) { try { const t = localStorage.getItem('cmp_' + k); return t ? JSON.parse(t) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('cmp_' + k, JSON.stringify(v)); } catch { } },
};
const charId = () => { try { return window.__betaChar?.() || ''; } catch { return ''; } };
const smartOf = id => !!store.get('jigsmart_' + id, false), exOf = id => store.get('jigx_' + id, 0), softOf = id => store.get('jiggle_' + id, 0.5);
const EX_WORDS = ['Real', 'Lively', 'Bouncy', 'Bold', 'Max'];
const partOn = (id, k) => store.get('jigpart_' + k + '_' + id, true);   // chest / glutes each on or off

let SoftJiggle = null, soft = null, vrmFor = null, idFor = null, av = null, shakeAt = null, shk = null, why = '';

function build(a) {
  if (soft && vrmFor !== a.vrm) { try { soft.enable(false); } catch { } }   // never leave the old model's bones switched off
  vrmFor = a.vrm; soft = null; why = '';
  const vrm = a.vrm; if (!vrm) return; if (!a.jig?.length) { why = 'no chest or glute bones'; return; }
  if (!SoftJiggle) { const c = a.camera; SoftJiggle = makeSoftJiggle({ Vector3: c.position.constructor, Quaternion: c.quaternion.constructor, Matrix4: c.matrixWorld.constructor }); }
  const raw = n => { try { return vrm.humanoid.getRawBoneNode(n); } catch { return null; } };
  try {
    soft = new SoftJiggle(a.jig.map(x => x.j), vrm.springBoneManager, { hips: raw('hips'), chest: raw('chest'), upperChest: raw('upperChest'), leftUpperLeg: raw('leftUpperLeg'), rightUpperLeg: raw('rightUpperLeg') });
    if (!soft.items.length) { soft = null; why = 'no chest or glute bones'; }
  } catch (e) { console.warn('smart jiggle', e); soft = null; why = String(e?.message || e); }
  // the engine's Firm/Soft knob reaches the smart physics too
  if (!a.__smartJigWrapped) { const orig = a.setJiggle.bind(a); a.setJiggle = v => { orig(v); soft?.setSoft(v); }; a.__smartJigWrapped = true; }
  idFor = null; apply();
}
function apply() {
  if (!soft) return; const id = charId(); idFor = id;
  soft.setSoft(softOf(id)); soft.setExaggerate(exOf(id)); soft.enable(smartOf(id)); for (const k of ['chest', 'glute']) soft.setPart(k, partOn(id, k));
  sync();
}
// The model on stage may have changed since the last frame (or this engine skips the physics step for her): catch up
function ensure() { const a = window.__av; if (a) { av = a; if (a.vrm !== vrmFor) build(a); else if (soft && charId() !== idFor) apply(); } }
export function available() { ensure(); return !!soft; }
export function shake() { shakeAt = performance.now(); }
const show = () => shake();   // hop, sway, twist: shows plain or smart physics alike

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

// ---------- Wardrobe: a Smart physics switch, then Exaggerate (Real … Extreme) and a Shake button
const HTML = '<div class="jsm"><div class="jparts"><span class="jpl">Bounce</span><button type="button" class="jpart" data-k="chest" aria-pressed="true">Chest</button><button type="button" class="jpart" data-k="glute" aria-pressed="true">Glutes</button></div><label class="jrow"><span class="jt"><b>Smart physics</b><small>Real weight: firm on top, soft below, moves every way.</small></span><span class="wsw"><input type="checkbox" class="jsi" aria-label="Smart physics"><i class="tr"></i><b class="kn"></b></span></label><div class="jx"><div class="jxi"><div class="jin"><button type="button" class="jshake" aria-label="Shake her to see it"><svg viewBox="0 0 24 24"><path d="M3 12h2l2-5 3 10 3-12 3 12 2-5h3"/></svg></button><div class="jsl jxl" role="slider" aria-label="Exaggerate" tabindex="0"><i class="tr"></i><i class="fi"></i><i class="th"></i></div></div><div class="jends"><span>Real</span><span>Max</span></div></div></div></div>';
function sync() {
  ensure();
  const w = document.querySelector('#wardsheet .wjig'), box = w?.querySelector('.jsm'); if (!box) return;
  const id = charId(), on = !!soft && smartOf(id), x = exOf(id);
  w.classList.toggle('nosmart', !soft); w.classList.toggle('smart', on);
  box.querySelector('.jsi').checked = on; w.style.setProperty('--x', x);
  const kinds = soft?.kinds || [];
  box.querySelectorAll('.jpart').forEach(b => { b.hidden = !kinds.includes(b.dataset.k); b.setAttribute('aria-pressed', partOn(id, b.dataset.k)); });
  const xl = box.querySelector('.jxl'); xl.setAttribute('aria-valuenow', Math.round(x * 100)); xl.setAttribute('aria-valuetext', EX_WORDS[Math.round(x * 4)]);
}
function mount() {
  const jbi = document.querySelector('#wardsheet .wjig .jbi'); if (!jbi || jbi.querySelector('.jsm')) return;
  jbi.insertAdjacentHTML('beforeend', HTML); const box = jbi.querySelector('.jsm');
  box.querySelector('.jsi').addEventListener('change', e => { ensure(); const id = charId(); store.set('jigsmart_' + id, e.target.checked); apply(); sync(); try { navigator.vibrate && navigator.vibrate(8); } catch { } show(); });
  box.querySelector('.jshake').addEventListener('click', show);
  box.querySelectorAll('.jpart').forEach(b => b.addEventListener('click', () => { ensure(); const id = charId(), k = b.dataset.k, on = !partOn(id, k); store.set('jigpart_' + k + '_' + id, on); soft?.setPart(k, on); sync(); try { navigator.vibrate && navigator.vibrate(8); } catch { } show(); }));
  const xl = box.querySelector('.jxl'); let step = -1;
  const setX = v => { v = Math.round(Math.max(0, Math.min(1, v)) * 100) / 100; const id = charId(); store.set('jigx_' + id, v); soft?.setExaggerate(v); sync(); const s = Math.round(v * 4); if (s !== step) { if (step >= 0) try { navigator.vibrate && navigator.vibrate(6); } catch { } step = s; } };
  const at = e => { const r = xl.getBoundingClientRect(); return (e.clientX - r.left - 14) / (r.width - 28); };
  xl.addEventListener('pointerdown', e => { xl.setPointerCapture?.(e.pointerId); xl.classList.add('on'); step = Math.round(exOf(charId()) * 4); setX(at(e)); });
  xl.addEventListener('pointermove', e => { if (xl.classList.contains('on')) setX(at(e)); });
  const up = () => { if (!xl.classList.contains('on')) return; xl.classList.remove('on'); shake(); };
  xl.addEventListener('pointerup', up); xl.addEventListener('pointercancel', up);
  xl.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 0.05 : e.key === 'ArrowLeft' ? -0.05 : 0; if (!d) return; e.preventDefault(); setX(exOf(charId()) + d); shake(); });
  // releasing the engine's own Firm/Soft slider shows her moving too
  jbi.querySelector('.jsl:not(.jxl)')?.addEventListener('pointerup', () => { if (smartOf(charId())) shake(); });
  sync();
}
if (typeof window !== 'undefined') {
  window.__softJig = { tick, shake, available, get state() { return soft; }, get why() { return why; } };
  // the wardrobe panel is made the first time it opens; add the controls then, and refresh them on every open
  new MutationObserver(() => { mount(); const sh = document.getElementById('wardsheet'); if (sh && !sh.hidden && sh.__sjSeen !== sh.className) { sh.__sjSeen = sh.className; sync(); } })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
}
