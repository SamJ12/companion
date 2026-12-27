// Carrying the scanned shoulders over to one character (runs in a worker, see scanshoulder.js). Plain numbers in, plain numbers out.
//   1. lay       MHR's upper body goes into the pose she was built in and its surface is laid onto hers (ICP, then non-rigid ICP). Only the
//                surface is laid on: her joints stay exactly where they are.
//   2. transfer  every point of skin and clothes takes weights and corrections from the nearest places that face the same way; both are
//                then smoothed along her mesh.
// Models come in pieces (chest, arms, neck, each layer of clothes), with their own points along every cut. All pieces are therefore handled as
// one mesh, joined wherever points lie on the same spot: what touches must get the same numbers, or it rips open.
import { makeCore, bytes, clamp, smooth } from './shoulder-core.js';
const NB = 8, k3 = (x, y, z) => (x + 512) + 1024 * ((y + 512) + 1024 * (z + 512));
export const WIDE = 2048;

export function fit(T, coreJson, json, parts) {
  const V = T.Vector3, Q = T.Quaternion, M4 = T.Matrix4, core = makeCore(T, coreJson), { K, Lm, solve, bones } = core, N = json.n, REC = 4 + 2 * K, X = new V(1, 0, 0);
  const R = { ...core.R, pos: bytes(json.pos, Float32Array), nor: bytes(json.nor, Int8Array), w: bytes(json.w, Uint8Array), shapes: bytes(json.shapes, Int16Array) }, WN = new Float32Array(N * NB); for (let i = 0; i < N; i++) { let t = 0; for (let b = 0; b < NB; b++) t += R.w[i * NB + b]; for (let b = 0; b < NB; b++) WN[i * NB + b] = R.w[i * NB + b] / (t || 1); }
  const v3 = a => a && new V(...a);

  for (const p of parts) {   // into her own frame: middle between the shoulders, x to her left, y up, z forward
    const J = p.J.map(v3), E = p.E.map(v3), C = p.C.map(v3), hip = v3(p.hip), mid = J[0].clone().add(J[1]).multiplyScalar(.5), side = J[0].clone().sub(J[1]).normalize(), up = mid.clone().sub(hip); up.addScaledVector(side, -up.dot(side)).normalize();
    p.F = new M4().makeBasis(side, up, side.clone().cross(up)).setPosition(mid); p.Fi = p.F.clone().invert(); const n = p.n = p.pos.length / 3, nm = new T.Matrix3().getNormalMatrix(p.Fi), v = new V(), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { v.fromArray(p.pos, i * 3).applyMatrix4(p.Fi).toArray(pos, i * 3); v.fromArray(p.nor, i * 3).applyMatrix3(nm).normalize().toArray(nor, i * 3); } p.pos = pos; p.nor = nor;
    p.joints = [0, 1].map(s => ({ J: J[s].applyMatrix4(p.Fi), E: E[s].applyMatrix4(p.Fi), C: C[s]?.applyMatrix4(p.Fi), hip: hip.clone().applyMatrix4(p.Fi) }));
    p.top = new Float32Array(n); p.gird = new Float32Array(n); p.bits = new Uint8Array(n); p.share = [new Float32Array(n), new Float32Array(n)];
    for (let i = 0; i < n; i++) { let t = 0; for (let j = 0; j < 4; j++) { const w = p.sw[i * 4 + j]; if (!(w > 0)) continue; const k = p.kind[p.si[i * 4 + j]]; t += w; if (k === 8) p.top[i] += w; else if (k > 0 && k < 8) { p.bits[i] |= 1 << j; p.gird[i] += w; if (k < 3) p.share[k - 1][i] += w; } } t = t || 1; p.top[i] /= t; p.gird[i] /= t; p.share[0][i] /= t; p.share[1][i] /= t; }
  }
  const body = parts.filter(p => { let s = 0; for (const x of p.top) s += x; return s < .7 * p.n; }); if (!body.length) return null;
  const total = body.reduce((a, p) => a + p.n, 0), all = { pos: new Float32Array(total * 3), nor: new Float32Array(total * 3), top: new Float32Array(total) }; { let o = 0; for (const p of body) { all.pos.set(p.pos, o * 3); all.nor.set(p.nor, o * 3); all.top.set(p.top, o); o += p.n; } }
  const links = neighbours(), fits = [0, 1].map(s => lay(body[0].joints[s], s));
  return { sides: fits.map(f => ({ g: f.g, J: f.J.toArray(), C: f.C.toArray(), L: f.L, GB: f.GB.toArray(), off: f.off })), ...transfer(join(parts)) };

  function join(parts) {
    const n = parts.reduce((a, p) => a + p.n, 0), m = { n, pos: new Float32Array(n * 3), nor: new Float32Array(n * 3), top: new Float32Array(n), gird: new Float32Array(n), bits: new Uint8Array(n), share: [new Float32Array(n), new Float32Array(n)], parts }; let o = 0, c = 0;
    for (const p of parts) { m.pos.set(p.pos, o * 3); m.nor.set(p.nor, o * 3); m.top.set(p.top, o); m.gird.set(p.gird, o); m.bits.set(p.bits, o); m.share[0].set(p.share[0], o); m.share[1].set(p.share[1], o); p.at = o; o += p.n; c += p.index ? p.index.length : p.n; }
    m.index = new Uint32Array(c); c = 0; for (const p of parts) for (let i = 0, l = p.index ? p.index.length : p.n; i < l; i++) m.index[c++] = p.at + (p.index ? p.index[i] : i); return m;
  }

  function blend(W, o, B, m) { m.fill(0); m[0] = m[4] = m[8] = W[o]; for (let b = 0; b < 7; b++) { const w = W[o + b + 1]; if (!w) continue; const e = B[b]; m[0] += w * e[0]; m[1] += w * e[4]; m[2] += w * e[8]; m[9] += w * e[12]; m[3] += w * e[1]; m[4] += w * e[5]; m[5] += w * e[9]; m[10] += w * e[13]; m[6] += w * e[2]; m[7] += w * e[6]; m[8] += w * e[10]; m[11] += w * e[14]; } }
  function gridOf(P, count, cell, use, g = 1) { const m = new Map(); for (let i = 0; i < count; i++) { if (use && !use(i)) continue; const k = k3(Math.floor(P[i * 3] * g / cell), Math.floor(P[i * 3 + 1] / cell), Math.floor(P[i * 3 + 2] / cell)); const l = m.get(k); l ? l.push(i) : m.set(k, [i]); } return m; }
  function neighbours() { const c = .035, G = gridOf(R.pos, N, c), p = R.pos, m = R.nor; return Array.from({ length: N }, (_, i) => { const a = [], x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], X = Math.floor(x / c), Y = Math.floor(y / c), Z = Math.floor(z / c); for (let q = -1; q <= 1; q++) for (let r = -1; r <= 1; r++) for (let t = -1; t <= 1; t++) for (const j of G.get(k3(X + q, Y + r, Z + t)) || []) if (j !== i && m[i * 3] * m[j * 3] + m[i * 3 + 1] * m[j * 3 + 1] + m[i * 3 + 2] * m[j * 3 + 2] > .3 * 16129) a.push([(p[j * 3] - x) ** 2 + (p[j * 3 + 1] - y) ** 2 + (p[j * 3 + 2] - z) ** 2, j]); return a.sort((a, b) => a[0] - b[0]).slice(0, 8).map(a => a[1]); }); }

  function lay(H, s) {
    const g = s ? -1 : 1, fl = v => v.clone().setX(v.x * g), J0 = fl(H.J), E = fl(H.E), hip = fl(H.hip), m = new Float32Array(12), q = new V(); let J = J0, S = new V(1, 1, 1).multiplyScalar(J.distanceTo(E) / Lm), C = R.clav.clone().sub(R.arm).multiply(S).add(J), out;
    for (let round = 0; round < 3; round++) {
      const L = J.distanceTo(E), d = E.clone().sub(J).normalize(), sc = L / Lm, GB = new Q().setFromUnitVectors(X, d).multiply(R.GT), sB = solve(GB, 0, 0), mB = bones(sB, R.clav, R.arm, Lm), MP = new Float32Array(N * 3), MN = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        let x = R.pos[i * 3], y = R.pos[i * 3 + 1], z = R.pos[i * 3 + 2]; for (let k = 0; k < K; k++) { const c = sB.coef[k] / 32767, o = (k * N + i) * 3; x += c * R.shapes[o]; y += c * R.shapes[o + 1]; z += c * R.shapes[o + 2]; }
        blend(WN, i * NB, mB, m); MP[i * 3] = J.x + (m[0] * x + m[1] * y + m[2] * z + m[9] - R.arm.x) * S.x; MP[i * 3 + 1] = J.y + (m[3] * x + m[4] * y + m[5] * z + m[10] - R.arm.y) * S.y; MP[i * 3 + 2] = J.z + (m[6] * x + m[7] * y + m[8] * z + m[11] - R.arm.z) * S.z;
        const a = R.nor[i * 3], b = R.nor[i * 3 + 1], c = R.nor[i * 3 + 2]; q.set(m[0] * a + m[1] * b + m[2] * c, m[3] * a + m[4] * b + m[5] * c, m[6] * a + m[7] * b + m[8] * c).normalize().toArray(MN, i * 3);
      }
      const near = i => Math.hypot(R.pos[i * 3] - R.arm.x, R.pos[i * 3 + 1] - R.arm.y, R.pos[i * 3 + 2] - R.arm.z) < .1, f = register(MP, MN, g, sc, i => { const x = all.pos[i * 3] * g, y = all.pos[i * 3 + 1]; return x > -.2 * sc && y > hip.y - .05 * sc && y < J0.y + .3 * sc && all.top[i] < .3; }, J, near);
      out = { g, J, hip, L, d, C, sc, GB, sB, hB: bones(sB, C, J, L), MP, MN, off: f.off }; if (round < 2) { S = S.clone().multiply(f.scale); C = R.clav.clone().sub(R.arm).multiply(S).add(J); }
    }
    // The surfaces lie on each other now. From here on it's her own skeleton again: the skin turns around her joints, wherever the artist put them.
    { J = J0; C = H.C ? fl(H.C) : R.clav.clone().sub(R.arm).multiply(S).add(J0); const L = J.distanceTo(E), d = E.clone().sub(J).normalize(), GB = new Q().setFromUnitVectors(X, d).multiply(R.GT), sB = solve(GB, 0, 0); Object.assign(out, { J, C, L, d, GB, sB, hB: bones(sB, C, J, L) }); }
    return out;
  }
  function register(MP, MN, g, sc, use, J, near) {
    const { pos, nor } = all, cell = .03 * sc; let c0 = 0; for (let i = 0; i < total; i++) if (use(i)) c0++; const step = Math.max(1, Math.floor(c0 / 14000)); let c1 = 0; const G = gridOf(pos, total, cell, i => use(i) && c1++ % step === 0, g), joint = J.clone(), scale = new V(1, 1, 1);
    const nearest = (i, rad) => { const x = MP[i * 3], y = MP[i * 3 + 1], z = MP[i * 3 + 2], a = MN[i * 3], b = MN[i * 3 + 1], c = MN[i * 3 + 2], X = Math.floor(x / cell), Y = Math.floor(y / cell), Z = Math.floor(z / cell); let best = ((rad + .5) * cell) ** 2, at = -1; for (let q = -rad; q <= rad; q++) for (let r = -rad; r <= rad; r++) for (let t = -rad; t <= rad; t++) { const l = G.get(k3(X + q, Y + r, Z + t)); if (l) for (const j of l) { const d = (pos[j * 3] * g - x) ** 2 + (pos[j * 3 + 1] - y) ** 2 + (pos[j * 3 + 2] - z) ** 2; if (d < best && a * nor[j * 3] * g + b * nor[j * 3 + 1] + c * nor[j * 3 + 2] >= .5) { best = d; at = j; } } } return at; };
    for (let it = 0; it < 14; it++) {   // as a whole: size and place
      const rows = [[], [], []]; for (let i = 0; i < N; i += 3) { const at = nearest(i, 3); if (at >= 0) for (let e = 0; e < 3; e++) if (Math.abs(MN[i * 3 + e]) > .35) rows[e].push([MP[i * 3 + e], pos[at * 3 + e] * (e ? 1 : g)]); }
      const ft = rows.map((r, e) => { if (r.length < 30) return [1, 0]; let mx = 0, my = 0; for (const [x, y] of r) { mx += x; my += y; } mx /= r.length; my /= r.length; let a = 0, b = 0; for (const [x, y] of r) { a += (x - mx) * (y - my); b += (x - mx) ** 2; } const k = e === 0 ? 1 : clamp(a / b, .93, 1.07); const c = J.getComponent(e); return [k, e === 0 ? 0 : clamp(my - k * mx + (k - 1) * c, -.02 * sc, .02 * sc) - (k - 1) * c]; });   // sized around her own shoulder joint: where the arm begins is up to her skeleton, not to the scan
      for (let i = 0; i < N * 3; i++) { const [k, t] = ft[i % 3]; MP[i] = k * MP[i] + t; } ft.forEach(([k, t], e) => { joint.setComponent(e, k * joint.getComponent(e) + t); scale.setComponent(e, scale.getComponent(e) * k); });
    }
    const base = MP.slice(), move = new Float32Array(N * 3), want = new Float32Array(N * 3), hit = new Uint8Array(N);   // then point by point, held together by their neighbours
    for (const [rad, times] of [[2, 60], [2, 40], [2, 25], [2, 16], [1, 10], [1, 6], [1, 4]]) {
      hit.fill(0); for (let i = 0; i < N; i++) { const at = nearest(i, rad); if (at >= 0) { hit[i] = 1; want[i * 3] = pos[at * 3] * g - base[i * 3]; want[i * 3 + 1] = pos[at * 3 + 1] - base[i * 3 + 1]; want[i * 3 + 2] = pos[at * 3 + 2] - base[i * 3 + 2]; for (let e = 0; e < 3; e++) move[i * 3 + e] = want[i * 3 + e]; } }
      for (let r = 0; r < times; r++) { const b = move.slice(); for (let i = 0; i < N; i++) { const l = links[i]; if (l.length) for (let e = 0; e < 3; e++) { let q = 0; for (const j of l) q += b[j * 3 + e]; move[i * 3 + e] = .4 * b[i * 3 + e] + .6 * q / l.length; } } } for (let i = 0; i < N * 3; i++) MP[i] = base[i] + move[i];
    }
    const a = new V(); let c = 0, off = 0, h = 0; for (let i = 0; i < N; i++) { if (near(i)) { a.x += move[i * 3]; a.y += move[i * 3 + 1]; a.z += move[i * 3 + 2]; c++; } if (hit[i]) { off += Math.hypot(want[i * 3] - move[i * 3], want[i * 3 + 1] - move[i * 3 + 1], want[i * 3 + 2] - move[i * 3 + 2]); h++; } }     return { off: [off / (h || 1) / sc, h / N], joint, scale };
  }

  function transfer(p) {
    const { n, pos, nor } = p, near = weld(pos, p.index, n), attr = new Float32Array(n * 4), mask = new Float32Array(n).fill(-1), recs = []; let count = 0;
    fits.forEach((f, s) => {
      const { g, J, hip, L, d, sc, sB, hB, MP, MN } = f, cell = .06 * sc, G = gridOf(MP, N, cell), ids = [], bI = [], bW = [], pen = (.09 * sc) ** 2, share = p.share[s], m = new Float32Array(12), q = new V();
      for (let i = 0; i < n; i++) {
        const x = pos[i * 3] * g, y = pos[i * 3 + 1], z = pos[i * 3 + 2], t = (x - J.x) * d.x + (y - J.y) * d.y + (z - J.z) * d.z; if (x < -.17 * sc || y < hip.y || y - J.y > 1.1 * L || (t > 1.02 * L && share[i] > .5) || p.top[i] > .7) continue;
        const nx = nor[i * 3] * g, ny = nor[i * 3 + 1], nz = nor[i * 3 + 2], cx = Math.floor(x / cell), cy = Math.floor(y / cell), cz = Math.floor(z / cell); let best = [];
        for (let r = 1; r <= 9 && best.length < 4; r += r < 3 ? 1 : 3) { best = []; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) for (const j of G.get(k3(cx + a, cy + b, cz + c)) || []) { const dd = (MP[j * 3] - x) ** 2 + (MP[j * 3 + 1] - y) ** 2 + (MP[j * 3 + 2] - z) ** 2 + pen * (1 - nx * MN[j * 3] - ny * MN[j * 3 + 1] - nz * MN[j * 3 + 2]) ** 2; if (best.length < 4) { best.push([dd, j]); best.sort((u, v) => u[0] - v[0]); } else if (dd < best[3][0]) { best[3] = [dd, j]; best.sort((u, v) => u[0] - v[0]); } } }
        if (best.length < 4) continue; ids.push(i); let sum = 0; const ww = best.map(b => { const w = 1 / (b[0] / (sc * sc) + 1e-8); sum += w; return w; }); for (let k = 0; k < 4; k++) { bI.push(best[k][1]); bW.push(ww[k] / sum); }
      }
      const c = ids.length; if (!c) return; const w = new Float32Array(c * NB), sh = new Float32Array(c * K * 3), k = K * 3;
      for (let i = 0; i < c; i++) for (let b = 0; b < 4; b++) { const j = bI[i * 4 + b], a = bW[i * 4 + b]; for (let e = 0; e < NB; e++) w[i * NB + e] += a * WN[j * NB + e]; for (let e = 0; e < K; e++) { const o = (e * N + j) * 3, t = (i * K + e) * 3; for (let x = 0; x < 3; x++) sh[t + x] += a * R.shapes[o + x] / 32767 * sc; } }
      for (let i = 0; i < c; i++) { const v = ids[i], f = smooth(-.17, -.09, pos[v * 3] * g / sc) * smooth(0, .09, (pos[v * 3 + 1] - hip.y) / sc) * (1 - smooth(.4, .7, p.top[v])) * (1 - smooth(.85, 1.1, (pos[v * 3 + 1] - J.y) / L)); if (f >= 1) continue; for (let e = 1; e < NB; e++) w[i * NB + e] *= f; let t = 0; for (let e = 1; e < NB; e++) t += w[i * NB + e]; w[i * NB] = 1 - t; for (let e = 0; e < k; e++) sh[i * k + e] *= f; }
      const loc = new Int32Array(n).fill(-1); ids.forEach((v, i) => { loc[v] = i; }); relax(w, NB, ids, loc, near, 14); relax(sh, k, ids, loc, near, 14);
      const u = new Float32Array(c * 3), nu = new Float32Array(c * 3), m3 = new T.Matrix3();
      for (let i = 0; i < c; i++) {
        const v = ids[i], x = pos[v * 3] * g, y = pos[v * 3 + 1], z = pos[v * 3 + 2], t = ((x - J.x) * d.x + (y - J.y) * d.y + (z - J.z) * d.z) / L, a = (1 - smooth(.62, .92, t) * smooth(.3, .7, share[v])) * (1 - smooth(.1, .6, p.top[v])); mask[v] = mask[v] < 0 ? a : Math.min(mask[v], a);
        blend(w, i * NB, hB, m); m3.set(m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8]).invert(); q.set(x - m[9], y - m[10], z - m[11]).applyMatrix3(m3); for (let e = 0; e < K; e++) { const o = (i * K + e) * 3; q.x -= sB.coef[e] * sh[o]; q.y -= sB.coef[e] * sh[o + 1]; q.z -= sB.coef[e] * sh[o + 2]; } q.toArray(u, i * 3); q.set(nor[v * 3] * g, nor[v * 3 + 1], nor[v * 3 + 2]).applyMatrix3(m3).normalize().toArray(nu, i * 3);
      }
      // how each shape tilts the surface, for the light
      const tri = []; { const ix = p.index, cc = ix ? ix.length : n; for (let t = 0; t + 2 < cc; t += 3) { const a = loc[ix ? ix[t] : t], b = loc[ix ? ix[t + 1] : t + 1], e = loc[ix ? ix[t + 2] : t + 2]; if (a >= 0 && b >= 0 && e >= 0) tri.push(a, b, e); } } const same = Int32Array.from(ids, v => loc[near.same[v]]), n0 = normals(u, tri, same, c), tilt = new Float32Array(c * k), up = new Float32Array(c * 3), eps = .01;
      for (let e = 0; e < K; e++) { for (let i = 0; i < c; i++) { const o = (i * K + e) * 3; up[i * 3] = u[i * 3] + eps * sh[o]; up[i * 3 + 1] = u[i * 3 + 1] + eps * sh[o + 1]; up[i * 3 + 2] = u[i * 3 + 2] + eps * sh[o + 2]; } const n1 = normals(up, tri, same, c); for (let i = 0; i < c; i++) for (let x = 0; x < 3; x++) tilt[(i * K + e) * 3 + x] = clamp((n1[i * 3 + x] - n0[i * 3 + x]) / eps, -60, 60); }
      for (let i = 0; i < c; i++) {   // only where this shoulder does anything
        let big = 1 - w[i * NB]; for (let e = 0; e < k; e++) big = Math.max(big, Math.abs(sh[i * k + e]) / sc * .5); const v = ids[i]; if (big < .004) continue;
        const r = new Float32Array(REC * 4); for (let e = 0; e < 8; e++) r[e] = w[i * NB + e]; r[8] = u[i * 3] - pos[v * 3] * g; r[9] = u[i * 3 + 1] - pos[v * 3 + 1]; r[10] = u[i * 3 + 2] - pos[v * 3 + 2]; r[12] = nu[i * 3]; r[13] = nu[i * 3 + 1]; r[14] = nu[i * 3 + 2];
        for (let e = 0; e < K; e++) for (let x = 0; x < 3; x++) { r[16 + e * 8 + x] = sh[(i * K + e) * 3 + x]; r[20 + e * 8 + x] = tilt[(i * K + e) * 3 + x]; } recs.push(r); attr[v * 4 + s] = ++count;
      }
    });
    if (!count) return { parts: parts.map(() => null) };
    const { same } = near, g2 = p.gird.slice(), m2 = mask.slice(); for (let i = 0; i < n; i++) { const a = same[i]; if (a !== i) { g2[a] = Math.max(g2[a], g2[i]); m2[a] = m2[a] < 0 ? m2[i] : m2[i] < 0 ? m2[a] : Math.min(m2[a], m2[i]); } }
    for (let i = 0; i < n; i++) { const a = same[i]; for (const s of [0, 1]) if (a !== i && !attr[i * 4 + s] && attr[a * 4 + s]) attr[i * 4 + s] = attr[a * 4 + s]; }
    for (let i = 0; i < n; i++) { const a = same[i]; attr[i * 4 + 2] = attr[a * 4] || attr[a * 4 + 1] || g2[a] > .004 ? Math.max(0, m2[a]) : 0; attr[i * 4 + 3] = p.bits[i]; }
    const height = Math.ceil(count * REC / WIDE), tex = new Uint16Array(WIDE * height * 4); recs.forEach((r, i) => { const o = i * REC * 4; for (let e = 0; e < r.length; e++) tex[o + e] = half(r[e]); });
    return { tex, height, count, parts: parts.map(q => { const a = attr.slice(q.at * 4, (q.at + q.n) * 4); let any = false; for (let i = 2; i < a.length; i += 4) if (a[i] > 0) { any = true; break; } return any ? { attr: a, F: q.F.toArray(), Fi: q.Fi.toArray() } : null; }) };
  }
}
const f32 = new Float32Array(1), i32 = new Int32Array(f32.buffer);
function half(v) { f32[0] = v; const x = i32[0], s = (x >> 16) & 0x8000, e = ((x >> 23) & 255) - 112; let m = x & 0x7fffff; if (e <= 0) { if (e < -10) return s; m |= 0x800000; const t = 14 - e; return s | (m >> t) + ((m >> (t - 1)) & 1); } if (e >= 31) return s | 0x7bff; return (s | (e << 10) | (m >> 13)) + ((m >> 12) & 1); }
function weld(pos, ix, n) { let size = 0; for (let i = 0; i < n * 3; i++) size = Math.max(size, Math.abs(pos[i])); const tol = size * 6e-5 || 1e-6, m = new Map(), same = new Int32Array(n), key = (x, y, z) => (x + 32768) + 65536 * ((y + 32768) + 65536 * (z + 32768)), c1 = tol * 4;
  for (let i = 0; i < n; i++) { const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], X = Math.floor(x / c1), Y = Math.floor(y / c1), Z = Math.floor(z / c1), fx = x / c1 - X < .5 ? -1 : 1, fy = y / c1 - Y < .5 ? -1 : 1, fz = z / c1 - Z < .5 ? -1 : 1; let at = -1; for (let q = 0; q < 8 && at < 0; q++) { const l = m.get(key(X + (q & 1 ? fx : 0), Y + (q & 2 ? fy : 0), Z + (q & 4 ? fz : 0))); if (l) for (const j of l) if (Math.abs(pos[j * 3] - x) < tol && Math.abs(pos[j * 3 + 1] - y) < tol && Math.abs(pos[j * 3 + 2] - z) < tol) { at = j; break; } } same[i] = at < 0 ? i : at; if (at < 0) { const k = key(X, Y, Z), l = m.get(k); l ? l.push(i) : m.set(k, [i]); } }
  const nb = new Array(n).fill(null), c = ix ? ix.length : n, at = i => same[ix ? ix[i] : i]; for (let t = 0; t + 2 < c; t += 3) { const a = at(t), b = at(t + 1), d = at(t + 2); (nb[a] ||= new Set()).add(b).add(d); (nb[b] ||= new Set()).add(a).add(d); (nb[d] ||= new Set()).add(a).add(b); } return { same, nb }; }
