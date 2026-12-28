// V6.40.0 Movie Hit: cartoon blood in Heartbeat (heartbeat.js). Sam's own effect, "Movie hit, thrown onto him" from his Splash lab: it is thrown from a place in
// the room and lands on the body. He sets both ends himself, in the card "Animations" under Splash (heart-moves.js): a pointer shows them.
//   When: once, with the tap that fills the heart in A4 (V6.40.3, Sam). It stays while you look at each other, then the morning washes it away.
//   Where: `from` is a place in the room, in hip heights from the point on the mattress. The hit is a bone and a place on it, so it stays on a moving body.
// V6.40.4 On the Skin: a drop lands on the real triangle it meets, and keeps that point of the skin with its own bones and weights (fingers too), so it goes
// wherever the skin goes. The points of the skin only tell which triangles are worth asking. Bed and pillows are read from the bed itself (bedMap).
// How it stays light: where a drop lands is worked out ONCE, when it is thrown. From then on a drop is a formula in the
// vertex shader: flight, splat and run. Nothing is calculated per picture but the clock and the matrices of the bones that carry drops, and it is one draw call. No drops: no work at all.
// The body's own textures are never touched, so it works with every character, and nothing has to be cleaned up.
const N = 640, G = 9.8, CELL = .06, REACH = .04, SLOTS = 56, ROUND = [.14, .14, .14, .14, .055, .085, .07, .07, .042, .042, .034, .034, .011, .011, .075, .075, .05, .05, .04, .04], HIP = 90, PI = Math.PI;   // ROUND: how round the body is at each of BONES, in metres. HIP: centimetres on the sliders for one hip height
export const BONES = ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftShoulder', 'rightShoulder', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftHand', 'rightHand', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg', 'leftFoot', 'rightFoot'];
export const COLORS = { red: ['Red', '#c4101c', [.50, .006, .014]], white: ['White', '#ffffff', [.86, .87, .90]], cream: ['Off-white', '#f1e3c6', [.80, .67, .46]], pink: ['Pink', '#ff6fa3', [.90, .15, .33]] };
export const MAX = 4, rnd = (a, b) => a + Math.random() * (b - a), lim = (x, a, b, d = a) => Number.isFinite(+x) && x !== null ? Math.min(b, Math.max(a, +x)) : d;
// ---------- One splash, as it is kept. The numbers are those of "Movie hit"
export const movieHit = () => ({ bone: 'chest', p: [0, .1, .12], from: [.4, 1.1, -.4], force: 4.2, amount: 120, size: .3, flow: .5, spread: 20, color: 'red' });
export function clean(list) {
  return (Array.isArray(list) ? list : []).slice(0, MAX).filter(s => s && BONES.includes(s.bone)).map(s => { const d = movieHit(), three = (a, b, m) => [0, 1, 2].map(i => lim(a?.[i], -m, m, b[i]));
    return { bone: s.bone, p: three(s.p, d.p, 1), from: three(s.from, d.from, 4), force: lim(s.force, 1, 9, d.force), amount: Math.round(lim(s.amount, 10, 240, d.amount)), size: lim(s.size, .05, 2.5, d.size), flow: lim(s.flow, 0, 3, d.flow), spread: lim(s.spread, 2, 60, d.spread), color: Object.hasOwn(COLORS, s.color) ? s.color : 'red' }; });
}
// the sliders: [key, name, most, unit, least, whole numbers per unit]
export const TOOLS = {
  from: [['f0', 'Left, right', 250, ' cm', -250], ['f1', 'Up, down', 250, ' cm', -40], ['f2', 'Along the bed', 250, ' cm', -250]],
  hit: [['p0', 'Left, right', 50, ' cm', -50], ['p1', 'Along the body', 60, ' cm', -60], ['p2', 'In, out', 40, ' cm', -40]],
  look: [['force', 'Force', 90, ' m/s', 10, 10], ['amount', 'Amount', 240, '', 10], ['size', 'Drop size', 250, ' %', 5, 100], ['flow', 'Keeps flowing', 30, ' s', 0, 10], ['spread', 'Spread', 60, '°', 2]],
};
const field = k => /^[fp]\d$/.test(k) ? [k[0] === 'f' ? 'from' : 'p', +k[1]] : null, per = k => TOOLS.look.find(t => t[0] === k)?.[5] || 1;
export const read = (s, k) => { const f = field(k); return Math.round(f ? s[f[0]][f[1]] * HIP : s[k] * per(k)); };
export const write = (s, k, x) => { const f = field(k); if (f) s[f[0]][f[1]] = x / HIP; else s[k] = x / per(k); };
export const shown = (k, x) => k === 'force' || k === 'flow' ? (x / 10).toFixed(1) : String(x);
// the speed with which something thrown from a reaches b, and not a place below it. -> [x, y, z, seconds]
export function aim(a, b, force) { const d = b.map((x, i) => x - a[i]), t = Math.max(.05, Math.hypot(...d) / Math.max(2.5, force)); return [d[0] / t, d[1] / t + .5 * G * t, d[2] / t, t]; }

