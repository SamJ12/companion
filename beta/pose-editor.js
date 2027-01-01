// V6.9.1 Pose to Pose: a full-screen pose editor, like a tiny Blender for one finger.
//
// Drag a dot to move that part (arms and legs bend by themselves), drag anywhere else to look around, pinch to zoom,
// two fingers to slide the view. While it's open it takes over the engine's frame (start.js: window.__poseEdit), so
// nothing else moves her. Poses are stored like the clips in anims/*.json: a rotation per standard bone from a T-pose
// (she faces +Z, her left is +X) and the hips' place with 1 = standing tall, so they fit every character.
import * as acting from './performance.js?v=6450';   // the same address as in start.js, or she gets a second face
const SIDES = ['left', 'right'], SPINE = ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head'];
export const BONES = [...SPINE, ...SIDES.flatMap(s => ['Shoulder', 'UpperArm', 'LowerArm', 'Hand', 'UpperLeg', 'LowerLeg', 'Foot', 'Toes'].map(b => s + b))];
const LINES = [SPINE, ...SIDES.flatMap(s => [['chest*', s + 'Shoulder', s + 'UpperArm', s + 'LowerArm', s + 'Hand'], ['hips', s + 'UpperLeg', s + 'LowerLeg', s + 'Foot', s + 'Toes']])];
const HANDLES = [['hips', 'Hips'], ['chest', 'Upper body'], ['head', 'Head'],
  ...SIDES.flatMap(s => { const S = s === 'left' ? 'Left' : 'Right'; return [[s + 'LowerArm', S + ' elbow'], [s + 'Hand', S + ' hand'], [s + 'LowerLeg', S + ' knee'], [s + 'Foot', S + ' foot']]; })];
const r4 = x => Math.round(x * 1e4) / 1e4, clamp = (x, a, b) => Math.max(a, Math.min(b, x));

export const mirrored = p => {   // her left becomes her right
  const q = {}; for (const b of BONES) { const o = b.replace(/^left|^right/, m => m === 'left' ? 'right' : 'left'), v = p.q[o]; q[b] = [v[0], -v[1], -v[2], v[3]]; }
  return { p: [-p.p[0], p.p[1], p.p[2]], q };
};
export const TPOSE = { p: [0, 1, 0], q: Object.fromEntries(BONES.map(b => [b, [0, 0, 0, 1]])) };

// V6.10.14 Pool stances to start from
const MEDIUM_HIT = {"p":[0.0769,0.895,-0.3957],"q":{"hips":[0.3929,-0.2364,0.1053,0.8824],"spine":[0.1442,0.0122,-0.0401,0.9887],"chest":[0.1442,0.0122,-0.0401,0.9887],"upperChest":[0.1442,0.0122,-0.0401,0.9887],"neck":[-0.3906,0.0343,-0.0509,0.9185],"head":[-0.3225,0.0283,-0.042,0.9452],"leftShoulder":[0,0,0,1],"leftUpperArm":[-0.5551,-0.1474,0.428,0.6978],"leftLowerArm":[0,-0.7246,0,0.6892],"leftHand":[-0.2191,0.5609,0.0974,0.7924],"leftUpperLeg":[-0.6507,-0.0267,0.1552,0.7429],"leftLowerLeg":[0.2801,0,0,0.96],"leftFoot":[0.0571,0.3177,-0.1399,0.9361],"leftToes":[0,0,0,1],"rightShoulder":[0,0,0,1],"rightUpperArm":[0.4505,-0.1812,0.5559,0.6747],"rightLowerArm":[0,0.8388,0,0.5445],"rightHand":[-0.0853,-0.2941,0.2967,-0.9046],"rightUpperLeg":[-0.5927,0.0444,-0.1513,0.7898],"rightLowerLeg":[0.3708,0,0,0.9287],"rightFoot":[-0.1272,-0.2023,0.1715,0.9558],"rightToes":[0,0,0,1]}};

