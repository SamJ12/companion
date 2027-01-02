// Your opponent: loads a character (VRM, or any rigged GLB through the app's own rig reader), walks her around the
// table, bends her over the shot with both hands on the cue, and lets her react.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import { scene, lightHer, makeCue, BED, OX, OZ, PHONE, SAFE, TIER } from './scene.js';
import { R } from './physics.js';
import * as stance from './stance.js';
import * as takes from './takes.js';
import { makeHipShape } from '../hipshape.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), PI = Math.PI, clamp = THREE.MathUtils.clamp;
const PX = OX + .6, PZ = OZ + .6, RC = .55, SX = 2 * (PX - RC), SZ = 2 * (PZ - RC), Q4 = RC * PI / 2, LOOP = 2 * (SX + SZ) + 4 * Q4;
// the walkway around the table: one loop with round corners, measured in metres
const turn = (cx, cz, a) => [cx + Math.cos(a) * RC, cz + Math.sin(a) * RC];
const at = s => { s = ((s % LOOP) + LOOP) % LOOP; const x = PX - RC, z = PZ - RC;
  if (s < SX) return [-x + s, PZ]; s -= SX; if (s < Q4) return turn(x, z, PI / 2 - s / RC); s -= Q4; if (s < SZ) return [PX, z - s]; s -= SZ; if (s < Q4) return turn(x, -z, -s / RC); s -= Q4;
  if (s < SX) return [x - s, -PZ]; s -= SX; if (s < Q4) return turn(-x, -z, -PI / 2 - s / RC); s -= Q4; if (s < SZ) return [-PX, -z + s]; s -= SZ; return turn(-x, z, -PI - s / RC); };
const near = (x, z) => { let b = 0, d = 1e9; for (let s = 0; s < LOOP; s += .04) { const p = at(s), q = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (q < d) { d = q; b = s; } } return b; };
const smooth = k => k * k * (3 - 2 * k), flip = b => b.startsWith('left') ? 'right' + b.slice(4) : b.startsWith('right') ? 'left' + b.slice(5) : b;
const gap = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };
const angTo = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };

// The recordings carry a constant slump of the shoulders that comes from their own skeleton. The app takes it out before she dances, so here too.
function shoulders(track) {
  const q = Q(), sum = [0, 0, 0, 0]; for (const s of ['left', 'right']) { const a = track(s + 'Shoulder'), u = track(s + 'UpperArm'); if (!a || !u) continue; const ref = Q().fromArray(a); sum.fill(0); for (let i = 0; i < a.length; i += 4) { q.fromArray(a, i); const k = q.dot(ref) < 0 ? -1 : 1; for (let j = 0; j < 4; j++) sum[j] += k * a[i + j]; }
    const R = Q().slerp(Q().fromArray(sum).normalize(), .85), I = R.clone().invert(); for (let i = 0; i < a.length; i += 4) q.fromArray(a, i).multiply(I).toArray(a, i); for (let i = 0; i < u.length; i += 4) q.fromArray(u, i).premultiply(R).toArray(u, i); }
}

