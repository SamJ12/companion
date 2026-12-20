// Smart jiggle physics: stable, settles, moves in 3D like the research says, exaggerate makes it bigger.
// Run: node tests/softjiggle.mjs
import * as THREE from 'three';
import { makeSoftJiggle } from '../src/softjiggle.js';
const SoftJiggle = makeSoftJiggle(THREE);

let fails = 0;
const ok = (c, m) => { console.log((c ? '  ok  ' : '  FAIL') + ' ' + m); if (!c) fails++; };

function rig() {
  const scene = new THREE.Group();
  const bone = (name, parent, x, y, z) => { const b = new THREE.Bone(); b.name = name; b.position.set(x, y, z); parent.add(b); return b; };
  const hips = bone('hips', scene, 0, 0.95, 0), spine = bone('spine', hips, 0, 0.1, 0), chest = bone('chest', spine, 0, 0.15, 0);
  const lLeg = bone('leftUpperLeg', hips, 0.09, -0.05, 0), rLeg = bone('rightUpperLeg', hips, -0.09, -0.05, 0);
  const bl = bone('J_Sec_L_Bust1', chest, 0.08, 0.0, 0.06), bl2 = bone('J_Sec_L_Bust2', bl, 0, 0, 0.05);
  const br = bone('J_Sec_R_Bust1', chest, -0.08, 0.0, 0.06), br2 = bone('J_Sec_R_Bust2', br, 0, 0, 0.05);
  scene.updateMatrixWorld(true);
  const joints = [bl, bl2, br, br2].map(b => ({ bone: b, reset() { } }));
  const sb = { del: 0, add: 0, deleteJoint() { this.del++; }, addJoint() { this.add++; } };
  const sj = new SoftJiggle(joints, sb, { hips, chest, leftUpperLeg: lLeg, rightUpperLeg: rLeg });
  return { scene, hips, chest, bl, sj, sb };
}
const finite = v => Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z);

