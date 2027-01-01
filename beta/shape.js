// V6.63.0 First Light: every character's shape for the loading screen (boot.js), made once and kept in the database as `shape/<id>`.
//
// When: a few seconds after they stand there for the first time and nothing else is going on: nobody talks, no game, no page on top. A new
// character gets theirs in the same calm moment right after being added. Made again only if the model or the body (Body Studio) changed.
// How: they take the pose for a single picture on her own canvas, with the programs the graphics chip already has, and the normal picture is drawn
// over it at once, before the screen shows anything. The points come off the chip without waiting, a second core does the rest (shape-worker.js).
import { records } from './storage.js?v=535';
import { get } from './keep.js?v=61205';
const KEY = 'shape/', CLIP = 'talk_sassy', AT = .32, VER = 1, tries = new Map(); let busy = false, lastVrm = null, since = 0, okFor = '', cleaned = false;

const counted = new WeakMap();
function sign(a, id) {   // changes when the model or the body does
  let n = counted.get(a.vrm); if (!n) { n = 0; a.vrm.scene.traverse(o => { if (o.isMesh) n += o.geometry?.attributes.position?.count || 0; }); counted.set(a.vrm, n); }
  let body = 0; for (const c of get('cmp_bodyshape_' + id) || '') body = Math.imul(body, 31) + c.charCodeAt(0) | 0; return `${VER}|${n}|${body}`;
}
function expose(a, far) {   // -> what is needed to fetch the picture, or null
  const clip = a.clips?.[CLIP], gl = a.renderer, hum = a.vrm.humanoid, root = a.vrm.scene, V = a.camera.position.constructor; if (!clip || !a.texOK || a.ctxLost) return null;
  const kept = [], hidden = [], alpha = gl.getClearAlpha(), back = a.scene.background, gaze = a.gaze?.position.clone(), C = gl.getContext(); let out = null; if (!C.fenceSync) return null;
  try {
    for (const t of clip.tracks) { const k = t.name.lastIndexOf('.'), n = root.getObjectByName(t.name.slice(0, k)), p = t.name.slice(k + 1); if (!n?.[p]?.fromArray) continue; kept.push([n, p, n[p].clone()]); n[p].fromArray(t.createInterpolant().evaluate(Math.min(AT, clip.duration))); }
    hum.update(); a._helpers?.(a.vrm); root.updateMatrixWorld(true);
    const at = b => hum.getRawBoneNode(b)?.getWorldPosition(new V()), head = at('head'), hips = at('hips'), feet = [at('leftFoot'), at('rightFoot')].filter(Boolean); if (!head || !hips || !feet.length) return null;
    const foot = feet.reduce((s, f) => s + f.y, 0) / feet.length, tall = head.y - foot, W = gl.domElement.width, H = gl.domElement.height, c = a.camera.clone(), mid = foot + tall * .53;
    let wide = .3 * tall; for (const b of ['leftHand', 'rightHand', 'leftLowerArm', 'rightLowerArm']) { const p = at(b); if (p) wide = Math.max(wide, Math.abs(p.x - hips.x) + .12 * tall); }
    const t = Math.tan(25 * Math.PI / 360), dist = Math.max(tall * .68 / t, wide / (t * W / H)) * far; c.clearViewOffset(); c.fov = 25; c.aspect = W / H; c.near = .05; c.far = Math.max(40, dist * 3); c.position.set(hips.x, mid + tall * .18, hips.z + dist); c.lookAt(hips.x, mid, hips.z); c.updateProjectionMatrix(); c.updateMatrixWorld(true);
    const lit = o => { let y = !!o.isLight; if (!y) o.traverse(x => { if (x.isLight) y = true; }); return y; }; for (const o of a.scene.children) if (o !== root && o.visible && !lit(o)) { hidden.push(o); o.visible = false; }
    a.scene.background = null; gl.setClearAlpha(0); gl.setRenderTarget(null); gl.render(a.scene, c);
    const y = p => (1 - p.project(c).y) / 2 * H, tex = C.createTexture(); gl.state.bindTexture(C.TEXTURE_2D, tex); C.texParameteri(C.TEXTURE_2D, C.TEXTURE_MIN_FILTER, C.LINEAR); C.copyTexImage2D(C.TEXTURE_2D, 0, C.RGBA, 0, 0, W, H, 0); gl.state.unbindTexture();
    out = { C, gl, tex, W, H, head: y(head), foot: feet.map(f => y(f)).reduce((s, v) => s + v, 0) / feet.length };
  } finally {
    for (const [n, p, v] of kept) n[p].copy(v); for (const o of hidden) o.visible = true; a.scene.background = back; gl.setClearAlpha(alpha); if (gaze) a.gaze.position.copy(gaze); hum.update(); a._helpers?.(a.vrm); root.updateMatrixWorld(true);
    gl.render(a.scene, a.camera);   // the normal picture over it, in the same breath
  }
  return out;
}
async function fetchIt({ C, gl, tex, W, H }) {
  const fb = C.createFramebuffer(), buf = C.createBuffer(); let going = false;
  try {
    gl.state.bindFramebuffer(C.FRAMEBUFFER, fb); C.framebufferTexture2D(C.FRAMEBUFFER, C.COLOR_ATTACHMENT0, C.TEXTURE_2D, tex, 0);
    if (C.checkFramebufferStatus(C.FRAMEBUFFER) === C.FRAMEBUFFER_COMPLETE) { C.bindBuffer(C.PIXEL_PACK_BUFFER, buf); C.bufferData(C.PIXEL_PACK_BUFFER, W * H * 4, C.STREAM_READ); C.readPixels(0, 0, W, H, C.RGBA, C.UNSIGNED_BYTE, 0); C.bindBuffer(C.PIXEL_PACK_BUFFER, null); going = true; }
  } finally { gl.state.bindFramebuffer(C.FRAMEBUFFER, null); C.deleteFramebuffer(fb); C.deleteTexture(tex); }
  if (!going) { C.deleteBuffer(buf); return null; } const s = C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE, 0); C.flush();
  for (let i = 0; i < 100; i++) { await new Promise(r => setTimeout(r, 30)); if (C.isContextLost()) return null; const w = C.clientWaitSync(s, 0, 0); if (w === C.ALREADY_SIGNALED || w === C.CONDITION_SATISFIED) break; }
  const px = new Uint8Array(W * H * 4); C.deleteSync(s); C.bindBuffer(C.PIXEL_PACK_BUFFER, buf); C.getBufferSubData(C.PIXEL_PACK_BUFFER, 0, px); C.bindBuffer(C.PIXEL_PACK_BUFFER, null); C.deleteBuffer(buf); return px;
}
async function develop(job) {
  if (window.Worker && window.OffscreenCanvas) try { return await new Promise((ok, no) => { const w = new Worker(new URL('./shape-worker.js?v=6630', import.meta.url), { type: 'module' }), end = f => x => { clearTimeout(quit); w.terminate(); f(x); }, quit = setTimeout(() => end(no)(Error('too long')), 15000); w.onmessage = ({ data }) => data.error ? end(no)(Error(data.error)) : end(ok)(data); w.onerror = () => end(no)(Error('second core')); w.postMessage(job); }); } catch (e) { console.warn('shape, on the page instead', e); }
  return (await import('./shape-worker.js?v=6630')).develop(job);
}
export async function make(a, id) {   // one finished shape: { blob, w, h, head, foot }, head and ankles as parts of its height
  for (const far of [1, 1.45]) {
    const shot = expose(a, far); if (!shot) return null; const px = await fetchIt(shot); if (!px) return null; const r = await develop({ px, W: shot.W, H: shot.H });
    if (r.blob) return { blob: r.blob, w: r.w, h: r.h, head: (shot.head - r.top) / r.h, foot: (shot.foot - r.top) / r.h }; if (!r.edge) return null;
  }
  return null;
}
const calm = a => !document.hidden && !a.paused && !a.talkTarget && !a.performing && !window.__covered && window.__betaBub?.home() && !window.__betaBub.busy() && !document.body.matches('.jstudio-on,.paged,.dance,.dancepick,.game,.ghub,.karaoke,.kara-on,.poolgo,.fp-on,.typing') && !document.querySelector('.sheet.open');
async function quietly() {
  const a = window.__av; if (!a?.vrm || busy) return; if (a.vrm !== lastVrm) { lastVrm = a.vrm; since = Date.now(); okFor = ''; } const id = window.__betaChar?.();
  if (!id || id === 'shibu' || !calm(a) || Date.now() - since < 5000) return; const sig = sign(a, id); if (okFor === id + sig) return; if ((tries.get(id + sig) || 0) >= 3) return;
  busy = true;
  try {
    const old = await records('readonly', s => s.get(KEY + id)).catch(() => null); if (old?.sig === sig) { okFor = id + sig; return; } if (!calm(a) || a.vrm !== lastVrm || window.__betaChar() !== id) return;
    tries.set(id + sig, (tries.get(id + sig) || 0) + 1); const r = await make(a, id); if (r && window.__betaChar() === id) { await records('readwrite', s => s.put({ ...r, sig }, KEY + id)); okFor = id + sig; }
  } catch (e) { console.warn('shape', e); } finally { busy = false; }
}
async function clean() {   // whoever was removed leaves no shape behind
  const has = window.__castDoor?.has; if (!has) return; cleaned = true; try { const ks = await records('readonly', s => s.getAllKeys(IDBKeyRange.bound(KEY, KEY + '\uffff'))); for (const k of ks || []) if (!has(String(k).slice(KEY.length))) await records('readwrite', s => s.delete(k)); } catch { }
}
if (typeof window !== 'undefined') { window.__shape = { make }; setInterval(() => { quietly(); if (!cleaned && since && Date.now() - since > 20000) clean(); }, 2500); }
