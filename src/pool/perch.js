// Pose test: she sits on the edge of the table near a corner pocket, legs crossed, leaning on one hand, the cue in the other.
// The pose was solved from a reference picture on Lucia's body: where every joint is, which way each part faces, and the camera. Any other body is
// measured first (measure): the parts face the same way, and seat, hands, cue and camera are fitted to her size. Frame of all numbers: x along the rail, y up, z out of the table, in metres; 0 is the outer edge where she sits.
import * as THREE from 'three';
import { scene, BED, RAIL, OX, OZ } from './scene.js';
import { R } from './physics.js';
import * as stance from './stance.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), UP = V(0, 1, 0), PI = Math.PI, clamp = THREE.MathUtils.clamp, SEAT = BED + RAIL;
const FIT = {"corner":0.4745,"P":{"hips":[0.0,0.9669,-0.2817],"leftUpperArm":[0.1102,1.3092,-0.5235],"leftLowerArm":[0.1056,1.0604,-0.5888],"leftHand":[0.1689,0.8273,-0.6773],"rightUpperArm":[-0.1742,1.3303,-0.425],"rightLowerArm":[-0.1517,1.1335,-0.2612],"rightHand":[-0.123,1.2701,-0.0454]},"D":{"hips":[-0.2241,0.1363,0.0414,0.9641],"spine":[-0.2021,0.145,0.0172,0.9684],"chest":[-0.1761,0.155,-0.011,0.972],"upperChest":[-0.1499,0.1647,-0.0391,0.9741],"leftShoulder":[-0.1354,0.1768,0.0436,0.9739],"leftUpperLeg":[0.8031,0.0731,0.3889,-0.4455],"leftLowerLeg":[-0.1453,-0.3511,-0.1826,0.9068],"rightShoulder":[-0.1515,0.1632,-0.0486,0.9737],"rightUpperLeg":[0.8069,-0.1705,0.1152,-0.5537],"rightLowerLeg":[0.035,-0.0059,-0.2056,0.978]},"tw":{"t":-0.3049,"left":-0.0193,"right":-0.5904},"cam":{"q":[-0.0783,0.2272,0.0183,0.9705],"e":[1.5247,1.7764,2.8977],"F":763.8273},"fingers":[0.9763,0.0,-0.2165],"low":[0.2596,0.8714,0.47],"grip":[-0.08,1.361,0.06],"tip":[-0.2223,1.5661,-0.1118],"rack":[0.3168,-0.3739],"lamps":[[-1.2827,1.2919,-1.35],[0.0467,1.3954,-1.35]],"dark":[[-0.0,0.782,-0.3,0.62,0.42],[-0.04,0.8295,-0.09,0.42,0.2],[0.2519,0.782,-0.6837,0.23,0.11]],"face":{"LipCorner":[7,9,-3],"LipUpperOuter":[2,4,-1],"LipUpperInner":[0,3,0],"LipUpperMiddle":[0,2.5,0],"LipLowerOuter":[3,3,-1],"LipLowerInner":[0,-1.5,0],"LipLowerMiddle":[0,-2,0],"CheekLower":[3,5,2],"CheekUpper":[0,3,1],"NasolabialMouthCorner":[4,6,0],"NasolabialLower":[4,5,0],"EyelidLower":[0,1,0]},"hold":{"at":[0.062,0.03],"f":[-0.45,0.7,0.55],"n":[0.85,0.3,0.43],"q":{"Index":[0,[0,0.05,0.7],[0,0,1.15],[0,0,0.55]],"Middle":[0,[0,0.02,1.0],[0,0,1.3],[0,0,0.65]],"Ring":[0,[0,-0.03,1.2],[0,0,1.3],[0,0,0.65]],"Little":[0,[0,-0.08,1.25],[0,0,1.2],[0,0,0.55]]}}};
const Y = Q().setFromAxisAngle(UP, PI), Yi = Y.clone().invert(), root0 = V(-1.292 + FIT.corner, 0, -OZ), tmp = V(), HEAD = [-.28, .09, .27]; let TOP = 1.2; const waist = () => { TOP = me.own ? 1.2 : 1.2 * me.size; };
const w = a => V(...a).applyQuaternion(Y).add(root0), C = Q().fromArray(FIT.cam.q), eul = (x, y, z, o) => Q().setFromEuler(new THREE.Euler(x, y, z, o)), name = o => [o.material].flat()[0]?.name || '';
const setWorld = (n, q) => { n.quaternion.copy(n.parent.getWorldQuaternion(Q()).invert().multiply(q)); n.updateWorldMatrix(false, true); };
const skins = h => { const a = []; h.vrm.scene.traverse(o => { if (o.isSkinnedMesh) a.push(o); }); return a; };
export let on = false; let made = null, bones = null, t = 0;

