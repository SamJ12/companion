// V6.25.0: the whole dancing game (track, notes, flashes, combo, score) in one go on the graphics chip. It used to be painted piece
// by piece: every note, every light, every flash was a drawing of its own, and the combo was built by the page out of blurred and
// shining elements that were drawn anew in every picture, more of them the higher the combo. That is why hard songs got hot towards
// their end. Now everything that glows is drawn once, before the song, into three pictures; a picture of the game is a list of little
// rectangles cut out of them, handed over at once. Five notes or fifty: the same few calls.
// The look is that of draw() in note-core-worker.js and of #rh .cbm in index.html, number for number. Runs on the second core.
import { keep, dockPicture, dockSize, spring } from './note-core-worker.js?v=6250';
export const LANES = ['#ff9ccf', '#ffd27a', '#8ef0c8', '#9fc4ff'], LIGHT = ['#ff5fae', '#ffb43c', '#2fe6a6', '#4f9dff', '#ffc94a'], NEAR = -.12, BIG = 1.25, LEVELS = 16;
const V = `#version 300 es
in vec2 p;in vec2 u;in vec4 a;in vec4 b;in vec2 g;uniform vec2 size;out vec2 U;out vec4 A;out vec4 B;out float G;out vec2 X;flat out int M;
void main(){U=u;A=a;B=b;G=g.x;M=int(g.y+.5);X=p;gl_Position=vec4(p.x/size.x*2.-1.,1.-p.y/size.y*2.,0.,1.);}`;
// what a rectangle can be: 0 cut out of the lights, 4 of the words and numbers, 6 of the docks; 1 plain with soft edges; 2 the glass of
// the track with its lanes; 3 its lines; 5 a word with the rainbow running through; 7 a splinter of a number; 8 the sheen; 9 like 0, but only on the track
const F = `#version 300 es
precision highp float;in vec2 U;in vec4 A;in vec4 B;in float G;in vec2 X;flat in int M;out vec4 o;uniform sampler2D t0,t1,t2,ra,rb;uniform vec4 geo,geo2;uniform vec4 lane[4];uniform vec4 rail[4];uniform vec2 beat;uniform vec3 glass[3];uniform vec3 rain[6];
float ramp(float a,float b,float v){return clamp((v-a)/(b-a),0.,1.);}
void main(){vec4 c=mix(A,B,clamp(G,0.,1.));float px=geo2.z;
 if(M==0){o=texture(t0,U)*c;return;}if(M==4){o=texture(t1,U)*c;return;}if(M==6){o=texture(t2,U)*c;return;}
 if(M==1){float e=clamp((U.y-abs(U.x))*px+.5,0.,1.);o=c*e;return;}
 if(M==5){float f=fract(G)*5.;int i=int(f);o=texture(t1,U).a*vec4(mix(rain[i],rain[i+1],f-float(i)),1.)*A.a;return;}
 if(M==7){if(G<0.||G>1.)discard;o=texture(t1,U)*A;return;}
 // geo: cx, half width at the front, far y, front y; geo2: scale far away, y of the near edge
 float s=geo2.x+(X.y-geo.z)*(1.-geo2.x)/(geo.w-geo.z),v=clamp((X.y-geo.z)/(geo2.y-geo.z),0.,1.),q=(X.x-geo.x)/(geo.y*s);
 if(M==9){float e=clamp((1.-abs(q))*geo.y*s*px+.5,0.,1.);o=texture(t0,U)*c*e;return;}
 int l=int(clamp(floor(q*2.+2.),0.,3.));vec4 L=lane[l];
 if(M==2){vec3 m=texture(ra,U).rgb;float ga=v<.3?mix(0.,.45,v/.3):mix(.45,.62,(v-.3)/.7);vec3 gc=v<.3?mix(glass[0],glass[1],v/.3):mix(glass[1],glass[2],(v-.3)/.7);
  float y=clamp((X.y-geo.z)/(geo2.w-geo.z),0.,1.),w=y<.35?mix(0.,.12,y/.35):y<.85?mix(.12,.32,(y-.35)/.5):mix(.32,.42,(y-.85)/.15);
  ga*=m.b;o=vec4(gc*ga,ga);float e=min(1.,L.a);w*=e*m.r*${BIG};o=vec4(L.rgb*w,w)+o*(1.-w);w=.5*y*e*m.g*${BIG};o=vec4(L.rgb*w,w)+o*(1.-w);return;}
 if(M==8){float m=texture(ra,U).r,l0=float(l);vec2 a=vec2(geo.x+(l0-2.)*geo.y*.5*A.x,A.y),b=vec2(geo.x+(l0-1.)*geo.y*.5*A.z,A.w),d=b-a;float f=dot(X-a,d)/dot(d,d),w=.14*(f<.48?ramp(.3,.48,f):1.-ramp(.48,.62,f));
  w*=m*(.05+.09*min(1.,L.a*${BIG}))/.14;o=vec4(w);return;}
 vec3 m=texture(rb,U).rgb;float w=.3*v*m.r;o=vec4(w);vec4 k=v<beat.y?mix(rail[0],rail[1],v/beat.y):v<(beat.y>.36?.72:.7)?mix(rail[1],rail[2],(v-beat.y)/((beat.y>.36?.72:.7)-beat.y)):mix(rail[2],rail[3],(v-(beat.y>.36?.72:.7))/(beat.y>.36?.28:.3));
 w=k.a*m.g*beat.x;o=vec4(k.rgb*w,w)+o*(1.-w);w=k.a*m.b;o=vec4(k.rgb*w,w)+o*(1.-w);}`;
