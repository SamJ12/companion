// V6.34.0 Hold Hands (TEST): take her left or right hand and pull. Only her hands can be held; a drag anywhere else still turns the camera,
// and a short tap on a hand is still a tap.
// - One more layer on her pose, after her animation, gestures and stance and before body contact (start.js calls frame()). So she goes on
//   talking and gesturing with the rest of her body, and contact still keeps the held arm out of her body.
// - No physics engine: her hand is a weight on two springs, your finger and her own muscles. How strong her muscles are is up to her (feel()):
//   someone who knows you well comes along and leans in; a stranger, or anyone angry, soon holds back; a yank startles everyone.
// - Her feet stay exactly where her animation has them. Hips shift, knees give way, the back follows: she never sways from the floor.
// - Nothing is measured from Shibu: every length is taken from the character's own arm and legs.
// - V6.34.1 her hand slides around the front of her, never through her and never behind her. A smooth hill lies over her front (hill()), measured
//   once per character; the nearer to her middle, the more her hand comes toward you. One rule without cases or sides, so nothing can flip.
//   (V6.35.0 had a way behind her back and a look at her hand. It glitched and looked odd: taken out.)
// - V6.34.1 pull and hold for over three seconds and her hand closes to a fist (the app's own, thumb laid over the fingers).
// - Only where she stands and talks with you (may()). In no game, room, scene or menu.
// - While no hand is held it costs nothing: frame() returns at once.
import { handLibrary } from './hands.js?v=570';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = v => { v = clamp(v); return v * v * (3 - 2 * v); };
export const ease = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));

// What she makes of it. pull: how far your finger is from where her hand would be, in arm lengths. speed: of your finger, in arm lengths a second.
export const fresh = () => ({ trust: 0, resist: 0, startle: 0, strain: 0 });
export function feel(m, { held, pull, speed, close, angry = 0 }, dt) {
  const calm = held && speed < 1.6;
  m.startle = held && speed > 2.1 ? Math.min(1, m.startle + dt * (speed - 1.2) * 6) : ease(m.startle, 0, 1.5, dt);
  m.trust = held ? clamp(m.trust + dt * (calm ? .25 + .45 * close : 0) - dt * m.startle * 2.2) : ease(m.trust, 0, 1.2, dt);
  const give = (.16 + .34 * close + .22 * m.trust * (.4 + .6 * close)) * (1 - .5 * angry);   // how far she lets you go before she holds back
  const want = held ? clamp(smooth((pull - give) / .45) * (1 - .35 * close) + .55 * m.startle + .3 * angry * smooth(pull / .2)) : 0;
  m.resist = ease(m.resist, want, 6, dt);
  m.strain = held && pull > 1.15 + .25 * close ? m.strain + dt : 0;
  return m;
}
// One moment of the hand: h and v are place and speed on one axis, t your finger, a where her muscles want it
export const muscle = (resist, startle) => 26 + 330 * resist + 160 * startle;
export function spring(h, v, t, a, kf, kh, dt) { const c = 1.35 * Math.sqrt(kf + kh); v += ((t - h) * kf + (a - h) * kh - c * v) * dt; return [h + v * dt, v]; }

// The hill over her front. rows: from below her hips (0) to her neck (1), each half as wide as w, with its top at f and its foot at c.
// How far forward a point at x, y has to be. It runs out softly on every side: no edge a hand could catch on
export const ROWS = 9, WIDE = 1.35;
export function hill(rows, x, y, r) {
  const at = clamp(y) * (ROWS - 1), i = Math.min(ROWS - 2, at | 0), k = smooth(at - i), A = rows[i], B = rows[i + 1], w = (A.w + (B.w - A.w) * k) * WIDE + r, f = A.f + (B.f - A.f) * k, c = A.c + (B.c - A.c) * k;
  const u = clamp(1 - (x / w) ** 2); return { need: c + (f - c + r) * u, on: smooth(u * 5) * smooth((y + .3) / .28) * smooth((1.16 - y) / .16) };
}
export const FIST = 3;   // seconds of pulling before her hand closes

