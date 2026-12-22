// How she plays a shot: one stance, made the way players stand, that fits itself to every shot. The body comes from a pose made in the
// app's pose editor (the "Medium hit" tag). What has to be exact is solved every frame: planted feet, a bridge hand that lies on the
// cloth (or on the rail) with the cue in the groove beside the thumb, and a stroke from a still elbow with the forearm hanging down.
import * as THREE from 'three';
import { BED, RAIL } from './scene.js';
import { R } from './physics.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), D = Math.PI / 180, clamp = THREE.MathUtils.clamp, M4 = new THREE.Matrix4();
const ease = x => { x = clamp(x, 0, 1); return x * x * x * (10 + x * (-15 + 6 * x)); }, part = (u, a, b) => ease((u - a) / (b - a));
export const POSES = {
  // groove: where the cue crosses her bridge hand, seen from her spot (ahead). side: how far to her right the cue runs. Feet: ahead, to her left, turned out.
  medium: { root: [.03, -.30], groove: .70, side: .195, feet: { left: [.2, .17, 4], right: [-.2, -.16, -42] }, rise: .08,
    pose: {"p":[0.0769,0.895,-0.3957],"q":{"hips":[0.3929,-0.2364,0.1053,0.8824],"spine":[0.1442,0.0122,-0.0401,0.9887],"chest":[0.1442,0.0122,-0.0401,0.9887],"upperChest":[0.1442,0.0122,-0.0401,0.9887],"neck":[-0.3906,0.0343,-0.0509,0.9185],"head":[-0.3225,0.0283,-0.042,0.9452],"leftShoulder":[0,0,0,1],"leftUpperArm":[-0.5551,-0.1474,0.428,0.6978],"leftLowerArm":[0,-0.7246,0,0.6892],"leftHand":[-0.2191,0.5609,0.0974,0.7924],"leftUpperLeg":[-0.6507,-0.0267,0.1552,0.7429],"leftLowerLeg":[0.2801,0,0,0.96],"leftFoot":[0.0571,0.3177,-0.1399,0.9361],"leftToes":[0,0,0,1],"rightShoulder":[0,0,0,1],"rightUpperArm":[0.4505,-0.1812,0.5559,0.6747],"rightLowerArm":[0,0.8388,0,0.5445],"rightHand":[-0.0853,-0.2941,0.2967,-0.9046],"rightUpperLeg":[-0.5927,0.0444,-0.1513,0.7898],"rightLowerLeg":[0.3708,0,0,0.9287],"rightFoot":[-0.1272,-0.2023,0.1715,0.9558],"rightToes":[0,0,0,1]}} }
};
const WHEN = { hips: [.12, .92], spine: [.22, .96], chest: [.26, .98], upperChest: [.3, 1], neck: [.2, .98], head: [.2, .98], leftShoulder: [.2, .9], rightShoulder: [.2, .9] };
// how steep the cue has to be, and how far above its middle the ball is hit, to clear the cushion and still lie low
export function lift(wall, F) {
  const top = R * .72; let t = Math.max(.07, Math.min(.2, Math.atan2(.036, Math.max(.03, wall)))); if (F.rail) t = clamp(Math.atan2(RAIL + .022 - R - top, F.b), .08, .2);
  return { tilt: t, up: F.rail ? top : clamp(.056 - (R + Math.tan(t) * Math.max(.03, wall)), 0, top) };
}
const CUE = .0062;                                         // the cue is this thick (half) where it lies on her hand
const Y = V(0, 1, 0), t1 = Q(), t2 = Q(), v1 = V();
const setWorld = (node, q) => { node.parent.getWorldQuaternion(t1).invert(); node.quaternion.copy(t1.multiply(q)); node.updateWorldMatrix(false, true); };
// the frame of the shot: ahead, right, and a turn given for someone facing +Z
const frame = s => { const f = s.f, yaw = Math.atan2(f.x, f.z), Yq = Q().setFromAxisAngle(Y, yaw), Yi = Yq.clone().invert(); return { f, r: V(-f.z, 0, f.x), yaw, Yq, turn: q => Yq.clone().multiply(q).multiply(Yi) }; };

