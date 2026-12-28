// V6.39.2 Morning: the moment the heart beats again (heartbeat.js). Nothing is laid over the picture; the room itself answers. The beat runs through the
// silk as a wave and carries the morning with it (red-room.js, `alive`), and where the wave passes it throws rose petals off the bed. They are the
// hearts: rose petals have that shape. They hang for a moment, then fall and stay where they land, on the bed or on the floor.
// Each petal is a small curved sheet, lit from behind by the window. Where it is at time T is a formula in the vertex shader; one draw call.
const N = 520, U = 8, W = 10, SPEED = 1.7;   // SPEED: how fast the wave runs, as in red-room.js
const rnd = (() => { let s = 4711; return () => (s = (s * 48271) % 2147483647) / 2147483647; })();
function sheet() {
  const pos = [], ix = [], at = (i, j) => { const u = i / U * 2 - 1, v = j / W, w = .90 * Math.sin(Math.PI * Math.min(1, .06 + .90 * v ** .72)) ** .62, x = u * w, y = v * 2 - 1 - .20 * Math.exp(-((u / .34) ** 2)) * v ** 5; return [x, y, .34 * x * x + .30 * (v - .35) ** 2 - .20 * Math.max(0, v - .72) * (1 + 1.6 * u * u) + .035 * Math.sin(u * 5 + v * 6)]; };
  for (let j = 0; j <= W; j++) for (let i = 0; i <= U; i++) { pos.push(...at(i, j)); if (i && j) { const a = j * (U + 1) + i; ix.push(a - U - 2, a - U - 1, a, a - U - 2, a, a - 1); } }
  const nor = new Float32Array(pos.length); for (let i = 0; i < ix.length; i += 3) { const [a, b, c] = [0, 1, 2].map(k => ix[i + k] * 3), u = [0, 1, 2].map(k => pos[b + k] - pos[a + k]), v = [0, 1, 2].map(k => pos[c + k] - pos[a + k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const p of [a, b, c]) for (let k = 0; k < 3; k++) nor[p + k] += n[k]; }
  for (let i = 0; i < nor.length; i += 3) { const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1; for (let k = 0; k < 3; k++) nor[i + k] /= l; } return { pos, nor, ix };
}
const VERT = `attribute vec4 a,b;uniform float T,K;uniform vec3 hub,face;varying vec3 n,w;varying vec2 q;varying float k;
vec3 turn(vec3 p,vec3 x,float y){return p*cos(y)+cross(x,p)*sin(y)+x*dot(x,p)*(1.-cos(y));}
void main(){float h=a.x*6.2831853,r=mix(.22,1.70,sqrt(a.y)),t=T-r/${SPEED.toFixed(2)},o=max(t,0.);vec2 d=vec2(cos(h),sin(h));vec3 p=vec3(hub.x+d.x*r*.95,.60,hub.z+d.y*r*1.05);
 float up=mix(.7,3.5,b.x*b.x*.7+.3*a.z),drag=3.1,rise=up*(1.-exp(-drag*o))/drag,fall=mix(.07,.17,b.y)*max(0.,o-.35)*smoothstep(.25,1.6,o);p.y+=rise-fall;
 p.xz+=d*mix(.10,.75,b.z)*(1.-exp(-2.2*o));p.xz+=vec2(sin(o*1.5+a.w*40.),cos(o*1.2+b.w*40.))*.085*smoothstep(.3,1.6,o);
 float bed=step(abs(p.x+.05),1.32)*step(-3.95,p.z)*step(p.z,-.55),ground=mix(.012,.615,bed),air=smoothstep(0.,.16,p.y-ground);p.y=max(p.y,ground+.004*a.z);
 vec3 x=normalize(face-cameraPosition),e=p-cameraPosition,s=e-x*dot(e,x);float l=length(s),g=.125*K*clamp(dot(e,x)/length(face-cameraPosition),.2,1.)*step(dot(e,x),length(face-cameraPosition)+.05);p+=s/max(l,1e-4)*max(0.,g-l);
 float size=mix(.018,.034,b.w)*smoothstep(0.,.10,t)*smoothstep(.14,.42,length(e));vec3 A=normalize(a.xzw-.5+1e-3);float tum=(b.x-.5)*15.*(1.-exp(-1.3*o))+sin(o*1.9+a.w*30.)*.9*air+b.w*6.28;
 vec3 v=turn(position,A,tum),m=turn(normal,A,tum);float lie=1.-air;vec3 f=vec3(position.x*cos(h)-position.y*sin(h),position.z*.8,position.x*sin(h)+position.y*cos(h)),fn=vec3(normal.x*cos(h)-normal.y*sin(h),normal.z,normal.x*sin(h)+normal.y*cos(h));
 v=mix(v,f,lie);n=mix(m,fn,lie);w=p+v*size;q=position.xy;k=a.z;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const FRAG = `uniform float dawn;uniform vec3 hub;varying vec3 n,w;varying vec2 q;varying float k;
void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n),L=normalize(vec3(0.,2.7,-7.4)-w);if(dot(N,V)<0.)N=-N;float day=smoothstep(0.,1.,dawn-length(w-hub)),nl=dot(N,L);
 vec3 skin=mix(vec3(.30,.002,.012),vec3(.62,.012,.040),k);skin=mix(skin*.55,skin*1.25,smoothstep(-1.,.8,q.y));skin+=vec3(.20,.03,.05)*pow(1.-max(dot(N,V),0.),3.);
 float vein=.93+.07*sin(q.x*34./(1.25+q.y))*smoothstep(-.9,.2,q.y);skin*=vein;
 vec3 sun=mix(vec3(1.1,.10,.07),vec3(3.3,2.7,2.1),day),sky=mix(vec3(.30,.03,.03),vec3(.95,.86,.82),day);
 vec3 c=skin*(sky*(.55+.45*N.y)+sun*(max(nl,0.)*.75+.12)+sun*vec3(1.,.42,.34)*max(-nl,0.)*.95);vec3 H=normalize(L+V);c+=sun*.035*pow(max(dot(N,H),0.),18.);
 c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),1.);}`;
// kit: the engine's classes, which have no instancing: a plain geometry that says it is one is enough. -> { fire(hub, size), frame(t, dawn, face), hide() }
export function makePetals(kit, scene) {
  const { Mesh, Geo, Attr, Shader } = kit, u = { T: { value: -1 }, K: { value: 1 }, dawn: { value: 0 }, hub: { value: scene.position.clone() }, face: { value: scene.position.clone() } }, s = sheet(), g = new Geo(); g.setAttribute('position', new Attr(new Float32Array(s.pos), 3)); g.setAttribute('normal', new Attr(s.nor, 3)); g.setIndex(s.ix);
  for (const k of ['a', 'b']) { const x = new Attr(Float32Array.from({ length: N * 4 }, rnd), 4); x.isInstancedBufferAttribute = true; x.meshPerAttribute = 1; g.setAttribute(k, x); } g.isInstancedBufferGeometry = true; g.instanceCount = N;
  const m = new Mesh(g, new Shader({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, side: 2 })); m.frustumCulled = false; m.visible = false; m.renderOrder = 1; scene.add(m);
  return { fire(hub, size) { u.hub.value.copy(hub); u.K.value = size; m.visible = true; }, frame(t, dawn, face) { u.T.value = t; u.dawn.value = dawn; u.face.value.copy(face); }, hide() { m.visible = false; } };
}
