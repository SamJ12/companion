// The second core of cover-develop.js: gets what the graphics chip saw, gives back the finished picture as a file.
import { develop, keepsake } from './cover-develop.js?v=6230';
self.onmessage = async ({ data: { id, raw, w, h, t, more } }) => {
  try { const c = develop(raw, w, h, t, more), blob = await keepsake(c); c.width = c.height = 1; self.postMessage({ id, blob }); }
  catch (e) { self.postMessage({ id, error: String(e?.message || e) }); }
};
self.postMessage({ ready: typeof OffscreenCanvas === 'function' && !!new OffscreenCanvas(1, 1).getContext('2d') });