export class Her {
  constructor() { this.root = new THREE.Group(); scene.add(this.root); this.cue = makeCue(); scene.add(this.cue); this.cue.visible = false; this.s = near(-PX, -.4); this.yaw = PI / 2; this.lean = 0; this.t = 0; this.walk = 0; this.gaze = new THREE.Object3D(); scene.add(this.gaze); this.gaze.position.set(1.6, 1.4, 0); this.gazeTo = V(1.6, 1.4, 0); this.mood = null; this.moodK = 0; this.talkT = 0; this.off = V(); this.hold = 1; this.moveK = 0; this.nb = {}; this.P1 = {}; this.P2 = {}; this.place(); }
  // ---------- walking on recorded steps (moves.json, made by tools/convert-pool-moves.mjs)
  async loadMoves(url) { try { const d = await (await fetch(url)).json(); for (const c in d) for (const b of ['leftToes', 'rightToes']) {   // toes are recorded roughly: calmed down
      const a = d[c].q[b], n = d[c].n; if (!a) continue; const loop = c === 'walk' || c === 'sexy' ? Math.round(d[c].dur * 30) : 0; for (let k = 0; k < 2; k++) { const s = a.slice(); for (let i = 0; i < n; i++) { const g = i ? (i < n - 1 ? 0 : 1) : -1, p = loop && g === -1 ? loop - 1 : Math.max(0, i - 1), q = loop && g === 1 ? 1 : Math.min(n - 1, i + 1); let l = 0; for (let x = 0; x < 4; x++) { a[i * 4 + x] = s[p * 4 + x] * .25 + s[i * 4 + x] * .5 + s[q * 4 + x] * .25; l += a[i * 4 + x] ** 2; } for (let x = 0; x < 4; x++) a[i * 4 + x] /= Math.sqrt(l); } }
    } shoulders(b => d.mad?.q[b]); this.moves = d; this.measure(); } catch (e) { console.warn('moves', e); } }
  async loadTakes(url) { try { const d = await (await fetch(url)).json(); if (d.in?.length && d.up?.length) this.takes = d; } catch (e) { console.warn('takes', e); } }
  // One generated move, laid on the spot of the shot. 'in': from where she stands behind the shot down onto it. 'up': from the shot to standing.
  begins(kind) {
    const s = this.shot || this.was, P = stance.POSES[s.style], L = this.takes[kind]; let i = Math.floor(Math.random() * L.length); if (L.length > 1 && this.lastTake?.[kind] === i) i = (i + 1) % L.length; (this.lastTake ??= {})[kind] = i; const c = L[i], u = this.hipH / .91, k = this.k;
    const feet = Object.fromEntries(['left', 'right'].map(x => [x, [P.feet[x][1] * k, P.feet[x][0] * k]])); c.feet ??= new Map(); if (c.feetOf !== this.vrm) { c.feetOf = this.vrm; c.track = takes.prepare(this, c, kind === 'up' ? feet : null, kind === 'in' ? feet : null); }
    const yaw = Math.atan2(s.f.x, s.f.z), H = i => V(c.p[i * 3], 0, c.p[i * 3 + 2]).multiplyScalar(this.hipH), from = V(c.from[0] * u, 0, c.from[1] * u), to = V(c.to[0] * u, 0, c.to[1] * u), o = this.root.position;
    this.take = { kind, c, t: 0, dur: (c.n - 1) / takes.FPS, base: s.p.clone().setY(0), yaw, a0: H(0).sub(from), a1: H(c.n - 1).sub(to), off: o.clone().sub(from.clone().applyAxisAngle(up, yaw).add(s.p)).setY(0), turn: gap(yaw, this.yaw), w: 0, speed: 0, last: o.clone() };
  }
  // Her legs aren't the recording's legs. Walk her on the spot once and see how far the standing foot really carries her.
  measure() {
    this.stride = this.hipH; if (!this.vrm) return; const M = this.moves.walk, h = this.vrm.humanoid, toe = ['left', 'right'].map(s => h.getNormalizedBoneNode(s + 'Toes') || h.getNormalizedBoneNode(s + 'Foot')), keep = Object.values(this.n).filter(Boolean).map(b => [b, b.quaternion.clone(), b.position.clone()]), yaw = this.root.rotation.y; let last = null, run = 0;
    this.root.rotation.y = 0; for (let i = 0; i <= 58; i++) { this.wear(this.read('walk', i / 60, false, this.P1), 1); this.root.updateWorldMatrix(true, true); const q = toe.map(b => b.getWorldPosition(V())), hz = this.n.hips.getWorldPosition(V()).z, lo = q[0].y < q[1].y ? 0 : 1, z = q.map(v => v.z - hz); if (last) run += last[lo] - z[lo]; last = z; }
    this.root.rotation.y = yaw; for (const [b, q, p] of keep) { b.quaternion.copy(q); b.position.copy(p); } const s = run / M.z.at(-1); if (s > this.hipH * .6 && s < this.hipH * 1.4) this.stride = s;
  }
  // Chain: start walking, whole or half steps, stop. Every piece joins where the same foot is on the floor. The chain whose length
  // is closest to the way she has to go is taken, and her stride is stretched by the few percent that are left.
  plan(D) {
    const M = this.moves, z = (c, a, b) => this.zAt(c, b) - this.zAt(c, a), d = D / this.stride;
    if (d < 1.35) { const seg = [{ c: 'start', a: 0, b: 1.25 }, { c: 'stop', a: .53, b: M.stop.dur }], tot = z('start', 0, 1.25) + z('stop', .53, M.stop.dur), k = d / tot; return { k, amp: clamp(k * 1.05, .3, 1), rate: 1, seg }; }   // a short way: the same recorded steps, only smaller
    const loop = this.style === 'sexy' ? 'sexy' : 'walk', H = loop === 'sexy' ? [.7, .03 + M.sexy.dur] : [.52, .04 + M.walk.dur], out = [];
    const add = (seg, last) => { const tot = seg.reduce((s, q) => s + (q.len ??= q.c === loop ? this.wrap(loop, q.a, q.b) : z(q.c, q.a, q.b)), 0); out.push({ seg, tot, e: Math.abs(Math.log(d / tot)) + last }); };
    add([{ c: 'start', a: 0, b: 1.25 }, { c: 'stop', a: .53, b: M.stop.dur }], 0);
    for (let k = 0; k < 14; k++) { const steps = Array.from({ length: k }, (_, i) => i % 2 ? { c: loop, a: H[1] - M[loop].dur, b: H[0] } : { c: loop, a: H[0], b: H[1] }), odd = k % 2 === 1, st = { c: 'start', a: 0, b: M.start.dur };
      add([st, ...steps.map(q => ({ ...q })), { c: 'stop', a: 0, b: M.stop.dur, m: odd }], 0); add([st, ...steps.map(q => ({ ...q })), { c: 'stop', a: .53, b: M.stop.dur, m: !odd }], .02); }
    const best = out.sort((a, b) => a.e - b.e)[0]; return { k: d / best.tot, rate: 1, seg: best.seg };
  }
  zAt(c, t) { const m = this.moves[c], W = takes.spline(t * 30, m.n, false); return m.z[W.i[0]] * W.w[0] + m.z[W.i[1]] * W.w[1] + m.z[W.i[2]] * W.w[2] + m.z[W.i[3]] * W.w[3]; }
  wrap(c, a, b) { const L = this.moves[c].dur, T = this.moves[c].z.at(-1); return (this.zAt(c, b % L) + (b >= L ? T : 0)) - (this.zAt(c, a % L) + (a >= L ? T : 0)); }
  // read a pose out of a move into this.P (standard bones), and her hip sway
  read(c, t, m, P) {
    const M = this.moves[c], cyc = c === 'walk' || c === 'sexy', W = takes.spline(t * 30, M.n, cyc && Math.round(M.dur * 30));
    for (const b in M.q) { takes.curve(M.q[b], W, P[m ? flip(b) : b] ||= Q()); if (m) { const q = P[flip(b)]; q.set(q.x, -q.y, -q.z, q.w); } }
    const at = a => a[W.i[0]] * W.w[0] + a[W.i[1]] * W.w[1] + a[W.i[2]] * W.w[2] + a[W.i[3]] * W.w[3]; P.x = at(M.x) * (m ? -1 : 1); P.y = at(M.y); return P;
  }
  // lay a pose over whatever the body is doing, w = how much
  wear(P, w) { const S = this.S; for (const b in P) { const n = b.length > 1 && (this.nb[b] ??= this.vrm.humanoid.getNormalizedBoneNode(b) || 0); if (n) n.quaternion.slerp(tQ.set(P[b].x * S, P[b].y, P[b].z * S, P[b].w), w); } this.n.hips.position.lerp(tV2.set(P.x * this.hips0.y * S, P.y * this.hips0.y, this.hips0.z), w); }
  warp(x, z) { this.lean = 0; this.s = near(x, z); this.goal = null; this.trip = null; this.moveK = 0; this.mad = null; this.storm = null; this.near = null; this.take = this.tail = null; this.soft = this.softP = this.push = this.pushV = null; this.off.set(0, 0, 0); this.place(); }
  // stop right here (a cut in the picture hides the rest) and face a way
  freeze(yaw) { this.goal = null; this.trip = null; this.moveK = 0; this.mad = null; this.storm = null; this.near = null; this.take = this.tail = null; this.soft = this.softP = this.push = this.pushV = null; this.shot = null; this.was = null; this.lean = 0; const p = this.body; this.s = near(p.x, p.z); const a = at(this.s); this.off.set(p.x - a[0], 0, p.z - a[1]); this.yaw = yaw; this.yawV = 0; this.turning = false; this.stepK = 0; this.cutTo = true; }
  // the way from the table outwards where she stands
  get out() { const p = this.root.position, x = Math.abs(p.x) - OX, z = Math.abs(p.z) - OZ; return x > z ? Math.atan2(Math.sign(p.x), 0) : Math.atan2(0, Math.sign(p.z)); }
  // Every recording plays at its own speed and covers its own distance. With nowhere exact to be, she simply stops where her
  // steps end; only for a shot is the length of her steps fitted, by a few percent.
  begin() {
    let path = ((this.goal - this.s) % LOOP + LOOP) % LOOP; if (path > LOOP / 2) path -= LOOP; const g = at(this.goal), off1 = this.shot ? (this.shot.go || this.shot.p).clone().setY(0).sub(V(g[0], 0, g[1])) : this.storm ? this.storm.off.clone() : V(); let D = Math.hypot(path, off1.distanceTo(this.off)); const free = !this.shot && !this.storm;
    if (free && this.moves && D < .9) { this.goal = null; return; }                                  // not worth walking: she stays where she is
    if (this.shot && this.moves && D < (this.shot.go ? .1 : .34)) { if (this.shot.go) { this.goal = null; return; } this.near = { from: this.off.clone(), s: this.s, to: off1, s1: this.goal, k: 0 }; this.goal = null; return; }   // a hand's width: she settles into it while bending down
    if (D < .05 && this.moves) { this.goal = null; return; }
    const p = this.moves ? this.plan(D) : null; if (p && free && !p.amp) { path /= p.k; off1.copy(this.off).multiplyScalar(1 - 1 / p.k); D /= p.k; p.k = 1; } this.trip = { goal: this.goal, path, s0: this.s, off0: this.off.clone(), off1, D, u: 0, i: 0, t: p?.seg[0].a || 0, done: 0, fade: 1, prev: null, p, yaw0: this.yaw, small: D < .32 };
  }
  spot(u) { const T = this.trip, a = at(T.s0 + T.path * u), e = smooth(u); return tV.set(a[0] + T.off0.x + (T.off1.x - T.off0.x) * e, 0, a[1] + T.off0.z + (T.off1.z - T.off0.z) * e); }
  // the angry one: she slams the cue on the floor. She turns first so that the swing goes away from the table.
  // First two steps away from the table, so there is room for the swing.
  rage(full) {
    if (!this.moves || !this.vrm) return null; this.shot = null; this.style = 'walk'; const s = this.s + 1.3, a = at(s), b = at(s + .05), yaw = Math.atan2(b[0] - a[0], b[1] - a[1]), out = V(-Math.cos(yaw), 0, Math.sin(yaw)).multiplyScalar(.5);
    this.goal = s; this.storm = { off: out, yaw, full }; return { x: a[0] + out.x, z: a[1] + out.z, yaw };
  }
  get busy() { return !!(this.storm || (this.mad && this.mad.t < this.mad.end)); }
  // where her body really is (some recordings carry it away from her anchor point)
  get body() { return this.n ? this.n.hips.getWorldPosition(V()).setY(0) : this.root.position.clone(); }
  place() { const [x, z] = at(this.s); this.root.position.set(x, 0, z); }
  // tools: the app's own model reader and rig reader (only inside the app); look: which pieces of her outfit are on
  // V6.70.3: body: how the app shaped her (pool-host.js, looks); tail: puts her tail on, with this page's own engine
  async load(src, tools, wear, body, tail) {
    const lite = PHONE || SAFE, big = [512, 1024, 2048][TIER], maker = m => { const l = new GLTFLoader(m); l.register(p => new VRMLoaderPlugin(p)); if (lite) l.register(p => ({ name: 'lite', beforeRoot: () => { p.textureLoader = onePicture(big); } })); return l; }, L = maker();
    let gltf; if (typeof src === 'string') gltf = await L.loadAsync(src);
    else if (tools) { const u = URL.createObjectURL(src); try { gltf = (await tools.open(u, maker)).gltf; } finally { URL.revokeObjectURL(u); } }
    else gltf = await L.parseAsync(await src.arrayBuffer(), '');
    let vrm = gltf.userData.vrm; if (!vrm?.humanoid) { if (!tools) throw Error('no skeleton'); vrm = tools.rig(gltf).vrm; }
    if (body?.points) try { shaped(vrm.scene, body.points); } catch (e) { console.warn('her shape', e); }
    if (wear) dress(vrm.scene, wear);
    VRMUtils.rotateVRM0(vrm); this.vrm = vrm; this.S = vrm.meta?.metaVersion === '0' ? -1 : 1;
    vrm.scene.traverse(o => {
      o.frustumCulled = false; if (o.isMesh) o.castShadow = true;
      for (const m of [o.material].flat()) if (m?.isMToonMaterial) { m.toneMapped = false; m.parametricRimColorFactor?.multiplyScalar(.3); m.matcapFactor?.multiplyScalar(.3); }   // painted colours stay as painted, as in the app
       else if (m?.isMeshStandardMaterial) { m.metalness = Math.min(m.metalness, .1); m.envMapIntensity = .9; }
    });
    if (lite) shrink(vrm.scene, big);
    this.root.add(vrm.scene); lightHer(vrm.scene); vrm.scene.updateMatrixWorld(true);
    if (body?.hip) try { const H = makeHipShape(THREE), h = new H(vrm); h.enable(true); if (h.on) { while (!h.work(12)) await new Promise(r => setTimeout(r)); } } catch (e) { console.warn('her hips', e); }
    const n = this.n = {}; for (const k of ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftHand', 'rightHand', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg', 'leftFoot', 'rightFoot']) n[k] = vrm.humanoid.getNormalizedBoneNode(k);
    this.hips0 = n.hips.position.clone(); this.hipH = n.hips.getWorldPosition(V()).y; this.headH = n.head.getWorldPosition(V()).y; this.k = this.headH / 1.35;
    this.arm = {}; for (const s of ['left', 'right']) { const u = n[s + 'LowerArm'].position, l = n[s + 'Hand'].position; const sc = n[s + 'LowerArm'].getWorldPosition(V()).distanceTo(n[s + 'UpperArm'].getWorldPosition(V())) / u.length(); this.arm[s] = { u: u.length() * sc, l: l.length() * sc, ud: u.clone().normalize(), ld: l.clone().normalize() }; }
    try { const box = tail?.({ V3: THREE.Vector3, M4: THREE.Matrix4, Quat: THREE.Quaternion, Group: THREE.Group, Bone: THREE.Bone, Skeleton: THREE.Skeleton, Skin: THREE.SkinnedMesh, Geo: THREE.BufferGeometry, Attr: THREE.BufferAttribute, own: a => new globalThis[a.constructor.name](a) /* an array of the app's page isn't one for this page's engine */, paint }, { vrm, S: this.S, hipsWorldH: this.hipH }); if (box) { lightHer(box); scene.add(box); } } catch (e) { console.warn('her tail', e); }
    if (vrm.lookAt) { vrm.lookAt.target = this.gaze; }
    this.names = new Set((vrm.expressionManager?.expressions || []).map(e => e.expressionName));
    this.mixer = new THREE.AnimationMixer(vrm.scene); this.clips = {}; this.cue.visible = true;
    this.update(.016); vrm.springBoneManager?.reset(); for (let i = 0; i < 40; i++) vrm.update(1 / 60);
  }
  async loadClips(base, names) {
    for (const name of names) try {
      const d = await (await fetch(base + name + '.json')).json(), tracks = [], v0 = this.S === -1;
      if (name !== 'idle_default') shoulders(b => d.tracks.find(t => t.b === b && t.p === 'q')?.v); for (const tr of d.tracks) { const node = this.vrm.humanoid.getNormalizedBoneNode(tr.b); if (!node) continue;
        if (tr.p === 'q') tracks.push(new THREE.QuaternionKeyframeTrack(node.name + '.quaternion', tr.t, tr.v.map((x, i) => v0 && i % 2 === 0 ? -x : x)));
        else tracks.push(new THREE.VectorKeyframeTrack(node.name + '.position', tr.t, tr.v.map((x, i) => (v0 && i % 3 !== 1 ? -x : x) * this.hipH))); }
      const a = this.mixer.clipAction(new THREE.AnimationClip(name, d.duration, tracks)); this.clips[name] = a; if (!this.cur) this.play(name, true);
    } catch (e) { console.warn('clip', name, e); }
  }
  play(name, loop = false, hard = false) { const a = this.clips?.[name]; if (!a || a === this.cur) return; if (hard) { this.mixer.stopAllAction(); this.cur = null; } a.reset(); a.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce); a.clampWhenFinished = true; (hard ? a : a.fadeIn(.45)).play(); this.cur?.fadeOut(.45); this.cur = a; }
  // While she talks: the app's own State 1, the recorded one-hand talking on top of her idle. Her right hand has the cue, so it's the left.
  gesture(G, info, emotion, cam) {
    if (!this.vrm || !this.cur) return; this.G = G; this.talker ||= { vrm: this.vrm, camera: cam, S: this.S, flow: true, gestureSet: 'gesture', gestureProfile: 'v62', mixer: this.mixer, clips: this.clips, backToIdle() { } };
    this.talker.emotion = emotion || 'neutral'; this.talker.talkTarget = 1; try { G.begin(this.talker, { ...info, arms: this.hold > .5 ? { left: 1, right: 0 } : { left: 1, right: 1 } }); } catch (e) { console.warn('gesture', e); }
  }
  gestureEnd() { if (this.talker) { this.talker.talkTarget = 0; this.G.end(this.talker); } }
  setMood(m, sec = 3) { this.mood = m; this.moodT = sec; }
  talk(sec) { this.talkT = sec; }

  // ---------- where to be
  goTo(x, z) { this.goal = near(x, z); }
  get arrived() { return this.goal == null; }
  // get ready for a shot: S is how the stance fits it (stance.fit)
  aimAt(bx, bz, aim, S) {
    const f = V(Math.cos(aim), 0, Math.sin(aim)); this.shot = { bx, bz, aim, f, r: V(-f.z, 0, f.x), style: 'medium', b: S.b, rail: S.rail, deep: S.deep, p: S.p.clone(), pull: .03 };
    if (this.takes) { const u = this.hipH / .91, c = this.takes.in[0].from; this.shot.go = V(c[0] * u, 0, c[1] * u).applyAxisAngle(up, Math.atan2(f.x, f.z)).add(this.shot.p); } const g = this.shot.go || this.shot.p; this.goTo(g.x, g.z);
  }
  relax() { this.shot = null; }

  // One movement hands over to the next: a recording ends, a generated move begins, a loop starts again. Wherever that leaves a jump, however
  // small, it is taken out of the picture at once and given back over a third of a second. So nothing she does can pop.
  settle(names, dt, key) {
    const M = (this.soft ??= {})[key] ??= new Map(), f = dt * 60; if (!(dt > 1e-3)) return;
    const rate = q => { if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w); const s = Math.sqrt(Math.max(0, 1 - q.w * q.w)), k = s < 1e-6 ? 2 : 2 * Math.acos(Math.min(1, q.w)) / s; return V(q.x, q.y, q.z).multiplyScalar(k); }, turnBy = (v, out) => { const a = v.length(); return a < 1e-7 ? out.identity() : out.setFromAxisAngle(tV.copy(v).divideScalar(a), a); };
    // x: how far off the picture still is, y: how fast that changes. A soft spring takes it back to nothing, without swinging over.
    const spring = m => { const w = .2 * f, e = Math.exp(-w), a = m.y.clone().multiplyScalar(f).addScaledVector(m.x, w); m.y.multiplyScalar(f).addScaledVector(a, -w).multiplyScalar(e / f); m.x.add(a).multiplyScalar(e); };
    for (const b of names) {
      const o = this.nb[b] ??= this.vrm.humanoid.getNormalizedBoneNode(b) || 0; if (!o) continue; let m = M.get(b); if (!m) { M.set(b, { q: o.quaternion.clone(), v: V(), x: V(), y: V(), o: o.quaternion.clone(), ov: V(), hot: true }); continue; }
      const lim = (/Foot/.test(b) ? 6 : /Toes/.test(b) ? (this.lean > .9 ? 2 : 6) : /Leg/.test(b) ? (this.lean > .9 ? 1.2 : 3) : key === 'left' ? 2.4 : 1.6) * PI / 180, v = rate(tQ.copy(o.quaternion).multiply(tQ2.copy(m.q).invert())).divideScalar(f); m.q.copy(o.quaternion);
      if (m.hot) { m.hot = false; m.y.copy(m.ov).sub(v); m.v.copy(v); spring(m); }
      else if (v.distanceTo(m.v) > lim * Math.max(1, .7 + .3 * f)) { const on = turnBy(tV2.copy(m.ov).multiplyScalar(f), Q()).multiply(m.o); m.x.copy(rate(on.multiply(tQ.copy(o.quaternion).invert()))); m.y.set(0, 0, 0); m.hot = true; }
      else { m.v.copy(v); if (m.x.lengthSq() > 1e-10 || m.y.lengthSq() > 1e-10) spring(m); }
      if (m.x.lengthSq() > 1e-10) o.quaternion.premultiply(turnBy(m.x, tQ)).normalize(); m.ov.copy(rate(tQ.copy(o.quaternion).multiply(tQ2.copy(m.o).invert())).divideScalar(f)); m.o.copy(o.quaternion);
    }
    if (key === 'body') {
      const p = this.n.hips.position; let m = this.softP; if (!m) { this.softP = { q: p.clone(), v: V(), x: V(), y: V(), o: p.clone(), ov: V(), hot: true }; return; } const v = p.clone().sub(m.q).divideScalar(f); m.q.copy(p);
      if (m.hot) { m.hot = false; m.y.copy(m.ov).sub(v); m.v.copy(v); spring(m); } else if (v.distanceTo(m.v) > .0045 * this.k) { m.x.copy(m.o).addScaledVector(m.ov, f).sub(p); m.y.set(0, 0, 0); m.hot = true; } else { m.v.copy(v); spring(m); }
      p.add(m.x); m.ov.copy(p).sub(m.o).divideScalar(f); m.o.copy(p);
    }
  }
  // Down on the shot she keeps still, but she's alive: her chest rises and falls, her shoulders a little with it, and her head stays
  // on the line. Breaths are never quite the same. As she draws back to hit she holds it, and lets it go after the ball is away.
  breathe(s, L, dt) {
    const b = this.br ??= { t: 0, k: 0 }, n = this.n, focus = s?.focus ? .12 : 1; b.k += (focus - b.k) * Math.min(1, dt * (focus < b.k ? 2.6 : 1.4)); b.t += dt * (.27 + .035 * Math.sin(this.t * .37)) * (.35 + .65 * b.k);
    const c = b.t % 1, air = c < .42 ? smooth(c / .42) : 1 - smooth(Math.min(1, (c - .42) / .5)), a = (air - .45) * b.k * L * (.88 + .12 * Math.sin(this.t * .61)); this.air = a;
    const up = (k, x, z = 0) => { const o = n[k] || this.vrm.humanoid.getNormalizedBoneNode(k); if (o) { tE.set(x * this.S, 0, z * this.S); o.quaternion.multiply(tQ.setFromEuler(tE)); } };
    const list = ['spine', 'chest', 'upperChest'].filter(k => n[k]); list.forEach((k, i) => up(k, -a * .036 * (i + 1) / (list.length * (list.length + 1) / 2))); up('neck', a * .014); up('head', a * .022); up('leftShoulder', 0, a * .05); up('rightShoulder', 0, -a * .05);
  }

  // ---------- body
  e(n, x, y, z, k = 1) { const b = this.n[n] || this.vrm.humanoid.getNormalizedBoneNode(n); if (!b) return; tE.set(x * this.S, y, z * this.S); tQ.setFromEuler(tE); k >= 1 ? b.quaternion.copy(tQ) : b.quaternion.slerp(tQ, k); }
  palm(side) { const h = this.n[side + 'Hand'], e = h.getWorldPosition(V()), a = this.n[side + 'LowerArm'].getWorldPosition(V()); return e.addScaledVector(tV2.copy(e).sub(a).normalize(), .075 * this.k); }
  shotFace(p) { const s = this.shot; return Math.atan2(s.f.x, s.f.z); }
  shoulder(side) { return this.n[side + 'UpperArm'].getWorldPosition(V()); }
  update(dt) {
    if (!this.vrm) return; const n = this.n; this.t += dt; const t = this.t;
    if (this.storm && this.goal == null && !this.trip) { this.mad = { t: -.12, end: this.storm.full ? 7.4 : 2.95, yaw: this.storm.yaw, k: 0, hit: false, p0: null }; this.storm = null; }
    const p = this.root.position; let moving = 0, face = Math.atan2(this.look?.x - p.x || -p.x, this.look?.z - p.z || -p.z), rate = 5;
    if (this.lean < .04 && this.goal != null && !this.trip && !this.mad && !this.take) this.begin();
    const T = this.trip;
    if (T && this.moves) {                                 // recorded steps: the feet decide how far she gets
      const G = T.p.seg[T.i], d = dt * T.p.rate, z0 = G.c === 'walk' || G.c === 'sexy' ? null : this.zAt(G.c, T.t); T.t += d; const lim = Math.min(T.t, G.b);
      T.done += (z0 == null ? this.wrap(G.c, lim - Math.min(d, lim - G.a), lim) : this.zAt(G.c, lim) - z0) * T.p.k * this.stride; if (T.prev) T.prev.t += d; T.fade = Math.min(1, T.fade + dt / .2);
      if (T.t >= G.b) { const N = T.p.seg[T.i + 1]; if (N) { const cont = N.c === G.c && G.c !== 'stop'; if (!cont) { T.prev = { c: G.c, t: T.t, m: G.m }; T.fade = 0; } T.t = N.a + (T.t - G.b); T.i++; } else T.over = true; }
      T.u = T.over ? 1 : clamp(T.done / T.D, 0, 1); moving = 1; const e = this.spot(Math.min(1, T.u + .03)).clone(), c = this.spot(T.u); const hx = e.x - c.x, hz = e.z - c.z; p.copy(c);
      const S = T.p.seg[T.i], lastBit = !this.storm && T.i === T.p.seg.length - 1 && S.b - T.t < .85; if (this.shot) face = this.shotFace(V(this.shot.p.x, 0, this.shot.p.z));
      if (!T.small && !lastBit && hx * hx + hz * hz > 1e-6) { face = Math.atan2(hx, hz); rate = T.i === 0 ? 4.6 : 8; }
      if (T.over) { this.s = T.s0 + T.path; this.off.copy(T.off1); if (this.goal === T.goal) this.goal = null; this.trip = null; }
    } else if (T) { T.u = Math.min(1, T.u + dt * 1.6 / T.D); p.copy(this.spot(T.u)); if (T.u >= 1) { this.s = T.s0 + T.path; this.off.copy(T.off1); if (this.goal === T.goal) this.goal = null; this.trip = null; } }
    else {
      const a = at(this.s), N = this.near; if (N) { if (this.down) N.k = Math.min(1, N.k + dt * .85); const e = smooth(N.k), b = at(N.s1); this.off.set((a[0] + N.from.x) * (1 - e) + (b[0] + N.to.x) * e - a[0], 0, (a[1] + N.from.z) * (1 - e) + (b[1] + N.to.z) * e - a[1]); if (N.k >= 1) { this.s = N.s1; this.off.copy(N.to); this.near = null; a[0] = b[0]; a[1] = b[1]; } }
      p.set(a[0] + this.off.x, 0, a[1] + this.off.z);
    }
    if (this.takes && !this.take) {
      if (!this.shot && this.was?.style && this.lean >= 1) this.begins('up'); else if (this.shot?.go && this.goal == null && !this.trip && this.lean === 0 && this.moveK < .3 && Math.abs(gap(this.yaw, this.shotFace(p))) < .22) this.begins('in');
    }
    const ready = this.shot && this.goal == null && !this.trip && !this.take, down = this.down = ready && !(this.shot.go && this.lean === 0) && (this.lean > 0 || Math.abs(gap(this.yaw, this.shotFace(p))) < .5) ? 1 : 0;   // she faces the shot first, then bends down
     this.lean = clamp(this.lean + (down ? dt * .52 : -dt * .72), 0, 1);
    const K = this.take; if (K) {
      K.t = Math.min(K.dur, K.t + dt); const [a, b] = K.c.cue, x = clamp((K.t - a) / (b - a), 0, 1); this.lean = K.kind === 'in' ? Math.min(x, .9999) : Math.max(1 - x, 0);
    }
    const L = this.lean * this.lean * (3 - 2 * this.lean); if (ready) face = this.shotFace(p);
    this.moveK += (moving - this.moveK) * Math.min(1, dt * (moving ? 7 : 5)); if (this.moveK < .004) this.moveK = 0;
    const A = this.mad; if (A) {
      A.t += dt; face = A.yaw; rate = 7; if (A.t >= 0) { A.p0 ||= p.clone(); this.yaw += gap(this.yaw, A.yaw) * (1 - Math.exp(-dt * 9)); rate = 0; const i = Math.min(this.moves.mad.n - 1, Math.round(A.t * 30)), M = this.moves.mad, x = M.x[i] * this.hipH, z = M.z[i] * this.hipH, s = Math.sin(A.yaw), c = Math.cos(A.yaw); p.set(A.p0.x + x * c + z * s, 0, A.p0.z - x * s + z * c); }
      A.k = clamp(A.k + (A.t >= -.12 && A.t < A.end ? dt / .3 : A.t >= A.end + 2 ? -dt / .45 : 0), 0, 1); if (A.t >= A.end && A.k <= 0) { this.s = near(p.x, p.z); const a = at(this.s); this.off.set(p.x - a[0], 0, p.z - a[1]); this.mad = null; } else if (A.t >= A.end) { const a = p; this.madP ||= a.clone(); }
    }
    // Standing, she stands. She only turns when she'd otherwise have her back or side to things, calmly and with small steps.
    if (!T && !down && !A && !(this.cur && this.cur !== this.clips.idle_default)) { const w = Math.abs(gap(this.yaw, face)); if (w > .4) this.turning = true; if (w < .05) this.turning = false; if (!this.turning) face = this.yaw; } else { this.turning = false; if (!T && !down && !A) { face = this.yaw; this.yawV = this.stepK = 0; } }
    const cap = A && A.t >= 0 ? 0 : T ? (T.small ? 1.5 : 3) : 1.5, want = gap(this.yaw, face) * Math.min(1, dt * rate), step = clamp(want, -cap * dt, cap * dt); this.yawV = (this.yawV || 0) + (step / Math.max(dt, 1e-4) - (this.yawV || 0)) * Math.min(1, dt * 9); if (!(A && A.t >= 0)) this.yaw += this.yawV * dt; else this.yawV = 0; if (K) { this.yaw = K.yaw + K.turn * (1 - takes.ease(K.t / .9)); this.yawV = 0; this.turning = false; } this.root.rotation.y = this.yaw;
    this.stepK = clamp((this.stepK || 0) + (this.turning && Math.abs(this.yawV) > .25 ? dt * 2.5 : -dt * 2.5), 0, 1); this.stepT = this.stepK > 0 ? (this.stepT || 0) + dt : 0;

    // base pose: motion-captured idle, or a simple standing pose until it has loaded
    const solo = !!this.cur && this.cur !== this.clips.idle_default, ta = this.talker; if (ta) { ta.performing = solo || moving > 0 || L > 0 || !!A || this.moveK > .25; }
    // The player only writes a bone when the recording moves it. What was laid over it last frame has to come off first, or a bone that
    // is held still for a moment gets bent twice (a foot that jumps up).
    if (this.clean) for (const [b, q, v] of this.clean) { b.quaternion.copy(q); if (v) b.position.copy(v); } if (ta) this.G.restore(ta);
    if (this.cur) { this.mixer.update(dt); this.clean ??= Object.values(this.vrm.humanoid.normalizedHumanBones).map(b => [b.node, Q(), b.node === n.hips ? V() : null]); for (const [b, q, v] of this.clean) { q.copy(b.quaternion); v?.copy(b.position); } if (ta) this.G.update(ta, dt); }
    else { this.e('spine', Math.sin(t * 1.5) * .012, .05, .05); this.e('leftUpperArm', -.3, .1, -1.15); this.e('leftLowerArm', -.1, .4, 0); this.e('rightUpperArm', -.3, -.1, 1.15); this.e('rightLowerArm', -.1, -.4, 0); this.e('leftUpperLeg', 0, 0, .05); this.e('rightUpperLeg', 0, 0, -.05); }
    if (this.moveK > 0 && this.moves) {
      if (T) { const G = T.p.seg[T.i] || T.p.seg.at(-1); this.read(G.c, T.t, G.m, this.P1); this.kind = G.c; if (T.prev && T.fade < 1) { this.read(T.prev.c, T.prev.t, T.prev.m, this.P2); const e = smooth(T.fade); for (const b in this.P1) if (b.length > 1 && this.P2[b]?.isQuaternion) this.P1[b].copy(tQ2.copy(this.P2[b]).slerp(this.P1[b], e)); this.P1.x = this.P2.x + (this.P1.x - this.P2.x) * e; this.P1.y = this.P2.y + (this.P1.y - this.P2.y) * e; } }
      if (T) this.amp = T.p.amp || 1; this.wear(this.P1, this.moveK * (this.amp || 1));
    }
    if (this.stepK > 0 && this.moves && this.moveK < .5) this.wear(this.read('walk', this.stepT, false, this.P2), smooth(this.stepK) * .3 * (1 - this.moveK));
    if (K) {                                               // the generated move: her body, and the floor under her
      const e = takes.ease(K.t / K.dur), w = K.kind === 'in' ? takes.ease(K.t / .4) : 1, H = takes.wear(this, K.c, K.t, w, this.takeNodes ??= {}), q = K.a0.clone().lerp(K.a1, e), R = V(H.x - q.x, 0, H.z - q.z);
      p.copy(R).applyAxisAngle(up, K.yaw).add(K.base).addScaledVector(K.off, 1 - takes.ease(K.t / 1.1)); n.hips.position.lerp(tV2.set(q.x * this.S, H.y, q.z * this.S), w); stance.settleIn(this, this.shot || this.was, K.kind === 'in' ? takes.ease((K.t - K.dur + .7) / .7) : 1 - takes.ease(K.t / .7)); K.w = w; K.speed += (p.distanceTo(K.last) / Math.max(dt, 1e-4) - K.speed) * Math.min(1, dt * 6); K.last.copy(p);
      stance.deeper(this, this.shot || this.was, this.lean); this.root.updateWorldMatrix(true, true); const W = takes.spline(K.t * takes.FPS, K.c.n, false); for (const s of ['left', 'right']) { const F = K.c.track[s], m = x => F[W.i[0]][x] * W.w[0] + F[W.i[1]][x] * W.w[1] + F[W.i[2]][x] * W.w[2] + F[W.i[3]][x] * W.w[3], g = V(m(0), m(1), m(2)).applyAxisAngle(up, K.yaw).add(K.base).addScaledVector(K.off, 1 - takes.ease(K.t / 1.1)); takes.foot(this, s, g.lerp(n[s + 'Foot'].getWorldPosition(V()), 1 - w)); }
      if (K.t >= K.dur) { this.s = near(p.x, p.z); const a = at(this.s); this.off.set(p.x - a[0], 0, p.z - a[1]); this.take = null; if (K.kind === 'in') this.lean = 1; else { this.lean = 0; this.tail = { c: K.c, t: K.dur, k: 1, h: tV2.clone() }; } }
    } else if (this.tail) { const T = this.tail; T.k -= dt / .7; if (T.k <= 0 || this.lean > 0) this.tail = null; else { const w = smooth(T.k); takes.wear(this, T.c, T.t, w, this.takeNodes); n.hips.position.lerp(T.h, w); } }
    if (A && A.k > 0) this.wear(this.read('mad', Math.max(0, A.t), false, this.P2), smooth(A.k));
    if (this.shot) this.was = this.shot; const S0 = this.was;   // straightening up again, she is still coming from that shot
    const M = S0?.style && this.lean > 0; if (M) { if (!K) stance.body(this, S0, this.lean); }
    // The celebration, the losing one and the rage are recordings: they play exactly as recorded, nothing is smoothed or corrected on top.
    const show = !!A || solo; if (show) this.soft = this.softP = null; else this.settle(BODY, dt, 'body');
    if (L > 0) this.breathe(S0, L, dt);
    // Her head follows what she looks at, as far as a neck goes: 45 degrees to either side, less up and down. What is behind her she lets go.
    { const G = this.gaze.position, dx = G.x - p.x, dz = G.z - p.z, a = gap(this.yaw, Math.atan2(dx, dz)), u = Math.atan2(G.y - this.headH, Math.max(.25, Math.hypot(dx, dz))), see = 1 - THREE.MathUtils.smoothstep(Math.abs(a), 1.9, 2.5), free = see * (1 - L * .92) * (1 - (A ? A.k : 0)), q = Math.min(1, dt * (this.toYou ? 4.5 : 3.2));
      this.hy = (this.hy || 0) + (clamp(a, -.785, .785) * free - (this.hy || 0)) * q; this.hu = (this.hu || 0) + (clamp(u, -.42, .4) * free - (this.hu || 0)) * q;
      const own = 1 - (A ? smooth(A.k) : 0); for (const [b, k] of [['neck', .4], ['head', .6]]) if (n[b]) { tE.set(-this.hu * k * this.S * own, this.hy * k * own, 0, 'YXZ'); n[b].quaternion.premultiply(tQ.setFromEuler(tE)); } tE.order = 'XYZ'; }
    this.root.updateWorldMatrix(true, true); this.q0 = (this.nr ||= this.vrm.humanoid.normalizedHumanBonesRoot).getWorldQuaternion(this.q0 || Q());
    const f = V(Math.sin(this.yaw), 0, Math.cos(this.yaw)), r = V(-f.z, 0, f.x), k = this.k, hold = this.hold;
    // Not shooting: she holds the cue upright beside her, like a spear, its thick end on the floor. Walking, she picks it up a
    // little and carries it by the middle; it leans and sways with her step. For a shot the tip simply tips forward onto the table.
    const go = smooth(Math.min(1, Math.max(this.moveK, this.stepK, K ? Math.min(1, K.speed / .8) : 0))), pr = this.palm('right').sub(p), sway = go * clamp(pr.dot(f) / k, -.3, .3), HELD = 1.475 - stance.CARRY.y * k;
    const gR = p.clone().addScaledVector(f, (stance.CARRY.f + sway * .22) * k).addScaledVector(r, stance.CARRY.r * k).setY((stance.CARRY.y + go * .06) * k); let len = HELD; const dir = V(0, 1, 0).addScaledVector(f, .03 + go * .07 - sway * .22).addScaledVector(r, .03).normalize();
    {                                                      // never through the table and never into her leg: it is held a little further out there, and gets there gently
      const X = Math.abs(gR.x) - OX - .05, Z = Math.abs(gR.z) - OZ - .05, want = tV2.set(0, 0, 0); if (X < 0 && Z < 0) {
        const c = Math.min(-X, -Z), ax = X > Z ? 'z' : 'x', nx = X > Z ? 'x' : 'z', at = gR.clone(), q = p.clone().addScaledVector(r, .1 * k); at[nx] += Math.sign(at[nx]) * c; const u = at[ax] - q[ax], w = at[nx] - q[nx], need = Math.sqrt(Math.max(0, (.235 * k) ** 2 - w * w)), way = f[ax] * .17 + r[ax] * .27;
        this.side = this.side && Math.abs(way) < .12 ? this.side : Math.sign(way) || 1; if (u * this.side < need) at[ax] = q[ax] + this.side * need; want.copy(at).sub(gR).clampLength(0, .22 * k);
      }
      this.push ??= V(); this.pushV ??= V(); const n = Math.min(4, Math.ceil(dt * 120)), s = dt / n; for (let i = 0; i < n; i++) { this.pushV.addScaledVector(want.clone().sub(this.push), 190 * s).multiplyScalar(Math.exp(-27 * s)); this.push.addScaledVector(this.pushV, s); } gR.add(this.push);
    }
    this.leaving = !this.shot || K?.kind === 'up'; this.landed = this.lean >= 1 && !this.leaving ? (this.landed || 0) + dt : 0;
    this.stillK = clamp((this.stillK || 0) + (this.lean >= 1 ? dt : -dt) / .35, 0, 1); let O = null; if (M && this.noHands !== this.vrm) try { O = stance.hands(this, S0, this.lean, gR, { dir, len }); gR.copy(O.hand); len = O.len; dir.copy(O.dir); } catch (e) { O = null; this.noHands = this.vrm; console.warn('hands', e); }   // a body that can't do this plays without it
    cueP.copy(gR).addScaledVector(dir, len); { const q = this.cq ??= Q().setFromUnitVectors(tV.set(0, 0, 1), tV2.copy(dir).negate()); q.premultiply(tQ.setFromUnitVectors(tV.set(0, 0, 1).applyQuaternion(q), tV2.copy(dir).negate())).normalize(); cueQ.copy(q); }   // it turns the shortest way, never around itself
    const mk = A ? smooth(A.k) : 0; if (mk > 0) {          // swinging it: the cue is fixed in her right hand, and stops at the floor
      const m = this.palm('right'), ax = V(...this.moves.mad.axis); ax.x *= this.S; ax.z *= this.S; ax.applyQuaternion(n.rightHand.getWorldQuaternion(tQ)); const reach = 1.22, low = -(m.y - .012) / reach; if (ax.y < low) { const h = Math.sqrt(Math.max(1e-6, ax.x * ax.x + ax.z * ax.z)), w = Math.sqrt(Math.max(0, 1 - low * low)) / h; ax.set(ax.x * w, low, ax.z * w); if (!A.hit && A.t > 1.15) { A.hit = true; this.onSlam?.(m.clone().addScaledVector(ax, reach)); } }
      cueP.lerp(m.clone().addScaledVector(ax, reach), mk); cueQ.slerp(tQ.setFromUnitVectors(tV.set(0, 0, 1), ax.clone().negate()), mk);
    }
    this.cue.position.copy(cueP); this.cue.quaternion.copy(cueQ); this.cue.visible = hold > .5;
    const hk = hold * (1 - mk); if (hk > .01) stance.grip(this, gR, dir, f, r, O, O ? O.k : L, hk);
    if (K && (!O || O.left < 1)) {                         // on the way her free hand is lifted over the edge of the table, never through it
      const w = n.leftHand.getWorldPosition(V()), e = n.leftLowerArm.getWorldPosition(V()), q = w.clone().addScaledVector(tV2.copy(w).sub(e).normalize(), .13 * k), over = Math.max(...[w, q].map(v => Math.min(OX + .06 - Math.abs(v.x), OZ + .06 - Math.abs(v.z)))), low = BED + .1 * k - Math.min(w.y, q.y);
      if (over > 0 && low > 0) { const lift = low * smooth(clamp(over / .1, 0, 1)); w.y += lift; stance.limb(this, 'left', w, n.leftHand.getWorldQuaternion(Q()), e.sub(this.shoulder('left').add(w).multiplyScalar(.5)).normalize(), smooth(clamp(lift / .05, 0, 1))); }
    }
    if (O) { stance.limb(this, 'left', O.wrist, O.rot, V(0, -.18, 0).addScaledVector(r, -1).addScaledVector(f, -.25), O.left); stance.fingers(this, O); }
    if (!show) this.settle(LEFT, dt, 'left');
    { const y = n.leftHand.getWorldPosition(tV).y, v = this.handY == null || dt < 1e-3 ? 0 : clamp((y - this.handY) / dt, -1.2, 1.2); this.handY = y; this.flowA = (this.flowA || 0) + (v - (this.flowA || 0)) * Math.min(1, dt * 9); this.flow = (this.flow || 0) + (this.flowA - (this.flow || 0)) * Math.min(1, dt * 9); }
    if (mk > 0) for (const F of ['Index', 'Middle', 'Ring', 'Little']) for (const [j, q] of [['Proximal', 1.05], ['Intermediate', 1.3], ['Distal', .8]]) this.e('left' + F + j, 0, 0, -q * (mk > .3 && A.t < 2.6 ? 1 : .25), mk);
    if (hold > 0) stance.curl(this, hold);

    // The dance and the lost one are recordings, and a recording is all there is: whatever the rest of the game laid on her body
    // (talking hands, a turn, a glance) comes off again, every frame. Only her face and eyes are free.
    if (solo) { const jaw = this.vrm.humanoid.getNormalizedBoneNode('jaw'); for (const [b, q, v] of this.clean) if (b !== jaw) { b.quaternion.copy(q); if (v) b.position.copy(v); } this.hy = this.hu = 0; }

    // face
    const em = this.vrm.expressionManager; if (em) {
      const bl = t % 4.1, has = x => this.names.has(x) || em.getExpression(x);
      this.moodT = (this.moodT || 0) - dt; const on = this.moodT > 0 ? 1 : 0; this.moodK += (on - this.moodK) * Math.min(1, dt * 6);
      for (const m of ['happy', 'sad', 'surprised', 'angry', 'relaxed']) if (has(m)) em.setValue(m, m === this.mood ? this.moodK * .85 : m === 'relaxed' ? .3 * (1 - this.moodK) : 0);
      if (has('blink')) em.setValue('blink', bl < .16 && !(this.mood === 'happy' && this.moodK > .4) ? Math.sin(bl / .16 * PI) : 0);
      this.talkT -= dt; {                                  // her mouth, the way the app does it: mouth shapes, the nearest one she has, or her jaw
        const m = this.lips, w = {}; if (m) for (const v in m) { let x = Math.min(1, m[v] || 0); if (x <= 0) continue; let q = v; if (!has(v) && SOUND[v]) { q = SOUND[v][0]; x *= SOUND[v][1]; } const t = has(q) ? q : NEXT[q]?.find(has) || (NEXT[q] ? 'jaw' : null); if (t) w[t] = Math.max(w[t] || 0, t === q || t === 'jaw' ? x : x * .8); }
        this.lipK ??= {}; for (const v in w) this.lipK[v] ??= 0; for (const v in this.lipK) { const want = w[v] || 0; this.lipK[v] += (want - this.lipK[v]) * Math.min(1, dt * (want < this.lipK[v] ? 48 : 32)); if (v !== 'jaw') em.setValue(v, this.lipK[v]); }
        const jaw = this.jaw ??= this.vrm.humanoid.getNormalizedBoneNode('jaw') || 0; if (jaw && this.lipK.jaw != null) jaw.rotation.x = .25 * this.lipK.jaw;
      }
    }
    this.gaze.position.lerp(this.gazeTo, Math.min(1, dt * 5)); this.vrm.update(dt);
  }
}
const NEXT = { ih: ['ee', 'aa'], ee: ['ih', 'aa'], ou: ['oh', 'aa'], oh: ['ou', 'aa'], aa: ['oh', 'ih', 'ee', 'ou'] }, SOUND = { viseme_FF: ['ih', .17], viseme_TH: ['ih', .24], viseme_DD: ['ih', .28], viseme_kk: ['aa', .32], viseme_CH: ['ou', .45], viseme_SS: ['ih', .2], viseme_nn: ['ih', .29], viseme_RR: ['ou', .37] };
const BODY = ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', ...['left', 'right'].flatMap(s => ['Shoulder', 'UpperArm', 'LowerArm', 'Hand', 'UpperLeg', 'LowerLeg', 'Foot', 'Toes'].map(b => s + b))], LEFT = ['leftUpperArm', 'leftLowerArm', 'leftHand'];
const tE = new THREE.Euler(), tQ = Q(), tQ2 = Q(), tV = V(), tV2 = V(), mat = new THREE.Matrix4(), up = V(0, 1, 0), cueP = V(), cueQ = Q();
// phones: her pictures are unpacked one at a time and scaled down straight away, so they're never all in memory full size
function onePicture(cap) {
  let chain = Promise.resolve(); const o = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
  return { isImageBitmapLoader: true, setCrossOrigin() { return this; }, setRequestHeader() { return this; }, setPath() { return this; }, setOptions() { return this; },
    load(url, done, _p, fail) { chain = chain.then(async () => { for (let i = 0; i < 3; i++) try { const b = await createImageBitmap(await (await fetch(url)).blob(), o); done(await scaled(b, cap)); return; } catch (e) { if (i === 2) fail?.(e); else await new Promise(r => setTimeout(r, 250 * (i + 1))); } }); } };
}
async function scaled(im, cap) {
  const q = cap / Math.max(im.width, im.height); if (q >= 1) return im; const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * q)); c.height = Math.max(1, Math.round(im.height * q)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); im.close?.();
  const out = await createImageBitmap(c, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); c.width = c.height = 0; return out;
}
// then the subtle maps (bumps, shine, shadows) get half or a quarter of that, and face shapes keep only their shape
function shrink(root, base) {
  const need = new Map(), small = new Map(), cap = k => k === 'map' ? base : /normal|emissive|alpha|shadeMultiply/i.test(k) ? base / 2 : base / 4, each = fn => root.traverse(o => { for (const m of [o.material].flat()) for (const k in m || {}) { const t = m[k]; if (t?.isTexture && t.image?.width) fn(t, k); } });
  root.traverse(o => { if (o.isMesh && o.geometry?.morphAttributes?.normal) delete o.geometry.morphAttributes.normal; });
  each((t, k) => need.set(t.image, Math.max(need.get(t.image) || 0, cap(k))));
  each(t => { const im = t.image, q = need.get(im) / Math.max(im.width, im.height); if (!(q < 1)) return; let c = small.get(im); if (!c) { c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * q)); c.height = Math.max(1, Math.round(im.height * q)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); small.set(im, c); } t.image = c; t.needsUpdate = true; });
  for (const im of small.keys()) im.close?.();
}
// the points of her body as they are in the app, onto the same pieces here. The app leaves out points nobody uses, so here too, or the two don't fit
function shaped(root, points) {
  VRMUtils.removeUnnecessaryVertices(root); const mine = [], made = new Map(); root.traverse(o => { if (o.isMesh) mine.push(o); });
  const copy = a => { if (!made.has(a)) { const F = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { F[i * 3] = a.getX(i); F[i * 3 + 1] = a.getY(i); F[i * 3 + 2] = a.getZ(i); } made.set(a, new THREE.BufferAttribute(F, 3)); } return made.get(a); };
  let n = 0; mine.forEach((o, i) => { const p = mine.length === points.length ? points[i] : points.find(q => q.n === o.name), A = o.geometry?.attributes; if (!p?.pos || A?.position?.count !== p.pos.count) return; o.geometry.setAttribute('position', copy(p.pos)); if (p.nor && A.normal) o.geometry.setAttribute('normal', copy(p.nor)); n++; }); if (!n) console.warn('her shape does not fit this model');
}
// a material of the app's page, for this one
function paint(m) {
  const tex = t => { if (!t?.image) return null; const n = new THREE.Texture(t.image); for (const k of ['wrapS', 'wrapT', 'magFilter', 'minFilter', 'anisotropy', 'flipY', 'colorSpace', 'channel', 'rotation', 'premultiplyAlpha', 'generateMipmaps']) n[k] = t[k]; for (const k of ['offset', 'repeat', 'center']) n[k].set(t[k].x, t[k].y); n.needsUpdate = true; return n; }, n = new THREE.MeshStandardMaterial();
  for (const k of ['side', 'transparent', 'opacity', 'alphaTest', 'depthWrite', 'vertexColors', 'visible']) if (m[k] !== undefined) n[k] = m[k]; n.roughness = m.roughness ?? .9; n.metalness = Math.min(m.metalness ?? 0, .1); n.envMapIntensity = .9; if (m.color) n.color.setRGB(m.color.r, m.color.g, m.color.b); if (m.emissive && !m.isMToonMaterial) { n.emissive.setRGB(m.emissive.r, m.emissive.g, m.emissive.b); n.emissiveMap = tex(m.emissiveMap); }
  n.map = tex(m.map); n.normalMap = tex(m.normalMap); if (m.normalScale) n.normalScale.set(m.normalScale.x, m.normalScale.y); return n;
}
// wear the same as in the app right now: the same pieces hidden, matched in order, or by name if the order differs
function dress(root, wear) {
  const mine = []; root.traverse(o => { if (o.isMesh) mine.push(o); }); const same = mine.length === wear.length && mine.every((o, i) => o.name === wear[i].n), by = new Map(wear.map(w => [w.n, w]));
  mine.forEach((o, i) => { const w = same ? wear[i] : by.get(o.name); if (!w) return; if (!w.v) o.visible = false; [o.material].flat().forEach((m, k) => { if (m && w.m[k] === false) m.visible = false; }); });
}
