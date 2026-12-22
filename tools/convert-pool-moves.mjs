// Pool Night moves: turns the Mixamo FBX files into one small file (beta/pool/moves.json), 30 frames a second.
// Travel across the floor is taken out of the hips and kept as its own curve (z), so the game can move her by exactly what her
// feet do: a planted foot stays planted. Lengths are in hip heights, so it fits any character.
//   node tools/convert-pool-moves.mjs <folder with the fbx files> beta/pool/moves.json
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import fs from 'node:fs';
globalThis.window ??= globalThis; globalThis.document ??= { createElementNS: () => ({ style: {}, addEventListener() { }, removeEventListener() { } }) };
const MAP = { Hips: 'hips', Spine: 'spine', Spine1: 'chest', Spine2: 'upperChest', Neck: 'neck', Head: 'head', LeftShoulder: 'leftShoulder', LeftArm: 'leftUpperArm', LeftForeArm: 'leftLowerArm', LeftHand: 'leftHand', RightShoulder: 'rightShoulder', RightArm: 'rightUpperArm', RightForeArm: 'rightLowerArm', RightHand: 'rightHand', LeftUpLeg: 'leftUpperLeg', LeftLeg: 'leftLowerLeg', LeftFoot: 'leftFoot', LeftToeBase: 'leftToes', RightUpLeg: 'rightUpperLeg', RightLeg: 'rightLowerLeg', RightFoot: 'rightFoot', RightToeBase: 'rightToes' };
// name: [file, from, to, keep turning (free movement instead of a straight walk)]
const TAKE = { start: ['Female_Start_Walking', 0, 1.867], stop: ['Female_Stop_And_Start_Walking', 0, 1.867], walk: ['-Walking.', 0, .967], sexy: ['Walking_sexy', 0, 1.367], staff: ['Iv_Pole_Walking', 0, 1.567], mad: ['Golf_Bad_Shot', 0, 7.6, true] };
const [dir, out] = process.argv.slice(2), files = fs.readdirSync(dir), res = {}, r4 = v => Math.round(v * 1e4) / 1e4;
for (const [name, [file, t0, t1, free]] of Object.entries(TAKE)) {
  const f = files.find(x => x.includes(file)), buf = fs.readFileSync(dir + '/' + f), a = new FBXLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '');
  a.updateMatrixWorld(true); const clip = a.animations.find(c => c.name === 'mixamo.com') || a.animations[0], bones = [];
  a.traverse(o => { const b = MAP[o.name.replace(/^mixamorig:?/, '')]; if (b && !bones.some(x => x.b === b)) bones.push({ b, o, rest: o.getWorldQuaternion(new THREE.Quaternion()).invert(), par: o.parent.getWorldQuaternion(new THREE.Quaternion()) }); });
  const hips = bones.find(b => b.b === 'hips').o, H = hips.getWorldPosition(new THREE.Vector3()).y, m = new THREE.AnimationMixer(a), act = m.clipAction(clip); act.setLoop(THREE.LoopOnce); act.clampWhenFinished = true; act.play();
  // the stick she swings: from one hand to the other while she holds it with both, seen from her right hand
  const rh = bones.find(b => b.b === 'rightHand'), pal = s => a.getObjectByName('mixamorig' + s + 'HandMiddle1').getWorldPosition(new THREE.Vector3()), axis = new THREE.Vector3();
  const n = Math.round((t1 - t0) * 30), q = new THREE.Quaternion(), last = {}, c = { dur: n / 30, n: n + 1, q: Object.fromEntries(bones.map(b => [b.b, []])), x: [], y: [], z: [] }; const p0 = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { m.setTime(Math.min(clip.duration - 1e-4, t0 + i / 30)); a.updateMatrixWorld(true);
    for (const { b, o, rest, par } of bones) { q.copy(o.quaternion).premultiply(par).multiply(rest); if (last[b] && last[b].dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w); last[b] = q.clone(); c.q[b].push(r4(q.x), r4(q.y), r4(q.z), r4(q.w)); }
    if (name === 'mad' && i < 45) axis.add(pal('Right').sub(pal('Left')).normalize().applyQuaternion(rh.o.getWorldQuaternion(new THREE.Quaternion()).multiply(rh.rest).invert()));
    const p = hips.getWorldPosition(new THREE.Vector3()).divideScalar(H); if (!i) p0.copy(p); c.x.push(r4(p.x - (free ? p0.x : 0))); c.y.push(r4(p.y)); c.z.push(r4(p.z - p0.z)); }
  if (name === 'mad') { c.axis = axis.normalize().toArray().map(r4); console.log('stick axis', c.axis); }
  res[name] = c; console.log(name, f, c.dur.toFixed(2) + 's', 'travel', c.z.at(-1));
}
fs.writeFileSync(out, JSON.stringify(res)); console.log((fs.statSync(out).size / 1024 | 0) + ' KB');
