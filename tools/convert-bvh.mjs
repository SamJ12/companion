// Converts a CMU motion-capture BVH into a model-independent clip keyed by standard humanoid bone names
// (same format as convert-mixamo.mjs). Retargeting works through world-space rotations: every CMU bone is first
// "straightened" from CMU's rest pose (legs a little apart) into a clean T-pose, then each target bone gets its
// rotation relative to its target parent. Extra CMU joints (hip joints, Neck1…) are folded in automatically.
//
//   node tools/convert-bvh.mjs in.bvh out.json [start end]      (seconds; omit to keep the whole take)
//   node tools/convert-bvh.mjs in.bvh --energy                 (prints how much she moves over time, to pick a window)
import * as THREE from 'three';
import { BVHLoader } from 'three/examples/jsm/loaders/BVHLoader.js';
import fs from 'fs';

const SRC = { hips: 'Hips', spine: 'LowerBack', chest: 'Spine', upperChest: 'Spine1', neck: 'Neck', head: 'Head',
  leftShoulder: 'LeftShoulder', leftUpperArm: 'LeftArm', leftLowerArm: 'LeftForeArm', leftHand: 'LeftHand',
  rightShoulder: 'RightShoulder', rightUpperArm: 'RightArm', rightLowerArm: 'RightForeArm', rightHand: 'RightHand',
  leftUpperLeg: 'LeftUpLeg', leftLowerLeg: 'LeftLeg', leftFoot: 'LeftFoot', leftToes: 'LeftToeBase',
  rightUpperLeg: 'RightUpLeg', rightLowerLeg: 'RightLeg', rightFoot: 'RightFoot', rightToes: 'RightToeBase' };
const PARENT = { spine: 'hips', chest: 'spine', upperChest: 'chest', neck: 'upperChest', head: 'neck',
  leftShoulder: 'upperChest', leftUpperArm: 'leftShoulder', leftLowerArm: 'leftUpperArm', leftHand: 'leftLowerArm',
  rightShoulder: 'upperChest', rightUpperArm: 'rightShoulder', rightLowerArm: 'rightUpperArm', rightHand: 'rightLowerArm',
  leftUpperLeg: 'hips', leftLowerLeg: 'leftUpperLeg', leftFoot: 'leftLowerLeg', leftToes: 'leftFoot',
  rightUpperLeg: 'hips', rightLowerLeg: 'rightUpperLeg', rightFoot: 'rightLowerLeg', rightToes: 'rightFoot' };
// where each bone points in a clean T-pose (character faces +Z, her left is +X), and which joint it points at
const UP = [0, 1, 0], DOWN = [0, -1, 0], L = [1, 0, 0], R = [-1, 0, 0];
const AIM = { spine: ['chest', UP], chest: ['upperChest', UP], upperChest: ['neck', UP], neck: ['head', UP],
  leftShoulder: ['leftUpperArm', L], leftUpperArm: ['leftLowerArm', L], leftLowerArm: ['leftHand', L],
  rightShoulder: ['rightUpperArm', R], rightUpperArm: ['rightLowerArm', R], rightLowerArm: ['rightHand', R],
  leftUpperLeg: ['leftLowerLeg', DOWN], leftLowerLeg: ['leftFoot', DOWN], rightUpperLeg: ['rightLowerLeg', DOWN], rightLowerLeg: ['rightFoot', DOWN] };

const [inp, out, a, b] = process.argv.slice(2);
const { skeleton, clip } = new BVHLoader().parse(fs.readFileSync(inp, 'utf8'));
const root = skeleton.bones[0], byName = Object.fromEntries(skeleton.bones.map(x => [x.name, x]));
for (const k in SRC) if (!byName[SRC[k]]) throw new Error('missing joint ' + SRC[k]);
const mixer = new THREE.AnimationMixer(root); mixer.clipAction(clip).play();
const W = n => byName[SRC[n]].getWorldQuaternion(new THREE.Quaternion());
const P = n => byName[SRC[n]].getWorldPosition(new THREE.Vector3());

