// The pool lounge: table, balls, cue, lamp and room. Everything is modelled and drawn here in code.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { HX, HZ, R, CD, CP, SP, CM, SM, CC, SC } from './physics.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI;
const clamp = THREE.MathUtils.clamp;

// ---------- real table measurements, in metres (9-foot table)
// Phones get a lighter table: smaller pictures and shadows. If the last try didn't survive (the browser killed the page
// for memory), SAFE goes lighter still.
export const PHONE = matchMedia('(pointer:coarse)').matches;
export const TRIES = (() => { try { const n = +sessionStorage.getItem('pool:boot') || 0; sessionStorage.setItem('pool:boot', n + 1); return n; } catch { return 0; } })(), SAFE = TRIES > 0;
export const settled = () => { try { sessionStorage.removeItem('pool:boot'); } catch { } }; addEventListener('pagehide', settled);
const NOSE = .0363;   // cushion nose height
export const IX = HX + CD, IZ = HZ + CD, OX = HX + .18, OZ = HZ + .18;
export const BED = .78, RAIL = .048;
const COL = { 1: '#f2b705', 2: '#1746b5', 3: '#d8242f', 4: '#5b2a93', 5: '#f06a1a', 6: '#0c7a49', 7: '#8c1c2b', 8: '#17151a' };
export const colOf = n => COL[n > 8 ? n - 8 : n];

export const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#c'), antialias: !SAFE, powerPreference: 'high-performance' });
export const SHARP = Math.min(devicePixelRatio || 1, SAFE ? 1.25 : PHONE ? 1.75 : 2); renderer.setPixelRatio(SHARP);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
export const scene = new THREE.Scene(); scene.background = new THREE.Color('#1a0f16');
export const cam = new THREE.PerspectiveCamera(50, 1, .02, 40);

// ---------- textures, all drawn here
export const canvasTex = (w, h, draw, srgb = true) => {
  const k = w > 256 && (PHONE || SAFE) ? .5 : 1, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = w * k; c.height = h * k; x.scale(k, k); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = PHONE ? 4 : 8; t.onUpdate = () => { t.onUpdate = null; c.width = c.height = 0; };   // on the graphics chip now: free the drawing
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
};
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function woodTex(base, dark, light) {
  return canvasTex(1024, 512, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      const y = rnd() * h, a = 3 + rnd() * 9, p = rnd() * 6, f = 1 + Math.floor(rnd() * 2);
      x.strokeStyle = rnd() < .62 ? dark : light; x.globalAlpha = .04 + rnd() * .17; x.lineWidth = .5 + rnd() * 2.6;
      for (const o of [-h, 0, h]) { x.beginPath(); for (let u = 0; u <= w; u += 32) x.lineTo(u, y + o + Math.sin(u / w * PI * 2 * f + p) * a); x.stroke(); }
    }
    x.globalAlpha = .3; x.strokeStyle = dark; x.lineWidth = 1;
    for (let i = 0; i < 900; i++) { const u = rnd() * w, y = rnd() * h; x.beginPath(); x.moveTo(u, y); x.lineTo(u + 6 + rnd() * 22, y); x.stroke(); }
  });
}
const walnut = woodTex('#5e3020', '#210d08', '#a4623d');
const noise = canvasTex(256, 256, (x, w, h) => {
  const d = x.createImageData(w, h);
  for (let i = 0; i < w * h; i++) { const v = 200 + rnd() * 55; d.data.set([v, v, v, 255], i * 4); }
  x.putImageData(d, 0, 0);
});
noise.repeat.set(5, 5);
const floorTex = canvasTex(1024, 1024, (x, w, h) => {
  for (let r = 0; r < 8; r++) for (let k = -1; k < 3; k++) {
    const y = r * 128, x0 = k * 512 + (r % 2) * 256, l = 17 + rnd() * 9;
    x.fillStyle = `hsl(${14 + rnd() * 8} 42% ${l}%)`; x.fillRect(x0, y, 512, 128);
    x.save(); x.beginPath(); x.rect(x0, y, 512, 128); x.clip();
    for (let i = 0; i < 40; i++) { x.globalAlpha = .1 + rnd() * .12; x.strokeStyle = rnd() < .6 ? '#160805' : '#8c5636'; x.lineWidth = 1 + rnd() * 2; const q = y + rnd() * 128; x.beginPath(); x.moveTo(x0, q); x.bezierCurveTo(x0 + 170, q + rnd() * 14 - 7, x0 + 340, q + rnd() * 14 - 7, x0 + 512, q); x.stroke(); }
    x.restore(); x.globalAlpha = 1; x.strokeStyle = '#0c0503'; x.lineWidth = 3; x.strokeRect(x0, y, 512, 128);
  }
});
floorTex.repeat.set(4, 4);

