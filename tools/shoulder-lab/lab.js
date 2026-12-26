// Shoulder lab: arms up, before and after. A test page only, the app doesn't load it.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMLoaderPlugin } from '@pixiv/three-vrm';
import { openModel } from '../../src/importer.js';
import { glbToVrm } from '../../src/glbrig.js';
import { makeScanShoulder } from '../../src/scanshoulder.js';
import DATA from './shoulder.json';
const ScanShoulder = makeScanShoulder(THREE, DATA), $ = id => document.getElementById(id), D = Math.PI / 180;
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
const cam = new THREE.PerspectiveCamera(28, 1, .05, 50), S = { az: 12 * D, el: 7 * D, dist: 2.4, mode: 'both', move: 'side', t: 0, play: true, clock: 0, muscle: 1 };
let her = null, arm = null, twins = [], look = new THREE.Vector3(0, .8, 0);

const q = new THREE.Quaternion(), e = new THREE.Euler(), X = new THREE.Vector3(1, 0, 0), v = new THREE.Vector3();
const MOVES = { front: 1, side: 1, press: 1, squat: 1, pull: 1 }, clampT = x => Math.max(0, Math.min(1, x));
function pose(t, after) {
  const h = her.humanoid, B = n => h.getNormalizedBoneNode(n), rx = (n, a) => { const b = B(n); if (b) b.quaternion.setFromAxisAngle(X, a * D); };
  h.resetNormalizedPose(); const squat = S.move === 'squat', hipA = squat ? 38 * t : 0, thigh = squat ? -84 * t : 0, knee = squat ? 112 * t : 0, trunk = hipA;
  rx('hips', hipA); rx('neck', squat ? -14 * t : 0); rx('head', squat ? -14 * t : 0);
  for (const [s, k] of [['left', 1], ['right', -1]]) {
    const U = B(s + 'UpperLeg'), l = B(s + 'LowerLeg'), f = B(s + 'Foot'), yaw = new THREE.Quaternion().setFromAxisAngle(v.set(0, 1, 0), squat ? k * 16 * t * D : 0), world = new THREE.Quaternion().setFromEuler(e.set(thigh * D, 0, k * (4 + (squat ? 14 * t : 0)) * D, 'YXZ')).premultiply(yaw);
    U.quaternion.setFromAxisAngle(X, -hipA * D).multiply(world); l.quaternion.setFromAxisAngle(X, knee * D); if (f) f.quaternion.copy(world.clone().multiply(l.quaternion).invert().multiply(yaw));
    // arms, seen from the room: rest is straight out to the side
    const up = new THREE.Quaternion(), A = B(s + 'UpperArm'), F = B(s + 'LowerArm'), m = S.move; let el = 10, bend = null;
    if (m === 'side') up.setFromEuler(e.set(0, 0, k * (-76 + 152 * t) * D)).multiply(q.setFromAxisAngle(X, -70 * D * clampT(t * 1.4 - .3)));
    else if (m === 'press') { const a = clampT(t / .4), b = clampT((t - .4) / .6); up.setFromEuler(e.set(0, k * -18 * a * D, k * (-76 + 70 * a + 74 * b) * D, 'YXZ')).multiply(q.setFromAxisAngle(X, -80 * a * D)); bend = -k * (10 + 95 * a * (1 - b) ) * D; }
    else if (m === 'pull') { up.setFromEuler(e.set(0, k * -14 * D, k * (64 - 112 * t) * D, 'YXZ')).multiply(q.setFromAxisAngle(X, -80 * D)); bend = -k * (16 + 104 * t) * D; }
    else up.setFromEuler(e.set((squat ? -78 : -100) * t * D, 0, -k * 76 * D, 'XYZ'));
    A.quaternion.setFromAxisAngle(X, -trunk * D).multiply(up); F.quaternion.setFromEuler(e.set(0, bend ?? -k * (el - 4 * t) * D, 0));
  }
  if (after) ScanShoulder.girdle(her);
  if (her.meta?.metaVersion === '0') for (const { node } of Object.values(h.normalizedHumanBones)) if (node) { node.quaternion.x *= -1; node.quaternion.z *= -1; }
  her.update(0); her.scene.updateMatrixWorld(true);
  const raw = n => h.getRawBoneNode(n), a = v.set(0, 0, 0), c = new THREE.Vector3(); for (const s of ['left', 'right']) a.add((raw(s + 'Foot') || raw(s + 'LowerLeg')).getWorldPosition(c)); a.multiplyScalar(.5);
  her.scene.position.x += her.foot.x - a.x; her.scene.position.y += her.foot.y - a.y; her.scene.position.z += her.foot.z - a.z; her.scene.updateMatrixWorld(true);
  raw('neck').getWorldPosition(c); look.set(0, c.y + (squat ? -.16 : S.move === 'front' ? 0 : S.move === 'pull' ? .14 : .1 * t) * her.tall, c.z); if (after) arm.update();
}
function adopt(vrm) {
  if (her) scene.remove(her.scene); her = vrm; scene.add(vrm.scene); vrm.scene.traverse(o => { o.frustumCulled = false; });
  if (vrm.meta?.metaVersion === '0' && !vrm.__turned) { vrm.scene.rotation.y = Math.PI; vrm.__turned = 1; }
  vrm.scene.updateMatrixWorld(true); for (const t of twins) scene.remove(t); arm = new ScanShoulder(vrm); twins = arm.build(); for (const t of twins) { t.visible = false; scene.add(t); }
  vrm.humanoid.resetNormalizedPose(); vrm.update(0); vrm.scene.updateMatrixWorld(true);
  const c = new THREE.Vector3(), a = new THREE.Vector3(); for (const s of ['left', 'right']) a.add((vrm.humanoid.getRawBoneNode(s + 'Foot') || vrm.humanoid.getRawBoneNode(s + 'LowerLeg')).getWorldPosition(c)); her.foot = a.multiplyScalar(.5); her.foot.x = her.foot.z = 0;
  vrm.humanoid.getRawBoneNode('head').getWorldPosition(c); her.tall = c.y / 1.45;
  return arm;
}
const loader = m => { const l = new GLTFLoader(m); l.register(p => new VRMLoaderPlugin(p)); return l; };
export async function load(url) { const { gltf } = await openModel(url, loader, null, async l => l[0].name); const vrm = gltf.userData.vrm || glbToVrm(gltf).vrm; say('Fitting the scan data to her body…'); await new Promise(r => setTimeout(r, 60)); const h = adopt(vrm); dirty = true; return h; }

