// V6.26.0 First Person: scenes in which you are the camera. The first one, "Thrown": she walks up to you, takes you by the throat, lifts
// you, turns and throws you onto the bed behind her, and comes after you. It plays in the red room (red-room.js), started by its own button.
//
// How it is made: her whole performance is one long take (beta/scenes/throw.json): the recorded walks of the pool table, and between them
// a move the app's own engine (NVIDIA Kimodo) made through key poses, joined in tools/scenes. Everything in it is measured in hip heights
// around the spot where she stands at the end, so it fits every character. Three things are worked out here, on her own body:
//   feet     where one stands on the floor it is held there (the take knows where)
//   fingers  every finger has its own clock: opening runs from the index to the little one, closing the other way round
//   you      while she holds you, the camera hangs in her real hand; before that it stands, after that it flies, lands and lies there
// The engine calls undo() before and frame() after its own movement, and hook() where its camera is set. Off, none of it runs.
// V6.27.0 "Walk to me": standing, start, walk, stop, exactly as they were recorded for Pool Night, at 70 % of their speed (beta/scenes/walk.json).
// Nothing is worked out on top: no foot is held, no head turned, and the camera stands still. Her feet and hips are the recording's from the
// first picture to the last; while she stands, she breathes a little.
// V6.28.0 "The grab" (beta/scenes/grab.json): the same walk, and just before she has quite stopped her hand comes for your neck, at the same
// slow speed. From the moment it closes the camera hangs in that hand and goes up with it, looking at her. It ends there.
// V6.28.1 "Grab and throw" (beta/scenes/toss.json): the same again, and on: she turns with her whole upper body, you swing along in her hand,
// she throws you onto the bed behind her. You look at her all the way, bounce, and see her as one sees from a pillow: lying on your side.
// V6.28.5 "Pinned": when she has stopped at the bed, a fighter's full mount: a knee up, the other leg over you, her weight comes down, both hands
// hold you. `pins` decides whether this part plays; without it the scene ends where she stands at the bed. The bed is as high for everyone, so her height over it is worked out on her own body (settle).
// V6.36.4 "Closing Eyes": "Grab and throw" ends as your eyes close, a black lid from the top and one from the bottom. They begin when she
// crouches to come onto the bed and are shut as she pushes off; there the scene stops. Two layers that only slide, so they stay smooth when
// the 3D picture doesn't. Without the part on the bed they close as she stops in front of it. The rest of the climb is kept: SHUT = null plays it.
import { button } from './dev.js?v=6707';   // V6.62.0: the button is only there for Sam
import { contact, makeBody } from './scene-contact.js?v=62821';
import { hipTouch } from './scene-hip.js?v=62821';
import { makeHead } from './scene-head.js?v=62813';
import { makeSong, kick } from './heart-song.js?v=6397';   // V6.39.5: the section's own song, from the grab to the end of Heartbeat
import { read as kept, write as keep } from './keep.js?v=61205';
import * as scenes from './heart-scenes.js?v=6670';   // V6.67.0: which Heartbeats there are
import { makeHeartbeat } from './heartbeat.js?v=6690';   // V6.37.0: what comes when your eyes open again
export const SHUT = { crouch: .5, stop: .5, ms: 800 };   // seconds of the climb at which the lids start; without it, seconds before she stands still; how long they take
const PI = Math.PI, RAD = PI / 180, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const SIDES = ['left', 'right'], SPOT = [-.45, -1.1],  BED = [-.76, .76, -2.92];   // where she stands at the end, where your eyes are when you lie there

// ---------- Fingers. c: bend of [base, middle, tip] for index, middle, ring, little; s: fanned out (+ toward the thumb); t: directions of
// the three parts of the thumb, x along the fingers, y out of the back of the hand, z toward the thumb's side
const SHAPES = {
  rest: { c: [[15, 23, 12], [22, 30, 15], [29, 37, 19], [36, 43, 22]], s: [4, 1, -3, -8], t: [[.72, -.40, .57], [.86, -.36, .36], [.94, -.20, .27]] },
  coil: { c: [[44, 58, 28], [52, 66, 32], [58, 72, 34], [62, 74, 34]], s: [2, 0, -2, -4], t: [[.74, -.52, .42], [.80, -.58, .12], [.72, -.62, -.25]] },
  fan: { c: [[-9, 5, 3], [-6, 9, 5], [-3, 14, 8], [2, 19, 11]], s: [17, 4, -11, -27], t: [[.24, -.22, .95], [.42, -.20, .88], [.52, -.10, .85]] },
  claw: { c: [[3, 36, 25], [7, 40, 28], [11, 44, 30], [17, 48, 31]], s: [14, 3, -9, -21], t: [[.34, -.42, .84], [.58, -.46, .67], [.74, -.42, .52]] },
  choke: { c: [[30, 44, 24], [37, 50, 27], [43, 53, 29], [48, 56, 31]], s: [9, 2, -5, -12], t: [[.48, -.58, .66], [.74, -.60, .30], [.80, -.60, .02]] },
  tight: { c: [[36, 52, 29], [43, 57, 32], [49, 60, 33], [54, 62, 34]], s: [7, 1, -4, -9], t: [[.52, -.62, .58], [.76, -.63, .18], [.76, -.63, -.14]] },
  burst: { c: [[-13, 1, 0], [-10, 3, 1], [-7, 6, 3], [-3, 10, 5]], s: [20, 5, -13, -31], t: [[.14, -.10, .98], [.30, -.06, .95], [.42, 0, .91]] },
  trail: { c: [[4, 18, 10], [12, 27, 15], [21, 36, 20], [30, 44, 24]], s: [10, 2, -7, -17], t: [[.50, -.34, .79], [.68, -.32, .66], [.80, -.22, .56]] },
  silk: { c: [[6, 12, 6], [13, 20, 10], [22, 28, 14], [31, 35, 18]], s: [8, 2, -5, -14], t: [[.62, -.38, .69], [.80, -.34, .50], [.88, -.20, .43]] },
  press: { c: [[6, 12, 6], [8, 14, 8], [10, 17, 9], [14, 21, 11]], s: [14, 4, -8, -19], t: [[.36, -.42, .83], [.55, -.42, .72], [.66, -.34, .67]] },
  hip: { c: [[8, 20, 10], [12, 24, 12], [17, 29, 14], [23, 33, 16]], s: [9, 2, -4, -12], t: [[.30, -.52, .80], [.40, -.60, .69], [.46, -.62, .63]] },
};
// when each shape is reached, in seconds of the grab (T) or of the last pose (Z). lead 1: the index goes first, -1: the little finger, 0: all
const RIGHT = [['T', -9, 'silk', 1], ['T', .12, 'rest', 1], ['T', .52, 'coil', -1], ['T', .98, 'fan', 1], ['T', 1.22, 'claw', 1], ['T', 1.42, 'choke', -1], ['T', 1.85, 'tight', -1], ['T', 2.4, 'choke', 1], ['T', 2.94, 'tight', -1], ['T', 3.50, 'tight', 0], ['T', 3.61, 'burst', 1], ['T', 3.96, 'fan', 1], ['T', 4.45, 'trail', 1], ['T', 5.1, 'silk', 1], ['Z', -.05, 'silk', 1], ['Z', .55, 'fan', 1], ['Z', 1.05, 'hip', -1], ['Z', 9, 'hip', 0]];
const LEFT = [['T', -9, 'silk', 1], ['T', .55, 'silk', 1], ['T', 1.35, 'fan', 1], ['T', 2.1, 'trail', -1], ['T', 2.9, 'coil', -1], ['T', 3.5, 'fan', 1], ['T', 4.1, 'burst', 1], ['T', 4.75, 'trail', 1], ['T', 5.5, 'silk', 1], ['Z', .4, 'silk', 1], ['Z', 1.2, 'rest', -1], ['Z', 2.5, 'silk', 1], ['Z', 9, 'silk', 0]];
// one curve per number, with every joint a little behind the one before: a wave runs through the hand
export function fingerCurves(keys, T, Z) {
  const at = keys.map(([w, t, , lead]) => [(w === 'T' ? T : Z) + t, lead]), out = [];
  const curve = (finger, joint, get) => { const lag = lead => lead > 0 ? finger * .045 : lead < 0 ? (3 - finger) * .045 : 0, t = [], v = []; keys.forEach((k, i) => { let x = at[i][0] + lag(at[i][1]) + joint * .028; if (i && x < t[i - 1] + .05) x = t[i - 1] + .05; t.push(x); v.push(get(SHAPES[k[2]])); }); out.push({ t, v, i: 0, m: slopes(t, v) }); };
  for (let f = 0; f < 4; f++) { for (let j = 0; j < 3; j++) curve(f, j, s => s.c[f][j]); curve(f, 0, s => s.s[f]); }
  for (let j = 0; j < 3; j++) for (let a = 0; a < 3; a++) curve(.8, j, s => s.t[j][a]);
  return out;
}
function slopes(t, v) { return v.map((_, i) => { if (!i || i === v.length - 1) return 0; const a = (v[i] - v[i - 1]) / (t[i] - t[i - 1]), b = (v[i + 1] - v[i]) / (t[i + 1] - t[i]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); }); }
export function read(c, x) {
  const { t, v, m } = c, n = t.length - 1; if (x <= t[0]) return v[0]; if (x >= t[n]) return v[n]; let i = c.i; if (t[i] > x) i = 0; while (t[i + 1] < x) i++; c.i = i;
  const h = t[i + 1] - t[i], k = (x - t[i]) / h, k2 = k * k, k3 = k2 * k; return v[i] * (2 * k3 - 3 * k2 + 1) + m[i] * h * (k3 - 2 * k2 + k) + v[i + 1] * (3 * k2 - 2 * k3) + m[i + 1] * h * (k3 - k2);
}

