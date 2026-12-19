// Forma: turns any downloaded character into a Companion-ready file, in the browser.
// It uses the app's own code (importer, rig finder, jiggle finder, wardrobe scan), so what it reports is what the app will do.
// Built for big files on phones: nothing is ever held in memory whole.
//   - VRM / GLB are read from the file in pieces (geometry once, each picture on its own)
//   - archives: a zip is read in place, 7z / rar unpack in a background worker reading from disk
//   - every picture is shrunk to its final size the moment it's read, then only the small copy is kept
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { VRMLoaderPlugin } from '@pixiv/three-vrm';
import { openModel } from '../../../src/importer.js';
import { glbToVrm } from '../../../src/glbrig.js';
import { scanWardrobe } from '../../../src/wardrobe.js';
import { scan as scanTags } from '../../../beta/wardrobe-tags.js';
import { sniff, openArchive } from './archive.js';
import { FINAL, store, side, dietOn, dietOff, dietStats, slim, decode, encode, canvas, free } from './diet.js';

export { THREE };
const OUTER = new Set(['Hat', 'Glasses', 'Jewelry', 'Scarf / tie', 'Jacket', 'Gloves', 'Belt', 'Socks / tights', 'Shoes', 'Bag', 'Accessory']);
export const AREAS = ['Head', 'Top', 'Bottom', 'Legs', 'Feet', 'Accessories', 'Underwear', 'Body', 'Other'];
const KIND = { zip: 'ZIP archive', '7z': '7-Zip archive', rar: 'RAR archive', glb: 'glTF / VRM model', fbx: 'FBX model', pmx: 'MMD model (PMX)', pmd: 'MMD model (PMD)', gltf: 'glTF model' };
const kb = b => b > 1e6 ? (b / 1e6).toFixed(1) + ' MB' : Math.round(b / 1e3) + ' KB';
const frame = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
const friendly = m => Object.assign(new Error(m), { friendly: true });

function makeLoader(manager) { const l = new GLTFLoader(manager); l.register(p => new VRMLoaderPlugin(p)); return l; }

