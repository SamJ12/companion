// V6.39.3 Swell: the one-tap control of Heartbeat (heartbeat.js), Sam's own design ("Swell"), on the live 3D picture. Waves close in on a glass heart in
// the corner by bending the picture behind it; tap as one reaches it and it beats, sends the wave back out and fills with red water. Full: a release.
// His rules, please keep: no meters, lines, dots or words round the heart, the waves ARE the cue. The waves are never drawn, they only bend and lightly
// shade the picture. The heart is between flat and glass: soft, frosted, no shine. The only sound is a two-part heartbeat. The whole screen is the button.
//
// How it sits on the engine: right after the engine has drawn (scene.onAfterRender) the part of its picture that is touched is copied into a texture and
// drawn again through the shader, in the same WebGL context; renderer.resetState() then tells the engine to trust nothing it remembers. Only a box
// round the heart is copied, or as far as a wave going out has got. Hidden, it does nothing at all.
// V6.39.4, Sam: the picture ripples only when a tap succeeds, not at every tap, and more softly (SOFT); the heart is 30 % smaller. The waves coming in
// start as far out as before (reach), so there is as much time to see them.
// V6.39.7: the waves come on the kicks of the song, and the heartbeat sounds with them.
// The heart's surface (256 x 256), the water's height and the three little hearts were worked out once from the design and are files in beta/swell:
// solving them on the phone at every start would take it seconds.
const FS = `#version 300 es
precision highp float;
out vec4 outc;
uniform sampler2D pic;
uniform highp sampler2D form;
uniform vec2 res;uniform float K,T,shown;
uniform vec3 heart;                   // centre, size
uniform float beat,squash,ink,now,flash,dentA,life;uniform vec2 lean,dent;uniform vec3 water;   // surface height, tilt, how stirred up it is
uniform vec4 wave[6];                 // going out: age, strength, colour
uniform vec4 come[5];                 // coming home: distance, presence

vec3 shot(vec2 p){return texture(pic,p/res).rgb;}
// frosted: the picture behind, softened with 18 looks on a spiral. Only the pixels of the heart itself pay for it
vec3 soft(vec2 p){vec3 c=vec3(0.);for(int i=0;i<18;i++){float a=float(i)*2.39996,r=19.*sqrt((float(i)+.5)/18.);c+=texture(pic,(p+vec2(cos(a),sin(a))*r)/res).rgb;}return c/18.;}
// one shape does everything: the drop's body, and how far any point of the scene is from it
const vec2 TIP=vec2(0.,-.60);
vec2 cone(vec2 p,vec2 a,float r){vec2 d=TIP-a,q=p-a;float n=.10-r,k=clamp((dot(q,d)+r*n)/(dot(d,d)-n*n),0.,1.);q-=d*k;r+=n*k;return vec2(r*r-dot(q,q),length(q)-r);}
float body(vec2 p){return texture(form,p/3.+.5).r;}   // the drop's surface, solved once at the start
float away(vec2 p){float a=cone(p,vec2(-.36,.2),.45).y,b=cone(p,vec2(.36,.2),.45).y,h=max(.13-abs(a-b),0.)/.13;return min(a,b)-h*h*.0325*smoothstep(.0,.35,p.y);}
void main(){
  vec2 P=gl_FragCoord.xy/K,sc=vec2(1.+squash*.42,1.-squash*.46)*beat,hv=(P-heart.xy)/heart.z;float hr=heart.z;
  vec3 col=vec3(0.);float al=0.;vec2 L=normalize(vec2(-.55,.84));
  {
    float e=.02,E=away(hv);vec2 n=vec2(away(hv+vec2(e,0.))-E,away(hv+vec2(0.,e))-E);n/=max(length(n),1e-4);
    float D=E*hr,li=dot(n,L);vec2 d=vec2(0.);float glint=0.;vec3 tint=vec3(0.);
    for(int i=0;i<5;i++){             // narrow swells closing in, clearer the nearer they get
      float s=come[i].y;if(s<=0.)continue;float f=come[i].x,w=mix(7.5,13.,clamp(f/150.,0.,1.)),x=(D-f)/w;if(abs(x)>4.)continue;
      float g=exp(-x*x),sl=-2.*x*g;d+=n*sl*s*5.5;glint+=s*(sl*li*.20+g*(.22+.20*max(li,0.)+.14*max(-li,0.)));
    }
    for(int i=0;i<6;i++){             // and the ones you send back: wide, soft, across the whole scene
      float t=wave[i].x,s=wave[i].y;if(s<=0.)continue;float f=500.*t-105.*t*t,w=18.+62.*t,x=(D-f)/w,y=x+2.05;
      float sl=-2.*x*exp(-x*x)-.8*y*exp(-y*y*1.1),A=s*exp(-1.45*t)*smoothstep(0.,.05,t)*smoothstep(1.75,1.1,t);
      d+=n*sl*A*17.;glint+=A*(sl*li*.17+.05*exp(-x*x));tint+=wave[i].z*A*exp(-x*x*.6)*vec3(.34,.03,.09);
    }
    vec2 b=P-d;col=dot(d,d)<1e-5?shot(P):vec3(shot(P-d*.95).r,shot(b).g,shot(P-d*1.05).b);
    col+=(col*1.1+.12)*glint+tint;
    // glass on a table: a soft shadow with light gathered inside it
    vec2 s=(hv-vec2(.10,-.17));float q=body(s/1.02);
    col*=1.-.26*shown*exp(min(q,0.)*7.)*smoothstep(-.05,.35,.35+E);
    float c=body((hv-vec2(.13,-.24))/.62);col+=mix(vec3(.55,.50,.42),vec3(.75,.12,.16),clamp(ink*1.4,0.,1.))*exp(min(c,0.)*14.)*.06*(1.+flash)*shown;
  }
  vec2 p=(hv-lean*.05)/sc;float q=body(p);
  if(q>-.2){
    float e=.02;vec2 g=vec2(body(p+vec2(e,0.))-body(p-vec2(e,0.)),body(p+vec2(0.,e))-body(p-vec2(0.,e)))/(2.*e);
    al=clamp(.5-away(p)*hr*K*.9,0.,1.)*shown;
    if(al>0.){
      float h=sqrt(max(q,1e-5));vec2 dv=p-dent;float press=dentA*exp(-dot(dv,dv)*7.);
      vec2 gg=g*.5-lean*.10*h;vec3 N=normalize(vec3(-gg-dv*press*2.2*h*-1.,h*1.05));
      float edge=1.-N.z,thick=h/.5;
      // the scene, seen through the drop
      vec2 off=N.xy*(.10+.30*edge*edge)*hr;
      vec3 c=soft(P-off);
      c=mix(c*1.05,vec3(1.,.95,.95),.30);
      // water: a level that rises, with a surface that never quite sits still
      float am=.010+.050*water.z,top=water.x+water.y*p.x,aa=1.3/(hr*K);
      float s1=top+am*(sin(p.x*6.2+T*3.1)+.45*sin(p.x*11.+1.-T*4.3)),s2=top+.022+am*1.25*sin(p.x*5.1+2.2-T*2.5);
      float m=smoothstep(aa,-aa,p.y-s1),behind=smoothstep(aa,-aa,p.y-s2)*(1.-m);
      float lip=m*smoothstep(.050,.0,s1-p.y);
      float fog=.5,dn=m*(.55+.9*thick)*1.25+m*.8;
      c=mix(c,vec3(1.,.55,.60),behind*.62);
      vec3 through=c*exp(-dn*vec3(1.5,2.9,2.4));
      float up=clamp(.5+.5*dot(N.xy,L)+.15*N.z,0.,1.),under=pow(clamp(dot(N.xy,-L),0.,1.),1.6);
      through+=mix(vec3(.88,.10,.24),vec3(1.,.27,.35),up)*(1.-exp(-dn*1.6))*.80;
      through+=vec3(1.,.45,.38)*m*under*.07+vec3(1.,.30,.34)*m*flash*.55;
      through+=vec3(1.,.42,.44)*lip*.22;
      c=mix(mix(c,vec3(dot(c,vec3(.33))),.35),through,mix(.6,1.,life));
      // light: a bright lower lip, a soft crescent above, a thin edge all round
      float rim=smoothstep(.52,.98,edge);
      c+=vec3(1.)*pow(max(dot(N.xy,-L),0.),3.)*smoothstep(.30,.80,edge)*.05;
      c+=vec3(1.)*rim*(.07+.13*pow(max(dot(N.xy,L),0.),2.)+.38*now);
      vec2 sp=N.xy-L*.60;sp=mat2(L.y,-L.x,L.x,L.y)*sp;c+=vec3(1.)*.17*smoothstep(1.,.1,length(sp/vec2(.34,.17)));
      c+=vec3(1.)*.09*smoothstep(.95,.0,length(N.xy-L*.42));
      c=c/(1.+max(c-.9,0.)*.7);
      col=mix(col,c,al);
    }
  }
  outc=vec4(col,1.);
}
`;
const VS = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}', LEVEL = [-0.7031,-0.5843,-0.5256,-0.4804,-0.4414,-0.4075,-0.3766,-0.3479,-0.3212,-0.2964,-0.2728,-0.2502,-0.2286,-0.2077,-0.1878,-0.1686,-0.15,-0.132,-0.1144,-0.0972,-0.0804,-0.0638,-0.0475,-0.0314,-0.0156,0.0001,0.0156,0.0309,0.0461,0.0613,0.0763,0.0913,0.1063,0.1211,0.1359,0.1507,0.1655,0.1803,0.195,0.2098,0.2246,0.2394,0.2542,0.269,0.2838,0.2986,0.3136,0.3286,0.3437,0.3589,0.3741,0.3896,0.4052,0.4208,0.4368,0.4528,0.4692,0.486,0.5029,0.5204,0.5506,0.5958,0.6474,0.6981,0.7562];
const { PI, sin, cos, min, max, abs, exp, round, hypot } = Math, cl = (v, a = 0, b = 1) => min(b, max(a, v)), mix = (a, b, t) => a + (b - a) * t, sm = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); }, rnd = i => { const q = sin(i * 127.1 + 3.7) * 43758.5; return q - Math.floor(q); };
export const SWEET = .06, SPAN = 1.75;                                          // seconds either side that count as perfect; how many beats ahead you can see
const SOFT = .55, SLOW = .18, FULL = .70, trip = u => { const w = min(1, u / FULL); return SLOW * min(u, FULL) + (1 - SLOW) * FULL * (w ** 3 - w ** 4 / 2) + max(0, u - FULL); }, TRIP = trip(1);   // a wave comes in slowly and is at full speed 70 % of the way
export const level = v => { const x = cl(v) * (LEVEL.length - 1), i = min(LEVEL.length - 2, Math.floor(x)); return mix(LEVEL[i], LEVEL[i + 1], x - i); };
class Spring { constructor(x, k, c) { this.x = this.g = x; this.v = 0; this.k = k; this.c = c; } step(d) { this.v += ((this.g - this.x) * this.k - this.v * this.c) * d; this.x += this.v * d; } }

