// V6.28.12 Test moves: exercises to see how a character bends. V6.28.14: four for the arms. Their buttons are in the physics studio,
// under Body shape (smart-jiggle.js), and work for the same characters as the body physics.
//
// The moves are not recordings. They are worked out for the character on stage, from the length of her own legs: her feet stay
// where they are, her hips go where the legs allow. Like any other clip they are handed to the engine, once per character.
// In the studio its own cameras stay in charge. Anywhere else the camera glides around to her side on an arc, because from the
// front you can't see a bend, and hands itself back.
import { adult } from './hip-shape.js?v=62820';

const D = Math.PI / 180, FPS = 20, ez = x => (x = Math.min(1, Math.max(0, x)), x * x * x * (x * (6 * x - 15) + 10));
const mul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const inv = q => [-q[0], -q[1], -q[2], q[3]], rot = (q, v) => mul(mul(q, [v[0], v[1], v[2], 0]), inv(q)).slice(0, 3);
const X = a => [Math.sin(a * D / 2), 0, 0, Math.cos(a * D / 2)], Y = a => [0, Math.sin(a * D / 2), 0, Math.cos(a * D / 2)], Z = a => [0, 0, Math.sin(a * D / 2), Math.cos(a * D / 2)];

// down: seconds to go down, hold, up, rest. k: how far down she is (0 to 1)
export const MOVES = {
  toe: { label: 'Toe touch', reps: 1, down: 2.2, hold: 2, up: 2, rest: .7 },
  squat: { label: 'Squat', reps: 3, down: 1.25, hold: .45, up: 1, rest: .35 },
  front: { label: 'Arms front', arms: true, reps: 2, down: 1.5, hold: .8, up: 1.4, rest: .4 },
  side: { label: 'Arms up', arms: true, reps: 2, down: 1.8, hold: 1, up: 1.7, rest: .4 },
  press: { label: 'Press', arms: true, reps: 2, down: 2, hold: .7, up: 1.8, rest: .4 },
  pull: { label: 'Pulldown', arms: true, reps: 3, down: 1.2, hold: .4, up: 1.3, rest: .3, lead: 1.5 },   // lead: getting the arms up first, and down again at the end
};
export const length = m => .5 + 2 * (m.lead || 0) + m.reps * (m.down + m.hold + m.up + m.rest);
export function depth(m, t) {
  t -= .5 + (m.lead || 0); const one = m.down + m.hold + m.up + m.rest; if (t <= 0 || t >= m.reps * one) return 0; t %= one;
  return t < m.down ? ez(t / m.down) : t < m.down + m.hold ? 1 : 1 - ez((t - m.down - m.hold) / m.up);
}
// how far the arms are in the exercise at all (only where there is a lead)
export function ready(m, t) { return m.lead ? ez((t - .3) / m.lead) * ez((length(m) - .2 - t) / m.lead) : 1; }
const slerp = (a, b, u) => { let c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]; const g = c < 0 ? -1 : 1; c = Math.min(1, c * g); const o = Math.acos(c), s = Math.sin(o), x = s < 1e-4 ? 1 - u : Math.sin((1 - u) * o) / s, y = (s < 1e-4 ? u : Math.sin(u * o) / s) * g, q = a.map((v, i) => v * x + b[i] * y), l = Math.hypot(...q); return q.map(v => v / l); };
const unit = x => Math.min(1, Math.max(0, x));
// one arm: how the upper arm is turned, seen from her chest, and the elbow. g: 1 left, -1 right
function arm(kind, k, g, on) {
  if (kind === 'front') return [mul(X(-92 * k), Z(-g * 76)), Y(-g * (12 - 6 * k))];
  if (kind === 'side') return [mul(Z(g * (-76 + 152 * k)), X(-70 * unit(k * 1.4 - .3))), Y(-g * (12 - 6 * k))];
  if (kind === 'press') { const a = ez(k / .45), b = ez((k - .4) / .6); return [mul(mul(Y(-g * 18 * a), Z(g * (-76 + 70 * a + 74 * b))), X(-80 * a)), Y(-g * (12 + 90 * a * (1 - b)))]; }
  return [slerp(Z(-g * 76), mul(mul(Y(-g * 14), Z(g * (64 - 112 * k))), X(-80)), on), Y(-g * (12 + (4 + 104 * k) * on))];
}
// One moment: the turn of every bone, in the app's own convention (facing +z, arms out at rest), and where her hips are.
// legs: { left: [hip joint from the hips, knee from there, ankle from there], right: ... }, spine: which of the three bones she has
export function pose(kind, k, legs, spine, on = 1) {
  const arms = MOVES[kind].arms, kk = k; if (arms) k = 0;   // the arm exercises are done standing
  const toe = kind === 'toe', q = {}, lean = (toe ? 96 : 38) * k, each = (toe ? 74 : 2) * k / Math.max(1, spine.length); let trunk = lean;
  q.hips = X(lean); for (const b of spine) { q[b] = X(each); trunk += each; }
  q.neck = X((toe ? 12 : -14) * k); q.head = X((toe ? 6 : -14) * k);
  const at = [0, 0, 0], was = [0, 0, 0];
  for (const [s, g] of [['left', 1], ['right', -1]]) {
    const out = toe ? 0 : 16 * k, thigh = mul(Y(g * out), mul(X(toe ? 7 * k : -84 * k), Z(g * (toe ? 3 : 5 + 14 * k)))), knee = X(toe ? 0 : 112 * k), shin = mul(thigh, knee);
    q[s + 'UpperLeg'] = mul(inv(q.hips), thigh); q[s + 'LowerLeg'] = knee; q[s + 'Foot'] = mul(inv(shin), Y(g * out));
    if (arms) [q[s + 'UpperArm'], q[s + 'LowerArm']] = arm(kind, kk, g, on); else { const hang = mul(X((toe ? -10 : -78) * k), Z(-g * (toe ? 74 + 8 * k : 74 + 2 * k))); q[s + 'UpperArm'] = mul(X(-trunk), hang); q[s + 'LowerArm'] = Y(-g * (12 - 8 * k)); } q[s + 'Shoulder'] = [0, 0, 0, 1];
    for (const f of ['Index', 'Middle', 'Ring', 'Little']) for (const [j, c] of [['Proximal', 14], ['Intermediate', 18], ['Distal', 10]]) q[s + f + j] = Z(-g * c * (1 - .6 * k));
    const [a, b, c] = legs[s], now = [rot(q.hips, a), rot(thigh, b), rot(shin, c)]; for (let i = 0; i < 3; i++) { at[i] += (now[0][i] + now[1][i] + now[2][i]) / 2; was[i] += (a[i] + b[i] + c[i]) / 2; }
  }
  return { q, move: [0, was[1] - at[1], was[2] - at[2]] };   // hips move by this, so the ankles stay
}