// ---------- what the shiny things reflect: a dark lounge with three warm lamps
{
  const s = new THREE.Scene(), glow = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: 2 });
  s.add(new THREE.Mesh(new THREE.BoxGeometry(10, 6, 10), new THREE.MeshBasicMaterial({ color: '#3a2530', side: THREE.BackSide })));
  for (const x of [-1.6, 0, 1.6]) { const m = new THREE.Mesh(new THREE.CircleGeometry(.62, 32), glow('#ffe2b5', 26)); m.position.set(x, 2.3, 0); m.rotation.x = PI / 2; s.add(m); }
  const a = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.2), glow('#ff6f9f', 3)); a.position.set(-4.8, 1, 0); a.rotation.y = PI / 2; s.add(a);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), glow('#7da0ff', 2.4)); b.position.set(4.8, 1, 1); b.rotation.y = -PI / 2; s.add(b);
  const p = new THREE.PMREMGenerator(renderer); scene.environment = p.fromScene(s, .015).texture; scene.environmentIntensity = .5; p.dispose();
}

// ---------- materials
const std = o => new THREE.MeshStandardMaterial(o), phy = o => new THREE.MeshPhysicalMaterial(o);
export const M = {
  wood: phy({ map: walnut, roughness: .42, clearcoat: .7, clearcoatRoughness: .18 }),
  brass: std({ color: '#d9a558', metalness: 1, roughness: .24 }),
  black: std({ color: '#0b090a', roughness: .85, side: 2 }),
  leather: std({ color: '#1b1314', roughness: .55, side: 2 }),
  felt: phy({ map: noise, bumpMap: noise, bumpScale: .35, roughness: .95, sheen: .22, sheenRoughness: .5, specularIntensity: .25, envMapIntensity: .4 }),
  cush: phy({ map: noise, bumpMap: noise, bumpScale: .35, roughness: .95, sheen: .22, sheenRoughness: .5, specularIntensity: .25, envMapIntensity: .4, side: 2 }),
  pearl: phy({ color: '#fbf3e6', roughness: .18, clearcoat: 1, iridescence: .8 })
};
const add = (parent, geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };

