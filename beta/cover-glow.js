// The light around her on the relationship page (V6.19.1 Painted Light). No line around her: a wide soft glow in her color behind
// her, and strokes of light on her only where a lamp would hit: one from the top right, a weaker one from the left. A stroke is her
// shape minus her shape moved away from the lamp, so it is wide where she faces the light, thin beside it, and gone behind it.
// Made once, right after her picture is taken. The blur is worked out here on a small copy: iPhones ignore the canvas's own blur
// (ctx.filter).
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

// one lamp: x, y point to it; far is the widest stroke in thousandths of the picture; from/to: where along the picture it fades
function lamp(picture, x, y, far, color, from, to) {
  const W = picture.width, out = canvas(W, W), g = out.getContext('2d'), one = canvas(W, W), o = one.getContext('2d'), u = W / 1000;
  for (const [k, strength] of [[1, .34], [.6, .5], [.3, .85]]) {   // wide and faint to thin and bright, as a brush would
    o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, W, W); o.drawImage(picture, 0, 0);
    o.globalCompositeOperation = 'destination-out'; o.drawImage(picture, -x * far * k * u, -y * far * k * u); g.globalAlpha = strength; g.drawImage(one, 0, 0);
  }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-in'; const f = g.createLinearGradient(...from.map(v => v * W), ...to.map(v => v * W));
  f.addColorStop(0, `rgba(${color},1)`); f.addColorStop(.45, `rgba(${color},.75)`); f.addColorStop(1, `rgba(${color},0)`); g.fillStyle = f; g.fillRect(0, 0, W, W);
  one.width = one.height = 1; return out;
}

// picture: a square canvas with her on nothing. Returns a new one with the light in it
export function glow(picture, color) {
  const W = picture.width, n = SMALL, small = canvas(n, n), s = small.getContext('2d', { willReadFrequently: true }); s.imageSmoothingQuality = 'high'; s.drawImage(picture, 0, 0, n, n);
  const d = s.getImageData(0, 0, n, n), p = d.data, a = new Float32Array(n * n); for (let i = 0; i < a.length; i++) a[i] = p[i * 4 + 3] / 255;
  const wide = soften(a, n, 8), c = rgb(/^#[0-9a-f]{6}$/i.test(color) ? color : '#ffffff'), hot = c.map(v => v * .72 + 255 * .28), lite = c.map(v => Math.round(v * .3 + 255 * .7));
  for (let i = 0; i < a.length; i++) { const k = i * 4; p[k] = hot[0]; p[k + 1] = hot[1]; p[k + 2] = hot[2]; p[k + 3] = clamp(wide[i] * 1.1) * .58 * 255; }
  const out = canvas(W, W), g = out.getContext('2d'), her = canvas(W, W), h = her.getContext('2d'); g.imageSmoothingQuality = 'high';
  h.drawImage(picture, 0, 0); h.globalCompositeOperation = 'source-atop';
  for (const l of [lamp(picture, -.94, .1, 9, lite, [0, .5], [.75, .6]), lamp(picture, .8, -.6, 13, '255,250,238', [.85, .05], [.3, 1])]) { h.drawImage(l, 0, 0); l.width = l.height = 1; }
  s.putImageData(d, 0, 0); g.drawImage(small, 0, 0, W, W); g.drawImage(her, 0, 0);
  // it fades before the picture ends, so there is never a hard cut
  g.globalCompositeOperation = 'destination-in';
  for (const [x0, y0, x1, y1] of [[0, 0, W * .035, 0], [W, 0, W * .965, 0], [0, 0, 0, W * .02], [0, W, 0, W * .9]]) { const f = g.createLinearGradient(x0, y0, x1, y1); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, '#000'); g.fillStyle = f; g.fillRect(0, 0, W, W); }
  small.width = small.height = her.width = her.height = 1; return out;
}
