// Builds the V5.8 speech-to-gesture bank from ZeroEGGS (Ubisoft, CC BY-NC-ND 4.0) BVH takes.
// Output is character-independent: for every bone, its frame orientation in world space per frame (facing +Z,
// her left at +X). The app fits it to the loaded character's own rest skeleton (beta/gesture-bank.js).
// Size: error-limited key reduction (max 0.4 degrees per joint) and 16-bit numbers.
//
//   node tools/build-gesture-bank.mjs outdir mood:take.bvh [mood:take.bvh ...]
import * as THREE from 'three';
import { BVHLoader } from 'three/examples/jsm/loaders/BVHLoader.js';
import fs from 'fs';

export const BONES = { hips: 'Hips', spine: 'Spine', chest: 'Spine2', upperChest: 'Spine3', neck: 'Neck', head: 'Head',
  leftShoulder: 'LeftShoulder', leftUpperArm: 'LeftArm', leftLowerArm: 'LeftForeArm', leftHand: 'LeftHand',
  rightShoulder: 'RightShoulder', rightUpperArm: 'RightArm', rightLowerArm: 'RightForeArm', rightHand: 'RightHand',
  leftUpperLeg: 'LeftUpLeg', leftLowerLeg: 'LeftLeg', leftFoot: 'LeftFoot', leftToes: 'LeftToeBase',
  rightUpperLeg: 'RightUpLeg', rightLowerLeg: 'RightLeg', rightFoot: 'RightFoot', rightToes: 'RightToeBase' };
// How each bone's frame is defined. Both sides (source here, character in the app) use the same rule:
// main axis = to `child` (or along the segment from `parent` for end bones), second axis = `ref`.
export const RULES = {};
const FACING = ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head'];
for (const n of FACING) RULES[n] = { facing: true };
for (const side of ['left', 'right']) {
  const S = side[0].toUpperCase() + side.slice(1);
  RULES[side + 'Shoulder'] = { child: side + 'UpperArm', ref: 'up' };
  RULES[side + 'UpperArm'] = { child: side + 'LowerArm', ref: 'palm' + side };
  RULES[side + 'LowerArm'] = { child: side + 'Hand', ref: 'palm' + side };
  RULES[side + 'Hand'] = { child: side + 'MiddleProximal', ref: 'palm' + side };
  RULES[side + 'UpperLeg'] = { child: side + 'LowerLeg', ref: 'foot' + side };
  RULES[side + 'LowerLeg'] = { child: side + 'Foot', ref: 'foot' + side };
  RULES[side + 'Foot'] = { child: side + 'Toes', ref: 'up' };
  RULES[side + 'Toes'] = { parent: side + 'Foot', ref: 'up' };
  for (const [vrm, z, segs] of [['Thumb', 'Thumb', ['Metacarpal', 'Proximal', 'Distal']], ['Index', 'Index', ['Proximal', 'Intermediate', 'Distal']],
    ['Middle', 'Middle', ['Proximal', 'Intermediate', 'Distal']], ['Ring', 'Ring', ['Proximal', 'Intermediate', 'Distal']], ['Little', 'Pinky', ['Proximal', 'Intermediate', 'Distal']]]) {
    segs.forEach((seg, i) => {
      const n = side + vrm + seg; BONES[n] = S + 'Hand' + z + (i + 1);
      RULES[n] = i < 2 ? { child: side + vrm + segs[i + 1], ref: 'palm' + side } : { parent: side + vrm + segs[i - 1], ref: 'palm' + side };
    });
  }
}

function frameOf(main, sec) {
  const x = main.clone().normalize(), y = sec.clone().addScaledVector(x, -sec.dot(x));
  if (y.lengthSq() < 1e-8) y.set(0, 0, 1).addScaledVector(x, -x.z);
  y.normalize(); const z = x.clone().cross(y);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}

