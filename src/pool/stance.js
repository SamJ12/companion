// How she gets down on a shot, strokes the cue and comes up again. The body comes from a pose made in the app's pose editor (the
// "Medium hit" tag). On top of it the joints that have to be exact are solved every frame: her feet step and stay planted, the
// bridge hand lies on the cloth, the cue runs through it, and the forearm swings from a still elbow, like a pendulum.
import * as THREE from 'three';
import { BED } from './scene.js';
import { R } from './physics.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), D = Math.PI / 180, clamp = THREE.MathUtils.clamp;
const ease = x => { x = clamp(x, 0, 1); return x * x * x * (10 + x * (-15 + 6 * x)); }, part = (u, a, b) => ease((u - a) / (b - a));
export const POSES = {
  // ball: where the cue ball is, seen from her spot (ahead, to her right). Feet: ahead, to her left, turned out.
  medium: { root: [.03, -.30], ball: [.885, .20], feet: { left: [.2, .17, 4], right: [-.2, -.16, -42] }, bridge: .285, grip: .86, rise: .08, wrist: .075, pitch: -22, bend: 0, tuck: .062,
    pose: {"p":[0.0769,0.895,-0.3957],"q":{"hips":[0.3929,-0.2364,0.1053,0.8824],"spine":[0.1442,0.0122,-0.0401,0.9887],"chest":[0.1442,0.0122,-0.0401,0.9887],"upperChest":[0.1442,0.0122,-0.0401,0.9887],"neck":[-0.3906,0.0343,-0.0509,0.9185],"head":[-0.3225,0.0283,-0.042,0.9452],"leftShoulder":[0,0,0,1],"leftUpperArm":[-0.5551,-0.1474,0.428,0.6978],"leftLowerArm":[0,-0.7246,0,0.6892],"leftHand":[-0.2191,0.5609,0.0974,0.7924],"leftUpperLeg":[-0.6507,-0.0267,0.1552,0.7429],"leftLowerLeg":[0.2801,0,0,0.96],"leftFoot":[0.0571,0.3177,-0.1399,0.9361],"leftToes":[0,0,0,1],"rightShoulder":[0,0,0,1],"rightUpperArm":[0.4505,-0.1812,0.5559,0.6747],"rightLowerArm":[0,0.8388,0,0.5445],"rightHand":[-0.0853,-0.2941,0.2967,-0.9046],"rightUpperLeg":[-0.5927,0.0444,-0.1513,0.7898],"rightLowerLeg":[0.3708,0,0,0.9287],"rightFoot":[-0.1272,-0.2023,0.1715,0.9558],"rightToes":[0,0,0,1]}} }
};
const WHEN = { hips: [.12, .92], spine: [.22, .96], chest: [.26, .98], upperChest: [.3, 1], neck: [.2, .98], head: [.2, .98], leftShoulder: [.2, .9], rightShoulder: [.2, .9] };

export const SEAT = -.017, SIDE = .012;                      // the cue lies in her curled fingers: a little below the palm, on its inner side
const Y = V(0, 1, 0), t1 = Q(), t2 = Q(), v1 = V();
const setWorld = (node, q) => { node.parent.getWorldQuaternion(t1).invert(); node.quaternion.copy(t1.multiply(q)); node.updateWorldMatrix(false, true); };
// the frame of the shot: ahead, right, and a turn given for someone facing +Z
const frame = s => { const f = s.f, yaw = Math.atan2(f.x, f.z), Yq = Q().setFromAxisAngle(Y, yaw), Yi = Yq.clone().invert(); return { f, r: V(-f.z, 0, f.x), yaw, Yq, turn: q => Yq.clone().multiply(q).multiply(Yi) }; };

// far: how much further from the ball than the pose was made for
export function spot(style, bx, bz, f, k, far = 0) { const P = POSES[style], r = V(-f.z, 0, f.x); return V(bx, 0, bz).addScaledVector(f, -(P.ball[0] + far) * k).addScaledVector(r, -P.ball[1] * k); }

