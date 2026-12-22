// V6.7.25 Cloth Cover: skin never shows through clothes.
//
// Skin and clothes are separate surfaces a few millimetres apart; when a pose, a breath or a tight fit brings the
// skin in front of the cloth, it pokes through. When a character loads, every vertex of every surface is checked
// (in her current pose) for an opaque surface of another mesh directly over it: within 1.5 cm inside to 3.5 cm
// outside along its normal, facing the same way. Those covered vertices are drawn a little farther from the camera
// in depth only (their place on screen and their shape do not change), so the cloth over them always wins the depth
// test. Skin that is not under clothes is untouched; see-through, lace and alpha-cut clothes do not count as covers,
// holes and cut-outs let the skin show as before. Each cover piece has its own bit, so taking a piece off in the
// wardrobe shows the skin under it normally again.

const NEVER = /hair|eye|brow|lash|teeth|tooth|tongue|tong\b|mouth|outline|cornea|iris|pupil|tear|shadow|highlight|_face\b|blush|cheek/i;
const SKIN = /skin|body|torso|\blegs?\b|\barms?\b|\bhands?\b|feet|foot|nail/i;
const skinOf = (o, m) => SKIN.test(m?.name || '') || !(m?.name) && SKIN.test(o.name || '');
const never = (o, m) => NEVER.test(m?.name || '') || NEVER.test(o.name || '') && !/skin|body/i.test(m?.name || '');
const PUSH = .02, IN = .015, OUT = .035, CELL = .03;   // metres for a 1.7 m tall character, scaled to hers
const done = new WeakMap();
const nameOf = (o, m) => (o.name || '') + ' ' + (m?.name || '');
// see-through: blended below full opacity, or hidden. Cut-out (alpha test) textures are checked per triangle below.
const alpha = m => !m || m.transparent && (m.opacity ?? 1) < .95 || m.visible === false;
const maps = new WeakMap();
function alphaMap(m) {   // the colour texture's alpha, read once at up to 512 px
  const tex = m.map; if (!tex?.image) return null;
  if (maps.has(tex)) return maps.get(tex);
  let out = null;
  try {
    const img = tex.image, W = img.width || img.naturalWidth, H = img.height || img.naturalHeight, f = Math.min(1, 512 / Math.max(W, H));
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(W * f)); c.height = Math.max(1, Math.round(H * f));
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, c.width, c.height);
    out = { w: c.width, h: c.height, d: g.getImageData(0, 0, c.width, c.height).data, flip: tex.flipY };
  } catch { out = false; }
  maps.set(tex, out); return out;
}
function solidAt(m, u, v) {
  if (!(m.alphaTest > 0) && !m.transparent && !m.alphaMap) return true;
  const A = alphaMap(m); if (A === false) return false; if (!A) return !m.alphaMap;
  u -= Math.floor(u); v -= Math.floor(v); if (A.flip) v = 1 - v;
  const x = Math.min(A.w - 1, Math.floor(u * A.w)), y = Math.min(A.h - 1, Math.floor(v * A.h));
  return A.d[(y * A.w + x) * 4 + 3] / 255 >= Math.max(.5, m.alphaTest || 0);
}

function meshesOf(root) { const out = []; root.traverse(o => { if (o.isMesh && o.geometry?.attributes?.position) out.push(o); }); return out; }
function mats(o) { return [].concat(o.material); }
function matAt(o, tri) {
  const ms = mats(o); if (ms.length === 1) return ms[0];
  for (const g of o.geometry.groups) if (tri * 3 >= g.start && tri * 3 < g.start + g.count) return ms[g.materialIndex];
  return ms[0];
}

// vertex positions and normals in world space, current pose (skinning applied)
function world(o, V) {
  const g = o.geometry, P = g.attributes.position, N = g.attributes.normal, n = P.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
  const v = new V(), w = new V(), m = o.matrixWorld;
  const skin = o.isSkinnedMesh && (o.applyBoneTransform || o.boneTransform);
  const tf = (vec, i) => { if (skin) skin.call(o, i, vec); return vec.applyMatrix4(m); };
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(P, i); tf(v, i); pos.set([v.x, v.y, v.z], i * 3);
    if (N) { w.fromBufferAttribute(P, i).addScaledVector(new V().fromBufferAttribute(N, i), .002); tf(w, i); w.sub(v).normalize(); nor.set([w.x, w.y, w.z], i * 3); }
  }
  return { pos, nor, n };
}

