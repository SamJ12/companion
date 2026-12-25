// V6.17.0 Red Light Test: a picture made only of red light, to see how she looks in it. A button on the main screen, on and off.
//
// No place, only light, like a photograph in a gallery: a dark disc behind her, an eclipse, whose burning edge slowly travels around it;
// silky folds of light; two thin lines, the right one unsteady; a black mirror for a floor; and now and then a line of light that
// passes by and brushes over her.
// How it stays light: everything behind her is two flat meshes and one formula; no pictures, no loading. She is lit by the lights the
// app already has, so none of her materials has to be built anew, and they follow what you see: the edge of the disc lights her
// from behind, the passing line from the front. Slats that are never seen stand before her main light: their shadows glide over her.
// Lamps never flash more than three times a second: fast red flashing can harm people with epilepsy.
const PI = Math.PI, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const Z = -4.2;
// p: a point on the picture, in metres. blur: 0 sharp, 1 as the floor shows it
const ART = `uniform vec4 lamp;uniform vec3 edge;uniform float pass,time,on;varying vec3 w;
vec3 film(float I){I=max(I,0.);return vec3(1.-exp(-1.7*I),1.-exp(-.03*I-.075*I*I),1.-exp(-.055*I-.06*I*I));}
float grain(vec2 p){return fract(52.9829189*fract(dot(p+fract(time*7.)*61.,vec2(.06711056,.00583715))))-.5;}
float fold(vec2 p,float s,float blur){float y=p.y-s+.34*sin(p.x*1.15+s*2.3+time*.13)+.13*sin(p.x*2.7-s*3.1-time*.19);
 float cut=mix(34.,7.,blur);return (y>0.?exp(-y*3.4):exp(y*cut))*(.55+.45*sin(p.x*1.4+s*4.+time*.21));}
float art(vec2 p,float blur){
 vec2 q=(p-edge.xy)/.74;float r=length(q),a=atan(q.y,q.x)-edge.z,o=smoothstep(.985,1.015+blur*.12,r);
 float lit=.5+.5*cos(a);lit*=lit;float burn=lit*lit,k=max(r-1.,0.);
 vec2 t=vec2(p.x*.87-p.y*.5,p.x*.5+p.y*.87);   // the folds lie at an angle
 float I=(fold(t,.25,blur)*.42+fold(t,1.2,blur)*.6+fold(t,2.25,blur)*.5)*(.55+.45*lamp.z)*lamp.z*1.15*(.35+.65*smoothstep(.0,.9,k+.12));
 I*=smoothstep(2.6,.7,abs(p.x));
 I+=lamp.z*(burn*(1.9*exp(-k*mix(26.,9.,blur))+.62*exp(-k*3.4))+lit*.26*exp(-k*1.7)+.05*exp(-k*18.));
 I*=o;I+=lamp.z*(1.-o)*(lit*.34*smoothstep(.35,1.,r)*smoothstep(.35,1.,r)+.012);   // inside: nearly black
 float w0=mix(.009,.03,blur),d=abs(p.x+.80);I+=lamp.x*(2.6*smoothstep(w0,w0*.45,d)+.42*exp(-d*24.)+.11*exp(-d*4.5));
 d=length(vec2(p.x-.80,p.y-clamp(p.y,.95,2.35)));I+=lamp.y*(2.6*smoothstep(w0,w0*.45,d)+.42*exp(-d*24.)+.11*exp(-d*4.5));
 d=abs(p.x-pass+(p.y-1.4)*.10);I+=lamp.w*(2.4*exp(-d*mix(90.,30.,blur))+.55*exp(-d*7.)+.14*exp(-d*1.8));
 return I*mix(.3,1.,smoothstep(4.2,2.3,p.y));}`;
