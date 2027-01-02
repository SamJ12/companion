// V6.17.2 Red Dream: she wakes up in a dream. A window stands in the dark with no wall around it; its light falls across the bed she left,
// and the sheet still trails after her. A button on the main screen, on and off.
//
// How it stays light: the light is not worked out on the phone. It was rendered once, properly, with Blender (tools/red-dream/bake.py),
// and baked into two small pictures (beta/red). In each, red is the light that falls straight through the window and green the soft glow
// of the window itself, so both can still rise, fade and breathe. The bed is a real thing with 42,000 small faces and no lights.
// She is lit by the lights the app already has, placed where the window is, so none of her materials has to be built anew. Where the
// quality level has shadows, the bars of the window lie on her and her shadow falls along the floor; elsewhere a drawn one does.
// V6.36.5 "Soft Light": in the first person scenes she is lit as in a photo studio (studio() below), not by the hard red lights of the window.
// Light from the side draws every bump of a body; light from beside the lens smooths it. So one big warm lamp goes with the viewer's eyes, a
// little higher and to one side, soft light fills the rest, and the red only draws her outline. The room itself and Red Dream stay as they were.
// The same lights with other numbers: nothing more to draw.
import { button } from './dev.js?v=6707';   // V6.62.0: the button is only there for Sam
const PI = Math.PI, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const V = '6171', Z = -7.4, WIN = [-.93, .93, 1.1, 4.3], BAR = .042, SUN = [.03, -.275, 1];   // the same numbers as in bake.py
// In a real room light comes back from everywhere. Here that is one tiny picture of the glowing room, made once, that lights lifelike skin
// and cloth from all sides (the app does that with a white one all the time, so it costs nothing extra). Drawn characters can't use such
// a picture; they get the same light from above, below and the front.
// V6.39.2 `alive`: a heart beats at `hub`. A wave runs out from there through the silk, and behind it the red gives way to the morning: `dawn` is how
// far, in metres, the daylight has come. The same light and shade as before, only another film: dusky rose in the shade, ivory and gold where it falls.
const RUN = 1.7, HEAD = `uniform vec4 lamp;uniform float time,on,dawn,beat;uniform vec3 hub;
vec3 morning(float I){I=max(I,0.);return vec3(1.-exp(-1.75*I-.40),1.-exp(-1.35*I-.245),1.-exp(-1.05*I-.225));}
vec3 film(float I){I=max(I,0.);return vec3(1.-exp(-1.75*I),1.-exp(-.02*I-.085*I*I),1.-exp(-.035*I-.055*I*I));}
float grain(vec2 p){return fract(52.9829189*fract(dot(p+fract(time*7.)*61.,vec2(.06711056,.00583715))))-.5;}
vec4 done(float I,vec3 w){vec3 c=film(I);if(dawn>0.){float r=dawn-length(w-hub);c=mix(c,morning(I),smoothstep(0.,1.1,r));c+=vec3(1.,.55,.30)*(.05+.5*I)*exp(-pow((r-.35)/.40,2.));}c+=grain(gl_FragCoord.xy)*(.010+.028*c.r);return vec4(max(c,0.)*on,on);}
// the window: x, y in metres. soft: how blurred, as the floor shows it
float glass(vec2 p,float soft){vec2 a=vec2(${WIN[0].toFixed(3)},${WIN[2].toFixed(3)}),b=vec2(${WIN[1].toFixed(3)},${WIN[3].toFixed(3)}),e=vec2(soft);
 vec2 k=smoothstep(a-e,a+e,p)*smoothstep(b+e,b-e,p),q=(p-a)/(b-a)*vec2(3.,4.),cell=(b-a)/vec2(3.,4.),d=abs(fract(q+.5)-.5)*cell;
 d=mix(vec2(1.),smoothstep(vec2(${BAR})-e,vec2(${BAR})+e,d),step(.5,q)*step(q,vec2(2.5,3.5)));
 float r=length((p-vec2(.12+.10*sin(time*.05),3.75))*vec2(1.,.8)),cl=.5+.5*sin(p.x*1.7+sin(p.y*1.3+time*.07)*1.4+time*.045)*sin(p.y*1.1-time*.03+sin(p.x*1.2));
 return k.x*k.y*d.x*d.y*(.16+1.75*exp(-r*r*.42))*(.62+.55*cl);}`;
