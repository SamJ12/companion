// Karaoke: the microphone in her hand. She sings into it, and when it is your turn she holds it out to you.
// Her dance keeps running underneath; only her right arm, hand and fingers are led to the microphone, on top of whatever
// the animation does (called from the engine's frame, after gestures and body contact, before the head turns to you).
// Works on every rig: positions come from her own bones and measures. The engine's three classes are taken from the stage.
import { grip, lips as lipsOf } from './karaoke-grip.js?v=61323';
const ease = t => t * t * (3 - 2 * t), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const FINGERS = ['Index', 'Middle', 'Ring', 'Little'], JOINTS = ['Proximal', 'Intermediate', 'Distal'];

export function createMic(avatar) {
  const V3 = avatar.camera.position.constructor, Q4 = avatar.camera.quaternion.constructor, M4 = avatar.camera.matrix.constructor, V = () => new V3(), Q = () => new Q4();
  const t = { S: V(), E: V(), W: V(), head: V(), hq: Q(), root: Q(), up: V(), fwd: V(), right: V(), mouth: V(), cam: V(), grip: V(), to: V(), axis: V(), fing: V(), palm: V(), pole: V(), d: V(), u: V(), l: V(), zu: V(), zl: V(), x: V(), y: V(), z: V(), m: new M4(), q: Q(), p: Q(), n: V() };
  let mesh = null, on = 0, want = 0, give = 0, giveTo = 0, ring = null, kept = null, vrm = null, time = 0, beat = 0, held = null, down = 1, downTo = 1, look = .65, low = 0, lowTo = 0;

  /* ---------- the microphone itself: turned on a lathe, lit by its own small studio ---------- */
  function build() {
    const U = avatar.stageFx?.userData; if (!U?.dust || !U.bg) return null; const Mesh = U.bg.constructor, Shader = U.bg.material.constructor, Geo = U.dust.geometry.constructor, Attr = U.dust.geometry.attributes.position.constructor, Color = avatar.stageCol.A.constructor;
    // radius along the length, from the end of the handle (0) to the top of the grille (1); part: 0 handle, 1 ring, 2 grille
    const P = [[0, 0, 0], [.0085, 0, 0], [.0105, .002, 0], [.0112, .012, 0], [.0125, .06, 0], [.0148, .118, 0], [.0162, .134, 0], [.0176, .137, 0]], G = [];
    P.push([.0205, .1385, 1], [.0212, .141, 1], [.0212, .1455, 1], [.0205, .148, 1]);
    for (let i = 0; i <= 14; i++) { const a = -.72 + (Math.PI / 2 + .72) * i / 14; G.push([.0262 * Math.cos(a), .1665 + .0262 * Math.sin(a), 2]); } P.push(...G); P.at(-1)[0] = 0;
    const N = 28, pos = [], nor = [], uv = [], idx = [];
    P.forEach(([r, y, k], i) => { let a = P[i - 1], b = P[i + 1]; if (!a || a[2] !== k) a = P[i]; if (!b || b[2] !== k) b = P[i]; const dr = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dr, dy) || 1; for (let j = 0; j <= N; j++) { const w = j / N * 2 * Math.PI, c = Math.cos(w), s = Math.sin(w); pos.push(r * c, y, r * s); nor.push(dy / L * c, -dr / L, dy / L * s); uv.push(j / N, k + clamp(i / P.length, 0, .98)); } });
    for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new Geo(); g.setAttribute('position', new Attr(new Float32Array(pos), 3)); g.setAttribute('normal', new Attr(new Float32Array(nor), 3)); g.setAttribute('uv', new Attr(new Float32Array(uv), 2)); g.setIndex(idx);
    const mat = new Shader({ uniforms: { glow: { value: new Color(1, 1, 1) }, hot: { value: 0 }, dark: { value: 1 } },
      vertexShader: 'varying vec3 vN,vP,vO;varying vec2 vU;void main(){vU=uv;vO=position;vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}',
      fragmentShader: `uniform vec3 glow;uniform float hot,dark;varying vec3 vN,vP,vO;varying vec2 vU;
void main(){vec3 n=normalize(vN),v=normalize(-vP);if(dot(n,v)<0.)n=-n;float part=floor(vU.y+.001);
 if(part>1.5){vec2 g=vec2(vU.x*46.,(vO.y-.14)*620.);vec2 c=abs(fract(vec2(g.x+g.y*.5,g.x-g.y*.5))-.5);float w=smoothstep(.16,.42,max(c.x,c.y));n=normalize(n+vec3(c.x-.25,c.y-.25,0.)*.55*w);vec3 r=reflect(-v,n);float sky=smoothstep(-.35,.95,r.y),strip=smoothstep(.86,.97,dot(r,normalize(vec3(-.55,.55,.62)))),kick=smoothstep(.55,.95,dot(r,normalize(vec3(.85,.1,.3))));
  vec3 c0=mix(vec3(.05,.05,.065),vec3(.62,.63,.68),sky)*mix(.28,1.,w)+strip*1.1*w+glow*kick*.55*w;gl_FragColor=vec4(c0*dark,1.);}
 else if(part>.5){float f=pow(1.-max(dot(n,v),0.),2.);gl_FragColor=vec4(glow*(.75+hot*1.1)+f*.4,1.);}
 else{vec3 r=reflect(-v,n);float strip=smoothstep(.9,.985,dot(r,normalize(vec3(-.6,.35,.72)))),soft=smoothstep(.1,1.,dot(r,normalize(vec3(-.3,.8,.5)))),f=pow(1.-max(dot(n,v),0.),3.);gl_FragColor=vec4((vec3(.018,.017,.024)+soft*vec3(.1,.1,.12)+strip*vec3(.75)+f*glow*.35)*dark,1.);}
 #include <colorspace_fragment>
}` });
    const o = new Mesh(g, mat); o.frustumCulled = false; o.renderOrder = 4; o.visible = false; avatar.scene.add(o); ring = mat.uniforms; return o;
  }

  // the same for her hand, from the way it lies at rest
  const palmTo = (b, w) => { t.z.crossVectors(t.axis, t.fing); t.m.makeBasis(t.axis, t.fing, t.z); t.q.setFromRotationMatrix(t.m); t.m.makeBasis(t.x.set(...held.A), t.y.set(...held.F), t.n.set(...held.P)); t.q.multiply(t.p.setFromRotationMatrix(t.m).invert()); b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(t.p); t.q.premultiply(t.p.invert()); b.quaternion.slerp(t.q, w); b.updateWorldMatrix(false, false); };
  const bone = n => avatar.vrm.humanoid.getNormalizedBoneNode(n);
  // a bone's world turn from where it points and where its front goes
  const face = (b, S, dir, front, w) => {   // S: +1 / -1, which way this rig faces in its own space
    t.x.copy(dir).multiplyScalar(-1 * -S * -1); t.z.copy(front).multiplyScalar(S); t.z.addScaledVector(t.x, -t.z.dot(t.x)).normalize(); t.y.crossVectors(t.z, t.x); t.m.makeBasis(t.x, t.y, t.z); t.q.setFromRotationMatrix(t.m);
    b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(t.p); t.q.premultiply(t.p.invert()); b.quaternion.slerp(t.q, w); b.updateWorldMatrix(false, false);
  };
  function fingers(w, S) {
    if (!kept) kept = new Map();
    if (held) { for (const [b, n, a] of held.turns) { if (!kept.has(b)) kept.set(b, b.quaternion.clone()); t.q.setFromAxisAngle(t.n.set(...n), a); b.quaternion.slerp(t.q, w); } return; }
    const curl = [[1.02, 1.32, .72], [1.12, 1.36, .75], [1.2, 1.36, .78], [1.26, 1.34, .8]];
    const turn = (n, x, y, z) => { const b = bone(n); if (!b) return; if (!kept.has(b)) kept.set(b, b.quaternion.clone()); t.q.setFromEuler(new avatar.vrm.scene.rotation.constructor(x, y, z)); b.quaternion.slerp(t.q, w); };
    FINGERS.forEach((f, i) => JOINTS.forEach((j, k) => turn('right' + f + j, 0, 0, curl[i][k] * S)));
    turn('rightThumbMetacarpal', .1 * S, -.3, .5 * S); turn('rightThumbProximal', 0, -.8, .3 * S); turn('rightThumbDistal', 0, -.85, .2 * S);
  }

  return {
    get out() { return on < .01; }, get hand() { return mesh?.visible ? mesh : null; },
    show(c) { mesh ||= build(); if (c && ring) ring.glow.value.set(c); want = 1; }, hide() { want = 0; }, offer(v) { giveTo = v ? 1 : 0; },
    rest(v = true) { downTo = v ? 1 : 0; },   // she keeps it in her hand and lets the arm hang, or do what her movement does
    lower(v = true) { lowTo = v ? 1 : 0; },   // nobody sings: the microphone waits by her hip while she moves
    get look() { return look; }, set look(v) { look = v; },   // how much her head turns to you while she moves
    color(c) { if (ring) ring.glow.value.set(c); }, pulse(v = 1) { beat = Math.max(beat, v); },
    // once per picture, inside the engine's frame
    frame(dt) {
      if (!avatar.vrm || !want && on < .002) { if (on && kept) { for (const [b, q] of kept) b.quaternion.copy(q); kept = null; } on = 0; if (mesh) mesh.visible = false; return; }
      if (vrm !== avatar.vrm) { vrm = avatar.vrm; kept = null; held = undefined; } mesh ||= build(); time += dt; beat *= Math.exp(-dt * 7); on += (want - on) * (1 - Math.exp(-dt * (want ? 5 : 7))); give += (giveTo - give) * (1 - Math.exp(-dt * 4.2)); down += (downTo - down) * (1 - Math.exp(-dt * (downTo ? 3 : 4.5))); low += (lowTo - low) * (1 - Math.exp(-dt * 3.4)); const hold = ease(clamp(on * 1.02)), w = hold * (1 - ease(clamp(down * 1.01))), g = ease(clamp(give)) * (1 - ease(clamp(low * 1.01))), wait = ease(clamp(low * 1.01));
      const U = bone('rightUpperArm'), L = bone('rightLowerArm'), H = bone('rightHand'), head = bone('head'), other = bone('leftUpperArm'); if (!U || !L || !H || !head) return;
      vrm.scene.updateWorldMatrix(true, false); U.updateWorldMatrix(true, true); head.updateWorldMatrix(true, false); other?.updateWorldMatrix(true, false);
      const S = vrm.meta?.metaVersion === '0' ? -1 : 1; U.getWorldPosition(t.S); L.getWorldPosition(t.E); H.getWorldPosition(t.W); const a = t.S.distanceTo(t.E), b = t.E.distanceTo(t.W), arm = a + b, k = arm / .47;
      head.getWorldPosition(t.head); head.getWorldQuaternion(t.hq); t.up.set(0, 1, 0).applyQuaternion(t.hq); t.fwd.set(0, 0, S).applyQuaternion(t.hq); t.right.set(-S, 0, 0).applyQuaternion(t.hq); if (held === undefined) try { held = grip(avatar, .0133 * k, k); } catch (e) { held = null; console.warn('Karaoke grip', e); }
      const knuckle = bone('rightMiddleProximal'), [reach, deep, along] = held?.at || [knuckle ? clamp(knuckle.position.length() * 1.03, .035 * k, .1 * k) : .078 * k, .024 * k, 0];
      // her mouth, seen from the head bone, and the microphone a finger's width in front of it, handle down and to her right
      const lips = avatar.micAt || (avatar.micAt = lipsOf(avatar, head, S) || mouthOf(avatar, head, S)); t.mouth.copy(lips).applyMatrix4(head.matrixWorld);
      t.axis.copy(t.up).multiplyScalar(.6).addScaledVector(t.fwd, -.62).addScaledVector(t.right, -.42).normalize();   // from her hand up to the grille
      t.grip.copy(t.mouth).addScaledVector(t.fwd, .042 * k).addScaledVector(t.up, -.044 * k + .004 * beat).addScaledVector(t.axis, -.112);
      if (g > .001) {   // yours now: the arm goes out to you, grille first
        t.cam.copy(avatar.camera.position); t.d.copy(t.cam).sub(t.S).normalize(); t.n.copy(t.S); if (other) { other.getWorldPosition(t.n); t.n.sub(t.S).multiplyScalar(.2).add(t.S); }
        t.to.copy(t.n).addScaledVector(t.d, arm * .8 + .01 * Math.sin(time * 2.1)); t.to.addScaledVector(t.right, .075 * k); t.to.y += -.1 * k + .012 * beat + .006 * Math.sin(time * 1.3); t.x.copy(t.d).multiplyScalar(.78); t.x.y += .62; t.x.normalize();
        const arc = Math.sin(Math.PI * g) * .05 * k; t.grip.lerp(t.to, g); t.grip.y -= arc; t.axis.lerp(t.x, g).normalize();
      }
      if (wait > .001) {   // down at her side, a little in front of her hip, the elbow loose. It goes with her body, not with her head
        const body = bone('chest') || bone('spine') || bone('hips'); body.getWorldQuaternion(t.q); t.cam.set(0, 0, S).applyQuaternion(t.q); t.cam.y *= .25; t.cam.normalize(); t.n.set(-S, 0, 0).applyQuaternion(t.q); t.n.y *= .4; t.n.normalize();
        t.to.copy(t.S).addScaledVector(t.n, (.13 + .012 * Math.sin(time * 1.7)) * arm).addScaledVector(t.cam, .3 * arm); t.to.y -= (.83 - .012 * beat) * arm; t.x.copy(t.cam).multiplyScalar(.72).addScaledVector(t.n, -.42); t.x.y += .42; t.x.normalize();
        const arc = Math.sin(Math.PI * wait) * .07 * k; t.grip.lerp(t.to, wait).addScaledVector(t.cam, arc); t.axis.lerp(t.x, wait).normalize();
      }
      // the hand holds the handle: thumb toward the grille, fingers across it
      t.pole.copy(t.right).multiplyScalar(.75 - .2 * wait).addScaledVector(t.up, -1 + .85 * wait).addScaledVector(t.fwd, -.15 + .1 * g - .75 * wait).normalize();
      t.d.copy(t.grip).sub(t.S); t.fing.copy(t.d).addScaledVector(t.pole, -.35 * arm).normalize();
      for (let i = 0; i < 3; i++) {
        t.fing.addScaledVector(t.axis, -t.fing.dot(t.axis)).normalize(); t.palm.crossVectors(t.axis, t.fing).normalize();   // for a right hand the palm looks to this side
        t.to.copy(t.grip).addScaledVector(t.fing, -reach).addScaledVector(t.palm, -deep).addScaledVector(t.axis, -along); t.d.copy(t.to).sub(t.S); let D = t.d.length(); const most = arm * .985; if (D > most) { t.to.copy(t.S).addScaledVector(t.d, most / D); D = most; } D = Math.max(D, Math.abs(a - b) + .02); t.d.normalize();
        const c = clamp((a * a + D * D - b * b) / (2 * a * D), -1, 1), s = Math.sqrt(1 - c * c); t.n.copy(t.pole).addScaledVector(t.d, -t.pole.dot(t.d)).normalize(); t.u.copy(t.d).multiplyScalar(c).addScaledVector(t.n, s).normalize(); t.l.copy(t.to).sub(t.S).addScaledVector(t.u, -a).normalize();
        t.fing.lerp(t.l, .45).normalize();
      }
      t.zu.copy(t.l).addScaledVector(t.u, -t.l.dot(t.u)); if (t.zu.lengthSq() < 1e-6) t.zu.copy(t.fwd); t.zu.normalize(); const cs = t.l.dot(t.u); t.zl.copy(t.zu).multiplyScalar(cs).addScaledVector(t.u, -Math.sqrt(Math.max(0, 1 - cs * cs))).normalize();
      t.fing.addScaledVector(t.axis, -t.fing.dot(t.axis)).normalize();
      face(U, S, t.u, t.zu, w); t.zl.lerp(t.axis, .5).normalize(); face(L, S, t.l, t.zl, w); held ? palmTo(H, w) : face(H, S, t.fing, t.axis, w); fingers(hold, S);
      // the microphone sits where the hand really is, so it never floats
      if (!mesh) return; H.updateWorldMatrix(true, false); H.getWorldPosition(t.W); H.getWorldQuaternion(t.q); if (held) { t.fing.set(...held.F); t.palm.set(...held.P); t.axis.set(...held.A); } else { t.fing.set(-S, 0, 0); t.palm.set(0, -1, 0); t.axis.set(0, 0, S); } t.fing.applyQuaternion(t.q); t.palm.applyQuaternion(t.q); t.axis.applyQuaternion(t.q);
      mesh.visible = on > .03; mesh.position.copy(t.W).addScaledVector(t.fing, reach).addScaledVector(t.palm, deep).addScaledVector(t.axis, along - .055 * k); t.n.set(0, 1, 0); mesh.quaternion.setFromUnitVectors(t.n, t.axis); mesh.scale.setScalar(Math.max(.001, ease(clamp(on * 1.6)) * k)); ring.hot.value = beat;
    },
    dispose() { if (mesh) { avatar.scene.remove(mesh); mesh.geometry.dispose(); mesh.material.dispose(); mesh = null; } if (kept) { for (const [b, q] of kept) b.quaternion.copy(q); kept = null; } on = want = give = giveTo = 0; down = downTo = 1; look = .65; low = lowTo = 0; delete avatar.micAt; },
  };
}
// Where her lips are, in the head bone's own space: between the eyes and the chin, in front. Measured from the eye bones when she has them.
function mouthOf(avatar, head, S) {
  const V3 = avatar.camera.position.constructor, h = avatar.vrm.humanoid, L = h.getNormalizedBoneNode('leftEye'), R = h.getNormalizedBoneNode('rightEye'), out = new V3(0, .02, .1 * S);
  if (L && R) { const a = new V3(), b = new V3(); head.updateWorldMatrix(true, true); L.getWorldPosition(a); R.getWorldPosition(b); a.add(b).multiplyScalar(.5); head.worldToLocal(a); const gap = Math.abs(L.position.x - R.position.x) || .06; out.set(0, a.y - Math.max(.04, gap * .95), a.z + S * Math.max(.025, gap * .5)); }
  return out;
}
