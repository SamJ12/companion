// Live face animation: gives any character the speech shapes it lacks (P/B/M, F/V, Sh, S, ... and vowels when it has none).
// The shapes come from one small file made with Google's GNM face model (tools/live-face). Each character's face is found once
// with MediaPipe Face Mesh on this device, the shapes are fitted to it and become ordinary face shapes. Nothing extra runs per frame.
import { WebGLRenderTarget } from 'three';
import { VRMExpression, VRMExpressionMorphTargetBind } from '@pixiv/three-vrm-core';
import { fit, apply, unpack } from './face-speech.js';

const base = new URL('./face-ai/', import.meta.url).href, KEY = 'liveFace', SIZE = 512;
const VOWELS = ['aa', 'ih', 'ou', 'ee', 'oh'], MOODS = { smile: 'happy', frown: 'sad' };
let settings = null, pack = null, working = null;
const api = { on: false, busy: false, note: null };
const get = k => { try { return settings?.getItem(k); } catch { return null; } };
const put = (k, v) => { try { settings?.setItem(k, v); } catch { } };
const within = (p, ms, why) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(Error(why)), ms); })]).finally(() => clearTimeout(t)); };

async function finder() {
  if (!window.FaceMesh) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + 'face_mesh.js'; s.onload = ok; s.onerror = () => { s.remove(); no(Error('The face finder did not load.')); }; document.head.append(s); });
  let last = null; const f = new window.FaceMesh({ locateFile: n => base + n });
  f.setOptions({ maxNumFaces: 1, refineLandmarks: false, minDetectionConfidence: .3, staticImageMode: true });
  f.onResults(r => { last = r.multiFaceLandmarks?.[0] || null; });
  await f.initialize();
  return { see: async c => { last = null; await f.send({ image: c }); return last; }, close: () => { try { f.close(); } catch { } } };
}

// a picture of her face for the finder, drawn beside the screen (the view itself doesn't change)
function camera(a) {
  const target = new WebGLRenderTarget(SIZE, SIZE), px = new Uint8Array(SIZE * SIZE * 4), cv = document.createElement('canvas'); cv.width = cv.height = SIZE;
  const cx = cv.getContext('2d'), img = cx.createImageData(SIZE, SIZE), lut = new Uint8Array(256).map((_, i) => { const x = i / 255; return Math.round(255 * (x <= .0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - .055)); });
  return {
    snap(cam) {
      const r = a.renderer, was = r.getRenderTarget(), hidden = a.scene.children.filter(o => o !== a.vrm.scene && !o.isLight && o.visible), bg = a.scene.background;
      for (const o of hidden) o.visible = false; a.scene.background = null;
      try { r.setRenderTarget(target); r.clear(); r.render(a.scene, cam); r.readRenderTargetPixels(target, 0, 0, SIZE, SIZE, px); }
      finally { r.setRenderTarget(was); for (const o of hidden) o.visible = true; a.scene.background = bg; }
      for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) { const s = ((SIZE - 1 - y) * SIZE + x) * 4, d = (y * SIZE + x) * 4, on = px[s + 3] > 8; for (let k = 0; k < 3; k++) img.data[d + k] = on ? lut[px[s + k]] : 150; img.data[d + 3] = 255; }
      cx.putImageData(img, 0, 0); return cv;
    },
    free: () => target.dispose(),
  };
}

// stand her in her rest pose for the measuring; the returned function puts everything back exactly
function rest(a) {
  const v = a.vrm, saved = [], faces = [];
  v.scene.traverse(o => { saved.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]); if (o.morphTargetInfluences) { faces.push([o, o.morphTargetInfluences.slice()]); o.morphTargetInfluences.fill(0); } });
  v.humanoid.resetNormalizedPose(); v.humanoid.resetRawPose();
  if (v.__faceRest) v.scene.quaternion.copy(v.__faceRest);
  v.scene.updateMatrixWorld(true);
  return () => { for (const [o, p, q, s] of saved) { o.position.copy(p); o.quaternion.copy(q); o.scale.copy(s); } for (const [o, w] of faces) w.forEach((x, i) => { o.morphTargetInfluences[i] = x; }); v.scene.updateMatrixWorld(true); };
}
const signature = v => { let n = 0, m = 0; v.scene.traverse(o => { if (o.isMesh) { m++; n = (n * 31 + (o.geometry?.attributes?.position?.count || 0)) % 2147483647; } }); return m + '_' + n; };

