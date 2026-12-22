// V6.9.3 Picture to Pose: finds a person in a photo and turns them into a pose for the editor (pose-editor.js).
// Runs entirely on the device with Google's MediaPipe Pose (Apache-2.0, beta/pose-ai/); the photo never leaves it.
// The AI gives 33 body points in 3D; from those come the bone rotations, in the same T-pose convention as our clips.
import { BONES } from './pose-editor.js?v=61014';

// ---- small vector and rotation helpers (columns of a rotation = where our X, Y and Z axes point)
const sub = (a, b) => a.map((x, i) => x - b[i]), add = (a, b) => a.map((x, i) => x + b[i]), mul = (a, k) => a.map(x => x * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a), unit = a => mul(a, 1 / (len(a) || 1)), mid = (a, b) => mul(add(a, b), 0.5);
function quat(x, y, z) {   // from three axes
  const [a, b, c] = [x, y, z], t = a[0] + b[1] + c[2]; let q;
  if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [(b[2] - c[1]) / s, (c[0] - a[2]) / s, (a[1] - b[0]) / s, s / 4]; }
  else if (a[0] > b[1] && a[0] > c[2]) { const s = Math.sqrt(1 + a[0] - b[1] - c[2]) * 2; q = [s / 4, (b[0] + a[1]) / s, (c[0] + a[2]) / s, (b[2] - c[1]) / s]; }
  else if (b[1] > c[2]) { const s = Math.sqrt(1 + b[1] - a[0] - c[2]) * 2; q = [(b[0] + a[1]) / s, s / 4, (c[1] + b[2]) / s, (c[0] - a[2]) / s]; }
  else { const s = Math.sqrt(1 + c[2] - a[0] - b[1]) * 2; q = [(c[0] + a[2]) / s, (c[1] + b[2]) / s, s / 4, (a[1] - b[0]) / s]; }
  return norm(q);
}
const norm = q => { const n = Math.hypot(...q) || 1; return q.map(x => x / n); }, inv = q => [-q[0], -q[1], -q[2], q[3]];
const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const rotv = (q, v) => { const u = q.slice(0, 3), t = mul(cross(u, v), 2); return add(add(v, mul(t, q[3])), cross(u, t)); };
const ID = [0, 0, 0, 1];
function part(a, b, k) { let d = a.reduce((s, x, i) => s + x * b[i], 0); if (d < 0) { b = mul4(b, -1); d = -d; } if (d > 0.9995) return norm(a.map((x, i) => x + (b[i] - x) * k)); const t = Math.acos(d), s = Math.sin(t); return norm(a.map((x, i) => (x * Math.sin((1 - k) * t) + b[i] * Math.sin(k * t)) / s)); }
const mul4 = (q, k) => q.map(x => x * k), angle = q => 2 * Math.acos(Math.min(1, Math.abs(q[3])));
const limit = (parent, q, deg) => { const r = qm(inv(parent), q), a = angle(r), m = deg * Math.PI / 180; return a > m ? qm(parent, part(ID, r, m / a)) : q; };
const between = (a, b) => { const d = dot(a, b); if (d < -0.9999) return [0, 0, 1, 0]; return norm([...cross(a, b), 1 + d]); };
// a rotation from its main axis and a second one that is straightened to fit
const fromYX = (y, x) => { y = unit(y); x = unit(sub(x, mul(y, dot(x, y)))); return quat(x, y, cross(x, y)); };
const fromXY = (x, y) => { x = unit(x); y = unit(sub(y, mul(x, dot(x, y)))); return quat(x, y, cross(x, y)); };

