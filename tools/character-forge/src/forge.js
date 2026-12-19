// Forma: turns any downloaded character into a Companion-ready file, in the browser.
// It uses the app's own code (importer, rig finder, jiggle finder, wardrobe scan), so what it reports is what the app will do.
//   1. open: .vrm .glb .gltf .fbx .pmx .pmd, or a .zip/.7z/.rar with one inside (same as the app)
//   2. wardrobe: every switchable piece found, editable, written INTO the file as tags the app reads
//   3. slim: textures shrunk until the file fits the size target; junk (animations, unused data) dropped
//   4. check: the finished file is opened again the way the app opens it (skeleton, face, physics, wardrobe)
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { VRMLoaderPlugin } from '@pixiv/three-vrm';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { openModel } from '../../../src/importer.js';
import { glbToVrm } from '../../../src/glbrig.js';
import { scanWardrobe } from '../../../src/wardrobe.js';
import { scan as scanTags } from '../../../beta/wardrobe-tags.js';

export { THREE };
const OUTER = new Set(['Hat', 'Glasses', 'Jewelry', 'Scarf / tie', 'Jacket', 'Gloves', 'Belt', 'Socks / tights', 'Shoes', 'Bag', 'Accessory']);
export const AREAS = ['Head', 'Top', 'Bottom', 'Legs', 'Feet', 'Accessories', 'Underwear', 'Body', 'Other'];

function makeLoader(manager, grab) {
  const l = new GLTFLoader(manager); l.register(p => new VRMLoaderPlugin(p));
  if (grab) { const parse = l.parseAsync.bind(l); l.parseAsync = (data, path) => { grab.buf = data; return parse(data, path); }; }
  return l;
}
const isGLB = b => b instanceof ArrayBuffer && b.byteLength > 12 && new DataView(b).getUint32(0, true) === 0x46546C67;

// ---------- 1. open
export async function load(file, onStage = () => { }, choose) {
  const url = URL.createObjectURL(file), grab = {}; let picked = null;
  const pick = choose && (async list => (picked = await choose(list)));
  onStage('Opening ' + file.name);
  let res;
  try { res = await openModel(url, m => makeLoader(m, grab), p => onStage('Reading', p), pick); }
  finally { URL.revokeObjectURL(url); }
  const { gltf, kind } = res;
  const src = isGLB(grab.buf) ? grab.buf : null;   // glTF-based files are edited in place (keeps VRM data intact)
  const isVrm = !!gltf.userData?.vrm;
  const scene = gltf.userData?.vrm?.scene || gltf.scene;
  scene.updateMatrixWorld(true);
  return { file, picked, kind, isVrm, gltf, scene, src, stats: measure(scene, file.size), pieces: findPieces(scene), parts: listParts(scene) };
}

function measure(scene, bytes) {
  let tris = 0, meshes = 0; const tex = new Set();
  scene.traverse(o => { if (!o.isMesh) return; meshes++; const g = o.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
    for (const m of [].concat(o.material)) for (const k in m) if (m[k]?.isTexture && m[k].image) tex.add(m[k].image); });
  let px = 0; for (const i of tex) px = Math.max(px, i.width || 0, i.height || 0);
  return { bytes, tris: Math.round(tris), meshes, textures: tex.size, biggest: px };
}

// every drawable part (mesh, or one material of a multi-material mesh), with a readable name
function listParts(scene) {
  const out = [];
  scene.traverse(o => { if (!o.isMesh) return; const mats = [].concat(o.material);
    if (Array.isArray(o.material) && mats.length > 1) mats.forEach(m => out.push({ mesh: o, mat: m, label: (m?.name || 'material') + ' · ' + (o.name || 'mesh') }));
    else out.push({ mesh: o, mat: null, label: [o.name, mats[0]?.name].filter(Boolean).join(' · ') || 'mesh' }); });
  return out;
}