const VERT = 'varying vec3 w;varying vec2 t;void main(){t=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}';
const DARK_ = `${HEAD}varying vec3 w;void main(){vec2 p=w.xy,c=vec2(${((WIN[0] + WIN[1]) / 2).toFixed(3)},${((WIN[2] + WIN[3]) / 2).toFixed(3)}),q=abs(p-c)-vec2(${((WIN[1] - WIN[0]) / 2).toFixed(3)},${((WIN[3] - WIN[2]) / 2).toFixed(3)});float d=length(max(q,0.));
 float I=glass(p,max(length(fwidth(p)),.004))*lamp.y+(.10*exp(-d*3.2)+.075*exp(-d*.85)+.022)*lamp.y;gl_FragColor=done(I*mix(1.,1.5,smoothstep(0.,1.,dawn-length(w-hub))),w);}`;
const FLOOR = `uniform sampler2D map;uniform float drawn;uniform vec2 her;uniform float wide;${HEAD}varying vec3 w;varying vec2 t;void main(){vec3 m=texture2D(map,t).rgb;m*=m;
 vec3 d=normalize(w-cameraPosition),R=vec3(d.x,-d.y,d.z);float k=(${Z.toFixed(1)}-w.z)/min(R.z,-.05),fr=pow(1.-abs(d.y),4.);
 float sh=1.;if(drawn>0.){vec2 o=w.xz-her;float z=max(o.y,0.),x=o.x-z*.03,a=smoothstep(.03+z*.03,-.02,abs(abs(x)-.075-.02*z)-.045),b=smoothstep(.06+z*.02,-.03,abs(x)-.17)*smoothstep(1.7,2.5,z);sh=1.-drawn*max(a,b)*step(0.,o.y+.06)*smoothstep(6.,3.,z)*.85;}
 float I=(m.r*lamp.x*2.5+m.g*.5*lamp.y*1.5+.012*lamp.y)*sh+glass((w+R*k).xy,.05+.022*k)*lamp.y*fr*.42*smoothstep(-1.,1.5,w.y+k);gl_FragColor=done(I,w)*mix(1.,smoothstep(3.2,2.3,abs(w.x))*smoothstep(6.6,4.9,w.z)*smoothstep(-7.4,-7.,w.z),wide);}`;
