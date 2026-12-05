// Plain rigged .glb models (Sketchfab, Mixamo, Ready Player Me…): find the skeleton's human bones by their names,
// stand the model up straight (right size, facing forward, arms out in a T), and wrap it as a VRM so the whole app
// can animate it. Face shapes are picked up too when the model has them. Returns what worked, in plain words.
import * as THREE from 'three';
import { VRM, VRMHumanoid, VRMExpressionManager, VRMExpression, VRMExpressionMorphTargetBind } from '@pixiv/three-vrm';

const SIDE_L = /(^|[^a-z])(left|l)([^a-z]|$)|^left|left$|^l(?=[a-z])/, SIDE_R = /(^|[^a-z])(right|r)([^a-z]|$)|^right|right$|^r(?=[a-z])/;
const clean = n => n.toLowerCase()
  .replace(/^(mixamorig\d*[:_]?|cc_base_|j_bip_[clr]_|bip0?1_?|def[-_]|org[-_]|armature[|_:]?|rig[|_:]|character1_|valvebiped\.bip01_)/, '')
  .replace(/[\s.:|-]+/g, '_');
function sideOf(raw) {
  const n = raw.toLowerCase();
  if (/j_bip_l_|cc_base_l_|_l_|\.l$|_l$|^l_|left/.test(n)) return 'L';
  if (/j_bip_r_|cc_base_r_|_r_|\.r$|_r$|^r_|right/.test(n)) return 'R';
  return '';
}
const base = raw => clean(raw).replace(/left|right/g, '').replace(/(^|_)[lr](_|$)/g, '$1$2').replace(/[^a-z0-9]/g, '');
const KIND = [
  ['hips', /^(hips?|pelvis|rootpelvis)$/],
  ['spineish', /^(spine\d*|chest|upperchest|torso\d*|abdomen|waist)$/],
  ['neck', /^(neck\d*|necktwist\d*)$/],
  ['head', /^head$/],
  ['Shoulder', /^(shoulder|clavicle|collar(bone)?)$/],
  ['UpperArm', /^(arm|upperarm|uparm|bicep)$/],
  ['LowerArm', /^(forearm|lowerarm|elbow)$/],
  ['Hand', /^(hand|wrist)$/],
  ['UpperLeg', /^(upleg|upperleg|thigh)$/],
  ['LowerLeg', /^(leg|lowerleg|calf|shin|knee)$/],
  ['Foot', /^(foot|ankle)$/],
];
const NEED = ['hips', 'spine', 'head', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg'];
const SAY = { hips: 'hips', spine: 'spine', head: 'head', leftUpperArm: 'left arm', rightUpperArm: 'right arm', leftLowerArm: 'left forearm', rightLowerArm: 'right forearm', leftUpperLeg: 'left leg', rightUpperLeg: 'right leg', leftLowerLeg: 'left shin', rightLowerLeg: 'right shin' };

function findBones(root) {
  const nodes = []; root.traverse(o => { if (o.isBone || (o.children.length && /bone|bip|mixamo|hips|pelvis|spine/i.test(o.name))) nodes.push(o); });
  const H = {}, depth = o => { let d = 0; while (o.parent) { d++; o = o.parent; } return d; };
  const pick = (key, o) => { if (!H[key] || depth(o) < depth(H[key])) H[key] = o; };   // the bone closest to the root wins
  for (const o of nodes) {
    const b = base(o.name), side = sideOf(o.name);
    for (const [k, re] of KIND) {
      if (!re.test(b)) continue;
      if (k === 'spineish' || k === 'hips' || k === 'neck' || k === 'head') { if (k !== 'spineish') pick(k, o); break; }
      if (side) pick((side === 'L' ? 'left' : 'right') + k, o);
      break;
    }
  }
  // spine / chest / upperChest: the chain of spine-like bones from the hips up to the neck
  if (H.hips) {
    const chain = []; let o = H.neck || H.head;
    while (o && o.parent && o !== H.hips) { o = o.parent; if (o !== H.hips && /spine|chest|torso|abdomen|waist/.test(base(o.name))) chain.unshift(o); }
    if (chain[0]) H.spine = chain[0];
    if (chain.length >= 3) { H.chest = chain[1]; H.upperChest = chain[chain.length - 1]; } else if (chain[1]) H.chest = chain[1];
  }
  return H;
}

const MORPH = {
  aa: /viseme_?aa|^aa$|^a$|mouth_?open|jaw_?open|^v_aa$|mth_a$/i, ih: /viseme_?i$|^ih$|^i$|^v_ih$|mth_i$/i, ou: /viseme_?u$|^ou$|^u$|^v_ou$|mth_u$/i,
  ee: /viseme_?e$|^ee$|^e$|^v_e$|mth_e$/i, oh: /viseme_?o$|^oh$|^o$|^v_oh$|mth_o$/i,
  blink: /^blink$|^eyes?_?close[d]?$|^eye_?blink$|eye_close$/i, blinkLeft: /blink_?l(eft)?$/i, blinkRight: /blink_?r(ight)?$/i,
  happy: /^(happy|joy|smile|mouth_?smile)$|all_joy$/i, angry: /^(angry|anger|mad)$/i, sad: /^(sad|sorrow|mouth_?frown)$/i, surprised: /^(surprised?|shock)$/i, relaxed: /^(relaxed?|fun)$/i,
};
function findFace(root) {
  const em = new VRMExpressionManager(), found = [];
  for (const [name, re] of Object.entries(MORPH)) {
    const binds = [];
    root.traverse(o => { const d = o.isMesh && o.morphTargetDictionary; if (!d) return; for (const [k, i] of Object.entries(d)) if (re.test(k) || re.test(k.split('.').pop())) { binds.push([o, i]); break; } });
    if (!binds.length) continue;
    const ex = new VRMExpression(name);
    if (/^blink/.test(name)) ex.isBinary = false;
    for (const [mesh, index] of binds) ex.addBind(new VRMExpressionMorphTargetBind({ primitives: [mesh], index, weight: 1 }));
    em.registerExpression(ex); found.push(ex);
  }
  // one blink for both eyes when the model only has left/right
  if (!em.getExpression('blink') && em.getExpression('blinkLeft') && em.getExpression('blinkRight')) {
    const ex = new VRMExpression('blink');
    for (const n of ['blinkLeft', 'blinkRight']) for (const b of em.getExpression(n)._binds || []) ex.addBind(b);
    em.registerExpression(ex); found.push(ex);
  }
  return { em, found };
}

const v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
function aim(bone, child, dir) {   // turn a bone (in world space) so it points along dir
  if (!bone || !child || !bone.parent) return;
  bone.updateWorldMatrix(true, false); child.updateWorldMatrix(true, false);
  const cur = child.getWorldPosition(v2).sub(bone.getWorldPosition(v1)).normalize();
  if (cur.lengthSq() < 1e-6 || cur.angleTo(dir) < 0.06) return;
  const q = new THREE.Quaternion().setFromUnitVectors(cur, dir);
  const wq = bone.getWorldQuaternion(new THREE.Quaternion()), pq = bone.parent.getWorldQuaternion(new THREE.Quaternion());
  bone.quaternion.copy(pq.invert().multiply(q.multiply(wq)));
  bone.updateMatrixWorld(true);
}

export function glbToVrm(gltf) {
  const inner = gltf.scene, H = findBones(inner);
  const missing = NEED.filter(k => !H[k]);
  if (missing.length) {
    const e = new Error(`Can't use this model: no ${missing.slice(0, 3).map(k => SAY[k]).join(', ')}${missing.length > 3 ? '…' : ''} bones found. It needs a human skeleton (two arms, two legs, a head).`);
    e.friendly = true; throw e;
  }
  const root = new THREE.Group(); root.name = 'glb-root'; root.add(inner);
  // size: some models are in centimetres, some tiny; she should be about 1.65 m
  inner.updateMatrixWorld(true);
  let box = new THREE.Box3().setFromObject(inner); let h = box.max.y - box.min.y;
  if (h > 3 || h < 0.5) { inner.scale.multiplyScalar(1.65 / h); inner.updateMatrixWorld(true); }
  // facing: her left hand must be on +X (looking toward the camera)
  if (H.leftUpperArm.getWorldPosition(v1).x < H.rightUpperArm.getWorldPosition(v2).x) { inner.rotation.y += Math.PI; inner.updateMatrixWorld(true); }
  // stand in a T: arms straight out, legs straight down (animations expect that as her rest pose)
  const X = new THREE.Vector3(1, 0, 0), NX = new THREE.Vector3(-1, 0, 0), DOWN = new THREE.Vector3(0, -1, 0);
  aim(H.leftUpperArm, H.leftLowerArm, X); aim(H.leftLowerArm, H.leftHand, X);
  aim(H.rightUpperArm, H.rightLowerArm, NX); aim(H.rightLowerArm, H.rightHand, NX);
  aim(H.leftUpperLeg, H.leftLowerLeg, DOWN); aim(H.leftLowerLeg, H.leftFoot, DOWN);
  aim(H.rightUpperLeg, H.rightLowerLeg, DOWN); aim(H.rightLowerLeg, H.rightFoot, DOWN);
  // feet on the floor
  inner.updateMatrixWorld(true); box = new THREE.Box3().setFromObject(inner); inner.position.y -= box.min.y; inner.updateMatrixWorld(true);

  const bones = {}; for (const [k, node] of Object.entries(H)) if (node) bones[k] = { node };
  const humanoid = new VRMHumanoid(bones);
  root.add(humanoid.normalizedHumanBonesRoot);
  const { em, found } = findFace(inner);
  for (const ex of found) root.add(ex);
  const vrm = new VRM({ scene: root, meta: { metaVersion: '1', name: 'glb' }, humanoid, expressionManager: found.length ? em : undefined });
  const mouth = ['aa', 'ih', 'ou', 'ee', 'oh'].some(n => em.getExpression(n)), blink = !!em.getExpression('blink'), moods = ['happy', 'angry', 'sad', 'surprised', 'relaxed'].filter(n => em.getExpression(n));
  const note = `Body: ready. Face: ${mouth || blink || moods.length ? [mouth && 'talking mouth', blink && 'blinking', moods.length && moods.length + ' expressions'].filter(Boolean).join(', ') : 'none (no face shapes in this model)'}. Hair physics: none.`;
  return { vrm, note };
}