// 1. setup
{
  const { sj, sb } = rig();
  ok(sj.items.length === 2, 'drives the two chain roots only (left and right), not the tips');
  ok(sj.items.every(i => i.out.z > 0.9), 'breasts point forward');
  sj.enable(true); ok(sb.del === 2, 'takes the roots off the plain spring'); sj.enable(false); ok(sb.add === 2, 'hands them back when turned off');
}
// 2. a drop: she dips 5 cm and comes back; the chest lags, swings, then settles back to rest
{
  const { scene, hips, bl, sj } = rig(); sj.enable(true);
  let maxUp = 0, maxDown = 0, t = 0; const dt = 1 / 60;
  for (let f = 0; f < 240; f++, t += dt) {
    hips.position.y = 0.95 - (t < 0.3 ? 0.05 * Math.sin(Math.PI * t / 0.3) : 0);
    scene.updateMatrixWorld(true); sj.update(dt);
    const p = sj.probe()[0]; maxUp = Math.max(maxUp, p.up); maxDown = Math.min(maxDown, p.up);
  }
  const p = sj.probe()[0];
  ok(maxUp > 0.004, `lags behind the dip (rises ${(maxUp * 100).toFixed(1)} cm relative to her chest)`);
  ok(Math.abs(maxDown) < maxUp, `firmer going down than up (down ${(-maxDown * 100).toFixed(1)} cm vs up ${(maxUp * 100).toFixed(1)} cm)`);
  ok(Math.hypot(p.up, p.side, p.out) < 0.001, 'settles back to rest');
  ok(finite(bl.position) && Number.isFinite(bl.quaternion.w) && finite(bl.scale), 'pose stays valid');
}
// 3. running: bob 2.8 Hz, sway and twist 1.4 Hz. Research: a figure-of-eight, about half of the movement vertical.
function run(ex, soft = 0.5) {
  const { scene, hips, chest, bl, sj } = rig(); sj.enable(true); sj.setExaggerate(ex); sj.setSoft(soft);
  const dt = 1 / 60, lo = { u: 9, s: 9, o: 9 }, hi = { u: -9, s: -9, o: -9 }; let bad = false, maxS = 1, minS = 1;
  for (let f = 0; f < 600; f++) {
    const t = f * dt;
    hips.position.y = 0.95 + 0.04 * Math.sin(2 * Math.PI * 2.8 * t); hips.position.x = 0.015 * Math.sin(2 * Math.PI * 1.4 * t);
    hips.position.z = 3.3 * t;                       // jogging forward at 12 km/h
    chest.rotation.y = 0.12 * Math.sin(2 * Math.PI * 1.4 * t);
    scene.updateMatrixWorld(true); sj.update(dt);
    if (f > 240) { const p = sj.probe()[0]; lo.u = Math.min(lo.u, p.up); hi.u = Math.max(hi.u, p.up); lo.s = Math.min(lo.s, p.side); hi.s = Math.max(hi.s, p.side); lo.o = Math.min(lo.o, p.out); hi.o = Math.max(hi.o, p.out);
      for (const c of ['x', 'y', 'z']) { maxS = Math.max(maxS, bl.scale[c]); minS = Math.min(minS, bl.scale[c]); } }
    if (!finite(bl.position)) bad = true;
  }
  const ru = hi.u - lo.u, rs = hi.s - lo.s, ro = hi.o - lo.o;
  return { ru, rs, ro, share: ru / (ru + rs + ro), bad, maxS, minS };
}
{
  const r = run(0);
  ok(!r.bad, 'stable while running');
  ok(r.rs > 0.002 && r.ro > 0.001, `moves side to side (${(r.rs * 100).toFixed(1)} cm) and in and out (${(r.ro * 100).toFixed(1)} cm), not just up and down`);
  ok(r.share > 0.4 && r.share < 0.75, `vertical share of the movement ${Math.round(r.share * 100)}% (research: about 50 to 56%)`);
  ok(r.maxS > 1.003 && r.minS < 0.997, `squashes and stretches (scale ${r.minS.toFixed(3)} to ${r.maxS.toFixed(3)})`);
  const x = run(1);
  ok(!x.bad, 'stable at full exaggeration');
  ok(x.ru > r.ru * 2, `exaggerate: about ${(x.ru / r.ru).toFixed(1)}x the bounce (${(x.ru * 100).toFixed(1)} cm vs ${(r.ru * 100).toFixed(1)} cm)`);
  const f = run(0, 0), s = run(0, 1);
  ok(s.ru > f.ru, `the Firm/Soft knob still works (${(f.ru * 100).toFixed(1)} cm firm, ${(s.ru * 100).toFixed(1)} cm soft)`);
}
// 4. leaning forward 80 degrees: gravity pulls her down and away from the body, within the limit
{
  const { scene, spine, sj } = (() => { const r = rig(); r.spine = r.chest.parent; return r; })(); sj.enable(true);
  for (let f = 0; f < 180; f++) { spine.rotation.x = Math.min(1, f / 60) * 1.4; scene.updateMatrixWorld(true); sj.update(1 / 60); }
  const p = sj.probe()[0];
  ok(p.out > 0.003, `hangs away from her body when she bends over (${(p.out * 100).toFixed(1)} cm)`);
  ok(Math.hypot(p.up, p.side, p.out) <= p.size * 0.5 + 1e-9, 'stays within the limit');
}
// 5. teleport (she's moved across the room): no wild swing
{
  const { scene, hips, sj } = rig(); sj.enable(true);
  for (let f = 0; f < 10; f++) { scene.updateMatrixWorld(true); sj.update(1 / 60); }
  hips.position.x += 3; scene.updateMatrixWorld(true); sj.update(1 / 60);
  const p = sj.probe()[0]; ok(Math.hypot(p.up, p.side, p.out) < 1e-6, 'a jump across the scene resets instead of flinging');
}
console.log(fails ? `\n${fails} failed` : '\nall passed'); process.exit(fails ? 1 : 0);
