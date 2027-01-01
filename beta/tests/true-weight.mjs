// True Weight: gravity moves the chest's resting shape; the jiggle swings around it. Run with node --test beta/tests/true-weight.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import * as THREE from 'three';
import { VRMSpringBoneManager, VRMSpringBoneJoint } from '@pixiv/three-vrm';
import { makeSoftJiggle, weigh, SAG_MAX } from '../../src/softjiggle.js';
const Soft = makeSoftJiggle(THREE), DT = 1 / 60, TURN = { stand: [0, 0, 0], back: [-90, 0, 0], front: [90, 0, 0], left: [0, 0, -90], right: [0, 0, 90], head: [180, 0, 0] };
// scale: files made in centimetres hang under a parent of .01. tilt: bones whose own axes lie askew
function rig({ scale = 1, tilt = 0, set = {} } = {}) {
  const scene = new THREE.Group(), top = new THREE.Group(); top.scale.setScalar(scale); scene.add(top); const all = {};
  const bone = (n, p, x, y, z) => { const b = new THREE.Bone(); b.name = n; b.position.set(x, y, z).divideScalar(scale); p.add(b); return all[n] = b; };
  const hips = bone('hips', top, 0, 1, 0), chest = bone('chest', hips, 0, .25, 0), man = new VRMSpringBoneManager(), joints = [];
  for (const [s, k] of [['L', 1], ['R', -1]]) { const a = bone('Bust1_' + s, chest, .08 * k, 0, .06); a.rotation.set(tilt, tilt * k, tilt / 2); const b = bone('Bust2_' + s, a, 0, 0, .06); scene.updateMatrixWorld(true); const j = new VRMSpringBoneJoint(a, b, { stiffness: 2.2, dragForce: .22, gravityPower: 0, hitRadius: 0, ...set }); man.addJoint(j); joints.push(j); }
  man.setInitState(); const soft = new Soft(joints, man, { hips, chest });
  const turn = ([x, y, z]) => { hips.rotation.set(x * Math.PI / 180, y * Math.PI / 180, z * Math.PI / 180); scene.updateMatrixWorld(true); };
  const run = (n, dt = DT) => { for (let i = 0; i < n; i++) { soft.update(dt); man.update(dt); scene.updateMatrixWorld(true); } };
  const tip = s => chest.worldToLocal(all['Bust2_' + s].getWorldPosition(new THREE.Vector3())).multiplyScalar(scale);
  return { scene, hips, chest, all, man, joints, soft, turn, run, tip };
}
const modes = { classic: s => { s.setPlain(true); s.enable(false); }, smart: s => { s.setPlain(false); s.enable(true); }, both: s => { s.setPlain(true); s.enable(true); } };
const local = b => [...b.position, ...b.quaternion, ...b.scale], near = (a, b, e, m) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < e, `${m}: ${v} and ${b[i]}`));

