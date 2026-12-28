// V6.36.0 Body Studio: carries the body shapes of the Anny model (NAVER LABS, Apache 2.0, from MakeHuman data, CC0) over to any character.
// Every point of her is looked up on the Anny body: first by the bones it hangs on (each bone has its own place, length and thickness), then by
// the nearest skin. How that skin moves with a slider, turned back into her own size, is how her point moves. Clothes are looked up the same way.
// - She is measured in her rest pose, in one go between two pictures (rest()), so nobody sees it. The rest is done in small bites (nap()).
// - Her skeleton is never changed. Whatever would move a joint is taken out of the shape again (keep), so she bends where her bones are.
// - layer(name) works a shape out once and keeps it; mix() only adds layers up. That is what makes the slider quick.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pause = () => new Promise(r => setTimeout(r));
const LIMBS = [['thighL', 'hipL', 'kneeL', 'leftUpperLeg', 'leftLowerLeg'], ['calfL', 'kneeL', 'footL', 'leftLowerLeg', 'leftFoot'], ['thighR', 'hipR', 'kneeR', 'rightUpperLeg', 'rightLowerLeg'], ['calfR', 'kneeR', 'footR', 'rightLowerLeg', 'rightFoot'],
  ['armL', 'armL', 'elbowL', 'leftUpperArm', 'leftLowerArm'], ['foreL', 'elbowL', 'handL', 'leftLowerArm', 'leftHand'], ['armR', 'armR', 'elbowR', 'rightUpperArm', 'rightLowerArm'], ['foreR', 'elbowR', 'handR', 'rightLowerArm', 'rightHand']];
const SEG = ['torso', ...LIMBS.map(l => l[0]), 'head', 'handL', 'handR', 'footL', 'footR'], ix = Object.fromEntries(SEG.map((s, i) => [s, i])), NS = SEG.length;
const OWNER = { hips: 'torso', spine: 'torso', chest: 'torso', upperChest: 'torso', neck: 'torso', leftShoulder: 'torso', rightShoulder: 'torso', leftUpperLeg: 'thighL', leftLowerLeg: 'calfL', rightUpperLeg: 'thighR', rightLowerLeg: 'calfR', leftUpperArm: 'armL', leftLowerArm: 'foreL', rightUpperArm: 'armR', rightLowerArm: 'foreR', head: 'head', leftHand: 'handL', rightHand: 'handR', leftFoot: 'footL', rightFoot: 'footR' };
const PINS = ['hips', 'neck', 'kneeL', 'kneeR', 'footL', 'footR', 'armL', 'armR', 'elbowL', 'elbowR', 'handL', 'handR'];   // places that have to stay where her bones are
const AT = 9;   // slices along the torso
const pct = (a, p) => { if (!a.length) return NaN; a.sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(p * a.length))]; };