const VERT = `attribute vec4 a,b,c,d,e,f,g;uniform float T,wash;uniform vec4 B[${SLOTS * 3}];varying vec3 n,w,k;
vec3 one(float i,vec4 p){int j=int(i+.5)*3;return vec3(dot(B[j],p),dot(B[j+1],p),dot(B[j+2],p));}
vec3 skin(vec4 p){return one(f.x,p)*g.x+one(f.y,p)*g.y+one(f.z,p)*g.z+one(f.w,p)*g.w;}
void main(){float t=T-a.w;vec3 p=position,o=vec3(0.);k=e.rgb;gl_Position=vec4(2.,2.,2.,1.);if(t<0.||b.w<=0.)return;
 if(t<b.w){vec3 v=b.xyz-vec3(0.,${G.toFixed(1)}*t,0.);float s=length(v);vec3 x=v/max(s,1e-4),y=normalize(cross(x,abs(x.y)>.95?vec3(1.,0.,0.):vec3(0.,1.,0.))),z=cross(x,y);
  float l=1.+min(s*.34,2.2),r=mix(.25,1.,smoothstep(-1.,.35,p.x))/sqrt(sqrt(l));vec3 q=vec3(p.x*l,p.yz*r);o=a.xyz+b.xyz*t-vec3(0.,${(G / 2).toFixed(2)}*t*t,0.)+(x*q.x+y*q.y+z*q.z)*d.w*smoothstep(0.,.05,t);if(c.w>0.){float y=t/b.w;o+=(skin(vec4(c.xyz,1.))-a.xyz-b.xyz*b.w+vec3(0.,${(G / 2).toFixed(2)}*b.w*b.w,0.))*y*y;}n=normalize(x*p.x/l+y*p.y/r+z*p.z/r);}
 else{float age=t-b.w;vec3 m=d.xyz,at=c.xyz;float R=9.;if(c.w>0.){R=c.w;at=skin(vec4(at,1.));m=skin(vec4(m,0.));}m=normalize(m);
  vec3 dn=vec3(0.,-1.,0.)-m*dot(vec3(0.,-1.,0.),m);float s=length(dn);vec3 x=s>.12?dn/s:normalize(cross(m,vec3(cos(e.w*40.),.2,sin(e.w*40.)))),z=cross(m,x);
  float h=atan(p.z,p.x),u=1.-exp(-age*16.),wob=1.+.17*sin(h*3.+e.w*50.)+.12*sin(h*5.+e.w*91.),r=d.w*mix(.8,1.95,u)*wob*(1.-wash)*min(1.,.55*R/d.w),run=s>.12&&c.w>0.?s*smoothstep(.25,3.5,age)*smoothstep(.02,.08,R)*(.8+1.6*e.w):0.;
  float along=p.x*(1.+.25*e.w)+run*max(p.x,0.)*1.7;vec3 q=vec3(along*r,p.y*d.w*mix(.8,.34,u)*(1.-wash),p.z*r*(1.-.30*run*max(p.x,0.)*.5));q.y-=min(dot(q.xz,q.xz)/(2.*R),.8*R);o=at+x*q.x+m*(q.y+.0006)+z*q.z;n=normalize(x*p.x*.95+m*(p.y*.85+.05)+z*p.z*.95);}
 w=o;gl_Position=projectionMatrix*viewMatrix*vec4(o,1.);}`;
// glossy and drawn: two flat tones, a bright spot from the window and a small one from the lamp beside the lens
const FRAG = `uniform float day;varying vec3 n,w,k;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w),L=normalize(vec3(.35,1.,-.55));if(dot(N,V)<0.)N=-N;
 float l=dot(N,L)*.5+.5,e=pow(1.-max(dot(N,V),0.),2.5);vec3 c=k*mix(.42,1.,smoothstep(.40,.56,l))*(1.+.35*day);c*=1.-.35*e;
 float s=smoothstep(.978,.988,dot(N,normalize(L+V)))+.55*smoothstep(.985,.993,dot(N,normalize(normalize(vec3(.7,.5,.6))+V)));c+=vec3(1.,.80,.74)*s*.75;gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),1.);}`;
// the pointer: a ball where it is thrown from, a line, and a tip that touches the skin. position: round the line; k: which end, how far along from it, and red or white
const PV = `attribute vec3 k;uniform vec3 A,B;uniform float S;varying float r;varying vec3 n;void main(){r=k.z;vec3 d=B-A;float l=max(length(d),1e-4);vec3 x=d/l,y=normalize(cross(x,abs(x.y)>.95?vec3(1.,0.,0.):vec3(0.,1.,0.))),z=cross(x,y);n=normalize((viewMatrix*vec4(y*position.x+z*position.y+x*(k.x<.5?k.y:0.),0.)).xyz);gl_Position=projectionMatrix*viewMatrix*vec4(mix(A,B,k.x)+(x*k.y+y*position.x+z*position.y)*S,1.);}`;
const PF = 'varying float r;varying vec3 n;void main(){float l=.72+.28*n.y+.1*n.z;gl_FragColor=vec4(mix(vec3(1.),vec3(1.,.16,.20),r)*l,1.);}';

const ball = (U, W) => { const pos = [], ix = []; for (let j = 0; j <= W; j++) for (let i = 0; i <= U; i++) { const a = i / U * 2 * PI, h = j / W * PI; pos.push(Math.sin(h) * Math.cos(a), Math.cos(h), Math.sin(h) * Math.sin(a)); if (i && j) { const q = j * (U + 1) + i; ix.push(q - U - 2, q, q - U - 1, q - U - 2, q - 1, q); } } return { pos, ix }; };
function pointer() {
  const pos = [], k = [], ix = [], R = 14, ring = (r, end, off, red) => { for (let i = 0; i <= R; i++) { const a = i / R * 2 * PI; pos.push(Math.cos(a) * r, Math.sin(a) * r, 0); k.push(end, off, red); } }, join = (a, b) => { for (let i = 0; i < R; i++) ix.push(a + i, b + i, b + i + 1, a + i, b + i + 1, a + i + 1); }, W = R + 1;
  let at = 0; for (let j = 0; j <= 8; j++) { const h = j / 8 * PI; ring(Math.sin(h) * .042, 0, -Math.cos(h) * .042, 0); if (j) join(at + (j - 1) * W, at + j * W); } at += 9 * W;
  ring(.008, 0, .03, 0); ring(.008, 1, -.10, 0); join(at, at + W); at += 2 * W; ring(.002, 1, -.115, 1); ring(.036, 1, -.105, 1); ring(.0005, 1, 0, 1); join(at, at + W); join(at + W, at + 2 * W); return { pos, k, ix };
}