function build(a) {
  const root = a.vrm.scene, V = root.position.constructor;
  root.updateMatrixWorld(true);
  const all = meshesOf(root).filter(o => mats(o).some(m => m && !never(o, m)));
  if (!all.length) return null;
  // her size
  let lo = Infinity, hi = -Infinity;
  const data = new Map();
  for (const o of all) { const d = world(o, V); data.set(o, d); for (let i = 1; i < d.pos.length; i += 3) { lo = Math.min(lo, d.pos[i]); hi = Math.max(hi, d.pos[i]); } }
  const k = Math.max(.3, (hi - lo) / 1.7), cell = CELL * k;
  // V6.7.26: nothing above the base of her neck is ever touched (eyes, lids, lips, ears sit in layers on purpose)
  const neckB = a.vrm.humanoid.getNormalizedBoneNode('neck') || a.vrm.humanoid.getNormalizedBoneNode('head');
  const neckY = neckB ? neckB.getWorldPosition(new V()).y - .01 * k : Infinity;
  // covers: opaque triangles, binned in a grid
  const covers = all.filter(o => mats(o).some(m => !alpha(m) && !never(o, m) && !skinOf(o, m)));   // skin never covers anything
  const bit = new Map(); covers.forEach((o, i) => bit.set(o, 1 << (i % 24)));
  const grid = new Map(), key = (x, y, z) => x + ',' + y + ',' + z;
  const tris = [];   // [mesh, ax,ay,az, bx,by,bz, cx,cy,cz, nx,ny,nz]
  for (const o of covers) {
    const { pos } = data.get(o), idx = o.geometry.index, count = idx ? idx.count / 3 : pos.length / 9;
    for (let t = 0; t < count; t++) {
      const m = matAt(o, t); if (alpha(m) || never(o, m) || skinOf(o, m)) continue;
      const i0 = idx ? idx.getX(t * 3) : t * 3, i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1, i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
      const UV = o.geometry.attributes.uv;
      if (UV && (m.alphaTest > 0 || m.transparent || m.alphaMap)) {
        let n = 0; const us = [i0, i1, i2].map(i => [UV.getX(i), UV.getY(i)]);
        for (const [u, v] of [...us, [(us[0][0] + us[1][0] + us[2][0]) / 3, (us[0][1] + us[1][1] + us[2][1]) / 3]]) if (solidAt(m, u, v)) n++;
        if (n < 3) continue;                  // lace, cut-outs and see-through parts are not covers
      }
      const A = [pos[i0 * 3], pos[i0 * 3 + 1], pos[i0 * 3 + 2]], B = [pos[i1 * 3], pos[i1 * 3 + 1], pos[i1 * 3 + 2]], C = [pos[i2 * 3], pos[i2 * 3 + 1], pos[i2 * 3 + 2]];
      if (Math.min(A[1], B[1], C[1]) > neckY) continue;   // head and face: never a cover
      const e1 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], e2 = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
      const nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], nz = e1[0] * e2[1] - e1[1] * e2[0], nl = Math.hypot(nx, ny, nz);
      if (nl < 1e-12) continue;
      const id = tris.length; tris.push([o, ...A, ...B, ...C, nx / nl, ny / nl, nz / nl]);
      const x0 = Math.floor(Math.min(A[0], B[0], C[0]) / cell), x1 = Math.floor(Math.max(A[0], B[0], C[0]) / cell);
      const y0 = Math.floor(Math.min(A[1], B[1], C[1]) / cell), y1 = Math.floor(Math.max(A[1], B[1], C[1]) / cell);
      const z0 = Math.floor(Math.min(A[2], B[2], C[2]) / cell), z1 = Math.floor(Math.max(A[2], B[2], C[2]) / cell);
      if ((x1 - x0 + 1) * (y1 - y0 + 1) * (z1 - z0 + 1) > 64) continue;   // a huge triangle (floor-size plane): not clothing
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) { const kk = key(x, y, z); let L = grid.get(kk); if (!L) grid.set(kk, L = []); L.push(id); }
    }
  }
  if (!tris.length) return null;
  // segment p + n*t, t in [-IN, OUT], against a triangle (Moller-Trumbore)
  const hit = (p, n, T) => {
    const e1x = T[4] - T[1], e1y = T[5] - T[2], e1z = T[6] - T[3], e2x = T[7] - T[1], e2y = T[8] - T[2], e2z = T[9] - T[3];
    const px = n[1] * e2z - n[2] * e2y, py = n[2] * e2x - n[0] * e2z, pz = n[0] * e2y - n[1] * e2x;
    const det = e1x * px + e1y * py + e1z * pz; if (Math.abs(det) < 1e-12) return false;
    const inv = 1 / det, sx = p[0] - T[1], sy = p[1] - T[2], sz = p[2] - T[3];
    const u = (sx * px + sy * py + sz * pz) * inv; if (u < 0 || u > 1) return false;
    const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x;
    const v = (n[0] * qx + n[1] * qy + n[2] * qz) * inv; if (v < 0 || u + v > 1) return false;
    const t = (e2x * qx + e2y * qy + e2z * qz) * inv;
    return t >= -IN * k && t <= OUT * k;
  };
  const result = [];
  for (const o of all) {
    if (!mats(o).some(m => m && skinOf(o, m) && !never(o, m))) continue;   // only skin is moved back, never clothes
    const { pos, nor, n } = data.get(o);
    const cover = new Float32Array(n); let any = 0;
    for (let i = 0; i < n; i++) {
      const p = [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], d = [nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]];
      if (!d[0] && !d[1] && !d[2]) continue;
      if (p[1] > neckY) continue;                         // head and face skin: never moved
      let m = 0; const seen = new Set();
      for (let t = -IN * k; t <= OUT * k + 1e-9; t += cell * .5) {
        const kk = key(Math.floor((p[0] + d[0] * t) / cell), Math.floor((p[1] + d[1] * t) / cell), Math.floor((p[2] + d[2] * t) / cell));
        const L = grid.get(kk); if (!L) continue;
        for (const id of L) {
          if (seen.has(id)) continue; seen.add(id);
          const T = tris[id]; if (T[0] === o) continue;
          if (T[10] * d[0] + T[11] * d[1] + T[12] * d[2] < .3) continue;      // facing the same way: a layer over it
          if (bit.get(T[0]) & m) continue;
          if (hit(p, d, T)) m |= bit.get(T[0]);
        }
      }
      if (m) { cover[i] = m; any++; }
    }
    if (any) result.push({ o, cover, any });
  }
  return { k, covers, bit, result };
}