// Fit the stance to a shot. wall: how far it is from the ball straight back to the cushion. OX, OZ: the outside of the table. Gives where the
// bridge hand goes (b behind the ball, on the rail or not), how deep she bends, and where she stands; null when nobody could reach that.
export function fit(bx, bz, aim, k, wall, balls, OX, OZ) {
  const P = POSES.medium, f = V(Math.cos(aim), 0, Math.sin(aim)), r = V(-f.z, 0, f.x), out = p => Math.max(Math.abs(p.x) - OX, Math.abs(p.z) - OZ), at = d => V(bx, 0, bz).addScaledVector(f, -d * k).addScaledVector(r, -P.side * k); let best = null;
  const cloth = b => { if (b > wall - .125) return false; const C = V(bx, 0, bz).addScaledVector(f, -b).addScaledVector(r, -.03); for (const o of balls) { if (o.s || !o.n) continue; const dx = o.x - C.x, dz = o.z - C.z, along = -(dx * f.x + dz * f.z), side = dx * r.x + dz * r.z; if (along > -.085 && along < .15 && Math.abs(side) < .085) return false; } return true; };
  const under = F => { const l = lift(wall, F), t = Math.tan(l.tilt); for (const o of balls) { if (o.s || !o.n) continue; const dx = o.x - bx, dz = o.z - bz, along = -(dx * f.x + dz * f.z), side = Math.abs(dx * r.x + dz * r.z); if (along > 0 && along < 1.2 && side < R + .011 && R + l.up + t * along < 2 * R + .009) return true; } return false; };   // a ball behind this one is in the way of the cue
  const rail = b => b >= wall + .045 && b <= wall + .125;
  for (const deep of [0, .35, .7, 1]) for (let b = .14; b <= .421; b += .02) {
    const on = cloth(b) ? 0 : rail(b) ? 1 : -1; if (on < 0) continue; const d = P.groove + deep * .1 + b / k, p = at(d), o = out(p), slant = Math.abs(p.x) - OX > Math.abs(p.z) - OZ ? Math.abs(f.z) : Math.abs(f.x), need = .215 + slant * .09; if (o < need || under({ b, rail: !!on })) continue;
    const cost = Math.abs(b - .25) * 4 + deep * 1.2 + on * .15; if (!best || cost < best.cost) best = { b, rail: !!on, deep, p, cost };
  }
  return best;
}
// u: 0 standing, 1 down on the shot
export function body(h, s, u) {
  const P = POSES[s.style], n = h.n, S = h.S, F = frame(s), k = h.k, H = h.hipH, root = h.root.position, q0 = h.vrm.humanoid.normalizedHumanBonesRoot.getWorldQuaternion(Q());
  h.root.updateWorldMatrix(true, true);
  const feet = ['left', 'right'].map(sd => ({ sd, p: n[sd + 'Foot'].getWorldPosition(V()), q: n[sd + 'Foot'].getWorldQuaternion(Q()) }));
  for (const b in WHEN) { const node = n[b] || h.vrm.humanoid.getNormalizedBoneNode(b), q = P.pose.q[b]; if (node && q) node.quaternion.slerp(t1.set(q[0] * S, q[1], q[2] * S, q[3]).normalize(), part(u, ...WHEN[b])); }
  
  const e = part(u, .08, .94), p = P.pose.p; n.hips.position.lerp(v1.set(S * (p[0] * H - P.root[0] * k), p[1] * H + P.rise * k, S * (p[2] * H - P.root[1] * k)), e); deeper(h, s, u); n.hips.updateWorldMatrix(true, true);
  // the feet: first the left one steps forward, then the right one back and out. Each lifts, travels and is set down.
  feet.forEach(({ sd, p: from, q }, i) => {
    const [ahead, left, out] = P.feet[sd], [a, b] = i ? [.34, .74] : [.04, .42], m = part(u, a, b), x = clamp((u - a) / (b - a), 0, 1);
    const to = V(root.x, from.y, root.z).addScaledVector(F.f, ahead * k).addScaledVector(F.r, -left * k), at = from.clone().lerp(to, m); at.y += Math.sin(Math.PI * x) ** 2 * .055 * k;
    const yaw = Q().setFromAxisAngle(Y, out * D), flat = F.turn(yaw).multiply(q0), rot = q.clone().slerp(flat, m), pitch = Math.sin(Math.PI * x) * .22 * Math.cos(Math.PI * x);
    rot.premultiply(t2.setFromAxisAngle(F.r, -pitch)); leg(h, sd, at, rot, V(0, 0, 1).applyQuaternion(Q().setFromAxisAngle(Y, F.yaw + out * D * m)), Q().setFromAxisAngle(Y, out * D * .8 * m).multiply(q0), part(u, 0, .12));
  });
}
// the last bit of a generated move runs into the exact pose of the shot (and the first bit of coming up runs out of it)
export function settleIn(h, s, w) {
  if (w <= 0) return; const P = POSES[s.style], S = h.S, H = h.hipH, k = h.k, p = P.pose.p; for (const b in WHEN) { const n = h.n[b] || h.vrm.humanoid.getNormalizedBoneNode(b), q = P.pose.q[b]; if (n && q) n.quaternion.slerp(t1.set(q[0] * S, q[1], q[2] * S, q[3]).normalize(), w); }
  const at = h.root.position, away = at.clone().sub(s.p).setY(0).applyAxisAngle(Y, -h.root.rotation.y); h.n.hips.position.lerp(v1.set(S * (p[0] * H - P.root[0] * k - away.x), p[1] * H + P.rise * k, S * (p[2] * H - P.root[1] * k - away.z)), w);
}
// reaching further: she bends deeper from the hips and moves over the table, her eyes stay on the line
export function deeper(h, s, u) { const w = part(u, .3, 1) * (s.deep || 0), n = h.n, S = h.S; if (!w) return; for (const [b, a] of [['spine', .1], ['chest', .08], ['neck', -.07], ['head', -.11]]) if (n[b]) n[b].quaternion.multiply(t1.setFromAxisAngle(v1.set(S, 0, 0), a * w)); n.hips.position.z += S * .045 * h.k * w; }
function leg(h, sd, T, foot, pole, base, w) {
  const u = h.n[sd + 'UpperLeg'], l = h.n[sd + 'LowerLeg'], f = h.n[sd + 'Foot'], k1 = u.quaternion.clone(), k2 = l.quaternion.clone(), k3 = f.quaternion.clone();
  const A = u.getWorldPosition(V()), a = A.distanceTo(l.getWorldPosition(V())), b = l.getWorldPosition(V()).distanceTo(f.getWorldPosition(V())), d = T.clone().sub(A), L = clamp(d.length(), .2, (a + b) * .998); d.normalize();
  const c = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1), pp = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), K = A.clone().addScaledVector(d, c * a).addScaledVector(pp, Math.sqrt(1 - c * c) * a), E = A.clone().addScaledVector(d, L);
  const aim = (node, child, dir) => { const rest = child.position.clone().normalize().applyQuaternion(base); setWorld(node, Q().setFromUnitVectors(rest, dir).multiply(base)); };
  aim(u, l, K.clone().sub(A).normalize()); aim(l, f, E.clone().sub(K).normalize()); setWorld(f, foot);
  if (w < 1) { u.quaternion.copy(k1.slerp(u.quaternion, w)); l.quaternion.copy(k2.slerp(l.quaternion, w)); f.quaternion.copy(k3.slerp(f.quaternion, w)); u.updateWorldMatrix(false, true); }
}