// A: the engine's character, V: its vector. o: { calm } -> see the last lines
// The bed as heights, once: 2.5 cm squares, the highest silk in each. g: its geometry
let bedOf = null, map = null; const BC = .025;
export function bedMap(g) {
  if (!g || bedOf === g) return map; const P = g.attributes.position, I = g.index, lo = [9, 9], hi = [-9, -9]; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); lo[0] = Math.min(lo[0], x); hi[0] = Math.max(hi[0], x); lo[1] = Math.min(lo[1], z); hi[1] = Math.max(hi[1], z); }
  const X = Math.ceil((hi[0] - lo[0]) / BC) + 1, Z = Math.ceil((hi[1] - lo[1]) / BC) + 1, h = new Float32Array(X * Z).fill(-1);
  for (let t = 0; t < I.count; t += 3) { const a = I.getX(t), b = I.getX(t + 1), c = I.getX(t + 2), ax = (P.getX(a) - lo[0]) / BC, az = (P.getZ(a) - lo[1]) / BC, bx = (P.getX(b) - lo[0]) / BC, bz = (P.getZ(b) - lo[1]) / BC, cx = (P.getX(c) - lo[0]) / BC, cz = (P.getZ(c) - lo[1]) / BC, d = (bx - ax) * (cz - az) - (cx - ax) * (bz - az); if (Math.abs(d) < 1e-9) continue;
    const ya = P.getY(a), yb = P.getY(b), yc = P.getY(c); for (let z = Math.ceil(Math.min(az, bz, cz)); z <= Math.max(az, bz, cz); z++) for (let x = Math.ceil(Math.min(ax, bx, cx)); x <= Math.max(ax, bx, cx); x++) { const v = ((x - ax) * (cz - az) - (cx - ax) * (z - az)) / d, w = ((bx - ax) * (z - az) - (x - ax) * (bz - az)) / d; if (v < -1e-6 || w < -1e-6 || v + w > 1.000001) continue; const y = ya + v * (yb - ya) + w * (yc - ya), i = x + X * z; if (y > h[i]) h[i] = y; } }
  bedOf = g; return map = (x, z) => { const u = (x - lo[0]) / BC, w = (z - lo[1]) / BC, i = Math.floor(u), j = Math.floor(w); if (i < 0 || j < 0 || i >= X - 1 || j >= Z - 1) return -1; const a = h[i + X * j], b = h[i + 1 + X * j], c = h[i + X * (j + 1)], d = h[i + 1 + X * (j + 1)], f = u - i, k = w - j; return Math.min(a, b, c, d) < 0 ? -1 : (a + (b - a) * f) * (1 - k) + (c + (d - c) * f) * k; };
}
export function makeSplash({ A, V, calm, room }) {
  const { Mesh, Geo, Attr, Shader } = A.kit, bones = new Float32Array(SLOTS * 12), u = { T: { value: 0 }, wash: { value: 0 }, day: { value: 0 }, B: { value: bones } }, v = Array.from({ length: 8 }, () => new V());
  let mesh = null, at = {}, next = 0, T = 0, dirty = false, queue = [], NODES = null, floor = 0, org = [0, 0, 0], size = .9, sign = 1, skin = null, skinOf = null, snap = null, snapT = -9, dots = null;
  let demo = null, wait = 0, warm = 0, hold = false, arrow = null, AU = null, cur = null;
  let slots = [], bed = null, tick = 0; const HIT = { t: 9, k: null, a: 0, b: 0, c: 0, g: 0, f: 0 };
  function build() {
    if (mesh) return; const s = ball(18, 6), g = new Geo(); g.setAttribute('position', new Attr(new Float32Array(s.pos), 3)); g.setIndex(s.ix); for (const k of 'abcdefg') { const x = at[k] = new Attr(new Float32Array(N * 4), 4); x.isInstancedBufferAttribute = true; x.meshPerAttribute = 1; g.setAttribute(k, x); }
    g.isInstancedBufferGeometry = true; g.instanceCount = 1; mesh = new Mesh(g, new Shader({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, side: 2 })); mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 1; mesh.onBeforeRender = carry; A.scene.add(mesh);
  }
  // the bones that carry drops, right before the drops are drawn: exactly as the skin in the same picture
  function carry() { slots.forEach(({ b, inv }, i) => { const m = b.matrixWorld.elements, q = inv.elements; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) bones[i * 12 + r * 4 + c] = m[r] * q[c * 4] + m[r + 4] * q[c * 4 + 1] + m[r + 8] * q[c * 4 + 2] + m[r + 12] * q[c * 4 + 3]; }); }
  function slot(sk, j) { const b = sk.bones[j], inv = sk.boneInverses[j]; let i = slots.findIndex(s => s.b === b && (s.inv === inv || s.inv.elements.every((x, n) => Math.abs(x - inv.elements[n]) < 1e-5))); if (i < 0 && slots.length < SLOTS) i = slots.push({ b, inv }) - 1; return i; }
  const node = b => NODES?.[b] || (b === 'upperChest' || b === 'chest' ? NODES?.chest || NODES?.upperChest || NODES?.spine : b.endsWith('Shoulder') ? NODES?.chest || NODES?.spine : null) || NODES?.hips;
  // ---------- The skin. Which bone of the humanoid every point hangs on (hair and eyes: none), once per character
  function wear() {
    if (skinOf === A.vrm) return; skinOf = A.vrm; skin = []; snap = null; const raw = new Map(BONES.map((b, i) => [A.vrm.humanoid.getRawBoneNode(b), i]).filter(x => x[0]));
    A.vrm.scene.traverseVisible(m => {
      if (!m.isSkinnedMesh || !m.geometry.attributes.skinIndex) return; const { position: P, skinIndex: I, skinWeight: W } = m.geometry.attributes, of = m.skeleton.bones.map(b => { let q = b; while (q && !raw.has(q)) q = q.parent; const i = q ? raw.get(q) : -1; return i === 5 && q !== b ? -1 : i; });
      const lead = new Uint16Array(P.count), hang = new Int8Array(P.count); for (let i = 0; i < P.count; i++) { let w = -1, x = 0; for (let j = 0; j < 4; j++) { const y = W.getComponent(i, j); if (y > w) { w = y; x = I.getComponent(i, j); } } lead[i] = x; hang[i] = of[x]; }
      if (hang.some(x => x >= 0)) skin.push(cells({ m, P, I, W, lead, hang }));
    });
    const all = skin.reduce((s, k) => s + k.P.count, 0); const hop = Math.max(1, Math.floor(all / 3600));
    // a few thousand of them for the drops, each fixed to the bone that carries it most: worked out here, behind the black, so that a throw only has to move them
    const p = [], n = [], b = [], h = [], f = [], from = [], list = []; for (const [mi, { m, P, hang, lead }] of skin.entries()) { const Z = m.geometry.attributes.normal; if (!Z) continue; for (let i = 0; i < P.count && h.length < 4200; i += hop) { if (hang[i] < 0) continue; const x = m.skeleton.bones[lead[i]], inv = m.skeleton.boneInverses[lead[i]]; let k = list.indexOf(x); if (k < 0) k = list.push(x) - 1; const q = v[0].fromBufferAttribute(P, i).applyMatrix4(m.bindMatrix).applyMatrix4(inv); p.push(q.x, q.y, q.z); q.fromBufferAttribute(Z, i).transformDirection(m.bindMatrix).transformDirection(inv); n.push(q.x, q.y, q.z); b.push(k); h.push(hang[i]); f.push(i); from.push(mi); } }
    dots = { p: new Float32Array(p), n: new Float32Array(n), b: new Uint16Array(b), h: new Int8Array(h), f: new Uint32Array(f), m: new Uint8Array(from), list };
  }
  // the triangles of a mesh in its rest shape, sorted into boxes of about 4 cm
  function cells(k) {
    const { m, P } = k, n = P.count, R = k.R = new Float32Array(n * 3), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], q = v[0]; for (let i = 0; i < n; i++) { q.fromBufferAttribute(P, i).applyMatrix4(m.bindMatrix); const a = [q.x, q.y, q.z]; for (let j = 0; j < 3; j++) { R[i * 3 + j] = a[j]; lo[j] = Math.min(lo[j], a[j]); hi[j] = Math.max(hi[j], a[j]); } }
    const j = Math.max(0, k.hang.findIndex(x => x >= 0)), len = e => Math.hypot(e[0], e[1], e[2]), s = len(m.skeleton.bones[k.lead[j]].matrixWorld.elements) * len(m.skeleton.boneInverses[k.lead[j]].elements) || 1, c = k.c = Math.max(.04 / s, ...lo.map((x, i) => (hi[i] - x) / 63)), D = k.D = lo.map((x, i) => Math.floor((hi[i] - x) / c) + 1), I = k.T = m.geometry.index, N = I ? I.count : n; k.lo = lo; k.X = new Float32Array(n * 3); k.when = new Int32Array(n); k.seen = new Int32Array(N / 3 | 0);
    const start = new Int32Array(D[0] * D[1] * D[2] + 1), each = f => { for (let t = 0; t + 2 < N; t += 3) { const a = I ? I.getX(t) : t, b = I ? I.getX(t + 1) : t + 1, e = I ? I.getX(t + 2) : t + 2; if (k.hang[a] < 0) continue; const x = [0, 1, 2].map(i => [Math.floor((Math.min(R[a * 3 + i], R[b * 3 + i], R[e * 3 + i]) - lo[i]) / c), Math.floor((Math.max(R[a * 3 + i], R[b * 3 + i], R[e * 3 + i]) - lo[i]) / c)]); for (let z = x[2][0]; z <= x[2][1]; z++) for (let y = x[1][0]; y <= x[1][1]; y++) for (let w = x[0][0]; w <= x[0][1]; w++) f(w + D[0] * (y + D[1] * z), t); } };
    each(i => { start[i + 1]++; }); for (let i = 1; i < start.length; i++) start[i] += start[i - 1]; const put = start.slice(), list = k.list = new Uint32Array(start[start.length - 1]); each((i, t) => { list[put[i]++] = t; }); k.start = start; return k;
  }
  // a corner of a triangle where the skin is now; asked for once per throw and picture
  function corner(k, i) { if (k.when[i] !== tick) { k.when[i] = tick; const p = place(k, i); k.X[i * 3] = p.x; k.X[i * 3 + 1] = p.y; k.X[i * 3 + 2] = p.z; } return i * 3; }
  let asked = 0;
  // does the way from p along d (its whole length) go through the skin near point i of mesh k? The nearest one goes into HIT
  function pierce(k, i, px, py, pz, dx, dy, dz) {
    const { R, lo, c, D, X, T: I } = k, a = Math.floor((R[i * 3] - lo[0]) / c), b = Math.floor((R[i * 3 + 1] - lo[1]) / c), e = Math.floor((R[i * 3 + 2] - lo[2]) / c); asked++;
    for (let z = Math.max(0, e - 1); z <= Math.min(D[2] - 1, e + 1); z++) for (let y = Math.max(0, b - 1); y <= Math.min(D[1] - 1, b + 1); y++) for (let x = Math.max(0, a - 1); x <= Math.min(D[0] - 1, a + 1); x++) { const cell = x + D[0] * (y + D[1] * z); for (let n = k.start[cell]; n < k.start[cell + 1]; n++) {
      const t = k.list[n]; if (k.seen[t / 3] === asked) continue; k.seen[t / 3] = asked; const A1 = I ? I.getX(t) : t, B1 = I ? I.getX(t + 1) : t + 1, C1 = I ? I.getX(t + 2) : t + 2, o = corner(k, A1), q = corner(k, B1), l = corner(k, C1);
      const ax = X[q] - X[o], ay = X[q + 1] - X[o + 1], az = X[q + 2] - X[o + 2], bx = X[l] - X[o], by = X[l + 1] - X[o + 1], bz = X[l + 2] - X[o + 2], qx = dy * bz - dz * by, qy = dz * bx - dx * bz, qz = dx * by - dy * bx, det = ax * qx + ay * qy + az * qz; if (Math.abs(det) < 1e-14) continue;
      const sx = px - X[o], sy = py - X[o + 1], sz = pz - X[o + 2], g = (sx * qx + sy * qy + sz * qz) / det; if (g < 0 || g > 1) continue; const rx = sy * az - sz * ay, ry = sz * ax - sx * az, rz = sx * ay - sy * ax, f = (dx * rx + dy * ry + dz * rz) / det; if (f < 0 || g + f > 1) continue; const s = (bx * rx + by * ry + bz * rz) / det; if (s < 0 || s > 1 || s >= HIT.t) continue;
      HIT.t = s; HIT.k = k; HIT.a = A1; HIT.b = B1; HIT.c = C1; HIT.g = g; HIT.f = f;
    } }
  }
  // point i of a mesh where it is in the picture now, into v[0]
  const mat = new Float32Array(12);
  function place(k, i) {
    const { m, P, I, W } = k, bm = m.skeleton.boneMatrices; mat.fill(0); for (let j = 0; j < 4; j++) { const w = W.getComponent(i, j); if (!w) continue; const o = I.getComponent(i, j) * 16; for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) mat[c * 3 + r] += bm[o + c * 4 + r] * w; }
    const go = (p, w) => { const { x, y, z } = p; p.set(mat[0] * x + mat[3] * y + mat[6] * z + mat[9] * w, mat[1] * x + mat[4] * y + mat[7] * z + mat[10] * w, mat[2] * x + mat[5] * y + mat[8] * z + mat[11] * w); };
    const p = v[0].fromBufferAttribute(P, i).applyMatrix4(m.bindMatrix); go(p, 1); p.applyMatrix4(k.out); return p;
  }
  const ready = k => { const m = k.m; if (!m.skeleton.boneMatrices) return false; (k.out ||= m.matrixWorld.clone()).multiplyMatrices(m.matrixWorld, m.bindMatrixInverse); return true; };
  // a few thousand points of the skin as they lie now, in a grid, so that a drop only looks at its neighbours. Good for a third of a second
  function look() {
    if (snap && Math.abs(T - snapT) < .33) return snap; wear(); snapT = T; tick++; for (const k of skin) k.ok = k.m.visible && ready(k); const D = dots, c = D.h.length, s = snap ||= { p: new Float32Array(c * 3), n: new Float32Array(c * 3), b: D.h, next: new Int32Array(c), head: null, dim: [0, 0, 0], lo: null, count: c }, lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9];
    for (let i = 0; i < c; i++) { const e = D.list[D.b[i]].matrixWorld.elements, o = i * 3, x = D.p[o], y = D.p[o + 1], z = D.p[o + 2], a = D.n[o], b = D.n[o + 1], d = D.n[o + 2]; for (let j = 0; j < 3; j++) { const w = s.p[o + j] = e[j] * x + e[j + 4] * y + e[j + 8] * z + e[j + 12]; if (w < lo[j]) lo[j] = w; if (w > hi[j]) hi[j] = w; } const nx = e[0] * a + e[4] * b + e[8] * d, ny = e[1] * a + e[5] * b + e[9] * d, nz = e[2] * a + e[6] * b + e[10] * d, l = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1); s.n[o] = nx * l; s.n[o + 1] = ny * l; s.n[o + 2] = nz * l; }
    s.lo = lo; s.dim = lo.map((x, j) => c ? Math.min(80, Math.floor((hi[j] - x) / CELL) + 1) : 0); const cells = s.dim[0] * s.dim[1] * s.dim[2]; if (!s.head || s.head.length < cells) s.head = new Int32Array(cells); s.head.fill(-1);
    for (let i = 0; i < c; i++) { const o = i * 3, X = s.dim[0], Y = s.dim[1], h = Math.min(X - 1, (s.p[o] - lo[0]) / CELL | 0) + X * (Math.min(Y - 1, (s.p[o + 1] - lo[1]) / CELL | 0) + Y * Math.min(s.dim[2] - 1, (s.p[o + 2] - lo[2]) / CELL | 0)); s.next[i] = s.head[h]; s.head[h] = i; } return s;
  }
  // the points of the skin near x, y, z: for each mesh the nearest one, and there the triangles themselves
  const best = new Int32Array(32), dist = new Float32Array(32);
  function touch(s, x, y, z, dx, dy, dz) {
    const a = Math.floor((x - s.lo[0]) / CELL), b = Math.floor((y - s.lo[1]) / CELL), c = Math.floor((z - s.lo[2]) / CELL), [X, Y, Z] = s.dim; if (a < -1 || b < -1 || c < -1 || a > X || b > Y || c > Z) return false; const n = Math.min(32, skin.length); let any = false; for (let i = 0; i < n; i++) { best[i] = -1; dist[i] = REACH * REACH; }
    for (let k = Math.max(0, c - 1); k <= Math.min(Z - 1, c + 1); k++) for (let j = Math.max(0, b - 1); j <= Math.min(Y - 1, b + 1); j++) for (let i = Math.max(0, a - 1); i <= Math.min(X - 1, a + 1); i++) for (let q = s.head[i + X * (j + Y * k)]; q >= 0; q = s.next[q]) { const o = q * 3, m = dots.m[q]; if (m >= n) continue; const e = (s.p[o] - x) ** 2 + (s.p[o + 1] - y) ** 2 + (s.p[o + 2] - z) ** 2; if (e < dist[m] && s.n[o] * dx + s.n[o + 1] * dy + s.n[o + 2] * dz < 0) { dist[m] = e; best[m] = q; any = true; } }
    if (!any) return false; HIT.t = 9; for (let i = 0; i < n; i++) if (best[i] >= 0 && skin[i].ok) pierce(skin[i], dots.f[best[i]], x - dx, y - dy, z - dz, dx * 2, dy * 2, dz * 2); return HIT.t <= 1;
  }
  // the skin point of HIT for the shader: where it is at rest, and the four bones that carry it most. -> false: no room for its bones
  const share = new Map();
  function stick(q, r) {
    const { k, a, b, c, g, f } = HIT, { R, I, W, m } = k, h = 1 - g - f, Z = m.geometry.attributes.normal; share.clear(); for (const [i, w] of [[a, h], [b, g], [c, f]]) for (let j = 0; j < 4; j++) { const y = W.getComponent(i, j) * w; if (y > 0) { const n = I.getComponent(i, j); share.set(n, (share.get(n) || 0) + y); } }
    const four = [...share].sort((x, y) => y[1] - x[1]).slice(0, 4).map(([n, w]) => [slot(m.skeleton, n), w]).filter(x => x[0] >= 0), sum = four.reduce((s, x) => s + x[1], 0); if (!sum) return false;
    for (let j = 0; j < 4; j++) { at.f.array[q + j] = four[j]?.[0] || 0; at.g.array[q + j] = four[j] ? four[j][1] / sum : 0; } const n = v[2].set(0, 0, 0); for (const [i, w] of [[a, h], [b, g], [c, f]]) n.addScaledVector(v[3].fromBufferAttribute(Z, i), w); n.transformDirection(m.bindMatrix);
    const C = at.c.array, N1 = at.d.array; for (let j = 0; j < 3; j++) C[q + j] = R[a * 3 + j] * h + R[b * 3 + j] * g + R[c * 3 + j] * f; C[q + 3] = ROUND[k.hang[a]] * size / .9; N1[q] = n.x; N1[q + 1] = n.y; N1[q + 2] = n.z; N1[q + 3] = r; return true;
  }
  // ---------- One drop: its whole life is worked out here
  function drop(x, y, z, vx, vy, vz, r, col, t0, again) {
    const s = look(), q = next * 4, gap = .028; if (next >= mesh.geometry.instanceCount) mesh.geometry.instanceCount = next + 1; let t = again ? .012 : 0, hit = false, px = x, py = y, pz = z, nx = 0, ny = 1, nz = 0; next = (next + 1) % N;
    for (let i = 0; i < 160 && t < 1.8; i++) {   // on its way in steps of 3 cm
      const wy = vy - G * t, l = Math.hypot(vx, wy, vz) || 1; px = x + vx * t; py = y + vy * t - G / 2 * t * t; pz = z + vz * t;
      if (touch(s, px, py, pz, vx / l * gap, wy / l * gap, vz / l * gap)) { const e = (HIT.t * 2 - 1) * gap / l; t = Math.max(.01, t + e); const { X } = HIT.k, h = 1 - HIT.g - HIT.f, a = HIT.a * 3, b = HIT.b * 3, c = HIT.c * 3; px = X[a] * h + X[b] * HIT.g + X[c] * HIT.f; py = X[a + 1] * h + X[b + 1] * HIT.g + X[c + 1] * HIT.f; pz = X[a + 2] * h + X[b + 2] * HIT.g + X[c + 2] * HIT.f; hit = true; nx = -vx / l; ny = -wy / l; nz = -vz / l; break; }
      if (wy < 0) { const b = bed ? bed(px, pz) : -1, y0 = b < 0 ? floor + .006 : Math.max(floor + .006, b); if (py <= y0) { if (y0 - py < .09) py = y0; if (b > 0) { const d = .02, X1 = bed(px + d, pz), X0 = bed(px - d, pz), Z1 = bed(px, pz + d), Z0 = bed(px, pz - d); if (Math.min(X0, X1, Z0, Z1) > 0) { nx = (X0 - X1) / (2 * d); nz = (Z0 - Z1) / (2 * d); const m = Math.hypot(nx, 1, nz); nx /= m; ny = 1 / m; nz /= m; } } break; } }
      t += gap / l;
    }
    const W = (k, a, b, c, d) => { const w = at[k].array; w[q] = a; w[q + 1] = b; w[q + 2] = c; w[q + 3] = d; }, c = COLORS[col][2], j = rnd(.82, 1.14);
    if (hit) { if (!stick(q, r)) return W('b', 0, 0, 0, 0); } else { W('c', px, py, pz, -1); W('d', nx, ny, nz, r); W('f', 0, 0, 0, 0); W('g', 0, 0, 0, 0); }
    const start = calm.matches ? T - t : t0; W('a', x, y, z, start); W('b', vx, vy, vz, t); W('e', c[0] * j, c[1] * j, c[2] * j, Math.random()); dirty = true;
    // a big one splashes: two or three small ones jump off the skin
    if (hit && !again && r > .010 && Math.random() < .5) { const sp = Math.hypot(vx, vy, vz) * .22; for (let i = 0; i < 2; i++) drop(px + nx * .01, py + ny * .01, pz + nz * .01, (nx + rnd(-.8, .8)) * sp, (ny + rnd(-.8, .8)) * sp + .4, (nz + rnd(-.8, .8)) * sp, r * rnd(.25, .45), col, start + t, true); }
  }
  const world = s => { const b = node(s.bone); b.updateWorldMatrix(true, false); const e = b.matrixWorld.elements, k = size / (Math.hypot(e[0], e[1], e[2]) || 1); return b.localToWorld(v[4].set(s.p[0] * sign * k, s.p[1] * k, s.p[2] * sign * k)); };
  const start = s => s.from.map((x, i) => org[i] + x * size);
  function throwOne(s) {
    const a = start(s), h = world(s), [vx, vy, vz] = aim(a, [h.x, h.y, h.z], s.force), sp = Math.hypot(vx, vy, vz), d = v[5].set(vx, vy, vz).normalize(), y = v[6].set(0, 1, 0); if (Math.abs(d.y) > .95) y.set(1, 0, 0); y.cross(d).normalize(); const z = v[7].copy(d).cross(y), w = Math.random() * 2 * PI, o = Math.tan(s.spread * PI / 180) * Math.random() ** .8, m = sp * rnd(.82, 1.08), g = Math.cos(w) * o, f = Math.sin(w) * o;
    drop(a[0] + y.x * g * .03, a[1], a[2] + y.z * g * .03, (d.x + y.x * g + z.x * f) * m, (d.y + y.y * g + z.y * f) * m, (d.z + y.z * g + z.z * f) * m, (.0045 + .0155 * Math.random() ** 2.2) * s.size, s.color, T, false);
  }
  // part: 1 throws all of it; less throws a little, at once
  function fire(list, part = 1) { if (!NODES || !list?.length) return; build(); snapT = -9; for (const s of list) queue.push({ s, n: Math.max(4, Math.round(s.amount * part)), done: 0, t: 0, flow: part < 1 ? 0 : s.flow }); }
  function clear() { queue = []; next = 0; u.wash.value = 0; if (mesh) { at.b.array.fill(0); at.b.needsUpdate = true; mesh.geometry.instanceCount = 1; slots = []; mesh.visible = false; } }
  function step(dt) {
    if (!NODES) return; if (warm && !--warm && !queue.length) mesh.visible = false; if (demo && !hold && (wait -= dt) < 0) { clear(); fire(demo()); wait = 3 + Math.max(0, ...demo().map(s => s.flow)); } if (cur && arrow) aimAt(); if (!queue.length && !mesh?.visible) return; T += dt; u.T.value = T;
    if (queue.length) { const at0 = performance.now(); for (const q of queue) { q.t += dt; const x = q.flow ? Math.min(1, q.t / q.flow) : 1, due = Math.round(q.n * (1 - (1 - x) ** 1.7)); while (q.done < due && (q === queue[0] && !q.now || performance.now() - at0 < 1)) { throwOne(q.s); q.done++; q.now = true; } q.now = false; } queue = queue.filter(q => q.done < q.n); }   // about a thousandth of a second in one picture, no more: the rest leaves in the next
    if (dirty) { dirty = false; for (const k of 'abcdefg') at[k].needsUpdate = true; mesh.visible = true; }
  }
  // ---------- For the card: the pointer, and what is under a finger
  function aimAt() { const s = cur(); arrow.visible = !!s; if (!s) return; const a = start(s); AU.A.value.set(...a); AU.B.value.copy(world(s)); }
  function mark(get) {
    cur = get; if (!get) { if (arrow) arrow.visible = false; return; } if (!arrow) { const p = pointer(), g = new Geo(); g.setAttribute('position', new Attr(new Float32Array(p.pos), 3)); g.setAttribute('k', new Attr(new Float32Array(p.k), 3)); g.setIndex(p.ix); AU = { A: { value: new V() }, B: { value: new V() }, S: { value: 1 } }; arrow = new Mesh(g, new Shader({ uniforms: AU, vertexShader: PV, fragmentShader: PF, transparent: true, depthTest: false, depthWrite: false })); arrow.frustumCulled = false; arrow.renderOrder = 20; A.scene.add(arrow); } aimAt();
  }
  const flat = p => { const q = v[0].copy(p).project(A.camera); return [(q.x + 1) / 2 * innerWidth, (1 - q.y) / 2 * innerHeight, q.z]; }, ends = () => cur?.() ? { from: flat(AU.A.value), hit: flat(AU.B.value) } : null;
  // the start goes with the finger, as far from the lens as it is
  function pull(s, dx, dy) { const a = start(s), f = flat(v[3].set(...a)), p = v[0].set((f[0] + dx) / innerWidth * 2 - 1, 1 - (f[1] + dy) / innerHeight * 2, f[2]).unproject(A.camera); s.from = [p.x, p.y, p.z].map((x, i) => lim((x - org[i]) / size, i === 1 ? -.5 : -2.8, 2.8)); }
  // a new one never starts outside the picture, or its ball could not be taken hold of
  function bring(s) { const f = flat(v[3].set(...start(s))), c = (x, a, b) => Math.min(b, Math.max(a, x)); pull(s, c(f[0], 48, innerWidth - 48) - f[0], c(f[1], 150, innerHeight * .6) - f[1]); }
  function pick(x, y) {   // the skin under the finger -> { bone, p, from } or null
    wear(); const o = A.camera.position, d = v[5].set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5).unproject(A.camera).sub(o).normalize(), D = [d.x, d.y, d.z], O = [o.x, o.y, o.z]; let best = 1e9, bone = -1; const nor = [0, 1, 0];
    for (const k of skin) {
      if (!k.m.visible || !ready(k)) continue; const near = k.m.skeleton.bones.map(b => { const q = v[2].setFromMatrixPosition(b.matrixWorld).sub(o); return q.addScaledVector(d, -q.dot(d)).length() < .42 * size; }), n = k.P.count, X = k.Y ||= new Float32Array(n * 3), done = new Uint8Array(n), I = k.m.geometry.index, c = I ? I.count : n;
      const get = i => { if (!done[i]) { done[i] = 1; const p = place(k, i); X[i * 3] = p.x; X[i * 3 + 1] = p.y; X[i * 3 + 2] = p.z; } return i * 3; };
      for (let t = 0; t < c; t += 3) {
        const a = I ? I.getX(t) : t, b = I ? I.getX(t + 1) : t + 1, e = I ? I.getX(t + 2) : t + 2; if (k.hang[a] < 0 || !near[k.lead[a]]) continue; const i = get(a), j = get(b), l = get(e);
        const ax = X[j] - X[i], ay = X[j + 1] - X[i + 1], az = X[j + 2] - X[i + 2], bx = X[l] - X[i], by = X[l + 1] - X[i + 1], bz = X[l + 2] - X[i + 2], qx = D[1] * bz - D[2] * by, qy = D[2] * bx - D[0] * bz, qz = D[0] * by - D[1] * bx, det = ax * qx + ay * qy + az * qz; if (Math.abs(det) < 1e-12) continue;
        const sx = O[0] - X[i], sy = O[1] - X[i + 1], sz = O[2] - X[i + 2], g = (sx * qx + sy * qy + sz * qz) / det; if (g < 0 || g > 1) continue; const rx = sy * az - sz * ay, ry = sz * ax - sx * az, rz = sx * ay - sy * ax, f = (D[0] * rx + D[1] * ry + D[2] * rz) / det; if (f < 0 || g + f > 1) continue; const s = (bx * rx + by * ry + bz * rz) / det; if (s < .05 || s >= best) continue;
        best = s; bone = k.hang[a]; nor[0] = ay * bz - az * by; nor[1] = az * bx - ax * bz; nor[2] = ax * by - ay * bx;
      }
    }
    if (bone < 0) return null; const l = Math.hypot(...nor) || 1, side = nor[0] * D[0] + nor[1] * D[1] + nor[2] * D[2] > 0 ? -1 : 1, w = v[6].copy(o).addScaledVector(d, best), b = node(BONES[bone]), name = NODES[BONES[bone]] ? BONES[bone] : BONES.find(n => NODES[n] === b) || 'hips';
    // the first place to throw from: about a metre away, out from the skin and a little to the side, never from inside the bed
    const f = nor.map(x => x / l * side); f[0] += .36; f[2] += .22; f[1] = Math.max(.45, f[1]); const m = Math.hypot(...f), W = [w.x, w.y, w.z]; b.updateWorldMatrix(true, false); const e = b.matrixWorld.elements, z = (Math.hypot(e[0], e[1], e[2]) || 1) / size, p = b.worldToLocal(w); return { bone: name, p: [p.x * sign * z, p.y * z, p.z * sign * z], from: f.map((x, i) => (W[i] + x / m - org[i]) / size) };
  }
  return {
    begin(nodes, at_, floorY) { NODES = nodes; org = at_; floor = floorY; size = A.hipsWorldH || .9; sign = A.S || 1; clear(); /* its shader is made now, behind the black, and not at the first good tap */ snap = null; build(); try { bed = bedMap(room?.bed); } catch (err) { console.warn('Bed', err); } look(); try { for (let i = 0; i < 60; i++) throwOne(movieHit()); } catch (err) { console.warn('Splash', err); } clear();   /* a few nobody sees: the browser has this code ready then, and the real throw doesn't stumble */ mesh.visible = true; warm = 3; }, fire, clear, step, mark, ends, pull, bring, pick,
    // the end: the wave of the morning takes it all away. x: seconds since the beat
    wash(x, dawn) { u.day.value = dawn; if (!mesh?.visible) return; u.wash.value = lim((x - 3.2) / 1.3, 0, 1); if (u.wash.value >= 1) clear(); },
    show(get) { demo = get; wait = .3; hold = false; mark(get && (() => get.cur())); if (!get) clear(); }, again() { wait = Math.min(wait, .35); }, rest(on) { hold = on; if (!on) wait = .15; else clear(); },
    end() { demo = null; mark(null); clear(); NODES = null; u.day.value = 0; skin = skinOf = snap = dots = null; }, get flying() { return !!mesh?.visible; },
  };
}
