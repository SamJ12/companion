// Body physics: hips, butt and thighs as one connected soft mass, on any character, with no jiggle bones needed.
//
// About 48 invisible points sit on her surface (both cheeks, outer hips, the fold under the butt, all around the
// upper thighs). They're placed by measuring her own shape in her rest pose, using only the standard skeleton
// (hips, upper and lower legs), so nothing has to be rigged per character. Each frame:
//   - every point is carried by her pose, and pulled back to it by a spring: soft at the cheeks, firm at the outer
//     hips and the front of the thighs, softer going up than down, firmest pressing in towards the bone;
//   - points are linked to their neighbours, so it moves as one piece and a step ripples up the thigh into the butt;
//   - each cheek and thigh keeps its volume: pressed in at one place, it swells at another;
//   - the two sides push against each other instead of passing through;
//   - a bent hip (squat, sitting) stretches the cheek and makes it firmer; gravity pulls it when she leans or lies.
// The skin and the clothes over it follow in the vertex shader (4 nearest points per vertex, light follows the shape).
//
// Method: XPBD with small substeps (Macklin, Müller, Chentanez 2016; Macklin et al. 2019), written for this app.
// It takes three.js's classes as an argument (no import), so the beta can use it with its own built-in copy.

const TAU = Math.PI * 2, RAD = Math.PI / 180;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const SKIN = /skin|body|torso|\blegs?\b/i;

// Rows of points per side. y: height from the hip joints in thigh lengths (butt rows ride on her measured butt height),
// a: angle around the leg (0 = back, + = outer, - = inner, 180 = front). hz: how fast it swings on its own, k: how far it may go.
const ROWS = [
  { butt: 1, y: 0.30, at: [[-32, 5.2, .55], [5, 4.8, .65], [42, 5.4, .55], [85, 6.4, .35]] },
  { butt: 1, y: 0.11, at: [[-36, 3.9, .9], [0, 3.4, 1], [40, 3.9, .85], [85, 5.6, .45]] },
  { butt: 1, y: -0.08, at: [[-38, 3.5, 1], [0, 3.1, 1.1], [40, 3.6, .9], [88, 5.4, .45]] },
  { butt: 1, y: -0.26, at: [[-45, 3.8, .85], [0, 3.6, .9], [45, 4.2, .7], [90, 5.6, .4]] },
  { butt: 0, y: -0.46, at: [[0, 4.5, .62], [90, 6.0, .4], [180, 6.6, .32], [-90, 4.3, .62]] },
  { butt: 0, y: -0.68, at: [[0, 5.2, .45], [90, 6.4, .3], [180, 7.0, .24], [-90, 5.0, .45]] },
];
const PER_SIDE = ROWS.reduce((n, r) => n + r.at.length, 0), N = PER_SIDE * 2;

// How soft the surface is at a place on her: 0 = moves only with the pose, 1 = softest. y, z in thigh lengths, a = angle (radians)
function softnessAt(y, z, a, apex) {
  const h = y - apex;
  const butt = smooth(.56, .2, h) * smooth(-.62, -.24, h) * smooth(.14, -.14, z);
  const thigh = smooth(-.98, -.62, y) * smooth(-.04, -.34, y) * (.72 + .28 * Math.cos(a));
  return 1 - (1 - butt) * (1 - thigh);
}