// all around, for scenes in which you look back into the room: the same darkness as behind the window, a little haze above the floor
const HALL = `${HEAD}varying vec3 w;void main(){float I=(.022+.05*exp(-abs(w.y-.2)*.55)*smoothstep(-13.,9.,w.z))*lamp.y;gl_FragColor=done(I+.05*smoothstep(0.,3.,dawn-length(w-hub)),w);}`;
const RIPPLE = `uniform float beat;uniform vec3 hub;float one(float d,float t){float x=d-t*${RUN.toFixed(2)};return t<=0.?0.:exp(-pow(x/.24,2.))*cos(x*13.)*exp(-d*.42)*smoothstep(.05,.38,d);}
float lift(float d){return beat<0.?0.:.075*one(d,beat)+.045*one(d,beat-.34);}`;
const BEDV = `${RIPPLE}varying vec3 w;varying vec2 t;varying float s;void main(){t=uv;vec4 p=modelMatrix*vec4(position,1.);vec2 o=p.xz-hub.xz;float d=max(length(o),.001),h=lift(d);s=(lift(d+.012)-h)/.012*(-o.y/d*.85+o.x/d*.30)*-1.;p.y+=h*smoothstep(.15,.5,p.y);p.xz+=o/d*h*.35;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;   // s: how much the slope of the wave turns the silk to the window
const BED = `uniform sampler2D map;${HEAD}varying vec3 w;varying vec2 t;varying float s;void main(){vec3 m=texture2D(map,t).rgb;m*=m;float I=m.r*lamp.x*2.1+m.g*.5*lamp.y*2.9+.018*lamp.y;I=I*max(.12,1.+1.9*s)+.30*lamp.y*pow(max(s,0.),1.5);gl_FragColor=done(I,w);}`;
const DUST_V = `attribute vec3 s;uniform float time,px;varying float a;void main(){vec3 p=position;p.y=mod(p.y-time*.02*s.x,2.8);p.x+=.12*sin(time*.3*s.y+s.z);p.z+=.1*cos(time*.23*s.x+s.z);
 float yy=p.y+(p.z+7.4)*.275;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=px*(.005+.008*s.y)/-m.z;a=(.25+.75*s.x)*(.6+.4*sin(time*s.y*1.3+s.z))*step(${WIN[2].toFixed(2)},yy)*step(yy,${WIN[3].toFixed(2)})*step(abs(p.x-(p.z+7.4)*.03),.93);}`;   // only where the light falls
const DUST_F = 'uniform float lit,day;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(1.,.14,.10),vec3(1.,.86,.62)*1.3,day)*smoothstep(.5,.0,d)*a*lit,0.);}';

const CSS = `#redbtn{position:fixed;right:15px;top:calc(var(--st) + 168px);width:42px;height:42px;border-radius:50%;display:grid;place-items:center;z-index:3;color:var(--ink);transition:opacity .35s,transform .45s cubic-bezier(.16,1,.3,1),color .5s,box-shadow .6s}
#redbtn svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}#redbtn:active{transform:scale(.9)}
#redbtn[aria-pressed=true]{color:#fff;background:#e0202c;box-shadow:0 0 22px 2px rgba(255,30,40,.45)}
body:is(.paged,.carded,.typing,.game,.jstudio-on,.wardopen,.gmenu,.ghub,.dance,.dancepick) #redbtn{opacity:0;pointer-events:none;transform:scale(.8)}`;
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v2.500"/><path d="M6.500 14a5.500 5.500 0 0 1 11 0v2h-11z"/><path d="M10 19a2 2 0 0 0 4 0"/><path d="M4.200 8.200l1.300 1M19.800 8.200l-1.300 1"/></svg>';

