// V6.18.0 Cover Story: how she poses for her pictures on the relationship page (beta/profile.js).
// The old poses turned every joint by hand and looked stiff. Here a pose says where a wrist is, where the elbow points and how the
// hand is held, and the arm follows, worked out from her own bones. So a pose fits characters of every size.
// `at` of a wrist: from the head bone, in heights from hip to head (x to the right of the picture, y up, z towards the camera).
// `at` of a pose: where her face is in the picture, 0 left to 1 right. body: degrees, as in the engine's posedShot.
export const POSES = {
  veye: { at: .54, face: { happy: .45, blinkRight: .75 },
    body: { hips: [0, -20, 6], spine: [0, 4, -3], chest: [0, 2, -3], neck: [0, 2, 7], head: [3, 4, 13], rightShoulder: [0, 0, -10] },
    right: { at: [-.335, .11, .27], elbow: [-.75, -.9, .1], fingers: [1, .42, .06], palm: [0, 0, 1], curl: { Index: 2, Middle: 2, Ring: 78, Little: 80, Thumb: 38 }, spread: { Index: 9, Middle: -9 } },
    left: { at: [.4, -.92, .02], elbow: [1, .1, -.35], fingers: [-.75, -.6, .35], palm: [-.6, .2, -.6], curl: { Index: 22, Middle: 26, Ring: 30, Little: 32 } } },
  point: { at: .485, face: { happy: .5, blinkLeft: .7 },
    body: { hips: [0, 34, -6], spine: [0, -4, 3], chest: [0, -2, 2], neck: [0, -10, -5], head: [3, -14, -11], rightShoulder: [0, 12, 0] },
    right: { at: [-.3, -.2, .6], elbow: [-.8, -.6, 0], fingers: [.22, .22, 1], palm: [.95, -.2, -.1], curl: { Index: 2, Middle: 74, Ring: 80, Little: 82, Thumb: 30 } },
    left: { at: [.4, -.92, .02], elbow: [1, .1, -.35], fingers: [-.75, -.6, .35], palm: [-.6, .2, -.6], curl: { Index: 22, Middle: 26, Ring: 30, Little: 32 } } },
  crossed: { at: .5, face: { relaxed: .35, happy: .15 },
    body: { hips: [0, -36, 5], spine: [-2, 4, -3], chest: [-2, 2, -2], neck: [0, 10, 4], head: [-4, 16, 9] },
    right: { at: [.13, -.55, .3], elbow: [-1, -.5, .1], fingers: [.8, .5, -.3], palm: [-.2, -.2, -1], curl: { Index: 10, Middle: 16, Ring: 22, Little: 28 } },
    left: { at: [-.16, -.5, .24], elbow: [1, -.5, .1], fingers: [-.8, .35, -.4], palm: [.1, -.4, -1], curl: { Index: 10, Middle: 16, Ring: 22, Little: 28 } } },
  think: { at: .55, face: { relaxed: .5, happy: .1 },
    body: { hips: [0, -32, 5], spine: [0, 4, -3], chest: [0, 2, -2], neck: [0, 8, 5], head: [3, 14, 11] },
    right: { at: [-.13, -.21, .25], elbow: [-.35, -1, .35], fingers: [.03, 1, -.12], palm: [.5, 0, -.8], curl: { Index: 8, Middle: 58, Ring: 70, Little: 76, Thumb: 20 } },
    left: { at: [-.1, -.7, .3], elbow: [1, -.6, .1], fingers: [-1, .12, .05], palm: [0, .6, -.8], curl: { Index: 10, Middle: 16, Ring: 22, Little: 28 } } },
  salute: { at: .475, face: { happy: .55, blinkLeft: .6 },
    body: { hips: [0, 30, -6], spine: [-2, -5, 3], chest: [0, -2, 2], neck: [0, -8, -5], head: [-1, -12, -12] },
    right: { at: [-.37, .08, .24], elbow: [-1, -.5, 0], fingers: [.5, .85, .1], palm: [.1, -.1, 1], curl: { Index: 2, Middle: 3, Ring: 78, Little: 80, Thumb: 36 } },
    left: { at: [.4, -.92, .02], elbow: [1, .1, -.35], fingers: [-.75, -.6, .35], palm: [-.6, .2, -.6], curl: { Index: 22, Middle: 26, Ring: 30, Little: 32 } } },
  cheeks: { at: .47, face: { relaxed: .45, happy: .12 },
    body: { hips: [0, 18, -5], spine: [4, -6, 3], chest: [0, -2, 2], neck: [0, 0, -6], head: [2, -4, -13] },
    right: { at: [-.2, -.2, .2], elbow: [-.4, -1, .4], fingers: [-.12, 1, -.1], palm: [.8, .1, -.6], curl: { Index: 20, Middle: 26, Ring: 34, Little: 42 } },
    left: { at: [.13, -.21, .21], elbow: [.4, -1, .4], fingers: [.2, 1, -.1], palm: [-.8, .1, -.6], curl: { Index: 20, Middle: 26, Ring: 34, Little: 42 } } },
  up: { at: .45, face: { happy: .9 },
    body: { hips: [0, 20, -7], spine: [-3, -5, 4], chest: [0, -2, 2], neck: [0, 0, -6], head: [-3, -4, -14], rightShoulder: [0, 0, -12] },
    right: { at: [-.42, .06, .26], elbow: [-.4, -1, .1], fingers: [-.22, 1, .08], palm: [.1, 0, 1], curl: { Index: 2, Middle: 2, Ring: 78, Little: 80, Thumb: 38 }, spread: { Index: 9, Middle: -9 } },
    left: { at: [.25, -.2, .28], elbow: [.6, -1, .1], fingers: [.2, 1, .05], palm: [-.1, 0, 1], curl: { Index: 2, Middle: 2, Ring: 78, Little: 80, Thumb: 38 }, spread: { Index: 9, Middle: -9 } } }
};
// a new pose every day, the same one all day. Not the two that are used further down on the page
export const poseOfDay = (id, day) => { const k = Object.keys(POSES).filter(p => p !== 'point' && p !== 'think'); return k[Math.abs([...day + id].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)) % k.length]; };
export const nextPose = p => { const k = Object.keys(POSES); return k[(k.indexOf(p) + 1) % k.length]; };

