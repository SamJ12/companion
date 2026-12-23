// The pool table, balls and cues. Everything is modelled and drawn here in code.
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
// Low 0, High 1, Ultra 2. Low is the safe one, High is sharp, Ultra uses every pixel the screen has.
export let TIER = 1; try { TIER = SAFE ? 0 : +(localStorage.getItem('pool:tier') ?? 1); } catch { }
export const sharpness = t => Math.min(devicePixelRatio || 1, [1.25, 2, 3][t]);
export const RX = 30, RZ = 30;
const NOSE = .0363;   // cushion nose height
export const IX = HX + CD, IZ = HZ + CD, OX = HX + .18, OZ = HZ + .18;
export const BED = .78, RAIL = .048;
const COL = { 1: '#f2b705', 2: '#1746b5', 3: '#d8242f', 4: '#5b2a93', 5: '#f06a1a', 6: '#0c7a49', 7: '#8c1c2b', 8: '#17151a' };
export const colOf = n => COL[n > 8 ? n - 8 : n];

export const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#c'), antialias: !SAFE, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(sharpness(TIER));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
export const scene = new THREE.Scene();
export const cam = new THREE.PerspectiveCamera(50, 1, .02, 40);

// ---------- textures, all drawn here
export const canvasTex = (w, h, draw, srgb = true, fine = false) => {
  const k = w > 256 && (!TIER || (TIER < 2 && w === 1024 && fine)) ? .5 : 1, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = w * k; c.height = h * k; x.scale(k, k); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = TIER ? 8 : 4; t.onUpdate = () => { t.onUpdate = null; c.width = c.height = 0; };   // on the graphics chip now: free the drawing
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

// ---------- what the shiny things reflect: a dark lounge with three warm lamps
{
  const s = new THREE.Scene(), glow = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: 2 });
  s.add(new THREE.Mesh(new THREE.BoxGeometry(10, 6, 10), new THREE.MeshBasicMaterial({ color: '#26262c', side: THREE.BackSide })));
  for (const x of [-1.6, 0, 1.6]) { const m = new THREE.Mesh(new THREE.CircleGeometry(.62, 32), glow('#ffe2b5', 26)); m.position.set(x, 2.3, 0); m.rotation.x = PI / 2; s.add(m); }
  const a = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.2), glow('#ffffff', 2.4)); a.position.set(-4.8, 1, 0); a.rotation.y = PI / 2; s.add(a);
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
    add(table, leg, M.wood, x * (OX - .2), -BED, z * (OZ - .19));
    add(table, new THREE.CylinderGeometry(.068, .07, .045, 32), M.brass, x * (OX - .2), .023 - BED, z * (OZ - .19));
    add(table, new THREE.TorusGeometry(.089, .006, 10, 40).rotateX(PI / 2), M.brass, x * (OX - .2), .475 - BED, z * (OZ - .19));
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
  }, true, true);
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
// a line that may bend and bounce: a thin ribbon on the cloth that fades toward its end
const ribbon = o => { const N = 320, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 12), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 16), 4)); const ix = []; for (let i = 0; i < N; i++) ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3); g.setIndex(ix); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: o, vertexColors: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); m.frustumCulled = false; m.visible = false; table.add(m); return m; };
export const gWay = ribbon(.8), gAfter = ribbon(.42), gEnd = new THREE.Mesh(new THREE.RingGeometry(R * .86, R, 40).rotateX(-PI / 2), gWay.material.clone()); gEnd.material.vertexColors = false; gEnd.visible = false; table.add(gEnd);
export const setWay = (m, pts, w, tail = .35) => {   // tail: how much is left of its strength at the end
  const p = m.geometry.attributes.position, c = m.geometry.attributes.color, n = Math.min(pts.length - 1, 319); let L = 0, at = 0; for (let i = 0; i < n; i++) L += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  const fade = q => 1 + (tail - 1) * q * q; for (let i = 0; i < n; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], l = Math.hypot(x1 - x0, z1 - z0) || 1, nx = -(z1 - z0) / l * w / 2, nz = (x1 - x0) / l * w / 2, a = fade(at / L), b = fade((at += l) / L), k = i * 4; p.setXYZ(k, x0 + nx, .0023, z0 + nz); p.setXYZ(k + 1, x0 - nx, .0023, z0 - nz); p.setXYZ(k + 2, x1 + nx, .0023, z1 + nz); p.setXYZ(k + 3, x1 - nx, .0023, z1 - nz); c.setXYZW(k, 1, 1, 1, a); c.setXYZW(k + 1, 1, 1, 1, a); c.setXYZW(k + 2, 1, 1, 1, b); c.setXYZW(k + 3, 1, 1, 1, b); }
  p.needsUpdate = c.needsUpdate = true; m.geometry.setDrawRange(0, n * 6); m.visible = n > 0;
};
export const setLine = (m, x, z, dx, dz, len, w) => { m.position.set(x, .0022, z); m.rotation.y = -Math.atan2(dz, dx); m.scale.set(len, 1, w); };

