// Body physics on a processor core of its own: Body Mass, or Smart Jiggle in its compiled form (../src/flesh-kernel.js).
//   live:  the page sends where her bones are and goes on drawing; the newest result comes back when it's ready (body-core.js)
//   ahead: the bone positions of a whole dance, for Dance Ahead (dance-ahead.js). In small portions, so live never waits for it
import { makeBodyMass } from '../src/bodymass.js?v=61336';
import { makeFlesh } from '../src/flesh.js?v=61336';
import { compile, kernel } from '../src/flesh-kernel.js?v=6150';

// just the parts of three.js's Vector3 the two engines use
export class V {
  constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
  set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
  copy(v) { this.x = v.x; this.y = v.y; this.z = v.z; return this; }
  clone() { return new V(this.x, this.y, this.z); }
  add(v) { this.x += v.x; this.y += v.y; this.z += v.z; return this; }
  sub(v) { this.x -= v.x; this.y -= v.y; this.z -= v.z; return this; }
  addScaledVector(v, s) { this.x += v.x * s; this.y += v.y * s; this.z += v.z * s; return this; }
  multiplyScalar(s) { this.x *= s; this.y *= s; this.z *= s; return this; }
  divideScalar(s) { return this.multiplyScalar(1 / s); }
  dot(v) { return this.x * v.x + this.y * v.y + this.z * v.z; }
  length() { return Math.sqrt(this.dot(this)); }
  distanceTo(v) { return Math.hypot(this.x - v.x, this.y - v.y, this.z - v.z); }
  normalize() { return this.divideScalar(this.length() || 1); }
  lerp(v, a) { this.x += (v.x - this.x) * a; this.y += (v.y - this.y) * a; this.z += (v.z - this.z) * a; return this; }
  cross(b) { const { x, y, z } = this; return this.set(y * b.z - z * b.y, z * b.x - x * b.z, x * b.y - y * b.x); }
  applyMatrix4(m) { const { x, y, z } = this, e = m.elements; return this.set(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]); }
  transformDirection(m) { const { x, y, z } = this, e = m.elements; return this.set(e[0] * x + e[4] * y + e[8] * z, e[1] * x + e[5] * y + e[9] * z, e[2] * x + e[6] * y + e[10] * z).normalize(); }
}
const BodyMass = makeBodyMass({ Vector3: V }), Flesh = makeFlesh({ Vector3: V }, BodyMass);
const vec = o => new V(o.x, o.y, o.z), P3 = o => ({ x: o.x, y: o.y, z: o.z });

