// V6.47.0 Movie Camera: the automatic camera of Heartbeat, a button in the scene. One still angle after another, cut on the bar of the song, as the cinematic
// camera of old driving games. A shot is only a few numbers: what it looks at, from where round the body, how high, how much is in the picture. Where that is in
// the room is worked out from the body as it lies, kneels or stands at the moment of the cut, so the same shots fit every animation and every size.
// Between two cuts the camera only drifts. Heartbeat's own views are not touched: off, it glides back to them. To take it out: this file and `film` in heartbeat.js.
const RAD = Math.PI / 180, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(...a), unit = a => { const l = len(a) || 1; return a.map(x => x / l); };
export const BAR = 60 / 90 * 4;   // seconds
// at: how much head, chest, hips. az: round the body from its front, or from its feet when it lies (either side is tried). el: from above. size: height of the picture in
// hip heights. fov: the lens. az2, size2: the drift, from the cut to the next. roll: tilted. face: only if the face can be seen
export const SHOTS = [
  { name: 'wide', at: [.1, .4, .5], az: 38, el: 24, size: 2.5, fov: 32, az2: 6, size2: .95 },
  { name: 'close', at: [1, 0, 0], az: 26, el: 36, size: .72, fov: 24, az2: 3, size2: .95, face: true },
  { name: 'side', at: [.35, .55, .1], az: 86, el: 11, size: 1.45, fov: 28, az2: -5, size2: .97 },
  { name: 'above', at: [.2, .4, .4], az: 10, el: 78, size: 2.1, fov: 36, az2: 8, size2: .94 },
  { name: 'tilted', at: [.45, .55, 0], az: 48, el: 19, size: 1.3, fov: 34, az2: 5, size2: .96, roll: 8 },
  { name: 'behind', at: [.4, .5, .1], az: 160, el: 27, size: 1.8, fov: 38, az2: -7, size2: .96 },
  { name: 'far', at: [.2, .45, .35], az: 66, el: 14, size: 2.9, fov: 18, az2: 2, size2: .9 },
  { name: 'profile', at: [.9, .1, 0], az: 98, el: 14, size: .85, fov: 22, az2: 4, size2: .97, face: true },
  { name: 'foot', at: [.3, .5, .2], az: 9, el: 17, size: 2.1, fov: 40, az2: -5, size2: .95 },
  { name: 'high', at: [.3, .4, .3], az: 128, el: 48, size: 2.4, fov: 30, az2: 6, size2: .96 },
];
const LAST = 4;   // a shot doesn't come again before this many others
// b: { head, chest, hips, face: the way the face looks, u: hip height, bed: height of the mattress, box: [[x, y, z], [x, y, z]] the room }
const focus = (s, b) => [0, 1, 2].map(i => s.at[0] * b.head[i] + s.at[1] * b.chest[i] + s.at[2] * b.hips[i]);
export function front(b) { const f = sub(b.hips, b.head), x = 1.6 * f[0] / b.u + b.face[0], z = 1.6 * f[2] / b.u + b.face[2]; return Math.atan2(x, z); }
const way = (az, el) => [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];
// how far one can go from p in the direction d before the wall
function room(p, d, box) { let far = 1e9; for (let i = 0; i < 3; i++) if (Math.abs(d[i]) > 1e-6) far = Math.min(far, ((d[i] > 0 ? box[1][i] : box[0][i]) - p[i]) / d[i]); return Math.max(.3, far); }
export function place(cut, k, at, b) {   // -> { eye, look, fov, roll } for the part k (0..1) of the shot
  const s = cut.shot, d = way(cut.az + cut.side * s.az2 * RAD * k, s.el * RAD), high = s.size * mix(1, s.size2, k) * b.u; let far = high / 2 / Math.tan(s.fov * RAD / 2); far = Math.min(far, room(at, d, b.box));
  for (const p of [b.head, b.chest, b.hips]) { const v = sub(p, at), t = dot(v, d), off = len(sub(v, d.map(x => x * t))); if (off < .34 * b.u) far = Math.max(far, t + Math.sqrt((.34 * b.u) ** 2 - off * off)); }   // never inside the body
  const eye = add(at, d, far), look = add(at, [0, -.05 * high * Math.cos(s.el * RAD), 0]); eye[1] = Math.max(eye[1], b.bed + .16);
  return { eye, look, fov: clamp(2 * Math.atan(high / 2 / far) / RAD, 12, 62), roll: (s.roll || 0) * cut.side };   // nearer because of a wall: a wider lens, the same picture size
}
export function choose(b, past = [], random = Math.random) {
  const base = front(b), was = past[past.length - 1]; let best = null, top = -1e9;
  for (const shot of SHOTS) for (const side of [1, -1]) {
    if (past.slice(-LAST).some(p => p.shot === shot)) continue; const az = base + side * shot.az * RAD, d = way(az, shot.el * RAD), sees = dot(d, b.face); if (shot.face && sees < .2) continue;
    let score = random() + .35 * sees; if (was) { const turn = dot(d, way(was.az, was.shot.el * RAD)); if (turn > .82) score -= 1.5; if (was.shot.size / shot.size > .8 && was.shot.size / shot.size < 1.25) score -= .5; }   // a cut has to be a real change
    if (room(focus(shot, b), d, b.box) < .9 * b.u) score -= 1; if (score > top) { top = score; best = { shot, side, az }; }
  }
  return best;
}
export function makeCinema(random = Math.random) {
  const past = []; let cut = null, t = 0, long = 2, bar = null, at = null;
  return {
    get shot() { return cut?.shot.name; }, reset() { cut = null; past.length = 0; }, hurry() { long = Math.min(long, 1); },
    // pos: seconds since the first kick of the song, or null. hot: 0 calm .. 1 wild, shorter shots
    frame(dt, b, pos, hot = 0, still = false) {
      t += dt; const n = pos === null ? null : Math.floor(pos / BAR), kick = n === null || bar === null ? t >= long * BAR : n !== bar && t > (long - .5) * BAR; bar = n;
      if (!cut || kick || t > (long + 1.5) * BAR) { cut = choose(b, past, random); past.push(cut); if (past.length > 8) past.shift(); t = 0; long = random() < hot ? 1 : random() < .4 ? 3 : 2; at = focus(cut.shot, b); }
      const to = focus(cut.shot, b), k = 1 - Math.exp(-dt / .9); at = at.map((x, i) => mix(x, to[i], k));   // it follows slowly, so the picture is calm while the body moves
      return place(cut, still ? 0 : Math.min(1, t / (long * BAR)), at, b);
    },
  };
}
