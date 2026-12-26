// Shoulder Shape: natural shoulders when the arms go up, on any character, with nothing rigged per model. The sister of hipshape.js.
//
// Three things make a raised arm look wrong. (1) Ordinary skinning cuts the corner, so the shoulder caves in. (2) The arm's own
// twist lands completely in the shoulder and wrings it like a towel. (3) The collarbone stays down, where a real one lifts.
// Here (1) the skin travels on circles around the joint, each place by its share of the angle, (2) the twist is taken out of the
// movement and spread down the upper arm, none at the shoulder and all of it before the elbow, and (3) girdle() lifts the collarbone
// along, about a third of the way, as in a real body, while the arm keeps pointing where it pointed. The deltoid fills out on top, and
// (4) the lats open like wings: widest under the armpit, running out at the waist. That is the V of a trained back, seen from the front too.
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const soft = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * t * (t * (6 * t - 15) + 10); };
const mix = (a, b, t) => a + (b - a) * t, bell = (x, c, r) => { const t = (x - c) / r; return Math.exp(-t * t); };

// In upper arm lengths from the shoulder joint. x: out to her side, y: up, z: forward, t: along the arm. l: the artist's own share of the arm
export function follow(x, y, z, t, l) {
  const low = smooth(.02, -.2, y), top = soft(-.34, .34, x), pit = soft(-.17, .2, x);   // over the shoulder long and gentle, in the armpit shorter
  const far = smooth(-.1, -.36, y);   // the ribs below the armpit stay with the ribs
  return mix(top, pit, low) * (1 - far * (1 - smooth(.08, .7, l)));
}
export function muscle(x, y, z, t) { return .012 * bell(t, .26, .22) * smooth(-.16, .1, y + .55 * t) * smooth(-.12, .12, x) - .05 * smooth(-.08, -.26, y) * smooth(-.6, -.35, y) * bell(x, .1, .15) * smooth(-.05, .2, z); }   // in front the armpit's skin is pulled flat instead of hanging outside
export function lat(x, y, z) {   // thick under the armpit, thinner and thinner to the waist; on her side and back, never on the chest
  const down = clamp((y + 1.75) / 1.2, 0, 1), v = down * down * (3 - 2 * down) * (.35 + .65 * down) * (1 - smooth(-.42, -.08, y));
  return .17 * v * smooth(-.66, -.18, x) * smooth(.34, -.04, z);
}