// ---------- The waves in time, without any picture (tests/swell.mjs). V6.39.7: they come on the kicks of the song (heart-song.js), so they have places in the
// song (seconds since its first kick), not a distance from each other. PLAN: which half beats of a bar bring a wave, for [the first half of the water, the
// second], and only where the song really has a kick; how long a wave travels (seconds a "beat" of SPAN); how exact the tap has to be.
const TWO = [0, 4], ALL = [0, 2, 4, 6], EVERY = [0, 1, 2, 3, 4, 5, 6, 7];
export const PLAN = [{ beats: [TWO, ALL], pace: [1.25, .8], ok: .16 }, { beats: [ALL, EVERY], pace: [.8, .7], ok: .14 }, { beats: [EVERY, EVERY], pace: [.7, .62], ok: .13 }, { beats: [TWO, TWO], pace: [1.25, 1.25], ok: .24 }];
export function makeTide(kick = () => 1, half = 1 / 3) {
  let now = 0, items = [], stage = 0, fast = 0, until = 0, passed = -9;
  const more = from => { let n = Math.ceil((items.length ? items[items.length - 1].t + .01 : from) / half - 1e-6); const p = PLAN[stage]; while (items.length < 6) { if (p.beats[fast].includes(((n % 8) + 8) % 8) && kick(n)) items.push({ t: n * half, pace: p.pace[fast] }); n++; } };
  const fresh = lead => { until = now + lead; items = []; if (lead < 1e6) more(until + SPAN * PLAN[stage].pace[fast]); };
  return {
    start(s = 0, pos = null) { if (pos !== null) now = pos; stage = s; fast = 0; passed = -9; fresh(.15); }, rest(s) { fresh(s); }, get resting() { return now < until; }, get stage() { return stage; }, get now() { return now; },
    // how far the game is. The waves you can already see stay as they are
    set(s, full) { const f = full >= .5 ? 1 : 0; if (s === stage && f === fast) return; stage = s; fast = f; items = items.filter(i => i.t - now < SPAN * i.pace); more(now + SPAN * PLAN[s].pace[f]); },
    // pos: where the song is, or null without one: then the waves go on by themselves, at the same speed. -> true: a wave went by
    step(d, pos = null) {
      const t = now + d; if (pos === null) now = t; else if (abs(pos - t) > .4) { const r = max(0, until - now); now = pos; if (r < 1e6) fresh(r); } else now = abs(pos - t) < .02 ? t + (pos - t) * .3 : pos;
      if (now < until || !items.length || items[0].t - now >= -PLAN[stage].ok) return false; items.shift(); more(now); passed = now; return true;
    },
    // -> { p: how well, 0 to 1; t: its kick }, { p: null } for a wrong tap, or null: a tap that is nobody's fault. A wrong tap near a wave uses it up, so that it costs once
    tap(late = 0, look = false) {   // look: only tell, change nothing
      const at = now + late, ok = PLAN[stage].ok; if (at < until || !items.length) return null; const e = items[0].t - at, far = SPAN * items[0].pace; if (abs(e) <= ok) { const { t } = items[0]; if (!look) { items.shift(); more(at); } return { p: 1 - sm(SWEET, ok, abs(e)), t }; }
      if (at - passed < .3 && e > .25) return null; if (e > far && passed < until) return null; if (e < .3 && !look) { items.shift(); more(at); } return { p: null };
    },
    ahead: () => items.map(i => (i.t - now) / i.pace), get off() { return items.length ? items[0].t - now : 9; },
  };
}