// ---------- 2. wardrobe: the app's own scan, as editable pieces
let uid = 0;
function findPieces(scene) {
  const list = scanTags(scene, true, scanWardrobe), offs = window.__betaWardDefaults || {};
  return list.map(p => ({ id: ++uid, name: p.name, area: p.area || 'Other', adult: p.key.startsWith('Tag|') ? !!p.targets[0]?.mesh.userData?.wardrobe?.adult : !OUTER.has(p.label),
    off: !!offs[p.key], remove: false, targets: p.targets.map(t => ({ mesh: t.mesh, mat: t.mat })) }));
}
export function newPiece(part) { return { id: ++uid, name: tidyName(part.label), area: 'Other', adult: true, off: false, remove: false, targets: [{ mesh: part.mesh, mat: part.mat }] }; }
const tidyName = s => s.split(' · ')[0].replace(/\(instance\)/ig, '').replace(/^N\d+_\d+_\d+_/i, '').replace(/[_.\-]+/g, ' ').replace(/\d+$/, '').trim().replace(/\b\w/g, c => c.toUpperCase()) || 'Piece';

export function show(pieces, on) {   // preview: on = id -> bool
  for (const p of pieces) { const v = on[p.id] !== false && !p.remove; for (const t of p.targets) { if (t.mat) t.mat.visible = v; else t.mesh.visible = v; } }
}
const tagOf = p => ({ name: p.name.trim() || 'Piece', area: p.area, ...(p.adult ? { adult: true } : {}), ...(p.off ? { off: true } : {}) });

// ---------- 3. textures
async function decode(blob) { return createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); }
function canvas(w, h) { if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h); const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
async function toBlob(c, type, q) { return c.convertToBlob ? c.convertToBlob({ type, quality: q }) : new Promise(r => c.toBlob(r, type, q)); }
function hasAlpha(ctx, w, h) { const d = ctx.getImageData(0, 0, w, h).data; for (let i = 3; i < d.length; i += 4) if (d[i] < 250) return true; return false; }
// shrink one picture to fit `cap`, JPEG when it has no see-through pixels, PNG when it does
async function shrink(img, cap) {
  const w0 = img.width, h0 = img.height, s = Math.min(1, cap / Math.max(w0, h0));
  const w = Math.max(1, Math.round(w0 * s)), h = Math.max(1, Math.round(h0 * s));
  const c = canvas(w, h), ctx = c.getContext('2d', { willReadFrequently: true });
  if (img.data) {   // pixel arrays (TGA and similar): put them on a canvas first
    const src = canvas(w0, h0), sx = src.getContext('2d'), d = new Uint8ClampedArray(w0 * h0 * 4), n = img.data.length / (w0 * h0);
    for (let i = 0, j = 0; i < d.length; i += 4, j += n) { d[i] = img.data[j]; d[i + 1] = img.data[j + 1]; d[i + 2] = img.data[j + 2]; d[i + 3] = n > 3 ? img.data[j + 3] : 255; }
    sx.putImageData(new ImageData(d, w0, h0), 0, 0); img = src;
  }
  ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0, w, h);
  const alpha = hasAlpha(ctx, w, h);
  const blob = await toBlob(c, alpha ? 'image/png' : 'image/jpeg', 0.88);
  return { blob, w, h, alpha, canvas: c };
}

// ---------- 4. export
// opts: { target: bytes, maxCap: px, onStage }
export async function convert(model, pieces, opts) {
  const o = { target: 30e6, maxCap: 2048, onStage: () => { }, ...opts };
  if (model.src) return editGlb(model, pieces, o);
  // rebuilding changes the scene, so it works on a fresh copy; pieces are matched to it part by part
  o.onStage('Preparing…');
  const fresh = await load(model.file, () => { }, model.picked ? async list => list.find(x => x.name === model.picked)?.name || list[0].name : undefined);
  const idx = t => model.parts.findIndex(p => p.mesh === t.mesh && p.mat === t.mat);
  const mapped = pieces.map(p => ({ ...p, targets: p.targets.map(t => { const k = idx(t); return k >= 0 ? fresh.parts[k] : null; }).filter(Boolean).map(t => ({ mesh: t.mesh, mat: t.mat })) }));
  return exportScene(fresh, mapped, o);
}