const VERT = 'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}';
const WALL = `${ART}
void main(){float I=art(w.xy,0.);vec3 c=film(I);c+=grain(gl_FragCoord.xy)*(.012+.03*c.r);gl_FragColor=vec4(max(c,0.)*on,on);}`;
const FLOOR = `${ART}
void main(){vec3 d=normalize(w-cameraPosition),R=vec3(d.x,-d.y,d.z);float k=(${Z.toFixed(1)}-w.z)/min(R.z,-.05);
 float n=sin(w.x*5.+sin(w.z*3.1+time*.2)*1.6)*sin(w.z*6.-time*.25+sin(w.x*4.)*1.3);vec2 h=(w+R*k).xy+n*vec2(.007,.05)*(.3+.16*k);
 float I=art(h,clamp(.45+k*.12,0.,1.))*(.3+.7*pow(1.-abs(d.y),2.))*.8*smoothstep(3.6,.8,abs(w.x));
 vec3 c=film(I);c+=grain(gl_FragCoord.xy)*(.01+.03*c.r);gl_FragColor=vec4(max(c,0.)*on,on);}`;
const DUST_V = `attribute vec3 s;uniform float time,px;varying float a;void main(){vec3 p=position;p.y=mod(p.y+time*.03*s.x,2.6);p.x+=.12*sin(time*.3*s.y+s.z);p.z+=.1*cos(time*.23*s.x+s.z);
 vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=px*(.006+.012*s.y)/-m.z;a=(.25+.75*s.x)*(.6+.4*sin(time*s.y*1.3+s.z))*smoothstep(0.,.3,p.y)*smoothstep(2.6,2.1,p.y);}`;
const DUST_F = 'uniform float lit;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.22,.16)*smoothstep(.5,.0,d)*a*lit,0.);}';

const CSS = `#redbtn{position:fixed;right:15px;top:calc(var(--st) + 168px);width:42px;height:42px;border-radius:50%;display:grid;place-items:center;z-index:3;color:var(--ink);transition:opacity .35s,transform .45s cubic-bezier(.16,1,.3,1),color .5s,box-shadow .6s}
#redbtn svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}#redbtn:active{transform:scale(.9)}
#redbtn[aria-pressed=true]{color:#fff;background:#e0202c;box-shadow:0 0 22px 2px rgba(255,30,40,.45)}
body:is(.paged,.carded,.typing,.game,.jstudio-on,.wardopen,.gmenu,.ghub,.dance,.dancepick) #redbtn{opacity:0;pointer-events:none;transform:scale(.8)}`;
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v2.500"/><path d="M6.500 14a5.500 5.500 0 0 1 11 0v2h-11z"/><path d="M10 19a2 2 0 0 0 4 0"/><path d="M4.200 8.200l1.300 1M19.800 8.200l-1.300 1"/></svg>';

