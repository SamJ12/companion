// V6.28.21 Hand Meets Hip: in "Grab and throw" she stands with one hand on her hip. Every character has other hips, so where that hand lands is
// worked out on her own body, once, while the picture is still black (measure). The recording stays what it is; what it needs is a small
// change of the arm's way that is spread over the whole movement (a table), so the hand arrives when it always did and never stops or jumps.
//   her body   the skin around her waist and hips as it is in that pose, seen from the middle of her body: how far out it is, in every direction
//              and at every height. Clothes don't count, unless they lie close, like jeans or a sweater (the hand lies on them) or there is no skin under them.
//   her palm   lies flat on it, as high between hip and shoulder as in the recording; the fingers bend until each one touches
//   the way    where the hand would go through a wide hip coming or going, it passes a little further out
// While the hand lies there it goes with her pelvis, so it doesn't slide when she breathes. Per picture: one arm, twelve finger joints.
import { materialKind } from './contact-fit.js?v=flow52';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, RAD = Math.PI / 180, glide = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * x * (10 + x * (6 * x - 15)); };
const FINGERS = ['Index', 'Middle', 'Ring', 'Little'], JOINTS = ['Proximal', 'Intermediate', 'Distal'], THUMB = ['Metacarpal', 'Proximal', 'Distal'], NOT = /cloth|skirt|dress|coat|cape|belt|bag|hair|tail|ribbon|strap/i;
// the hand in the recording: from the pelvis to the wrist, as a share of the way up to the shoulder
const HIGH = .25;
// ---------- how far out her body is. a: the direction, 0 = straight to her right, + = to the front. y: height over her hips
const NA = 25, A0 = -120 * RAD, DA = 10 * RAD, NY = 34;
export function makeMap(low, high) {
  const DY = (high - low) / (NY - 1), lay = [0, 1, 2].map(() => new Float32Array(NA * NY)), R = new Float32Array(NA * NY);
  const put = (kind, x, y, z) => { const j = Math.round((y - low) / DY); if (j < 0 || j >= NY) return; const i = Math.round((Math.atan2(z, x) - A0) / DA); if (i < 0 || i >= NA) return; const r = Math.hypot(x, z), n = j * NA + i; if (r > lay[kind][n]) lay[kind][n] = r; };
  function fill(m) {   // gaps between points: from their neighbours; then a little smoother, like something soft under a hand
    const seen = m.reduce((n, r) => n + (r > 0), 0); if (seen < NA * NY * .15) return false;
    for (let pass = 0; pass < 40; pass++) { let open = 0; const c = m.slice(); for (let j = 0; j < NY; j++) for (let i = 0; i < NA; i++) { const n = j * NA + i; if (c[n] > 0) continue; let s = 0, w = 0; for (const [a, b] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) if (a >= 0 && a < NA && b >= 0 && b < NY && c[b * NA + a] > 0) { s += c[b * NA + a]; w++; } if (w) m[n] = s / w; else open++; } if (!open) break; }
    return true;
  }
  function done() {
    const has = i => lay[i].some(r => r > 0) && fill(lay[i]), skin = has(2), other = has(1), cloth = has(0); if (!skin && !other && !cloth) return false; const base = skin ? lay[2] : other ? lay[1] : lay[0];
    for (let n = 0; n < R.length; n++) { let r = base[n]; for (const [m, ok] of [[lay[1], skin && other], [lay[0], (skin || other) && cloth]]) if (ok) { const d = m[n] - r; if (d > 0) r += d * (1 - glide(.035, .060, d)); } R[n] = r; }
    const c = R.slice(); for (let j = 0; j < NY; j++) for (let i = 0; i < NA; i++) { let s = 0, w = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const p = i + a, q = j + b; if (p < 0 || p >= NA || q < 0 || q >= NY) continue; const k = (a ? 1 : 2) * (b ? 1 : 2); s += c[q * NA + p] * k; w += k; } R[j * NA + i] = s / w; } return true;
  }
  const at = (a, y) => { const x = clamp((a - A0) / DA, 0, NA - 1.001), z = clamp((y - low) / DY, 0, NY - 1.001), i = Math.floor(x), j = Math.floor(z), u = x - i, w = z - j, n = j * NA + i; return mix(mix(R[n], R[n + 1], u), mix(R[n + NA], R[n + NA + 1], u), w); };
  // the way straight out of the skin at a place; out: [right, up, front]
  function normal(a, y, out) { const r = at(a, y), ra = (at(a + .17, y) - at(a - .17, y)) / .34, ry = (at(a, y + .02) - at(a, y - .02)) / .04, c = Math.cos(a), s = Math.sin(a), t = -ra / r; out[0] = c - t * s; out[1] = -ry; out[2] = s + t * c; const l = Math.hypot(...out); out[0] /= l; out[1] /= l; out[2] /= l; return out; }
  const o = [0, 0, 0];
  // how far a ball is from her skin (below 0: in it)
  const gap = (x, y, z, r) => { const a = Math.atan2(z, x), n = normal(a, y, o); return (Math.hypot(x, z) - at(a, y)) * Math.max(.3, n[0] * Math.cos(a) + n[2] * Math.sin(a)) - r; };
  return { put, done, at, normal, gap };
}