// --- glTF/VRM: edit the file itself (every VRM setting, expression and spring bone stays exactly as it was)
function readGlb(buf) {
  const dv = new DataView(buf); let off = 12, json, bin;
  while (off < buf.byteLength) { const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true), chunk = new Uint8Array(buf, off + 8, len);
    if (type === 0x4E4F534A) json = JSON.parse(new TextDecoder().decode(chunk)); else if (type === 0x004E4942) bin = chunk; off += 8 + len; }
  return { json, bin };
}
function writeGlb(json, views) {   // views: Uint8Array per bufferView, in order
  let size = 0; for (const v of views) size += (v.length + 3) & ~3;
  const bin = new Uint8Array(size); let off = 0;
  json.bufferViews.forEach((bv, i) => { const v = views[i]; bin.set(v, off); bv.byteOffset = off; bv.byteLength = v.length; bv.buffer = 0; off += (v.length + 3) & ~3; });
  if (json.buffers?.length) json.buffers = [{ byteLength: size }];
  let txt = new TextEncoder().encode(JSON.stringify(json)); const pad = (4 - txt.length % 4) % 4;
  const jb = new Uint8Array(txt.length + pad).fill(0x20); jb.set(txt);
  const total = 12 + 8 + jb.length + (size ? 8 + size : 0), out = new ArrayBuffer(total), dv = new DataView(out), u = new Uint8Array(out);
  dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true);
  dv.setUint32(12, jb.length, true); dv.setUint32(16, 0x4E4F534A, true); u.set(jb, 20);
  if (size) { const b = 20 + jb.length; dv.setUint32(b, size, true); dv.setUint32(b + 4, 0x004E4942, true); u.set(bin, b + 8); }
  return out;
}

