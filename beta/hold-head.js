// V6.34.1 Head Pats (TEST): put a finger on her head and move it. Her head follows a little and springs back; stroke her hair and she enjoys it.
// - Your finger rubs, it doesn't grab: it takes her head along for a bit, then slides over her hair (STICK). So nobody can wrench her head around.
// - Where you touch decides how it turns: on top it tips to the side, on her face it turns, on her chin it lifts. That is one line of
//   mechanics (lever times pull), not a list of cases. Every direction ends softly at what a neck can do (LIMIT).
// - It is added after the engine has turned her head to you, so she keeps her eyes on you, talks on, and her hair swings by itself.
// - Someone close closes her eyes and leans into it; a friend smiles; a stranger, or anyone angry, moves her head away from your finger.
// - Same rules as for her hands (hold-hands.js): only where she stands and talks with you, a tap is still a tap, no cost while nobody touches her.
import { may, clamp, smooth, ease } from './hold-hands.js?v=6344';
export const STICK = .8, LIMIT = { yaw: .42, down: .34, up: .24, roll: .3 };
export const soft = (x, l) => l * Math.tanh(x / l);
export const pose = (yaw, pitch, roll) => [soft(yaw, LIMIT.yaw), soft(pitch, pitch > 0 ? LIMIT.down : LIMIT.up), soft(roll, LIMIT.roll)];
export function swing(x, v, to, k, damp, dt) { v += ((to - x) * k - 2 * damp * Math.sqrt(k) * v) * dt; return [x + v * dt, v]; }

let C = null, press = null, swallow = 0, M = null, warned = false;
const off = /[?&]nohold/.test(typeof location === 'undefined' ? '' : location.search), close = () => clamp(((window.__bond?.stage || 1) - 1) / 5);
const oops = e => { if (!warned) console.warn('head pats', e); warned = true; C = null; press = null; };
function memory(a) {
  if (M?.vrm === a.vrm) return M; const V = a.gaze.position.constructor, Q = a.vrm.scene.quaternion.constructor;
  return M = { vrm: a.vrm, v: Array.from({ length: 16 }, () => new V()), q: Array.from({ length: 5 }, () => new Q()), up: new V(0, 1, 0), at: new V(), r: .12, eyes: ['leftEye', 'rightEye'].map(n => a.vrm.humanoid.getNormalizedBoneNode(n)).filter(Boolean) };
}
// the middle of her skull and its size, from where her eyes are
function skull(a, m) {
  const h = a.bones.head, [p, u, e, t] = m.v; h.updateWorldMatrix(true, false); p.setFromMatrixPosition(h.matrixWorld); u.set(0, 1, 0).transformDirection(h.matrixWorld);
  let high = .08; if (m.eyes.length) { e.set(0, 0, 0); for (const b of m.eyes) e.add(t.setFromMatrixPosition(b.matrixWorld)); high = clamp(e.multiplyScalar(1 / m.eyes.length).sub(p).dot(u), .045, .13); }
  m.r = clamp(high * 2, .11, .19); m.at.copy(p).addScaledVector(u, high * 1.4); return m;
}
function ray(a, x, y, m) { const c = a.camera, d = m.v[5]; d.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5).unproject(c).sub(c.position).normalize(); return d; }
function aim(a, m, out) { const d = ray(a, C.x, C.y, m), c = a.camera.position; return out.copy(c).addScaledVector(d, m.v[6].copy(C.grab).sub(c).dot(C.normal) / Math.max(.05, d.dot(C.normal))); }

if (typeof window !== 'undefined' && window.addEventListener && !off) {
  const on = (n, f) => window.addEventListener(n, f, { capture: true });
  on('pointerdown', e => {
    if (C?.held || window.__hold?.state?.held || window.__holdSway?.state?.held || !e.isPrimary || e.button > 0 || e.target?.id !== 'stage') return;
    try {
      const a = window.__av; if (!may(a) || !a.bones.head) return; const m = skull(a, memory(a)), c = a.camera.position, d = ray(a, e.clientX, e.clientY, m), to = m.v[7].copy(m.at).sub(c), t = to.dot(d), miss = to.lengthSq() - t * t, r = m.r * 1.12;
      if (t < 0 || miss > r * r) return;
      const V = m.at.constructor, was = C; C = { a: [0, 0, 0], s: [0, 0, 0], pet: 0, stir: 0, shy: 0, eye: 0, n: 0, ...was, vrm: a.vrm, held: true, moved: false, id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now(), age: 0, speed: 0,
        grab: d.clone().multiplyScalar(t - Math.sqrt(r * r - miss)).add(c), normal: a.camera.getWorldDirection(new V()), pull: new V(), last: new V() };
      C.lever = C.grab.clone().sub(m.v[0]); C.anchor = C.grab.clone(); C.last.copy(C.grab); press = e.pointerId; a.activity?.();
    } catch (x) { oops(x); }
  });
  on('pointermove', e => { if (press !== e.pointerId) return; e.stopImmediatePropagation(); if (!C) return; C.x = e.clientX; C.y = e.clientY; if (Math.hypot(C.x - C.x0, C.y - C.y0) > 9) C.moved = true; });
  for (const n of ['pointerup', 'pointercancel']) on(n, e => { if (press !== e.pointerId) return; press = null; if (C) { if (C.moved || performance.now() - C.t0 > 350) swallow = performance.now(); C.held = false; } });
  on('click', e => { if (swallow && performance.now() - swallow < 400 && e.target?.id === 'stage') { e.stopImmediatePropagation(); e.preventDefault(); } swallow = 0; });
  window.addEventListener('blur', () => { press = null; if (C) C.held = false; });
}

