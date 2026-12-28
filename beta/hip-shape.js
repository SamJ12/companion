// V6.28.14 Body Shape in the app: a round, athletic hip and butt when she bends (../src/hipshape.js) and shoulders from real body scans when
// her arms move (../src/scanshoulder.js). One switch for both. Hips came first, in V6.28.12, that's why the file and the setting are called that.
// Same rule as the body physics: only for characters marked 18+ in the Cast, never for the built-in Shibu. On by default, kept per
// character. The switch is in the physics studio (smart-jiggle.js), but it doesn't belong to Jiggle physics: turning that off leaves
// this as it is.
// V6.34.6: the shoulders have a switch of their own as well, a button on the main screen (TEST), kept per character. The hips stay as they are.
// Per picture this only notices a new character. The hips are measured in small steps, the shoulders in a worker; the bending itself is
// done by the graphics chip whenever she is drawn.
import { makeHipShape } from '../src/hipshape.js?v=62819';
import { makeScanShoulder } from '../src/scanshoulder.js?v=62820';
import { read, write } from './keep.js?v=61205';

const KEY = 'hipshape_', BUDGET = 1.5;
const V = '?v=62820', at = f => new URL('./shoulder/' + f + V, import.meta.url).href;
let HipShape = null, hip = null, Shoulder = null, arms = null, coreData = null, vrm = null, key = '';
const id = () => { try { return window.__betaChar?.() || ''; } catch { return ''; } };
const isShibu = v => /shibu/i.test((v?.meta?.title || '') + (v?.meta?.name || ''));
export const adult = () => { try { return window.__betaAdult?.() === true && !isShibu(window.__av?.vrm); } catch { return false; } };
export const isOn = () => read(KEY + id(), true) !== false;
export const info = () => hip && { ok: hip.ok, done: hip.done, on: hip.on, ms: Math.round(hip.ms * 10) / 10, moved: hip.moved, why: hip.why, arms: arms && { ok: arms.ok, done: arms.done, on: arms.on, why: arms.why, count: arms.count, off: arms.sides?.map(s => s.off) } };
export const shouldersOn = () => read('shouldershape_' + id(), true) !== false;
export function setShoulders(v) { write('shouldershape_' + id(), !!v); key = ''; }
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
    if (a.vrm !== vrm || arms || !adult() || !isOn() || !shouldersOn()) return;
    if (!Shoulder) { let geo = null, sk = null; vrm.scene.traverse(o => { if (o.isSkinnedMesh) { sk ||= o.skeleton; if (o.geometry.index) geo ||= o.geometry; } }); if (!geo) return; if (!sk.boneTexture) sk.computeBoneTexture(); let BA = geo.index.constructor; while (Object.getPrototypeOf(BA).prototype?.isBufferAttribute) BA = Object.getPrototypeOf(BA);
      Shoulder = makeScanShoulder({ Vector3: a.camera.position.constructor, Quaternion: a.camera.quaternion.constructor, Matrix4: a.camera.matrixWorld.constructor, Euler: a.camera.rotation.constructor, BufferAttribute: BA, DataTexture: sk.boneTexture.constructor }, core, { worker: at('worker.js'), core: at('core.json'), shape: at('shape.json') }); }
    arms = new Shoulder(vrm); arms.enable(true);
  }).catch(e => { console.warn('shoulders', e); coreData = null; });
}
// once per picture, from the engine, after her pose is set
function tick(a) {
  try {
    if (a.vrm !== vrm) { vrm = a.vrm; hip = null; arms = null; key = ''; }
    if (!vrm) return;
    if (!key) { key = 'set'; const on = adult() && isOn(); if (on && !hip) make(a); hip?.enable(on); const sh = on && shouldersOn(); if (arms) arms.enable(sh); else if (sh) makeArms(a); }
    if (hip?.on && !hip.done) hip.work(BUDGET);
  } catch (e) { console.warn('hip shape', e); try { hip?.enable(false); } catch { } hip = null; key = 'off'; }
}
// 18+ can be switched in the character's settings while she stands there: look now and then
let was = ''; setInterval(() => { const now = id() + adult(); if (now !== was) { was = now; key = ''; } }, 1000);
window.__hipShape = { tick, info, setOn, isOn, shouldersOn, setShoulders };

// The button, under the ones on the right. Only there for a character the shoulders are made for
if (typeof document !== 'undefined' && document.body && document.head) {
  document.head.appendChild(document.createElement('style')).textContent = `#shbtn{position:fixed;right:15px;top:calc(var(--st) + 268px);height:42px;padding:0 14px;border-radius:21px;font-family:inherit;font-size:13px;font-weight:600;z-index:3;color:var(--ink);white-space:nowrap;transition:opacity .35s,transform .45s cubic-bezier(.16,1,.3,1)}#shbtn[aria-pressed=false]{opacity:.62}#shbtn:active{transform:scale(.94)}#shbtn[hidden]{display:none}
body:is(.paged,.carded,.typing,.game,.jstudio-on,.wardopen,.gmenu,.ghub,.dance,.dancepick,.songdeep,.kara-on,.fp-on,.pe-on,.tm-on) #shbtn{opacity:0;pointer-events:none;transform:scale(.8)}`;
  const btn = document.body.appendChild(Object.assign(document.createElement('button'), { id: 'shbtn', className: 'glass', hidden: true })); let said = '';
  const show = () => { const there = adult() && isOn(), on = shouldersOn(), now = `${there}${on}`; if (now === said) return; said = now; btn.hidden = !there; btn.textContent = on ? 'Shoulders on' : 'Shoulders off'; btn.setAttribute('aria-pressed', on); };
  btn.addEventListener('click', () => { setShoulders(!shouldersOn()); show(); }); setInterval(show, 1000);
}