async function editGlb(model, pieces, o) {
  const { json, bin } = readGlb(model.src.slice(0));
  json.bufferViews = json.bufferViews || [];
  const assoc = model.gltf.parser.associations;
  json.nodes = json.nodes || []; json.meshes = json.meshes || [];
  const parentOf = new Map(); json.nodes.forEach((n, i) => (n.children || []).forEach(c => parentOf.set(c, i)));
  // where each piece lives in the file: a whole node, or some primitives (materials) of a mesh
  const nodeOf = mesh => { for (let x = mesh; x; x = x.parent) { const a = assoc.get(x); if (a && a.nodes !== undefined) return a.nodes; } return undefined; };
  const tagNode = (n, tag) => { const node = json.nodes[n]; node.extras = { ...(node.extras || {}), wardrobe: tag }; };
  const moves = new Map();   // node -> [{prim, piece}]
  for (const p of pieces) {
    for (const t of p.targets) {
      const a = assoc.get(t.mesh) || {}, n = nodeOf(t.mesh); if (n === undefined) continue;
      const meshDef = json.meshes[json.nodes[n].mesh];
      if (a.primitives === undefined || !meshDef || meshDef.primitives.length === 1) { p.remove ? (json.nodes[n].__drop = true) : tagNode(n, tagOf(p)); continue; }
      (moves.get(n) || moves.set(n, []).get(n)).push({ prim: a.primitives, piece: p });
    }
  }
  // primitives that are their own garment move into their own node (same skin, same place), so they can carry a tag
  for (const [n, list] of moves) {
    const node = json.nodes[n], mi = node.mesh, meshDef = json.meshes[mi], take = new Set(list.map(x => x.prim));
    if (take.size === meshDef.primitives.length && new Set(list.map(x => x.piece)).size === 1) { const p = list[0].piece; p.remove ? (node.__drop = true) : tagNode(n, tagOf(p)); continue; }
    const byPiece = new Map(); for (const x of list) { const a = byPiece.get(x.piece) || byPiece.set(x.piece, []).get(x.piece); if (!a.includes(x.prim)) a.push(x.prim); }   // outline copies point at the same primitive
    for (const [p, prims] of byPiece) {
      if (p.remove) continue;
      const nm = json.meshes.push({ name: p.name, primitives: prims.map(i => meshDef.primitives[i]), ...(meshDef.weights ? { weights: meshDef.weights } : {}), ...(meshDef.extras ? { extras: meshDef.extras } : {}) }) - 1;
      const nn = json.nodes.push({ name: p.name, mesh: nm, ...(node.skin !== undefined ? { skin: node.skin } : {}),
        ...['translation', 'rotation', 'scale', 'matrix'].reduce((a, k) => (node[k] ? { ...a, [k]: node[k] } : a), {}), extras: { wardrobe: tagOf(p) } }) - 1;
      const par = parentOf.get(n);
      if (par !== undefined) json.nodes[par].children.push(nn); else for (const s of json.scenes || []) if (s.nodes.includes(n)) s.nodes.push(nn);
    }
    meshDef.primitives = meshDef.primitives.filter((_, i) => !take.has(i));
    if (!meshDef.primitives.length) node.__drop = true;
  }
  for (const node of json.nodes) if (node.__drop) { delete node.__drop; delete node.mesh; delete node.skin; }
  delete json.animations;   // the app brings its own animations

  // pictures: shrink until the whole file fits the target
  const views = json.bufferViews.map(bv => bin.subarray(bv.byteOffset || 0, (bv.byteOffset || 0) + bv.byteLength));
  const imgs = (json.images || []).map((im, i) => ({ i, im })).filter(x => x.im.bufferView !== undefined || /^data:/.test(x.im.uri || ''));
  const rawOf = x => x.im.bufferView !== undefined ? views[x.im.bufferView] : Uint8Array.from(atob(x.im.uri.split(',')[1]), c => c.charCodeAt(0));
  const geomBytes = () => views.reduce((s, v, i) => s + (imgs.some(x => x.im.bufferView === i) ? 0 : v.length), 0);
  let done = 0;
  for (const x of imgs) {
    o.onStage('Textures ' + (++done) + ' of ' + imgs.length);
    x.orig = rawOf(x); x.mime = x.im.mimeType || (x.orig[0] === 0x89 ? 'image/png' : 'image/jpeg');
    if (!/png|jpe?g/.test(x.mime)) { x.keep = true; continue; }   // KTX2/WebP/etc: leave as is
    try { x.bmp = await decode(new Blob([x.orig], { type: x.mime })); } catch { x.keep = true; continue; }
    x.cap = Math.min(o.maxCap, Math.max(x.bmp.width, x.bmp.height));
    await encodeImg(x);
  }
  await fitBudget(imgs.filter(x => !x.keep), geomBytes() + 2e5, o, encodeImg);
  for (const x of imgs) {
    if (x.keep) continue;
    if (x.im.bufferView === undefined) { x.im.bufferView = views.push(new Uint8Array(0)) - 1; json.bufferViews.push({ buffer: 0, byteLength: 0 }); delete x.im.uri; }
    views[x.im.bufferView] = x.bytes; x.im.mimeType = x.type; x.bmp.close?.();
  }
  json.asset = { ...json.asset, generator: (json.asset?.generator ? json.asset.generator + ' + ' : '') + 'Forma for Companion' };
  return { buffer: writeGlb(json, views), ext: model.isVrm ? 'vrm' : 'glb', textures: imgs.length };
}
async function encodeImg(x) {
  const s = x.cap >= Math.max(x.bmp.width, x.bmp.height);
  const r = await shrink(x.bmp, x.cap);
  const bytes = new Uint8Array(await r.blob.arrayBuffer());
  // an untouched JPEG that's already small enough stays exactly as it was
  if (s && bytes.length >= x.orig.length) { x.bytes = x.orig; x.type = x.mime; } else { x.bytes = bytes; x.type = r.blob.type; }
  x.size = x.bytes.length; x.w = r.w; x.h = r.h;
}
// biggest pictures go down a size first, never below 512 px, until everything fits
async function fitBudget(list, fixed, o, enc) {
  const total = () => fixed + list.reduce((s, x) => s + x.size, 0);
  let guard = 0;
  while (total() > o.target && guard++ < 200) {
    const x = list.filter(x => x.cap > 512).sort((a, b) => b.size - a.size)[0]; if (!x) break;
    x.cap = Math.max(512, x.cap >> 1); o.onStage('Fitting under ' + Math.round(o.target / 1e6) + ' MB…'); await enc(x);
  }
}