test('standing, and leaning a few degrees: nothing at all', () => {
  for (const a of [0, 2, 4]) { const r = a * Math.PI / 180; assert.deepEqual([...weigh(-Math.cos(r), 0, Math.sin(r), 1, 1, [])].map(Math.abs), [0, 0, 0, 0, 0, 0]); }
});
test('any direction, any strength: inside its limit, and the same volume', () => {
  for (let i = 0; i < 4000; i++) { const v = new THREE.Vector3().randomDirection(), w = weigh(v.y, v.x, v.z, i % 2 ? 1 : -1, Math.random() * 2, []); assert.ok(Math.hypot(w[0], w[1], w[2]) <= SAG_MAX + 1e-9); assert.ok(Math.abs(w[3] + w[4] + w[5]) < 1e-12); assert.ok(w.every(Number.isFinite)); }
});
for (const [name, on] of Object.entries(modes)) for (const opt of [{}, { scale: .01 }, { tilt: .5 }]) test(`${name}${opt.scale ? ', model in centimetres' : opt.tilt ? ', bones askew' : ''}: each pose pulls the right way`, () => {
  const at = k => { const r = rig(opt); on(r.soft); r.turn(TURN.stand); r.run(60); r.turn(TURN[k]); r.run(240); return { L: r.tip('L'), R: r.tip('R'), s: r.all.Bust1_L.scale.clone().multiplyScalar(1) }; };
  const o = at('stand'), b = at('back'), f = at('front'), l = at('left'), r = at('right'), h = at('head'), cm = .01;
  assert.ok(b.L.x > o.L.x + .5 * cm && b.R.x < o.R.x - .5 * cm, 'on her back: outward'); assert.ok(b.L.z < o.L.z - .5 * cm, 'on her back: flatter');
  assert.ok(f.L.z > o.L.z + .3 * cm, 'face down: hangs away from her'); assert.ok(l.L.x > o.L.x + .5 * cm && l.R.x > o.R.x + .2 * cm, 'on her left side: both to that side'); assert.ok(r.L.x < o.L.x - .2 * cm && r.R.x < o.R.x - .5 * cm, 'on her right side: both to that side');
  assert.ok(h.L.y > o.L.y + 1 * cm, 'upside down: toward her chin'); for (const p of [b, f, h]) assert.ok(Math.abs(p.L.x + p.R.x) < .05 * cm, 'left and right alike'); near([b.s.x * b.s.y * b.s.z], [1], .02, 'same volume');
});
test('Classic: the same swing as without it while she stands', () => {
  const a = rig(), b = rig(); modes.classic(a.soft); b.soft.update = () => { }; modes.classic(b.soft);
  for (let i = 0; i < 300; i++) { const y = .04 * Math.sin(i * .3); for (const r of [a, b]) { r.hips.position.y = 1 + y; r.scene.updateMatrixWorld(true); r.run(1); } near(local(a.all.Bust1_L), local(b.all.Bust1_L), 1e-9, 'picture ' + i); }
});
test('the jiggle keeps its room in every pose', () => {
  const swing = (pose, axis) => { const r = rig(); modes.smart(r.soft); r.turn(TURN[pose]); r.run(200); let lo = 9, hi = -9; for (let i = 0; i < 240; i++) { r.hips.position.y = 1 + .03 * Math.sin(i * DT * 2 * Math.PI * 2.5); r.scene.updateMatrixWorld(true); r.run(1); if (i > 120) { const v = r.tip('L')[axis]; lo = Math.min(lo, v); hi = Math.max(hi, v); } } return hi - lo; };
  const up = swing('stand', 'y'); assert.ok(swing('head', 'y') > up * .6, 'upside down it bounces as well'); assert.ok(swing('left', 'x') > up * .3, 'on her side too');
});
test('turning over is smooth, and the same at 30 and 120 pictures a second', () => {
  const go = (fps, on) => { const r = rig(); on(r.soft); r.run(30); let last = null, most = 0; for (let i = 0; i < fps * 2; i++) { const t = Math.min(1, i / fps); r.turn([-90 * t, 0, 0]); r.run(1, 1 / fps); const p = r.tip('L'); if (last) most = Math.max(most, p.distanceTo(last) * fps); last = p; } r.run(fps * 2, 1 / fps); return { most, end: r.tip('L') }; };
  for (const on of Object.values(modes)) { const a = go(30, on), b = go(120, on); assert.ok(a.most < .25 && b.most < .25, `never jumps (${a.most.toFixed(2)}, ${b.most.toFixed(2)} m/s)`); assert.ok(a.end.distanceTo(b.end) < .001); }
});
test('the sliders say how much; a model that already hangs by itself gets less', () => {
  const sag = (v, set) => { const r = rig({ set }); modes.classic(r.soft); r.soft.setDroop(v); r.turn(TURN.head); r.run(200); return r.soft.probe()[0].up; };
  assert.ok(sag(0) < sag(.5) && sag(.5) < sag(1)); assert.ok(sag(.5, { gravityPower: 1 }) < sag(.5) * .7);
});
test('off means off, and another character gets her model back untouched', () => {
  for (const on of Object.values(modes)) { const r = rig(), was = local(r.all.Bust1_L), m = r.joints[0]._initialLocalMatrix.toArray(), q = r.joints[0]._initialLocalRotation.toArray(); on(r.soft); r.turn(TURN.head); r.run(100); r.soft.setPart('chest', false); r.run(5); near(local(r.all.Bust1_L), was, 1e-9, 'off'); near(r.joints[0]._initialLocalMatrix.toArray(), m, 1e-9, 'rest'); assert.equal(r.soft.alive, false);
    r.soft.setPart('chest', true); r.run(60); r.soft.setPlain(true); r.soft.enable(false); r.soft.release(); near(r.joints[0]._initialLocalMatrix.toArray(), m, 1e-9, 'rest'); near(r.joints[0]._initialLocalRotation.toArray(), q, 1e-9, 'rest'); near(r.all.Bust1_L.position.toArray(), was.slice(0, 3), 1e-9, 'place'); }
});
test('changing the engine while she lies there does not make it jump', () => {
  const r = rig(); modes.classic(r.soft); r.turn(TURN.back); r.run(200); const a = r.tip('L'); modes.smart(r.soft); r.run(1); assert.ok(r.tip('L').distanceTo(a) < .004); r.run(100); const b = r.tip('L'); modes.classic(r.soft); r.run(1); assert.ok(r.tip('L').distanceTo(b) < .004);
});
test('a picture in another pose, and back exactly as she was', () => {
  for (const on of Object.values(modes)) { const r = rig(); on(r.soft); r.run(100); const was = local(r.all.Bust1_L), m = r.joints[0]._initialLocalMatrix.toArray(); r.turn(TURN.head); const back = r.soft.settle(); r.scene.updateMatrixWorld(true); assert.ok(r.all.Bust1_L.position.y * 1 !== was[1]); r.turn(TURN.stand); back(); near(local(r.all.Bust1_L), was, 1e-12, 'bone'); near(r.joints[0]._initialLocalMatrix.toArray(), m, 1e-12, 'spring'); }
});
