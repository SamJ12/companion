// V6.18.0 Cover Story: the three relationship objects (two friends, a bandit mask, a heart), in the light of the games menu.
// Made in code, about 1 unit in radius, facing +z. Part of beta/hub/objects.js, so the app keeps one copy of the 3D library.
import * as T from 'three';
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// One object at a time, close up, for the relationship page (beta/profile.js). It has a small renderer of its own, which is given
// back completely when the page closes it: dispose().
export function createOne(canvas, kind) {
const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setClearColor(0, 0); renderer.toneMapping = T.NeutralToneMapping; renderer.setPixelRatio(1);
const scene = new T.Scene(), camera = new T.PerspectiveCamera(24, 1, .1, 60);
camera.position.z = 1.32 / Math.tan(12 * Math.PI / 180);

// a dim room with soft boxes, turned into reflections
const env = (() => {
  const s = new T.Scene(), geo = new T.SphereGeometry(20, 32, 24), col = [], p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const g = .2 + (p.getY(i) / 40 + .5) * .62; col.push(g, g, g * 1.06); }
  geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  s.add(new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  const box = (x, y, z, w, h, r, g, b) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(r, g, b), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(-5, 7.4, 6, 4.2, 4.2, 9, 8.7, 8.3); box(8, 3.4, 3.4, 1.6, 7.5, 6, 6.8, 8.4); box(0, 6, -9, 9, 3, 2.4, 2.4, 2.7); box(-8.5, -2.4, 2, 1.2, 6, 3.4, 2.5, 2.3); box(0, -9, 3, 9, 4, .7, .65, .9);
  const pm = new T.PMREMGenerator(renderer), tm = renderer.toneMapping; renderer.toneMapping = T.NoToneMapping; const e = pm.fromScene(s, .02).texture; renderer.toneMapping = tm; pm.dispose(); s.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); return e;
})();
const phys = o => new T.MeshPhysicalMaterial({ envMap: env, envMapIntensity: 1, roughness: .3, clearcoat: 1, clearcoatRoughness: .1, ...o });