export function mount(A) {
  if (document.querySelector('#redbtn') || !A.kit) return; const calm = matchMedia('(prefers-reduced-motion: reduce)');
  document.head.appendChild(document.createElement('style')).textContent = CSS; const btn = button('red', Object.assign(document.createElement('button'), { id: 'redbtn', className: 'glass', innerHTML: ICON })); btn.setAttribute('aria-label', 'Red dream'); btn.setAttribute('aria-pressed', 'false');
  let away = false, room = null, loading = null, want = false, P = 0, last = 0, T = 0, base = null, tone = '', model = null, got = [], raf = 0; const lamp = [0, 0, 0, { x: 0, k: 0 }], at0 = [0, 0];   // at0: where on the floor she is (first person scenes walk her about, scenes.js); lights and shadow go with her

  const at = f => new URL('./red/' + f + '?v=' + V, import.meta.url).href, picture = f => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = at(f); });
  async function build() {
    const [bin, bedPic, floorPic] = await Promise.all([fetch(at('bed.bin')).then(r => { if (!r.ok) throw Error('bed'); return r.arrayBuffer(); }), picture('bed.webp'), picture('floor.webp')]);
    const { Mesh, Plane, Shader, Geo, Attr, Points, Tex } = A.kit, tex = i => { const t = new Tex(i); t.anisotropy = 4; return t; };
    const u = { lamp: { value: [0, 0, 0, 0] }, time: { value: 0 }, on: { value: 0 }, dawn: { value: 0 }, beat: { value: -1 }, hub: { value: A.scene.position.clone() } }, mat = (f, more, o) => new Shader({ uniforms: { ...u, ...more }, vertexShader: VERT, fragmentShader: f, transparent: true, depthWrite: false, premultipliedAlpha: true, blending: 5, blendSrc: 201, blendDst: 205, blendSrcAlpha: 201, blendDstAlpha: 205, ...o });
    const put = (g, m, o) => { const x = new Mesh(g, m); x.renderOrder = o; x.frustumCulled = false; x.visible = false; A.scene.add(x); return x; };
    const dark = put(new Plane(40, 26), mat(DARK_), -9); dark.position.set(0, 3, Z);
    const drawn = { value: 0 }, her = { value: at0 }, wide = { value: 0 }, fg = new Geo(), F = [-3.2, 3.2, 6.6, -7.4]; fg.setAttribute('position', new Attr(new Float32Array([F[0], 0, F[2], F[1], 0, F[2], F[1], 0, F[3], F[0], 0, F[2], F[1], 0, F[3], F[0], 0, F[3]]), 3)); fg.setAttribute('uv', new Attr(new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]), 2)); const floor = put(fg, mat(FLOOR, { map: { value: tex(floorPic) }, drawn, her, wide }), -8); floor.position.y = -.003;
    const hg = new Geo(), hp = []; for (const [a, b, c, d] of [[0, 1, 3, 2], [5, 4, 6, 7], [4, 0, 2, 6], [1, 5, 7, 3], [2, 3, 7, 6], [4, 5, 1, 0]]) for (const i of [a, b, c, a, c, d]) hp.push(i & 1 ? 13 : -13, i & 2 ? 14 : -3, i & 4 ? 12 : -9); hg.setAttribute('position', new Attr(new Float32Array(hp), 3)); hg.setAttribute('uv', new Attr(new Float32Array(hp.length / 3 * 2), 2)); const hall = put(hg, mat(HALL, {}, { side: 2 }), -10);
    const [n, k] = new Uint32Array(bin, 0, 2), P16 = new Int16Array(bin, 8, n * 3), up = 8 + Math.ceil(n * 6 / 4) * 4, U = new Uint16Array(bin, up, n * 2), I = new Uint16Array(bin.slice(up + n * 4, up + n * 4 + k * 2)), g = new Geo(); g.setAttribute('position', new Attr(Float32Array.from(P16, v => v / 8000), 3)); g.setAttribute('uv', new Attr(U, 2, true)); g.setIndex(new Attr(I, 1));
    const bed = put(g, mat(BED, { map: { value: tex(bedPic) } }, { depthWrite: true, side: 2, vertexShader: BEDV }), -7);
    const c = 46, pos = new Float32Array(c * 3), sd = new Float32Array(c * 3); for (let i = 0; i < c; i++) { pos.set([(Math.random() - .5) * 1.9, Math.random() * 2.8, Math.random() * 4.6 - 3.6], i * 3); sd.set([.2 + Math.random() * .8, .2 + Math.random() * .8, Math.random() * 6.3], i * 3); }
    const dg = new Geo(); dg.setAttribute('position', new Attr(pos, 3)); dg.setAttribute('s', new Attr(sd, 3)); const du = { time: u.time, day: { value: 0 }, lit: { value: 0 }, px: { value: 1000 } }, dust = new Points(dg, new Shader({ uniforms: du, vertexShader: DUST_V, fragmentShader: DUST_F, transparent: true, depthWrite: false, blending: 5, blendSrc: 201, blendDst: 201, blendSrcAlpha: 200, blendDstAlpha: 201 })); dust.frustumCulled = false; dust.renderOrder = 5; dust.visible = false; A.scene.add(dust);
    // the bars of the window once more, never seen, moved along the light until they are near her: they only throw their shadow
    const v = [], bz = -2.4, s = bz - Z, q = (a, b, c_, d) => { const X = x => x + SUN[0] * s, Y = y => y + SUN[1] * s; v.push(X(a), Y(c_), bz, X(b), Y(c_), bz, X(b), Y(d), bz, X(a), Y(c_), bz, X(b), Y(d), bz, X(a), Y(d), bz); }; for (const i of [1, 2]) { const x = WIN[0] + (WIN[1] - WIN[0]) * i / 3; q(x - BAR, x + BAR, WIN[2], WIN[3]); } for (const i of [1, 2, 3]) { const y = WIN[2] + (WIN[3] - WIN[2]) * i / 4; q(WIN[0], WIN[1], y - BAR, y + BAR); }
    const bg = new Geo(); bg.setAttribute('position', new Attr(new Float32Array(v), 3)); const bars = put(bg, new Shader({ vertexShader: 'void main(){gl_Position=vec4(2.,2.,2.,1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(0.);}', colorWrite: false, depthWrite: false, side: 2 }), 0); bars.castShadow = true;
    // the glowing room: window behind, lit floor in front and below, soft walls left and right, almost nothing above
    const es = new A.kit.Scene(), flat = (w, h, c, p, look) => { const m = new Mesh(new Plane(w, h), new Shader({ uniforms: { c: { value: c } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 c;varying vec2 v;void main(){vec2 q=smoothstep(0.,.45,v)*smoothstep(1.,.55,v);gl_FragColor=vec4(c*q.x*q.y,1.);}', side: 2, depthWrite: false, depthTest: false, transparent: true, blending: 2 })); m.position.set(...p); m.lookAt(...look); es.add(m); };
    flat(3, 4, [9, 1.0, .6], [0, 1.4, -5], [0, 0, 0]); flat(7, 9, [1.9, .24, .17], [0, -1.5, 2.6], [0, 0, 2.5]); flat(6, 5, [1.15, .10, .16], [-4, .6, 1.2], [0, 0, 0]); flat(6, 5, [1.0, .15, .08], [4, .6, .8], [0, 0, 0]); flat(6, 4, [.75, .10, .08], [0, 1.6, 5], [0, 0, 0]);
    let env = null; try { const pm = new A.kit.Env(A.renderer); env = pm.fromScene(es, .05).texture; pm.dispose(); } catch (e) { console.warn('Red dream env', e); } es.traverse(m => { m.geometry?.dispose(); m.material?.dispose(); });
    return { u, du, drawn, wide, hall, env, all: [dark, floor, bed, dust, bars, hall] };
  }

  const LIGHTS = ['key', 'rim', 'amb', 'hemi', 'heroK1', 'heroK2', 'heroFill'], PLACES = { key: SUN.map(v => -v * 3.3), rim: [0, 1.5, -2.4], heroK1: [-1.75, 1.75, .1], heroK2: [1.55, 1.95, -.85], heroFill: [.75, 1.35, 2.3] }; let homes = null;
  const snap = () => ({ i: LIGHTS.map(k => A[k]?.intensity || 0), env: A.scene.environmentIntensity });
  // her clothes and skin catch the shadow of the window's bars, and her own. Drawn (anime) materials keep a light colour of their own on the
  // side away from the light, so they never get dark; in here that colour is turned down, and the edge of the shadow is softer
  let dyed = []; const DARK = .34;
  function wear(on) { if (on && model !== A.vrm) { wear(false); model = A.vrm; got = []; model?.scene.traverse(o => { if (o.isMesh && !/eye|iris|pupil|sclera|cornea|lash|brow|mouth|teeth|tongue/i.test((Array.isArray(o.material) ? o.material[0] : o.material)?.name || '')) got.push([o, o.receiveShadow]), o.receiveShadow = true; if (o.isMesh) for (const m of [o.material].flat()) if (m?.isMToonMaterial && !dyed.some(d => d[0] === m)) { const eye = /eye|iris|pupil|sclera|mouth|teeth/i.test(m.name || ''); dyed.push([m, m.shadeColorFactor.clone(), m.shadingToonyFactor, m.parametricRimColorFactor?.clone(), m.matcapFactor?.clone(), m.shadingShiftFactor]); for (const c of [m.parametricRimColorFactor, m.matcapFactor]) if (c) c.setRGB(c.r * .9, c.g * .1, c.b * .1); m.shadeColorFactor.multiplyScalar(eye ? .6 : DARK); if (!eye) m.shadingToonyFactor = .5, m.shadingShiftFactor = -.22; } }); } else if (!on) { for (const [o, r] of got) o.receiveShadow = r; for (const [m, c, k, e, f, h] of dyed) { m.shadingShiftFactor = h; m.shadeColorFactor.copy(c); m.shadingToonyFactor = k; if (e) m.parametricRimColorFactor.copy(e); if (f) m.matcapFactor.copy(f); } dyed = []; got = []; model = null; } }


  const usual = () => { if (room?.usual) { A.scene.environment = room.usual; room.usual = null; } };
  const SOFT = { lamp: 1.5, edge: 1.1, back: .5, sides: .22, env: .34, sky: .35, all: .10 }, to = [0, 1]; let aimed = false, lift = 1.35, flare = 0, shine = 0, day = 0;   // flare: the window burns brighter or darker for a while; shine: the lamp on her does (heartbeat.js)
  function studio(cam, set, s, w, R) {
    const e = cam.position; let x = e.x - at0[0], z = e.z - at0[1]; const d = Math.hypot(x, z); if (d > .15) { const k = aimed ? .12 : 1; aimed = true; to[0] += (x / d - to[0]) * k; to[1] += (z / d - to[1]) * k; }
    const at = (n, side, y, front) => { const q = A[n]; q.position.set(at0[0] + to[0] * front + to[1] * side, y, at0[1] + to[1] * front - to[0] * side); if (!q.isSpotLight) { q.target.position.set(at0[0], 0, at0[1]); q.target.updateMatrixWorld(); } q.updateMatrixWorld(); }, a = R ? 1 : 1.15;
    set('heroFill', SOFT.lamp * a * w * Math.max(.12, 1 + shine), [1, .66 + .26 * day, .52 + .32 * day]); at('heroFill', .85, lift, 2.2);   // the big lamp beside the lens
    set('rim', SOFT.edge * w * (1 + .5 * day), [1, .16 + .70 * day, .12 + .54 * day]); at('rim', -1.3, 1.5, -2.1);                // the red outline, from behind
    set('key', SOFT.back * s * (1 + 2.2 * day), [1, .20 + .66 * day, .14 + .52 * day]);                                            // the window: only a glow now, and her shadow on the floor
    A.heroK1.intensity *= SOFT.sides * (1 - .8 * day); A.heroK2.intensity *= SOFT.sides * (1 - .8 * day);
    set('hemi', SOFT.sky * w * Math.max(.2, 1 + .7 * Math.min(0, shine)), [1, .62 + .30 * day, .52 + .36 * day]); A.hemi.groundColor.setRGB(.75 + .15 * day, .22 + .50 * day, .18 + .48 * day); set('amb', SOFT.all * w, [1, .5, .42]);
  }
  // Right before the engine draws: the window takes the place of the usual lights
  function light(gl, scene, cam) {
    if (!P || !room) return; const own = cam === A.camera && !gl.getRenderTarget(); for (const m of room.all) m.visible = own && P > .4; room.hall.visible &&= away; room.wide.value = away ? 1 : 0; if (!own) { usual(); A.applyLight(); return; }   // her profile picture is taken in her usual light
    if (P < .5) { const k = 1 - sm(0, .5, P); LIGHTS.forEach((n, i) => { if (A[n]) A[n].intensity = base.i[i] * k; }); scene.environmentIntensity = base.env * k; usual(); return; }
    const R = !!A.realistic, g = R ? 1.55 : 1, [s, w] = lamp, set = (n, i, c) => { const q = A[n]; if (!q) return; q.intensity = i * g; q.color.setRGB(...c); if (PLACES[n]) { q.position.set(...PLACES[n]); follow(q); } };
    const follow = q => { if (!away) return; q.position.x += at0[0]; q.position.z += at0[1]; if (!q.isSpotLight) { q.target.position.set(at0[0], 0, at0[1]); q.target.updateMatrixWorld(); } q.updateMatrixWorld(); };
    set('key', 3.6 * s, [1, .11, .07]); set('rim', 1.3 * w, [1, .10, .06]);
    // hard light for style: crimson from the left, warmer from the right; and now and then a light outside travels past and brushes over her
    const c = lamp[3], K = PLACES.heroK1; K[0] = -1.75 + 3.5 * c.x; K[1] = 1.75; K[2] = .1 + 1.15 * Math.sin(c.x * PI); set('heroK1', R ? 4.6 * w + 4.5 * c.k : 2.8 * w + 2.8 * c.k, [1, .07 + .10 * c.k, .13 - .03 * c.k]); set('heroK2', R ? 6.2 * w : 4.4 * w, [1, .15, .07]);
    // what comes back from the floor and the walls. A little more than red, so skin still looks like skin
    set('heroFill', R ? .46 * s + .20 * w : .44 * s + .16 * w, [1, .17, .13]); set('hemi', R ? .30 * w : .08 * w + .26 * s, [.62, .05, .09]); A.hemi.groundColor.setRGB(1, .16, .11); set('amb', R ? .04 * w : .04 + .15 * w, [1, .10, .11]);
    if (R && room.env) { if (scene.environment !== room.env) { room.usual = scene.environment; scene.environment = room.env; } }
    if (away) studio(cam, set, s, w, R);
    if (A.stageSpot) A.stageSpot.intensity = 0; A.faceFill.value = 0; scene.environmentIntensity = R && room.env ? .15 * w + .68 * s : .02; gl.toneMappingExposure = 1; if (A.keyArtU) { A.keyArtU.cRim.value = .45 * w; A.keyArtU.cRimL.value.setRGB(1, .12, .08); A.keyArtU.cRimR.value.setRGB(1, .12, .08); }
    if (away) { if (R) { usual(); scene.environmentIntensity = SOFT.env * w * Math.max(.2, 1 + .7 * Math.min(0, shine)); } if (A.keyArtU) A.keyArtU.cRim.value = .25 * w; }
    if (A.floor) { A.floor.visible = !!A.key.castShadow; A.floor.material.opacity = .86 * s; } room.drawn.value = A.key.castShadow ? 0 : 1;
  }
  let cam0 = null; const deep = on => { const c = A.key.shadow?.camera; if (!c) return; if (on && !cam0) { cam0 = [c.left, c.right, c.top, c.bottom, c.far]; [c.left, c.right, c.top, c.bottom, c.far] = [-1.3, 1.3, 2.1, -1.5, 11]; } else if (!on && cam0) { [c.left, c.right, c.top, c.bottom, c.far] = cam0; cam0 = null; } else return; c.updateProjectionMatrix(); };   // her shadow is long in here
  function tick(now) {
    const dt = Math.min(.1, (now - (last || now)) / 1000); last = now; const busy = document.body.matches('.dance,.dancepick,.jstudio-on') || A.stage; if (busy) want = false;
    P = want ? P + dt : Math.min(P, .5) - dt * (busy ? 9 : 1); btn.setAttribute('aria-pressed', want); if (P <= 0 && !want) return end(); raf = requestAnimationFrame(tick); T += dt; if (P > .5) { wear(true); deep(true); }
    // first the window glows up out of the dark, then its light reaches the floor. After that it breathes, and now and then something passes outside
    const pass = calm.matches ? 0 : sm(0, 1.6, T % 19 - 12) * (1 - sm(2.2, 4.4, T % 19 - 12)), breath = calm.matches ? 1 : .95 + .05 * Math.sin(T * .55); lamp[1] = sm(.6, 3.2, P) * breath * (1 - .45 * pass); lamp[0] = sm(1.8, 5, P) * breath * (1 - .72 * pass);
    const dim = document.getElementById('stagedim'); if (dim) dim.style.opacity = sm(0, .45, P).toFixed(3); if (A.bd?.meshes) for (const m of A.bd.meshes) m.visible = P < .45;
    const go = calm.matches || P < 6 ? -1 : (T % 14 - 5) / 3.2; lamp[3].x = clamp(go); lamp[3].k = go > 0 && go < 1 ? Math.sin(go * PI) ** 2 : 0; const u = room.u; u.lamp.value[0] = lamp[0] * (1 + flare); u.lamp.value[1] = lamp[1] * (1 + .7 * flare); u.on.value = sm(.35, .5, P); u.time.value = T; room.du.lit.value = .6 * lamp[0]; room.du.px.value = A.renderer.domElement.height / (2 * Math.tan(A.camera.fov * PI / 360));
  }
  function start() {
    if (!P) { base = snap(); homes = Object.fromEntries(Object.keys(PLACES).map(k => [k, A[k]?.position.clone()])); homes.rim_ = [A.keyArtU?.cRimL.value.clone(), A.keyArtU?.cRimR.value.clone()]; homes.floor_ = A.floor?.visible; tone = document.documentElement.dataset.tone; A.scene.onBeforeRender = light; T = 0; }
    document.documentElement.dataset.tone = 'dark'; if (!raf) { last = 0; P = Math.max(P, .001); raf = requestAnimationFrame(tick); }
  }
  function end() {
    raf = 0; P = 0; wear(false); deep(false); usual(); delete A.scene.onBeforeRender; for (const m of room.all) m.visible = false; if (A.bd?.meshes) for (const m of A.bd.meshes) m.visible = true; if (A.floor) A.floor.visible = homes.floor_; for (const k in PLACES) if (A[k] && homes[k]) A[k].position.copy(homes[k]);
    if (A.keyArtU) { A.keyArtU.cRim.value = 0; A.keyArtU.cRimL.value.copy(homes.rim_[0]); A.keyArtU.cRimR.value.copy(homes.rim_[1]); } const dim = document.getElementById('stagedim'); if (dim && !A.stage) dim.style.opacity = 0; if (tone) document.documentElement.dataset.tone = tone; A.applyLight();
  }
  btn.addEventListener('click', async () => {
    if (!A.vrm) return; want = !want; btn.setAttribute('aria-pressed', want); try { navigator.vibrate?.(8); } catch { } if (!want) return;
    try { room ||= await (loading ||= build()); if (want) start(); } catch (e) { want = false; loading = null; btn.setAttribute('aria-pressed', 'false'); console.warn('Red dream', e); }
  });
  // For scenes: into the room at once, behind a black screen, and out again (or stay, if it was on before)
  async function enter() { want = true; room ||= await (loading ||= build()); if (!want) return; start(); P = Math.max(P, 5); }
  function follow(x, z, high = 1.35) { away = true; lift = high; at0[0] = x; at0[1] = z; }
  function leave(stay) { away = aimed = false; flare = shine = day = 0; if (room) { room.u.dawn.value = 0; room.u.beat.value = -1; room.du.day.value = 0; } at0[0] = at0[1] = 0; for (const n in PLACES) if (A[n]?.target && !A[n].isSpotLight) { A[n].target.position.set(0, 0, 0); A[n].target.updateMatrixWorld(); } if (!stay) { want = false; if (P) P = .001; } }
  return { get on() { return want; }, get at() { return P; }, get bed() { return room?.all[2].geometry; }, lamp, enter, follow, leave, flare(v, l = 0) { flare = Math.max(-.95, v); shine = l; }, alive(t, hub, dawn, d) { if (!room) return; const u = room.u; u.beat.value = t; u.dawn.value = dawn; u.hub.value.copy(hub); room.du.day.value = day = d; } };
}