export function mount(A) {
  if (document.querySelector('#redbtn') || !A.kit) return; const calm = matchMedia('(prefers-reduced-motion: reduce)');
  document.head.appendChild(document.createElement('style')).textContent = CSS; const btn = document.body.appendChild(Object.assign(document.createElement('button'), { id: 'redbtn', className: 'glass', innerHTML: ICON })); btn.setAttribute('aria-label', 'Red light test'); btn.setAttribute('aria-pressed', 'false');
  let room = null, want = false, P = 0, last = 0, T = 0, shade = 0, base = null, tone = '', model = null, got = [], before = null;
  const faulty = { v: 1, to: 1, next: 0, until: 0 }, lamp = [0, 0, 0, 0], edge = [0, 1.62, 2.4]; let pass = -4;

  function build() {
    const { Mesh, Plane, Shader, Geo, Attr, Points } = A.kit;
    const u = { lamp: { value: lamp }, edge: { value: edge }, pass: { value: 0 }, time: { value: 0 }, on: { value: 0 } }, make = (g, f, o) => { const m = new Mesh(g, new Shader({ uniforms: u, vertexShader: VERT, fragmentShader: f, transparent: true, depthWrite: false, premultipliedAlpha: true, blending: 5, blendSrc: 201, blendDst: 205, blendSrcAlpha: 201, blendDstAlpha: 205 })); m.renderOrder = o; m.frustumCulled = false; return m; };
    const wall = make(new Plane(16, 9), WALL, -6), floor = make(new Plane(16, 14), FLOOR, -5); wall.position.set(0, 4.5, Z); floor.rotation.x = -PI / 2; floor.position.set(0, -.002, Z + 7);
    const n = 70, pos = new Float32Array(n * 3), sd = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos.set([(Math.random() - .5) * 2.2, Math.random() * 2.6, Math.random() * 3.4 - 2.6], i * 3); sd.set([.2 + Math.random() * .8, .2 + Math.random() * .8, Math.random() * 6.3], i * 3); }
    const g = new Geo(); g.setAttribute('position', new Attr(pos, 3)); g.setAttribute('s', new Attr(sd, 3)); const du = { time: u.time, lit: { value: 0 }, px: { value: 1000 } }, dust = new Points(g, new Shader({ uniforms: du, vertexShader: DUST_V, fragmentShader: DUST_F, transparent: true, depthWrite: false, blending: 5, blendSrc: 201, blendDst: 201, blendSrcAlpha: 200, blendDstAlpha: 201 })); dust.frustumCulled = false; dust.renderOrder = 5;
    // the slats you never see: they only throw shadows. Uneven on purpose, some narrow, some wide
    const v = []; let y = -4; const gaps = [.34, .10, .52, .22, .16, .44, .30, .12]; for (let i = 0; y < 4; i++) { const h = gaps[i % 8] * .8, g = gaps[(i * 3 + 1) % 8] * 1.25 + .1; v.push(-3, y, 0, 3, y, 0, 3, y + h, 0, -3, y, 0, 3, y + h, 0, -3, y + h, 0); y += h + g; }
    const bg = new Geo(); bg.setAttribute('position', new Attr(new Float32Array(v), 3)); const blades = new Mesh(bg, new Shader({ vertexShader: 'void main(){gl_Position=vec4(2.,2.,2.,1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(0.);}', colorWrite: false, depthWrite: false, side: 2 })); blades.castShadow = true; blades.frustumCulled = false;
    for (const m of [wall, floor, dust, blades]) { m.visible = false; A.scene.add(m); } return { u, du, wall, floor, dust, blades, all: [wall, floor, dust, blades] };
  }

  const LIGHTS = ['key', 'rim', 'amb', 'hemi', 'heroK1', 'heroK2', 'heroFill'];
  const snap = () => ({ i: LIGHTS.map(k => A[k]?.intensity || 0), env: A.scene.environmentIntensity, exp: A.renderer.toneMappingExposure, spot: A.stageSpot?.intensity || 0 });
  const PLACES = { heroK1: [-1.25, 1.75, -1.15], heroK2: [1.25, 1.75, -1.15], heroFill: [2, 1.5, 1.5], key: [-2.5, 2.05, 1.05], rim: [.15, 2.5, -2.2] }; let homes = null;
  // her clothes and skin catch the shadows of the blades, and her own. Drawn (anime) materials keep a light colour of their own on the
  // side away from the light, so they never get dark; in here that colour is turned down, and the edge of the shadow is softer
  let dyed = []; const DARK = .1;
  function wear(on) { if (on && model !== A.vrm) { wear(false); model = A.vrm; got = []; model?.scene.traverse(o => { if (o.isMesh && !/eye|iris|pupil|sclera|cornea|lash|brow|mouth|teeth|tongue/i.test((Array.isArray(o.material) ? o.material[0] : o.material)?.name || '')) got.push([o, o.receiveShadow]), o.receiveShadow = true; if (o.isMesh) for (const m of [o.material].flat()) if (m?.isMToonMaterial && !dyed.some(d => d[0] === m)) { const eye = /eye|iris|pupil|sclera|mouth|teeth/i.test(m.name || ''); dyed.push([m, m.shadeColorFactor.clone(), m.shadingToonyFactor, m.parametricRimColorFactor?.clone(), m.matcapFactor?.clone(), m.shadingShiftFactor]); for (const c of [m.parametricRimColorFactor, m.matcapFactor]) if (c) c.setRGB(c.r * .9, c.g * .1, c.b * .1); m.shadeColorFactor.multiplyScalar(eye ? .45 : DARK); if (!eye) m.shadingToonyFactor = .64, m.shadingShiftFactor = -.34; } }); } else if (!on) { for (const [o, r] of got) o.receiveShadow = r; for (const [m, c, k, e, f, h] of dyed) { m.shadingShiftFactor = h; m.shadeColorFactor.copy(c); m.shadingToonyFactor = k; if (e) m.parametricRimColorFactor.copy(e); if (f) m.matcapFactor.copy(f); } dyed = []; got = []; model = null; } }

  function lampsAt(dt) {
    // left tube: a quiet hum. right tube: every few seconds it struggles. the fan's lamp: steady. and now and then a warning light
    const f = faulty; if (T > f.next && T > f.until) { f.until = T + .7 + Math.random() * 1.1; f.next = f.until + 3.5 + Math.random() * 6; f.at = 0; } if (T < f.until && !calm.matches) { if (T > (f.at || 0)) { f.to = f.to > .5 ? .06 + Math.random() * .25 : .8 + Math.random() * .3; f.at = T + .17 + Math.random() * .16; } } else f.to = 1; f.v += (f.to - f.v) * (1 - Math.exp(-dt * 38));
    const up = (a, b) => { const x = (P - a) / b; return x <= 0 ? 0 : x >= 1 ? 1 : calm.matches ? x : x < .16 ? .55 : x < .34 ? .05 : x < .5 ? .75 : x < .62 ? .2 : .6 + .4 * x; };   // how a neon tube comes on
    const w = (T % 13 - 7) / 3.4; pass = -3.2 + 6.4 * w; const flash = w < 0 || w > 1 || calm.matches ? 0 : Math.sin(w * PI) ** .7;
    edge[2] = 2.35 + T * .11 + .5 * Math.sin(T * .17);
    lamp[0] = up(.75, 1.1) * (.95 + .05 * Math.sin(T * 9.1) * Math.sin(T * 5.3)); lamp[1] = up(1.7, 1.2) * f.v; lamp[2] = sm(.95, 3.4, P) * (.93 + .07 * Math.sin(T * .7)); lamp[3] = flash * sm(3, 3.5, P);
  }
  // Right before the engine draws: the room's lights take the place of the usual ones
  function light(gl, scene, cam) {
    before?.call(scene, gl, scene, cam); if (!P || !room) return; const own = cam === A.camera && !gl.getRenderTarget();
    for (const m of room.all) m.visible = own && P > .4; if (!own) { A.applyLight(); return; }   // her profile picture is taken in her usual light
    if (P < .5) { const k = 1 - sm(0, .5, P); LIGHTS.forEach((n, i) => { if (A[n]) A[n].intensity = base.i[i] * k; }); scene.environmentIntensity = base.env * k; return; }
    const [l, r, f, x] = lamp, R = !!A.realistic, g = R ? 1.5 : 1, ex = Math.cos(edge[2]), ey = Math.sin(edge[2]), set = (n, i, c) => { const q = A[n]; if (!q) return; q.intensity = i; q.color.setRGB(...c); const p = PLACES[n]; if (p) q.position.set(...p); }; PLACES.rim[0] = ex * 2.4; PLACES.rim[1] = 1.7 + ey * 1.7; PLACES.heroFill[0] = pass * .95;
    set('key', g * 2.3 * l, [1, .05, .05]); set('rim', g * f * 2.1, [1, .13, .07]); set('amb', g * (.03 + .07 * l + .05 * r + .05 * f), [1, .04, .12]); set('hemi', 0, [1, 0, 0]);
    set('heroK1', g * 2.6 * l, [1, .05, .08]); set('heroK2', g * 4.6 * r, [1, .07, .12]); set('heroFill', g * 3.2 * x, [1, .2, .14]);
    if (A.stageSpot) A.stageSpot.intensity = 0; A.faceFill.value = 0; scene.environmentIntensity = R ? .05 : .03; gl.toneMappingExposure = 1; if (A.keyArtU) { A.keyArtU.cRim.value = .5 * Math.max(l, r * .9, f * .6); A.keyArtU.cRimL.value.setRGB(l, l * .07, l * .08); A.keyArtU.cRimR.value.setRGB(r, r * .09, r * .12); }
  }
  let raf = 0;
  function tick(now) {
    const dt = Math.min(.1, (now - (last || now)) / 1000); last = now; const busy = document.body.matches('.dance,.dancepick,.jstudio-on') || A.stage; if (busy) want = false;
    P = want ? P + dt : Math.min(P, .5) - dt * (busy ? 9 : 1); btn.setAttribute('aria-pressed', want); if (P <= 0 && !want) return end(); raf = requestAnimationFrame(tick);
    T += dt; shade += dt * .075 * sm(1, 4, P); lampsAt(dt); if (P > .5) wear(true);
    const dim = document.getElementById('stagedim'); if (dim) dim.style.opacity = sm(0, .45, P).toFixed(3); const bd = A.bd?.meshes, u = room.u; if (bd) for (const m of bd) m.visible = P < .45; if (A.floor) A.floor.visible = P < .45;
    u.on.value = sm(.35, .5, P); u.time.value = T; u.pass.value = pass; room.du.lit.value = .5 * Math.max(lamp[0], lamp[2]) * u.on.value; room.du.px.value = A.renderer.domElement.height / (2 * Math.tan(A.camera.fov * PI / 360));
    const b = room.blades, [x, y, z] = PLACES.key, n = Math.hypot(x, y, z); b.position.set(x / n * 1.5, 1 + y / n * 1.5, z / n * 1.5); b.lookAt(x / n * 9, 1 + y / n * 9, z / n * 9); b.rotateZ(.32 + .06 * Math.sin(T * .2)); b.translateY(shade % 1.5 - .75);
  }
  function start() {
    room ||= build(); if (!P) { base = snap(); homes = Object.fromEntries(Object.keys(PLACES).map(k => [k, A[k]?.position.clone()])); homes.rim_ = [A.keyArtU?.cRimL.value.clone(), A.keyArtU?.cRimR.value.clone()]; tone = document.documentElement.dataset.tone; before = null; A.scene.onBeforeRender = light; T = 0; }
    document.documentElement.dataset.tone = 'dark'; if (!raf) { last = 0; P = Math.max(P, .001); raf = requestAnimationFrame(tick); }
  }
  function end() {
    raf = 0; P = 0; wear(false); delete A.scene.onBeforeRender; for (const m of room.all) m.visible = false; if (A.bd?.meshes) for (const m of A.bd.meshes) m.visible = true; if (A.floor) A.floor.visible = true; for (const k in PLACES) if (A[k] && homes[k]) A[k].position.copy(homes[k]);
    if (A.keyArtU) { A.keyArtU.cRim.value = 0; A.keyArtU.cRimL.value.copy(homes.rim_[0]); A.keyArtU.cRimR.value.copy(homes.rim_[1]); } const dim = document.getElementById('stagedim'); if (dim && !A.stage) dim.style.opacity = 0; if (tone) document.documentElement.dataset.tone = tone; A.applyLight();
  }
  btn.addEventListener('click', () => { if (!A.vrm) return; want = !want; try { navigator.vibrate?.(8); } catch { } if (want) try { start(); } catch (e) { want = false; console.warn('Red room', e); } });
  return { get on() { return want; }, get at() { return P; }, lamp, edge, set(p) { P = p; } };
}