function take(file, start = 0, len = 0) {
  const { skeleton, clip } = new BVHLoader().parse(fs.readFileSync(file, 'utf8'));
  const root = skeleton.bones[0], by = Object.fromEntries(skeleton.bones.map(b => [b.name, b]));
  const mixer = new THREE.AnimationMixer(root); mixer.clipAction(clip).play();
  const P = n => by[BONES[n]].getWorldPosition(new THREE.Vector3());
  for (const b of skeleton.bones) b.quaternion.identity();
  root.position.set(0, 0, 0); root.updateMatrixWorld(true);
  const refs = { up: new THREE.Vector3(0, 1, 0) };
  for (const side of ['left', 'right']) {
    refs['palm' + side] = P(side + 'IndexProximal').sub(P(side + 'LittleProximal'));
    refs['foot' + side] = P(side + 'Toes').sub(P(side + 'Foot')); refs['foot' + side].y = 0;
  }
  const names = Object.keys(BONES), Bs = {};
  for (const n of names) {
    const r = RULES[n];
    if (r.facing) { Bs[n] = new THREE.Quaternion(); continue; }
    const main = r.child ? P(r.child).sub(P(n)) : P(n).sub(P(r.parent));
    Bs[n] = frameOf(main, refs[r.ref]);
  }
  const legLen = P('leftUpperLeg').distanceTo(P('leftLowerLeg')) + P('leftLowerLeg').distanceTo(P('leftFoot')) + (P('leftFoot').y - P('leftToes').y);
  const FPS = 30, frames = [];
  for (let t = 0; t <= clip.duration + 1e-6; t += 1 / FPS) {
    mixer.setTime(t); root.updateMatrixWorld(true);
    const G = {}; for (const n of names) G[n] = by[BONES[n]].getWorldQuaternion(new THREE.Quaternion()).multiply(Bs[n]);
    frames.push({ G, hp: P('hips'), toe: Math.min(P('leftToes').y, P('rightToes').y) });
  }
  frames.splice(0, 60);
  if (len) { frames.splice(0, Math.round(start * 30)); frames.length = Math.min(frames.length, Math.round(len * 30) + 1); }
  else frames.length = Math.min(frames.length, 30 * (+process.env.TAKE_SECONDS || 60) + 1);
  // face the camera: remove the overall heading of the first seconds
  const fwd = new THREE.Vector3(); for (const f of frames.slice(0, 90)) fwd.add(new THREE.Vector3(0, 0, 1).applyQuaternion(f.G.hips));
  const Y = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.atan2(fwd.x, fwd.z));
  for (const f of frames) for (const n of names) f.G[n].premultiply(Y);
  // YAW_LINEAR: also face forward at the end (a stance-change segment ends facing the camera), the heading
  // correction spread evenly over the segment
  if (process.env.YAW_LINEAR) {
    const head = fs => { const v = new THREE.Vector3(); for (const f of fs) v.add(new THREE.Vector3(0, 0, 1).applyQuaternion(f.G.hips)); return Math.atan2(v.x, v.z); };
    const y0 = head(frames.slice(0, 20)), y1 = head(frames.slice(-20)), up = new THREE.Vector3(0, 1, 0), R = new THREE.Quaternion();
    frames.forEach((f, i) => { const k = i / (frames.length - 1); R.setFromAxisAngle(up, -(y0 + (y1 - y0) * k)); for (const n of names) f.G[n].premultiply(R); });
  }
  // posture: remove most of the actor's constant slouch from the spine (tilt only, facing kept)
  for (const n of ['hips', 'spine', 'chest', 'upperChest', 'neck']) {
    const avg = new THREE.Vector4(), q = new THREE.Quaternion(), ref = frames[0].G[n];
    for (const f of frames) { q.copy(f.G[n]); if (q.dot(ref) < 0) q.set(-q.x, -q.y, -q.z, -q.w); avg.x += q.x; avg.y += q.y; avg.z += q.z; avg.w += q.w; }
    const M = new THREE.Quaternion(avg.x, avg.y, avg.z, avg.w).normalize();
    const fix = new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0).applyQuaternion(M), new THREE.Vector3(0, 1, 0)), 0.8);
    for (const f of frames) f.G[n].premultiply(fix);
  }
  // hips: height relative to standing on straight legs, drift removed
  const ground = Math.min(...frames.map(f => f.toe)), base = frames[0].hp.clone(), hip = [];
  const raw = frames.map(f => f.hp.clone().sub(base).applyQuaternion(Y));
  for (let i = 0; i < raw.length; i++) {
    let sx = 0, sz = 0, c = 0; for (let j = Math.max(0, i - 22); j < Math.min(raw.length, i + 23); j++) { sx += raw[j].x; sz += raw[j].z; c++; }
    hip.push([(raw[i].x - sx / c) / legLen, (frames[i].hp.y - ground) / legLen, (raw[i].z - sz / c) / legLen]);
  }
  return { names, frames, hip, fps: FPS };
}

