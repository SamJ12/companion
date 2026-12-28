// V6.36.2 Free Camera: while a motion plays under the slim bar of Text to Animation, the camera is the viewer's alone.
// One finger turns (all the way round), two fingers zoom and move, a double tap goes back to how it was. It stays where it is left, also into the
// next motion; it only comes along when she walks away. Elsewhere the engine's own camera springs back to the front; that is what it fought with.
// Off, it costs one comparison per picture.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), KEYS = ['yaw', 'pitch', 'dist', 'px', 'py'], fingers = new Map();
let want = false, c = null, gap = 0, mid = null, moved = 0, tapAt = 0, vx = 0, vy = 0, last = 0;
export function free(on) { want = !!on; if (!on) fingers.clear(); }
function start(a, hips) {   // from exactly the view there is now
  const V = a.camera.position.constructor, look = a.camLook, d = a.camera.position.clone().sub(look), dist = d.length() || 3;
  c = { hips: hips.clone(), off: look.clone().sub(hips), y: look.y, side: new V(), target: { pos: new V(), look: new V() } };
  Object.assign(c, { yaw: Math.atan2(d.x, d.z), pitch: Math.asin(clamp(d.y / dist, -1, 1)), dist, px: 0, py: 0 }); c.home = {}; for (const k of KEYS) c.home[k] = c[k + '1'] = c[k];
}
function tick(a, dt) {
  if (!want) { if (c) { c = null; a.camTarget = null; try { a.frame(); } catch { } } return; }
  const node = a.vrm?.humanoid?.getRawBoneNode('hips'); if (!node || !a.camLook) return; const V = a.camera.position.constructor, h = (tick.h ||= new V()).setFromMatrixPosition(node.matrixWorld); if (!c) start(a, h);
  const k = 1 - Math.exp(-dt * (fingers.size ? 24 : 9)); for (const n of KEYS) c[n] += (c[n + '1'] - c[n]) * k;
  const f = 1 - Math.exp(-dt * 4); c.hips.x += (h.x - c.hips.x) * f; c.hips.z += (h.z - c.hips.z) * f;
  const { pos, look } = c.target; look.set(c.hips.x + c.off.x, c.y + c.py, c.hips.z + c.off.z).addScaledVector(c.side.set(Math.cos(c.yaw), 0, -Math.sin(c.yaw)), c.px);
  pos.set(Math.sin(c.yaw) * Math.cos(c.pitch), Math.sin(c.pitch), Math.cos(c.yaw) * Math.cos(c.pitch)).multiplyScalar(c.dist).add(look); pos.y = Math.max(.05, pos.y);
  if (a.orbit) a.orbit.yaw = a.orbit.pitch = a.orbit.vy = a.orbit.vp = 0; a.camTarget = c.target; (a.camBase ||= pos.clone()).copy(pos); a.camLook.copy(look);
  c.scale = 2 * c.dist * Math.tan(a.camera.fov * Math.PI / 360) / (a.camera.zoom || 1) / innerHeight;   // metres per point on the screen
}
function grip() { const p = [...fingers.values()]; if (p.length < 2) { mid = null; gap = 0; return; } mid = [(p[0].x + p[1].x) / 2, (p[0].y + p[1].y) / 2]; gap = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); }
if (typeof window !== 'undefined' && window.addEventListener) {
  const on = (n, f) => window.addEventListener(n, f, { capture: true, passive: false }), mine = e => c && want && e.target?.id === 'stage', zoom = q => { c.dist1 = clamp(c.dist1 * q, c.home.dist * .16, c.home.dist * 2.2); };
  on('pointerdown', e => { if (!mine(e)) return; e.stopImmediatePropagation(); if (!fingers.size) moved = 0; fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); vx = vy = 0; last = e.timeStamp; grip(); });
  on('pointermove', e => {
    const f = fingers.get(e.pointerId); if (!f || !c) return; e.stopImmediatePropagation(); const dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (fingers.size === 1) { const t = Math.max(4, e.timeStamp - last); last = e.timeStamp; vx += (dx / t - vx) * .5; vy += (dy / t - vy) * .5; c.yaw1 -= dx * .0095; c.pitch1 = clamp(c.pitch1 + dy * .007, -.5, 1.45); return; }
    const m = mid, g = gap; grip(); if (!m || !mid) return; if (g > 20 && gap > 20) zoom(g / gap); const s = c.scale || 0, r = c.home.dist * .5; c.px1 = clamp(c.px1 - (mid[0] - m[0]) * s, -r, r); c.py1 = clamp(c.py1 + (mid[1] - m[1]) * s, -r, r);
  });
  for (const n of ['pointerup', 'pointercancel']) on(n, e => {
    const two = fingers.size > 1; if (!fingers.delete(e.pointerId)) return; e.stopImmediatePropagation(); grip(); if (!c || fingers.size) { vx = vy = 0; last = e.timeStamp; return; }
    if (moved < 8 && n === 'pointerup') { if (e.timeStamp - tapAt < 330) { const turn = Math.round((c.yaw - c.home.yaw) / 6.28319) * 6.28319; for (const k of KEYS) c[k + '1'] = c.home[k]; c.yaw1 += turn; } tapAt = e.timeStamp; }
    else if (!two && e.timeStamp - last < 60) { c.yaw1 -= clamp(vx, -1.5, 1.5) * 1.2; c.pitch1 = clamp(c.pitch1 + clamp(vy, -2, 2) * .5, -.5, 1.45); }   // glides out
  });
  on('click', e => { if (mine(e)) { e.stopImmediatePropagation(); e.preventDefault(); } });
  on('wheel', e => { if (mine(e)) { e.stopImmediatePropagation(); e.preventDefault(); zoom(Math.exp(e.deltaY * .0015)); } });
  window.__freeCam = { tick, free, get state() { return c; } };
}
