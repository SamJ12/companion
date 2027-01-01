// V6.63.0 First Light: develops a character's shape for the loading screen (shape.js) on its own core: finds them in the picture, cuts it to size,
// keeps only what is them, in white.
export function trim(px, W, H) {   // px: from the graphics chip, upside down -> { x, y, w, h (from the top), full: touches the edge }
  let a = W, b = H, c = -1, d = -1; for (let y = 0; y < H; y++) for (let x = 0, i = (H - 1 - y) * W * 4 + 3; x < W; x++, i += 4) if (px[i] > 40) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; }
  return c < 0 ? null : { x: a, y: b, w: c - a + 1, h: d - b + 1, full: a < 2 || b < 2 || c > W - 3 || d > H - 3 };
}
export function paint(px, W, H, r, pad) {
  const w = r.w + pad * 2, h = r.h + pad * 2, o = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < r.h; y++) for (let x = 0, i = ((H - 1 - y - r.y) * W + r.x) * 4 + 3, j = ((y + pad) * w + pad) * 4; x < r.w; x++, i += 4, j += 4) { const v = Math.min(255, px[i] * 1.5); if (v > 12) { o[j] = o[j + 1] = o[j + 2] = 255; o[j + 3] = v; } }
  return { data: o, w, h };
}
export async function develop({ px, W, H }) {
  const r = trim(px, W, H); if (!r || r.full || r.h < H * .2) return { edge: !!r?.full }; const pad = Math.round(r.h * .02), p = paint(px, W, H, r, pad), c = typeof OffscreenCanvas === 'undefined' ? Object.assign(document.createElement('canvas'), { width: p.w, height: p.h }) : new OffscreenCanvas(p.w, p.h);
  c.getContext('2d').putImageData(new ImageData(p.data, p.w, p.h), 0, 0); const blob = c.convertToBlob ? await c.convertToBlob({ type: 'image/png' }) : await new Promise(ok => c.toBlob(ok, 'image/png')); return { blob, w: p.w, h: p.h, top: r.y - pad };
}
if (typeof document === 'undefined' && typeof self !== 'undefined' && typeof WorkerGlobalScope !== 'undefined') self.onmessage = async ({ data }) => { try { postMessage(await develop(data)); } catch (e) { postMessage({ error: String(e) }); } };
