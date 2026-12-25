// Flesh: a real volume of soft tissue instead of springs, the way Unreal's Chaos Flesh and Houdini do it, sized for a
// phone. Her hips, butt and thighs are filled with a few hundred tetrahedra. Nodes near the bone ride with the
// skeleton; everything outside them is simulated as nearly incompressible flesh: firm like muscle deep down, soft like
// fat near the skin. Squash, bulging, ripples and the two cheeks moving on their own are not animated, they come out.
//
// Method: XPBD with small steps on stable Neo-Hookean tissue (Macklin & Müller 2021, "A Constraint-based Formulation of
// Stable Neo-Hookean Materials"), shape and volume solved as two constraints per tetrahedron. The shape at rest is her
// posed body in every frame, so the artist's pose is never changed, only movement is added (the idea behind
// Complementary Dynamics, Zhang et al. 2020). Measuring her and moving the skin is shared with Body Mass (bodymass.js).
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const H = .17, X = 4, Y0 = -5, Y1 = 3, Z0 = -4, Z1 = 3;   // cell size in thigh lengths, and how many cells each way

export function makeFlesh(THREE, BodyMass) {
  const V = THREE.Vector3;
  return class Flesh extends BodyMass {
    get many() { return 8; }
    get spread() { return .05; }   // the skin follows 8 points softly: round shapes, no corners
    _paint(packs, legs, axis) { super._paint(packs, legs, axis); this._fill(packs, legs); }

    _fill(packs, legs) {
      const all = [...packs.values()].filter(k => k.ids.length > 20), skins = all.filter(k => k.skin), use = skins.length ? skins : all, key = (i, j, k) => (i + 8) + 32 * ((j + 8) + 32 * (k + 8));
      // 1. which cells hold her: mark where the skin passes, then everything that can't be reached from outside, layer by layer
      const wall = new Set(), mark = (x, y, z) => { const j = Math.floor(y / H); if (j >= Y0 && j < Y1) wall.add(key(clamp(Math.floor(x / H), -X, X - 1), j, clamp(Math.floor(z / H), Z0, Z1 - 1))); };
      const near = [];   // skin samples, to give the inside nodes their bones
      const scanPack = p => {
        const at = new Map(p.ids.map((v, q) => [v, q]));
        for (let q = 0; q < p.ids.length; q += Math.max(1, Math.floor(p.ids.length / 2500))) near.push([p, q]);
        for (const o of p.by) { const ix = o.geometry.index, n = ix ? ix.count : p.P.count; for (let t = 0; t + 2 < n; t += 3) {
          const a = at.get(ix ? ix.getX(t) : t), b = at.get(ix ? ix.getX(t + 1) : t + 1), c = at.get(ix ? ix.getX(t + 2) : t + 2); if (a == null || b == null || c == null) continue;
          const A = a * 3, B = b * 3, C = c * 3, P = p.xyz, size = Math.max(Math.hypot(P[A] - P[B], P[A + 1] - P[B + 1], P[A + 2] - P[B + 2]), Math.hypot(P[A] - P[C], P[A + 1] - P[C + 1], P[A + 2] - P[C + 2])), s = Math.min(8, Math.ceil(size / (H * .5)));
          for (let u = 0; u <= s; u++) for (let v = 0; u + v <= s; v++) { const g = u / s, h = v / s, f = 1 - g - h; mark(P[A] * f + P[B] * g + P[C] * h, P[A + 1] * f + P[B + 1] * g + P[C + 1] * h, P[A + 2] * f + P[B + 2] * g + P[C + 2] * h); }
        } }
      };
      for (const p of use) scanPack(p);
      const cells = [];
      for (let j = Y0; j < Y1; j++) {
        if (!skins.length || ![...wall].some(c => (Math.floor(c / 32) % 32) - 8 === j)) for (const p of all) if (!use.includes(p) && !p.scanned) { p.scanned = 1; scanPack(p); }   // skin cut away under clothes: use the clothes
        const out = new Set(), todo = []; for (let i = -X - 1; i <= X; i++) for (let k = Z0 - 1; k <= Z1; k++) if (i === -X - 1 || i === X || k === Z0 - 1 || k === Z1) todo.push([i, k]);
        while (todo.length) { const [i, k] = todo.pop(), c = i + 99 * k; if (i < -X - 1 || i > X || k < Z0 - 1 || k > Z1 || out.has(c) || wall.has(key(i, j, k))) continue; out.add(c); todo.push([i + 1, k], [i - 1, k], [i, k + 1], [i, k - 1]); }
        for (let i = -X; i < X; i++) for (let k = Z0; k < Z1; k++) if (!out.has(i + 99 * k)) cells.push([i, j, k]);
      }
      // 2. nodes. The two sides are separate bodies at the cleft and between the thighs, joined only in the middle of the pelvis
      const id = new Map(), N = this.N = []; const femur = (s, y) => { const [u, k] = legs[s], t = clamp((u[1] - y) / Math.max(1e-3, u[1] - k[1]), 0, 1); return [u[0] + (k[0] - u[0]) * t, u[2] + (k[2] - u[2]) * t]; };
      const node = (i, j, k, s) => {
        const joined = i === 0 && j * H > -.12 && k * H > -.17, q = key(i, j, k) * 3 + (i !== 0 ? 0 : joined ? 0 : s > 0 ? 1 : 2); let n = id.get(q);
        if (n == null) {
          const x = i * H, y = j * H, z = k * H, [fx, fz] = femur(s, y), rf = Math.hypot(x - fx, z - fz);
          // how far it is from what doesn't move: the thigh bone, the pelvis and the edges of the region
          const deep = Math.min(y < .08 ? rf - .1 : 9, y > -.12 ? Math.max(0, -.05 - z) : 9, Math.max(0, .5 - y), Math.max(0, y + .84), y > -.2 ? Math.max(0, .02 - z) : 9);
          id.set(q, n = N.length); N.push({ x, y, z, s, i, cleft: i === 0 && !joined, pin: deep <= .035, deep: Math.max(0, deep) });
        }
        return n;
      };
      const tets = [], T5 = [[[0, 1, 3, 4], [1, 2, 3, 6], [1, 4, 5, 6], [3, 4, 6, 7], [1, 3, 4, 6]], [[0, 1, 2, 5], [0, 2, 3, 7], [0, 4, 5, 7], [2, 5, 6, 7], [0, 2, 5, 7]]], C8 = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
      for (const [i, j, k] of cells) { const s = i >= 0 ? 1 : -1, c = C8.map(o => node(i + o[0], j + o[1], k + o[2], s)); for (const t of T5[(i + j + k) & 1]) tets.push(t.map(a => c[a])); }
      // 3. bones for every node, from the skin around it
      const Lw = this.L, O = this.B.l.getWorldPosition(new V()).add(this.B.r.getWorldPosition(new V())).multiplyScalar(.5), U = this.nodes[0].bind && new V(), S = new V(), F = new V();
      U.setFromMatrixColumn(this.vrm.scene.matrixWorld, 1).normalize(); S.copy(this.B.l.getWorldPosition(new V())).sub(this.B.r.getWorldPosition(new V())); S.addScaledVector(U, -S.dot(U)).normalize(); F.copy(S).cross(U);
      const pool = near.map(([p, q]) => ({ p, q, x: p.xyz[q * 3], y: p.xyz[q * 3 + 1], z: p.xyz[q * 3 + 2], lr: p.lr[q] }));
      for (const n of N) {
        const got = []; for (const e of pool) { if (n.y < -.12 && e.lr * n.s < 0) continue; const d = (e.x - n.x) ** 2 + 3 * (e.y - n.y) ** 2 + (e.z - n.z) ** 2; if (got.length < 10) { got.push([d, e]); got.sort((a, b) => a[0] - b[0]); } else if (d < got[9][0]) { got[9] = [d, e]; got.sort((a, b) => a[0] - b[0]); } }
        const W = new Map(); for (const [d, e] of got) for (let j = 0; j < 4; j++) { const v = e.p.ids[e.q], w = e.p.gW[j](v) / (d + .004), b = e.p.own[e.p.gI[j](v)]; if (w > 0 && b) W.set(b, (W.get(b) || 0) + w); }
        if (!W.size) W.set(this.B.hips, 1); const top = [...W].sort((a, b) => b[1] - a[1]).slice(0, 4), sum = top.reduce((a, t) => a + t[1], 0), pos = O.clone().addScaledVector(S, n.x * Lw).addScaledVector(U, n.y * Lw).addScaledVector(F, n.z * Lw);
        n.bind = top.map(([b, w]) => ({ b, w: w / sum, p: pos.clone().applyMatrix4(b.matrixWorld.clone().invert()) }));
      }
      // 4. tissue
      const keep = tets.filter(t => t.some(a => !N[a].pin)), M = this.nT = keep.length, nn = N.length;
      this.T = new Int32Array(M * 4); keep.forEach((t, i) => this.T.set(t, i * 4)); this.inv = new Float64Array(M * 9); this.vol = new Float64Array(M); this.bad = new Uint8Array(M); this.mu = new Float64Array(M); this.side = new Int8Array(M); this.butt = new Uint8Array(M);
      const cell = (H * Lw) ** 3; this.im = new Float64Array(nn); const mass = new Float64Array(nn);
      keep.forEach((t, i) => {
        const [a, b, c, d] = t.map(q => N[q]), v = Math.abs((b.x - a.x) * ((c.y - a.y) * (d.z - a.z) - (c.z - a.z) * (d.y - a.y)) - (b.y - a.y) * ((c.x - a.x) * (d.z - a.z) - (c.z - a.z) * (d.x - a.x)) + (b.z - a.z) * ((c.x - a.x) * (d.y - a.y) - (c.y - a.y) * (d.x - a.x))) / 6 * Lw ** 3;
        this.vol[i] = v; for (const q of t) mass[q] += v / 4; const dp = (a.deep + b.deep + c.deep + d.deep) / 4, y = (a.y + b.y + c.y + d.y) / 4;
        this.side[i] = (a.x + b.x + c.x + d.x) > 0 ? 1 : -1; this.butt[i] = y > -.34 ? 1 : 0;
        this.mu[i] = (1 + 7 * (1 - smooth(.02, .24, dp))) * (y > -.34 ? 1 : 2.1) * (this.side[i] > 0 ? .95 : 1.06);   // muscle to fat; thighs are firmer; no body is perfectly even
      });
      for (let i = 0; i < nn; i++) this.im[i] = N[i].pin || !mass[i] ? 0 : 1 / mass[i];
      for (const k of ['X', 'P', 'Ve', 'A', 'B0', 'Tv', 'Q']) this[k] = new Float64Array(nn * 3);
      this.touch = []; const by = new Map(); N.forEach((n, i) => { if (n.cleft) { const q = n.y + ',' + n.z; by.has(q) ? this.touch.push(n.s > 0 ? [i, by.get(q)] : [by.get(q), i]) : by.set(q, i); } });
      // 5. what each of the skin's 48 guide points feels: the tissue around it, not one spot
      for (const n of this.nodes) {
        const [px, py, pz] = n.c, near = []; let sum = 0;
        N.forEach((q, i) => { if (q.s !== n.side && !(q.i === 0 && !q.cleft)) return; const d2 = (q.x - px) ** 2 + (q.y - py) ** 2 + (q.z - pz) ** 2, w = Math.exp(-d2 / (2 * .13 * .13)) * (q.pin ? .5 : 1); if (mass[i] && w > .02) { near.push([i, w]); sum += w; } });
        n.emb = near.map(([i, w]) => [i, w / sum]);
      }
      this.fwd = new V();
    }

    _place(out) { const a = this._a || (this._a = new V()), N = this.N; for (let i = 0; i < N.length; i++) { let x = 0, y = 0, z = 0; for (const k of N[i].bind) { a.copy(k.p).applyMatrix4(k.b.matrixWorld); x += a.x * k.w; y += a.y * k.w; z += a.z * k.w; } out[i * 3] = x; out[i * 3 + 1] = y; out[i * 3 + 2] = z; } }

    update(dt) {
      if (!this.on || !(dt > 0)) return; this._targets(); const { N, T, X: x, P: p, Ve: v, A: tp, B0: t0, Tv: t1, Q: tv, im, inv, vol, bad, nT, L } = this, nn = N.length, e = this.ex, s = this.soft;
      this._place(t1);
      let jump = 0; if (this.ready) for (let i = 0; i < nn; i += 17) jump = Math.max(jump, Math.hypot(t1[i * 3] - t0[i * 3], t1[i * 3 + 1] - t0[i * 3 + 1], t1[i * 3 + 2] - t0[i * 3 + 2]));
      if (!this.ready || jump > .9 * L || dt > .4) { x.set(t1); t0.set(t1); v.fill(0); this.ready = true; }
      dt = Math.min(dt, .1); const steps = Math.min(10, Math.max(1, Math.ceil(dt * 300))), h = dt / steps, h2 = h * h;
      for (let i = 0; i < nn * 3; i++) tv[i] = (t1[i] - t0[i]) / dt;
      // her posed shape is the shape at rest
      for (let i = 0; i < nT; i++) {
        const a = T[i * 4] * 3, b = T[i * 4 + 1] * 3, c = T[i * 4 + 2] * 3, d = T[i * 4 + 3] * 3, m0 = t1[b] - t1[a], m1 = t1[c] - t1[a], m2 = t1[d] - t1[a], m3 = t1[b + 1] - t1[a + 1], m4 = t1[c + 1] - t1[a + 1], m5 = t1[d + 1] - t1[a + 1], m6 = t1[b + 2] - t1[a + 2], m7 = t1[c + 2] - t1[a + 2], m8 = t1[d + 2] - t1[a + 2];
        const A = m4 * m8 - m5 * m7, B = m5 * m6 - m3 * m8, C = m3 * m7 - m4 * m6, det = m0 * A + m1 * B + m2 * C, D = Math.abs(det); bad[i] = D < vol[i] * 6 * .22 ? 1 : 0; if (bad[i]) continue; const r = 1 / det, o = i * 9;
        inv[o] = A * r; inv[o + 1] = (m2 * m7 - m1 * m8) * r; inv[o + 2] = (m1 * m5 - m2 * m4) * r; inv[o + 3] = B * r; inv[o + 4] = (m0 * m8 - m2 * m6) * r; inv[o + 5] = (m2 * m3 - m0 * m5) * r; inv[o + 6] = C * r; inv[o + 7] = (m1 * m6 - m0 * m7) * r; inv[o + 8] = (m0 * m4 - m1 * m3) * r;
      }
      const up = this._u || (this._u = new V()), sd = this._s || (this._s = new V()), th = this._th || (this._th = new V());
      up.copy(this.upH).transformDirection(this.B.hips.matrixWorld); sd.copy(this.sideH).transformDirection(this.B.hips.matrixWorld); this.fwd.copy(sd).cross(up);
      const firm = [0, 1].map(i => { th.copy(i ? this.thighR : this.thighL).transformDirection((i ? this.B.r : this.B.l).matrixWorld); return 1 + .8 * clamp((1 - th.dot(up)) * .9, 0, 1) + 1.1 * clamp(th.dot(this.fwd) * 2.2, 0, 1); });   // stretched when bent, tensed when the leg pushes back
      const c2 = (this.tune ?? 2.3) * (L / .42) ** 2 * Math.pow(2, (.5 - s) * 2.4) * (1 - .45 * e), damp = Math.exp(-(this.drag ?? 2.6) * (1.5 - s) * (1 - .45 * e) * h), hold = (this.holdHz ?? 1.1) * 6.283, kh = hold * hold * h2, keepK = 1 / (1 + kh);
      const gx = 9.81 * up.x, gy = 9.81 * (up.y - 1), gz = 9.81 * up.z, lam = 14;
      for (let st = 1; st <= steps; st++) {
        const f = st / steps;
        for (let i = 0; i < nn; i++) {
          const o = i * 3; for (let k = 0; k < 3; k++) tp[o + k] = t0[o + k] + (t1[o + k] - t0[o + k]) * f;
          if (!im[i]) { x[o] = tp[o]; x[o + 1] = tp[o + 1]; x[o + 2] = tp[o + 2]; continue; }
          for (let k = 0; k < 3; k++) { v[o + k] = (v[o + k] - tv[o + k]) * damp + tv[o + k] + (k === 0 ? gx : k === 1 ? gy : gz) * h; p[o + k] = x[o + k]; x[o + k] += v[o + k] * h; x[o + k] = tp[o + k] + (x[o + k] - tp[o + k]) * keepK; }
        }
        for (let i = 0; i < nT; i++) {
          if (bad[i]) continue; const I0 = T[i * 4], I1 = T[i * 4 + 1], I2 = T[i * 4 + 2], I3 = T[i * 4 + 3], a = I0 * 3, b = I1 * 3, c = I2 * 3, d = I3 * 3, o = i * 9, w0 = im[I0], w1 = im[I1], w2 = im[I2], w3 = im[I3], V0 = vol[i];
          const mu = c2 * this.mu[i] * (this.butt[i] ? firm[this.side[i] > 0 ? 0 : 1] : 1), q0 = inv[o], q1 = inv[o + 1], q2 = inv[o + 2], q3 = inv[o + 3], q4 = inv[o + 4], q5 = inv[o + 5], q6 = inv[o + 6], q7 = inv[o + 7], q8 = inv[o + 8];
          for (let pass = 0; pass < 2; pass++) {
            const s0 = x[b] - x[a], s1 = x[c] - x[a], s2 = x[d] - x[a], s3 = x[b + 1] - x[a + 1], s4 = x[c + 1] - x[a + 1], s5 = x[d + 1] - x[a + 1], s6 = x[b + 2] - x[a + 2], s7 = x[c + 2] - x[a + 2], s8 = x[d + 2] - x[a + 2];
            const F0 = s0 * q0 + s1 * q3 + s2 * q6, F1 = s0 * q1 + s1 * q4 + s2 * q7, F2 = s0 * q2 + s1 * q5 + s2 * q8, F3 = s3 * q0 + s4 * q3 + s5 * q6, F4 = s3 * q1 + s4 * q4 + s5 * q7, F5 = s3 * q2 + s4 * q5 + s5 * q8, F6 = s6 * q0 + s7 * q3 + s8 * q6, F7 = s6 * q1 + s7 * q4 + s8 * q7, F8 = s6 * q2 + s7 * q5 + s8 * q8;
            // cofactors: how the volume changes
            const k0 = F4 * F8 - F5 * F7, k1 = F5 * F6 - F3 * F8, k2 = F3 * F7 - F4 * F6, k3 = F2 * F7 - F1 * F8, k4 = F0 * F8 - F2 * F6, k5 = F1 * F6 - F0 * F7, k6 = F1 * F5 - F2 * F4, k7 = F2 * F3 - F0 * F5, k8 = F0 * F4 - F1 * F3, J = F0 * k0 + F1 * k1 + F2 * k2;
            let g0, g1, g2, g3, g4, g5, g6, g7, g8, C, al;
            if (pass) { C = J - 1; al = 1 / (lam * mu * V0 * h2); g0 = k0; g1 = k1; g2 = k2; g3 = k3; g4 = k4; g5 = k5; g6 = k6; g7 = k7; g8 = k8; }
            else {   // shape. Written so that it's exactly zero at rest: no creeping, no jitter
              const I = F0 * F0 + F1 * F1 + F2 * F2 + F3 * F3 + F4 * F4 + F5 * F5 + F6 * F6 + F7 * F7 + F8 * F8, c2_ = I - 3 - 2 * (J - 1); if (!(c2_ > 1e-10)) continue; C = Math.sqrt(c2_);
              const z = 1 / C; al = 1 / (mu * (1 + 3.5 * c2_) * V0 * h2);   // skin stiffens the more it's stretched
              g0 = (F0 - k0) * z; g1 = (F1 - k1) * z; g2 = (F2 - k2) * z; g3 = (F3 - k3) * z; g4 = (F4 - k4) * z; g5 = (F5 - k5) * z; g6 = (F6 - k6) * z; g7 = (F7 - k7) * z; g8 = (F8 - k8) * z;
            }
            const bx = g0 * q0 + g1 * q1 + g2 * q2, by = g3 * q0 + g4 * q1 + g5 * q2, bz = g6 * q0 + g7 * q1 + g8 * q2, cx = g0 * q3 + g1 * q4 + g2 * q5, cy = g3 * q3 + g4 * q4 + g5 * q5, cz = g6 * q3 + g7 * q4 + g8 * q5, dx = g0 * q6 + g1 * q7 + g2 * q8, dy = g3 * q6 + g4 * q7 + g5 * q8, dz = g6 * q6 + g7 * q7 + g8 * q8, ax = -bx - cx - dx, ay = -by - cy - dy, az = -bz - cz - dz;
            const W = w0 * (ax * ax + ay * ay + az * az) + w1 * (bx * bx + by * by + bz * bz) + w2 * (cx * cx + cy * cy + cz * cz) + w3 * (dx * dx + dy * dy + dz * dz); if (!(W > 0)) continue;
            const l = -C / (W + al); x[a] += ax * l * w0; x[a + 1] += ay * l * w0; x[a + 2] += az * l * w0; x[b] += bx * l * w1; x[b + 1] += by * l * w1; x[b + 2] += bz * l * w1; x[c] += cx * l * w2; x[c + 1] += cy * l * w2; x[c + 2] += cz * l * w2; x[d] += dx * l * w3; x[d + 1] += dy * l * w3; x[d + 2] += dz * l * w3;
          }
        }
        for (const [i, j] of this.touch) {   // the cheeks press against each other, never through
          const a = i * 3, b = j * 3, g = (x[a] - x[b]) * sd.x + (x[a + 1] - x[b + 1]) * sd.y + (x[a + 2] - x[b + 2]) * sd.z, r = (tp[a] - tp[b]) * sd.x + (tp[a + 1] - tp[b + 1]) * sd.y + (tp[a + 2] - tp[b + 2]) * sd.z, m = Math.min(r, 0) - g, w = im[i] + im[j];
          if (m > 0 && w) { const k = m / w; x[a] += sd.x * k * im[i]; x[a + 1] += sd.y * k * im[i]; x[a + 2] += sd.z * k * im[i]; x[b] -= sd.x * k * im[j]; x[b + 1] -= sd.y * k * im[j]; x[b + 2] -= sd.z * k * im[j]; }
        }
        for (let i = 0; i < nn; i++) {
          if (!im[i]) continue; const o = i * 3, dx = x[o] - tp[o], dy = x[o + 1] - tp[o + 1], dz = x[o + 2] - tp[o + 2], l = Math.hypot(dx, dy, dz), mx = .45 * L;
          if (!(l < mx)) { const r = l > 0 && Number.isFinite(l) ? mx / l : 0; x[o] = tp[o] + (r ? dx * r : 0); x[o + 1] = tp[o + 1] + (r ? dy * r : 0); x[o + 2] = tp[o + 2] + (r ? dz * r : 0); }
          for (let k = 0; k < 3; k++) v[o + k] = (x[o + k] - p[o + k]) / h;
        }
      }
      // What the eye reads as flesh is the change of shape, not the whole thing travelling: show the first a bit more and
      // the second a bit less than the simulation gives (the animator's squash and stretch, on top of real physics)
      t0.set(t1); const slide = 1.05 + .35 * e, shape = 2.3 + 1.1 * e, max = L * (.17 + .11 * e), mean = this.mean || (this.mean = [new V(), new V()]); mean[0].set(0, 0, 0); mean[1].set(0, 0, 0);
      for (const n of this.nodes) { let a = 0, b = 0, c = 0; for (const [q, w] of n.emb) { a += (x[q * 3] - t1[q * 3]) * w; b += (x[q * 3 + 1] - t1[q * 3 + 1]) * w; c += (x[q * 3 + 2] - t1[q * 3 + 2]) * w; } n.d.set(a, b, c); if (n.butt) mean[n.side > 0 ? 0 : 1].add(n.d); }
      mean[0].divideScalar(16); mean[1].divideScalar(16);
      for (const n of this.nodes) {
        const m = mean[n.side > 0 ? 0 : 1]; n.d.multiplyScalar(shape).addScaledVector(m, (slide - shape) * (n.butt ? 1 : n.row === 4 ? .5 : 0));
        const l = n.d.length(); n.d.multiplyScalar(1 / Math.pow(1 + (l / max) ** 4, .25)); n.t0.copy(n.t);
      }
      this._upload();
    }
  };
}
function inv3(m) { const [a, b, c, d, e, f, g, h, i] = m, A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, r = 1 / (a * A + b * B + c * C); return [A * r, (c * h - b * i) * r, (b * f - c * e) * r, B * r, (a * i - c * g) * r, (c * d - a * f) * r, C * r, (b * g - a * h) * r, (a * e - b * d) * r]; }
