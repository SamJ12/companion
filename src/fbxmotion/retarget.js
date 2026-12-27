// The movement inside an FBX file, as one of the app's own clips (the format of anims/*.json): a rotation per standard bone, measured
// from a T-pose that faces you, and the place of her hips in hip heights. That is why it then fits every character.
// Files differ in everything: names of the bones (Mixamo, Unreal, Blender, 3ds Max, Daz, VRM, SMPL), which way is up, how big, and whether
// the arms hang (A-pose) or are stretched out while standing at rest. So nothing is taken for granted here:
//   names   split into words, side taken out, looked up in a list; the spine and the fingers are counted along their chains
//   axes    up and left are read from the skeleton itself
//   rest    arms and legs that don't lie as in a T-pose are laid there first
import { AnimationMixer, LoopOnce, Matrix4, Quaternion, Vector3 } from 'three';

export const PARENT = { spine: 'hips', chest: 'spine', upperChest: 'chest', neck: 'upperChest', head: 'neck' };
const FINGERS = { thumb: 'Thumb', index: 'Index', middle: 'Middle', mid: 'Middle', ring: 'Ring', pinky: 'Little', pinkie: 'Little', little: 'Little' };
const JOINTS = f => f === 'Thumb' ? ['Metacarpal', 'Proximal', 'Distal'] : ['Proximal', 'Intermediate', 'Distal'];
for (const s of ['left', 'right']) {
  Object.assign(PARENT, { [s + 'Shoulder']: 'upperChest', [s + 'UpperArm']: s + 'Shoulder', [s + 'LowerArm']: s + 'UpperArm', [s + 'Hand']: s + 'LowerArm', [s + 'UpperLeg']: 'hips', [s + 'LowerLeg']: s + 'UpperLeg', [s + 'Foot']: s + 'LowerLeg', [s + 'Toes']: s + 'Foot' });
  for (const f of ['Thumb', 'Index', 'Middle', 'Ring', 'Little']) JOINTS(f).forEach((j, i, all) => { PARENT[s + f + j] = i ? s + f + all[i - 1] : s + 'Hand'; });
}
export const ORDER = ['hips', ...Object.keys(PARENT)];   // parents always come before their children

// ---------- Names
const NOISE = /^(mixamorig|bip|valve|biped|valvebiped|j|c|def|bn|bone|jnt|joint|bind|sk|skel|character|rig|b|f|bend|m|avg)$/;
const NOT = /^(ik|fk|mch|org|ctrl|control|pole|target|twist|roll|end|nub|tip|helper|socket|attach|weapon|prop|corrective|offset|dummy)$/;
const LIMBS = [['Collar', /^(clavicle|collar|collarbone)$/], ['Shoulder', /^shoulder$/], ['UpperArm', /^(upperarm|uparm|arm|armupper|shldr|bicep)$/], ['LowerArm', /^(lowerarm|forearm|loarm|armlower|elbow)$/], ['Hand', /^(hand|wrist)$/],
  ['UpperLeg', /^(upperleg|upleg|thigh|hip|legupper)$/], ['Leg', /^leg$/], ['LowerLeg', /^(lowerleg|loleg|leglower|calf|shin|knee)$/], ['Foot', /^foot$/], ['Ankle', /^ankle$/], ['Toes', /^(toes?|toebase|ball)$/]];
