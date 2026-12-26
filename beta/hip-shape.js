// V6.28.12 Hip Shape in the app: a round, athletic hip and butt when she bends, squats or sits (../src/hipshape.js has the how).
// Same rule as the body physics: only for characters marked 18+ in the Cast, never for the built-in Shibu. On by default, kept per
// character. Its switch is in the physics studio (smart-jiggle.js), but it doesn't belong to Jiggle physics: turning that off leaves
// this as it is.
// Per picture this only notices a new character; while she is being measured it takes a few milliseconds of each picture.
// The bend itself is worked out by the graphics chip, from her pose, whenever she is drawn.
import { makeHipShape } from '../src/hipshape.js?v=62812';
import { read, write } from './keep.js?v=61205';

const KEY = 'hipshape_', BUDGET = 1.5;
let HipShape = null, hip = null, vrm = null, key = '';
const id = () => { try { return window.__betaChar?.() || ''; } catch { return ''; } };
const isShibu = v => /shibu/i.test((v?.meta?.title || '') + (v?.meta?.name || ''));
export const adult = () => { try { return window.__betaAdult?.() === true && !isShibu(window.__av?.vrm); } catch { return false; } };
export const isOn = () => read(KEY + id(), true) !== false;
export const info = () => hip && { ok: hip.ok, done: hip.done, on: hip.on, ms: Math.round(hip.ms * 10) / 10, moved: hip.moved, why: hip.why };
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
// once per picture, from the engine, after her pose is set
function tick(a) {
  try {
    if (a.vrm !== vrm) { vrm = a.vrm; hip = null; key = ''; }
    if (!vrm) return;
    if (!key) { key = 'set'; const on = adult() && isOn(); if (on && !hip) make(a); hip?.enable(on); }
    if (hip?.on && !hip.done) hip.work(BUDGET);
  } catch (e) { console.warn('hip shape', e); try { hip?.enable(false); } catch { } hip = null; key = 'off'; }
}
// 18+ can be switched in the character's settings while she stands there: look now and then
let was = ''; setInterval(() => { const now = id() + adult(); if (now !== was) { was = now; key = ''; } }, 1000);
window.__hipShape = { tick, info, setOn, isOn };
