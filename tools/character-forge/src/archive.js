// Archives without unpacking everything: a ZIP is read in place (only the entries we need are inflated, straight
// from the file on disk); 7z / RAR run in a background worker that reads the file from disk too (no full copy).
import { inflateSync, Inflate } from 'three/examples/jsm/libs/fflate.module.js';

export const MODEL_EXT = ['vrm', 'glb', 'gltf', 'fbx', 'pmx', 'pmd'];
export const SIDE_EXT = /\.(png|jpe?g|tga|bmp|gif|webp|dds|tif|tiff|bin|spa|sph|toon)$/i;   // textures and glTF buffers
export const extOf = n => (n.split('.').pop() || '').toLowerCase();
export const baseOf = p => p.replace(/\\/g, '/').split('/').pop().toLowerCase();
const NOT_YET = { blend: 'Blender file', xps: 'XNALara model', mesh: 'XNALara model', ascii: 'XNALara model', max: '3ds Max file', ma: 'Maya file', mb: 'Maya file', c4d: 'Cinema 4D file', unitypackage: 'Unity package', prefab: 'Unity prefab', uasset: 'Unreal asset', dae: 'Collada model', obj: 'OBJ model (no skeleton)', duf: 'Daz file', zprj: 'Marvelous file' };
const junk = n => /(^|\/)__MACOSX\/|(^|\/)\._/.test(n);

