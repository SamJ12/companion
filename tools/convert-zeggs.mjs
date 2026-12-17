// Converts a ZeroEGGS (Ubisoft) BVH into the app's clip format, retargeted to one character's real rest skeleton.
// Each bone is matched by direction AND twist: arms, hands and fingers by the palm plane, legs and feet by the foot,
// spine and head by the shoulder line. No assumed T-pose, so wrists, thumbs and ankles keep their true orientation.
//
//   node tools/convert-zeggs.mjs in.bvh rest.json out.json [start end]
//   rest.json: {pos:{humanBone:[x,y,z]}, parents:{humanBone:parent}} in the clip frame (facing +Z, her left at +X),
//   read from the loaded VRM in its normalized rest pose.
import * as THREE from 'three';
import { BVHLoader } from 'three/examples/jsm/loaders/BVHLoader.js';
import fs from 'fs';

const [inp, restFile, out, a, b] = process.argv.slice(2);
const rest = JSON.parse(fs.readFileSync(restFile, 'utf8'));
const V = (...v) => new THREE.Vector3(...v);
const SRC = { hips: 'Hips', spine: 'Spine', chest: 'Spine2', upperChest: 'Spine3', neck: 'Neck', head: 'Head',
  leftShoulder: 'LeftShoulder', leftUpperArm: 'LeftArm', leftLowerArm: 'LeftForeArm', leftHand: 'LeftHand',
  rightShoulder: 'RightShoulder', rightUpperArm: 'RightArm', rightLowerArm: 'RightForeArm', rightHand: 'RightHand',
  leftUpperLeg: 'LeftUpLeg', leftLowerLeg: 'LeftLeg', leftFoot: 'LeftFoot', leftToes: 'LeftToeBase',
  rightUpperLeg: 'RightUpLeg', rightLowerLeg: 'RightLeg', rightFoot: 'RightFoot', rightToes: 'RightToeBase' };
// source child used for each bone's main axis (end joints included)
const SCHILD = { hips: 'Spine', spine: 'Spine1', chest: 'Spine3', upperChest: 'Neck', neck: 'Head', head: 'HeadEnd',
  leftShoulder: 'LeftArm', leftUpperArm: 'LeftForeArm', leftLowerArm: 'LeftHand', leftHand: 'LeftHandMiddle1',
  rightShoulder: 'RightArm', rightUpperArm: 'RightForeArm', rightLowerArm: 'RightHand', rightHand: 'RightHandMiddle1',
  leftUpperLeg: 'LeftLeg', leftLowerLeg: 'LeftFoot', leftFoot: 'LeftToeBase', leftToes: 'LeftToeBaseEnd',
  rightUpperLeg: 'RightLeg', rightLowerLeg: 'RightFoot', rightFoot: 'RightToeBase', rightToes: 'RightToeBaseEnd' };
const TCHILD = { hips: 'spine', spine: 'chest', chest: 'upperChest', upperChest: 'neck', neck: 'head', head: null,
  leftShoulder: 'leftUpperArm', leftUpperArm: 'leftLowerArm', leftLowerArm: 'leftHand', leftHand: 'leftMiddleProximal',
  rightShoulder: 'rightUpperArm', rightUpperArm: 'rightLowerArm', rightLowerArm: 'rightHand', rightHand: 'rightMiddleProximal',
  leftUpperLeg: 'leftLowerLeg', leftLowerLeg: 'leftFoot', leftFoot: 'leftToes', leftToes: null,
  rightUpperLeg: 'rightLowerLeg', rightLowerLeg: 'rightFoot', rightFoot: 'rightToes', rightToes: null };