const hex = c => [parseInt(c.slice(1, 3), 16) / 255, parseInt(c.slice(3, 5), 16) / 255, parseInt(c.slice(5, 7), 16) / 255], LA = LANES.map(hex), LI = LIGHT.map(hex), GOLD = hex('#ffe08a'), WHITE = [1, 1, 1], DEG = Math.PI / 180;
const hsl = (h, s, l) => { h = ((h % 360) + 360) % 360 / 30; const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [f(0), f(8), f(4)]; };
export const bezier = (x1, y1, x2, y2) => t => { if (t <= 0) return 0; if (t >= 1) return 1; let u = t; for (let i = 0; i < 7; i++) { const x = 3 * u * (1 - u) * (1 - u) * x1 + 3 * u * u * (1 - u) * x2 + u * u * u - t, d = 3 * (1 - u) * (1 - u) * x1 + 6 * u * (1 - u) * (x2 - x1) + 3 * u * u * (1 - x2); if (Math.abs(d) < 1e-5) break; u = Math.min(1, Math.max(0, u - x / d)); } return 3 * u * (1 - u) * (1 - u) * y1 + 3 * u * u * (1 - u) * y2 + u * u * u; };
const SLAM = bezier(.2, 1.5, .35, 1), OUT = bezier(0, 0, .58, 1), IN = bezier(.42, 0, 1, 1), RING = bezier(.2, .7, .3, 1), POW = bezier(.2, .8, .3, 1), ROLL = bezier(.2, 1.5, .4, 1), FALL = bezier(.4, 0, .8, .6), LIN = t => t;
// a row of moments [when, x, y, size, slant, turn, how visible] and what holds at time t (0 to 1)
export function at(rows, t, ease = LIN) { let i = 0; while (i < rows.length - 2 && t >= rows[i + 1][0]) i++; const a = rows[i], b = rows[i + 1], k = ease(Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])))); return a.map((v, j) => v + (b[j] - v) * k); }
const ARRIVE = [[0, -12, -8, 1.75, -16, 1, .35], [.22, 0, 0, .9, 5, 0, 1], [.38, 2, -1, 1.06, -2, 0, 1], [.5, -2, 1, 1, 0, 0, 1], [.62, 1.5, -1, 1, 0, 0, 1], [.74, -1, .5, 1, 0, 0, 1], [.86, .5, 0, 1, 0, 0, 1], [1, 0, 0, 1, 0, 0, 1]];
const ENTER = [[0, -90, 0, 1, -24, 0, 0], [.3, 10, 0, 1, 6, 0, 1], [.45, -5, 0, 1, 0, 0, 1], [.58, 4, 0, 1, 0, 1, 1], [.72, -2, 0, 1, 0, -1, 1], [.86, 1, 0, 1, 0, 0, 1], [1, 0, 0, 1, 0, 0, 1]];
const JOLT = [[0, -8, 0, 1.08, 0, 0, 1], [.3, 4, 0, 1, 0, 2, 1], [1, 0, 0, 1, 0, 0, 1]], COME = [[0, -30, 0, 2.1, 0, 0, 0], [.35, 0, 0, .92, 0, 0, 1], [.6, 0, 0, 1.06, 0, 0, 1], [1, 0, 0, 1, 0, 0, 1]];
// colours of the combo, step by step (--ng, --ns, --nglow, --rg, --rs, --rglow in index.html)
const T = [[[WHITE, hex('#ffe1f0')], hex('#ff6fb5'), [...hex('#ff6fb5'), .45], [WHITE, hex('#ffd0ea')], hex('#ff6fb5'), [...hex('#ff6fb5'), .5]], 0,
  [[WHITE, hex('#e6d8ff')], hex('#9b7bff'), [160 / 255, 130 / 255, 1, .6], [WHITE, hex('#d9c9ff')], hex('#8a6bff'), [160 / 255, 130 / 255, 1, .6]],
  [[hex('#fff7d6'), hex('#ffc94a')], hex('#ff7a2f'), [1, 190 / 255, 80 / 255, .75], [hex('#fff7d6'), hex('#ffb43c')], hex('#e0582a'), [1, 170 / 255, 60 / 255, .75]],
  [null, hex('#7a2fd0'), [1, 200 / 255, 240 / 255, .85], null, hex('#7a2fd0'), [1, 210 / 255, 240 / 255, .9]]]; T[1] = T[0];
const RAIN = ['#ff9ccf', '#fff1b8', '#8ef0c8', '#9fc4ff', '#d7a8ff', '#ff9ccf'].map(hex), PINK = hex('#ff6fb5');
export const WORDS = [[10, 'Nice!', 1], [25, 'Sweet!', 2], [50, 'Dreamy!', 3], [75, 'Wild!', 3], [100, 'Unstoppable!', 4]];
export const hud = () => ({ combo: 0, at: -1e9, jr: 0, tier: 0, tension: 0, on: false, since: -1e9, enter: -1e9, jolt: -1e9, words: [], waves: [], shards: [], goal: 0, shown: 0, digits: [], hot: false, a: .5, s: .75 });
// one more, or the end of a combo (the engine's Pe())
export function count(h, C, now, random = Math.random) {
  if (!C) { const was = h.combo; h.combo = 0; h.tension = 0; h.waves.length = 0; if (was >= 3 && h.on) for (let j = 0; j < 3; j++) h.shards.push({ t: now, n: String(was), j, x: (j - 1) * 22, r: (j - 1) * 18 + (random() - .5) * 10, tier: h.tier }); h.on = false; h.tier = 0; h.since = -1e9; h.words = []; return; }
  h.combo = C; h.tension = Math.min(1, h.tension + .22); if (C < 3) return; if (!h.on) { h.on = true; h.since = h.enter = now; }
  h.at = now; h.jr = (random() - .5) * 9; h.waves.push(now); if (h.tier >= 3) h.waves.push(now + 90); while (h.waves.length > 24) h.waves.shift();
  const w = WORDS.filter(w => C >= w[0]).pop(), last = h.words.at(-1); if (w && w[1] !== last?.w) { h.tier = w[2]; if (last) last.out = now; h.words = h.words.slice(-1); h.words.push({ w: w[1], t: now }); h.jolt = now; }
}

