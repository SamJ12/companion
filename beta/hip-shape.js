// V6.28.14 Body Shape in the app: a round, athletic hip and butt when she bends (../src/hipshape.js) and shoulders from real body scans when
// her arms move (../src/scanshoulder.js). One switch for both. Hips came first, in V6.28.12, that's why the file and the setting are called that.
// Same rule as the body physics: only for characters marked 18+ in the Cast, never for the built-in Shibu. On by default, kept per
// character. The switch is in the physics studio (smart-jiggle.js), but it doesn't belong to Jiggle physics: turning that off leaves
// this as it is.
// Per picture this only notices a new character. The hips are measured in small steps, the shoulders in a worker; the bending itself is
// done by the graphics chip whenever she is drawn.
import { makeHipShape } from '../src/hipshape.js?v=62818';
import { makeScanShoulder } from '../src/scanshoulder.js?v=62815';
import { read, write } from './keep.js?v=61205';

const KEY = 'hipshape_', BUDGET = 1.5;
const V = '?v=62815', at = f => new URL('./shoulder/' + f + V, import.meta.url).href;
let HipShape = null, hip = null, Shoulder = null, arms = null, coreData = null, vrm = null, key = '';
const id = () => { try { return window.__betaChar?.() || ''; } catch { return ''; } };
const isShibu = v => /shibu/i.test((v?.meta?.title || '') + (v?.meta?.name || ''));
export const adult = () => { try { return window.__betaAdult?.() === true && !isShibu(window.__av?.vrm); } catch { return false; } };
export const isOn = () => read(KEY + id(), true) !== false;
export const info = () => hip && { ok: hip.ok, done: hip.done, on: hip.on, ms: Math.round(hip.ms * 10) / 10, moved: hip.moved, why: hip.why, arms: arms && { ok: arms.ok, done: arms.done, on: arms.on, why: arms.why, count: arms.count, off: arms.sides?.map(s => s.off) } };
export function setOn(v) { write(KEY + id(), !!v); key = ''; }

function make(a) {
  vrm = a.vrm; hip = null; if (!vrm) return;
  if (!HipShape) {
    let geo = null; vrm.scene.traverse(o => { if (o.isSkinnedMesh && o.geometry.index) geo ||= o.geometry; }); if (!geo) return;
    let BA = geo.index.constructor; while (Object.getPrototypeOf(BA).prototype?.isBufferAttribute) BA = Object.getPrototypeOf(BA);   // the plain BufferAttribute
    HipShape = makeHipShape({ Vector3: a.camera.position.constructor, Quaternion: a.camera.quaternion.constructor, Matrix4: a.camera.matrixWorld.constructor, BufferAttribute: BA });
  }
  hip = new HipShape(vrm);
}
// The shoulders' data comes with the first character that uses it
function makeArms(a) {
  coreData ||= fetch(at('core.json')).then(r => { if (!r.ok) throw Error('shoulder data ' + r.status); return r.json(); });
  coreData.then(core => {
    if (a.vrm !== vrm || arms || !adult() || !isOn()) return;
    if (!Shoulder) { let geo = null, sk = null; vrm.scene.traverse(o => { if (o.isSkinnedMesh) { sk ||= o.skeleton; if (o.geometry.index) geo ||= o.geometry; } }); if (!geo) return; if (!sk.boneTexture) sk.computeBoneTexture(); let BA = geo.index.constructor; while (Object.getPrototypeOf(BA).prototype?.isBufferAttribute) BA = Object.getPrototypeOf(BA);
      Shoulder = makeScanShoulder({ Vector3: a.camera.position.constructor, Quaternion: a.camera.quaternion.constructor, Matrix4: a.camera.matrixWorld.constructor, Euler: a.camera.rotation.constructor, BufferAttribute: BA, DataTexture: sk.boneTexture.constructor }, core, { worker: at('worker.js'), core: at('core.json'), shape: at('shape.json') }); }
    arms = new Shoulder(vrm); arms.enable(true);
  }).catch(e => { console.warn('shoulders', e); coreData = null; });
}
const HELD = '.fp-on,.kara-on';   // scenes in which her hands hold something: they stay exactly where the animation puts them
// once per picture, from the engine, after her pose is set
function tick(a) {
  try {
    if (a.vrm !== vrm) { vrm = a.vrm; hip = null; arms = null; key = ''; }
    if (!vrm) return;
    if (!key) { key = 'set'; const on = adult() && isOn(); if (on && !hip) make(a); hip?.enable(on); if (arms) arms.enable(on); else if (on) makeArms(a); if (arms) arms.keep = document.body.matches(HELD) ? 1 : 0; }
    if (hip?.on && !hip.done) hip.work(BUDGET);
  } catch (e) { console.warn('hip shape', e); try { hip?.enable(false); } catch { } hip = null; key = 'off'; }
}
// 18+ can be switched in the character's settings while she stands there: look now and then
let was = ''; setInterval(() => { if (arms) arms.keep = document.body.matches(HELD) ? 1 : 0; const now = id() + adult(); if (now !== was) { was = now; key = ''; } }, 1000);
window.__hipShape = { tick, info, setOn, isOn };
