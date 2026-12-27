// Scan Shoulder: shoulders that move like those of real people, on any character.
//
// The bones, the skin weights and the corrections are those of Meta's Momentum Human Rig (MHR, Apache 2.0, see beta/shoulder/LICENSE.txt),
// whose corrections were learned from body scans. None of the shapes are made by hand; the earlier hand-made version looked wrong.
//   shoulder-fit.js   carries them over to a character, once, in a worker (a few seconds, she stays usable meanwhile)
//   shoulder-core.js  MHR's arm: collarbone, upper arm, five twist bones, and the strengths of the corrections
//   here              poses that arm like hers in every picture, and lets the vertex shader do the rest
// Her skeleton is never changed: her bones are only read. (V6.28.14 to V6.28.19 moved her shoulder joints and lifted her collarbones, which made
// slim characters broad.)
import { makeCore, clamp, smooth } from './shoulder-core.js?v=62820';
// With her arms hanging she looks exactly as the artist made her; all of this comes in as she lifts them (angle from straight down)
const HANG = 25 * Math.PI / 180, RAISED = 70 * Math.PI / 180, STRENGTH = .35;
const under = (b, top) => { for (let p = b; p; p = p.parent) if (p === top) return true; return false; };
const inChain = (fn, want) => { for (let f = fn, i = 0; f && i < 12; f = f.__prev, i++) if (f === want) return true; return false; };

const shader = K => {
  const Q4 = K / 4, REC = 4 + 2 * K;
  return { pars: `attribute vec4 aArm;\nuniform highp sampler2D tArm;\nuniform mat4 uArmF;\nuniform mat4 uArmFi;\nuniform vec4 uArmB[ 42 ];\nuniform vec4 uArmC[ ${2 * Q4} ];\nuniform float uArmOn;\nuniform vec2 uArmUp;\nuniform mat4 uArmChest;
vec3 armTexel( const in int i ) { return texelFetch( tArm, ivec2( i % 2048, i / 2048 ), 0 ).xyz; }
// what one shoulder adds to a point p and to the way n it faces, in her own frame. s: 0 left, 1 right (mirrored)
void armSide( const in float rec, const in int s, const in vec3 p, const in vec3 n, inout vec3 dp, inout vec3 dn, inout vec2 up ) {
	if ( rec < 0.5 ) return;
	int o = ( int( rec + 0.5 ) - 1 ) * ${REC}; vec3 g = vec3( s == 0 ? 1.0 : -1.0, 1.0, 1.0 ), u = p * g + armTexel( o + 2 ), m = armTexel( o + 3 );
	vec4 w0 = texelFetch( tArm, ivec2( o % 2048, o / 2048 ), 0 ), w1 = texelFetch( tArm, ivec2( ( o + 1 ) % 2048, ( o + 1 ) / 2048 ), 0 );
	for ( int k = 0; k < ${K}; k ++ ) { float a = uArmC[ s * ${Q4} + k / 4 ][ k % 4 ]; if ( abs( a ) > 0.0003 ) { u += a * armTexel( o + 4 + 2 * k ); m += a * armTexel( o + 5 + 2 * k ); } }
	int b = s * 21; vec4 x = vec4( w0.x, 0.0, 0.0, 0.0 ), y = vec4( 0.0, w0.x, 0.0, 0.0 ), z = vec4( 0.0, 0.0, w0.x, 0.0 );
	for ( int j = 0; j < 7; j ++ ) { float w = j < 3 ? w0[ j + 1 ] : w1[ j - 3 ]; x += w * uArmB[ b + j * 3 ]; y += w * uArmB[ b + j * 3 + 1 ]; z += w * uArmB[ b + j * 3 + 2 ]; }
	float part = 1.0 - w0.x + 0.001; up += vec2( part * uArmUp[ s ], part );
	vec4 h = vec4( u, 1.0 ); dp += vec3( dot( x, h ), dot( y, h ), dot( z, h ) ) * g - p;
	dn += normalize( vec3( dot( x.xyz, m ), dot( y.xyz, m ), dot( z.xyz, m ) ) ) * g - n;
}
#ifdef USE_SKINNING
mat4 armTrunk( const in mat4 x, const in mat4 y, const in mat4 z, const in mat4 w ) {   // without arms and collarbones: their share goes to the chest
	vec4 k = skinWeight * ( 1.0 - mod( floor( aArm.w / vec4( 1.0, 2.0, 4.0, 8.0 ) + 0.01 ), 2.0 ) );
	return k.x * x + k.y * y + k.z * z + k.w * w + ( 1.0 - k.x - k.y - k.z - k.w ) * uArmChest;
}
#endif\n`, normal: `
#ifdef USE_SKINNING
	float armOn = aArm.z * uArmOn; mat4 armSkin; vec3 armD = vec3( 0.0 );
	if ( armOn > 0.0 && uArmUp.x + uArmUp.y > 0.0 ) {
	  vec2 up = vec2( 0.0 ); armSkin = bindMatrixInverse * armTrunk( boneMatX, boneMatY, boneMatZ, boneMatW ) * bindMatrix * uArmF; vec3 n0 = normalize( normal ), an = normalize( mat3( uArmFi ) * n0 ), dn = vec3( 0.0 ), ap = ( uArmFi * vec4( position, 1.0 ) ).xyz;
	  armSide( aArm.x, 0, ap, an, armD, dn, up ); armSide( aArm.y, 1, ap, an, armD, dn, up ); armOn *= up.y > 0.0 ? up.x / up.y : 0.0;
	  objectNormal += armOn * ( normalize( mat3( armSkin ) * ( an + dn ) ) - normalize( mat3( skinMatrix ) * n0 ) );
	}
	else armOn = 0.0;
#endif
`, move: `
#ifdef USE_SKINNING
	if ( armOn > 0.0 ) transformed += armOn * ( ( armSkin * vec4( ( uArmFi * vec4( armRest, 1.0 ) ).xyz + armD, 1.0 ) ).xyz - ( bindMatrixInverse * skinned ).xyz );
#endif
` };
};
function hook(m, U, S) {
  if (!m || m.__armFn && inChain(m.onBeforeCompile, m.__armFn)) return; const prev = m.onBeforeCompile, prevKey = m.customProgramCacheKey;
  const fn = function (sh, r) {
    prev?.call(this, sh, r); Object.assign(sh.uniforms, m.__armU); const v = sh.vertexShader; if (v.includes('aArm;') || !v.includes('#include <skinnormal_vertex>') || !v.includes('#include <skinning_vertex>') || !v.includes('#include <skinning_pars_vertex>')) return;
    sh.vertexShader = v.replace('#include <skinning_pars_vertex>', '#include <skinning_pars_vertex>\n' + S.pars).replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>' + S.normal).replace('#include <skinning_vertex>', 'vec3 armRest = transformed;\n#include <skinning_vertex>' + S.move);
  };
  fn.__prev = prev; m.__armFn = fn; m.__armU = U; m.onBeforeCompile = fn; m.customProgramCacheKey = function () { return (prevKey ? prevKey.call(this) : '') + '|arm3'; }; m.needsUpdate = true;
}