function build(a, kind) {
  const m = MOVES[kind], H = a.vrm.humanoid, n = b => H.getNormalizedBoneNode(b), all = Object.values(a.clips || {}), some = all[0]; if (!some) return null;
  const Q = some.tracks.find(t => t.name.endsWith('.quaternion'))?.constructor, P = all.flatMap(c => c.tracks).find(t => t.name.endsWith('.position'))?.constructor; if (!Q || !P) return null;
  const flip = a.S === -1, p = b => { const v = n(b).position; return flip ? [-v.x, v.y, -v.z] : [v.x, v.y, v.z]; }, legs = {};
  for (const s of ['left', 'right']) { if (!['UpperLeg', 'LowerLeg', 'Foot'].every(b => n(s + b))) return null; legs[s] = [p(s + 'UpperLeg'), p(s + 'LowerLeg'), p(s + 'Foot')]; }
  const spine = ['spine', 'chest', 'upperChest'].filter(n), N = Math.round(length(m) * FPS) + 1, T = Array.from({ length: N }, (_, i) => i / FPS), rest = a.hipsRest, tr = {}, pos = [];
  for (const t of T) { const o = pose(kind, depth(m, t), legs, spine, ready(m, t)); for (const [b, v] of Object.entries(o.q)) if (n(b)) (tr[b] ||= []).push(...(flip ? [-v[0], v[1], -v[2], v[3]] : v)); const f = flip ? -1 : 1; pos.push(rest.x + f * o.move[0], rest.y + o.move[1], rest.z + f * o.move[2]); }
  const clip = new some.constructor('move_' + kind, T[N - 1], [...Object.entries(tr).map(([b, v]) => new Q(n(b).name + '.quaternion', T, v)), new P(n('hips').name + '.position', T, pos)]);
  clip.userData = { once: true }; return clip;
}