// ---- the engine she wears, as plain data (called on the page), and back to a working engine (called here)
const PLAIN = ['links', 'regions', 'pairs', 'near', 'L', 'apex', 'ex', 'soft', 'nT', 'T', 'vol', 'mu', 'side', 'butt', 'im', 'touch'];
export function pack(body) {
  const bones = [], at = b => { let i = bones.indexOf(b); if (i < 0) i = bones.push(b) - 1; return i; };
  const out = { flesh: !!body.nT, B: { hips: at(body.B.hips), l: at(body.B.l), r: at(body.B.r) } };
  for (const k of PLAIN) if (body[k] !== undefined) out[k] = body[k];
  for (const k of ['upH', 'sideH', 'thighL', 'thighR']) out[k] = P3(body[k]);
  out.nodes = body.nodes.map(n => ({ side: n.side, row: n.row, butt: n.butt, deg: n.deg, hz: n.hz, k: n.k, area: n.area, c: n.c, emb: n.emb, bind: n.bind.map(b => ({ b: at(b.b), w: b.w, p: P3(b.p), n: P3(b.n), u: P3(b.u) })) }));
  if (body.nT) out.N = body.N.map(n => ({ s: n.s, i: n.i, cleft: n.cleft, pin: n.pin, bind: n.bind.map(b => ({ b: at(b.b), w: b.w, p: P3(b.p) })) }));
  return { data: out, bones };
}
export function revive(d) {
  const o = Object.create((d.flesh ? Flesh : BodyMass).prototype), mats = [], bone = i => mats[i] || (mats[i] = { matrixWorld: { elements: new Float64Array(16) } });
  for (const k of PLAIN) if (d[k] !== undefined) o[k] = d[k];
  for (const k of ['upH', 'sideH', 'thighL', 'thighR']) o[k] = vec(d[k]);
  o.B = { hips: bone(d.B.hips), l: bone(d.B.l), r: bone(d.B.r) }; o.on = true; o.ready = false; o.data = new Float32Array(d.nodes.length * 12);
  o.nodes = d.nodes.map(n => ({ ...n, bind: n.bind.map(b => ({ b: bone(b.b), w: b.w, p: vec(b.p), n: vec(b.n), u: vec(b.u) })), t: new V(), t0: new V(), tp: new V(), n: new V(), u: new V(), x: new V(), v: new V(), px: new V(), d: new V() }));
  if (d.flesh) { o.N = d.N.map(n => ({ ...n, bind: n.bind.map(b => ({ b: bone(b.b), w: b.w, p: vec(b.p) })) })); for (const k of ['X', 'P', 'Ve', 'A', 'B0', 'Tv', 'Q']) o[k] = new Float64Array(o.N.length * 3); o.inv = new Float64Array(o.nT * 9); o.bad = new Uint8Array(o.nT); o.fwd = new V(); }
  o.mats = mats; return o;
}
// mats: every bone's place for every picture, the run-up first. Returns 576 numbers per picture, without the run-up
export function bake(o, mats, bones, warm, dt) {
  const total = mats.length / (bones * 16), size = o.data.length, out = new Float32Array((total - warm) * size); o.ready = false;
  for (let f = 0; f < total; f++) {
    for (let b = 0; b < bones; b++) if (o.mats[b]) o.mats[b].matrixWorld.elements.set(mats.subarray((f * bones + b) * 16, (f * bones + b + 1) * 16));
    o.update(dt); if (f >= warm) out.set(o.data, (f - warm) * size);
  }
  return out;
}
// One engine, ready to take bone positions: the compiled Smart Jiggle, or the script version
let module = null;
export async function engineFrom(d, bones) {
  const o = revive(d);
  if (d.flesh) try { module ||= await compile(); const ids = new Map(o.mats.map((m, i) => [m, i])), k = await kernel(o, module, b => ids.get(b), bones); return { fast: true, tune(t) { o.soft = t.soft; o.ex = t.ex; }, reset: () => k.reset(), step(m, dt) { k.mats.set(m); return k.step(dt); } }; } catch (e) { console.warn('compiled tissue', e); }
  return { fast: false, tune(t) { o.soft = t.soft; o.ex = t.ex; }, reset() { o.ready = false; }, step(m, dt) { for (let b = 0; b < bones; b++) if (o.mats[b]) o.mats[b].matrixWorld.elements.set(m.subarray(b * 16, b * 16 + 16)); o.update(dt); return o.data; } };
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  let ready = null;
  const portion = f => new Promise(r => setTimeout(() => { f(); r(); }, 0));
  self.onmessage = async e => {
    const m = e.data;
    try {
      if (m.engine) ready = engineFrom(m.engine, m.count);
      const E = await ready; if (!E) return m.id && self.postMessage({ id: m.id, error: 'no engine' });
      if (m.tune) E.tune(m.tune);
      if (m.live) { if (m.reset) E.reset(); const t = performance.now(), out = Float32Array.from(E.step(m.live, m.dt)); self.postMessage({ live: out, back: m.live, ms: performance.now() - t, fast: E.fast }, [out.buffer, m.live.buffer]); }
      if (m.mats) {
        const size = m.bones * 16, total = m.mats.length / size, out = new Float32Array((total - m.warm) * 576); E.reset();
        for (let f = 0; f < total;) await portion(() => { const t = performance.now(); do { const r = E.step(m.mats.subarray(f * size, (f + 1) * size), m.dt); if (f >= m.warm) out.set(r, (f - m.warm) * 576); f++; } while (f < total && performance.now() - t < 12); });
        self.postMessage({ id: m.id, out }, [out.buffer]);
      }
    } catch (x) { self.postMessage({ id: m.id, error: String(x?.message || x) }); }
  };
}