// A pin-up pose: only for grown women, so never for the sample girl, and otherwise for characters marked as adult in the app (and for Lucia).
const lucia = h => h.S === 1 && Math.abs(h.hipH - 1.049) < .03 && skins(h).some(o => /Skin_Legs/.test(name(o)));
export function fits(h, adult) { return !!h.vrm && !h.sample && !!h.n.spine && (!!adult || lucia(h)); }

// ---------- her measures, taken in the T-pose. Skeletons often rest turned a little to one side, and that has to come out first
let me = null;
function measure(h) {
  const human = h.vrm.humanoid, at = b => human.getNormalizedBoneNode(b)?.getWorldPosition(V()), root = h.root; root.position.set(0, 0, 0); root.rotation.y = 0; for (const b of Object.values(human.normalizedHumanBones)) b.node.quaternion.identity(); h.n.hips.position.copy(h.hips0); root.updateWorldMatrix(true, true);
  const l = at('leftUpperArm'), r = at('rightUpperArm'), d = l.clone().sub(r), toe = s => { const f = at(s + 'Foot'), t = at(s + 'Toes'); return t && t.distanceTo(f) > .02 ? clamp(Math.atan2(t.x - f.x, t.z - f.z), -.7, .7) : 0; }, own = lucia(h);
  const arm = h.arm.left.u + h.arm.left.l, legs = at('leftUpperLeg').distanceTo(at('leftLowerLeg')) + at('leftLowerLeg').distanceTo(at('leftFoot'));
  me = { own, tw: { t: Math.atan2(-d.z, d.x), left: toe('left'), right: toe('right') }, arm: arm / .514, size: (at('head').distanceTo(at('hips')) / .555 + arm / .514 + legs / .907) / 3, up: 0, lean: 0, P: null };
  if (own) { me.arm = me.size = 1; me.P = FIT.P; return; }
  // first the body alone; then the hands go where they are in the picture, seen from her shoulders
  const P = me.P = Object.fromEntries(Object.entries(FIT.P).map(([k, v]) => [k, v.slice()])), q = me.size, rel = (a, b) => FIT.P[a].map((x, i) => x - FIT.P[b][i]); P.hips = [0, SEAT + (FIT.P.hips[1] - SEAT) * q, FIT.P.hips[2] * (.4 + .6 * q)];
  const local = b => at(b).sub(root0).applyQuaternion(Yi);
  for (let i = 0; i < 9; i++) {
    torso(h, 0, null); h.vrm.scene.updateMatrixWorld(true); const low = lowest(h); if (low < 9) P.hips[1] += clamp(-.02 * q - low, -.12, .12);   // resting on the cloth, pressed in a little
    torso(h, 0, null); const L = local('leftUpperArm'), A = local('rightUpperArm'), o = rel('leftHand', 'leftUpperArm'), palm = BED + .047 * q; let x = o[0] * me.arm, z = o[2] * me.arm; const drop = L.y - palm, reach = arm * .985, flat = Math.hypot(x, z), room = Math.sqrt(Math.max(0, reach * reach - drop * drop)); if (flat > room) { x *= room / flat; z *= room / flat; }
    P.leftHand = [L.x + x, palm, Math.max(L.z + z, -OZ * 2 + .3)]; P.leftUpperArm = L.toArray(); P.rightUpperArm = A.toArray(); const g = rel('rightLowerArm', 'rightUpperArm'), e = rel('leftLowerArm', 'leftUpperArm'), hd = rel('rightHand', 'rightUpperArm'), add = (a, b) => a.map((v, i) => v + b[i] * me.arm);
    P.leftLowerArm = add(P.leftUpperArm, e); P.rightLowerArm = add(P.rightUpperArm, g); P.rightHand = add(P.rightUpperArm, hd); me.grip = add(P.rightUpperArm, FIT.grip.map((x, i) => x - FIT.P.rightUpperArm[i]));
    if (drop > reach) me.lean = Math.min(.3, me.lean + (drop - reach) / (.45 * q) * .6 + .01);   // an arm too short for the cloth: she leans over to it
  }
  me.tip = me.grip.map((x, i) => x + (FIT.tip[i] - FIT.grip[i]) * Math.min(1.1, q)); const f = FIT.fingers; me.palm = [P.leftHand[0] + f[0] * .085 * q, BED + .002, P.leftHand[2] + f[2] * .085 * q + .012];
}
// how far the lowest point of her seat is above the cloth
function lowest(h) {
  let low = 9; const hip = new Set(['hips', 'spine', 'leftUpperLeg', 'rightUpperLeg'].map(b => h.vrm.humanoid.getRawBoneNode(b))), c = h.n.hips.getWorldPosition(V()).sub(root0).applyQuaternion(Yi);
  for (const o of skins(h)) { if (!shown(o, h.vrm.scene)) continue; const G = o.geometry.attributes, B = o.skeleton.bones, ok = B.map(b => hip.has(b)); if (!ok.some(Boolean)) continue; for (let i = 0; i < G.position.count; i += 2) { let k = 0; for (let j = 1; j < 4; j++) if (G.skinWeight.getComponent(i, j) > G.skinWeight.getComponent(i, k)) k = j; if (!ok[G.skinIndex.getComponent(i, k)]) continue; o.getVertexPosition(i, tmp).applyMatrix4(o.matrixWorld).sub(root0).applyQuaternion(Yi); if (tmp.z < -.235 && tmp.z > c.z - .3 && Math.abs(tmp.x - c.x) < .3) low = Math.min(low, tmp.y - BED); } }
  return low;
}