// ---------- the camera: around her on an arc, so it never comes close to her on the way
let cam = null;
function shoot(a) {
  const l = a.camLook, p = a.camera.position; if (!l) return; cam = { yaw: Math.atan2(p.x - l.x, p.z - l.z) / D, dist: Math.hypot(p.x - l.x, p.z - l.z), up: p.y - l.y, look: l.clone(), pos: p.clone(), to: 116, home: false, seen: a.performing };
}
function tick(a, dt) {
  if (!cam) return; if (!a.performing || a.performing !== cam.seen) { if (cam.home && a.performing) { cam = null; return; } cam.home = true; cam.seen = a.performing; }
  const hy = a.headY || 1.45, full = (a.camera.aspect < .8 ? 2.3 : 1.9) / (2 * Math.tan(a.camera.fov * D / 2)), upper = cam.home && a.camTarget0;
  const k = 1 - Math.exp(-dt * 2.6), to = cam.home ? 0 : cam.to, dist = upper ? upper.dist : full * Math.max(.8, hy / 1.55) * 1.06, up = upper ? upper.up : hy * .12, ly = upper ? upper.y : hy * .43, lz = cam.home ? 0 : hy * .1;
  cam.yaw += (to - cam.yaw) * k; cam.dist += (dist - cam.dist) * k; cam.up += (up - cam.up) * k; cam.look.x += -cam.look.x * k; cam.look.y += (ly - cam.look.y) * k; cam.look.z += (lz - cam.look.z) * k;
  cam.pos.set(Math.sin(cam.yaw * D) * cam.dist, cam.up, Math.cos(cam.yaw * D) * cam.dist).add(cam.look);
  a.camTarget.pos.copy(cam.pos); a.camTarget.look.copy(cam.look); a.camBase.copy(cam.pos); a.camLook.copy(cam.look);
  if (cam.home && Math.abs(cam.yaw) < .6) { cam = null; a.frame(); }
}
function home(a) {   // where the camera belongs when she is done
  const f = a.framing, keep = a.camTarget; a.framing = 'upper'; a.camTarget = null; a.frame(); const t = a.camTarget; a.framing = f; a.camTarget = keep; if (t) a.camTarget0 = { dist: Math.hypot(t.pos.x - t.look.x, t.pos.z - t.look.z), up: t.pos.y - t.look.y, y: t.look.y };
}
export function play(kind) {
  const a = window.__av; if (!a?.vrm || !a.mixer || !MOVES[kind] || !adult() || a.studioDraft || a.kissing || document.body.matches('.dance,.dancepick,.kara-on,.fp-on')) return false;
  const name = 'move_' + kind; if (!a.clips[name]) { const c = build(a, kind); if (!c) return false; a.clips[name] = c; }
  if (a.performing) a.stopPerform(); if (!a.perform(name, 1)) return false;
  if (document.body.classList.contains('jstudio-on')) { cam = null; return true; }
  home(a); if (cam) { cam.home = false; cam.seen = name; } else shoot(a); return true;
}

if (typeof window !== 'undefined') window.__workout = { tick, play };