// Does this shot suit her stance? Measured: how much room she has at the table's edge, a flat place on the cloth for her bridge hand, no
// ball where that hand and arm go. Gives how much further back she stands (0 is as posed), or null.
export function fits(style, bx, bz, aim, k, wall, tilt, balls, OX, OZ) {
  const P = POSES[style], f = V(Math.cos(aim), 0, Math.sin(aim)), r = V(-f.z, 0, f.x); if (tilt > .16) return null;
  for (const far of [0, .03, -.03, .06, -.06, .09, .12]) {
    const p = spot(style, bx, bz, f, k, far), X = Math.abs(p.x) - OX, Z = Math.abs(p.z) - OZ, out = Math.max(X, Z), slant = X > Z ? Math.abs(f.z) : Math.abs(f.x); if (out < .25 + slant * .08 || out > .45) continue;
    const b = (P.bridge + far) * k; if (wall - b < .02 + slant * .09) continue;
    const C = V(bx, 0, bz).addScaledVector(f, .035 - b).addScaledVector(r, -.045 * k); let free = true;
    for (const o of balls) { if (o.s || !o.n) continue; const dx = o.x - C.x, dz = o.z - C.z, back = clamp(-(dx * f.x + dz * f.z), 0, wall), side = dx * r.x + dz * r.z; if (Math.hypot(dx, dz) < .125 || (back > 0 && Math.hypot(dx + f.x * back, dz + f.z * back) < .11) || (back > 0 && side < 0 && side > -.2)) { free = false; break; } }
    if (free) return far;
  }
  return null;
}
// u: 0 standing, 1 down on the shot
export function body(h, s, u) {
  const P = POSES[s.style], n = h.n, S = h.S, F = frame(s), k = h.k, H = h.hipH, root = h.root.position, q0 = h.vrm.humanoid.normalizedHumanBonesRoot.getWorldQuaternion(Q());
  h.root.updateWorldMatrix(true, true);
  const feet = ['left', 'right'].map(sd => ({ sd, p: n[sd + 'Foot'].getWorldPosition(V()), q: n[sd + 'Foot'].getWorldQuaternion(Q()) }));
  for (const b in WHEN) { const node = n[b] || h.vrm.humanoid.getNormalizedBoneNode(b), q = P.pose.q[b]; if (node && q) node.quaternion.slerp(t1.set(q[0] * S, q[1], q[2] * S, q[3]).normalize(), part(u, ...WHEN[b])); }
  if (P.bend) { const w = part(u, .3, 1); h.e2 ??= Q(); for (const b of ['spine', 'chest']) if (n[b]) n[b].quaternion.multiply(t1.setFromAxisAngle(v1.set(S, 0, 0), P.bend * w)); if (n.head) n.head.quaternion.multiply(t1.setFromAxisAngle(v1.set(S, 0, 0), -P.bend * 2 * w)); }
  const e = part(u, .08, .94), p = P.pose.p; n.hips.position.lerp(v1.set(S * (p[0] * H - P.root[0] * k), p[1] * H + P.rise * k, S * (p[2] * H - P.root[1] * k)), e); n.hips.updateWorldMatrix(true, true);
  // the feet: first the left one steps forward, then the right one back and out. Each lifts, travels and is set down.
  feet.forEach(({ sd, p: from, q }, i) => {
    const [ahead, left, out] = P.feet[sd], [a, b] = i ? [.34, .74] : [.04, .42], m = part(u, a, b), x = clamp((u - a) / (b - a), 0, 1);
    const to = V(root.x, from.y, root.z).addScaledVector(F.f, ahead * k).addScaledVector(F.r, -left * k), at = from.clone().lerp(to, m); at.y += Math.sin(Math.PI * x) ** 2 * .055 * k;
    const yaw = Q().setFromAxisAngle(Y, out * D), flat = F.turn(yaw).multiply(q0), rot = q.clone().slerp(flat, m), pitch = Math.sin(Math.PI * x) * .22 * Math.cos(Math.PI * x);
    rot.premultiply(t2.setFromAxisAngle(F.r, -pitch)); leg(h, sd, at, rot, V(0, 0, 1).applyQuaternion(Q().setFromAxisAngle(Y, F.yaw + out * D * m)), Q().setFromAxisAngle(Y, out * D * .8 * m).multiply(q0), part(u, 0, .12));
  });
}
function leg(h, sd, T, foot, pole, base, w) {
  const u = h.n[sd + 'UpperLeg'], l = h.n[sd + 'LowerLeg'], f = h.n[sd + 'Foot'], k1 = u.quaternion.clone(), k2 = l.quaternion.clone(), k3 = f.quaternion.clone();
  const A = u.getWorldPosition(V()), a = A.distanceTo(l.getWorldPosition(V())), b = l.getWorldPosition(V()).distanceTo(f.getWorldPosition(V())), d = T.clone().sub(A), L = clamp(d.length(), .2, (a + b) * .998); d.normalize();
  const c = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1), pp = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), K = A.clone().addScaledVector(d, c * a).addScaledVector(pp, Math.sqrt(1 - c * c) * a), E = A.clone().addScaledVector(d, L);
  const aim = (node, child, dir) => { const rest = child.position.clone().normalize().applyQuaternion(base); setWorld(node, Q().setFromUnitVectors(rest, dir).multiply(base)); };
  aim(u, l, K.clone().sub(A).normalize()); aim(l, f, E.clone().sub(K).normalize()); setWorld(f, foot);
  if (w < 1) { u.quaternion.copy(k1.slerp(u.quaternion, w)); l.quaternion.copy(k2.slerp(l.quaternion, w)); f.quaternion.copy(k3.slerp(f.quaternion, w)); u.updateWorldMatrix(false, true); }
}

