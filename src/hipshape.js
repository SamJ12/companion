// Hip Shape: a good-looking hip and butt when she bends, on any character, with nothing rigged per model.
//
// Ordinary skinning mixes two bone positions in a straight line. At a deeply bent hip that cuts the corner: the butt goes
// flat, gets an edge, and all of the bend happens in a few centimetres. Artists repair that by hand for every model.
// Here it is measured instead. In her rest pose every bit of skin and clothing around the hips gets one number, w: how
// far it goes along when the leg swings (0 = stays with the pelvis, 1 = goes with the thigh). It then travels on a circle
// around the hip joint, by its share of the angle, so it keeps its distance to the joint and stays round. Behind, the
// bend is spread from the top of the glutes down into the hamstrings; the front and
// everything between her legs is left alone (behind).
// On top of that come the muscles: the glutes fill out and the back of the thigh tightens as the hip closes.
//
// All of it happens in the vertex shader, straight from the pose, read when she is drawn (so pictures of her fit too):
// nothing is simulated or uploaded. Per vertex it needs 3 attributes, so that jiggle (up to 4) fits on a phone next to it (16 is
// the limit). It only adds the difference to the ordinary skinning, so it doesn't matter which of the two comes first.
// Measuring her takes a moment and is spread over many pictures (work).
// It only looks at places on her body, never at how the mesh is made, so clothes follow the skin under them.
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t, bell = (x, c, r) => { const t = (x - c) / r; return Math.exp(-t * t); };

// ---- her body in thigh lengths: x = out from the middle (either side), y = up from the hip joints, z = forward.
// hx, hz: where the hip joint sits. Returns how far this place goes along with the leg.
export function follow(x, y, z, m) {
  const ax = Math.abs(x), back = smooth(m.front * .55, -m.back * .75, z);   // 0 = front, 1 = behind
  const inner = smooth(.16, 0, ax);
  // front: the groin line, climbing from the crotch to the hip bone
  const line = -.07 + .2 * smooth(.04, .36, ax), f = 1 - smooth(line - .17, line + .13, y);
  // behind: long and gentle, top of the glutes to the middle of the thigh
  const t = clamp((y + .62) / 1.0, 0, 1), b = 1 - t * t * t * (t * (6 * t - 15) + 10);
  return mix(f, mix(b, b * .9, inner), back);
}
// Where any of this may happen at all: only behind. The front, the crotch and what lies between her legs (also inside, on models that have
// it) get exactly 0 and stay as the artist made them, in every pose. In the middle that reaches further back, up to the crease of the butt.
export function behind(x, y, z, m) {
  const ax = Math.abs(x), d = -z / m.back;   // d: 0 = at the hip joints, 1 = the back of the butt
  const c = smooth(.42, .06, ax) * smooth(.2, -.04, y);   // wide and soft, or the inner thighs get a step in a squat
  return smooth(mix(.1, .6, c), mix(.75, 1.25, c), d);
}
// how much the muscles push the skin out, in thigh lengths, with the hip fully bent
export function muscle(x, y, z, m) {
  const ax = Math.abs(x), back = smooth(.02, -m.back * .6, z);
  const glute = bell(y, -.02, .26) * bell(ax, m.hx * 1.05, .17) * back;
  const ham = bell(y, -.52, .22) * bell(ax, m.hx * 1.1, .16) * back;
  return .027 * glute + .011 * ham;
}

