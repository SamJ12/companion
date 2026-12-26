// Scan Shoulder: shoulders that move like those of real people, on any character.
//
// Nothing in here is shaped by hand. The bones, the skin weights and the corrections are those of Meta's Momentum Human Rig (MHR,
// Apache 2.0), whose corrections were learned from 26,000 body scans. This file only carries them over to another character:
//   1. fit      MHR's upper body is put into the pose the character was built in, on the character's own joints and size.
//   2. transfer every point of her skin and clothes takes over weights and corrections from the nearest place on it that faces the
//               same way, then both are smoothed along her mesh (the usual way skin weights are transferred).
//   3. pose     MHR's own chain: collarbone, upper arm, and five twist bones that hand the arm's twist down step by step.
//               The collarbone follows the arm by the known rhythm of the shoulder (about a third of the lift).
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, D = Math.PI / 180;
const under = (b, top) => { for (let p = b; p; p = p.parent) if (p === top) return true; return false; };
const bytes = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < u.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); };

export function makeScanShoulder(T, json) {
  const V = T.Vector3, Q = T.Quaternion, M4 = T.Matrix4, q4 = a => new Q(...a), v3 = a => new V(...a), N = json.n, K = json.k, NB = 8; let links = null;
  const R = { pos: bytes(json.pos, Float32Array), nor: bytes(json.nor, Int8Array), w: bytes(json.w, Uint8Array), shapes: bytes(json.shapes, Int16Array), A: bytes(json.A, Float32Array), C: bytes(json.C, Float32Array), chest: q4(json.chest), preClav: q4(json.preClav), preArm: q4(json.preArm), GT: q4(json.GT), clav: v3(json.clav), arm: v3(json.arm), elbow: v3(json.elbow), hip: v3(json.hip), spine3: v3(json.spine3) };
  const X = new V(1, 0, 0), eul = (x, y, z) => new Q().setFromEuler(new T.Euler(x, y, z, 'ZYX')), GC0 = R.chest.clone().multiply(R.preClav), GA0 = GC0.clone().multiply(R.preArm), dir0 = R.elbow.clone().sub(R.arm).normalize(), Lm = R.arm.distanceTo(R.elbow);

  // d: which way the (left) arm points. The collarbone's two angles
  function rhythm(d) { const h = Math.acos(clamp(-d.y, -1, 1)) / D; return [clamp((h - 30) / 4, 0, 28) * D, clamp(d.z, -.3, 1) * clamp((h - 20) / 70, 0, 1) * 15 * D * (h < 120 ? 1 : Math.max(0, (180 - h) / 60))]; }
  // G: how the upper arm is turned, in MHR's frame (looking to +z, up +y)
  const feat = new Float32Array(42), coef = new Float32Array(K);
  function solve(G, cr, cz) {
    const Gc = GC0.clone().multiply(eul(0, cr, cz)), e = new T.Euler().setFromQuaternion(Gc.clone().multiply(R.preArm).invert().multiply(G), 'ZYX'), tw = e.x, rot = [Gc.clone().multiply(GC0.clone().invert())];
    for (let k = 0; k < 5; k++) rot.push(G.clone().multiply(eul(-(1 - .25 * k) * tw, 0, 0)).multiply(GA0.clone().invert()));
    rot.push(G.clone().multiply(GA0.clone().invert()));   // 0 collarbone, 1-5 twist bones, 6 forearm (as if the elbow were straight)
    // the small network of MHR: two columns of every joint's turn, one layer, and out come the strengths of the shapes
    const es = [[0, cr, cz], [tw, e.y, e.z]]; for (let k = 0; k < 5; k++) es.push([-(1 - .25 * k) * tw, 0, 0]);
    es.forEach(([x, y, z], j) => { const m = new M4().makeRotationFromQuaternion(eul(x, y, z)).elements, o = j * 6; feat[o] = m[0] - 1; feat[o + 1] = m[1]; feat[o + 2] = m[2]; feat[o + 3] = m[4]; feat[o + 4] = m[5] - 1; feat[o + 5] = m[6]; });
    coef.fill(0); for (let n = 0; n < json.neurons; n++) { let a = 0; for (let j = 0; j < 42; j++) a += R.A[n * 42 + j] * feat[j]; if (a > 0) for (let k = 0; k < K; k++) coef[k] += a * R.C[n * K + k]; }
    return { rot, coef: Float32Array.from(coef), Gc };
  }
  // the seven bones as matrices, from MHR's zero pose to this one, on joints c (collarbone), j0 (shoulder) and an upper arm of length L
  function bones(s, c, j0, L) {
    const J = j0.clone().sub(c).applyQuaternion(s.rot[0]).add(c), out = [], mk = (q, from, to) => { const m = new M4().makeRotationFromQuaternion(q), t = to.clone().sub(from.clone().applyQuaternion(q)); return m.setPosition(t); }, dir = dir0.clone().applyQuaternion(s.rot[6]);
    out.push(mk(s.rot[0], c, c)); for (let k = 0; k < 6; k++) { const f = Math.min(1, k / 4) * L; out.push(mk(s.rot[k + 1], j0.clone().addScaledVector(dir0, f), J.clone().addScaledVector(dir, f))); }
    return out.map(m => m.elements.slice());
  }
  const blend = (W, o, B, out) => { out.fill(0); const w0 = W[o]; out[0] = out[4] = out[8] = w0; for (let b = 0; b < 7; b++) { const w = W[o + b + 1]; if (!w) continue; const e = B[b]; out[0] += w * e[0]; out[1] += w * e[4]; out[2] += w * e[8]; out[9] += w * e[12]; out[3] += w * e[1]; out[4] += w * e[5]; out[5] += w * e[9]; out[10] += w * e[13]; out[6] += w * e[2]; out[7] += w * e[6]; out[8] += w * e[10]; out[11] += w * e[14]; } return out; };

  // lift her collarbones with the arms. On the normalized bones (facing +z), before they are copied to her skeleton
  function girdle(vrm) {
    for (const [s, g] of [['left', 1], ['right', -1]]) {
      const S = vrm.humanoid.getNormalizedBoneNode(s + 'Shoulder'), U = vrm.humanoid.getNormalizedBoneNode(s + 'UpperArm'); if (!S || !U) continue;
      const d = new V(g, 0, 0).applyQuaternion(U.quaternion).applyQuaternion(S.quaternion); d.x *= g; const [cr, cz] = rhythm(d), c = GC0.clone().multiply(eul(0, cr, cz)).multiply(GC0.clone().invert()); if (g < 0) { c.y *= -1; c.z *= -1; }
      const was = S.quaternion.clone(); S.quaternion.premultiply(c); U.quaternion.premultiply(was).premultiply(S.quaternion.clone().invert());
    }
  }

  return class ScanShoulder {
    static girdle = girdle;
    constructor(vrm) {
      this.vrm = vrm; this.parts = []; this.moved = 0; this.why = ''; const raw = n => vrm.humanoid?.getRawBoneNode(n) || null, t0 = performance.now();
      this.B = { arms: ['left', 'right'].map(s => ({ arm: raw(s + 'UpperArm'), low: raw(s + 'LowerArm'), clav: raw(s + 'Shoulder') })), hips: raw('hips'), head: raw('head'), legs: [raw('leftUpperLeg'), raw('rightUpperLeg')] };
      if (this.B.arms.some(a => !a.arm || !a.low)) { this.why = 'no arm bones'; return; }
      vrm.scene.traverse(o => { if (o.isSkinnedMesh && o.geometry?.attributes?.skinWeight) this._mesh(o); }); this._fit(); if (!this.moved) this.why = 'no skin around her shoulders'; this.ms = performance.now() - t0;
    }
    get ok() { return this.moved > 0; }
    // her own frame at rest: MHR looks to +z with +y up, she may not
    _mesh(o) {
      const { B } = this, sk = o.skeleton, at = b => b ? sk.bones.indexOf(b) : -1, bi = o.bindMatrix.clone().invert(), place = i => new V().setFromMatrixPosition(sk.boneInverses[i].clone().invert()).applyMatrix4(bi), g = o.geometry, P = g.attributes.position, n = P.count;
      const part = { o, n, sides: [], src: null }; this.parts.push(part); if (B.arms.some(a => at(a.arm) < 0 || at(a.low) < 0) || at(B.hips) < 0) return;
      const J = B.arms.map(a => place(at(a.arm))), E = B.arms.map(a => place(at(a.low))), hip = place(at(B.hips)), mid = J[0].clone().add(J[1]).multiplyScalar(.5), side = J[0].clone().sub(J[1]).normalize(), up = mid.clone().sub(hip); up.addScaledVector(side, -up.dot(side)).normalize(); const fwd = side.clone().cross(up);
      const F = new M4().makeBasis(side, up, fwd).setPosition(mid), Fi = F.clone().invert(); part.F = F; part.Fi = Fi;   // F: from "facing +z, middle between the shoulders" to her mesh
      const kind = Uint8Array.from(sk.bones, b => !b ? 9 : B.head && under(b, B.head) ? 8 : under(b, B.arms[0].arm) ? 1 : under(b, B.arms[1].arm) ? 2 : B.arms[0].clav && under(b, B.arms[0].clav) ? 3 : B.arms[1].clav && under(b, B.arms[1].clav) ? 3 : 0);
      let ch = B.arms[0].clav && B.arms[0].clav !== B.arms[0].arm ? B.arms[0].clav.parent : B.arms[0].arm.parent; while (ch && at(ch) < 0) ch = ch.parent; if (!ch) return; part.chest = at(ch); part.kind = kind;
      const p = new V(), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), NN = g.attributes.normal, nm = new T.Matrix3().getNormalMatrix(Fi), SI = g.attributes.skinIndex, SW = g.attributes.skinWeight;
      for (let i = 0; i < n; i++) { p.fromBufferAttribute(P, i).applyMatrix4(Fi).toArray(pos, i * 3); if (NN) p.fromBufferAttribute(NN, i).applyMatrix3(nm).normalize().toArray(nor, i * 3); }
      part.top = new Float32Array(n); const share = [new Float32Array(n), new Float32Array(n)]; for (let i = 0; i < n; i++) { let t = 0; for (let j = 0; j < 4; j++) { const w = SW.getComponent(i, j), k = kind[SI.getComponent(i, j)]; t += w; if (k === 8) part.top[i] += w; if (k === 1 || k === 2) share[k - 1][i] += w; } share[0][i] /= t || 1; share[1][i] /= t || 1; }
      part.pos = pos; part.nor = nor; part.share = share; part.joints = [0, 1].map(s => ({ J: J[s].clone().applyMatrix4(Fi), E: E[s].clone().applyMatrix4(Fi), C: B.arms[s].clav && at(B.arms[s].clav) >= 0 ? place(at(B.arms[s].clav)).applyMatrix4(Fi) : null, hip: hip.clone().applyMatrix4(Fi), arm: at(B.arms[s].arm) }));
    }
    _fit() {   // the fit is made once per side, on everything she consists of; then every piece takes over from it
      const parts = this.parts.filter(p => p.joints && p.top.reduce((a, b) => a + b, 0) < .7 * p.n); if (!parts.length) return; const main = parts[0]; this.fits = [0, 1].map(s => this._lay(parts, main, s));
      for (const part of parts) { const near = weld(part.pos, part.o.geometry.index, part.n); part.mask = new Float32Array(part.n).fill(-1); for (const s of [0, 1]) this._side(part, s, part.joints[s], part.pos, part.nor, part.share[s], near, this.fits[s]); this.moved += part.sides.reduce((a, s) => a + s.ids.length, 0); }
    }
    // MHR in the pose she was built in, laid onto her. Rigs often have the shoulder joint a few centimetres off, and an arm that turns
    // around the wrong point can't look right: so the joint is taken from where the surface says it is, and the fit is made again from there.
    _lay(parts, main, s) {
      const H = main.joints[s], g = s ? -1 : 1, fl = v => v.clone().setX(v.x * g), J0 = fl(H.J), E = fl(H.E), hip = fl(H.hip), W = new Float32Array(N * NB), m = new Float32Array(12), q = new V(); for (let i = 0; i < N; i++) { let t = 0; for (let b = 0; b < NB; b++) t += R.w[i * NB + b]; for (let b = 0; b < NB; b++) W[i * NB + b] = R.w[i * NB + b] / (t || 1); }
      const n = parts.reduce((a, p) => a + p.n, 0), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), top = new Float32Array(n); { let o = 0; for (const p of parts) { pos.set(p.pos, o * 3); nor.set(p.nor, o * 3); top.set(p.top, o); o += p.n; } }
      let J = J0, L = J.distanceTo(E), S = new V(1, 1, 1).multiplyScalar(L / Lm), C = R.clav.clone().sub(R.arm).multiply(S).add(J), out; const log = [];
      for (let round = 0; round < 3; round++) {
        L = J.distanceTo(E); const d = E.clone().sub(J).normalize(), sc = L / Lm, GB = new Q().setFromUnitVectors(X, d).multiply(R.GT), sB = solve(GB, 0, 0), mB = bones(sB, R.clav, R.arm, Lm), MP = new Float32Array(N * 3), MN = new Float32Array(N * 3);
        for (let i = 0; i < N; i++) {
          let x = R.pos[i * 3], y = R.pos[i * 3 + 1], z = R.pos[i * 3 + 2]; for (let k = 0; k < K; k++) { const c = sB.coef[k] / 32767; if (c) { x += c * R.shapes[(k * N + i) * 3]; y += c * R.shapes[(k * N + i) * 3 + 1]; z += c * R.shapes[(k * N + i) * 3 + 2]; } }
          blend(W, i * NB, mB, m); MP[i * 3] = J.x + (m[0] * x + m[1] * y + m[2] * z + m[9] - R.arm.x) * S.x; MP[i * 3 + 1] = J.y + (m[3] * x + m[4] * y + m[5] * z + m[10] - R.arm.y) * S.y; MP[i * 3 + 2] = J.z + (m[6] * x + m[7] * y + m[8] * z + m[11] - R.arm.z) * S.z;
          const a = R.nor[i * 3], b = R.nor[i * 3 + 1], c = R.nor[i * 3 + 2]; q.set(m[0] * a + m[1] * b + m[2] * c, m[3] * a + m[4] * b + m[5] * c, m[6] * a + m[7] * b + m[8] * c).normalize().toArray(MN, i * 3);
        }
        const near = i => Math.hypot(R.pos[i * 3] - R.arm.x, R.pos[i * 3 + 1] - R.arm.y, R.pos[i * 3 + 2] - R.arm.z) < .1, f = register(MP, MN, pos, nor, g, n, sc, i => { const x = pos[i * 3] * g, y = pos[i * 3 + 1]; return x > -.2 * sc && y > hip.y - .05 && y < J0.y + .3 * sc && top[i] < .3; }, J, near);
        out = { g, J, E, hip, L, d, C, sc, GB, sB, hB: bones(sB, C, J, L), W, MP, MN, off: f.off, J0 }; log.push([J.x, J.y, J.z, S.x, S.y, S.z, ...f.off]);
        if (round < 2) { J = f.joint; S = S.clone().multiply(f.scale); C = R.clav.clone().sub(R.arm).multiply(S).add(J); }
      }
      out.log = log; return out;
    }
    _side(part, s, H, pos, nor, share, near, fit) {
      const { g, J, hip, L, d, C, sc, GB, sB, hB, W, MP, MN } = fit, m = new Float32Array(12), q = new V();
      // 2. the four nearest places that face the same way
      const cell = .05 * sc * 1.2, grid = new Map(), key = (x, y, z) => (x + 512) + 1024 * ((y + 512) + 1024 * (z + 512)); for (let i = 0; i < N; i++) { const k = key(Math.floor(MP[i * 3] / cell), Math.floor(MP[i * 3 + 1] / cell), Math.floor(MP[i * 3 + 2] / cell)); (grid.get(k) || grid.set(k, []).get(k)).push(i); }
      const ids = [], bI = [], bW = [], pen = (.09 * sc) ** 2; 
      for (let i = 0; i < part.n; i++) {
        const x = pos[i * 3] * g, y = pos[i * 3 + 1], z = pos[i * 3 + 2], t = (x - J.x) * d.x + (y - J.y) * d.y + (z - J.z) * d.z; if (x < -.17 * sc || y < hip.y || (t > 1.02 * L && share[i] > .5) || y - J.y > 1.1 * L) continue;
        const nx = nor[i * 3] * g, ny = nor[i * 3 + 1], nz = nor[i * 3 + 2], cx = Math.floor(x / cell), cy = Math.floor(y / cell), cz = Math.floor(z / cell); let best = [];
        for (let r = 1; r <= 3 && best.length < 4; r++) { best = []; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) for (const j of grid.get(key(cx + a, cy + b, cz + c)) || []) { const dd = (MP[j * 3] - x) ** 2 + (MP[j * 3 + 1] - y) ** 2 + (MP[j * 3 + 2] - z) ** 2 + pen * (1 - nx * MN[j * 3] - ny * MN[j * 3 + 1] - nz * MN[j * 3 + 2]) ** 2; if (best.length < 4) { best.push([dd, j]); best.sort((p, q) => p[0] - q[0]); } else if (dd < best[3][0]) { best[3] = [dd, j]; best.sort((p, q) => p[0] - q[0]); } } }
        if (best.length < 4) continue; ids.push(i); let sum = 0; const ww = best.map(b => { const w = 1 / (b[0] + 1e-8); sum += w; return w; }); for (let k = 0; k < 4; k++) { bI.push(best[k][1]); bW.push(ww[k] / sum); }
      }
      const n = ids.length, w = new Float32Array(n * NB), c = new Float32Array(n * K * 3); if (!n) return;
      for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const j = bI[i * 4 + k], a = bW[i * 4 + k]; for (let b = 0; b < NB; b++) w[i * NB + b] += a * W[j * NB + b]; for (let e = 0; e < K; e++) for (let x = 0; x < 3; x++) c[(i * K + e) * 3 + x] += a * R.shapes[(e * N + j) * 3 + x] / 32767 * sc; }
      const loc = new Int32Array(part.n).fill(-1); ids.forEach((v, i) => { loc[v] = i; }); relax(w, NB, ids, loc, near, 14); relax(c, K * 3, ids, loc, near, 14);
      // from the middle of the upper arm on her own skinning takes over, and on her head
      for (let i = 0; i < n; i++) { const v = ids[i], x = pos[v * 3] * g, y = pos[v * 3 + 1], z = pos[v * 3 + 2], t = ((x - J.x) * d.x + (y - J.y) * d.y + (z - J.z) * d.z) / L; { const a = (1 - smooth(.62, .92, t) * smooth(.3, .7, share[v])) * (1 - smooth(.1, .6, part.top[v])); part.mask[v] = part.mask[v] < 0 ? a : Math.min(part.mask[v], a); } }
      // 3. her rest shape, taken back to MHR's zero pose
      const u = new Float32Array(n * 3), m3 = new T.Matrix3(); for (let i = 0; i < n; i++) {
        const v = ids[i]; blend(w, i * NB, hB, m); q.set(pos[v * 3] * g - m[9], pos[v * 3 + 1] - m[10], pos[v * 3 + 2] - m[11]); m3.set(m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8]).invert(); q.applyMatrix3(m3); for (let e = 0; e < K; e++) { const a = sB.coef[e]; if (a) { q.x -= a * c[(i * K + e) * 3]; q.y -= a * c[(i * K + e) * 3 + 1]; q.z -= a * c[(i * K + e) * 3 + 2]; } } q.toArray(u, i * 3);
      }
      part.sides.push({ off: fit.off, log: fit.log, J0: fit.J0, s, g, ids, w, c, u, C, J, L, d, GB, arm: H.arm });
    }
    // Everything as plain points in the world: ordinary skinning, with the shoulders from the scans on top
    build() { this.parts = this.parts.filter(p => p.sides.length); for (const p of this.parts) { const g = p.o.geometry.clone(); for (const k of ['skinIndex', 'skinWeight', 'position', 'normal']) g.deleteAttribute(k); g.morphAttributes = {}; g.setAttribute('position', new T.BufferAttribute(p.out = new Float32Array(p.n * 3), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(p.n * 3), 3)); p.twin = new T.Mesh(g, p.o.material); p.twin.frustumCulled = false; p.twin.matrixAutoUpdate = false; p.same = weld(p.pos || read(p), p.o.geometry.index, p.n).same; } return this.parts.map(p => p.twin); }
    update() {
      const m = new Float32Array(12), a4 = new M4(), v = new V();
      for (const p of this.parts) {
        const { o, n, out } = p, sk = o.skeleton, SI = o.geometry.attributes.skinIndex, SW = o.geometry.attributes.skinWeight, P = o.geometry.attributes.position, nb = sk.bones.length, BM = new Float64Array(nb * 12), add = new Float32Array(n * 3);
        for (let b = 0; b < nb; b++) { if (!sk.bones[b]) continue; const e = a4.multiplyMatrices(sk.bones[b].matrixWorld, sk.boneInverses[b]).multiply(o.bindMatrix).elements; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) BM[b * 12 + r * 4 + c] = e[c * 4 + r]; }
        const shift = [null, null]; for (const S of p.sides) {   // how her arm is turned against her chest, in MHR's frame
          const W = i => new M4().multiplyMatrices(sk.bones[i].matrixWorld, sk.boneInverses[i]).multiply(o.bindMatrix).multiply(p.F), rel = W(p.chest).invert().multiply(W(S.arm)), q = new Q(); rel.decompose(new V(), q, new V()); if (S.g < 0) { q.y *= -1; q.z *= -1; }
          const G = q.multiply(S.GB), dir = dir0.clone().applyQuaternion(G.clone().multiply(GA0.clone().invert())), [cr, cz] = rhythm(dir), s = solve(G, cr, cz), B = bones(s, S.C, S.J, S.L), at = new V(...[12, 13, 14].map(e => 0)).copy(S.J).sub(S.C).applyQuaternion(s.rot[0]).add(S.C), { ids, w, c, u, g } = S; { // where the corrected joint should be now, and where her own arm bone carries it: the whole arm moves by the difference
            const e = a4.copy(W(p.chest)).multiply(new M4()).elements, want = new V(at.x * g, at.y, at.z).applyMatrix4(W(p.chest)), has = new V(S.J.x * g, S.J.y, S.J.z).applyMatrix4(W(S.arm)); shift[S.s] = want.sub(has); }
          const big = []; for (let e = 0; e < K; e++) if (Math.abs(s.coef[e]) > 2e-4) big.push(e);
          for (let i = 0; i < ids.length; i++) {
            let x = u[i * 3], y = u[i * 3 + 1], z = u[i * 3 + 2]; const f = i * K * 3; for (const e of big) { const a = s.coef[e]; x += a * c[f + e * 3]; y += a * c[f + e * 3 + 1]; z += a * c[f + e * 3 + 2]; }
            blend(w, i * NB, B, m); const k = ids[i] * 3; add[k] += g * (m[0] * x + m[1] * y + m[2] * z + m[9]) - p.pos[k]; add[k + 1] += m[3] * x + m[4] * y + m[5] * z + m[10] - p.pos[k + 1]; add[k + 2] += m[6] * x + m[7] * y + m[8] * z + m[11] - p.pos[k + 2];
          }
        }
        for (let b = 0; b < nb; b++) { const h = p.kind && (p.kind[b] === 1 || p.kind[b] === 2) && shift[p.kind[b] - 1]; if (h) { BM[b * 12 + 3] += h.x; BM[b * 12 + 7] += h.y; BM[b * 12 + 11] += h.z; } }
        for (let i = 0; i < n; i++) {
          const px = P.getX(i), py = P.getY(i), pz = P.getZ(i); let x = 0, y = 0, z = 0, X = 0, Y = 0, Z = 0, t = 0, f = 0; const k = p.sides.length && p.mask ? Math.max(0, p.mask[i]) : 0; let qx = px, qy = py, qz = pz; if (k > 0) { v.set(p.pos[i * 3] + add[i * 3], p.pos[i * 3 + 1] + add[i * 3 + 1], p.pos[i * 3 + 2] + add[i * 3 + 2]).applyMatrix4(p.F); qx = v.x; qy = v.y; qz = v.z; }
          for (let j = 0; j < 4; j++) { const w = SW.getComponent(i, j); if (!(w > 0)) continue; const b = SI.getComponent(i, j), o = b * 12; t += w; x += w * (BM[o] * px + BM[o + 1] * py + BM[o + 2] * pz + BM[o + 3]); y += w * (BM[o + 4] * px + BM[o + 5] * py + BM[o + 6] * pz + BM[o + 7]); z += w * (BM[o + 8] * px + BM[o + 9] * py + BM[o + 10] * pz + BM[o + 11]);
            if (k > 0) { const B = p.kind[b] && p.kind[b] < 8 ? p.chest * 12 : o; X += w * (BM[B] * qx + BM[B + 1] * qy + BM[B + 2] * qz + BM[B + 3]); Y += w * (BM[B + 4] * qx + BM[B + 5] * qy + BM[B + 6] * qz + BM[B + 7]); Z += w * (BM[B + 8] * qx + BM[B + 9] * qy + BM[B + 10] * qz + BM[B + 11]); } }
          t = t || 1; out[i * 3] = (x + (X - x) * k) / t; out[i * 3 + 1] = (y + (Y - y) * k) / t; out[i * 3 + 2] = (z + (Z - z) * k) / t;
        }
        const g = p.twin.geometry, nn = g.attributes.normal.array; normals(out, g.index, nn, p.same); g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
      }
    }
  };
  // Lay MHR's surface onto hers (non-rigid ICP): every point looks for the nearest place on her that faces the same way, and what the
  // neighbours agree on is what moves; loose at first, then closer. links: MHR's own neighbours, found once in its rest shape
  function neighbours() { const cell = .035, grid = new Map(), k3 = (x, y, z) => (x + 512) + 1024 * ((y + 512) + 1024 * (z + 512)), p = R.pos, m = R.nor; for (let i = 0; i < N; i++) { const k = k3(Math.floor(p[i * 3] / cell), Math.floor(p[i * 3 + 1] / cell), Math.floor(p[i * 3 + 2] / cell)); (grid.get(k) || grid.set(k, []).get(k)).push(i); }
    links = Array.from({ length: N }, (_, i) => { const a = [], x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], X = Math.floor(x / cell), Y = Math.floor(y / cell), Z = Math.floor(z / cell); for (let q = -1; q <= 1; q++) for (let r = -1; r <= 1; r++) for (let t = -1; t <= 1; t++) for (const j of grid.get(k3(X + q, Y + r, Z + t)) || []) if (j !== i && m[i * 3] * m[j * 3] + m[i * 3 + 1] * m[j * 3 + 1] + m[i * 3 + 2] * m[j * 3 + 2] > .3 * 16129) a.push([(p[j * 3] - x) ** 2 + (p[j * 3 + 1] - y) ** 2 + (p[j * 3 + 2] - z) ** 2, j]); return a.sort((a, b) => a[0] - b[0]).slice(0, 8).map(a => a[1]); }); }
  function register(MP, MN, pos, nor, g, n, sc, use, J, near) {
    if (!links) neighbours(); const cell = .03 * sc, grid = new Map(), k3 = (x, y, z) => (x + 512) + 1024 * ((y + 512) + 1024 * (z + 512)); let step = 1; const list = []; for (let i = 0; i < n; i++) if (use(i)) list.push(i); step = Math.max(1, Math.floor(list.length / 14000));
    for (let q = 0; q < list.length; q += step) { const i = list[q], k = k3(Math.floor(pos[i * 3] * g / cell), Math.floor(pos[i * 3 + 1] / cell), Math.floor(pos[i * 3 + 2] / cell)); (grid.get(k) || grid.set(k, []).get(k)).push(i); }
    const joint = J.clone(), scale = new V(1, 1, 1), nearest = (i, rad) => { const x = MP[i * 3], y = MP[i * 3 + 1], z = MP[i * 3 + 2], a = MN[i * 3], b = MN[i * 3 + 1], c = MN[i * 3 + 2], X = Math.floor(x / cell), Y = Math.floor(y / cell), Z = Math.floor(z / cell); let best = ((rad + .5) * cell) ** 2, at = -1; for (let q = -rad; q <= rad; q++) for (let r = -rad; r <= rad; r++) for (let t = -rad; t <= rad; t++) for (const j of grid.get(k3(X + q, Y + r, Z + t)) || []) { if (a * nor[j * 3] * g + b * nor[j * 3 + 1] + c * nor[j * 3 + 2] < .5) continue; const d = (pos[j * 3] * g - x) ** 2 + (pos[j * 3 + 1] - y) ** 2 + (pos[j * 3 + 2] - z) ** 2; if (d < best) { best = d; at = j; } } return at; };
    // first as a whole: size and place, each direction by itself (plain ICP)
    for (let it = 0; it < 14; it++) { const rows = [[], [], []]; for (let i = 0; i < N; i += 3) { const at = nearest(i, 3); if (at < 0) continue; for (let e = 0; e < 3; e++) if (Math.abs(MN[i * 3 + e]) > .35) rows[e].push([MP[i * 3 + e], pos[at * 3 + e] * (e ? 1 : g)]); }
      const fit = rows.map((r, e) => { if (r.length < 30) return [1, 0]; let mx = 0, my = 0; for (const [x, y] of r) { mx += x; my += y; } mx /= r.length; my /= r.length; let a = 0, b = 0; for (const [x, y] of r) { a += (x - mx) * (y - my); b += (x - mx) ** 2; } const k = e === 0 ? 1 : clamp(a / b, .93, 1.07); return [k, my - k * mx]; });
      for (let i = 0; i < N * 3; i++) { const [k, t] = fit[i % 3]; MP[i] = k * MP[i] + t; } fit.forEach(([k, t], e) => { joint.setComponent(e, k * joint.getComponent(e) + t); scale.setComponent(e, scale.getComponent(e) * k); }); }
    const base = MP.slice(), D_ = new Float32Array(N * 3), want = new Float32Array(N * 3), hit = new Float32Array(N);
    for (const [rad, smoothing] of [[2, 60], [2, 40], [2, 25], [2, 16], [1, 10], [1, 6], [1, 4]]) {
      hit.fill(0); for (let i = 0; i < N; i++) {
        const x = MP[i * 3], y = MP[i * 3 + 1], z = MP[i * 3 + 2], a = MN[i * 3], b = MN[i * 3 + 1], c = MN[i * 3 + 2], X = Math.floor(x / cell), Y = Math.floor(y / cell), Z = Math.floor(z / cell); let best = ((rad + .5) * cell) ** 2, at = -1;
        for (let q = -rad; q <= rad; q++) for (let r = -rad; r <= rad; r++) for (let t = -rad; t <= rad; t++) for (const j of grid.get(k3(X + q, Y + r, Z + t)) || []) { const f = a * nor[j * 3] * g + b * nor[j * 3 + 1] + c * nor[j * 3 + 2]; if (f < .5) continue; const d = (pos[j * 3] * g - x) ** 2 + (pos[j * 3 + 1] - y) ** 2 + (pos[j * 3 + 2] - z) ** 2; if (d < best) { best = d; at = j; } }
        if (at >= 0) { hit[i] = 1; want[i * 3] = pos[at * 3] * g - base[i * 3]; want[i * 3 + 1] = pos[at * 3 + 1] - base[i * 3 + 1]; want[i * 3 + 2] = pos[at * 3 + 2] - base[i * 3 + 2]; }
      }
      for (let i = 0; i < N; i++) if (hit[i]) for (let e = 0; e < 3; e++) D_[i * 3 + e] = want[i * 3 + e];
      for (let r = 0; r < smoothing; r++) { const b = D_.slice(); for (let i = 0; i < N; i++) { const l = links[i]; if (!l.length) continue; for (let e = 0; e < 3; e++) { let q = 0; for (const j of l) q += b[j * 3 + e]; D_[i * 3 + e] = .4 * b[i * 3 + e] + .6 * q / l.length; } } }
      for (let i = 0; i < N * 3; i++) MP[i] = base[i] + D_[i];
    }
    { const a = new V(); let c = 0; for (let i = 0; i < N; i++) if (near(i)) { a.x += D_[i * 3]; a.y += D_[i * 3 + 1]; a.z += D_[i * 3 + 2]; c++; } joint.add(a.divideScalar(c || 1)); }
    const off = (() => { let q = 0, c = 0; for (let i = 0; i < N; i++) if (hit[i]) { q += Math.hypot(want[i * 3] - D_[i * 3], want[i * 3 + 1] - D_[i * 3 + 1], want[i * 3 + 2] - D_[i * 3 + 2]); c++; } return [q / c, c / N]; })(); return { off, joint, scale };
  }
  function read(p) { const P = p.o.geometry.attributes.position, a = new Float32Array(p.n * 3); for (let i = 0; i < p.n; i++) { a[i * 3] = P.getX(i); a[i * 3 + 1] = P.getY(i); a[i * 3 + 2] = P.getZ(i); } return a; }
  function weld(pos, index, n) { const m = new Map(), same = new Int32Array(n), e = 1e5; for (let i = 0; i < n; i++) { const k = Math.round(pos[i * 3] * e) + '_' + Math.round(pos[i * 3 + 1] * e) + '_' + Math.round(pos[i * 3 + 2] * e), j = m.get(k); same[i] = j ?? i; if (j == null) m.set(k, i); } const nb = Array.from({ length: n }, () => null), c = index ? index.count : n, at = i => same[index ? index.getX(i) : i]; for (let t = 0; t + 2 < c; t += 3) { const a = at(t), b = at(t + 1), d = at(t + 2); (nb[a] ||= new Set()).add(b).add(d); (nb[b] ||= new Set()).add(a).add(d); (nb[d] ||= new Set()).add(a).add(b); } return { same, nb }; }
  function relax(a, k, ids, loc, near, times) { for (let r = 0; r < times; r++) { const b = a.slice(); ids.forEach((v, i) => { const s = near.same[v], l = near.nb[s]; if (!l) return; let c = 0; const sum = new Float32Array(k); for (const x of l) { const j = loc[x]; if (j < 0) continue; c++; for (let e = 0; e < k; e++) sum[e] += b[j * k + e]; } if (c) for (let e = 0; e < k; e++) a[i * k + e] = .5 * b[(loc[s] < 0 ? i : loc[s]) * k + e] + .5 * sum[e] / c; }); } }
  function normals(p, index, out, same) { out.fill(0); const c = index ? index.count : p.length / 3; for (let t = 0; t + 2 < c; t += 3) { const a = index ? index.getX(t) : t, b = index ? index.getX(t + 1) : t + 1, d = index ? index.getX(t + 2) : t + 2, ax = p[a * 3], ay = p[a * 3 + 1], az = p[a * 3 + 2], ux = p[b * 3] - ax, uy = p[b * 3 + 1] - ay, uz = p[b * 3 + 2] - az, vx = p[d * 3] - ax, vy = p[d * 3 + 1] - ay, vz = p[d * 3 + 2] - az, x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (const i of [a, b, d]) { const o = same[i] * 3; out[o] += x; out[o + 1] += y; out[o + 2] += z; } } for (let i = 0; i < same.length; i++) { const o = same[i] * 3; if (same[i] !== i) { out[i * 3] = out[o]; out[i * 3 + 1] = out[o + 1]; out[i * 3 + 2] = out[o + 2]; } } for (let i = 0; i < out.length; i += 3) { const l = Math.hypot(out[i], out[i + 1], out[i + 2]) || 1; out[i] /= l; out[i + 1] /= l; out[i + 2] /= l; } }
}
