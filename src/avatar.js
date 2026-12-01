// Avatar engine: loads any VRM, then drives it through ONE standard vocabulary
// (emotions + mouth shapes + humanoid bones). Same code will run inside the
// Android/iOS app (WebView), so everything here is platform-neutral.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';


// Which motion-capture clip plays for each mood (added as clips arrive).
export const EMO_CLIPS = { angry: 'angry', sad: 'defeated', tired: 'defeated' };
// Idle groups per body style; the avatar rotates through them so it never looks frozen.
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
const VOWELS = ['aa', 'ih', 'ou', 'ee', 'oh'];
// Mouth opening per emotion: [gain, soft max]. Normal conversation is roughly half open at most.
const MOUTH = { neutral: [0.55, 0.5], relaxed: [0.5, 0.45], happy: [0.65, 0.6], shy: [0.4, 0.35], tired: [0.4, 0.35], sad: [0.45, 0.4], surprised: [0.8, 0.75], angry: [0.9, 0.85] };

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
  neutral: {}, happy: { happy: 1 }, angry: { angry: 1 }, sad: { sad: 1 },
  surprised: { surprised: 1 }, relaxed: { relaxed: 0.8 }, shy: { happy: 0.45, sad: 0.2 }, tired: { sad: 0.35, relaxed: 0.5, blink: 0.35 },
};