export function readName(name) {
  const words = String(name).replace(/^.*[:|]/, '').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Za-z])(\d)/g, '$1 $2').replace(/(\d)([A-Za-z])/g, '$1 $2').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  let side = '', num = '', core = '';
  for (const w of words) {
    if (NOT.test(w)) return null;
    if (!side && /^(l|left|lft)$/.test(w)) side = 'left'; else if (!side && /^(r|right|rgt)$/.test(w)) side = 'right';
    else if (/^\d+$/.test(w)) { if (core) num += w; } else if (!NOISE.test(w)) core += w;
  }
  if (!side) { const m = /^(left|right)(.+)$/.exec(core); if (m) { side = m[1]; core = m[2]; } }
  return core ? { side, core, num } : null;
}
const depth = n => { let d = 0; while (n = n.parent) d++; return d; };
export function findBones(root) {
  const hit = {}, add = (k, n) => (hit[k] ||= []).push(n), spine = [];
  root.traverse(n => {
    if (n.isMesh || n.isLight || n.isCamera || n === root) return;
    const r = readName(n.userData?.originalName || n.name); if (!r) return; const { side, core, num } = r;
    if (!side) {
      if (/^(hips?|pelvis)$/.test(core)) add('hips', n); else if (/^neck(lower|upper)?$/.test(core)) add('neck', n); else if (core === 'head') add('head', n);
      else if (/^(lower|upper)?(spine|chest|torso|abdomen|waist)(lower|upper)?$/.test(core)) spine.push(n);
      return;
    }
    for (const [k, re] of LIMBS) if (re.test(core)) return add(side + k, n);
    const f = /^(?:hand)?(?:finger)?(thumb|index|middle|mid|ring|pinky|pinkie|little)(?:finger)?(metacarpal|proximal|intermediate|distal)?$/.exec(core);
    if (f) { if (f[2] !== 'metacarpal' || f[1] === 'thumb') add(side + FINGERS[f[1]] + '*', n); }
    else if (core === 'finger' && num) { const i = +num[0]; if (i < 5) add(side + ['Thumb', 'Index', 'Middle', 'Ring', 'Little'][i] + '*', n); }   // 3ds Max: Finger0, Finger01, Finger02...
  });
  for (const k in hit) hit[k].sort((a, b) => depth(a) - depth(b));
  const one = k => hit[k]?.[0], out = {}, set = (k, n) => { if (n) out[k] = n; };
  spine.sort((a, b) => depth(a) - depth(b));
  set('hips', one('hips') || spine.shift());
  const S = spine.filter(n => n !== out.hips);
  if (S.length) { set('spine', S[0]); if (S.length > 1) set('chest', S[S.length > 2 ? Math.floor((S.length - 1) / 2) : 1]); if (S.length > 2) set('upperChest', S[S.length - 1]); }
  set('neck', one('neck')); set('head', one('head'));
  for (const s of ['left', 'right']) {
    const h = k => one(s + k), up = h('UpperArm');
    set(s + 'UpperArm', up || h('Shoulder')); set(s + 'Shoulder', h('Collar') || (up ? h('Shoulder') : null));   // "Shoulder" is the arm itself where nothing else is
    set(s + 'LowerArm', h('LowerArm')); set(s + 'Hand', h('Hand'));
    set(s + 'UpperLeg', h('UpperLeg') || (h('LowerLeg') ? h('Leg') : null)); set(s + 'LowerLeg', h('LowerLeg') || (h('UpperLeg') ? h('Leg') : null));
    set(s + 'Foot', h('Ankle') || h('Foot')); set(s + 'Toes', h('Toes') || (h('Ankle') ? h('Foot') : null));
    for (const f of ['Thumb', 'Index', 'Middle', 'Ring', 'Little']) (hit[s + f + '*'] || []).slice(0, 3).forEach((n, i) => set(s + f + JOINTS(f)[i], n));
  }
  return out;
}
export const NEEDED = ['hips', ...['left', 'right'].flatMap(s => ['UpperArm', 'LowerArm', 'UpperLeg', 'LowerLeg'].map(k => s + k))];
const oops = m => Object.assign(Error(m), { friendly: true });

