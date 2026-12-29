// V6.12.2 Glass Games: the 3D objects in the games menu (8-ball, mirror ball, cards, heart, and since V6.13.17 a microphone) and their studio light.
// Everything is made in code: no model files. Every object is about 1 unit in radius and faces +z.
// Built by `npm run build:hub` into beta/hub/objects.js; the menu itself is beta/game-hub.js.
import * as T from 'three';
export { Vector3, Quaternion, Color } from 'three';
export { createOne } from './path-objects.js';
import { secret } from './secret.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function createWorld(canvas, most = 2, lock = false) {
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); renderer.debug.checkShaderErrors = false;   // V6.48.0: asking makes the page wait for the graphics chip
 
  renderer.setClearColor(0, 0);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(24, 1, 10, 6000);

  const keep = [];
  // studio: a dim room with soft boxes, turned into reflections
  function studio(sparkle, low = .2, high = .62) {
    const s = new T.Scene(), geo = new T.SphereGeometry(20, 32, 24), col = [], p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = p.getY(i) / 40 + .5, g = low + k * high; col.push(g, g, g * 1.06); }
    geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    s.add(new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    const box = (x, y, z, w, h, r, g, b) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(r, g, b), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    box(-5, 7.4, 6, 4.2, 4.2, 9, 8.7, 8.3); box(8, 3.4, 3.4, 1.6, 7.5, 6, 6.8, 8.4); if (low > .1) box(0, 6, -9, 9, 3, 2.4, 2.4, 2.7); box(-8.5, -2.4, 2, 1.2, 6, 3.4, 2.5, 2.3); box(0, -9, 3, 9, 4, .7, .65, .9);
    if (sparkle) {
      let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 70; i++) { const a = rnd() * 6.283, y = rnd() * 2 - 1, q = Math.sqrt(1 - y * y), w = .8 + rnd() * 2.6, v = 1.6 + rnd() * 6, t = rnd(); box(Math.cos(a) * q * 12, y * 12, Math.sin(a) * q * 12, w, w * (.6 + rnd()), v * (t < .55 ? .74 : 1), v * (t < .55 ? .58 : .94), v * (t < .8 ? 1.12 : .82)); }
    }
    const rt = new T.WebGLCubeRenderTarget(256, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter });
    const tm = renderer.toneMapping; renderer.toneMapping = T.NoToneMapping; new T.CubeCamera(.1, 100, rt).update(renderer, s); renderer.toneMapping = tm;
    const pm = new T.PMREMGenerator(renderer), e = pm.fromCubemap(rt.texture); pm.dispose(); rt.dispose(); s.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); keep.push(e); return e.texture;
  }
  const env = studio(false), envBall = studio(false, .012, .05), env2 = studio(true, .015, .1);
  const mats = []; // [material, base strength], so an object can dim when it is not in front
  const phys = (o, list, e = env, k = 1) => { const m = new T.MeshPhysicalMaterial({ envMap: e, envMapIntensity: k, ...o }); list.push([m, k]); return m; };
  const tex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
  const board = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g); return c; };

  function ball() {
    const g = new T.Group(), M = [];
    const map = tex(board(2048, 1024, c => { c.fillStyle = '#08080a'; c.fillRect(0, 0, 2048, 1024); c.fillStyle = '#f4efe6'; c.beginPath(); c.arc(512, 512, 174, 0, 7); c.fill(); c.fillStyle = '#0b0b0d'; c.font = '700 236px Inter,Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('8', 512, 526); }));
    g.add(new T.Mesh(new T.SphereGeometry(1, 96, 64), phys({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: .34, roughness: .32, clearcoat: 1, clearcoatRoughness: .02 }, M, envBall, 1.05)));
    return { g, M, rest: new T.Quaternion().setFromEuler(new T.Euler(.14, .2, -.12)) };
  }

  function disco() {
    const g = new T.Group(), M = [], rows = 23, spots = [];
    g.add(new T.Mesh(new T.SphereGeometry(.975, 48, 32), phys({ color: 0x15131c, roughness: .6 }, M)));
    for (let r = 0; r < rows; r++) { const a = (r + .5) / rows * Math.PI, n = Math.max(5, Math.round(44 * Math.sin(a))); for (let i = 0; i < n; i++) spots.push([a, (i + .5) / n * 6.2832]); }
    const tile = 3.1416 / rows * .93, m = new T.InstancedMesh(new T.BoxGeometry(tile, tile, .02), phys({ color: 0xf3f1fb, metalness: 1, roughness: .035 }, M, env2, 1.45), spots.length), o = new T.Object3D();
    let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5;
    spots.forEach(([a, b], i) => { const n = V(Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)); o.position.copy(n).multiplyScalar(.985); o.lookAt(n.multiplyScalar(4)); o.rotateX(rnd() * .11); o.rotateY(rnd() * .11); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
    g.add(m);
    return { g, M, mirror: m.material, rest: new T.Quaternion().setFromEuler(new T.Euler(.26, 0, .16)), spin: .32 };
  }

  function cards() {
    const g = new T.Group(), M = [], w = .56, h = .81, r = .15, s = new T.Shape();
    s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.absarc(w - r, -h + r, r, -1.5708, 0); s.lineTo(w, h - r); s.absarc(w - r, h - r, r, 0, 1.5708); s.lineTo(-w + r, h); s.absarc(-w + r, h - r, r, 1.5708, 3.1416); s.lineTo(-w, -h + r); s.absarc(-w + r, -h + r, r, 3.1416, 4.7124);
    const geo = new T.ExtrudeGeometry(s, { depth: .022, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 4, curveSegments: 16 }); geo.translate(0, 0, -.011);
    const face = draw => tex(board(512, 720, draw)), plane = new T.PlaneGeometry(1.0, 1.406), set = [];
    [0x2a2070, 0x6a58ea, 0xffffff].forEach((c, k) => {
      const card = new T.Group(); card.add(new T.Mesh(geo, phys({ color: c, emissive: c, emissiveIntensity: k === 2 ? .3 : .04, roughness: .42, clearcoat: .7, clearcoatRoughness: .16 }, M, env, k === 2 ? 1.1 : 1))); g.add(card); set.push(card);
    });
    const ask = face(c => { c.fillStyle = '#4a39d8'; c.font = '600 330px Inter,Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 256, 380); });
    const sides = [0, 1].map(i => { const m = new T.MeshStandardMaterial({ map: ask, transparent: true, roughness: .4, envMap: env, envMapIntensity: 1.1 }), p = new T.Mesh(plane, m); M.push([m, 1.1]); p.position.z = i ? -.026 : .026; if (i) p.rotation.y = Math.PI; set[2].add(p); return m; });
    const decks = ['Animals', 'Food', 'Places', 'Things'].map(n => { const t = face(() => {}), im = new Image(); im.onload = () => { const c = t.image.getContext('2d'), k = Math.min(330 / im.width, 330 / im.height); c.drawImage(im, 256 - im.width * k / 2, 330 - im.height * k / 2, im.width * k, im.height * k); c.fillStyle = '#231a6b'; c.font = '600 62px Inter,Arial'; c.textAlign = 'center'; c.fillText(n, 256, 586); t.needsUpdate = true; }; im.src = 'img/decks/' + n.toLowerCase() + '.webp'; return t; });
    let turned = 0;
    // fan: 1 is at rest, more is wider. flip: half turns of the front card
    const pose = (fan, flip) => set.forEach((c, k) => { const a = [-.27, .02, .3][k] * fan; c.position.set([-.4, 0, .42][k] * (.55 + .45 * fan), [-.05, .05, -.05][k] - Math.abs(k - 1) * .05 * (fan - 1), [-.2, 0, .2][k]); c.rotation.set(0, k === 2 ? flip * Math.PI : 0, -a, 'ZYX'); if (k === 2) c.position.z += Math.sin(Math.min(1, Math.abs(flip % 1)) * Math.PI) * .35; });
    pose(1, 0);
    return { g, M, pose, show: d => { turned++; sides[turned % 2].map = decks[d]; return turned; }, rest: new T.Quaternion().setFromEuler(new T.Euler(-.08, -.22, 0)), stiff: 1 };
  }

  function heart() {
    const g = new T.Group(), M = [], geo = new T.SphereGeometry(1, 112, 88), p = geo.attributes.position, n = geo.attributes.normal, d = V(0, 0, 0);
    const F = (x, y, z) => { const q = x * x + y * y + 2 * z * z - 1; return q * q * q - x * x * y * y * y - .1 * z * z * y * y * y; };
    for (let i = 0; i < p.count; i++) {
      d.fromBufferAttribute(p, i).normalize(); let a = .3, b = .3; while (b < 1.7 && F(d.x * b, d.y * b, d.z * b) < 0) { a = b; b += .02; }
      for (let k = 0; k < 22; k++) { const m = (a + b) / 2; if (F(d.x * m, d.y * m, d.z * m) < 0) a = m; else b = m; }
      const x = d.x * a, y = d.y * a, z = d.z * a, e = .15;   /* a wide step: soft, even reflections */ p.setXYZ(i, x * .88, (y - .1) * .88, z * .88);
      d.set(F(x + e, y, z) - F(x - e, y, z), F(x, y + e, z) - F(x, y - e, z), F(x, y, z + e) - F(x, y, z - e)); if (d.lengthSq() < 1e-14) d.set(x, y, z); d.normalize(); n.setXYZ(i, d.x, d.y, d.z);
    }
    // it fills from below, like a glass: pale porcelain above the line, red under it
    const fill = { value: 1 }, wave = { value: 0 }, m = phys({ color: 0xffffff, roughness: .3, clearcoat: 1, clearcoatRoughness: .15 }, M, env, .92);
    m.onBeforeCompile = s => {
      s.uniforms.uFill = fill; s.uniforms.uWave = wave;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform float uFill, uWave;').replace('#include <color_fragment>', `#include <color_fragment>
        float line = mix(-1.04, 1.1, uFill) + (sin(vAt.x * 4.2 + uWave) * .028 + sin(vAt.x * 7. - uWave * 1.6 + vAt.z * 3.) * .014) * smoothstep(0., .08, uFill) * smoothstep(1., .92, uFill);
        float red = smoothstep(line + .012, line - .012, vAt.y); diffuseColor.rgb = mix(vec3(.97, .83, .855), mix(vec3(.69, .004, .025), vec3(.80, .02, .06), smoothstep(-.4, 0., vAt.y - line) * step(uFill, .985)), red);`);
    };
    g.add(new T.Mesh(geo, m));
    return { g, M, fill, wave, rest: new T.Quaternion().setFromEuler(new T.Euler(.06, -.36, 0)) };
  }

  // Karaoke: a stage microphone. Real woven wire over a warm core that lights up when it is sung into
  function mic() {
    const g = new T.Group(), M = [], hr = .43, hy = .57, add = (geo, m, y = 0) => { const o = new T.Mesh(geo, m); o.position.y = y; g.add(o); return o; };
    const steel = phys({ color: 0xf6eee6, metalness: 1, roughness: .16 }, M, env, 1.25), wire = phys({ color: 0xfff4ea, metalness: 1, roughness: .2 }, M, env, 1.5), core = phys({ color: 0x1b0d0a, emissive: 0xff4a12, emissiveIntensity: .1, roughness: .85 }, M, env, .5);
    const paint = phys({ color: 0xf23c06, roughness: .3, clearcoat: 1, clearcoatRoughness: .04, emissive: 0xc42a00, emissiveIntensity: .16 }, M, env, 1);
    add(new T.SphereGeometry(hr * .945, 48, 32), core, hy);
    // two families of wires wound against each other
    const N = 34, from = .13, to = 2.32;
    for (const s of [-1, 1]) {
      const pts = []; for (let i = 0; i <= 36; i++) { const a = from + (to - from) * i / 36, b = s * a * .62, q = hr + s * .0035; pts.push(V(Math.sin(a) * Math.cos(b) * q, Math.cos(a) * q, Math.sin(a) * Math.sin(b) * q)); }
      const m = new T.InstancedMesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 44, .0082, 5), wire, N), o = new T.Object3D(); for (let i = 0; i < N; i++) { o.rotation.y = i / N * 6.28318; o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.position.y = hy; g.add(m);
    }
    const cap = add(new T.SphereGeometry(.062, 24, 12, 0, 6.2832, 0, 1.4), steel, hy + hr - .047); cap.scale.y = .8;
    const band = add(new T.TorusGeometry(hr + .004, .026, 14, 72), steel, hy - .03); band.rotation.x = Math.PI / 2; band.scale.z = 1.5;
    const lathe = (list, m) => add(new T.LatheGeometry(new T.SplineCurve(list.map(([x, y]) => new T.Vector2(x, y))).getPoints(90), 72), m);
    lathe([[.30, .30], [.335, .275], [.34, .235], [.325, .2], [.3, .185]], steel);
    lathe([[.29, .2], [.302, .15], [.292, .02], [.262, -.35], [.228, -.72], [.212, -.93], [.19, -1.005], [.13, -1.035], [0, -1.04]].reverse(), paint);
    const low = add(new T.TorusGeometry(.222, .013, 10, 64), steel, -.8); low.rotation.x = Math.PI / 2;
    const sw = new T.Mesh(new T.CapsuleGeometry(.036, .1, 8, 20), steel); sw.position.set(0, -.12, .272); sw.rotation.x = .085; sw.scale.z = .55; g.add(sw);
    // the steel parts never move against each other: one mesh instead of five, the same picture
    const parts = g.children.filter(o => o.material === steel), one = mergeGeometries(parts.map(o => { o.updateMatrix(); return o.geometry.clone().applyMatrix4(o.matrix); })); parts.forEach(o => { g.remove(o); o.geometry.dispose(); }); add(one, steel);
    // turned about its own length, so the head comes a little toward you
    return { g, M, head: V(0, hy, 0), loud: v => { core.emissiveIntensity = .1 + v * 3.2; }, rest: new T.Quaternion().setFromEuler(new T.Euler(.5, -.12, -.62)) };
  }

  const items = [ball(), disco(), cards(), heart(), mic()]; if (lock) items.push(secret({ phys, env, tex, board }));
  // soft shadow under each object
  const blob = tex(board(128, 128, c => { const r = c.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.62)'); r.addColorStop(.7, 'rgba(255,255,255,.14)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 128, 128); }));
  if (items[5]) items[5].glow.map = blob;
  // parts that sit still inside their object: their place is worked out once, not in every picture
  for (const it of items) it.g.traverse(o => { if (o.isMesh && o.material !== it.glow) { o.updateMatrix(); o.matrixAutoUpdate = false; } });
  for (const it of items) { it.shadow = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ map: blob, color: 0x1d1640, transparent: true, depthWrite: false, toneMapped: false })); it.shadow.renderOrder = -2; scene.add(it.shadow, it.g); }
  // light the mirror ball throws around the room
  const N = 110, dots = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false, toneMapped: false }), N), dirs = [], mtx = new T.Matrix4(), v = V(0, 0, 0);
  for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, q = Math.sqrt(1 - y * y), a = i * 2.39996; dirs.push(V(Math.cos(a) * q, y, Math.sin(a) * q)); }
  dots.renderOrder = -1; dots.frustumCulled = false; scene.add(dots);
  function throwLight(it, R, power, dark) {
    dots.visible = power > .01; if (!dots.visible) return;
    dots.material.opacity = power * (dark ? .5 : .3); dots.material.color.set(dark ? 0xdcd2ff : 0x8f7cf2);
    for (let i = 0; i < N; i++) { v.copy(dirs[i]).applyQuaternion(it.g.quaternion); if (v.z > -.2) { mtx.makeScale(0, 0, 0); } else { const k = -1 / v.z, D = R * 1.15, s = Math.min(1, (-v.z - .2) * 5) * (7 + k * 5.5); mtx.makeScale(s * k ** .4, s, 1); mtx.setPosition(it.g.position.x + v.x * k * D, it.g.position.y + v.y * k * D, it.g.position.z - R * 1.1); } dots.setMatrixAt(i, mtx); }
    dots.instanceMatrix.needsUpdate = true;
  }
  // rings of sound around the microphone's head
  const ringTex = tex(board(256, 256, c => { const q = c.createRadialGradient(128, 128, 84, 128, 128, 126); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.72, 'rgba(255,255,255,.55)'); q.addColorStop(.86, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, 256, 256); }));
  const rings = [0, 1, 2, 3].map(() => { const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ map: ringTex, transparent: true, depthWrite: false, toneMapped: false })); m.renderOrder = -1; scene.add(m); return m; });
  function hum(it, R, power, t, dark) {
    v.copy(it.head).applyQuaternion(it.g.quaternion).multiplyScalar(R).add(it.g.position);
    rings.forEach((m, i) => { const k = (t * .42 + i / 4) % 1, on = m.visible = power > .01 && it.g.visible; if (!on) return; m.position.set(v.x, v.y, it.g.position.z - R * .9); m.scale.setScalar(R * (.5 + k * 1.75)); m.material.opacity = power * (1 - k) ** 1.5 * Math.min(1, k * 6) * (dark ? .6 : .5); m.material.color.set(dark ? 0xff7a45 : 0xff6a33); });
  }
  // little hearts that rise out of the open lock
  const loveTex = lock && tex(board(64, 64, c => { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(32, 56); c.bezierCurveTo(-8, 30, 8, 4, 32, 20); c.bezierCurveTo(56, 4, 72, 30, 32, 56); c.fill(); }));
  const loves = Array.from({ length: lock ? 9 : 0 }, () => { const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ map: loveTex, color: 0xff4f86, transparent: true, depthWrite: false, toneMapped: false })); m.renderOrder = 3; scene.add(m); return m; });
  function whisper(it, R, power, t) {
    loves.forEach((m, i) => { const k = (t * (.2 + i % 3 * .035) + i * .37) % 1, on = m.visible = power > .01 && it.g.visible; if (!on) return; const p = it.g.position; m.position.set(p.x + R * (.3 + Math.sin(i * 2.4) * .75 + Math.sin(t * 1.3 + i) * .07), p.y + R * (-.35 + k * 1.75), p.z + R * (i % 2 ? .75 : -.6)); m.rotation.z = Math.sin(t + i * 1.7) * .35; m.scale.setScalar(R * (.03 + i % 4 * .014) * Math.min(1, k * 5)); m.material.opacity = power * Math.min(1, k * 5) * (1 - k) ** .8; });
  }
  let W = 1, H = 1, gone = false;
  return {
    items, throwLight, hum, whisper, renderer,
    size(w, h) { W = w; H = h; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, most)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.position.z = h / 2 / Math.tan(camera.fov * Math.PI / 360); camera.updateProjectionMatrix(); },
    // x, y in screen pixels
    put(it, x, y, z, R) { it.g.position.set(x - W / 2, H / 2 - y, z); it.g.scale.setScalar(R); },
    dim(it, k) { if (it.k === k) return; it.k = k; for (const [m, b] of it.M) m.envMapIntensity = b * k; },
    draw() { renderer.render(scene, camera); },
    sharp(n) { most = n; },
    // V6.31.1: the graphics chip makes its programs beside the page (iPhones can), so the menu keeps moving while it opens
    async ready() { renderer.compile(scene, camera); const end = performance.now() + 900; while (!gone && performance.now() < end && !renderer.info.programs.every(p => p.isReady())) await new Promise(ok => setTimeout(ok, 12)); },
    // everything drawn once, out of sight: the graphics chip prepares it before the first animation, not during it
    warm() { items[5]?.pose(1, 0, 0, 0, 0);   /* open, so what is inside is ready too and unlocking never waits */ renderer.setSize(8, 8, false); camera.position.z = 100; camera.updateProjectionMatrix(); for (const it of items) { it.g.visible = it.shadow.visible = true; it.g.position.set(0, 0, 0); } dots.visible = true; rings.forEach(m => { m.visible = true; }); loves.forEach(m => { m.visible = true; }); renderer.compile(scene, camera); scene.traverse(o => { if (o.isMesh) { o.culls = o.frustumCulled; o.frustumCulled = false; } }); renderer.render(scene, camera); scene.traverse(o => { if (o.isMesh) o.frustumCulled = o.culls; }); items[5]?.pose(0, 0, 0, 0, 0); },
    lost: () => renderer.getContext().isContextLost(),
    // give the graphics memory back (a game needs it)
    dispose() { gone = true; scene.traverse(o => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { for (const t of Object.values(m)) if (t?.isTexture) t.dispose(); m.dispose(); } o.isInstancedMesh && o.dispose(); }); keep.forEach(k => k.dispose()); renderer.dispose(); renderer.forceContextLoss(); }
  };
}
