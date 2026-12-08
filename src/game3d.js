// Mind Cards art: little glass objects rendered once, in her colour (lit) and smoky grey.
// Real 3D (three.js), drawn off-screen at game start and handed to the UI as images.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import fontJson from 'three/examples/fonts/helvetiker_bold.typeface.json';

let font = null, TINT = ['#ff8a3d', '#ff5a10'];
function mat(lit, k = 1) {
  return lit ? new THREE.MeshPhysicalMaterial({ color: new THREE.Color(TINT[0]).multiplyScalar(k), emissive: new THREE.Color(TINT[1]), emissiveIntensity: 0.28 * k, roughness: 0.08, transparent: true, opacity: 0.62,
      clearcoat: 1, clearcoatRoughness: 0.03, specularIntensity: 1, depthWrite: false, side: THREE.DoubleSide })
    : new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#7c7c84').multiplyScalar(k), roughness: 0.1, transparent: true, opacity: 0.86, clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false, side: THREE.DoubleSide });
}
function core(o) { const add = []; o.traverse(m => { if (m.isMesh && m.material.transparent && m.material.emissiveIntensity > 0) add.push(m); });
  for (const m of add) { const c = new THREE.Mesh(m.geometry, new THREE.MeshBasicMaterial({ color: TINT[1], transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })); c.scale.setScalar(0.86); m.add(c); } return o; }