function turn(m, b, r) { const p = m.q[0], i = m.q[1]; b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(p); i.copy(p).invert(); b.quaternion.premultiply(p).premultiply(r).premultiply(i).normalize(); }
export function frame(a, dt) {
  if (!C) return; if (C.vrm !== a.vrm) { C = null; press = null; return; } if (!(dt > 0)) return;
  try { work(a, Math.min(dt, .05)); } catch (e) { oops(e); }
}
function work(a, dt) {
  const c = C, m = memory(a), v = m.v, b = a.bones, R = m.r, near = close(), angry = clamp(a.emoW?.angry || 0), welcome = clamp((near - .25) / .35) * (1 - angry); c.age += dt;
  if (c.held && !may(a)) c.held = false;
  // her own axes: up, forward, and from her right to her left
  const fwd = v[8].set(0, 0, a.S || 1).transformDirection((b.upperChest || b.chest || b.spine || b.hips).matrixWorld).setY(0).normalize(), side = v[9].crossVectors(m.up, fwd);
  let want = [0, 0, 0];
  if (c.held && c.moved) {
    const f = aim(a, m, v[10]); c.speed = ease(c.speed, f.distanceTo(c.last) / R / dt, 12, dt); c.last.copy(f);
    const d = c.pull.subVectors(f, c.anchor), far = d.length(), max = STICK * R; if (far > max) { c.anchor.addScaledVector(d, 1 - max / far); d.multiplyScalar(max / far); }   // past this the finger slides
    const w = v[11].crossVectors(c.lever, d).multiplyScalar(1 / Math.max(c.lever.lengthSq(), R * R)); want = pose(w.dot(m.up), w.dot(side), w.dot(fwd));
    a.nextMomentAt = Math.max(a.nextMomentAt || 0, performance.now() / 1000 + 3);
  } else c.speed = ease(c.speed, 0, 8, dt);
  // stroking: slow movement that goes on for a while. A quick rub or a shove isn't one
  c.stir = ease(c.stir, c.held && c.speed > .25 && c.speed < 9 ? 1 : 0, c.held ? 1.5 : 5, dt); const gentle = smooth((c.stir - .4) / .45);
  c.pet = ease(c.pet, gentle * welcome, gentle > c.pet ? 2.2 : 1.1, dt); c.shy = ease(c.shy, c.held && c.moved ? gentle * (1 - welcome) : 0, 2.4, dt); c.n += dt;
  const at = Math.sign(c.lever.dot(side)) || 1, tip = Math.abs(c.lever.dot(side)) > .2 * R ? at : 0;
  if (c.pet > .01) { want[2] -= .09 * c.pet * (tip || Math.sin(c.n * 1.3)); want[1] += .07 * c.pet; want[2] += .025 * c.pet * Math.sin(c.n * 2.1); }   // into your hand
  if (c.shy > .01) { want[2] += .12 * c.shy * (tip || 1); want[1] -= .06 * c.shy; want[0] -= .1 * c.shy * (tip || 1); }   // out from under it
  const n = Math.ceil(dt / .008), h = dt / n, k = c.held ? 95 : 70, damp = c.held ? .8 : .5;
  for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) [c.a[j], c.s[j]] = swing(c.a[j], c.s[j], want[j], k, damp, h);
  c.eye = ease(c.eye, c.held && c.age < .7 ? 1 : 0, 6, dt);
  if (!c.held && c.pet + c.shy + c.eye < .01 && c.a.every(x => Math.abs(x) < .002) && c.s.every(x => Math.abs(x) < .01)) { C = null; return; }
  // the neck and head carry it, the upper back joins in a little
  const back = b.upperChest || b.chest || b.spine, parts = [[back, .14], [b.neck, .36], [b.head, b.neck ? .64 : 1]];
  for (const [o, share] of parts) if (o) for (let j = 0; j < 3; j++) turn(m, o, m.q[2].setFromAxisAngle(j === 0 ? m.up : j === 1 ? side : fwd, c.a[j] * share));
  b.head.updateWorldMatrix(true, true);
}
export function face(a, b) {
  if (!C) return; const c = C, near = close(), add = (n, v) => { if (v > .001) b[n] = Math.min(1, (b[n] || 0) + v); };
  const shut = c.pet * smooth((near - .5) / .3), had = Math.min(1, (b.happy || 0));
  if (shut > .01) { b.blink = Math.max(b.blink || 0, clamp(shut * 1.15) * (1 - .5 * had)); if (b.surprised) b.surprised *= 1 - shut; }
  if (a.has('relaxed')) { b.happy = had * (1 - .6 * shut); add('relaxed', .5 * c.pet); } add('happy', .22 * c.pet * (1 - .5 * shut));
  if (a.has('browInnerUp')) add('browInnerUp', .45 * c.shy); else if (a.has('surprised')) add('surprised', .16 * c.shy); add('angry', .18 * c.shy * (1 - near));
}
// a glance up at your finger when it lands
export function gaze(a) { if (C && C.eye > .01 && C.last) a.gaze.position.lerp(C.last, C.eye * .35); }
if (typeof window !== 'undefined') window.__holdHead = { frame, face, gaze, get state() { return C; } };