const VERT_DECL = 'attribute float aCover;\nuniform uint uCoverVis;\nuniform float uCoverPush;\n';
const VERT_CODE = `
	{ uint cm = uint( aCover + 0.5 );
	  if ( ( cm & uCoverVis ) != 0u ) {
	    vec4 cc = projectionMatrix * vec4( mvPosition.xy, mvPosition.z - uCoverPush, 1.0 );
	    gl_Position.z = cc.z / cc.w * gl_Position.w;
	  } }
`;
// still in place, also when another hook (body physics) has wrapped it
const covered = m => { for (let f = m.onBeforeCompile, i = 0; m.__coverFn && f && i < 12; f = f.__prev, i++) if (f === m.__coverFn) return true; return false; };
function hook(m, U) {
  if (!m || covered(m)) return;
  const prev = m.onBeforeCompile;
  const prevKey = m.customProgramCacheKey === m.__coverKeyFn ? m.__coverBaseKey : m.customProgramCacheKey;
  const fn = function (sh, r) {
    prev?.call(this, sh, r);
    if (!sh.vertexShader.includes('#include <project_vertex>')) return;
    sh.uniforms.uCoverVis = U.vis; sh.uniforms.uCoverPush = U.push;
    sh.vertexShader = VERT_DECL + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>' + VERT_CODE);
  };
  const key = function () { return (prevKey ? prevKey.call(this) : '') + '|cloth-cover'; };
  fn.__prev = prev; m.onBeforeCompile = fn; m.customProgramCacheKey = key;
  m.__coverFn = fn; m.__coverKeyFn = key; m.__coverBaseKey = prevKey; m.__cover = U;
  m.needsUpdate = true;
}
const shown = o => { for (let x = o; x; x = x.parent) if (x.visible === false) return false; return true; };

function install(a) {
  const B = build(a); if (!B) return null;
  const U = { vis: { value: 0 }, push: { value: PUSH * B.k } };
  const Attr = a.vrm.scene.children.find(o => o.isMesh)?.geometry?.attributes?.position?.constructor
    || B.result[0].o.geometry.attributes.position.constructor;
  for (const { o, cover } of B.result) {
    o.geometry.setAttribute('aCover', new Attr(cover, 1));
    for (const m of mats(o)) if (m && !m.isOutline && !m.userData?.isOutline && !never(o, m) && skinOf(o, m)) hook(m, U);
    const before = o.onBeforeRender;
    o.onBeforeRender = function (...args) {
      for (const m of mats(o)) if (m && m.__cover && !covered(m)) hook(m, U);   // something replaced the shader hook: chain again
      before?.apply(this, args);
    };
  }
  const state = { U, B, a, tick() { let v = 0; for (const o of B.covers) if (shown(o) && mats(o).some(m => m && m.visible !== false)) v |= B.bit.get(o); U.vis.value = v >>> 0; } };
  state.tick();
  return state;
}

// watch for a new character, set up when she has loaded and stood for a moment
let cur = null, pendingSince = 0, lastVrm = null;
function loop() {
  try {
    const a = window.__av, vrm = a?.vrm;
    if (vrm && vrm !== lastVrm) { lastVrm = vrm; cur = null; pendingSince = performance.now(); }
    if (vrm && !cur && pendingSince && performance.now() - pendingSince > 1500 && a.texOK !== false) {
      pendingSince = 0;
      if (!done.has(vrm)) { const t0 = performance.now(); done.set(vrm, install(a)); console.debug('cloth cover ms', Math.round(performance.now() - t0)); }
      cur = done.get(vrm);
    }
    cur?.tick();
  } catch (e) { console.warn('cloth cover', e); pendingSince = 0; }
  requestAnimationFrame(loop);
}
if (typeof window !== 'undefined' && !/[?&]nocover/.test(location.search)) requestAnimationFrame(loop);
export function inspect() { return cur && { pieces: cur.B.covers.map(o => o.name), covered: cur.B.result.map(r => [r.o.name, r.any, r.cover.length]), vis: cur.U.vis.value, push: cur.U.push.value }; }
if (typeof window !== 'undefined') window.__clothCover = { inspect, get state() { return cur; } };