export async function fit(T, her, body, say = () => { }, rest = f => f()) {
  let t0 = performance.now(); const nap = async t => { if (performance.now() - t0 < 7) return; if (t) say(t); await pause(); t0 = performance.now(); };
  let H, owner, segOf, packs, stats, P; const v = new T.Vector3(), V = (x, y, z) => new T.Vector3(x, y, z), J = Object.fromEntries(Object.entries(body.joints).map(([k, q]) => [k, V(...q)]));
  rest(() => {
  H = {};
  her.root.updateMatrixWorld(true); const at = n => her.bone(n)?.getWorldPosition(V());
  for (const n of ['hips', 'neck', 'head', ...LIMBS.flatMap(l => [l[3], l[4]])]) { H[n] = at(n); } H.neck ||= H.head;
  if (!H.leftUpperLeg || !H.rightUpperLeg || !H.leftUpperArm || !H.head) throw Error('bones');
  owner = new Map(); for (const n in OWNER) { const b = her.bone(n); if (b) owner.set(b, ix[OWNER[n]]); }
  segOf = b => { const from = b; while (b && !owner.has(b)) b = b.parent; const s = b ? owner.get(b) : 0; owner.set(from, s); return s; };

  // 1. all her points, where they stand now, and which bones hold them
  packs = new Map(); stats = { tris: 0, points: 0, pieces: 0, loose: 0, heavy: false };
  her.root.traverse(o => {
    if (!o.isMesh || !o.geometry?.attributes.position) return; stats.pieces++; stats.tris += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3;
    if (!o.isSkinnedMesh || !o.skeleton || !o.geometry.attributes.skinWeight) { stats.loose++; return; }
    const k = o.geometry.attributes.position; if (packs.has(k)) packs.get(k).meshes.push(o); else packs.set(k, { meshes: [o] });
  });
  P = []; const M = new T.Matrix4(), S = new T.Matrix4();
  for (const [attr, p] of packs) {
    const o = p.meshes[0], g = o.geometry, n = p.n = attr.count, sk = o.skeleton, si = g.attributes.skinIndex, sw = g.attributes.skinWeight; stats.points += n;
    p.old = new Float32Array(n * 3); p.w = new Float32Array(n * NS); p.world = new Float32Array(n * 3); p.inv = new Float32Array(n * 9); p.used = new Uint8Array(n);
    for (const m of p.meshes) { const ind = m.geometry.index; if (ind) for (let i = 0; i < ind.count; i++) p.used[ind.getX(i)] = 1; else p.used.fill(1); }
    const mats = sk.bones.map((b, i) => b ? new T.Matrix4().multiplyMatrices(b.matrixWorld, sk.boneInverses[i]).multiply(o.bindMatrix) : null), seg = sk.bones.map(b => b ? segOf(b) : 0), e = S.elements;
    for (let i = 0; i < n; i++) {
      e.fill(0); let sum = 0; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (!(w > 0)) continue; const b = si.getComponent(i, k), m = mats[b]; if (!m) continue; sum += w; for (let q = 0; q < 16; q++) e[q] += m.elements[q] * w; p.w[i * NS + seg[b]] += w; }
      if (!sum) { S.copy(o.matrixWorld); p.w[i * NS] = 1; } else { for (let q = 0; q < 16; q++) e[q] /= sum; for (let s = 0; s < NS; s++) p.w[i * NS + s] /= sum; }
      v.fromBufferAttribute(attr, i); p.old.set([v.x, v.y, v.z], i * 3); v.applyMatrix4(S); p.world.set([v.x, v.y, v.z], i * 3);
      M.copy(S); const m3 = new T.Matrix3().setFromMatrix4(M); if (Math.abs(m3.determinant()) < 1e-18) m3.identity(); else m3.invert(); p.inv.set(m3.elements, i * 9);
    }
    p.attr = attr; P.push(p);
  }
  if (!P.length) throw Error('skin');
  });
  await nap();

  // 2. how each part of her compares with the same part of the Anny body
  const N = body.n, A = body.neutral, cls = new Uint8Array(N); for (let i = 0; i < N; i++) cls[i] = body.head[i] > .35 || body.ends[i] > .55 ? 9 : body.arm[i] > .5 ? 2 : 1;
  const tor = (top, hipL, hipR) => { const o = hipL.clone().add(hipR).multiplyScalar(.5); return { o, h: Math.max(.05, top.y - o.y) }; };
  const tA = tor(J.armL.clone().add(J.armR).multiplyScalar(.5), J.hipL, J.hipR), tH = tor(H.leftUpperArm.clone().add(H.rightUpperArm).multiplyScalar(.5), H.leftUpperLeg, H.rightUpperLeg);
  const legs = (J.hipL.y - J.footL.y) / Math.max(.05, H.leftUpperLeg.y - (H.leftFoot?.y ?? 0));
  const slice = (f, t) => { const b = Array.from({ length: AT }, () => [[], [], []]); f((x, y, z) => { const s = Math.round(((y - t.o.y) / t.h + .2) / 1.25 * (AT - 1)); if (s >= 0 && s < AT) { b[s][0].push(Math.abs(x - t.o.x)); b[s][1].push(z); } }); return b.map(q => q[0].length > 5 ? { w: pct(q[0], .88), f: pct(q[1], .9), k: pct(q[1], .1) } : null); };
  const sA = slice(f => { for (let i = 0; i < N; i++) if (cls[i] === 1) f(A[i * 3], A[i * 3 + 1], A[i * 3 + 2]); }, tA);
  const sH = slice(f => { for (const p of P) for (let i = 0; i < p.n; i++) if (p.used[i] && p.w[i * NS] + p.w[i * NS + ix.thighL] + p.w[i * NS + ix.thighR] > .7) f(p.world[i * 3], p.world[i * 3 + 1], p.world[i * 3 + 2]); }, tH);
  let sl = sA.map((a, i) => { const h = sH[i]; if (!a || !h) return null; const da = (a.f - a.k) / 2, dh = Math.max(.02, (h.f - h.k) / 2); return { x: clamp(a.w / Math.max(.02, h.w), .5, 2.2), z: clamp(da / dh, .5, 2.2), ca: (a.f + a.k) / 2, ch: (h.f + h.k) / 2 }; });
  const ok = sl.map((s, i) => s && i).filter(i => i != null); if (!ok.length) throw Error('torso'); sl = sl.map((s, i) => s || sl[ok.reduce((b, k) => Math.abs(k - i) < Math.abs(b - i) ? k : b, ok[0])]);
  sl = sl.map((s, i) => { const a = sl[Math.max(0, i - 1)], b = sl[Math.min(AT - 1, i + 1)], o = {}; for (const k in s) o[k] = (a[k] + 2 * s[k] + b[k]) / 4; return o; });
  const row = t => { const u = clamp((t + .2) / 1.25) * (AT - 1), i = Math.min(AT - 2, u | 0), k = u - i, o = {}; for (const q in sl[0]) o[q] = sl[i][q] + (sl[i + 1][q] - sl[i][q]) * k; return o; };
  const frame = (a, b) => { const y = b.clone().sub(a), L = y.length(); y.normalize(); const z = V(0, 0, 1).addScaledVector(y, -y.z).normalize(), x = V().crossVectors(y, z); return { a, L, x, y, z }; };
  const limb = LIMBS.map(([name, a, b, ha, hb]) => {
    if (!H[ha] || !H[hb]) return null; const fA = frame(J[a], J[b]), fH = frame(H[ha], H[hb]), rad = (x, y, z, f) => { v.set(x, y, z).sub(f.a); const t = v.dot(f.y); return t > .15 * f.L && t < .85 * f.L ? Math.hypot(v.dot(f.x), v.dot(f.z)) : -1; }, rA = [], rH = [], arm = /arm|fore/.test(name), side = name.endsWith('L') ? 1 : -1;
    for (let i = 0; i < N; i++) if (cls[i] === (arm ? 2 : 1) && A[i * 3] * side > 0) { const r = rad(A[i * 3], A[i * 3 + 1], A[i * 3 + 2], fA); if (r >= 0 && r < .16) rA.push(r); }
    for (const p of P) for (let i = 0; i < p.n; i++) if (p.used[i] && p.w[i * NS + ix[name]] > .7) { const r = rad(p.world[i * 3], p.world[i * 3 + 1], p.world[i * 3 + 2], fH); if (r >= 0) rH.push(r); }
    const s = rH.length > 8 ? clamp(pct(rA, .6) / Math.max(.008, pct(rH, .6)), .5, 2.4) : fA.L / fH.L;
    // from her to Anny and back, as 3x3
    const q = new T.Matrix3(), B = (f, sx, sy) => new T.Matrix3().set(f.x.x * sx, f.y.x * sy, f.z.x * sx, f.x.y * sx, f.y.y * sy, f.z.y * sx, f.x.z * sx, f.y.z * sy, f.z.z * sx);
    q.multiplyMatrices(B(fA, s, fA.L / fH.L), B(fH, 1, 1).transpose()); const pin = n => PINS.indexOf(n); return { i: ix[name], j0: a.startsWith('hip') ? 0 : pin(a), j1: pin(b), fA, fH, q, qi: q.clone().invert(), side, arm };
  }).filter(Boolean);

  // 3. her points on the Anny body, and the skin nearest to each
  const C = .04, grid = new Map(), key = (x, y, z) => (x + 64) * 65536 + (y + 64) * 256 + z + 64; for (let i = 0; i < N; i++) if (cls[i] !== 9) { const k = key(Math.floor(A[i * 3] / C), Math.floor(A[i * 3 + 1] / C), Math.floor(A[i * 3 + 2] / C)); grid.has(k) ? grid.get(k).push(i) : grid.set(k, [i]); }
  const hold = new Float64Array(12), K = 10, bi = new Int32Array(K), bd = new Float64Array(K), q3 = new T.Matrix3(); let done = 0;
  for (const p of P) {
    p.ni = new Uint16Array(p.n * K); p.nw = new Float32Array(p.n * K); p.back = new Float32Array(p.n * 9); p.ci = new Uint8Array(p.n * 4); p.cw = new Float32Array(p.n * 4);
    for (let i = 0; i < p.n; i++) {
      if (!p.used[i]) continue; const W = p.w.subarray(i * NS, i * NS + NS), X = p.world[i * 3], Y = p.world[i * 3 + 1], Z = p.world[i * 3 + 2]; 
      const free = 1 - W[ix.head] - W[ix.handL] - W[ix.handR] - W[ix.footL] - W[ix.footR]; hold.fill(0); if (free < .002) continue;
      let x = 0, y = 0, z = 0, sum = 0, armW = 0; q3.elements.fill(0); const add = (w, px, py, pz, m) => { sum += w; x += px * w; y += py * w; z += pz * w; for (let k = 0; k < 9; k++) q3.elements[k] += m[k] * w; };
      if (W[0] > 0) { const dy = Y - tH.o.y, t = dy / tH.h, r = row(t), sy = dy < 0 ? legs : tA.h / tH.h; add(W[0], (X - tH.o.x) * r.x, tA.o.y + dy * sy, r.ca + (Z - r.ch) * r.z, [1 / r.x, 0, 0, 0, 1 / sy, 0, 0, 0, 1 / r.z]); const u = clamp((y / sum - tA.o.y) / (J.neck.y - tA.o.y)); hold[0] += W[0] * (1 - u); hold[1] += W[0] * u; }
      for (const l of limb) { const w = W[l.i]; if (!(w > 0)) continue; v.set(X, Y, Z).sub(l.fH.a).applyMatrix3(l.q).add(l.fA.a); const t = clamp((v.x - l.fA.a.x) * l.fA.y.x / l.fA.L + (v.y - l.fA.a.y) * l.fA.y.y / l.fA.L + (v.z - l.fA.a.z) * l.fA.y.z / l.fA.L); hold[l.j0] += w * (1 - t); hold[l.j1] += w * t; add(w, v.x, v.y, v.z, l.qi.elements); if (l.arm) armW += w; }
      if (sum) for (let k = 0; k < 4; k++) { let b = 0; for (let j = 1; j < hold.length; j++) if (hold[j] > hold[b]) b = j; p.ci[i * 4 + k] = b; p.cw[i * 4 + k] = hold[b] / sum; hold[b] = 0; }
      if (!sum) continue; x /= sum; y /= sum; z /= sum; for (let k = 0; k < 9; k++) p.back[i * 9 + k] = q3.elements[k] / sum * free;
      const want = armW / sum > .5 ? 2 : 1, cx = Math.floor(x / C), cy = Math.floor(y / C), cz = Math.floor(z / C), side = want === 1 && y < J.hipL.y - .08 ? (W[ix.thighL] + W[ix.calfL] > W[ix.thighR] + W[ix.calfR] ? 1 : W[ix.thighR] + W[ix.calfR] > 0 ? -1 : 0) : 0; bd.fill(1e9); bi.fill(-1);
      for (let r = 0; r < 14; r++) {   // rings of cells, until nothing nearer can come
        for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) { if (Math.max(Math.abs(a), Math.abs(b), Math.abs(c)) !== r) continue; const cell = grid.get(key(cx + a, cy + b, cz + c)); if (!cell) continue;
          for (const j of cell) { if (cls[j] !== want || side && A[j * 3] * side < -.004) continue; const d = (A[j * 3] - x) ** 2 + (A[j * 3 + 1] - y) ** 2 + (A[j * 3 + 2] - z) ** 2; if (d >= bd[K - 1]) continue; let q = K - 1; while (q > 0 && bd[q - 1] > d) { bd[q] = bd[q - 1]; bi[q] = bi[q - 1]; q--; } bd[q] = d; bi[q] = j; } }
        if (bi[0] >= 0 && Math.sqrt(bd[K - 1]) < r * C) break;
      }
      let tot = 0; const s2 = 2 * (.012 + .35 * Math.sqrt(bd[0])) ** 2; for (let k = 0; k < K; k++) if (bi[k] >= 0) tot += p.nw[i * K + k] = Math.exp(-(bd[k] - bd[0]) / s2); for (let k = 0; k < K; k++) if (bi[k] >= 0) { p.ni[i * K + k] = bi[k]; p.nw[i * K + k] /= tot; }
      if ((++done & 63) === 0) await nap(Math.round(done / stats.points * 100));
    }
  }
  // 4. for the light on her skin: points that lie on top of each other count as one
  await nap(); const weld = new Map(); let nw = 0; for (const p of P) { p.id = new Int32Array(p.n); for (let i = 0; i < p.n; i++) { const k = `${Math.round(p.world[i * 3] * 8000)},${Math.round(p.world[i * 3 + 1] * 8000)},${Math.round(p.world[i * 3 + 2] * 8000)}`; let q = weld.get(k); if (q == null) weld.set(k, q = nw++); p.id[i] = q; } }
  const near = (name, r) => { const o = [], j = J[name]; for (let i = 0; i < N; i++) if (Math.hypot(A[i * 3] - j.x, A[i * 3 + 1] - j.y, A[i * 3 + 2] - j.z) < r) o.push(i); return o; };
  const spots = [[...near('hipL', .13), ...near('hipR', .13)], near('neck', .075), ...['knee', 'foot', 'arm', 'elbow', 'hand'].flatMap((k, i) => [near(k + 'L', [.075, .05, .085, .055, .035][i]), near(k + 'R', [.075, .05, .085, .055, .035][i])])];
  const plain = (a, n) => a && a.isBufferAttribute && !a.isInterleavedBufferAttribute && a.array instanceof Float32Array && !a.normalized && a.itemSize === 3 ? a : null;
  for (const p of P) {
    const g0 = p.meshes[0].geometry, no = g0.attributes.normal; p.pos = plain(p.attr) || new T.BufferAttribute(new Float32Array(p.old), 3);
    if (no) { p.n0 = new Float32Array(p.n * 3); for (let i = 0; i < p.n; i++) { p.n0[i * 3] = no.getX(i); p.n0[i * 3 + 1] = no.getY(i); p.n0[i * 3 + 2] = no.getZ(i); } p.nor = plain(no) || new T.BufferAttribute(new Float32Array(p.n0), 3); }
    for (const m of p.meshes) { if (m.geometry.attributes.position !== p.pos) m.geometry.setAttribute('position', p.pos); if (p.nor && m.geometry.attributes.normal !== p.nor) m.geometry.setAttribute('normal', p.nor); }
    p.now = new Float32Array(p.world);
  }
  const lights = new Float32Array(nw * 3), first = new Float32Array(nw * 3);
  const shade = out => { out.fill(0); for (const p of P) for (const m of p.meshes) { const g = m.geometry.index, c = g ? g.count : p.n, q = p.now, id = p.id; for (let t = 0; t + 2 < c; t += 3) { const a = g ? g.getX(t) : t, b = g ? g.getX(t + 1) : t + 1, d = g ? g.getX(t + 2) : t + 2, a3 = a * 3, b3 = b * 3, d3 = d * 3, ux = q[b3] - q[a3], uy = q[b3 + 1] - q[a3 + 1], uz = q[b3 + 2] - q[a3 + 2], wx = q[d3] - q[a3], wy = q[d3 + 1] - q[a3 + 1], wz = q[d3 + 2] - q[a3 + 2], x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx; for (const e of [id[a] * 3, id[b] * 3, id[d] * 3]) { out[e] += x; out[e + 1] += y; out[e + 2] += z; } } } for (let i = 0; i < nw; i++) { const e = i * 3, l = Math.hypot(out[e], out[e + 1], out[e + 2]) || 1; out[e] /= l; out[e + 1] /= l; out[e + 2] /= l; } };
  shade(first);

  // One shape at full strength, as what it does to every point and to the light on it. Points it doesn't touch aren't kept
  const layers = new Map();
  async function layer(name) {
    if (layers.has(name)) return layers.get(name); const D = body.shape(name), L = P.map(() => null);
    const pin = spots.map((l, q) => { const o = [0, 0, 0]; for (const i of l) for (let a = q < 2 ? 1 : 0; a < 3; a++) o[a] += D[i * 3 + a] / l.length; return o; });
    const move = new Map(); for (const p of P) {
      const X = new Float32Array(p.n * 3), { ni, nw: w, back: b, now, world, ci, cw } = p; move.set(p, X); now.set(world);
      for (let i = 0; i < p.n; i++) {
        if (!p.used[i]) continue; let x = 0, y = 0, z = 0; for (let k = i * 10, e = k + 10; k < e; k++) { const f = w[k]; if (!f) continue; const j = ni[k] * 3; x += D[j] * f; y += D[j + 1] * f; z += D[j + 2] * f; }
        for (let k = i * 4, e = k + 4; k < e; k++) { const f = cw[k]; if (!f) continue; const q = pin[ci[k]]; x -= q[0] * f; y -= q[1] * f; z -= q[2] * f; }
        const r = i * 9, e = i * 3; X[e] = b[r] * x + b[r + 3] * y + b[r + 6] * z; X[e + 1] = b[r + 1] * x + b[r + 4] * y + b[r + 7] * z; X[e + 2] = b[r + 2] * x + b[r + 5] * y + b[r + 8] * z; now[e] += X[e]; now[e + 1] += X[e + 1]; now[e + 2] += X[e + 2];
        if ((i & 2047) === 2047) await nap();
      }
    }
    shade(lights); await nap();
    for (let q = 0; q < P.length; q++) {
      const p = P[q], X = move.get(p), inv = p.inv, id = []; for (let i = 0; i < p.n; i++) { const e = i * 3, d = p.id[i] * 3; if (Math.abs(X[e]) + Math.abs(X[e + 1]) + Math.abs(X[e + 2]) > 2e-5 || Math.abs(lights[d] - first[d]) + Math.abs(lights[d + 1] - first[d + 1]) + Math.abs(lights[d + 2] - first[d + 2]) > .004) id.push(i); }
      const at = Uint32Array.from(id), dp = new Float32Array(at.length * 3), dn = new Float32Array(at.length * 3);
      for (let k = 0; k < at.length; k++) {
        const i = at[k], e = i * 3, r = i * 9, d = p.id[i] * 3, o = k * 3, a = X[e], b = X[e + 1], c = X[e + 2], s = Math.cbrt(Math.abs(inv[r] * (inv[r + 4] * inv[r + 8] - inv[r + 5] * inv[r + 7]) - inv[r + 3] * (inv[r + 1] * inv[r + 8] - inv[r + 2] * inv[r + 7]) + inv[r + 6] * (inv[r + 1] * inv[r + 5] - inv[r + 2] * inv[r + 4]))) || 1, x = (lights[d] - first[d]) / s, y = (lights[d + 1] - first[d + 1]) / s, z = (lights[d + 2] - first[d + 2]) / s;
        for (let m = 0; m < 3; m++) { dp[o + m] = inv[r + m] * a + inv[r + 3 + m] * b + inv[r + 6 + m] * c; dn[o + m] = inv[r + m] * x + inv[r + 3 + m] * y + inv[r + 6 + m] * z; }
        if ((k & 4095) === 4095) await nap();
      }
      L[q] = { at, dp, dn };
    }
    layers.set(name, L); return L;
  }
  // want: { name: how much }. Only what changed since the last time is added; clean: everything from the start, so nothing can add up wrongly
  let have = {};
  function mix(want, clean) {
    if (clean) { for (const p of P) { p.pos.array.set(p.old); p.nor?.array.set(p.n0); } have = {}; }
    let any = !!clean; for (const n of new Set([...Object.keys(want), ...Object.keys(have)])) {
      const L = layers.get(n), d = (want[n] || 0) - (have[n] || 0); if (!L || !d) continue; have[n] = want[n] || 0; any = true;
      for (let q = 0; q < P.length; q++) { const { at, dp, dn } = L[q], o = P[q].pos.array, m = P[q].nor?.array; for (let k = 0, j = 0; k < at.length; k++, j += 3) { const e = at[k] * 3; o[e] += dp[j] * d; o[e + 1] += dp[j + 1] * d; o[e + 2] += dp[j + 2] * d; if (m) { m[e] += dn[j] * d; m[e + 1] += dn[j + 1] * d; m[e + 2] += dn[j + 2] * d; } } }
    }
    if (any) for (const p of P) { p.pos.needsUpdate = true; if (p.nor) p.nor.needsUpdate = true; }
  }
  for (const p of P) { p.w = null; }
  return { layer, mix, has: n => layers.has(n), stats };
}