let dirty = true;
function draw() {
  const W = cv.clientWidth, H = cv.clientHeight; R.setSize(W, H, false); if (!her) { R.setScissorTest(false); R.setViewport(0, 0, W, H); R.clear(); return; }
  const both = S.mode === 'both', wide = W > H * 1.1, views = both ? (wide ? [[0, 0, W / 2, H, 0], [W / 2, 0, W / 2, H, 1]] : [[0, H / 2, W, H / 2, 0], [0, 0, W, H / 2, 1]]) : [[0, 0, W, H, S.mode === 'after' ? 1 : 0]];
  R.setScissorTest(true);
  for (const [x, y, w, h, on] of views) {
    pose(S.t, on); arm.parts.forEach((p, i) => { p.o.visible = !on; twins[i].visible = !!on; }); R.setViewport(x, y, w, h); R.setScissor(x, y, w, h); cam.aspect = w / h; const d = S.dist * her.tall * Math.max(1, .82 / cam.aspect);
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
$('turn').addEventListener('click', () => { S.back = !S.back; S.az = (S.back ? 180 : 12) * D; $('turn').textContent = S.back ? 'See front' : 'See back'; dirty = true; });
$('file').addEventListener('change', async ev => { const f = ev.target.files[0]; if (!f) return; say('Opening ' + f.name + '…'); try { const h = await load(URL.createObjectURL(f)); say(h.ok ? '' : 'This one has ' + h.why + ', so nothing changes on it.'); } catch (er) { say(er.friendly ? er.message : 'Couldn’t open this file.'); } ev.target.value = ''; });
const say = t => { $('say').textContent = t; }; addEventListener('resize', () => { dirty = true; });
window.LAB = { S, load, draw, get hip() { return arm; }, get her() { return her; }, THREE, scene, R };
const b64 = $('athlete')?.textContent.trim(); if (b64) { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < u.length; i++) u[i] = bin.charCodeAt(i); load(URL.createObjectURL(new Blob([u]))).then(() => { say(''); window.READY = 1; }).catch(er => { say('The test character didn’t load.'); console.error(er); }); }
if (!window.NOLOOP) requestAnimationFrame(tick);