export class Rig {
  constructor(a) {
    this.a = a; this.vrm = a.vrm; this.V = a.camera.position.constructor; this.Q = a.camera.quaternion.constructor;
    this.flip = a.S === -1; this.H = a.hipsWorldH; this.n = {};
    for (const b of BONES) this.n[b] = a.vrm.humanoid.getNormalizedBoneNode(b);
    this.chestB = ['upperChest', 'chest', 'spine'].find(b => this.n[b]);
    this.base = a.vrm.scene.getWorldQuaternion(new this.Q());
    this.floor = a.vrm.scene.getWorldPosition(new this.V()).y;
  }
  sync() { this.vrm.scene.updateMatrixWorld(true); }
  pos(b) { return this.n[b].getWorldPosition(new this.V()); }
  rot(b) { return this.n[b].getWorldQuaternion(new this.Q()); }
  setRot(b, w) { const p = this.n[b].parent.getWorldQuaternion(new this.Q()); this.n[b].quaternion.copy(p.invert().multiply(w)).normalize(); this.n[b].updateWorldMatrix(false, true); }
  turn(b, q) { this.setRot(b, q.clone().multiply(this.rot(b))); }          // turn a bone (and all it carries) in the world
  read() {
    const q = {}, f = this.flip, h = this.n.hips.position;
    for (const b of BONES) { const n = this.n[b]?.quaternion; q[b] = n ? [f ? -n.x : n.x, n.y, f ? -n.z : n.z, n.w].map(r4) : [0, 0, 0, 1]; }
    return { p: [f ? -h.x : h.x, h.y, f ? -h.z : h.z].map(x => r4(x / this.H)), q };
  }
  write(p) {
    const f = this.flip;
    for (const b of BONES) this.n[b]?.quaternion.set(f ? -p.q[b][0] : p.q[b][0], p.q[b][1], f ? -p.q[b][2] : p.q[b][2], p.q[b][3]).normalize();
    this.n.hips.position.set((f ? -1 : 1) * p.p[0] * this.H, p.p[1] * this.H, (f ? -1 : 1) * p.p[2] * this.H); this.sync();
  }
  handle(b) {   // where its dot sits
    if (b === 'chest') return this.n.neck ? this.pos('neck') : this.pos(this.chestB);
    if (b === 'head') return new this.V(0, 0.085 * this.H, 0).applyQuaternion(this.rot('head')).add(this.pos('head'));
    return this.pos(b);
  }
  between(a, b) { return new this.Q().setFromUnitVectors(a.clone().normalize(), b.clone().normalize()); }
  part(q, k) { return new this.Q().slerp(q, k); }
  // Two-bone reach: bend the middle joint until the end is as far away as the target, then swing the limb onto it.
  reach(up, low, end, target, keep) {
    const held = keep || null, A = this.pos(up), B = this.pos(low), C = this.pos(end);
    const l1 = A.distanceTo(B), l2 = B.distanceTo(C), d = clamp(A.distanceTo(target), Math.abs(l1 - l2) + 0.03 * (l1 + l2), (l1 + l2) * 0.9995);
    const u = A.clone().sub(B).normalize(), v = C.clone().sub(B).normalize(), now = Math.acos(clamp(u.dot(v), -1, 1));
    const want = Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
    let axis = u.clone().cross(v);
    if (Math.PI - now < 0.17 || axis.lengthSq() < 1e-6) {   // (nearly) straight: bend the way a real elbow or knee does
      const leg = low.endsWith('Leg'), h = leg ? new this.V(-1, 0, 0) : new this.V(0, low.startsWith('left') ? 1 : -1, 0);
      axis = h.applyQuaternion(this.rot(up).multiply(this.base.clone().invert()));
    }
    this.turn(low, new this.Q().setFromAxisAngle(axis.normalize(), want - now));
    const from = this.pos(end).sub(A), to = target.clone().sub(A);
    if (from.lengthSq() > 1e-8 && to.lengthSq() > 1e-8) this.turn(up, this.between(from, to));
    if (held) this.setRot(end, held);
  }
  limb(b) { const s = b.startsWith('left') ? 'left' : 'right', leg = /Leg|Foot/.test(b); return leg ? [s + 'UpperLeg', s + 'LowerLeg', s + 'Foot'] : [s + 'UpperArm', s + 'LowerArm', s + 'Hand']; }
  feet() { return SIDES.map(s => ({ s, p: this.pos(s + 'Foot'), q: this.rot(s + 'Foot') })); }
  plant(feet) { for (const f of feet) this.reach(f.s + 'UpperLeg', f.s + 'LowerLeg', f.s + 'Foot', f.p, f.q); }
  spineParts() { return ['spine', 'chest', 'upperChest'].filter(b => this.n[b]); }
  move(b, t, g) {
    if (b === 'hips') {
      const h = this.n.hips, w = t.clone(); w.y = Math.max(w.y, this.floor + 0.09 * this.H);
      const put = () => { h.position.copy(h.parent.worldToLocal(w.clone())); h.updateWorldMatrix(false, true); }; put();
      if (g.feet) {
        for (let i = 0; i < 6; i++) for (const f of g.feet) {   // never farther than her legs are long
          const A = this.pos(f.s + 'UpperLeg'), K = this.pos(f.s + 'LowerLeg'), F = this.pos(f.s + 'Foot'), max = (A.distanceTo(K) + K.distanceTo(F)) * 0.999, d = A.distanceTo(f.p);
          if (d > max) { w.add(f.p.clone().sub(A).multiplyScalar((d - max) / d)); put(); }
        }
        this.plant(g.feet);
      }
    } else if (b === 'chest' || b === 'head') {
      const parts = b === 'chest' ? this.spineParts() : ['neck', 'head'].filter(x => this.n[x]);
      for (let i = 0; i < 4; i++) for (const x of parts) {   // share the bend over the whole back
        const A = this.pos(x), from = this.handle(b).sub(A), to = t.clone().sub(A);
        if (from.lengthSq() > 1e-6 && to.lengthSq() > 1e-6) this.turn(x, this.part(this.between(from, to), 0.35));
      }
    } else if (/Hand|Foot/.test(b)) {
      const [u, l, e] = this.limb(b), w = t.clone();
      if (/Foot/.test(b)) w.y = Math.max(w.y, this.floor + g.ankle); else w.y = Math.max(w.y, this.floor + 0.02);
      this.reach(u, l, e, w, /Foot/.test(b) ? g.rot : null);
    } else {   // elbow or knee: swing the upper part
      const [u] = this.limb(b), A = this.pos(u), from = this.pos(b).sub(A), to = t.clone().sub(A);
      if (to.lengthSq() > 1e-6) this.turn(u, this.between(from, to));
    }
  }
  rotate(b, dx, dy, cam) {
    const up = new this.V(0, 1, 0), right = new this.V(1, 0, 0).applyQuaternion(cam.quaternion), ax = (v, r) => new this.Q().setFromAxisAngle(v, r);
    if (/LowerArm|LowerLeg/.test(b)) {   // elbow or knee: swing it around the line from shoulder to hand (hip to foot)
      const [u, , e] = this.limb(b), A = this.pos(u), line = this.pos(e).sub(A); if (line.lengthSq() < 1e-6) return;
      const held = this.rot(e); this.turn(u, ax(line.normalize(), dx - dy)); this.setRot(e, held); return;
    }
    const q = ax(up, dx).multiply(ax(right, dy));
    if (b === 'chest') { const p = this.spineParts(); for (const x of p) this.turn(x, this.part(q, 1 / p.length)); }
    else if (b === 'head') { if (this.n.neck) this.turn('neck', this.part(q, 0.4)); this.turn('head', this.part(q, this.n.neck ? 0.6 : 1)); }
    else this.turn(b, q);
  }
  ground(land) {   // nothing sinks into the floor (land: also bring her down onto it)
    let low = Infinity; for (const s of SIDES) { low = Math.min(low, this.pos(s + 'Foot').y - this.ankle, this.pos(s + 'LowerLeg').y - 0.04 * this.H, this.pos(s + 'Hand').y - 0.01); if (this.n[s + 'Toes']) low = Math.min(low, this.pos(s + 'Toes').y - this.toe); }
    low = Math.min(low, this.pos('hips').y - 0.08 * this.H) - this.floor;
    if (low < 0 || land) { this.n.hips.position.y -= low; this.sync(); }
  }
  // Feet that carry her lie flat; lifted ones keep their tilt. Then everything comes down onto the floor.
  stand() {
    this.ground(true);
    for (let i = 0; i < 2; i++) {
      for (const s of SIDES) {
        const b = s + 'Foot', C = this.rot(b).multiply(this.base.clone().invert()), f = new this.V(0, 0, 1).applyQuaternion(C), up = new this.V(0, 1, 0).applyQuaternion(C);
        if (this.pos(b).y - this.floor > this.ankle + 0.13 * this.H || up.y < 0.75 || Math.hypot(f.x, f.z) < 0.5) continue;
        this.setRot(b, new this.Q().setFromAxisAngle(new this.V(0, 1, 0), Math.atan2(f.x, f.z)).multiply(this.base)); if (this.n[s + 'Toes']) this.n[s + 'Toes'].quaternion.identity();
      }
      this.ground(true);
    }
  }
  // V6.20.0 Look at me: neck and head turn towards the camera, as far as a neck goes. Undone after the picture (straight()).
  lookTo(at) {
    const D = b => this.rot(b).multiply(this.base.clone().invert()), C = D(this.chestB), eye = this.handle('head'), w = at.clone().sub(eye).applyQuaternion(C.clone().invert());
    const yaw = Math.atan2(w.x, w.z), pitch = Math.atan2(w.y, Math.hypot(w.x, w.z)), k = clamp((2.6 - Math.abs(yaw)) / 0.9, 0, 1), y = clamp(yaw, -1, 1) * 0.85 * k, p = clamp(pitch, -0.6, 0.6) * 0.75;
    const to = new this.V(Math.sin(y) * Math.cos(p), Math.sin(p), Math.cos(y) * Math.cos(p)).applyQuaternion(C), ahead = () => new this.V(0, 0, 1).applyQuaternion(D('head'));
    this.kept = ['neck', 'head'].filter(b => this.n[b]).map(b => [this.n[b], this.n[b].quaternion.clone()]);
    if (this.n.neck) this.turn('neck', this.part(this.between(ahead(), to), 0.4)); this.turn('head', this.between(ahead(), to));
  }
  straight() { for (const [n, q] of this.kept || []) n.quaternion.copy(q); this.kept = null; }
  measure() { this.write(TPOSE); this.ankle = this.pos('leftFoot').y - this.floor; this.toe = this.n.leftToes ? this.pos('leftToes').y - this.floor : 0; }
  // A frame of one of the engine's clips, as a pose
  sample(clip, t) {
    const by = {}; for (const b of BONES) if (this.n[b]) by[this.n[b].name] = b;
    const p = structuredClone(TPOSE), f = this.flip;
    for (const tr of clip.tracks) {
      const [, name, kind] = tr.name.match(/^(.*)\.(quaternion|position)$/) || [], b = by[name]; if (!b) continue;
      const n = kind === 'position' ? 3 : 4; let i = 0; while (i < tr.times.length - 1 && tr.times[i + 1] <= t) i++;
      const v = Array.from(tr.values.slice(i * n, i * n + n));
      if (n === 4) p.q[b] = [f ? -v[0] : v[0], v[1], f ? -v[2] : v[2], v[3]]; else p.p = [0, v[1] / this.H, 0];
    }
    return p;
  }
}