// T: { Vector3, Quaternion, Matrix4, Euler, BufferAttribute, DataTexture }. core: beta/shoulder/core.json. urls: { worker, core, shape }
export function makeScanShoulder(T, coreJson, urls) {
  const V = T.Vector3, Q = T.Quaternion, M4 = T.Matrix4, C = makeCore(T, coreJson), { K, rhythm, solve, bones, GC0, GC0i, GA0i, dir0 } = C, S = shader(K);
  let worker = null, ids = 0; const waiting = new Map();
  const ask = parts => new Promise((ok, no) => { if (!worker) { worker = new Worker(urls.worker); worker.onmessage = e => { const w = waiting.get(e.data.id); waiting.delete(e.data.id); e.data.error ? w?.[1](Error(e.data.error)) : w?.[0](e.data.out); }; worker.onerror = e => { for (const w of waiting.values()) w[1](Error(e.message || 'worker')); waiting.clear(); worker = null; }; } const id = ++ids; waiting.set(id, [ok, no]); worker.postMessage({ id, parts, core: urls.core, shape: urls.shape }, parts.flatMap(p => [p.pos.buffer, p.nor.buffer, p.si.buffer, p.sw.buffer])); });

  return class ScanShoulder {
    constructor(vrm) {
      this.vrm = vrm; this.on = false; this.done = false; this.why = ''; const raw = n => vrm.humanoid?.getRawBoneNode(n) || null;
      this.B = { arms: ['left', 'right'].map(s => ({ arm: raw(s + 'UpperArm'), low: raw(s + 'LowerArm'), hand: raw(s + 'Hand'), clav: raw(s + 'Shoulder') })), hips: raw('hips'), head: raw('head') };
      if (!this.B.hips || !this.B.head || this.B.arms.some(a => !a.arm || !a.low || !a.hand)) { this.why = 'no arm bones'; return; }
      for (const a of this.B.arms) { if (a.clav && !under(a.arm, a.clav)) a.clav = null; a.top = (a.clav || a.arm).parent; }
      this._collect(); if (!this.packs.length) this.why = 'no skin around her shoulders';
    }
    get ok() { return !this.why; }
    // All pieces she is made of. A piece often knows only the bones it uses itself, so where a joint sits at rest is asked of all of them
    _collect() {
      const { B } = this, by = new Map(), rest = new Map(); this.packs = []; const all = []; this.vrm.scene.traverse(o => { if (o.isSkinnedMesh && o.skeleton && o.geometry?.attributes?.skinWeight && o.geometry.attributes.normal) all.push(o); });
      for (const o of all) o.skeleton.bones.forEach((b, i) => { if (b && !rest.has(b)) rest.set(b, o.skeleton.boneInverses[i]); });
      let top = B.arms[0].top; while (top && !rest.has(top)) top = top.parent; if (!top || !rest.has(B.hips) || B.arms.some(a => !rest.has(a.arm) || !rest.has(a.low))) return; this.chest = top; this.rest = rest;
      for (const o of all) {
        const g = o.geometry, key = g.attributes.position; if (by.has(key)) { by.get(key).by.push(o); continue; }
        const sk = o.skeleton, bi = o.bindMatrix.clone().invert(), place = b => new V().setFromMatrixPosition(rest.get(b).clone().invert()).applyMatrix4(bi).toArray();
        const k = { by: [o], sk, kind: Uint8Array.from(sk.bones, b => !b ? 9 : under(b, B.head) ? 8 : under(b, B.arms[0].arm) ? 1 : under(b, B.arms[1].arm) ? 2 : B.arms.some(a => a.clav && under(b, a.clav)) ? 3 : 0), J: B.arms.map(a => place(a.arm)), E: B.arms.map(a => place(a.low)), C: B.arms.map(a => a.clav && rest.has(a.clav) ? place(a.clav) : null), hip: place(B.hips), bind: o.bindMatrix };
        by.set(key, k); this.packs.push(k);
      }
      this.mats = new Float32Array(168); this.coefs = new Float32Array(2 * K); this.gate = { value: 0 }; this.up = new Float32Array(2);
    }
    enable(on) {
      on = !!on && this.ok; if (on) this._start(); this.on = on; if (this.gate) this.gate.value = on && this.done ? 1 : 0;
    }
    _start() {
      if (this.started) return; this.started = true; const hum = this.vrm.humanoid, was = hum.update; hum.update = (...a) => { const r = was.apply(hum, a); if (this.on && this.done) try { this.pose(); } catch (e) { console.warn('shoulders', e); this.enable(false); this.why = 'error'; } return r; };
      const flat = (a, n) => { if (!a.isInterleavedBufferAttribute && !a.normalized) return Float32Array.from(a.array.subarray(0, a.count * n)); const o = new Float32Array(a.count * n); for (let i = 0; i < a.count; i++) for (let j = 0; j < n; j++) o[i * n + j] = a.getComponent(i, j); return o; };
      const parts = this.packs.map(k => { const g = k.by[0].geometry, A = g.attributes, ix = []; for (const o of k.by) if (o.geometry.index) ix.push(o.geometry.index.array); let index = null; if (ix.length) { index = new Uint32Array(ix.reduce((s, a) => s + a.length, 0)); let o = 0; for (const a of ix) { index.set(a, o); o += a.length; } } return { pos: flat(A.position, 3), nor: flat(A.normal, 3), si: flat(A.skinIndex, 4), sw: flat(A.skinWeight, 4), index, kind: k.kind, J: k.J, E: k.E, C: k.C, hip: k.hip }; });
      ask(parts).then(out => { if (!out) { this.why = 'no skin around her shoulders'; return; } this._take(out); }).catch(e => { console.warn('shoulders', e); this.why = 'fit failed'; });
    }
    _take(out) {
      this.sides = out.sides.map(s => ({ g: s.g, J: new V(...s.J), C: new V(...s.C), L: s.L, GB: new Q(...s.GB), off: s.off })); let main = null;
      const tex = out.tex && new T.DataTexture(out.tex, 2048, out.height, 1023, 1016), spaces = [], of = new Map(), me = this; if (!tex) { this.why = 'no skin around her shoulders'; return; } tex.needsUpdate = true; this.count = out.count;   // RGBA, half floats, one for all pieces
      this.packs.forEach((k, i) => {
        const p = out.parts[i]; if (!p) return; let sp = spaces.find(s => s.F.every((x, e) => Math.abs(x - p.F[e]) < 1e-3 * Math.max(1e-3, Math.abs(this.sides[0].L))) && s.bind.every((x, e) => Math.abs(x - k.bind.elements[e]) < 1e-5));
        if (!sp) spaces.push(sp = { F: p.F, bind: k.bind.toArray(), frame: -1, U: { tArm: { value: tex }, uArmF: { value: new M4().fromArray(p.F) }, uArmFi: { value: new M4().fromArray(p.Fi) }, uArmB: { value: this.mats }, uArmC: { value: this.coefs }, uArmOn: this.gate, uArmUp: { value: this.up }, uArmChest: { value: new M4() } } });
        if (k.by.some(o => [].concat(o.material).some(m => m && of.has(m) && of.get(m) !== sp))) return;   // one material for pieces that were bound differently: can't serve both
        main ||= Object.assign(k, { F: new M4().fromArray(p.F) });
        for (const o of k.by) { o.geometry.setAttribute('aArm', new T.BufferAttribute(p.attr, 4)); for (const m of [].concat(o.material)) { of.set(m, sp); hook(m, sp.U, S); } const before = o.onBeforeRender;
          o.onBeforeRender = function (...a) { if (me.on) { for (const m of [].concat(o.material)) if (m && !(m.__armFn && inChain(m.onBeforeCompile, m.__armFn))) hook(m, sp.U, S); const f = a[0]?.info?.render?.frame; if (f == null || sp.frame !== f) { sp.frame = f; sp.U.uArmChest.value.multiplyMatrices(me.chest.matrixWorld, me.rest.get(me.chest)); } } before?.apply(this, a); }; }
      });
      if (!main) { this.why = 'no skin around her shoulders'; return; }
      // from her own frame at rest to each bone
      const inv = b => new M4().multiplyMatrices(this.rest.get(b), main.bind).multiply(main.F); this.M0 = inv(this.chest); this.M0i = this.M0.clone().invert(); this.sides.forEach((s, i) => { const a = this.B.arms[i]; s.M1 = inv(a.arm); s.M1i = s.M1.clone().invert(); s.Mc = a.clav && this.rest.has(a.clav) ? inv(a.clav) : null; s.Mci = s.Mc?.clone().invert(); });
      this.done = true; this.gate.value = this.on ? 1 : 0;
    }
    // Every time her pose has been copied to her bones: only reads them
    pose() {
      const { M0i, chest } = this, chain = (b, top) => { const m = new M4(); for (let n = b; n && n !== top; n = n.parent) { n.updateMatrix(); m.premultiply(n.matrix); } return m; }, p = new V(), s3 = new V();
      this.sides.forEach((s, i) => {
        const a = this.B.arms[i], g = s.g, mir = q => (g < 0 ? (q.y *= -1, q.z *= -1, q) : q), turn = m => { const q = new Q(); m.decompose(p, q, s3); return mir(q); }, armM = chain(a.arm, chest);
        const R = turn(M0i.clone().multiply(armM).multiply(s.M1)), G = R.multiply(s.GB), at = new V().setFromMatrixPosition(armM).applyMatrix4(M0i); at.x *= g;   // the arm against her chest, seen as a left arm
        let own = null, cr = 0, cz = 0; if (s.Mc) { own = turn(M0i.clone().multiply(chain(a.clav, chest)).multiply(s.Mc)); const e = new T.Euler().setFromQuaternion(GC0i.clone().multiply(own).multiply(GC0), 'ZYX'); cr = clamp(e.y, -.2, .6); cz = clamp(e.z, -.35, .35); }
        // the learned corrections expect a collarbone that lifts with the arm: they are told so, but nothing of hers is lifted. At full strength they dent slim chests
        const [lift, fwd] = rhythm(dir0.clone().applyQuaternion(G.clone().multiply(GA0i))), sol = solve(G, cr + Math.max(0, lift - Math.max(0, cr)), cz + fwd), rest = s.coef0 ||= solve(s.GB, 0, 0).coef; sol.rot[0] = own || new Q(); for (let k = 0; k < K; k++) sol.coef[k] = rest[k] + (sol.coef[k] - rest[k]) * STRENGTH;
        const B = bones(sol, s.C, s.J, s.L, at); for (let b = 0; b < 7; b++) for (let e = 0; e < 3; e++) for (let c = 0; c < 4; c++) this.mats[i * 84 + b * 12 + e * 4 + c] = B[b][c * 4 + e]; this.coefs.set(sol.coef, i * K); this.up[i] = smooth(HANG, RAISED, Math.acos(clamp(-dir0.clone().applyQuaternion(G.clone().multiply(GA0i)).y, -1, 1))); s.angles = [cr, cz];
      });
    }
  };
}