const M = (g, m) => new THREE.Mesh(g, m);
const text = (t, size, depth, m) => { const g = new TextGeometry(t, { font, size, depth, curveSegments: 10, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.022, bevelSegments: 5 }); g.center(); return M(g, m); };
const lathe = (pts, m, seg = 64) => M(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), m);
const OBJ = {
  card(lit) { const g = new THREE.Group(); g.add(M(new RoundedBoxGeometry(1.25, 1.75, 0.14, 6, 0.12), mat(lit)));
    const fr = M(new RoundedBoxGeometry(1.02, 1.52, 0.02, 4, 0.08), mat(lit, 1.25)); fr.position.z = 0.07; g.add(fr);
    const q = text('?', 0.95, 0.12, mat(lit, 1.35)); q.position.z = 0.13; g.add(q); g.rotation.set(0.12, -0.5, 0.16); return g; },
  stack(lit) { const g = new THREE.Group(); [[-0.45, 0.28, -0.15], [0, 0, 0], [0.45, -0.28, 0.15]].forEach(([x, rz, z], i) => { const c = M(new RoundedBoxGeometry(1.05, 1.5, 0.1, 5, 0.1), mat(lit, 0.9 + i * 0.1)); c.position.set(x, -0.05, z); c.rotation.z = rz; g.add(c); }); g.rotation.set(0.25, -0.35, 0); return g; },
  trophy(lit) { const g = new THREE.Group(), m = mat(lit);
    g.add(lathe([[0, 0.05], [0.55, 0.12], [0.62, 0.5], [0.6, 0.95], [0.56, 0.97], [0.5, 0.55], [0.4, 0.22], [0, 0.18]], m));
    for (const s of [-1, 1]) { const h = M(new THREE.TorusGeometry(0.26, 0.06, 16, 40, Math.PI), m); h.position.set(s * 0.6, 0.6, 0); h.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2; g.add(h); }
    const st = lathe([[0.08, -0.45], [0.12, -0.1], [0.06, 0.08]], m); g.add(st);
    const b = M(new RoundedBoxGeometry(0.9, 0.3, 0.7, 4, 0.06), mat(lit, 0.8)); b.position.y = -0.6; g.add(b);
    g.position.y = -0.1; g.rotation.set(0.25, -0.3, 0); return g; },
  crown(lit) { const g = new THREE.Group(), m = mat(lit), sh = new THREE.Shape();
    sh.moveTo(-1, -0.45); sh.lineTo(-1.05, 0.55); sh.lineTo(-0.5, 0.05); sh.lineTo(0, 0.75); sh.lineTo(0.5, 0.05); sh.lineTo(1.05, 0.55); sh.lineTo(1, -0.45); sh.lineTo(-1, -0.45);
    const e = M(new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 6 }), m); e.position.z = -0.15; g.add(e);
    for (const [x, y] of [[-1.05, 0.6], [0, 0.82], [1.05, 0.6]]) { const s = M(new THREE.SphereGeometry(0.13, 32, 16), mat(lit, 1.2)); s.position.set(x, y, 0); g.add(s); }
    const band = M(new RoundedBoxGeometry(2.2, 0.28, 0.55, 4, 0.1), mat(lit, 0.85)); band.position.y = -0.42; g.add(band);
    g.scale.setScalar(0.85); g.rotation.set(0.25, -0.45, 0); return g; },
  stopwatch(lit) { const g = new THREE.Group(), m = mat(lit);
    const body = lathe([[0, -0.2], [0.85, -0.18], [0.92, 0], [0.85, 0.18], [0, 0.2]], m); body.rotation.x = Math.PI / 2; g.add(body);
    const face = M(new THREE.CylinderGeometry(0.7, 0.7, 0.05, 64), mat(lit, 1.3)); face.rotation.x = Math.PI / 2; face.position.z = 0.17; g.add(face);
    const hand = M(new RoundedBoxGeometry(0.08, 0.55, 0.05, 2, 0.02), mat(lit, 0.6)); hand.position.set(0, 0.25, 0.22); g.add(hand);
    const knob = M(new THREE.CylinderGeometry(0.12, 0.12, 0.22, 32), m); knob.position.y = 1.0; g.add(knob);
    const top = M(new RoundedBoxGeometry(0.45, 0.14, 0.2, 3, 0.05), m); top.position.y = 1.15; g.add(top);
    g.position.y = -0.15; g.rotation.set(0.15, -0.45, 0.1); return g; },
  coins(lit) { const g = new THREE.Group(); for (let i = 0; i < 4; i++) { const c = lathe([[0, -0.11], [0.72, -0.11], [0.78, -0.06], [0.78, 0.06], [0.72, 0.11], [0, 0.11]], mat(lit, 0.85 + i * 0.07)); c.position.set((i % 2) * 0.06 - 0.03, -0.55 + i * 0.25, 0); g.add(c); }
    g.rotation.set(0.45, 0, 0.1); return g; },
  bubble(lit) { const g = new THREE.Group(), sh = new THREE.Shape(); const w = 1.0, h = 0.7, r = 0.35;
    sh.moveTo(-w + r, -h); sh.lineTo(-0.2, -h); sh.lineTo(-0.55, -h - 0.4); sh.lineTo(-0.45, -h); sh.lineTo(w - r, -h); sh.quadraticCurveTo(w, -h, w, -h + r); sh.lineTo(w, h - r); sh.quadraticCurveTo(w, h, w - r, h); sh.lineTo(-w + r, h); sh.quadraticCurveTo(-w, h, -w, h - r); sh.lineTo(-w, -h + r); sh.quadraticCurveTo(-w, -h, -w + r, -h);
    const e = M(new THREE.ExtrudeGeometry(sh, { depth: 0.25, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 8, curveSegments: 24 }), mat(lit)); e.position.z = -0.12; g.add(e);
    const q = text('?', 0.75, 0.1, mat(lit, 1.4)); q.position.z = 0.28; g.add(q); g.rotation.set(0.15, -0.4, 0); return g; },
  paw(lit) { const g = new THREE.Group(), m = mat(lit); const pad = M(new THREE.SphereGeometry(0.55, 48, 24), m); pad.scale.set(1.05, 0.85, 0.45); pad.position.y = -0.3; g.add(pad);
    for (const [x, y] of [[-0.62, 0.2], [-0.22, 0.52], [0.22, 0.52], [0.62, 0.2]]) { const t = M(new THREE.SphereGeometry(0.23, 32, 16), m); t.scale.set(0.9, 1.15, 0.55); t.position.set(x, y, 0); g.add(t); }
    g.rotation.set(0.2, -0.45, 0); return g; },
  donut(lit) { const d = M(new THREE.TorusGeometry(0.62, 0.32, 40, 80), mat(lit)); d.rotation.set(1.0, 0, 0.2); return d; },
  pin(lit) { const g = new THREE.Group(); const s = M(new THREE.SphereGeometry(0.5, 48, 24), mat(lit)); s.position.y = 0.45; g.add(s); const n = M(new THREE.CylinderGeometry(0.05, 0.02, 1.1, 16), mat(false, 1.3)); n.position.y = -0.4; g.add(n); g.rotation.set(0.1, 0, -0.35); return g; },
  bulb(lit) { const g = new THREE.Group(); const b = M(new THREE.SphereGeometry(0.62, 48, 24), mat(lit)); b.position.y = 0.3; g.add(b);
    const neck = lathe([[0.3, -0.2], [0.38, 0.05], [0.0, 0.1]], mat(lit)); neck.position.y = -0.2; g.add(neck);
    for (let i = 0; i < 3; i++) { const r = M(new THREE.TorusGeometry(0.27 - i * 0.02, 0.06, 12, 40), mat(false, 1.2)); r.rotation.x = Math.PI / 2; r.position.y = -0.48 - i * 0.12; g.add(r); }
    g.rotation.set(0.15, 0, -0.15); return g; },
  die(lit) { const g = new THREE.Group(); g.add(M(new RoundedBoxGeometry(1.15, 1.15, 1.15, 6, 0.2), mat(lit)));
    const dot = (x, y, z) => { const d = M(new THREE.SphereGeometry(0.1, 20, 10), mat(lit, 0.45)); d.position.set(x, y, z); d.scale.z = 0.4; g.add(d); };
    dot(0, 0, 0.58); [[-0.28, 0.28], [0.28, -0.28]].forEach(([x, y]) => { const d = M(new THREE.SphereGeometry(0.1, 20, 10), mat(lit, 0.45)); d.position.set(0.58, y, x); d.scale.x = 0.4; g.add(d); });
    g.rotation.set(0.5, -0.65, 0); return g; },
};

