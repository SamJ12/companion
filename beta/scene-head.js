// V6.28.11 Free Head: in the first person scenes (scenes.js) you are somebody with a head, and your finger turns it. The scripted camera runs on
// underneath and is never touched; this is a turn on top of it, in the directions of the screen, so a swipe up looks up even while you lie on
// your side. The further it goes the heavier it gets, up to where a neck ends. Let go and it springs back to wherever the script looks by then.
// All angles in degrees. Nothing here asks the page for a size, and nothing new is made while it runs.
export const NECK = { side: 24, up: 16, down: 14 };   // V6.28.13: 60 % less than at first (60, 40, 35), which made Sam dizzy; and slow to follow, like a heavy head
const FEEL = .10, HELD = 7, FREE = 4, SPRING = .90, ARM = [.05, -.08];   // degrees per point of finger; how fast it follows, how fast it comes back, how springy (1: not at all); from the neck to the eyes
const size = (x, y) => Math.hypot(x / NECK.side, y / (y > 0 ? NECK.up : NECK.down));
// from what the finger asks to what the neck does: the same near the middle, never past the end
export function neck(x, y, out) { const n = size(x, y), k = n < 1e-6 ? 1 : Math.tanh(n) / n; out[0] = x * k; out[1] = y * k; return out; }
export function makeHead() {
  const s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, id: null, px: 0, py: 0 }, o = [0, 0];
  const down = (id, x, y) => { if (s.id !== null) return false; s.id = id; s.px = x; s.py = y; s.tx = s.x; s.ty = s.y; return true; };   // caught in the middle of its way back, it stays right there
  const move = (id, x, y) => {
    if (id !== s.id) return; s.tx += (x - s.px) * FEEL; s.ty -= (y - s.py) * FEEL; s.px = x; s.py = y;
    const n = size(s.tx, s.ty); if (n > 1.9) { s.tx *= 1.9 / n; s.ty *= 1.9 / n; }   // at the end it doesn't store up more: turn round and it comes along at once
  };
  const up = id => { if (id !== undefined && id !== s.id) return; s.id = null; s.tx = s.ty = 0; };
  function step(dt) {
    if (s.id === null && !s.x && !s.y && !s.vx && !s.vy) return; dt = Math.min(dt, .1); const w = s.id === null ? FREE : HELD, z = s.id === null ? SPRING : 1, n = Math.ceil(dt / .004) || 1, h = dt / n;
    for (let i = 0; i < n; i++) { s.vx += (w * w * (s.tx - s.x) - 2 * z * w * s.vx) * h; s.vy += (w * w * (s.ty - s.y) - 2 * z * w * s.vy) * h; s.x += s.vx * h; s.y += s.vy * h; }
    if (s.id === null && Math.abs(s.x) + Math.abs(s.y) < .01 && Math.abs(s.vx) + Math.abs(s.vy) < .05) s.x = s.y = s.vx = s.vy = 0;
  }
  // after the script has placed the camera. q, a, b: a quaternion and two vectors to work with
  function turn(c, q, a, b) {
    if (!s.x && !s.y) return; neck(s.x, s.y, o); const g = Math.hypot(o[0], o[1]); if (g < 1e-4) return; q.setFromAxisAngle(a.set(o[1] / g, -o[0] / g, 0), g * Math.PI / 180);
    a.set(0, ARM[0], ARM[1]); b.copy(a).applyQuaternion(q).sub(a).applyQuaternion(c.quaternion); c.position.add(b); c.quaternion.multiply(q);   // the eyes sit in front of the neck, so they move a little too
  }
  return { down, move, up, step, turn, reset() { up(); s.x = s.y = s.vx = s.vy = 0; }, state: s };
}