let S = null, press = null, swallow = 0, M = null, warned = false;
const off = /[?&]nohold/.test(typeof location === 'undefined' ? '' : location.search);
const busy = /(^| )(dancepick|dance|songon|songdeep|karaoke|kara-on|paged|fp-on|pe-on|poolgo|ghub|jstudio-on|tm-on|wardopen|game|carded|gmenu|mptray-on|gask-on)( |$)/;
export const may = a => !!a?.vrm && !!a.mixer && a.animActive && !a.paused && !a.performing && !a.kickCam && !a.kissCam && !(a.kissing > .01) && !a.studioDraft && !a.previewMood && !a.labFace && !a.card &&
  !window.__poseEdit?.on && !window.__poolOn && !window.__fp?.on && !window.__covered && !!window.__betaBub?.place?.() && !window.__betaBub.playing() && !window.__redRoom?.on && !busy.test(document.body.className);

// The thumb of the fist: across the outside of the bent index and middle finger, worked out from the lengths of this very hand
function wrap(four, thumb, sets, ax, sg) {
  const [ix, mid] = four; if (!thumb.every(Boolean) || !ix.every(Boolean) || !mid.every(Boolean)) return;
  const V = ix[0].position, vec = (x, y, z) => V.clone().set(x * ax, y, z * sg), len = b => b.position.length();
  const half = (row, set) => { const q = set[0].clone(), p = row[0].position.clone().add(row[1].position.clone().applyQuaternion(q)); q.multiply(set[1]); return p.add(row[2].position.clone().multiplyScalar(.5).applyQuaternion(q)); };   // middle of the middle bone, finger bent
  const thick = .62 * len(ix[2]), a = len(thumb[1]), b = len(thumb[2]), c = b * .75, to = half(ix, sets[0]).lerp(half(mid, sets[1]), .72).add(vec(.1 * thick, -1.25 * thick, 0));
  const d0 = vec(.74, -.62, .26).normalize(), from = thumb[0].position.clone().addScaledVector(d0, a), ray = to.clone().sub(from), d = clamp(ray.length(), Math.abs(b - c) + 1e-5, (b + c) * .97); ray.normalize();
  const pole = vec(.35, -.8, .5); pole.addScaledVector(ray, -pole.dot(ray)).normalize(); const along = (b * b + d * d - c * c) / (2 * d), d1 = ray.clone().multiplyScalar(along).addScaledVector(pole, Math.sqrt(Math.max(0, b * b - along * along))), d2 = ray.multiplyScalar(d).sub(d1).normalize(); d1.normalize();
  const up = sets[4][0].clone().identity(); [d0, d1, d2].forEach((dir, i) => { const rest = thumb[Math.min(i + 1, 2)].position.clone().normalize(), q = up.clone().identity().setFromUnitVectors(rest, dir.applyQuaternion(up.clone().invert())); up.multiply(q); sets[4][i] = q; });
}
function memory(a) {   // everything is made once and used again
  if (M?.vrm === a.vrm) return M;
  const V = a.gaze.position.constructor, Q = a.vrm.scene.quaternion.constructor, X = a.vrm.scene.matrix.constructor, H = a.vrm.humanoid, v = () => new V(), q = () => new Q();
  M = { vrm: a.vrm, v: Array.from({ length: 32 }, v), q: Array.from({ length: 14 }, q), x: [new X(), new X()], up: new V(0, 1, 0), hips: v(), moved: false, arms: {}, legs: [] };
  for (const side of ['left', 'right']) {
    const [u, e, w] = ['UpperArm', 'LowerArm', 'Hand'].map(n => a.bones[side + n]), [t, k, f] = ['UpperLeg', 'LowerLeg', 'Foot'].map(n => a.bones[side + n]);
    if (u && e && w) {
      const fingers = [];
      for (const n of ['Index', 'Middle', 'Ring', 'Little']) ['Proximal', 'Intermediate', 'Distal'].forEach((p, i) => {
        const b = H.getNormalizedBoneNode(side + n + p), next = i < 2 && H.getNormalizedBoneNode(side + n + ['Intermediate', 'Distal'][i]); if (!b) return;
        const d = next ? next.position.clone().normalize() : fingers.at(-1)?.d; if (!d) return;
        fingers.push({ b, d, own: !(side + n + p in a.bones), was: q(), curl: new Q().setFromAxisAngle(d.clone().cross(new V(0, -1, 0)).normalize(), [.55, .75, .4][i]) });   // toward the palm
      });
      const get = n => H.getNormalizedBoneNode(side + n), four = ['Index', 'Middle', 'Ring', 'Little'].map(n => ['Proximal', 'Intermediate', 'Distal'].map(p => get(n + p) || null)), thumb = ['Metacarpal', 'Proximal', 'Distal'].map(p => get('Thumb' + p) || null);
      try {   // little finger first, the thumb last, over the others
        const sets = handLibrary({ hand: w, fingers: four, thumb, side: side === 'left' ? 1 : -1 }, a.S || 1).poseTable.fist; wrap(four, thumb, sets, (side === 'left' ? 1 : -1) * (a.S || 1), a.S || 1);
        [...four, thumb].forEach((row, i) => row.forEach((b, j) => { if (!b) return; let f = fingers.find(x => x.b === b); if (!f) fingers.push(f = { b, own: !Object.values(a.bones).includes(b), was: q() }); f.fist = sets[i][j]; f.lag = i === 4 ? .3 : (3 - i) * .07 + j * .03; }));
      } catch (e) { console.warn('hold hands: no fist', e); }
      M.arms[side] = { u, e, w, fingers, knuckle: H.getNormalizedBoneNode(side + 'MiddleProximal') };
    }
    if (t && k && f) M.legs.push({ u: t, e: k, w: f, at: v(), rot: q() });
  }
  return M;
}
// Her front, once per character, the first time you take her hand
function front(a, m) {
  if (m.rows) return; const pts = window.__hold.outline?.(a) || [], F = axes(a, m), raw = Array.from({ length: ROWS }, () => ({ w: 0, f: -1e9, b: 1e9, n: 0 })), p = m.v[25];
  for (const o of pts) { inside(F, o, p); const i = Math.round(p.y * (ROWS - 1)); for (let j = i - 1; j <= i + 1; j++) { const r = raw[j]; if (!r) continue; r.n++; r.w = Math.max(r.w, Math.abs(p.x)); r.f = Math.max(r.f, p.z); r.b = Math.min(r.b, p.z); } }
  const sh = m.arms.left && m.arms.right ? place(m.arms.left.u, m.v[14]).distanceTo(place(m.arms.right.u, m.v[15])) / 2 : F.len * .23;
  m.rows = raw.map(r => r.n > 3 && r.w > .4 * sh && r.f - r.b > .3 * sh ? { w: Math.min(r.w, sh * 1.15), f: r.f, c: (r.f + r.b) / 2 } : { w: sh * .92, f: sh * .7, c: 0 });   // no outline to be had: a slim body from her shoulders
}
// Where her torso is now: a line from below the hips to the neck, her side and her front along it
function axes(a, m) {
  const F = m.F || (m.F = { o: m.hips.clone(), up: m.hips.clone(), x0: m.hips.clone(), x1: m.hips.clone(), len: 1, x: m.hips.clone(), z: m.hips.clone(), d: m.hips.clone() }), q = m.q[11], top = a.bones.neck || a.bones.head, S1 = a.S || 1;
  place(a.bones.hips, F.o); place(top, F.up).sub(F.o); const l = F.up.length(); F.up.multiplyScalar(1 / l); F.o.addScaledVector(F.up, -.32 * l); F.len = 1.32 * l;
  F.x0.set(S1, 0, 0).applyQuaternion(a.bones.hips.getWorldQuaternion(q)); F.x1.set(S1, 0, 0).applyQuaternion((a.bones.upperChest || a.bones.chest || a.bones.spine).getWorldQuaternion(q)); return F;
}
function inside(F, p, out) {   // a point in the room -> x to her left, y along her (0..1), z to her front
  F.d.copy(p).sub(F.o); const y = F.d.dot(F.up) / F.len; F.x.copy(F.x0).lerp(F.x1, clamp((y - .3) / .5)); F.x.addScaledVector(F.up, -F.x.dot(F.up)).normalize(); F.z.crossVectors(F.x, F.up);
  return out.set(F.d.dot(F.x), y, F.d.dot(F.z));
}
// Moves a point up onto the hill, by part (0..1). Returns how far
function over(F, m, p, r, part) { const o = inside(F, p, m.v[25]), h = hill(m.rows, o.x, o.y, r), d = Math.max(0, h.need - o.z) * h.on * part; p.addScaledVector(F.z, d); return d; }
const place = (b, out) => out.setFromMatrixPosition(b.matrixWorld);
// Turn a bone by a rotation given in the room; its children come along
function turn(m, b, r) { const p = m.q[12], i = m.q[13]; b.parent.getWorldQuaternion(p); i.copy(p).invert(); b.quaternion.premultiply(p).premultiply(r).premultiply(i).normalize(); }
function frameOf(m, out, dir, n) { const z = m.v[24].crossVectors(dir, n); return out.setFromRotationMatrix(m.x[0].makeBasis(dir, n, z)); }