export function hipTouch(V, Q, limb) {
  const v = Array.from({ length: 8 }, () => new V()), q = Array.from({ length: 5 }, () => new Q()), Z = new V(0, 0, 1);
  const world = (n, w) => { n.parent.getWorldQuaternion(q[4]).invert(); n.quaternion.copy(q[4].multiply(w)).normalize(); n.updateWorldMatrix(false, true); };
  // her skin around the hips, and how thick her hand is
  function read(A, S, map, inn, k) {
    const h = A.vrm.humanoid, raw = new Map(), hand = {}, inv = {}; for (const [n, b] of Object.entries(h.rawHumanBones || h.humanBones)) if (b?.node) raw.set(b.node, n);
    for (const n of ['rightHand', ...FINGERS.flatMap(f => JOINTS.map(j => 'right' + f + j)), ...THUMB.map(j => 'rightThumb' + j)]) { const b = h.getNormalizedBoneNode(n); if (b) { b.updateWorldMatrix(true, false); inv[n] = b.matrixWorld.clone().invert(); hand[n] = []; } }
    const p = new V(), tri = [], parts = []; A.vrm.scene.traverse(o => { if (!o.isSkinnedMesh || !o.skeleton || !o.geometry?.attributes?.skinWeight) return; for (let x = o; x; x = x.parent) if (!x.visible) return; const mats = [].concat(o.material), g = o.geometry, n = g.index?.count ?? g.attributes.position.count; for (const r of g.groups.length ? g.groups : [{ start: 0, count: n, materialIndex: 0 }]) { const m = mats[r.materialIndex] || mats[0]; if (!m || m.visible === false || /outline/i.test(m.name || '') || m.isOutline) continue; parts.push([o, materialKind(o, m), r.start, Math.min(n, r.start + r.count)]); } });
    const total = parts.reduce((n, x) => n + x[3] - x[2], 0), every = 3 * Math.max(1, Math.ceil(total / 600000)), known = new Map();
    for (const [o, kind, from, to] of parts) {
      const g = o.geometry, { skinIndex: si, skinWeight: sw } = g.attributes; let K = known.get(o.skeleton); if (!K) known.set(o.skeleton, K = o.skeleton.bones.map(b => { for (; b; b = b.parent) { if (raw.has(b)) return raw.get(b); if (NOT.test(b.name)) return ''; } return ''; }));
      const spot = new Map(), get = i => {   // a point of the skin: [right, up, front], or 0 when it isn't part of this
        let s = spot.get(i); if (s !== undefined) return s; let w = 0, b = ''; for (let c = 0; c < 4; c++) { const x = sw.getComponent(i, c); if (x > w) { w = x; b = K[si.getComponent(i, c)]; } } s = 0;
        if (hand[b]) { if (hand[b].length < 2500) { o.getVertexPosition(i, p).applyMatrix4(o.matrixWorld).applyMatrix4(inv[b]); hand[b].push([p.x, p.y, p.z]); } }
        else if (/^(hips|spine|chest|leftUpperLeg|rightUpperLeg)$/.test(b)) { o.getVertexPosition(i, p).applyMatrix4(o.matrixWorld); if (isFinite(p.x + p.y + p.z)) s = inn(p, []); } spot.set(i, s); return s;
      };
      for (let j = from; j + 2 < to; j += every) { for (let c = 0; c < 3; c++) tri[c] = get(g.index ? g.index.getX(j + c) : j + c); const [a, b, c] = tri; if (!a || !b || !c) continue; const e = Math.max(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]), Math.hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2])), n = clamp(Math.ceil(e / .012), 1, 14); for (let x = 0; x <= n; x++) for (let y = 0; y <= n - x; y++) { const s = x / n, t = y / n, r = 1 - s - t; map.put(kind, a[0] * r + b[0] * s + c[0] * t, a[1] * r + b[1] * s + c[1] * t, a[2] * r + b[2] * s + c[2] * t); } }
    }
    const pick = (l, x) => l.sort((a, b) => a - b)[Math.floor(l.length * x)], thick = (n, d) => { const l = hand[n]; if (!l || l.length < 6) return d; return clamp(pick(l.map(p => Math.hypot(p[1], p[2])), .7), .003 * k, .014 * k); };
    const kn = h.getNormalizedBoneNode('rightMiddleProximal')?.position, L = kn ? kn.length() : .08 * k, flat = (hand.rightHand || []).filter(p => { const f = kn ? (p[0] * kn.x + p[1] * kn.y + p[2] * kn.z) / L : Math.abs(p[0]); return f > .3 * L && f < 1.05 * L && p[1] < 0; }).map(p => -p[1]), palm = flat.length > 8 ? clamp(pick(flat, .93), .006 * k, .022 * k) : .013 * k; return { palm, thick };
  }
  // A: the app. pose(c): puts her where she is at c, fingers too. on, off: when the hand comes to lie there and when it leaves, in seconds of the take
  function measure(A, S, pose, on, off) {
    const N = S.n, s = A.S, k = S.k, H = N.rightHand, h = A.vrm.humanoid, mid = (on + off) / 2, bone = n => h.getNormalizedBoneNode(n), F = FINGERS.map(f => JOINTS.map(j => bone('right' + f + j))), T = THUMB.map(j => bone('rightThumb' + j)); if (!N.rightUpperArm || !N.rightLowerArm || !H || !N.rightUpperLeg) return null;
    // everything is seen from her pelvis: right, up, front, from the middle between the hip joints' depth
    const O = new V(), P = new Q(), back = new Q(), here = () => { N.hips.getWorldPosition(O); N.hips.getWorldQuaternion(P); back.copy(P).invert(); }, inn = (p, out) => { v[0].copy(p).sub(O).applyQuaternion(back); out[0] = -s * v[0].x; out[1] = v[0].y; out[2] = s * v[0].z - S.deep; return out; }, out = (a, p) => p.set(-s * a[0], a[1], s * (a[2] + S.deep)).applyQuaternion(P).add(O), turnOut = (n, p) => p.set(-s * n[0], n[1], s * n[2]);
    S.deep = 0; pose(mid); A.vrm.humanoid.update(); A.vrm.scene.updateMatrixWorld(true); here(); const w3 = [0, 0, 0]; inn(N.rightUpperLeg.getWorldPosition(v[1]), w3); S.deep = w3[2];
    const up = inn(N.rightUpperArm.getWorldPosition(v[1]), [])[1], map = makeMap(-.20 * k, up * .95), R = read(A, S, map, inn, k); if (!map.done()) return null;
    // the palm: turned until it lies flat, at its height, then in (or out) until it touches
    const local = (n, o = []) => { inn(n.getWorldPosition(v[1]), o); return o; }, W = local(H), n = [0, 0, 0], quat = back.clone().multiply(H.getWorldQuaternion(q[0])), knuckles = F.map(f => f[0]).filter(Boolean).map(b => b.getWorldPosition(new V()).sub(H.getWorldPosition(v[1])).applyQuaternion(q[1].copy(H.getWorldQuaternion(q[0])).invert())); if (!knuckles.length) return null;
    const middle = knuckles.reduce((a, b) => a.add(b), new V()).multiplyScalar(1 / knuckles.length), touch = [...knuckles.map(b => b.clone().multiplyScalar(.94)), middle.clone().multiplyScalar(.55), middle.clone().multiplyScalar(.2)], pt = [0, 0, 0], see = (l, at, o) => { v[2].copy(l).applyQuaternion(quat); o[0] = at[0] - s * v[2].x; o[1] = at[1] + v[2].y; o[2] = at[2] + s * v[2].z; return o; };
    const place = [W[0], HIGH * up, W[2]];
    for (let turn = 0; turn < 4; turn++) {
      see(middle.clone().multiplyScalar(.55), place, pt); const a = Math.atan2(pt[2], pt[0]); map.normal(a, pt[1], n); const want = turnOut(n, v[3]).negate(), palm = v[4].set(0, -1, 0).applyQuaternion(quat); q[2].setFromUnitVectors(palm, want); const g = 2 * Math.acos(clamp(Math.abs(q[2].w))), most = (turn ? 12 : 38) * RAD; if (g > most) q[2].slerp(q[3].identity(), 1 - most / g); quat.premultiply(q[2]);
      let lo = -.2 * k, hi = .3 * k; const c = Math.cos(a), sn = Math.sin(a), x0 = place[0], z0 = place[2]; const clear = t => { place[0] = x0 + c * t; place[2] = z0 + sn * t; let m = 9; for (const l of touch) { see(l, place, pt); m = Math.min(m, map.gap(...pt, R.palm)); } return m; }; for (let i = 0; i < 22; i++) { const t = (lo + hi) / 2; if (clear(t) < -.002 * k) lo = t; else hi = t; } clear(hi);
    }
    // with the hand there: every finger bends (or opens) until its skin touches, the thumb too
    const set = () => { limb(N.rightUpperArm, N.rightLowerArm, H, out(place, v[5]), 1); world(H, q[0].copy(P).multiply(quat)); }; set(); const add = [], o = [0, 0, 0], free = (b, to, r) => { b.getWorldPosition(v[6]); if (to.isVector3) v[7].copy(to).applyQuaternion(b.getWorldQuaternion(q[0])).add(v[6]); else to.getWorldPosition(v[7]); let m = 9; for (const t of [.5, 1]) { inn(v[5].copy(v[6]).lerp(v[7], t), o); m = Math.min(m, map.gap(...o, r)); } return m; };
    // one curve from the knuckle to the tip: each joint bends until any part of the finger beyond it touches, so none has to bend back
    F.forEach((f, i) => { const r = JOINTS.map((j, x) => R.thick('right' + FINGERS[i] + j, .007 * k) * (x ? .95 : 1)), end = f[2]?.position.clone().multiplyScalar(.85), left = j => { let m = 9; for (let x = j; x < 3; x++) if (f[x]) m = Math.min(m, free(f[x], f[x + 1] || end || new V(-s * .02 * k, 0, 0), r[x])); return m; }; for (let j = 0; j < 3; j++) { const b = f[j]; if (!b) { add.push(0); continue; } const was = b.quaternion.clone(), at = a => { b.quaternion.copy(was).multiply(q[1].setFromAxisAngle(Z, s * a * RAD)); b.updateWorldMatrix(false, true); return left(j) + .0012 * k; }, most = [24, 20, 14][j], least = [-24, -14, -8][j]; let a = 0; if (at(0) < 0) while (a > least && at(a) < 0) a -= .5; else while (a < most && at(a + .5) > 0) a += .5; at(a); add.push(a); } });
    let thumb = 0; const lift = new V(); if (T.every(Boolean)) { const t = T[0], was = t.quaternion.clone(), tip = T[2].position.clone().multiplyScalar(.85), r = R.thick('rightThumbDistal', .008 * k), dir = T[2].getWorldPosition(new V()).sub(t.getWorldPosition(v[1])).normalize(); inn(T[2].getWorldPosition(v[1]), o); map.normal(Math.atan2(o[2], o[0]), o[1], n); lift.crossVectors(dir, turnOut(n, v[3]).applyQuaternion(P)).normalize().applyQuaternion(t.getWorldQuaternion(q[0]).invert()); const at = a => { t.quaternion.copy(was).multiply(q[1].setFromAxisAngle(lift, a * RAD)); t.updateWorldMatrix(false, true); return Math.min(free(T[1], T[2], r), free(T[2], tip, r)); }; if (at(0) < 0) while (thumb < 34 && at(thumb) < 0) thumb++; else while (thumb > -22 && at(thumb - 1) > 0) thumb--; at(thumb); }
    // the way there and back: how much further out it has to pass, evened out so that nobody sees it
    const from = on - 1.0, to = off + 1.35, rate = 30, n2 = Math.ceil((to - from) * rate) + 1, need = new Float32Array(n2), w = c => glide(on - .75, on, c) * (1 - glide(off, off + .62, c)), rot = new Q();
    for (let i = 0; i < n2; i++) { const c = from + i / rate, u = w(c); pose(c); N.hips.updateWorldMatrix(true, true); here(); const e = local(H), p = e.map((x, j) => mix(x, place[j], u)); rot.copy(back).multiply(H.getWorldQuaternion(q[0])).slerp(quat, u); let m = 0; for (const l of [...touch, middle.clone().multiplyScalar(1.7)]) { v[2].copy(l).applyQuaternion(rot); m = Math.max(m, .010 * k * (1 - u) - map.gap(p[0] - s * v[2].x, p[1] + v[2].y, p[2] + s * v[2].z, R.palm)); } need[i] = Math.min(.16 * k, m) * (1 - glide(.985, 1, u)); }
    const wide = need.map((_, i) => { let m = 0; for (let j = Math.max(0, i - 3); j <= Math.min(n2 - 1, i + 3); j++) m = Math.max(m, need[j]); return m; }), soft = need.map((_, i) => { let x = 0, y = 0; for (let j = -7; j <= 7; j++) { const g = Math.exp(-j * j / 14); x += g * (wide[i + j] || 0); y += g; } const c = i / rate; return x / y * glide(0, .25, c) * glide(0, .35, (n2 - 1) / rate - c); });   // it begins and ends at nothing
    return { place, quat, add, thumb, lift, F, T, w, from, to, rate, n: n2, soft, map, R, W, gaps: () => { here(); const l = {}; l.palm = Math.min(...touch.map(t => { v[5].copy(t).applyQuaternion(H.getWorldQuaternion(q[0])).add(H.getWorldPosition(v[1])); return map.gap(...inn(v[5], o), R.palm); })); F.forEach((f, i) => { l[FINGERS[i]] = +(free(f[2], f[2].position.clone().multiplyScalar(.85), R.thick('right' + FINGERS[i] + 'Distal', .007 * k)) * 1000).toFixed(1); }); l.palm = +(l.palm * 1000).toFixed(1); return l; } };
  }
  const e = [0, 0, 0], O = new V(), P = new Q();
  // the arm, after the recording has set it
  function arm(S, s, c) {
    const M = S.lay; if (!M || c <= M.from || c >= M.to) return; const N = S.n, H = N.rightHand, u = M.w(c), x = (c - M.from) * M.rate, i = Math.min(Math.floor(x), M.n - 2), f = x - i, t = f * f * (3 - 2 * f), far = mix(M.soft[i], M.soft[i + 1], f); if (u <= 0 && far < 1e-5) return;
    N.hips.updateWorldMatrix(true, true); N.hips.getWorldPosition(O); N.hips.getWorldQuaternion(P); H.getWorldQuaternion(q[3]); v[0].copy(H.getWorldPosition(v[1])).sub(O).applyQuaternion(q[2].copy(P).invert()); e[0] = mix(-s * v[0].x, M.place[0], u); e[1] = mix(v[0].y, M.place[1], u); e[2] = mix(s * v[0].z - S.deep, M.place[2], u);
    const r = Math.hypot(e[0], e[2]) || 1, g = 1 + far / r; v[5].set(-s * e[0] * g, e[1], s * (e[2] * g + S.deep)).applyQuaternion(P).add(O); limb(N.rightUpperArm, N.rightLowerArm, H, v[5], 1); world(H, q[3].slerp(q[0].copy(P).multiply(M.quat), u));
  }
  // the fingers, after their curves
  function fingers(S, s, c) { const M = S.lay; if (!M || c <= M.from || c >= M.to) return; const u = M.w(c); if (u <= 0) return; for (let f = 0, i = 0; f < 4; f++) for (let j = 0; j < 3; j++, i++) { const b = M.F[f][j]; if (b && M.add[i]) b.quaternion.multiply(q[1].setFromAxisAngle(Z, s * M.add[i] * u * RAD)); } if (M.thumb) M.T[0].quaternion.multiply(q[1].setFromAxisAngle(M.lift, M.thumb * u * RAD)); }
  return { measure, arm, fingers };
}