// rest pose: no rotations at all (BVH bones carry no rest rotation)
for (const x of skeleton.bones) x.quaternion.identity();
root.position.set(0, 0, 0); root.updateMatrixWorld(true);
const C = {}, Ci = {};
for (const n in SRC) {
  C[n] = new THREE.Quaternion();
  if (AIM[n]) { const d = P(AIM[n][0]).sub(P(n)).normalize(); C[n].setFromUnitVectors(d, new THREE.Vector3(...AIM[n][1])); }
  Ci[n] = C[n].clone().invert();
}
// standing height of the hips on straight legs (CMU's rest pose has the legs a little apart, so add up the bones)
const restHipsToToe = (P('hips').y - P('leftUpperLeg').y) + P('leftLowerLeg').distanceTo(P('leftUpperLeg')) + P('leftFoot').distanceTo(P('leftLowerLeg')) + (P('leftFoot').y - P('leftToes').y);

const FPS = 30, dur = clip.duration, frames = [];
for (let t = 0; t <= dur + 1e-6; t += 1 / FPS) {
  mixer.setTime(t); root.updateMatrixWorld(true);
  const f = { t, W: {}, hp: P('hips'), toe: Math.min(P('leftToes').y, P('rightToes').y, P('leftFoot').y, P('rightFoot').y) };
  for (const n in SRC) f.W[n] = W(n).multiply(Ci[n]);   // bone orientation measured from a clean T-pose
  frames.push(f);
}

if (out === '--energy') {   // per half second: how much the upper body turns (degrees per second)
  const ang = (q1, q2) => 2 * Math.acos(Math.min(1, Math.abs(q1.dot(q2)))) * 180 / Math.PI;
  const st = +(process.env.STEP || 15); for (let i = st; i < frames.length; i += st) {
    let e = 0; for (const n of ['chest', 'upperChest', 'head', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'hips']) e += ang(frames[i].W[n], frames[i - st].W[n]) * 15 / st;
    console.log(frames[i].t.toFixed(1).padStart(5), '#'.repeat(Math.round(e / 4)), e.toFixed(0));
  }
  process.exit(0);
}

const t0 = a != null ? +a : 0, t1 = b != null ? +b : dur;
const sel = frames.filter(f => f.t >= t0 - 1e-6 && f.t <= t1 + 1e-6);
// face forward: remove the actor's overall heading (taken from the first second), so she faces the camera
const fwd = new THREE.Vector3();
for (const f of sel.slice(0, FPS)) fwd.add(new THREE.Vector3(0, 0, 1).applyQuaternion(f.W.hips));
const yaw = Math.atan2(fwd.x, fwd.z), Y = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -yaw);
const ground = Math.min(...sel.map(f => f.toe)), stand = restHipsToToe;   // 1 = standing tall on straight legs (the actor's own leg length)
const r4 = v => Math.round(v * 1e4) / 1e4;
const T = sel.map(f => r4(f.t - sel[0].t)), tracks = [];
for (const n in SRC) {
  const v = [];
  let prev = null;
  for (const f of sel) {
    const w = Y.clone().multiply(f.W[n]);
    const q = PARENT[n] ? Y.clone().multiply(f.W[PARENT[n]]).invert().multiply(w) : w;
    if (prev && prev.dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w);   // keep the sign continuous (no flips when blending)
    prev = q.clone(); v.push(...q.toArray().map(r4));
  }
  tracks.push({ b: n, p: 'q', t: T, v });
}
// hips position: height relative to standing (1 = standing tall), sideways/forward drift removed (stays in place)
const hp = sel.map(f => f.hp.clone().sub(sel[0].hp).applyQuaternion(Y));
const out3 = [];
for (let i = 0; i < hp.length; i++) {
  let sx = 0, sz = 0, c = 0; for (let j = 0; j < hp.length; j++) if (Math.abs(T[j] - T[i]) <= 0.75) { sx += hp[j].x; sz += hp[j].z; c++; }
  out3.push(r4((hp[i].x - sx / c) / stand), r4((sel[i].hp.y - ground) / stand), r4((hp[i].z - sz / c) / stand));
}
tracks.push({ b: 'hips', p: 'p', t: T, v: out3 });
const d = T[T.length - 1];
fs.writeFileSync(out, JSON.stringify({ name: out.split('/').pop().replace('.json', ''), duration: d, pose: false, once: true, source: 'CMU mocap ' + inp.split('/').pop(), tracks }));
console.log(out, d.toFixed(2) + 's', tracks.length, 'tracks', (fs.statSync(out).size / 1024 | 0) + 'KB');