// Upper arm and forearm (or thigh and shin) reach for a point. The joint in the middle keeps bending the way it bends now.
// If the point is where the hand already is, nothing changes.
function reach(m, L, to, hint, lean) {
  const [s, e, w, ray, pole, d0, d1, n0, n1, e1, w1] = m.v, [r, f0, f1, r2] = m.q;
  place(L.u, s); place(L.e, e); place(L.w, w); const A = s.distanceTo(e), B = e.distanceTo(w);
  ray.subVectors(to, s); const far = ray.length(), d = clamp(far, Math.abs(A - B) + .02 * A, (A + B) * .998); ray.multiplyScalar(1 / Math.max(far, 1e-6));
  d0.subVectors(e, s).multiplyScalar(1 / A); pole.copy(d0).addScaledVector(hint, lean); pole.addScaledVector(ray, -pole.dot(ray)); if (pole.lengthSq() < 1e-8) return; pole.normalize();
  const along = (A * A + d * d - B * B) / (2 * d), high = Math.sqrt(Math.max(0, A * A - along * along));
  e1.copy(s).addScaledVector(ray, along).addScaledVector(pole, high); d1.subVectors(e1, s).normalize();
  // the elbow is a hinge: the upper arm turns around itself too, so the forearm still folds the right way
  w1.subVectors(w, e).multiplyScalar(1 / B); n0.crossVectors(d0, w1); const bend = n0.length(); r.setFromUnitVectors(d0, d1);
  if (bend > .03 && high > 1e-5) { n0.multiplyScalar(1 / bend); n1.crossVectors(pole, ray).normalize(); if (n1.lengthSq() > .5) { if (n0.dot(m.v[11].copy(n1).applyQuaternion(f0.copy(r).invert())) < 0) n1.negate(); n1.addScaledVector(d1, -n1.dot(d1)).normalize(); frameOf(m, f0, d0, n0); frameOf(m, f1, d1, n1); f1.multiply(f0.invert()); r.slerp(f1, smooth(bend * 3)); } }
  turn(m, L.u, r); L.u.updateWorldMatrix(false, true);
  place(L.e, e); place(L.w, w); d0.subVectors(w, e).normalize(); d1.copy(s).addScaledVector(ray, d).sub(e).normalize();
  turn(m, L.e, r2.setFromUnitVectors(d0, d1)); L.e.updateWorldMatrix(false, true);
}

