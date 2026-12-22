// The power meter, three designs. All of them: pull down, let go to shoot, slide back up to cancel.
const RAMP = [[255, 243, 223], [255, 196, 107], [255, 104, 140]], mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
export const heat = (p, a = 1) => `rgba(${(p < .5 ? mix(RAMP[0], RAMP[1], p * 2) : mix(RAMP[1], RAMP[2], p * 2 - 1)).join()},${a})`;
export const TOP = 58, TRAVEL = 190;                       // where the pull starts, and how far it goes
export function drawMeter(c, kind, p, on, light) {
  const W = c.clientWidth, H = c.clientHeight, d = Math.min(3, devicePixelRatio || 1); if (!W) return; if (c.width !== Math.round(W * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
  const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); const ink = a => light ? `rgba(13,13,16,${a})` : `rgba(255,255,255,${a})`, y = TOP + p * TRAVEL, cx = W - 30, g = (y0, y1, ...s) => { const q = x.createLinearGradient(0, y0, 0, y1); s.forEach(([k, v]) => q.addColorStop(k, v)); return q; };
  const ramp = g(TOP, TOP + TRAVEL, [0, light ? '#ffb84d' : heat(0)], [.5, heat(.5)], [1, heat(1)]); x.lineCap = 'round';
  if (kind === 'cue') {                                    // a real little cue drawn back from the cue ball
    x.strokeStyle = ink(.13); x.lineWidth = 1; x.beginPath(); x.moveTo(cx, TOP - 6); x.lineTo(cx, TOP + TRAVEL + 26); x.stroke();
    if (p > .004) { x.save(); x.shadowColor = heat(p, .9); x.shadowBlur = 14; x.strokeStyle = ramp; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, TOP - 8); x.lineTo(cx, y - 3); x.stroke(); x.restore(); }
    const L = 300, w0 = 2.1, w1 = 6.2, at = t => w0 + (w1 - w0) * t, piece = (a, b, f) => { x.fillStyle = f; x.beginPath(); x.moveTo(cx - at(a), y + a * L); x.lineTo(cx + at(a), y + a * L); x.lineTo(cx + at(b), y + b * L); x.lineTo(cx - at(b), y + b * L); x.fill(); }, round = (l, m, r) => { const q = x.createLinearGradient(cx - 6, 0, cx + 6, 0); q.addColorStop(0, l); q.addColorStop(.42, m); q.addColorStop(1, r); return q; };
    x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 8; x.shadowOffsetX = 3; piece(0, 1, '#caa06a'); x.restore();
    piece(0, .02, round('#2d5f99', '#6fa8e0', '#254f80')); piece(.02, .065, round('#cfc6b6', '#fffaf0', '#bdb3a2')); piece(.065, .46, round('#b98a52', '#f7dcae', '#a87a45')); piece(.46, .475, round('#8a6a3a', '#ffe3a8', '#8a6a3a')); piece(.475, .8, round('#160f12', '#4b3a40', '#120c0f')); piece(.8, 1, round('#4a0f22', '#b03a5c', '#3d0c1c'));
    const b = x.createRadialGradient(cx - 4, TOP - 28, 1, cx, TOP - 23, 14); b.addColorStop(0, '#fff'); b.addColorStop(.55, '#f1e8d8'); b.addColorStop(1, '#a99c88'); x.fillStyle = b; x.beginPath(); x.arc(cx, TOP - 23, 12.5, 0, 7); x.fill();
    x.globalCompositeOperation = 'destination-in'; x.fillStyle = g(H - 110, H, [0, '#000'], [1, 'rgba(0,0,0,0)']); x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
  } else if (kind === 'ticks') {                           // fine marks that swell and light up under your finger
    const n = 39; for (let i = 0; i < n; i++) { const k = i / (n - 1), ty = TOP + k * TRAVEL, near = Math.exp(-(((ty - y) / 17) ** 2)) * (on || p > .004 ? 1 : .35), lit = k <= p && p > .004, l = 9 + near * 25 + (i % 6 ? 0 : 5); x.strokeStyle = lit ? (light && k < .3 ? '#f2a63c' : heat(k)) : ink(.2 + near * .5); x.lineWidth = 1.6 + near * 1.1; x.beginPath(); x.moveTo(W - 14, ty); x.lineTo(W - 14 - l, ty); x.stroke(); }
  } else {                                                 // a thin bow with a bead of light
    const px = k => W - 16 - Math.sin(Math.PI * (.12 + .76 * k)) * 26 + 9, path = k1 => { x.beginPath(); for (let k = 0; k <= k1 + .0001; k += .02) x.lineTo(px(Math.min(k, k1)), TOP + Math.min(k, k1) * TRAVEL); x.lineTo(px(k1), TOP + k1 * TRAVEL); };
    x.strokeStyle = ink(.16); x.lineWidth = 2; path(1); x.stroke(); if (p > .004) { x.save(); x.shadowColor = heat(p, .9); x.shadowBlur = 14; x.strokeStyle = ramp; x.lineWidth = 4; path(p); x.stroke(); x.restore(); }
    const bx = px(p); x.save(); x.shadowColor = p > .004 ? heat(p, 1) : 'rgba(0,0,0,.4)'; x.shadowBlur = p > .004 ? 18 : 8; const b = x.createRadialGradient(bx - 3, y - 4, 1, bx, y, 12); b.addColorStop(0, '#fff'); b.addColorStop(1, p > .004 ? heat(p) : '#e2dcd3'); x.fillStyle = b; x.beginPath(); x.arc(bx, y, on ? 12 : 10, 0, 7); x.fill(); x.restore();
  }
  if (p > .004) { x.fillStyle = light ? '#0d0d10' : '#fff'; x.font = '600 17px system-ui,-apple-system,sans-serif'; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText(Math.round(p * 100), kind === 'cue' ? cx - 20 : W - 58, y); }
}