const DECL = `attribute vec4 aArmA;\nattribute vec4 aArmB;\nattribute vec4 aArmC;\nuniform vec4 uArmSwing[ 2 ];\nuniform vec4 uArmAxis[ 2 ];\nuniform vec4 uArmAt[ 2 ];\nuniform float uArmOn;\nuniform vec2 uArmUp;\nuniform float uArmLat;\nuniform vec2 uArmBone[ 2 ];
vec3 armTurn( const in vec3 v, const in vec3 a, const in float g ) { float s = sin( g ), c = cos( g ); return v * c + cross( a, v ) * s + a * dot( a, v ) * ( 1.0 - c ); }
// xyz of axis: along the arm at rest, w: how far it is twisted. w of at: her upper arm's length
// up: how high the arm is, seen from her chest (0 to 1). lats: how much of the muscle here is lat
void armBend( const in vec4 sw, const in vec4 ax, const in vec4 at, const in float high, const in float lats, inout vec3 p, inout vec3 n ) {
	float up = high * mix( 1.0, uArmLat, lats ); vec3 m = n - up * ( aArmB.yzw - n * dot( n, aArmB.yzw ) ), r = p + n * aArmB.x * up - at.xyz;
	float x = clamp( ( dot( r, ax.xyz ) / at.w - 0.12 ) / 0.6, 0.0, 1.0 ), full = x * x * ( 3.0 - 2.0 * x ), tw = ax.w * full * aArmA.x;   // times the arm's share: the ribs beside the arm don't twist with it
	vec3 gt = ax.xyz * ( aArmA.x * 6.0 * x * ( 1.0 - x ) / ( 0.6 * at.w ) ) + aArmA.yzw * full, u = cross( ax.xyz, r ) * ax.w; m -= gt * dot( u, m ) / max( 0.3, 1.0 + dot( u, gt ) );
	r = armTurn( r, ax.xyz, tw ); m = armTurn( m, ax.xyz, tw ); vec3 gs = armTurn( aArmA.yzw, ax.xyz, tw );
	u = cross( sw.xyz, r ) * sw.w; m -= gs * dot( u, m ) / max( 0.3, 1.0 + dot( u, gs ) );
	p = at.xyz + armTurn( r, sw.xyz, sw.w * aArmA.x ); n = armTurn( normalize( m ), sw.xyz, sw.w * aArmA.x );
}
#ifdef USE_SKINNING
mat4 armTrunk( const in mat4 x, const in mat4 y, const in mat4 z, const in mat4 w, const in vec2 bone ) {   // arm and collarbone are taken out; their share goes to the collarbone above, to the chest below
	vec4 k = skinWeight * ( 1.0 - mod( floor( aArmC.z / vec4( 1.0, 2.0, 4.0, 8.0 ) + 0.01 ), 2.0 ) );
	return k.x * x + k.y * y + k.z * z + k.w * w + ( 1.0 - k.x - k.y - k.z - k.w ) * ( aArmC.w * getBoneMatrix( bone.x ) + ( 1.0 - aArmC.w ) * getBoneMatrix( bone.y ) );
}
#endif\n`;
const NORMAL_CODE = `
#ifdef USE_SKINNING
	float armOn = aArmC.x * uArmOn; mat4 armSkin; vec3 armP = position, armN = vec3( 0.0 );
	if ( armOn > 0.0 ) {
	  armN = normalize( normal ); vec3 n0 = armN;
	  if ( aArmC.y > 0.5 ) { armSkin = armTrunk( boneMatX, boneMatY, boneMatZ, boneMatW, uArmBone[ 0 ] ); armBend( uArmSwing[ 0 ], uArmAxis[ 0 ], uArmAt[ 0 ], uArmUp.x, ( 1.0 - aArmC.y ) / 0.4, armP, armN ); }
	  else { armSkin = armTrunk( boneMatX, boneMatY, boneMatZ, boneMatW, uArmBone[ 1 ] ); armBend( uArmSwing[ 1 ], uArmAxis[ 1 ], uArmAt[ 1 ], uArmUp.y, aArmC.y / 0.4, armP, armN ); }
	  armSkin = bindMatrixInverse * armSkin * bindMatrix;
	  objectNormal += armOn * ( normalize( mat3( armSkin ) * armN ) - normalize( mat3( skinMatrix ) * n0 ) );
	}
#endif
`;
const MOVE_CODE = `
#ifdef USE_SKINNING
	if ( armOn > 0.0 ) transformed += armOn * ( ( armSkin * vec4( armP + armRest - position, 1.0 ) ).xyz - ( bindMatrixInverse * skinned ).xyz );
#endif
`;
const inChain = (fn, want) => { for (let f = fn, i = 0; f && i < 12; f = f.__prev, i++) if (f === want) return true; return false; };
function hook(m, U) {
  if (!m || m.__armFn && inChain(m.onBeforeCompile, m.__armFn)) return;
  const prev = m.onBeforeCompile, prevKey = m.customProgramCacheKey;
  const fn = function (sh, r) {
    prev?.call(this, sh, r); Object.assign(sh.uniforms, m.__armU); const v = sh.vertexShader;
    if (v.includes('aArmA') || !v.includes('#include <skinnormal_vertex>') || !v.includes('#include <skinning_vertex>')) return;
    sh.vertexShader = v.replace('#include <skinning_pars_vertex>', '#include <skinning_pars_vertex>\n' + DECL).replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>' + NORMAL_CODE).replace('#include <skinning_vertex>', 'vec3 armRest = transformed;\n#include <skinning_vertex>' + MOVE_CODE);
  };
  fn.__prev = prev; m.__armFn = fn; m.__armU = U; m.onBeforeCompile = fn; m.customProgramCacheKey = function () { return (prevKey ? prevKey.call(this) : '') + '|arm1'; }; m.needsUpdate = true;
}
const under = (b, top) => { for (let p = b; p; p = p.parent) if (p === top) return true; return false; };