// aHipA: w and how it changes along her body · aHipB: the same for the muscles · aHipC: how much of all this applies here,
// which leg (1 = left), which of the four bones are legs (bits)
const DECL = `attribute vec4 aHipA;\nattribute vec4 aHipB;\nattribute vec3 aHipC;\nuniform vec4 uHipRot[ 2 ];\nuniform vec3 uHipAt[ 2 ];\nuniform float uHipOn;\nuniform float uHipBone;
vec3 hipTurn( const in vec3 v, const in vec3 a, const in float ang ) { float s = sin( ang ), c = cos( ang ); return v * c + cross( a, v ) * s + a * dot( a, v ) * ( 1.0 - c ); }
float hipBent( const in float a ) { return smoothstep( 0.35, 1.9, a ); }
vec3 hipPlace( const in vec4 rot, const in vec3 at, const in vec3 p, const in vec3 n ) { return at + hipTurn( p + n * aHipB.x * hipBent( rot.w ) - at, rot.xyz, rot.w * aHipA.x ); }
vec3 hipTilt( const in vec4 rot, const in vec3 at, const in vec3 p, const in vec3 n ) {
	vec3 m = n - hipBent( rot.w ) * ( aHipB.yzw - n * dot( n, aHipB.yzw ) ), u = cross( rot.xyz, p - at ) * rot.w;
	m -= aHipA.yzw * dot( u, m ) / max( 0.35, 1.0 + dot( u, aHipA.yzw ) );   // the bend stretches the skin: tilt the light with it
	return hipTurn( normalize( m ), rot.xyz, rot.w * aHipA.x );
}
#ifdef USE_SKINNING
mat4 hipTrunk( const in mat4 x, const in mat4 y, const in mat4 z, const in mat4 w ) {   // the bones that aren't legs; the legs' share goes to the pelvis
	vec4 k = skinWeight * ( 1.0 - mod( floor( aHipC.z / vec4( 1.0, 2.0, 4.0, 8.0 ) + 0.01 ), 2.0 ) );
	return k.x * x + k.y * y + k.z * z + k.w * w + ( 1.0 - k.x - k.y - k.z - k.w ) * getBoneMatrix( uHipBone );
}
#endif\n`;
const NORMAL_CODE = `
#ifdef USE_SKINNING
	float hipOn = aHipC.x * uHipOn; mat4 hipSkin; vec3 hipN = vec3( 0.0 );
	if ( hipOn > 0.0 ) {
	  hipSkin = bindMatrixInverse * hipTrunk( boneMatX, boneMatY, boneMatZ, boneMatW ) * bindMatrix; hipN = normalize( normal ); vec3 hn = vec3( 0.0 );
	  if ( aHipC.y > 0.0 ) hn += aHipC.y * hipTilt( uHipRot[ 0 ], uHipAt[ 0 ], position, hipN );
	  if ( aHipC.y < 1.0 ) hn += ( 1.0 - aHipC.y ) * hipTilt( uHipRot[ 1 ], uHipAt[ 1 ], position, hipN );
	  objectNormal += hipOn * ( normalize( mat3( hipSkin ) * hn ) - normalize( mat3( skinMatrix ) * hipN ) );
	}
#endif
`;
const MOVE_CODE = `
#ifdef USE_SKINNING
	if ( hipOn > 0.0 ) {
	  vec3 hp = vec3( 0.0 );
	  if ( aHipC.y > 0.0 ) hp += aHipC.y * hipPlace( uHipRot[ 0 ], uHipAt[ 0 ], hipRest, hipN );
	  if ( aHipC.y < 1.0 ) hp += ( 1.0 - aHipC.y ) * hipPlace( uHipRot[ 1 ], uHipAt[ 1 ], hipRest, hipN );
	  transformed += hipOn * ( ( hipSkin * vec4( hp, 1.0 ) ).xyz - ( bindMatrixInverse * skinned ).xyz );
	}
#endif
`;
const inChain = (fn, want) => { for (let f = fn, i = 0; f && i < 12; f = f.__prev, i++) if (f === want) return true; return false; };
function hook(m, U) {
  if (!m || m.__hipFn && inChain(m.onBeforeCompile, m.__hipFn)) return;
  const prev = m.onBeforeCompile, prevKey = m.customProgramCacheKey;
  const fn = function (sh, r) {
    prev?.call(this, sh, r); Object.assign(sh.uniforms, m.__hipU);
    const v = sh.vertexShader; if (v.includes('aHipA') || !v.includes('#include <skinbase_vertex>') || !v.includes('#include <skinnormal_vertex>') || !v.includes('#include <skinning_vertex>')) return;
    // the declarations go after the bones' own, which they use
    sh.vertexShader = v.replace('#include <skinning_pars_vertex>', '#include <skinning_pars_vertex>\n' + DECL).replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>' + NORMAL_CODE).replace('#include <skinning_vertex>', 'vec3 hipRest = transformed;\n#include <skinning_vertex>' + MOVE_CODE);
  };
  fn.__prev = prev; m.__hipFn = fn; m.__hipU = U; m.onBeforeCompile = fn;
  m.customProgramCacheKey = function () { return (prevKey ? prevKey.call(this) : '') + '|hip2'; }; m.needsUpdate = true;
}
const under = (b, top) => { for (let p = b; p; p = p.parent) if (p === top) return true; return false; };