// a material that fills from below like a glass: pale above the line, color under it
function filling(pale, deep, bright, low, high) {
  const u = { uFill: { value: 1 }, uWave: { value: 0 }, uPale: { value: new T.Color(pale) }, uDeep: { value: new T.Color(deep) }, uBright: { value: new T.Color(bright) }, uLow: { value: low }, uHigh: { value: high } };
  const m = phys({ color: 0xffffff, clearcoatRoughness: .14 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform float uFill, uWave, uLow, uHigh; uniform vec3 uPale, uDeep, uBright;').replace('#include <color_fragment>', `#include <color_fragment>
      float line = mix(uLow, uHigh, uFill) + (sin(vAt.x * 4.2 + uWave) * .028 + sin(vAt.x * 7. - uWave * 1.6 + vAt.z * 3.) * .014) * smoothstep(0., .08, uFill) * smoothstep(1., .92, uFill);
      diffuseColor.rgb = mix(uPale, mix(uDeep, uBright, smoothstep(-.45, 0., vAt.y - line)), smoothstep(line + .012, line - .012, vAt.y));`);
  };
  return { m, u };
}
const mesh = (g, geo, mat) => { const o = new T.Mesh(geo, mat); g.add(o); return o; };
const euler = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z));

// Friendship: two little figures leaning together
function friends() {
  const g = new T.Group(), f = filling(0xdbe9f7, 0x0750b8, 0x1b86f5, -.95, .92), ink = phys({ color: 0x0c1830, roughness: .25 });
  const prof = [[0, -.92], [.3, -.92], [.47, -.88], [.55, -.76], [.565, -.56], [.53, -.32], [.44, -.13], [.3, -.02], [.14, .03], [0, .04]].map(([x, y]) => new T.Vector2(x, y));
  const body = new T.LatheGeometry(new T.SplineCurve(prof).getPoints(60), 64);
  const one = (x, y, z, k, tilt) => {
    const mt = new T.Matrix4().compose(new T.Vector3(x, y, z), euler(0, 0, tilt), new T.Vector3(k, k, k * .86));
    mesh(g, body.clone().applyMatrix4(mt), f.m); mesh(g, new T.SphereGeometry(.375, 64, 48).translate(0, .36, 0).applyMatrix4(mt), f.m);
    for (const s of [-1, 1]) mesh(g, new T.CapsuleGeometry(.034, .062, 8, 16).translate(s * .125 + .03, .39, .362).applyMatrix4(mt), ink);
    mesh(g, new T.TorusGeometry(.085, .02, 10, 24, Math.PI).rotateZ(Math.PI).translate(.03, .295, .372).applyMatrix4(mt), ink);
  };
  one(-.42, .1, .2, 1.08, -.1); one(.5, -.02, -.2, .96, .13);
  return { g, u: f.u, rest: euler(.1, -.2, 0), size: .98 };
}

// Partner in crime: a glossy bandit mask
function mask() {
  const g = new T.Group(), f = filling(0xf5e8d2, 0xe26a00, 0xffb01a, -.62, .62), s = new T.Shape();
  s.moveTo(0, .33); s.bezierCurveTo(.3, .56, .82, .62, 1.24, .44); s.bezierCurveTo(1.3, .06, 1.08, -.46, .68, -.52); s.bezierCurveTo(.38, -.55, .24, -.22, 0, -.16);
  s.bezierCurveTo(-.24, -.22, -.38, -.55, -.68, -.52); s.bezierCurveTo(-1.08, -.46, -1.3, .06, -1.24, .44); s.bezierCurveTo(-.82, .62, -.3, .56, 0, .33);
  for (const k of [-1, 1]) { const e = new T.Path(); e.absellipse(k * .57, .06, .28, .165, 0, Math.PI * 2, true, k * .2); s.holes.push(e); }
  let geo = new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: true, bevelSize: .09, bevelThickness: .1, bevelSegments: 8, curveSegments: 36 });
  geo.deleteAttribute('uv'); geo.deleteAttribute('normal'); geo = new TessellateModifier(.1, 24).modify(geo);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) - .05 - .42 * x * x + .16 * Math.exp(-(x * x * 14 + (y - .05) ** 2 * 5))); }
  geo.deleteAttribute('normal'); geo = mergeVertices(geo, 1e-3); geo.computeVertexNormals(); geo.translate(0, 0, .22);
  mesh(g, geo, f.m);
  return { g, u: f.u, rest: euler(.12, -.3, -.12), size: .84 };
}

// Romance: the heart from the games menu
function heart() {
  const g = new T.Group(), f = filling(0xfbe3e8, 0xb2020c, 0xd2081a, -1.04, 1.1), geo = new T.SphereGeometry(1, 112, 88), p = geo.attributes.position, n = geo.attributes.normal, d = new T.Vector3();
  const F = (x, y, z) => { const q = x * x + y * y + 2 * z * z - 1; return q * q * q - x * x * y * y * y - .1 * z * z * y * y * y; };
  for (let i = 0; i < p.count; i++) {
    d.fromBufferAttribute(p, i).normalize(); let a = .3, b = .3; while (b < 1.7 && F(d.x * b, d.y * b, d.z * b) < 0) { a = b; b += .02; }
    for (let k = 0; k < 22; k++) { const m = (a + b) / 2; if (F(d.x * m, d.y * m, d.z * m) < 0) a = m; else b = m; }
    const x = d.x * a, y = d.y * a, z = d.z * a, e = .15; p.setXYZ(i, x * .88, (y - .1) * .88, z * .88);
    d.set(F(x + e, y, z) - F(x - e, y, z), F(x, y + e, z) - F(x, y - e, z), F(x, y, z + e) - F(x, y, z - e)); if (d.lengthSq() < 1e-14) d.set(x, y, z); d.normalize(); n.setXYZ(i, d.x, d.y, d.z);
  }
  mesh(g, geo, f.m); return { g, u: f.u, rest: euler(.06, -.36, 0), size: .98 };
}

const o = { friend: friends, crew: mask, romance: heart }[kind](), q = new T.Quaternion(), e = new T.Euler(); scene.add(o.g);
return {
  size(px) { renderer.setSize(px, px, false); },
  // rx, ry: how far it is turned; lift: how high it hangs; fill: 0 to 1; t: seconds
  draw(rx, ry, lift, fill, t) {
    o.g.quaternion.copy(o.rest).premultiply(q.setFromEuler(e.set(rx, ry, 0))); o.g.position.y = lift; o.g.scale.setScalar(o.size);
    o.u.uFill.value = fill; o.u.uWave.value = t * 2.2; renderer.render(scene, camera);
  },
  lost: () => renderer.getContext().isContextLost(),
  dispose() { scene.traverse(m => { m.geometry?.dispose(); m.material?.dispose(); }); env.dispose(); renderer.dispose(); renderer.forceContextLoss(); }
};
}
