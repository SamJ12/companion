// Karaoke, Too Shy: the cameras. She sings the whole song for you, and a button switches how you watch her:
//   Front      the picture as it always was
//   Live show  a crew films her: one angle, then another, cut on the bar; quicker and bolder in the chorus
//   Close-up   near her face, slowly drifting from side to side
//   Flight     one long flight all the way around her, near and far, high and low
//   Front row  you, in the crowd: from below, held in the hand, moving with the beat
// A camera is only seven numbers (where around her, how high, how much of her is in the picture...). Changing from one to the
// other blends those numbers, so it always swings around her and never through her. Nothing is drawn or loaded for this; the
// engine calls `hook` once per picture. Her head and eyes follow the camera by themselves, as far as her neck goes.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ez = v => v * v * (3 - 2 * v), mix = (a, b, k) => a + (b - a) * k, RAD = Math.PI / 180;
export const MODES = [['front', 'Front'], ['show', 'Live show'], ['close', 'Close-up'], ['flight', 'Flight'], ['row', 'Front row']];

// yaw: around her in degrees, 0 is the front, plus is her left side; pitch: from above (+) or below (-); size: how many metres of the
// stage fit the height of the screen; head: how far above the middle of the screen her head is. The words are in the lower half,
// so nothing goes closer than .85, or they would cover her mouth
const S = (yaw, pitch, size, head = .2, fov = 28) => ({ yaw, pitch, size, head, fov });
const CALM = [S([-20, -9], [3, 2], [1.12, 1]), S([34, 26], [4, 3], [.98, .9], .21), S([10, -8], [7, 4], [2.15, 1.95], .27), S([-56, -44], [2, 2], [1.06, .96], .21), S([26, 13], [-9, -6], [1.6, 1.45], .24, 34), S([-8, 5], [2, 2], [.96, .86], .21), S([62, 40], [9, 6], [1.7, 1.5], .24)];
const WILD = [S([-30, 16], [-10, -7], [1.75, 1.45], .25, 36), S([46, 12], [5, 4], [1.05, .92]), S([-14, 10], [26, 10], [2.5, 1.9], .27, 32), S([-52, -20], [3, 3], [1.02, .9], .21), S([152, 206], [7, 10], [2.2, 2], .26, 32), S([30, -14], [-7, -9], [1.35, 1.2], .23, 34), S([-6, 6], [4, 3], [.98, .85], .21)];
// the flight: every key takes the same time, so keys far apart are flown fast (past her back) and near ones slowly
const PATH = [[0, 3, 1.1, .21], [22, 1, .94, .21], [50, 6, 1.1, .2], [82, 12, 1.65, .24], [138, 13, 2.2, .26], [206, 9, 2.1, .26], [266, 0, 1.6, .24], [302, -9, 1.35, .23], [334, -6, 1.1, .2]], LEG = 3.6;

export function flight(t, o = {}) {
  const n = PATH.length, u = (t / LEG % n + n) % n, i = Math.floor(u), f = u - i, at = (k, j) => PATH[(k % n + n) % n][j] + (j ? 0 : 360 * Math.floor(k / n));
  const c = j => { const a = at(i - 1, j), b = at(i, j), d = at(i + 1, j), e = at(i + 2, j); return b + .5 * f * (d - a + f * (2 * a - 5 * b + 4 * d - e + f * (3 * (b - d) + e - a))); };
  o.yaw = c(0); o.pitch = c(1); o.size = c(2); o.head = c(3); o.fov = 30; o.roll = 0; return o;
}
export function shot(q, k, o = {}) { k = .3 * k + .7 * ez(clamp(k)); o.yaw = mix(...q.yaw, k); o.pitch = mix(...q.pitch, k); o.size = mix(...q.size, k); o.head = q.head; o.fov = q.fov; o.roll = 0; return o; }
// when the next cut comes: on a bar of the song, after about as many seconds as the mood asks for
export function nextCut(t, bar, off, wild) { const want = wild ? 3.6 : 5.6, n = Math.max(1, Math.round(want / bar)), b = Math.round((t - off) / bar) + n; let c = off + b * bar; while (c - t < want * .55) c += bar; return c; }