export function makeShoulderShape(THREE) {
  const V = THREE.Vector3, M4 = THREE.Matrix4, Q = THREE.Quaternion;
  // Lift the collarbones along with the arms. Works on the normalized bones, before they are copied to her skeleton
  const d = new V(), c = new Q(), w = new Q(), X = new V(1, 0, 0), Y = new V(0, 1, 0), Z = new V(0, 0, 1);
  function girdle(vrm, amount = 1, flip = vrm.meta?.metaVersion === '0' ? -1 : 1) {
    const n = b => vrm.humanoid.getNormalizedBoneNode(b);
    for (const [s, g] of [['left', 1], ['right', -1]]) {
      const S = n(s + 'Shoulder'), U = n(s + 'UpperArm'); if (!S || !U) continue;
      d.set(g * flip, 0, 0).applyQuaternion(U.quaternion).applyQuaternion(S.quaternion); const out = d.x * g * flip, up = d.y, fwd = d.z * flip;   // which way the arm points, seen from her chest
      const high = Math.acos(clamp(-up, -1, 1)), lift = amount * .5 * smooth(.45, 2.9, high), pro = amount * .3 * clamp(fwd, -.4, 1) * smooth(.3, 1.4, high) * (1 - .6 * smooth(1.7, 2.8, high));
      c.setFromAxisAngle(Z, g * flip * lift).premultiply(w.setFromAxisAngle(Y, -g * pro));
      U.quaternion.premultiply(w.copy(S.quaternion).invert().multiply(c.clone().invert()).multiply(S.quaternion)); S.quaternion.premultiply(c);
    }
  }
  return class ShoulderShape {
    static girdle = girdle;
    constructor(vrm) {
      this.vrm = vrm; this.packs = []; this.spaces = []; this.on = false; this.moved = 0; this.why = '';
      const raw = n => vrm.humanoid?.getRawBoneNode(n) || null; this.arms = ['left', 'right'].map(s => ({ arm: raw(s + 'UpperArm'), low: raw(s + 'LowerArm') })); this.hips = raw('hips');
      if (this.arms.some(a => !a.arm || !a.low)) { this.why = 'no arm bones'; return; } this._fit(); if (!this.moved) this.why = 'no skin around her shoulders';
    }
    get ok() { return this.moved > 0; }
    _fit() {
      const meshes = []; this.vrm.scene.traverse(o => { if (o.isSkinnedMesh && o.geometry?.attributes?.skinWeight && o.geometry.attributes.normal) meshes.push(o); }); const seen = new Map();
      const legs = ['leftUpperLeg', 'rightUpperLeg'].map(n => this.vrm.humanoid.getRawBoneNode(n)), head = this.vrm.humanoid.getRawBoneNode('head');
      for (const o of meshes) {
        const sk = o.skeleton, at = b => sk.bones.indexOf(b), ids = this.arms.map(a => [at(a.arm), at(a.low)]); if (ids.flat().some(i => i < 0)) continue;
        const g = o.geometry, key = g.attributes.position; if (seen.has(key)) { seen.get(key).by.push(o); continue; }
        const bi = o.bindMatrix.clone().invert(), place = i => new V().setFromMatrixPosition(sk.boneInverses[i].clone().invert()).applyMatrix4(bi);
        const J = ids.map(i => place(i[0])), E = ids.map(i => place(i[1])), L = J.map((j, i) => j.distanceTo(E[i])), side = J[0].clone().sub(J[1]).normalize(), hip = at(this.hips) >= 0 ? place(at(this.hips)) : null; if (!hip) continue;
        const U = J[0].clone().add(J[1]).multiplyScalar(.5).sub(hip); U.addScaledVector(side, -U.dot(side)).normalize(); const F = side.clone().cross(U), A = J.map((j, i) => E[i].clone().sub(j).normalize());
        // the bone the arm hangs from (collarbone, or the chest), for skin that has only arm in it
        const par = this.arms.map(a => { let b = a.arm.parent; while (b && at(b) < 0) b = b.parent; return b ? at(b) : -1; }); if (par.some(i => i < 0)) continue;
        // and what the collarbone hangs from. No collarbone: both are the chest
        const chest = this.arms.map((a, j) => { const S = this.vrm.humanoid.getRawBoneNode(j ? 'rightShoulder' : 'leftShoulder'); if (!S || !under(a.arm, S)) return par[j]; let b = S.parent; while (b && at(b) < 0) b = b.parent; return b ? at(b) : par[j]; });
        const clav = this.arms.map((a, j) => chest[j] !== par[j] ? this.vrm.humanoid.getRawBoneNode(j ? 'rightShoulder' : 'leftShoulder') : null);
        const kind = Uint8Array.from(sk.bones, b => !b ? 9 : under(b, this.arms[0].arm) ? 1 : under(b, this.arms[1].arm) ? 2 : clav[0] && under(b, clav[0]) ? 3 : clav[1] && under(b, clav[1]) ? 4 : under(b, head) || legs.some(l => under(b, l)) ? 9 : 0);
        const P = g.attributes.position, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, n = P.count, a1 = new Float32Array(n * 4), b1 = new Float32Array(n * 4), c1 = new Float32Array(n * 4), p = new V(), e = .012; let any = 0;
        const low = new Set(ids.map(i => i[1])), lowKind = Uint8Array.from(sk.bones, b => b && this.arms.some(a => under(b, a.low)) ? 1 : 0);
        for (let i = 0; i < n; i++) {
          p.fromBufferAttribute(P, i); const k = p.clone().sub(J[0]).dot(side) + p.clone().sub(J[1]).dot(side) > 0 ? 0 : 1, sg = k ? -1 : 1; p.sub(J[k]); const l = L[k], x = sg * p.dot(side) / l, y = p.dot(U) / l, z = p.dot(F) / l, t = p.dot(A[k]) / l; if (x < -.8 || x > 1.2 || y > 1.1 || y < -1.95) continue;
          let arm = 0, cl = 0, tot = 0, bad = 0, bits = 0; for (let j = 0; j < 4; j++) { const w = SW.getComponent(i, j); if (!(w > 0)) continue; const b = SI.getComponent(i, j); tot += w; if (kind[b] === k + 1) { arm += w; bits |= 1 << j; } else if (kind[b] === k + 3) { cl += w; bits |= 1 << j; } else if (kind[b]) bad += w; } if (!tot || bad > .3 * tot) continue; arm /= tot; if (t > 1.05 && arm > .5) continue;
          const mask = mix(smooth(-.55, -.36, x), 1, smooth(-.3, -.5, y)) * (1 - smooth(.72, .9, t) * smooth(.3, .7, arm)) * (arm + cl > 0 ? 1 : smooth(-1.95, -1.8, y)) * smooth(.55, .35, y - Math.max(0, x)); if (!(mask > 0)) continue;
          const f = (x, y, z, t) => follow(x, y, z, t, arm), w = f(x, y, z, t), own = 1 - smooth(.12, .6, arm), la = lat(x, y, z) * own, d = muscle(x, y, z, t) + la, sum = (x, y, z, t) => muscle(x, y, z, t) + lat(x, y, z) * own, q = i * 4, ax = [side, U, F], tt = a => (a === 0 ? A[k].dot(side) * sg : A[k].dot(ax[a]));
          a1[q] = w; b1[q] = d * l;
          for (let a = 0; a < 3; a++) { const dx = a === 0 ? e : 0, dy = a === 1 ? e : 0, dz = a === 2 ? e : 0, dt = e * tt(a), s = a === 0 ? sg : 1, gw = s * (f(x + dx, y + dy, z + dz, t + dt) - w) / (e * l), gm = s * (sum(x + dx, y + dy, z + dz, t + dt) - d) / e, v = ax[a]; a1[q + 1] += gw * v.x; a1[q + 2] += gw * v.y; a1[q + 3] += gw * v.z; b1[q + 1] += gm * v.x; b1[q + 2] += gm * v.y; b1[q + 3] += gm * v.z; }
          c1[q] = mask; { const s = .4 * clamp(la / (Math.abs(d - la) + la + 1e-6), 0, 1); c1[q + 1] = k ? s : 1 - s; } c1[q + 2] = bits; c1[q + 3] = Math.max(smooth(-.7, -.15, y), w); any++;
        }
        if (!any) continue; this.moved += any;
        const S = { sk, bind: o.bindMatrix.clone(), ids, par, chest, A, up: U.clone(), U: { uArmUp: { value: new Float32Array(2) }, uArmLat: { value: 1 }, uArmSwing: { value: new Float32Array([1, 0, 0, 0, 1, 0, 0, 0]) }, uArmAxis: { value: new Float32Array([...A[0].toArray(), 0, ...A[1].toArray(), 0]) }, uArmAt: { value: new Float32Array([...J[0].toArray(), L[0], ...J[1].toArray(), L[1]]) }, uArmOn: { value: 0 }, uArmBone: { value: new Float32Array(par.flatMap((x, j) => [x, chest[j]])) } } };
        const k = { by: [o], S, attr: { aArmA: [a1, 4], aArmB: [b1, 4], aArmC: [c1, 4] } }; seen.set(key, k); this.packs.push(k);
      }
    }
    enable(on) {
      this.on = !!on && this.ok;
      if (this.on && !this.installed) { this.installed = true; for (const k of this.packs) for (const o of k.by) { for (const [n, [a, s]] of Object.entries(k.attr)) o.geometry.setAttribute(n, new THREE.BufferAttribute(a, s)); for (const m of [].concat(o.material)) hook(m, k.S.U); } }
      for (const k of this.packs) k.S.U.uArmOn.value = this.on ? 1 : 0;
    }
    setLats(v) { for (const k of this.packs) k.S.U.uArmLat.value = v; }
    update() {   // after her pose is set, world matrices up to date
      const m = new M4(), b = new M4(), q = new Q(), tw = new Q(), s = new V(), p = new V();
      for (const { S } of this.packs) for (let j = 0; j < 2; j++) {
        const world = i => new M4().multiplyMatrices(S.sk.bones[i].matrixWorld, S.sk.boneInverses[i]).multiply(S.bind); m.copy(b.copy(world(S.chest[j])).invert()).multiply(world(S.ids[j][0])).decompose(p, q, s); S.U.uArmUp.value[j] = smooth(.9, 2.5, Math.acos(clamp(-p.copy(S.A[j]).applyQuaternion(q).dot(S.up), -1, 1)));
        m.copy(b.copy(world(S.par[j])).invert()).multiply(world(S.ids[j][0])).decompose(p, q, s); if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w);
        const A = S.A[j], a = q.x * A.x + q.y * A.y + q.z * A.z, l = Math.hypot(a, q.w) || 1; tw.set(A.x * a / l, A.y * a / l, A.z * a / l, q.w / l); let g = 2 * Math.atan2(a, q.w); q.multiply(tw.invert());
        if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w); const h = Math.hypot(q.x, q.y, q.z), W = S.U.uArmSwing.value, o = j * 4; if (h < 1e-5) { W[o] = 1; W[o + 1] = W[o + 2] = W[o + 3] = 0; } else { W[o] = q.x / h; W[o + 1] = q.y / h; W[o + 2] = q.z / h; W[o + 3] = 2 * Math.atan2(h, q.w); } S.U.uArmAxis.value[o + 3] = g;
      }
    }
  };
}