OBJ.cardFlat = lit => { const g = new THREE.Group(); g.add(M(new RoundedBoxGeometry(1.25, 1.75, 0.14, 6, 0.12), mat(lit)));
  const fr = M(new RoundedBoxGeometry(1.02, 1.52, 0.02, 4, 0.08), mat(lit, 1.25)); fr.position.z = 0.07; g.add(fr);
  const q = text('?', 0.95, 0.12, mat(lit, 1.35)); q.position.z = 0.13; g.add(q); return g; };
const cache = {};
// her colour → the two tints the glass needs (body and inner glow)
function tints(hex) { const c = new THREE.Color(hex), hsl = {}; c.getHSL(hsl);
  return [new THREE.Color().setHSL(hsl.h, Math.min(1, hsl.s * 1.05), Math.min(0.66, Math.max(0.5, hsl.l))).getStyle(), new THREE.Color().setHSL(hsl.h, Math.min(1, hsl.s * 1.1 + 0.05), 0.47).getStyle()]; }
export const ART = ['card', 'stack', 'trophy', 'crown', 'stopwatch', 'coins', 'bubble', 'paw', 'donut', 'pin', 'bulb', 'die'];
export async function gameArt(accent, size = 256) {
  if (cache[accent]) return cache[accent];
  font = font || new FontLoader().parse(fontJson);
  TINT = tints(accent);
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
  R.setSize(size, size); R.setPixelRatio(1); R.setClearColor(0x000000, 0);
  R.toneMapping = THREE.NeutralToneMapping; R.outputColorSpace = THREE.SRGBColorSpace;
  const pm = new THREE.PMREMGenerator(R), env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const scene = new THREE.Scene(); scene.environment = env;
  const key = new THREE.DirectionalLight('#fff', 1.6); key.position.set(-2, 3, 4); scene.add(key);
  const rim = new THREE.DirectionalLight('#fff', 1.2); rim.position.set(3, 1, -3); scene.add(rim);
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50); cam.position.set(0, 0, 6);
  const out = {};
  for (const n of ART) for (const lit of [true, false]) {
    const o = OBJ[n](lit); if (lit) core(o); scene.add(o); R.render(scene, cam);
    out[n + (lit ? '' : '-g')] = R.domElement.toDataURL('image/png');
    scene.remove(o); o.traverse(m => { m.geometry?.dispose(); m.material?.dispose(); });
    await new Promise(r => setTimeout(r, 0));   // keep the page responsive
  }
  // her card, straight on and filling the frame: used as the real card in her hand and as yours
  R.setSize(size, Math.round(size * 1.4)); const cc = new THREE.PerspectiveCamera(28, 1 / 1.4, 0.1, 50); cc.position.set(0, 0, 3.75);
  { const o = core(OBJ.cardFlat(true)); scene.add(o); R.render(scene, cc); out.cardFlat = R.domElement.toDataURL('image/png'); scene.remove(o); }
  env.dispose(); pm.dispose(); R.dispose(); R.forceContextLoss();
  return (cache[accent] = out);
}
