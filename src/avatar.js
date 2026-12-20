// Avatar engine: loads any VRM, then drives it through ONE standard vocabulary
// (emotions + mouth shapes + humanoid bones). Same code will run inside the
// Android/iOS app (WebView), so everything here is platform-neutral.
import { SpeechFX } from './speechfx.js';
import * as THREE from 'three';
import { fitEyes, aimEyes } from './eyes.js';
import { parseGIF, decompressFrames } from 'gifuct-js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import { glbToVrm } from './glbrig.js';
import { makeSoftJiggle } from './softjiggle.js';
const SoftJiggle = makeSoftJiggle(THREE);
import { openModel } from './importer.js';


// Which motion-capture clip plays for each mood (added as clips arrive).
export const EMO_CLIPS = { angry: 'angry', sad: 'defeated', tired: 'defeated' };
// Idle groups per body style; the avatar rotates through them so it never looks frozen.
export const MM_BONES = [['hips',2],['spine',1],['chest',1],['neck',0.5],['head',0.5],['leftUpperArm',1.5],['leftLowerArm',1],['leftHand',0.4],['rightUpperArm',1.5],['rightLowerArm',1],['rightHand',0.4],['leftUpperLeg',2],['leftLowerLeg',1.5],['rightUpperLeg',2],['rightLowerLeg',1.5]];
export const IDLE_SETS = { feminine: ['idle_default'], masculine: ['breathing_idle'] };
// Idle director: little moments that play once on top of the standard idle, picked by how long you've been quiet.
//   when: quiet seconds needed; p: chance per idle loop; cd: cooldown seconds; night: extra chance late at night
const IDLE_MOMENTS = [
  { clip: 'idle_shift_weight', when: 0,  p: 0.40, cd: 10 },
  { clip: 'idle_bored_nails',  when: 8,  p: 0.35, cd: 25 },
  { clip: 'idle_swat_fly',     when: 12, p: 0.12, cd: 90 },
  { clip: 'idle_yawn',         when: 25, p: 0.28, cd: 150, night: 1.8, tired: 2 },   // getting bored / sleepy
  { clip: 'idle_dozing_off',   when: 40, p: 0.35, cd: 30, night: 1.7, afterYawn: 2 },  // more likely right after a yawn
  { seq: ['pushup_down', 'pushup_up'], when: 60, p: 0.025, cd: 300 },
];
export const EMOTIONS = ['neutral', 'happy', 'angry', 'sad', 'surprised', 'relaxed', 'shy', 'tired'];
export const DEFAULT_FACES = () => JSON.parse(JSON.stringify(FACES));
const VOWELS = ['aa', 'ih', 'ou', 'ee', 'oh'];
// Mouth opening per emotion: [gain, soft max]. Normal conversation is roughly half open at most.
const MOUTH = { neutral: [0.55, 0.5], relaxed: [0.5, 0.45], happy: [0.6, 0.55], shy: [0.4, 0.35], tired: [0.4, 0.35], sad: [0.45, 0.4], surprised: [0.62, 0.55], angry: [0.62, 0.55] };   // even shouting stays a human-sized mouth

// Body language per emotion, in VRM1 axis convention: [x, y, z] radians.
// x+ = bend forward / nod down, y+ = turn to own left, z = roll (left arm z- = down).
const POSES = {
  neutral: {},
  happy: { chest: [-0.06, 0, 0], head: [-0.06, 0, 0.1], leftShoulder: [0, 0, 0.05], rightShoulder: [0, 0, -0.05], leftLowerArm: [0, -0.25, 0], rightLowerArm: [0, 0.25, 0] },
  angry: { spine: [0.06, 0, 0], head: [0.14, 0, 0], leftShoulder: [0, 0, 0.12], rightShoulder: [0, 0, -0.12], leftUpperArm: [0, 0, -0.08], rightUpperArm: [0, 0, 0.08], leftLowerArm: [0, -0.35, 0], rightLowerArm: [0, 0.35, 0], leftHand: [0, 0, -0.3], rightHand: [0, 0, 0.3] },
  sad: { spine: [0.1, 0, 0], chest: [0.08, 0, 0], neck: [0.1, 0, 0], head: [0.2, 0, -0.06], leftShoulder: [0, 0, -0.08], rightShoulder: [0, 0, 0.08] },
  surprised: { spine: [-0.08, 0, 0], head: [-0.1, 0, 0], leftUpperArm: [0, 0, 0.35], rightUpperArm: [0, 0, -0.35], leftLowerArm: [0, -0.9, 0], rightLowerArm: [0, 0.9, 0], leftShoulder: [0, 0, 0.1], rightShoulder: [0, 0, -0.1] },
  relaxed: { head: [0.02, 0.05, 0.14], hips: [0, 0, 0.03] },
  tired: { spine: [0.08, 0, 0], head: [0.15, 0, 0.05] },
  shy: { head: [0.18, -0.15, 0.12], spine: [0.04, 0, 0], leftUpperArm: [0, 0, -0.05], rightUpperArm: [0, 0, 0.05], leftLowerArm: [0, -0.55, 0], rightLowerArm: [0, 0.55, 0] },
};
// Face per emotion: which standard expressions to use. Missing ones get filled in.
const FACES = {
  neutral: {}, happy: { happy: 0.55, relaxed: 0.15 }, angry: { angry: 0.4 }, sad: { sad: 0.45 },
  surprised: { surprised: 0.35 }, relaxed: { relaxed: 0.5 }, shy: { happy: 0.3, sad: 0.15 }, tired: { sad: 0.25, relaxed: 0.35, blink: 0.3 },
};

const _ax = new THREE.Vector3(), _ay = new THREE.Vector3(), _cv = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler();

// A photo-studio light environment built from glowing panels: a big warm softbox (key), a soft fill, a cool rim strip
// behind her and a ceiling bounce. Realistic models reflect it (catchlights in the eyes, sheen on hair and skin).
function studioScene() {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.BoxGeometry(12, 12, 12), new THREE.MeshBasicMaterial({ color: 0x241f1b, side: THREE.BackSide })));
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshBasicMaterial({ color: 0x3b332c })); floor.rotation.x = -Math.PI / 2; floor.position.y = -1.5; s.add(floor);
  const panel = (w, h, hex, power, pos) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 1.2, 0); s.add(m);
  };
  panel(3.2, 3.2, 0xfff0e2, 7, [2.6, 3.2, 3.2]);     // key softbox, warm, high front-right
  panel(2.2, 3.0, 0xffe9dc, 2.2, [-3.4, 1.6, 2.4]);  // fill, front-left
  panel(4.5, 1.0, 0xdde6ff, 4, [-2.2, 2.4, -3.6]);   // rim strip behind, cool
  panel(5, 5, 0xfff7ef, 1.1, [0, 5.8, 0]);           // ceiling bounce
  return s;
}
// Soft skin: light wraps a little around the body and warms up where it turns into shadow (a cheap stand-in for light
// travelling through skin). One small change to the standard shader, same cost.
const WRAP_CHUNK = THREE.ShaderChunk.lights_physical_pars_fragment.replace(
  'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
  `float wNL = dot( geometryNormal, directLight.direction );
	float wrapK = clamp( ( wNL + 0.38 ) / 1.38, 0.0, 1.0 );
	vec3 scatter = vec3( 1.0, 0.38, 0.26 ) * 0.22 * smoothstep( -0.38, 0.1, wNL ) * ( 1.0 - smoothstep( 0.1, 0.65, wNL ) );
	reflectedLight.directDiffuse += directLight.color * ( wrapK + scatter ) * BRDF_Lambert( material.diffuseColor );`);
function softSkin(m) {
  // chain onto any patch already on the material (the key-art rim light): replacing it wiped the rim off skin
  const orig = m.onBeforeCompile ? m.onBeforeCompile.bind(m) : null, ock = m.customProgramCacheKey ? m.customProgramCacheKey.bind(m) : () => '';
  m.onBeforeCompile = (sh, r) => { sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_pars_fragment>', WRAP_CHUNK); orig && orig(sh, r); };
  m.customProgramCacheKey = () => ock() + 'softskin'; m.needsUpdate = true;
}
const _avg = document.createElement('canvas'); _avg.width = _avg.height = 8;
function luminanceOf(m) {   // average brightness of a material (texture x colour), to tell dark hair from skin
  let l = 0.2126 * m.color.r + 0.7152 * m.color.g + 0.0722 * m.color.b;
  const img = m.map?.image;
  if (img && (img.width || img.naturalWidth)) {
    try { const c = _avg.getContext('2d', { willReadFrequently: true }); c.drawImage(img, 0, 0, 8, 8); const d = c.getImageData(0, 0, 8, 8).data; let s = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 40) { s += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; n++; }
      if (n) l *= Math.pow(s / n, 2.2); } catch { }
  }
  return l;
}
// A smooth, camera-like background blur: three box-blur passes (= close to a Gaussian), done once on a small copy.
function softCopy(img, w, ia) {
  const h = Math.max(8, Math.round(w / ia)), c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h), px = d.data, tmp = new Float32Array(px.length), r = Math.round(w / 48);
  const pass = (src, dst, len, lines, step, lineStep) => {
    for (let l = 0; l < lines; l++) for (let ch = 0; ch < 3; ch++) {
      let acc = 0; const base = l * lineStep + ch, at = i => src[base + Math.min(len - 1, Math.max(0, i)) * step];
      for (let i = -r; i <= r; i++) acc += at(i);
      for (let i = 0; i < len; i++) { dst[base + i * step] = acc / (2 * r + 1); acc += at(i + r + 1) - at(i - r); }
    }
  };
  for (let k = 0; k < 3; k++) { pass(px, tmp, w, h, 4, w * 4); pass(tmp, px, h, w, w * 4, 4); }
  g.putImageData(d, 0, 0); return c;
}

// Phones/tablets: unpack a model's pictures one at a time, shrinking any over the cap right away,
// so memory never spikes the way it does when every picture is unpacked at full size at once.
// Phone picture loader: decodes one picture at a time, shrinks it to the cap, and never gives up quietly.
// Safari sometimes fails a decode under memory pressure; three.js would then drop the texture and she'd render dark.
// So each picture is retried (with a pause so memory can settle), then decoded a second way; failures are counted.
function liteImages(cap, stats) {
  let chain = Promise.resolve();
  const opts = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const shrink = async src => {
    const w = src.width, h = src.height; if (!w || !h) throw new Error('empty picture');
    if (Math.max(w, h) <= cap && src instanceof ImageBitmap) return src;
    const f = Math.min(1, cap / Math.max(w, h)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * f)); c.height = Math.max(1, Math.round(h * f));
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); try { src.close?.(); } catch { }
    const out = await createImageBitmap(c, opts); c.width = c.height = 0; return out;
  };
  const viaImg = async blob => {   // second way: the browser's normal image decoder
    const u = URL.createObjectURL(blob), im = new Image(); im.src = u;
    try { await im.decode(); return await shrink(im); } finally { URL.revokeObjectURL(u); }
  };
  return {
    isImageBitmapLoader: true, setCrossOrigin() { return this; }, setRequestHeader() { return this; }, setPath() { return this; }, setOptions() { return this; },
    load(url, onLoad, _p, onError) {
      chain = chain.then(async () => {
        let blob, last;
        for (let i = 0; i < 4; i++) {
          try {
            blob = blob || await (await fetch(url)).blob();
            const bmp = i < 2 ? await shrink(await createImageBitmap(blob, opts)) : await viaImg(blob);
            if (!bmp.width) throw new Error('empty picture');
            stats.ok++; stats.tick?.(); onLoad(bmp); return;
          } catch (e) { last = e; await wait([150, 400, 900, 0][i]); }
        }
        stats.fail++; console.warn('picture failed after retries', last); onError && onError(last);
      });
    },
  };
}

