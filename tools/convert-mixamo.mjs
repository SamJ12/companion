// Converts a Mixamo FBX into a model-independent clip keyed by standard humanoid bone names.
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import fs from 'fs';
const MAP = { Hips:'hips', Spine:'spine', Spine1:'chest', Spine2:'upperChest', Neck:'neck', Head:'head',
  LeftShoulder:'leftShoulder', LeftArm:'leftUpperArm', LeftForeArm:'leftLowerArm', LeftHand:'leftHand',
  RightShoulder:'rightShoulder', RightArm:'rightUpperArm', RightForeArm:'rightLowerArm', RightHand:'rightHand',
  LeftUpLeg:'leftUpperLeg', LeftLeg:'leftLowerLeg', LeftFoot:'leftFoot', LeftToeBase:'leftToes',
  RightUpLeg:'rightUpperLeg', RightLeg:'rightLowerLeg', RightFoot:'rightFoot', RightToeBase:'rightToes' };
for (const side of ['Left','Right']) for (const [m,v] of [['HandThumb','Thumb'],['HandIndex','Index'],['HandMiddle','Middle'],['HandRing','Ring'],['HandPinky','Little']])
  ['1','2','3'].forEach((n,i)=>{ MAP[side+m+n] = side.toLowerCase()+v+(v==='Thumb'?['Metacarpal','Proximal','Distal'][i]:['Proximal','Intermediate','Distal'][i]); });
const [inp, out, mode] = process.argv.slice(2);
const ONCE = mode === 'once'; // one-shot clips (transitions): keep start and end as captured, no loop smoothing
const buf = fs.readFileSync(inp);
const asset = new FBXLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '');
asset.updateMatrixWorld(true);
const clip = asset.animations.find(a => a.name === 'mixamo.com') || asset.animations[0];
const hipsNode = asset.getObjectByName('mixamorigHips') || asset.getObjectByName('mixamorig:Hips');
const hipsH = hipsNode.position.y;
const q = new THREE.Quaternion(), rInv = new THREE.Quaternion(), pRest = new THREE.Quaternion();
const r4 = v => Math.round(v * 1e4) / 1e4;
const tracks = [];
for (const tr of clip.tracks) {
  const [node, prop] = tr.name.split('.');
  const bone = MAP[node.replace(/^mixamorig:?/, '')]; if (!bone) continue;
  const n = asset.getObjectByName(node);
  n.getWorldQuaternion(rInv).invert(); n.parent.getWorldQuaternion(pRest);
  if (prop === 'quaternion') {
    const vals = Array.from(tr.values);
    for (let i = 0; i < vals.length; i += 4) { q.fromArray(vals, i).premultiply(pRest).multiply(rInv).toArray(vals, i); }
    const T = tr.times, n = T.length, first = new THREE.Quaternion().fromArray(vals, 0), qq = new THREE.Quaternion();
    for (let i = 0; i < n && !ONCE; i++) { const w = (T[i] - (T[n - 1] - 0.3)) / 0.3; if (w > 0 && n > 2) { qq.fromArray(vals, i * 4).slerp(first, Math.min(1, w)).toArray(vals, i * 4); } }
    tracks.push({ b: bone, p: 'q', t: Array.from(T, r4), v: vals.map(r4) });
  } else if (prop === 'position' && bone === 'hips') {
    // In place: remove travel across the floor (moving average over ~1.5s), keep the local hip motion.
    const v = Array.from(tr.values, x => x / hipsH), T = tr.times, n = T.length, out = v.slice();
    for (const ax of [0, 2]) for (let i = 0; i < n && !ONCE; i++) {
      let s = 0, c = 0; for (let j = 0; j < n; j++) if (Math.abs(T[j] - T[i]) <= 0.75) { s += v[j * 3 + ax]; c++; }
      out[i * 3 + ax] = v[i * 3 + ax] - s / c;
    }
    // Seamless loop: spread the start/end gap evenly over the clip so the hips never jump when it repeats.
    const span = T[n - 1] - T[0] || 1;
    if (!ONCE) for (const ax of [0, 1, 2]) { const gap = out[(n - 1) * 3 + ax] - out[ax]; for (let i = 0; i < n; i++) out[i * 3 + ax] -= gap * (T[i] - T[0]) / span; }
    tracks.push({ b: bone, p: 'p', t: Array.from(T, r4), v: out.map(r4) });
  }
}
const pose = clip.duration < 0.2;
if (pose) for (const t of tracks) { // still pose: hold it for 1s; keep hips rotation, centre the body
  if (t.b === 'hips' && t.p === 'p') t.v = [0, t.v[1], 0];
  t.t = [0, 1]; t.v = t.v.slice(0, t.p === 'q' ? 4 : 3); t.v = t.v.concat(t.v);
}
fs.writeFileSync(out, JSON.stringify({ name: out.split('/').pop().replace('.json',''), duration: pose ? 1 : clip.duration, pose, once: ONCE, tracks }));
console.log(out, clip.duration.toFixed(2) + 's', tracks.length, 'tracks', (fs.statSync(out).size/1024|0) + 'KB');