// What the skin needs to know is small: 48 points, 3 x 4 numbers each. V6.13.36: it goes to the shader as plain uniforms. Before,
// it was a float texture, uploaded again in the middle of drawing every frame and read up to 24 times per vertex, which
// phones pay for dearly. Same numbers, same movement.
const DECL = `attribute vec4 aBodyI;\nattribute vec4 aBodyW;\nattribute vec4 aBodyI2;\nattribute vec4 aBodyW2;\nuniform highp vec4 uBody[ ${N * 3} ];\nuniform float uBodyOn;\nvec3 gBodyD = vec3( 0.0 );
void bodyPoint( const in float w, const in float at, const in vec3 bn, inout vec3 bt ) {
	int o = int( at + 0.5 ) * 3; vec4 a = uBody[ o ], b = uBody[ o + 1 ], c = uBody[ o + 2 ];
	gBodyD += w * a.xyz;
	bt += w * vec3( a.w * bn.x + b.z * bn.y + c.y * bn.z, b.x * bn.x + b.w * bn.y + c.z * bn.z, b.y * bn.x + c.x * bn.y + c.w * bn.z );
}\n`;
// d: where the skin goes. g: how that changes along the surface, which is what tilts the normals so the light follows.
// The points are sorted, the strongest first, so a vertex stops at the first empty one.
const NORMAL_CODE = `
#ifdef USE_SKINNING
	if ( uBodyOn > 0.0 && aBodyW.x > 0.0 ) {
	  vec3 bn = mat3( modelMatrix ) * objectNormal, bt = vec3( 0.0 );
	  bodyPoint( aBodyW.x, aBodyI.x, bn, bt ); bodyPoint( aBodyW.y, aBodyI.y, bn, bt ); bodyPoint( aBodyW.z, aBodyI.z, bn, bt ); bodyPoint( aBodyW.w, aBodyI.w, bn, bt );
	  if ( aBodyW2.x > 0.0 ) {   // engines that need a smoother skin attach it to 8 points
	    bodyPoint( aBodyW2.x, aBodyI2.x, bn, bt ); bodyPoint( aBodyW2.y, aBodyI2.y, bn, bt ); bodyPoint( aBodyW2.z, aBodyI2.z, bn, bt ); bodyPoint( aBodyW2.w, aBodyI2.w, bn, bt );
	  }
	  objectNormal -= mat3( bindMatrixInverse ) * bt;
	}
#endif
`;
const MOVE_CODE = `
#ifdef USE_SKINNING
	transformed += mat3( bindMatrixInverse ) * gBodyD;
#endif
`;
// Shadows are looked up where her pose has her (that's what the shadow map saw), so they ride along with the skin
const SHADOW_CODE = `
#if defined( USE_SKINNING ) && ( defined( USE_ENVMAP ) || defined( DISTANCE ) || defined( USE_SHADOWMAP ) || defined( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0 )
	worldPosition.xyz -= gBodyD;
#endif
`;
// Is this shader hook already somewhere in the chain? (other hooks may have wrapped it: they keep theirs in __prev)
const inChain = (fn, want) => { for (let f = fn, i = 0; f && i < 12; f = f.__prev, i++) if (f === want) return true; return false; };

function hook(m, U) {
  if (!m || inChain(m.onBeforeCompile, m.__bodyFn)) return;
  const prev = m.onBeforeCompile, prevKey = m.customProgramCacheKey;
  const fn = function (sh, r) {
    prev?.call(this, sh, r);
    sh.uniforms.uBody = U.data; sh.uniforms.uBodyOn = U.on;
    const v = sh.vertexShader;
    if (v.includes('aBodyW') || !v.includes('#include <skinnormal_vertex>') || !v.includes('#include <skinning_vertex>')) return;
    sh.vertexShader = DECL + v.replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>' + NORMAL_CODE).replace('#include <skinning_vertex>', '#include <skinning_vertex>' + MOVE_CODE).replace('#include <shadowmap_vertex>', SHADOW_CODE + '#include <shadowmap_vertex>');
  };
  fn.__prev = prev; m.__bodyFn = fn;
  m.onBeforeCompile = fn; m.customProgramCacheKey = function () { return (prevKey ? prevKey.call(this) : '') + '|body2'; };
  m.needsUpdate = true;
}