export class Avatar {
  constructor(canvas) {
    this.sfx = new SpeechFX();   // her voice drives brows, nods and glances while she talks
    this.mmOn = !/[?&]nomm/.test(location.search);   // motion matching on transitions
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.phone = matchMedia('(pointer: coarse)').matches;
    // iOS can take the GPU away (memory pressure, app in background). Keep the page alive and let three.js rebuild
    // everything when it comes back; no portraits are taken while it's gone.
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.ctxLost = true; this.texOK = false; });
    canvas.addEventListener('webglcontextrestored', () => { this.ctxLost = false; this.texOK = !this.texFail && !!this.vrm; this.onRestore?.(); });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, this.phone ? 1.5 : 2));   // phones start at 1.5x; auto quality raises it when there's room
    // Film-like tone mapping: bright areas roll off softly instead of clipping to white (the "papery" look).
    // Neutral keeps colours true. Anime (MToon) materials opt out below so they look exactly as designed.
    this.renderer.toneMapping = THREE.NeutralToneMapping; this.renderer.toneMappingExposure = 1;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);
    const key = new THREE.DirectionalLight(0xfff1e6, 2.6); key.position.set(0.9, 2.6, 1.6);
    const rim = new THREE.DirectionalLight(0xffffff, 1.6); rim.position.set(-1.2, 1.4, -1.5);
    this.amb = new THREE.AmbientLight(0xffffff, 0.55);
    this.key = key; this.rim = rim;
    // Hero light (test): game-menu style. The front light drops to a soft fill, two spot lights behind her draw a
    // bright rim that separates her from the background, the studio environment gives subtle reflections, and her
    // materials switch to physical ones with sheen (cloth, hair) and a warm sheen on skin as a cheap stand-in for subsurface.
    const spot = (c, x, y, z) => { const L = new THREE.SpotLight(c, 0, 0, Math.PI / 3, 1, 0); L.position.set(x, y, z); this.scene.add(L.target); return L; };
    this.heroK1 = spot(0xc9dcff, -1.4, 2.3, -1.6); this.heroK2 = spot(0xffd7b8, 1.5, 1.9, -1.4);
    this.heroFill = new THREE.DirectionalLight(0xe6ecff, 0); this.heroFill.position.set(-1.4, 1.3, 1.8);
    this.faceFill = { value: 0 };   // soft light that only the face receives
    // GTA VI key-art light: thin magenta rim on her left edge, amber on her right (switch = one uniform, no rebuild)
    this.keyArtU = { cRim: { value: 0 }, cRimL: { value: new THREE.Color(1.0, 0.25, 0.75) }, cRimR: { value: new THREE.Color(1.0, 0.62, 0.22) } };
    key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 4;
    Object.assign(key.shadow.camera, { left: -1, right: 1, top: 2, bottom: -0.2, near: 0.1, far: 6 }); key.shadow.bias = -0.0005;
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;   // soft, and far cheaper than blurred VSM on phones
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.16 }));
    this.floor.rotation.x = -Math.PI / 2; this.floor.receiveShadow = true;
    this.scene.add(this.floor, this.heroK1, this.heroK2, this.heroFill);
    { // soft contact shadow right under her (a blurred blob, follows her hips): grounds her without any extra rendering
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(0.45, 'rgba(0,0,0,0.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
      this.contact = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.55), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false }));
      this.contact.rotation.x = -Math.PI / 2; this.contact.position.y = 0.002; this.contact.renderOrder = -1; this.scene.add(this.contact);
    }
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0);   // sky/ground colours of your background picture
    this.scene.add(key, rim, this.amb, this.hemi);
    this.listening = 0; this.listenTarget = 0;
    // Studio reflections: realistic (PBR) models like game characters need these to not look dark. Anime (MToon) models ignore it.
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pm.fromScene(studioScene(), 0.03).texture; pm.dispose();   // computed once: free every frame after
    this.scene.environmentIntensity = 1.0;
    this.clock = new THREE.Clock();
    this.t = 0;
    this.emotion = 'neutral';
    this.emoW = Object.fromEntries(EMOTIONS.map(e => [e, e === 'neutral' ? 1 : 0]));
    this.intensity = 1; this.ambScale = 1;
    this.mouth = Object.fromEntries(VOWELS.map(v => [v, 0]));
    this.mouthTarget = { ...this.mouth };
    this.talking = 0; this.talkTarget = 0;
    this.blinkT = 2; this.blinkW = 0;
    this.poke = 0;
    this.gaze = new THREE.Object3D(); this.scene.add(this.gaze);
    this.framing = 'upper';
    this.armSpace = 0.08;
    this.moodHold = 6;
    this.onResize = () => this.resize();
    addEventListener('resize', this.onResize);
  }

  // Phones and tablets: Safari gives a web page far less graphics memory than a game gets, so big models are
  // trimmed before they reach the GPU: pictures over 2048px are scaled down, and face shapes keep only their
  // shape (not their lighting normals), which halves the memory they take. Looks the same at phone size.
  lighten(root) {
    // Graphics memory budget on phones: colour pictures up to 1024px, surface detail (bumps) 512px, and the subtle
    // shine/shadow maps 256px. Same look at phone size, a fraction of the memory, so big models like Panam fit.
    const CAP = this.texCap();
    const need = new Map(), size = new Map();   // each picture gets the size its most demanding use needs
    root.traverse(o => {
      if (o.isMesh && o.geometry?.morphAttributes?.normal) { delete o.geometry.morphAttributes.normal; }
      if (o.isMesh && !o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
      const r = o.isMesh ? o.geometry.boundingSphere?.radius || 0 : 0;
      for (const m of [].concat(o.material || [])) for (const k in m) { const t = m[k]; if (t && t.isTexture && t.image) { need.set(t.image, Math.max(need.get(t.image) || 0, CAP[k] || 1024)); size.set(t.image, Math.max(size.get(t.image) || 0, r)); } }
    });
    // only the biggest surfaces (skin, face, main clothes) keep full detail; small parts (buckles, straps, hair bits) get half
    const big = new Set([...size.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(e => e[0]));
    for (const [im, c] of need) if (!big.has(im)) need.set(im, Math.max(128, c / 2));
    const small = new Map();
    root.traverse(o => {
      for (const m of [].concat(o.material || [])) for (const k in m) {
        const t = m[k]; if (!t || !t.isTexture || !t.image) continue;
        const im = t.image, cap = need.get(im) || 1024, w = im.width || 0, h = im.height || 0; if (Math.max(w, h) <= cap) continue;
        let c = small.get(im);
        if (!c) { const f = cap / Math.max(w, h); c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * f)); c.height = Math.max(1, Math.round(h * f)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); small.set(im, c); }
        t.image = c; t.needsUpdate = true;
      }
    });
    for (const im of small.keys()) { try { im.close?.(); } catch { } }   // the full-size originals aren't needed anymore
  }
  // Picture size limits on phones, by the Graphics setting. Low is the guaranteed-safe one; Ultra doubles detail.
  texTier() { return !this.phone ? 'full' : this.quality === 'low' ? 'low' : this.quality === 'ultra' ? 'ultra' : 'std'; }
  texCap() {
    const base = { map: 1024, emissiveMap: 512, normalMap: 512, roughnessMap: 256, metalnessMap: 256, aoMap: 256, alphaMap: 512, lightMap: 256,
      shadeMultiplyTexture: 512, matcapTexture: 256, rimMultiplyTexture: 256, shadingShiftTexture: 256, outlineWidthMultiplyTexture: 256, uvAnimationMaskTexture: 256 };
    const t = this.texTier(), out = {};
    for (const k in base) out[k] = t === 'ultra' ? base[k] * 2 : t === 'low' && k !== 'map' ? Math.max(128, base[k] / 2) : base[k];
    return out;
  }
  // free a model completely: GPU buffers, textures and the decoded pictures behind them
  unload() {
    if (!this.vrm) return;
    const root = this.vrm.scene; this.scene.remove(root);
    root.traverse(o => { if (o.isMesh) o.material = [].concat(o.material).map(m => m?.userData?.std || m).length > 1 ? [].concat(o.material).map(m => m?.userData?.std || m) : (o.material?.userData?.std || o.material); for (const m of [].concat(o.material || [])) m?.userData?.phys?.dispose(); });   // hero twins go too
    root.traverse(o => { for (const m of [].concat(o.material || [])) for (const k in m) { const t = m[k]; if (t && t.isTexture) { try { t.image?.close?.(); } catch { } if (t.image?.getContext) { t.image.width = t.image.height = 0; } } } });
    VRMUtils.deepDispose(root); this.renderer.renderLists?.dispose?.(); this.vrm = null;
  }
  async load(url, onProgress) {
    this.faceNames = null; this.labMix = null;
    // on phones the old model goes first, so two models are never in memory at once (that's what made switching crash)
    if (this.phone && this.vrm) { this.mixer?.stopAllAction?.(); this.unload(); await new Promise(r => setTimeout(r, 60)); }
    const stage = (p, t) => { try { this.onStage?.(p, t); } catch { } };
    const stats = { ok: 0, fail: 0, total: 0, tick: () => stats.total && stage(40 + 30 * stats.ok / stats.total, `Textures · ${stats.ok} of ${stats.total}`) }; this.texOK = false;
    stage(4, 'Reading file…');
    const makeLoader = manager => {
      const loader = new GLTFLoader(manager);
      loader.register(p => new VRMLoaderPlugin(p));
      if (this.phone) loader.register(p => ({ name: 'lite', beforeRoot: () => { p.textureLoader = liteImages(this.texCap().map, stats); stats.total = p.json.images?.length || 0; stage(38, 'Building skeleton…'); } }));
      return loader;
    };
    // files from this phone can be any kind of model (FBX, PMX, a zip…); the built-in ones are always VRM
    const gltf = /^blob:/.test(url) ? (await openModel(url, makeLoader, onProgress, this.chooseModel)).gltf
      : await makeLoader().loadAsync(url, e => { if (e.total) { onProgress && onProgress(e.loaded / e.total); stage(4 + 30 * e.loaded / e.total, 'Reading file…'); } });
    stage(74, 'Fitting her rig…');
    let vrm = gltf.userData.vrm; this.importNote = null;
    this.texFail = stats.fail;
    if (!vrm || !vrm.humanoid) { const r = glbToVrm(gltf); vrm = r.vrm; this.importNote = r.note; }   // a plain rigged .glb
    if (this.vrm) this.unload();
    VRMUtils.removeUnnecessaryVertices(gltf.scene);
    // Merging skeletons is only for real VRM files (they often carry one per mesh). On plain .glb models it can
    // re-point vertices at the wrong bones (eyes glued to hair bones, chest to physics bones), so it's skipped there.
    if (gltf.userData.vrm && VRMUtils.combineSkeletons) VRMUtils.combineSkeletons(gltf.scene);
    VRMUtils.rotateVRM0(vrm);
    if (this.phone) this.lighten(vrm.scene);
    let pbr = 0, mtoon = 0;
    vrm.scene.traverse(o => {
      o.frustumCulled = false; if (o.isMesh) o.castShadow = true;
      for (const m of [].concat(o.material || [])) {
        if (m.alphaTest > 0) m.alphaToCoverage = true;   // cut-out hair: soft edges via alpha-to-coverage
        if (m.isMToonMaterial) { m.toneMapped = false; mtoon++; this.keyArtPatch(m); }
        else if (m.isMeshStandardMaterial) { m.metalness = Math.min(m.metalness, 0.1); m.roughness = Math.max(m.roughness, 0.3); m.envMapIntensity = 1; pbr++; this.keyArtPatch(m); }
      }
    });
    // Realistic (game-style) models get a softer, warmer, more sculpted light: less flat fill, gentler reflections,
    // and they shadow themselves (under the chin, arms, chest) for depth. Anime models keep the bright, clean setup.
    this.realistic = pbr > mtoon;
    vrm.scene.traverse(o => { if (o.isMesh) o.receiveShadow = this.realistic; });
    this.key.shadow.normalBias = this.realistic ? 0.02 : 0;
    if (this.realistic) this.upgradeMaterials(vrm);
    this.applyLight();
    this.vrm = vrm;
    this.S = vrm.meta?.metaVersion === '0' ? -1 : 1; // VRM0 has x/z axes mirrored after rotation
    this.scene.add(vrm.scene);
    if (vrm.lookAt) vrm.lookAt.target = this.gaze;
    // game models (not VRM files): rebuild their eyes so each eyeball turns about its own centre, straight at you
    this._eyeCtl = vrm.meta?.name === 'glb' ? fitEyes(vrm) : null;
    if (this._eyeCtl && vrm.lookAt) vrm.lookAt.autoUpdate = false;
    // fallback for eye bones we couldn't rebuild: at least aim from between the eyes, not from the head joint
    else if (vrm.lookAt && vrm.meta?.name === 'glb') { const h = vrm.humanoid.getRawBoneNode('head'), l = vrm.humanoid.getRawBoneNode('leftEye'), r = vrm.humanoid.getRawBoneNode('rightEye');
      if (h && l && r) { vrm.scene.updateMatrixWorld(true); vrm.lookAt.offsetFromHeadBone = h.worldToLocal(l.getWorldPosition(new THREE.Vector3()).add(r.getWorldPosition(new THREE.Vector3())).multiplyScalar(0.5)); } }
    this.eyeInfo = vrm.meta?.name !== 'glb' ? (vrm.lookAt ? 'VRM eyes (its own look-at)' : 'VRM without eye data')
      : this._eyeCtl ? fitEyes.last : (vrm.lookAt ? 'eye bones only: ' : 'eyes not found: ') + (fitEyes.last || '');
    // anime models move their eyes with face shapes: remember their look range, to widen it when the lock is on
    const ap = vrm.lookAt?.applier; this._lookRange = ap && ap.rangeMapHorizontalInner ? ['rangeMapHorizontalInner', 'rangeMapHorizontalOuter', 'rangeMapVerticalDown', 'rangeMapVerticalUp'].map(k => [k, ap[k].inputMaxValue, ap[k].outputScale]) : null;
    this.setEyeLock(this.eyeLock);
    // Gap filling: map what this model actually has onto our standard set.
    const em = vrm.expressionManager;
    this.has = n => !!(em && em.getExpression(n));
    this.bones = {};
    for (const n of ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftShoulder', 'rightShoulder', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftHand', 'rightHand', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg', 'leftFoot', 'rightFoot'])
      this.bones[n] = vrm.humanoid.getNormalizedBoneNode(n);
    this.hipsRest = this.bones.hips.position.clone();
    this.mixer = null; this.action = null; this.animActive = false; this.cleanQ = null; this.talkClip = null; this.clips = null; this.pendingClip = null; this.performing = null;
    vrm.scene.updateMatrixWorld(true);
    this.hipsWorldH = this.bones.hips.getWorldPosition(new THREE.Vector3()).y - vrm.scene.getWorldPosition(new THREE.Vector3()).y;
    // Preserve the character's authored spring setup, but expose detected hair/garment chains as per-character controls.
    // GLB imports carry a classifier tag; native VRM spring bones fall back to their bone names.
    this.jig = []; this.motionPhysics = {}; this._nudgeY = 0; this.nudgeAt = null;
    const motionKind = j => {
      if (j._companionKind) return ({ skirt: 'clothing', frill: 'details', dangle: 'accessories' })[j._companionKind] || j._companionKind;
      const n = j.bone?.name || '';
      if (/hair|髪|bang|ponytail|braid|fringe|sidelock|もみあげ/i.test(n)) return 'hair';
      if (/skirt|dress|coat_?tail|apron|loincloth|hem|petticoat|スカート/i.test(n)) return 'clothing';
      if (/frill|ribbon|ruffle|lace|cape|cloak|scarf|sash|tassel|sleeve|bow|リボン/i.test(n)) return 'details';
      if (/earring|pendant|necklace|charm|bell|tail|しっぽ/i.test(n)) return 'accessories';
      return null;
    };
    vrm.springBoneManager?.joints?.forEach(j => {
      const kind = motionKind(j), s = j.settings || {};
      if (/bust|breast|boob|oppai|mune|胸|glute|butt|尻/i.test(j.bone?.name || '')) this.jig.push({ j, s0: s.stiffness ?? 1, d0: s.dragForce ?? 0.4 });
      if (kind) (this.motionPhysics[kind] || (this.motionPhysics[kind] = [])).push({
        j, s0: Number.isFinite(s.stiffness) ? s.stiffness : 1,
        d0: Number.isFinite(s.dragForce) ? s.dragForce : 0.4,
        g0: Number.isFinite(s.gravityPower) ? s.gravityPower : 0.2, enabled: true,
      });
    });
    // Smart physics (a toggle in the wardrobe): the same chest/glute bones as soft tissue with weight, see softjiggle.js
    const raw = n => vrm.humanoid.getRawBoneNode(n);
    this.softJig = this.jig.length ? new SoftJiggle(this.jig.map(x => x.j), vrm.springBoneManager, { hips: raw('hips'), chest: raw('chest'), upperChest: raw('upperChest'), leftUpperLeg: raw('leftUpperLeg'), rightUpperLeg: raw('rightUpperLeg') }) : null;
    stage(86, 'Setting up hair physics…');
    vrm.springBoneManager?.reset();
    for (let i = 0; i < 90; i++) vrm.update(1 / 60); // let hair/skirt physics settle before showing
    this.headY = this.bones.head.getWorldPosition(new THREE.Vector3()).y;
    this.resize();
    stage(93, 'Preparing her look…');
    this.loadInfo = { textures: stats.ok, physics: vrm.springBoneManager?.joints?.size || vrm.springBoneManager?.joints?.length || 0 };
    // upload every picture to the GPU now, so the first frames (and her portrait) never show her half-loaded
    try { await this.renderer.compileAsync?.(this.scene, this.camera); } catch { }
    vrm.scene.traverse(o => { for (const m of [].concat(o.material || [])) for (const k in m) { const t = m[k]; if (t && t.isTexture && t.image) try { this.renderer.initTexture(t); } catch { } } });
    this.texOK = !this.texFail && !this.ctxLost;
    if (this.hero) { this.heroMats(); this.applyLight(); }
    return this.report();
  }

  // Where her face is on screen (for comic symbols): eyes, face, mouth, top of head, and u = 10 cm in pixels.
  faceScreen() {
    const vrm = this.vrm; if (!vrm) return null;
    const bone = n => vrm.humanoid.getRawBoneNode(n) || vrm.humanoid.getNormalizedBoneNode(n);
    const head = bone('head'); if (!head) return null;
    const hp = head.getWorldPosition(new THREE.Vector3());
    const ey = ['leftEye', 'rightEye'].map(bone).filter(Boolean).map(b => b.getWorldPosition(new THREE.Vector3()));
    const eyeMid = ey.length === 2 ? ey[0].clone().add(ey[1]).multiplyScalar(0.5) : hp.clone().add(new THREE.Vector3(0, 0.07, 0.06));
    // the canvas can be bigger than the screen and shifted; its box is cached (reading it every frame forces a re-layout)
    const now = performance.now(); if (!this._rc || now - this._rcT > 500) { this._rc = this.renderer.domElement.getBoundingClientRect(); this._rcT = now; }
    const rc = this._rc, cam = this.camera;
    const P = v => { const q = v.clone().project(cam); return { x: rc.left + (q.x + 1) / 2 * rc.width, y: rc.top + (1 - q.y) / 2 * rc.height }; };
    const up = new THREE.Vector3(0, 1, 0), right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    const e = P(eyeMid), r = P(eyeMid.clone().add(right.clone().multiplyScalar(0.1)));
    const u = Math.hypot(r.x - e.x, r.y - e.y);
    const eL = ey.length === 2 ? P(ey[0]) : { x: e.x - u * 0.3, y: e.y }, eR = ey.length === 2 ? P(ey[1]) : { x: e.x + u * 0.3, y: e.y };
    let [L, R] = eL.x < eR.x ? [eL, eR] : [eR, eL];
    // anime models often put the eye bones near the nose: then place the eyes where they're drawn
    if ((R.x - L.x) / 2 < u * 0.25) { L = { x: e.x - u * 0.42, y: L.y }; R = { x: e.x + u * 0.42, y: R.y }; }
    // 'ring': a point above her head, centred between her shoulders and level with the world (a halo): it follows
    // her body but never tilts with her head
    const sh = ['leftUpperArm', 'rightUpperArm'].map(bone).filter(Boolean).map(b => b.getWorldPosition(new THREE.Vector3()));
    const mid = sh.length === 2 ? sh[0].clone().add(sh[1]).multiplyScalar(0.5) : hp.clone();
    const ring = P(new THREE.Vector3(mid.x, hp.y + 0.21, mid.z));
    return { u, ring, eye: e, eyeL: L, eyeR: R, face: P(eyeMid.clone().addScaledVector(up, -0.025)), mouth: P(eyeMid.clone().addScaledVector(up, -0.07)), top: P(eyeMid.clone().addScaledVector(up, 0.1)) };
  }

  // Realistic models: glossy eyes that catch the studio lights, silky hair highlights, soft skin everywhere else.
  upgradeMaterials(vrm) {
    vrm.scene.updateMatrixWorld(true);
    const eyes = ['leftEye', 'rightEye'].map(n => vrm.humanoid.getNormalizedBoneNode(n) || vrm.humanoid.getRawBoneNode(n)).filter(Boolean).map(b => b.getWorldPosition(new THREE.Vector3()));
    const v = new THREE.Vector3(), done = new Set();
    vrm.scene.traverse(o => {
      if (!o.isMesh) return;
      const mats = [].concat(o.material), g = o.geometry, pos = g.attributes.position, groups = g.groups.length ? g.groups : [{ start: 0, count: (g.index || pos).count, materialIndex: 0 }];
      for (const gr of groups) {
        const m = mats[gr.materialIndex || 0]; if (!m || !m.isMeshStandardMaterial || done.has(m)) continue; done.add(m);
        let isEye = false;
        if (eyes.length) {   // a small part sitting right on an eye = eyeball / iris / cornea
          const box = new THREE.Box3(), idx = g.index, step = Math.max(1, Math.floor(gr.count / 400));
          for (let i = gr.start; i < gr.start + gr.count; i += step) { v.fromBufferAttribute(pos, idx ? idx.getX(i) : i).applyMatrix4(o.matrixWorld); box.expandByPoint(v); }
          const c = box.getCenter(new THREE.Vector3()), r = box.getSize(new THREE.Vector3()).length() / 2;
          isEye = r < 0.06 && eyes.some(e => e.distanceTo(c) < 0.045);
        }
        const lum = luminanceOf(m);
        if (isEye) { m.roughness = 0.04; m.envMapIntensity = 1.5; }
        else if (lum < 0.05) { m.roughness = Math.min(Math.max(m.roughness, 0.38), 0.48); m.envMapIntensity = 1.15; }   // dark hair: silky highlights
        else { m.roughness = Math.max(m.roughness, 0.5); softSkin(m); }
      }
    });
  }

  // Real motion-capture clips (converted from Mixamo to standard humanoid bones), retargeted to this model.
  async loadAnims(urls) {
    if (!this.vrm) return;
    const vrm = this.vrm, h = vrm.humanoid, v0 = this.S === -1;
    const hipsH = Math.abs(this.hipsRest.y + 0) || 1;
    this.mixer = new THREE.AnimationMixer(vrm.scene);
    this.mixer.addEventListener('loop', e => this._onLoop(e));
    this.mixer.addEventListener('finished', e => this._onFinished(e));
    this.energy = this.energy ?? 1; this.quietSince = performance.now();
    this.clips = {};
    for (const url of urls) {
      try {
        const d = await (await fetch(url)).json();
        const tracks = [];
        for (const tr of d.tracks) {
          const node = h.getNormalizedBoneNode(tr.b); if (!node) continue;
          if (tr.p === 'q') tracks.push(new THREE.QuaternionKeyframeTrack(node.name + '.quaternion', tr.t, tr.v.map((x, i) => v0 && i % 2 === 0 ? -x : x)));
          else tracks.push(new THREE.VectorKeyframeTrack(node.name + '.position', tr.t, tr.v.map((x, i) => (v0 && i % 3 !== 1 ? -x : x) * this.hipsWorldH)));
        }
        // Shoulders: Mixamo clips carry a constant clavicle slump (~13° down and forward) that comes from Mixamo's own skeleton,
        // not the motion. On our models it narrows the shoulders and bulges the trapezius. Remove most of that constant tilt
        // (keep the movement: shrugs, breathing, dance bounces) and counter-rotate the upper arms so the arms move exactly as before.
        for (const side of ['left', 'right']) {
          const sn = h.getNormalizedBoneNode(side + 'Shoulder'), un = h.getNormalizedBoneNode(side + 'UpperArm');
          const st = sn && tracks.find(t => t.name === sn.name + '.quaternion'); if (!st) continue;
          const v = st.values, avg = new THREE.Vector4(), q = new THREE.Quaternion(), ref = new THREE.Quaternion().fromArray(v, 0);
          for (let i = 0; i < v.length; i += 4) { q.fromArray(v, i); if (q.dot(ref) < 0) q.set(-q.x, -q.y, -q.z, -q.w); avg.x += q.x; avg.y += q.y; avg.z += q.z; avg.w += q.w; }
          const D = new THREE.Quaternion(avg.x, avg.y, avg.z, avg.w).normalize(), R = new THREE.Quaternion().slerp(D, 0.85), Ri = R.clone().invert();
          for (let i = 0; i < v.length; i += 4) q.fromArray(v, i).multiply(Ri).toArray(v, i);
          const ut = un && tracks.find(t => t.name === un.name + '.quaternion');
          if (ut) { const u = ut.values; for (let i = 0; i < u.length; i += 4) q.fromArray(u, i).premultiply(R).toArray(u, i); }
        }
        this.clips[d.name] = new THREE.AnimationClip(d.name, d.duration, tracks);
        this.clips[d.name].userData = { pose: !!d.pose, once: !!d.once };
      } catch (e) { console.warn('anim failed', url, e); }
    }
    this.idles = (IDLE_SETS[this.bodyStyle || 'feminine'] || []).filter(n => this.clips[n]);
    if (!this.idles.length) this.idles = Object.keys(this.clips).slice(0, 1);
    this.idleClip = this.idles[0];
    this.updateBaseIdle();
    if (this.idleClip) this.play(this.idleClip, 0);
  }
  // ---- Motion matching (Clavet/Büttner, Ubisoft): when switching to a clip, don't start it at frame 0.
  // Search the clip for the moment whose pose and movement are closest to what her body is doing right now, and start there.
  // The normal crossfade then only has a tiny gap to cover, so limbs don't swing across or snap. ?nomm turns it off.
  _mmDb(clip) {
    if (clip.userData.mm) return clip.userData.mm;
    const fps = 30, n = Math.max(1, Math.floor(clip.duration * fps) + 1), bones = [];
    for (const [b, w] of MM_BONES) {
      const node = this.bones[b]; const tr = node && clip.tracks.find(t => t.name === node.name + '.quaternion');
      if (tr) bones.push({ b, w, it: tr.createInterpolant() });
    }
    const frames = [];
    for (let i = 0; i < n; i++) { const t = Math.min(clip.duration, i / fps), f = new Float32Array(bones.length * 4); bones.forEach((x, j) => f.set(x.it.evaluate(t), j * 4)); frames.push(f); }
    return (clip.userData.mm = { fps, n, bones: bones.map(x => [x.b, x.w]), frames });
  }
  _mmDist(db, f, pose) {
    let c = 0;
    db.bones.forEach(([b, w], j) => { const q = pose[b]; if (!q) return; const d = Math.abs(f[j*4]*q.x + f[j*4+1]*q.y + f[j*4+2]*q.z + f[j*4+3]*q.w); c += w * (1 - Math.min(1, d)); });
    return c;
  }
  // Best start time in [from, to] of clip; null when matching is off or there's no pose to match yet.
  mmStart(clip, from = 0, to = clip.duration, loop = false) {
    if (!this.mmOn || !this.cleanQ || !this.cleanQ.hips) return null;
    const db = this._mmDb(clip), H = this.mmHist, age = H ? Math.min(0.4, performance.now() / 1000 - H.at) : 0;
    let best = null, bc = Infinity;
    const i0 = Math.max(0, Math.floor(from * db.fps)), i1 = Math.min(db.n - 1, Math.ceil(to * db.fps));
    for (let i = i0; i <= i1; i++) {
      let c = this._mmDist(db, db.frames[i], this.cleanQ);
      if (H && age > 0.05) {   // movement: where she was a moment ago must match where the clip was a moment before
        let k = i - Math.round(age * db.fps); if (k < 0) k = loop ? ((k % db.n) + db.n) % db.n : 0;
        c += 0.6 * this._mmDist(db, db.frames[k], H.pose);
      }
      if (c < bc) { bc = c; best = i / db.fps; }
    }
    return best;
  }
  // Where a dance should end: recordings often stop mid-move (halfway through a spin), and blending out of that snaps.
  // Search the last part of the clip for a calm moment whose pose is closest to her standing idle, and end there.
  _exitTime(clip) {
    if (clip.userData.exitT != null) return clip.userData.exitT;
    const dur = clip.duration, idle = this.clips?.[this.idleClip];
    if (!idle || dur < 3) return (clip.userData.exitT = dur);
    const D = this._mmDb(clip), I = this._mmDb(idle);
    const pose = f => { const o = {}; D.bones.forEach(([b], j) => { o[b] = { x: f[j * 4], y: f[j * 4 + 1], z: f[j * 4 + 2], w: f[j * 4 + 3] }; }); return o; };
    const i0 = Math.max(1, Math.floor(Math.max(dur * 0.6, dur - 6) * D.fps)), i1 = D.n - 1;
    let best = dur, bc = Infinity;
    for (let i = i0; i <= i1; i++) {
      const p = pose(D.frames[i]), q = pose(D.frames[i - 1]);
      let near = Infinity; for (let j = 0; j < I.n; j += 2) near = Math.min(near, this._mmDist(I, I.frames[j], p));
      const speed = this._mmDist(D, D.frames[i], q) * D.fps;   // how fast she's moving here
      const c = near + 0.35 * speed + 0.25 * (i1 - i) / D.fps / 6;   // calm, close to standing, and not too early
      if (c < bc) { bc = c; best = i / D.fps; }
    }
    return (clip.userData.exitT = best);
  }
  play(name, fade = 0.6, fromStart = false) {
    const clip = this.clips?.[name]; if (!clip || !this.mixer) return;
    const next = this.mixer.clipAction(clip);
    if (this.action === next && next.isRunning()) return;
    next.reset().setLoop(THREE.LoopRepeat, Infinity); next.clampWhenFinished = false;
    next.setEffectiveTimeScale(1).setEffectiveWeight(1);
    const from = this.action;
    if (from && from !== next) next.crossFadeFrom(from, fade, false); else next.fadeIn(fade);
    if (from && from !== next && !fromStart) { const t = this.mmStart(clip, 0, clip.duration, true); if (t != null) next.time = t; }   // everyday clips: start at the closest pose
    next.play();
    this.action = next; this.animActive = true; this.since = 0; this.onceDone = null;
  }
  // Play a clip one time, then call done() (used for idle moments, transitions and gestures).
  playOnce(name, fade, done) {
    const clip = this.clips?.[name]; if (!clip || !this.mixer) { done && done(); return false; }
    const next = this.mixer.clipAction(clip);
    next.reset().setLoop(THREE.LoopOnce, 1); next.clampWhenFinished = true;
    next.setEffectiveTimeScale(1).setEffectiveWeight(1);
    if (this.action && this.action !== next) next.crossFadeFrom(this.action, fade, false); else next.fadeIn(fade);
    next.play();
    this.action = next; this.animActive = true; this.since = 0; this.onceDone = done || null;
    return true;
  }
  playSequence(names, fade, done) {
    const [first, ...rest] = names;
    if (!first) { done && done(); return; }
    this.playOnce(first, fade, () => this.playSequence(rest, 0.15, done));
  }
  _onFinished(e) {
    if (e.action !== this.action || !this.onceDone) return;
    const cb = this.onceDone; this.onceDone = null; cb();
  }
  // ---- Talking body language: a clip per sentence, started at a random point, kept going while the feeling stays the same.
  talk(clip) {
    if (this.performing || !this.mixer || !this.clips?.[clip]) return false;
    if (this.talkClip && this.action?.isRunning()) return true;   // a gesture is still playing: let it finish, never restart it
    const d = this.clips[clip].duration;
    const ok = this.playOnce(clip, 0.45, () => {
      const prev = this.talkClip; this.talkClip = null;
      if (this.performing) return;
      const alt = this.talkTarget && this.pickAltTalk ? this.pickAltTalk(prev) : null;
      if (alt && alt !== prev) this.talk(alt); else this.backToIdle(0.6);
    });
    if (!ok) return false;
    const mt = this.mmStart(this.clips[clip], 0, d > 8 ? d - 5 : Math.min(1, d * 0.3));
    this.action.time = mt != null ? mt : d > 8 ? Math.random() * (d - 5) : 0;   // long clips: start somewhere in the middle; it still only plays to the end once
    this.action.setEffectiveTimeScale(0.94 + Math.random() * 0.12);
    this.talkClip = clip;
    return true;
  }
  endTalk() {
    this.nextTalk = null;
    if (!this.talkClip) return;
    this.talkClip = null;
    if (this.performing) return;
    const mood = EMO_CLIPS[this.emotion] && this.clips?.[EMO_CLIPS[this.emotion]];
    if (mood) this.playOnce(EMO_CLIPS[this.emotion], 0.8, () => this.backToIdle(0.9));
    else if (this.clips?.idle_shift_weight && Math.random() < 0.4) { this.momentPlaying = 'idle_shift_weight'; this.playOnce('idle_shift_weight', 0.6, () => this.backToIdle(0.8)); }
    else this.backToIdle(0.8 + Math.random() * 0.4);
  }

  // Energy: dancing and push-ups tire her out; it comes back slowly while she rests.
  get tired() { return this.energy < 0.35; }
  // Getting tired shows once (the tired wobble plays one time after the move), then she's back to her normal idle.
  spend(x) { const was = this.tired; this.energy = Math.max(0, this.energy - x); if (!was && this.tired) this.showTired = true; }
  updateBaseIdle() { this.idleClip = this.idles?.[0]; }
  activity() { this.quietSince = performance.now(); if (this.momentPlaying === 'idle_dozing_off') this.backToIdle(0.4); }
  get quiet() { return (performance.now() - (this.quietSince || performance.now())) / 1000; }
  get isOnIdle() { const c = this.action?.getClip().name; return c === this.idleClip || this.idles?.includes(c); }
  backToIdle(fade = 0.8) {
    this.momentPlaying = null; this.play(this.idleClip, fade);
    // pick up the idle at a random point and a slightly different speed, so returns never look identical
    const act = this.action, d = act?.getClip().duration || 0;
    if (act && d) { if (!this.mmOn || act.time === 0) act.time = Math.random() * d; act.setEffectiveTimeScale(0.94 + Math.random() * 0.1); }
    this.planNextMoment();
  }
  planNextMoment(min = 4, max = 10) { this.nextMomentAt = performance.now() / 1000 + min + Math.random() * (max - min); }
  // What she's doing right now, for the status label.
  get activityLabel() {
    const c = this.momentPlaying || this.performing;
    const L = { idle_bored_nails: 'bored', idle_swat_fly: 'annoyed by a fly', idle_dozing_off: 'dozing off', idle_yawn: 'yawning', idle_tired_wobbly: 'exhausted', idle_shift_weight: null,
      praying: 'praying', gesture_blow_kiss: 'blowing a kiss', 'pushup_down+pushup_up': 'doing a push-up', pushup: 'doing a push-up' };
    if (c && c in L) return L[c];
    if (this.performing) return 'dancing';
    return null;
  }
  // Called every time the standard idle completes a loop: maybe slip in a little moment.
  _idleTick() {
    if (this.performing || this.talking > 0.05 || !this.isOnIdle) return;  // only while she's just standing there
    const q = this.quiet, now = performance.now() / 1000, h = new Date().getHours(), night = h >= 22 || h < 6;
    this.cool = this.cool || {};
    const options = IDLE_MOMENTS.filter(m => q >= m.when && (now - (this.cool[m.clip || m.seq[0]] || -1e9)) > m.cd && (m.clip ? this.clips[m.clip] : m.seq.every(s => this.clips[s])) && (m.clip || m.seq[0]) !== this.lastMoment);
    for (const m of options.sort(() => Math.random() - 0.5)) {
      const sleepy = (m.tired && this.energy < 0.5 ? m.tired : 1) * (m.afterYawn && now - (this.cool.idle_yawn || -1e9) < 90 ? m.afterYawn : 1);
      if (Math.random() > m.p * (night && m.night ? m.night : 1) * sleepy) continue;
      const key = m.clip || m.seq[0]; this.cool[key] = now; this.lastMoment = key; this.momentPlaying = key;
      if (m.clip) { this.playOnce(m.clip, 0.5 + Math.random() * 0.5, () => this.backToIdle(0.6 + Math.random() * 0.6)); this.action.setEffectiveTimeScale(0.92 + Math.random() * 0.16); }
      else { this.performing = 'pushup'; this.setFraming('full'); this.spend(0.15); this.playSequence(m.seq, 0.6, () => this.stopPerform()); }
      try { this.onMoment && this.onMoment(m.clip || 'pushup', (m.clip ? this.clips[m.clip].duration : 4)); } catch { }   // lets the app turn it into a conversation starter
      return;
    }
  }

  report() {
    const want = ['happy', 'angry', 'sad', 'surprised', 'relaxed', 'blink', ...VOWELS];
    return Object.fromEntries(want.map(n => [n, this.has(n)]));
  }

  resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.fitBackdrop && this.fitBackdrop();
    this.frame();
  }

  frame() {
    if (!this.vrm) return;
    const hy = this.headY;
    const close = this.framing === 'face';
    const portrait = this.camera.aspect < 0.8;
    const full = this.framing === 'full';
    const view = close ? 0.5 : full ? (portrait ? 2.3 : 1.9) : portrait ? 1.3 : 1.15;
    const cy = close ? hy - 0.02 : full ? hy * 0.52 : hy - view * 0.2;
    const dist = view / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
    // Full body: camera sits at chest height looking slightly down (never up at her).
    this.camTarget = { pos: new THREE.Vector3(0, full ? hy * 0.95 : cy + 0.03, dist), look: new THREE.Vector3(0, cy, 0) };
    if (!this.camInit) { this.camera.position.copy(this.camTarget.pos); this.camBase = this.camTarget.pos.clone(); this.camLook = this.camTarget.look.clone(); this.camInit = true; }
  }

  // Card portrait: straight-on head-and-shoulders, eyes on the camera, on a soft glow in her own colour.
  // A posed hero shot for the profile: she strikes a pose (peace sign, head tilt...) with a big smile, transparent
  // background, framed from the top of her head to her waist. Bones are restored right after the one frame.
  posedShot(pose, w = 720, h = 900, face = { happy: 0.7 }, color = '#ffffff') {
    if (!this.vrm || !this.texOK) return null;
    const H = this.vrm.humanoid, saved = [], D = THREE.MathUtils.degToRad;
    const all = ['hips','spine','chest','upperChest','neck','head','leftShoulder','rightShoulder','leftUpperArm','rightUpperArm','leftLowerArm','rightLowerArm','leftHand','rightHand',
      ...['Thumb','Index','Middle','Ring','Little'].flatMap(f => ['Proximal','Intermediate','Distal','Metacarpal'].flatMap(s => ['left' + f + s, 'right' + f + s]))];
    for (const n of all) { const b = H.getNormalizedBoneNode(n); if (b) saved.push([b, b.quaternion.clone()]); }
    for (const [b] of saved) b.quaternion.identity();   // start from her rest pose, then shape it
    const v0 = this.vrm.meta?.metaVersion === '0' ? 1 : -1;   // poses are written for VRM 0.x (turned 180°); VRM 1 models get the axes mirrored
    for (const [n, e] of Object.entries(pose)) { const b = H.getNormalizedBoneNode(n); if (b) b.quaternion.setFromEuler(new THREE.Euler(D(e[0] * v0), D(e[1]), D(e[2] * v0), 'XYZ')); }
    const em = this.vrm.expressionManager, names = em ? em.expressions.map(x => x.expressionName) : [], vals = names.map(n => em.getValue(n));
    if (em) { names.forEach(n => em.setValue(n, 0)); for (const [k, v] of Object.entries(face)) if (names.includes(k)) em.setValue(k, v); }
    this.vrm.humanoid.update(); this.vrm.scene.updateMatrixWorld(true);
    const head = this.bones.head.getWorldPosition(new THREE.Vector3()), hips = (H.getNormalizedBoneNode('hips') || this.bones.head).getWorldPosition(new THREE.Vector3());
    const k = (head.y - hips.y) / 0.62, cam = new THREE.PerspectiveCamera(22, w / h, 0.1, 30), top = head.y + 0.3 * k, bottom = hips.y - 0.02 * k;
    const tall = top - bottom, dist = tall / (2 * Math.tan(D(11))), look = new THREE.Vector3(head.x, (top + bottom) / 2, head.z);
    cam.position.set(look.x, look.y + 0.05, look.z + dist); cam.lookAt(look);
    const gz = this.gaze.position.clone(); this.gaze.position.copy(cam.position); this.gaze.updateMatrixWorld(); this.vrm.update(0);
    // Photo-mode studio: a soft warm key from the front, a gentle fill, and two rim lights in her colour behind her
    // so her silhouette lights up against the background. Rendered at double size, then scaled down for crisp edges.
    const pc = new THREE.Color(color), studio = new THREE.Group();
    const toon = !this.realistic, key = new THREE.DirectionalLight(0xfff4ea, toon ? 0.9 : 2.2); key.position.set(cam.position.x + 0.7, cam.position.y + 0.5, cam.position.z);
    const fill = new THREE.DirectionalLight(0xe8eeff, toon ? 0.35 : 0.9); fill.position.set(cam.position.x - 1.2, cam.position.y - 0.2, cam.position.z * 0.8);
    const rimL = new THREE.DirectionalLight(pc, toon ? 0.5 : 1.8); rimL.position.set(look.x - 1.8, look.y - 0.1, look.z - 0.9);
    const rimR = new THREE.DirectionalLight(pc.clone().lerp(new THREE.Color('#ffffff'), 0.5), toon ? 0.4 : 1.4); rimR.position.set(look.x + 1.8, look.y - 0.2, look.z - 0.9);
    for (const L of [key, fill, rimL, rimR]) { L.target.position.copy(look); studio.add(L, L.target); }
    const dim = [[this.key, this.key.intensity], [this.rim, this.rim.intensity], [this.amb, this.amb.intensity], [this.hemi, this.hemi.intensity]];
    this.key.intensity *= 0.25; this.rim.intensity *= 0.3; this.amb.intensity = toon ? 0.3 : 0.42; this.hemi.intensity *= 0.5;
    this.scene.add(studio);
    const r = this.renderer, SS = 2, W2 = w * SS, H2 = h * SS, rt = new THREE.WebGLRenderTarget(W2, H2, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
    const fl = this.floor.visible; this.floor.visible = false; if (this.contact) this.contact.visible = false; if (this.bd) this.bd.meshes.forEach(m => m.visible = false);
    const exp = r.toneMappingExposure; r.toneMappingExposure = exp * (toon ? 1 : 1.08);
    r.setRenderTarget(rt); r.setClearColor(0x000000, 0); r.clear(); r.render(this.scene, cam); r.setRenderTarget(null);
    r.toneMappingExposure = exp; this.scene.remove(studio); for (const [L, v] of dim) L.intensity = v;
    this.floor.visible = fl; if (this.contact) this.contact.visible = true; if (this.bd) this.bd.meshes.forEach(m => m.visible = true);
    const px = new Uint8Array(W2 * H2 * 4); r.readRenderTargetPixels(rt, 0, 0, W2, H2, px); rt.dispose();
    for (const [b, q] of saved) b.quaternion.copy(q);
    this.gaze.position.copy(gz); if (em) { names.forEach((n, i) => em.setValue(n, vals[i])); }
    this.vrm.update(0);
    const big = document.createElement('canvas'); big.width = W2; big.height = H2; const img = new ImageData(W2, H2);
    for (let y = 0; y < H2; y++) img.data.set(px.subarray((H2 - 1 - y) * W2 * 4, (H2 - y) * W2 * 4), y * W2 * 4);
    big.getContext('2d').putImageData(img, 0, 0);
    // finishing: a soft halo of her colour around her silhouette, a touch of bloom, a little extra contrast and colour
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    const halo = document.createElement('canvas'); halo.width = w; halo.height = h; const hg = halo.getContext('2d');
    hg.drawImage(big, 0, 0, w, h); hg.globalCompositeOperation = 'source-in'; hg.fillStyle = '#' + pc.getHexString(); hg.fillRect(0, 0, w, h);
    g.filter = `blur(${Math.round(w / 28)}px)`; g.globalAlpha = 0.55; g.drawImage(halo, 0, 0); g.globalAlpha = 1; g.filter = 'none';
    const sharp = document.createElement('canvas'); sharp.width = w; sharp.height = h; const sg = sharp.getContext('2d'); sg.imageSmoothingQuality = 'high'; sg.drawImage(big, 0, 0, w, h);
    { const d = sg.getImageData(0, 0, w, h), p = d.data, o = new Uint8ClampedArray(p), A = 0.55, W4 = w * 4;   // unsharp mask: crisper detail
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = (y * w + x) * 4; if (o[i + 3] < 8) continue;
        for (let c = 0; c < 3; c++) { const v = o[i + c], bl = (o[i + c - 4] + o[i + c + 4] + o[i + c - W4] + o[i + c + W4]) / 4; p[i + c] = v + (v - bl) * A; } }
      sg.putImageData(d, 0, 0); }
    g.filter = 'contrast(1.06) saturate(1.1)'; g.drawImage(sharp, 0, 0); g.filter = 'none';
    g.globalCompositeOperation = 'screen'; g.globalAlpha = this.realistic ? 0.18 : 0.07; g.filter = `blur(${Math.round(w / 90)}px) brightness(1.1)`; g.drawImage(big, 0, 0, w, h);
    g.filter = 'none'; g.globalAlpha = 1;
    // soft edges on every side: her glow fades out inside the picture instead of being sliced off at its border
    g.globalCompositeOperation = 'destination-in';
    for (const [x0, y0, x1, y1] of [[0, 0, w * 0.14, 0], [w, 0, w * 0.86, 0], [0, 0, 0, h * 0.1], [0, h, 0, h * 0.9]]) {
      const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
    g.globalCompositeOperation = 'source-over';
    return c.toDataURL('image/webp', 0.92);
  }
  snapshot(w = 300, h = 400, color = null, smile = false) {
    if (!this.texOK) return null;   // never save a picture of her half-loaded
    if (!this.vrm) return null;
    const r = this.renderer, W = w * 2, H = h * 2;
    const head = this.bones.head.getWorldPosition(new THREE.Vector3());
    const cam = new THREE.PerspectiveCamera(20, w / h, 0.1, 30);
    // framed on her head (not the bounding box, which stray meshes can stretch): face centre sits 36% from the top
    const feet = new THREE.Box3().setFromObject(this.vrm.scene).min.y, k = Math.max(0.6, Math.min(1.4, (head.y - feet) / 1.42));
    const faceY = head.y + 0.085 * k, tall = 0.66 * k, dist = tall / (2 * Math.tan(THREE.MathUtils.degToRad(10)));
    const look = new THREE.Vector3(head.x, faceY - 0.14 * tall, head.z);
    cam.position.set(look.x, faceY, look.z + dist); cam.lookAt(look);
    // a soft smile and eyes to the lens, for this one frame only
    const em = this.vrm.expressionManager, names = em ? em.expressions.map(e => e.expressionName) : [], saved = names.map(n => em.getValue(n));
    if (em && smile) { names.forEach(n => em.setValue(n, 0)); em.setValue('happy', 0.2); if (names.includes('relaxed')) em.setValue('relaxed', 0.45); }
    const gz = this.gaze.position.clone(); this.gaze.position.copy(cam.position); this.gaze.updateMatrixWorld(); this.vrm.update(0);
    const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace; const floor = this.floor.visible; this.floor.visible = false; if (this.contact) this.contact.visible = false; if (this.bd) this.bd.meshes.forEach(m => m.visible = false);
    r.setRenderTarget(rt); r.setClearColor(0x000000, 0); r.clear(); r.render(this.scene, cam); r.setRenderTarget(null); this.floor.visible = floor; if (this.contact) this.contact.visible = true; if (this.bd) this.bd.meshes.forEach(m => m.visible = true);
    this.gaze.position.copy(gz); if (em && smile) { names.forEach((n, i) => em.setValue(n, saved[i])); em.update(); }
    const px = new Uint8Array(W * H * 4); r.readRenderTargetPixels(rt, 0, 0, W, H, px); rt.dispose();
    const big = document.createElement('canvas'); big.width = W; big.height = H;
    const img = new ImageData(W, H); for (let y = 0; y < H; y++) img.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
    big.getContext('2d').putImageData(img, 0, 0);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    if (color) {
    // backdrop: deep tint of her colour, a soft glow behind her head, a gentle vignette
    const col = new THREE.Color(color), hex = (k, m) => { const x = col.clone().lerp(new THREE.Color(m), k); return '#' + x.getHexString(); };
    const bg = g.createLinearGradient(0, 0, w * .4, h); bg.addColorStop(0, hex(.12, '#ffffff')); bg.addColorStop(.55, color); bg.addColorStop(1, hex(.45, '#120a1a'));
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const glow = g.createRadialGradient(w / 2, h * .34, 0, w / 2, h * .34, w * .6);
    glow.addColorStop(0, 'rgba(255,255,255,.38)'); glow.addColorStop(.5, 'rgba(255,255,255,.08)'); glow.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = glow; g.fillRect(0, 0, w, h);
    }
    g.drawImage(big, 0, 0, w, h);
    if (color) { const vig = g.createRadialGradient(w / 2, h * .42, w * .45, w / 2, h * .42, w * .95); vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(0,0,0,.22)');
    g.fillStyle = vig; g.fillRect(0, 0, w, h); }
    const url = c.toDataURL('image/webp', 0.88);
    return url.startsWith('data:image/webp') ? url : c.toDataURL(color ? 'image/jpeg' : 'image/png', 0.9);
  }

  // Your background picture as a big curved wall around her (a cylinder, 12 m away). At rest it fills the screen exactly
  // like a flat background; when the camera swings, it sweeps past like a real faraway place. Beyond the picture's edges
  // it continues as a mirror image, so there is never a gap. A blurred copy fades in when you zoom in on her (portrait look).
  // kind: 'image' | 'gif' | 'video'. GIFs and videos keep playing on the wall behind her (a GIF also gets a still floor).
  async setBackdrop(url, kind = 'image') {
    if (url && url === this.bdUrl && this.bd) return;   // same picture: leave it (no replay of its entrance)
    this.bdUrl = url; this.bdAnim = (this.bdAnim || 0) + 1; const run = this.bdAnim;
    if (this.bdVideo) { this.bdVideo.pause(); this.bdVideo.removeAttribute('src'); this.bdVideo.load(); this.bdVideo = null; }
    if (this.bd) {   // the old picture dims away first (the lights go down) and is freed before the new one loads (phone memory)
      this.dropOld(); this.bdOld = { bd: this.bd, t: performance.now() }; this.bd = null;
      await new Promise(r => setTimeout(r, 470)); this.dropOld();
      if (run !== this.bdAnim) return;
    }
    if (!url) return;
    const mk = (src, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(src, 0, 0, w, h); const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t; };
    const live = t => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
    let sharp, soft, ia, groundSrc = null;
    if (kind === 'video') {
      const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.autoplay = true; v.src = url;
      const ok = await new Promise(r => { v.onloadeddata = () => r(true); v.onerror = () => r(false); setTimeout(() => r(v.readyState >= 2), 8000); });
      if (!ok || run !== this.bdAnim) return;
      v.play().catch(() => { const go = () => { v.play().catch(() => { }); removeEventListener('pointerdown', go); }; addEventListener('pointerdown', go); });
      this.bdVideo = v; ia = v.videoWidth / v.videoHeight;
      { const st = document.createElement('canvas'); st.width = v.videoWidth; st.height = v.videoHeight; st.getContext('2d').drawImage(v, 0, 0); st.naturalWidth = st.width; st.naturalHeight = st.height; groundSrc = st; }   // videos get a still floor too
      sharp = live(new THREE.VideoTexture(v)); soft = mk(softCopy(v, 384, ia), 384, Math.round(384 / ia));
    } else if (kind === 'gif') {
      const frames = await fetch(url).then(r => r.arrayBuffer()).then(b => { const g = parseGIF(b); return { g, f: decompressFrames(g, true) }; }).catch(() => null);
      if (!frames || !frames.f.length || run !== this.bdAnim) return;
      const W = frames.g.lsd.width, H = frames.g.lsd.height, comp = document.createElement('canvas'); comp.width = W; comp.height = H;
      const cg = comp.getContext('2d'), patch = document.createElement('canvas'), pg = patch.getContext('2d');
      let i = 0, prev = null;
      const draw = () => {
        if (prev && prev.disposalType === 2) cg.clearRect(prev.dims.left, prev.dims.top, prev.dims.width, prev.dims.height);
        const fr = frames.f[i], d = fr.dims; patch.width = d.width; patch.height = d.height;
        pg.putImageData(new ImageData(fr.patch, d.width, d.height), 0, 0); cg.drawImage(patch, d.left, d.top); prev = fr;
      };
      draw(); ia = W / H;
      // the floor (and the sky above) come from a still copy of the first frame: the picture moves, the ground stays put
      const still = document.createElement('canvas'); still.width = W; still.height = H; still.getContext('2d').drawImage(comp, 0, 0);
      still.naturalWidth = W; still.naturalHeight = H; groundSrc = still;
      sharp = live(new THREE.CanvasTexture(comp)); soft = mk(softCopy(comp, 384, ia), 384, Math.round(384 / ia));
      if (frames.f.length > 1) {
        const step = () => { if (run !== this.bdAnim) return; i = (i + 1) % frames.f.length; if (!i) { cg.clearRect(0, 0, W, H); prev = null; } draw(); sharp.needsUpdate = true; setTimeout(step, Math.max(20, frames.f[i].delay || 100)); };
        setTimeout(step, Math.max(20, frames.f[0].delay || 100));
      }
    } else {
      const img = await new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = url; }).catch(() => null);
      if (!img || this.bdUrl !== url) return;
      ia = img.naturalWidth / img.naturalHeight; const maxW = 2048, sw = Math.min(maxW, img.naturalWidth), sh = Math.round(sw / ia);
      sharp = mk(img, sw, sh); soft = mk(softCopy(img, 384, ia), 384, Math.round(384 / ia));   // a properly blurred copy (done once)
      groundSrc = img;
    }
    // a 2:1 panorama (360°) goes on a sphere around her: ground below, sky above, no mirroring
    const pano = ia > 1.85 && ia < 2.15;
    const R = pano ? 24 : 12, geo = () => pano ? new THREE.SphereGeometry(R, 72, 36) : new THREE.CylinderGeometry(R, R, 1, 96, 1, true);
    if (pano) for (const t of [sharp, soft]) { t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(-1, 1); t.offset.set(1, 0); }
    const wall = new THREE.Mesh(geo(), new THREE.MeshBasicMaterial({ map: sharp, side: THREE.BackSide, toneMapped: false, depthWrite: false, fog: false }));
    const blur = new THREE.Mesh(geo(), new THREE.MeshBasicMaterial({ map: soft, side: THREE.BackSide, toneMapped: false, depthWrite: false, transparent: true, opacity: 0, fog: false }));
    blur.scale.setScalar(0.995); wall.renderOrder = -3; blur.renderOrder = -2;
    // A floor under her made from the picture's own ground: the bottom strip of the photo, softened, repeated outward
    // and fading into the wall, so zooming in or looking down shows ground, never the picture flipping back up.
    let floor = null, cap = null;
    if (!pano && groundSrc && this.livingSet !== false) {   // the Living set (switchable in Settings)
      const gw = 512, gh = 256, gc = document.createElement('canvas'); gc.width = gw; gc.height = gh; const g = gc.getContext('2d');
      const iw = groundSrc.naturalWidth, ih = groundSrc.naturalHeight, strip = ih * 0.16;
      g.drawImage(groundSrc, iw * 0.15, ih - strip, iw * 0.7, strip * 0.92, 0, 0, gw, gh);   // the ground, minus the very edges
      const sm = document.createElement('canvas'); sm.width = 128; sm.height = 64; sm.getContext('2d').drawImage(gc, 0, 0, 128, 64);
      g.globalAlpha = 0.55; g.drawImage(sm, 0, 0, gw, gh); g.globalAlpha = 1;               // soften: small repeating details disappear
      const tex = new THREE.CanvasTexture(gc); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.MirroredRepeatWrapping; tex.repeat.set(10, 10); tex.anisotropy = 8;
      const ac = document.createElement('canvas'); ac.width = ac.height = 128; const a = ac.getContext('2d'), rg = a.createRadialGradient(64, 64, 10, 64, 64, 64);
      rg.addColorStop(0, '#fff'); rg.addColorStop(0.45, '#fff'); rg.addColorStop(0.9, '#000'); a.fillStyle = rg; a.fillRect(0, 0, 128, 128);
      floor = new THREE.Mesh(new THREE.PlaneGeometry(2 * R * 0.95, 2 * R * 0.95), new THREE.MeshBasicMaterial({ map: tex, alphaMap: new THREE.CanvasTexture(ac), transparent: true, depthWrite: false, toneMapped: false, fog: false }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = 0; floor.renderOrder = -1.5;
      // Above the picture the sky goes on: a mirrored, softened copy of the photo's own top (stars, clouds, ceiling),
      // laid exactly over the edge so there is no seam, getting softer and darker towards the zenith.
      const O = 0.22, M = 0.5, T = 3.2;                           // overlap below the edge, mirrored part, cap height (all × picture height)
      const CW = 1024, CH = 2048, px = CH / T, Op = Math.round(O * px), Mp = Math.round(M * px);
      const sc = document.createElement('canvas'); sc.width = CW; sc.height = CH; const sg = sc.getContext('2d');
      const part = (y0, y1, flip, scale) => {                       // image rows y0..y1 (fractions), softened by drawing small and scaling up
        const t = document.createElement('canvas'); t.width = Math.max(8, Math.round(CW * scale)); t.height = Math.max(4, Math.round((y1 - y0) * px * scale));
        const tg = t.getContext('2d'); if (flip) { tg.translate(0, t.height); tg.scale(1, -1); }
        tg.drawImage(groundSrc, 0, y0 * ih, iw, (y1 - y0) * ih, 0, 0, t.width, t.height); return t; };
      // the sky's own base colour: a darker-than-average pick of the top of the photo, so stars or bright clouds don't lighten it
      const one = document.createElement('canvas'); one.width = 32; one.height = 8; const og = one.getContext('2d'); og.drawImage(groundSrc, 0, 0, iw, ih * 0.15, 0, 0, 32, 8);
      const pd = og.getImageData(0, 0, 32, 8).data, pxs = []; for (let i = 0; i < pd.length; i += 4) pxs.push([pd[i], pd[i + 1], pd[i + 2]]);
      pxs.sort((a, b) => (a[0] * 2 + a[1] * 5 + a[2]) - (b[0] * 2 + b[1] * 5 + b[2])); const [ar, ag, ab] = pxs[Math.floor(pxs.length * 0.35)];
      sg.fillStyle = `rgb(${ar * 0.92 | 0},${ag * 0.92 | 0},${ab * 0.92 | 0})`; sg.fillRect(0, 0, CW, CH);
      // canvas row 0 is the bottom of the cap (flipY off): first the overlap (the picture's own top rows, upside down = exactly what's under it)
      sg.drawImage(part(0, O, true, 1), 0, 0, CW, Op);
      // then the mirror above the edge: crisp at the edge, melting into a soft blur the higher it goes
      sg.drawImage(part(0, M, false, 1), 0, Op, CW, Mp);
      const bl = part(0, M, false, 0.12), bc = document.createElement('canvas'); bc.width = CW; bc.height = Mp; const bcg = bc.getContext('2d');
      bcg.drawImage(bl, 0, 0, CW, Mp); bcg.globalCompositeOperation = 'destination-in';
      const bm = bcg.createLinearGradient(0, 0, 0, Mp); bm.addColorStop(0, 'rgba(0,0,0,0)'); bm.addColorStop(0.8, 'rgba(0,0,0,.6)'); bcg.fillStyle = bm; bcg.fillRect(0, 0, CW, Mp);
      sg.drawImage(bc, 0, Op);
      // average sky colour, then a gentle fade into it (and a touch darker at the very top)
      // the mirror melts completely into the plain sky colour by its top (no edge anywhere)
      const sr = ar * 0.92 | 0, sgc = ag * 0.92 | 0, sb = ab * 0.92 | 0, gr = sg.createLinearGradient(0, Op, 0, Op + Mp);
      gr.addColorStop(0, `rgba(${sr},${sgc},${sb},0)`); gr.addColorStop(0.35, `rgba(${sr},${sgc},${sb},.22)`); gr.addColorStop(0.75, `rgba(${sr},${sgc},${sb},.75)`); gr.addColorStop(1, `rgba(${sr},${sgc},${sb},1)`);
      sg.fillStyle = gr; sg.fillRect(0, Op, CW, Mp);
      const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace; st.wrapS = THREE.MirroredRepeatWrapping; st.wrapT = THREE.ClampToEdgeWrapping; st.flipY = false; st.generateMipmaps = false; st.minFilter = THREE.LinearFilter;
      // fade in over the overlap so the picture and the sky melt into each other
      const am = document.createElement('canvas'); am.width = 4; am.height = 64; const amg = am.getContext('2d'), ag2 = amg.createLinearGradient(0, 0, 0, 64);
      ag2.addColorStop(0, '#000'); ag2.addColorStop(O / T, '#fff'); ag2.addColorStop(1, '#fff'); amg.fillStyle = ag2; amg.fillRect(0, 0, 4, 64);
      const amt = new THREE.CanvasTexture(am); amt.flipY = false; amt.generateMipmaps = false; amt.minFilter = THREE.LinearFilter;
      cap = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 1, 96, 1, true), new THREE.MeshBasicMaterial({ map: st, alphaMap: amt, transparent: true, side: THREE.BackSide, toneMapped: false, depthWrite: false, fog: false }));
      cap.userData.T = T; cap.userData.O = O;
      cap.renderOrder = -2.5;
      for (const t of [sharp, soft]) t.wrapT = THREE.ClampToEdgeWrapping;   // below the picture: its own ground carries on, not the sky
    }
    this.bd = { meshes: [wall, blur, floor, cap].filter(Boolean), wall, blur, floor, cap, ia, R, pano };
    if (pano) for (const m of [wall, blur]) { m.position.set(0, 1.6, 0); m.rotation.y = -Math.PI / 2; }   // horizon at eye height, the picture's middle behind her
    this.scene.add(wall, blur); if (floor) this.scene.add(floor, cap); this.fitBackdrop();
    // it appears softly: out of the dark and out of focus, settling sharp and bright; her light eases over with it
    wall.material.color.setScalar(0); blur.material.color.setScalar(0); floor?.material.color.setScalar(0); cap?.material.color.setScalar(0);
    this.bdIn = { t: performance.now(), from: this.prevLit || this.lightSnap(), to: this.lightSnap() };
  }
  lightSnap() { return { key: this.key.intensity, rim: this.rim.intensity, amb: this.amb.intensity, hemi: this.hemi.intensity, env: this.scene.environmentIntensity, exp: this.renderer.toneMappingExposure,
    kc: this.key.color.clone(), ac: this.amb.color?.clone(), hc: this.hemi.color.clone(), gc: this.hemi.groundColor.clone() }; }
  dropOld() { const o = this.bdOld; if (!o) return; for (const m of o.bd.meshes) { this.scene.remove(m); m.geometry.dispose(); m.material.map?.dispose(); m.material.alphaMap?.dispose(); m.material.dispose(); } this.bdOld = null; }
  // A room lighting up: dark → the lamps warm up to a faint glow → a slow, smooth rise to full light, coming into focus.
  // It waits behind the loading screen, so on app start you see it happen.
  bdIntro() {
    if (this.bdOld) { const k = Math.min(1, (performance.now() - this.bdOld.t) / 450); for (const m of this.bdOld.bd.meshes) m.material.color.setScalar(1 - k); if (k >= 1) this.dropOld(); }
    const I = this.bdIn; if (!I || !this.bd) return 1;
    const ld = document.getElementById('loading'); if (ld && !ld.classList.contains('done')) I.t = Math.max(I.t, performance.now() + 300);
    const t = (performance.now() - I.t) / 1000, sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    const glow = 0.13 * sm(t / 0.4), rise = sm((t - 0.75) / 2.1), e = glow + (1 - glow) * rise;
    this.bd.wall.material.color.setScalar(e); this.bd.blur.material.color.setScalar(Math.min(1, e * 1.1)); this.bd.floor?.material.color.setScalar(e * 0.92); this.bd.cap?.material.color.setScalar(e);
    const a = I.from, b = I.to, L = (x, y) => x + (y - x) * e;
    this.key.intensity = L(a.key, b.key); this.rim.intensity = L(a.rim, b.rim); this.amb.intensity = L(a.amb, b.amb); this.hemi.intensity = L(a.hemi, b.hemi);
    this.scene.environmentIntensity = L(a.env, b.env); this.renderer.toneMappingExposure = L(a.exp, b.exp);
    this.key.color.copy(a.kc).lerp(b.kc, e); if (a.ac && b.ac) this.amb.color.copy(a.ac).lerp(b.ac, e); this.hemi.color.copy(a.hc).lerp(b.hc, e); this.hemi.groundColor.copy(a.gc).lerp(b.gc, e);
    if (t >= 2.9) { this.bdIn = null; return 1; }
    return rise;   // focus follows the main rise
  }
  fitBackdrop() {
    const bd = this.bd; if (!bd || bd.pano) return;
    const camZ = (this.camBase || this.camera.position).z, D = bd.R + Math.max(0.5, camZ), vf = THREE.MathUtils.degToRad(this.camera.fov) / 2;
    const hh = D * Math.tan(vf) * 1.06, hw = hh * this.camera.aspect;   // what the screen shows on the wall (+6% margin)
    let H = 2 * hh, Wd = H * bd.ia; if (Wd < 2 * hw) { Wd = 2 * hw; H = Wd / bd.ia; }   // "cover", like a CSS background
    const f = Math.min(1, (Wd / bd.R) / (Math.PI * 2)), rows = 3;                     // the picture's share of the full circle
    bd.H = H;
    if (bd.cap) { const t = bd.cap.material.map; t.repeat.set(-1 / f, 1); t.offset.set(1 + (0.5 - f / 2) / f, 0); t.needsUpdate = true; bd.cap.scale.y = H * bd.cap.userData.T; }
    for (const m of [bd.wall, bd.blur]) {
      const t = m.material.map; t.repeat.set(-1 / f, rows); t.offset.set(1 + (0.5 - f / 2) / f, -(rows - 1) / 2); t.needsUpdate = true;
      m.scale.y = H * rows; m.position.set(0, (this.camLook ? this.camLook.y : 1.2), 0);
    }
  }
  // Elastic orbit: drag to swing around her (even to her back). The further you pull, the harder it resists (rubber band);
  // let go and she springs back to face you, carrying your flick's speed, with a soft overshoot.
  orbitDrag(dx, dy, dtMs) {
    const o = this.orbit || (this.orbit = { rx: 0, ry: 0, yaw: 0, pitch: 0, vy: 0, vp: 0, drag: false });
    if (!o.drag) { o.drag = true; o.rx = this.yawToRaw(o.yaw); o.ry = this.pitchToRaw(o.pitch); }
    const py = o.yaw, pp = o.pitch;
    o.rx += dx; o.ry += dy;
    o.yaw = 2.9 * Math.tanh(o.rx / 260); o.pitch = 0.42 * Math.tanh(o.ry / 240);
    const dt = Math.max(8, dtMs || 16) / 1000; o.vy = (o.yaw - py) / dt; o.vp = (o.pitch - pp) / dt;
  }
  orbitRelease() { if (this.orbit) this.orbit.drag = false; }
  yawToRaw(y) { return 260 * Math.atanh(Math.max(-0.999, Math.min(0.999, y / 2.9))); }
  pitchToRaw(p) { return 240 * Math.atanh(Math.max(-0.999, Math.min(0.999, p / 0.42))); }
  toggleFraming() { this.framing = { upper: 'full', full: 'face', face: 'upper' }[this.framing] || 'upper'; this.frame(); }
  setFraming(f) { this.framing = f; this.frame(); }
  // Shift the picture so she sits higher (for a panel below her): the view moves, not the page, so nothing uncovers.
  // 0 firm (stiff, damped: follows and stops) · 0.5 as the model was made · 1 soft (looser, rings out in a few bounces)
  setJiggle(v) {   // the classic springs only; the smart engine has its own knob (setSmartSoft)
    for (const { j, s0, d0 } of this.jig || []) {
      if (v <= 0.5) { const t = (0.5 - v) / 0.5; j.settings.stiffness = s0 * (1 + 3 * t); j.settings.dragForce = d0 + (Math.max(d0, 0.75) - d0) * t; }
      else { const t = (v - 0.5) / 0.5; j.settings.stiffness = s0 * (1 - 0.55 * t); j.settings.dragForce = d0 * (1 - 0.75 * t); }
    }
  }
  // Independent, character-specific tuning for detected hair, loose clothing and accessories.
  setMotionPhysics(kind, softness = 0.5, enabled = true) {
    const group = this.motionPhysics?.[kind]; if (!group?.length) return false;
    const v = Math.max(0, Math.min(1, Number(softness) || 0));
    const sb = this.vrm?.springBoneManager;
    for (const item of group) {
      if (item.enabled !== !!enabled) {
        item.enabled = !!enabled;
        if (enabled) { sb?.addJoint(item.j); try { item.j.reset(); } catch { } }
        else { try { item.j.reset(); } catch { } sb?.deleteJoint(item.j); item.j.bone?.updateMatrixWorld?.(true); }
      }
      if (!enabled) continue;
      item.j.settings.stiffness = item.s0 * (1.55 - 0.75 * v);
      item.j.settings.dragForce = Math.max(0.12, Math.min(0.85, item.d0 * (1.25 - 0.45 * v)));
      if (kind === 'clothing') item.j.settings.gravityPower = item.g0 * (0.8 + 0.2 * v);
    }
    return true;
  }
  get motionPhysicsSummary() {
    return Object.fromEntries(Object.entries(this.motionPhysics || {}).map(([kind, items]) =>
      [kind, { count: items.length, enabled: items.some(x => x.enabled) }]));
  }
  // Smart physics on/off, and how exaggerated (0 realistic … 1 extreme). False when this model has no chest/glute bones.
  setSmartJiggle(on, ex = 0) { const s = this.softJig; if (!s?.items.length) return false; s.setExaggerate(ex); s.enable(on); return true; }
  get smartJiggleAvailable() { return !!this.softJig?.items.length; }
  // Chest ('chest') or glutes ('glute') bouncing on or off, in either mode; and which of the two she has
  setJigglePart(kind, on) { this.softJig?.setPart(kind, on); }
  // The springs she came with (classic physics) on or off, separately from the smart physics
  setPlainJiggle(on) { this.softJig?.setPlain(on); }
  setSmartSoft(v) { this.softJig?.setSoft(v); }
  get jiggleKinds() { return this.softJig?.kinds || []; }
  // A short workout so you can see the physics: a hop, a sway and a twist (about 1.6 s)
  shake() { this.shakeAt = performance.now(); }
  nudge() { this.nudgeAt = performance.now(); }
  setLift(v, zoom = 1) { this.liftT = v; this.zoomT = zoom; }
  _liftTick(dt) {
    const t = this.liftT || 0, zt = this.zoomT || 1; if (!this.lift && !t && (this.camera.zoom || 1) === zt) return;
    const k = 1 - Math.exp(-dt * 7);
    this.lift = (this.lift || 0) + (t - (this.lift || 0)) * k; if (Math.abs(this.lift - t) < 1e-4) this.lift = t;
    let z = this.camera.zoom + (zt - this.camera.zoom) * k; if (Math.abs(z - zt) < 1e-4) z = zt; this.camera.zoom = z;   // a little wider, to fit her whole outfit
    const c = this.renderer.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight;
    if (this.lift > 1e-4) this.camera.setViewOffset(w, h, 0, h * this.lift, w, h); else { this.lift = 0; this.camera.clearViewOffset(); }
  }
  // "She grabs the camera": during a move where her hands come up toward you (the kiss), the camera is caught in
  // her hands, rides along with them looking at her face (a wider lens, like a phone held close, tilting with her
  // hands), and floats back out to the normal view when she lets go.
  grabKiss(name) {
    if (!this.perform(name, 1, null, { stay: true })) return false;
    this.grabCam = { name, w: 0, p: null, roll: 0 }; return true;
  }
  // "She kicks the camera": the camera eases in close to her face, her kick connects with it (the lens is your
  // face), and it's knocked away spinning a full turn, then floats back to the normal view.
  kickCamera(name) {
    if (!this.perform(name, 1, null, { stay: true })) return false;
    this.kickCam = { name, a: 0, hit: null, back: 0 }; return true;
  }
  _kickCam(dt, k) {
    const g = this.kickCam, h = this.vrm?.humanoid; if (!h) return;
    const on = this.performing === g.name && this.action?.getClip() === this.clips[g.name], tt = on ? this.action.time : 9;
    const W = n => h.getRawBoneNode(n)?.getWorldPosition(new THREE.Vector3());
    const H = W('head'), F = W('rightFoot'), F2 = W('leftFoot'); if (!H || !F) { this.kickCam = null; return; }
    const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
    // 1. in close, face to face, before the kick
    const near = new THREE.Vector3(0, 1.3, 1.3), lookAt = new THREE.Vector3(H.x * 0.6, Math.max(1.0, H.y - 0.12), 0);   // close, face to face, where her kick lands
    g.a += ((on ? sm(0.05, 0.6, tt) : 0) - g.a) * k(on ? 4 : 2);
    // 2. contact: the kicking foot reaches the lens
    const foot = (F2 && F2.y > F.y) ? F2 : F;
    if (!g.hit && on && (foot.distanceTo(this.camera.position) < 0.5 || tt > 1.0)) {
      const v = g.lastFoot ? foot.clone().sub(g.lastFoot) : new THREE.Vector3(-1, 0, 0);
      g.hit = { t: performance.now(), dir: Math.sign(v.x || -1), from: this.camera.position.clone() };
    }
    g.lastFoot = foot.clone();
    const base = this.camera.position.clone(), baseLook = this.camLook.clone();
    const ea = g.a * g.a * (3 - 2 * g.a);
    let pos = base.clone().lerp(near, ea), look = baseLook.clone().lerp(lookAt, g.a), roll = 0, fov = 28 + 16 * ea;   // a wider lens up close, so her kick fits in
    if (g.hit) {
      const s = (performance.now() - g.hit.t) / 1000, d = g.hit.dir;
      const out = 1 - Math.pow(1 - Math.min(1, s / 0.55), 3);                 // knocked back fast, slowing down
      const spin = 1 - Math.pow(1 - Math.min(1, s / 1.05), 4);                // one full turn, winding down
      const ret = sm(0.95, 2.3, s);                                            // then floats home
      const knocked = near.clone().add(new THREE.Vector3(d * 0.35, -0.06, 0.55).multiplyScalar(out));
      pos = knocked.lerp(base, ret);
      look = lookAt.clone().add(new THREE.Vector3(d * 0.35 * out, -0.1 * out, 0)).lerp(baseLook, ret);
      roll = d * Math.PI * 2 * spin;
      // motion blur: strongest while spinning fast, gone as the spin settles
      const blur = 7 * Math.pow(1 - Math.min(1, s / 1.05), 2) * Math.min(1, s * 30);
      this.renderer.domElement.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : '';
      const shake = Math.exp(-s * 9) * 0.03; pos.x += Math.sin(s * 90) * shake; pos.y += Math.cos(s * 77) * shake;
      fov = 28 + 16 * (1 - ret) + 10 * Math.exp(-s * 5) * Math.min(1, s * 20);   // a punch of lens on impact
      g.a = Math.min(g.a, 1 - ret);
      if (s > 2.4) { this.renderer.domElement.style.filter = ''; this.kickCam = null; this.onStageEnd && this.onStageEnd(); this.camera.fov = 28; this.camera.updateProjectionMatrix(); this.camera.lookAt(this.camLook); return; }
    } else if (!on && g.a < 0.002) { this.kickCam = null; this.onStageEnd && this.onStageEnd(); this.camera.fov = 28; this.camera.updateProjectionMatrix(); return; }
    this.camera.position.copy(pos); this.camera.lookAt(look); if (roll) this.camera.rotateZ(roll);
    this.camera.fov = fov; this.camera.updateProjectionMatrix();
  }
  // "She really kisses you": the camera keeps drifting in toward her face, your eyelids close as you meet (dark
  // closing in from top and bottom), open again, and her face slowly draws back before the view settles home.
  stopStage() {
    this.grabCam = this.closeCam = this.kickCam = null; this.renderer.domElement.style.filter = '';
    this.camera.fov = 28; this.camera.near = 0.1; this.camera.updateProjectionMatrix(); this.onLids && this.onLids(0);
  }
  kissClose(name) {
    if (!this.clips?.[name]) return false;
    // first the camera comes to her from wherever it is (any framing), then she starts the kiss
    this.closeCam = { name, t0: performance.now(), from: this.camera.position.clone(), fromLook: this.camLook.clone(), started: false }; return true;
  }
  _closeCam(dt, k) {
    const g = this.closeCam, h = this.vrm?.humanoid; if (!h) return;
    const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
    const Hd = h.getRawBoneNode('head')?.getWorldPosition(new THREE.Vector3()); if (!Hd) { this.closeCam = null; return; }
    const lips = Hd.clone().add(new THREE.Vector3(0, 0.035, 0.07)), eye = Hd.clone().add(new THREE.Vector3(0, 0.07, 0.06));
    const faceLook = lips.clone().lerp(eye, 0.4), LEAD = 1.0;   // she starts the kiss this long after you start moving in
    // one continuous move: time runs from the button press; once she's kissing, her clip's clock drives it (so the
    // camera meets her lips exactly at the kiss), with no pause anywhere between coming in and the kiss
    const wall = (performance.now() - g.t0) / 1000;
    if (!g.started && wall >= LEAD) { g.started = true; g.t1 = performance.now(); this.perform(g.name, 1, null, { stay: true }); }
    const on = g.started && this.performing === g.name && this.action?.getClip() === this.clips[g.name];
    if (on) { g.ct = this.action.time; g.tEnd = performance.now(); }
    const T = !g.started ? wall - LEAD : on ? this.action.time : (g.ct || 0) + (performance.now() - (g.tEnd || g.t1)) / 1000;
    const blendIn = sm(0, LEAD + 1.2, T + LEAD);                               // from wherever the camera was onto the path
    const inT = sm(-LEAD, 3.15, T), lids = sm(2.1, 3.15, T) * (1 - sm(3.6, 4.3, T));   // eyelids: slow to close, slow to open
    const D1 = 1.0; let dist = D1 + (0.09 - D1) * (inT * inT * 0.35 + inT * 0.65);
    if (T > 3.35) dist = 0.42 + 0.5 * sm(3.6, 5.6, T);                      // eyes closed: she's already easing back
    const home = sm(5.2, 6.8, T);
    const P = new THREE.Vector3(lips.x, eye.y + 0.02, lips.z + dist);   // at her eye level, never from below
    const w = blendIn * (1 - home);
    this.camera.position.copy((g.from.clone().lerp(this.camera.position, home)).lerp(P, w));
    this.camera.lookAt(g.fromLook.clone().lerp(this.camLook, home).lerp(faceLook, w));
    const close = Math.max(0, 1 - dist / 0.6) * (1 - home);
    this.camera.fov = 28 + 14 * close; this.camera.near = 0.1 - 0.08 * Math.min(1, close * 1.5); this.camera.updateProjectionMatrix();
    this.onLids && this.onLids(lids);
    if (T > 6.9) { this.closeCam = null; this.onLids && this.onLids(0); this.onKissEnd && this.onKissEnd('close'); this.onStageEnd && this.onStageEnd(); this.camera.fov = 28; this.camera.near = 0.1; this.camera.updateProjectionMatrix(); }
  }
  _grabCam(dt, k) {
    const g = this.grabCam, h = this.vrm?.humanoid; if (!h) return;
    const W = n => h.getRawBoneNode(n)?.getWorldPosition(new THREE.Vector3());
    const L = W('leftHand'), R = W('rightHand'), C = W('upperChest') || W('chest') || W('spine'), H = W('head');
    if (!L || !R || !C || !H) { this.grabCam = null; return; }
    const mid = L.clone().add(R).multiplyScalar(0.5);
    // caught when both hands are up in front of her (forward of the chest, above the waist)
    const fwd = mid.z - C.z, up = mid.y - (C.y - 0.25), sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const target = this.performing === g.name ? sm(0.1, 0.24, fwd) * sm(0, 0.2, up) : 0;
    g.w += (target - g.w) * k(target > g.w ? 2.6 : 1.5);   // caught gently, let go slowly
    const e = g.w * g.w * (3 - 2 * g.w);
    if (!g.blushed && this.performing !== g.name && g.w > 0.2) { g.blushed = true; this.onKissEnd && this.onKissEnd('grab'); }   // kiss done, camera floating out: blushing
    if (e < 0.002 && this.performing !== g.name) { this.grabCam = null; this.onStageEnd && this.onStageEnd(); this.camera.fov = 28; this.camera.near = 0.1; this.camera.updateProjectionMatrix(); return; }
    const eye = H.clone().add(new THREE.Vector3(0, 0.07, 0.06));
    // held just past her hands, at about her eye level, facing her (her face fills it as she leans in for the kiss)
    const P = new THREE.Vector3(mid.x * 0.6 + eye.x * 0.4, eye.y + 0.06, Math.max(mid.z + 0.1, eye.z + 0.38));
    g.p = g.p ? g.p.lerp(P, k(5)) : P;                 // a held camera is steady, not jittery
    const roll = Math.atan2(L.y - R.y, L.x - R.x) * 0.5; g.roll += (roll - g.roll) * k(3.5);
    this.camera.position.lerp(g.p, e);
    const look = this.camLook.clone().lerp(eye.clone().add(new THREE.Vector3(0, -0.035, 0)), e);
    this.camera.lookAt(look); this.camera.rotateZ(g.roll * e);
    this.camera.fov = 28 + (48 - 28) * e; this.camera.near = 0.1 - 0.07 * e; this.camera.updateProjectionMatrix();
  }
  // One-off performance (dance, wave...). Ends exactly at the end of a loop (never mid-move),
  // then optionally plays a follow-up (e.g. a blown kiss) before settling back to idle.
  perform(name, loops, then, { stay = false } = {}) {
    const clip = this.clips?.[name]; if (!clip) return false;
    if (this.performing) this._holdOut();   // one dance straight into another: the old one holds still while it hands over
    this.performing = name; this.perfThen = then || null; this.momentPlaying = null;
    this.perfLoops = 1;   // every dance/gesture plays exactly once
    // one-shot clips (not made to loop) play once and hold their last frame while blending back: never a jump to the start
    if (clip.userData?.once) this.playOnce(name, 0.6, () => this._performDone());
    else { this.play(name, 0.6, true); this.perfEnd = this._exitTime(clip); }   // from the first frame, to a clean ending
    this.perfStay = stay;
    if (!stay) this.setFraming('full');
    return true;
  }
  // While a dance fades out it must not keep playing underneath (it would loop back to its start and swing her limbs
  // through the blend): hold its last pose still and let the next clip take over from that.
  _holdOut() { const a = this.action; if (a && this.performing && a.getClip().name === this.performing) a.setEffectiveTimeScale(0); }
  _performDone() {
    this._holdOut(); this.perfEnd = 0;
    const then = this.perfThen; this.perfThen = null;
    if (then && this.clips[then]) { this.performing = then; this.playOnce(then, 0.5, () => this.stopPerform()); }
    else this.stopPerform();
  }
  // A move made of one-shot pieces, e.g. the push-up (down, then back up).
  performSequence(names, cost = 0.15) {
    if (!names.every(n => this.clips?.[n])) return false;
    this.performing = names.join('+'); this.momentPlaying = null; this.setFraming('full'); this.spend(cost);
    this.playSequence(names, 0.6, () => this.stopPerform());
    return true;
  }
  _onLoop(e) {
    if (!this.performing || e.action !== this.action || e.action.getClip().name !== this.performing) return;
    if (--this.perfLoops > 0) return;
    this._performDone();
  }
  stopPerform() {
    if (!this.performing) return;
    this._holdOut();
    clearTimeout(this.perfT); this.performing = null; this.perfEnd = 0; if (!this.perfStay) this.setFraming('upper'); this.perfStay = false;
    if (this.showTired && this.clips.idle_tired_wobbly) { this.showTired = false; this.momentPlaying = 'idle_tired_wobbly'; this.playOnce('idle_tired_wobbly', 0.6, () => this.backToIdle(0.9)); }
    else this.backToIdle(1.1);   // straight back to standing, from the closest standing pose: one smooth blend
  }

  setEmotion(e, intensity = 1) {
    if (!POSES[e]) return;
    this.emotion = e; this.intensity = intensity;
    // Body: if a real clip exists for this mood, play it; otherwise go back to idle.
    // A mood clip is held for a few seconds so a quick next sentence doesn't cut it off.
    if (!this.clips || this.performing || this.talkClip) return;
    const want = EMO_CLIPS[e] && this.clips[EMO_CLIPS[e]] ? EMO_CLIPS[e] : this.idleClip;
    if (want === this.idleClip && this.momentPlaying && this.onceDone) return; // let a little idle moment finish
    const cur = this.action && this.action.getClip().name;
    const onMood = cur && Object.values(EMO_CLIPS).includes(cur);
    if (want === this.idleClip) { if (onMood && this.action?.isRunning()) return; if (!this.isOnIdle) this.backToIdle(0.9); return; }
    if (cur === want && this.action?.isRunning()) return;
    this.pendingClip = null;
    this.momentPlaying = null;
    this.playOnce(want, 0.9, () => this.backToIdle(0.9));   // a mood shows once, then she relaxes
  }

  // Mouth: target weights for standard vowels (0..1). Lip-sync drivers call this.
  // How wide she opens depends on her mood: calm talk stays small and natural, anger/shouting opens wide.
  // gain scales the lip-sync, cap is the soft ceiling (peaks are rounded off, never snapped to full open).
  setMouth(weights, open = 1) {
    let g = 0, c = 0, tw = 0;
    for (const e of EMOTIONS) { const w = this.emoW?.[e] || 0; if (!w) continue; const [eg, ec] = MOUTH[e] || MOUTH.neutral; g += eg * w; c += ec * w; tw += w; }
    if (tw) { g /= tw; c /= tw; } else [g, c] = MOUTH.neutral;
    const loud = this.loud || 0; g += 0.12 * loud; c = Math.min(0.65, c + 0.1 * loud);
    for (const v of VOWELS) { const raw = (weights[v] || 0) * open * g; this.mouthTarget[v] = raw > 0 ? c * Math.tanh(raw / c) : 0; }
  }
  setTalking(on) {
    this.talkTarget = on ? 1 : 0;
    if (on) {
      clearTimeout(this.talkEndT);
      if (this.nextTalk && !(this.talkClip && this.action?.isRunning())) { const c = this.nextTalk; this.nextTalk = null; this.talk(c); }
    } else {
      clearTimeout(this.talkEndT);
      this.talkEndT = setTimeout(() => this.stopTalkNow(), 350);   // short grace so a pause between sentences doesn't jerk
    }
  }
  queueTalk(clip) { this.nextTalk = clip; if (this.talkTarget) this.setTalking(true); }
  stopTalkNow() {
    if (!this.talkClip) return;   // (a gesture queued for the next sentence stays queued)
    this.talkClip = null;
    if (!this.performing) this.backToIdle(0.5);   // voice stopped: hands go still now, even mid-gesture
  }
  listen(on) { this.listenTarget = on ? 1 : 0; }
  setLightMood(s, pic) { this.prevLit = this.key ? this.lightSnap() : null; this.lastLight = [s, pic]; this.applyLight(); if (this.bdIn) this.bdIn.to = this.lightSnap(); }
  // Adaptive light: she's lit by the place she's in. Bright scenes light her brightly; the brighter side of your picture
  // becomes her main light; a neon colour in it tints her rim light from that side; sky and ground colours wrap around her.
  applyLight() {
    const [s, pic] = this.lastLight || ['black', null], R = !!this.realistic, W = new THREE.Color(0xffffff);
    let lum, keyCol, rimCol, side = 1, rimSide = -1, neonS = 0, sky = null, ground = null;
    if (pic) {
      lum = pic.lum ?? 0.4; const avg = new THREE.Color(pic.avg), hi = new THREE.Color(pic.hi);
      keyCol = W.clone().lerp(avg, 0.3); rimCol = W.clone().lerp(hi, 0.65);
      if (typeof pic.side === 'number' && Math.abs(pic.side) > 0.08) side = Math.sign(pic.side);
      if (pic.neon) { neonS = pic.neon.s; rimCol = new THREE.Color(pic.neon.c).lerp(W, 0.15); rimSide = pic.neon.x >= 0 ? 1 : -1; }
      if (pic.sky) { sky = new THREE.Color(pic.sky); ground = new THREE.Color(pic.ground); }
      if (this.amb.color) this.amb.color.copy(W.clone().lerp(avg, 0.45));
      if (this.floor) this.floor.material.opacity = 0.34;
    } else {
      const L = { construct: [0xffffff, 0xffffff, 0.6, 0.22, 0.85], white: [0xffffff, 0xffffff, 0.8, 0.2, 0.9], void: [0xffffff, 0xffffff, 0.85, 0.14, 0.85], concrete: [0xffffff, 0xf0f2f5, 0.7, 0.28, 0.7], black: [0xfff6ee, 0xcfd6ff, 0.5, 0.45, 0.12] }[s] || [0xffffff, 0xffffff, 0.8, 0.2, 0.6];
      keyCol = new THREE.Color(L[0]); rimCol = new THREE.Color(L[1]); lum = L[4];
      if (this.amb.color) this.amb.color.setHex(0xffffff);
      if (this.floor) this.floor.material.opacity = L[3];
      if (s !== 'black') { sky = new THREE.Color(0xffffff); ground = new THREE.Color(s === 'concrete' ? 0xa9acb2 : 0xd7d9dd); }
    }
    const lit = Math.max(0, Math.min(1, (lum - 0.12) / 0.6));   // 0 = dark room, 1 = bright day
    this.key.color.copy(keyCol); this.key.position.set(0.9 * side, 2.6, 1.6);
    this.rim.position.set(1.2 * rimSide, 1.4, -1.5);
    if (R) {   // realistic models: studio look in the dark, opens up to daylight in bright places
      this.key.intensity = 2.1 + lit * 0.9; this.rim.intensity = 1.0 + neonS * 1.6;
      this.scene.environmentIntensity = 0.6 + lit * 0.5; this.renderer.toneMappingExposure = 1.06 + lit * 0.2;
      this.amb.intensity = (pic ? 0.35 + lum * 0.5 : ({ construct: 0.6, white: 0.8, void: 0.85, concrete: 0.7 }[s] ?? 0.5)) * 0.35;
      this.hemi.intensity = sky ? 0.25 + lit * 0.9 : 0;
    } else {   // anime models: as before, plus a gentle sky/ground wash
      this.key.intensity = 2.6; this.rim.intensity = 1.6 + neonS; this.scene.environmentIntensity = 1; this.renderer.toneMappingExposure = 1;
      this.amb.intensity = pic ? 0.35 + lum * 0.5 : ({ construct: 0.6, white: 0.8, void: 0.85, concrete: 0.7 }[s] ?? 0.5);
      this.hemi.intensity = sky ? 0.15 + lit * 0.25 : 0;
    }
    if (sky) { this.hemi.color.copy(sky).lerp(W, 0.35); this.hemi.groundColor.copy(ground).lerp(W, 0.2); }
    this.rimBase = rimCol; this.heroLit = lit; this.applyHero();
    this.rimTarget = this.rimTarget || rimCol.clone(); this.rimTarget.copy(this.moodCol ? rimCol.clone().lerp(this.moodCol, 0.7) : rimCol);
  }
  // Chains the material's own onBeforeCompile (three-vrm puts its version defines there), extends the cache key,
  // and adds the rim after the toon colour (MToon) or the lit colour (standard/physical). Skips eyes, mouth and teeth.
  keyArtPatch(m) {
    if (!m || m.userData.keyArt || /sclera|iris|pupil|mouth|teeth/i.test(m.name || '')) return; m.userData.keyArt = true;
    const U = this.keyArtU, toon = !!m.isMToonMaterial, orig = m.onBeforeCompile ? m.onBeforeCompile.bind(m) : null;
    const RIM = `vec3 vdK = normalize(vViewPosition);
       float frK = 1.0 - clamp(dot(normal, vdK), 0.0, 1.0);
       float sideL = smoothstep(0.3, 0.6, -normal.x), sideR = smoothstep(0.3, 0.6, normal.x);
       float thin = smoothstep(0.6, 0.8, frK), glowK = smoothstep(0.4, 0.85, frK) * 0.35;
       vec3 rimK = cRim * (thin + glowK) * (cRimL * sideL + cRimR * sideR) * 1.7;`;
    m.onBeforeCompile = (sh, r) => {
      orig && orig(sh, r);
      Object.assign(sh.uniforms, U);
      if (sh.fragmentShader.includes('uniform float cRim;')) return;   // outline passes can share the patch
      let fs = sh.fragmentShader;
      if (toon) fs = fs.replace('vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;', 'vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n { ' + RIM + ' col += rimK; }');
      else fs = fs.replace('#include <opaque_fragment>', '{ ' + RIM + ' outgoingLight += rimK; }\n#include <opaque_fragment>');
      sh.fragmentShader = 'uniform float cRim; uniform vec3 cRimL, cRimR;\n' + fs;
    };
    const ock = m.customProgramCacheKey ? m.customProgramCacheKey.bind(m) : () => '';
    m.customProgramCacheKey = () => ock() + 'keyart1';
    m.needsUpdate = true;
  }
  setHero(on) { this.hero = !!on; this.heroMats(); this.applyLight(); }
  heroOn() { return !!this.hero || (this.stageStyle !== 'keyart' && (!!this.stage?.on || (this.stageK || 0) > 0.001)); }
  // swap every PBR material for a physical twin (and back); the twins are made once per model
  heroMats() {
    if (!this.vrm) return;
    this.vrm.scene.traverse(o => {
      if (!o.isMesh) return;
      const swap = m => {
        if (!m) return m;
        if (!this.heroOn()) return m.userData.std || m;
        if (m.isMeshPhysicalMaterial || !m.isMeshStandardMaterial) return m;
        if (m.userData.phys) return m.userData.phys;
        const P = new THREE.MeshPhysicalMaterial(); THREE.MeshStandardMaterial.prototype.copy.call(P, m);
        P.userData = { std: m };   // no wrap-lighting on the twin: it would pull the back rim around onto her front
        // Auto surface profiles (most models ship no shine maps): every part gets a believable finish from its name
        const n = (m.name || '').toLowerCase(); let inner = false;
        P.normalScale?.multiplyScalar(0.7);   // softer bumps: hides baked flaws under side light
        if (m.alphaTest > 0 || /hair|lash|brow/.test(n)) { P.roughness = 0.7; P.specularIntensity = 0.15; P.sheen = 0.08; P.sheenRoughness = 0.7; P.sheenColor.set(0xd8c8b8); P.envMapIntensity = 0.35; }
        else if (/eye|iris|pupil|sclera|cornea/.test(n)) { P.roughness = Math.min(P.roughness, 0.08); }
        else if (/teeth|mouth|tongue|nail/.test(n)) { P.roughness = 0.45; P.specularIntensity = 0.4; }
        else if (/skin|face|body|torso|arm|leg|head|neck|hand|foot|feet/.test(n)) { P.roughness = 0.58; P.specularIntensity = 0.5; P.sheen = 0.18; P.sheenRoughness = 0.55; P.sheenColor.set(0xff9a80); P.envMapIntensity = 0.6; inner = true; }
        else { P.roughness = Math.max(m.roughness, 0.75); P.specularIntensity = 0.3; P.sheen = 0.25; P.sheenRoughness = 0.7; P.sheenColor.copy(m.color).multiplyScalar(0.6).addScalar(0.12); P.envMapIntensity = 0.5; inner = true; }   // cloth
        // the face gets beauty light: matte, no hard shine, and a soft fill of its own so dark lighting never carves it into something scary
        const face = /face|head/.test(n) || (Object.keys(o.morphTargetDictionary || {}).length >= 10 && !/hair|eye|iris|teeth|tongue|mouth|lash|brow/.test(n) && !(m.alphaTest > 0));
        if (face) { P.roughness = 0.62; P.specularIntensity = 0.28; P.sheen = 0.06; P.normalScale?.multiplyScalar(0.7); inner = true; }
        // inner surfaces (inside of clothes and body) stay in shade: no more glowing from within
        if (inner) {
          const FU = this.faceFill;
          P.onBeforeCompile = sh => {
            if (face) sh.uniforms.faceFill = FU;
            sh.fragmentShader = (face ? 'uniform float faceFill;\n' : '') + sh.fragmentShader.replace('#include <aomap_fragment>', '#include <aomap_fragment>\n if (!gl_FrontFacing) { reflectedLight.directDiffuse *= 0.15; reflectedLight.directSpecular *= 0.0; reflectedLight.indirectSpecular *= 0.2; }'
              + (face ? '\n reflectedLight.indirectDiffuse += diffuseColor.rgb * faceFill; reflectedLight.directSpecular *= 1.0 - faceFill;' : ''));
          };
          P.customProgramCacheKey = () => face ? 'heroface' : 'heroinner';
        }
        this.keyArtPatch(P);
        m.userData.phys = P; return P;
      };
      o.material = Array.isArray(o.material) ? o.material.map(swap) : swap(o.material);
    });
  }
  // the hero lights' full strength is worked out here; heroFrame() scales it by how far 'on' it is (button = fully, stage = ramping)
  applyHero() {
    const lit = this.heroLit ?? 0.3, R = !!this.realistic;
    const tgt = this.bones?.chest || this.bones?.spine;
    for (const L of [this.heroK1, this.heroK2, this.stageSpot]) { if (!L) continue; if (tgt) tgt.getWorldPosition(L.target.position); else L.target.position.set(0, 1.2, 0); L.target.updateMatrixWorld(); }
    this.heroK1.color.set(0xc9dcff).lerp(this.rimBase || new THREE.Color(0xffffff), 0.3); this.heroK2.color.set(0xffd7b8).lerp(this.key.color, 0.25);
    this.heroBase = { key: this.key.intensity, amb: this.amb.intensity, hemi: this.hemi.intensity, env: this.scene.environmentIntensity, lit, R, rim: this.rim.intensity, keyCol: this.key.color.clone(), keyPos: this.key.position.clone(), ambCol: this.amb.color.clone(), exp: this.renderer.toneMappingExposure };
    this._heroA = -1; this.heroFrame(true);
  }
  heroFrame(force) {
    const B = this.heroBase; if (!B) return;
    if (this.stageStyle === 'keyart') return this.keyArtFrame(force);
    const sk = this.stageE || 0, a = Math.max(this.hero ? 1 : 0, sk);   // how much hero light
    if (!force && Math.abs(a - this._heroA) < 1e-4 && !(sk > 0 && sk < 1)) return; this._heroA = a;
    const f = a * (1 - B.lit * 0.4 * (1 - sk)), R = B.R;   // on the dark stage the rims run full
    this.heroK1.intensity = f * (R ? 4.2 : 3 - sk) * (1 + sk * 0.15); this.heroK2.intensity = f * (R ? 2.8 : 2 - sk * 0.6) * (1 + sk * 0.15); this.heroFill.intensity = f * (R ? 0.6 : 0.3);
    this.key.intensity = B.key * (1 - 0.38 * a - 0.38 * sk); this.amb.intensity = B.amb * (1 - 0.4 * a - 0.35 * sk); this.hemi.intensity = B.hemi * (1 - 0.3 * a - 0.45 * sk);
    this.scene.environmentIntensity = B.env * (1 - 0.45 * sk);
    if (this.stageSpot) this.stageSpot.intensity = sk * (R ? 4.5 : 1.5);
    this.faceFill.value = a * 0.16 + sk * 0.14;   // more fill the darker it gets around her
    if (this.stageCol && sk > 0) { this.heroK1.color.lerp(this.stageCol.A, sk * 0.5); this.heroK2.color.lerp(this.stageCol.B, sk * 0.45); }
  }
  // Showcase in GTA VI key art: blends from her normal light into the poster light (soft warm front light, no rim light,
  // magenta/amber rim lines painted by the shader). Every value eases with the stage, nothing pops.
  keyArtFrame(force) {
    const B = this.heroBase; if (!B) return;
    const k = this.stageE || 0, h = this.hero ? 1 : 0; if (!force && Math.abs(k - this._heroA) < 1e-4 && !(k > 0 && k < 1)) return; this._heroA = k;
    const L = (x, y) => x + (y - x) * k;
    this.key.color.copy(B.keyCol).lerp(new THREE.Color(0xfff0e2), k); this.key.position.copy(B.keyPos).lerp(new THREE.Vector3(0.2, 1.6, 2.2), k);
    this.key.intensity = L(B.key, 2.3); this.rim.intensity = L(B.rim, 0); this.amb.color.copy(B.ambCol).lerp(new THREE.Color(0xffeedd), k); this.amb.intensity = L(B.amb, 0.5);
    this.hemi.intensity = L(B.hemi, 0); if (B.R) { this.scene.environmentIntensity = L(B.env, 0.55); this.renderer.toneMappingExposure = L(B.exp, 1); }
    this.keyArtU.cRim.value = k;
    this.heroK1.intensity = this.heroK2.intensity = this.heroFill.intensity = 0; if (this.stageSpot) this.stageSpot.intensity = 0; this.faceFill.value = h * 0.16;
  }
  // She looks at you. Eyes follow the camera all the time (VRM look-at); on top of that the neck and head turn toward
  // you, measured from where the animation already points her head, so it adds up with any clip, gesture or nod.
  // Up to about 30° to the side and 17° up/down; if you swing the camera further round, she eases back to her own
  // pose instead of twisting. Fully while she talks, partly while she idles, barely while she dances or acts.
  _lookAtYou(dt) {
    const head = this.bones.head, neck = this.bones.neck, root = this.vrm?.scene; if (!head || !root) return;
    const L = this._look || (this._look = { y: 0, p: 0, w: 0, v: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()] });
    const [hp, dir, rq, hq, q, pq] = L.v;
    let want = this.talking > 0.05 || this.sfx?.on ? 1 : 0.6;
    if (this.performing) want = 0.15;
    if (this.kickCam || this.kissCam || this.lookOff) want = 0;
    root.updateWorldMatrix(true, false); root.getWorldQuaternion(rq);
    if (this.vrm.meta?.metaVersion === '0') rq.multiply(L.flip || (L.flip = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI)));   // VRM 0.x is stored facing -Z
    head.updateWorldMatrix(true, false); head.getWorldPosition(hp); head.getWorldQuaternion(hq);
    const inv = rq.clone().invert();
    dir.copy(this.camera.position).sub(hp).applyQuaternion(inv);   // where you are, in her body's frame (she faces +Z)
    const tY = Math.atan2(dir.x, dir.z), tP = Math.atan2(dir.y, Math.hypot(dir.x, dir.z));
    const f = new THREE.Vector3(0, 0, 1).applyQuaternion(inv.multiply(hq));   // where her head points right now
    const cY = Math.atan2(f.x, f.z), cP = Math.asin(Math.max(-1, Math.min(1, f.y)));
    const far = Math.abs(tY), fade = far < 0.9 ? 1 : far > 1.3 ? 0 : 1 - (far - 0.9) / 0.4;   // camera way round: let go
    const cl = (x, m) => Math.max(-m, Math.min(m, x));
    const gY = (cl(tY, 0.52) - cY) * want * fade, gP = (cl(tP, 0.3) - cP) * want * fade;
    const kk = 1 - Math.exp(-dt * 3.2);   // slow and natural, never snappy
    L.y += (cl(gY, 0.7) - L.y) * kk; L.p += (cl(gP, 0.4) - L.p) * kk;
    if (Math.abs(L.y) < 1e-4 && Math.abs(L.p) < 1e-4) return;
    // neck takes 40%, head 60%; turns are about her body's up axis and her head's side axis
    const turn = (bone, share) => {
      const par = bone.parent; par.updateWorldMatrix(true, false); par.getWorldQuaternion(pq);
      q.setFromEuler(new THREE.Euler(-L.p * share, L.y * share, 0, 'YXZ'));
      q.premultiply(rq).multiply(rq.clone().invert());            // body frame -> world
      q.premultiply(pq.clone().invert()).multiply(pq);              // world -> the bone's parent frame
      bone.quaternion.premultiply(q);
    };
    if (neck) { turn(neck, 0.4); turn(head, 0.6); } else turn(head, 1);
  }
  // Eye lock: her eyes aim straight at the camera (no little glances away), as far as each kind of eye can turn.
  // Off = the old gentle look-at.
  setEyeLock(on) {
    this.eyeLock = !!on;
    const ap = this.vrm?.lookAt?.applier;
    // Realistic eyeballs (game rigs) follow 1:1 up to 35°. Anime eyes are flat shapes that only look right within their
    // own small range, so they reach their limit (a bit past it) already when you're 15° off: always turned to you.
    // Face-shape eyes: full shape by 15°.
    const bones = ap && !('expressions' in ap) && !ap.expressionManager, real = !!ap?.oneToOne;
    if (ap && this._lookRange) for (const [k, inMax, out] of this._lookRange) {
      ap[k].inputMaxValue = !on ? inMax : real ? 35 : 15;
      ap[k].outputScale = !on ? out : !bones ? 1 : real ? 35 : Math.min(/Vertical/.test(k) ? 12 : 18, out * 1.4);
    }
  }
  // ---------- Game stage: the room goes dark, a spotlight comes on above her and she's lit like a game hero
  setStage(on, color, style) {
    if (!!this.stage?.on === !!on) return;
    if (on) this.stageStyle = style || this.showcaseStyle || 'spotlight';
    if (!this.stageSpot) this._buildStage();
    if (on) {   // her colour + a contrasting partner colour
      const A = new THREE.Color(color || '#ff3b6b'), hsl = {}; A.getHSL(hsl);
      const Bc = new THREE.Color().setHSL((hsl.h + (hsl.h > 0.45 && hsl.h < 0.75 ? 0.42 : 0.55)) % 1, 0.85, 0.6);
      A.setHSL(hsl.h, Math.max(0.75, hsl.s), 0.58);
      if (this.stageStyle === 'keyart') { A.set('#ff40bf'); Bc.set('#ff9e38'); }   // GTA VI: magenta from her left, amber from her right
      const U = this.stageFx.userData; this.stageCol = { A, B: Bc };
      if (this.stageStyle === 'keyart') U.top.userData.m.material.uniforms.halo.value.set(0xffe2cc); else U.top.userData.m.material.uniforms.halo.value.copy(A).lerp(new THREE.Color(0xffffff), 0.35);
      U.left.userData.m.material.uniforms.halo.value.copy(A); U.left.userData.m.material.uniforms.core.value.copy(A).lerp(new THREE.Color(0xffffff), 0.5);
      U.right.userData.m.material.uniforms.halo.value.copy(Bc); U.right.userData.m.material.uniforms.core.value.copy(Bc).lerp(new THREE.Color(0xffffff), 0.5);
      U.bg.material.uniforms.a.value.copy(A); U.bg.material.uniforms.b.value.copy(Bc);
      U.pool.material.color.copy(A).lerp(new THREE.Color(0xffffff), 0.6);
    }
    this.stage = { on: !!on, t: performance.now() };
    if (on && this.stageStyle !== 'keyart') this.heroMats();
  }
  _buildStage() {
    const S = new THREE.SpotLight(0xfff1e0, 0, 0, Math.PI / 6, 1, 0); S.position.set(0, 3.4, 2.1); this.scene.add(S, S.target); this.stageSpot = S;   // front-high: lights the eyes, no sockets or nose shadows
    // Light beams as soft camera-facing sheets: a gaussian falloff across (no edges anywhere), fading toward the floor,
    // with slow drifting haze and a gentle breathe so the light feels alive
    const BEAM_FS = `uniform float amt, time, spread, seed; uniform vec3 core, halo; varying vec2 vUv;
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * nn(p); p *= 2.03; a *= 0.5; } return v; }
      void main(){
        float y = vUv.y, x = vUv.x - 0.5, w = mix(spread, 0.03, pow(y, 1.25));
        float q = x * x / (w * w), glow = exp(-q * 2.0), hot = exp(-q * 10.0);
        float fall = smoothstep(0.0, 0.6, y) * (0.3 + 0.7 * y) * smoothstep(1.0, 0.86, y);
        float haze = fbm(vec2(x * 5.0 + seed, y * 2.2 - time * 0.07)) * 0.8 + 0.4;
        float breathe = 0.9 + 0.1 * sin(time * 1.1 + seed * 3.0);
        vec3 c = mix(halo, core, hot) * (glow * 0.6 + hot * 0.5) * fall * haze * breathe * amt;
        gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0)); }`;
    const LIGHT = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor };
    const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
    const sheet = (w, h, spread, seed) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({
      uniforms: { amt: { value: 0 }, time: { value: 0 }, spread: { value: spread }, seed: { value: seed }, core: { value: new THREE.Color(0xfff3e6) }, halo: { value: new THREE.Color(0xffffff) } },
      vertexShader: VS, fragmentShader: BEAM_FS, ...LIGHT }));
    const beams = [];
    const mk = (x, z, tilt, w, h, spread, seed, gain) => { const g = new THREE.Group(), m = sheet(w, h, spread, seed); m.position.y = h / 2; m.rotation.z = tilt; g.position.set(x, 0, z); g.add(m); g.userData = { m, gain }; beams.push(g); return g; };
    const top = mk(0, -0.3, 0, 3.2, 4.6, 0.14, 1.3, 0.42);            // the main light from above
    const left = mk(-0.9, -1.0, -0.42, 2.6, 5.2, 0.09, 7.1, 0.5);   // coloured stage beams crossing behind her
    const right = mk(0.9, -1.0, 0.42, 2.6, 5.2, 0.09, 3.7, 0.5);
    // a soft coloured glow on the dark wall behind her
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(6, 5), new THREE.ShaderMaterial({
      uniforms: { amt: { value: 0 }, time: { value: 0 }, a: { value: new THREE.Color() }, b: { value: new THREE.Color() } }, ...LIGHT, vertexShader: VS,
      fragmentShader: `uniform float amt, time; uniform vec3 a, b; varying vec2 vUv;
        void main(){ vec2 p = vUv - vec2(0.5, 0.42); float r1 = exp(-dot(p - vec2(-0.12 + 0.03 * sin(time * 0.3), 0.0), p - vec2(-0.12 + 0.03 * sin(time * 0.3), 0.0)) * 9.0), r2 = exp(-dot(p - vec2(0.13, 0.06 + 0.03 * cos(time * 0.25)), p - vec2(0.13, 0.06 + 0.03 * cos(time * 0.25))) * 10.0);
          vec3 c = (a * r1 + b * r2) * amt * 0.09; gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0)); }` }));
    bg.position.set(0, 1.7, -1.6);
    // the pool of light on the floor
    const pc = document.createElement('canvas'); pc.width = pc.height = 128; const g = pc.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,241,224,1)'); gr.addColorStop(0.45, 'rgba(255,241,224,.45)'); gr.addColorStop(1, 'rgba(255,241,224,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(1.15, 48), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(pc), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    pool.rotation.x = -Math.PI / 2; pool.position.y = 0.012;
    // dust drifting in the beam
    const N = 70, pos = new Float32Array(N * 3), seed = [];
    for (let i = 0; i < N; i++) { const y = Math.random() * 3.6, r = Math.sqrt(Math.random()) * (0.05 + 1.0 * (1 - y / 4)) * 0.85, t = Math.random() * 6.283; seed.push({ y, r, t, s: 0.02 + Math.random() * 0.05, w: Math.random() * 6.283 }); pos.set([Math.cos(t) * r, y, Math.sin(t) * r], i * 3); }
    const dc = document.createElement('canvas'); dc.width = dc.height = 32; const dg = dc.getContext('2d'), dr = dg.createRadialGradient(16, 16, 0, 16, 16, 16); dr.addColorStop(0, 'rgba(255,255,255,1)'); dr.addColorStop(1, 'rgba(255,255,255,0)'); dg.fillStyle = dr; dg.fillRect(0, 0, 32, 32);
    const dgeo = new THREE.BufferGeometry(); dgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({ size: 0.022, map: new THREE.CanvasTexture(dc), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xfff1e0 }));
    dust.userData.seed = seed;
    this.stageFx = new THREE.Group(); this.stageFx.add(...beams, bg, pool, dust); this.stageFx.visible = false; this.scene.add(this.stageFx);
    this._beamSheet = sheet;   // the dance floor makes more of these
    Object.assign(this.stageFx.userData, { beams, top, left, right, bg, pool, dust });
  }
  _stageTick(dt) {
    const st = this.stage; if (!st && !this.stageK) return;
    const now = performance.now(), on = !!st?.on;
    let target = 0;
    if (on) target = 1;
    // one smooth move, everything together: the room dims, the lamps fade in and she glows up (about 2.5 s in, 1.5 s out)
    const sp = on ? 0.4 : 0.65; this.stageK = Math.max(0, Math.min(1, (this.stageK || 0) + Math.sign(target - (this.stageK || 0)) * dt * sp));
    if (!on && this.stageK <= 0) { if (this.partyFx) { this.partyFx.visible = false; this.party = null; } this.stageK = 0; this._dark = 0; this.stageE = 0; this.stage = null; this.stageStyle = null; this.keyArtU.cRim.value = 0; if (this.stageFx) this.stageFx.visible = false; this.heroMats(); this._bdTint(1); const dm = document.getElementById('stagedim'); if (dm) dm.style.opacity = 0; this.applyLight(); return; }
    const k = this.stageK, e = k * k * (3 - 2 * k);
    this._dark = e;
    const KA = this.stageStyle === 'keyart';
    this._bdTint(1 - this._dark * 0.95);   // the room dims the same for every showcase; key art only changes the light on her
    const dim = document.getElementById('stagedim'); if (dim) dim.style.opacity = (this._dark * 0.94).toFixed(3);
    const fx = this.stageFx;
    if (fx) {
      fx.visible = e > 0.001;
      const hp = this.vrm?.scene.position; if (hp) fx.position.set(hp.x, 0, hp.z);
      const beamK = e, U = fx.userData, tt = now / 1000;   // the lamps come on first, then she warms up into the light
      const ka = this.stageStyle === 'keyart';   // magenta + amber add up fast: keep their beams thinner so the room stays dark
      for (const g of U.beams) { const u = g.userData.m.material.uniforms; u.amt.value = beamK * g.userData.gain * (ka && g !== U.top ? 0.5 : 1); u.time.value = tt;
        g.rotation.y = Math.atan2(this.camera.position.x - fx.position.x - g.position.x, this.camera.position.z - g.position.z); }   // always face the camera
      U.left.children[0].rotation.z = -0.42 + 0.04 * Math.sin(tt * 0.4); U.right.children[0].rotation.z = 0.42 + 0.04 * Math.sin(tt * 0.35 + 1);   // the side beams sway a touch
      U.bg.material.uniforms.amt.value = Math.min(1, e * 1.3) * (ka ? 0.4 : 1); U.bg.material.uniforms.time.value = tt;
      U.pool.material.opacity = 0.3 * beamK; U.dust.material.opacity = 0.55 * beamK;
      const d = fx.userData.dust, P = d.geometry.attributes.position, sd = d.userData.seed, t = now / 1000;
      for (let i = 0; i < sd.length; i++) { const q = sd[i]; q.y += q.s * dt; if (q.y > 3.6) q.y = 0; const rr = q.r * (1 + 0.12 * Math.sin(t * 0.7 + q.w)); P.setXYZ(i, Math.cos(q.t + t * 0.05) * rr, q.y, Math.sin(q.t + t * 0.05) * rr); }
      P.needsUpdate = true;
    }
    this.stageE = e; this.heroFrame();
    if (this.partyFx) this._partyTick(dt, e);
  }
  _bdTint(v) { const bd = this.bd; if (!bd || this.bdIn) return; bd.wall.material.color.setScalar(v); bd.blur.material.color.setScalar(Math.min(1, v * 1.1)); bd.floor?.material.color.setScalar(v * 0.92); bd.cap?.material.color.setScalar(v); }
  // ---------- Dance floor: the showcase stage turned into a party. Sweeping coloured beams that move with the music,
  // mirror-ball specks drifting over the wall and floor, a slowly turning disco ball, and gold glitter rain in Fever.
  // The game drives it: partyBeat() on every beat (stronger on the bar), partyColors() per section, partyFever().
  setParty(on, colors) {
    if (on) {
      if (!this.stageSpot) this._buildStage();
      if (!this.partyFx) this._buildParty();
      this.party = { on: true, k: this.party?.k || 0, pulse: 0, bar: 0, beatT: 0, fever: 0, feverT: 0, pal: (colors || ['#ff5fae', '#3f9bff', '#2fd38a', '#ff9a3c']).map(c => new THREE.Color(c)), ci: 0 };
      this.partyFx.visible = true;
    } else if (this.party) this.party.on = false;
  }
  partyBeat(strong, phase) { const p = this.party; if (!p) return; p.pulse = Math.max(p.pulse, strong ? 1 : 0.6); p.beatT = 0; if (strong) { p.bar++; } }
  partyColors(list) { if (this.party && list?.length) { this.party.pal = list.map(c => new THREE.Color(c)); } }
  partyFever(on) { if (this.party) this.party.fever = on ? 1 : 0; }
  _buildParty() {
    const G = new THREE.Group(), sheet = this._beamSheet;
    // four moving heads: two from the far sides, two from high behind her
    const heads = [[-1.7, -1.1, 3.0, 5.6, 0.07, 2.2], [1.7, -1.1, 3.0, 5.6, 0.07, 5.9], [-0.55, -1.4, 2.4, 4.8, 0.06, 8.4], [0.55, -1.4, 2.4, 4.8, 0.06, 1.7]].map(([x, z, w, h, sp, sd]) => {
      const g = new THREE.Group(), m = sheet(w, h, sp, sd); m.position.y = h / 2; g.position.set(x, 0, z); g.add(m); g.userData = { m, x }; G.add(g); return g; });
    // mirror-ball specks on the back wall and the floor: drawn additive, so a dark colour is simply invisible (twinkle)
    const N = 300, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), seed = [];
    for (let i = 0; i < N; i++) {
      const wall = i < 190, s = { wall, u: Math.random(), v: Math.random(), tw: Math.random() * 6.28, sp: 0.6 + Math.random() * 1.6, c: Math.floor(Math.random() * 4) };
      seed.push(s);
    }
    const sc = document.createElement('canvas'); sc.width = sc.height = 32; const sg = sc.getContext('2d'), sr = sg.createRadialGradient(16, 16, 0, 16, 16, 16);
    sr.addColorStop(0, 'rgba(255,255,255,1)'); sr.addColorStop(0.25, 'rgba(255,255,255,.7)'); sr.addColorStop(1, 'rgba(255,255,255,0)'); sg.fillStyle = sr; sg.fillRect(0, 0, 32, 32);
    const sgeo = new THREE.BufferGeometry(); sgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); sgeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const specks = new THREE.Points(sgeo, new THREE.PointsMaterial({ size: 0.05, map: new THREE.CanvasTexture(sc), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    specks.userData.seed = seed; specks.frustumCulled = false; G.add(specks);
    // the disco ball: a faceted sphere of little mirror tiles, turning slowly, high above
    const tc = document.createElement('canvas'); tc.width = 256; tc.height = 128; const tg = tc.getContext('2d');
    for (let y = 0; y < 16; y++) for (let x = 0; x < 32; x++) { const l = 90 + Math.random() * 150; tg.fillStyle = `rgb(${l},${l},${l + 10})`; tg.fillRect(x * 8, y * 8, 7, 7); }
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 16), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(tc), color: 0x777777 }));
    ball.position.set(0, 3.05, -0.35); G.add(ball);
    // gold glitter falling in Fever
    const GN = 260, gp = new Float32Array(GN * 3), gc = new Float32Array(GN * 3), gs = [];
    for (let i = 0; i < GN; i++) gs.push({ x: (Math.random() - 0.5) * 3.2, y: Math.random() * 3.6, z: (Math.random() - 0.5) * 2.2 - 0.2, v: 0.35 + Math.random() * 0.5, w: Math.random() * 6.28, gold: Math.random() < 0.7 });
    const ggeo = new THREE.BufferGeometry(); ggeo.setAttribute('position', new THREE.BufferAttribute(gp, 3)); ggeo.setAttribute('color', new THREE.BufferAttribute(gc, 3));
    const glitter = new THREE.Points(ggeo, new THREE.PointsMaterial({ size: 0.028, map: specks.material.map, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    glitter.userData.seed = gs; glitter.frustumCulled = false; G.add(glitter);
    G.visible = false; this.scene.add(G);
    this.partyFx = G; Object.assign(G.userData, { heads, specks, ball, glitter });
  }
  _partyTick(dt, e) {
    const p = this.party, G = this.partyFx, U = G.userData, fx = this.stageFx;
    const want = p?.on ? 1 : 0; if (!p) { G.visible = false; return; }
    p.k += Math.sign(want - p.k) * dt * (want ? 0.6 : 0.9); p.k = Math.max(0, Math.min(1, p.k));
    if (!p.on && p.k <= 0) { G.visible = false; this.party = null; return; }
    const K = p.k * p.k * (3 - 2 * p.k) * e; G.visible = K > 0.001;
    p.beatT += dt; p.pulse *= Math.exp(-dt * 5.5); p.feverT += ((p.fever ? 1 : 0) - p.feverT) * (1 - Math.exp(-dt * 2.5));
    const t = performance.now() / 1000, F = p.feverT, pal = p.pal, n = pal.length;
    if (fx) G.position.copy(fx.position);
    const col = i => { const c = pal[((i % n) + n) % n].clone(); if (F > 0.01) c.lerp(new THREE.Color().setHSL((t * 0.35 + i * 0.25) % 1, 0.9, 0.6), F); return c; };
    // the stage's own beams join in: the side ones sweep on the beat and take the section's colours
    if (fx) {
      const S = fx.userData, sw = 0.28 + 0.12 * F;
      S.left.children[0].rotation.z = -0.42 + sw * Math.sin(t * 1.3 + p.bar * 0.9);
      S.right.children[0].rotation.z = 0.42 - sw * Math.sin(t * 1.3 + p.bar * 0.9 + 1.2);
      const la = S.left.userData.m.material.uniforms, ra = S.right.userData.m.material.uniforms, A = col(p.bar), B = col(p.bar + 1);
      la.halo.value.lerp(A, 1 - Math.exp(-dt * 4)); la.core.value.copy(la.halo.value).lerp(new THREE.Color(1, 1, 1), 0.5);
      ra.halo.value.lerp(B, 1 - Math.exp(-dt * 4)); ra.core.value.copy(ra.halo.value).lerp(new THREE.Color(1, 1, 1), 0.5);
      la.amt.value *= 1 + 0.9 * p.pulse; ra.amt.value *= 1 + 0.9 * p.pulse;
      S.top.userData.m.material.uniforms.amt.value *= 0.85 + 0.35 * p.pulse;
      S.bg.material.uniforms.a.value.copy(A); S.bg.material.uniforms.b.value.copy(B); S.bg.material.uniforms.amt.value *= 1 + 0.8 * p.pulse + 0.6 * F;
      S.pool.material.color.copy(A).lerp(new THREE.Color(1, 1, 1), 0.5); S.pool.material.opacity *= 1 + 0.8 * p.pulse;
    }
    // moving heads: each sweeps its own figure, faster in Fever, flaring on the beat
    const lite = this.phone && this.quality !== 'ultra';   // phones below Ultra: two moving heads instead of four (big shaded sheets cost frame rate)
    U.heads.forEach((g, i) => {
      g.visible = !(lite && i >= 2); if (!g.visible) return;
      const u = g.userData.m.material.uniforms, ph = i * 1.7, sp = 0.9 + 0.5 * F;
      g.userData.m.rotation.z = (i < 2 ? (i ? 0.55 : -0.55) : (i === 2 ? -0.2 : 0.2)) + (0.38 + 0.15 * F) * Math.sin(t * sp + ph);
      g.rotation.y = Math.atan2(this.camera.position.x - G.position.x - g.position.x, this.camera.position.z - G.position.z - g.position.z);
      const c = col(p.bar + i + 2); u.halo.value.lerp(c, 1 - Math.exp(-dt * 4)); u.core.value.copy(u.halo.value).lerp(new THREE.Color(1, 1, 1), 0.55);
      u.amt.value = K * (0.32 + 0.5 * p.pulse * (i % 2 === p.bar % 2 ? 1 : 0.45) + 0.25 * F); u.time.value = t;
    });
    // mirror-ball specks: drift sideways as the ball turns, twinkle, brighter on the beat
    const sp = U.specks, P = sp.geometry.attributes.position, C = sp.geometry.attributes.color, rot = t * 0.06;
    sp.userData.seed.forEach((s, i) => {
      const u = (s.u + rot) % 1;
      if (s.wall) P.setXYZ(i, (u - 0.5) * 6.4, 0.15 + s.v * 3.4, -1.45);
      else P.setXYZ(i, (u - 0.5) * 5.0, 0.015, -1.4 + s.v * 2.6);
      const tw = 0.5 + 0.5 * Math.sin(t * s.sp * 3 + s.tw), b = K * (0.25 + 0.55 * tw * tw + 0.5 * p.pulse) * (s.wall ? 1 : 0.55), c = col(s.c).lerp(new THREE.Color(1, 1, 1), 0.6);
      C.setXYZ(i, c.r * b, c.g * b, c.b * b);
    });
    P.needsUpdate = C.needsUpdate = true;
    U.ball.rotation.y = t * 0.5; U.ball.material.color.setScalar(0.35 + 0.5 * K + 0.3 * p.pulse);
    // glitter: only in Fever
    const gl = U.glitter, GP = gl.geometry.attributes.position, GC = gl.geometry.attributes.color, gk = K * F;
    gl.visible = gk > 0.01;
    if (gl.visible) gl.userData.seed.forEach((q, i) => {
      q.y -= q.v * dt; if (q.y < 0) { q.y = 3.6; q.x = (Math.random() - 0.5) * 3.2; }
      GP.setXYZ(i, q.x + 0.06 * Math.sin(t * 1.5 + q.w), q.y, q.z);
      const tw = Math.max(0, Math.sin(t * 9 + q.w * 3)), b = gk * (0.2 + 0.9 * tw * tw);
      if (q.gold) GC.setXYZ(i, b, b * 0.78, b * 0.35); else GC.setXYZ(i, b, b * 0.55, b * 0.85);
    });
    GP.needsUpdate = GC.needsUpdate = true;
    // her rim light picks up the floor colours too
    if (this.rim && this.party.on) this.rim.color.lerp(col(p.bar), 1 - Math.exp(-dt * 3));
  }
  // Dance on the floor: a dance clip that keeps looping (no ending of its own) at the music's tempo, until stopped.
  danceTo(name, timeScale = 1, fade = 0.8) {
    const clip = this.clips?.[name]; if (!clip) return false;
    if (this.performing && this.performing !== name) this._holdOut();
    this.performing = name; this.perfThen = null; this.perfEnd = 0; this.perfLoops = Infinity; this.perfStay = true; this.momentPlaying = null;
    this.play(name, fade, true); this.action?.setEffectiveTimeScale(timeScale);
    return true;
  }
  // a one-off move inside the dance (the spin), then straight back into the groove
  danceMove(name, timeScale, back, backScale = 1) {
    const clip = this.clips?.[name]; if (!clip) return false;
    if (this.performing) this._holdOut();
    this.performing = name; this.perfThen = null; this.perfLoops = Infinity; this.perfStay = true; this.momentPlaying = null;
    this.play(name, 0.5, true); this.action?.setEffectiveTimeScale(timeScale);
    this.perfEnd = 0; this.dmBack = { name: back, ts: backScale, at: Math.min(this._exitTime(clip), clip.duration - 0.12) };
    return true;
  }
  setMoodLight(e) {
    const c = { happy: 0xffb27a, angry: 0xff4a3a, sad: 0x6f9dff, surprised: 0xffd35a, relaxed: 0x8fe0b5, shy: 0xff8fb0 }[e];
    this.moodCol = c ? new THREE.Color(c) : null;
    if (this.rimBase) this.rimTarget = this.moodCol ? this.rimBase.clone().lerp(this.moodCol, 0.7) : this.rimBase.clone();
  }
  doPoke() { this.poke = 1; }

  // Did this screen point land on her body? Returns 'head' | 'body' | 'arm' | 'leg' | null. Cheap capsules around the bones.
  hitTest(clientX, clientY) {
    if (!this.vrm) return null;
    const r = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, this.camera);
    const h = this.vrm.humanoid, P = n => { const b = h.getRawBoneNode(n); return b ? b.getWorldPosition(new THREE.Vector3()) : null; };
    const head = P('head'), neck = P('neck') || head, hips = P('hips');
    if (!head || !hips) return null;
    const up = head.clone().sub(neck).normalize();
    const parts = [['head', head.clone().addScaledVector(up, 0.02), head.clone().addScaledVector(up, 0.16), 0.12], ['body', hips, neck, 0.17]];
    for (const s of ['left', 'right']) {
      const ua = P(s + 'UpperArm'), la = P(s + 'LowerArm'), hd = P(s + 'Hand'), ul = P(s + 'UpperLeg'), ll = P(s + 'LowerLeg'), ft = P(s + 'Foot');
      if (ua && la) parts.push(['arm', ua, la, 0.065]); if (la && hd) parts.push(['arm', la, hd, 0.055]); if (hd) parts.push(['arm', hd, hd, 0.075]);
      if (ul && ll) parts.push(['leg', ul, ll, 0.1]); if (ll && ft) parts.push(['leg', ll, ft, 0.075]);
    }
    let best = null, bestT = Infinity; const a = new THREE.Vector3(), b = new THREE.Vector3();
    for (const [name, p0, p1, rad] of parts) {
      const d = ray.ray.distanceSqToSegment(p0, p1, a, b);
      if (d < rad * rad) { const t = a.distanceTo(ray.ray.origin); if (t < bestT) { bestT = t; best = name; } }
    }
    return best;
  }

  rot(name, x, y, z) {
    const b = this.bones[name]; if (!b) return;
    if (this.animActive) { if (!x && !y && !z) return; _q.setFromEuler(_e.set(x * this.S, y, z * this.S)); b.quaternion.multiply(_q); }
    else b.rotation.set(x * this.S, y, z * this.S);
  }

  // ---- Game card: a real card in her right hand (back towards you). reveal() lifts it in front of her and flips it.
  // helper bones beside elbows/knees/wrists/hips turn half as far as the joint next to them (see glbrig)
  _helpers(vrm) {
    if (!vrm.helpers?.length) return;
    const R = this._hq || (this._hq = new THREE.Quaternion()), I = this._hi || (this._hi = new THREE.Quaternion());
    for (const x of vrm.helpers) { R.copy(x.src.quaternion).multiply(x.sInv); I.identity().slerp(R, x.k); x.h.quaternion.copy(I).multiply(x.hRest); }
  }
  holdCard(o) {
    if (this.card) { this.scene.remove(this.card.g); this.card.g.traverse(m => { m.material?.map?.dispose(); m.material?.dispose(); m.geometry?.dispose(); }); this.card = null; }
    if (!o) return;
    const W = 0.13, H = 0.19, g = new THREE.Group();
    const face = (cv, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: t, toneMapped: false, transparent: true })); m.rotation.y = ry; m.renderOrder = 5; g.add(m); return m; };
    face(o.back, 0); face(o.front, Math.PI);
    g.scale.setScalar(0.0001); this.scene.add(g);
    this.card = { g, inn: 0, innT: 1, lift: 0, liftT: 0, flip: 0, flipT: 0, done: null };
  }
  cardReveal() { if (this.card) { this.card.liftT = 1; this.card.flipT = 1; } }
  cardAway() { return new Promise(r => { if (!this.card) return r(); this.card.innT = 0; this.card.done = () => { this.holdCard(null); r(); }; }); }
  _cardTick(dt) {
    const c = this.card; if (!c || !this.vrm) return;
    const h = this.vrm.humanoid, P = n => (h.getRawBoneNode(n) || h.getNormalizedBoneNode(n))?.getWorldPosition(new THREE.Vector3());
    const ease = (v, to, k) => v + (to - v) * Math.min(1, dt * k);
    c.inn = ease(c.inn, c.innT, 7); c.lift = ease(c.lift, c.liftT, 4); c.flip = ease(c.flip, c.flipT, 3.2);
    if (c.innT === 0 && c.inn < 0.02 && c.done) { const d = c.done; c.done = null; d(); return; }
    const hand = P('rightHand') || P('chest'), chest = P('upperChest') || P('chest') || hand, cam = this.camera.position;
    if (!hand) return;
    const toCam = cam.clone().sub(hand).normalize();
    // keep it clear of her body and clothes: in front of the hand, nudged out to her side
    const hips = P('hips') || chest, side = hand.clone().sub(hips); side.y = 0; if (side.lengthSq() > 1e-6) side.normalize();
    const held = hand.clone().addScaledVector(toCam, 0.09).addScaledVector(side, 0.035).add(new THREE.Vector3(0, 0.05, 0));
    const toCam2 = cam.clone().sub(chest).normalize();
    const shown = chest.clone().addScaledVector(toCam2, 0.28).add(new THREE.Vector3(0, -0.02, 0));
    const k = c.lift * c.lift * (3 - 2 * c.lift);
    c.g.position.copy(held.lerp(shown, k));
    c.g.lookAt(cam);
    c.g.rotateZ(0.12 * (1 - k)); c.g.rotateY(Math.PI * (c.flip * c.flip * (3 - 2 * c.flip)));
    const pop = c.inn < 1 ? 1 - Math.pow(1 - c.inn, 3) : 1;
    c.g.scale.setScalar(Math.max(0.0001, pop * (1 + 0.7 * k)));
  }
  update() {
    const dt = this.fixedDt != null ? this.fixedDt : Math.min(this.clock.getDelta(), 0.05);   // fixedDt: tests step the clock
    this.t += dt;
    const t = this.t, vrm = this.vrm;
    if (!vrm) return;
    const k = (s) => 1 - Math.exp(-s * dt);
    // Blend emotion weights (smooth, slightly slower for body)
    for (const e of EMOTIONS) this.emoW[e] += ((e === this.emotion ? 1 : 0) - this.emoW[e]) * k(3.2);
    this.talking += (this.talkTarget - this.talking) * k(6);
    this.listening += (this.listenTarget - this.listening) * k(3);
    if (this.rimTarget) this.rim.color.lerp(this.rimTarget, k(1.5));
    this.poke = Math.max(0, this.poke - dt * 1.4);

    // ---- Body: base pose + idle life + emotion pose + talking gestures
    const P = {};
    const add = (n, x, y, z) => { const p = P[n] || (P[n] = [0, 0, 0]); p[0] += x; p[1] += y; p[2] += z; };
    const breathe = Math.sin(t * 1.6);
    const A = this.animActive;
    if (this.mixer) {
      // Undo last frame's additive layers first, so offsets can never pile up.
      if (this.cleanQ) for (const n in this.cleanQ) this.bones[n]?.quaternion.copy(this.cleanQ[n]);
      this.mixer.update(dt);
      this.cleanQ = this.cleanQ || {};
      const nowS = performance.now() / 1000;
      if (this.cleanQ.hips && (!this.mmHist || nowS - this.mmHist.at >= 0.15)) { const H = this.mmHist || (this.mmHist = { pose: {}, at: 0 }); for (const n in this.cleanQ) (H.pose[n] || (H.pose[n] = new THREE.Quaternion())).copy(this.cleanQ[n]); H.at = nowS; }
      for (const n in this.bones) { const b = this.bones[n]; if (b) (this.cleanQ[n] || (this.cleanQ[n] = b.quaternion.clone())).copy(b.quaternion); } this.since = (this.since || 0) + dt;
      if (this.performing && this.perfEnd && this.action?.getClip().name === this.performing && this.action.time >= this.perfEnd) this._performDone();   // reached its clean ending
      if (this.dmBack && this.action?.getClip().name === this.performing) { const tm = this.action.time, b = this.dmBack; if (tm >= b.at || tm < (b.prev ?? 0) - 0.5) { this.dmBack = null; this.danceTo(b.name, b.ts, 0.7); } else b.prev = tm; }   // done with the move (or it wrapped round): back into the groove
      if (this.pendingClip && this.since >= this.moodHold && !this.performing) { const c = this.pendingClip; this.pendingClip = null; this.play(c, 1.2); }
      // idle moments on a random schedule (not tied to the idle's loop), so nothing feels like one long chain
      if (!this.nextMomentAt) this.planNextMoment();
      // Safety: if something else took over the animation mid-moment, the moment is over (otherwise idle moments would stop forever).
      if (this.momentPlaying && !this.performing && this.action && this.action.getClip() !== this.clips[this.momentPlaying]) this.momentPlaying = null;
      if (!this.performing && !this.momentPlaying && this.isOnIdle && performance.now() / 1000 >= this.nextMomentAt) { this.planNextMoment(4, 9); this._idleTick(); }
      const cur = this.action && this.action.getClip();
      if (!this.performing && this.energy < 1) { const was = this.tired; this.energy = Math.min(1, this.energy + dt / 480); } // ~8 min to fully recover
    }
    if (!A) {
    add('leftUpperArm', 0, 0, -1.22); add('rightUpperArm', 0, 0, 1.22);
    add('leftLowerArm', 0, -0.18, 0); add('rightLowerArm', 0, 0.18, 0);
    add('spine', 0.015 * breathe, 0, 0); add('chest', -0.02 * breathe, 0, 0);
    add('leftShoulder', 0, 0, 0.015 * breathe); add('rightShoulder', 0, 0, -0.015 * breathe);
    }
    // Feminine stance layer: narrower feet, one knee softened, hip tilt, head tilt.
    if (A && (this.bodyStyle || 'feminine') === 'feminine' && !this.performing) {
      const f = 1 - this.emoW.angry * 0.6, s = Math.sin(t * 0.35) * 0.5 + 0.5;
      add('leftUpperLeg', 0, 0.06 * f, -0.07 * f); add('rightUpperLeg', 0, -0.06 * f, 0.07 * f);
      add('rightUpperLeg', 0.1 * f * s, 0, 0); add('rightLowerLeg', -0.18 * f * s, 0, 0);
      add('hips', 0, 0, 0.035 * f * (s - 0.3)); add('spine', 0, 0, -0.03 * f * (s - 0.3));
      add('head', 0, 0, 0.06 * f);
      add('leftHand', 0, 0, -0.15 * f); add('rightHand', 0, 0, 0.15 * f);
    }
    // Speaking: small nods, tilts and turns that follow the rhythm of her voice (see speechfx.js)
    if (this.sfx) { const F = this.sfx.s; if (!this.sfx.on) this.sfx.stop(dt); add('neck', F.nod * 0.4, F.turn * 0.4, F.tilt * 0.3); add('head', F.nod * 0.6, F.turn * 0.6, F.tilt * 0.7); }
    // Arm space: Mixamo motions are made for a slim body; push the arms out a bit so they don't cut into the chest or skirt.
    if (A) { add('leftUpperArm', 0, 0, this.armSpace); add('rightUpperArm', 0, 0, -this.armSpace); add('leftLowerArm', 0, 0, this.armSpace * 0.4); add('rightLowerArm', 0, 0, -this.armSpace * 0.4); }
    const onPose = A && this.action && this.action.getClip().userData?.pose;
    if (!A || onPose) {
    if (onPose) { add('spine', 0.015 * breathe, 0, 0); add('chest', -0.02 * breathe, 0, 0); add('leftShoulder', 0, 0, 0.015 * breathe); add('rightShoulder', 0, 0, -0.015 * breathe); }
    const sway = Math.sin(t * 0.45);
    add('hips', 0, 0.03 * Math.sin(t * 0.3), 0.025 * sway);
    add('spine', 0, 0, -0.02 * sway);
    add('leftUpperArm', 0.03 * Math.sin(t * 0.9), 0, 0.02 * sway);
    add('rightUpperArm', 0.03 * Math.sin(t * 0.9 + 1), 0, 0.02 * sway);
    }
    // Head: slow wander + look toward viewer
    add('neck', 0.02 * Math.sin(t * 0.7), 0.05 * Math.sin(t * 0.37), 0);
    add('head', 0.02 * Math.sin(t * 0.53), 0.06 * Math.sin(t * 0.29 + 1), 0.03 * Math.sin(t * 0.41));
    for (const e of EMOTIONS) {
      const w = this.emoW[e] * this.intensity; if (w < 0.001) continue;
      if (this.animActive && this.action && this.action.getClip().name === EMO_CLIPS[e]) continue; // clip already acts it out
      for (const [n, v] of Object.entries(POSES[e])) add(n, v[0] * w, v[1] * w, v[2] * w);
    }
    if (this.emoW.happy > 0.05) add('hips', 0, 0, 0.03 * Math.sin(t * 3) * this.emoW.happy);
    if (this.emoW.angry > 0.05) add('head', 0, 0.04 * Math.sin(t * 5) * this.emoW.angry * this.talking, 0);
    // Talking: nods + hand gestures
    const onEmoClip = this.action && Object.values(EMO_CLIPS).includes(this.action.getClip().name);
    const tk = this.performing ? 0 : this.talking * (onEmoClip ? 0.3 : 1);
    if (tk > 0.01) {
      const m = this.mouth.aa + this.mouth.oh + this.mouth.ee * 0.6;
      add('head', (0.05 * Math.sin(t * 4.1) + 0.04 * m) * tk, 0.05 * Math.sin(t * 1.7) * tk, 0.03 * Math.sin(t * 2.3) * tk);
      add('chest', 0, 0.04 * Math.sin(t * 1.3) * tk, 0);
      const n = (f, p) => 0.5 + 0.3 * Math.sin(t * f + p) + 0.2 * Math.sin(t * f * 2.3 + p * 1.7);
      const g1 = n(1.3, 0), g2 = n(1.1, 2);
      add('rightUpperArm', 0.08 * g1 * tk, 0.12 * g1 * tk, -0.06 * g1 * tk); add('rightLowerArm', 0, (0.35 + 0.35 * g1) * tk, 0);
      add('leftUpperArm', 0.05 * g2 * tk, -0.06 * g2 * tk, 0.04 * g2 * tk); add('leftLowerArm', 0, -(0.15 + 0.25 * g2) * tk, 0);
      add('rightHand', 0, 0, 0.18 * Math.sin(t * 1.9) * tk); add('leftHand', 0, 0, -0.12 * Math.sin(t * 1.6 + 1) * tk);
    }
    const ls = this.listening;
    if (ls > 0.01) { add('spine', 0.04 * ls, 0, 0); add('head', 0.03 * ls, 0, 0.12 * ls); add('neck', 0.03 * ls, 0, 0); }
    if (this.poke > 0) { const p = Math.sin(this.poke * Math.PI); add('spine', -0.1 * p, 0, 0); add('head', -0.12 * p, 0, 0.1 * p); }
    if (!A) for (const n in this.bones) { const p = P[n] || [0, 0, 0]; this.rot(n, p[0], p[1], p[2]); } // real clips play exactly as captured
    else if (this.action && this.action.getClip().userData?.pose) {
      // A still pose (one captured frame) gets gentle life on top: breathing, slow weight shift, small head moves.
      const w = this.action.getEffectiveWeight(), sw = Math.sin(t * 0.42), br = Math.sin(t * 1.5);
      const L = { spine: [0.012 * br, 0, -0.012 * sw], chest: [-0.015 * br, 0.01 * Math.sin(t * 0.31), 0], hips: [0, 0.012 * Math.sin(t * 0.27), 0.018 * sw],
        neck: [0.015 * Math.sin(t * 0.6), 0.04 * Math.sin(t * 0.33), 0], head: [0.02 * Math.sin(t * 0.5) + 0.04 * this.talking * Math.sin(t * 3.7), 0.05 * Math.sin(t * 0.23 + 1), 0.03 * Math.sin(t * 0.37)],
        leftShoulder: [0, 0, 0.012 * br], rightShoulder: [0, 0, -0.012 * br], leftUpperArm: [0.02 * Math.sin(t * 0.7), 0, 0.015 * sw], rightUpperArm: [0.02 * Math.sin(t * 0.7 + 1), 0, 0.015 * sw] };
      for (const n in L) { const v = L[n]; this.rot(n, v[0] * w, v[1] * w, v[2] * w); }
    }
    if (!A) this.bones.hips.position.set(this.hipsRest.x, this.hipsRest.y + 0.004 * breathe - (this.emoW.sad * 0.01), this.hipsRest.z);
    this._lookAtYou(dt);   // last on the body: whatever the animation did, her head turns the rest of the way to you

    // ---- Face
    const em = vrm.expressionManager;
    if (em) {
      const face = {};
      const speakingDamp = 1 - 0.35 * tk;
      if (this.labFace) {   // face lab: show exactly the recipe being tuned (eased in, so switching is smooth)
        this.labMix = this.labMix || {};
        for (const n of new Set([...Object.keys(this.labMix), ...Object.keys(this.labFace)])) { this.labMix[n] = (this.labMix[n] || 0) + ((this.labFace[n] || 0) - (this.labMix[n] || 0)) * k(9); if (this.labMix[n] > 0.002) face[n] = this.labMix[n] * speakingDamp; }
      } else for (const e of EMOTIONS) {
        const w = this.emoW[e] * this.intensity, R = (this.recipes && this.recipes[e]) || FACES[e];
        for (const [x, v] of Object.entries(R)) face[x] = (face[x] || 0) + v * w * speakingDamp;
      }
      if (face.surprised && !this.has('surprised')) { // fill: no surprised face -> open "oh" mouth, wide eyes via no-blink
        face.oh = (face.oh || 0) + face.surprised * 0.55; delete face.surprised;
      }
      if (face.relaxed && !this.has('relaxed')) { face.happy = (face.happy || 0) + face.relaxed * 0.5; delete face.relaxed; }
      // Blink (skip while eyes already closed by smile)
      this.blinkT -= dt;
      if (this.blinkT <= 0) { this.blinkW = 1; this.blinkT = 1.8 + Math.random() * 4; if (Math.random() < 0.2) this.blinkT = 0.25; }
      this.blinkW = Math.max(0, this.blinkW - dt * 7);
      const blink = Math.sin(this.blinkW * Math.PI) * (1 - Math.min(1, (face.happy || 0) * 1.4)) * (this.emotion === 'surprised' ? 0.3 : 1);
      for (const v of VOWELS) { const tg = this.mouthTarget[v]; this.mouth[v] += (tg - this.mouth[v]) * k(tg < this.mouth[v] ? 30 : 24); }
      // Kick (kick cam): full rage on her face for the whole move, fading after
      {
        const on = this.performing === 'test_kick_cam';
        this.rageW = (this.rageW || 0) + ((on ? 1 : 0) - (this.rageW || 0)) * k(on ? 7 : 1.5);
        if (this.rageW > 0.002) {
          for (const x of ['happy', 'relaxed', 'sad', 'surprised']) if (face[x]) face[x] *= 1 - this.rageW;
          face.angry = Math.max(face.angry || 0, this.rageW);
          if (this.has('browDownL')) { face.browDownL = Math.max(face.browDownL || 0, this.rageW); face.browDownR = Math.max(face.browDownR || 0, this.rageW); }
          if (this.has('noseSneerL')) { face.noseSneerL = Math.max(face.noseSneerL || 0, this.rageW * 0.7); face.noseSneerR = Math.max(face.noseSneerR || 0, this.rageW * 0.7); }
          face.ee = Math.max(face.ee || 0, this.rageW * 0.35);   // teeth bared
        }
      }
      // Kiss (kiss cam): lips gather into a pucker as she leans in, eyes close slowly just after; both melt away as she lets go
      {
        const on = this.performing === 'test_kiss_cam' && this.action && this.action.getClip() === this.clips.test_kiss_cam;
        const tt = on ? this.action.time : 0, sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
        // lips press together and push forward as she comes in, hold, then "mwah": a quick pop open and back to
        // normal right at the kiss (never while she's pulling away); eyes close as she comes in, open after the kiss
        const lipT = on ? sm(1.4, 2.1, tt) * (1 - sm(3.22, 3.36, tt)) : 0, eyeT = on ? sm(1.8, 2.6, tt) * (1 - sm(3.35, 3.7, tt)) : 0;
        const pop = on && tt > 3.22 && tt < 3.46 ? Math.sin(Math.PI * (tt - 3.22) / 0.24) : 0;
        this.kissLip = (this.kissLip || 0) + (lipT - (this.kissLip || 0)) * k(14);
        this.kissEye = (this.kissEye || 0) + (eyeT - (this.kissEye || 0)) * k(10);
        if (pop && !this.kissPop && this.onKiss) this.onKiss();   // the moment of the kiss
        if (on && tt >= 3.1 && !this.kissSnd) { this.kissSnd = true; this.onKissSound && this.onKissSound(); } else if (!on) this.kissSnd = false;   // the sound leads the lips by a hair: "m-wah"
        this.kissPop = pop;
        if (this.kissLip > 0.002 || this.kissEye > 0.002 || this.kissPop) {
          const pk = this.has('ou') ? 'ou' : 'oh', lw = this.kissLip;
          for (const x of ['aa', 'ih', 'ee', 'oh', 'happy', 'angry', 'sad', 'surprised']) if (face[x]) face[x] *= 1 - lw;
          // lips pressed small and forward (a light "u": round open mouths read as surprise, not a kiss); ARKit models pucker for real
          if (this.has('mouthPucker')) face.mouthPucker = Math.max(face.mouthPucker || 0, lw); else face[pk] = Math.max(face[pk] || 0, lw * 0.55);
          face.blink = Math.max(face.blink || 0, this.kissEye * 0.94);
          if (this.kissPop) face.aa = Math.max(face.aa || 0, this.kissPop * 0.32);   // the "wah" of mwah
          this.kissing = lw;                                                      // lets the talking mouth stay out of the way
        } else this.kissing = 0;
      }
      // Yawn: the body clip has no face, so open the mouth and narrow the eyes while the hand is at the mouth (3–6 s).
      if (this.momentPlaying === 'idle_yawn' && this.action && this.action.getClip() === this.clips.idle_yawn) {
        const tt = this.action.time, sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
        const w = sm(2.7, 3.4, tt) * (1 - sm(5.4, 6.2, tt));
        face.aa = Math.max(face.aa || 0, w * 0.95); face.blink = Math.max(face.blink || 0, w * 0.65); face.happy = (face.happy || 0) * (1 - w);
      }
      // Blowing a kiss: lips pucker while the hand is at the mouth, then a little smile as it flies off
      const kc = this.action && this.action.getClip();   // matched by name: reloading animations makes new clip objects
      if (kc && kc.name === 'gesture_blow_kiss') {
        const u = this.action.time / kc.duration, sm = (a, b, x) => { const v = Math.min(1, Math.max(0, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
        const kiss = sm(0.18, 0.32, u) * (1 - sm(0.5, 0.62, u)), after = sm(0.55, 0.7, u) * (1 - sm(0.85, 1, u));
        // a real "kiss me" face: lips pushed forward, eyes softly closing, face relaxed and warm
        if (this.has('pucker')) face.pucker = Math.max(face.pucker || 0, kiss); else face.ou = Math.max(face.ou || 0, kiss * 0.9);
        face.blink = Math.max(face.blink || 0, kiss * 0.7);
        face.relaxed = Math.max(face.relaxed || 0, kiss * 0.45); face.angry = (face.angry || 0) * (1 - kiss); face.sad = (face.sad || 0) * (1 - kiss);
        if (this.has('browInnerUp')) face.browInnerUp = Math.max(face.browInnerUp || 0, kiss * 0.35);
        if (this.has('smileL')) { face.smileL = Math.max(face.smileL || 0, after * 0.45); face.smileR = Math.max(face.smileR || 0, after * 0.45); } else face.happy = Math.max(face.happy || 0, after * 0.4);
      }
      if (this.poke > 0.5) face.surprised = Math.max(face.surprised || 0, 0);
      if (this.sfx) {   // brows and eyes speaking along with her voice
        const F = this.sfx.s;
        if (this.has('browInnerUp')) { face.browInnerUp = Math.max(face.browInnerUp || 0, F.brow * 0.8); if (this.has('browOuterUpL')) { face.browOuterUpL = Math.max(face.browOuterUpL || 0, F.brow * 0.6); face.browOuterUpR = Math.max(face.browOuterUpR || 0, F.brow * 0.6); } }
        else face.surprised = Math.max(face.surprised || 0, F.brow * 0.22);
        if (this.has('eyeWideL')) { face.eyeWideL = Math.max(face.eyeWideL || 0, F.wide); face.eyeWideR = Math.max(face.eyeWideR || 0, F.wide); }
        if (this.has('squintL')) { face.squintL = Math.max(face.squintL || 0, F.squint); face.squintR = Math.max(face.squintR || 0, F.squint); }
      }
      const set = (n, w) => { if (this.has(n)) em.setValue(n, Math.min(1, Math.max(0, w))); };
      // every face shape the model has (presets and its own extra ones), except mouth vowels, blink and gaze
      if (this.faceNamesOf !== em) { this.faceNamesOf = em; this.faceNames = null; }   // recompute for each newly loaded model
      this.faceNames = this.faceNames || em.expressions.map(x => x.expressionName).filter(n => !VOWELS.includes(n) && !/^blink|^look|^neutral$/.test(n));
      for (const n of this.faceNames) set(n, face[n] || 0);
      // Lip-sync works on any model: sounds whose mouth shape the model lacks are sent to the closest shape it has.
      const FALL = { ih: ['ee', 'aa'], ee: ['ih', 'aa'], ou: ['oh', 'aa'], oh: ['ou', 'aa'], aa: ['oh', 'ih', 'ee', 'ou'] };
      const out = {};
      for (const v of VOWELS) {
        const w = this.mouth[v] + (face[v] || 0); if (w <= 0) continue;
        const tgt = this.has(v) ? v : FALL[v].find(f => this.has(f));
        if (tgt) out[tgt] = Math.max(out[tgt] || 0, w * (tgt === v ? 1 : 0.8));
        else this.jawFallback = Math.max(this.jawFallback || 0, w);   // no mouth shapes at all: open the jaw bone
      }
      for (const v of VOWELS) set(v, out[v] || 0);
      set('blink', Math.min(1, blink + (face.blink || 0)));
      // game models blink with eyelid bones instead of face shapes
      if (!this.has('blink') && vrm.lids) { const b = Math.min(1, blink + (face.blink || 0)); for (const l of vrm.lids) l.bone.quaternion.copy(l.rest).multiply(l.q.identity().setFromAxisAngle(l.axis, l.max * b)); }
    }
    if (this.jawFallback !== undefined) {
      const jaw = this.vrm.humanoid.getNormalizedBoneNode('jaw');
      if (jaw) jaw.rotation.x = 0.25 * this.jawFallback;
      this.jawFallback = 0;
    }
    // Eyes look at the camera, with tiny saccades
    const lockG = this.eyeLock ? 0 : 1, gx = (this.sfx ? this.sfx.s.lookX * 0.35 : 0) * lockG, gy = (this.sfx ? this.sfx.s.lookY * 0.25 : 0) * lockG;   // a glance away while she thinks mid-sentence
    this.gaze.position.set(this.camera.position.x + 0.04 * Math.sin(t * 0.8) * lockG + gx, this.camera.position.y + 0.03 * Math.sin(t * 1.1) * lockG + gy, this.camera.position.z);
    if (this.gazeOff) this.gaze.position.add(this.gazeOff);
    // a small dip and lift (after you set her jiggle physics) so you can see how she settles
    if (this.nudgeAt != null || this._nudgeY) { const nt = this.nudgeAt != null ? (performance.now() - this.nudgeAt) / 1000 : 1, ny = nt < 0.5 ? -0.03 * Math.sin(Math.PI * nt / 0.25) * (nt < 0.25 ? 1 : 0.35) : 0;
      if (nt >= 0.5) this.nudgeAt = null; vrm.scene.position.y += ny - (this._nudgeY || 0); this._nudgeY = ny; }
    if (this.shakeAt != null || this._shk) {   // the wardrobe's "Shake" test: hop, sway, twist
      const st = this.shakeAt != null ? (performance.now() - this.shakeAt) / 1000 : 9, on = st < 1.6, e = on ? Math.sin(Math.PI * Math.min(1, st / 1.6)) : 0;
      const y = on ? 0.045 * Math.abs(Math.sin(2 * Math.PI * 1.9 * st)) * e : 0, x = on ? 0.03 * Math.sin(2 * Math.PI * 1.25 * st) * e : 0, ry = on ? 0.22 * Math.sin(2 * Math.PI * 1.25 * st + 1) * e : 0, o = this._shk || { x: 0, y: 0, ry: 0 };
      vrm.scene.position.x += x - o.x; vrm.scene.position.y += y - o.y; vrm.scene.rotation.y += ry - o.ry;
      this._shk = on ? { x, y, ry } : null; if (!on) this.shakeAt = null; }
    // Hair/cloth physics in small fixed steps: smooth swing even when the phone drops frames
    const sb = vrm.springBoneManager;
    if (sb) {
      vrm.springBoneManager = null; vrm.update(dt); vrm.springBoneManager = sb; this._helpers(vrm);
      if (this.softJig?.active) { vrm.scene.updateMatrixWorld(true); this.softJig.update(dt); }   // smart chest/glute physics, before the hair and cloth springs ride on it
      this.sbAcc = Math.min((this.sbAcc || 0) + dt, 0.1);
      const st = 1 / (this.sbHz || 90); while (this.sbAcc >= st) { sb.update(st); this.sbAcc -= st; }
    } else { vrm.update(dt); this._helpers(vrm); }
    aimEyes(this._eyeCtl, this.kickCam ? null : this.gaze.position, this.eyeLock ? 0.6 : 0.3);

    // Camera ease
    if (this.camTarget) {
      this.camBase = this.camBase || this.camera.position.clone();
      this.camBase.lerp(this.camTarget.pos, k(4));
      this.camLook.lerp(this.camTarget.look, k(4));
      const o = this.orbit;
      if (o && !o.drag) {   // springy return (slightly underdamped: a soft overshoot, then settles)
        const K = 38, C = 2 * Math.sqrt(K) * 0.62;
        o.vy += (-K * o.yaw - C * o.vy) * dt; o.vp += (-K * o.pitch - C * o.vp) * dt;
        o.yaw += o.vy * dt; o.pitch += o.vp * dt;
        if (Math.abs(o.yaw) < 1e-4 && Math.abs(o.vy) < 1e-3 && Math.abs(o.pitch) < 1e-4) { o.yaw = o.pitch = o.vy = o.vp = 0; }
      }
      if (o && (o.yaw || o.pitch)) {   // swing the camera around her, centred on her middle
        const pivot = _cv.set(this.camLook.x, this.camLook.y, 0), off = this.camBase.clone().sub(pivot);
        off.applyAxisAngle(_ax.set(1, 0, 0), -o.pitch).applyAxisAngle(_ay.set(0, 1, 0), -o.yaw);
        this.camera.position.copy(pivot).add(off);
      } else this.camera.position.copy(this.camBase);
      this.orbitView = o ? { yaw: o.yaw, pitch: o.pitch } : { yaw: 0, pitch: 0 };
      this.camera.lookAt(this.camLook);
      if (this.grabCam) this._grabCam(dt, k);
      if (this.kickCam) this._kickCam(dt, k);
      if (this.closeCam) this._closeCam(dt, k);
      if (this.camHook) this.camHook(dt);   // the dance floor's camera crew
      // How far "in" the camera is compared to the full-body shot: the page uses this to move the backdrop with her.
      const fullView = this.camera.aspect < 0.8 ? 2.3 : 1.9, fullDist = fullView / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
      this.view = { zoom: fullDist / Math.max(0.05, (this.camBase || this.camera.position).z), lookY: this.camLook.y - (this.headY || 1.4) * 0.52, maxZoom: fullView / 0.5 };
      if (this.bd) { const v = this.view, zt = Math.max(0, Math.min(1, (v.zoom - 1) / (v.maxZoom - 1))); const ie = this.bdIntro(); this.bd.blur.material.opacity = Math.max(Math.min(0.9, zt * 2.2) * 0.9, (1 - ie) * 0.95); /* lens blur when you zoom in: on in every quality mode */ if (!this.bd.pano) { for (const m of [this.bd.wall, this.bd.blur]) m.position.y = this.camLook.y; if (this.bd.cap) { const c = this.bd.cap.userData; this.bd.cap.position.y = this.camLook.y + this.bd.H / 2 - c.O * this.bd.H + c.T * this.bd.H / 2; } } else for (const m of this.bd.meshes) m.position.copy(this.camera.position); /* a panorama is a sky: it stays centred on the eye */ }
    }
    if (this.contact && this.bones?.hips) { const hp = this.bones.hips.getWorldPosition(_cv); this.contact.position.x = hp.x; this.contact.position.z = hp.z; }
    if (this.bdOld && !this.bd) this.bdIntro();
    this._stageTick(Math.min(0.1, dt));
    this._liftTick(dt);
    this.autoQuality();
    try { this._cardTick(dt); } catch { }
    this.renderer.render(this.scene, this.camera);
  }

  // The render loop must never die: one bad frame is logged and skipped.
  // Visual quality. 'auto' watches the real frame rate and moves between the levels below on its own.
  //   ultra: full screen sharpness, big soft shadows, extra-smooth hair physics
  //   medium: 1.5x sharpness, soft shadows (the standard look)
  //   low: 1x sharpness, no cast shadows (the soft contact shadow stays), lighter physics: smooth on any phone, saves battery
  setQuality(mode) { this.quality = mode || 'auto'; if (this.q) this.q.level = this.phone ? 2 : 1; this.applyQuality(); }
  autoQuality() {
    if ((this.quality || 'auto') !== 'auto') return;
    const now = performance.now(), q = this.q || (this.q = { last: now, n: 0, t0: now, level: this.phone ? 2 : 1, good: 0 });
    const d = now - q.last; q.last = now;
    if (d > 250) { q.n = 0; q.t0 = now; return; }   // app was in the background: don't count it
    q.n++;
    if (now - q.t0 < 2000) return;
    const fps = q.n * 1000 / (now - q.t0); q.n = 0; q.t0 = now;
    if (fps < 47 && q.level < 4) { q.level++; q.good = 0; this.applyQuality(); }
    else if (fps > 57) { if (++q.good >= 3 && q.level > 0) { q.level--; q.good = 0; this.applyQuality(); } }
    else q.good = 0;
  }
  applyQuality() {
    const dpr = devicePixelRatio || 1, mode = this.quality || 'auto';
    // auto levels: 0 ultra, 1 high, 2 medium, 3 lighter, 4 low
    const lv = mode === 'ultra' ? 0 : mode === 'medium' ? 2 : mode === 'low' ? 4 : (this.q ? this.q.level : (this.phone ? 2 : 1));
    const P = [
      { pr: Math.min(dpr, 3), sh: 2048, rad: 5, hz: 120 },
      { pr: Math.min(dpr, 2), sh: 1024, rad: 4, hz: 90 },
      { pr: Math.min(dpr, 1.5), sh: 1024, rad: 4, hz: 90 },
      { pr: Math.min(dpr, 1.25), sh: 512, rad: 3, hz: 75 },
      { pr: 1, sh: 0, rad: 0, hz: 60 },
    ][lv];
    this.renderer.setPixelRatio(P.pr);
    const sm = this.key.shadow;
    if (P.sh && sm.mapSize.x !== P.sh) { sm.mapSize.set(P.sh, P.sh); sm.map?.dispose(); sm.map = null; }
    sm.radius = P.rad; this.key.castShadow = !!P.sh; this.sbHz = P.hz; this.qLevel = lv;
    this.resize();
  }
  __step(dt) { this.paused = true; this.fixedDt = dt; this.update(); this.fixedDt = null; }   // test hook: one frame on a fixed clock
  start() { const loop = () => { try { if (!this.paused) this.update(); } catch (e) { if (!this._warned) { console.warn('frame error', e); this._warned = true; } } requestAnimationFrame(loop); }; loop(); }
}
