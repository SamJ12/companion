// Plain rigged .glb models (Sketchfab, Mixamo, Ready Player Me…): find the skeleton's human bones by their names,
// stand the model up straight (right size, facing forward, arms out in a T), and wrap it as a VRM so the whole app
// can animate it. Face shapes are picked up too when the model has them. Returns what worked, in plain words.
import * as THREE from 'three';
import { VRMLookAt, VRMLookAtBoneApplier, VRMLookAtRangeMap, VRM, VRMHumanoid, VRMExpressionManager, VRMExpression, VRMExpressionMorphTargetBind, VRMSpringBoneManager, VRMSpringBoneJoint, VRMSpringBoneCollider, VRMSpringBoneColliderShapeSphere, VRMSpringBoneColliderShapeCapsule } from '@pixiv/three-vrm';

// ---------- Which bone is which. Two ways, used together:
// 1. Names: every big tool names bones its own way (Mixamo "LeftForeArm", Unreal "lowerarm_l", 3ds Max "Bip01 L Forearm",
//    Daz "lForearmBend", Character Creator "CC_Base_L_Forearm", Blender "DEF-forearm.L", MMD "左ひじ"…).
// 2. Shape: when names mean nothing ("joint_17"), the skeleton itself says it: two chains reach the floor (legs),
//    one reaches the top (spine → head), two reach far out to the sides (arms), and the bone where the arm splits
//    into fingers is the hand. Left and right come from which way the feet (or eyes) point.
const PREFIX = /^(mixamorig\d*[:_]?|cc_base_|j_bip_[clr]_|j_|bip0*1[\s_]?|b_|def[-_.]|org[-_.]|armature[|_:]?|rig[|_:]|character\d*_|valvebiped\.bip01_|bn_|bone_|jnt_|skeleton_)/i;
const SKIP = /twist|roll|(^|[^a-z])ik([^a-z]|$)|pole|target|ctrl|ctl|helper|corrective|share|offset|nub|end$|_end|null|socket|attach|weapon|prop/i;
function parse(raw) {
  let n = String(raw || ''); for (let i = 0; i < 3; i++) n = n.replace(PREFIX, '');
  let side = /左/.test(n) ? 'L' : /右/.test(n) ? 'R' : '';
  // split CamelCase and separators into words: "LeftForeArm" → left fore arm, "lShldrBend" → l shldr bend, "upperarm_l" → upperarm l
  const words = n.replace(/[左右]/g, ' ').replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z])([A-Z][a-z])/g, '$1 $2').toLowerCase().split(/[\s._:|\-]+/).filter(Boolean);
  const core = [];
  for (const w of words) {
    if (!side && (w === 'l' || w === 'left')) { side = 'L'; continue; }
    if (!side && (w === 'r' || w === 'right')) { side = 'R'; continue; }
    if (w === 'l' || w === 'r' || w === 'left' || w === 'right') continue;
    core.push(w);
  }
  // exporters like Sketchfab append a node number ("CC_Base_L_Thigh_04", "Hips_02"): that's not part of the name
  if (core.length > 1 && /^\d+$/.test(core[core.length - 1]) && /[a-z]/.test(core[core.length - 2])) core.pop();
  return { side, core: core.join('') };
}
const LIMB = [   // [kind, core pattern]: matched on the name without side words and separators
  ['Shoulder', /^(shoulder|clavicle|collar(bone)?|肩)$/],
  ['UpperArm', /^(arm|upperarm|uparm|bicep|shldr(bend)?|腕)$/],
  ['LowerArm', /^(forearm(bend)?|lowerarm|elbow|ひじ|肘)$/],
  ['Hand', /^(hand|wrist|手首)$/],
  ['UpperLeg', /^(upleg|upperleg|thigh(bend)?|hip(joint)?|足)$/],
  ['LowerLeg', /^(leg|lowerleg|calf|shin|knee|ひざ|膝)$/],
  ['Foot', /^(foot|ankle|足首)$/],
  ['Toes', /^(toe\d*|toes|toebase|ball|つま先|足先ex)$/],
  ['Eye', /^(eye|eyeball|目)$/],
];
const FINGER = [['Thumb', /thumb|親指|finger0/], ['Index', /index|人指|人差|finger1/], ['Middle', /middle|mid\d|^mid$|中指|finger2/], ['Ring', /ring|薬指|finger3/], ['Little', /pinky|little|小指|finger4/]];
const CENTER = [['hips', /^(hips?|pelvis|下半身)$/], ['neck', /^(neck\d*|neck(lower|upper)|首)$/], ['head', /^(head|頭)$/], ['jaw', /^([a-z]*jaw(root|bone|joint)?\d?|chin|mandible|あご|顎)$/]];

const depthOf = o => { let d = 0; while (o.parent) { d++; o = o.parent; } return d; };
const isAnc = (a, b) => { for (let o = b; o; o = o.parent) if (o === a) return true; return false; };