// ---------- table
export const table = new THREE.Group(); table.position.y = BED; scene.add(table);
const arc = (cx, cz, r, a0, a1, n = 18) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cz + Math.sin(a) * r]; });
const toShape = pts => new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
// angles where the pocket circles cross the inside edge of the wooden rail
const cA = Math.atan2(-Math.sqrt(CP.r ** 2 - (IX - CP.x) ** 2), IX - CP.x), cB = Math.atan2(IZ - CP.z, -Math.sqrt(CP.r ** 2 - (IZ - CP.z) ** 2));
const sB = Math.atan2(IZ - SP.z, Math.sqrt(SP.r ** 2 - (IZ - SP.z) ** 2));
{
  // cloth bed, with six real holes: one quadrant, mirrored
  const q = [...arc(CP.x, CP.z, CP.r, cA, cB - PI * 2), ...arc(SP.x, SP.z, SP.r, sB, -PI / 2)];
  const mx = q.slice(0, -1).reverse().map(([x, z]) => [-x, z]), top = [...q, ...mx], bot = top.map(([x, z]) => [-x, -z]);
  const g = new THREE.ShapeGeometry(toShape([...top, ...bot])); g.rotateX(PI / 2);
  const i = g.index.array; for (let k = 0; k < i.length; k += 3) [i[k], i[k + 1]] = [i[k + 1], i[k]];
  g.computeVertexNormals(); add(table, g, M.felt, 0, 0, 0, false);
}
// wooden rails: two long, two short, mitred at the corners
const rail = (pts, turn, flip) => {
  const g = new THREE.ExtrudeGeometry(toShape(pts), { depth: .07, bevelEnabled: true, bevelThickness: .008, bevelSize: .007, bevelOffset: -.007, bevelSegments: 4 });
  const uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < uv.count; i++) { const u = turn ? p.getY(i) : p.getX(i), v = turn ? p.getX(i) : p.getY(i); uv.setXY(i, u * .55 + (flip ? .4 : 0), (v + p.getZ(i)) * 1.9); }
  g.rotateX(PI / 2); add(table, g, M.wood, 0, RAIL - .008, 0);
};
const RC = .07, rcx = OX - RC, rcz = OZ - RC;
for (const s of [1, -1]) {
  const long = [...arc(rcx, rcz, RC, PI / 4, PI / 2, 8), ...arc(rcx, rcz, RC, PI / 2, PI / 4, 8).map(([x, z]) => [-x, z]).reverse().reverse(),
    ...arc(CP.x, CP.z, CP.r, PI / 4, cB).map(([x, z]) => [-x, z]), ...arc(SP.x, SP.z, SP.r, PI - sB, sB + 0, 24), ...arc(CP.x, CP.z, CP.r, cB, PI / 4)];
  rail(long.map(([x, z]) => [x, z * s]), false, s < 0);
  const e = [...arc(rcx, rcz, RC, 0, PI / 4, 8), ...arc(CP.x, CP.z, CP.r, PI / 4, cA)];
  rail([...e, ...e.map(([x, z]) => [x, -z]).reverse()].map(([x, z]) => [x * s, z]), true, s < 0);
}
// cushions: angled nose, cut back at the pockets like a real table
function cushion(len0, len1, cut0, cut1, place) {
  const prof = [[0, NOSE], [.004, NOSE + .004], [.03, RAIL - .003], [CD + .004, RAIL - .002], [CD + .004, 0], [.007, .002], [0, NOSE - .005]];
  const pos = [], uv = [], n = prof.length, pt = (k, end) => { const [d, y] = prof[k]; return place(end ? len1 + d * cut1 : len0 - d * cut0, y, d); };
  const tri = (...v) => v.forEach(p => { pos.push(...p); uv.push(p[0] + p[1], p[2] + p[1]); });
  for (let k = 0; k < n; k++) { const j = (k + 1) % n, a = pt(k, 0), b = pt(k, 1), c = pt(j, 1), d = pt(j, 0); tri(a, b, c); tri(a, c, d); }
  for (const e of [0, 1]) for (let k = 1; k < n - 1; k++) tri(pt(0, e), pt(k, e), pt(k + 1, e));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals(); add(table, g, M.cush);
}
for (const s of [1, -1]) {
  for (const t of [1, -1]) cushion(SM, HX - CM, SC, CC, (l, y, d) => [l * t, y, (HZ + d) * s]);
  cushion(-(HZ - CM), HZ - CM, CC, CC, (l, y, d) => [(HX + d) * s, y, l]);
}
// pockets
const pockets = [];
for (const s of [1, -1]) { for (const t of [1, -1]) pockets.push([CP.x * t, CP.z * s, CP.r, Math.atan2(s, t), 1.95]); pockets.push([0, SP.z * s, SP.r, s * PI / 2, 1.85]); }
for (const [x, z, r, a, half] of pockets) {
  add(table, new THREE.CylinderGeometry(r - .001, r * .8, .15, 36, 1, true), M.leather, x, -.077, z, false);
  add(table, new THREE.CircleGeometry(r, 30).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#050304' }), x, -.13, z, false);
  const T = new THREE.TorusGeometry(r + .003, .0058, 10, 40, half * 2); T.rotateZ(-half); T.rotateX(PI / 2);
  const m = add(table, T, M.brass, x, RAIL + .001, z); m.rotation.y = -a;
  const L = new THREE.CylinderGeometry(r - .0015, r - .0015, .078, 32, 1, true, PI / 2 - half, half * 2);
  const l = add(table, L, M.leather, x, RAIL - .038, z, false); l.rotation.y = -a;
}
// pearl diamonds
{
  const s = toShape([[.013, 0], [0, .0062], [-.013, 0], [0, -.0062]]), g = new THREE.ShapeGeometry(s).rotateX(-PI / 2);
  const oz = (IZ + OZ) / 2 + .006, ox = (IX + OX) / 2 + .006;
  for (const k of [-3, -2, -1, 1, 2, 3]) for (const t of [1, -1]) add(table, g, M.pearl, k * HX / 4, RAIL + .0009, oz * t, false);
  for (const k of [-1, 0, 1]) for (const t of [1, -1]) add(table, g, M.pearl, ox * t, RAIL + .0009, k * HZ / 2, false).rotation.y = PI / 2;
}
// spots and head string
{
  const chalk = new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .32, depthWrite: false });
  add(table, new THREE.CircleGeometry(.007, 20).rotateX(-PI / 2), chalk, -HX / 2, .0007, 0, false);
  add(table, new THREE.PlaneGeometry(.0025, HZ * 2).rotateX(-PI / 2), chalk.clone(), HX / 2, .0006, 0, false).material.opacity = .13;
}
// apron, brass line, legs
{
  const boxUV = (g, k = .6) => { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < u.count; i++) Math.abs(n.getX(i)) > .7 ? u.setXY(i, p.getZ(i) * k, p.getY(i) * 1.9) : u.setXY(i, p.getX(i) * k, (p.getY(i) + p.getZ(i)) * 1.9); return g; };
  for (const s of [1, -1]) {
    add(table, boxUV(new RoundedBoxGeometry(OX * 2 - .07, .2, .035, 3, .008)), M.wood, 0, -.135, s * (OZ - .055));
    add(table, boxUV(new RoundedBoxGeometry(.035, .2, OZ * 2 - .07, 3, .008)), M.wood, s * (OX - .055), -.135, 0);
    add(table, new THREE.BoxGeometry(OX * 2 - .075, .007, .004), M.brass, 0, -.205, s * (OZ - .036));
    add(table, new THREE.BoxGeometry(.004, .007, OZ * 2 - .075), M.brass, s * (OX - .036), -.205, 0);
  }
  add(table, new THREE.BoxGeometry(OX * 2 - .1, .02, OZ * 2 - .1), M.black, 0, -.2, 0);
  const prof = [[.0, 0], [.062, 0], [.066, .012], [.066, .035], [.052, .05], [.05, .09], [.064, .2], [.086, .36], [.092, .42], [.08, .47], [.095, .49], [.098, .53], [.098, .6]].map(p => new THREE.Vector2(...p));
  const leg = new THREE.LatheGeometry(prof, 40); { const u = leg.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i) * .5, u.getX(i)); }
  for (const x of [1, -1]) for (const z of [1, -1]) {
    add(scene, leg, M.wood, x * (OX - .2), 0, z * (OZ - .19));
    add(scene, new THREE.CylinderGeometry(.068, .07, .045, 32), M.brass, x * (OX - .2), .023, z * (OZ - .19));
    add(scene, new THREE.TorusGeometry(.089, .006, 10, 40).rotateX(PI / 2), M.brass, x * (OX - .2), .475, z * (OZ - .19));
  }
}