// --- FBX / PMX / glTF with loose files: rebuild as a clean .glb with the app's material style
async function exportScene(model, pieces, o) {
  const scene = model.scene;
  // materials the exporter understands (MMD toon and old shiny ones become standard, like the app does)
  scene.traverse(m => { if (!m.isMesh) return; const conv = x => (!x || x.isMeshStandardMaterial || x.isMeshBasicMaterial) ? x : std(x);
    m.material = Array.isArray(m.material) ? m.material.map(conv) : conv(m.material); });
  // FBX meshes load with every triangle corner as its own vertex: weld identical ones (often 3-5x less data)
  let w = 0; scene.traverse(m => { if (m.isMesh && !m.geometry.index) w++; }); let wi = 0;
  const weld = []; scene.traverse(m => { if (m.isMesh && !m.geometry.index) weld.push(m); });
  for (const m of weld) { o.onStage('Welding meshes ' + (++wi) + ' of ' + w); await new Promise(r => setTimeout(r)); const g = m.geometry; g.deleteAttribute('tangent'); m.geometry = mergeVertices(g, 1e-5); g.dispose(); }
  // pieces whose garment is one material of a bigger mesh get their own mesh (sharing the same vertex data)
  const hidden = [], added = [];
  for (const p of pieces) {
    for (const t of p.targets) {
      const mesh = t.mesh;
      if (p.remove && !t.mat) { hidden.push([mesh, mesh.parent]); mesh.parent?.remove(mesh); continue; }
      if (!t.mat) { mesh.userData.wardrobe = tagOf(p); continue; }
      const mats = mesh.material, mi = mats.indexOf(t.mat), g = mesh.geometry;
      const groups = g.groups.filter(gr => gr.materialIndex === mi); if (!groups.length) continue;
      if (!p.remove) {
        const ng = new THREE.BufferGeometry(); for (const k in g.attributes) ng.setAttribute(k, g.attributes[k]);
        ng.morphAttributes = g.morphAttributes; ng.morphTargetsRelative = g.morphTargetsRelative; ng.setIndex(g.index);
        groups.forEach(gr => ng.addGroup(gr.start, gr.count, 0));
        const nm = mesh.isSkinnedMesh ? new THREE.SkinnedMesh(ng, [t.mat]) : new THREE.Mesh(ng, [t.mat]);
        nm.name = p.name; nm.userData.wardrobe = tagOf(p);
        if (mesh.morphTargetDictionary) { nm.morphTargetDictionary = mesh.morphTargetDictionary; nm.morphTargetInfluences = mesh.morphTargetInfluences.slice(); }
        nm.position.copy(mesh.position); nm.quaternion.copy(mesh.quaternion); nm.scale.copy(mesh.scale);
        mesh.parent.add(nm); if (mesh.isSkinnedMesh) nm.bind(mesh.skeleton, mesh.bindMatrix);
        added.push(nm);
      }
      g.groups = g.groups.filter(gr => gr.materialIndex !== mi);   // the original mesh no longer draws it
    }
  }
  // drop what the app never uses: per-object import data, tangents, unused colours / extra UV sets
  scene.traverse(x => { const w = x.userData?.wardrobe; x.userData = w ? { wardrobe: w } : {}; if (!x.isMesh) return; const g = x.geometry; g.userData = {};
    const mats = [].concat(x.material); g.deleteAttribute('tangent');
    if (!mats.some(m => m?.vertexColors)) g.deleteAttribute('color');
    if (!mats.some(m => m?.aoMap || m?.lightMap)) { g.deleteAttribute('uv1'); g.deleteAttribute('uv2'); } });

  // pictures: shrink each, then export; if the file is still too big, shrink the biggest and export again
  const texs = new Map();
  scene.traverse(x => { if (!x.isMesh) return; for (const m of [].concat(x.material)) for (const k in m) { const t = m[k]; if (t?.isTexture && t.image?.width && !texs.has(t)) texs.set(t, { t, img: t.image }); } });
  const list = [...texs.values()]; let n = 0;
  for (const x of list) { o.onStage('Textures ' + (++n) + ' of ' + list.length); x.cap = Math.min(o.maxCap, Math.max(x.img.width, x.img.height));
    try { await encTex(x); } catch { x.size = 0; x.cap = 0; scene.traverse(y => { if (y.isMesh) for (const m of [].concat(y.material)) for (const k in m) if (m[k] === x.t) m[k] = null; }); } }   // unreadable picture (compressed DDS…): dropped
  const vis = new Map(); scene.traverse(x => { vis.set(x, x.visible); x.visible = true; for (const m of [].concat(x.material || [])) if (m) { vis.set(m, m.visible); m.visible = true; } });
  let buffer, guard = 0;
  try {
    for (;;) {
      o.onStage('Writing file…');
      buffer = await new GLTFExporter().parseAsync(scene, { binary: true, onlyVisible: false, animations: [] });
      if (buffer.byteLength <= o.target || guard++ > 12) break;
      const x = list.filter(x => x.cap > 512).sort((a, b) => b.size - a.size)[0]; if (!x) break;
      x.cap = Math.max(512, x.cap >> 1); o.onStage('Fitting under ' + Math.round(o.target / 1e6) + ' MB…'); await encTex(x);
    }
  } finally {
    for (const [k, v] of vis) k.visible = v;
  }
  return { buffer, ext: 'glb', textures: list.length };
}
async function encTex(x) {
  const r = await shrink(x.img, x.cap);
  x.t.image = r.canvas; x.t.userData.mimeType = r.alpha ? 'image/png' : 'image/jpeg'; x.t.needsUpdate = true;
  x.size = r.blob.size;
}
function std(m) {
  const n = new THREE.MeshStandardMaterial({ name: m.name, color: m.color || new THREE.Color(1, 1, 1), map: m.map || null, normalMap: m.normalMap || null, alphaMap: m.alphaMap || null,
    emissive: m.emissive || new THREE.Color(0), emissiveMap: m.emissiveMap || null, transparent: !!m.transparent, opacity: m.opacity ?? 1, alphaTest: m.alphaTest || 0,
    side: m.side ?? THREE.FrontSide, roughness: 0.72, metalness: 0 });
  if (m.uniforms?.diffuse?.value?.isColor) n.color.copy(m.uniforms.diffuse.value);
  if (!n.map && m.uniforms?.map?.value?.isTexture) n.map = m.uniforms.map.value;
  if (n.map) n.map.colorSpace = THREE.SRGBColorSpace;
  if (n.transparent && n.map && n.opacity >= 1) { n.alphaTest = 0.5; n.transparent = false; }
  return n;
}