function byNames(bones) {
  const H = {}, fingers = {};
  // MMD models deform through "D" bones (左足D) that follow the plain ones: those are the ones to move
  const pri = {}, pick = (key, o, p = 0) => { if (!H[key] || p > pri[key] || (p === pri[key] && depthOf(o) < depthOf(H[key]))) { H[key] = o; pri[key] = p; } };
  for (const o of bones) {
    if (SKIP.test(o.name) || /ｉｋ|ＩＫ|ik$/i.test(o.name)) continue;
    let { side, core } = parse(o.name); if (!core) continue;
    const dBone = /[^\x00-\x7f]d$/.test(core); if (dBone) core = core.slice(0, -1);
    const f = side && FINGER.find(([, re]) => re.test(core));
    if (f && !/^(hand|wrist)$/.test(core)) { (fingers[side + f[0]] = fingers[side + f[0]] || []).push(o); continue; }
    let hit = false;
    for (const [k, re] of CENTER) if (re.test(core)) { pick(k, o, side ? -1 : 0); hit = true; break; }
    if (hit) continue;
    // joint-named helpers ("Bone_L_Elbow", "Bone_L_Knee") sit beside the real forearm/calf: only use them if nothing better
    const helper = /^(elbow|knee|wrist|hip|hipjoint)$/.test(core) && /^bone[\s_]/i.test(o.name) ? -1 : 0;
    if (side) for (const [k, re] of LIMB) if (re.test(core)) { pick((side === 'L' ? 'left' : 'right') + k, o, dBone ? 1 : helper); break; }
  }
  return { H, fingers };
}

// ---- shape
function analyse(root, bones) {
  const set = new Set(bones), kids = new Map(bones.map(b => [b, []])), P = new Map();
  const up = o => { let p = o.parent; while (p && !set.has(p)) p = p.parent; return p; };
  for (const b of bones) { const p = up(b); if (p) kids.get(p).push(b); }
  root.updateMatrixWorld(true);
  for (const b of bones) P.set(b, b.getWorldPosition(new THREE.Vector3()));
  let lo = Infinity, hi = -Infinity; for (const v of P.values()) { lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); }
  const box = new THREE.Box3().setFromObject(root); if (isFinite(box.min.y)) { lo = Math.min(lo, box.min.y); hi = Math.max(hi, box.max.y); }
  return { kids, P, lo, H: Math.max(1e-6, hi - lo), up };
}
const leaves = (A, b) => { const out = [], st = [b]; while (st.length) { const o = st.pop(), k = A.kids.get(o); if (!k.length) out.push(o); else st.push(...k); } return out; };
const size = (A, b) => { let n = 0; const st = [b]; while (st.length) { const o = st.pop(); n++; st.push(...A.kids.get(o)); } return n; };
function path(A, from, to) { const out = []; for (let o = to; o && o !== from; o = A.up(o)) out.unshift(o); return out; }
function collapse(A, list) { const out = []; for (const b of list) if (!out.length || A.P.get(b).distanceTo(A.P.get(out[out.length - 1])) > A.H * 0.008) out.push(b); return out; }
function lca(A, list) { const anc = new Set(); for (let o = list[0]; o; o = A.up(o)) anc.add(o); let best = null;
  for (let o = list[0]; o; o = A.up(o)) { if (list.every(b => { for (let x = b; x; x = A.up(x)) if (x === o) return true; return false; })) { best = o; break; } } return best; }