// ---------- The moments of the grab, in its own seconds
export const G = { reach: .55, hold: 1.40, wind: 2.89, free: 3.60, land: 4.24 };
// How fast time runs: the hand comes slowly enough to see every finger, the rest is real time
export const pace = g => 1 - .52 * sm(.58, .74, g) * (1 - sm(1.22, 1.36, g)) - .46 * sm(3.78, 4.10, g) * (1 - sm(4.75, 5.1, g));
// the same in real seconds, for what falls and bounces: gravity knows no slow motion
const REAL = (() => { const a = [0]; for (let i = 1; i < 700; i++) a.push(a[i - 1] + .01 / pace((i - .5) * .01)); return a; })();
export const real = g => { if (g <= 0) return g; const x = Math.min(698, g * 100), i = Math.floor(x); return g * 100 > 698 ? REAL[698] + g - 6.98 : REAL[i] + (REAL[i + 1] - REAL[i]) * (x - i); };

// the slow scenes run at 70 %; for the throw she gathers herself, swings at full speed and runs out again. g: seconds of the grab
const DRIVE = [[2.55, .7], [2.95, .6], [3.25, .92], [3.42, 1.1], [3.70, 1.1], [4.0, .85], [4.5, .77]];   // .77: afterwards she comes a tenth faster than the first time
export const drive = g => { if (g <= DRIVE[0][0]) return .7; for (let i = 1; i < DRIVE.length; i++) if (g < DRIVE[i][0]) return mix(DRIVE[i - 1][1], DRIVE[i][1], sm(DRIVE[i - 1][0], DRIVE[i][0], g)); return .77; };
// you, thrown: s seconds after her hand lets go. How high you are over the bed while it catches you and throws you up again, twice, less and less
const AIR = 1.0, LET = 3.53, HOPS = [[.15, -.075], [.36, .15], [.12, -.03], [.20, .035]];
export const hop = s => { for (const [d, h] of HOPS) { if (s < d) return h * Math.sin(PI * s / d); s -= d; } return 0; };

const CSS = `#fpbtn{position:fixed;right:15px;top:calc(var(--st) + 218px);width:42px;height:42px;border-radius:50%;display:grid;place-items:center;z-index:3;color:var(--ink);transition:opacity .35s,transform .45s cubic-bezier(.16,1,.3,1)}
#fpbtn svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}#fpbtn:active{transform:scale(.9)}
body:is(.paged,.carded,.typing,.game,.jstudio-on,.wardopen,.gmenu,.ghub,.dance,.dancepick,.kara-on,.fp-on,.pe-on,.tm-on) #fpbtn{opacity:0;pointer-events:none;transform:scale(.8)}
#fpmenu{position:fixed;right:15px;top:calc(var(--st) + 270px);z-index:61;width:min(270px,calc(100vw - 30px));max-height:calc(100dvh - var(--st) - 285px);overflow-y:auto;border-radius:22px;padding:14px;display:grid;gap:10px;color:var(--ink);transform-origin:100% 0;transition:opacity .2s,transform .4s cubic-bezier(.16,1,.3,1)}
#fpmenu.glass{--frost:rgba(30,30,34,.62)}[data-tone=light] #fpmenu.glass{--frost:rgba(255,255,255,.7)}
#fpmenu[hidden]{display:none}#fpmenu.shut{opacity:0;transform:scale(.86);pointer-events:none}
#fpmenu [hidden]{display:none!important}#fpmenu .list{display:grid;gap:8px}#fpmenu .row{display:flex;gap:6px}#fpmenu .row>.fpgo{flex:1 1 0;width:auto;min-width:0}#fpmenu .row>.bin{flex:0 0 48px;width:48px}#fpmenu .row.ask{flex-wrap:wrap}#fpmenu .ask span{flex:0 0 100%;font-size:14px;font-weight:500}#fpmenu .fpgo small{display:block;font-size:11.5px;font-weight:500;opacity:.65}#fpmenu :is(.bin,.fpadd,.fpkey button){min-height:48px;min-width:48px;border-radius:14px;background:rgba(127,127,127,.25);color:var(--ink);font-size:15px;font-weight:600;display:grid;place-items:center}#fpmenu .bin svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}#fpmenu :disabled{opacity:.45}#fpmenu p{margin:0;font-size:13px;line-height:1.4}#fpmenu p:empty{display:none}#fpmenu .fpkey{display:grid;gap:8px}#fpmenu .fpkey input{width:100%;box-sizing:border-box;min-height:46px;border:0;border-radius:14px;padding:0 14px;font-size:16px;background:rgba(127,127,127,.22);color:var(--ink)}#fpmenu b{font-size:15px;font-weight:600}#fpmenu .fpgo{min-height:48px;border-radius:14px;background:#fff;color:#111;font-size:15px;font-weight:600}[data-tone=light] #fpmenu .fpgo{background:#0d0d10;color:#fff}#fpmenu .fpgo.two,[data-tone=light] #fpmenu .fpgo.two{background:rgba(127,127,127,.25);color:var(--ink)}#fpmenu .fpgo.red,[data-tone=light] #fpmenu .fpgo.red{background:#e0303f;color:#fff}
#fp{position:fixed;inset:0;z-index:95;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;color:#fff}#fp[hidden]{display:none}
#fp .black{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}
#fp .lid{position:absolute;left:0;right:0;height:76%;pointer-events:none;visibility:hidden}#fp .lid.t{top:0;transform:translateY(-100%);background:radial-gradient(ellipse 78% 30% at 50% 100%,transparent 55%,#000 100%)}#fp .lid.b{bottom:0;transform:translateY(100%);background:radial-gradient(ellipse 78% 30% at 50% 0,transparent 55%,#000 100%)}
#fp .x{position:absolute;right:15px;top:calc(var(--st) + 14px);min-width:44px;height:44px;font-size:15px;font-weight:500;color:rgba(255,255,255,.7)}
#fp .end{position:absolute;left:0;right:0;bottom:calc(var(--sb) + 26px);display:flex;justify-content:center;gap:10px;opacity:0;pointer-events:none;transition:opacity .5s}#fp.over .end{opacity:1;pointer-events:auto}#fp.over .x{opacity:0;pointer-events:none}
#fp .end button{min-height:48px;padding:0 24px;border-radius:24px;font-size:15px;font-weight:600;background:rgba(255,255,255,.14);color:#fff}#fp .end .again{background:#fff;color:#111}
body.fp-on>:not(#scene,#stage,#stagedim,#lids,#fp){opacity:0!important;pointer-events:none!important;transition:opacity .3s!important}`;
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 8V5.500a2 2 0 0 1 2-2H8M16 3.500h2.500a2 2 0 0 1 2 2V8M20.500 16v2.500a2 2 0 0 1-2 2H16M8 20.500H5.500a2 2 0 0 1-2-2V16"/><path d="M10 8.700v6.600l5.300-3.300z"/></svg>';

