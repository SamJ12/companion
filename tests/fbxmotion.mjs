// node tests/fbxmotion.mjs   The FBX reader (src/fbxmotion/retarget.js): the same movement on skeletons that differ in everything else
// (names, axes, size, how the bones lie, arms hanging) must come out as the same movement.
import { AnimationClip, Bone, Euler, Group, Quaternion, QuaternionKeyframeTrack, Vector3, VectorKeyframeTrack } from 'three';
import { findBones, ORDER, PARENT, readName, retarget } from '../src/fbxmotion/retarget.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };

const T = { hips: [0, .95, 0], spine: [0, 1.05, 0], chest: [0, 1.18, 0], upperChest: [0, 1.3, 0], neck: [0, 1.45, 0], head: [0, 1.55, 0] };
for (const [s, x] of [['left', 1], ['right', -1]]) Object.assign(T, { [s + 'Shoulder']: [.05 * x, 1.4, 0], [s + 'UpperArm']: [.17 * x, 1.4, 0], [s + 'LowerArm']: [.43 * x, 1.4, 0], [s + 'Hand']: [.68 * x, 1.4, 0], [s + 'MiddleProximal']: [.77 * x, 1.4, 0], [s + 'UpperLeg']: [.1 * x, .9, 0], [s + 'LowerLeg']: [.1 * x, .5, 0], [s + 'Foot']: [.1 * x, .08, 0], [s + 'Toes']: [.1 * x, .02, .13] });
const L = ORDER.filter(b => T[b]), over = b => { let p = PARENT[b]; while (p && !T[p]) p = PARENT[p]; return p; };
const NAMES = {
  mixamo: b => 'mixamorig:' + ({ spine: 'Spine', chest: 'Spine1', upperChest: 'Spine2', hips: 'Hips', neck: 'Neck', head: 'Head' }[b] || b.replace('left', 'Left').replace('right', 'Right').replace('UpperArm', 'Arm').replace('LowerArm', 'ForeArm').replace('UpperLeg', 'UpLeg').replace('LowerLeg', 'Leg').replace('Toes', 'ToeBase').replace('MiddleProximal', 'HandMiddle1')),
  unreal: b => ({ hips: 'pelvis', spine: 'spine_01', chest: 'spine_02', upperChest: 'spine_03', neck: 'neck_01', head: 'head' }[b] || b.replace(/^(l|r)(eft|ight)(.*)$/, (_, s, __, k) => ({ Shoulder: 'clavicle', UpperLeg: 'thigh', LowerLeg: 'calf', Toes: 'ball', MiddleProximal: 'middle_01' }[k] || k.toLowerCase()) + '_' + s)),
  blender: b => ({ hips: 'hips', spine: 'spine', chest: 'chest', upperChest: 'upper_chest' }[b] || b.replace(/^(l|r)(eft|ight)(.*)$/, (_, s, __, k) => 'DEF-' + ({ UpperArm: 'upper_arm', LowerArm: 'forearm', UpperLeg: 'thigh', LowerLeg: 'shin', Toes: 'toe', MiddleProximal: 'f_middle.01' }[k] || k.toLowerCase()) + '.' + s.toUpperCase())),
  biped: b => 'Bip001 ' + ({ hips: 'Pelvis', spine: 'Spine', chest: 'Spine1', upperChest: 'Spine2', neck: 'Neck', head: 'Head' }[b] || b.replace(/^(l|r)(eft|ight)(.*)$/, (_, s, __, k) => s.toUpperCase() + ' ' + ({ Shoulder: 'Clavicle', LowerArm: 'Forearm', UpperLeg: 'Thigh', LowerLeg: 'Calf', Toes: 'Toe0', MiddleProximal: 'Finger2' }[k] || k))),
  smpl: b => ({ hips: 'Pelvis', spine: 'Spine1', chest: 'Spine2', upperChest: 'Spine3', neck: 'Neck', head: 'Head' }[b] || b.replace(/^(l|r)(eft|ight)(.*)$/, (_, s, __, k) => s.toUpperCase() + '_' + ({ Shoulder: 'Collar', UpperArm: 'Shoulder', LowerArm: 'Elbow', Hand: 'Wrist', UpperLeg: 'Hip', LowerLeg: 'Knee', Foot: 'Ankle', Toes: 'Foot', MiddleProximal: 'Middle1' }[k]))),
  vroid: b => 'J_Bip_' + ({ hips: 'C_Hips', spine: 'C_Spine', chest: 'C_Chest', upperChest: 'C_UpperChest', neck: 'C_Neck', head: 'C_Head' }[b] || b.replace(/^(l|r)(eft|ight)(.*)$/, (_, s, __, k) => s.toUpperCase() + '_' + ({ Toes: 'ToeBase', MiddleProximal: 'Middle1' }[k] || k))),
};
for (const k in NAMES) for (const b of L) if (!readName(NAMES[k](b))) ok(false, k + ': ' + NAMES[k](b));