const EYES = .13, HAND = .14;   // eye height above the head bone, and wrist to knuckles, in the same unit, on the character these were made with
const FINGERS = ['Index', 'Middle', 'Ring', 'Little'], CURL = { Index: 12, Middle: 16, Ring: 20, Little: 24, Thumb: 10 };
const NAMES = ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', ...['left', 'right'].flatMap(s => ['Shoulder', 'UpperArm', 'LowerArm', 'Hand', ...['Thumb', ...FINGERS].flatMap(f => ['Metacarpal', 'Proximal', 'Intermediate', 'Distal'].map(j => f + j))].map(n => s + n))];

// -> { bone: [x, y, z] in degrees }, ready for posedShot. She stands exactly as before when it returns.
export function solve(avatar, spec) {
  const vrm = avatar.vrm, H = vrm.humanoid, N = n => H.getNormalizedBoneNode(n), hips = N('hips');
  const V3 = hips.position.constructor, Q = hips.quaternion.constructor, M4 = hips.matrix.constructor, Eu = hips.rotation.constructor, R = Math.PI / 180;
  const mirror = vrm.meta?.metaVersion === '0' ? 1 : -1, v = a => new V3(a[0], a[1], a[2]), wp = n => N(n).getWorldPosition(new V3()), up = () => vrm.scene.updateMatrixWorld(true);
  const saved = NAMES.map(N).filter(Boolean).map(b => [b, b.quaternion.clone()]), pose = {};
  const set = (n, x, y, z) => { const b = N(n); if (!b) return; pose[n] = [x, y, z]; b.quaternion.setFromEuler(new Eu(x * R * mirror, y * R, z * R * mirror, 'XYZ')); };
  try {
    for (const [b] of saved) b.quaternion.identity(); up();
    const rest = {}, root = hips.parent.getWorldQuaternion(new Q()), fwd = v([0, 0, 1]);
    for (const s of ['left', 'right']) {
      const a = wp(s + 'LowerArm').sub(wp(s + 'UpperArm')), b = wp(s + 'Hand').sub(wp(s + 'LowerArm')), tip = N(s + 'MiddleProximal') || N(s + 'IndexProximal');
      const hand = tip ? tip.getWorldPosition(new V3()).sub(wp(s + 'Hand')) : null;
      rest[s] = { la: a.length(), lb: b.length(), lh: hand ? hand.length() : 0, a: a.normalize(), b: b.normalize(), h: hand ? hand.normalize() : b.clone().normalize() };
    }
    const unit = wp('head').y - wp('hips').y, eye = N('leftEye'), face = eye ? Math.max(.6, Math.min(1.35, (eye.getWorldPosition(new V3()).y - wp('head').y) / unit / EYES)) : 1;
    for (const [n, e] of Object.entries(spec.body)) set(n, e[0], e[1], e[2]); up();
    const head = wp('head');
    const basis = (d, u) => { const x = d.clone().normalize(), z = x.clone().cross(u).normalize(), y = z.clone().cross(x); return new Q().setFromRotationMatrix(new M4().makeBasis(x, y, z)); };
    // turn a bone so that its direction d0 and side u0 at rest become d and u
    const aim = (n, d0, u0, d, u) => { const b = N(n); if (!b) return; const L = b.parent.getWorldQuaternion(new Q()).invert().multiply(basis(d, u).multiply(basis(d0, u0).invert()).multiply(root)), e = new Eu().setFromQuaternion(L, 'XYZ'); set(n, e.x / R * mirror, e.y / R, e.z / R * mirror); up(); };
    for (const s of ['right', 'left']) {
      const A = spec[s], r = rest[s], S = wp(s + 'UpperArm'), T = v(A.at); if (A.at[1] > -.3) { T.multiplyScalar(face); if (r.lh) T.addScaledVector(v(A.fingers).normalize(), -2.1 * Math.max(-.08, Math.min(.12, r.lh / unit - HAND * face))); }   // hands at the face follow the size of her face; bigger hands keep more distance, so the fingertips end where they should
      const D = T.multiplyScalar(unit).add(head).sub(S), far = (r.la + r.lb) * .995; let len = D.length(); if (len > far) { D.multiplyScalar(far / len); len = far; }
      const x = (r.la ** 2 - r.lb ** 2 + len * len) / (2 * len), y = Math.sqrt(Math.max(1e-6, r.la ** 2 - x * x)), dir = D.clone().normalize(), pole = v(A.elbow); pole.addScaledVector(dir, -pole.dot(dir)).normalize();
      const E = S.clone().addScaledVector(dir, x).addScaledVector(pole, y), a = E.clone().sub(S).normalize(), b = S.clone().add(D).sub(E).normalize(), n = a.clone().cross(b).normalize(), n0 = r.a.clone().cross(fwd).normalize();
      aim(s + 'UpperArm', r.a, n0, a, n); aim(s + 'LowerArm', r.b, n0, b, n); aim(s + 'Hand', r.h, v([0, -1, 0]), v(A.fingers), v(A.palm));
      const m = s === 'right' ? 1 : -1, c = { ...CURL, ...A.curl }, t = c.Thumb;
      for (const f of FINGERS) { const k = c[f]; set(s + f + 'Proximal', 0, (A.spread?.[f] || 0) * m, -k * m); set(s + f + 'Intermediate', 0, 0, -k * 1.15 * m); set(s + f + 'Distal', 0, 0, -k * .7 * m); }
      set(s + 'ThumbProximal', 0, -t * m, -t * .4 * m); set(s + 'ThumbIntermediate', 0, -t * m, 0); set(s + 'ThumbDistal', 0, -t * .8 * m, 0);
    }
    return pose;
  } finally { for (const [b, q] of saved) b.quaternion.copy(q); up(); }
}
