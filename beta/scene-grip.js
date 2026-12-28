// V6.39.9 Soft Head: in Heartbeat you can put a finger on the head and move it, as on the home screen (hold-head.js: its limits, its spring and its rule
// that the finger takes the head along for a bit and then slides). Three things are different here: whoever lies there has no "up" towards the ceiling, so
// the axes are those of the chest; nobody is awake, so there are no reactions; and it goes on top of the animation of the stage, after everything else.
// Only for characters marked 18+ (heartbeat.js asks): the same rule as for own animations and the camera in this scene.
// Nothing here asks the page for a size, and without a finger or a swing it costs nothing.
import { STICK, pose, swing } from './hold-head.js?v=6344';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export function makeGrip({ A, V, Q }) {
  const v = Array.from({ length: 12 }, () => new V()), q = [new Q(), new Q(), new Q()], at = new V(), grab = new V(), normal = new V(), anchor = new V(), lever = new V(), a = [0, 0, 0], s = [0, 0, 0], want = [0, 0, 0]; let N = null, R = .12, id = null, x = 0, y = 0, x0 = 0, y0 = 0, moved = false, busy = false;
  const ray = (px, py) => { const c = A.camera; return v[5].set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2, .5).unproject(c).sub(c.position).normalize(); };
  // the middle of the skull and its size, from where the eyes are
  function skull() {
    const h = N.head, p = v[0].setFromMatrixPosition(h.matrixWorld), u = v[1].set(0, 1, 0).transformDirection(h.matrixWorld), e = v[2].set(0, 0, 0); let high = .08, n = 0;
    for (const k of ['leftEye', 'rightEye']) { const b = A.vrm.humanoid.getNormalizedBoneNode(k); if (b) { b.updateWorldMatrix(true, false); e.add(v[3].setFromMatrixPosition(b.matrixWorld)); n++; } } if (n) high = clamp(e.multiplyScalar(1 / n).sub(p).dot(u), .045, .13);
    R = clamp(high * 2, .11, .19); at.copy(p).addScaledVector(u, high * 1.4);
  }
  function turn(b, r) { b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(q[0]); q[1].copy(q[0]).invert(); b.quaternion.premultiply(q[0]).premultiply(r).premultiply(q[1]).normalize(); }
  return {
    get id() { return id; }, get moved() { return moved; }, get busy() { return busy; }, get turned() { return a; },
    // -> true: this finger has the head
    down(bones, pid, px, py) {
      if (id !== null || !bones?.head) return false; N = bones; skull(); const c = A.camera.position, d = ray(px, py), to = v[7].copy(at).sub(c), t = to.dot(d), miss = to.lengthSq() - t * t, r = R * 1.12; if (t < 0 || miss > r * r) return false;
      id = pid; x = x0 = px; y = y0 = py; moved = false; busy = true; grab.copy(c).addScaledVector(d, t - Math.sqrt(r * r - miss)); A.camera.getWorldDirection(normal); lever.copy(grab).sub(v[0]); anchor.copy(grab); return true;
    },
    move(pid, px, py) { if (pid !== id) return; x = px; y = py; if (Math.hypot(x - x0, y - y0) > 9) moved = true; },
    up(pid) { if (pid !== undefined && pid !== id) return; id = null; },
    reset() { id = null; busy = false; for (let j = 0; j < 3; j++) a[j] = s[j] = 0; },
    // after the animation has placed the bones
    step(bones, dt) {
      if (!busy) return; N = bones; dt = Math.min(dt, .05); if (!(dt > 0)) return; const chest = N.upperChest || N.chest || N.spine, m = chest.matrixWorld, fwd = v[8].set(0, 0, A.S || 1).transformDirection(m), up = v[9].set(0, 1, 0).transformDirection(m), side = v[10].crossVectors(up, fwd); want[0] = want[1] = want[2] = 0;
      if (id !== null && moved) {
        const c = A.camera.position, d = ray(x, y), f = v[6].copy(c).addScaledVector(d, v[4].copy(grab).sub(c).dot(normal) / Math.max(.05, d.dot(normal))), pull = v[4].subVectors(f, anchor), far = pull.length(), max = STICK * R; if (far > max) { anchor.addScaledVector(pull, 1 - max / far); pull.multiplyScalar(max / far); }
        const w = v[11].crossVectors(lever, pull).multiplyScalar(1 / Math.max(lever.lengthSq(), R * R)), p = pose(w.dot(up), w.dot(side), w.dot(fwd)); want[0] = p[0]; want[1] = p[1]; want[2] = p[2];
      }
      const held = id !== null, n = Math.ceil(dt / .008), h = dt / n, k = held ? 95 : 70, damp = held ? .8 : .5; for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const o = swing(a[j], s[j], want[j], k, damp, h); a[j] = o[0]; s[j] = o[1]; }
      if (!held && a.every(z => Math.abs(z) < .002) && s.every(z => Math.abs(z) < .01)) { this.reset(); return; }
      const one = (b, share) => { if (b) for (let j = 0; j < 3; j++) turn(b, q[2].setFromAxisAngle(j === 0 ? up : j === 1 ? side : fwd, a[j] * share)); }; one(chest, .10); one(N.neck, .38); one(N.head, N.neck ? .64 : 1); N.head.updateWorldMatrix(true, true);
    },
  };
}