// THREE: { Vector3, Matrix4, Quaternion, BufferAttribute }
export function makeHipShape(THREE) {
  const V = THREE.Vector3, M4 = THREE.Matrix4, Q = THREE.Quaternion;
  return class HipShape {
    constructor(vrm) {
      this.vrm = vrm; this.why = ''; this.packs = []; this.spaces = []; this.on = false; this.done = false; this.moved = 0; this.ms = 0;
      const raw = n => vrm.humanoid?.getRawBoneNode(n) || null, B = this.B = { hips: raw('hips'), l: raw('leftUpperLeg'), r: raw('rightUpperLeg'), lk: raw('leftLowerLeg'), rk: raw('rightLowerLeg') };
      if (Object.values(B).some(b => !b) || !under(B.l, B.hips) || !under(B.r, B.hips)) { this.why = 'no hip or leg bones'; return; }
      this._collect(); if (!this.packs.length) this.why = 'no skin around her hips';
    }
    get ok() { return this.packs.length > 0; }

    _collect() {   // quick: which meshes, and where her hip joints are in each one's own rest space, exactly as the artist bound it
      const { B, vrm } = this, byGeo = new Map(), arms = ['leftUpperArm', 'rightUpperArm', 'neck'].map(n => vrm.humanoid.getRawBoneNode(n)).filter(Boolean);
      const helper = new Map((vrm.helpers || []).map(x => [x.h, x.src]));   // helper bones that already follow the thigh halfway count as leg
      vrm.scene.traverse(o => {
        if (!o.isSkinnedMesh || !o.geometry?.attributes?.skinWeight || !o.geometry.attributes.normal) return;
        const sk = o.skeleton, at = b => sk.bones.indexOf(b), ih = at(B.hips), il = at(B.l), ir = at(B.r), ikl = at(B.lk), ikr = at(B.rk); if (Math.min(ih, il, ir, ikl, ikr) < 0) return;
        const key = o.geometry.attributes.position; if (byGeo.has(key)) { byGeo.get(key).by.push(o); return; }
        const bi = o.bindMatrix.clone().invert(), place = i => new V().setFromMatrixPosition(sk.boneInverses[i].clone().invert()).applyMatrix4(bi), pl = place(il), pr = place(ir), kl = place(ikl), kr = place(ikr);
        const L = (pl.distanceTo(kl) + pr.distanceTo(kr)) / 2; if (!(L > 1e-6)) return;
        let sp = this.spaces.find(s => s.ih === ih && s.pl.distanceTo(pl) + s.pr.distanceTo(pr) < 1e-3 * L && Math.abs(s.L - L) < 1e-3 * L);
        if (!sp) this.spaces.push(sp = { ih, pl, pr, L, sk, bind: o.bindMatrix.clone(), frame: -1, invH: new M4().multiplyMatrices(sk.boneInverses[ih], o.bindMatrix), legs: [[B.l, il], [B.r, ir]].map(([b, i]) => ({ b, inv: new M4().multiplyMatrices(sk.boneInverses[i], o.bindMatrix) })), U: { uHipRot: { value: new Float32Array([1, 0, 0, 0, 1, 0, 0, 0]) }, uHipAt: { value: new Float32Array([...pl.toArray(), ...pr.toArray()]) }, uHipOn: { value: 0 }, uHipBone: { value: ih } } });
        const O = pl.clone().add(pr).multiplyScalar(.5), S = pl.clone().sub(pr).normalize(), U = O.clone().sub(kl.add(kr).multiplyScalar(.5)); U.addScaledVector(S, -U.dot(S)).normalize();
        const kind = Uint8Array.from(sk.bones, b => !b ? 0 : under(b, B.l) ? 1 : under(b, B.r) ? 2 : helper.get(b) === B.l ? 1 : helper.get(b) === B.r ? 2 : arms.some(a => under(b, a)) ? 3 : under(b, B.hips) ? 4 : 0);
        byGeo.set(key, { by: [o], sp, O, S, U, F: S.clone().cross(U), L, kind, hx: clamp(pl.distanceTo(pr) / 2 / L, .08, .4) });
      });
      this.packs = [...byGeo.values()];
      // one material can only serve one rest space
      const of = new Map(); this.packs = this.packs.filter(k => k.by.every(o => [].concat(o.material).every(m => !m || (of.has(m) ? of.get(m) === k.sp : of.set(m, k.sp)))));
    }

    // Measuring, a few milliseconds at a time. True when it's done.
    work(budget = 3) {
      if (this.done || !this.ok) return true; const t0 = performance.now(), g = this._g || (this._g = this._measure()); let r;
      do r = g.next(); while (!r.done && performance.now() - t0 < budget);
      this.ms += performance.now() - t0; if (r.done) { this.done = true; this._g = null; if (!this.moved) this.why = 'no skin around her hips'; else this._show(); } return this.done;
    }
    * _measure() {
      const p = new V(), STEP = 256, fr = [], bk = [];
      // 1. how deep she is in front and behind, over all layers together, so clothes get the same numbers as the skin
      for (const k of this.packs) {
        const g = k.by[0].geometry, P = g.attributes.position, n = P.count, xyz = new Float32Array(n * 3), near = k.near = []; k.xyz = xyz;
        for (let i = 0; i < n; i++) {
          if (i % 1024 === 1023) yield; p.fromBufferAttribute(P, i).sub(k.O); const y = p.dot(k.U) / k.L; if (y > .6 || y < -.92) continue; const x = p.dot(k.S) / k.L, z = p.dot(k.F) / k.L; if (Math.abs(x) > .75 || Math.abs(z) > .8) continue;
          xyz[i * 3] = x; xyz[i * 3 + 1] = y; xyz[i * 3 + 2] = z; near.push(i); if (Math.abs(y) < .12 && Math.abs(x) < .42) (z > 0 ? fr : bk).push(Math.abs(z));
        }
      }
      const pct = (a, d) => a.length > 8 ? a.sort((q, r) => q - r)[Math.floor(a.length * .9)] : d, front = clamp(pct(fr, .24), .12, .45), back = clamp(pct(bk, .3), .14, .5); yield;
      // 2. the numbers
      const e = .012;
      for (const k of this.packs) {
        const g = k.by[0].geometry, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, n = SI.count, m = this.m = { hx: k.hx, front, back }, A = new Float32Array(n * 4), B = new Float32Array(n * 4), C = new Float32Array(n * 3), { S, U, F, L, kind, xyz } = k; let any = 0, c = 0;
        for (const i of k.near) {
          if (++c % STEP === 0) yield; let l = 0, r = 0, arm = 0, tot = 0, other = 0, bits = 0;
          for (let j = 0; j < 4; j++) { const w = SW.getComponent(i, j); if (!(w > 0)) continue; const t = kind[SI.getComponent(i, j)]; tot += w; if (t === 1) { l += w; bits |= 1 << j; } else if (t === 2) { r += w; bits |= 1 << j; } else if (t === 3) arm += w; else if (!t) other += w; }
          if (!(tot > 0) || arm > .1 * tot || other > .5 * tot) continue;
          const x = xyz[i * 3], y = xyz[i * 3 + 1], z = xyz[i * 3 + 2], mask = smooth(-.92, -.72, y) * smooth(.6, .42, y) * behind(x, y, z, m); if (!(mask > 0)) continue;
          const mid = smooth(-.05, .05, x), side = y > -.12 ? mid : mix(mid, l + r > 0 ? l / (l + r) : x > 0 ? 1 : 0, smooth(-.12, -.3, y)), w = follow(x, y, z, m), d = muscle(x, y, z, m);
          const wx = (follow(x + e, y, z, m) - w) / (e * L), wy = (follow(x, y + e, z, m) - w) / (e * L), wz = (follow(x, y, z + e, m) - w) / (e * L), a = i * 4;
          A[a] = w; A[a + 1] = wx * S.x + wy * U.x + wz * F.x; A[a + 2] = wx * S.y + wy * U.y + wz * F.y; A[a + 3] = wx * S.z + wy * U.z + wz * F.z;
          if (d > 1e-5) { const dx = (muscle(x + e, y, z, m) - d) / e, dy = (muscle(x, y + e, z, m) - d) / e, dz = (muscle(x, y, z + e, m) - d) / e; B[a] = d * L; B[a + 1] = dx * S.x + dy * U.x + dz * F.x; B[a + 2] = dx * S.y + dy * U.y + dz * F.y; B[a + 3] = dx * S.z + dy * U.z + dz * F.z; }
          C[i * 3] = mask; C[i * 3 + 1] = side; C[i * 3 + 2] = bits; any++;
        }
        k.near = k.xyz = null; k.any = any; this.moved += any; if (any) k.attr = { aHipA: new THREE.BufferAttribute(A, 4), aHipB: new THREE.BufferAttribute(B, 4), aHipC: new THREE.BufferAttribute(C, 3) }; yield;
      }
      this.packs = this.packs.filter(k => k.any);
    }
    // The shader is changed before she is first drawn, so nothing has to be compiled again later; without the numbers it does nothing
    prepare() {
      if (this.installed || !this.ok) return; this.installed = true; const me = this;
      for (const k of this.packs) for (const o of k.by) {
        for (const m of [].concat(o.material)) hook(m, k.sp.U); const before = o.onBeforeRender;
        o.onBeforeRender = function (...args) {
          if (me.on) for (const m of [].concat(o.material)) if (m && !(m.__hipFn && inChain(m.onBeforeCompile, m.__hipFn))) hook(m, k.sp.U);   // new clothes, or a hook taken off
          me._pose(k.sp, args[0]?.info?.render?.frame); before?.apply(this, args);
        };
      }
    }
    _show() { for (const k of this.packs) for (const o of k.by) for (const [n, a] of Object.entries(k.attr)) o.geometry.setAttribute(n, a); this._set(); }
    _set() { const v = this.on && this.done ? 1 : 0; for (const s of this.spaces) s.U.uHipOn.value = v; }
    enable(on) { this.on = !!on && this.ok; if (this.on) this.prepare(); this._set(); }
    // how her thighs are turned against her pelvis, once per picture
    _pose(sp, frame) {
      if (!this.on || !this.done || frame != null && sp.frame === frame) return; sp.frame = frame;
      const a = this._a || (this._a = new M4()), c = this._c || (this._c = new M4()), q = this._q || (this._q = new Q()), s = this._s || (this._s = new V()), p = this._p || (this._p = new V()), R = sp.U.uHipRot.value; c.copy(sp.invH).invert();
      for (let j = 0; j < 2; j++) {
        const { b, inv } = sp.legs[j]; a.copy(inv); for (let n = b; n && n !== this.B.hips; n = n.parent) a.premultiply(n.matrix);
        a.premultiply(c).decompose(p, q, s); const f = q.w < 0 ? -1 : 1, l = Math.hypot(q.x, q.y, q.z), o = j * 4;
        if (l < 1e-5) { R[o] = 1; R[o + 1] = R[o + 2] = R[o + 3] = 0; } else { R[o] = f * q.x / l; R[o + 1] = f * q.y / l; R[o + 2] = f * q.z / l; R[o + 3] = 2 * Math.atan2(l, f * q.w); }
      }
    }
  };
}
