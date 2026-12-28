// V6.34.4 Sway (TEST): push her shoulder, chest or waist with your finger. She gives way, her hips shift, her knees bend a little, and she swings back.
// - Made like her head (hold-head.js): a push, a soft limit, a spring back. No reactions, no words, no cases.
// - Her feet never leave the floor and never slide: hips move, the legs are bent to fit (reach() of hold-hands.js). The limit keeps her weight over
//   her feet, so she never needs a step.
// - Where you push decides how: high up her back bends more, low down her hips go more, off to one side she turns. Her torso is one piece: a touch
//   anywhere on it pushes her upper body, never a single part of it.
// - V6.34.5: 40 % less movement (REACH). A shoulder doesn't make her lean, it turns her: that shoulder goes back, the other comes forward, and
//   her neck takes the turn back so she keeps looking at you. One movement, one limit (TURN).
// - It runs before the hand rule and before body contact, on top of whatever she is doing. Same places as the rest (may()), no cost while untouched.
import { may, clamp, smooth, ease, rig, reach, turn, place } from './hold-hands.js?v=6344';
export const soft = (x, y) => { const d = Math.hypot(x, y), k = d > 1e-6 ? Math.tanh(d) / d : 1; return [x * k, y * k]; };   // never further than 1, in any direction
export function swing(x, v, to, k, damp, dt) { v += ((to - x) * k - 2 * damp * Math.sqrt(k) * v) * dt; return [x + v * dt, v]; }

export const REACH = .6, TURN = .38;   // how far she goes: 1 was V6.34.4; and how far a shoulder turns her, in radians
// A shoulder: away from you or in toward her neck pushes it back (1), toward you or outward brings it forward (-1). side: 1 on the right of the screen
export const shoulder = (dx, up, side) => side * Math.tanh(up - dx * side);

