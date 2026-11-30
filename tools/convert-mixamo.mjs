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
const [inp, out] = process.argv.slice(2);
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
    tracks.push({ b: bone, p: 'q', t: Array.from(tr.times, r4), v: vals.map(r4) });
  } else if (prop === 'position' && bone === 'hips') {
    tracks.push({ b: bone, p: 'p', t: Array.from(tr.times, r4), v: Array.from(tr.values, x => r4(x / hipsH)) });
  }
}
const pose = clip.duration < 0.2;
if (pose) for (const t of tracks) if (t.b === 'hips') { if (t.p === 'q') t.v = [0, 0, 0, 1]; else t.v = [0, 1, 0]; t.t = [0]; } // still pose: keep body upright, centred
fs.writeFileSync(out, JSON.stringify({ name: out.split('/').pop().replace('.json',''), duration: pose ? 1 : clip.duration, pose, tracks }));
console.log(out, clip.duration.toFixed(2) + 's', tracks.length, 'tracks', (fs.statSync(out).size/1024|0) + 'KB');