// V6.21.0 Faces for My poses. The key is a mood of performance.js; phase: which moment of it; values: on top of it.
export const FACES = [['😊', 'Smile', { key: 'happy' }], ['😂', 'Laugh', { key: 'laugh', phase: .36 }], ['🥰', 'Love', { key: 'love' }], ['😌', 'Relaxed', { key: 'relaxed' }], ['😏', 'Cool', { key: 'cool', values: { relaxed: .4, happy: .04, smile: .34, narrow: .4, blink: .16, down: .14, dimple: .3 } }],
  ['☺️', 'Shy', { key: 'shy' }], ['🤩', 'Excited', { key: 'excited', values: { happy: .5, surprised: .3, smile: .8, wide: .5, outer: .6, cheek: .4, aa: .34, dimple: .3 } }], ['😮', 'Surprised', { key: 'surprised', phase: .35 }], ['🤨', 'Really?', { key: 'really', values: { angry: .4, outer: .5, narrow: .35, press: .3, blink: .12 } }],
  ['😗', 'Pout', { key: 'pout', values: { sad: .22, ou: .42, inner: .4, down: .12, chin: .2 } }], ['😠', 'Angry', { key: 'angry' }], ['😢', 'Sad', { key: 'sad' }], ['🥱', 'Tired', { key: 'tired' }], ['😐', 'Neutral', { key: 'neutral' }]];
const VISEMES = ['aa', 'ih', 'ou', 'ee', 'oh'];

const I = d => `<svg viewBox="0 0 24 24">${d}</svg>`;   // icons: Lucide (ISC)
const UNDO = I('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'), FLIP = I('<path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3"/><path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"/><path d="M12 20v2M12 14v2M12 8v2M12 2v2"/>'),
  EYE = I('<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>'), FEET = I('<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>');