export function mount(A, room) {
  if (!A?.kit || !room || document.querySelector('#fpbtn')) return null;
  document.head.appendChild(document.createElement('style')).textContent = CSS;
  const btn = button('scenes', Object.assign(document.createElement('button'), { id: 'fpbtn', className: 'glass', innerHTML: ICON })); btn.setAttribute('aria-label', 'Animation test');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let menu = null, ui = null, style = 'walk', data = null, S = null, raw = 0; const files = {};
  // ---------- small tools for the body; nothing new is made while it plays
  const head = makeHead();   // yours: scene-head.js
  const V = A.camera.position.constructor, Q = A.camera.quaternion.constructor, v = Array.from({ length: 12 }, () => new V()), q = Array.from({ length: 6 }, () => new Q()), UP = new V(0, 1, 0);
  const W = { i: [0, 0, 0, 0], w: [0, 0, 0, 0] }, hand = new V(), face = new V(), chest = new V(), hips = new V(), eye = new V(), look = new V(), e1 = new V(), l1 = new V(), out = new V();
  function knots(f, n) { f = clamp(f, 0, n - 1); const a = Math.floor(f), x = f - a, y = 1 - x; for (let k = 0; k < 4; k++) W.i[k] = clamp(a - 1 + k, 0, n - 1); W.w[0] = y * y * y / 6; W.w[1] = (3 * x * x * x - 6 * x * x + 4) / 6; W.w[2] = (3 * y * y * y - 6 * y * y + 4) / 6; W.w[3] = x * x * x / 6; }
  const num = (a, size, k) => (a[W.i[0] * size + k] * W.w[0] + a[W.i[1] * size + k] * W.w[1] + a[W.i[2] * size + k] * W.w[2] + a[W.i[3] * size + k] * W.w[3]) / 1e4;
  const world = (n, w) => { n.parent.getWorldQuaternion(q[5]).invert(); n.quaternion.copy(q[5].multiply(w)).normalize(); n.updateWorldMatrix(false, true); };
  const swing = (n, from, to) => { n.getWorldQuaternion(q[4]); q[3].setFromUnitVectors(from.normalize(), to.normalize()); world(n, q[3].multiply(q[4])); };
  function leg(s, move) {   // carries the foot by `move`; the knee keeps pointing the way it did and the foot keeps its angle
    const N = S.n, u = N[s + 'UpperLeg'], l = N[s + 'LowerLeg'], f = N[s + 'Foot'], a = u.getWorldPosition(v[0]), k = l.getWorldPosition(v[1]), e = f.getWorldPosition(v[2]); f.getWorldQuaternion(q[0]);
    const x = a.distanceTo(k), y = k.distanceTo(e), d = v[3].copy(e).add(move).sub(a), L = clamp(d.length(), .2 * (x + y), (x + y) * .9985); d.normalize();
    const e0 = v[4].copy(e).sub(a).normalize(), bend = v[5].copy(k).sub(a); bend.addScaledVector(e0, -bend.dot(e0)); if (bend.length() < 1e-4) bend.set(0, 0, 1).applyQuaternion(q[0]);
    bend.applyQuaternion(q[1].setFromUnitVectors(e0, d)); bend.addScaledVector(d, -bend.dot(d)).normalize(); const c = clamp((x * x + L * L - y * y) / (2 * x * L), -1, 1);
    const k1 = v[6].copy(a).addScaledVector(d, c * x).addScaledVector(bend, Math.sqrt(1 - c * c) * x), e2 = v[7].copy(a).addScaledVector(d, L); swing(u, v[8].copy(k).sub(a), v[9].copy(k1).sub(a));
    swing(l, v[8].copy(f.getWorldPosition(v[10])).sub(l.getWorldPosition(v[11])), v[9].copy(e2).sub(v[11])); world(f, q[0]);
  }
  function turn(gazeAt, w) {   // her head turns to you, as far as a neck goes
    if (w <= .001) return; const N = S.n, s = A.S;
      const c = N.upperChest || N.chest || N.spine; N.head.getWorldPosition(v[0]); c.getWorldQuaternion(q[0]).invert(); const d = v[1].copy(gazeAt).sub(v[0]).setY(gazeAt.y - v[0].y - .07 * S.k).normalize().applyQuaternion(q[0]), yaw = Math.atan2(d.x * s, d.z * s), pitch = Math.asin(clamp(d.y, -1, 1)), y = clamp(yaw, -1.15, 1.15) * w * clamp(1.9 - Math.abs(yaw) / 1.6), x = -clamp(pitch, -.6, .55);
      const one = (n, share) => { q[1].setFromAxisAngle(UP, y * share); q[2].set(Math.sin(x * share / 2) * s, 0, 0, Math.cos(x * share / 2)); n.quaternion.slerp(q[1].multiply(q[2]), w); }; if (N.neck) one(N.neck, .42); one(N.head, N.neck ? .58 : 1); N.head.updateWorldMatrix(true, true);
  }
  // ---------- her body at a moment of the take
  function body(t, gazeAt, w) {
    const K = S.take, N = S.n, s = A.S, u = S.u; knots(t * data.fps, K.n);
    for (const b of data.bones) { const n = N[b]; if (!n) continue; const a = K.q[b]; n.quaternion.set(num(a, 4, 0) * s, num(a, 4, 1), num(a, 4, 2) * s, num(a, 4, 3)).normalize(); }
    hips.set(SPOT[0] + num(K.p, 3, 0) * u, S.floor + num(K.p, 3, 1) * u, SPOT[1] + num(K.p, 3, 2) * u); N.hips.position.copy(N.hips.parent.worldToLocal(v[0].copy(hips))); N.hips.updateWorldMatrix(true, true);
    for (const x of SIDES) {
      const toe = N[x + 'Toes']; if (!toe) continue; const p = toe.getWorldPosition(v[10]), a = K.feet[x], low = Math.max(0, S.floor + S.toe - p.y); v[11].set(SPOT[0] + num(a, 2, 0) * u - p.x, low, SPOT[1] + num(a, 2, 1) * u - p.z); const far = v[11].length(); if (far > .15 * u) v[11].multiplyScalar(.15 * u / far); leg(x, v[11].clone());
    }
    turn(gazeAt, w);
    fingers(t);
    feel();
  }
  function feel() {   // where her palm, her face and her chest are
    const N = S.n, s = A.S, r = N.rightHand; r.getWorldQuaternion(q[0]); r.getWorldPosition(hand).add(v[0].set(-s, 0, 0).applyQuaternion(q[0]).multiplyScalar(.075 * S.k)); N.head.getWorldQuaternion(q[0]); N.head.getWorldPosition(face).add(v[0].set(0, .055 * S.k, .03 * S.k * s).applyQuaternion(q[0])); (N.upperChest || N.chest || N.spine).getWorldPosition(chest);
  }
  function fingers(t, w = 1) {
    const s = A.S; for (const h of S.hands) {
      const { side, bones, thumb, curves } = h, axis = side * s, live = t * 1.1 + side; let c = 0;
      for (let f = 0; f < 4; f++) { const fan = read(curves[c + 3], t); for (let j = 0; j < 3; j++) { const n = bones[f][j], b = read(curves[c + j], t) + (j ? .8 : 1.4) * Math.sin(live * (1 + .17 * f) + f * 1.7); if (n) { q[0].setFromAxisAngle(v[0].set(0, 0, 1), -axis * b * RAD); if (!j) q[0].premultiply(q[1].setFromAxisAngle(UP, -side * fan * RAD)); w < 1 ? n.quaternion.slerp(q[0], w) : n.quaternion.copy(q[0]); } } c += 4; }
      if (!thumb.every(Boolean)) continue; q[2].identity();
      for (let j = 0; j < 3; j++) { const d = v[0].set(read(curves[c], t) * axis, read(curves[c + 1], t), read(curves[c + 2], t) * s).normalize(); c += 3; const rest = v[1].copy(thumb[Math.min(j + 1, 2)].position); if (rest.lengthSq() < 1e-8) rest.set(axis, 0, s); q[0].setFromUnitVectors(rest.normalize(), d.applyQuaternion(q[1].copy(q[2]).invert())); q[2].multiply(q[0]); w < 1 ? thumb[j].quaternion.slerp(q[0], w) : thumb[j].quaternion.copy(q[0]); }
    }
  }
  // the same for the slow grab: your eyes are a little higher above her hand once she lifts you
  function hang(p, up) { v[0].copy(hand).sub(chest).setY(0).normalize(); return p.copy(hand).addScaledVector(v[0], .16 * S.k).addScaledVector(UP, mix(.15, .20, up) * S.k); }
  // from the hand to the pillow. s: real seconds since she let go
  function toss(g, s) {
    const soft = calm.matches ? .3 : 1, side = calm.matches ? 30 : 80, sway = (-10 * sm(2.6, 3.1, g) + 25 * sm(3.16, 3.58, g)) * soft; let roll = sway;
    if (s <= 0) { eye.y -= .035 * S.k * sm(3.0, 3.3, g) * (1 - sm(3.4, 3.6, g)); cam.fov += 6 * sm(3.2, 3.58, g); cam.blur = 1.7 * sm(3.3, 3.55, g) * soft; }
    else {
      const F = S.from, f = Math.min(1, s / AIR), a = s - AIR, L = v[3].set(BED[0], BED[1] + .02, BED[2]), end = v[4].copy(L).sub(F).setY(0).multiplyScalar(.42 / AIR), slide = .13; L.addScaledVector(end, -slide);   // you slide on a little on the sheet
      if (a < 0) { const f2 = f * f, f3 = f2 * f, h1 = -2 * f3 + 3 * f2, h2 = f3 - 2 * f2 + f, h3 = f3 - f2, vy = (L.y - F.y) / AIR + 4.9 * AIR, ease = S.push.y - vy; eye.set(mix(F.x, L.x, h1) + (S.push.x * h2 + end.x * h3) * AIR, F.y + vy * s - 4.9 * s * s + ease * h2 * AIR, mix(F.z, L.z, h1) + (S.push.z * h2 + end.z * h3) * AIR); }
      else { eye.copy(L).addScaledVector(end, slide * (1 - Math.exp(-a / slide))); eye.y += hop(a) * (.4 + .6 * soft) + .004 * Math.sin(S.t * 1.3); }
      const d = eye.distanceTo(hips), whole = 2 * Math.atan(1.02 * S.k / d / Math.min(1, A.camera.aspect)) / RAD, near = Math.exp(-Math.max(0, a) * 5), hit = a > 0 ? Math.exp(-a * 5.5) : 0;
      const wide = d * Math.tan(clamp(whole, 26, 66) * RAD / 2) * Math.min(1, A.camera.aspect), low = .82 * S.u, high = A.headY + .17 * S.k - .90 * wide;   // when she comes near, her head stays in the picture
      look.copy(face).lerp(l1.copy(hips).setY(S.floor + (low + high + Math.sqrt((high - low) ** 2 + .006)) / 2), sm(.05, .8, s)); look.y += .34 * hit * Math.sin(a * 24) * soft; look.x += .20 * hit * Math.sin(a * 17) * soft;
      roll = a < 0 ? mix(sway, side * .80, sm(0, AIR, s)) : side - side * .20 * near * Math.cos(a * 9); cam.fov = mix(74, clamp(whole, 26, 66), sm(.05, .95, s)) + 7 * hit * Math.sin(Math.min(PI, a * 12)); cam.near = .05; cam.blur = (1.7 * (1 - sm(0, .28, s)) + 1.3 * hit) * soft;
    }
    const q = S.pins ? g + S.T - S.climb : -1; if (q > 0) {
      // She climbs on, and the camera leaves the moving to her: you roll onto your back and up against the pillow while she still comes closer.
      // From then on it stands still, wide enough for all of her, and only follows her down once, on one slow line that no step of hers can shake.
      const lie = sm(0, 1.3, q);
      eye.x += PILLOW[0] * lie; eye.y += PILLOW[1] * lie; eye.z += PILLOW[2] * lie;
      l1.set(S.stood.x, S.floor + .86 * S.u, S.stood.z).lerp(S.mid, sm(.2, 1.8, q)).lerp(S.last, sm(1.8, 2.9, q)); look.lerp(l1, sm(0, .9, q)); roll = mix(side, 0, lie); cam.fov = mix(cam.fov, 74, sm(0, 1.6, q)); cam.near = .03; cam.blur = 0;
    }
    cam.roll = roll * RAD;
  }
  // ---------- the plain walk. t: seconds since the picture opened
  const WALK = { wait: .9, rate: .7, end: [-.32, 3.70], away: 1.15 }, BREATH = [['chest', -1], ['upperChest', -1], ['neck', .8], ['head', .8]];
  function step(c, w) {
    const K = S.take, N = S.n, s = A.S, u = S.u; knots(c * S.film.fps, K.n);
    for (const b of S.film.bones) { const n = N[b]; if (!n) continue; const a = K.q[b]; q[0].set(num(a, 4, 0) * s, num(a, 4, 1), num(a, 4, 2) * s, num(a, 4, 3)).normalize(); n.quaternion.copy(q[0]); }
    const air = .013 * w * Math.sin(S.t * 1.5); for (const [b, k] of BREATH) if (N[b]) N[b].quaternion.multiply(q[0].set(Math.sin(air * k / 2) * s, 0, 0, Math.cos(air * k / 2)));
    hips.set(S.end[0] + num(K.p, 3, 0) * u, S.floor + num(K.p, 3, 1) * u, S.end[1] + (num(K.p, 3, 2) - S.zero) * u * S.stride); settle(c); N.hips.position.copy(N.hips.parent.worldToLocal(v[0].copy(hips))); if (S.pins && c > S.climb) { N.hips.updateWorldMatrix(true, true); touch.hold(N, S, c - S.climb); turn(PROPPED, .9 * sm(.8, 1.5, c - S.climb)); N.hips.getWorldPosition(hips); }
    onHip.arm(S, s, c);
  }
  // the climb, in seconds from where she stood: what the hands do, how fast it goes
  const PILLOW = [-.075, .09, -.235], STOP = [-.243, -1.035];
  const pinned = (t0, right) => right ? [['T', t0 + .2, 'silk', 1], ['T', t0 + .75, 'fan', 1], ['T', t0 + 1.25, 'press', 1], ['T', t0 + 2.2, 'fan', 1], ['T', t0 + 2.5, 'press', 1], ['T', t0 + 60, 'press', 0]] : [['T', t0 + .3, 'silk', 1], ['T', t0 + 1.0, 'fan', 1], ['T', t0 + 1.55, 'press', 1], ['T', t0 + 2.5, 'fan', 1], ['T', t0 + 2.85, 'press', 1], ['T', t0 + 60, 'press', 0]];   // each hand opens before it lands
  // on the bed, what touches what is worked out on her own body: scene-contact.js
  const touch = contact(V, Q), onHip = hipTouch(V, Q, touch.limb), PROPPED = new V(BED[0] + PILLOW[0], BED[1] + PILLOW[1], BED[2] + PILLOW[2]); let lying = null;
  function settle(c) { const x = c - S.climb; if (!S.pins || x <= 0) return; const K = S.take, e = K.stay * 3 - 3, k = sm(K.touch.lift[0], K.touch.lift[1] + .4, x) * (S.u - .9136); hips.x -= k * (num(K.p, 3, 0) - K.p[e] / 1e4); hips.z -= k * (num(K.p, 3, 2) - K.p[e + 2] / 1e4); }   // on the floor she goes as far as her legs are long, on the bed everyone ends in the same place
  function walk(dt) {
    if (!S.n) {
      const h = A.vrm.humanoid, N = {}; for (const b of S.film.bones) N[b] = h.getNormalizedBoneNode(b); const take = S.film.takes.walk, T = take.grab, pins = !!take.stay && window.__betaAdult?.() === true, hands = T ? SIDES.map((x, i) => ({ side: i ? -1 : 1, ...digits(b => h.getNormalizedBoneNode(b), x), curves: fingerCurves([...(i ? RIGHT : LEFT).filter(k => k[0] === 'T' && !(take.ready && k[1] > 4.5)), ...(take.ready ? [['T', take.ready - .25, 'fan', 1], ['T', take.ready + .15, i ? 'hip' : 'rest', -1], ['T', take.go - .75, i ? 'hip' : 'rest', 0], ['T', take.go - .05, 'silk', 1]] : []), ...(pins ? pinned((take.stay - 1) / S.film.fps - T, i) : [])], T, 99) })) : [], nodes = [...Object.values(N), ...hands.flatMap(x => [...x.bones.flat(), ...x.thumb])].filter(Boolean);
      S.T = T; S.hands = hands; S.end = WALK.end; S.k = A.headY / 1.4; S.zero = T ? take.p[Math.round(take.meet * S.film.fps) * 3 + 2] / 1e4 : take.p[take.n * 3 - 1] / 1e4; Object.assign(S, { n: N, take, u: A.hipsWorldH, stride: 1, pins, climb: take.stay ? (take.stay - 1) / S.film.fps : 1e9, dur: ((take.stay && !pins ? take.stay : take.n) - 1) / S.film.fps, came: T || (take.n - 1) / S.film.fps, far: (S.zero - take.p[2] / 1e4) * A.hipsWorldH, floor: A.vrm.scene.getWorldPosition(new V()).y, saved: nodes.map(n => [n, new Q(), n === N.hips ? new V() : null]) });
      // once, before the picture opens: her legs aren't the recording's legs, so see how far the standing foot carries her on this body
      const toe = SIDES.map(x => N[x + 'Toes'] || N[x + 'Foot']); save(); let run = 0, went = 0, last = null; for (let c = take.cue[0]; c < take.cue[1]; c += 1 / 60) { step(c, 0); N.hips.updateWorldMatrix(true, true); const y = toe.map(n => n.getWorldPosition(v[0]).y), z = toe.map(n => n.getWorldPosition(v[0]).z - hips.z), lo = y[0] < y[1] ? 0 : 1; if (last && last.lo === lo) { run += last.z[lo] - z[lo]; went += hips.z - last.h; } last = { z, lo, h: hips.z }; } if (went > 0) S.stride = clamp(run / went, .85, 1.15);
      if (take.stay) { const e = take.stay * 3 - 3; S.end = [STOP[0] - take.p[e] / 1e4 * S.u, STOP[1] - (take.p[e + 2] / 1e4 - S.zero) * S.u * S.stride]; }   // long legs go further: so the way begins further off, and she always stops in front of the bed, never in it
      if (T) { step(T + G.hold, 0); N.hips.updateWorldMatrix(true, true); feel(); S.stand = hang(new V(), 0); }
      if (pins) { step(S.climb, 0); S.stood = hips.clone(); S.sign = A.S; N.hips.updateWorldMatrix(true, true); S.sole = (N.leftToes || N.leftFoot).getWorldPosition(v[0]).y - S.floor; const seen = (x, k) => { step(S.climb + x, 0); N.hips.updateWorldMatrix(true, true); feel(); return face.clone().lerp(chest, k); }; seen(.41, 0); S.mid = seen(1.95, .65); S.last = seen(S.dur - S.climb, .95); lying ||= makeBody(A.kit, A.kit.Shader, A.scene); }
      if (T && S.dur > T + G.land) {   // the throw: her clock, and from where and how fast you leave her hand
        const free = T + LET, at = c => { step(c, 0); N.hips.updateWorldMatrix(true, true); feel(); return hang(new V(), 1); }, a = at(free - .04); S.from = at(free); S.push = S.from.clone().sub(a).multiplyScalar(drive(LET) / .04); S.clock = [0]; for (let c = 0, i = 1; c < S.dur - .001 && i < 4000; i++) S.clock.push(c += drive(c - T) * Math.min(1, i / 72, .12 + 2.2 * (S.dur - c)) / 120); S.freeAt = S.clock.findIndex(c => c >= free) / 120;
      }
      if (take.ready) try { S.lay = onHip.measure(A, S, c => { step(c, 0); fingers(c); N.hips.updateWorldMatrix(true, true); }, T + take.ready + .10, T + take.go - .75); } catch (e) { console.warn('Hand on hip', e); S.lay = null; }   // where her hand meets her own hip: scene-hip.js
      back();   // you stand where her hand will find your neck
    }
    // the recording sets off and runs out softly, it is never switched on or off
    save(); if (S.run) S.t += dt; const R = .6, x = S.t - WALK.wait, D = S.clock ? (S.clock.length - 1) / 120 : S.dur / WALK.rate + R, z = clamp(x, 0, D), i = Math.min(Math.floor(z * 120), (S.clock?.length || 2) - 2), c = S.clock ? mix(S.clock[i], S.clock[i + 1], clamp(z * 120 - i)) : clamp(WALK.rate * (z < R ? z * z / (2 * R) : z > D - R ? D - R - (D - z) * (D - z) / (2 * R) : z - R / 2), 0, S.dur), rest = (x - D) * WALK.rate, g = S.T ? c - S.T : -9; step(S.T && (!S.clock || S.pins) && rest > 0 ? c - .16 * (1 - Math.cos(rest * .9)) : c, 1 - sm(0, .45, c) * (1 - sm(-.35, .75, rest)));
    const k = sm(0, 1, c / S.came), top = S.floor + A.headY; eye.set(S.end[0], top * 1.05, S.end[1] + WALK.away * A.headY / 1.4); look.set(S.end[0], mix(top * .55, top * .90, sm(0, .85, c / S.came)), S.end[1] - (1 - Math.min(1, c / S.came)) * S.far); cam.roll = cam.blur = cam.lids = 0; cam.near = .1; cam.fov = mix(37, 45, k);
    if (S.T) {
      S.n.hips.updateWorldMatrix(true, true); if (g > -.1) fingers(c, sm(-.1, .45, g)); onHip.fingers(S, A.S, c); feel(); const up = sm(G.hold, G.hold + .55, g), on = sm(G.hold - .10, G.hold + .06, g), P = S.stand; eye.copy(P);   // the camera: still, then in her hand
      l1.copy(face).lerp(hand, .22 * sm(.6, 1, g) * (1 - sm(1.2, 1.6, g))); look.lerp(l1, sm(-1.5, .5, g)); if (on > 0) eye.lerp(hang(e1, up), on); cam.near = on > 0 ? .03 : .1; cam.fov = mix(cam.fov, 68, sm(.35, 1.35, g));
      if (S.clock && g > 2.4) toss(g, x - S.freeAt);
    }
    if (SHUT && S.clock && S.run && !S.shut && (S.pins ? c >= S.climb + SHUT.crouch : x >= D - SHUT.stop)) shutEyes();
    S.eyed = true;
    if (S.fresh) { S.fresh = false; try { A.vrm.humanoid.update(); A.vrm.scene.updateMatrixWorld(true); A.vrm.springBoneManager?.reset(); } catch { } }
    if (lying) { const x = c - S.climb, m = lying.material.uniforms; lying.visible = !!S.pins && x > .1; m.on.value = sm(.1, .9, x); m.lit.value = .55 * room.lamp[0] + .45 * room.lamp[1]; }   // you: your own body comes into view as you roll onto your back
    room.follow(hips.x, hips.z); if (S.run && !S.shut && !S.over && rest > .8) { S.over = true; ui.classList.add('over'); }
  }
  // ---------- where your eyes are while she holds you: just behind and above her hand, seen from her
  function held(p) { v[0].copy(hand).sub(chest).setY(0).normalize(); return p.copy(hand).addScaledVector(v[0], .15 * S.k).addScaledVector(UP, .20 * S.k); }

  const digits = (get, x) => ({ bones: ['Index', 'Middle', 'Ring', 'Little'].map(f => ['Proximal', 'Intermediate', 'Distal'].map(j => get(x + f + j))), thumb: ['Metacarpal', 'Proximal', 'Distal'].map(j => get(x + 'Thumb' + j)) });
  function prepare() {
    const h = A.vrm.humanoid, N = {}, get = b => h.getNormalizedBoneNode(b); for (const b of data.bones) N[b] = get(b); const take = data.takes[style], C = take.cue, T = C.throw - .1, hands = SIDES.map((x, i) => ({ side: i ? -1 : 1, ...digits(get, x), curves: fingerCurves(i ? RIGHT : LEFT, T, C.stand) }));
    const nodes = [...Object.values(N), ...hands.flatMap(x => [...x.bones.flat(), ...x.thumb])].filter(Boolean); Object.assign(S, { vrm: A.vrm, n: N, take, C, T, hands, saved: nodes.map(n => [n, new Q(), n === N.hips ? new V() : null]), u: A.hipsWorldH, k: A.headY / 1.4 });
    S.floor = A.vrm.scene.getWorldPosition(new V()).y; save(); for (const [n] of S.saved) n.quaternion.identity(); N.hips.updateWorldMatrix(true, true); const toe = N.leftToes || N.leftFoot; S.toe = toe.getWorldPosition(v[0]).y - N.hips.getWorldPosition(v[1]).y + S.u; 
    body(T + G.hold, eye, 0); S.stand = held(new V()); body(T + G.free, eye, 0); S.from = held(new V()); S.bed = new V(...BED); back();
  }
  const save = () => { for (const [n, a, p] of S.saved) { a.copy(n.quaternion); p?.copy(n.position); } S.dirty = true; }, back = () => { if (!S?.dirty) return; for (const [n, a, p] of S.saved) { n.quaternion.copy(a); if (p) n.position.copy(p); } S.dirty = false; };

  // ---------- your eyes
  const cam = { roll: 0, fov: 28, near: .1, blur: 0, lids: 0 };
  function film(t) {
    const g = t - S.T, k = S.k, soft = calm.matches ? .25 : 1, breath = Math.sin(raw * 1.35), P = S.stand; let roll = 0, fov, near = .1, blur = 0, lids = 0;
    if (g < G.free) {
      // 1. you stand there. Far, then half of her, then her face: it's she who comes closer
      const d = Math.hypot(hips.x - P.x, hips.z - P.z) / k, close = 1 - sm(1.05, 3.4, d), tell = sm(.62, .90, g) * (1 - sm(1.26, 1.46, g));
      eye.copy(P).addScaledVector(UP, .006 * breath); eye.x += .010 * Math.sin(raw * .62); look.copy(hips).setY(S.floor + .80 * S.u).lerp(face, .15 + .85 * close); look.lerp(hand, .42 * tell); fov = mix(37, 58, close); fov = mix(fov, 74, sm(.35, 1.3, g)); roll = .5 * Math.sin(raw * .5) * soft;
      const x = g - G.hold; if (x > -.06) {   // 2. she has you: the camera hangs in her hand
        const w = sm(-.06, .07, x); held(e1); eye.lerp(e1, w); l1.copy(face).lerp(hand, .04); look.lerp(l1, w); const jolt = x > 0 ? Math.exp(-x * 7) : 0, shiver = sm(.1, .5, x) * (1 - sm(1.35, 1.6, x)) * soft; v[0].copy(eye).sub(chest).setY(0).normalize();
        eye.addScaledVector(v[0], .055 * k * jolt * Math.sin(x * 26) * soft); eye.y += (.030 * jolt * Math.sin(x * 31) + .0028 * shiver * Math.sin(raw * 29)) * k * soft; eye.x += .0022 * shiver * Math.sin(raw * 37 + 1) * k; roll += (5 * jolt * Math.sin(x * 23) + .5 * shiver * Math.sin(raw * 21) - 13 * sm(2.89, 3.19, g) + 24 * sm(3.24, 3.58, g)) * soft; near = .03; fov += 7 * jolt * Math.sin(Math.min(PI, x * 9)); blur = 2.6 * sm(3.29, 3.49, g) * soft;
      }
    } else {
      const f = clamp((real(g) - real(G.free)) / (real(G.land) - real(G.free))), s = real(g) - real(G.land), L = S.bed, F = S.from, d = Math.hypot(hips.x - L.x, hips.z - L.z);
      if (s < 0) {   // 3. thrown: backwards through the room, and she gets smaller
        const go = f * (1.12 - .12 * f), top = 2.2 * Math.max(.35, .42 * k); eye.set(mix(F.x, L.x, go), mix(F.y, L.y - .10, f) + top * f * (1 - f), mix(F.z, L.z, go)); look.copy(face).lerp(chest, sm(0, .4, f)); look.y += 1.5 * sm(.62, 1, f) * soft; const turn = f * f * (3 - 2 * f); roll = (calm.matches ? 11 * (1 - f) : 11 - 371 * turn); fov = mix(74, 62, f); near = .05; blur = 2.6 * (1 - sm(0, .5, f)) * soft + 1.4 * sm(.75, 1, f) * soft;
      } else {   // 4. the bed catches you: down into it, up again, and you see her finish the move
        const b = Math.exp(-s * 3.1), dip = -.10 * Math.exp(-s * 10), hop = .17 * b * Math.abs(Math.sin(s * 6.4)) * (s < 1.6 ? 1 : 0); eye.copy(L); eye.y += dip + hop * soft + .004 * breath; eye.z += .14 * Math.exp(-s * 4); const near_ = 1 - sm(1.7, 5.2, d / k);
        look.copy(hips).setY(S.floor + 1.02 * S.u).lerp(face, .10 + .45 * near_); look.y += 1.5 * (1 - sm(.06, .62, s)) * d / 6 * 1.6 * soft; look.x += .25 * Math.exp(-s * 2.6) * Math.sin(s * 5) * soft; roll = 9 * Math.exp(-s * 2.6) * Math.sin(s * 8.5) * soft + .7 * Math.sin(raw * .45); fov = mix(mix(62, 31, sm(.05, .8, s)), 53, near_) + 9 * Math.exp(-s * 6);
        lids = .92 * sm(0, .06, s) * (1 - sm(.10, .36, s)) + .5 * sm(1.75, 1.9, s) * (1 - sm(1.94, 2.2, s)); blur = 3 * (1 - sm(.10, .60, s)) * soft + 1.2 * sm(1.76, 1.86, s) * (1 - sm(1.95, 2.35, s));
      }
    }
    cam.roll = roll * RAD; cam.fov = fov; cam.near = near; cam.blur = blur; cam.lids = lids;
  }
  const mood = (e, i) => { if (S.mood !== e) { S.mood = e; try { A.setEmotion(e, i); } catch { } } };
  // ---------- what the engine calls
  function frame(dt) {
    if (!S || S.off) return; if (A.vrm !== S.home) return close(true); head.step(dt); if (S.game) { save(); S.game.frame(dt); if (S.fresh) { S.fresh = false; try { A.vrm.humanoid.update(); A.vrm.scene.updateMatrixWorld(true); A.vrm.springBoneManager?.reset(); } catch { } } if (hb.game.won) mood('happy', .45); return; } if (S.film) return walk(dt); if (!S.n) prepare();
    save(); const C = S.C; let t = S.t;
    if (S.run) { t += dt * pace(t - S.T); if (t > C.loop[1]) { t = C.loop[1]; } S.t = t; }
    raw += dt; const g = t - S.T; let at = t;
    // at the end she keeps standing there, breathing: the last seconds run on from her first moment in the pose, blended over
    if (t >= C.loop[1] - .02) { S.idle = (S.idle || 0) + dt; const len = C.loop[1] - C.loop[0]; at = C.loop[1] - .5 * len * (1 - Math.cos(S.idle / len * PI * .8)) * .55; }
    const sees = g < 0 ? sm(.3, 1.4, t) : g < G.wind ? 1 : g < G.land ? 1 - .7 * sm(2.94, 3.25, g) : .3 + .7 * sm(4.5, 5.3, g); if (!S.eyed) { body(at, eye, 0); film(t); S.eyed = true; } body(at, eye, .86 * sees); film(t);
    mood(g < .5 ? 'neutral' : g < G.land + .5 ? 'angry' : t < C.stand ? 'neutral' : 'happy', g < G.land + .5 ? .95 : .42);
    if (S.fresh) { S.fresh = false; try { A.vrm.humanoid.update(); A.vrm.scene.updateMatrixWorld(true); A.vrm.springBoneManager?.reset(); } catch { } }
    room.follow(hips.x, hips.z); if (S.run && !S.over && t >= C.stand + 1.5) { S.over = true; ui.classList.add('over'); }
  }
  function hook() {
    if (!S || S.off || !S.eyed) return; const c = A.camera, el = A.renderer.domElement; c.position.copy(eye); c.up.set(0, 1, 0); c.lookAt(look); if (cam.roll) c.rotateZ(cam.roll); head.turn(c, q[0], v[0], v[1]); c.fov = cam.fov; c.near = cam.near; c.updateProjectionMatrix(); c.updateMatrixWorld();
    const b = cam.blur > .15 ? `blur(${cam.blur.toFixed(1)}px)` : ''; if (b !== S.blur) el.style.filter = S.blur = b; const l = cam.lids < .002 ? 0 : cam.lids; if (l !== S.lids) { S.lids = l; try { A.onLids?.(l); } catch { } }
  }

  // ---------- in and out
  const black = (to, ms) => { const b = ui.querySelector('.black'), from = getComputedStyle(b).opacity; b.style.opacity = to; return b.animate([{ opacity: from }, { opacity: to }], { duration: ms, easing: 'ease-in-out' }).finished.catch(() => { }); };
  // your eyes close: the lids slide in on their own, whatever the 3D picture does. Shut, the scene stands still behind them
  let lids = [];
  function shutEyes() {
    const me = S; S.shut = true; lids = [...ui.querySelectorAll('.lid')].map(n => { n.style.visibility = 'visible'; return n.animate([{ transform: `translateY(${n.matches('.t') ? '-' : ''}100%)` }, { transform: 'none' }], { duration: SHUT.ms, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }); }); const mine = lids;
    Promise.all(mine.map(a => a.finished)).then(() => wait(350)).then(() => { if (S !== me || lids !== mine || me.leaving) return; me.run = false; me.film?.takes.walk.stay ? heart() : (me.over = true, ui.classList.add('over')); }).catch(() => { });
  }
  // Heartbeat (heartbeat.js): behind the closed lids she is laid on the bed, then they open. `first` : started from the menu, out of the black
  // V6.43.0: Heartbeat 3 is only for characters marked 18+, never for Shibu. Until the rule is loaded the answer is no
  let adult = () => false; import('./hip-shape.js?v=62820').then(m => { adult = m.adult; }).catch(() => { });
  let hb = null; const song = makeSong(() => window.__voice);
  function lay() { S.t = 0; S.over = false; S.fresh = true; S.eyed = true; ui.classList.remove('over'); if (lying) lying.visible = false; const f = A.vrm.scene.getWorldPosition(new V()).y; S.saved = hb.begin(f).map(n => [n, new Q(), n === A.vrm.humanoid.getNormalizedBoneNode('hips') ? new V() : null]); save(); }
  async function heart(first) {
    const me = S; hb ||= makeHeartbeat({ A, V, Q, eye, look, cam, ui, room, calm, song, kick, over() { if (!S?.game) return; S.over = true; if (S.secret) { let hers = false; try { hers = !!window.__us?.done(); } catch (e) { console.warn('Just us', e); } close(false, !hers); } else ui.classList.add('over'); }, shut: slowly }); back(); me.mood = null; mood('neutral', 1); hb.level = me.level || 1; hb.like = scenes.find(me.level)?.like || 1; if (me.secret) keep(PART(), scenes.after(scenes.live(), me.level)); me.game = hb; lay(); if (!song.on) song.start();
    await Promise.all([wait(first ? 900 : 600), Promise.race([hb.load(), wait(4000)])]); if (S !== me) return; me.busy = false; hb.refresh();
    if (first) wake(); else { const mine = lids; for (const a of mine) { a.effect.updateTiming({ duration: 1300 }); a.reverse(); } await Promise.all(mine.map(a => a.finished)).catch(() => { }); if (S !== me) return; if (lids === mine) openEyes(); }
    const far = hb.arrive * 1000; if (first) await wait(Math.max(2300, far - 700)); if (S === me && !me.leaving) hb.go();
  }
  // V6.41.0: a section begins with your eyes opening: shut, a first look, almost shut again, open
  async function wake(ms = 2300) {
    const me = S; openEyes(); lids = [...ui.querySelectorAll('.lid')].map(n => { const far = x => `translateY(${n.matches('.t') ? '-' : ''}${x}%)`; n.style.visibility = 'visible'; return n.animate(calm.matches ? [{ transform: 'none' }, { transform: far(100) }] : [{ transform: 'none', easing: 'ease-out' }, { transform: far(34), offset: .30, easing: 'ease-in-out' }, { transform: far(9), offset: .46, easing: 'cubic-bezier(.45,0,.25,1)' }, { transform: far(100) }], { duration: ms, fill: 'forwards' }); }); const mine = lids; black(0, 60);
    await Promise.all(mine.map(a => a.finished)).catch(() => { }); if (S === me && lids === mine) openEyes();
  }
  // V6.41.0 Her secret: "Go to her" behind the lock in the games menu (game-hub.js). The first time "Grab and throw" and on into Heartbeat, the next time
  // Heartbeat 2, 3 and every one Sam added that is finished (V6.67.0, heart-scenes.js), then from the beginning again. This is what everybody sees: without the button "Animations" (#fp.clean), and when
  // the eyes have closed at the end it goes back to the games menu by itself. Sam's tools stay behind the button "Animation test". It moves on as soon as a Heartbeat has begun, for each character apart
  const PART = () => 'cmp_secret_part_' + (window.__betaChar?.() || '');
  window.__hubSecret = { async open() { if (!window.__us?.may()) return; song.ready(); await Promise.race([scenes.load(), wait(1500)]); const n = kept(PART(), 1); play(style, n > 1 && scenes.live().some(x => x.n === n) ? scenes.folder(n) : 'toss', true); } };
  // the same lids, slower, for the end of Heartbeat: the picture goes on behind them until they are shut
  async function slowly(ms) { const me = S; song.fade(ms + 700); lids = [...ui.querySelectorAll('.lid')].map(n => { n.style.visibility = 'visible'; return n.animate([{ transform: `translateY(${n.matches('.t') ? '-' : ''}100%)` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'forwards' }); }); const mine = lids; await Promise.all(mine.map(a => a.finished)).catch(() => { }); return S === me && lids === mine && !me.leaving; }
  function openEyes() { if (S) S.shut = false; for (const a of lids) a.cancel(); lids = []; for (const n of ui.querySelectorAll('.lid')) n.style.visibility = ''; }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function stage() {
    if (ui) return; ui = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'fp', hidden: true })); ui.innerHTML = '<div class="lid t"></div><div class="lid b"></div><div class="black"></div><button type="button" class="x">Close</button><div class="end"><button type="button" class="again">Again</button><button type="button" class="done">Done</button></div>';
    ui.querySelector('.x').onclick = ui.querySelector('.done').onclick = () => close(); ui.querySelector('.again').onclick = again;
    // V6.39.11: every finger that is not on the head, an arm or a leg can turn your view, wherever it is. The first one that really moves has it, so a
    // thumb that taps the heart, or rests there, no longer keeps the other hand from looking around
    const free = new Map(); let looks = false;
    ui.addEventListener('pointerdown', e => { if (!S || S.off || S.leaving || e.target.closest('button')) return; if (!S.game?.touch(e.pointerId, e.clientX, e.clientY)) { free.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (head.down(e.pointerId, e.clientX, e.clientY)) looks = false; } try { ui.setPointerCapture(e.pointerId); } catch { } });
    ui.addEventListener('pointermove', e => { const f = free.get(e.pointerId); if (f && !looks && Math.hypot(e.clientX - f.x, e.clientY - f.y) > 4) { if (head.state.id !== e.pointerId) { head.up(); head.down(e.pointerId, f.x, f.y); } looks = true; } head.move(e.pointerId, e.clientX, e.clientY); });
    for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) ui.addEventListener(k, e => { free.delete(e.pointerId); if (head.state.id === e.pointerId) { looks = false; head.up(e.pointerId); } }); addEventListener('blur', () => { free.clear(); looks = false; }); addEventListener('blur', () => head.up());
  }
  function rewind() { S.t = 0; openEyes(); S.idle = 0; S.over = S.eyed = false; S.fresh = true; S.run = false; S.n = S.foot = S.body = S.lay = null; if (lying) lying.visible = false; ui.classList.remove('over'); }
  async function again() { if (!S || S.busy) return; const me = S; if (S.game) { S.busy = true; await black(1, 260); if (S === me) { openEyes(); heart(true); } return; } S.busy = true; await black(1, 260); if (S !== me) return; back(); rewind(); await wait(450); if (S !== me) return; S.busy = false; S.run = true; black(0, 900); }
  async function play(name = style, scene = 'throw', secret = false) {
    if (S || !A.vrm || !A.mixer || document.body.matches('.dance,.dancepick,.kara-on') || A.camHook || window.__poseEdit?.on || scene.startsWith('heart') && +scene.slice(5) > 2 && !adult()) return false; style = name; shut(); stage(); ui.hidden = false; ui.classList.toggle('clean', secret); const me = S = { home: A.vrm, off: true, busy: true, secret, level: +scene.match(/^heart(\d+)$/)?.[1] || 1 }, beats = scene.startsWith('heart'); if (beats || scene === 'toss') song.start();
    document.body.classList.add('fp-on'); try { document.activeElement?.blur?.(); } catch { }
    const got = Promise.all([beats ? {} : files[scene] || fetch(new URL('./scenes/' + scene + '.json?v=62823', import.meta.url)).then(r => { if (!r.ok) throw Error('take'); return r.json(); }), black(1, 420)]);
    try { const film = files[scene] = (await got)[0]; if (beats) { } else if (scene !== 'throw') S.film = film; else data = film; S.lit = room.on; await room.enter(); } catch (e) { console.warn('First person', e); if (S === me) close(true); return false; }
    if (S !== me || A.vrm !== me.home) { if (S === me) close(true); return false; }
    try { if (A.performing) A.stopPerform(); A.kickCam = A.grabCam = A.closeCam = null; } catch { } S.lift = [A.liftT || 0, A.zoomT || 1]; A.setLift(0, 1); S.near = A.camera.near; S.frame = A.framing; if (!A.isOnIdle) A.backToIdle?.(.1); A.performing = 'fp_scene'; rewind(); S.off = false; A.camHook = hook;
    if (beats) { heart(true); return true; }
    await wait(900); if (S !== me) return false; S.busy = false; S.run = true; if (scene === 'toss') wake(); else black(0, 1100); return true;
  }
  async function close(now, menu) {   // menu: behind the closed eyes back into the games menu
    const me = S; if (!me || me.leaving) return; me.leaving = true; song.stop(); if (!now) await black(1, 320); openEyes(); hb?.end(); back(); S = null; head.reset(); if (lying) lying.visible = false; if (A.camHook === hook) A.camHook = null; if (A.performing === 'fp_scene') A.performing = null;
    const c = A.camera; c.up.set(0, 1, 0); c.fov = 28; if (me.near) c.near = me.near; c.updateProjectionMatrix(); A.renderer.domElement.style.filter = ''; try { A.onLids?.(0); A.setEmotion('neutral', 1); if (me.lift) A.setLift(...me.lift); if (me.frame) A.setFraming(me.frame); A.backToIdle?.(.1); } catch { }
    room.leave(!!me.lit); requestAnimationFrame(() => { try { A.vrm?.springBoneManager?.reset(); } catch { } }); document.body.classList.remove('fp-on'); if (!now) { await wait(menu ? 1000 : 350); if (menu && !S) try { await Promise.race([window.__hub?.open(), wait(1600)]); } catch { } await black(0, 500); } else ui.querySelector('.black').style.opacity = 0; if (!S) ui.hidden = true;
  }
  // ---------- the button and its little menu
  // V6.67.0 Your Scenes: only the Heartbeats. The three stay; "+" makes a blank one more with all the same tools, and those have a bin. ("The grab", "Walk to me" and "Thrown" have
  // no button any more; "Grab and throw" is the way in behind the lock. They can still be started with __fp.play('walk', 'throw') and the like.)
  let sure = 0, working = false; const tools = () => import('./heart-moves.js?v=6690'), note = (t, key) => { menu.querySelector('p').textContent = t; menu.querySelector('.fpkey').hidden = !key; };
  const el = (c, text, run, name) => { const b = document.createElement('button'); b.type = 'button'; b.className = c; b.textContent = text; if (name) b.setAttribute('aria-label', name); b.onclick = run; b.disabled = working; return b; };
  function rows() {
    const box = menu.querySelector('.list'), l = scenes.all().filter(x => x.n < 3 || adult()), plus = menu.querySelector('.fpadd'); box.textContent = ''; plus.hidden = !adult(); plus.disabled = working;
    for (const x of l) {
      const r = document.createElement('div'), t = scenes.title(x.n), home = scenes.only(x.n); r.className = 'row'; box.append(r);
      if (sure === x.n) { const q = document.createElement('span'); r.classList.add('ask'); q.textContent = home ? `Delete ${t}?` : `Delete ${t} for everyone?`; r.append(q, el('fpgo two', 'Keep', () => { sure = 0; note(''); rows(); }), el('fpgo red', 'Delete', () => bin(x.n))); continue; }
      const go = el('fpgo', t, () => { shut(); play(style, scenes.folder(x.n)); }, 'Play ' + t), hint = home ? 'New, only on this phone' : x.done ? '' : 'Not finished, not in the game yet'; if (hint) { const s = document.createElement('small'); s.textContent = hint; go.append(s); } r.append(go);
      if (x.n > scenes.FIXED) { const trash = el('bin', '', () => { sure = x.n; note(''); rows(); }, 'Delete ' + t); trash.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7h15M9.500 7V4.500h5V7M6.500 7l.8 12.500h9.400L17.500 7M10.300 10.500v5.500M13.700 10.500v5.500"/></svg>'; r.append(trash); }
    }
  }
  function more() { if (working) return; sure = 0; try { const x = scenes.create(); rows(); note(`${scenes.title(x.n)} is blank. Play it, tap "Animations" and fill it. "Save" puts it into the app.`); } catch { note('No space left to keep it on this phone.'); } menu.scrollTop = menu.scrollHeight; }
  async function bin(n) {
    if (working) return; working = true; note('Deleting…'); rows(); const m = await tools(), home = scenes.only(n), k = home ? '' : await m.key.get(); if (!home && !k) { working = false; rows(); return note('GitHub needs your key for this.', true); }
    let say = '', ask = false; try { await m.remove(n, k); sure = 0; if (!home) say = 'Deleted. Gone for everyone in one or two minutes.'; } catch (e) { console.warn('Delete scene', e); say = e?.friendly ? e.message : 'No connection to GitHub. Try again.'; if (e?.key) { ask = true; await m.key.set(''); } }
    working = false; note(say, ask); rows();
  }
  function open() {
    song.ready(); if (!menu) {
      menu = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'fpmenu', className: 'glass shut' })); menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-label', 'Heartbeat');
      menu.innerHTML = '<b>Heartbeat</b><div class="list"></div><p role="status"></p><div class="fpkey" hidden><input type="password" placeholder="Paste the GitHub key" aria-label="GitHub key" autocomplete="off" autocapitalize="none" spellcheck="false"><button type="button">Use key</button></div><button type="button" class="fpadd">+ New scene</button>';
      menu.querySelector('.fpadd').onclick = more; menu.querySelector('.fpkey button').onclick = async () => { const f = menu.querySelector('.fpkey input'), k = f.value.trim(), m = await tools(); if (!m.key.looks(k)) { menu.querySelector('p').textContent = 'That is not a GitHub key.'; return; } await m.key.set(k); f.value = ''; if (sure) bin(sure); };
      document.addEventListener('pointerdown', e => { if (!menu.classList.contains('shut') && !menu.contains(e.target) && !btn.contains(e.target)) shut(); }, true);
    }
    if (!working) { sure = 0; note(''); rows(); scenes.load().then(() => { if (!working && !sure) rows(); }); }
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.remove('shut')));
  }
  const shut = () => menu?.classList.add('shut'); btn.onclick = () => { try { navigator.vibrate?.(8); } catch { } menu && !menu.classList.contains('shut') ? shut() : open(); };
  return window.__fp = { play, close, song, undo: back, frame, head, get on() { return !!S; }, get state() { return S; }, eye, look, seek(t) { if (S) { S.run = false; S.t = t; } } };
}