const KEYS = ['yaw', 'pitch', 'dist', 'head', 'fov', 'roll', 'free'];
// song(): { t, beat, off, wild } of the song right now
export function createCamera(A, song, still = () => false) {
  const V3 = A.camera.position.constructor, H = new V3(), look = new V3(), home = {}, from = {}, now = {}, to = {}, SWING = 1.1;
  let mode = 'front', b = 1, T = 0, mid = null, cut = null, list = [], turns = [0, 0], face = 0, since = 0;
  const tan = f => Math.tan(f * RAD / 2);
  // the picture the app itself would show, in the same numbers
  function front(o) { const p = A.camBase, l = A.camLook, x = p.x - l.x, y = p.y - l.y, z = p.z - l.z; o.dist = Math.hypot(x, y, z); o.yaw = Math.atan2(x, z) / RAD; o.pitch = Math.asin(clamp(y / o.dist, -1, 1)) / RAD; o.head = 0; o.fov = 28; o.roll = 0; o.free = 0; return o; }
  function aim(o, dt) {
    if (mode === 'front') return front(o); const s = song(), h = A.headY / 1.4; o.free = 1;
    if (mode === 'show') {
      const wild = !!s.wild; if (!cut || T < cut.a - 1 || T >= cut.b || wild !== cut.wild && T - cut.a > 1.6) { const w = wild ? 1 : 0, l = w ? WILD : CALM; cut = { q: l[turns[w]++ % l.length], wild, a: T, b: nextCut(T, s.beat * 4, s.off, wild) }; }
      shot(cut.q, (T - cut.a) / (cut.b - cut.a), o);
    } else if (mode === 'close') { o.fov = 28; o.roll = 0; o.yaw = 25 * Math.sin(T * .27); o.pitch = 2 + 3 * Math.sin(T * .19 + 1); o.size = .91 + .06 * Math.sin(T * .23 + 2); o.head = .21; }
    else if (mode === 'flight') flight(T - since, o);
    else { const m = still() ? 0 : 1, p = ((T - s.off) / s.beat % 1 + 1) % 1, hop = Math.exp(-p * 5) * (s.wild ? 1 : .45) * m; o.yaw = 15 * Math.sin(T * .21) + m * (1.1 * Math.sin(T * 1.7) + .5 * Math.sin(T * 3.1)); o.pitch = -13 + m * (.7 * Math.sin(T * 1.3 + 1) + .35 * Math.sin(T * 2.9)) + .6 * hop; o.size = 1.62 + .1 * Math.sin(T * .33) - .035 * hop; o.head = .235; o.fov = 40; o.roll = m * (1.5 * Math.sin(T * .8) + .6 * Math.sin(T * 2.3)); }
    o.yaw += face; o.dist = o.size * h / (2 * tan(o.fov)); return o;
  }
  function hook(dt) {
    const s = song(), J = A.camera; if (!A.vrm || !A.camBase) return; if (s) { T += dt; const d = s.t - T; T += Math.abs(d) > .4 ? d : d * Math.min(1, dt * 2); }   // the song's clock, without its small jumps
    const bone = A.vrm.humanoid?.getRawBoneNode('head'); if (bone) { H.setFromMatrixPosition(bone.matrixWorld); if (!mid) mid = { x: H.x, y: H.y, z: H.z, rest: H.y }; const k = 1 - Math.exp(-dt * 3.2); mid.x += (H.x - mid.x) * k; mid.y += (H.y - mid.y) * k; mid.z += (H.z - mid.z) * k; mid.rest += (H.y - mid.rest) * (1 - Math.exp(-dt * .3)); }
    // when her dance turns her, the cameras go half of the way with her
    const e = A.cleanQ?.hips; face += ((e ? clamp(2 * Math.atan2(e.y, e.w) / RAD, -70, 70) * .5 : 0) - face) * (1 - Math.exp(-dt * .9));
    aim(to, dt); if (b < 1) { b = Math.min(1, b + dt / (still() ? .01 : SWING)); const k = ez(b); for (const q of KEYS) { let d = to[q] - from[q]; if (q === 'yaw') d = ((d + 180) % 360 + 360) % 360 - 180; now[q] = from[q] + d * k; } } else for (const q of KEYS) now[q] = to[q];
    if (mode === 'front' && b >= 1) { J.up.set(0, 1, 0); if (J.fov !== 28) { J.fov = 28; J.updateProjectionMatrix(); } if (A.camHook === hook) A.camHook = null; return; }
    const y = now.yaw * RAD, p = now.pitch * RAD, l = A.camLook, f = now.free, tall = 2 * now.dist * tan(now.fov); look.set(mid ? mid.x : 0, A.headY + (mid ? mid.y - mid.rest : 0) - now.head * tall, mid ? mid.z : 0); look.x = mix(l.x, look.x, f); look.y = mix(l.y, look.y, f); look.z = mix(l.z, look.z, f);
    J.position.set(look.x + Math.sin(y) * Math.cos(p) * now.dist, Math.max(.12, look.y + Math.sin(p) * now.dist), look.z + Math.cos(y) * Math.cos(p) * now.dist);
    J.lookAt(look); if (now.roll) J.rotateZ(now.roll * RAD); if (Math.abs(J.fov - now.fov) > .001) { J.fov = now.fov; J.updateProjectionMatrix(); }
  }
  return {
    get mode() { return mode; }, get at() { return now; },
    set(m) {
      if (m === mode && (m === 'front' || A.camHook === hook)) return; const running = A.camHook === hook; if (!running) { if (m === 'front' || !A.camBase) { mode = m; return; } front(now); mid = null; face = 0; T = song()?.t ?? 0; }
      for (const q of KEYS) from[q] = now[q]; b = 0; mode = m; cut = null; since = T; A.camHook = hook;
    },
  };
}