const PIC = I('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>');
const CSS = `
body.pe-on> :not(#stage,#pe,#peg){visibility:hidden!important;pointer-events:none!important}
#peg{position:fixed;inset:0;width:100%;height:100%;background:#26282d}
body.pe-on #stage{pointer-events:none;z-index:1}
#pe{position:fixed;inset:0;z-index:99999;color:#fff;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;--on:#ffb454}
#pe canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#pe .petop{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:calc(var(--st) + 8px) 12px 8px;pointer-events:none}
#pe .petop b{font-size:16px;font-weight:600}
#pe button{pointer-events:auto;touch-action:manipulation;color:#fff}
#pe .t{min-height:44px;min-width:70px;font-size:15px;font-weight:600;text-align:left}
#pe .t:last-child{display:grid;place-items:center end}
#pe .t:disabled{opacity:.35}
#pe svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#pe .hint{position:absolute;left:0;right:0;top:calc(var(--st) + 56px);text-align:center;padding:0 20px;font-size:13px;color:rgba(255,255,255,.75);pointer-events:none}
#pe .dock{position:absolute;left:0;right:0;bottom:0;display:grid;gap:10px;max-width:480px;margin:0 auto;padding:12px 12px calc(12px + var(--sb));background:#1b1c20;border-radius:20px 20px 0 0}
#pe .tools{display:flex;gap:8px}
#pe .sg{flex:1.3;display:grid;grid-template-columns:1fr 1fr;padding:3px;border-radius:13px;background:#33353b}
#pe .sg button{min-height:42px;border-radius:10px;font-size:15px;font-weight:500}
#pe .sg button[aria-pressed=true]{background:#fff;color:#111;font-weight:600}
#pe .i{flex:none;min-width:58px;min-height:48px;padding:5px 6px 4px;border-radius:13px;background:#33353b;display:grid;justify-items:center;gap:1px;font-size:11px}
#pe .i svg{width:20px;height:20px}
#pe .i[aria-pressed=true]{background:var(--on);color:#1c1305}
#pe .from{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -12px;padding:0 12px;align-items:center}
#pe .from button{flex:none;min-height:42px;padding:0 13px;border-radius:13px;background:#33353b;font-size:14px;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#pe .from button[aria-pressed=true]{background:var(--on);color:#1c1305}
#pe .from .pic{display:flex;align-items:center;gap:7px;background:#fff;color:#111;font-weight:600}#pe .from .pic svg{width:18px;height:18px}
#pe .ref{position:absolute;left:12px;top:calc(var(--st) + 88px);width:92px;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,.4);padding:0}#pe .ref[hidden]{display:none}#pe .ref.big{width:min(62vw,300px)}#pe .ref img{display:block;width:100%;max-height:52dvh;object-fit:contain;background:#111}
#pe .wait{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:12px;background:rgba(27,28,32,.72);font-size:15px;font-weight:500}#pe .wait[hidden]{display:none}
#pe .wait i{width:30px;height:30px;border-radius:50%;border:3px solid rgba(255,255,255,.25);border-top-color:#fff;animation:pespin .9s linear infinite}@keyframes pespin{to{transform:rotate(1turn)}}
#pe .scrub{display:flex;align-items:center;gap:10px;font-size:13px;color:rgba(255,255,255,.75)}#pe .scrub[hidden]{display:none}#pe .scrub input{flex:1;accent-color:var(--on);touch-action:none}
#pe .look{position:absolute;right:12px;top:-56px;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 15px;border-radius:22px;background:#33353b;font-size:14px;font-weight:600}#pe .look[aria-pressed=true]{background:var(--on);color:#1c1305}
#pe .go{min-height:50px;border-radius:15px;background:#fff;color:#111;font-size:16px;font-weight:600}`;