function byShape(root, bones, named) {
  if (bones.length < 8) return null;
  const A = analyse(root, bones), y = b => (A.P.get(b).y - A.lo) / A.H, Hh = A.H;
  const roots = bones.filter(b => !A.up(b)), all = roots.flatMap(r => leaves(A, r));
  // legs: the two lowest leaves that are apart from each other; top: the highest leaf
  const low = [...all].sort((a, b) => y(a) - y(b));
  const legA = low[0], legB = low.find(b => b !== legA && Math.hypot(A.P.get(b).x - A.P.get(legA).x, A.P.get(b).z - A.P.get(legA).z) > Hh * 0.05);
  const top = all.reduce((m, b) => (y(b) > y(m) ? b : m), all[0]);
  if (!legA || !legB || y(legA) > 0.25 || y(top) < 0.6) return null;
  const hips = lca(A, [legA, legB, top]); if (!hips) return null;
  const S = { hips }, hp = A.P.get(hips);
  // spine line up to the head, and the side branches that reach far out (arms)
  const spinePath = collapse(A, path(A, hips, top));
  const arms = [];
  for (const b of path(A, hips, top)) for (const k of A.kids.get(b)) {
    if (spinePath.includes(k) || path(A, hips, top).includes(k)) continue;
    const ls = leaves(A, k); let far = 0, tip = null;
    for (const l of ls) { const p = A.P.get(l), d = Math.hypot(p.x - hp.x, p.z - hp.z); if (d > far) { far = d; tip = l; } }
    if (far > Hh * 0.15 && size(A, k) >= 3 && y(k) > 0.45) arms.push({ from: b, root: k, tip, far });
  }
  arms.sort((a, b) => b.far - a.far);
  const armA = arms[0], armB = arms.find(a => a !== armA && A.P.get(a.tip).clone().sub(hp).dot(A.P.get(armA.tip).clone().sub(hp)) < 0);
  // spine / chest / upperChest / neck / head
  const branch = armA ? armA.from : null, full = path(A, hips, top);
  const bi = branch ? full.indexOf(branch) : -1;
  const chain = collapse(A, bi >= 0 ? full.slice(0, bi + 1) : full.filter(b => y(b) < 0.8));
  if (chain[0]) S.spine = chain[0]; if (chain.length >= 3) { S.chest = chain[1]; S.upperChest = chain[chain.length - 1]; } else if (chain[1]) S.chest = chain[1];
  const above = collapse(A, bi >= 0 ? full.slice(bi + 1) : full.filter(b => y(b) >= 0.8));
  if (above.length) {
    const headI = above.findIndex((b, i) => i > 0 && A.kids.get(b).length >= 2);
    const hI = headI > 0 ? headI : Math.min(1, above.length - 1);
    S.head = above[hI]; if (hI > 0) S.neck = above[hI - 1];
  }
  // a leg: hip joint (start of the long drop), knee (middle), ankle (first low bone), toes (after it)
  const leg = tip => {
    const p = collapse(A, path(A, hips, tip)); const out = {};
    let u = p.findIndex((b, i) => p[i + 1] && y(b) - y(p[i + 1]) > 0.08); if (u < 0) return out;
    out.UpperLeg = p[u];
    const fi = p.findIndex((b, i) => i > u && y(b) < 0.15);
    if (fi > u) { out.Foot = p[fi]; if (p[fi + 1]) out.Toes = p[fi + 1]; }
    const end = fi > u ? fi : p.length; const mid = (y(p[u]) + y(p[end - 1] || p[u])) / 2;
    let best = null; for (let i = u + 1; i < (fi > u ? fi : p.length); i++) if (!best || Math.abs(y(p[i]) - mid) < Math.abs(y(best) - mid)) best = p[i];
    if (best) out.LowerLeg = best;
    if (!out.Foot && p.length - 1 > p.indexOf(best)) out.Foot = p[p.length - 1];
    return out;
  };
  // an arm: hand (where fingers split off, or the end), elbow (middle), upper arm (start), shoulder (before it)
  const arm = a => {
    const p = collapse(A, [a.root, ...path(A, a.root, a.tip)]); const out = {};
    let hi = p.findIndex(b => A.kids.get(b).filter(k => size(A, k) >= 2).length >= 3);
    if (hi < 0) hi = p.length >= 4 && A.P.get(p[p.length - 1]).distanceTo(A.P.get(p[p.length - 2])) < Hh * 0.06 ? p.length - 2 : p.length - 1;
    if (hi < 2) return out;
    out.Hand = p[hi]; const hp2 = A.P.get(p[hi]);
    let best = null;
    for (let u = 0; u < Math.min(3, hi - 1); u++) {
      const up2 = A.P.get(p[u]), mid = up2.clone().add(hp2).multiplyScalar(0.5);
      let e = null; for (let i = u + 1; i < hi; i++) if (!e || A.P.get(p[i]).distanceTo(mid) < A.P.get(e).distanceTo(mid)) e = p[i];
      const d1 = up2.distanceTo(A.P.get(e)), d2 = A.P.get(e).distanceTo(hp2), sc = Math.abs(d1 - d2) / (d1 + d2);
      if (!best || sc < best.sc) best = { sc, u, e };
    }
    out.UpperArm = p[best.u]; out.LowerArm = best.e; if (best.u > 0) out.Shoulder = p[best.u - 1];
    out.fingerRoots = A.kids.get(p[hi]).filter(k => size(A, k) >= 2);
    return out;
  };
  const L1 = leg(legA), L2 = leg(legB), R1 = armA ? arm(armA) : {}, R2 = armB ? arm(armB) : {};
  // which way she faces: toes point forward; else the eyes; else the usual +Z
  let fwd = null;
  for (const L of [L1, L2]) if (L.Toes && L.Foot) { const d = A.P.get(L.Toes).clone().sub(A.P.get(L.Foot)); d.y = 0; if (d.length() > Hh * 0.01) { fwd = d.normalize(); break; } }
  if (!fwd && named.leftEye && S.head) { const d = A.P.get(named.leftEye)?.clone().sub(A.P.get(S.head)); if (d) { d.y = 0; if (d.length() > 1e-4) fwd = d.normalize(); } }
  if (!fwd) fwd = new THREE.Vector3(0, 0, 1);
  const left = new THREE.Vector3(0, 1, 0).cross(fwd).normalize();   // facing +Z, her left is +X
  const isLeft = b => A.P.get(b).clone().sub(hp).dot(left) > 0;
  const put = (o, side) => { for (const [k, b] of Object.entries(o)) if (k !== 'fingerRoots' && b) S[side + k] = b; };
  if (L1.UpperLeg && L2.UpperLeg) { const l = isLeft(L1.UpperLeg) ? [L1, L2] : [L2, L1]; put(l[0], 'left'); put(l[1], 'right'); }
  if (R1.Hand && R2.Hand) {
    const l = isLeft(R1.Hand) ? [R1, R2] : [R2, R1]; put(l[0], 'left'); put(l[1], 'right');
    // fingers: the thumb is the one standing apart from the others; then index, middle, ring, little by distance from it
    for (const [side, R] of [['left', l[0]], ['right', l[1]]]) {
      const hand = A.P.get(R.Hand);
      const F = (R.fingerRoots || []).map(r => { const tip = leaves(A, r).sort((a, b) => A.P.get(b).distanceTo(hand) - A.P.get(a).distanceTo(hand))[0], ch = collapse(A, [r, ...path(A, r, tip)]);
        const k = ch.find(b => A.P.get(b).distanceTo(hand) > Hh * 0.015) || ch[ch.length - 1]; return { ch, c: A.P.get(k) }; });   // its knuckle
      if (F.length < 2) continue;
      const nn = f => Math.min(...F.filter(g => g !== f).map(g => g.c.distanceTo(f.c)));
      const thumb = F.reduce((m, f) => (nn(f) > nn(m) ? f : m), F[0]);
      // the other knuckles sit in a row across the hand: order them along it, starting from the end nearest the thumb
      let rest = F.filter(f => f !== thumb), ea = rest[0], eb = rest[0];
      for (const f of rest) for (const g of rest) if (f.c.distanceTo(g.c) > ea.c.distanceTo(eb.c)) { ea = f; eb = g; }
      const tt = A.P.get(thumb.ch[thumb.ch.length - 1]);   // the thumb's tip lies by the index finger
      if (eb.c.distanceTo(tt) < ea.c.distanceTo(tt)) [ea, eb] = [eb, ea];
      const ax = eb.c.clone().sub(ea.c);
      rest = rest.sort((a, b) => a.c.clone().sub(ea.c).dot(ax) - b.c.clone().sub(ea.c).dot(ax)).slice(0, 4);
      S['_f_' + side + 'Thumb'] = thumb.ch; rest.forEach((f, i) => { S['_f_' + side + FINGER[i + 1][0]] = f.ch; });
    }
  }
  S._fwd = fwd;
  return S;
}