// 33 points (x right in the picture, y down, z away from the camera, metres) -> { pose, missing }
// flat: the same points in the picture (0..1). Hidden points are the AI's guess and still used; points outside the picture are not.
export function poseFrom(points, flat) {
  const P = points.map(p => [p.x, -p.y, -p.z]), inside = k => !flat || (flat[k].x > -0.04 && flat[k].x < 1.04 && flat[k].y > -0.04 && flat[k].y < 1.04), seen = (...i) => i.every(inside);
  const sure = (...i) => i.every(k => inside(k) && (points[k].visibility ?? 1) > 0.35), part2 = (label, ...i) => { if (!sure(...i)) missing.push(label); };
  const W = {}, missing = [];
  const hipM = mid(P[23], P[24]), shM = mid(P[11], P[12]), up = sub(shM, hipM), hx = sub(P[23], P[24]), sx = sub(P[11], P[12]);
  W.hips = fromYX(up, hx); W.upperChest = limit(W.hips, fromYX(up, sx), 60);
  W.spine = part(W.hips, W.upperChest, 1 / 3); W.chest = part(W.hips, W.upperChest, 2 / 3);
  const ex = sub(P[7], P[8]), face = sub(P[0], mid(P[7], P[8]));   // ears and nose; the nose sits a little below the ears
  { const x = unit(ex), z0 = unit(sub(face, mul(x, dot(face, x)))), y0 = cross(z0, x), a = 0.30, z = add(mul(z0, Math.cos(a)), mul(y0, Math.sin(a))); W.head = limit(W.upperChest, quat(x, cross(z, x), z), 70); }
  W.neck = part(W.upperChest, W.head, 0.5);
  for (const [s, k] of [['left', 0], ['right', 1]]) {
    const S = k ? -1 : 1, i = n => n + k, C = W.upperChest;
    // arm: the elbow bends forward, so the bend tells how the arm is turned; when it is straight, keep it natural
    const sh = P[i(11)], el = P[i(13)], wr = P[i(15)], T = [S, 0, 0];
    part2(s + ' arm', i(13), i(15));
    if (seen(i(13))) {
      const a = unit(sub(el, sh)), d = unit(sub(wr, el)), ease = qm(between(rotv(C, T), a), C), h = mul(cross(a, d), -S);
      W[s + 'Shoulder'] = part(C, ease, 0.12);
      W[s + 'UpperArm'] = fromXY(mul(a, S), add(mul(rotv(ease, [0, 1, 0]), 0.25), h));
      const y = add(mul(rotv(W[s + 'UpperArm'], [0, 1, 0]), 0.25), h);
      W[s + 'LowerArm'] = seen(i(15)) ? fromXY(mul(d, S), y) : W[s + 'UpperArm'];
      const f = W[s + 'LowerArm'], tip = sub(mid(P[i(19)], P[i(17)]), wr), side = sub(P[i(19)], P[i(17)]);
      if (sure(i(15), i(17), i(19)) && len(side) > 0.01) { const x = unit(mul(tip, S)), hand = limit(f, fromXY(x, cross(side, x)), 85); W[s + 'LowerArm'] = twist(f, hand, mul(d, S), 0.5); W[s + 'Hand'] = limit(W[s + 'LowerArm'], hand, 50); }
      else W[s + 'Hand'] = f;
    } else {
      W[s + 'Shoulder'] = C; const q = qm(C, norm([0, 0, -S * Math.sin(0.61), Math.cos(0.61)])); W[s + 'UpperArm'] = W[s + 'LowerArm'] = W[s + 'Hand'] = q;
    }
    // leg: the knee only bends backwards
    const hp = P[i(23)], kn = P[i(25)], an = P[i(27)], H = W.hips;
    part2(s + ' leg', i(25), i(27));
    if (seen(i(25))) {
      const a = unit(sub(kn, hp)), hasShin = seen(i(27)), d = hasShin ? unit(sub(an, kn)) : a, ease = qm(between(rotv(H, [0, -1, 0]), a), H), h = cross(a, d);
      W[s + 'UpperLeg'] = fromYX(mul(a, -1), add(mul(rotv(ease, [1, 0, 0]), 0.35), h));
      W[s + 'LowerLeg'] = fromYX(mul(d, -1), rotv(W[s + 'UpperLeg'], [1, 0, 0]));
      const L = W[s + 'LowerLeg'], toe = sub(P[i(31)], P[i(29)]);
      if (hasShin && sure(i(29), i(31)) && len(toe) > 0.03) {
        // measured on known poses: the toe point reads about 25 degrees too low
        const z0 = unit(toe), x0 = rotv(L, [1, 0, 0]), x = unit(sub(x0, mul(z0, dot(x0, z0)))), z = add(mul(z0, Math.cos(0.43)), mul(cross(z0, x), Math.sin(0.43))); W[s + 'Foot'] = limit(L, quat(x, cross(z, x), z), 45); } else W[s + 'Foot'] = L;
    } else { W[s + 'UpperLeg'] = W[s + 'LowerLeg'] = W[s + 'Foot'] = H; }
    W[s + 'Toes'] = W[s + 'Foot'];
  }
  const up1 = { spine: 'hips', chest: 'spine', upperChest: 'chest', neck: 'upperChest', head: 'neck' }, q = {};
  for (const b of BONES) {
    const m = b.match(/^(left|right)(.*)$/), par = m ? { Shoulder: 'upperChest', UpperArm: m[1] + 'Shoulder', LowerArm: m[1] + 'UpperArm', Hand: m[1] + 'LowerArm', UpperLeg: 'hips', LowerLeg: m[1] + 'UpperLeg', Foot: m[1] + 'LowerLeg', Toes: m[1] + 'Foot' }[m[2]] : up1[b];
    q[b] = par ? norm(qm(inv(W[par]), W[b])) : W[b];
  }
  return { pose: { p: [0, 1, 0], q }, missing };
}
// turn a bone around its own length, part of the way towards another rotation (a forearm rolls with the hand)
function twist(q, to, axis, k) { const r = qm(to, inv(q)), a = unit(axis), t = norm([...mul(a, dot(r, a)), r[3]]); return qm(part(ID, t[3] < 0 ? mul4(t, -1) : t, k), q); }