// ---------- your finger ----------
const mine = (a, x, y) => {   // is a hand under the finger, and which one? Measured on the screen, from where she was drawn last
  const m = memory(a), [p, k, c] = m.v, W = innerWidth, H = innerHeight; let best = null, near = 1e9;
  a.camera.getWorldDirection(c); const body = place(a.bones.hips, p).sub(a.camera.position).dot(c);
  for (const side in m.arms) {
    const L = m.arms[side]; place(L.w, p); if (L.knuckle) place(L.knuckle, k); else k.copy(p); k.lerp(p, -.35);   // to the middle of her fingers
    if (p.clone().sub(a.camera.position).dot(c) > body + .1 * m.arms[side].u.position.length() + .12) continue;   // behind her back
    p.project(a.camera); k.project(a.camera); const px = (p.x + 1) / 2 * W, py = (1 - p.y) / 2 * H, dx = (k.x + 1) / 2 * W - px, dy = (1 - k.y) / 2 * H - py, len = dx * dx + dy * dy;
    const t = len ? clamp(((x - px) * dx + (y - py) * dy) / len) : 0, d = Math.hypot(x - px - dx * t, y - py - dy * t);
    if (d < Math.max(24, Math.sqrt(len) * .6) && d < near) { near = d; best = side; }
  }
  return best;
};
function take(side, e) {
  const a = window.__av, m = memory(a), L = m.arms[side], V = m.hips.constructor, Q = m.q[0].constructor;
  if (S && S.side !== side) S = null;   // the other hand was still on its way back
  const again = S; place(L.w, m.v[0]);
  S = again || { side, m: fresh(), h: m.v[0].clone(), v: new V(), calm: new V(), wrist: new Q(), lean: 0, leanV: 0, dir: new V(1, 0, 0), sit: 0, sitV: 0, w: 1, grip: 0, age: 0, first: true, solid: 0, fist: 0, pulled: 0, mid: 0, out: 0, loose: 0 };
  Object.assign(S, { a, vrm: a.vrm, id: e.pointerId, held: true, w: 1, first: S.first, t0: performance.now(), x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, speed: 0, pickup: 0,
    normal: new V(), at: S.h.clone(), from: new V(), to: S.h.clone(), last: S.h.clone() });
  a.camera.getWorldDirection(S.normal); aim(a, S.x0, S.y0, S.from);
}
// where on the sheet through her hand, facing you, the finger points
function aim(a, x, y, out) {
  const c = a.camera, d = M.v[23]; out.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5).unproject(c); d.copy(out).sub(c.position).normalize();
  return out.copy(c.position).addScaledVector(d, M.v[22].copy(S.at).sub(c.position).dot(S.normal) / Math.max(.05, d.dot(S.normal)));
}
function letGo() { if (S) { S.held = false; if (performance.now() - S.t0 > 260 || S.moved) swallow = performance.now(); } }

