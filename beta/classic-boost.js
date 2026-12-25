// V6.13.8 Classic, twice as strong: her own chest and butt springs run exactly as before (they cost almost nothing), and
// how far they swing is doubled afterwards. Only the swing: how she hangs at rest, the slow part, stays as the model was
// made. Only while Classic moves that bone on its own; Smart, Both and the body modes are left alone.
const GAIN = 2, SLOW = .7, MAX = .85;   // times as far; seconds after which a lean counts as rest; the most a bone may turn (radians)
const running = new WeakMap();
let Q = null, d = null, out = null;
const lim = a => a < MAX * .6 ? a : MAX * .6 + MAX * .4 * Math.tanh((a - MAX * .6) / (MAX * .4));   // soft stop, no hard edge

export function boost(a, dt, seen = running) {   // Dance Ahead brings a memory of its own
  const list = a.jig, man = a.vrm?.springBoneManager; if (!list?.length || !man || !(dt > 0)) return;
  if (!Q) { Q = a.camera.quaternion.constructor; d = new Q(); out = new Q(); }
  const smart = !!window.__softJig?.state?.active;
  let moved = null;
  for (const { j } of list) {
    const b = j.bone, q = b.quaternion, live = !smart && man.joints.has(j); let s = seen.get(j);
    if (!live) { if (s) seen.delete(j); continue; }
    const rest = j._initialLocalRotation; if (!rest) continue;
    if (!s) seen.set(j, s = { v: [0, 0, 0], slow: null, last: new Q(0, 0, 0, 0) });
    if (!q.equals(s.last)) {   // the spring has moved it since (on a fast screen it can skip a picture)
      d.copy(rest).invert().multiply(q); const k = d.w < 0 ? -1 : 1, n = Math.hypot(d.x, d.y, d.z), f = n > 1e-7 ? 2 * Math.atan2(n, k * d.w) / n * k : 2;
      s.v[0] = d.x * f; s.v[1] = d.y * f; s.v[2] = d.z * f;
    }
    if (!s.slow) s.slow = s.v.slice(); const c = 1 - Math.exp(-dt / SLOW); let x = [0, 0, 0];
    for (let i = 0; i < 3; i++) { s.slow[i] += (s.v[i] - s.slow[i]) * c; x[i] = s.v[i] + (GAIN - 1) * (s.v[i] - s.slow[i]); }
    const w = Math.hypot(...x), t = w > 1e-7 ? Math.sin(lim(w) / 2) / w : .5;
    out.set(x[0] * t, x[1] * t, x[2] * t, Math.cos(lim(w) / 2)); q.copy(rest).multiply(out); s.last.copy(q);
    b.updateMatrix(); (moved ||= []).push(b);
  }
  if (moved) for (const b of moved) b.updateMatrixWorld(true);
}
if (typeof window !== 'undefined') window.__classicBoost = boost;