// ---------- 5. check: open the finished file the way the app does
export async function check(buffer) {
  const gltf = await makeLoader().parseAsync(buffer.slice(0), '');
  const r = { ok: true, vrm: !!gltf.userData?.vrm, body: '', face: '', physics: '', wardrobe: [] };
  let scene = gltf.scene;
  if (r.vrm) {
    const v = gltf.userData.vrm; scene = v.scene;
    const ex = v.expressionManager ? v.expressionManager.expressions.length : 0;
    const joints = v.springBoneManager ? v.springBoneManager.joints.size : 0;
    r.body = 'VRM skeleton ready'; r.face = ex ? ex + ' expressions' : 'none';
    r.physics = joints ? joints + ' spring bones (hair / cloth / body)' : 'none in this model';
  } else {
    try {
      const { note } = glbToVrm(gltf);
      const m = /Body: ([^.]*)\. Face: ([^.]*)\. (.*)$/.exec(note) || [];
      r.body = m[1] || note; r.face = m[2] || ''; r.physics = (m[3] || '').replace(/^Physics:\s*/, '').replace(/\.$/, '');
    } catch (e) { r.ok = false; r.body = e.message; }
  }
  r.wardrobe = scanTags(scene, true, scanWardrobe).map(p => ({ name: p.name, area: p.area, tagged: p.key.startsWith('Tag|') }));
  r.scene = scene;
  return r;
}