const NEED = ['hips', 'spine', 'head', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg'];
const SAY = { hips: 'hips', spine: 'spine', head: 'head', leftUpperArm: 'left arm', rightUpperArm: 'right arm', leftLowerArm: 'left forearm', rightLowerArm: 'right forearm', leftUpperLeg: 'left leg', rightUpperLeg: 'right leg', leftLowerLeg: 'left shin', rightLowerLeg: 'right shin' };
function fingerBones(H, key, chain) {   // a finger's bones → VRM's three per finger
  let c = chain.filter(Boolean); if (!c.length) return;
  const thumb = /Thumb/.test(key);
  if (c.length > 3) c = c.slice(0, c.length - (c.length > 3 ? 1 : 0));          // drop the tip
  if (c.length > 3 && !thumb) c = c.slice(c.length - 3);                         // drop the palm bone
  const names = thumb ? ['Metacarpal', 'Proximal', 'Distal'] : ['Proximal', 'Intermediate', 'Distal'];
  c.slice(0, 3).forEach((b, i) => { H[key + names[i]] = b; });
}

function findBones(root) {
  const bones = []; root.traverse(o => { if (o.isBone) bones.push(o); });
  if (!bones.length) root.traverse(o => { if (o.children.length && /bone|bip|mixamo|hips|pelvis|spine|joint/i.test(o.name)) bones.push(o); });
  const { H: N, fingers } = byNames(bones);
  const S = byShape(root, bones, N) || {};
  const H = {};
  // names first, but only where they fit the body's shape (a "hips" that doesn't carry the legs isn't the hips)
  const used = new Set(), set = (k, b) => { if (b && !H[k] && !used.has(b)) { H[k] = b; used.add(b); } };
  const legL = N.leftUpperLeg || S.leftUpperLeg, legR = N.rightUpperLeg || S.rightUpperLeg, head = N.head || S.head;
  if (N.hips && legL && head && !(isAnc(N.hips, legL) && isAnc(N.hips, head))) {
    // the bone that carries both legs and the head is the real hips
    let o = N.hips; while (o && !(isAnc(o, legL) && (!legR || isAnc(o, legR)) && isAnc(o, head))) o = o.parent;
    N.hips = o && o.isBone ? o : S.hips;
  }
  if (S.hips && N.hips && S.hips !== N.hips) { delete S.spine; delete S.chest; delete S.upperChest; }   // its spine belongs to another hips
  const order = ['hips', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg', 'leftFoot', 'rightFoot', 'leftToes', 'rightToes', 'spine', 'chest', 'upperChest', 'neck', 'head', 'jaw', 'leftEye', 'rightEye',
    'leftShoulder', 'rightShoulder', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftHand', 'rightHand'];
  const PARENT = { leftLowerLeg: 'leftUpperLeg', rightLowerLeg: 'rightUpperLeg', leftFoot: 'leftLowerLeg', rightFoot: 'rightLowerLeg', leftToes: 'leftFoot', rightToes: 'rightFoot',
    leftLowerArm: 'leftUpperArm', rightLowerArm: 'rightUpperArm', leftHand: 'leftLowerArm', rightHand: 'rightLowerArm', leftUpperArm: 'hips', rightUpperArm: 'hips', leftUpperLeg: 'hips', rightUpperLeg: 'hips', head: 'hips' };
  for (const k of order) {
    for (const b of [N[k], S[k]]) { if (!b || used.has(b)) continue; const par = H[PARENT[k]]; if (par && !isAnc(par, b)) continue; set(k, b); break; }
  }
  // spine/chest when names gave hips & neck but no spine words: the bones in between
  if (H.hips && !H.spine && (H.neck || H.head)) {
    const chain = []; for (let o = (H.neck || H.head).parent; o && o !== H.hips; o = o.parent) if (o.isBone && !used.has(o)) chain.unshift(o);
    if (chain[0]) set('spine', chain[0]); if (chain.length >= 3) { set('chest', chain[1]); set('upperChest', chain[chain.length - 1]); } else if (chain[1]) set('chest', chain[1]);
  } else if (H.hips && H.spine && !H.chest && (H.neck || H.head)) {
    const chain = []; for (let o = (H.neck || H.head).parent; o && o !== H.spine; o = o.parent) if (o.isBone && !used.has(o)) chain.unshift(o);
    if (chain.length >= 2) { set('chest', chain[0]); set('upperChest', chain[chain.length - 1]); } else if (chain[0]) set('chest', chain[0]);
  }
  // fingers: by name when named, else by where they sit on the hand
  for (const side of ['left', 'right']) for (const [f] of FINGER) {
    const key = side + f, hand = H[side + 'Hand'];
    let chain = (fingers[(side === 'left' ? 'L' : 'R') + f] || []).filter(b => !hand || isAnc(hand, b)).sort((a, b) => depthOf(a) - depthOf(b));
    if (!chain.length) chain = (S['_f_' + key] || []).filter(b => !used.has(b));
    if (chain.length) { const tmp = {}; fingerBones(tmp, key, chain); for (const [k, b] of Object.entries(tmp)) set(k, b); }
  }
  const byName = NEED.filter(k => H[k] && N[k] === H[k]).length;
  return { H, fwd: S._fwd || null, how: byName >= NEED.length - 2 ? 'names' : 'shape' };
}
const MORPH = {
  aa: /viseme_?aa|^aa$|^a$|mouth_?open|jaw_?open|^v_aa$|mth_a$|^あ$/i, ih: /viseme_?i$|^ih$|^i$|^v_ih$|mth_i$|^い$/i, ou: /viseme_?u$|^ou$|^u$|^v_ou$|mth_u$|^う$|^mouth_?pucker$/i,
  ee: /viseme_?e$|^ee$|^e$|^v_e$|mth_e$|^え$/i, oh: /viseme_?o$|^oh$|^o$|^v_oh$|mth_o$|^お$|^mouth_?funnel$/i,
  blink: /^blink$|^eyes?_?close[d]?$|^eye_?blink$|eye_close$|^まばたき$/i, blinkLeft: /blink_?l(eft)?$/i, blinkRight: /blink_?r(ight)?$/i,
  happy: /^(happy|joy|smile|mouth_?smile|笑い|にこり)$|all_joy$|^mouth_?smile_?(l|r|left|right)$/i, angry: /^(angry|anger|mad|怒り)$/i, sad: /^(sad|sorrow|mouth_?frown|困る)$|^mouth_?frown_?(l|r|left|right)$/i, surprised: /^(surprised?|shock|びっくり)$/i, relaxed: /^(relaxed?|fun|なごみ)$/i,
};
function findFace(root) {
  const em = new VRMExpressionManager(), found = [];
  for (const [name, re] of Object.entries(MORPH)) {
    const binds = [];
    root.traverse(o => { const d = o.isMesh && o.morphTargetDictionary; if (!d) return; for (const [k, i] of Object.entries(d)) if (re.test(k) || re.test(k.split('.').pop())) { binds.push([o, i]); if (!/^(happy|sad)$/.test(name)) break; } });   // a smile can be two halves (left + right)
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

// Stand her up: models from Blender/3ds Max often lie on their back (Z is up there). Turn whichever way makes
// a body come out (legs down, head up).
function standUp(inner) {
  const bones = []; inner.traverse(o => { if (o.isBone) bones.push(o); }); if (bones.length < 8) return;
  inner.updateMatrixWorld(true);
  const b = new THREE.Box3(); for (const o of bones) b.expandByPoint(o.getWorldPosition(v1)); const e = b.getSize(v2);
  if (e.y >= Math.max(e.x, e.z) * 0.8) return;
  const base = inner.quaternion.clone(), X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);
  const tries = e.z >= e.x ? [[X, -Math.PI / 2], [X, Math.PI / 2]] : [[Z, Math.PI / 2], [Z, -Math.PI / 2]];
  // try both ways; the one where a whole body (two legs with feet, two arms with hands, a head) comes out wins
  let best = null;
  for (const [ax, ang] of tries) {
    const q = new THREE.Quaternion().setFromAxisAngle(ax, ang).multiply(base);
    inner.quaternion.copy(q); inner.updateMatrixWorld(true);
    const S = byShape(inner, bones, {}) || {};
    const score = ['leftUpperLeg', 'rightUpperLeg', 'leftFoot', 'rightFoot', 'leftUpperArm', 'rightUpperArm', 'leftHand', 'rightHand', 'head', 'neck'].filter(k => S[k]).length
      + (S.head && S.hips && S.head.getWorldPosition(v1).y > S.hips.getWorldPosition(v2).y ? 3 : 0);
    if (!best || score > best.score) best = { q, score };
  }
  inner.quaternion.copy(best && best.score > 3 ? best.q : base); inner.updateMatrixWorld(true);
}

// Upper eyelid bones (game rigs: "L_UpperLid", "eyelid_upper_l", "CC_Base_L_Eyelid"…): they close by turning down
// around her left-right axis.
function findLids(root, H) {
  const out = [], X = new THREE.Vector3(1, 0, 0), wq = new THREE.Quaternion();
  root.updateMatrixWorld(true);
  root.traverse(o => {
    if (!o.isBone) return; const { core } = parse(o.name);
    if (!/^((upper|up|top)?(eye)?lid(upper|up|top)?\d*|uplid|eyelidupper|eyelidup)$/.test(core) || /low|bot|under/.test(core)) return;
    if (H.head && !isAnc(H.head, o)) return;
    o.getWorldQuaternion(wq); const axis = X.clone().applyQuaternion(wq.clone().invert()).normalize();
    out.push({ bone: o, rest: o.quaternion.clone(), axis, max: 0.42, q: new THREE.Quaternion() });
  });
  return out.slice(0, 2);
}

// Exports from Sketchfab / Character Creator often mark whole skin, face and eye materials as see-through (blend).
// Drawn that way, the GPU can't sort them, so faces get dark patches and the soft shadow rings around the eyes
// cover the eyes. Draw them as solid with cut-out edges instead: same look, correct layering.
function solidify(root) {
  root.traverse(o => {
    if (!o.isMesh) return;
    for (const m of [].concat(o.material)) {
      if (!m || !m.transparent || m.opacity < 0.99) continue;
      m.transparent = false; m.depthWrite = true; m.alphaTest = Math.max(m.alphaTest || 0, 0.5); m.needsUpdate = true;
    }
  });
}


// ---------- Secondary motion: classify rigged hair, garments and loose accessories.
// Prefer author naming, then infer unnamed chains from the skin vertices they actually deform.
const JIGGLE = [
  ['breast', /breast|bust|boob|oppai|乳|胸(?!.*上)|pecs?(?![a-z])/i, { stiffness: 2.2, dragForce: 0.22, gravityPower: 0.04, hitRadius: 0.02 }],
  ['skirt', /skirt|スカート|dress|coat_?tail|apron|loincloth|hem|petticoat/i, { stiffness: 1.05, dragForce: 0.48, gravityPower: 0.22, hitRadius: 0.025 }],
  ['hair', /hair|髪|bang|ponytail|twintail|braid|ahoge|fringe|sidelock|もみあげ/i, { stiffness: 1.1, dragForce: 0.45, gravityPower: 0.2, hitRadius: 0.02 }],
  ['frill', /frill|ribbon|リボン|ruffle|lace|cape|cloak|scarf|sash|tie(?![a-z])|tassel|strap|belt_?(?:end|tip)|chain(?!.*arm)|sleeve|coat|jacket|bow/i, { stiffness: 0.85, dragForce: 0.4, gravityPower: 0.22, hitRadius: 0.015 }],
  ['dangle', /earring|ear_?ring|pierc|pendant|necklace|charm|bell|tail(?!.*(bone|end_?bone))|しっぽ/i, { stiffness: 0.65, dragForce: 0.34, gravityPower: 0.3, hitRadius: 0.01 }],
];
function addJiggle(inner, H) {
  const human = new Set(Object.values(H).filter(Boolean));
  inner.updateMatrixWorld(true);
  // Estimate each bone's mesh influence. This catches generic joint_17-style rigs without guessing from names alone.
  const weighted = new Map(), pos = new THREE.Vector3();
  inner.traverse(mesh => {
    if (!mesh.isSkinnedMesh || !mesh.skeleton || !mesh.geometry?.attributes?.skinIndex || !mesh.geometry?.attributes?.skinWeight) return;
    const g = mesh.geometry, p = g.attributes.position, ix = g.attributes.skinIndex, wt = g.attributes.skinWeight;
    const stride = Math.max(1, Math.ceil(p.count / 9000));
    for (let i = 0; i < p.count; i += stride) {
      pos.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld);
      for (let n = 0; n < 4; n++) {
        const w = wt.getComponent(i, n); if (w < 0.18) continue;
        const b = mesh.skeleton.bones[ix.getComponent(i, n)]; if (!b) continue;
        let a = weighted.get(b); if (!a) weighted.set(b, a = { x: 0, y: 0, z: 0, w: 0 });
        a.x += pos.x * w; a.y += pos.y * w; a.z += pos.z * w; a.w += w;
      }
    }
  });
  const centre = b => { const a = weighted.get(b); return a?.w > 0.5 ? new THREE.Vector3(a.x / a.w, a.y / a.w, a.z / a.w) : null; };
  const world = b => b?.getWorldPosition(new THREE.Vector3()), head = world(H.head), hips = world(H.hips), neck = world(H.neck) || head;
  const floor = new THREE.Box3().setFromObject(inner).min.y;
  const limbRoots = [H.leftUpperArm, H.rightUpperArm, H.leftUpperLeg, H.rightUpperLeg].filter(Boolean);
  const under = (b, root) => { for (let p = b; p; p = p.parent) if (p === root) return true; return false; };
  const chainSize = b => { let count = 0, stack = [b]; while (stack.length && count < 30) { const o = stack.pop(); count++; stack.push(...o.children.filter(c => c.isBone)); } return count; };
  const inferred = b => {
    if (!b.isBone || human.has(b) || limbRoots.some(r => under(b, r)) || chainSize(b) < 2) return null;
    const c = centre(b); if (!c) return null;
    if (head && c.y > neck.y - 0.12 && c.distanceTo(head) < 0.62) return JIGGLE[2];
    if (hips && c.y < hips.y + 0.22 && c.y > floor + 0.08 && Math.hypot(c.x - hips.x, c.z - hips.z) < 0.62) return JIGGLE[1];
    if (hips && head && c.y > hips.y + 0.18 && c.y < head.y - 0.18 && Math.hypot(c.x - hips.x, c.z - hips.z) > 0.16) return JIGGLE[3];
    return null;
  };
  const kindOf = b => b.isBone && !human.has(b) ? (JIGGLE.find(([, re]) => re.test(b.name)) || inferred(b)) : null;
  const chains = [];
  inner.traverse(b => { const k = kindOf(b); if (k && !(b.parent && kindOf(b.parent)?.[0] === k[0])) chains.push([b, k]); });
  if (!chains.length) return { sb: null, kinds: [], counts: {} };
  const ws = new THREE.Vector3(), scl = o => o.getWorldScale(ws).x || 1;
  const sphere = (bone, r, off = [0, 0, 0]) => { if (!bone) return null; const s = scl(bone), c = new VRMSpringBoneCollider(new VRMSpringBoneColliderShapeSphere({ radius: r / s, offset: new THREE.Vector3(...off).divideScalar(s) })); bone.add(c); return c; };
  const capsule = (bone, to, r) => { if (!bone || !to) return null; const s = scl(bone), tail = bone.worldToLocal(to.getWorldPosition(new THREE.Vector3())); const c = new VRMSpringBoneCollider(new VRMSpringBoneColliderShapeCapsule({ radius: r / s, offset: new THREE.Vector3(), tail })); bone.add(c); return c; };
  const headCol = { name: 'head', colliders: [sphere(H.head, 0.1, [0, 0.07, 0]), sphere(H.neck, 0.055)].filter(Boolean) };
  const torso = { name: 'torso', colliders: [sphere(H.upperChest || H.chest, 0.11), sphere(H.spine, 0.1), sphere(H.hips, 0.12)].filter(Boolean) };
  const legs = { name: 'legs', colliders: [capsule(H.leftUpperLeg, H.leftLowerLeg, 0.075), capsule(H.rightUpperLeg, H.rightLowerLeg, 0.075), capsule(H.leftLowerLeg, H.leftFoot, 0.05), capsule(H.rightLowerLeg, H.rightFoot, 0.05)].filter(Boolean) };
  const arms = { name: 'arms', colliders: [capsule(H.leftUpperArm, H.leftLowerArm, 0.045), capsule(H.rightUpperArm, H.rightLowerArm, 0.045)].filter(Boolean) };
  const groups = { hair: [headCol, torso, arms], skirt: [legs, torso], frill: [torso, arms, legs], dangle: [headCol, torso], breast: [] };
  const sb = new VRMSpringBoneManager(), kinds = {};
  for (const [root, [kind, , set]] of chains) {
    const walk = b => {
      const kids = b.children.filter(c => c.isBone && !human.has(c));
      const joint = new VRMSpringBoneJoint(b, kids[0] || null, { ...set, gravityDir: new THREE.Vector3(0, -1, 0) }, groups[kind]);
      joint._companionKind = kind; joint._companionRoot = root.name || kind;
      sb.addJoint(joint); kinds[kind] = (kinds[kind] || 0) + 1;
      kids.forEach(walk);
    };
    walk(root);
  }
  sb.setInitState();
  return { sb, kinds: Object.keys(kinds), counts: kinds };
}

export function glbToVrm(gltf) {
  const inner = gltf.scene;
  // Some exporters only turn the bones that carry skin into real bones; the main arm bones in between (e.g. 3ds Max
  // "Bip001 L UpperArm" when the mesh hangs on helper bones under it) stay plain nodes. Count those as bones too.
  inner.traverse(o => { if (o.isBone || o.isMesh || o === inner) return; let up = false, down = false;
    for (let p = o.parent; p && !up; p = p.parent) up = p.isBone; o.traverse(c => { if (c !== o && c.isBone) down = true; });
    if (up && down) o.isBone = true; });
  standUp(inner); solidify(inner);
  const { H, fwd, how } = findBones(inner);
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
  // facing: turn her to look at the camera (+Z), whichever way she was built facing
  const turn = a => { inner.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a)); inner.updateMatrixWorld(true); };   // about the world's up
  if (fwd && Math.abs(fwd.x) > 0.3) turn(-Math.atan2(fwd.x, fwd.z));
  if (H.leftUpperArm.getWorldPosition(v1).x < H.rightUpperArm.getWorldPosition(v2).x) turn(Math.PI);
  // stand in a T: arms straight out, legs straight down (animations expect that as her rest pose)
  const X = new THREE.Vector3(1, 0, 0), NX = new THREE.Vector3(-1, 0, 0), DOWN = new THREE.Vector3(0, -1, 0);
  aim(H.leftUpperArm, H.leftLowerArm, X); aim(H.leftLowerArm, H.leftHand, X);
  aim(H.rightUpperArm, H.rightLowerArm, NX); aim(H.rightLowerArm, H.rightHand, NX);
  aim(H.leftUpperLeg, H.leftLowerLeg, DOWN); aim(H.leftLowerLeg, H.leftFoot, DOWN);
  aim(H.rightUpperLeg, H.rightLowerLeg, DOWN); aim(H.rightLowerLeg, H.rightFoot, DOWN);
  // feet on the floor
  inner.updateMatrixWorld(true); box = new THREE.Box3().setFromObject(inner); inner.position.y -= box.min.y; inner.updateMatrixWorld(true);

  // Loose (not skinned) parts like a separate face, glasses or a hat don't follow her bones and get left behind when she
  // moves. Pin each to the body bone it sits on (usually the head), keeping it exactly where it is.
  { const loose = []; inner.traverse(o => { if (o.isMesh && !o.isSkinnedMesh) { let p = o.parent; while (p && !p.isBone) p = p.parent; if (!p) loose.push(o); } });
    const cand = ['head', 'neck', 'upperChest', 'chest', 'spine', 'hips', 'leftHand', 'rightHand'].map(k => H[k]).filter(Boolean);
    const c = new THREE.Vector3(), w = new THREE.Vector3();
    for (const m of loose) { new THREE.Box3().setFromObject(m).getCenter(c); let best = null, bd = Infinity;
      for (const b of cand) { const d = b.getWorldPosition(w).distanceTo(c); if (d < bd) { bd = d; best = b; } }
      if (best && bd < 0.5) best.attach(m); } }
  const bones = {}; for (const [k, node] of Object.entries(H)) if (node) bones[k] = { node };
  const humanoid = new VRMHumanoid(bones);
  root.add(humanoid.normalizedHumanBonesRoot);
  const { em, found } = findFace(inner);
  for (const ex of found) root.add(ex);
  // always a face (even an empty one), so the jaw bone can do the talking when there are no mouth shapes
  const jig = addJiggle(inner, H);
  // eyes that follow you: game rigs with eye bones get the same look-at as VRM models (small range, so it stays natural)
  let lookAt;
  if (H.leftEye && H.rightEye) { const R = () => new VRMLookAtRangeMap(90, 12); lookAt = new VRMLookAt(humanoid, new VRMLookAtBoneApplier(humanoid, R(), R(), R(), R())); lookAt.applier.oneToOne = true; }
  const vrm = new VRM({ scene: root, meta: { metaVersion: '1', name: 'glb' }, humanoid, expressionManager: em, springBoneManager: jig.sb || undefined, lookAt });
  vrm.lids = findLids(inner, H);
  // Game rigs keep helper bones beside the elbow, knee, wrist and hip ("Bone_L_Elbow") that their engine turns halfway
  // with the joint, so bends keep their volume instead of pinching. Do the same: each follows its neighbour by half.
  vrm.helpers = [];
  for (const k of ['leftLowerArm', 'rightLowerArm', 'leftHand', 'rightHand', 'leftLowerLeg', 'rightLowerLeg', 'leftUpperLeg', 'rightUpperLeg']) {
    const src = H[k]; if (!src?.parent) continue;
    for (const h of src.parent.children) if (h !== src && h.isBone && !Object.values(H).includes(h) && /elbow|knee|wrist|hip|ひじ|ひざ/i.test(h.name))
      vrm.helpers.push({ h, src, hRest: h.quaternion.clone(), sInv: src.quaternion.clone().invert(), k: 0.5 });
  }
  const mouth = ['aa', 'ih', 'ou', 'ee', 'oh'].some(n => em.getExpression(n)) || (H.jaw && 'jaw'), blink = !!em.getExpression('blink') || (vrm.lids.length && 'lids'), moods = ['happy', 'angry', 'sad', 'surprised', 'relaxed'].filter(n => em.getExpression(n));
  const fingers = ['leftIndexProximal', 'rightIndexProximal'].every(k => H[k]);
  const note = `Body: ready (skeleton recognised by its ${how === 'names' ? 'bone names' : 'shape'}${fingers ? ', fingers too' : ''}). Face: ${mouth || blink || moods.length ? [mouth && (mouth === 'jaw' ? 'talking jaw (bone)' : 'talking mouth'), blink && (blink === 'lids' ? 'blinking (eyelid bones)' : 'blinking'), moods.length && moods.length + ' expressions'].filter(Boolean).join(', ') : 'none (no face shapes in this model)'}. ${jig.kinds.length ? 'Physics: ' + jig.kinds.join(', ') + ' move on their own.' : 'Physics: none (no hair or cloth bones).'}`;
  return { vrm, note };
}