// ---------- GLB pieces
async function glbLayout(blob) {
  const h = new DataView(await blob.slice(0, 20).arrayBuffer());
  if (h.getUint32(0, true) !== 0x46546C67) throw friendly('This glTF file is damaged.');
  const jl = h.getUint32(12, true), json = JSON.parse(new TextDecoder().decode(await blob.slice(20, 20 + jl).arrayBuffer()));
  let binStart = 0; if (blob.size > 20 + jl + 8) { const b = new DataView(await blob.slice(20 + jl, 28 + jl).arrayBuffer()); if (b.getUint32(4, true) === 0x004E4942) binStart = 28 + jl; }
  json.bufferViews = json.bufferViews || [];
  const imgViews = new Set((json.images || []).map(i => i.bufferView).filter(v => v !== undefined));
  return { json, binStart, imgViews };
}
const viewOf = async (blob, L, i) => { const bv = L.json.bufferViews[i], s = L.binStart + (bv.byteOffset || 0); return new Uint8Array(await blob.slice(s, s + bv.byteLength).arrayBuffer()); };
// 1x1 see-through PNG: stands in for every picture while the model's shape loads
const DOT = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=='), c => c.charCodeAt(0));
// the model without its pictures (usually a small part of the file)
async function liteGlb(blob, L, say) {
  const json = structuredClone(L.json), views = [];
  for (let i = 0; i < json.bufferViews.length; i++) { views.push(L.imgViews.has(i) ? DOT : await viewOf(blob, L, i)); if (say && i % 20 === 0) say(i / json.bufferViews.length); }
  for (const im of json.images || []) { if (im.bufferView !== undefined) im.mimeType = 'image/png'; else if (im.uri) { im.uri = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=='; delete im.mimeType; } }
  // pictures in other formats (KTX2, WebP extensions) aren't needed for the shape
  for (const t of json.textures || []) if (t.extensions) { for (const k of Object.keys(t.extensions)) if (/basisu|webp|avif|dds/i.test(k)) { const s = t.extensions[k].source; delete t.extensions[k]; if (t.source === undefined) t.source = s; } }
  if (json.extensionsRequired) json.extensionsRequired = json.extensionsRequired.filter(e => !/basisu|webp|avif|dds/i.test(e));
  return writeGlb(json, views);
}

// ---------- 1. open
// onStage(text, fraction 0..1 or null, logLine?) : the page turns this into a bar, a % and a running log
export async function load(file, onStage = () => { }, choose) {
  const kind0 = await sniff(file, file.name);
  onStage('Opening ' + file.name, 0.02, `File: ${file.name} (${kb(file.size)}), looks like a ${KIND[kind0] || 'file of unknown type'}`);
  await frame();
  let src = { blob: file, open: () => file.stream(), size: file.size }, kind = kind0, name = file.name; side.files = new Map();
  if (['zip', '7z', 'rar'].includes(kind0)) {
    const a = await openArchive(file, kind0, choose, onStage);
    src = a.model; kind = a.kind; name = a.modelName; side.files = a.side;
    onStage(null, 0.1, `Model inside: ${name.split('/').pop()} (${kb(src.size)})`);
  }
  if (!['glb', 'gltf', 'fbx', 'pmx', 'pmd'].includes(kind)) throw friendly('This file type can\'t be opened. Use .vrm, .glb, .fbx, .pmx, or a .zip / .7z / .rar with one inside.');

  let gltf, imgs = null, L = null;
  if (kind === 'glb') {
    // one pass through the file: shape data kept, each picture shrunk the moment it has passed, nothing else held
    ({ L, imgs } = await streamGlb(src, onStage));
    onStage('Building the model…', 0.86); await frame();
    gltf = await makeLoader().parseAsync(liteFrom(L), '');
    showPictures(L, imgs, gltf);
  } else {
    if (!src.blob) { onStage('Unpacking the model…', 0.15); src = { ...src, blob: await new Response(src.open()).blob() }; }
    onStage(kind === 'fbx' ? 'Reading the FBX… (big FBX files take a while)' : 'Reading the model…', 0.2); await frame();
    let lastT = 0;
    dietOn(() => { const now = performance.now(); if (now - lastT < 150 && dietStats.done < dietStats.pending) return; lastT = now;
      if (dietStats.pending) onStage(`Shrinking textures as they load · ${dietStats.done} of ${dietStats.pending}`, 0.35 + 0.5 * dietStats.done / dietStats.pending); });
    const url = URL.createObjectURL(src.blob);
    try { gltf = (await openModel(url, m => makeLoader(m), p => { if (p < 1) onStage(null, 0.2 + 0.1 * p); })).gltf; }
    finally { await dietOff(); URL.revokeObjectURL(url); }
    if (dietStats.pending) onStage(null, 0.86, `Textures: ${dietStats.pending - dietStats.failed} shrunk to ${FINAL} px or less${dietStats.failed ? `, ${dietStats.failed} missing (not in the file)` : ''}`);
  }
  const isVrm = !!gltf.userData?.vrm, scene = gltf.userData?.vrm?.scene || gltf.scene;
  onStage('Finding clothes and parts…', 0.9, `Opened as ${isVrm ? 'VRM' : (KIND[kind] || kind)}`); await frame();
  scene.updateMatrixWorld(true);
  const m = { file, src, name, kind, isVrm, gltf, scene, L, imgs, stats: measure(scene, file.size, imgs), pieces: findPieces(scene), parts: listParts(scene) };
  onStage('Ready', 1, `${m.stats.tris.toLocaleString()} triangles, ${m.stats.textures} textures, ${m.pieces.length} wardrobe pieces found`);
  return m;
}

// reads a stream front to back; only what's asked for is kept
function byteReader(stream, onPos) {
  const r = stream.getReader(); const buf = []; let have = 0, pos = 0;
  async function fill(n) { while (have < n) { const { done, value } = await r.read(); if (done) throw friendly('The file ended early (it may be incomplete or still downloading).'); if (value.length) { buf.push(value); have += value.length; } } }
  function take(n, into) { let o = 0; while (o < n) { const c = buf[0], k = Math.min(c.length, n - o); into(c.subarray(0, k), o); o += k; if (k === c.length) buf.shift(); else buf[0] = c.subarray(k); } have -= n; pos += n; onPos(pos); }
  return {
    get pos() { return pos; },
    async read(n) { await fill(n); const out = new Uint8Array(n); take(n, (c, o) => out.set(c, o)); return out; },
    async readBlob(n, type) { const parts = []; let left = n; while (left > 0) { await fill(1); const k = Math.min(buf[0].length, left); take(k, c => parts.push(c.slice())); left -= k; } return new Blob(parts, { type }); },
    async skip(n) { while (n > 0) { await fill(1); const k = Math.min(buf[0].length, n); take(k, () => { }); n -= k; } },
    async left() { try { await fill(1); return true; } catch { return false; } },
    cancel() { r.cancel().catch(() => { }); },
  };
}
async function streamGlb(src, onStage) {
  let lastT = 0;
  const R = byteReader(src.open(), p => { const now = performance.now(); if (now - lastT > 200) { lastT = now; onStage(null, 0.12 + 0.72 * p / (src.size || 1)); } });
  const head = new DataView((await R.read(20)).buffer);
  if (head.getUint32(0, true) !== 0x46546C67) throw friendly('This glTF / VRM file is damaged.');
  const json = JSON.parse(new TextDecoder().decode(await R.read(head.getUint32(12, true))));
  json.bufferViews = json.bufferViews || [];
  let binStart = R.pos; if (await R.left()) { const c = new DataView((await R.read(8)).buffer); binStart = R.pos; if (c.getUint32(4, true) !== 0x004E4942) binStart = -1; }
  const imgs = (json.images || []).map((im, i) => ({ i, im })), imgOfView = new Map(); imgs.forEach(x => { if (x.im.bufferView !== undefined) imgOfView.set(x.im.bufferView, x); });
  const imgViews = new Set(imgOfView.keys()), geom = new Map(), kept = [];
  const order = json.bufferViews.map((bv, i) => ({ i, s: (bv.byteOffset || 0), n: bv.byteLength })).sort((a, b) => a.s - b.s);
  onStage('Reading the model and shrinking textures as they come…', 0.12, `${imgs.length} textures, ${(json.meshes || []).length} meshes, ${(json.nodes || []).length} nodes. Each texture is shrunk to ${FINAL} px or less, then let go`);
  let n = 0;
  for (const v of order) {
    const at = binStart + v.s;
    if (binStart < 0) break;
    if (at < R.pos) {   // a view inside one already read (rare): copy it from there
      const host = kept.find(k => k.s <= at && at + v.n <= k.s + k.bytes.length);
      if (host && !imgViews.has(v.i)) geom.set(v.i, host.bytes.slice(at - host.s, at - host.s + v.n));
      continue;
    }
    await R.skip(at - R.pos);
    const x = imgOfView.get(v.i);
    if (x) { onStage(`Shrinking texture ${++n} of ${imgs.length}`); await picture(x, await R.readBlob(v.n, x.im.mimeType || ''), n, onStage); }
    else { const b = await R.read(v.n); geom.set(v.i, b); kept.push({ s: at, bytes: b }); }
  }
  R.cancel();
  for (const x of imgs) if (!x.pv && !x.keep && x.im.uri) { try { await picture(x, await (await fetch(x.im.uri)).blob(), ++n, onStage); } catch { x.keep = true; } }
  return { L: { json, geom, imgViews }, imgs };
}
// one picture: shrunk to its final size, a small copy kept for the preview, the original let go
async function picture(x, bytes, n, onStage) {
  x.origSize = bytes.size; x.mime = x.im.mimeType || bytes.type;
  if (/ktx|basis/i.test(x.mime)) { x.keep = true; x.raw = bytes; onStage(null, null, `Texture ${n}: GPU format, kept as it is`); return; }
  try {
    const pv = await slim(bytes), st = store.get(pv);
    Object.assign(x, st, { pv }); x.srcRef = bytes.size <= 3e6 ? bytes : null;
    onStage(null, null, `Texture ${n}: ${st.w0}×${st.h0} → ${st.w}×${st.h} ${st.alpha ? 'PNG (see-through)' : 'JPEG'}, ${kb(x.origSize)} → ${kb(st.blob.size)}`);
  } catch { x.keep = true; x.raw = bytes; onStage(null, null, `Texture ${n}: couldn't be read on this device, kept as it is`); }
  await new Promise(r => setTimeout(r));
}
// the model without its pictures, for building the preview
function liteFrom(L) {
  const json = structuredClone(L.json), views = json.bufferViews.map((_, i) => L.imgViews.has(i) ? DOT : (L.geom.get(i) || new Uint8Array(0)));
  for (const im of json.images || []) { if (im.bufferView !== undefined) im.mimeType = 'image/png'; else if (im.uri) { im.uri = 'data:image/png;base64,' + btoa(String.fromCharCode(...DOT)); delete im.mimeType; } }
  for (const t of json.textures || []) if (t.extensions) { for (const k of Object.keys(t.extensions)) if (/basisu|webp|avif|dds/i.test(k)) { const s = t.extensions[k].source; delete t.extensions[k]; if (t.source === undefined) t.source = s; } }
  if (json.extensionsRequired) json.extensionsRequired = json.extensionsRequired.filter(e => !/basisu|webp|avif|dds/i.test(e));
  return writeGlb(json, views);
}
function showPictures(L, imgs, gltf) {
  const json = L.json, texOf = new Map();
  for (const [obj, a] of gltf.parser.associations) if (obj?.isTexture && a.textures !== undefined) {
    const td = json.textures?.[a.textures]; if (!td) continue; let s = td.source; if (s === undefined && td.extensions) for (const e of Object.values(td.extensions)) if (e.source !== undefined) s = e.source;
    if (s !== undefined) (texOf.get(s) || texOf.set(s, []).get(s)).push(obj); }
  for (const x of imgs) if (x.pv) for (const t of texOf.get(x.i) || []) { t.dispose(); t.image = x.pv; t.needsUpdate = true; }
}

function measure(scene, bytes, imgs) {
  let tris = 0, meshes = 0; const tex = new Set(); let px = 0;
  scene.traverse(o => { if (!o.isMesh) return; meshes++; const g = o.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
    for (const m of [].concat(o.material)) for (const t of texturesOf(m)) if (t.image) tex.add(t.image); });
  if (imgs) { for (const x of imgs) px = Math.max(px, x.w0 || 0, x.h0 || 0); }
  else for (const i of tex) { const s = store.get(i); px = Math.max(px, s?.w0 || i.width || 0, s?.h0 || i.height || 0); }
  return { bytes, tris: Math.round(tris), meshes, textures: imgs ? imgs.length : tex.size, biggest: px };
}
// textures of any material, including VRM (MToon) ones that keep them in shader uniforms
function texturesOf(m) { const out = new Set(); if (!m) return out; for (const k in m) if (m[k]?.isTexture) out.add(m[k]);
  for (const k in m.uniforms || {}) { const v = m.uniforms[k]?.value; if (v?.isTexture) out.add(v); } return out; }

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

// ---------- GLB file writing
function readGlb(buf) {
  const dv = new DataView(buf); let off = 12, json, bin;
  while (off < buf.byteLength) { const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true), chunk = new Uint8Array(buf, off + 8, len);
    if (type === 0x4E4F534A) json = JSON.parse(new TextDecoder().decode(chunk)); else if (type === 0x004E4942) bin = chunk; off += 8 + len; }
  json.bufferViews = json.bufferViews || [];
  return { json, bin };
}
function writeGlb(json, views) {   // views: Uint8Array per bufferView, in order
  let size = 0; for (const v of views) size += (v.length + 3) & ~3;
  const bin = new Uint8Array(size); let off = 0;
  json.bufferViews.forEach((bv, i) => { const v = views[i]; bin.set(v, off); bv.byteOffset = off; bv.byteLength = v.length; bv.buffer = 0; off += (v.length + 3) & ~3; });
  json.buffers = size ? [{ byteLength: size }] : [];
  const txt = new TextEncoder().encode(JSON.stringify(json)), pad = (4 - txt.length % 4) % 4;
  const jb = new Uint8Array(txt.length + pad).fill(0x20); jb.set(txt);
  const total = 12 + 8 + jb.length + (size ? 8 + size : 0), out = new ArrayBuffer(total), dv = new DataView(out), u = new Uint8Array(out);
  dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true);
  dv.setUint32(12, jb.length, true); dv.setUint32(16, 0x4E4F534A, true); u.set(jb, 20);
  if (size) { const b = 20 + jb.length; dv.setUint32(b, size, true); dv.setUint32(b + 4, 0x004E4942, true); u.set(bin, b + 8); }
  return out;
}

