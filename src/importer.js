// Opens any model file people actually have: VRM/GLB/glTF, FBX (Unity, Unreal, Blender, Mixamo, game mods),
// PMX/PMD (MikuMikuDance), or a .zip with the model and its texture pictures inside.
// It looks at the file's first bytes (not its name), so a file renamed by iOS still opens.
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { MMDLoader } from 'three/examples/jsm/loaders/MMDLoader.js';
import { TGALoader } from 'three/examples/jsm/loaders/TGALoader.js';
import * as fflate from 'three/examples/jsm/libs/fflate.module.js';

const MODEL_EXT = ['vrm', 'glb', 'gltf', 'fbx', 'pmx', 'pmd'];
export const MODEL_FILE = /\.(vrm|glb|gltf|fbx|pmx|pmd|zip|7z|rar)$/i;

function sniff(buf) {
  const b = new Uint8Array(buf, 0, Math.min(32, buf.byteLength)), s = String.fromCharCode(...b);
  if (s.startsWith('glTF')) return 'glb';
  if (s.startsWith('PK\x03\x04')) return 'zip';
  if (s.startsWith('7z\xBC\xAF\x27\x1C')) return '7z';
  if (s.startsWith('Rar!')) return 'rar';
  if (s.startsWith('Kaydara FBX Binary')) return 'fbx';
  if (s.startsWith('PMX ')) return 'pmx';
  if (s.startsWith('Pmd')) return 'pmd';
  if (/^\s*;\s*FBX/.test(s)) return 'fbx';
  if (/^\s*\{/.test(s)) return 'gltf';
  return '';
}

const base = p => p.replace(/\\/g, '/').split('/').pop().toLowerCase();

// textures named inside the model ("C:\Users\artist\tex\Body_D.png", "tex/body.png") are found in the zip by file name
function managerFor(files) {
  const urls = new Map(), made = [];
  for (const [name, data] of Object.entries(files)) {
    const u = URL.createObjectURL(new Blob([data])); made.push(u);
    urls.set(base(name), u); urls.set(base(name).replace(/\.[^.]+$/, ''), u);
  }
  const m = new THREE.LoadingManager();
  m.setURLModifier(u => { if (/^(blob|data):/.test(u)) return u; const k = base(decodeURIComponent(u)); return urls.get(k) || urls.get(k.replace(/\.[^.]+$/, '')) || u; });
  m.addHandler(/\.tga$/i, new TGALoader(m));
  m.pending = 0;   // how many pictures are still loading
  for (const [k, d] of [['itemStart', 1], ['itemEnd', -1]]) { const f = m[k].bind(m); m[k] = u => { m.pending += d; return f(u); }; }
  return { m, free: () => made.forEach(u => URL.revokeObjectURL(u)) };
}

// FBX models come with old-style shiny materials; make them behave like the rest of the app (soft, lit like her)
function modernise(root) {
  root.traverse(o => {
    if (!o.isMesh) return;
    const conv = m => {
      if (!m || !(m.isMeshPhongMaterial || m.isMeshLambertMaterial || m.isMeshBasicMaterial)) return m;
      const n = new THREE.MeshStandardMaterial({ name: m.name, color: m.color, map: m.map, normalMap: m.normalMap || null, alphaMap: m.alphaMap || null,
        emissive: m.emissive || new THREE.Color(0), emissiveMap: m.emissiveMap || null, transparent: m.transparent, opacity: m.opacity, alphaTest: m.alphaTest || 0,
        side: m.side, roughness: 0.72, metalness: 0 });
      if (n.map) n.map.colorSpace = THREE.SRGBColorSpace;
      // see-through parts (eyelashes, hair cards) drawn with cut-outs instead of sorting glitches
      if (n.transparent && n.map && m.opacity >= 1) { n.alphaTest = 0.5; n.transparent = false; }
      m.dispose(); return n;
    };
    o.material = Array.isArray(o.material) ? o.material.map(conv) : conv(o.material);
  });
}

// returns something shaped like a glTF result ({ scene, userData }) whatever the file was
// .7z and .rar: 7-Zip itself (compiled for the browser), loaded only the first time one is opened
let seven = null;
async function unpack7z(buf, onProgress) {
  onProgress && onProgress(0.35);
  if (!seven) { const { default: SevenZip } = await import('7z-wasm'); seven = await SevenZip({ locateFile: f => 'lib/' + f, print: () => { }, printErr: () => { } }); }
  const FS = seven.FS, dir = '/x' + Date.now(); FS.mkdir(dir);
  FS.writeFile(dir + '/in', new Uint8Array(buf));
  seven.callMain(['x', dir + '/in', '-o' + dir + '/out', '-y', '-bso0', '-bsp0']);
  const files = {}, walk = (p, rel) => { for (const n of FS.readdir(p)) { if (n === '.' || n === '..') continue; const fp = p + '/' + n, st = FS.stat(fp);
    if (FS.isDir(st.mode)) walk(fp, rel + n + '/'); else files[rel + n] = FS.readFile(fp); } };
  try { walk(dir + '/out', ''); } catch { }
  try { FS.unlink(dir + '/in'); } catch { }
  if (!Object.keys(files).length) { const e = new Error('Couldn\'t open this archive (it may be damaged or password-protected).'); e.friendly = true; throw e; }
  onProgress && onProgress(0.5);
  return files;
}

export async function openModel(url, makeGltfLoader, onProgress, choose) {
  const buf = await (await fetch(url)).arrayBuffer(); onProgress && onProgress(0.3);
  let kind = sniff(buf), main = buf, files = null, free = () => { };
  if (kind === 'zip' || kind === '7z' || kind === 'rar') {
    files = kind === 'zip' ? fflate.unzipSync(new Uint8Array(buf)) : await unpack7z(buf, onProgress);
    for (const k of Object.keys(files)) if (/(^|\/)__MACOSX\/|\/\._/.test(k) || !files[k].length) delete files[k];
    // the models inside: downloads often hold several (outfits, versions, props). One: take it. More: ask which.
    const extOf = n => n.split('.').pop().toLowerCase();
    const models = Object.keys(files).filter(n => MODEL_EXT.includes(extOf(n)))
      .sort((a, b) => MODEL_EXT.indexOf(extOf(a)) - MODEL_EXT.indexOf(extOf(b)) || files[b].length - files[a].length);
    if (!models.length) { const e = new Error(`There is no 3D model in this ${kind === 'zip' ? 'zip' : 'archive'} (looked for .vrm, .glb, .fbx, .pmx).`); e.friendly = true; throw e; }
    let pick = models[0];
    if (models.length > 1 && choose) {
      pick = await choose(models.map(n => ({ name: n, size: files[n].length })));
      if (!pick) { const e = new Error('No model picked.'); e.friendly = true; e.quiet = true; throw e; }
    }
    main = files[pick].buffer.slice(files[pick].byteOffset, files[pick].byteOffset + files[pick].byteLength); kind = sniff(main) || extOf(pick);
  }
  const mg = managerFor(files || {}); free = mg.free;
  try {
    if (kind === 'glb' || kind === 'gltf') { const gltf = await makeGltfLoader(mg.m).parseAsync(main, ''); onProgress && onProgress(1); return { gltf, kind }; }
    if (kind === 'fbx') {
      const obj = new FBXLoader(mg.m).parse(main, '');
      await settle(mg.m); modernise(obj);
      const scene = new THREE.Group(); scene.add(obj); onProgress && onProgress(1);
      return { gltf: { scene, userData: {}, animations: [] }, kind };
    }
    if (kind === 'pmx' || kind === 'pmd') {
      const u = URL.createObjectURL(new Blob([main]));
      try {
        const mesh = await new Promise((ok, bad) => new MMDLoader(mg.m).load(u, ok, null, bad));
        await settle(mg.m);
        const scene = new THREE.Group(); scene.add(mesh); onProgress && onProgress(1);
        return { gltf: { scene, userData: {}, animations: [] }, kind };
      } finally { URL.revokeObjectURL(u); }
    }
    const e = new Error('This file type can\'t be opened yet. Use .vrm, .glb, .fbx, .pmx, or a .zip / .7z / .rar with one inside.'); e.friendly = true; throw e;
  } finally { setTimeout(free, 30000); }   // texture pictures keep their links until they've been read
}

// wait (briefly) for texture pictures to finish loading so the model doesn't pop in grey
function settle(m) {
  return new Promise(ok => { const t0 = performance.now(); (function check() { if (m.pending <= 0 || performance.now() - t0 > 8000) ok(); else setTimeout(check, 80); })(); });
}