const GROUP = {};
for (const [side, S] of [['left', 'Left'], ['right', 'Right']]) {
  for (const k of ['UpperArm', 'LowerArm', 'Hand']) GROUP[side + k] = 'palm' + side;
  GROUP[side + 'Shoulder'] = 'up';
  for (const k of ['UpperLeg', 'LowerLeg']) GROUP[side + k] = 'foot' + side;
  GROUP[side + 'Foot'] = 'up'; GROUP[side + 'Toes'] = 'up';
  for (const [vrm, z, segs] of [['Thumb', 'Thumb', ['Metacarpal', 'Proximal', 'Distal']], ['Index', 'Index', ['Proximal', 'Intermediate', 'Distal']],
    ['Middle', 'Middle', ['Proximal', 'Intermediate', 'Distal']], ['Ring', 'Ring', ['Proximal', 'Intermediate', 'Distal']], ['Little', 'Pinky', ['Proximal', 'Intermediate', 'Distal']]]) {
    segs.forEach((seg, i) => {
      const n = side + vrm + seg; SRC[n] = S + 'Hand' + z + (i + 1); SCHILD[n] = S + 'Hand' + z + (i + 2);
      TCHILD[n] = i < 2 ? side + vrm + segs[i + 1] : null; GROUP[n] = 'palm' + side;
    });
  }
}
for (const n of ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head']) GROUP[n] = 'across';

const { skeleton, clip } = new BVHLoader().parse(fs.readFileSync(inp, 'utf8'));
const root = skeleton.bones[0], byName = Object.fromEntries(skeleton.bones.map(x => [x.name, x]));
const bones = Object.keys(SRC).filter(n => rest.pos[n] && byName[SRC[n]]);
const mixer = new THREE.AnimationMixer(root); mixer.clipAction(clip).play();
const SP = name => byName[name].getWorldPosition(new THREE.Vector3());
const W = n => byName[SRC[n]].getWorldQuaternion(new THREE.Quaternion());
for (const x of skeleton.bones) x.quaternion.identity();
root.position.set(0, 0, 0); root.updateMatrixWorld(true);
const TP = n => V(...rest.pos[n]);

// reference (secondary) vectors in both rests
function refs(src) {
  const r = { up: V(0, 1, 0) };
  const P = src ? (n => SP(SRC[n])) : TP;
  r.across = P('leftUpperArm').sub(P('rightUpperArm'));
  for (const side of ['left', 'right']) {
    r['palm' + side] = P(side + 'IndexProximal').sub(P(side + 'LittleProximal'));
    r['foot' + side] = src ? SP(SRC[side + 'Toes']).sub(SP(SRC[side + 'Foot'])) : TP(side + 'Toes').sub(TP(side + 'Foot'));
    r['foot' + side].y = 0;
  }
  return r;
}
const sref = refs(true), tref = refs(false);
function basis(main, sec) {
  const x = main.clone().normalize(), y = sec.clone().addScaledVector(x, -sec.dot(x));
  if (y.lengthSq() < 1e-8) y.set(0, 0, 1).addScaledVector(x, -x.z);
  y.normalize(); const z = x.clone().cross(y);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// main axis in the target: to its child, or the parent's segment direction for end bones
const tparent = rest.parents;
function tmain(n) {
  if (TCHILD[n] && rest.pos[TCHILD[n]]) return TP(TCHILD[n]).sub(TP(n));
  const p = tparent[n]; return TP(n).sub(TP(p));
}
const C = {}, Ci = {};
for (const n of bones) {
  // End bones (head, toes, fingertips) have no child in the target: measure both sides the same way, along the
  // segment from the parent, so the two rest frames agree.
  const endBone = !(TCHILD[n] && rest.pos[TCHILD[n]]);
  const smain = endBone ? SP(SRC[n]).sub(SP(SRC[tparent[n]])) : SP(SCHILD[n]).sub(SP(SRC[n]));
  const Bs = basis(smain, sref[GROUP[n]]), Bt = basis(tmain(n), tref[GROUP[n]]);
  // Hips, spine, neck and head: both rests face forward with the head level, whatever the curve of the spine bones,
  // so their frames are the facing frame itself (a slanted neck bone must not tip the face up or down).
  C[n] = GROUP[n] === 'across' ? new THREE.Quaternion() : Bt.clone().multiply(Bs.clone().invert());
  Ci[n] = C[n].clone().invert();
}
// target parent among converted bones (folds missing joints)
const PARENT = {};
for (const n of bones) { let p = tparent[n]; while (p && !bones.includes(p)) p = tparent[p]; PARENT[n] = p || null; }

const restHips = SP('Hips'), legLen = SP('LeftUpLeg').distanceTo(SP('LeftLeg')) + SP('LeftLeg').distanceTo(SP('LeftFoot')) + (SP('LeftUpLeg').y > 0 ? (restHips.y - SP('LeftUpLeg').y) : 0) + (SP('LeftFoot').y - SP('LeftToeBase').y);
const FPS = 30, dur = clip.duration, frames = [];
for (let t = 0; t <= dur + 1e-6; t += 1 / FPS) {
  mixer.setTime(t); root.updateMatrixWorld(true);
  const f = { t, W: {}, hp: SP('Hips'), toe: Math.min(SP('LeftToeBase').y, SP('RightToeBase').y, SP('LeftFoot').y, SP('RightFoot').y) };
  for (const n of bones) f.W[n] = W(n).multiply(Ci[n]);   // world rotation of the TARGET bone, relative to its rest
  frames.push(f);
}
const t0 = a != null ? +a : 0, t1 = b != null ? +b : dur;
const sel = frames.filter(f => f.t >= t0 - 1e-6 && f.t <= t1 + 1e-6);
const fwd = V(0, 0, 0); for (const f of sel.slice(0, FPS)) fwd.add(V(0, 0, 1).applyQuaternion(f.W.hips));
const yaw = Math.atan2(fwd.x, fwd.z), Y = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -yaw);
const ground = Math.min(...sel.map(f => f.toe));
const r4 = v => Math.round(v * 1e4) / 1e4;
// Posture: the actor stands with a relaxed slouch (pelvis tucked, chest and neck forward). Remove most of each spine
// bone's constant tilt in world space so she stands upright; all motion on top of it is kept. The head keeps its own
// world orientation, so her gaze does not change.
const POSTURE = ['hips', 'spine', 'chest', 'upperChest', 'neck'].filter(n => bones.includes(n)), KEEP = 0.2;
for (const n of POSTURE) {
  const avg = new THREE.Vector4(), ref = sel[0].W[n], q = new THREE.Quaternion();
  for (const f of sel) { q.copy(Y).multiply(f.W[n]); if (q.dot(ref) < 0) q.set(-q.x, -q.y, -q.z, -q.w); avg.x += q.x; avg.y += q.y; avg.z += q.z; avg.w += q.w; }
  const M = new THREE.Quaternion(avg.x, avg.y, avg.z, avg.w).normalize();
  // only tilt (pitch and roll); the facing direction stays as recorded
  const tilt = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0).applyQuaternion(M), V(0, 1, 0));
  const fix = new THREE.Quaternion().slerp(tilt, 1 - KEEP), Yi = Y.clone().invert();
  for (const f of sel) f.W[n] = Yi.clone().multiply(fix).multiply(Y).multiply(f.W[n]);
}
const T = sel.map(f => r4(f.t - sel[0].t)), tracks = [];
for (const n of bones) {
  const v = []; let prev = null;
  for (const f of sel) {
    const w = Y.clone().multiply(f.W[n]);
    const q = PARENT[n] ? Y.clone().multiply(f.W[PARENT[n]]).invert().multiply(w) : w;
    if (prev && prev.dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w);
    prev = q.clone(); v.push(...q.toArray().map(r4));
  }
  tracks.push({ b: n, p: 'q', t: T, v });
}
// Shoulders: the source clavicles sit higher than a relaxed standing pose, which shrugs the character. Remove most of
// that constant raise (keep shrugs and breathing) and counter-rotate the upper arms so the arms move exactly as before.
for (const side of ['left', 'right']) {
  const st = tracks.find(t => t.b === side + 'Shoulder'), ut = tracks.find(t => t.b === side + 'UpperArm');
  if (!st || !ut) continue;
  const v = st.v, q = new THREE.Quaternion(), ref = new THREE.Quaternion().fromArray(v, 0), avg = new THREE.Vector4();
  for (let i = 0; i < v.length; i += 4) { q.fromArray(v, i); if (q.dot(ref) < 0) q.set(-q.x, -q.y, -q.z, -q.w); avg.x += q.x; avg.y += q.y; avg.z += q.z; avg.w += q.w; }
  const D = new THREE.Quaternion(avg.x, avg.y, avg.z, avg.w).normalize(), R = new THREE.Quaternion().slerp(D, 0.85), Ri = R.clone().invert();
  for (let i = 0; i < v.length; i += 4) q.fromArray(v, i).multiply(Ri).toArray(v, i);
  for (let i = 0; i < ut.v.length; i += 4) q.fromArray(ut.v, i).premultiply(R).toArray(ut.v, i);
  st.v = st.v.map(r4); ut.v = ut.v.map(r4);
}
const hp = sel.map(f => f.hp.clone().sub(sel[0].hp).applyQuaternion(Y)), out3 = [];
for (let i = 0; i < hp.length; i++) {
  let sx = 0, sz = 0, c = 0; for (let j = 0; j < hp.length; j++) if (Math.abs(T[j] - T[i]) <= 0.75) { sx += hp[j].x; sz += hp[j].z; c++; }
  out3.push(r4((hp[i].x - sx / c) / legLen), r4((sel[i].hp.y - ground) / legLen), r4((hp[i].z - sz / c) / legLen));
}
tracks.push({ b: 'hips', p: 'p', t: T, v: out3 });
fs.writeFileSync(out, JSON.stringify({ name: out.split('/').pop().replace('.json', ''), duration: T[T.length - 1], pose: false, once: true,
  source: 'ZeroEGGS (Ubisoft, CC BY-NC-ND 4.0) ' + inp.split('/').pop(), tracks }));
console.log(out, T[T.length - 1].toFixed(2) + 's', tracks.length, 'tracks');