function relax(a, k, ids, loc, near, times) { const sum = new Float32Array(k), lists = ids.map(v => { const l = near.nb[near.same[v]]; return l ? [...l].map(x => loc[x]).filter(x => x >= 0) : []; }), own = ids.map((v, i) => { const s = loc[near.same[v]]; return s < 0 ? i : s; }); for (let r = 0; r < times; r++) { const b = a.slice(); for (let i = 0; i < ids.length; i++) { const l = lists[i]; if (!l.length) continue; sum.fill(0); for (const j of l) for (let e = 0; e < k; e++) sum[e] += b[j * k + e]; const o = own[i] * k; for (let e = 0; e < k; e++) a[i * k + e] = .5 * b[o + e] + .5 * sum[e] / l.length; } } }
function normals(p, tri, same, n) { const o = new Float32Array(n * 3); for (let t = 0; t < tri.length; t += 3) { const a = tri[t] * 3, b = tri[t + 1] * 3, d = tri[t + 2] * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[d] - p[a], vy = p[d + 1] - p[a + 1], vz = p[d + 2] - p[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (let e = 0; e < 3; e++) { const i = tri[t + e], s = (same[i] < 0 ? i : same[i]) * 3; o[s] += x; o[s + 1] += y; o[s + 2] += z; } } for (let i = 0; i < n; i++) { const s = same[i] < 0 ? i : same[i]; if (s !== i) { o[i * 3] = o[s * 3]; o[i * 3 + 1] = o[s * 3 + 1]; o[i * 3 + 2] = o[s * 3 + 2]; } } for (let i = 0; i < n * 3; i += 3) { const l = Math.hypot(o[i], o[i + 1], o[i + 2]) || 1; o[i] /= l; o[i + 1] /= l; o[i + 2] /= l; } return o; }