// ---------- 3. convert   opts: { target: bytes, onStage }
export async function convert(model, pieces, opts) {
  const o = { target: 30e6, onStage: () => { }, ...opts };
  return model.L ? editGlb(model, pieces, o) : exportScene(model, pieces, o);
}

// pictures that still don't fit: the biggest goes down a size (never below 512 px) until the file fits
async function fitBudget(list, fixed, o) {
  const total = () => fixed + list.reduce((s, x) => s + x.size, 0);
  let guard = 0;
  while (total() > o.target && guard++ < 300) {
    const x = list.filter(x => x.cap > 512).sort((a, b) => b.size - a.size)[0]; if (!x) break;
    x.cap = Math.max(512, x.cap >> 1);
    o.onStage(`${kb(total())} is over ${Math.round(o.target / 1e6)} MB: shrinking the biggest texture to ${x.cap} px`, 0.78, `Over target: a ${x.w}×${x.h} texture goes down to ${x.cap} px`);
    const img = await decode(x.blob);
    try { const r = await encode(img, x.cap, false, x.alpha); Object.assign(x, r, { size: r.blob.size }); } finally { free(img); }
  }
}

// --- VRM / GLB: edit the file itself (every VRM setting, expression and spring bone stays exactly as it was)
async function editGlb(model, pieces, o) {
  const L = model.L, json = structuredClone(L.json);
  o.onStage('Writing the wardrobe into the file…', 0.05);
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
  o.onStage(null, null, `Wardrobe written into the file: ${pieces.filter(p => !p.remove).length} pieces${pieces.some(p => p.remove) ? ', ' + pieces.filter(p => p.remove).length + ' removed' : ''}`);

  // shape data straight from the file
  const views = json.bufferViews.map((_, i) => L.imgViews.has(i) ? null : (L.geom.get(i) || new Uint8Array(0)));
  const imgs = model.imgs.filter(x => !x.keep && x.blob).map(x => { x.cap = Math.max(x.w, x.h); x.size = x.blob.size; return x; });
  const fixed = views.reduce((s, v) => s + (v ? v.length : 0), 0) + model.imgs.filter(x => x.keep && x.raw).reduce((s, x) => s + x.raw.size, 0) + 2e5;
  o.onStage(null, 0.55, `Shape data: ${kb(fixed)}. Textures (already shrunk): ${kb(imgs.reduce((s, x) => s + x.size, 0))}`);
  await fitBudget(imgs, fixed, o);
  o.onStage('Writing the file…', 0.85);
  for (const x of model.imgs) {
    let bytes, type;
    if (x.keep) { if (!x.raw) continue; bytes = new Uint8Array(await x.raw.arrayBuffer()); type = x.mime; }
    else { const small = x.srcRef && x.cap >= Math.max(x.w0, x.h0) && x.srcRef.size <= x.blob.size;   // the original was already small: keep it exactly
      bytes = new Uint8Array(await (small ? x.srcRef : x.blob).arrayBuffer()); type = small ? x.mime : x.blob.type; }
    const im = json.images[x.i]; let bvI = im.bufferView;
    if (bvI === undefined) { bvI = json.bufferViews.push({ buffer: 0, byteLength: 0 }) - 1; views.push(null); }
    im.bufferView = bvI; delete im.uri; im.mimeType = type; views[bvI] = bytes;
  }
  for (let i = 0; i < views.length; i++) if (!views[i]) views[i] = new Uint8Array(0);
  json.asset = { ...json.asset, generator: (json.asset?.generator ? json.asset.generator + ' + ' : '') + 'Forma for Companion' };
  return { buffer: writeGlb(json, views), ext: model.isVrm ? 'vrm' : 'glb', textures: model.imgs.length };
}

