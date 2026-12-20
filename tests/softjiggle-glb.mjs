// Smart jiggle on an imported game-style (GLB) model, through the app's own converter (glbrig.js).
// Run: node tests/softjiggle-glb.mjs
import * as THREE from 'three';
import { glbToVrm } from '../src/glbrig.js';
import { makeSoftJiggle } from '../src/softjiggle.js';
const SoftJiggle = makeSoftJiggle(THREE);
function model() {
  const scene = new THREE.Group(), arm = new THREE.Object3D(); arm.name = 'Armature'; scene.add(arm);
  const all = [];
  const B = (n, p, x, y, z) => { const b = new THREE.Bone(); b.name = n; b.position.set(x, y, z); (p || arm).add(b); all.push(b); return b; };
  const hips = B('mixamorig:Hips', null, 0, 0.95, 0), sp = B('mixamorig:Spine', hips, 0, 0.1, 0), sp1 = B('mixamorig:Spine1', sp, 0, 0.1, 0), sp2 = B('mixamorig:Spine2', sp1, 0, 0.1, 0);
  const neck = B('mixamorig:Neck', sp2, 0, 0.15, 0), head = B('mixamorig:Head', neck, 0, 0.1, 0); B('mixamorig:HeadTop_End', head, 0, 0.18, 0);
  for (const [s, k] of [['Left', 1], ['Right', -1]]) {
    const sh = B(`mixamorig:${s}Shoulder`, sp2, 0.05 * k, 0.12, 0), ua = B(`mixamorig:${s}Arm`, sh, 0.1 * k, 0, 0), la = B(`mixamorig:${s}ForeArm`, ua, 0.26 * k, 0, 0), h = B(`mixamorig:${s}Hand`, la, 0.24 * k, 0, 0); B(`mixamorig:${s}HandMiddle1`, h, 0.08 * k, 0, 0);
    const ul = B(`mixamorig:${s}UpLeg`, hips, 0.09 * k, -0.05, 0), ll = B(`mixamorig:${s}Leg`, ul, 0, -0.42, 0), f = B(`mixamorig:${s}Foot`, ll, 0, -0.42, 0); B(`mixamorig:${s}ToeBase`, f, 0, -0.05, 0.12);
    const br = B(`breast_${s[0]}`, sp2, 0.08 * k, -0.02, 0.07); B(`breast_${s[0]}_tip`, br, 0, -0.01, 0.07);
    const gl = B(`glute_bust_${s[0]}`, hips, 0.08 * k, -0.05, -0.08); B(`glute_bust_${s[0]}_tip`, gl, 0, -0.02, -0.07);
  }
  arm.updateMatrixWorld(true);
  const geo = new THREE.BoxGeometry(0.4, 1.7, 0.3, 2, 8, 2); geo.translate(0, 0.85, 0);
  const n = geo.attributes.position.count, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { si[i * 4] = 0; sw[i * 4] = 1; }
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  const mesh = new THREE.SkinnedMesh(geo, new THREE.MeshStandardMaterial({ name: 'Body' })); mesh.name = 'Body'; arm.add(mesh); mesh.bind(new THREE.Skeleton(all));
  return scene;
}
function run(smart, ex, label, parts = {}) {
  const { vrm } = glbToVrm({ scene: model(), animations: [] });
  const sb = vrm.springBoneManager, joints = [...sb.joints];
  const jig = joints.filter(j => /bust|breast|boob|oppai|mune|胸|glute|butt|尻/i.test(j.bone?.name || ''));
  const raw = n => vrm.humanoid.getRawBoneNode(n);
  const soft = new SoftJiggle(jig, sb, { hips: raw('hips'), chest: raw('chest'), upperChest: raw('upperChest'), leftUpperLeg: raw('leftUpperLeg'), rightUpperLeg: raw('rightUpperLeg') });
  soft.setExaggerate(ex); soft.enable(smart); for (const [k, v] of Object.entries(parts)) k === 'plain' ? soft.setPlain(v) : soft.setPart(k, v);
  const tip = vrm.scene.getObjectByName('breast_L_tip'), gtip = vrm.scene.getObjectByName('glute_bust_L_tip'), chest = raw('upperChest') || raw('chest'), hipsN = vrm.humanoid.getNormalizedBoneNode('hips');
  const rel = (o, ref) => ref.worldToLocal(o.getWorldPosition(new THREE.Vector3()));
  sb.reset(); for (let i = 0; i < 90; i++) vrm.update(1 / 60);
  const r0 = rel(tip, chest), g0 = rel(gtip, raw('hips')); let maxB = 0, maxG = 0, acc = 0;
  const h0 = hipsN.position.y;
  for (let f = 0; f < 240; f++) {
    const t = f / 60, dt = 1 / 60;
    hipsN.position.y = h0 + (t < 1.6 ? 0.04 * Math.abs(Math.sin(2 * Math.PI * 1.9 * t)) : 0);
    vrm.springBoneManager = null; vrm.update(dt); vrm.springBoneManager = sb;
    if (soft.active) { vrm.scene.updateMatrixWorld(true); soft.update(dt); }
    acc += dt; while (acc >= 1 / 90) { sb.update(1 / 90); acc -= 1 / 90; }
    vrm.scene.updateMatrixWorld(true);
    maxB = Math.max(maxB, rel(tip, chest).distanceTo(r0)); maxG = Math.max(maxG, rel(gtip, raw('hips')).distanceTo(g0));
  }
  console.log('  ' + label.padEnd(16), 'breast tip', (maxB * 100).toFixed(1), 'cm, glute tip', (maxG * 100).toFixed(1), 'cm');
  return { b: maxB, g: maxG, kinds: soft.items.map(i => i.kind + ':' + i.b.name) };
}
let fails = 0; const ok = (c, m) => { console.log((c ? '  ok  ' : '  FAIL') + ' ' + m); if (!c) fails++; };
const v1 = run(false, 0, 'plain springs'), real = run(true, 0, 'smart Real'), ext = run(true, 1, 'smart Extreme');
ok(real.kinds.join() === 'chest:breast_L,chest:breast_R,glute:glute_bust_L,glute:glute_bust_R', 'finds breasts and glutes (glute_bust_* counts as glute)');
ok(real.b > 0.02 && real.b > v1.b, 'smart physics moves the breasts on a GLB model (it used to freeze them)');
ok(real.g > 0.01, 'and the glutes');
ok(ext.b > real.b * 1.5 && ext.g > real.g * 1.5, 'the far right of Exaggerate moves clearly more than Real');
ok(ext.b < 0.12 && ext.g < 0.12, `but stays inside its walls (${(ext.b * 100).toFixed(1)} cm, ${(ext.g * 100).toFixed(1)} cm)`);
for (const smart of [false, true]) {
  const m = smart ? 'smart' : 'plain', c = run(smart, 0.5, m + ', chest off', { chest: false }), g = run(smart, 0.5, m + ', glutes off', { glute: false });
  ok(c.b < 0.001 && c.g > 0.005, `${m}: chest switched off stays still, glutes still bounce`);
  ok(g.g < 0.001 && g.b > 0.005, `${m}: glutes switched off stay still, chest still bounces`);
}
{ const n = run(false, 0.5, 'both off', { plain: false }), so = run(true, 0.5, 'smart only', { plain: false }), both = run(true, 0.5, 'both on');
  ok(n.b < 0.001 && n.g < 0.001, 'classic off and smart off: she holds still');
  ok(so.b > 0.01, 'smart only: still bounces without the classic springs');
  ok(both.b > 0.01, 'both on: bounces'); }
console.log(fails ? fails + ' failed' : 'all passed'); process.exit(fails ? 1 : 0);