// ---------- the pose. air: how full her lungs are, 0..1
function pose(h, air, eye) { torso(h, air, eye); arms(h); }
function torso(h, air, eye) {
  const n = h.n, k = h.k, root = h.root; root.position.copy(root0); h.yaw = root.rotation.y = PI; root.updateWorldMatrix(true, true);
  const human = h.vrm.humanoid, node = b => human.getNormalizedBoneNode(b), base = human.normalizedHumanBonesRoot.getWorldQuaternion(Q()), tw = a => Q().setFromAxisAngle(UP, -a), wr = q => Y.clone().multiply(q).multiply(Yi).multiply(base), D = b => Q().fromArray(FIT.D[b]), P = b => w(me.P[b]), T = tw(me.tw.t), over = Q().setFromAxisAngle(V(0, 0, 1), -me.lean), bow = (b, q) => me.lean && b !== 'hips' ? over.clone().multiply(q) : q;   // tw: her skeleton rests turned a little to one side
  for (const b of Object.values(human.normalizedHumanBones)) if (b.node !== n.hips) b.node.quaternion.identity();
  const lift = { chest: -.008, upperChest: -.022 }, br = (b, q) => lift[b] ? q.multiply(eul(lift[b] * air, 0, 0)) : q;
  n.hips.position.copy(n.hips.parent.worldToLocal(P('hips'))); for (const b of ['hips', 'spine', 'chest', 'upperChest']) if (n[b]) setWorld(n[b], wr(bow(b, br(b, D(b))).multiply(T)));
  for (const s of ['left', 'right']) { const b = node(s + 'Shoulder'); if (b) setWorld(b, wr(bow('', D(s + 'Shoulder')).multiply(eul(0, 0, (s === 'left' ? 1 : -1) * .02 * air)).multiply(T))); }
  // her head turns with you a little, her eyes do the rest
  let turn = 0; if (eye) { const a = eye.clone().sub(root0).applyQuaternion(Yi), b = V(...FIT.cam.e); turn = Math.atan2(a.x, a.z) - Math.atan2(b.x, b.z); } const hd = Q().setFromAxisAngle(UP, clamp(turn * .7, -.25, .25)).multiply(C).multiply(eul(HEAD[1] + Math.sin(t * .53) * .012 - .01 * air, HEAD[0] + Math.sin(t * .31) * .025, HEAD[2] + Math.sin(t * .41 + 1) * .014, 'YXZ'));
  setWorld(n.neck, wr(D('upperChest').slerp(hd, .45).multiply(T))); setWorld(n.head, wr(hd.multiply(T)));
  for (const s of ['right', 'left']) {
    const q = tw(me.tw[s]), L = D(s + 'LowerLeg'); setWorld(n[s + 'UpperLeg'], wr(D(s + 'UpperLeg').multiply(q))); setWorld(n[s + 'LowerLeg'], wr(L.clone().multiply(q)));
    setWorld(n[s + 'Foot'], wr(L.multiply(Q().setFromAxisAngle(V(1, 0, 0), 1.2 + (s === 'left' ? Math.sin(t * 1.15) * .05 : 0))).multiply(q)));   // the foot on top swings a touch
  }
  h.vrm.humanoid.update(); root.updateWorldMatrix(true, true);
}
function arms(h) {
  const n = h.n, k = h.k, root = h.root, human = h.vrm.humanoid, node = b => human.getNormalizedBoneNode(b), base = human.normalizedHumanBonesRoot.getWorldQuaternion(Q()), wr = q => Y.clone().multiply(q).multiply(Yi).multiply(base), P = b => w(me.P[b]), S = h.S;
  const pole = s => P(s + 'LowerArm').sub(P(s + 'UpperArm').add(P(s + 'Hand')).multiplyScalar(.5)).normalize(), f = FIT.fingers;
  stance.limb(h, 'left', P('leftHand'), wr(Q().setFromAxisAngle(UP, Math.atan2(-f[2], f[0])).multiply(Q().setFromAxisAngle(V(0, 0, 1), -.16))), pole('left'));
  // the cue hand, a light hold: it carries on the line of the forearm, the cue lies in the palm, the fingers go round it one by one
  const H = FIT.hold, g = w(me.grip || FIT.grip), d = w(FIT.grip).sub(w(FIT.low)).normalize(), cv = a => V(...a).applyQuaternion(C).applyQuaternion(Y).normalize(), F = cv(H.f), N = cv(H.n); F.addScaledVector(d, -F.dot(d) * .85).normalize(); N.addScaledVector(d, -N.dot(d) * .95); N.addScaledVector(F, -N.dot(F)).normalize();
  const rot = Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.clone().negate(), N.clone().negate(), F.clone().cross(N))).multiply(Yi).multiply(base); stance.limb(h, 'right', g.clone().addScaledVector(F, -H.at[0] * k).addScaledVector(N, -H.at[1] * k), rot, pole('right'));
  const thumb = [[.1, -.45, .3], [0, -.35, 0], 0, [0, -.3, 0]]; for (const f of ['Index', 'Middle', 'Ring', 'Little', 'Thumb']) ['Metacarpal', 'Proximal', 'Intermediate', 'Distal'].forEach((j, i) => { const o = node('right' + f + j), a = (H.q[f] || thumb)[i]; if (o && a) o.quaternion.copy(eul(a[0] * S, a[1], a[2] * S)); });
  h.cue.visible = true; h.cue.position.copy(w(me.tip || FIT.tip)); h.cue.quaternion.setFromUnitVectors(V(0, 0, 1), d.negate()); root.updateWorldMatrix(true, true);
}
// a real smile, made with the small bones of her face: [to her left, up, forward] in millimetres, mirrored for the other side
function smile(h) {
  if (!bones) { bones = []; h.vrm.scene.traverse(o => { if (!o.isBone) return; const m = o.name.replace(/[._]/g, ''); for (const k in FIT.face) for (const s of ['l', 'r', '']) if (m === k + s) bones.push({ o, p: o.position.clone(), a: FIT.face[k], s: s === 'r' ? -1 : 1 }); }); }
  const q = h.n.head.getWorldQuaternion(Q()).multiply(h.vrm.humanoid.normalizedHumanBonesRoot.getWorldQuaternion(Q()).invert()).multiply(Y).multiply(Q().setFromAxisAngle(UP, me.tw.t));
  for (const { o, p, a, s } of bones) { o.parent.updateWorldMatrix(true, false); const m = V(a[0] * s, a[1], a[2]).multiplyScalar(.001).applyQuaternion(q); o.position.copy(o.parent.worldToLocal(p.clone().applyMatrix4(o.parent.matrixWorld).add(m))); o.updateWorldMatrix(false, true); }
}
export function update(h, dt, eye) {
  t += dt; const c = (t * .24) % 1, air = c < .42 ? THREE.MathUtils.smoothstep(c / .42, 0, 1) : 1 - THREE.MathUtils.smoothstep((c - .42) / .5, 0, 1); pose(h, air, eye); h.gaze.position.lerp(eye, Math.min(1, dt * 6));
  const em = h.vrm.expressionManager, b = t % 4.7; if (em) for (const [m, v] of [['happy', me.own ? 1 : .45], ['ee', me.own ? .25 : 0], ['relaxed', me.own ? 0 : .3], ['sad', 0], ['angry', 0], ['surprised', 0], ['blink', b < .17 ? Math.sin(b / .17 * PI) : 0]]) if (em.getExpression(m)) em.setValue(m, v);
  h.vrm.update(dt); smile(h); if (made) for (const m of made.body) m.morphTargetInfluences[0] = air;
}