// ---------- no room: the table stands on whatever background the app has, with just a pool of light and its shadow
export const floor = new THREE.Group(); scene.add(floor);
const glowTex = canvasTex(256, 256, x => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.55)'); g.addColorStop(.7, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
const pool = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 4.9).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, toneMapped: false })); pool.position.y = .001; floor.add(pool);
const under = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 3).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: glowTex, color: '#000', transparent: true, depthWrite: false })); under.position.y = .002; floor.add(under);
export function setTone(light) { pool.material.color.set(light ? '#ffffff' : '#b9c0d0'); pool.material.opacity = light ? 0 : .13; under.material.opacity = light ? .34 : .8; }
setTone(false);
const spot = (x, k, cast) => { const l = new THREE.SpotLight('#fff1de', k, 0, 1.08, .55, 2); l.position.set(x, 1.95, 0); l.target.position.set(x, 0, 0); if (cast) { l.castShadow = true; l.shadow.mapSize.setScalar(TIER ? 2048 : 1024); l.shadow.bias = -.00025; l.shadow.normalBias = .004; l.shadow.radius = 5; l.shadow.camera.near = .3; l.shadow.camera.far = 3.2; } scene.add(l, l.target); };
spot(-.68, 2.3, false); spot(0, 3.8, true); spot(.68, 2.3, false);
scene.add(new THREE.HemisphereLight('#f4ecec', '#3a3440', .7));
const face = new THREE.DirectionalLight('#fff0e4', 1.25); face.position.set(3, 2.6, 1.6); scene.add(face);
const cool = new THREE.DirectionalLight('#a9b8ff', .9); cool.position.set(-2, 2.2, -3); scene.add(cool);

// She has her own light, set the way the app lights her, so she looks like herself: a soft warm key from beside the camera, a
// gentle fill, and a thin cool edge from behind. She is drawn right after the table, into the same picture and depth, with only
// these lights; the table never sees them. No extra pictures or buffers, so it costs a phone next to nothing.
const HER = 1, hers = new THREE.Group(), keyL = new THREE.DirectionalLight('#fff3e6', 1.95), fillL = new THREE.DirectionalLight('#dfe6ff', .5), rimL = new THREE.DirectionalLight('#cfdcff', 1.25), ambL = new THREE.AmbientLight('#fff6ee', .62);
for (const l of [keyL, fillL, rimL, ambL]) { l.layers.set(HER); hers.add(l); if (l.target) hers.add(l.target); } scene.add(hers);
const shadows = renderer.shadowMap, drawShadows = shadows.render; shadows.render = (l, s, c) => { const m = c.layers.mask; c.layers.enable(HER); drawShadows.call(shadows, l, s, c); c.layers.mask = m; };   // her shadow still falls on the table
const vA = new THREE.Vector3(); let litYaw = null, litUp = .5;
export const lightHer = root => root.traverse(o => { o.layers.set(HER); });
export function render(root, c, dt = 0) {
  const p = root.position; vA.copy(c.position).sub(p); const yaw = Math.atan2(vA.z, vA.x), up = Math.min(.85, Math.max(.42, Math.atan2(vA.y - 1.2, Math.hypot(vA.x, vA.z)) + .38)); let d = yaw - (litYaw ?? yaw); d = Math.atan2(Math.sin(d), Math.cos(d)); const k = litYaw === null ? 1 : 1 - Math.exp(-dt * 5); litYaw = (litYaw ?? yaw) + d * k; litUp += (up - litUp) * k;
  const put = (l, a, e) => { l.target.position.set(p.x, 1.1, p.z); l.position.set(p.x + Math.cos(a) * Math.cos(e) * 3, 1.1 + Math.sin(e) * 3, p.z + Math.sin(a) * Math.cos(e) * 3); }; put(keyL, litYaw + .55, litUp); put(fillL, litYaw - .8, .15); put(rimL, litYaw + PI - .5, .6);
  renderer.autoClear = true; c.layers.set(0); renderer.render(scene, c);
  const env = scene.environmentIntensity, tm = renderer.toneMapping, ex = renderer.toneMappingExposure; scene.environmentIntensity = .62; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1; renderer.autoClear = false; c.layers.set(HER);
  renderer.render(scene, c); scene.environmentIntensity = env; renderer.toneMapping = tm; renderer.toneMappingExposure = ex; renderer.autoClear = true; c.layers.set(0);
}

export function paintCloth(hex) {
  const c = new THREE.Color(hex).multiplyScalar(.6); M.felt.color.copy(c); M.cush.color.copy(c).multiplyScalar(.95); M.cush.emissive.copy(c).multiplyScalar(.13);
  M.felt.sheenColor.copy(c).lerp(new THREE.Color('#fff'), .25); M.cush.sheenColor.copy(M.felt.sheenColor);
}