// THREE: { Vector3, Matrix4, BufferAttribute }
export function makeBodyMass(THREE) {
  const V = THREE.Vector3;

  class BodyMass {
    constructor(vrm) {
      this.vrm = vrm; this.why = ''; this.soft = .5; this.ex = 0; this.nodes = []; this.on = false; this.ready = false;
      const raw = n => vrm.humanoid?.getRawBoneNode(n) || null;
      const B = this.B = { hips: raw('hips'), l: raw('leftUpperLeg'), r: raw('rightUpperLeg'), lk: raw('leftLowerLeg'), rk: raw('rightLowerLeg') };
      if (!B.hips || !B.l || !B.r || !B.lk || !B.rk) { this.why = 'no hip or leg bones'; return; }
      this._inRestPose(() => this._fit());
    }

    // Measure her standing in her rest pose, then put her back exactly as she was
    _inRestPose(fn) {
      const root = this.vrm.scene, saved = [];
      for (const { node: b } of Object.values(this.vrm.humanoid.rawHumanBones || this.vrm.humanoid.humanBones)) if (b) saved.push([b, b.position.clone(), b.quaternion.clone()]);
      const push = () => { for (const [b] of saved) if (!b.matrixAutoUpdate) b.updateMatrix(); root.updateMatrixWorld(true); };
      try { this.vrm.humanoid.resetRawPose(); push(); fn(); }
      finally { for (const [b, p, q] of saved) { b.position.copy(p); b.quaternion.copy(q); } push(); }
    }

    _fit() {
      const { vrm, B } = this, root = vrm.scene, at = o => new V().setFromMatrixPosition(o.matrixWorld);
      const pl = at(B.l), pr = at(B.r), kl = at(B.lk), kr = at(B.rk);
      const O = pl.clone().add(pr).multiplyScalar(.5), L = this.L = (pl.distanceTo(kl) + pr.distanceTo(kr)) / 2;
      const U = new V().setFromMatrixColumn(root.matrixWorld, 1).normalize(), S = pl.clone().sub(pr); S.addScaledVector(U, -S.dot(U)).normalize();
      const F = S.clone().cross(U);   // S: to her left, U: up, F: the way she faces
      if (!(L > 1e-4)) { this.why = 'legs too short to measure'; return; }
      const loc = p => { const q = p.clone().sub(O); return [q.dot(S) / L, q.dot(U) / L, q.dot(F) / L]; };
      const legs = { 1: [loc(pl), loc(kl)], [-1]: [loc(pr), loc(kr)] };
      const axis = (side, y) => { const [u, k] = legs[side], t = clamp((u[1] - y) / Math.max(1e-3, u[1] - k[1]), 0, 1); return [u[0] + (k[0] - u[0]) * t, u[2] + (k[2] - u[2]) * t]; };

      // which body part each bone belongs to (extra bones count for the human bone they hang from)
      const human = new Map(); for (const [n, h] of Object.entries(vrm.humanoid.rawHumanBones || vrm.humanoid.humanBones)) if (h?.node) human.set(h.node, n);
      const owner = b => { for (let p = b; p; p = p.parent) if (human.has(p)) return p; return null; };
      const PART = { hips: 1, spine: 1, leftUpperLeg: 2, leftLowerLeg: 2, rightUpperLeg: 3, rightLowerLeg: 3 };

      // every vertex near the hips and thighs, in thigh-length coordinates
      const meshes = []; root.traverse(o => { if (o.isSkinnedMesh && o.skeleton && o.geometry?.attributes?.skinWeight) meshes.push(o); });
      this.meshes = meshes; const packs = new Map(), m1 = new THREE.Matrix4();
      for (const o of meshes) {
        const g = o.geometry, P = g.attributes.position;
        let k = packs.get(P); if (!k) packs.set(P, k = { P, SI: g.attributes.skinIndex, SW: g.attributes.skinWeight, sk: o.skeleton, bind: o.bindMatrix, used: new Uint8Array(P.count), by: [] });
        k.by.push(o); const ix = g.index; if (ix) for (let i = 0; i < ix.count; i++) k.used[ix.getX(i)] = 1; else k.used.fill(1);
      }
      for (const k of packs.values()) {
        const bones = k.sk.bones, nb = bones.length, M = new Float64Array(nb * 12), part = new Uint8Array(nb), own = k.own = bones.map(b => b ? owner(b) : null);
        for (let i = 0; i < nb; i++) {
          if (!bones[i]) continue; part[i] = PART[human.get(own[i])] || 0;
          m1.multiplyMatrices(bones[i].matrixWorld, k.sk.boneInverses[i]).multiply(k.bind); const e = m1.elements;
          for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) M[i * 12 + r * 4 + c] = e[c * 4 + r];
        }
        const { P, SI, SW } = k, ids = [], xyz = [], lr = [], inn = [];
        const gI = [n => SI.getX(n), n => SI.getY(n), n => SI.getZ(n), n => SI.getW(n)], gW = [n => SW.getX(n), n => SW.getY(n), n => SW.getZ(n), n => SW.getW(n)];
        for (let i = 0; i < P.count; i++) {
          if (!k.used[i]) continue;
          let a = 0, l = 0, r = 0, x = 0, y = 0, z = 0, t = 0; const px = P.getX(i), py = P.getY(i), pz = P.getZ(i);
          for (let j = 0; j < 4; j++) { const w = gW[j](i); if (!(w > 0)) continue; const p = part[gI[j](i)]; if (p) a += w; if (p === 2) l += w; else if (p === 3) r += w; t += w; }
          if (!(a > .3 * t)) continue;
          for (let j = 0; j < 4; j++) { const w = gW[j](i) / t; if (!(w > 0)) continue; const q = gI[j](i) * 12; x += w * (M[q] * px + M[q + 1] * py + M[q + 2] * pz + M[q + 3]); y += w * (M[q + 4] * px + M[q + 5] * py + M[q + 6] * pz + M[q + 7]); z += w * (M[q + 8] * px + M[q + 9] * py + M[q + 10] * pz + M[q + 11]); }
          x -= O.x; y -= O.y; z -= O.z;
          const Y = (x * U.x + y * U.y + z * U.z) / L; if (Y < -1.05 || Y > .85) continue;
          ids.push(i); xyz.push((x * S.x + y * S.y + z * S.z) / L, Y, (x * F.x + y * F.y + z * F.z) / L); lr.push((l - r) / t); inn.push(a / t);
        }
        k.ids = ids; k.xyz = xyz; k.lr = lr; k.inn = inn; k.gI = gI; k.gW = gW;
        k.skin = k.by.some(o => [].concat(o.material).some(m => SKIN.test(m?.name || '') || !m?.name && SKIN.test(o.name || '')) && !/cloth|skirt|dress/i.test([].concat(o.material)[0]?.name || ''));
      }
      const all = [...packs.values()].filter(k => k.ids.length > 20);
      if (!all.length) { this.why = 'no skin around her hips'; return; }
      const body = [...all].sort((a, b) => (b.skin ? 1 : 0) - (a.skin ? 1 : 0));   // her skin first; clothes only where the skin under them was left out

      // the height where her butt stands out most
      let apex = .02, far = 0; for (const k of body) for (let i = 0; i < k.ids.length; i++) { const x = Math.abs(k.xyz[i * 3]), y = k.xyz[i * 3 + 1], z = -k.xyz[i * 3 + 2]; if (y > -.2 && y < .3 && x > .06 && x < .4 && z > far && z < 1) { far = z; apex = y; } }
      this.apex = apex = clamp(apex, -.12, .16);

      // ---- place the points on her surface
      const nodes = this.nodes = [];
      for (const side of [1, -1]) ROWS.forEach((row, ri) => row.at.forEach(([deg, hz, k]) => {
        const y = row.y + (row.butt ? apex : 0), a0 = deg * RAD, [ax, az] = axis(side, y); let best = null;
        for (let grow = 1; grow <= 3 && !best; grow++) {
          for (const p of body) {
            let rMax = 0, hits = [];
            for (let i = 0; i < p.ids.length; i++) {
              const q = i * 3, x = p.xyz[q], vy = p.xyz[q + 1], z = p.xyz[q + 2];
              if (Math.abs(vy - y) > .06 * grow || x * side < -.01 || !row.butt && p.lr[i] * side < 0) continue;
              const dx = (x - ax) * side, dz = -(z - az), da = Math.abs(Math.atan2(dx, dz) - a0), r = Math.hypot(dx, dz);
              if (Math.min(da, TAU - da) > 14 * RAD * grow || r > .9) continue;
              hits.push([i, r]); if (r > rMax) rMax = r;
            }
            if (hits.length < 2) continue; hits = hits.filter(h => h[1] > rMax * .9);
            if (rMax < .1) continue;
            // skin wins; among clothes the closest-fitting one (trousers, not the skirt over them)
            if (!best || p.skin === best.p.skin ? !best || (p.skin ? rMax > best.r : rMax < best.r) : p.skin) best = { p, r: rMax, hits };
          }
        }
        const r = best ? best.r : .3, dir = [Math.sin(a0) * side, -Math.cos(a0)];
        const cx = side * Math.max(.03, side * (ax + dir[0] * r));   // full hips meet in the middle: each side keeps its own points
        const pos = O.clone().addScaledVector(S, cx * L).addScaledVector(U, y * L).addScaledVector(F, (az + dir[1] * r) * L);
        // carried by the same bones as the skin there, but never by her old butt bones (they'd move it twice)
        const W = new Map(); if (best) for (const [i] of best.hits) for (let j = 0; j < 4; j++) { const v = best.p.ids[i], w = best.p.gW[j](v), b = best.p.own[best.p.gI[j](v)]; if (w > 0 && b) W.set(b, (W.get(b) || 0) + w); }
        if (!W.size) W.set(row.butt ? B.hips : side > 0 ? B.l : B.r, 1);
        const top = [...W].sort((a, b) => b[1] - a[1]).slice(0, 4), sum = top.reduce((s, t) => s + t[1], 0);
        const nW = S.clone().multiplyScalar(dir[0]).addScaledVector(F, dir[1]).normalize();
        const bind = top.map(([b, w]) => { const inv = b.matrixWorld.clone().invert(); return { b, w: w / sum, p: pos.clone().applyMatrix4(inv), n: nW.clone().transformDirection(inv), u: U.clone().transformDirection(inv) }; });
        nodes.push({ side, row: ri, butt: !!row.butt, deg, hz, k, rest: pos, c: [cx, y, az + dir[1] * r], bind, found: !!best,
          t: new V(), t0: new V(), tp: new V(), n: new V(), u: new V(), x: new V(), v: new V(), px: new V(), d: new V(), area: row.butt ? 1 : .8 });
      }));
      this.found = nodes.filter(n => n.found).length;
      if (this.found < N * .6) { this.why = `could only measure ${this.found} of ${N} places`; this.nodes = []; return; }

      // ---- neighbours: what makes it one mass
      const links = this.links = []; const dist = (a, b) => a.rest.distanceTo(b.rest) / L;
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const a = nodes[i], b = nodes[j], d = dist(a, b);
        if (a.side === b.side ? Math.abs(a.row - b.row) < 2 && d < .5 : a.row === b.row && a.row < 2 && a.deg < -30 && b.deg < -30) links.push({ i, j, s: (a.side === b.side ? 1 : .35) * clamp(.3 / d, .5, 1.3) });
      }
      const deg = new Array(N).fill(0); for (const l of links) { deg[l.i] += l.s; deg[l.j] += l.s; }
      for (const l of links) l.s /= Math.max(deg[l.i], deg[l.j]);
      this.near = nodes.map((a, i) => nodes.map((b, j) => [j, dist(a, b)]).filter(([j, d]) => j !== i && nodes[j].side === a.side && d < .55).map(([j, d]) => ({ j, w: 1 / (d * d + .01) })));
      this.regions = [1, -1].flatMap(s => [true, false].map(butt => nodes.map((n, i) => n.side === s && n.butt === butt ? i : -1).filter(i => i >= 0)));
      this.pairs = []; for (let i = 0; i < PER_SIDE; i++) if (nodes[i].deg < -30) this.pairs.push([i, i + PER_SIDE]);

      this._paint(packs, legs, axis);
      this.data = new Float32Array(3 * N * 4);
      this.U = { data: { value: this.data }, on: { value: 0 } };
      this.thighL = pl.clone().sub(kl).normalize().transformDirection(B.l.matrixWorld.clone().invert()); this.thighR = pr.clone().sub(kr).normalize().transformDirection(B.r.matrixWorld.clone().invert());
      this.upH = U.clone().transformDirection(B.hips.matrixWorld.clone().invert());
      this.sideH = S.clone().transformDirection(B.hips.matrixWorld.clone().invert());
    }

    get many() { return 4; }
    get spread() { return .004; }
    // Which points each vertex follows, and how much. The same everywhere at the same place, so clothes move with the skin under them.
    _paint(packs, legs, axis) {
      const nodes = this.nodes, R2 = .36 * .36, w = new Float64Array(N), empty = new Map(); let moved = 0;
      for (const k of packs.values()) {
        const I = new Uint8Array(k.P.count * 4), W = new Uint16Array(k.P.count * 4), more = this.many > 4, I2 = more && new Uint8Array(k.P.count * 4), W2 = more && new Uint16Array(k.P.count * 4), Q = this.many; let any = 0;
        for (let q = 0; q < k.ids.length; q++) {
          const x = k.xyz[q * 3], y = k.xyz[q * 3 + 1], z = k.xyz[q * 3 + 2], side = x >= 0 ? 1 : -1, [ax, az] = axis(side, y);
          const soft = softnessAt(y, z, Math.atan2((x - ax) * side, -(z - az)), this.apex) * smooth(.3, .9, k.inn[q]); if (soft < .004) continue;
          const low = smooth(0, -.22, y), across = smooth(-.09, .09, x);   // which side: by place at the butt, by leg further down
          const left = across + (clamp(k.lr[q] * .75 + .5, 0, 1) - across) * low;
          let best = 0;
          for (let j = 0; j < N; j++) { const n = nodes[j], c = n.c, d2 = (x - c[0]) ** 2 + (y - c[1]) ** 2 + (z - c[2]) ** 2; let f = d2 < R2 ? (1 - d2 / R2) : 0; if (f > best) best = f; f = f * f / (d2 + this.spread) * (n.side > 0 ? left : 1 - left); w[j] = f; }
          const top = []; for (let t = 0; t <= Q; t++) { let b = 0; for (let j = 1; j < N; j++) if (w[j] > w[b]) b = j; top.push([b, w[b]]); w[b] = -1; }
          const cut = Math.max(0, top[Q][1]); let sum = 0; for (let t = 0; t < Q; t++) sum += top[t][1] = Math.max(0, top[t][1] - cut);   // fades to nothing before the next point takes over: no creases
          if (!(sum > 1e-9)) continue; const s = soft * smooth(0, .35, best) / sum, v = k.ids[q] * 4;
          for (let t = 0; t < 4; t++) { I[v + t] = top[t][0]; W[v + t] = Math.round(clamp(top[t][1] * s, 0, 1) * 65535); if (more) { I2[v + t] = top[t + 4][0]; W2[v + t] = Math.round(clamp(top[t + 4][1] * s, 0, 1) * 65535); } }
          if (W[v] > 0) any++;
        }
        moved += any; k.any = any; if (any) k.attr = { aBodyI: new THREE.BufferAttribute(I, 4), aBodyW: new THREE.BufferAttribute(W, 4, true), aBodyI2: more ? new THREE.BufferAttribute(I2, 4) : null, aBodyW2: more ? new THREE.BufferAttribute(W2, 4, true) : null };
      }
      this.moved = moved; this.painted = [...packs.values()].filter(k => k.any);
    }
    _attach() {   // each engine brings its own weights
      for (const k of this.painted) for (const o of k.by) for (const [n, a] of Object.entries(k.attr)) a ? o.geometry.setAttribute(n, a) : o.geometry.deleteAttribute(n);
    }
    _install() {   // once, the first time it's switched on
      if (this.installed || this._peer?.installed) return; this.installed = true;
      for (const k of this.painted) for (const o of k.by) {
        const mats = () => [].concat(o.material), U = this.U, before = o.onBeforeRender; for (const m of mats()) hook(m, U);
        o.onBeforeRender = function (...args) { for (const m of mats()) if (m && !inChain(m.onBeforeCompile, m.__bodyFn)) hook(m, U); before?.apply(this, args); };
      }
    }

    // Two engines on one model: use the skin hookup the other one already made
    share(o) { this.data = o.data; this.U = o.U; if (o.installed) this.installed = true; else o.installed = this.installed; this._peer = o; }
    get ok() { return this.nodes.length > 0; }
    enable(on) { on = !!on && this.ok; if (on && !this.on) { this._attach(); this._install(); } if (on !== this.on) this.ready = false; this.on = on; if (this.U) this.U.on.value = on ? 1 : 0; }
    setSoft(v) { this.soft = clamp(v, 0, 1); }
    setExaggerate(v) { this.ex = clamp(v, 0, 1); }

    _targets() {   // where her pose carries each point, and which way is out and up there
      const a = this._a || (this._a = new V()), b = this._b || (this._b = new V()), c = this._c || (this._c = new V());
      for (const n of this.nodes) {
        n.t.set(0, 0, 0); b.set(0, 0, 0); c.set(0, 0, 0);
        for (const k of n.bind) { const m = k.b.matrixWorld; n.t.addScaledVector(a.copy(k.p).applyMatrix4(m), k.w); b.addScaledVector(a.copy(k.n).transformDirection(m), k.w); c.addScaledVector(a.copy(k.u).transformDirection(m), k.w); }
        n.u.copy(c).normalize(); n.n.copy(b).addScaledVector(n.u, -b.dot(n.u)).normalize();
      }
    }

    // Call once per frame after her pose is set (world matrices up to date).
    update(dt) {
      if (!this.on || !(dt > 0)) return; this._targets(); const nodes = this.nodes;
      let jump = 0; if (this.ready) jump = Math.max(nodes[0].t.distanceTo(nodes[0].t0), nodes[PER_SIDE].t.distanceTo(nodes[PER_SIDE].t0));
      if (!this.ready || jump > .9 * this.L || dt > .4) { for (const n of nodes) { n.x.copy(n.t); n.t0.copy(n.t); n.v.set(0, 0, 0); } this.ready = true; }   // a new place, not a movement
      dt = Math.min(dt, .1);
      const steps = Math.min(10, Math.max(1, Math.ceil(dt * 200))), h = dt / steps, h2 = h * h, L = this.L, s = this.soft, e = this.ex;
      const fm = Math.pow(2, (.5 - s) * 1.2) * (1 - .26 * e), zeta = .2 * (1.5 - s) * (1 - .4 * e);
      // a bent hip stretches the cheek: firmer
      const up = this._u || (this._u = new V()), th = this._th || (this._th = new V()), sd = this._s || (this._s = new V());
      up.copy(this.upH).transformDirection(this.B.hips.matrixWorld); sd.copy(this.sideH).transformDirection(this.B.hips.matrixWorld);
      const bendL = clamp((1 - th.copy(this.thighL).transformDirection(this.B.l.matrixWorld).dot(up)) * .9, 0, 1), bendR = clamp((1 - th.copy(this.thighR).transformDirection(this.B.r.matrixWorld).dot(up)) * .9, 0, 1);
      this.bend = [bendL, bendR];
      for (const n of nodes) {
        const w = TAU * n.hz * fm * (n.butt ? 1 + .4 * (n.side > 0 ? bendL : bendR) : 1); n.w = w; n.max = L * .2 * n.k * (.75 + .85 * e);
        n.damp = Math.exp(-2 * zeta * w * h); n.tv = n.tv || new V(); n.tv.copy(n.t).sub(n.t0).divideScalar(dt);
        n.g = n.g || new V(); n.g.set(0, -9.81, 0).addScaledVector(n.u, 9.81);   // her shape already hangs right standing up; only the change counts
      }
      const linkW = (TAU * 7 * fm) ** 2 * h2, volA = .15, c = this._c, q = this._a;
      for (let k = 1; k <= steps; k++) {
        const f = k / steps;
        for (const n of nodes) {
          n.tp.copy(n.t0).lerp(n.t, f);
          n.v.sub(n.tv).multiplyScalar(n.damp).add(n.tv).addScaledVector(n.g, h);
          n.px.copy(n.x); n.x.addScaledVector(n.v, h);
          // the spring back to her pose, each direction with its own strength
          c.copy(n.x).sub(n.tp); const cu = c.dot(n.u), cn = c.dot(n.n); q.copy(c).addScaledVector(n.u, -cu).addScaledVector(n.n, -cn);
          const K = r => { const a = (n.w * r) ** 2 * h2; return -a / (1 + a); };
          n.x.addScaledVector(n.u, cu * K(cu > 0 ? .95 : 1.45)).addScaledVector(n.n, cn * K(cn > 0 ? 1.15 : 1.7)).addScaledVector(q, K(1.15));
        }
        for (const l of this.links) {   // neighbours want to have moved the same way
          const a = nodes[l.i], b = nodes[l.j], w = linkW * l.s, m = w / (1 + 2 * w);
          c.copy(b.x).sub(b.tp).sub(a.x).add(a.tp).multiplyScalar(m); a.x.add(c); b.x.sub(c);
        }
        for (const R of this.regions) {   // same volume: in here means out there
          let C = 0, G = 0; for (const i of R) { const n = nodes[i]; C += n.area * c.copy(n.x).sub(n.tp).dot(n.n); G += n.area * n.area; }
          const lam = -C / (G * (1 + volA / (h * 200))) * .5; for (const i of R) nodes[i].x.addScaledVector(nodes[i].n, lam * nodes[i].area);
        }
        for (const [i, j] of this.pairs) {   // left against right
          const a = nodes[i], b = nodes[j], g0 = c.copy(a.tp).sub(b.tp).dot(sd); if (g0 < .02 * L || g0 > .6 * L) continue;
          const g = c.copy(a.x).sub(b.x).dot(sd), m = g0 * .62 - g; if (m > 0) { a.x.addScaledVector(sd, m * .5); b.x.addScaledVector(sd, -m * .5); }
        }
        for (const n of nodes) {
          c.copy(n.x).sub(n.tp); const l = c.length(), lim = n.max * 1.5; if (l > lim) n.x.copy(n.tp).addScaledVector(c, lim / l);
          n.v.copy(n.x).sub(n.px).divideScalar(h);
        }
      }
      for (const n of nodes) {   // what's shown eases into its limit, and barely presses into her body
        n.d.copy(n.x).sub(n.t).multiplyScalar(1 + .5 * e); const inw = n.d.dot(n.n), m2 = n.max * .4; if (inw < 0) n.d.addScaledVector(n.n, -inw - m2 * Math.tanh(-inw / m2));
        const l = n.d.length(); n.d.multiplyScalar(1 / Math.pow(1 + (l / n.max) ** 4, .25)); n.t0.copy(n.t);
      }
      this._upload();
    }

    _upload() {
      const { nodes, data } = this, lam = (this.L * .12) ** 2;
      for (let i = 0; i < N; i++) {
        const n = nodes[i]; let a = 0, b = 0, c = 0, d = 0, e = 0, f = 0, W = 0; const M = [0, 0, 0, 0, 0, 0, 0, 0, 0];
        for (const { j, w } of this.near[i]) {
          const o = nodes[j], x = o.t.x - n.t.x, y = o.t.y - n.t.y, z = o.t.z - n.t.z, u = (o.d.x - n.d.x) * w, v = (o.d.y - n.d.y) * w, s = (o.d.z - n.d.z) * w;
          a += w * x * x; b += w * x * y; c += w * x * z; d += w * y * y; e += w * y * z; f += w * z * z; W += w;
          M[0] += u * x; M[1] += u * y; M[2] += u * z; M[3] += v * x; M[4] += v * y; M[5] += v * z; M[6] += s * x; M[7] += s * y; M[8] += s * z;
        }
        a += lam * W; d += lam * W; f += lam * W;
        const A = d * f - e * e, Bq = c * e - b * f, C = b * e - c * d, D = a * f - c * c, Eq = b * c - a * e, Fq = a * d - b * b, det = a * A + b * Bq + c * C, r = det > 1e-20 ? 1 / det : 0, o = i * 12;
        data[o] = n.d.x; data[o + 1] = n.d.y; data[o + 2] = n.d.z;
        for (let k = 0; k < 3; k++) { const x = M[k * 3], y = M[k * 3 + 1], z = M[k * 3 + 2]; data[o + 3 + k * 3] = (x * A + y * Bq + z * C) * r; data[o + 4 + k * 3] = (x * Bq + y * D + z * Eq) * r; data[o + 5 + k * 3] = (x * C + y * Eq + z * Fq) * r; }
      }
    }
    dispose() { this.enable(false); }
    // For tests: [{ side, row, butt, deg, cm }] how far each point is shown from her pose
    probe() { return this.nodes.map(n => ({ side: n.side, row: n.row, butt: n.butt, deg: n.deg, cm: n.d.length() * 100, d: n.d.clone() })); }
  }
  return BodyMass;
}
