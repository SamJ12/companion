// V6.63.4 Soft Touch: tap a soft area and it gives a little, then returns; drag and that side follows
// a little, then springs back. The movement itself is the soft-tissue engine she already has
// (src/softjiggle.js, through __softJig.softTouch in smart-jiggle.js): same springs, same walls, so it can
// never deform further than the existing physics already does. This file is only the finger.
// - Adult characters only, never Shibu: __softJig.softAt refuses everyone else, and then the touch falls
//   through to the torso push (hold-sway.js) exactly as before. Same places as the rest (may()).
// - Loaded before hold-sway.js in start.js, so a soft-area hit is claimed here first and never also pushes her
//   torso; anywhere else on her torso the push still has it. Her hands and head come first, as before.
// - Nothing runs while untouched: no loop, no timer. A drag is a capped offset handed to the engine; the
//   engine's own frame does the rest.
import { may } from './hold-hands.js?v=6344';

export const TAP_MS = 350, TAP_PX = 9;
export const isTap = (ms, px) => ms <= TAP_MS && px <= TAP_PX;
// Finger speed at release, px/s, from the last two moves; capped so a flick can't throw her further than a tap
export const flick = (dx, dy, dtMs) => {
  const dt = Math.max(16, dtMs) / 1000, vx = dx / dt, vy = dy / dt, sp = Math.hypot(vx, vy), cap = 1400;
  return sp > cap ? [vx * cap / sp, vy * cap / sp] : [vx, vy];
};

let C = null, press = null, swallow = 0, warned = false;
const off = /[?&]nohold/.test(typeof location === 'undefined' ? '' : location.search);
const oops = e => { if (!warned) console.warn('soft touch', e); warned = true; C = null; press = null; };

if (typeof window !== 'undefined' && window.addEventListener && !off) {
  const on = (n, f) => window.addEventListener(n, f, { capture: true });
  on('pointerdown', e => {
    if (C || window.__hold?.state?.held || window.__holdHead?.state?.held || window.__holdSway?.state?.held || !e.isPrimary || e.button > 0 || e.target?.id !== 'stage') return;
    try {
      const a = window.__av; if (!may(a)) return;
      const hit = window.__softJig?.softAt?.(a, e.clientX, e.clientY); if (!hit) return;   // not a soft area (or not an adult): the torso push keeps it
      e.stopImmediatePropagation();
      const scale = hit.dist * 2 * Math.tan(a.camera.fov * Math.PI / 360) / a.camera.zoom / innerHeight;   // metres per pixel at that depth
      C = { i: hit.i, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, lt: performance.now(), t0: performance.now(), vx: 0, vy: 0, scale, moved: false };
      press = e.pointerId; a.activity?.();
      window.__softJig.softTouch(a, C.i, 'down', 0, 0, 0, 0, scale);
    } catch (x) { oops(x); }
  });
  on('pointermove', e => {
    if (press !== e.pointerId || !C) return;
    e.stopImmediatePropagation();
    const now = performance.now();
    [C.vx, C.vy] = flick(e.clientX - C.lx, e.clientY - C.ly, now - C.lt);
    C.lx = e.clientX; C.ly = e.clientY; C.lt = now; C.x = e.clientX; C.y = e.clientY;
    if (Math.hypot(C.x - C.x0, C.y - C.y0) > TAP_PX) C.moved = true;
    if (!C.moved) return;
    try { const a = window.__av; if (a && may(a)) window.__softJig?.softTouch?.(a, C.i, 'drag', C.x - C.x0, C.y - C.y0, 0, 0, C.scale); } catch (x) { oops(x); }
  });
  for (const n of ['pointerup', 'pointercancel']) on(n, e => {
    if (press !== e.pointerId) return;
    press = null; if (!C) return;
    const c = C; C = null;
    try {
      const a = window.__av; if (!a) return;
      const tap = n === 'pointerup' && isTap(performance.now() - c.t0, Math.hypot(c.x - c.x0, c.y - c.y0));
      window.__softJig?.softTouch?.(a, c.i, tap ? 'tap' : n === 'pointerup' && c.moved ? 'throw' : 'letgo', 0, 0, c.vx, c.vy, c.scale);
      if (c.moved || performance.now() - c.t0 > TAP_MS) swallow = performance.now();
    } catch (x) { oops(x); }
  });
  on('click', e => { if (swallow && performance.now() - swallow < 400 && e.target?.id === 'stage') { e.stopImmediatePropagation(); e.preventDefault(); } swallow = 0; });
  window.addEventListener('blur', () => { press = null; if (C) { try { window.__softJig?.softTouch?.(window.__av, C.i, 'letgo', 0, 0, 0, 0, C.scale); } catch { } C = null; } });
}
if (typeof window !== 'undefined') window.__touchSoft = { get state() { return C; } };