let C = null, press = null, swallow = 0, saved = null, warned = false;
const off = /[?&]nohold/.test(typeof location === 'undefined' ? '' : location.search);
const oops = e => { if (!warned) console.warn('sway', e); warned = true; undo(); C = null; press = null; };
// Is the finger on her torso or a shoulder? Returns how high (0 hips, 1 neck) and how far to her side, in half shoulder widths
function hit(a, x, y) {
  const b = a.bones, l = b.leftUpperArm, r = b.rightUpperArm, top = b.neck || b.head; if (!l || !r || !b.hips || !top) return null;
  const V = b.hips.position.constructor, px = v => { v.project(a.camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }, at = o => px(place(o, new V()));
  const h = at(b.hips), n = at(top), L = at(l), R = at(r), w = Math.hypot(L[0] - R[0], L[1] - R[1]) / 2, tall = Math.hypot(n[0] - h[0], n[1] - h[1]), half = Math.max(w, tall * .26);
  const ux = (n[0] - h[0]) / tall, uy = (n[1] - h[1]) / tall, up = ((x - h[0]) * ux + (y - h[1]) * uy) / tall, side = (x - h[0]) * -uy + (y - h[1]) * ux;   // side: to the right on the screen
  if (up < -.14 || up > 1.02 || Math.abs(side) > half * (up > .62 ? 1.3 : 1)) return null;
  return { high: clamp(up), side: clamp(side / half, -1.2, 1.2), shoulder: up > .6 && Math.abs(side) > w * .55 };
}
if (typeof window !== 'undefined' && window.addEventListener && !off) {
  const on = (n, f) => window.addEventListener(n, f, { capture: true });
  on('pointerdown', e => {   // after her hands and her head: they come first
    if (C?.held || window.__hold?.state?.held || window.__holdHead?.state?.held || !e.isPrimary || e.button > 0 || e.target?.id !== 'stage') return;
    try {
      const a = window.__av; if (!may(a)) return; const t = hit(a, e.clientX, e.clientY); if (!t) return;
      C = { a: [0, 0], s: [0, 0], b: [0, 0], q: [0, 0], turn: 0, tv: 0, high: t.high, side: t.side, ...C, vrm: a.vrm, held: true, moved: false, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now(), th: t.high, ts: t.side, sh: t.shoulder };
      const V = a.gaze.position.constructor; C.right = new V(1, 0, 0).transformDirection(a.camera.matrixWorld).setY(0).normalize(); C.away = new V(0, 1, 0).cross(C.right).normalize();
      C.px = place(a.bones.head, new V()).distanceTo(a.camera.position) * 2 * Math.tan(a.camera.fov * Math.PI / 360) / a.camera.zoom / innerHeight; press = e.pointerId; a.activity?.();
    } catch (x) { oops(x); }
  });
  on('pointermove', e => { if (press !== e.pointerId) return; e.stopImmediatePropagation(); if (!C) return; C.x = e.clientX; C.y = e.clientY; if (Math.hypot(C.x - C.x0, C.y - C.y0) > 9) C.moved = true; });
  for (const n of ['pointerup', 'pointercancel']) on(n, e => { if (press !== e.pointerId) return; press = null; if (C) { if (C.moved || performance.now() - C.t0 > 350) swallow = performance.now(); C.held = false; } });
  on('click', e => { if (swallow && performance.now() - swallow < 400 && e.target?.id === 'stage') { e.stopImmediatePropagation(); e.preventDefault(); } swallow = 0; });
  window.addEventListener('blur', () => { press = null; if (C) C.held = false; });
}
export function undo() { if (saved) { saved.bone.position.copy(saved.at); saved = null; } }
export function frame(a, dt) {
  if (!C) return; if (C.vrm !== a.vrm) { C = null; press = null; saved = null; return; } if (!(dt > 0)) return;
  try { work(a, Math.min(dt, .05)); } catch (e) { oops(e); }
}
function work(a, dt) {
  const c = C, m = rig(a), v = m.v, q = m.q, b = a.bones, hips = b.hips; if (c.held && !may(a)) c.held = false;
  hips.updateWorldMatrix(true, true); for (const g of m.legs) { place(g.w, g.at); g.w.getWorldQuaternion(g.rot); }
  const arm = m.arms.left ? place(m.arms.left.u, v[12]).distanceTo(place(m.arms.left.e, v[13])) + v[13].distanceTo(place(m.arms.left.w, v[14])) : .5;
  // your finger: sideways pushes sideways, up the screen pushes away from you, down pulls toward you
  let to = [0, 0], spin = 0;
  if (c.held && c.moved) { const k = c.px / (.42 * arm), dx = (c.x - c.x0) * k, up = (c.y0 - c.y) * k * .8;
    if (c.sh) spin = TURN * shoulder(dx, up, Math.sign(c.ts)); else { to = soft(dx, up).map(x => x * REACH); spin = .3 * (clamp(c.ts, -1, 1) * to[1] - .25 * to[0] * smooth(Math.abs(c.ts))); }
    a.nextMomentAt = Math.max(a.nextMomentAt || 0, performance.now() / 1000 + 3); }
  c.high = ease(c.high, c.th, 8, dt);
  const n = Math.ceil(dt / .008), h = dt / n, k = c.held ? 70 : 42, damp = c.held ? .8 : .36;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 2; j++) { [c.a[j], c.s[j]] = swing(c.a[j], c.s[j], to[j], k, damp, h); [c.b[j], c.q[j]] = swing(c.b[j], c.q[j], c.a[j], 110, .75, h); }   // a: her upper body, b: her hips, a moment later
    [c.turn, c.tv] = swing(c.turn, c.tv, spin, k, damp + .1, h);
  }
  if (!c.held && [...c.a, ...c.b, c.turn].every(x => Math.abs(x) < .003) && [...c.s, ...c.q, c.tv].every(x => Math.abs(x) < .015)) { C = null; return; }
  // hips: shift, and sink as far as the legs need
  saved = { bone: hips, at: (c.keep ||= hips.position.clone()).copy(hips.position) }; const far = Math.hypot(...c.b), go = (.2 - .07 * c.high) * arm;
  const move = v[18].copy(c.right).multiplyScalar(c.b[0] * go).addScaledVector(c.away, c.b[1] * go * .7); move.y = -.035 * arm * far;
  let drop = 0; for (const g of m.legs) { const u = place(g.u, v[13]).add(move), L = (g.e.position.length() + g.w.position.length()) * hips.getWorldScale(v[14]).x * .996, x = u.x - g.at.x, z = u.z - g.at.z; drop = Math.max(drop, u.y - g.at.y - Math.sqrt(Math.max(0, L * L - x * x - z * z))); }
  move.y -= drop; hips.parent.getWorldQuaternion(q[4]).invert(); hips.position.add(move.applyQuaternion(q[4]).multiplyScalar(1 / (hips.parent.getWorldScale(v[14]).x || 1))); hips.updateWorldMatrix(false, true);
  for (const g of m.legs) { reach(m, g, g.at, v[21].set(0, 0, a.S || 1).applyQuaternion(g.rot), .15 * Math.min(1, far * 3)); g.w.quaternion.copy(q[4].copy(g.e.getWorldQuaternion(q[5])).invert().multiply(g.rot)); g.w.updateWorldMatrix(false, true); }
  // back: bends away from your finger and turns; the neck takes part of it back
  const back = [b.spine, b.chest, b.upperChest].filter(Boolean), bend = (.07 + .15 * c.high) / (back.length || 1), fwd = v[16].copy(c.away), side = v[17].copy(c.right);
  const lean = (o, s) => { turn(m, o, q[6].setFromAxisAngle(fwd, c.a[0] * s)); turn(m, o, q[6].setFromAxisAngle(side, -c.a[1] * s)); };
  for (const o of back) { lean(o, bend); turn(m, o, q[6].setFromAxisAngle(m.up, c.turn / back.length)); o.updateWorldMatrix(false, false); }
  if (b.neck) { b.neck.updateWorldMatrix(true, false); lean(b.neck, -bend * back.length * .45); turn(m, b.neck, q[6].setFromAxisAngle(m.up, -c.turn * .8)); }
  hips.updateWorldMatrix(false, true);
}
if (typeof window !== 'undefined') window.__holdSway = { undo, frame, get state() { return C; } };