// the movement: every bone turns its own way; the hips also bob and sway
const seed = i => Math.sin(i * 91.7) * .5, turn = (b, t) => { const i = L.indexOf(b), a = Math.sin(t * 2) * (b === 'hips' ? .3 : .6); return new Quaternion().setFromEuler(new Euler(seed(i) * a, seed(i + 9) * a, seed(i + 30) * a)); };
const sway = t => new Vector3(.05 * Math.sin(t * 2), .95 + .04 * Math.sin(t * 3), .03 * Math.sin(t));
const vec = a => new Vector3(...a);
function figure({ names, scale = 1, root = new Quaternion(), droop = 0, axes = 0, zero = false }) {
  // rest: bones lie in any direction (axes), arms may hang (droop)
  const wr = {}, wp = {}, D = {}; for (const b of L) {
    const s = b.startsWith('left') ? -1 : 1, arm = /UpperArm|LowerArm|Hand|Middle/.test(b); D[b] = arm ? new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), s * droop) : new Quaternion();
    const p = over(b); wp[b] = p ? vec(T[b]).sub(vec(T[p])).applyQuaternion(D[p]).add(wp[p]) : zero ? new Vector3() : vec(T[b]);
    const i = L.indexOf(b); wr[b] = D[b].clone().multiply(new Quaternion().setFromEuler(new Euler(axes * seed(i) * 5, axes * seed(i + 3) * 5, axes * seed(i + 5) * 5)));
  }
  const top = new Group(); top.name = 'Armature'; top.quaternion.copy(root); top.scale.setScalar(scale); const N = {};
  for (const b of L) { const n = N[b] = new Bone(), p = over(b); n.name = NAMES[names](b).replace(/[\s.:]/g, '_'); n.userData.originalName = NAMES[names](b); const inv = p ? wr[p].clone().invert() : new Quaternion(); n.quaternion.copy(inv).multiply(wr[b]); n.position.copy(p ? wp[b].clone().sub(wp[p]).applyQuaternion(inv) : wp[b]); (p ? N[p] : top).add(n); }
  const times = Array.from({ length: 61 }, (_, i) => i / 30), W = times.map(t => { const w = {}; for (const b of L) { const p = over(b); w[b] = (p ? w[p].clone() : new Quaternion()).multiply(turn(b, t)); } return w; });
  const tracks = L.map(b => new QuaternionKeyframeTrack(N[b].name + '.quaternion', times, times.flatMap((_, i) => { const full = x => W[i][x].clone().multiply(D[x].clone().invert()).multiply(wr[x]), p = over(b); return (p ? full(p).invert() : new Quaternion()).multiply(full(b)).toArray(); })));
  tracks.push(new VectorKeyframeTrack(N.hips.name + '.position', times, times.flatMap(t => sway(t).toArray())));
  top.animations = [new AnimationClip('Take', -1, tracks)]; return top;
}
const X = a => new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), a), Y = a => new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), a);
for (const [what, o] of Object.entries({
  'Mixamo': { names: 'mixamo' }, 'Unreal, centimetres, Z up, arms hanging': { names: 'unreal', scale: 100, root: X(Math.PI / 2), droop: .8, axes: 1 }, 'Blender, bones lying anyhow': { names: 'blender', axes: 1 },
  '3ds Max, turned away, arms hanging': { names: 'biped', root: Y(Math.PI), droop: .6, axes: 1, scale: 2.54 }, 'SMPL, standing hips at zero': { names: 'smpl', zero: true }, 'VRoid, looking sideways': { names: 'vroid', root: Y(Math.PI / 2) },
})) {
  const r = figure(o), found = findBones(r); ok(L.every(b => found[b]?.userData.originalName === NAMES[o.names](b)), what + ': every bone found' + L.filter(b => found[b]?.userData.originalName !== NAMES[o.names](b)).map(b => ' ' + b + '=' + found[b]?.userData.originalName).join());
  const { clip } = retarget(r, 'x'); let worst = 0, who = ''; const q = new Quaternion(), P = clip.tracks.find(t => t.p === 'p');
  for (const b of L) { const k = clip.tracks.find(t => t.b === b && t.p === 'q'); k.t.forEach((t, i) => { const a = q.fromArray(k.v, i * 4).normalize().angleTo(turn(b, t)) * 57.3; if (a > worst) { worst = a; who = b; } }); }
  ok(worst < 1.5, `${what}: the movement is the same (${worst.toFixed(2)} degrees at most, ${who})`);
  const s0 = sway(0); let far = 0; P.t.forEach((t, i) => { const s = sway(t); far = Math.max(far, Math.abs(P.v[i * 3] - (s.x - s0.x) / .95), Math.abs(P.v[i * 3 + 1] - s.y / .95), Math.abs(P.v[i * 3 + 2] - (s.z - s0.z) / .95)); });
  ok(far < .05, `${what}: hips where they belong (${far.toFixed(3)} hip heights off at most)`);
}
const says = (f, m) => { try { f(); ok(false, m); } catch (e) { ok(e.friendly === true, m + ': "' + e.message + '"'); } };
{ const r = figure({ names: 'mixamo' }); r.animations = []; says(() => retarget(r, 'x'), 'only a model'); }
{ const r = figure({ names: 'mixamo' }); r.traverse(n => { n.userData = {}; n.name = 'box' + n.id; }); says(() => retarget(r, 'x'), 'not a human'); }
console.log(fails ? fails + ' failed' : 'all good'); process.exit(fails ? 1 : 0);