// --- FBX / PMX / glTF with loose files: rebuilt as a clean .glb with the app's material style
async function exportScene(model, pieces, o) {
  const scene = model.scene;
  scene.traverse(m => { if (!m.isMesh) return; const conv = x => (!x || x.isMeshStandardMaterial || x.isMeshBasicMaterial) ? x : std(x);
    m.material = Array.isArray(m.material) ? m.material.map(conv) : conv(m.material); });
  // FBX meshes load with every triangle corner as its own vertex: weld identical ones (often 3-5x less data)
  const weld = []; scene.traverse(m => { if (m.isMesh && !m.geometry.index) weld.push(m); });
  for (let i = 0; i < weld.length; i++) { const m = weld[i]; o.onStage(`Welding mesh ${i + 1} of ${weld.length}`, 0.02 + 0.13 * i / weld.length); await frame();
    const g = m.geometry; g.deleteAttribute('tangent'); m.geometry = mergeVertices(g, 1e-5); g.dispose(); }
  if (weld.length) o.onStage(null, null, `Welded ${weld.length} meshes (shared corners merged)`);
  // pieces whose garment is one material of a bigger mesh get their own mesh (sharing the same vertex data)
  for (const p of pieces) {
    for (const t of p.targets) {
      const mesh = t.mesh;
      if (p.remove && !t.mat) { mesh.parent?.remove(mesh); continue; }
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
      }
      g.groups = g.groups.filter(gr => gr.materialIndex !== mi);   // the original mesh no longer draws it
    }
  }
  scene.traverse(x => { const w = x.userData?.wardrobe; x.userData = w ? { wardrobe: w } : {}; if (!x.isMesh) return; const g = x.geometry; g.userData = {};
    const mats = [].concat(x.material); g.deleteAttribute('tangent');
    if (!mats.some(m => m?.vertexColors)) g.deleteAttribute('color');
    if (!mats.some(m => m?.aoMap || m?.lightMap)) { g.deleteAttribute('uv1'); g.deleteAttribute('uv2'); } });

  // pictures: each one gets a tiny stand-in while the file is written; the real (already shrunk) picture goes in after
  const groups = new Map(), texs = [];
  scene.traverse(x => { if (!x.isMesh) return; for (const m of [].concat(x.material)) for (const k in m) { const t = m[k]; if (!t?.isTexture) continue;
    if (!t.image || !(t.image.width > 0)) { m[k] = null; continue; } if (!texs.includes(t)) texs.push(t); } });
  let n = 0;
  o.onStage('Preparing textures…', 0.18, `${texs.length} textures`);
  for (const t of texs) {
    o.onStage(`Preparing texture ${++n} of ${texs.length}`, 0.18 + 0.4 * n / Math.max(1, texs.length));
    const key = t.image, flip = !!t.flipY, id = (groups.size + 1);
    const gk = [...groups.values()].find(g => g.image === key && g.flip === flip);
    if (gk) { gk.textures.push(t); continue; }
    let st = store.get(t.image);
    if (!st) { try { const r = await encode(t.image, FINAL); st = { ...r, w0: t.image.width, h0: t.image.height }; } catch { o.onStage(null, null, `Texture ${n}: unreadable, left out`); continue; } }
    // glTF pictures are stored top row first; FBX/MMD textures are flipped in the app, so flip the stored copy to match
    let fin = st;
    if (flip) { const img = await decode(st.blob); try { const r = await encode(img, FINAL, true, st.alpha); fin = { ...st, ...r }; } finally { free(img); } }
    const ph = canvas(1, id); const c = ph.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 1, id);
    groups.set(id, { id, image: key, flip, textures: [t], ph, blob: fin.blob, alpha: fin.alpha, w: fin.w, h: fin.h, w0: st.w0, h0: st.h0, cap: Math.max(fin.w, fin.h), size: fin.blob.size });
    o.onStage(null, null, `Texture ${n}: ${st.w0}×${st.h0} → ${fin.w}×${fin.h} ${fin.alpha ? 'PNG (see-through)' : 'JPEG'}, ${kb(fin.blob.size)}`);
  }
  const keepImg = new Map(); for (const g of groups.values()) for (const t of g.textures) { keepImg.set(t, t.image); t.image = g.ph; t.userData.mimeType = 'image/png'; t.flipY = false; t.__flip = g.flip; }
  const vis = new Map(); scene.traverse(x => { vis.set(x, x.visible); x.visible = true; for (const m of [].concat(x.material || [])) if (m) { vis.set(m, m.visible); m.visible = true; } });
  let out;
  try {
    o.onStage('Writing the shape…', 0.6, 'Writing the .glb');
    out = await new GLTFExporter().parseAsync(scene, { binary: true, onlyVisible: false, animations: [] });
  } finally {
    for (const [k, v] of vis) k.visible = v;
    for (const [t, im] of keepImg) { t.image = im; t.flipY = t.__flip; delete t.__flip; t.needsUpdate = true; }
  }
  const { json, bin } = readGlb(out);
  const views = json.bufferViews.map(bv => bin.subarray(bv.byteOffset || 0, (bv.byteOffset || 0) + bv.byteLength));
  // which stand-in is which: its height is its number
  const slot = new Map();
  for (const im of json.images || []) { const v = views[im.bufferView]; if (!v || v.length < 24) continue; const h = new DataView(v.buffer, v.byteOffset + 20, 4).getUint32(0); const g = groups.get(h); if (g) slot.set(im, g); }
  const imgViews = new Set((json.images || []).map(i => i.bufferView));
  const fixed = views.reduce((s, v, i) => s + (imgViews.has(i) ? 0 : v.length), 0) + 2e5;
  const list = [...new Set(slot.values())];
  await fitBudget(list, fixed, o);
  o.onStage('Putting the textures in…', 0.88);
  for (const [im, g] of slot) { views[im.bufferView] = new Uint8Array(await g.blob.arrayBuffer()); im.mimeType = g.blob.type; }
  json.asset = { ...json.asset, generator: 'Forma for Companion' };
  return { buffer: writeGlb(json, views), ext: 'glb', textures: list.length };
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

// ---------- 4. check: open the finished file the way the app does (shape only, so it's light on memory)
export async function check(buffer) {
  const blob = new Blob([buffer]), L = await glbLayout(blob);
  const gltf = await makeLoader().parseAsync(await liteGlb(blob, L), '');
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
  scene.traverse(o => { o.geometry?.dispose?.(); });
  return r;
}
