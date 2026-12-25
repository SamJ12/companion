// V6.19.0 Painted Words: the glow around her on the relationship page. A soft light in her color behind her, a tight bright line
// close to her outline, and a thin edge of light on her hair and shoulders.
// Made once, right after her picture is taken. The blur is worked out here on a small copy: iPhones ignore the canvas's own blur
// (ctx.filter), so there her old halo was never soft.
const SMALL = 300, clamp = x => x < 0 ? 0 : x > 1 ? 1 : x;

// three passes of a box blur: as good as a real one for light
export function soften(a, n, r) {
  let from = a, to = new Float32Array(n * n), spare = new Float32Array(n * n);   // the original is only read
  for (let pass = 0; pass < 6; pass++) {
    const step = pass % 2 ? n : 1, line = pass % 2 ? 1 : n, q = 1 / (2 * r + 1);
    for (let l = 0; l < n; l++) { const o = l * line; let v = 0; for (let x = -r; x <= r; x++) v += from[o + Math.min(n - 1, Math.max(0, x)) * step]; for (let x = 0; x < n; x++) { to[o + x * step] = v * q; v += from[o + Math.min(n - 1, x + r + 1) * step] - from[o + Math.max(0, x - r) * step]; } }
    from = to; to = spare; spare = from;
  }
  return from;
}
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const rgb = hex => { const v = parseInt(hex.slice(1), 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; };

// picture: a square canvas with her on nothing. Returns a new one with the light in it
export function glow(picture, color) {
  const W = picture.width, n = SMALL, small = canvas(n, n), s = small.getContext('2d', { willReadFrequently: true }); s.imageSmoothingQuality = 'high'; s.drawImage(picture, 0, 0, n, n);
  const d = s.getImageData(0, 0, n, n), p = d.data, a = new Float32Array(n * n); for (let i = 0; i < a.length; i++) a[i] = p[i * 4 + 3] / 255;
  const near = soften(a, n, 1), wide = soften(a, n, 5), c = rgb(/^#[0-9a-f]{6}$/i.test(color) ? color : '#ffffff'), lite = c.map(v => v * .45 + 255 * .55), hot = c.map(v => v * .7 + 255 * .3);
  const back = s.createImageData(n, n), edge = s.createImageData(n, n), B = back.data, E = edge.data;
  for (let i = 0; i < a.length; i++) {
    const t = clamp(near[i] * 1.9) * .95, w = clamp(wide[i] * 1.5) * .62, A = t + w * (1 - t), k = i * 4;
    if (A > .003) { for (let j = 0; j < 3; j++) B[k + j] = (lite[j] * t + hot[j] * w * (1 - t)) / A; B[k + 3] = A * 255; }
    const r = clamp((a[i] - near[i]) * 2.1) * .62; if (r > .01) { for (let j = 0; j < 3; j++) E[k + j] = lite[j]; E[k + 3] = r * 255; }
  }
  const out = canvas(W, W), g = out.getContext('2d'), her = canvas(W, W), h = her.getContext('2d'); g.imageSmoothingQuality = h.imageSmoothingQuality = 'high';
  h.drawImage(picture, 0, 0); h.globalCompositeOperation = 'source-atop'; s.putImageData(edge, 0, 0); h.drawImage(small, 0, 0, W, W);
  s.putImageData(back, 0, 0); g.drawImage(small, 0, 0, W, W); g.drawImage(her, 0, 0);
  // it fades before the picture ends, so there is never a hard cut
  g.globalCompositeOperation = 'destination-in';
  for (const [x0, y0, x1, y1] of [[0, 0, W * .035, 0], [W, 0, W * .965, 0], [0, 0, 0, W * .02], [0, W, 0, W * .9]]) { const f = g.createLinearGradient(x0, y0, x1, y1); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, '#000'); g.fillStyle = f; g.fillRect(0, 0, W, W); }
  small.width = small.height = her.width = her.height = 1; return out;
}