const _pq = new THREE.Quaternion(), _rq = new THREE.Quaternion(), _gq = new THREE.Quaternion(), _gw = new THREE.Vector3(), _gv = new THREE.Vector3();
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
  m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_pars_fragment>', WRAP_CHUNK); };
  m.customProgramCacheKey = () => 'softskin'; m.needsUpdate = true;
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
export class Avatar {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.phone = matchMedia('(pointer: coarse)').matches;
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
    key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 4;
    Object.assign(key.shadow.camera, { left: -1, right: 1, top: 2, bottom: -0.2, near: 0.1, far: 6 }); key.shadow.bias = -0.0005;
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;   // soft, and far cheaper than blurred VSM on phones
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.16 }));
    this.floor.rotation.x = -Math.PI / 2; this.floor.receiveShadow = true;
    this.scene.add(this.floor);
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

  async load(url, onProgress) {
    const loader = new GLTFLoader();
    loader.register(p => new VRMLoaderPlugin(p));
    const gltf = await loader.loadAsync(url, e => onProgress && e.total && onProgress(e.loaded / e.total));
    const vrm = gltf.userData.vrm;
    if (!vrm) throw new Error('Not a VRM file');
    if (this.vrm) { this.scene.remove(this.vrm.scene); VRMUtils.deepDispose(this.vrm.scene); }
    VRMUtils.removeUnnecessaryVertices(gltf.scene);
    if (VRMUtils.combineSkeletons) VRMUtils.combineSkeletons(gltf.scene);
    VRMUtils.rotateVRM0(vrm);
    let pbr = 0, mtoon = 0;
    vrm.scene.traverse(o => {
      o.frustumCulled = false; if (o.isMesh) o.castShadow = true;
      for (const m of [].concat(o.material || [])) {
        if (m.alphaTest > 0) m.alphaToCoverage = true;   // cut-out hair: soft edges via alpha-to-coverage
        if (m.isMToonMaterial) { m.toneMapped = false; mtoon++; }
        else if (m.isMeshStandardMaterial) { m.metalness = Math.min(m.metalness, 0.1); m.roughness = Math.max(m.roughness, 0.3); m.envMapIntensity = 1; pbr++; }
      }
    });
    // Realistic (game-style) models get a softer, warmer, more sculpted light: less flat fill, gentler reflections,
    // and they shadow themselves (under the chin, arms, chest) for depth. Anime models keep the bright, clean setup.
    this.realistic = pbr > mtoon;
    vrm.scene.traverse(o => { if (o.isMesh) o.receiveShadow = this.realistic; });
    this.key.shadow.normalBias = this.realistic ? 0.02 : 0;
    if (this.realistic) this.upgradeMaterials(vrm);
    this.applyLight();
    this.vrm = vrm; this._br = null; this._hair = null;
    this.S = vrm.meta?.metaVersion === '0' ? -1 : 1; // VRM0 has x/z axes mirrored after rotation
    this.scene.add(vrm.scene);
    if (vrm.lookAt) vrm.lookAt.target = this.gaze;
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
    // Modest skirt: stiffer, heavier skirt physics so spins and kicks don't flip it up.
    vrm.springBoneManager?.joints?.forEach(j => {
      if (/skirt|スカート/i.test(j.bone?.name || '')) { j.settings.stiffness = Math.max(j.settings.stiffness * 4, 2.5); j.settings.dragForce = Math.max(j.settings.dragForce, 0.7); j.settings.gravityPower = Math.max(j.settings.gravityPower, 0.6); j.settings.gravityDir?.set(0, -1, 0); }
    });
    vrm.springBoneManager?.reset();
    for (let i = 0; i < 90; i++) vrm.update(1 / 60); // let hair/skirt physics settle before showing
    this.headY = this.bones.head.getWorldPosition(new THREE.Vector3()).y;
    this.resize();
    return this.report();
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
        this.clips[d.name].userData = { pose: !!d.pose };
      } catch (e) { console.warn('anim failed', url, e); }
    }
    this.idles = (IDLE_SETS[this.bodyStyle || 'feminine'] || []).filter(n => this.clips[n]);
    if (!this.idles.length) this.idles = Object.keys(this.clips).slice(0, 1);
    this.idleClip = this.idles[0];
    this.updateBaseIdle();
    if (this.idleClip) this.play(this.idleClip, 0);
  }
  play(name, fade = 0.6) {
    const clip = this.clips?.[name]; if (!clip || !this.mixer) return;
    const next = this.mixer.clipAction(clip);
    if (this.action === next && next.isRunning()) return;
    next.reset().setLoop(THREE.LoopRepeat, Infinity); next.clampWhenFinished = false;
    next.setEffectiveTimeScale(1).setEffectiveWeight(1);
    if (this.action && this.action !== next) next.crossFadeFrom(this.action, fade, false); else next.fadeIn(fade);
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
    this.action.time = d > 8 ? Math.random() * (d - 5) : 0;   // long clips: start somewhere in the middle; it still only plays to the end once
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
    if (act && d) { act.time = Math.random() * d; act.setEffectiveTimeScale(0.94 + Math.random() * 0.1); }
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

  // Card portrait: 3/4 view from head to waist, transparent background, rendered off-screen at 2x and scaled down.
  snapshot(w = 300, h = 400) {
    if (!this.vrm) return null;
    const r = this.renderer, W = w * 2, H = h * 2;
    const head = this.bones.head.getWorldPosition(new THREE.Vector3());
    const cam = new THREE.PerspectiveCamera(22, w / h, 0.1, 30);
    // Frame from the very top of the model (hair, buns, hats) down to the waist, with a little headroom.
    const top = new THREE.Box3().setFromObject(this.vrm.scene).max.y + 0.03;
    const bottom = head.y - 0.46, tall = Math.max(0.55, top - bottom), dist = tall / (2 * Math.tan(THREE.MathUtils.degToRad(11)));
    const look = new THREE.Vector3(head.x, bottom + tall / 2, head.z);
    cam.position.set(look.x + dist * 0.3, look.y + 0.06, look.z + dist * 0.95); cam.lookAt(look);
    const rt = new THREE.WebGLRenderTarget(W, H); rt.texture.colorSpace = THREE.SRGBColorSpace; const floor = this.floor.visible; this.floor.visible = false; if (this.contact) this.contact.visible = false; if (this.bd) this.bd.meshes.forEach(m => m.visible = false);
    r.setRenderTarget(rt); r.setClearColor(0x000000, 0); r.clear(); r.render(this.scene, cam); r.setRenderTarget(null); this.floor.visible = floor; if (this.contact) this.contact.visible = true; if (this.bd) this.bd.meshes.forEach(m => m.visible = true);
    const px = new Uint8Array(W * H * 4); r.readRenderTargetPixels(rt, 0, 0, W, H, px); rt.dispose();
    const big = document.createElement('canvas'); big.width = W; big.height = H;
    const img = new ImageData(W, H); for (let y = 0; y < H; y++) img.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
    big.getContext('2d').putImageData(img, 0, 0);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(big, 0, 0, w, h);
    const url = c.toDataURL('image/webp', 0.86);
    return url.startsWith('data:image/webp') ? url : c.toDataURL('image/png');
  }

  // Your background picture as a big curved wall around her (a cylinder, 12 m away). At rest it fills the screen exactly
  // like a flat background; when the camera swings, it sweeps past like a real faraway place. Beyond the picture's edges
  // it continues as a mirror image, so there is never a gap. A blurred copy fades in when you zoom in on her (portrait look).
  async setBackdrop(url) {
    this.bdUrl = url;
    if (this.bd) { for (const m of this.bd.meshes) { this.scene.remove(m); m.geometry.dispose(); m.material.map?.dispose(); m.material.dispose(); } this.bd = null; }
    if (!url) return;
    const img = await new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = url; }).catch(() => null);
    if (!img || this.bdUrl !== url) return;
    const mk = (src, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(src, 0, 0, w, h); const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t; };
    const ia = img.naturalWidth / img.naturalHeight, maxW = 2048, sw = Math.min(maxW, img.naturalWidth), sh = Math.round(sw / ia);
    const sharp = mk(img, sw, sh), soft = mk(img, 40, Math.max(8, Math.round(40 / ia)));   // a tiny copy, stretched = a smooth blur
    const R = 12, geo = () => new THREE.CylinderGeometry(R, R, 1, 96, 1, true);
    const wall = new THREE.Mesh(geo(), new THREE.MeshBasicMaterial({ map: sharp, side: THREE.BackSide, toneMapped: false, depthWrite: false, fog: false }));
    const blur = new THREE.Mesh(geo(), new THREE.MeshBasicMaterial({ map: soft, side: THREE.BackSide, toneMapped: false, depthWrite: false, transparent: true, opacity: 0, fog: false }));
    blur.scale.setScalar(0.995); wall.renderOrder = -3; blur.renderOrder = -2;
    this.bd = { meshes: [wall, blur], wall, blur, ia, R };
    this.scene.add(wall, blur); this.fitBackdrop();
  }
  fitBackdrop() {
    const bd = this.bd; if (!bd) return;
    const camZ = (this.camBase || this.camera.position).z, D = bd.R + Math.max(0.5, camZ), vf = THREE.MathUtils.degToRad(this.camera.fov) / 2;
    const hh = D * Math.tan(vf) * 1.06, hw = hh * this.camera.aspect;   // what the screen shows on the wall (+6% margin)
    let H = 2 * hh, Wd = H * bd.ia; if (Wd < 2 * hw) { Wd = 2 * hw; H = Wd / bd.ia; }   // "cover", like a CSS background
    const f = Math.min(1, (Wd / bd.R) / (Math.PI * 2)), rows = 3;                     // the picture's share of the full circle
    for (const m of bd.meshes) {
      const t = m.material.map; t.repeat.set(-1 / f, rows); t.offset.set(1 + (0.5 - f / 2) / f, -(rows - 1) / 2); t.needsUpdate = true;
      m.scale.y = H * rows; m.position.set(0, (this.camLook ? this.camLook.y : 1.2), 0);
    }
  }
  // ---------- Touch physics. Every part of her can be tapped (a real push that bounces back) or held and dragged
  // (she follows your hand with muscle-like resistance, within human limits). Arms and legs use two-bone IK (elbows and
  // knees always bend the natural way), the torso bends and her head counter-balances to keep her eyes level, her hips
  // shift for balance, and her hair and chest springs get the push too. Everything layers on top of her animation.
  pos(n) { const b = this.bones[n]; return b ? b.getWorldPosition(new THREE.Vector3()) : null; }
  // Which part is under the finger, and where exactly (world point).
  touchAt(x, y) {
    if (!this.vrm) return null;
    const r = this.canvas.getBoundingClientRect(), ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1), this.camera);
    const P = n => this.pos(n), head = P('head'), neck = P('neck') || head, hips = P('hips'), spine = P('spine') || hips, chest = P('upperChest') || P('chest') || spine;
    if (!head || !hips) return null;
    const up = head.clone().sub(neck).normalize(), parts = [];
    parts.push(['head', head.clone().addScaledVector(up, 0.02), head.clone().addScaledVector(up, 0.15), 0.115]);
    parts.push(['chest', chest, neck, 0.15], ['belly', spine, chest, 0.14], ['pelvis', hips.clone().add(new THREE.Vector3(0, -0.08, 0)), spine, 0.16]);
    for (const s of ['left', 'right']) {
      const ua = P(s + 'UpperArm'), la = P(s + 'LowerArm'), hd = P(s + 'Hand'), ul = P(s + 'UpperLeg'), ll = P(s + 'LowerLeg'), ft = P(s + 'Foot'), to = P(s + 'Toes') || ft;
      if (ua && la) parts.push([s + 'UpperArm', ua, la, 0.06]); if (la && hd) parts.push([s + 'LowerArm', la, hd, 0.05]); if (hd) parts.push([s + 'Hand', hd, hd.clone().add(hd.clone().sub(la).setLength(0.09)), 0.06]);
      if (ul && ll) parts.push([s + 'UpperLeg', ul, ll, 0.095]); if (ll && ft) parts.push([s + 'LowerLeg', ll, ft, 0.065]); if (ft) parts.push([s + 'Foot', ft, to, 0.06]);
    }
    const hair = this.hairJoints(); for (let i = 0; i + 1 < hair.length; i++) parts.push(['hair', hair[i].pos, hair[i + 1].pos, 0.05]);
    // Judged on screen, sized for a thumb: each part's outline gets ~22 px of slop, and the part closest to the thumb wins
    // (if the thumb is right on two parts, the one nearer the camera wins).
    const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0);
    const toS = v => { const q = v.clone().project(this.camera); return { x: (q.x + 1) / 2 * r.width + r.left, y: (1 - q.y) / 2 * r.height + r.top, z: q.z }; };
    let best = null, bestScore = Infinity, bestZ = Infinity;
    for (const [name, p0, p1, rad] of parts) {
      const s0 = toS(p0), s1 = toS(p1), sx = s1.x - s0.x, sy = s1.y - s0.y, L2 = sx * sx + sy * sy;
      const t = L2 > 1e-6 ? Math.max(0, Math.min(1, ((x - s0.x) * sx + (y - s0.y) * sy) / L2)) : 0;
      const dist = Math.hypot(x - (s0.x + sx * t), y - (s0.y + sy * t));
      const mid = p0.clone().lerp(p1, t), edge = toS(mid.clone().addScaledVector(right, rad)), cm = toS(mid), prad = Math.hypot(edge.x - cm.x, edge.y - cm.y);
      const thr = prad + 22; if (dist > thr) continue;
      const inside = dist <= prad, score = inside ? 0 : (dist - prad) / 22;
      if (score < bestScore - 1e-6 || (score === 0 && bestScore === 0 && cm.z < bestZ)) { bestScore = score; bestZ = cm.z; best = { part: name, point: mid, along: t }; }
    }
    if (!best) return null;
    const front = this.camera.position.z > (best.part === 'pelvis' ? hips.z : spine.z);   // she faces +z: front = the side the camera is on
    best.zone = best.part === 'chest' ? (front ? 'chest' : 'back') : best.part === 'pelvis' ? (front ? 'hips' : 'butt') : best.part === 'belly' ? (front ? 'belly' : 'back')
      : /Hand/.test(best.part) ? 'hand' : /Arm/.test(best.part) ? 'arm' : /Foot/.test(best.part) ? 'foot' : /Leg/.test(best.part) ? 'leg' : best.part;
    return best;
  }
  hairJoints() {
    const sb = this.vrm?.springBoneManager; if (!sb) return [];
    if (!this._hair) { this._hair = []; sb.joints.forEach(j => { if (/^hair/i.test(j.bone.name) || /hair/i.test(j.bone.parent?.name || '')) this._hair.push(j); }); }
    return this._hair.map(j => ({ j, pos: j.bone.getWorldPosition(new THREE.Vector3()) }));
  }
  // Give the spring physics (hair, chest) a push near a point: they move with real momentum.
  nudgeSprings(point, dir, amount, radius = 0.14) {
    const sb = this.vrm?.springBoneManager; if (!sb) return;
    sb.joints.forEach(j => { const tail = j._currentTail; if (!tail || !j._prevTail) return; const d = tail.distanceTo(point); if (d < radius) j._prevTail.addScaledVector(dir, -amount * (1 - d / radius)); });
  }
  fxOf(part) { this.fx = this.fx || {}; return this.fx[part] || (this.fx[part] = { cur: new THREE.Vector3(), vel: new THREE.Vector3(), target: new THREE.Vector3(), active: false, peak: 0 }); }
  // Tap: a push into her body at that spot.
  pushAt(hit) {
    if (!hit) return; const fwd = this.camera.getWorldDirection(new THREE.Vector3()); fwd.y *= 0.3; fwd.normalize();
    const speed = { head: 0.9, chest: 0.65, belly: 0.6, pelvis: 0.55, hair: 0 }[hit.part] ?? (/Hand/.test(hit.part) ? 1.5 : /Arm/.test(hit.part) ? 1.2 : /Foot/.test(hit.part) ? 0.9 : 0.8);
    const tone = this.tone();
    if (hit.part !== 'hair') this.fxOf(hit.part).vel.addScaledVector(fwd, speed / tone);   // a soft body gives more, a tense one less
    this.nudgeSprings(hit.point, fwd, hit.part === 'hair' ? 0.03 : hit.part === 'chest' ? 0.022 : 0.012, hit.part === 'hair' ? 0.22 : 0.15);
    this.brace = Math.min(1, (this.brace || 0) + 0.35);   // repeated pushes: she braces
    this.reflexAt(hit, 0.7);
    this.activity();
  }
  // ---------- Muscle tone: how tense her body is right now. Tired or relaxed = loose (more sway, slower to recover),
  // angry = tense, surprised = quick; repeated pushes make her brace, which wears off over a couple of seconds.
  tone() {
    const w = this.emoW || {}, e = this.energy ?? 1;
    let t = 1 + 0.5 * (w.angry || 0) + 0.2 * (w.surprised || 0) - 0.4 * (w.tired || 0) - 0.25 * (w.relaxed || 0) - 0.2 * (w.sad || 0) - 0.1 * (w.shy || 0);
    t *= 0.75 + 0.25 * e; t *= 1 + 0.6 * (this.brace || 0);
    return Math.max(0.5, Math.min(2.2, t));
  }
  // ---------- Reflexes: the instant you touch her she flinches (shoulders tense, head pulls away, a blink), her eyes go
  // to the spot, and if it's her head or body the nearest free hand comes up to guard it.
  reflexAt(hit, strength = 1) {
    const now = performance.now() / 1000;
    this.reflex = { t0: now, point: hit.point.clone(), part: hit.part, k: strength };
    this.lookTouch = { point: hit.point.clone(), until: now + 0.9 };
    this.blinkW = Math.max(this.blinkW || 0, 0.9);
    if (/^(head|chest|belly|pelvis)$/.test(hit.part)) {
      const side = hit.point.x >= (this.pos('hips')?.x ?? 0) ? 'left' : 'right', busyArm = this.grab && /Arm|Hand/.test(this.grab.part) && this.grab.part.startsWith(side);
      const s = busyArm ? (side === 'left' ? 'right' : 'left') : side;
      this.guard = { side: s, point: hit.point.clone(), t0: now, hold: !!this.grab, until: now + (this.grab ? 99 : 0.7) };
    }
  }
  applyReflexes(dt) {
    const now = performance.now() / 1000, UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);
    const r = this.reflex;
    if (r) {   // flinch: a fast tense, then it melts away (~0.45 s)
      const a = now - r.t0; if (a > 0.45) this.reflex = null;
      else {
        const env = (a < 0.06 ? a / 0.06 : Math.exp(-(a - 0.06) * 7)) * r.k, away = this.pos('head').sub(r.point).setY(0);
        this.turnWorld('leftShoulder', new THREE.Vector3(0, 0, 1), 0.12 * env); this.turnWorld('rightShoulder', new THREE.Vector3(0, 0, 1), -0.12 * env);
        if (away.lengthSq() > 1e-6 && r.part !== 'head') this.turnWorld('neck', new THREE.Vector3().crossVectors(UP, away.normalize()), 0.1 * env);
        this.turnWorld('head', X, -0.06 * env);
      }
    }
    const g = this.guard;
    if (g) {   // the guarding hand: comes up fast, stays while you hold her, then goes back
      if (!g.hold && now > g.until + 0.5) { this.guard = null; }
      else {
        if (g.hold && !this.grab) { g.hold = false; g.until = now; }
        const up = Math.min(1, (now - g.t0) / 0.18), down = g.hold ? 1 : Math.max(0, 1 - Math.max(0, now - g.until) / 0.5), w = up * down;
        const fwd = new THREE.Vector3(0, 0, 1), endN = g.side + 'Hand', hand = this.pos(endN);
        if (hand && w > 0.01) {
          const aim = (this.grab?.hit?.point ? this.grab.hit.point.clone().add(this.fx?.[this.grab.part]?.cur || new THREE.Vector3()) : g.point).clone().addScaledVector(fwd, 0.07);
          const sx = g.side === 'left' ? 1 : -1;
          this.ikSafe(g.side + 'UpperArm', g.side + 'LowerArm', endN, hand.clone().lerp(aim, w * 0.85), new THREE.Vector3(0.8 * sx, -0.5, -0.6).normalize(), 0.045, tag => /Thigh|Shin/.test(tag));
        }
      }
    }
    if (this.brace) this.brace = Math.max(0, this.brace - dt * 0.45);
  }
  // Hold and drag.
  grabStart(x, y, hit) {
    if (!hit || !this.vrm) return false;
    const n = this.camera.getWorldDirection(new THREE.Vector3()).negate(), plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, hit.point);
    const p0 = this.rayPlane(x, y, plane); if (!p0) return false;
    const MAX = { head: 0.16, chest: 0.12, belly: 0.1, pelvis: 0.1, hair: 0.45 }[hit.part] ?? (/Arm|Hand/.test(hit.part) ? 0.34 : /Foot/.test(hit.part) ? 0.2 : 0.3);
    this.grab = { hit, part: hit.part, plane, p0, max: MAX, t0: performance.now() };
    const f = this.fxOf(hit.part); f.active = true; f.peak = 0; f.target.set(0, 0, 0);
    this.reflexAt(hit, 0.5); this.activity(); return true;
  }
  rayPlane(x, y, plane) {
    const r = this.canvas.getBoundingClientRect(), ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1), this.camera);
    return ray.ray.intersectPlane(plane, new THREE.Vector3());
  }
  grabMove(x, y) {
    const g = this.grab; if (!g) return;
    const p = this.rayPlane(x, y, g.plane); if (!p) return;
    const D = p.sub(g.p0), len = D.length(), f = this.fxOf(g.part);
    f.target.copy(D).multiplyScalar(len > 1e-6 ? g.max * Math.tanh(len / g.max) / len : 0);   // the further you pull, the harder she resists
    f.peak = Math.max(f.peak, f.target.length());
    if (g.part === 'hair') this.hairPull = { point: g.hit.point.clone().add(f.target), along: g.hit.along };
  }
  grabEnd() {
    const g = this.grab; if (!g) return null; this.grab = null; this.hairPull = null;
    const f = this.fxOf(g.part); f.active = false; f.target.set(0, 0, 0);
    return { part: g.part, zone: g.hit.zone, peak: f.peak, down: f.cur.y < -0.04, ms: performance.now() - g.t0 };
  }
  turnWorld(name, axis, angle) {   // rotate a bone about a world axis, on top of whatever it's doing
    const b = this.bones[name]; if (!b || !angle) return;
    _rq.setFromAxisAngle(axis, angle); this.turnWorldQ(name, _rq);
  }
  turnWorldQ(name, q) {
    const b = this.bones[name]; if (!b) return;
    b.parent.getWorldQuaternion(_pq); _gq.copy(_pq).invert().multiply(q).multiply(_pq); b.quaternion.premultiply(_gq); b.updateMatrixWorld(true);
  }
  // Her own body as simple shapes (head, chest, breasts, belly, pelvis, thighs, shins), rebuilt from the bones each frame,
  // so a limb you drag slides along her body instead of going through it.
  bodyShapes() {
    const k = (this.hipsWorldH || 0.95) / 0.95, P = n => this.pos(n), out = [];
    const q = new THREE.Quaternion(), fwd = new THREE.Vector3(0, 0, 1);
    if (this.bones.upperChest || this.bones.chest) (this.bones.upperChest || this.bones.chest).getWorldQuaternion(q), fwd.applyQuaternion(q);
    const cap = (a, b, r, tag) => a && b && out.push({ a, b, r: r * k, tag });
    const hips = P('hips'), spine = P('spine') || hips, chest = P('upperChest') || P('chest') || spine, neck = P('neck'), head = P('head');
    cap(hips.clone().add(new THREE.Vector3(0, -0.04 * k, 0)), spine, 0.135, 'pelvis');
    cap(spine, chest, 0.115, 'belly');
    cap(chest.clone().addScaledVector(fwd, 0.02 * k), neck || chest, 0.125, 'chest');
    if (head) cap(head.clone().add(new THREE.Vector3(0, 0.07 * k, 0)), head.clone().add(new THREE.Vector3(0, 0.1 * k, 0)), 0.1, 'head');
    for (const s of ['left', 'right']) {
      this._br = this._br || {}; if (!(s in this._br)) this._br[s] = this.vrm.scene.getObjectByName(s + 'Breast') || null; const br = this._br[s];
      if (br) { const c = br.getWorldPosition(new THREE.Vector3()).addScaledVector(fwd, 0.045 * k); cap(c, c, 0.07, s + 'Chest'); }
      else { const c = chest.clone().addScaledVector(fwd, 0.06 * k).add(new THREE.Vector3((s === 'left' ? 0.06 : -0.06) * k, -0.04 * k, 0)); cap(c, c, 0.065, s + 'Chest'); }
      cap(P(s + 'UpperLeg'), P(s + 'LowerLeg'), 0.075, s + 'Thigh'); cap(P(s + 'LowerLeg'), P(s + 'Foot'), 0.055, s + 'Shin');
    }
    return out;
  }
  // Push a point (with its own radius) out of her body shapes. Returns how far it had to move.
  pushOut(p, r, shapes, skip = () => false) {
    let moved = 0; const c = new THREE.Vector3(), ab = new THREE.Vector3();
    for (let it = 0; it < 2; it++) for (const s of shapes) {
      if (skip(s.tag)) continue;
      ab.subVectors(s.b, s.a); const L = ab.lengthSq(), t = L > 1e-8 ? Math.max(0, Math.min(1, p.clone().sub(s.a).dot(ab) / L)) : 0;
      c.copy(s.a).addScaledVector(ab, t); const d = p.distanceTo(c), min = s.r + r;
      if (d < min) { const n = d > 1e-5 ? p.clone().sub(c).divideScalar(d) : new THREE.Vector3(0, 0, 1); p.copy(c).addScaledVector(n, min); moved += min - d; }
    }
    return moved;
  }
  // Two-bone IK with her body in the way: the end (hand/foot) target stays outside her, the elbow/knee points away from her,
  // and if any part of the limb still dips into her body the target is pushed out and the limb is solved again.
  ikSafe(upper, lower, end, target, poleHint, r, skip) {
    const shapes = this.bodyShapes(), toCam = this.camera.position.clone().sub(target).setY(0).normalize();
    const out = (p, rr) => {   // leave her body toward you (a hand across her slides over her front, not through or behind her)
      let n = 0; while (n++ < 40 && this.pushOut(p.clone(), rr, shapes, skip) > 0.001) p.addScaledVector(toCam, 0.008); this.pushOut(p, rr, shapes, skip); };
    out(target, r);
    // The elbow/knee can sit anywhere on a circle around the shoulder->hand line. Try 12 spots, keep the one where the
    // whole limb stays outside her body; among clear ones prefer the natural direction (the hint: out, down, back).
    const A = this.pos(upper), l1 = A.distanceTo(this.pos(lower)), l2 = this.pos(lower).distanceTo(this.pos(end));
    const limbDepth = (B, C) => { let dpt = 0; for (const [p0, p1, rr, from] of [[A, B, r * 1.1, 0.4], [B, C, r, 0]]) for (let i = 0; i <= 4; i++) dpt = Math.max(dpt, this.pushOut(p0.clone().lerp(p1, from + (1 - from) * i / 4), rr, shapes, skip)); return dpt; };
    const solve = T => {   // best elbow spot for this target, and how deep the limb would still be inside her
      const AT = T.clone().sub(A); const d = Math.max((l1 + l2) * 0.3, Math.min((l1 + l2) * 0.995, AT.length())), tdir = AT.normalize();
      const a = (l1 * l1 + d * d - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), C = A.clone().addScaledVector(tdir, d);
      const base = poleHint.clone().addScaledVector(tdir, -poleHint.dot(tdir)); if (base.lengthSq() < 1e-8) base.set(0, -1, 0).addScaledVector(tdir, -tdir.y); base.normalize();
      let best = { score: Infinity, depth: 0, pole: base };
      for (let k = 0; k < 12; k++) {
        const ang = (k < 6 ? k : 6 - k) * Math.PI / 6, pl = base.clone().applyAxisAngle(tdir, ang), B = A.clone().addScaledVector(tdir, a).addScaledVector(pl, h);
        const dpt = limbDepth(B, C), score = dpt * 40 + Math.abs(ang) * 0.02;
        if (score < best.score) best = { score, depth: dpt, pole: pl };
      }
      return best;
    };
    const CLEAR = 0.012;   // a light touch against soft tissue is fine
    let res = solve(target);
    if (res.depth > CLEAR) {   // can't get there without going through her: follow your finger only as far as her body allows
      const start = this.pos(end); let lo = 0, hi = 1, keep = solve(start);
      for (let i = 0; i < 6; i++) { const m = (lo + hi) / 2, r2 = solve(start.clone().lerp(target, m)); if (r2.depth <= CLEAR) { lo = m; keep = r2; } else hi = m; }
      target.copy(start.lerp(target, lo)); res = keep;
    }
    const pole = res.pole;
    this.ik(upper, lower, end, target, pole, true);
  }
  // Two-bone IK: move the end (hand / foot) toward a target; the middle joint (elbow / knee) keeps bending the way it already bends.
  ik(upper, lower, end, target, poleHint, force = false) {
    const A = this.pos(upper), B = this.pos(lower), C = this.pos(end); if (!A || !B || !C) return;
    const l1 = A.distanceTo(B), l2 = B.distanceTo(C), reach = l1 + l2;
    const AT = target.clone().sub(A); let d = AT.length(); if (d < 1e-5) return;
    d = Math.max(reach * 0.3, Math.min(reach * 0.995, d)); const tdir = AT.normalize();
    const n = C.clone().sub(A).normalize(); let pole = B.clone().sub(A); pole.addScaledVector(n, -pole.dot(n));
    if (force || pole.lengthSq() < 1e-6) pole.copy(poleHint); else pole.normalize().multiplyScalar(0.5).addScaledVector(poleHint, 0.5);
    pole.addScaledVector(tdir, -pole.dot(tdir)); if (pole.lengthSq() < 1e-8) return; pole.normalize();
    const a = (l1 * l1 + d * d - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    const B2 = A.clone().addScaledVector(tdir, a).addScaledVector(pole, h);
    this.turnWorldQ(upper, _rq.setFromUnitVectors(B.clone().sub(A).normalize(), B2.clone().sub(A).normalize()));
    const B3 = this.pos(lower), C3 = this.pos(end), T = A.clone().addScaledVector(tdir, d);
    this.turnWorldQ(lower, _rq.setFromUnitVectors(C3.sub(B3).normalize(), T.sub(B3).normalize()));
  }
  applyFx(dt) {
    if (!this.fx) return;
    const UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);
    const lean = (d, len, shares, k = 1.2) => {   // bend a chain toward d (horizontal part), spread over bones
      const dh = new THREE.Vector3(d.x, 0, d.z), lh = dh.length(); if (lh < 1e-5) return 0;
      const ang = Math.min(0.5, Math.atan2(lh, len) * k), axis = new THREE.Vector3().crossVectors(UP, dh).normalize();
      for (const [n, f] of shares) this.turnWorld(n, axis, ang * f); return ang;
    };
    for (const [part, f] of Object.entries(this.fx)) {
      const limb = /Arm|Hand|Leg|Foot/.test(part), tone = this.tone(), K = (f.active ? 140 : limb ? 48 : 58) * tone, Z = f.active ? 0.9 : (limb ? 0.38 : 0.42) * (0.8 + 0.2 * tone);
      const C = 2 * Math.sqrt(K) * Z, n = Math.max(1, Math.ceil(dt / (1 / 240))), h = dt / n;   // small steps: stable on slow frames too
      for (let k = 0; k < n; k++) { _gv.copy(f.target).sub(f.cur).multiplyScalar(K).addScaledVector(f.vel, -C); f.vel.addScaledVector(_gv, h); f.cur.addScaledVector(f.vel, h); }
      if (!f.active && f.cur.lengthSq() < 1e-8 && f.vel.lengthSq() < 1e-6) { delete this.fx[part]; continue; }
      const d = f.cur, hipY = this.pos('hips').y, hLen = Math.max(0.3, this.pos('head').y - hipY);
      if (part === 'head') {
        lean(d, hLen, [['hips', -0.14], ['spine', 0.2], ['chest', 0.2], ['upperChest', 0.2], ['neck', 0.28], ['head', 0.26]], 1.25);
        this.turnWorld('head', UP, Math.max(-0.35, Math.min(0.35, d.x * 2.4)) * 0.6);
        if (d.y < 0) { const s = Math.min(1, -d.y / 0.14); this.turnWorld('neck', X, 0.22 * s); this.turnWorld('head', X, 0.18 * s); this.turnWorld('chest', X, 0.08 * s); this.squat(s * 0.9); }
        else if (d.y > 0) { const s = Math.min(1, d.y / 0.14); this.turnWorld('neck', X, -0.16 * s); this.turnWorld('head', X, -0.14 * s); this.turnWorld('upperChest', X, -0.05 * s); }
      } else if (part === 'chest') {   // pushed at the chest: the upper body gives way, hips come forward a touch, eyes stay level
        const a = lean(d, hLen * 0.75, [['hips', -0.12], ['spine', 0.3], ['chest', 0.35], ['upperChest', 0.35]], 1.1);
        if (a) lean(d, hLen, [['neck', -0.25], ['head', -0.2]], 1.1 * a / Math.max(a, 1e-3));
        if (d.y) { this.turnWorld('upperChest', X, -d.y * 1.2); this.turnWorld('neck', X, d.y * 0.6); }
      } else if (part === 'belly') {   // pushed at the belly: hips go back with the push, she curls forward around it
        this.bones.hips.position.x += d.x * 0.45; this.bones.hips.position.z += d.z * 0.45;
        lean(d.clone().negate(), hLen * 0.7, [['spine', 0.45], ['chest', 0.35], ['upperChest', 0.2]], 1.0);
        lean(d, hLen, [['neck', 0.3], ['head', 0.2]], 0.8);
      } else if (part === 'pelvis') {   // hips shift, the upper body balances over them
        this.bones.hips.position.x += d.x * 0.55; this.bones.hips.position.z += d.z * 0.55; this.bones.hips.position.y += Math.min(0, d.y) * 0.3;
        lean(d, hLen, [['hips', 0.18]], 1.0); lean(d.clone().negate(), hLen, [['spine', 0.35], ['chest', 0.3], ['upperChest', 0.2], ['neck', 0.15]], 1.0);
        if (d.y < 0) this.squat(Math.min(1, -d.y / 0.1) * 0.6);
      } else if (part === 'hair') {   // handled by the spring physics below
      } else {
        const s = part.startsWith('left') ? 'left' : 'right', arm = /Arm|Hand/.test(part);
        const along = this.grab?.part === part ? this.grab.hit.along : 0.7;
        const lever = /Hand|Foot/.test(part) ? 1 : /Upper/.test(part) ? 1 / Math.max(0.3, along * 0.5) : 1 / Math.max(0.45, 0.5 + along * 0.5);
        const endN = arm ? s + 'Hand' : s + 'Foot', end = this.pos(endN), t = end.clone().addScaledVector(d, Math.min(2.4, lever));
        if (!arm) t.y = Math.max(t.y, end.y - 0.005);   // never through the floor
        if (/Foot/.test(part)) {   // ankle tilt first (limited), a little of the leg follows
          this.turnWorld(endN, X, Math.max(-0.45, Math.min(0.45, -d.y * 3.5))); this.turnWorld(endN, UP, Math.max(-0.4, Math.min(0.4, d.x * 3)));
          const other = s === 'left' ? 'right' : 'left';
          this.ikSafe(s + 'UpperLeg', s + 'LowerLeg', endN, end.clone().addScaledVector(d, 0.45), new THREE.Vector3(0, 0, 1), 0.05, tag => !tag.startsWith(other));
        } else if (arm) {
          const sx = s === 'left' ? 1 : -1;   // elbows prefer to point out, down and back: arms wrap around her, never through
          this.ikSafe(s + 'UpperArm', s + 'LowerArm', endN, t, new THREE.Vector3(0.8 * sx, -0.5, -0.6).normalize(), 0.045, tag => /Thigh|Shin/.test(tag));
          lean(d, hLen, [['spine', 0.12], ['chest', 0.12], ['upperChest', 0.1]], 0.6);   // a strong pull tugs her body along a little
        } else {
          const other = s === 'left' ? 'right' : 'left';
          this.ikSafe(s + 'UpperLeg', s + 'LowerLeg', endN, t, new THREE.Vector3(0, 0, 1), 0.055, tag => !tag.startsWith(other));   // only the other leg can be in the way
          lean(d.clone().negate(), hLen, [['hips', 0.2], ['spine', 0.15], ['chest', 0.1]], 0.7);   // she balances on the other leg
        }
      }
    }
    if (this.hairPull) {   // hair follows your finger through its own physics
      const hj = this.hairJoints(), n = hj.length;
      hj.forEach(({ j }, i) => { if (!j._currentTail) return; const w = Math.max(0, 1 - Math.abs(i / Math.max(1, n - 1) - this.hairPull.along) * 2.2); if (w <= 0) return;
        const pull = this.hairPull.point.clone().sub(j._currentTail).multiplyScalar(0.06 * w); j._prevTail.sub(pull); });
    }
  }
  // ---------- Balance: if a push moves her weight too far from her feet, she takes a quick step to catch herself
  // (the foot lifts in an arc and lands where her weight went), holds a moment, then steps back.
  balance(dt) {
    const now = performance.now() / 1000;
    const shift = new THREE.Vector3();
    for (const [p, w] of [['head', 0.35], ['chest', 0.6], ['belly', 0.5], ['pelvis', 0.9]]) { const f = this.fx?.[p]; if (f) shift.addScaledVector(f.cur, w).addScaledVector(f.vel, w * 0.08); }
    shift.y = 0;
    const st = this.step;
    if (!st && shift.length() > 0.075 && now - (this.lastStep || 0) > 1.2) {
      const dir = shift.clone().normalize(), hips = this.pos('hips'), L = this.pos('leftFoot'), R = this.pos('rightFoot');
      const side = (L.clone().sub(hips).dot(dir) >= R.clone().sub(hips).dot(dir)) ? 'left' : 'right';   // the foot already on that side steps
      this.step = { side, off: dir.multiplyScalar(Math.min(0.15, shift.length() * 1.4)), t0: now };
      this.lastStep = now; this.onBalance && this.onBalance('step');
    }
    const s = this.step; if (!s) return;
    const a = now - s.t0, T1 = 0.3, HOLD = 1.1, T2 = 0.35;
    let k, lift;   // how far along the step (0..1) and how high the foot is
    if (a < T1) { k = a / T1; lift = Math.sin(Math.PI * k); }
    else if (a < T1 + HOLD) { k = 1; lift = 0; }
    else if (a < T1 + HOLD + T2) { const b = (a - T1 - HOLD) / T2; k = 1 - b; lift = Math.sin(Math.PI * b) * 0.7; }
    else { this.step = null; return; }
    k = k * k * (3 - 2 * k);
    const endN = s.side + 'Foot', foot = this.pos(endN), other = s.side === 'left' ? 'right' : 'left';
    const tgt = foot.clone().addScaledVector(s.off, k).add(new THREE.Vector3(0, 0.07 * lift, 0));
    this.ikSafe(s.side + 'UpperLeg', s.side + 'LowerLeg', endN, tgt, new THREE.Vector3(0, 0, 1), 0.05, tag => !tag.startsWith(other));
    this.bones.hips.position.x += s.off.x * 0.45 * k; this.bones.hips.position.z += s.off.z * 0.45 * k;   // her weight follows onto the new stance
  }
  // Feet stay planted: whatever our pushes did to her hips, a standing foot goes back to where the animation put it
  // (the knee and hip bend to make up the difference). Not the foot that's stepping or being held.
  plantFeet() {
    const f0 = this._feet0; if (!f0) return;
    for (const s of ['left', 'right']) {
      if (this.step?.side === s || (this.grab && this.grab.part.startsWith(s) && /Leg|Foot/.test(this.grab.part)) || this.fx?.[s + 'Foot'] || this.fx?.[s + 'LowerLeg'] || this.fx?.[s + 'UpperLeg']) continue;
      const now = this.pos(s + 'Foot'); if (now.distanceTo(f0[s]) > 0.003) this.ik(s + 'UpperLeg', s + 'LowerLeg', s + 'Foot', f0[s].clone(), new THREE.Vector3(0, 0, 1));
    }
  }
  squat(s) {   // knees soften, hips lower, feet stay flat
    const X = new THREE.Vector3(1, 0, 0);
    for (const side of ['left', 'right']) { this.turnWorld(side + 'UpperLeg', X, -0.26 * s); this.turnWorld(side + 'LowerLeg', X, 0.5 * s); this.turnWorld(side + 'Foot', X, -0.24 * s); }
    this.bones.hips.position.y -= 0.035 * s;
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
  // One-off performance (dance, wave...). Ends exactly at the end of a loop (never mid-move),
  // then optionally plays a follow-up (e.g. a blown kiss) before settling back to idle.
  perform(name, loops, then) {
    const clip = this.clips?.[name]; if (!clip) return false;
    this.performing = name; this.perfThen = then || null; this.momentPlaying = null;
    this.perfLoops = 1;   // every dance/gesture plays exactly once
    this.play(name, 0.6);
    this.setFraming('full');
    return true;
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
    const then = this.perfThen; this.perfThen = null;
    if (then && this.clips[then]) { this.performing = then; this.playOnce(then, 0.5, () => this.stopPerform()); }
    else this.stopPerform();
  }
  stopPerform() {
    if (!this.performing) return;
    clearTimeout(this.perfT); this.performing = null; this.setFraming('upper');
    if (this.showTired && this.clips.idle_tired_wobbly) { this.showTired = false; this.momentPlaying = 'idle_tired_wobbly'; this.playOnce('idle_tired_wobbly', 0.6, () => this.backToIdle(0.9)); }
    else if (this.clips.idle_shift_weight && Math.random() < 0.5) { this.momentPlaying = 'idle_shift_weight'; this.playOnce('idle_shift_weight', 0.6, () => this.backToIdle(0.8)); }
    else this.backToIdle(0.9 + Math.random() * 0.5);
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
    const loud = this.loud || 0; g += 0.3 * loud; c = Math.min(1, c + 0.35 * loud);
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
  setLightMood(s, pic) { this.lastLight = [s, pic]; this.applyLight(); }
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
    this.rimBase = rimCol;
    this.rimTarget = this.rimTarget || rimCol.clone(); this.rimTarget.copy(this.moodCol ? rimCol.clone().lerp(this.moodCol, 0.7) : rimCol);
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

  update() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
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
      for (const n in this.bones) { const b = this.bones[n]; if (b) (this.cleanQ[n] || (this.cleanQ[n] = b.quaternion.clone())).copy(b.quaternion); } this.since = (this.since || 0) + dt;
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

    const touching = this.fx && Object.keys(this.fx).length || this.step;
    if (touching) this._feet0 = { left: this.pos('leftFoot'), right: this.pos('rightFoot') };   // where the animation put her feet
    this.applyFx(dt);
    this.balance(dt);
    this.applyReflexes(dt);
    if (touching) this.plantFeet();

    // ---- Face
    const em = vrm.expressionManager;
    if (em) {
      const face = {};
      const speakingDamp = 1 - 0.35 * tk;
      for (const e of EMOTIONS) {
        const w = this.emoW[e] * this.intensity;
        for (const [x, v] of Object.entries(FACES[e])) face[x] = (face[x] || 0) + v * w * speakingDamp;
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
      // Yawn: the body clip has no face, so open the mouth and narrow the eyes while the hand is at the mouth (3–6 s).
      if (this.momentPlaying === 'idle_yawn' && this.action && this.action.getClip() === this.clips.idle_yawn) {
        const tt = this.action.time, sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
        const w = sm(2.7, 3.4, tt) * (1 - sm(5.4, 6.2, tt));
        face.aa = Math.max(face.aa || 0, w * 0.95); face.blink = Math.max(face.blink || 0, w * 0.65); face.happy = (face.happy || 0) * (1 - w);
      }
      if (this.poke > 0.5) face.surprised = Math.max(face.surprised || 0, 0);
      const set = (n, w) => { if (this.has(n)) em.setValue(n, Math.min(1, Math.max(0, w))); };
      for (const n of ['happy', 'angry', 'sad', 'surprised', 'relaxed']) set(n, face[n] || 0);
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
    }
    if (this.jawFallback !== undefined) {
      const jaw = this.vrm.humanoid.getNormalizedBoneNode('jaw');
      if (jaw) jaw.rotation.x = 0.25 * this.jawFallback;
      this.jawFallback = 0;
    }
    // Eyes look at the camera, with tiny saccades
    if (this.lookTouch && performance.now() / 1000 < this.lookTouch.until) this.gaze.position.copy(this.lookTouch.point);   // her eyes go to where you touched her
    else this.gaze.position.set(this.camera.position.x + 0.04 * Math.sin(t * 0.8), this.camera.position.y + 0.03 * Math.sin(t * 1.1), this.camera.position.z);
    // Hair/cloth physics in small fixed steps: smooth swing even when the phone drops frames
    const sb = vrm.springBoneManager;
    if (sb) {
      vrm.springBoneManager = null; vrm.update(dt); vrm.springBoneManager = sb;
      this.sbAcc = Math.min((this.sbAcc || 0) + dt, 0.1);
      const st = 1 / (this.sbHz || 90); while (this.sbAcc >= st) { sb.update(st); this.sbAcc -= st; }
    } else vrm.update(dt);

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
      // How far "in" the camera is compared to the full-body shot: the page uses this to move the backdrop with her.
      const fullView = this.camera.aspect < 0.8 ? 2.3 : 1.9, fullDist = fullView / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
      this.view = { zoom: fullDist / Math.max(0.05, (this.camBase || this.camera.position).z), lookY: this.camLook.y - (this.headY || 1.4) * 0.52, maxZoom: fullView / 0.5 };
      if (this.bd) { const v = this.view, zt = Math.max(0, Math.min(1, (v.zoom - 1) / (v.maxZoom - 1))); this.bd.blur.material.opacity = Math.min(0.9, zt * 2.2) * 0.9; /* lens blur when you zoom in: on in every quality mode */ for (const m of this.bd.meshes) m.position.y = this.camLook.y; }
    }
    if (this.contact && this.bones?.hips) { const hp = this.bones.hips.getWorldPosition(_cv); this.contact.position.x = hp.x; this.contact.position.z = hp.z; }
    this.autoQuality();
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
  start() { const loop = () => { try { this.update(); } catch (e) { if (!this._warned) { console.warn('frame error', e); this._warned = true; } } requestAnimationFrame(loop); }; loop(); }
}
