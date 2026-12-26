// The fitting of Scan Shoulder on a core of its own. Built with: npm run build:shoulder
import { Vector3 } from 'three/src/math/Vector3.js'; import { Quaternion } from 'three/src/math/Quaternion.js'; import { Matrix4 } from 'three/src/math/Matrix4.js'; import { Matrix3 } from 'three/src/math/Matrix3.js'; import { Euler } from 'three/src/math/Euler.js';
import { fit } from './shoulder-fit.js';
self.onmessage = async e => {
  const { id, parts, core, shape } = e.data;
  try { const [a, b] = await Promise.all([core, shape].map(u => fetch(u).then(r => { if (!r.ok) throw Error('data ' + r.status); return r.json(); }))), out = fit({ Vector3, Quaternion, Matrix4, Matrix3, Euler }, a, b, parts); self.postMessage({ id, out }, out?.tex ? [out.tex.buffer, ...out.parts.filter(Boolean).map(p => p.attr.buffer)] : []); }
  catch (err) { self.postMessage({ id, error: String(err?.stack || err) }); }
};
