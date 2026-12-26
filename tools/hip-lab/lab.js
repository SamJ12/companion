// Hip lab: toe touch and squat, before and after. A test page only, the app doesn't load it.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMLoaderPlugin } from '@pixiv/three-vrm';
import { openModel } from '../../src/importer.js';
import { glbToVrm } from '../../src/glbrig.js';
import { makeHipShape } from '../../src/hipshape.js';
const HipShape = makeHipShape(THREE), $ = id => document.getElementById(id), D = Math.PI / 180;
// files opened from the phone stay on the phone: read them directly instead of through a web address
const blobs = new Map(), mk = URL.createObjectURL.bind(URL), of = window.fetch.bind(window);
URL.createObjectURL = b => { const u = mk(b); blobs.set(u, b); return u; };
window.fetch = (u, o) => { const s = typeof u === 'string' ? u : u?.url || String(u); return blobs.has(s) ? Promise.resolve(new Response(blobs.get(s))) : of(u, o); };

const cv = $('c'), R = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); R.setPixelRatio(Math.min(2, devicePixelRatio)); R.shadowMap.enabled = false;
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0xd9dde0);
scene.add(new THREE.HemisphereLight(0xffffff, 0x8d8780, 1.5));
const key = new THREE.DirectionalLight(0xfff1e2, 2.6), rim = new THREE.DirectionalLight(0xcfe2ff, 2.2); key.position.set(3, 4, 2.5); rim.position.set(-3, 2.5, -3); scene.add(key, rim);
const floor = new THREE.Mesh(new THREE.CircleGeometry(1.1, 64), new THREE.MeshStandardMaterial({ color: 0xb9c0c4, roughness: 1 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
const cam = new THREE.PerspectiveCamera(28, 1, .05, 50), S = { az: 118 * D, el: 6 * D, dist: 3.75, mode: 'both', move: 'toe', t: 0, play: true, clock: 0, muscle: 1 };
let her = null, hip = null, look = new THREE.Vector3(0, .8, 0);

const q = new THREE.Quaternion(), e = new THREE.Euler(), X = new THREE.Vector3(1, 0, 0), v = new THREE.Vector3();
function pose(t) {
  const h = her.humanoid, B = n => h.getNormalizedBoneNode(n), rx = (n, a) => { const b = B(n); if (b) b.quaternion.setFromAxisAngle(X, a * D); return b ? a : 0; };
  h.resetNormalizedPose(); let trunk = 0; const toe = S.move === 'toe';
  const hipA = (toe ? 96 : 38) * t; trunk += rx('hips', hipA);
  const sp = ['spine', 'chest', 'upperChest'].filter(B); for (const n of sp) trunk += rx(n, (toe ? 74 : 2) * t / sp.length);
  trunk += 0; rx('neck', (toe ? 14 : -14) * t); rx('head', (toe ? 6 : -14) * t);
  const thigh = toe ? 7 * t : -84 * t, knee = toe ? 0 : 112 * t, out = toe ? 0 : 14 * t;   // angles in the world
  for (const [s, k] of [['left', 1], ['right', -1]]) {
    const U = B(s + 'UpperLeg'), l = B(s + 'LowerLeg'), f = B(s + 'Foot');
    const world = new THREE.Quaternion().setFromEuler(e.set(thigh * D, 0, k * (toe ? 3 : 5 + out) * D, 'YXZ')); if (!toe) world.premultiply(q.setFromAxisAngle(v.set(0, 1, 0), k * 16 * t * D));
    U.quaternion.setFromAxisAngle(X, -hipA * D).multiply(world); l.quaternion.setFromAxisAngle(X, knee * D);
    if (f) { const flat = new THREE.Quaternion().setFromAxisAngle(v.set(0, 1, 0), k * (toe ? 0 : 16 * t) * D); f.quaternion.copy(world.clone().multiply(l.quaternion).invert().multiply(flat)); }
    // arms hang towards the floor; in the squat they reach forward for balance
    const A = B(s + 'UpperArm'), up = new THREE.Quaternion().setFromEuler(e.set((toe ? -10 * t : -78 * t) * D, 0, -k * (toe ? 78 + 6 * t : 78) * D, 'XYZ'));
    A.quaternion.setFromAxisAngle(X, -trunk * D).multiply(up); const fa = B(s + 'LowerArm'); if (fa) fa.quaternion.setFromEuler(e.set(0, -k * (10 - 6 * t) * D, 0));
  }
  if (her.meta?.metaVersion === '0') for (const { node } of Object.values(h.normalizedHumanBones)) if (node) { node.quaternion.x *= -1; node.quaternion.z *= -1; }   // older VRMs are built facing the other way
  her.update(0); her.scene.updateMatrixWorld(true);
  // feet stay where they are
  const raw = n => h.getRawBoneNode(n), a = v.set(0, 0, 0), c = new THREE.Vector3();
  for (const s of ['left', 'right']) a.add((raw(s + 'Foot') || raw(s + 'LowerLeg')).getWorldPosition(c)); a.multiplyScalar(.5);
  her.scene.position.x += her.foot.x - a.x; her.scene.position.y += her.foot.y - a.y; her.scene.position.z += her.foot.z - a.z; her.scene.updateMatrixWorld(true);
  raw('hips').getWorldPosition(c); look.set(0, c.y * .62 + .22 * her.tall * (1 - .6 * t), (toe ? .13 : .04) * her.tall * t);
}
function adopt(vrm) {
  if (her) scene.remove(her.scene); her = vrm; scene.add(vrm.scene); vrm.scene.traverse(o => { o.frustumCulled = false; });
  if (vrm.meta?.metaVersion === '0' && !vrm.__turned) { vrm.scene.rotation.y = Math.PI; vrm.__turned = 1; }
  vrm.scene.updateMatrixWorld(true); hip = new HipShape(vrm); hip.enable(true); while (!hip.work(50));
  vrm.humanoid.resetNormalizedPose(); vrm.update(0); vrm.scene.updateMatrixWorld(true);
  const c = new THREE.Vector3(), a = new THREE.Vector3(); for (const s of ['left', 'right']) a.add((vrm.humanoid.getRawBoneNode(s + 'Foot') || vrm.humanoid.getRawBoneNode(s + 'LowerLeg')).getWorldPosition(c)); her.foot = a.multiplyScalar(.5); her.foot.x = her.foot.z = 0;
  vrm.humanoid.getRawBoneNode('head').getWorldPosition(c); her.tall = c.y / 1.45;
  return hip;
}
const loader = m => { const l = new GLTFLoader(m); l.register(p => new VRMLoaderPlugin(p)); return l; };
export async function load(url) { const { gltf } = await openModel(url, loader, null, async l => l[0].name); const vrm = gltf.userData.vrm || glbToVrm(gltf).vrm; const h = adopt(vrm); dirty = true; return h; }

let dirty = true;
function draw() {
  const W = cv.clientWidth, H = cv.clientHeight; R.setSize(W, H, false); if (!her) { R.setScissorTest(false); R.setViewport(0, 0, W, H); R.clear(); return; }
  pose(S.t); const both = S.mode === 'both', wide = W > H * 1.1, views = both ? (wide ? [[0, 0, W / 2, H, 0], [W / 2, 0, W / 2, H, 1]] : [[0, H / 2, W, H / 2, 0], [0, 0, W, H / 2, 1]]) : [[0, 0, W, H, S.mode === 'after' ? 1 : 0]];
  R.setScissorTest(true);
  for (const [x, y, w, h, on] of views) {
    hip.enable(on); R.setViewport(x, y, w, h); R.setScissor(x, y, w, h); cam.aspect = w / h; const d = S.dist * (1 - .27 * S.t) * her.tall * Math.max(1, .82 / cam.aspect);
    cam.position.set(Math.sin(S.az) * Math.cos(S.el), Math.sin(S.el), Math.cos(S.az) * Math.cos(S.el)).multiplyScalar(d).add(look); cam.lookAt(look); cam.updateProjectionMatrix(); R.render(scene, cam);
  }
}
const ease = x => x * x * (3 - 2 * x);
let last = 0; function tick(now) {
  requestAnimationFrame(tick); const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (S.play && her) { S.clock = (S.clock + dt) % 7; const c = S.clock; S.t = c < 2.3 ? ease(c / 2.3) : c < 3.9 ? 1 : c < 6 ? 1 - ease((c - 3.9) / 2.1) : 0; const b = $('bend'); if (b) b.value = S.t; dirty = true; }
  if (dirty) { dirty = false; draw(); }
}
// ---- hands on
const pts = new Map(); let pinch = 0;
cv.addEventListener('pointerdown', ev => { cv.setPointerCapture(ev.pointerId); pts.set(ev.pointerId, [ev.clientX, ev.clientY]); pinch = 0; });
cv.addEventListener('pointermove', ev => { const p = pts.get(ev.pointerId); if (!p) return; if (pts.size === 1) { S.az -= (ev.clientX - p[0]) * .008; S.el = Math.max(-.1, Math.min(1.2, S.el + (ev.clientY - p[1]) * .006)); } p[0] = ev.clientX; p[1] = ev.clientY;
  if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / d); pinch = d; } dirty = true; });
const zoom = k => { S.dist = Math.max(1.2, Math.min(8, S.dist * k)); dirty = true; };
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, ev => { pts.delete(ev.pointerId); pinch = 0; });
cv.addEventListener('wheel', ev => { ev.preventDefault(); zoom(Math.exp(ev.deltaY * .001)); }, { passive: false });
const group = (name, fn) => { const bs = [...document.querySelectorAll(`[data-${name}]`)]; for (const b of bs) b.addEventListener('click', () => { for (const c of bs) c.setAttribute('aria-pressed', c === b); fn(b.dataset[name]); dirty = true; }); };
group('mode', m => { S.mode = m; document.body.dataset.show = m; }); group('move', m => { S.move = m; });
const playing = p => { S.play = p; $('play').textContent = p ? 'Pause' : 'Play'; }; $('play').addEventListener('click', () => playing(!S.play));
$('bend').addEventListener('input', ev => { playing(false); S.t = +ev.target.value; S.clock = 2.3 * S.t; dirty = true; });
$('file').addEventListener('change', async ev => { const f = ev.target.files[0]; if (!f) return; say('Opening ' + f.name + '…'); try { const h = await load(URL.createObjectURL(f)); say(h.ok ? '' : 'This one has ' + h.why + ', so nothing changes on it.'); } catch (er) { say(er.friendly ? er.message : 'Couldn’t open this file.'); } ev.target.value = ''; });
const say = t => { $('say').textContent = t; }; addEventListener('resize', () => { dirty = true; });
window.LAB = { S, load, draw, get hip() { return hip; }, get her() { return her; }, THREE, scene, R };
const b64 = $('athlete')?.textContent.trim(); if (b64) { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < u.length; i++) u[i] = bin.charCodeAt(i); load(URL.createObjectURL(new Blob([u]))).then(() => { say(''); window.READY = 1; }).catch(er => { say('The test character didn’t load.'); console.error(er); }); }
if (!window.NOLOOP) requestAnimationFrame(tick);