// An arm, solved exactly: shoulder, elbow to the side of `pole`, wrist on W, the hand turned to rot. The elbow is a hinge, so the arm can never
// spin around itself, whichever way it points. Half of what the wrist would have to twist is taken by the forearm, as in a real arm.
const basis = (x, z) => { const X = x.clone().normalize(), Z = z.clone().addScaledVector(X, -z.dot(X)).normalize(); return Q().setFromRotationMatrix(M4.makeBasis(X, v1.copy(Z).cross(X), Z)); };
export function limb(h, sd, W, rot, pole, w = 1, ref = null, rk = 1) {
  if (w <= 0) return; const u = h.n[sd + 'UpperArm'], l = h.n[sd + 'LowerArm'], hd = h.n[sd + 'Hand'], A = h.arm[sd], keep = [u, l, hd].map(b => b.quaternion.clone()), o = u.getWorldPosition(V()), d = W.clone().sub(o), L = clamp(d.length(), .1, (A.u + A.l) * .998); d.normalize();
  const c = clamp((A.u * A.u + L * L - A.l * A.l) / (2 * A.u * L), -1, 1), pp = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), E = o.clone().addScaledVector(d, c * A.u).addScaledVector(pp, Math.sqrt(1 - c * c) * A.u), T = o.clone().addScaledVector(d, L), back = V(0, 0, -h.S), N = d.clone().cross(pp);
  if (ref) { const a = ref.clone().sub(o).normalize(), b = pole.clone().addScaledVector(a, -pole.dot(a)).normalize(); N.lerp(a.cross(b), rk).normalize(); }   // the stroke: the elbow keeps the way it faces while the forearm swings
  const za = N.clone().cross(E.clone().sub(o)), zb = N.clone().cross(T.clone().sub(E)); setWorld(u, basis(E.clone().sub(o), za).multiply(basis(A.ud, back).invert())); setWorld(l, basis(T.clone().sub(E), zb).multiply(basis(A.ld, back).invert())); if (rot) setWorld(hd, rot);
  if (rot) { const q = hd.quaternion; let a = 2 * Math.atan2(q.x, q.w); if (a > Math.PI) a -= 2 * Math.PI; if (a < -Math.PI) a += 2 * Math.PI; const z = Q().setFromAxisAngle(v1.set(1, 0, 0), a * .55); l.quaternion.multiply(z); q.premultiply(z.invert()); l.updateWorldMatrix(false, true); }
  if (w < 1) [u, l, hd].forEach((b, i) => b.quaternion.copy(keep[i].slerp(b.quaternion, w))); u.updateWorldMatrix(false, true);
}
// Upright: where her hand holds it, ahead, to her right, and how high.
export const CARRY = { f: .17, r: .27, y: .9 };
// Her right hand around the cue. dir: the way to the tip. Her palm faces her body, her fingers go round it and her thumb closes over them, so
// from upright to the shot the hand only turns with the stick. HOLD: from her wrist to the middle of the cue, along her hand and out of her palm.
const HOLD = [.066, .0235];
export const handOn = (h, dir, r) => { const N = r.clone().negate(); N.addScaledVector(dir, -N.dot(dir)).normalize(); const X = N.clone().cross(dir), S = h.S; return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, N, dir)).multiply(Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(-S), V(0, -1), V(0, 0, S))).invert()); };
export const wristOf = (h, C, rot) => C.clone().sub(V(-h.S * HOLD[0] * h.k, -HOLD[1] * h.k, 0).applyQuaternion(rot));
export function grip(h, C, dir, f, r, O, k, w) {
  const rot = handOn(h, dir, r), W = wristOf(h, C, rot), hang = V(0, -.55, 0).addScaledVector(r, .5).addScaledVector(f, -.8); if (!O) return limb(h, 'right', W, rot, hang, w);
  // from hanging down to up behind her the elbow swings out to the side, at an even pace
  const d = W.clone().sub(h.shoulder('right')).normalize(), a = r.clone().addScaledVector(d, -r.dot(d)).normalize(), b = d.clone().cross(a); const ang = v => Math.atan2(v.dot(b), v.dot(a)); const near = (v, w) => v - w > Math.PI ? v - 2 * Math.PI : w - v > Math.PI ? v + 2 * Math.PI : v, x = ang(hang), z = near(ang(V(0, .7, 0).addScaledVector(r, .3).addScaledVector(f, -.75)), x), y = near(ang(O.pole), z), g = x + (z + (y - z) * O.exact - x) * k;
  limb(h, 'right', W, rot, a.multiplyScalar(Math.cos(g)).addScaledVector(b, Math.sin(g)), w, O.W0, h.stillK || 0);
}
// The cue and both hands on a shot. u: 0 upright, 1 down. Gives back where the cue is held, and which way it points.
export function hands(h, s, u, held, out) {
  const F = frame(s), k = h.k, A = h.arm.right, tilt = s.tilt || .1, away = h.root.position.clone().sub(s.p).setY(0), ball = V(s.bx, BED + R + (s.up || 0), s.bz).add(away), back = V(-s.f.x * Math.cos(tilt), Math.sin(tilt), -s.f.z * Math.cos(tilt)), on = q => ball.clone().addScaledVector(back, q), dir1 = back.clone().negate();
  // the moment of the hit: the forearm hangs straight down onto the cue, so that decides where along the cue she holds it
  const sh = h.shoulder('right'), rot = handOn(h, dir1, F.r), off = wristOf(h, V(), rot), up = V(0, A.l, 0).addScaledVector(F.r, A.l * .1), E = on(0).add(off).add(up).sub(sh), bq = E.dot(back), cq = E.lengthSq() - A.u * A.u, dq = bq * bq - cq, q = clamp(-bq + Math.sqrt((dq + Math.sqrt(dq * dq + 2.5e-5)) / 2), .62 * k, 1.16 * k);
  const H0 = on(q), W0 = H0.clone().add(off), d = W0.clone().sub(sh), L = clamp(d.length(), .1, (A.u + A.l) * .995); d.normalize(); const c = clamp((A.u * A.u + L * L - A.l * A.l) / (2 * A.u * L), -1, 1), want = W0.clone().add(up).sub(sh), pp = want.addScaledVector(d, -want.dot(d)).normalize(), E0 = sh.clone().addScaledVector(d, c * A.u).addScaledVector(pp, Math.sqrt(1 - c * c) * A.u);
  // the swing: forearm and hand turn about the still elbow, the cue runs through the bridge
  const arm = H0.clone().sub(E0), hand = E0.clone().add(arm.applyAxisAngle(F.r, -(s.pull > 0 ? s.pull * Math.min(1, s.b * 3.1) : s.pull || 0) / arm.length())), G0 = on(s.b), dir = G0.clone().sub(hand).normalize();
  const m = part(u, .08, .7), palm = held.clone().lerp(hand, m).addScaledVector(F.r, Math.sin(Math.PI * m) * .05 * k);
  out.hand = palm; out.pole = E0.clone().sub(sh.clone().add(W0).multiplyScalar(.5)).normalize(); out.k = m; out.elbow = E0; out.W0 = W0; out.exact = part(u, .75, 1); out.len += (q - R - out.len) * m; out.dir = u >= 1 ? dir : tip(out.dir, dir, part(u, .06, .7));
  // the bridge hand: see bridge(). It comes from wherever it is, over the edge of the table, and is set down from above
  const B = bridge(h, s, F, G0.clone().sub(away)), BW = B.W.clone().add(away), from = h.n.leftHand.getWorldPosition(V()), high = Math.max(from.y, BW.y + .11 * k), across = part(u, .34, .82), lift1 = part(u, .3, .55), low = part(u, .7, .97);
  out.B = B; out.wrist = u >= 1 ? BW : V(from.x + (BW.x - from.x) * across, from.y + (high - from.y) * lift1 + (BW.y - high) * low, from.z + (BW.z - from.z) * across); out.left = part(u, .24, .58); touch(h, u, out, F, k); return out;
}
// The open bridge: heel of the hand and fingertips on the table, knuckles up, the thumb raised against the first finger, and the cue in
// the groove between the two. The hand is turned so that exactly that groove is under the cue. On the rail there is less room under the cue: the hand lies flatter.
const J = ['Proximal', 'Intermediate', 'Distal'], FING = ['Index', 'Middle', 'Ring', 'Little'];
const SPREAD = { Index: .16, Middle: .02, Ring: -.14, Little: -.3 };
export function bridge(h, s, F, G0) {
  if (s.br && s.brOf === h.vrm) return s.br; const n = h.n, node = b => h.vrm.humanoid.getNormalizedBoneNode(b), hd = n.leftHand, floor = BED + (s.rail ? RAIL : 0), room = G0.y - CUE - floor, k = h.k, S = h.S, names = FING.flatMap(f => J.map(j => 'left' + f + j)).concat(['Metacarpal', 'Proximal', 'Distal'].map(j => 'leftThumb' + j)).filter(node);
  const keep = [hd, ...names.map(node)].map(b => [b, b.quaternion.clone()]), tall = clamp((room - .012 * k) / (.04 * k), 0, 1.1), wp = b => (node(b) || hd).getWorldPosition(V()), eul = (b, x, y, z) => { const o = node(b); if (o) { o.quaternion.setFromEuler(new THREE.Euler(x * S, y, z * S)); } };
  // T-pose left hand: fingers to her left, palm down. Turned ahead and a little inwards, wrist low, first finger's side a bit higher
  const rot = F.turn(Q().setFromAxisAngle(Y, -(90 + 16) * D).multiply(Q().setFromAxisAngle(V(0, 0, 1), (4 + 13 * tall) * D)).multiply(Q().setFromAxisAngle(V(1), -(3 + 9 * tall) * D))).multiply(h.q0);
  setWorld(hd, rot); eul('leftThumbMetacarpal', .1 - .5 * tall, .28, .12 + .3 * tall); eul('leftThumbProximal', 0, -.1, .1); eul('leftThumbDistal', 0, -.12, .12);
  for (const f of FING) { eul('left' + f + 'Proximal', 0, SPREAD[f], 0); eul('left' + f + 'Intermediate', 0, 0, -.12 - .16 * tall); eul('left' + f + 'Distal', 0, 0, -.1 - .1 * tall); } hd.updateWorldMatrix(true, true);
  // the groove: over the knuckle of the first finger, towards the thumb
  // (a model without fingers: where that knuckle would be)
  const kn = node('leftIndexProximal') ? wp('leftIndexProximal') : hd.localToWorld(V(S * .07 * k, 0, S * .022 * k)), th = node('leftThumbDistal') ? wp('leftThumbDistal') : kn.clone(), w0 = hd.getWorldPosition(V()), G = kn.clone().lerp(th, .36); G.y = kn.y + .0085 * k; const W = V(G0.x, G0.y - CUE, G0.z).sub(G).add(w0); W.y = Math.max(W.y, floor + .0195 * k);
  // each finger is let down until its tip touches
  for (const f of FING) { const o = node('left' + f + 'Proximal'), tipOf = () => { const a = wp('left' + f + 'Intermediate'), b = wp('left' + f + 'Distal'); return b.add(b.clone().sub(a).setLength(.021 * k)).y - w0.y + W.y; }; if (!o || !node('left' + f + 'Intermediate') || !node('left' + f + 'Distal')) continue; let lo = -.2, hi = 1.15; for (let i = 0; i < 12; i++) { const a = (lo + hi) / 2; eul('left' + f + 'Proximal', 0, SPREAD[f], -a); o.updateWorldMatrix(true, true); tipOf() > floor + .0065 * k ? lo = a : hi = a; } }
  // the thumb: up against the far side of the cue, so that it closes the groove without touching the cue's way
  if (node('leftThumbDistal') && node('leftThumbProximal') && node('leftThumbMetacarpal')) {
    const C = G0.clone().sub(W).add(w0), up = V(0, 1, 0), P = b => node('leftThumb' + b).getWorldPosition(V()), line = p => { const d = p.clone().sub(C); return d.addScaledVector(s.f, -d.dot(s.f)).length(); }, goal = C.clone().addScaledVector(F.r, (CUE + .0095 * k)).addScaledVector(up, .009 * k); goal.addScaledVector(s.f, kn.clone().sub(C).dot(s.f) - .012 * k);
    let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, need = CUE + .0075 * k, cost = a => { eul('leftThumbMetacarpal', a[0], a[1], a[2]); eul('leftThumbProximal', 0, a[3], a[4]); eul('leftThumbDistal', 0, a[5], a[4] * .5); node('leftThumbMetacarpal').updateWorldMatrix(true, true); const p0 = P('Metacarpal'), p1 = P('Proximal'), p2 = P('Distal'), p3 = p2.clone().add(p2.clone().sub(p1).setLength(.021 * k)); let m = 0; for (const [x, y, z] of [[p0, p1, .9], [p1, p2, 1], [p2, p3, 1]]) for (let i = 0; i <= 4; i++) m = Math.max(m, need * z - line(x.clone().lerp(y, i / 4))); return p3.distanceTo(goal) * 70 + m * 320 + Math.max(0, floor + .008 * k + w0.y - W.y - p3.y) * 200 + (a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) * .14 + (a[3] * a[3] + a[4] * a[4] + a[5] * a[5]) * .1; };
    const lim = [1, .8, .9, .7, .6, .8]; let best = [9e9, lim.map(() => 0)]; for (let i = 0; i < 1500; i++) { const wd = i < 600 ? 1 : i < 1100 ? .25 : .06, a = (i < 600 ? lim.map(() => 0) : best[1]).map((x, n) => clamp(x + (rnd() * 2 - 1) * lim[n] * wd, -lim[n], lim[n])), e = cost(a); if (e < best[0]) best = [e, a]; } cost(best[1]); h.bridgeCost = best[0];
  }
  s.brOf = h.vrm; s.br = { W, rot, q: names.map(b => [node(b), node(b).quaternion.clone(), b, loose(b, s.rail ? .7 : 1, S)]) }; for (const [b, q] of keep) b.quaternion.copy(q); hd.updateWorldMatrix(true, true); return s.br;
}
// An open, easy hand: every finger a little bent, the outer ones a little more
const EASY = { Index: [.05, .17, .1], Middle: [.1, .22, .13], Ring: [.14, .26, .15], Little: [.17, .28, .17], Thumb: [0, .08, .08] };
const loose = (b, m, S) => { const f = Object.keys(EASY).find(x => b.includes(x)), j = /Metacarpal/.test(b) || f !== 'Thumb' && /Proximal/.test(b) ? 0 : /Distal/.test(b) ? 2 : 1; return Q().setFromEuler(f === 'Thumb' ? new THREE.Euler(j ? 0 : .1 * S, j ? -.06 : .1, EASY[f][j] * S) : new THREE.Euler(0, j ? 0 : SPREAD[f] * .55, -EASY[f][j] * m * S)); };
// How the hand gets there and leaves again. On the way it is open and loose, and trails a little behind the movement of the arm, like a
// wave. The heel of the hand comes down first, then the fingers are laid down one after the other, from the little one to the first, and at
// last the thumb comes up beside the cue. Then she shifts it a touch until it sits right. Leaving, thumb and fingers let go one by one while
// the hand is already rising. h.landed: seconds since she is down. h.leaving: she is coming up. h.flow: how fast the hand goes up (+) or down (-).
const LAND = { Little: [.8, 1.12], Ring: [.86, 1.2], Middle: [.92, 1.28], Index: [.98, 1.36], Thumb: [1.08, 1.6] }, LIFT = { Thumb: [.86, 1], Index: [.8, .985], Middle: [.76, .96], Ring: [.72, .935], Little: [.68, .91] };
function touch(h, u, out, F, k) {
  const v = u >= 1 ? 1 + (h.landed || 0) * .85 : u, T = h.leaving ? LIFT : LAND, B = out.B, fw = out.fw = {}; for (const f in T) fw[f] = part(v, ...T[f]); out.open = part(u, .24, .52); out.free = 1 - part(v, .84, h.leaving ? 1 : 1.12);
  const turn = part(v, h.leaving ? .5 : .5, h.leaving ? 1 : 1.02), sway = clamp((h.flow || 0) * .75, -.34, .5) * out.free, X = F.r;                                       // the wrist: loose on the way, turned in as it is laid down
  out.rot = Q().setFromAxisAngle(X, -sway - .1 * (1 - turn)).multiply(Q().setFromAxisAngle(Y, .3 * (1 - turn))).multiply(Q().setFromAxisAngle(F.f, .16 * (1 - turn))).multiply(B.rot); out.sway = sway;
  if (u >= 1 && !h.leaving) { const t = h.landed || 0, w = Math.sin(Math.PI * part(t, .12, 1.05)) ; out.wrist.addScaledVector(F.f, .007 * k * w).addScaledVector(F.r, -.003 * k * Math.sin(2 * Math.PI * part(t, .2, 1.15))); out.rot.premultiply(Q().setFromAxisAngle(Y, -.035 * w)); }
}
export const fingers = (h, O) => {
  for (const [b, q, name, easy] of O.B.q) { const f = Object.keys(EASY).find(x => name.includes(x)); b.quaternion.slerp(easy, O.open).slerp(q, O.fw[f]); if (f !== 'Thumb' && O.sway) b.quaternion.multiply(t1.setFromAxisAngle(v1.set(0, 0, h.S), -O.sway * (/Proximal/.test(name) ? .35 : .3) * O.open)); }
};
// Her other hand around the cue. Worked out once for her own hand: every finger closes joint by joint until it touches the wood, then the
// thumb is laid over from the other side. No finger goes into the cue and none stands off it.
const THICK = .0115;                                       // half the cue where she holds it
export function closed(h) {
  if (h.fistOf === h.vrm) return h.fist; const hd = h.n.rightHand, S = h.S, k = h.k, node = b => h.vrm.humanoid.getNormalizedBoneNode('right' + b), all = [...FING.flatMap(f => J.map(j => f + j)), 'ThumbMetacarpal', 'ThumbProximal', 'ThumbDistal'].filter(node), keep = all.map(b => [node(b), node(b).quaternion.clone()]);
  // all in the hand's own frame: X along the hand, N out of the palm, U along the cue to its tip
  const C = V(-S * HOLD[0] * k, -HOLD[1] * k, 0), X = V(-S, 0, 0), N = V(0, -1, 0), set = (b, x, y, z) => node(b).quaternion.setFromEuler(new THREE.Euler(x * S, y, z * S)), inv = new THREE.Matrix4();
  const pos = b => node(b).getWorldPosition(V()).applyMatrix4(inv), end = (a, b, len) => { const p = pos(a), q = pos(b); return q.clone().add(q.clone().sub(p).setLength(len * k)); };
  const off = p => { const d = p.clone().sub(C); d.z = 0; return d.length(); }, gapOf = (p, q) => { let m = 9; for (let i = 0; i <= 6; i++) m = Math.min(m, off(p.clone().lerp(q, i / 6))); return m; }, fresh = b => node(b).updateWorldMatrix(false, true);
  for (const b of all) node(b).quaternion.identity(); hd.updateWorldMatrix(true, true); inv.copy(hd.matrixWorld).invert(); const scale = V().setFromMatrixScale(hd.matrixWorld).x || 1; const touch = (THICK + .0068 * k) / 1;
  if (Math.abs(scale - 1) > .02) C.multiplyScalar(1 / scale); const unit = 1 / scale;
  for (const f of FING) { if (!J.every(j => node(f + j))) continue; const seg = [() => [pos(f + 'Proximal'), pos(f + 'Intermediate')], () => [pos(f + 'Intermediate'), pos(f + 'Distal')], () => [pos(f + 'Distal'), end(f + 'Intermediate', f + 'Distal', .02 * unit)]], max = [1.35, 1.75, 1.2], more = [.0, .0, .0];
    J.forEach((j, n) => { let a = n ? .15 : .35; for (; a < max[n]; a += .03) { set(f + j, 0, 0, a); fresh(f + j); if (gapOf(...seg[n]()) < touch * unit) break; } set(f + j, 0, 0, Math.max(0, a - .03)); fresh(f + j); }); }
  if (node('ThumbDistal') && node('ThumbProximal') && node('ThumbMetacarpal') && node('IndexIntermediate')) {                               // the thumb: its end on the near side of the cue, just above the first finger
    const goal = C.clone().addScaledVector(N, (THICK + .0085 * k) * unit).addScaledVector(X, .013 * k * unit); const ix = pos('IndexIntermediate'); goal.z = ix.z + S * .0135 * k * unit; let best = null, seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const cost = a => { set('ThumbMetacarpal', a[0], a[1], a[2]); set('ThumbProximal', 0, a[3], a[4]); set('ThumbDistal', 0, a[5], a[4] * .5); fresh('ThumbMetacarpal'); const p1 = pos('ThumbProximal'), p2 = pos('ThumbDistal'), p3 = end('ThumbProximal', 'ThumbDistal', .023 * unit), g = Math.min(gapOf(p1, p2), gapOf(p2, p3)); return (p3.distanceTo(goal) * 90 + Math.max(0, touch * unit - g) * 260 + Math.max(0, touch * unit - gapOf(pos('ThumbMetacarpal'), p1)) * 200) * scale + (a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) * .16 + (a[3] * a[3] + a[4] * a[4]) * .1 + a[5] * a[5] * .08 + (a[3] * a[5] < 0 ? .4 : 0); };
    const lim = [1.1, .8, .9, .9, .6, 1.1]; let cur = [0, 0, 0, 0, 0, 0], c = cost(cur); best = [c, cur]; for (let i = 0; i < 2600; i++) { const w = i < 900 ? 1 : i < 1800 ? .25 : .06, base = i < 900 ? [0, 0, 0, 0, 0, 0] : best[1], a = base.map((x, n) => clamp(x + (rnd() * 2 - 1) * lim[n] * w, -lim[n], lim[n])), e = cost(a); if (e < best[0]) best = [e, a]; } cost(best[1]); h.thumbCost = best;
  }
  h.fist = all.map(b => [node(b), node(b).quaternion.clone()]); h.fistOf = h.vrm; for (const [b, q] of keep) b.quaternion.copy(q); hd.updateWorldMatrix(true, true); return h.fist;
}
export const curl = (h, w) => { for (const [b, q] of closed(h)) b.quaternion.slerp(q, w); };
// from one way of pointing to another, along the shortest turn
export const tip = (a, b, w) => a.clone().applyQuaternion(Q().slerp(t2.setFromUnitVectors(a, b), w)).normalize();
// The stroke, in seconds after she is down: two easy practice strokes, a pause at the ball, a slow draw back, the hit, and the
// cue runs on through where the ball was. power 0..1. Gives how far back the cue is; HIT is when it meets the ball.
export const HIT = 3.52;
export function pull(t, power = .5) {
  const near = .012, far = .1 + power * .1, keys = [[0, .03], [.45, .03], [.98, far * .75], [1.45, near], [2.0, far * .8], [2.45, near], [2.75, near], [3.3, far], [3.4, far]];
  if (t >= HIT) { const x = t - HIT; return -(.07 + power * .1) * (1 - Math.exp(-x * 13)); }
  if (t > 3.4) { const x = (t - 3.4) / (HIT - 3.4); return far * (1 - x * x); }
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [a, p] = keys[i - 1], [b, q] = keys[i]; return p + (q - p) * ease((t - a) / (b - a)) * 1; } return far;
}