// ---------- hips and thighs without the collapse
// The usual way of bending a mesh averages positions, and a fold this deep loses its volume. Here the turns of the bones are averaged instead
// (dual quaternions). Then small creases are eased, and what rests on the table is pressed flat against it. Done once on the way in, for
// breathed out and breathed in; the graphics chip blends between the two. Everything above her waist stays the living mesh.
const bind = (o, i, v) => v.fromBufferAttribute(o.geometry.attributes.position, i).applyMatrix4(o.bindMatrix);
function bend(o) {
  const G = o.geometry, si = G.attributes.skinIndex, sw = G.attributes.skinWeight, count = si.count, P = new Float32Array(count * 3), N = new Float32Array(count * 3), m = name(o), top = me.own && /tanktop/i.test(m), bra = me.own && /Bikini/i.test(m), p = V(), n = V(), a = V(), s = V(), M = new THREE.Matrix4(), q = Q(), d = Q();
  const B = o.skeleton.bones.map((b, i) => { const q = Q(); M.multiplyMatrices(b.matrixWorld, o.skeleton.boneInverses[i]).decompose(a, q, s); d.set(a.x, a.y, a.z, 0).multiply(q); return [q.x, q.y, q.z, q.w, d.x / 2, d.y / 2, d.z / 2, d.w / 2, s.x]; }), r = new Float64Array(9);
  for (let i = 0; i < count; i++) {
    bind(o, i, p); const y = p.y; n.fromBufferAttribute(G.attributes.normal, i); r.fill(0); let f = null;
    for (let k = 0; k < 4; k++) { const g = sw.getComponent(i, k); if (!g) continue; const b = B[si.getComponent(i, k)]; f ??= b; const e = b[0] * f[0] + b[1] * f[1] + b[2] * f[2] + b[3] * f[3] < 0 ? -g : g; for (let c = 0; c < 8; c++) r[c] += b[c] * e; r[8] += b[8] * g; }
    const l = Math.hypot(r[0], r[1], r[2], r[3]) || 1; q.set(r[0] / l, r[1] / l, r[2] / l, r[3] / l); d.set(r[4] / l, r[5] / l, r[6] / l, r[7] / l).multiply(tq.copy(q).conjugate()); p.multiplyScalar(r[8] || 1).applyQuaternion(q); p.x += 2 * d.x; p.y += 2 * d.y; p.z += 2 * d.z; n.applyQuaternion(q);
    const high = THREE.MathUtils.smoothstep(y, TOP - .1, TOP); if (high > 0) { o.getVertexPosition(i, tmp).applyMatrix4(o.matrixWorld); p.lerp(tmp, high); }   // meets the living mesh exactly
    if (top) p.addScaledVector(n, .006 + .002 * THREE.MathUtils.smoothstep(y, 1.34, 1.42)); else if (bra && y > 1.15) p.addScaledVector(n, -.003);
    p.toArray(P, i * 3); n.toArray(N, i * 3);
  }
  return { P, N };
}
const tq = Q();
function relax(P, I, id, size) {                             // neighbours pull on each other; what that shrinks is given back
  const X = new Float32Array(size * 3), S = new Float32Array(size * 3), c = new Uint16Array(size); for (let i = 0; i < id.length; i++) for (let k = 0; k < 3; k++) X[id[i] * 3 + k] = P[i * 3 + k];
  for (let t = 0; t < 3; t++) for (const f of [.5, -.52]) {
    S.fill(0); c.fill(0); for (let i = 0; i < I.length; i += 3) for (let e = 0; e < 3; e++) { const x = id[I[i + e]], y = id[I[i + (e + 1) % 3]]; if (x === y) continue; for (let k = 0; k < 3; k++) { S[x * 3 + k] += X[y * 3 + k]; S[y * 3 + k] += X[x * 3 + k]; } c[x]++; c[y]++; }
    for (let i = 0; i < size; i++) if (c[i] > 2) for (let k = 0; k < 3; k++) X[i * 3 + k] += (S[i * 3 + k] / c[i] - X[i * 3 + k]) * f;
  }
  for (let i = 0; i < id.length; i++) for (let k = 0; k < 3; k++) P[i * 3 + k] = X[id[i] * 3 + k];
}
function press(P, up) { for (let i = 0; i < P.length; i += 3) { tmp.set(P[i], P[i + 1], P[i + 2]).sub(root0).applyQuaternion(Yi); const z = tmp.z; if (z > .004 || z < -.62) continue; const floor = (z > -.18 ? SEAT : z > -.235 ? BED + RAIL * (z + .235) / .055 : BED) + .002 + up; if (tmp.y < floor && tmp.y > floor - .14) P[i + 1] = floor + (tmp.y - floor) * .02; } }
// skin that lies under the shorts is left out, so it can't poke through
function hidden(o, S, lo, hi) {
  const out = new Uint8Array(o.geometry.attributes.position.count), G = .04, box = new Map(), col = new Map(), put = (m, k, v) => (m.get(k) || m.set(k, []).get(k)).push(v), c = x => Math.floor(x / G); for (const s of S) { put(box, c(s.x) + ',' + c(s.y) + ',' + c(s.z), s); put(col, c(s.x) + ',' + c(s.z), s); }
  const p = V(); for (let i = 0; i < out.length; i++) {
    bind(o, i, p); if (p.y < lo || p.y > hi) continue; const x = c(p.x), y = c(p.y), z = c(p.z); let near = false, up = false, dn = false;
    for (let a = -1; a < 2 && !near; a++) for (let b = -1; b < 2 && !near; b++) for (let e = -1; e < 2 && !near; e++) for (const s of box.get((x + a) + ',' + (y + b) + ',' + (z + e)) || []) if (s.distanceToSquared(p) < .0012) { near = true; break; } if (!near) continue;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const s of col.get((x + a) + ',' + (z + b)) || []) if ((s.x - p.x) ** 2 + (s.z - p.z) ** 2 < .0016) { if (s.y > p.y + .018) up = true; if (s.y < p.y - .018) dn = true; } out[i] = up && dn ? 1 : 0;
  } return out;
}
function shown(o, root) { for (let x = o; x && x !== root.parent; x = x.parent) if (!x.visible) return false; return [o.material].flat()[0]?.visible !== false; }
// other characters: every piece that hangs on hips and thighs. Skirts and tails that swing by themselves stay as they are
const bends = (h, o) => { const hip = new Set(['leftUpperLeg', 'rightUpperLeg'].map(b => h.vrm.humanoid.getRawBoneNode(b))), ok = o.skeleton.bones.map(b => hip.has(b)), G = o.geometry.attributes; if (!ok.some(Boolean)) return false; let n = 0; for (let i = 0; i < G.position.count; i++) for (let k = 0; k < 4; k++) if (G.skinWeight.getComponent(i, k) > .2 && ok[G.skinIndex.getComponent(i, k)]) { n++; break; } return n > 20; };
function loose(h, o) {                                     // whole pieces with a swinging bone in them, 1 per point
  const G = o.geometry, count = G.attributes.position.count, out = new Uint8Array(count), sp = new Set(); for (const j of h.vrm.springBoneManager?.joints || []) sp.add(j.bone); const ok = o.skeleton.bones.map(b => sp.has(b)); if (!ok.some(Boolean)) return out;
  const up = new Int32Array(count).map((_, i) => i), top = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, seen = new Map(); for (let i = 0; i < count; i++) { bind(o, i, tmp); const k = Math.round(tmp.x * 2e4) + ',' + Math.round(tmp.y * 2e4) + ',' + Math.round(tmp.z * 2e4); if (seen.has(k)) up[top(i)] = top(seen.get(k)); else seen.set(k, i); }
  const I = G.index.array; for (let i = 0; i < I.length; i += 3) { up[top(I[i + 1])] = top(I[i]); up[top(I[i + 2])] = top(I[i]); } const hot = new Map(), all = new Map(); for (let i = 0; i < count; i++) { const t = top(i); all.set(t, (all.get(t) || 0) + 1); for (let k = 0; k < 4; k++) if (G.attributes.skinWeight.getComponent(i, k) > .3 && ok[G.attributes.skinIndex.getComponent(i, k)]) { hot.set(t, (hot.get(t) || 0) + 1); break; } }
  for (let i = 0; i < count; i++) { const t = top(i); out[i] = (hot.get(t) || 0) > all.get(t) * .12 ? 1 : 0; } return out;
}
function build(h) { waist();
  const list = skins(h).filter(o => (me.own ? /Skin_Legs|Skin_Torso|Bikini|tanktop|shorts/i.test(name(o)) : bends(h, o)) && shown(o, h.vrm.scene) && o.geometry.index), shorts = list.find(o => /shorts/i.test(name(o))), body = [], old = [], S = []; let lo = 0, hi = 0;
  if (shorts) { lo = 9; hi = -9; for (let i = 0; i < shorts.geometry.attributes.position.count; i++) { const p = bind(shorts, i, V()); lo = Math.min(lo, p.y); hi = Math.max(hi, p.y); S.push(p); } }
  const at = air => { pose(h, air); h.vrm.humanoid.update(); h.vrm.scene.updateMatrixWorld(true); return list.map(bend); }, out = at(0), full = at(1);
  list.forEach((o, x) => {
    const G = o.geometry, I = G.index.array, skin = !me.own || /Skin_/.test(name(o)), free = me.own ? null : loose(h, o), cover = o !== shorts && shorts ? hidden(o, S, lo, hi) : null, low = [], high = [], a = out[x], b = full[x], count = G.attributes.position.count, tall = new Uint8Array(count); for (let i = 0; i < count; i++) tall[i] = free?.[i] || skin && bind(o, i, tmp).y >= TOP ? 1 : 0;
    for (let i = 0; i < I.length; i += 3) { const [p, q, r] = [I[i], I[i + 1], I[i + 2]]; if (tall[p] && tall[q] && tall[r]) high.push(p, q, r); else if (!cover || !(cover[p] && cover[q] && cover[r])) low.push(p, q, r); }
    if (o === shorts) { const ids = new Map(), id = new Int32Array(count); for (let i = 0; i < count; i++) { bind(o, i, tmp); const k = Math.round(tmp.x * 2e4) + ',' + Math.round(tmp.y * 2e4) + ',' + Math.round(tmp.z * 2e4); if (!ids.has(k)) ids.set(k, ids.size); id[i] = ids.get(k); } relax(a.P, I, id, ids.size); relax(b.P, I, id, ids.size); }
    for (const q of [a, b]) press(q.P, o === shorts ? 0 : .002); for (let i = 0; i < b.P.length; i++) b.P[i] -= a.P[i];
    const g = new THREE.BufferGeometry(); for (const k in G.attributes) if (!/skin|position|normal/i.test(k)) g.setAttribute(k, G.attributes[k]); g.setAttribute('position', new THREE.BufferAttribute(a.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(a.N, 3)); g.morphAttributes.position = [new THREE.BufferAttribute(b.P, 3)]; g.morphTargetsRelative = true; g.setIndex(low);
    if (!low.length) return; const m0 = [o.material].flat()[0], mat = m0.clone(); mat.onBeforeCompile = m0.onBeforeCompile; mat.customProgramCacheKey = m0.customProgramCacheKey; const mesh = new THREE.Mesh(g, mat); mesh.layers.mask = o.layers.mask; mesh.frustumCulled = false; mesh.castShadow = true; mesh.renderOrder = o.renderOrder; scene.add(mesh); body.push(mesh);
    old.push([o, G.index]); if (high.length) G.setIndex(high); else o.visible = false;
  });
  return { body, old };
}

// ---------- around her: two lamps, a small rack of balls, and soft shadows where she touches the table
function props() {
  const g = new THREE.Group(); scene.add(g); const disc = stops => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), r = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [a, b] of stops) r.addColorStop(a, b); x.fillStyle = r; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); };
  const glow = disc([[0, 'rgba(255,240,214,.95)'], [.18, 'rgba(255,232,196,.42)'], [.5, 'rgba(255,226,184,.1)'], [1, 'rgba(255,226,184,0)']]), soft = disc([[0, 'rgba(0,0,0,.9)'], [.55, 'rgba(0,0,0,.62)'], [1, 'rgba(0,0,0,0)']]);
  const shade = new THREE.LatheGeometry([[.03, .17], [.045, .13], [.07, .11], [.21, 0], [.215, -.006]].map(p => new THREE.Vector2(...p)), 40), metal = new THREE.MeshStandardMaterial({ color: '#0b1210', roughness: .4, metalness: .5, side: 2 }), bulb = new THREE.MeshBasicMaterial({ color: '#fff4dc' }), rod = new THREE.CylinderGeometry(.005, .005, 1.6, 8), ball = new THREE.SphereGeometry(.05, 20, 12), halo = new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  for (const p of FIT.lamps) { const o = new THREE.Group(); o.position.copy(w(p)); const r = new THREE.Mesh(rod, metal), b = new THREE.Mesh(ball, bulb), s = new THREE.Sprite(halo); r.position.y = .96; b.position.y = .005; s.position.y = -.03; s.scale.setScalar(.95); o.add(new THREE.Mesh(shade, metal), r, b, s); g.add(o); }
  const wood = new THREE.MeshStandardMaterial({ color: '#4a1710', roughness: .4 }), [rx, rz] = FIT.rack, rad = .068, side = new THREE.BoxGeometry(rad * 2 * Math.sqrt(3) + .012, .034, .009); for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3, m = new THREE.Mesh(side, wood); m.position.copy(w([rx + Math.sin(a) * rad, BED + .018, rz + Math.cos(a) * rad])); m.rotation.y = a; m.castShadow = m.receiveShadow = true; g.add(m); }
  const dark = new THREE.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false, toneMapped: false }); for (const [x, y, z, sx, sz] of FIT.dark.map((a, i) => me.own ? a : i === 2 ? [...me.palm, a[3] * me.size, a[4] * me.size] : [a[0], a[1], a[2], a[3] * me.size, a[4]])) { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz).rotateX(-PI / 2), dark); m.position.copy(w([x, y, z])); g.add(m); }
  return { g, tex: [glow, soft] };
}
// where the balls lie: six in the rack, the rest off the table
export function lay(balls) { const D = R * 2 + .0005, spots = []; for (let r = 0; r < 3; r++) for (let k = 0; k <= r; k++) spots.push([(k - r / 2) * D, (r - 4 / 3) * D * .866]); let i = 0; for (const b of balls) { const s = [1, 2, 3, 8, 11, 14].includes(b.n) && spots[i++]; if (!s) { b.s = 2; continue; } const p = w([FIT.rack[0] + s[0], 0, FIT.rack[1] + s[1]]); b.s = 0; b.x = p.x; b.z = p.z; } }