// ---------- balls
function ballTex(n) {
  return canvasTex(1024, 512, (x, w, h) => {
    const c = colOf(n), ivory = '#f7efdf';
    x.fillStyle = n > 8 || !n ? ivory : c; x.fillRect(0, 0, w, h);
    if (n > 8) { x.fillStyle = c; x.fillRect(0, h * .27, w, h * .46); }
    if (!n) { x.fillStyle = '#d3303f'; for (const [u, v] of [[.25, .5], [.75, .5], [0, .5], [1, .5], [.5, .5]]) { x.beginPath(); x.arc(u * w, v * h, 11, 0, 7); x.fill(); } return; }
    for (const u of [.25, .75]) {
      x.fillStyle = ivory; x.beginPath(); x.arc(u * w, h / 2, 76, 0, 7); x.fill();
      x.fillStyle = '#17131a'; x.font = `600 ${n > 9 ? 88 : 104}px Fredoka,Arial,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, u * w, h / 2 + 7);
      if (n === 6 || n === 9) x.fillRect(u * w - 24, h / 2 + 46, 48, 7);
    }
  });
}
const ballGeo = new THREE.SphereGeometry(R, 48, 32);
const blob = canvasTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(.35, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
const blobMat = new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false });
export const ballMesh = [];
await Promise.race([document.fonts?.load('600 40px Fredoka') ?? 0, new Promise(r => setTimeout(r, 1500))]).catch(() => {});
for (let n = 0; n < 16; n++) {
  const m = add(table, ballGeo, phy({ map: ballTex(n), roughness: .13, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.5 }), 0, R, 0);
  m.rotation.set(rnd() * .9 - .1, PI + rnd() * 1.3 - .65, rnd() * .8 - .4);
  const sh = add(table, new THREE.PlaneGeometry(R * 3.1, R * 3.1).rotateX(-PI / 2), blobMat, 0, .001, 0, false); sh.receiveShadow = false;
  ballMesh.push({ m, sh });
}

// ---------- cue stick
let oneCue = null; export const makeCue = () => (oneCue ||= buildCue()).clone();   // every cue shares one set of pictures
function buildCue() {
  const g = new THREE.Group(), L = 1.47;
  const r = t => .0062 + (.0145 - .0062) * Math.pow(t, 1.15);
  const seg = (a, b, mat) => { const c = new THREE.CylinderGeometry(r(b / L), r(a / L), b - a, 28); c.rotateX(PI / 2); const m = new THREE.Mesh(c, mat); m.position.z = (a + b) / 2; m.castShadow = true; g.add(m); };
  const lac = (c, o = {}) => phy({ color: c, roughness: .32, clearcoat: 1, clearcoatRoughness: .08, ...o });
  seg(0, .011, std({ color: '#3b78b8', roughness: .95 })); seg(.011, .034, lac('#fbf6ea'));
  seg(.034, .74, lac('#e6bf86', { map: woodTex('#fff4e2', '#c99a63', '#ffffff') })); seg(.74, .752, M.brass);
  const points = canvasTex(512, 256, (x, w, h) => {
    x.fillStyle = '#e6bf86'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (const [c, k, top] of [['#fff3df', .5, 0], ['#7c1734', .42, .09], ['#1c0f12', .3, .3]]) { const u = (i + .5) / 4 * w, q = w / 4 * k; x.fillStyle = c; x.beginPath(); x.moveTo(u, h * top); x.lineTo(u + q, h); x.lineTo(u - q, h); x.fill(); }
  });
  points.flipY = false; points.repeat.y = 1;
  seg(.752, 1.0, lac('#fff', { map: points })); seg(1.0, 1.008, M.brass);
  const wrap = canvasTex(64, 256, (x, w, h) => { for (let y = 0; y < h; y += 4) { x.fillStyle = y % 8 ? '#2b2226' : '#5d4d50'; x.fillRect(0, y, w, 4); } }); wrap.repeat.y = 3;
  seg(1.008, 1.29, std({ map: wrap, roughness: .9 })); seg(1.29, 1.298, M.brass);
  seg(1.298, 1.445, lac('#7c1734')); seg(1.445, 1.455, M.brass); seg(1.455, L, std({ color: '#141012', roughness: .9 }));
  return g;   // tip at the origin, butt along +z
}
export const cue = makeCue(); scene.add(cue);

// ---------- aim guide
const line = o => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2).translate(.5, 0, 0), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: o, depthWrite: false, toneMapped: false })); table.add(m); return m; };
export const gMain = line(.75), gObj = line(.6), gCue = line(.35), ghost = new THREE.Mesh(new THREE.RingGeometry(R * .9, R, 40).rotateX(-PI / 2), gMain.material); table.add(ghost);
export const setLine = (m, x, z, dx, dz, len, w) => { m.position.set(x, .0022, z); m.rotation.y = -Math.atan2(dz, dx); m.scale.set(len, 1, w); };

// ---------- lounge
export const RX = 4.3, RZ = 3.5, RH = 3.1;
{
  add(scene, new THREE.PlaneGeometry(RX * 2, RZ * 2).rotateX(-PI / 2), std({ map: floorTex, roughness: .36, metalness: .05 }), 0, 0, 0, false);
  add(scene, new THREE.PlaneGeometry(RX * 2, RZ * 2).rotateX(PI / 2), std({ color: '#170d14', roughness: 1 }), 0, RH, 0, false);
  const rug = canvasTex(1024, 640, (x, w, h) => {
    x.fillStyle = '#4c1730'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d9a066'; x.lineWidth = 6; x.strokeRect(28, 28, w - 56, h - 56); x.lineWidth = 2; x.strokeRect(46, 46, w - 92, h - 92);
    x.strokeStyle = 'rgba(217,160,102,.4)'; x.lineWidth = 3; for (let i = 0; i < 15; i++) for (let j = 0; j < 9; j++) { const u = 80 + i * 62, v = 74 + j * 62; x.beginPath(); x.moveTo(u, v - 20); x.lineTo(u + 20, v); x.lineTo(u, v + 20); x.lineTo(u - 20, v); x.closePath(); x.stroke(); }
    for (let i = 0; i < 9000; i++) { x.fillStyle = rnd() < .5 ? 'rgba(0,0,0,.13)' : 'rgba(255,220,200,.06)'; x.fillRect(rnd() * w, rnd() * h, 2, 5); }
  });
  add(scene, new THREE.BoxGeometry(4.5, .012, 2.9), std({ map: rug, roughness: 1 }), 0, .006, 0, false);
  const paint = std({ color: '#5a2440', roughness: .85 }), panel = phy({ map: walnut, color: '#a98d84', roughness: .5, clearcoat: .3 });
  const wall = (w, x, z, ry) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    add(g, new THREE.PlaneGeometry(w, RH), paint, 0, RH / 2, 0, false); add(g, new THREE.BoxGeometry(w, .95, .03), panel, 0, .475, .015, false);
    add(g, new THREE.BoxGeometry(w, .05, .07), M.wood, 0, .97, .035, false); add(g, new THREE.BoxGeometry(w, .14, .06), M.wood, 0, .07, .03, false); add(g, new THREE.BoxGeometry(w, .012, .01), M.brass, 0, 2.62, .01, false);
    const n = Math.round(w / .8); for (let i = 0; i < n; i++) add(g, new RoundedBoxGeometry(w / n - .14, .62, .025, 2, .008), panel, -w / 2 + w / n * (i + .5), .54, .04, false);
    return g;
  };
  const back = wall(RZ * 2, -RX, 0, PI / 2), left = wall(RX * 2, 0, -RZ, 0), right = wall(RX * 2, 0, RZ, PI); wall(RZ * 2, RX, 0, -PI / 2);
  // neon eight on the far wall
  const neon = (g, c) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(2.2), toneMapped: false })); return m; };
  const sign = new THREE.Group(); sign.position.set(-.75, 2.02, .06); back.add(sign);
  sign.add(neon(new THREE.TorusGeometry(.33, .011, 10, 80), '#ff5a94')); for (const [y, r] of [[.075, .068], [-.075, .085]]) { const m = neon(new THREE.TorusGeometry(r, .011, 10, 48), '#ffd7a0'); m.position.y = y; sign.add(m); }
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,100,150,.55)'); g.addColorStop(.45, 'rgba(255,80,140,.2)'); g.addColorStop(1, 'rgba(255,80,140,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }), blending: THREE.AdditiveBlending, depthWrite: false })); halo.scale.setScalar(1.7); halo.position.z = -.04; sign.add(halo);
  const pl = new THREE.PointLight('#ff5a94', 3.2, 5, 1.8); pl.position.set(-RX + .5, 2.0, .75); scene.add(pl);
  // cue rack on the far wall
  const rack = new THREE.Group(); rack.position.set(.95, 0, .05); back.add(rack);
  add(rack, new RoundedBoxGeometry(.8, .09, .1, 3, .01), M.wood, 0, 2.2, .03); add(rack, new RoundedBoxGeometry(.8, .06, .12, 3, .01), M.wood, 0, 1.06, .03);
  for (let i = 0; i < 5; i++) { const c = makeCue(); c.rotation.x = PI / 2; c.position.set(-.3 + i * .15, 2.52, .075); rack.add(c); }
  // night window and frames on the long walls
  const city = canvasTex(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b1030'); g.addColorStop(.7, '#4b2a5c'); g.addColorStop(1, '#a34a62'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let l = 0; l < 3; l++) for (let u = -20; u < w;) { const b = 40 + rnd() * 70, t = 90 + rnd() * 200 - l * 25; x.fillStyle = ['#2a1f45', '#1b1633', '#0f0d20'][l]; x.fillRect(u, h - t, b, t); for (let a = 8; a < b - 8; a += 11) for (let q = 12; q < t; q += 15) if (rnd() < .33) { x.fillStyle = rnd() < .75 ? '#ffce86' : '#9fc6ff'; x.fillRect(u + a, h - t + q, 4, 6); } u += b + rnd() * 8; }
  });
  for (const x of [-1.7, 1.2]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.35), new THREE.MeshBasicMaterial({ map: city })); w.position.set(x, 1.85, .02); left.add(w); for (const [a, b, u, v] of [[2.02, .07, 0, .7], [2.02, .07, 0, -.7], [.07, 1.4, .98, 0], [.07, 1.4, -.98, 0], [.04, 1.35, 0, 0]]) add(left, new THREE.BoxGeometry(a, b, .07), M.wood, x + u, 1.85 + v, .035, false); }
  const art = [['#e9c46a', '#b3263f'], ['#26567d', '#f3e3c3'], ['#c9536e', '#22182c']];
  art.forEach(([a, b], i) => { const t = canvasTex(256, 320, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; for (let r = 0; r < 5; r++) for (let k = 0; k <= r; k++) { x.beginPath(); x.arc(w / 2 + (k - r / 2) * 40, 90 + r * 35, 18, 0, 7); x.fill(); } }); add(right, new THREE.BoxGeometry(.66, .82, .03), M.wood, -1.2 + i * 1.2, 1.85, .02, false); add(right, new THREE.PlaneGeometry(.58, .74), std({ map: t, roughness: .6 }), -1.2 + i * 1.2, 1.85, .037, false); });
}

// ---------- lamp over the table
export const lamp = new THREE.Group(); lamp.position.y = 1.83; scene.add(lamp);
{
  add(lamp, new THREE.CylinderGeometry(.014, .014, 1.75, 20).rotateZ(PI / 2), M.brass, 0, .27, 0, false);
  const prof = [[.03, .2], [.05, .19], [.1, .16], [.15, .1], [.178, .03], [.183, 0]].map(p => new THREE.Vector2(...p)), sh = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(24), 48);
  const glass = phy({ color: '#8f1f42', roughness: .16, clearcoat: 1, emissive: '#b3204c', emissiveIntensity: .35 }), inner = std({ color: '#fff0d6', emissive: '#ffd79a', emissiveIntensity: 1.1, side: THREE.FrontSide });
  for (const x of [-.68, 0, .68]) {
    add(lamp, sh, glass, x, 0, 0, false).material.side = THREE.BackSide; const i = add(lamp, sh, inner, x, 0, 0, false); i.scale.setScalar(.985);
    add(lamp, new THREE.TorusGeometry(.183, .005, 8, 48).rotateX(PI / 2), M.brass, x, 0, 0, false); add(lamp, new THREE.CylinderGeometry(.022, .034, .07, 24), M.brass, x, .225, 0, false);
    const b = new THREE.Mesh(new THREE.SphereGeometry(.05, 20, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe6bd').multiplyScalar(3), toneMapped: false })); b.position.set(x, .06, 0); lamp.add(b);
  }
  for (const x of [-.5, .5]) add(lamp, new THREE.CylinderGeometry(.005, .005, 1, 8), M.brass, x, .77, 0, false);
}
const spot = (x, k, cast) => { const l = new THREE.SpotLight('#ffe3bd', k, 0, 1.08, .55, 2); l.position.set(x, 1.86, 0); l.target.position.set(x, 0, 0); if (cast) { l.castShadow = true; l.shadow.mapSize.setScalar(SAFE ? 512 : PHONE ? 1024 : 2048); l.shadow.bias = -.00025; l.shadow.normalBias = .004; l.shadow.radius = 5; l.shadow.camera.near = .3; l.shadow.camera.far = 3.2; } scene.add(l, l.target); };
spot(-.68, 2.1, false); spot(0, 3.4, true); spot(.68, 2.1, false);
scene.add(new THREE.HemisphereLight('#ffd9c4', '#3a1c22', .55));
const face = new THREE.DirectionalLight('#ffe9d8', 1.15); face.position.set(3, 2.6, 1.6); scene.add(face);
const cool = new THREE.DirectionalLight('#8fa8ff', .5); cool.position.set(-1, 2.2, -3); scene.add(cool);


export function paintCloth(hex) {
  const c = new THREE.Color(hex).multiplyScalar(.6); M.felt.color.copy(c); M.cush.color.copy(c).multiplyScalar(.95); M.cush.emissive.copy(c).multiplyScalar(.13);
  M.felt.sheenColor.copy(c).lerp(new THREE.Color('#fff'), .25); M.cush.sheenColor.copy(M.felt.sheenColor);
}