// ---- the AI
let lib = null;
const base = new URL('./pose-ai/', import.meta.url).href;
function script() {
  return lib ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + 'pose.js'; s.crossOrigin = 'anonymous'; s.onload = () => ok(window.Pose); s.onerror = () => { lib = null; no(Error('load')); }; document.head.append(s); });
}
export async function photo(file, max = 1024) {   // upright and small enough
  const url = URL.createObjectURL(file);
  try {
    const im = new Image(); im.src = url; await im.decode(); const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c;
  } finally { URL.revokeObjectURL(url); }
}
// at: where the wanted person is in the picture (0..1), for pictures with several people
export async function detect(whole, at, complexity = 1) {
  let canvas = whole, x0 = 0, w = whole.width;
  if (at) {
    w = Math.round(Math.min(whole.width, Math.max(whole.width * 0.3, whole.height * 0.45))); x0 = Math.round(Math.max(0, Math.min(whole.width - w, at.x * whole.width - w / 2)));
    canvas = document.createElement('canvas'); canvas.width = w; canvas.height = whole.height; canvas.getContext('2d').drawImage(whole, -x0, 0);
  }
  const Pose = await script(), p = new Pose({ locateFile: f => base + f });
  try {
    p.setOptions({ modelComplexity: complexity, staticImageMode: true, smoothLandmarks: false, enableSegmentation: false, minDetectionConfidence: 0.4 });
    let out = null; p.onResults(r => out = { world: r.poseWorldLandmarks, flat: r.poseLandmarks });
    await p.initialize(); await p.send({ image: canvas });
    if (out?.world?.length !== 33) return null;
    return { world: out.world, flat: out.flat.map(p => ({ ...p, x: (p.x * w + x0) / whole.width })) };
  } finally { try { await p.close(); } catch { } }   // give the memory back
}