// The arms and the cue. Gives back where the cue is: its tip, and the way it points.
export function hands(h, s, u, held, out) {
  const P = { ...POSES[s.style] }, F = frame(s), k = h.k, n = h.n, A = h.arm.right, reachR = A.l + (.075 + SEAT) * k, q0 = h.q0, tilt = s.tilt || .1;
  P.bridge += s.ext || 0; P.grip += s.ext || 0;
  const ball = V(s.bx, BED + R + (s.up || 0), s.bz), back = V(-s.f.x * Math.cos(tilt), Math.sin(tilt), -s.f.z * Math.cos(tilt)), on = q => ball.clone().addScaledVector(back, q);
  // the right arm at the moment of the hit: hand on the cue, elbow above it
  const sh = h.shoulder('right'), H0 = on(P.grip * k), d = H0.clone().sub(sh), L = clamp(d.length(), .1, (A.u + reachR) * .995); d.normalize(); const c = clamp((A.u * A.u + L * L - reachR * reachR) / (2 * A.u * L), -1, 1);
  const pole = V(0, 1, 0).addScaledVector(F.r, .28).addScaledVector(F.f, -.55), pp = pole.addScaledVector(d, -pole.dot(d)).normalize(), E0 = sh.clone().addScaledVector(d, c * A.u).addScaledVector(pp, Math.sqrt(1 - c * c) * A.u);
  // the swing: the forearm turns about the still elbow
  const arm = H0.clone().sub(E0), hand = E0.clone().add(arm.applyAxisAngle(F.r, -(s.pull || 0) / reachR)), bridge = on(P.bridge * k), G = P.grip * k - R;
  const dir = bridge.clone().sub(hand).normalize();
  // on the way down: the upright cue tips forward onto its line while the hand goes back to where it will stroke from
  const m = part(u, .08, .7), palm = held.clone().lerp(hand, m).addScaledVector(F.r, Math.sin(Math.PI * m) * .05 * k);
  out.hand = palm; out.pole = E0.clone().sub(sh.clone().add(hand).multiplyScalar(.5)).normalize(); out.k = m; out.elbow = E0; out.len += (G - out.len) * m; out.dir = u >= 1 ? dir : tip(out.dir, dir, part(u, .06, .7));
  // the bridge hand: flat on the cloth just left of the cue, fingers spread, thumb up against it
  const lb = part(u, .38, .92), wr = on(P.bridge * k + .085 * k).addScaledVector(F.r, -P.tuck * k); wr.y = BED + P.wrist * k; { const from = h.n.leftHand.getWorldPosition(V()), top = from.clone().lerp(wr, .45); top.y = BED + .3 * k; const e = lb, i = 1 - e; out.wrist = u >= 1 ? wr : from.multiplyScalar(i * i).addScaledVector(top, 2 * i * e).addScaledVector(wr, e * e); } out.left = part(u, .36, .52); out.leftQ = F.turn(Q().setFromAxisAngle(Y, -84 * D).multiply(Q().setFromAxisAngle(V(0, 0, 1), P.pitch * D))).multiply(q0);
  return out;
}
// from one way of pointing to another, along the shortest turn
export const tip = (a, b, w) => a.clone().applyQuaternion(Q().slerp(t2.setFromUnitVectors(a, b), w)).normalize();
// Upright: where her hand holds it, ahead, to her right, and how high.
export const CARRY = { f: .17, r: .27, y: .9 };
// Her right hand around the cue: C is the point it holds, dir the way to the tip. The thumb always points to the tip and the palm
// faces her, so between upright and the shot the hand only turns with the stick. k: 0 upright, 1 on the shot.
export function grip(h, C, dir, f, r, O, k, w) {
  const n = h.n, S = h.S, K = h.k, bones = [n.rightUpperArm, n.rightLowerArm, n.rightHand], was = bones.map(b => b.quaternion.clone());
  const e = O ? O.elbow.clone().sub(C).normalize() : V(0, 1, 0); h.reach('right', C.clone().addScaledVector(e, SEAT * K).addScaledVector(r, SIDE * K), O ? O.pole : V(0, .75, 0).addScaledVector(r, .25).addScaledVector(f, -1));
  if (!O || k < 1) {
    const shot = n.rightHand.getWorldQuaternion(Q()), N = r.clone().negate(); N.addScaledVector(dir, -N.dot(dir)).normalize(); const X = N.clone().cross(dir);
    const rot = Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, N, dir)).multiply(Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(-S), V(0, -1), V(0, 0, S))).invert()).slerp(shot, ease(k));
    const W = C.clone().sub(V(-S * (.075 + SEAT) * K, -SIDE * K, 0).applyQuaternion(rot)), pole = V(0, -.55, 0).addScaledVector(r, .5).addScaledVector(f, -.8).normalize().lerp(O ? O.pole : V(0, .75, 0).addScaledVector(r, .25).addScaledVector(f, -1).normalize(), ease(k));
    place(h, 'right', W, rot, pole, 1);
    // the wrist does not twist: the forearm turns with the hand
    const l = n.rightLowerArm, hd = n.rightHand, q = hd.quaternion, t = 2 * Math.atan2(q.x, q.w), a = t > Math.PI ? t - 2 * Math.PI : t < -Math.PI ? t + 2 * Math.PI : t, z = Q().setFromAxisAngle(V(1), a * .6); l.quaternion.multiply(z); q.premultiply(z.invert());
  }
  if (w < 1) bones.forEach((b, i) => b.quaternion.copy(was[i].slerp(b.quaternion, w))); n.rightUpperArm.updateWorldMatrix(false, true);
}
// a wrist exactly on a point, the hand turned a given way
export function place(h, sd, W, rot, pole, w) {
  if (w <= 0) return; const u = h.n[sd + 'UpperArm'], l = h.n[sd + 'LowerArm'], hd = h.n[sd + 'Hand'], A = h.arm[sd], k1 = u.quaternion.clone(), k2 = l.quaternion.clone(), k3 = hd.quaternion.clone(), o = u.getWorldPosition(V()), d = W.clone().sub(o), L = clamp(d.length(), .08, (A.u + A.l) * .997); d.normalize();
  const c = clamp((A.u * A.u + L * L - A.l * A.l) / (2 * A.u * L), -1, 1), pp = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), E = o.clone().addScaledVector(d, c * A.u).addScaledVector(pp, Math.sqrt(1 - c * c) * A.u);
  h.dirTo(u, A.ud, E.clone().sub(o).normalize()); h.dirTo(l, A.ld, o.clone().addScaledVector(d, L).sub(E).normalize()); setWorld(hd, rot);
  if (w < 1) { u.quaternion.copy(k1.slerp(u.quaternion, w)); l.quaternion.copy(k2.slerp(l.quaternion, w)); hd.quaternion.copy(k3.slerp(hd.quaternion, w)); } u.updateWorldMatrix(false, true);
}
// fingers: an open bridge on the left, a loose grip on the right
const J = ['Proximal', 'Intermediate', 'Distal'];
export function fingers(h, w) {
  const B = { Index: [.1, .3, .2, .12], Middle: [.16, .3, .2, .03], Ring: [.2, .32, .22, -.1], Little: [.22, .34, .24, -.24] };
  for (const f in B) J.forEach((j, i) => { h.e('left' + f + j, 0, i ? 0 : B[f][3], -B[f][i], w); });
  h.e('leftThumbMetacarpal', .25, .1, .35, w); h.e('leftThumbProximal', 0, 0, .1, w);
}
export function curl(h, w) {
  const G = { Index: [1.05, 1.35, .75], Middle: [1.15, 1.4, .8], Ring: [1.2, 1.4, .8], Little: [1.2, 1.35, .75] }; for (const f in G) J.forEach((j, i) => h.e('right' + f + j, 0, 0, G[f][i], w));
  h.e('rightThumbMetacarpal', .55, .1, 0, w); h.e('rightThumbProximal', .35, .45, 0, w); h.e('rightThumbDistal', .2, .5, 0, w);
}
// The stroke, in seconds after she is down: two easy practice strokes, a pause at the ball, a slow draw back, the hit, and the
// cue runs on through where the ball was. power 0..1. Gives how far back the cue is; HIT is when it meets the ball.
export const HIT = 3.52;
export function pull(t, power = .5) {
  const near = .012, far = .1 + power * .1, keys = [[0, .03], [.45, .03], [.98, far * .75], [1.45, near], [2.0, far * .8], [2.45, near], [2.75, near], [3.3, far], [3.4, far]];
  if (t >= HIT) { const x = t - HIT; return -(.07 + power * .1) * (1 - Math.exp(-x * 13)); }
  if (t > 3.4) { const x = (t - 3.4) / (HIT - 3.4); return far * (1 - x * x); }
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [a, p] = keys[i - 1], [b, q] = keys[i]; return p + (q - p) * ease((t - a) / (b - a)) * 1; } return far;
}