// the expressions the voice asks for; only what this model doesn't have itself
function connectShapes(v, done, info) {
  const em = v.expressionManager, made = [];
  const add = (name, key, gain) => {
    if (em.getExpression(name)) return;
    const ex = new VRMExpression(name);
    for (const { mesh, start } of done) ex.addBind(new VRMExpressionMorphTargetBind({ primitives: [mesh], index: start + pack.keys.indexOf(key), weight: gain }));
    made.push(ex);
  };
  const k = info.sealed ? .35 : 1;   // a painted-on mouth can't open: only a hint of movement
  for (const key of pack.keys) add(MOODS[key] || (VOWELS.includes(key) ? key : 'viseme_' + key), key, MOODS[key] ? .9 : VOWELS.includes(key) ? 1.25 * k : 1.7 * k);
  return made;
}
function use(a, on) {
  const v = a.vrm, f = v?.__liveFace; if (!f || f.on === on) return;
  for (const ex of f.made) { if (on) { v.expressionManager.registerExpression(ex); v.scene.add(ex); } else { ex.weight = 0; ex.clearAppliedWeight(); v.expressionManager.unregisterExpression(ex); ex.removeFromParent(); } }
  f.on = on; a.faceNames = null;
}

async function run(a) {
  const v = a.vrm; if (!v?.expressionManager) return { ok: false, why: 'no face' };
  if (v.__liveFace) { use(a, true); return { ok: true }; }
  let see = null, cam = null, back = null; const id = KEY + ':' + signature(v);
  try {
    pack ||= unpack(await within(fetch(base + 'speech-pack.json').then(r => { if (!r.ok) throw Error('The speech shapes did not load.'); return r.json(); }), 15000, 'The speech shapes took too long.'));
    let preset = null; try { preset = JSON.parse(get(id) || 'null'); } catch { }
    if (!preset) see = await within(finder(), 30000, 'The face finder took too long.');
    if (a.vrm !== v) return { ok: false, why: 'changed' };
    api.busy = true; back = rest(a); if (see) cam = camera(a);
    const h = v.humanoid, raw = n => h.getRawBoneNode(n);
    const res = await within(fit({ root: v.scene, head: raw('head'), eyes: [raw('leftEye'), raw('rightEye')], pack, detect: see && (c => see.see(c)), snap: cam?.snap, preset }), 30000, 'Fitting took too long.');
    if (!res.ok) return res;
    if (see) put(id, JSON.stringify(res.keep));
    v.__liveFace = { made: connectShapes(v, apply(res, v.scene), res.info), on: false, info: res.info, ms: res.ms };
    use(a, api.on); return { ok: true, sealed: res.info.sealed };
  } finally { back?.(); cam?.free(); see?.close(); api.busy = false; a.clock?.getDelta?.(); }
}
const say = t => { if (api.note) { api.note.textContent = t; api.note.hidden = !t; } };
async function start(a) {
  while (working) await working;
  if (!api.on) return;
  working = run(a).catch(e => { console.warn('Live face:', e); return { ok: false, why: e.message }; });
  const r = await working; working = null;
  say(!api.on || r.ok && !r.sealed ? '' : r.sealed ? 'This character’s mouth is painted on, so it can only move a little.' : r.why === 'changed' ? '' : 'Couldn’t fit this character’s face. It talks as before.');
}

// called once per loaded character, while the loading screen is still up
api.onLoad = async (a, stage) => { if (a.vrm) a.vrm.__faceRest = a.vrm.scene.quaternion.clone(); if (!api.on) return; try { stage?.(90, 'Fitting her lips…'); } catch { } await start(a); };
api.connect = s => { settings = s; api.on = get(KEY) !== 'off'; };   // V6.58.1: on unless it was switched off
api.mount = a => {
  const box = document.querySelector('#live-face'); if (!box) return; api.note = document.querySelector('#live-face-note'); box.checked = api.on;
  box.onchange = async () => {
    api.on = box.checked; put(KEY, api.on ? 'on' : 'off');
    if (!api.on) { use(a, false); say(''); return; }
    say('Fitting her lips…'); await start(a);
  };
};
window.__liveFace = api;
export const connect = api.connect, mount = api.mount;