if (typeof window !== 'undefined' && window.addEventListener && !off) {
  const on = (n, f) => window.addEventListener(n, f, { capture: true });
  on('pointerdown', e => {
    if (S?.held || window.__holdHead?.state?.held || !e.isPrimary || e.button > 0 || e.target?.id !== 'stage') return;
    try { const a = window.__av; if (!may(a)) return; const side = mine(a, e.clientX, e.clientY); if (!side) return; take(side, e); press = e.pointerId; a.activity?.(); } catch (x) { oops(x); }
  });
  // the engine never hears about this finger moving, so the camera stays where it is
  on('pointermove', e => { if (press !== e.pointerId) return; e.stopImmediatePropagation(); if (!S) return; S.x = e.clientX; S.y = e.clientY; if (Math.hypot(S.x - S.x0, S.y - S.y0) > 9) S.moved = true; });
  for (const n of ['pointerup', 'pointercancel']) on(n, e => { if (press !== e.pointerId) return; if (S?.held) letGo(); else swallow = performance.now(); press = null; });   // also when her hand slipped out earlier: until then this finger does nothing else
  on('click', e => { if (swallow && performance.now() - swallow < 400 && e.target?.id === 'stage') { e.stopImmediatePropagation(); e.preventDefault(); } swallow = 0; });   // letting go isn't a tap
  window.addEventListener('blur', () => { if (S?.held) letGo(); press = null; });
}
function oops(e) { if (!warned) console.warn('hold hands', e); warned = true; S = null; press = null; }

