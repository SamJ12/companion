// V6.22.0 Her photographer: takes the pictures for the relationship page while that page covers her, so nobody sees her pose.
// - The pose, the angle and the face come from cover-poses.js; two lamps stand behind her (cover-glow.js).
// - V6.23.0 Second Core: only the pose and the shutter need her. Everything after that happens on another processor core
//   (cover-develop.js), so the page keeps moving.
// - High resolution: on a phone her textures are kept small. For the picture the originals are read from her own file, put on for
//   a moment, and let go right after. One picture is read at a time, only what is worth it, at most BUDGET of memory.
// - If the page ever dies in the middle of that, it is never tried again with this character: she then gets normal pictures.
import { Rig, BONES, FACES } from './pose-editor.js?v=62822';
import * as acting from './performance.js?v=6210';
import { surface } from './cover-glow.js?v=6230';
import { develop, keepsake } from './cover-develop.js?v=6230';
import { POSES } from './cover-poses.js?v=6220';

const VISEMES = ['aa', 'ih', 'ou', 'ee', 'oh'], CURL = { Index: 12, Middle: 16, Ring: 20, Little: 24 }, R = 180 / Math.PI;
const SIZE = 900, PAGE = 390, SQUARE = 560;   // the page's width and her picture on it (profile.js)

