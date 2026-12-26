// V6.23.0 Second Core: the darkroom. Turns what the graphics chip saw into the finished picture: sharpened, lit, faded, saved small.
// It only needs numbers, so it runs on a second processor core (cover-develop-worker.js) and the page never waits for it. Without
// that core it runs here on the page and gives exactly the same picture.
// The first half is the engine's own recipe (base.js, posedShot), step by step, without the steps her cover never used.
import { glow } from './cover-glow.js?v=6230';

export const paper = (w, h) => { if (typeof document === 'undefined') return new OffscreenCanvas(w, h); const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const free = (...all) => { for (const c of all) c.width = c.height = 1; };

// raw: w x h points from below to above; t: size of the picture; surf: how her surface is turned (cover-shot.js), or null
// fade: [from, to], where she melts into the page (0 top, 1 bottom)
export function develop(raw, w, h, t, { color, realistic, surf, fade }) {
  const big = paper(w, h), line = w * 4, up = new Uint8ClampedArray(raw.buffer, raw.byteOffset, raw.byteLength), swap = new Uint8ClampedArray(line);
  for (let y = 0; y < h >> 1; y++) { const p = y * line, q = (h - 1 - y) * line; swap.set(up.subarray(p, p + line)); up.copyWithin(p, q, q + line); up.set(swap, q); }   // turned over in place, no second copy
  big.getContext('2d').putImageData(new ImageData(up, w, h), 0, 0);
  const crisp = paper(t, t), y = crisp.getContext('2d', { willReadFrequently: true }); y.imageSmoothingQuality = 'high'; y.drawImage(big, 0, 0, t, t);
  { const img = y.getImageData(0, 0, t, t), o = img.data, s = new Uint8ClampedArray(o), k = t * 4;
    for (let j = 1; j < t - 1; j++) for (let i = (j * t + 1) * 4, end = (j * t + t - 1) * 4; i < end; i += 4) { if (s[i + 3] < 8) continue; for (let c = i; c < i + 3; c++) o[c] = s[c] + (s[c] - (s[c - 4] + s[c + 4] + s[c - k] + s[c + k]) / 4) * .55; }
    y.putImageData(img, 0, 0); }
  const out = paper(t, t), n = out.getContext('2d'); n.imageSmoothingQuality = 'high';
  n.filter = 'contrast(1.06) saturate(1.1)'; n.drawImage(crisp, 0, 0); n.filter = 'none'; free(crisp);
  n.globalCompositeOperation = 'screen'; n.globalAlpha = realistic ? .18 : .07; n.filter = `blur(${Math.round(t / 90)}px) brightness(1.1)`; n.drawImage(big, 0, 0, t, t); n.filter = 'none'; n.globalAlpha = 1; n.globalCompositeOperation = 'source-over'; free(big);
  const done = glow(out, color, surf, paper); free(out);
  if (fade) { const g = done.getContext('2d'), f = g.createLinearGradient(0, 0, 0, t); f.addColorStop(fade[0], '#000'); f.addColorStop(fade[1], 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = f; g.fillRect(0, 0, t, t); g.globalCompositeOperation = 'source-over'; }
  return done;
}
export const keepsake = c => c.convertToBlob ? c.convertToBlob({ type: 'image/webp', quality: .92 }) : new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(Error('no picture')), 'image/webp', .92));