// ---------- once per picture ----------
// Before her animation moves on: hips and fingers back to where the other layers left them (the engine puts back the rest itself)
export function undo() {
  if (!M?.moved) return; M.moved = false; try { M.bodyHips.position.copy(M.hips); for (const s in M.arms) for (const f of M.arms[s].fingers) if (f.own && f.set) { f.b.quaternion.copy(f.was); f.set = false; } } catch { }
}
export function frame(a, dt) {
  if (!S) return;
  if (S.vrm !== a.vrm || !(dt > 0)) { if (S.vrm !== a.vrm) { S = null; press = null; } return; }
  try { work(a, Math.min(dt, .05)); } catch (e) { undo(); oops(e); }
}
function work(a, dt) {
  const s = S, m = memory(a), L = m.arms[s.side], v = m.v, q = m.q, hips = a.bones.hips; s.age += dt;
  if (s.held && !may(a)) { letGo(); s.quick = true; }   // a dance, a kiss or a scene begins: she needs her hand back
  hips.updateWorldMatrix(true, true);
  m.bodyHips = hips; m.hips.copy(hips.position); m.moved = true;
  for (const g of m.legs) { place(g.w, g.at); g.w.getWorldQuaternion(g.rot); }

  // 1. what your finger wants, and what she makes of it
  const arm = place(L.u, v[12]).distanceTo(place(L.e, v[13])) + v[13].distanceTo(place(L.w, v[14])), rest = v[15].copy(v[14]);
  if (s.held) {
    aim(a, s.x, s.y, v[16]); s.to.copy(s.at).add(v[16]).sub(s.from);
    v[17].subVectors(s.to, s.at); s.to.addScaledVector(s.normal, -Math.min(.22 * arm, .3 * v[17].length()));   // a little toward you, so the arm comes around her body, not through it
    s.speed = ease(s.speed, s.to.distanceTo(s.last) / arm / dt, 16, dt); s.last.copy(s.to);
    front(a, m); over(axes(a, m), m, s.to, .13 * arm, 1); s.solid = ease(s.solid, 1, 6, dt);
  }
  const close = clamp(((window.__bond?.stage || 1) - 1) / 6), angry = clamp(a.emoW?.angry || 0);
  if (s.first) { s.first = false; s.calm.subVectors(rest, v[12]); s.wrist.copy(L.w.quaternion); s.h.copy(rest); }
  s.calm.lerp(v[18].subVectors(rest, v[12]), 1 - Math.exp(-(s.held ? .7 : 6) * dt));   // a held hand doesn't join in every gesture
  const home = v[19].copy(v[12]).add(s.calm), pull = v[16].subVectors(s.to, home), size = pull.length() / arm;
  feel(s.m, { held: s.held, pull: size, speed: s.speed, close, angry }, dt);
  if (s.held && s.m.strain > 6) { letGo(); s.slipped = 1; }   // too far for too long: her hand slips out

  // 2. her back and hips: a few springs. With you when she likes it, against you when she doesn't, always a little along with the tug itself
  const flat = v[17].copy(pull).setY(0), side = flat.length() / arm;
  if (s.held && side > .03) s.dir.lerp(flat.normalize(), 1 - Math.exp(-7 * dt)).setY(0).normalize();
  const go = s.held ? smooth(side / .6) : 0, R = s.m.resist, T = s.m.trust;
  const lean = go * (.05 + (.05 + .12 * close) * T * (1 - R) - .15 * R) - .05 * s.m.startle, sit = go * (.35 * T * (1 - R) - .75 * R);
  s.pulled = s.held && s.moved && size > .1 ? s.pulled + dt : 0; s.fist = ease(s.fist, s.pulled > FIST ? 1 : 0, s.held ? 2.6 : 4, dt);
  const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n, kf = s.held ? 240 * smooth((s.pickup += dt) / .3) : 0, kh = s.held ? muscle(R, s.m.startle) : 95;
  for (let i = 0; i < n; i++) {
    [s.lean, s.leanV] = spring(s.lean, s.leanV, 0, lean, 0, 60, h); [s.sit, s.sitV] = spring(s.sit, s.sitV, 0, sit, 0, 42, h);
    for (const k of ['x', 'y', 'z']) [s.h[k], s.v[k]] = spring(s.h[k], s.v[k], s.to[k], home[k], kf, kh, h);
  }
  s.loose = s.held ? 0 : s.loose + dt; s.w = 1 - smooth(s.loose / (s.quick ? .3 : 1.05));
  s.grip = ease(s.grip, s.held ? .45 + .4 * T * close + .15 * R : 0, 7, dt); s.slipped = ease(s.slipped || 0, 0, 1.5, dt);
  if (!s.held && s.w < .004 && Math.abs(s.lean) + Math.abs(s.leanV) + Math.abs(s.sit) + Math.abs(s.sitV) < .004) { S = null; return; }

  // 3. hips shift and sink, feet stay
  const move = v[18].copy(s.dir).multiplyScalar(s.sit * .13 * arm); move.y = -Math.abs(s.sit) * .035 * arm - .02 * arm * Math.max(0, R) * go;
  hips.parent.getWorldQuaternion(q[4]).invert(); const scale = hips.parent.getWorldScale(v[20]).x || 1;
  hips.position.add(move.applyQuaternion(q[4]).multiplyScalar(1 / scale)); hips.updateWorldMatrix(false, true);
  for (const g of m.legs) {   // knees point where the toes point
    reach(m, g, g.at, v[21].set(0, 0, a.S || 1).applyQuaternion(g.rot), .15 * Math.min(1, Math.abs(s.sit) * 3));
    g.w.quaternion.copy(q[4].copy(g.e.getWorldQuaternion(q[5])).invert().multiply(g.rot)); g.w.updateWorldMatrix(false, true);
  }
  // 4. the back bends toward your hand and turns a little with it; the neck takes half of it back, so she keeps looking at you
  const axis = v[21].crossVectors(m.up, s.dir).normalize(), back = [a.bones.spine, a.bones.chest, a.bones.upperChest].filter(Boolean), twist = clamp(s.lean * 1.4, -.2, .2);
  q[6].setFromAxisAngle(axis, s.lean / (back.length || 1));
  const out = v[20].subVectors(place(L.u, v[13]), place(hips, v[14])).setY(0), spin = Math.sign(m.up.dot(v[14].crossVectors(out, s.dir))) || 0; q[7].setFromAxisAngle(m.up, twist * spin * .6 / (back.length || 1));
  for (const b of back) { turn(m, b, q[6]); b.updateWorldMatrix(false, false); turn(m, b, q[7]); b.updateWorldMatrix(false, false); }
  if (a.bones.neck) turn(m, a.bones.neck, q[6].setFromAxisAngle(axis, -s.lean * .5));
  back[0]?.updateWorldMatrix(false, true);

  // 5. the arm: from where her own animation has it now, to where the pull has it
  place(L.w, v[14]); place(L.u, v[13]); const to = v[16].copy(v[14]).lerp(s.h, s.w); v[17].subVectors(to, v[13]).clampLength(0, arm * .985); to.copy(v[13]).add(v[17]);
  const changed = smooth(to.distanceTo(v[14]) / arm / .4); v[21].set(0, -1, 0).addScaledVector(s.normal, .35);
  s.wrist.slerp(L.w.quaternion, 1 - Math.exp(-(s.held ? .7 : 6) * dt));
  // the last word: wherever the springs have it, wrist and forearm stay in front of her
  const hard = m.rows ? s.w * s.solid : 0, F = axes(a, m); let d = 0;
  if (hard > .001) { d = over(F, m, to, .11 * arm, hard); inside(F, to, v[26]); }
  s.out = ease(s.out, smooth(d / arm * 5), 9, dt); if (s.out > .001) v[21].addScaledVector(F.x, (s.side === 'left' ? 1 : -1) * s.out);
  const reachTo = bias => { v[17].subVectors(to, v[13]).clampLength(0, arm * .97); to.copy(v[13]).add(v[17]); reach(m, L, to, v[21], bias); };
  reachTo(Math.max(.45 * changed, .5 * s.out)); L.w.quaternion.slerp(s.wrist, s.w);
  if (hard > .001 || s.mid > .0005) {   // the forearm comes along: as far as its middle is still inside, the wrist moves on, gradually
    L.w.updateWorldMatrix(false, true); v[26].copy(place(L.e, v[27])).lerp(place(L.w, v[28]), .6); d = hard > .001 ? over(F, m, v[26], .05 * arm, hard) : 0;
    s.mid = ease(s.mid, Math.min(1.3 * d, .25 * arm), 12, dt); if (s.mid > .0005) { to.addScaledVector(F.z, s.mid); reachTo(0); }
  }
  if (s.grip > .01 || s.fist > .01) for (const f of L.fingers) { if (f.own) { f.was.copy(f.b.quaternion); f.set = true; } if (f.curl) f.b.quaternion.slerp(f.curl, s.grip * .8); if (f.fist) f.b.quaternion.slerp(f.fist, smooth((s.fist * 1.02 - f.lag * (1 - s.fist)) / (1 - f.lag * (1 - s.fist)))); }
  hips.updateWorldMatrix(false, true);
  if (s.held) a.nextMomentAt = Math.max(a.nextMomentAt || 0, performance.now() / 1000 + 4);   // no yawning in the middle of it
}
// Her face: on top of what she already feels
export function face(a, b) {
  if (!S) return; const m = S.m, close = clamp(((window.__bond?.stage || 1) - 1) / 6), w = S.held ? 1 : S.w, add = (n, v) => { if (v > .001) b[n] = Math.min(1, (b[n] || 0) + v); };
  if (a.has('surprised')) add('surprised', .55 * Math.max(m.startle, S.slipped || 0)); else add('oh', .3 * m.startle);
  add('angry', .5 * m.resist * (1 - .6 * close) * w); add('happy', .4 * m.trust * close * (1 - m.resist) * w);
}
if (typeof window !== 'undefined') window.__hold = { undo, frame, face, get state() { return S; }, get side() { return S?.side; }, off };