const at = f => new URL('./swell/' + f + '?v=6393', import.meta.url).href;
export function makeSwell(renderer, ui, calmer, song = null, kick) {   // song: { ctx, pos(), when() } of heart-song.js
  const calm = calmer ? .3 : 1, cv = renderer.domElement, gl = renderer.getContext(), tide = makeTide(kick), beat = new Spring(1, 250, 10), sq = new Spring(0, 320, 10.5), lx = new Spring(0, 90, 7), ly = new Spring(0, 90, 7), ink = new Spring(0, 70, 13), life = new Spring(1, 50, 13), press = new Spring(0, 520, 26), flash = new Spring(0, 90, 17), slosh = new Spring(0, 62, 2.6), all = [beat, sq, lx, ly, ink, life, press, flash, slosh];
  let prog = null, u = null, vao = null, pic = null, form = null, size = [0, 0], loading = null, W = 1, H = 1, K = 1, hx = 0, hy = 0, hr = 46, reach = 107, T = 0, stir = 0, turn = 0, health = 1, waves = [], later = [], fx = [], over = null, small = [], shown = 0, want = 0, playing = false, last = 0, touch = [0, 0];
  const out = new Float32Array(24), come = new Float32Array(20);
  // once, while the screen is black: files, shader, textures
  const load = () => loading ||= (async () => {
    const [bin, ...pics] = await Promise.all([fetch(at('heart.bin')).then(r => { if (!r.ok) throw Error('heart'); return r.arrayBuffer(); }), ...[0, 1, 2].map(i => new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = at(i + '.webp'); }))]); small = pics;
    const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(pr, x); } gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(pr));
    u = {}; for (const k of ['pic', 'form', 'res', 'K', 'T', 'shown', 'heart', 'beat', 'squash', 'ink', 'now', 'flash', 'dentA', 'life', 'lean', 'dent', 'water', 'wave[0]', 'come[0]']) u[k] = gl.getUniformLocation(pr, k);
    vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
    const tex = () => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return x; };
    for (const [k, v] of [[gl.UNPACK_FLIP_Y_WEBGL, false], [gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false], [gl.UNPACK_ALIGNMENT, 4]]) gl.pixelStorei(k, v); if (gl.PIXEL_UNPACK_BUFFER) gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null);
    form = tex(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, 256, 256, 0, gl.RED, gl.FLOAT, Float32Array.from(new Int16Array(bin), v => v / 16000)); pic = tex(); size = [0, 0]; prog = pr; renderer.resetState();
  })();
  // sizes are asked for here, once, never while it runs
  function place() { const r = cv.getBoundingClientRect(), z = min(r.width, r.height) > 640 ? 1.3 : cl(min(r.width / 390, r.height / 400), .8, 1), sb = parseFloat(getComputedStyle(ui).getPropertyValue('--sb')) || 0; W = r.width || 1; H = r.height || 1; hr = 46 * z; reach = 66 * z * 1.62; hx = W - 70 * z; hy = 80 * z + sb * .6; if (over) { const q = min(devicePixelRatio || 1, 2); over.width = W * q; over.height = H * q; over.getContext('2d').setTransform(q, 0, 0, q, 0, 0); } }
  const send = (s, after = 0, c = 0) => later.push([after, s, c]);
  // sound: only the heart
  let ac = null, bus = null; const wake = () => { try { if (song?.ctx && ac !== song.ctx) { ac = song.ctx; bus = null; } if (!ac || !bus) { ac ||= new (window.AudioContext || window.webkitAudioContext)(); bus = ac.createDynamicsCompressor(); const m = ac.createGain(); m.gain.value = .6; bus.connect(m).connect(ac.destination); } if (ac.state !== 'running') ac.resume().catch(() => { }); } catch { ac = null; } };
  const tone = (f, late, len, vol, end) => { if (!ac) return; try { const t = ac.currentTime + late, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(end, t + len * .6); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0005, t + len); o.connect(g).connect(bus); o.start(t); o.stop(t + len + .05); } catch { } };
  function touched(x, y) { wake(); const dx = (x - hx) / hr, dy = (H - y - hy) / hr, k = hypot(dx, dy) < 1.6 ? 1 : 0; x = dx * k; y = dy * k; touch = [cl(x, -.6, .6), cl(y, -.6, .6)]; press.v += 16; sq.v += 1.3; stir = min(1, stir + .22); slosh.v += (abs(x) > .08 ? -Math.sign(x) : turn % 2 ? 1 : -1) * .55 * calm; lx.v += cl(x, -1, 1) * 5 * calm; ly.v += cl(y, -1, 1) * 5 * calm; }
  function release(big) {
    tide.rest(big ? 1e9 : 1.05); send(1.7, .10, 1.3); send(.9, .28, .8); send(.45, .46, .4); beat.v += 3.4; flash.v += 16; ink.x = 1; ink.g = big ? 1 : .06;
    if (!over) { over = document.createElement('canvas'); over.setAttribute('aria-hidden', 'true'); over.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'; ui.insertBefore(over, ui.firstChild); place(); }
    for (let i = 0; i < 13; i++) { const a = PI * (.10 + .80 * (i + rnd(i + turn) * .8) / 13), v = 200 + 250 * rnd(i * 3 + turn); fx.push({ t: -.12 - .02 * (i % 5), x: 0, y: 0, vx: cos(a) * v, vy: -sin(a) * v * 1.2, s: .20 + .22 * rnd(i * 7 + turn), k: i % 3, r: (rnd(i * 5) - .5) * 1.1, w: (rnd(i * 9) - .5) * 2.4 }); }
  }
  const api = {
    load, place, get ready() { return !!prog; }, get tide() { return tide; }, set(stage, full) { tide.set(stage, full); ink.g = .06 + .94 * full; },
    start(stage) { place(); tide.start(stage, song?.pos() ?? null); waves = []; later = []; fx = []; ink.x = ink.v = 0; ink.g = .06; health = life.x = 1; stir = 0; playing = true; want = 1; last = performance.now(); },
    stop(now) { playing = false; want = 0; if (now) { shown = 0; waves = []; later = []; fx = []; if (over) over.getContext('2d').clearRect(0, 0, W, H); } },
    // a finger anywhere. The picture is a moment old when it comes, and that moment counts for you. -> how well, or null
    touch: touched,   // the heart feels every finger
    // what a tap would be now: 'good', 'wrong' or null
    peek() { const pos = song?.pos() ?? null, r = playing ? tide.tap(cl(pos === null ? (performance.now() - last) / 1000 : pos - tide.now, 0, .1), true) : null; return r && (r.p === null ? 'wrong' : 'good'); },
    // V6.39.7: the sound of the heart belongs to the drums. Early: its first beat waits for the kick. Up to 30 ms late the ear still hears one sound. Later the
    // kick itself was the first beat, and only the second one comes. That one always falls on the next sixteenth that is still to come.
    tap(x, y) {
      touched(x, y); const pos = song?.pos() ?? null, r = playing ? tide.tap(cl(pos === null ? (performance.now() - last) / 1000 : pos - tide.now, 0, .1)) : null; if (!r || r.p === null) return r && 'wrong'; const p = r.p; turn++; beat.v += 1.6 + 1.7 * p; sq.v += 2.4 + 2.4 * p; flash.v += 6 + 8 * p; stir = min(1.25, stir + .45 + .35 * p); slosh.v += (turn % 2 ? 1 : -1) * (.75 + .65 * p) * calm; send(.45 + .55 * p, .02, .35); send(.24 + .24 * p, .17, .2); health = min(1, health + .3);
      const wait = pos === null || !ac ? 0 : song.when(r.t) - ac.currentTime, one = wait > -.03; if (one) tone(88, max(0, wait), .30, .7, 41); tone(one ? 72 : 84, wait + max(1, Math.ceil(.02 - wait * 6)) / 6, .26, one ? .42 : .7, one ? 37 : 40); try { navigator.vibrate?.(p > .6 ? [16, 95, 9] : 9); } catch { } return p;
    },
    release, lost() { health = max(.25, health - .16); beat.v -= 1.1; stir = min(1, stir + .3); slosh.v += .5 * calm; },
    // -> true when a wave went by without a tap
    step(d) {
      last = performance.now(); if (!playing && !shown && !waves.length && !later.length && !fx.length) return false; const gone = playing && tide.step(d, song?.pos() ?? null); shown += (want - shown) * min(1, d * (want ? 5 : 2.6)); if (!want && shown < .01) shown = 0;
      const n = max(1, Math.ceil(d / .008)), h = d / n; for (let i = 0; i < n; i++) { T += h; life.g = cl(.35 + health * .8); beat.g = 1 + .05 * ink.x; for (const s of all) s.step(h); stir *= exp(-h * 1.25); }
      for (const w of later) w[0] -= d; for (const w of later) if (w[0] <= 0) { waves.push({ t: -w[0], s: w[1], c: w[2] }); if (waves.length > 6) waves.shift(); } later = later.filter(w => w[0] > 0); for (const w of waves) w.t += d; waves = waves.filter(w => w.t < 1.75);
      for (const f of fx) { f.t += d; if (f.t > 0) { f.vy += 430 * d; f.vx *= exp(-d * 1.1); f.x += f.vx * d; f.y += f.vy * d; f.r += f.w * d; } } if (over && (fx.length || over.drawn)) { const c = over.getContext('2d'); c.clearRect(0, 0, W, H); fx = fx.filter(f => f.t < 1.7); over.drawn = fx.length > 0; for (const f of fx) { const q = small[f.k]; if (f.t <= 0 || !q) continue; const s = hr * 2.05 * f.s * sm(0, .16, f.t); c.save(); c.globalAlpha = sm(1.7, 1.0, f.t); c.translate(hx + f.x, H - hy + f.y); c.rotate(f.r); c.drawImage(q, -s / 2, -s / 2, s, s); c.restore(); } }
      return gone;
    },
    // the engine has just drawn
    draw() {
      if (!prog || (!shown && !waves.length) || gl.isContextLost()) return; const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight; K = w / W; let far = SPAN * reach + 60; if (!shown) far = 0; out.fill(0); waves.forEach((v, i) => { out[i * 4] = v.t; out[i * 4 + 1] = v.s * mix(.5, 1, calm) * SOFT; out[i * 4 + 2] = v.c; far = max(far, 500 * v.t - 105 * v.t * v.t + 3.2 * (18 + 62 * v.t)); });
      far += hr * 1.3; const x0 = max(0, Math.floor((hx - far) * K)), y0 = max(0, Math.floor((hy - far) * K)), x1 = min(w, Math.ceil((hx + far) * K)), y1 = min(h, Math.ceil((hy + far) * K)); if (x1 <= x0 || y1 <= y0) return;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, pic); if (size[0] !== w || size[1] !== h) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); size = [w, h]; } gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, x0, y0, x0, y0, x1 - x0, y1 - y0);
      const live = playing && !tide.resting; come.fill(0); if (live) tide.ahead().forEach((q, i) => { if (q > SPAN || q < -.2) return; come[i * 4] = max(-6, (1 - trip(1 - q / SPAN) / TRIP) * SPAN * reach); come[i * 4 + 1] = sm(SPAN, SPAN - .75, q) * mix(.55, 1.15, sm(1.2, .1, q)) * (q < 0 ? 1 + q * 5 : 1) * shown; });
      gl.useProgram(prog); gl.bindVertexArray(vao); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, form); gl.uniform1i(u.pic, 0); gl.uniform1i(u.form, 1); gl.uniform4fv(u['wave[0]'], out); gl.uniform4fv(u['come[0]'], come);
      const q0 = tide.off; for (const [k, v] of [['K', K], ['T', T], ['shown', shown], ['beat', cl(beat.x * (1 + .010 * sin(T * 2.2) * calm), .8, 1.35)], ['squash', cl(sq.x, -.3, .3)], ['ink', cl(ink.x, 0, 1.1)], ['now', live ? exp(-q0 * q0 * 70) : 0], ['flash', cl(flash.x, 0, 1.6)], ['dentA', cl(press.x)], ['life', cl(life.x)]]) gl.uniform1f(u[k], v);
      gl.uniform2f(u.res, W, H); gl.uniform3f(u.heart, hx, hy, hr); gl.uniform2f(u.lean, cl(lx.x, -1, 1) + .35 * sin(T * .7) * calm, cl(ly.x, -1, 1) + .25 * sin(T * .9 + 1) * calm); gl.uniform2f(u.dent, touch[0], touch[1]); gl.uniform3f(u.water, level(ink.x), cl(slosh.x, -.32, .32), stir + .12 * cl(abs(slosh.v)));
      for (const k of [gl.BLEND, gl.DEPTH_TEST, gl.CULL_FACE, gl.STENCIL_TEST]) gl.disable(k); gl.colorMask(true, true, true, true); gl.depthMask(false); gl.viewport(0, 0, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(x0, y0, x1 - x0, y1 - y0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null); gl.disable(gl.SCISSOR_TEST); gl.depthMask(true); renderer.resetState();
    },
    quiet() { if (ac && ac !== song?.ctx) try { ac.suspend(); } catch { } },
  };
  return api;
}
