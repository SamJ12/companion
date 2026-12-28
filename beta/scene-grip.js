// V6.39.9 Soft Head: in Heartbeat you can put a finger on the head and move it, as on the home screen (hold-head.js: its limits, its spring and its rule
// that the finger takes the head along for a bit and then slides). Three things are different here: whoever lies there has no "up" towards the ceiling, so
// the axes are those of the chest; nobody is awake, so there are no reactions; and it goes on top of the animation of the stage, after everything else.
// V6.39.10 Soft Limbs: arms and legs too, only a little and heavily (LIMB): shoulder and elbow, hip and knee share the turn. Never down into the mattress.
// Only for characters marked 18+ (heartbeat.js asks): the same rule as for own animations and the camera in this scene.
// Nothing here asks the page for a size, and without a finger or a swing it costs nothing.
import { STICK, pose, swing } from './hold-head.js?v=6344';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// how far (radians), how thick the parts are for a finger (hip heights), how far the finger takes it along, how the joints share it
export const LIMB = [...['left', 'right'].map(s => ({ j: ['UpperArm', 'LowerArm', 'Hand'].map(n => s + n), max: .30, r: [.085, .08], reach: .16, share: [.7, .45] })), ...['left', 'right'].map(s => ({ j: ['UpperLeg', 'LowerLeg', 'Foot'].map(n => s + n), max: .17, r: [.13, .10], reach: .15, share: [.75, .4] }))];
export function makeGrip({ A, V, Q }) {
  const v = Array.from({ length: 12 }, () => new V()), q = [new Q(), new Q(), new Q()], at = new V(), grab = new V(), normal = new V(), anchor = new V(), lever = new V(), a = [0, 0, 0], s = [0, 0, 0], want = [0, 0, 0]; let N = null, R = .12, id = null, x = 0, y = 0, x0 = 0, y0 = 0, moved = false, busy = false, part = -1; const p1 = new V(), p2 = new V(), hit = new V(), limbs = LIMB.map(o => ({ o, a: new V(), s: new V(), want: new V(), busy: false }));
  const ray = (px, py) => { const c = A.camera; return v[5].set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2, .5).unproject(c).sub(c.position).normalize(); };
  // the middle of the skull and its size, from where the eyes are
  function skull() {
    const h = N.head, p = v[0].setFromMatrixPosition(h.matrixWorld), u = v[1].set(0, 1, 0).transformDirection(h.matrixWorld), e = v[2].set(0, 0, 0); let high = .08, n = 0;
    for (const k of ['leftEye', 'rightEye']) { const b = A.vrm.humanoid.getNormalizedBoneNode(k); if (b) { b.updateWorldMatrix(true, false); e.add(v[3].setFromMatrixPosition(b.matrixWorld)); n++; } } if (n) high = clamp(e.multiplyScalar(1 / n).sub(p).dot(u), .045, .13);
    R = clamp(high * 2, .11, .19); at.copy(p).addScaledVector(u, high * 1.4);
  }
  function turn(b, r) { b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(q[0]); q[1].copy(q[0]).invert(); b.quaternion.premultiply(q[0]).premultiply(r).premultiply(q[1]).normalize(); }
  // the arm or leg under the finger: the part nearest to the eye whose middle line the finger passes closely enough. -> its distance, or 0
  function limb(px, py) {
    const c = A.camera.position, d = v[6].copy(ray(px, py)), u = A.hipsWorldH || .9; let best = 0; part = -1;
    limbs.forEach(({ o }, i) => { for (let k = 0; k < 2; k++) {
      const a0 = N[o.j[k]], b0 = N[o.j[k + 1]]; if (!a0 || !b0) continue; a0.updateWorldMatrix(true, false); b0.updateWorldMatrix(true, false); p1.setFromMatrixPosition(a0.matrixWorld); p2.setFromMatrixPosition(b0.matrixWorld);
      const e = v[3].copy(p2).sub(p1), w = v[4].copy(p1).sub(c), ee = e.dot(e), de = d.dot(e), g = Math.max(1e-6, ee - de * de), f = clamp((de * w.dot(d) - w.dot(e)) / g, 0, k ? 1.35 : 1); e.multiplyScalar(f).add(p1); const t = w.copy(e).sub(c).dot(d); if (t < .05) continue;
      if (w.addScaledVector(d, -t).length() < o.r[k] * u && (!best || t < best)) { best = t; part = i; hit.copy(e); }
    } }); return best;
  }
  function limbStep(l, dt) {
    if (!l.busy) return; const { o, a, s, want } = l, root = N[o.j[0]], mid = N[o.j[1]], held = id !== null && limbs[part] === l; want.set(0, 0, 0);
    if (held && moved) {
      const c = A.camera.position, d = ray(x, y), f = v[6].copy(c).addScaledVector(d, v[4].copy(grab).sub(c).dot(normal) / Math.max(.05, d.dot(normal))), pull = v[4].subVectors(f, anchor), far = pull.length(), max = o.reach * (A.hipsWorldH || .9); if (far > max) { anchor.addScaledVector(pull, 1 - max / far); pull.multiplyScalar(max / far); }
      if (pull.y < 0) pull.y *= .15; want.crossVectors(lever, pull).multiplyScalar(1 / Math.max(lever.lengthSq(), .1)); const g = want.length(); if (g > 1e-5) want.multiplyScalar(o.max * Math.tanh(g / o.max) / g);
    }
    const n = Math.ceil(dt / .008), h = dt / n, k = held ? 60 : 42, damp = 2 * (held ? .95 : .42) * Math.sqrt(k); for (let i = 0; i < n; i++) { s.multiplyScalar(1 - damp * h).addScaledVector(want, k * h).addScaledVector(a, -k * h); a.addScaledVector(s, h); }
    const g = a.length(); if (!held && g < .002 && s.length() < .01) { a.set(0, 0, 0); s.set(0, 0, 0); l.busy = false; return; } if (g < 1e-5) return;
    const axis = v[4].copy(a).multiplyScalar(1 / g); turn(root, q[2].setFromAxisAngle(axis, g * o.share[0])); if (mid) turn(mid, q[2].setFromAxisAngle(axis, g * o.share[1])); root.updateWorldMatrix(true, true);
  }
  return {
    limbs, get part() { return part; }, get id() { return id; }, get moved() { return moved; }, get busy() { return busy; }, get turned() { return a; },
    // -> true: this finger has the head
    down(bones, pid, px, py) {
      if (id !== null || !bones?.head) return false; N = bones; skull(); const c = A.camera.position, d = ray(px, py), to = v[7].copy(at).sub(c), t = to.dot(d), miss = to.lengthSq() - t * t, r = R * 1.12, on = t > 0 && miss < r * r, l = limb(px, py); if (l && (!on || l < t - R)) { id = pid; x = x0 = px; y = y0 = py; moved = false; limbs[part].busy = true; grab.copy(hit); anchor.copy(hit); A.camera.getWorldDirection(normal); lever.copy(hit).sub(v[0].setFromMatrixPosition(N[LIMB[part].j[0]].matrixWorld)); return true; }
      part = -1; if (!on) return false; ray(px, py); id = pid; x = x0 = px; y = y0 = py; moved = false; busy = true; grab.copy(c).addScaledVector(d, t - Math.sqrt(r * r - miss)); A.camera.getWorldDirection(normal); lever.copy(grab).sub(v[0]); anchor.copy(grab); return true;
    },
    move(pid, px, py) { if (pid !== id) return; x = px; y = py; if (Math.hypot(x - x0, y - y0) > 9) moved = true; },
    up(pid) { if (pid !== undefined && pid !== id) return; id = null; },
    still() { busy = false; for (let j = 0; j < 3; j++) a[j] = s[j] = 0; }, reset() { this.still(); id = null; part = -1; for (const l of limbs) { l.busy = false; l.a.set(0, 0, 0); l.s.set(0, 0, 0); } },
    // after the animation has placed the bones
    step(bones, dt) {
      if (!(dt > 0)) return; N = bones; dt = Math.min(dt, .05); for (const l of limbs) limbStep(l, dt); if (!busy) return; const chest = N.upperChest || N.chest || N.spine, m = chest.matrixWorld, fwd = v[8].set(0, 0, A.S || 1).transformDirection(m), up = v[9].set(0, 1, 0).transformDirection(m), side = v[10].crossVectors(up, fwd); want[0] = want[1] = want[2] = 0;
      if (id !== null && part < 0 && moved) {
        const c = A.camera.position, d = ray(x, y), f = v[6].copy(c).addScaledVector(d, v[4].copy(grab).sub(c).dot(normal) / Math.max(.05, d.dot(normal))), pull = v[4].subVectors(f, anchor), far = pull.length(), max = STICK * R; if (far > max) { anchor.addScaledVector(pull, 1 - max / far); pull.multiplyScalar(max / far); }
        const w = v[11].crossVectors(lever, pull).multiplyScalar(1 / Math.max(lever.lengthSq(), R * R)), p = pose(w.dot(up), w.dot(side), w.dot(fwd)); want[0] = p[0]; want[1] = p[1]; want[2] = p[2];
      }
      const held = id !== null && part < 0, n = Math.ceil(dt / .008), h = dt / n, k = held ? 95 : 70, damp = held ? .8 : .5; for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const o = swing(a[j], s[j], want[j], k, damp, h); a[j] = o[0]; s[j] = o[1]; }
      if (!held && a.every(z => Math.abs(z) < .002) && s.every(z => Math.abs(z) < .01)) { this.still(); return; }
      const one = (b, share) => { if (b) for (let j = 0; j < 3; j++) turn(b, q[2].setFromAxisAngle(j === 0 ? up : j === 1 ? side : fwd, a[j] * share)); }; one(chest, .10); one(N.neck, .38); one(N.head, N.neck ? .64 : 1); N.head.updateWorldMatrix(true, true);
    },
  };
}