export function painter(cv, trouble) {
  const gl = cv.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, depth: false, stencil: false, powerPreference: 'low-power' }); if (!gl) return null;
  cv.addEventListener?.('webglcontextlost', e => { e.preventDefault(); trouble('graphics chip lost'); });
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error('painter ' + gl.getShaderInfoLog(s)); return s; }, pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, V)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, F)); gl.linkProgram(pg); if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) throw Error('painter ' + gl.getProgramInfoLog(pg)); gl.useProgram(pg);
  const N = 14, MAX = 3000, D = new Float32Array(MAX * 4 * N), ix = new Uint16Array(MAX * 6); for (let i = 0; i < MAX; i++) ix.set([0, 1, 2, 0, 2, 3].map(k => i * 4 + k), i * 6);
  const vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, D.byteLength, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
  for (const [n, k, o] of [['p', 2, 0], ['u', 2, 2], ['a', 4, 4], ['b', 4, 8], ['g', 2, 12]]) { const l = gl.getAttribLocation(pg, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, N * 4, o * 4); }
  const U = n => gl.getUniformLocation(pg, n), un = Object.fromEntries(['size', 't0', 't1', 't2', 'ra', 'rb', 'geo', 'geo2', 'lane', 'rail', 'beat', 'glass', 'rain'].map(n => [n, U(n)])), tx = []; ['t0', 't1', 't2', 'ra', 'rb'].forEach((n, i) => { gl.uniform1i(un[n], i); tx[i] = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tx[i]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); });
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.enable(gl.BLEND); gl.uniform3fv(un.rain, RAIN.flat()); gl.clearColor(0, 0, 0, 0);
  const load = (i, img, mips) => { gl.activeTexture(gl.TEXTURE0 + i); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); if (mips) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } };

  // ---------- the pictures everything is cut out of
  let S = {}, H = null, score = null, K = null, slots = null, size = [1, 1];
  function lights(all) {   // the engine's lights and notes, next to each other
    const W = 2048, pad = 8, list = Object.entries(all).sort((a, b) => b[1].height - a[1].height); let x = pad, y = pad, row = 0; const pos = {}; for (const [k, c] of list) { if (x + c.width + pad > W) { x = pad; y += row + pad * 2; row = 0; } pos[k] = [x, y, c.width, c.height]; x += c.width + pad * 2; row = Math.max(row, c.height); }
    const h = y + row + pad, c = new OffscreenCanvas(W, h), g = c.getContext('2d'); for (const [k, i] of list) g.drawImage(i, pos[k][0], pos[k][1]); S = {}; for (const k in pos) { const [a, b, w, q] = pos[k]; S[k] = [a / W, b / h, (a + w) / W, (b + q) / h]; } load(0, c, true); c.width = 1;
  }
  function words(m) { H = m; for (const k in m.map) { const e = m.map[k]; e.uv = [e.x / m.W, e.y / m.H, (e.x + e.pw) / m.W, (e.y + e.ph) / m.H]; } const c = new OffscreenCanvas(m.W, m.H); c.getContext('2d').drawImage(m.img, 0, 0); m.img.close?.(); load(1, c); c.width = 1; }   // by way of a canvas: every browser treats its transparency the same
  function layout(L) {
    const c = new OffscreenCanvas(1, 1), x = c.getContext('2d', { willReadFrequently: true }), d = L.dpr; K = keep(x, { L }, S); size = [L.W, L.H]; const bx = Math.floor(L.cx - L.hw / 2 * K.n.s - 8), by = Math.floor(K.f.y - 2), bw = Math.ceil(L.hw * K.n.s + 16), bh = Math.ceil(K.n.y - K.f.y + 4); K.box = [bx, by, bw, bh];
    c.width = bw * d; c.height = bh * d; const sheet = steps => { const out = new Uint8Array(c.width * c.height * 4); steps.forEach((f, i) => { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.setTransform(d, 0, 0, d, -bx * d, -by * d); x.fillStyle = x.strokeStyle = '#fff'; f(); const p = x.getImageData(0, 0, c.width, c.height).data; for (let j = 3; j < p.length; j += 4) out[j - 3 + i] = p[j]; }); for (let j = 3; j < out.length; j += 4) out[j] = 255; return out; };
    const put = (i, px) => { gl.activeTexture(gl.TEXTURE0 + i); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, c.width, c.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); };
    put(3, sheet([() => K.slabs.forEach(p => x.fill(p)), () => { x.lineWidth = 1.4; K.slabs.forEach(p => x.stroke(p)); }, () => x.fill(K.road)])); put(4, sheet([() => { x.setLineDash([2, 7]); x.lineWidth = 1.2; x.lineCap = 'round'; x.stroke(K.dots); x.setLineDash([]); }, () => { x.lineWidth = 9; x.stroke(K.rails); }, () => { x.lineWidth = 3; x.stroke(K.rails); }])); c.width = c.height = 1;
    const { W, H } = dockSize(L), w = Math.ceil(W * d), h = Math.ceil(H * d), cols = Math.floor(2048 / w), rows = Math.ceil(8 * (LEVELS + 1) / cols); slots = { w, h, W, H, cols, n: cols * rows, tw: cols * w, th: rows * h, at: new Map(), next: 0, todo: [] }; gl.activeTexture(gl.TEXTURE2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, slots.tw, slots.th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const f of [0, 1]) for (let a = 0; a <= LEVELS; a++) for (let l = 0; l < 4; l++) slots.todo.push([l, f, a]);
    const a = K.P(-.1); gl.uniform4f(un.geo, L.cx, L.hw / 2, K.f.y, L.hitY); gl.uniform4f(un.geo2, L.SF, K.n.y, d, a.y); K.a = a;
  }
  // a dock in one state of being pressed: drawn when first needed, all of them before the song starts
  function dock(l, F_, a) { const key = l + 4 * F_ + 8 * a; let i = slots.at.get(key); if (i === undefined) { i = slots.next++ % slots.n; for (const [k, v] of slots.at) if (v === i) slots.at.delete(k); slots.at.set(key, i); gl.activeTexture(gl.TEXTURE2); gl.texSubImage2D(gl.TEXTURE_2D, 0, i % slots.cols * slots.w, Math.floor(i / slots.cols) * slots.h, gl.RGBA, gl.UNSIGNED_BYTE, dockPicture(K.L, l, F_, a)); } const x = i % slots.cols * slots.w, y = Math.floor(i / slots.cols) * slots.h; return [x / slots.tw, y / slots.th, (x + slots.w) / slots.tw, (y + slots.h) / slots.th]; }
  const prepare = n => { while (slots?.todo.length && n--) dock(...slots.todo.shift()); return !!slots && !slots.todo.length && !!S.glint && !!H; };

  // ---------- one picture: the list
  let q = 0, runs = [], over = true; const mode = o => { if (o !== over || !runs.length) { runs.push([o, q]); over = o; } }, full = [0, 0, 1, 1];
  function put(m, x0, y0, x1, y1, x2, y2, x3, y3, uv, A, B = A, g0 = 0, g1 = g0, g2 = g1, g3 = g0) {   // corners: top left, top right, bottom right, bottom left
    if (q >= MAX) return; let o = q++ * 4 * N; const P = [x0, y0, uv[0], uv[1], g0, x1, y1, uv[2], uv[1], g1, x2, y2, uv[2], uv[3], g2, x3, y3, uv[0], uv[3], g3];
    for (let i = 0; i < 20; i += 5, o += N) { D[o] = P[i]; D[o + 1] = P[i + 1]; D[o + 2] = P[i + 2]; D[o + 3] = P[i + 3]; D[o + 4] = A[0]; D[o + 5] = A[1]; D[o + 6] = A[2]; D[o + 7] = A[3]; D[o + 8] = B[0]; D[o + 9] = B[1]; D[o + 10] = B[2]; D[o + 11] = B[3]; D[o + 12] = P[i + 4]; D[o + 13] = m; }
  }
  const gray = a => [a, a, a, a], ink = (c, a) => [c[0] * a, c[1] * a, c[2] * a, a], box = (m, uv, x, y, w, h, A, B, g0, g1) => put(m, x, y, x + w, y, x + w, y + h, x, y + h, uv, A, B, g0, g0, g1, g1);
  const line = (x0, y0, x1, y1, w, A, B = A) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, e = w / 2 + 1, nx = -dy / l * e, ny = dx / l * e; put(1, x0 + nx, y0 + ny, x0 - nx, y0 - ny, x1 - nx, y1 - ny, x1 + nx, y1 + ny, [e, w / 2, -e, w / 2], A, B, 0, 0, 1, 1); };

  function draw(G, t, now) {
    const L = G.L, { P, laneX } = K, F_ = G.fever ? 1 : 0, lead = G.song.lead, lw = L.hw / 4, hue = now / 20, notes = G.notes, beat = ((t - G.song.start) / (G.song.st * 4)) % 1, pulse = Math.max(0, 1 - Math.max(0, beat) * 3.2); q = 0; runs = []; over = true; mode(true);
    const E = [0, 1, 2, 3].map(l => Math.min(BIG, .08 + G.lamp[l] * .4 + G.lglow[l] * .34 + G.prs[l] * .75)), li = l => F_ ? 4 : l; gl.uniform4fv(un.lane, E.flatMap((e, l) => [...LI[li(l)], e / BIG])); gl.uniform3fv(un.glass, F_ ? [36, 20, 60, 30, 16, 52, 60, 40, 30].map(v => v / 255) : [36, 20, 60, 30, 16, 52, 36, 20, 62].map(v => v / 255));
    gl.uniform4fv(un.rail, F_ ? [...hsl(hue, .9, .75), 0, ...hsl(hue + 60, .9, .75), 1, ...hsl(hue + 160, .9, .78), 1, ...hsl(hue + 260, .9, .8), 1] : [...LA[3], 0, ...LA[3], 1, ...LA[0], 1, ...GOLD, 1]); gl.uniform2f(un.beat, .3 + .28 * pulse, F_ ? .35 : .4);
    const [bx, by, bw, bh] = K.box; box(2, full, bx, by, bw, bh, gray(1));
    const onLane = (s, l, z0, z1, wf, a) => { const p0 = P(z0), p1 = P(z1), c0 = laneX(l, p0.s), c1 = laneX(l, p1.s), w = lw * wf * (p0.s * .6 + p1.s * .4); put(9, c1 - w / 2, p1.y, c1 + w / 2, p1.y, c0 + w / 2, p0.y, c0 - w / 2, p0.y, S[s], gray(a)); };
    for (let l = 0; l < 4; l++) { const e = E[l]; onLane('lamp' + li(l), l, -.04, .55 + .35 * Math.min(1, e), 1.05, Math.min(1, e * .55)); }
    mode(false); for (let l = 0; l < 4; l++) { const e = E[l], a = Math.min(.8, e * .45), s = 'edge' + li(l); onLane(s, l - .44, -.06, .9, .3, a); onLane(s, l + .44, -.06, .9, .3, a); if (G.prs[l] > .01) { onLane(s, l - .5, -.03, .95, .42, G.prs[l] * .6); onLane(s, l + .5, -.03, .95, .42, G.prs[l] * .6); } }
    { const a = P(.05), b = P(.6); box(8, full, bx, by, bw, bh, [a.s, a.y, b.s, b.y]); } mode(true); box(3, full, bx, by, bw, bh, gray(1));

    while (G.first < notes.length && notes[G.first].t + G.song.longest < t - .5) G.first++; let end = G.first; while (end < notes.length && notes[end].t - t <= lead) end++;
    for (let i = G.first; i < end; i++) {
      const n = notes[i], h = G.hit[i] || 0, bad = h & 2 || h & 4; if (!n.len || n.t + n.len < t - .3 || G.hold[n.lane] === i || h & 8) continue; const live = h & 1 && !(h & 4), zA = Math.max(live ? 0 : NEAR, (n.t - t) / lead), zB = Math.min(1, (n.t + n.len - t) / lead); if (zB <= zA || zB < 0) continue;
      const a = P(zA), b = P(zB), wa = lw * .34 * a.s, wb = lw * .34 * b.s, col = F_ ? GOLD : LA[n.lane], X = laneX(n.lane, a.s), Y = laneX(n.lane, b.s), g = bad ? [200 / 255, 190 / 255, 220 / 255] : col, st = gray(bad ? .15 : .6);
      put(1, Y - wb, b.y, Y + wb, b.y, X + wa, a.y, X - wa, a.y, [0, 9, 0, 9], ink(g, bad ? .06 : 34 / 255), ink(g, bad ? .16 : 136 / 255), 0, 0, 1, 1); line(Y - wb, b.y, Y + wb, b.y, 1.3, st); line(Y + wb, b.y, X + wa, a.y, 1.3, st); line(X + wa, a.y, X - wa, a.y, 1.3, st); line(X - wa, a.y, Y - wb, b.y, 1.3, st);
    }
    for (let i = end - 1; i >= G.first; i--) { const n = notes[i], h = G.hit[i] || 0; if (h & 1 || n.t + (n.len || 0) < t - .3) continue; const z = (n.t - t) / lead; if (z < NEAR) continue; const p = P(z), w = lw * .92 * p.s, hh = w * 64 / 240; box(0, S['pill' + (F_ ? 4 : n.lane)], laneX(n.lane, p.s) - w / 2, p.y - hh / 2, w, hh, gray((h & 2 ? .22 : 1) * Math.min(1, (1 - z) * 5))); }
    { const y = L.hitY, x0 = L.cx - L.hw / 2, w = L.hw, a = gray(0), b = gray(.51); line(x0, y, x0 + w * .12, y, 1.6, a, b); line(x0 + w * .12, y, x0 + w * .88, y, 1.6, b); line(x0 + w * .88, y, x0 + w, y, 1.6, b, a); }
    for (let l = 0; l < 4; l++) box(6, dock(l, F_, Math.round(G.prs[l] * LEVELS)), laneX(l, 1) - slots.W / 2, L.hitY - slots.H / 2, slots.w / L.dpr, slots.h / L.dpr, gray(1));

    mode(false);
    for (let l = 0; l < 4; l++) {
      const c = LI[li(l)], X = laneX(l, 1), hT = (now - G.heldAt[l]) / 1000, thumb = G.held[l] ? Math.min(1, hT / .06) : G.relAt[l] > G.heldAt[l] ? Math.exp(-(now - G.relAt[l]) / 120) : 0;
      if (thumb > .01) { const r = lw * .95 * (G.held[l] ? 1 + .6 * (1 - Math.exp(-hT / .7)) : 1); box(0, S['halo' + li(l)], X - r, L.hitY - r * .45, r * 2, r * .9, gray(thumb * .8)); }
      const h = notes[G.hold[l]]; if (!h || t > h.t + h.len) continue; const zEnd = Math.min(1, (h.t + h.len - t) / lead); if (zEnd < .02) continue;
      const settle = Math.exp(-hT / .75), amp = 1.6 + 7 * settle, freq = 9 + 22 * settle, spd = 4 + 10 * settle, J = 40, y0 = P(0).y, y1 = P(zEnd).y, row = K.row || (K.row = new Float64Array(41 * 5));
      for (let i = 0; i <= J; i++) { const z = zEnd * i / J, p = P(z), o = i * 5; row[o] = z; row[o + 1] = p.s; row[o + 2] = p.y; row[o + 3] = laneX(l, p.s); row[o + 4] = Math.pow(Math.min(1, (zEnd - z) / .1), .6) * Math.min(1, z / .03 + .4); }
      for (let k = 0; k < 14; k++) {   // the beam of a held note: fourteen veils, swinging
        const f = k / 13, wf = 2.1 * (1 - f) + .1 * f, al = .035 + .055 * f * f, cc = f > .72 ? WHITE : c, ph = f * 1.6; let lx, rx, py, pa;
        for (let i = 0; i <= J; i++) { const o = i * 5, z = row[o], s = row[o + 1], y = row[o + 2], wav = Math.sin(z * freq - hT * spd * 2 + ph) * amp * s, br = Math.sin(z * freq * .6 - hT * spd * 1.3 + ph * 1.7) * amp * .45 * s, w = (lw * .38 * s * wf + br) * row[o + 4], v = (y - y1) / (y0 - y1 || 1), a = v < .3 ? al * .75 * v / .3 : al * (.75 + .25 * (v - .3) / .7), a0 = row[o + 3] - w + wav, a1 = row[o + 3] + w + wav; if (i) put(1, a0, y, a1, y, rx, py, lx, py, [0, 9, 0, 9], ink(cc, a), ink(cc, pa), 0, 0, 1, 1); lx = a0; rx = a1; py = y; pa = a; }
      }
    }
    for (let i = G.bursts.length - 1; i >= 0; i--) { const b = G.bursts[i], age = (now - b.t) / 1000; if (age > .55 + .15 * b.k) { G.bursts.splice(i, 1); continue; }
      const s = li(b.l), X = laneX(b.l, 1), I = (1 - Math.exp(-age / .018)) * Math.exp(-Math.max(0, age - .03) / (.13 + .09 * b.k)) * b.k, rise = 1 - Math.exp(-age / .11), hh = (190 + 150 * b.k) * (.55 + .7 * rise), ww = lw * (.95 - .25 * rise), r = lw * (.9 + .8 * rise), k = v => gray(Math.min(1, Math.max(0, v)));
      box(0, S['plume' + s], X - ww / 2, L.hitY - hh + 10, ww, hh, k(I * 1.4)); box(0, S['plume' + s], X - ww * 1.2, L.hitY - hh * 1.35 + 10, ww * 2.4, hh * 1.35, k(I * .6)); box(0, S['halo' + s], X - r, L.hitY - r * .42, r * 2, r * .84, k(I)); }
    for (let i = G.sparks.length - 1; i >= 0; i--) { const e = G.sparks[i], age = (now - e.t) / 1000; if (age > e.life) { G.sparks.splice(i, 1); continue; }
      const tw = Math.max(0, Math.sin(age / e.life * Math.PI)), s = e.s * (.5 + .5 * tw), a = e.rot + age * .8, X = laneX(e.l, 1) + e.ox, Y = L.hitY + e.oy - e.vy * age, turn = (s, uv, k) => { const c = Math.cos(a) * s, n = Math.sin(a) * s; put(0, X - c + n, Y - n - c, X + c + n, Y + n - c, X + c - n, Y + n + c, X - c - n, Y - n + c, uv, gray(k)); }; turn(s, S.glint, tw); turn(s * .8, S['halo' + li(e.l)], tw * .6); }

    const word = (w, X, Y, sc, a, glow, col) => { if (!w) return; if (glow) { mode(false); box(0, S[glow[0]], X + glow[2] * sc, Y + glow[3] * sc, glow[4] * sc, glow[5] * sc, gray(a * glow[1])); } mode(true); const x = X - w.w / 2 * sc, y = Y - w.base * sc, W = w.w * sc, h = w.h * sc; if (!col) return box(4, w.uv, x, y, W, h, gray(a));
      const u = w.uv, k = v => u[0] + (u[2] - u[0]) * v, c = v => { v = Math.min(3.9999, Math.max(0, (v * w.w - w.w / 2 + 110) / 55)); const i = v | 0, A = col[i], B = col[i + 1]; return ink(A.map((p, j) => p + (B[j] - p) * (v - i)), a); }; for (let i = 0; i < 12; i++) { const A = i / 12, B = (i + 1) / 12; put(4, x + W * A, y, x + W * B, y, x + W * B, y + h, x + W * A, y + h, [k(A), u[1], k(B), u[3]], c(A), c(B), 0, 1, 1, 0); } };
    const p = G.pop, M = H?.map; if (p && M) { const age = (now - p.t) / 1000; if (age >= 0 && age < .62) { const miss = p.k === 'miss', w = M[p.k], sc = miss ? 1 : .72 + .28 * spring(age * 1.4), a = age < .42 ? 1 : 1 - (age - .42) / .2, Y = L.hitY - 70 - (miss ? -6 * age : 4 * age), tw = w?.tw || 0;
      word(w, L.cx, Y, sc, a, p.k === 'perfect' ? ['halo0', .55, -tw * .75, -36, tw * 1.5, 44] : null); if (p.k === 'perfect') { const r = (9 + 3 * Math.sin(age * 20)) * 2.4 * sc; mode(false); box(0, S.glint, L.cx + (tw / 2 + 2) * sc, Y - 28 * sc, r, r, gray(a)); } } }
    if (G.feverAt && M) { const age = (now - G.feverAt) / 1000; if (age >= 0 && age < 1.7) word(M.fever, L.cx, L.farY - 24, .6 + .4 * spring(age * 1.2), age < 1.25 ? 1 : (1.7 - age) / .45, ['halo4', .6, -150, -52, 300, 64], [0, 1, 2, 3, 4].map(i => hsl(hue + i * 70, .95, .8))); }
    mode(true); if (H?.combo && G.hud) board(G.hud, L, now);
    if (cv.width !== Math.ceil(L.W * L.dpr) || cv.height !== Math.ceil(L.H * L.dpr)) { cv.width = Math.ceil(L.W * L.dpr); cv.height = Math.ceil(L.H * L.dpr); }
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(un.size, size[0], size[1]); gl.clear(gl.COLOR_BUFFER_BIT); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D, 0, q * 4 * N); runs.forEach(([o, from], i) => { const to = runs[i + 1]?.[1] ?? q; if (to > from) { gl.blendFunc(gl.ONE, o ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE); gl.drawElements(gl.TRIANGLES, (to - from) * 6, gl.UNSIGNED_SHORT, from * 12); } });
  }

  // ---------- combo and score. m: where a point of the little box ends up on the screen
  const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  const move = (m, x, y, s = 1, skew = 0, turn = 0, ox = 0, oy = 0, sy = s) => { m = mul(m, [1, 0, 0, 1, ox + x, oy + y]); if (turn) { const c = Math.cos(turn * DEG), n = Math.sin(turn * DEG); m = mul(m, [c, n, -n, c, 0, 0]); } m = mul(m, [s, 0, 0, sy, 0, 0]); if (skew) m = mul(m, [1, 0, Math.tan(skew * DEG), 1, 0, 0]); return mul(m, [1, 0, 0, 1, -ox, -oy]); };
  const on = (m, k, uv, x, y, w, h, A, B, g) => { const X = (a, b) => m[0] * a + m[2] * b + m[4], Y = (a, b) => m[1] * a + m[3] * b + m[5]; put(k, X(x, y), Y(x, y), X(x + w, y), Y(x + w, y), X(x + w, y + h), Y(x + w, y + h), X(x, y + h), Y(x, y + h), uv, A, B, ...(g || [])); };
  // a run of characters. set: which cut (sharp, glow, blurred); grad: colours from top to bottom of a line h high, rainbow: how far it has run
  function run(m, set, text, x, base, A, B, h0, h1, rain, w) { const M = H.map; for (const c of text) { const e = M[set + c], adv = M[set[0] + 's' + c]?.adv ?? e?.adv ?? 0; if (e) { const ex = x + e.ox, ey = base + e.oy; if (rain !== undefined) on(m, 5, e.uv, ex, ey, e.w, e.h, A, A, [(ex - rain) / (2 * w), (ex + e.w - rain) / (2 * w), (ex + e.w - rain) / (2 * w), (ex - rain) / (2 * w)]); else { const a = (ey - h0) / (h1 - h0), b = (ey + e.h - h0) / (h1 - h0); on(m, 4, e.uv, ex, ey, e.w, e.h, A, B, B ? [a, a, b, b] : undefined); } } x += adv; } return x; }
  const width = (set, text) => { let w = 0; for (const c of text) w += H.map[set + c]?.adv || 0; return w; };
  function board(h, L, now) {
    const dt = Math.min(.05, h.last ? (now - h.last) / 1000 : .016), C = H.combo, M = H.map; h.last = now; h.tension = Math.max(0, h.tension - dt * .55); const k = 1 - Math.exp(-dt * 16); h.a += (.5 + .5 * h.tension - h.a) * k; h.s += (.75 + .55 * h.tension - h.s) * k;
    const X0 = 14, Y0 = L.H * .25, mid = 64.7, home = [1, 0, 0, 1, X0, Y0], tilt = (m, r) => move(m, r[1], r[2], r[3], r[4], -6 + r[5], 0, mid);
    if (h.on) {
      const c = T[h.tier], glow = c[2], vis0 = Math.min(1, (now - h.since) / 250), en = (now - h.enter) / 550, jo = (now - h.jolt) / 350, e = en < 1 ? at(ENTER, en) : jo < 1 ? at(JOLT, jo, OUT) : [0, 0, 0, 1, 0, 0, 1], vis = Math.min(vis0, en < 1 ? e[6] : 1), m = tilt(home, e), sh = h.combo >= 3 ? h.tension * (.5 + h.tier * .55) : 0, ml = sh > .05 ? mul(m, [1, 0, 0, 1, (Math.random() - .5) * sh, (Math.random() - .5) * sh]) : m;
      const text = String(h.combo), top = 46, bottom = top + C.line, ht = (now - h.at) / 1000, wN = width('ns', text), g = (a, al) => ink(a, al * vis);
      { const r = M.aura, w = r.w * h.s, hh = r.h * h.s; on(ml, 4, r.uv, -30 + 95 - w / 2, top + C.line / 2 - 70 + 65 - hh / 2, w, hh, g(glow, glow[3] * h.a)); }
      for (let i = h.waves.length - 1; i >= 0; i--) { const a = (now - h.waves[i]) / 800; if (a >= 1) { h.waves.splice(i, 1); continue; } if (a < 0) continue; const v = RING(a), s = .5 + 2.4 * v, r = M.ring; on(ml, 4, r.uv, 38 - r.w / 2 * s, top + C.line / 2 - 8 - r.h / 2 * s, r.w * s, r.h * s, g(glow, (1 - v) * glow[3] / .6)); }
      for (const w of h.words) { const inn = (now - w.t) / 550, o = w.out ? (now - w.out) / 300 : 0; if (o >= 1) continue; const s = 'r', wd = M['rs' + w.w]; if (!wd) continue; const f = inn < 1 ? at(COME, inn, SLAM) : [1, 0, 0, 1, 0, 0, 1], z = IN(o), a = Math.max(0, Math.min(1, f[6])) * (1 - z), mr = move(m, f[1] + 16 * z, 0, f[3], -12 * z, 0, wd.adv / 2, 44 - 16), hot = inn > .175 && inn < .67 && !o, by = 44 - 32 + C.rbase; const cc = T[WORDS.find(q => q[1] === w.w)[2]], cg = hot ? [1, 1, 1, 1] : cc[5];
        run(mr, 'rg', [w.w], 0, by, g(cg, cg[3] * a)); run(mr, 'rs', [w.w], 0, by + 3, g(cc[4], a)); if (cc[3]) run(mr, 'rs', [w.w], 0, by, g(cc[3][0], a), g(cc[3][1], a), 12, 44); else run(mr, 'rs', [w.w], 0, by, gray(a * vis), 0, 0, 1, 0, wd.adv / 2 * 1.0001); }
      { const u = ht / .42, f = u < 1 ? at(ARRIVE, u) : [1, 0, 0, 1, 0, 0, 1], a = f[6], mn = move(ml, f[1], f[2], f[3], f[4], f[5] * h.jr, wN / 2, top + C.line / 2), by = top + C.base, rn = !c[0], sheen = rn ? ((now - h.jolt) / 1600 % 1) * 2 * wN : 0, face = (set, al) => rn ? run(mn, set, text, 0, by, g(WHITE, al), 0, 0, 1, sheen, wN) : run(mn, set, text, 0, by, g(c[0][0], al), g(c[0][1], al), top, bottom);
        if (u < .11) { run(mn, 'nb', text, 0, by + 4, g(c[1], a * a)); face('nb', a); }
        else { const lo = a * a; run(mn, 'ng', text, 0, by, g(glow, glow[3] * a)); if (u < .61) for (const dx of [-3, 3]) run(mn, 'ns', text, dx, by + 4, g(c[1], lo)); run(mn, 'ns', text, 0, by + 4, g(c[1], lo)); if (u < .61) { run(mn, 'ns', text, 3, by, g([1, 60 / 255, 160 / 255], .75 * lo)); run(mn, 'ns', text, -3, by, g([80 / 255, 220 / 255, 1], .75 * lo)); } face('ns', a); }
        if (en > .15 && en < 1) { const b = en < .3 ? .8 : .8 * (1 - (en - .3) / .7); mode(false); const A = gray(b * vis * .5); A[3] = 0; run(mn, 'ns', text, 0, by, A); mode(true); }
        const lx = wN + 8, ly = bottom - 10 - 12.5 + C.lbase; on(ml, 4, M.lab.uv, lx + M.lab.ox, ly + 2 + M.lab.oy, M.lab.w, M.lab.h, g(c[1], 1)); on(ml, 4, M.lab.uv, lx + M.lab.ox, ly + M.lab.oy, M.lab.w, M.lab.h, gray(vis)); }
      { const y = top + C.line - 2 + 13, u = ht / .3, v = u < 1 ? POW(u) : 1, a = 1 - .4 * v, s = 1.8 - .8 * v, br = 1.5 - .5 * v, w = M.powA; const ox = -10 + 70; for (const [e2, cc] of [[M.powB, g(glow, glow[3] * a * br)], [w, gray(Math.min(1, a * br) * vis)]]) on(m, 4, e2.uv, ox - 70 * s + (e2.ox + 0) * s, y + e2.oy * s, e2.w * s, e2.h * s, cc);
        const b = ht / .35; if (b < 1) { const z = OUT(b), sx = .4 + .9 * z, x = 60 + 60 - 30 + 100 * z, r = M.streak; on(m, 4, r.uv, x - r.w / 2 * sx, y - r.h / 2, r.w * sx, r.h, gray((1 - z) * vis)); } }
    }
    for (let i = h.shards.length - 1; i >= 0; i--) { const s = h.shards[i], u = (now - s.t) / 750; if (u >= 1) { h.shards.splice(i, 1); continue; } const z = FALL(u), w = width('ns', s.n), m = move(home, s.x * z, 46 + 70 * z, 1, 0, -6 + (s.r + 6) * z, w / 2, C.line / 2), a0 = s.j * .33, L0 = (x, y) => { const v = y / C.line, left = (a0 - .08 * v) * w, wide = (.39 + (.29 - .31) * 0) * w * (1 - .06 * v); return (x - left) / wide; }; let x = 0; for (const c of s.n) { const e = M['ns' + c]; if (!e) continue; const X = x + e.ox, Y = C.base + e.oy; on(m, 7, e.uv, X, Y, e.w, e.h, gray(1 - z), gray(1 - z), [L0(X, Y), L0(X + e.w, Y), L0(X + e.w, Y + e.h), L0(X, Y + e.h)]); x += e.adv; } }
    // the score counts up by itself; a new digit drops in
    if (h.shown !== h.goal) { h.shown += (h.goal - h.shown) * Math.min(1, dt * 9); if (Math.abs(h.goal - h.shown) < 1) h.shown = h.goal; }
    if (score) { const s = Math.round(h.shown).toLocaleString('en-US'), Z = score, D_ = h.digits; while (D_.length < s.length) D_.unshift({ c: '', t: 0 }); while (D_.length > s.length) D_.shift(); let x = Z.x; const cells = [...s].map((c, i) => { const g = D_[i]; if (g.c !== c) { g.c = c; if (now - g.t > 140) g.t = now; } const v = (now - g.t) / 260, r = v < 1 ? ROLL(v) : 1, o = [c, move([1, 0, 0, 1, x, Z.y], 0, -10.24 * (1 - r), 1, 0, 0, 0, 16, 1.18 - .18 * r)]; x += M['ss' + c]?.adv || 0; return o; }), by = C.sbase;
      for (const [c, m] of cells) run(m, h.hot ? 'sG' : 'sg', c, 0, by, h.hot ? ink([1, 200 / 255, 120 / 255], .8) : ink(PINK, .45)); for (const [c, m] of cells) { run(m, 'ss', c, 0, by + 3, ink(PINK, 1)); run(m, 'ss', c, 0, by, gray(1), ink(hex('#ffd6ec'), 1), 9.6, 32); } }
  }
  return { lights, words, layout, box: b => { score = b; }, prepare, draw, info: () => ({ rectangles: q, calls: runs.length }), stop() { cv.width = cv.height = 1; gl.viewport(0, 0, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT); slots = null; score = null; for (const i of [2, 3, 4]) { gl.activeTexture(gl.TEXTURE0 + i); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); } } };
}