// ---------- The movement
const FPS = 30, LONGEST = 59, r4 = x => Math.round(x * 1e4) / 1e4;
export function retarget(asset, name) {
  if (!asset.animations?.length) throw oops('There is no movement in this file, only a model.');
  asset.updateMatrixWorld(true);
  const bones = findBones(asset); if (NEEDED.some(k => !bones[k])) throw oops('No human skeleton found in this file.');
  // which take: the one that moves most of her bones, and of those the longest
  const names = new Set(Object.values(bones).map(n => n.name)), used = c => c.tracks.filter(t => names.has(t.name.slice(0, t.name.lastIndexOf('.'))) && t.times.length > 1);
  const takes = asset.animations.map(c => ({ c, t: used(c) })).filter(x => x.t.length).sort((a, b) => b.t.length - a.t.length || b.c.duration - a.c.duration);
  if (!takes.length) throw oops('The movement in this file does not belong to a human skeleton.');
  const { c: take, t: moving } = takes[0]; let from = Infinity, to = 0; for (const t of moving) { from = Math.min(from, t.times[0]); to = Math.max(to, t.times[t.times.length - 1]); }
  const whole = to - from; if (!(whole > .03)) throw oops('This file holds a single pose, not a movement.');
  const length = Math.min(whole, LONGEST), n = Math.max(2, Math.round(length * FPS) + 1);

  const list = ORDER.filter(b => bones[b]), place = b => bones[b].getWorldPosition(new Vector3()), rest = {}, at = {};
  for (const b of list) { rest[b] = bones[b].getWorldQuaternion(new Quaternion()); at[b] = place(b); }
  // axes: her left becomes +x, up +y, and so she looks along +z
  const axis = v => { const a = v.toArray(), m = a.map(Math.abs), i = m.indexOf(Math.max(...m)); return m[i] > .9 * v.length() ? new Vector3().setComponent(i, Math.sign(a[i])) : v.clone().normalize(); };
  const top = at.head || at.neck || at.upperChest || at.chest || at.spine || at.leftUpperArm.clone().add(at.rightUpperArm).multiplyScalar(.5);
  const up = axis(top.clone().sub(at.hips)), left = at.leftUpperLeg.clone().sub(at.rightUpperLeg); left.addScaledVector(up, -left.dot(up));
  if (!(up.lengthSq() > .5) || !(left.lengthSq() > 0)) throw oops('The skeleton in this file has no usable standing pose.');
  const L = axis(left); L.addScaledVector(up, -L.dot(up)).normalize();
  const B = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(L, up, L.clone().cross(up)).transpose()), Bi = B.clone().invert();
  // rest: which turn lays a limb as in a T-pose. Small differences are how that body is built, and stay.
  const lay = {}, still = new Quaternion(), dir = (a, b) => at[b].clone().sub(at[a]).applyQuaternion(B).normalize();
  const limb = (a, b, want, before = still) => { if (!at[b] || at[a].distanceToSquared(at[b]) < 1e-12) return lay[a] = before; const d = dir(a, b).applyQuaternion(before); return lay[a] = d.angleTo(want) < .17 ? before : new Quaternion().setFromUnitVectors(d, want).multiply(before); };
  for (const [s, x] of [['left', 1], ['right', -1]]) {
    const out = new Vector3(x, 0, 0), down = new Vector3(0, -1, 0);
    const u = limb(s + 'UpperArm', s + 'LowerArm', out), l = limb(s + 'LowerArm', s + 'Hand', out, u), h = at[s + 'Hand'] ? limb(s + 'Hand', s + 'MiddleProximal', out, l) : l;
    for (const b of list) if (b.startsWith(s) && /Thumb|Index|Middle|Ring|Little/.test(b)) lay[b] = h;
    limb(s + 'LowerLeg', s + 'Foot', down, limb(s + 'UpperLeg', s + 'LowerLeg', down));
  }
  const back = {}; for (const b of list) back[b] = (lay[b] || still).clone().multiply(B).multiply(rest[b]).invert();   // standing in a T-pose, facing you: undone
  // size: from her legs, because some files put the standing hips at zero
  const foot = s => at[s + 'Foot'] ? at[s + 'LowerLeg'].distanceTo(at[s + 'Foot']) : at[s + 'UpperLeg'].distanceTo(at[s + 'LowerLeg']) * .95;
  const leg = ['left', 'right'].reduce((a, s) => a + (at[s + 'UpperLeg'].distanceTo(at[s + 'LowerLeg']) + foot(s)) / 2, 0), hipDrop = Math.max(0, at.hips.clone().sub(at.leftUpperLeg).dot(up));
  if (!(leg > 0)) throw oops('The skeleton in this file has no usable standing pose.');
  const guess = leg * 1.1 + hipDrop, stand = at.hips.dot(up), H = Math.abs(stand / guess - 1) < .15 ? stand : guess;

  const mixer = new AnimationMixer(asset), act = mixer.clipAction(take); act.setLoop(LoopOnce, 1); act.clampWhenFinished = true; act.play();
  const Q = Object.fromEntries(list.map(b => [b, new Float32Array(n * 4)])), P = new Float32Array(n * 3), D = Object.fromEntries(list.map(b => [b, new Quaternion()])), inv = new Quaternion(), v = new Vector3();
  const above = b => { let p = PARENT[b]; while (p && !bones[p]) p = PARENT[p]; return p; }, over = Object.fromEntries(list.map(b => [b, above(b)]));
  const feet = ['leftFoot', 'rightFoot', 'leftToes', 'rightToes'].filter(b => bones[b]); let low = Infinity;
  for (let i = 0; i < n; i++) {
    mixer.setTime(Math.min(to, from + length * i / (n - 1)) - (i === n - 1 ? 1e-5 : 0)); asset.updateMatrixWorld(true);
    bones.hips.getWorldPosition(v).applyQuaternion(B).divideScalar(H).toArray(P, i * 3);
    for (const b of feet) low = Math.min(low, bones[b].getWorldPosition(v).applyQuaternion(B).y / H);
    for (const b of list) {
      bones[b].getWorldQuaternion(D[b]).premultiply(B).multiply(back[b]); const q = inv.identity(); if (over[b]) q.copy(D[over[b]]).invert(); q.multiply(D[b]).normalize();
      const a = Q[b], j = i * 4, s = i && a[j - 4] * q.x + a[j - 3] * q.y + a[j - 2] * q.z + a[j - 1] * q.w < 0 ? -1 : 1; a[j] = q.x * s; a[j + 1] = q.y * s; a[j + 2] = q.z * s; a[j + 3] = q.w * s;
    }
  }
  mixer.stopAllAction();
  // she begins facing you: whole quarter turns only, so a move that starts at an angle keeps it
  v.set(0, 0, 1).applyQuaternion(inv.fromArray(Q.hips, 0)); const quarter = Math.hypot(v.x, v.z) > .5 ? Math.round(Math.atan2(v.x, v.z) / (Math.PI / 2)) : 0;
  if (quarter) { const Y = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), -quarter * Math.PI / 2), q = new Quaternion(); for (let i = 0; i < n; i++) { q.fromArray(Q.hips, i * 4).premultiply(Y).toArray(Q.hips, i * 4); v.fromArray(P, i * 3).applyQuaternion(Y).toArray(P, i * 3); } }
  // the floor: where her lowest foot is, if the file has it somewhere else altogether
  if (feet.length && (low < -.12 || low > .3)) for (let i = 0; i < n; i++) P[i * 3 + 1] -= low - .05;
  // she stays in the picture: a step stays a step, but a walk becomes a walk on the spot
  let far = 0; for (let i = 0; i < n; i++) far = Math.max(far, Math.hypot(P[i * 3] - P[0], P[i * 3 + 2] - P[2]));
  for (const ax of [0, 2]) {
    const a = Float64Array.from({ length: n }, (_, i) => P[i * 3 + ax]), sum = new Float64Array(n + 1), w = Math.round(.75 * FPS); for (let i = 0; i < n; i++) sum[i + 1] = sum[i] + a[i];
    for (let i = 0; i < n; i++) { const r = Math.min(w, i, n - 1 - i); P[i * 3 + ax] = far > .8 ? a[i] - (sum[i + r + 1] - sum[i - r]) / (2 * r + 1) : a[i] - a[0]; }
  }
  const t = Array.from({ length: n }, (_, i) => r4(length * i / (n - 1)));
  return { clip: { name, duration: length + .001, once: true, tracks: [{ b: 'hips', p: 'p', t, v: Array.from(P, r4) }, ...list.map(b => ({ b, p: 'q', t, v: Array.from(Q[b], r4) }))] }, takes: takes.length, cut: whole > LONGEST };
}
