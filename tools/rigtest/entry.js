// Dev test page for the skeleton matcher: bundle with esbuild, open in a browser, call run('model.glb', scrambleNames, renameMap, turn)
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { glbToVrm } from '../../src/glbrig.js';
window.run = async (url, scramble, ren, rot = 0) => {
  const g = await new GLTFLoader().loadAsync(url); g.scene.rotation.y = rot;
  const orig = new Map(); if (ren) g.scene.traverse(o => { if (o.isBone) { const k = o.name.replace(/^mixamorig:?/, ''); if (ren[k] !== undefined) { orig.set(o, o.name); o.name = ren[k]; } } });
  if (scramble) { let i = 0; g.scene.traverse(o => { if (o.isBone) { orig.set(o, o.name); o.name = 'joint' + (i++); } }); }
  try { const r = glbToVrm(g); const m = {}; for (const [k, v] of Object.entries(r.vrm.humanoid.humanBones)) m[k] = orig.get(v.node) || v.node.name; return { note: r.note, n: Object.keys(m).length, m }; }
  catch (e) { return { err: e.message }; }
};
window.tree = async url => { const g = await new GLTFLoader().loadAsync(url); g.scene.updateMatrixWorld(true); const out = []; const v = new THREE.Vector3();
  const walk = (o, d) => { if (o.isBone) { o.getWorldPosition(v); out.push('  '.repeat(d) + o.name + ` (${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)})`); } o.children.forEach(c => walk(c, d + (o.isBone ? 1 : 0))); }; walk(g.scene, 0); return out.join('\n'); };
window.standTest = async url => { const g = await new GLTFLoader().loadAsync(url); const r = glbToVrm(g); r.vrm.scene.updateMatrixWorld(true); const h = r.vrm.humanoid.getRawBoneNode('head').getWorldPosition(new THREE.Vector3()), f = r.vrm.humanoid.getRawBoneNode('leftUpperLeg').getWorldPosition(new THREE.Vector3()), lh = r.vrm.humanoid.getRawBoneNode('leftHand').getWorldPosition(new THREE.Vector3()); return { headY: +h.y.toFixed(2), legY: +f.y.toFixed(2), leftHandX: +lh.x.toFixed(2) }; };
