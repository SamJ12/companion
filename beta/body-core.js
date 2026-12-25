// V6.15.0: live body physics (Body Mass, Smart Jiggle) on a second processor core. The page hands over where her bones are and
// draws on; the newest finished movement is blended in, a moment behind her like flesh is anyway. Without a second core, or while
// it starts, the engine runs on the page as before.
import { pack } from './dance-ahead-worker.js?v=6150';
let worker = null, dead = false, cur = null;
const fail = why => { console.warn('body core', why); dead = true; try { worker?.terminate(); } catch { } worker = null; cur = null; };
function start(body) {
  const p = pack(body); worker?.terminate(); worker = new Worker(new URL('./dance-ahead-worker.js?v=6150', import.meta.url), { type: 'module' });
  const c = cur = { body, bones: p.bones, tune: `${body.soft},${body.ex}`, from: new Float32Array(576), to: null, at: 0, every: 33, sent: 0, busy: false, due: 0, buf: null, ms: 0, fast: false, n: 0 };
  worker.onerror = e => fail(e.message);
  worker.onmessage = e => { if (cur !== c) return; const m = e.data; if (m.error) return fail(m.error); if (!m.live) return; const t = performance.now(); c.from.set(c.now || c.from); c.to = m.live; c.buf = m.back; c.busy = false; c.ms = m.ms; c.fast = m.fast; c.n++; c.every += (Math.min(90, t - c.at) - c.every) * .3; c.at = t; };
  worker.postMessage({ engine: p.data, count: p.bones.length });
}
// once per picture, instead of body.update(dt). False: not available, run it here
export function step(body, dt) {
  if (dead || typeof Worker !== 'function') return false;
  try {
    if (cur?.body !== body) start(body); const c = cur; c.due = Math.min(.4, c.due + dt);
    if (!c.busy && c.due > .015) {   // where her bones were in the picture you just saw: nothing has to be worked out for it
      const m = c.buf?.length === c.bones.length * 16 ? c.buf : new Float32Array(c.bones.length * 16); c.buf = null; c.bones.forEach((b, i) => m.set(b.matrixWorld.elements, i * 16));
      const msg = { live: m, dt: Math.min(.1, c.due) }, t = `${body.soft},${body.ex}`; if (t !== c.tune || !c.n) { c.tune = t; msg.tune = { soft: body.soft, ex: body.ex }; } if (!body.ready) { msg.reset = true; body.ready = true; }
      c.due = 0; c.busy = true; worker.postMessage(msg, [m.buffer]);
    }
    if (!c.to) return c.n > 0 || performance.now() - (c.t0 ||= performance.now()) < 3000;   // starting: she holds still for a moment
    const D = c.now || (c.now = new Float32Array(576)), k = Math.min(1, (performance.now() - c.at) / Math.max(12, c.every)), out = body.data, a = c.from, b = c.to; for (let i = 0; i < 576; i++) out[i] = D[i] = a[i] + (b[i] - a[i]) * k;
    return true;
  } catch (e) { fail(e); return false; }
}
export const info = () => cur && { ms: +cur.ms.toFixed(1), compiled: cur.fast, results: cur.n, every: Math.round(cur.every) };