// She poses and the shutter opens. She stands exactly as before when it returns: { image, surf }, both still on the graphics chip.
function expose(a, name, color) {
  const spec = POSES[name], V = a.camera.position.constructor, frame = { top: .47, low: .12, late: true, around: draw => acting.draw(a, draw), light(...x) { try { this.surf = surface(...x); } catch (e) { console.warn('light', e); } } };
  const rig = new Rig(a), before = rig.read(), face = FACES.find(f => f[2].key === spec.face)?.[2] || { key: 'neutral' }; let turn = spec.turn, image = null;
  try {
    if (spec.q) {
      const v = spec.view, H = rig.H, look = new V(v.at[0] * H, rig.floor + v.at[1] * H, v.at[2] * H), pos = new V(Math.sin(v.yaw) * Math.cos(v.pitch), Math.sin(v.pitch), Math.cos(v.yaw) * Math.cos(v.pitch)).multiplyScalar(v.dist * H).add(look);
      rig.write({ p: spec.p, q: Object.fromEntries(BONES.map((b, i) => [b, spec.q[i]])) });
      frame.eyes = spec.look ? pos : rig.handle('head').add(new V(0, 0, 3).applyQuaternion(rig.rot('head').multiply(rig.base.clone().invert()))); if (spec.look) rig.lookTo(pos);
      const eye = rig.handle('head');
      frame.camera = c => {   // his angle; she stands a little higher and closer than on his screen, above the words
        const h = PAGE / v.aspect, k = 1.15; c.fov = v.fov; c.aspect = v.aspect; c.position.copy(pos); c.lookAt(look); c.clearViewOffset(); c.updateProjectionMatrix(); c.updateMatrixWorld(true);
        const n = eye.clone().project(c), x = (n.x + 1) / 2 * PAGE; c.setViewOffset(PAGE * k, h * k, x * k - Math.max(155, Math.min(235, x)) + (PAGE - SQUARE) / 2, (1 - n.y) / 2 * h * k - 173, SQUARE, SQUARE); c.updateMatrixWorld(true);
      };
      turn = {}; const flip = rig.vrm.meta?.metaVersion === '0' ? 1 : -1, E = a.scene.rotation.constructor;
      for (const b of BONES) if (rig.n[b]) { const e = new E().setFromQuaternion(rig.n[b].quaternion, 'XYZ'); turn[b] = [e.x * R * flip, e.y * R, e.z * R * flip]; }
      for (const [s, m] of [['left', -1], ['right', 1]]) for (const f in CURL) { const c = CURL[f] * m; turn[s + f + 'Proximal'] = [0, 0, -c]; turn[s + f + 'Intermediate'] = [0, 0, -c * 1.15]; turn[s + f + 'Distal'] = [0, 0, -c * .7]; }
    }
    acting.hold(a, face, VISEMES); const m = rig.vrm.expressionManager, w = {}; for (const e of m?.expressions || []) { const v = m.getValue(e.expressionName); if (v > 0 && !/^look/.test(e.expressionName)) w[e.expressionName] = v; }
    rig.vrm.humanoid.update(); a._helpers?.(rig.vrm); rig.sync(); for (let i = 0; i < 40; i++) rig.vrm.springBoneManager?.update(1 / 50);   // hair and clothes hang the way they would
    a.shotFrame = frame; image = a.posedShot(turn, SIZE, SIZE, w, color);
  } finally { a.shotFrame = null; rig.straight(); rig.write(before); try { acting.hold(a, { key: 'neutral' }, VISEMES); } catch { } }
  return { image, surf: frame.surf };
}
// Takes the points off the graphics chip. It says when they are ready; the page goes on meanwhile. The engine leaves its buffer
// attached while it waits, and every other picture taken in that moment would fail: so it is let go at once.
async function lift(gl, t) {
  if (!t) return null; const px = new Uint8Array(t.width * t.height * 4);
  try { if (gl.readRenderTargetPixelsAsync) { const going = gl.readRenderTargetPixelsAsync(t, 0, 0, t.width, t.height, px), c = gl.getContext(); c.bindBuffer(c.PIXEL_PACK_BUFFER, null); await going; } else gl.readRenderTargetPixels(t, 0, 0, t.width, t.height, px); } finally { t.dispose(); }
  return px;
}
/* ---------- the darkroom, on a second core if the phone lets us ---------- */
let room = null, closing = 0, count = 0; const jobs = new Map();
function core() {
  room ||= new Promise(ok => {
    try {
      const w = new Worker(new URL('./cover-develop-worker.js?v=6230', import.meta.url), { type: 'module' }), late = setTimeout(() => { w.terminate(); ok(null); }, 6000);
      w.onmessage = ({ data }) => { if ('ready' in data) { clearTimeout(late); if (!data.ready) w.terminate(); return ok(data.ready ? w : null); } const j = jobs.get(data.id); jobs.delete(data.id); if (data.blob) j?.ok(data.blob); else j?.no(Error(data.error)); };
      w.onerror = () => { clearTimeout(late); ok(null); for (const j of jobs.values()) j.no(Error('second core')); jobs.clear(); w.terminate(); room = Promise.resolve(null); };
    } catch { ok(null); }
  });
  return room;
}
export function done() { clearTimeout(closing); closing = setTimeout(async () => { const w = await room; if (!jobs.size) { w?.terminate(); if (w) room = null; } }, 4000); }   // nothing stays running
// The studio has four lamps more than her room, so the graphics chip needs its programs anew. They are ordered here and get made in
// the background, once per model; otherwise the first picture would stand still until they are there.
const warmed = new WeakSet();
async function warm(a) {
  const T = window.__shotTarget; if (!T || !a.renderer.compileAsync || !a.key || warmed.has(a.vrm)) return; warmed.add(a.vrm);
  const gl = a.renderer, was = gl.getRenderTarget(), t = new T(4, 4), lamps = [0, 1, 2, 3].map(() => new a.key.constructor(0xffffff, .001)); let ready = null;
  try { for (const l of lamps) a.scene.add(l); gl.setRenderTarget(t); ready = gl.compileAsync(a.scene, a.camera); } catch (e) { console.warn('studio', e); } finally { gl.setRenderTarget(was); for (const l of lamps) { a.scene.remove(l); l.dispose?.(); } t.dispose(); }
  await Promise.race([Promise.resolve(ready).catch(() => { }), new Promise(r => setTimeout(r, 2500))]); await new Promise(r => setTimeout(r, 250));
}
// One finished picture of her, as a file
export async function take(a, name, color, fade, still = () => true) {
  clearTimeout(closing); const gl = a.renderer, w = await core(); await warm(a); if (!still()) return null; const { image, surf } = expose(a, name, color); if (!image) { surf?.dispose(); return null; }
  const [W, H] = [image.width, image.height], [raw, px] = await Promise.all([lift(gl, image), lift(gl, surf).catch(() => null)]), more = { color, realistic: !!a.realistic, surf: px, fade };
  if (w) try { return await new Promise((ok, no) => { const id = ++count, quit = setTimeout(() => { jobs.delete(id); no(Error('too long')); }, 20000), end = f => x => { clearTimeout(quit); f(x); }; jobs.set(id, { ok: end(ok), no: end(no) }); w.postMessage({ id, raw, w: W, h: H, t: SIZE, more }); }); } catch (e) { console.warn('developed on the page instead', e); }
  const c = develop(raw, W, H, SIZE, more), blob = await keepsake(c); c.width = c.height = 1; return blob;
}

