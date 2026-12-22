// Smart Jiggle (volumetric tissue) on a simple figure without butt bones. Run: node tests/flesh.mjs
import * as THREE from 'three';
import { makeBodyMass } from '../src/bodymass.js';
import { makeFlesh } from '../src/flesh.js';
const BodyMass = makeBodyMass(THREE);
function figure(k) {
  const scene = new THREE.Group(), all = [], B = (n, p, x, y) => { const b = new THREE.Bone(); b.name = n; b.position.set(x * k, y * k, 0); p.add(b); all.push(b); return b; };
  const hips = B('hips', scene, 0, 1), h = { hips };
  for (const [s, q] of [['left', 1], ['right', -1]]) { h[s + 'UpperLeg'] = B(s + 'U', hips, .1 * q, -.07); h[s + 'LowerLeg'] = B(s + 'L', h[s + 'UpperLeg'], 0, -.42); }
  const pos = [], si = [], sw = [], ix = [];
  const tube = (cx, y0, y1, r, bone) => { const o = pos.length / 3, A = 32, Y = 30; for (let j = 0; j <= Y; j++) for (let i = 0; i < A; i++) { const a = i / A * Math.PI * 2; pos.push((cx + Math.sin(a) * r) * k, (y0 + (y1 - y0) * j / Y) * k, Math.cos(a) * r * k); si.push(bone, 0, 0, 0); sw.push(1, 0, 0, 0); if (j < Y) { const n = o + j * A + (i + 1) % A, m = o + j * A + i; ix.push(m, n, m + A, n, n + A, m + A); } } };
  tube(.09, .86, 1.2, .13, 0); tube(-.09, .86, 1.2, .13, 0); tube(.1, .5, .9, .08, 1); tube(-.1, .5, .9, .08, 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(ix);
  scene.updateMatrixWorld(true); const m = new THREE.SkinnedMesh(g, new THREE.MeshStandardMaterial({ name: 'Body' })); scene.add(m); m.bind(new THREE.Skeleton(all)); scene.updateMatrixWorld(true);
  const rest = all.map(b => [b, b.position.clone(), b.quaternion.clone()]);
  return { scene, mesh: m, humanoid: { rawHumanBones: Object.fromEntries(Object.entries(h).map(([n, node]) => [n, { node }])), getRawBoneNode: n => h[n] || null, resetRawPose: () => rest.forEach(([b, p, q]) => { b.position.copy(p); b.quaternion.copy(q); }) } };
}
const Flesh = makeFlesh(THREE, BodyMass);
let fails = 0; const ok = (c, m) => { console.log((c ? '  ok   ' : '  FAIL ') + m); if (!c) fails++; };
const run = (b, v, ex, fps, amp) => { b.setExaggerate(ex); b.ready = false; let max = 0, end = 0; for (let f = 0; f < fps * 5; f++) { const t = f / fps; v.scene.position.y = t < 1.6 ? amp * Math.abs(Math.sin(12 * t)) : 0; v.scene.updateMatrixWorld(true); b.update(1 / fps); end = Math.max(...b.probe().map(n => n.cm)); if (!Number.isFinite(end)) return { max: NaN, end }; max = Math.max(max, end); } return { max, end }; };
for (const k of [1, .6]) {
  const v = figure(k), b = new Flesh(v); b.enable(true);
  ok(b.ok && b.nT > 200 && b.nT < 1500, `size ${k}: filled with ${b.nT} pieces of tissue`);
  v.scene.updateMatrixWorld(true); for (let i = 0; i < 120; i++) b.update(1 / 60); ok(Math.max(...b.probe().map(n => n.cm)) < .05, 'standing still, it holds still');
  const real = run(b, v, 0, 60, .045 * k), max = run(b, v, 1, 60, .045 * k), slow = run(b, v, 1, 20, .045 * k), wild = run(b, v, 1, 60, .4 * k);
  ok(real.max > .8 * k && max.max > real.max * 1.2, `Real ${real.max.toFixed(1)} cm, Max ${max.max.toFixed(1)} cm`); ok(real.end < .1 && max.end < .5, 'settles');
  ok(slow.max < 20 * k && wild.max < 20 * k, `never past its limit: 20 fps ${slow.max.toFixed(1)} cm, violent ${wild.max.toFixed(1)} cm`);
  v.scene.position.x = 5; v.scene.updateMatrixWorld(true); b.update(1 / 60); ok(Math.max(...b.probe().map(n => n.cm)) < .05, 'moving her to another place is not a bounce');
  const legs = v.humanoid.getRawBoneNode('leftUpperLeg'), legs2 = v.humanoid.getRawBoneNode('rightUpperLeg'); let bad = 0; for (let f = 0; f < 240; f++) { legs.rotation.x = legs2.rotation.x = -1.9 * Math.sin(f / 60 * 3) ** 2; v.scene.updateMatrixWorld(true); b.update(1 / 60); const m = Math.max(...b.probe().map(n => n.cm)); if (!(m < 20 * k)) bad++; } ok(!bad, 'deep squats stay clean');
}
console.log(fails ? fails + ' failed' : 'all good'); process.exit(fails ? 1 : 0);