export function enter(h) {
  if (on) return; on = true; t = 0; made = null; measure(h); h.mixer?.stopAllAction(); h.cur = null; h.clean && (h.clean = null);
  const eye = w(FIT.cam.e); h.gaze.position.copy(eye); update(h, 1e-3, eye); h.vrm.springBoneManager?.reset(); for (let i = 0; i < 90; i++) update(h, 1 / 60, eye);   // hair and everything soft comes to rest first
  try { made = { ...build(h), ...props() }; } catch (e) { console.warn('pose', e); made = null; leave(h); throw e; } t = 0; update(h, 1e-3, eye);
}
export function leave(h) {
  if (!on) return; on = false; for (const { o, p } of bones || []) o.position.copy(p); bones = null; const em = h.vrm?.expressionManager; if (em?.getExpression('ee')) em.setValue('ee', 0);
  if (made) { for (const [o, I] of made.old) { o.geometry.setIndex(I); o.visible = true; } for (const m of made.body) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); } made.g.removeFromParent(); made.g.traverse(o => { o.geometry?.dispose?.(); o.material?.dispose?.(); }); made.tex.forEach(x => x.dispose()); } made = null;
  for (const b of Object.values(h.vrm.humanoid.normalizedHumanBones)) b.node.quaternion.identity(); h.n.hips.position.copy(h.hips0);
}
// a slow camera: it drifts a few degrees round her and comes closer and goes back again. Gives [eye, what it looks at, angle of view]
export function camera(T, aspect) {
  const e = V(...FIT.cam.e), dir = V(0, 0, -1).applyQuaternion(C), right = V(1, 0, 0).applyQuaternion(C), up = V(0, 1, 0).applyQuaternion(C), F = FIT.cam.F, far = 3.5, near = .5 - .5 * Math.cos(T * .21), aim = e.clone().addScaledVector(dir, far).addScaledVector(right, (129 - 135) / F * far).addScaledVector(up, -(212 - near * 34 - 190) / F * far);
  if (!me.own) { const c = V(0, SEAT, -.25), q = me.size; for (const p of [e, aim]) p.sub(c).multiplyScalar(q).add(c); }
  const off = e.sub(aim); off.applyAxisAngle(UP, Math.sin(T * .17) * .11).applyAxisAngle(right, -Math.sin(T * .13 + .6) * .03).multiplyScalar(1 - near * .2); return [w(aim.clone().add(off).toArray()), w(aim.toArray()), 2 * Math.atan(Math.max(205, 126 / aspect) / F) * 180 / PI];
}