/* ---------- her full textures, for a moment ---------- */
const BIG = 2048, BUDGET = 110e6, MARK = 'companion-beta:hd-now', OFF = 'companion-beta:hd-off:';
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true; } catch { return false; } } };
{ const died = store.get(MARK); if (died) { store.set(OFF + died, '1'); store.set(MARK, null); } }
// which picture in her file belongs to which material: [{ mat, key, image }]
export function wanted(json, mats) {
  const out = [], tex = i => json.textures?.[i], src = i => { const t = tex(i); return t ? t.source ?? t.extensions?.EXT_texture_webp?.source ?? t.extensions?.KHR_texture_basisu?.source : undefined; };
  for (const m of mats) {
    const n = (m.name || '').replace(/ \(Outline\)$/, ''), all = (json.materials || []).map((x, i) => [x, i]).filter(([x]) => x.name === n); if (all.length !== 1) continue;
    const [d, i] = all[0], old = json.extensions?.VRM?.materialProperties?.[i]?.textureProperties || {}, toon = d.extensions?.VRMC_materials_mtoon;
    for (const [key, t] of [['map', d.pbrMetallicRoughness?.baseColorTexture?.index ?? old._MainTex], ['shadeMultiplyTexture', toon?.shadeMultiplyTexture?.index ?? old._ShadeTexture]]) { const s = t == null ? undefined : src(t); if (s != null && m[key]?.image) out.push({ mat: m, key, image: s }); }
  }
  return out;
}
export async function sharp(a, id, still = () => true) {   // -> a function that gives everything back
  const nothing = () => { }; if (store.get(OFF + id) || (a.texCap?.().map ?? 0) >= BIG && a.texTier?.() === 'full') return nothing;
  let url = null; try { url = await window.__modelFile?.(); } catch { } if (!url) return nothing;
  const undo = [], made = [], back = () => { for (const [m, k, t] of undo) m[k] = t; for (const t of made) { t.dispose(); try { t.image.close?.(); } catch { } } undo.length = made.length = 0; store.set(MARK, null); };
  if (!store.set(MARK, id)) return nothing;   // without the note a crash could repeat
  try {
    const file = await (await fetch(url)).blob(), head = new DataView(await file.slice(0, 20).arrayBuffer()); if (head.getUint32(0, true) !== 0x46546C67) throw 0;
    const len = head.getUint32(12, true), json = JSON.parse(await file.slice(20, 20 + len).text()), bin = 28 + len, mats = new Set(); a.vrm.scene.traverse(o => { if (o.isMesh && o.visible) for (const m of [].concat(o.material)) if (m && m.visible !== false) mats.add(m); });
    const by = new Map(); for (const w of wanted(json, mats)) { if (!by.has(w.image)) by.set(w.image, []); by.get(w.image).push(w); }
    const part = i => json.bufferViews[json.images[i]?.bufferView], list = [...by.keys()].filter(part).sort((p, q) => part(q).byteLength - part(p).byteLength); let used = 0;
    for (const i of list) {
      if (!still()) break; const v = part(i), at = bin + (v.byteOffset || 0), now = Math.min(...by.get(i).map(w => w.mat[w.key].image.width || 0));
      let bmp = await createImageBitmap(file.slice(at, at + v.byteLength, json.images[i].mimeType), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); const k = Math.min(1, BIG / Math.max(bmp.width, bmp.height)), W = Math.round(bmp.width * k), H = Math.round(bmp.height * k);
      if (W <= now || used + W * H * 5.4 > BUDGET) { bmp.close(); continue; }
      if (k < 1) { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(bmp, 0, 0, W, H); bmp.close(); bmp = await createImageBitmap(c, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); c.width = c.height = 1; }
      used += W * H * 5.4;   // on the graphics chip with its smaller copies
      const same = new Map(); for (const w of by.get(i)) { const t = w.mat[w.key]; let n = same.get(t); if (!n) { n = t.clone(); n.source = new t.source.constructor(bmp); n.needsUpdate = true; same.set(t, n); made.push(n); } undo.push([w.mat, w.key, t]); w.mat[w.key] = n; }
      for (const n of made.slice(-same.size)) { try { a.renderer.initTexture(n); } catch { } await new Promise(r => setTimeout(r, 30)); }   // onto the graphics chip one by one, not all in the picture
    }
    back.count = made.length; back.used = used;
  } catch (e) { if (e) console.warn('her full textures', e); back(); return nothing; } finally { if (/^blob:/.test(url)) URL.revokeObjectURL(url); }
  return back;
}