export async function sniff(blob, name = '') {
  const b = new Uint8Array(await blob.slice(0, 32).arrayBuffer()), s = String.fromCharCode(...b);
  if (s.startsWith('glTF')) return 'glb'; if (s.startsWith('PK\x03\x04')) return 'zip'; if (s.startsWith('7z\xBC\xAF\x27\x1C')) return '7z'; if (s.startsWith('Rar!')) return 'rar';
  if (s.startsWith('Kaydara FBX Binary') || /^\s*;\s*FBX/.test(s)) return 'fbx'; if (s.startsWith('PMX ')) return 'pmx'; if (s.startsWith('Pmd')) return 'pmd'; if (/^\s*\{/.test(s)) return 'gltf';
  return extOf(name);
}

// ---------- ZIP: read the directory at the end, then each wanted entry on its own
async function zipEntries(file) {
  const tailLen = Math.min(file.size, 65557), tail = new DataView(await file.slice(file.size - tailLen).arrayBuffer());
  let e = -1; for (let i = tailLen - 22; i >= 0; i--) if (tail.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) throw Object.assign(new Error('This zip looks damaged (no file list at its end).'), { friendly: true });
  let count = tail.getUint16(e + 10, true), size = tail.getUint32(e + 12, true), off = tail.getUint32(e + 16, true);
  if (off === 0xffffffff || count === 0xffff) {   // ZIP64 (archives over 4 GB or 65k files)
    const loc = e - 20; if (loc >= 0 && tail.getUint32(loc, true) === 0x07064b50) {
      const rec = Number(tail.getBigUint64(loc + 8, true)), r = new DataView(await file.slice(rec, rec + 56).arrayBuffer());
      count = Number(r.getBigUint64(32, true)); size = Number(r.getBigUint64(40, true)); off = Number(r.getBigUint64(48, true)); } }
  const cd = new DataView(await file.slice(off, off + size).arrayBuffer()), out = [];
  for (let p = 0, n = 0; n < count && p + 46 <= cd.byteLength; n++) {
    if (cd.getUint32(p, true) !== 0x02014b50) break;
    const flags = cd.getUint16(p + 8, true), method = cd.getUint16(p + 10, true); let comp = cd.getUint32(p + 20, true), usize = cd.getUint32(p + 24, true);
    const nl = cd.getUint16(p + 28, true), xl = cd.getUint16(p + 30, true), cl = cd.getUint16(p + 32, true); let lho = cd.getUint32(p + 42, true);
    const raw = new Uint8Array(cd.buffer, p + 46, nl), name = new TextDecoder(flags & 0x800 ? 'utf-8' : 'utf-8').decode(raw);
    // ZIP64 sizes live in the extra field
    for (let x = p + 46 + nl, end = x + xl; x + 4 <= end;) { const id = cd.getUint16(x, true), l = cd.getUint16(x + 2, true);
      if (id === 1) { let q = x + 4; if (usize === 0xffffffff) { usize = Number(cd.getBigUint64(q, true)); q += 8; } if (comp === 0xffffffff) { comp = Number(cd.getBigUint64(q, true)); q += 8; } if (lho === 0xffffffff) lho = Number(cd.getBigUint64(q, true)); }
      x += 4 + l; }
    if (!name.endsWith('/') && !junk(name) && usize > 0) out.push({ name, size: usize, comp, method, lho, enc: !!(flags & 1) });
    p += 46 + nl + xl + cl;
  }
  return out;
}
// one entry as a stream, read from the file on disk: stored entries are a plain slice, packed ones are unpacked as they flow
async function zipStart(file, e) {
  if (e.enc) throw Object.assign(new Error('This zip is password-protected. Unzip it first, then drop the model in.'), { friendly: true });
  const h = new DataView(await file.slice(e.lho, e.lho + 30).arrayBuffer());
  return e.lho + 30 + h.getUint16(26, true) + h.getUint16(28, true);
}
export function inflateStream(src) {
  if (typeof DecompressionStream !== 'undefined') { try { return src.pipeThrough(new DecompressionStream('deflate-raw')); } catch { } }
  const reader = src.getReader(); let inf, ctl;
  return new ReadableStream({
    start(c) { ctl = c; inf = new Inflate((chunk, final) => { if (chunk.length) ctl.enqueue(chunk); if (final) ctl.close(); }); },
    async pull() { const { done, value } = await reader.read(); inf.push(done ? new Uint8Array(0) : value, done); },
  });
}
async function zipSource(file, e) {
  const start = await zipStart(file, e), raw = file.slice(start, start + e.comp);
  if (e.method === 0) return { blob: raw, open: () => raw.stream(), size: e.size };
  if (e.method === 8) return { blob: null, open: () => inflateStream(raw.stream()), size: e.size };
  throw Object.assign(new Error(`This zip uses a packing method the browser can't open (${e.method}). Re-zip it normally, or use 7z.`), { friendly: true });
}
async function zipRead(file, e) {
  if (e.enc) throw Object.assign(new Error('This zip is password-protected. Unzip it first, then drop the model in.'), { friendly: true });
  const h = new DataView(await file.slice(e.lho, e.lho + 30).arrayBuffer());
  const start = e.lho + 30 + h.getUint16(26, true) + h.getUint16(28, true);
  const data = new Uint8Array(await file.slice(start, start + e.comp).arrayBuffer());
  if (e.method === 0) return data;
  if (e.method === 8) return inflateSync(data, { out: new Uint8Array(e.size) });
  throw Object.assign(new Error(`This zip uses a packing method the browser can't open (${e.method}). Re-zip it normally, or use 7z.`), { friendly: true });
}

// ---------- 7z / RAR: in a worker, reading the file from disk
let worker = null, seq = 0; const waiting = new Map();
function ask(msg, onNote) {
  if (!worker) { worker = new Worker(new URL('seven.js', document.baseURI)); worker.onmessage = ({ data }) => { const w = waiting.get(data.id); if (!w) return;
    if (data.note) return w.onNote?.(data.note); waiting.delete(data.id); data.error ? w.bad(Object.assign(new Error(data.error), { friendly: true })) : w.ok(data); };
    worker.onerror = e => { for (const w of waiting.values()) w.bad(Object.assign(new Error('The 7-Zip unpacker stopped: ' + (e.message || 'out of memory?')), { friendly: true })); waiting.clear(); worker = null; }; }
  return new Promise((ok, bad) => { const id = ++seq; waiting.set(id, { ok, bad, onNote }); worker.postMessage({ ...msg, id }); });
}

// ---------- one interface for both: list what's inside, pick the model, and fetch side files lazily
// returns { model: Blob, modelName, kind, side: Map(basename -> () => Promise<Blob>) }
export async function openArchive(file, kind, choose, say, depth) {
  let list, read, readMany, source;
  if (kind === 'zip') {
    say('Reading the zip\'s file list…', 0.04);
    list = await zipEntries(file);
    read = async e => new Blob([await zipRead(file, e)]);
    source = e => zipSource(file, e);
  } else {
    say(`Opening the ${kind.toUpperCase()} with 7-Zip (in the background)…`, 0.04, `Starting the built-in 7-Zip for this ${kind.toUpperCase()}`);
    list = (await ask({ op: 'list', file })).entries.filter(e => !junk(e.name));
    readMany = async (names, label) => { const r = await ask({ op: 'extract', file, names }, n => say(label + ' · ' + n, null));
      return new Map(r.files.map(f => [f.name, new Blob([f.data])])); };
  }
  const models = list.filter(e => MODEL_EXT.includes(extOf(e.name)))
    .sort((a, b) => MODEL_EXT.indexOf(extOf(a.name)) - MODEL_EXT.indexOf(extOf(b.name)) || b.size - a.size);
  say(null, null, `Inside: ${list.length} files, ${models.length} model${models.length === 1 ? '' : 's'}`);
  // what's in there, by type, so it's never a mystery
  const byExt = {}; for (const e of list) { const x = extOf(e.name) || '(no extension)'; byExt[x] = (byExt[x] || 0) + 1; }
  say(null, null, 'File types: ' + Object.entries(byExt).sort((a, b) => b[1] - a[1]).map(([x, n]) => `${n} .${x}`).join(', '));
  for (const e of [...list].sort((a, b) => b.size - a.size).slice(0, 8)) say(null, null, `  · ${e.name} (${(e.size / 1e6).toFixed(1)} MB)`);
  // an archive inside the archive: open that one (the biggest)
  if (!models.length) { const inner = list.filter(e => /^(zip|7z|rar)$/.test(extOf(e.name))).sort((a, b) => b.size - a.size)[0];
    if (inner && (depth || 0) < 3) { say(`Found another archive inside: ${baseOf(inner.name)}. Opening it…`, 0.06, `Opening the archive inside: ${inner.name}`);
      const blob = read ? await read(inner) : (await readMany([inner.name], 'Unpacking')).get(inner.name);
      return openArchive(new File([blob], baseOf(inner.name)), await sniff(blob, inner.name), choose, say, (depth || 0) + 1); } }
  const other = Object.keys(byExt).find(x => NOT_YET[x]);
  if (!models.length && other) throw Object.assign(new Error(`This archive has a ${NOT_YET[other]} (.${other}), which a browser can't open. Export it from ${other === 'blend' ? 'Blender' : 'that program'} as .fbx or .glb (or .vrm), then drop that in.`), { friendly: true });
  if (!models.length) throw Object.assign(new Error(`There is no 3D model in this ${kind === 'zip' ? 'zip' : 'archive'} (looked for .vrm, .glb, .fbx, .pmx).`), { friendly: true });
  let pick = models[0];
  if (models.length > 1) {
    const name = choose ? await choose(models.map(m => ({ name: m.name, size: m.size }))) : models[0].name;
    if (!name) throw Object.assign(new Error('No model picked.'), { friendly: true });
    pick = models.find(m => m.name === name) || models[0];
  }
  const mk = extOf(pick.name), sideList = (mk === 'glb' || mk === 'vrm') ? [] : list.filter(e => SIDE_EXT.test(e.name));
  const MB = n => (n / 1e6).toFixed(1) + ' MB';
  say(`Taking out ${baseOf(pick.name)} (${MB(pick.size)})…`, 0.08, `Using: ${pick.name} (${MB(pick.size)})` + (sideList.length ? `, plus ${sideList.length} texture files` : ''));
  const side = new Map();
  let model;
  if (read) {
    model = await source(pick);
    for (const e of sideList) { let p = null; const get = () => (p = p || read(e)); side.set(baseOf(e.name), get); side.set(baseOf(e.name).replace(/\.[^.]+$/, ''), get); }
  } else {
    const got = await readMany([pick.name, ...sideList.map(e => e.name)], 'Unpacking');
    const mb = got.get(pick.name); model = mb && { blob: mb, open: () => mb.stream(), size: mb.size }; if (!model) throw Object.assign(new Error('7-Zip couldn\'t take the model out of this archive.'), { friendly: true });
    for (const e of sideList) { const b = got.get(e.name); if (!b) continue; const get = async () => b; side.set(baseOf(e.name), get); side.set(baseOf(e.name).replace(/\.[^.]+$/, ''), get); }
  }
  return { model, modelName: pick.name, kind: model.blob ? await sniff(model.blob, pick.name) : (mk === 'vrm' ? 'glb' : mk), side };
}