// Keep the fewest keys such that slerping between them stays within `tol` radians of every original frame.
export function reduceQuats(qs, tol) {
  const keep = [0], ang = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a.dot(b)))), tmp = new THREE.Quaternion();
  let a = 0;
  while (a < qs.length - 1) {
    let b = a + 1;
    for (let c = a + 2; c < qs.length; c++) {
      let ok = true;
      for (let k = a + 1; k < c && ok; k++) { tmp.slerpQuaternions(qs[a], qs[c], (k - a) / (c - a)); if (ang(tmp, qs[k]) > tol) ok = false; }
      if (!ok) break; b = c;
      if (c - a > 45) break;   // keep at least one key every 1.5 s
    }
    keep.push(b); a = b;
  }
  return keep;
}
function reduceVec(vs, tol) {
  const keep = [0]; let a = 0;
  while (a < vs.length - 1) {
    let b = a + 1;
    for (let c = a + 2; c < vs.length; c++) {
      let ok = true;
      for (let k = a + 1; k < c && ok; k++) { const t = (k - a) / (c - a); for (let j = 0; j < 3; j++) if (Math.abs(vs[a][j] + (vs[c][j] - vs[a][j]) * t - vs[k][j]) > tol) ok = false; }
      if (!ok) break; b = c; if (c - a > 45) break;
    }
    keep.push(b); a = b;
  }
  return keep;
}
const b64 = typed => Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength).toString('base64');
const TOL = 0.4 * Math.PI / 180;

export function encodeTake(t) {
  const tracks = {};
  let prev;
  for (const n of t.names) {
    const qs = t.frames.map(f => f.G[n].clone());
    for (let i = 1; i < qs.length; i++) if (qs[i].dot(qs[i - 1]) < 0) qs[i].set(-qs[i].x, -qs[i].y, -qs[i].z, -qs[i].w);
    const keep = reduceQuats(qs, TOL);
    const idx = Uint16Array.from(keep), val = new Int16Array(keep.length * 4);
    keep.forEach((k, i) => { const q = qs[k]; val.set([q.x, q.y, q.z, q.w].map(x => Math.round(x * 32767)), i * 4); });
    tracks[n] = { k: b64(idx), q: b64(val) };
  }
  // Odd poses: arms spread out to the sides (upper arm lifted sideways, or forearm pointing straight out),
  // the "penguin" look. Stored as the share of such frames per second; the app avoids those stretches.
  const secs = Math.ceil(t.frames.length / 30), odd = new Uint8Array(secs), cnt = new Uint16Array(secs);
  const X = new THREE.Vector3();
  t.frames.forEach((f, i) => {
    let bad = false;
    for (const [side, sgn] of [['left', 1], ['right', -1]]) {
      const up = X.set(1, 0, 0).applyQuaternion(f.G[side + 'UpperArm']);
      const lat = Math.atan2(up.x * sgn, -up.y) * 180 / Math.PI;
      if (lat > 40 && Math.abs(up.z) < .5) bad = true;
      const lo = X.set(1, 0, 0).applyQuaternion(f.G[side + 'LowerArm']);
      if (lo.x * sgn > .72 && Math.abs(lo.y) < .5) bad = true;
    }
    if (bad) cnt[i / 30 | 0]++;
  });
  for (let k = 0; k < secs; k++) odd[k] = Math.round(100 * cnt[k] / 30);
  const hk = reduceVec(t.hip, 0.0015), hv = new Int16Array(hk.length * 3);
  hk.forEach((k, i) => hv.set(t.hip[k].map(x => Math.round(x * 16000)), i * 3));
  return { frames: t.frames.length, tracks, hip: { k: b64(Uint16Array.from(hk)), p: b64(hv) }, odd: b64(odd) };
}

if (process.argv[1].endsWith('build-gesture-bank.mjs')) {
  const [outdir, ...items] = process.argv.slice(2);
  fs.mkdirSync(outdir, { recursive: true });
  const banks = {};
  for (const item of items) {
    const [mood, spec] = item.split(':'), [file, start, len, label] = spec.split('@');
    const t = take(file, +start || 0, +len || 0), enc = encodeTake(t);
    (banks[mood] ??= []).push({ id: label || file.split('/').pop().replace('.bvh', '').replace('_x_1_0', '') + (len ? '_' + start + 's' : ''), duration: (t.frames.length - 1) / t.fps, ...enc });
    console.log(mood, file.split('/').pop(), ((t.frames.length - 1) / t.fps).toFixed(1) + 's');
  }
  for (const [mood, takes] of Object.entries(banks)) {
    const file = `${outdir}/${mood}.json`;
    fs.writeFileSync(file, JSON.stringify({ v: 1, mood, fps: 30, source: 'ZeroEGGS (Ubisoft La Forge), CC BY-NC-ND 4.0', takes }));
    console.log(file, (fs.statSync(file).size / 1024 | 0) + ' KB');
  }
}
