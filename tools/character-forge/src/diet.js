// Texture diet: big models die on phones because every picture sits in memory at full size (a 4K picture is 64 MB).
// While a model loads, every picture any loader asks for goes through here, ONE AT A TIME:
// read → shrink to the final size → keep only that small file (JPEG/PNG) → show a 512 px copy in the preview.
import * as THREE from 'three';
import { baseOf } from './archive.js';

export const FINAL = 2048, PREVIEW = 512;
export const store = new WeakMap();        // preview image -> { blob, alpha, w, h, w0, h0 }
export const side = { files: new Map() };  // basename -> () => Promise<Blob>   (textures inside an archive)
const S = { on: false, pending: 0, done: 0, failed: 0, notify: null, q: Promise.resolve() };
export const dietStats = S;

export function canvas(w, h) { if (typeof OffscreenCanvas !== 'undefined') { try { const c = new OffscreenCanvas(w, h); if (c.getContext('2d')) return c; } catch { } } const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
export const free = c => { try { if (c && 'width' in c && c.getContext) { c.width = c.height = 0; } else c?.close?.(); } catch { } };
export async function toBlob(c, type, q) { return c.convertToBlob ? c.convertToBlob({ type, quality: q }) : new Promise((ok, bad) => c.toBlob(b => b ? ok(b) : bad(new Error('Couldn\'t save a picture (out of memory?)')), type, q)); }
export async function decode(blob) {
  try { return await createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch { }
  try { return await createImageBitmap(blob); } catch { }
  const u = URL.createObjectURL(blob);
  try { const im = new Image(); im.src = u; await im.decode(); return im; } finally { setTimeout(() => URL.revokeObjectURL(u), 1000); }
}
function hasAlpha(ctx, w, h) { const d = ctx.getImageData(0, 0, w, h).data; for (let i = 3; i < d.length; i += 4) if (d[i] < 250) return true; return false; }

// draw any picture (bitmap, <img>, canvas, or raw pixels) at most `cap` px, optionally upside down
export function draw(img, cap, flip = false) {
  const w0 = img.width, h0 = img.height, s = Math.min(1, cap / Math.max(w0, h0)), w = Math.max(1, Math.round(w0 * s)), h = Math.max(1, Math.round(h0 * s));
  let src = img, tmp = null;
  if (img.data) {   // raw pixels (TGA): onto a canvas first
    tmp = canvas(w0, h0); const sx = tmp.getContext('2d'), d = new Uint8ClampedArray(w0 * h0 * 4), n = Math.round(img.data.length / (w0 * h0));
    for (let i = 0, j = 0; i < d.length; i += 4, j += n) { d[i] = img.data[j]; d[i + 1] = img.data[j + 1]; d[i + 2] = img.data[j + 2]; d[i + 3] = n > 3 ? img.data[j + 3] : 255; }
    sx.putImageData(new ImageData(d, w0, h0), 0, 0); src = tmp;
  }
  const c = canvas(w, h), ctx = c.getContext('2d', { willReadFrequently: true }); ctx.imageSmoothingQuality = 'high';
  if (flip) { ctx.translate(0, h); ctx.scale(1, -1); }
  ctx.drawImage(src, 0, 0, w, h); free(tmp);
  return { c, ctx, w, h };
}
// the final small file for one picture
export async function encode(img, cap, flip = false, alphaKnown) {
  const { c, ctx, w, h } = draw(img, cap, flip);
  const alpha = alphaKnown ?? hasAlpha(ctx, w, h);
  const blob = await toBlob(c, alpha ? 'image/png' : 'image/jpeg', 0.88); free(c);
  return { blob, alpha, w, h };
}
async function preview(img) { const { c } = draw(img, PREVIEW); try { const b = await createImageBitmap(c); free(c); return b; } catch { return c; } }

// one picture through the diet: source blob -> { final, preview }
export async function slim(blob, cap = FINAL) {
  const img = await decode(blob);
  try {
    const fin = await encode(img, cap), pv = await preview(img);
    store.set(pv, { ...fin, w0: img.width, h0: img.height, src: blob.size > 3e6 ? null : blob });   // small originals kept for "never bigger than before"
    return pv;
  } finally { free(img); }
}
const queue = fn => (S.q = S.q.then(fn, fn));   // strictly one picture at a time

async function sourceOf(url) {
  if (!/^(blob|data):/.test(url)) { const b = baseOf(decodeURIComponent(url)), g = side.files.get(b) || side.files.get(b.replace(/\.[^.]+$/, '')); if (g) return g(); }
  const r = await fetch(url); if (!r.ok) throw new Error('missing'); return r.blob();
}
function wrap(proto, isFile) {
  const orig = proto.load;
  proto.load = function (url, onLoad, onProgress, onError) {
    if (!S.on) return orig.call(this, url, onLoad, onProgress, onError);
    url = this.manager.resolveURL(this.path ? this.path + url : url);
    if (isFile) {   // only archive side files (glTF .bin, .tga) are redirected; everything else loads as usual
      const b = baseOf(decodeURIComponent(url)); if (/^(blob|data):/.test(url) || !side.files.has(b)) return orig.call(this, url, onLoad, onProgress, onError);
    }
    const m = this.manager; m.itemStart(url); S.pending++; S.notify?.();
    (async () => {
      try {
        const blob = await sourceOf(url);
        if (isFile) { const buf = await blob.arrayBuffer(); onLoad?.(this.responseType === 'arraybuffer' || !this.responseType ? buf : new TextDecoder().decode(buf)); }
        else { const pv = await queue(() => slim(blob)); onLoad?.(pv); }
        S.done++; m.itemEnd(url);
      } catch (e) { S.failed++; S.done++; onError?.(e); m.itemError(url); m.itemEnd(url); }
      S.notify?.();
    })();
    return isFile ? undefined : {};
  };
}
wrap(THREE.ImageLoader.prototype, false);
wrap(THREE.ImageBitmapLoader.prototype, false);
wrap(THREE.FileLoader.prototype, true);

export function dietOn(notify) { S.on = true; S.pending = S.done = S.failed = 0; S.notify = notify; }
export async function dietOff() { while (S.done < S.pending) await new Promise(r => setTimeout(r, 100)); S.on = false; S.notify = null; side.files = new Map(); }