let ed = null;   // the open editor
// opts.keep (My poses): also keeps the camera's angle (view, look: does she look at the camera), and the small picture is taken from there.
// opts: { title, save, pose, first, motions: [{label, clip: async () => AnimationClip}] } -> { pose, thumb } or null when cancelled
export function editPose(opts) {
  const a = window.__av; if (ed || !a?.vrm || !a.hipsWorldH) return Promise.resolve(null);
  return new Promise(done => {
    if (!document.getElementById('pecss')) document.head.insertAdjacentHTML('beforeend', `<style id="pecss">${CSS}</style>`);
    const cam = a.camera, rig = new Rig(a), before = rig.read(), V = rig.V;
    const grid = document.createElement('canvas'); grid.id = 'peg'; document.querySelector('#stage').before(grid);
    const root = document.createElement('div'); root.id = 'pe'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', opts.title);
    root.innerHTML = `<canvas></canvas><div class="petop"><button type="button" class="t cancel">Cancel</button><b></b><button type="button" class="t undo" aria-label="Undo">${UNDO}</button></div><div class="hint" role="status"></div><button type="button" class="ref" hidden aria-label="Your picture. Tap to resize"><img alt=""></button><input type="file" accept="image/*" hidden>
<div class="dock">${opts.keep ? `<div class="from faces" role="group" aria-label="Her face">${FACES.map(([e, n, f]) => `<button type="button" data-f="${f.key}"><span aria-hidden="true">${e}</span> ${n}</button>`).join('')}</div>` : ''}<div class="from start" role="group" aria-label="Start from"></div><label class="scrub" hidden><span>Moment</span><input type="range" min="0" max="1" step="any" value="0"></label>
<div class="tools"><div class="sg" role="group" aria-label="What dragging does"><button type="button" data-m="move">Move</button><button type="button" data-m="turn">Turn</button></div>
<button type="button" class="i feet">${FEET}<span>Lock feet</span></button><button type="button" class="i flip">${FLIP}<span>Mirror</span></button><button type="button" class="i view">${EYE}<span>Front</span></button></div>
${opts.keep ? `<button type="button" class="look">${EYE}Look at me</button>` : ''}<button type="button" class="go"></button></div><div class="wait" hidden><i></i><span>Reading the pose</span></div>`;
    document.body.append(root); document.body.classList.add('pe-on');
    const $ = s => root.querySelector(s), cv = $('canvas'), g = cv.getContext('2d'), gg = grid.getContext('2d');
    $('b').textContent = opts.title; $('.go').textContent = opts.save;
    const HINT = 'Drag a dot. Drag the background to look around.';
    let cue = !!opts.cue, mode = 'move', lock = true, sel = null, undo = [], tween = null, view = 0, hintT = 0, W = 0, HH = 0, closed = false;
    const hint = (t, ms) => { clearTimeout(hintT); $('.hint').textContent = t; if (ms) hintT = setTimeout(() => $('.hint').textContent = HINT, ms); };
    const hidden = a.scene.children.filter(c => c !== rig.vrm.scene && !c.isLight && !c.isCamera && c.visible); for (const c of hidden) c.visible = false;
    const saved = { zoom: cam.zoom, gaze: a.gaze?.position.clone() };
    const orbit = { yaw: 0.35, pitch: 0.12, dist: 1, look: new V(0, rig.floor + rig.H * 0.92, 0) };
    const fit = () => { const f = cam.fov * Math.PI / 360, half = rig.H * 1.18; return Math.max(half / 0.74, rig.H * 0.8 / cam.aspect) / Math.tan(f); };
    orbit.dist = fit();

    let look = !!opts.keep && opts.look !== false, face = FACES.find(f => f[2].key === (opts.face || 'happy')) || FACES[0], bare = false;   // bare: no dots in front of her face while choosing one
    const showFace = () => { for (const b of root.querySelectorAll('.faces button')) b.setAttribute('aria-pressed', String(b.dataset.f === face[2].key)); };
    for (const b of root.querySelectorAll('.faces button')) b.onclick = () => { face = FACES.find(f => f[2].key === b.dataset.f); showFace(); bare = true; hint('Touch her to see the dots again.', 3500); };
    if (opts.keep) { showFace(); requestAnimationFrame(() => root.querySelector('.faces [aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' })); }
    if (opts.view) { const v = opts.view; Object.assign(orbit, { yaw: v.yaw, pitch: v.pitch, dist: v.dist * rig.H, look: new V(v.at[0] * rig.H, rig.floor + v.at[1] * rig.H, v.at[2] * rig.H) }); }
    if (opts.keep) $('.look').onclick = () => { look = !look; ui(); hint(look ? 'She looks into the camera, wherever you move it.' : 'Now you decide where she looks: drag her head.', 4000); };

    // ---- pose changes
    const snap = () => { undo.push(rig.read()); if (undo.length > 60) undo.shift(); ui(); };
    const go = (p, quick) => { if (quick) { rig.write(p); tween = null; } else tween = { a: rig.read(), b: p, t: 0 }; };
    const settle = () => { if (tween) { rig.write(tween.b); tween = null; } };
    function mix(A, B, k) {
      const q = {}, x = new rig.Q(), y = new rig.Q();
      for (const b of BONES) q[b] = x.fromArray(A.q[b]).slerp(y.fromArray(B.q[b]), k).toArray();
      return { p: A.p.map((v, i) => v + (B.p[i] - v) * k), q };
    }
    const standing = () => { const c = a.clips?.[a.idleClip]; return c ? rig.sample(c, 0) : TPOSE; };
    rig.measure();
    rig.write(opts.pose || opts.first || standing());
    const froms = [['Standing', standing], ['Medium hit', () => MEDIUM_HIT, true], ['T-pose', () => TPOSE], ...(opts.first ? [['First position', () => opts.first]] : [])];
    let clip = null, scrubbed = false;
    // ---- a pose from a picture
    { const b = document.createElement('button'); b.type = 'button'; b.className = 'pic'; b.innerHTML = PIC + 'From picture'; b.onclick = () => $('input[type=file]').click(); $('.start').append(b); }
    let img = null;
    $('.ref').onclick = e => {   // small: open it. Big: tap the person you want.
      const big = $('.ref').classList.toggle('big'); if (big) return hint('Wrong person? Tap the right one.', 6000);
      if (refAt) read({ x: clamp(refAt.x / (img.width * refAt.k), 0, 1) });
    };
    let refAt = null; $('.ref').onpointerdown = e => { const b = $('.ref img').getBoundingClientRect(), k = Math.min(b.width / img.width, b.height / img.height); refAt = { k, x: e.clientX - b.left - (b.width - img.width * k) / 2 }; };
    $('input[type=file]').onchange = async e => {
      const file = e.target.files[0]; e.target.value = ''; if (!file) return; $('.wait').hidden = false;
      try { img = await (await import('./picture-pose.js?v=6660')).photo(file); } catch { $('.wait').hidden = true; return hint('That picture could not be opened.', 7000); }
      $('.ref img').src = img.toDataURL('image/jpeg', 0.8); $('.ref').hidden = false; $('.ref').classList.remove('big'); read();
    };
    async function read(at) {
      $('.wait').hidden = false; $('.hint').textContent = '';
      let msg = 'Could not read the pose. Try again.';
      try {
        const m = await import('./picture-pose.js?v=6660'); await new Promise(r => setTimeout(r, 60));   // let the spinner show
        const got = await m.detect(img, at); if (closed) return;
        if (!got) { msg = 'No person found. Try a picture with the whole body.'; throw 0; }
        const { pose, missing } = m.poseFrom(got.world, got.flat);
        settle(); snap(); const from = rig.read(); rig.write(pose); rig.stand(); const to = rig.read(); rig.write(from); go(to);
        clip = null; $('.scrub').hidden = true; mark($('.pic'));
        orbit.to = { yaw: 0, pitch: 0.03, dist: fit(), look: new V(0, rig.floor + rig.H * 0.92, 0) };   // seen from the camera's side, like the picture
        hint(missing.length ? 'Hidden, so guessed: ' + missing.join(', ') + '.' : 'Fix anything that is off by dragging the dots.', 8000);
      } catch { hint(msg, 7000); }
      if (!closed) $('.wait').hidden = true;
    }
    const mark = el => { for (const b of $('.start').children) b.setAttribute('aria-pressed', String(b === el)); };
    const chip = (label, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = () => fn(b); $('.start').append(b); };
    for (const [label, p, stick] of froms) chip(label, b => { settle(); snap(); clip = null; cue = !!stick || (label === 'First position' && !!opts.cueFirst); if (stick) hint('The stick follows her two hands.', 5000); $('.scrub').hidden = true; mark(b); go(structuredClone(p())); });
    for (const m of opts.motions || []) chip(m.label, async b => {
      let c; try { c = await m.clip(); } catch { } if (!c || closed) return hint('That motion could not be opened.', 2500);
      settle(); snap(); clip = c; cue = false; mark(b); $('.scrub').hidden = false; const k = m.at ?? 0.4, at = c.duration * k; $('.scrub input').value = k; go(rig.sample(c, at)); hint('Slide to the moment you want.', 4000);
    });
    $('.scrub input').oninput = e => { if (clip) { if (!scrubbed) { settle(); scrubbed = true; snap(); } go(rig.sample(clip, clip.duration * e.target.value), true); } };
    $('.scrub input').onchange = () => scrubbed = false;
    mark(null);

    function ui() {
      for (const b of root.querySelectorAll('.sg button')) b.setAttribute('aria-pressed', String(b.dataset.m === mode));
      $('.feet').setAttribute('aria-pressed', String(lock)); $('.undo').disabled = !undo.length; $('.look')?.setAttribute('aria-pressed', String(look));
    }
    for (const b of root.querySelectorAll('.sg button')) b.onclick = () => { mode = b.dataset.m; ui(); hint(mode === 'turn' ? 'Drag a dot to turn that part. Hips turn all of her.' : HINT, mode === 'turn' ? 4000 : 0); };
    $('.feet').onclick = () => { lock = !lock; ui(); hint(lock ? 'Feet stay in place when you move the hips.' : 'Moving the hips now carries the legs.', 3000); };
    $('.flip').onclick = () => { settle(); snap(); go(mirrored(rig.read())); };
    $('.undo').onclick = () => { tween = null; const p = undo.pop(); if (p) go(p); ui(); };
    const VIEWS = [['Front', 0], ['Side', Math.PI / 2], ['Back', Math.PI], ['Other side', -Math.PI / 2]];
    $('.view').onclick = () => { const v = VIEWS[view++ % 4]; orbit.to = { yaw: v[1], pitch: 0.08, dist: fit(), look: new V(0, rig.floor + rig.H * 0.92, 0) }; $('.view span').textContent = VIEWS[view % 4][0]; };
    ui(); hint(HINT);

    // ---- fingers
    const pts = new Map(); let drag = null, two = null;
    const px = v => { const p = v.clone().project(cam); return { x: (p.x + 1) / 2 * W, y: (1 - p.y) / 2 * HH, z: p.z }; };
    function onPlane(x, y, at) {   // the point under the finger, as deep as the dot it holds
      const n = new V(0, 0, -1).applyQuaternion(cam.quaternion), o = cam.position, r = new V(x / W * 2 - 1, 1 - y / HH * 2, 0.5).unproject(cam).sub(o).normalize();
      return o.clone().add(r.multiplyScalar(at.clone().sub(o).dot(n) / r.dot(n)));
    }
    function pick(x, y) {   // the closest dot within a fingertip; of two on top of each other, the nearer one
      let best = null, bd = 34;
      for (const [b] of HANDLES) { const p = px(rig.handle(b)), d = Math.hypot(p.x - x, p.y - y) + (p.z > 0 ? 0 : 0); const s = d + p.z * 4; if (d < 34 && s < bd + 4) { bd = s; best = b; } }
      return best;
    }
    const wide = () => { const [p, q] = [...pts.values()]; return { d: Math.max(20, Math.hypot(p.x - q.x, p.y - q.y)), x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; };
    cv.onpointerdown = e => {
      e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch { } settle(); bare = false; orbit.to = null; $('.ref').classList.remove('big');
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { if (drag?.b && !drag.moved && drag.snapped) { undo.pop(); ui(); } drag = null; two = wide(); hint(HINT); return; }
      if (pts.size > 2) return;
      const b = pick(e.clientX, e.clientY); drag = { b, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false };
      if (b) {
        if (b === 'head' && look) { rig.lookTo(cam.position); rig.kept = null; look = false; ui(); }   // from where she looks now
        sel = b; const at = rig.handle(b); hint(HANDLES.find(h => h[0] === b)[1]);
        Object.assign(drag, { at, off: at.clone().sub(onPlane(e.clientX, e.clientY, at)), g: { feet: lock ? rig.feet() : null, ankle: rig.ankle, rot: /Foot|Hand/.test(b) ? rig.rot(b) : null } });
      }
    };
    cv.onpointermove = e => {
      const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (pts.size === 2 && two) {   // pinch = zoom, both fingers together = slide the view
        const w = wide(), s = 2 * orbit.dist * Math.tan(cam.fov * Math.PI / 360) / HH;
        orbit.dist = clamp(orbit.dist * two.d / w.d, 0.35, 9);
        orbit.look.add(new V(-(w.x - two.x) * s, (w.y - two.y) * s, 0).applyQuaternion(cam.quaternion)); two = w; return;
      }
      if (!drag || pts.size > 1) return;
      if (!drag.moved) { if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 5) return; drag.moved = true; if (drag.b) { drag.snapped = true; snap(); mark(null); $('.scrub').hidden = true; clip = null; } }
      if (!drag.b) { orbit.yaw -= dx * 0.009; orbit.pitch = clamp(orbit.pitch + dy * 0.007, -1.45, 1.45); return; }
      if (mode === 'move') { rig.move(drag.b, onPlane(e.clientX, e.clientY, drag.at).add(drag.off), drag.g); }
      else rig.rotate(drag.b, dx * 0.011, dy * 0.011, cam);
      const h = rig.n.hips.position, lim = 1.2 * rig.H; h.x = clamp(h.x, -lim, lim); h.z = clamp(h.z, -lim, lim);
    };
    const up = e => { if (!pts.delete(e.pointerId)) return; two = null; if (drag?.b) hint(HINT); drag = null; };
    cv.onpointerup = up; cv.onpointercancel = up;
    cv.onwheel = e => { e.preventDefault(); orbit.dist = clamp(orbit.dist * Math.exp(e.deltaY * 0.001), 0.35, 9); };
    const noZoom = e => e.preventDefault(); document.addEventListener('gesturestart', noZoom);
    const key = e => { if (e.key === 'Escape') close(null); }; document.addEventListener('keydown', key);

    // ---- drawing
    function size() {
      const w = innerWidth, h = innerHeight, r = Math.min(3, devicePixelRatio || 1);
      if (w === W && h === HH && cv.width === Math.round(w * r)) return; W = w; HH = h;
      for (const c of [cv, grid]) { c.width = Math.round(w * r); c.height = Math.round(h * r); } g.setTransform(r, 0, 0, r, 0, 0); gg.setTransform(r, 0, 0, r, 0, 0);
    }
    function floorGrid() {
      gg.clearRect(0, 0, W, HH); const n = 6, st = 0.5; gg.lineWidth = 1;
      const v = new V(), M = cam.matrixWorldInverse, seg = (x1, z1, x2, z2, c) => {   // cut off what is behind the camera
        const p = new V(x1, rig.floor, z1).applyMatrix4(M), q = new V(x2, rig.floor, z2).applyMatrix4(M), near = -0.05;
        if (p.z > near && q.z > near) return; if (p.z > near) p.lerp(q, (p.z - near) / (p.z - q.z)); else if (q.z > near) q.lerp(p, (q.z - near) / (q.z - p.z));
        gg.strokeStyle = c; gg.beginPath(); for (const [i, o] of [p, q].entries()) { v.copy(o).applyMatrix4(cam.projectionMatrix); gg[i ? 'lineTo' : 'moveTo']((v.x + 1) / 2 * W, (1 - v.y) / 2 * HH); } gg.stroke();
      };
      for (let i = -n; i <= n; i++) { seg(i * st, -n * st, i * st, n * st, i ? '#3b3e45' : '#4d7fc4'); seg(-n * st, i * st, n * st, i * st, i ? '#3b3e45' : '#c45a5a'); }
    }
    function skeleton() {
      g.clearRect(0, 0, W, HH); g.lineCap = g.lineJoin = 'round';
      for (const L of LINES) {
        const P = L.map(b => b === 'chest*' ? rig.chestB : b).filter(b => rig.n[b]).map(b => px(rig.pos(b))); if (L === SPINE) P.push(px(rig.handle('head')));
        for (const [w, c] of [[5, 'rgba(0,0,0,.45)'], [2, 'rgba(255,255,255,.9)']]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p.x, p.y)); g.stroke(); }
      }
      if (cue) {   // the pool cue: it lies in both hands, so moving a hand moves the stick
        const A = rig.pos('rightHand'), B = rig.pos('leftHand'), palm = (s, k) => new V(s === 'left' ? 1 : -1, 0, 0).applyQuaternion(rig.rot(s + 'Hand').multiply(rig.base.clone().invert())).multiplyScalar(k);
        A.add(palm('right', .07)); B.add(palm('left', .05)); B.y += .035; const d = B.clone().sub(A).normalize(), tip = B.clone().addScaledVector(d, .24), end = tip.clone().addScaledVector(d, -1.45), wrap = tip.clone().addScaledVector(d, -1.0), ball = tip.clone().addScaledVector(d, .045);
        const line = (a, b, w, c) => { const p = px(a), q = px(b); g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); };
        line(tip, end, 7, 'rgba(0,0,0,.5)'); line(tip, wrap, 4, '#ecd3a0'); line(wrap, end, 5, '#8d2338');
        const c = px(ball), o = px(ball.clone().add(new V(0, .0286, 0).applyQuaternion(cam.quaternion))); g.beginPath(); g.arc(c.x, c.y, Math.max(2, Math.hypot(o.x - c.x, o.y - c.y)), 0, 7); g.fillStyle = '#f6f3ea'; g.fill();
      }
      for (const [b] of HANDLES) {
        const p = px(rig.handle(b)), on = sel === b, held = on && drag?.b === b, mid = /LowerArm|LowerLeg/.test(b), r = (mid ? 7 : 10) + (on ? 2 : 0);
        if (held) { g.beginPath(); g.arc(p.x, p.y, 38, 0, 7); g.lineWidth = 2; g.strokeStyle = '#ffb454'; g.stroke(); }   // stays visible around the finger
        g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fillStyle = on ? '#ffb454' : b.startsWith('left') ? '#6db3ff' : b.startsWith('right') ? '#ff8a8a' : '#fff'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(0,0,0,.55)'; g.stroke();
      }
    }
    function place(o) {
      cam.position.set(Math.sin(o.yaw) * Math.cos(o.pitch), Math.sin(o.pitch), Math.cos(o.yaw) * Math.cos(o.pitch)).multiplyScalar(o.dist).add(o.look);
      cam.zoom = 1; cam.lookAt(o.look); const el = a.renderer.domElement, w = el.clientWidth || W, h = el.clientHeight || HH; cam.setViewOffset(w, h, 0, h * 0.095, w, h); cam.updateMatrixWorld(true);
    }
    function draw(dt) {
      if (opts.keep) {
        const eye = rig.handle('head'); if (look) rig.lookTo(cam.position);
        a.gaze.position.copy(look ? cam.position : eye.add(new V(0, 0, 3).applyQuaternion(rig.rot('head').multiply(rig.base.clone().invert())))); a.gaze.updateMatrixWorld();
      }
      rig.vrm.humanoid.update(); if (opts.keep) try { acting.hold(a, face[2], VISEMES); } catch (e) { if (!draw.said) console.warn('face', draw.said = e); }
      a._helpers?.(rig.vrm); rig.sync();
      if (opts.keep) try { rig.vrm.lookAt?.update(dt); rig.vrm.expressionManager?.update(); } catch { }
      if (dt) try { window.__softJig?.step?.(rig.vrm, Math.min(dt, 1 / 30)); } catch { }   // V6.66.0: her weight follows the pose you make
      const m = rig.vrm.springBoneManager; if (m && dt) try { m.update(Math.min(dt, 1 / 30)); } catch { }
      if (opts.keep) acting.draw(a, () => a.renderer.render(a.scene, cam)); else a.renderer.render(a.scene, cam);
    }
    function frame(av) {
      const dt = Math.min(av.clock.getDelta(), 0.05); if (av.vrm !== rig.vrm) return close(null);
      if (tween) { tween.t = Math.min(1, tween.t + dt / 0.35); const k = tween.t * tween.t * (3 - 2 * tween.t); rig.write(mix(tween.a, tween.b, k)); if (tween.t >= 1) settle(); }
      if (orbit.to) {
        const k = 1 - Math.exp(-dt * 9), o = orbit.to, d = Math.atan2(Math.sin(o.yaw - orbit.yaw), Math.cos(o.yaw - orbit.yaw));
        orbit.yaw += d * k; orbit.pitch += (o.pitch - orbit.pitch) * k; orbit.dist += (o.dist - orbit.dist) * k; orbit.look.lerp(o.look, k); if (Math.abs(d) < 1e-3) orbit.to = null;
      }
      size(); place(orbit); draw(dt); floorGrid(); if (bare) g.clearRect(0, 0, W, HH); else skeleton(); rig.straight();
    }
    function thumb() {   // a small picture of the pose for its tile
      if (opts.keep) {   // exactly what is seen above the buttons
        place(orbit); draw(0); rig.straight(); const s = a.renderer.domElement, c = document.createElement('canvas'); c.width = 270; c.height = 330; const x = c.getContext('2d'); x.fillStyle = '#33353b'; x.fillRect(0, 0, 270, 330);
        const h = s.height * $('.dock').getBoundingClientRect().top / HH, w = Math.min(s.width, h * 270 / 330), hh = w * 330 / 270; x.drawImage(s, (s.width - w) / 2, (h - hh) / 2, w, hh, 0, 0, 270, 330);
        try { return c.toDataURL('image/jpeg', 0.8); } catch { return ''; }
      }
      place({ yaw: 0.35, pitch: 0.1, dist: rig.H * 1.85 / Math.tan(cam.fov * Math.PI / 360), look: new V(rig.n.hips.getWorldPosition(new V()).x, rig.floor + rig.H * 0.92, rig.n.hips.getWorldPosition(new V()).z) }); cam.clearViewOffset(); draw(0);
      const s = a.renderer.domElement, c = document.createElement('canvas'); c.width = 180; c.height = 220; const x = c.getContext('2d'); x.fillStyle = '#33353b'; x.fillRect(0, 0, 180, 220);
      const h = s.height * 0.8, w = Math.min(s.width, h * 180 / 220), hh = w * 220 / 180; x.drawImage(s, (s.width - w) / 2, (s.height - hh) / 2, w, hh, 0, 0, 180, 220);
      try { return c.toDataURL('image/jpeg', 0.8); } catch { return ''; }
    }
    function close(result) {
      if (closed) return; closed = true; clearTimeout(hintT); window.__poseEdit.on = false; ed = null;
      document.removeEventListener('gesturestart', noZoom); document.removeEventListener('keydown', key);
      if (a.vrm === rig.vrm) rig.write(before); for (const c of hidden) c.visible = true; if (opts.keep) { a.gaze.position.copy(saved.gaze); try { acting.hold(a, { key: 'neutral' }, VISEMES); } catch { } }
      cam.clearViewOffset(); cam.zoom = saved.zoom; cam.updateProjectionMatrix(); a.clock.getDelta();
      root.remove(); grid.remove(); document.body.classList.remove('pe-on'); done(result);
    }
    $('.cancel').onclick = () => close(null);
    $('.go').onclick = () => { settle(); rig.ground(); const pose = rig.read(); orbit.to = null;
      const o = orbit.look, H = rig.H, view = opts.keep && { look, face: face[2].key, view: { yaw: r4(Math.atan2(Math.sin(orbit.yaw), Math.cos(orbit.yaw))), pitch: r4(orbit.pitch), dist: r4(orbit.dist / H), at: [o.x / H, (o.y - rig.floor) / H, o.z / H].map(r4), fov: r4(cam.fov), aspect: r4(W / HH) } };
      close({ pose, thumb: thumb(), ...view, ...(cue ? { cue: true } : {}) }); };
    ed = { rig, orbit, px, handle: b => px(rig.handle(b)), get mode() { return mode; } };
    window.__poseEdit = { on: true, frame, ed };
  });
}
