// V6.39.2 Heart of Light: what happens when the heart beats again (heartbeat.js). Not many hearts but one. The room goes dark, light wells up out of
// the chest as a bundle of fine threads, runs up both sides and draws a single heart in the air between you and the face; where the two streams meet
// it closes, beats, lights up skin and bed, and comes apart into dust. It is laid out from the camera, so the face is always inside it.
// Every thread is a ribbon that always turns its flat side to you; where it runs is a formula of time in the vertex shader, so nothing is worked out
// per picture on the processor: three draw calls, 46,000 thin faces, all added as light. A few wide faint ribbons on the same ways are the glow.
const THREADS = 230, WIDE = 30, STEPS = 88, DUST = 1500;
const rnd = (() => { let s = 77003; return () => (s = (s * 48271) % 2147483647) / 2147483647; })();
export const TIME = { draw: 1.55, close: 1.62, second: 2.55, loosen: 3.0, gone: 4.6 };   // seconds after the light leaves the chest
const WAY = `uniform float T,K;uniform vec3 O,C,R,Y,F;const float Q=.24;
float ez(float x){x=clamp(x,0.,1.);return x*x*x*(x*(6.*x-15.)+10.);}
float beat(float t){return exp(-pow((t-.10)/.085,2.))+.55*exp(-pow((t-.36)/.10,2.));}
float pulse(){return beat(T-${TIME.close.toFixed(3)})+.7*beat(T-${TIME.second.toFixed(3)});}
vec2 line(float t){float s=sin(t);return vec2(16.*s*s*s,13.*cos(t)-5.*cos(2.*t)-2.*cos(3.*t)-cos(4.*t)+2.6)/17.;}
// a: four chances of this thread. s: 0 in the chest, Q at the tip of the heart, 1 at the notch
vec3 way(float s,vec4 a){
 float side=a.x<.5?-1.:1.,k=clamp((s-Q)/(1.-Q),0.,1.),g=k+.10*sin(6.2831853*k),t=3.14159265*(1.-g),loose=ez((T-${TIME.loosen.toFixed(3)}-.35*a.w)/1.1);vec2 h=line(t);h.x*=side;
 float sw=.30+.95*pow(max(sin(t),0.),.8),r=(.018+.115*a.z*a.z)*sw,y=a.y*6.2831853+side*k*4.6+T*(.55+.5*a.w)+.5*sin(k*9.+a.w*20.+T*.8);vec2 n=normalize(h+vec2(0.,.12));
 vec3 q=vec3(h+n*cos(y)*r,sin(y)*r*1.5);q*=1.+.075*pulse();
 q+=loose*vec3(normalize(h+1e-3)*(.10+.16*a.z),0.);
 vec3 p=C+(R*q.x+Y*q.y+F*q.z)*K;
 if(s<Q){float u=s/Q,v=1.-u;vec3 tip=C+Y*line(3.14159265).y*K,e=O*(v*v*v)+(O+(tip-O)*.12-Y*K*.42+F*K*.35)*(3.*v*v*u)+(tip-Y*K*.40)*(3.*v*u*u)+tip*(u*u*u);float w=a.y*6.2831853+u*7.5-T*2.6,z=(.03+.13*a.z)*sin(3.14159265*pow(u,.8))*K;e+=(R*cos(w)+F*sin(w))*z;p=mix(e,p,smoothstep(.86,1.,u));}
 return p;}
float head(vec4 a){return ez((T-.20*a.w)/(${TIME.draw.toFixed(3)}-.20))*1.02;}`;
const SILKV = `${WAY}attribute vec4 a;uniform float px;varying float v,i;varying vec3 col;
void main(){float s=position.x,wide=position.z;vec3 p=way(s,a),q=way(min(s+.006,1.),a);if(s>.993)q=p+(p-way(s-.006,a));vec4 m=viewMatrix*vec4(p,1.),l=viewMatrix*vec4(q,1.);vec2 d=l.xy/-l.z-m.xy/-m.z;d=d/max(length(d),1e-6);
 float h=head(a),near=h-s,vis=smoothstep(0.,.006,near),tail=ez((T-1.05-.3*a.w)/.95)*(Q+.05);vis*=smoothstep(tail-.09,tail+.001,s+.001);
 float hot=exp(-near*16.)*(1.-smoothstep(.96,1.02,h))*step(0.,near),run=pow(.5+.5*sin(s*19.-T*(3.2+2.*a.w)+a.y*40.),5.),loose=ez((T-${TIME.loosen.toFixed(3)}-.35*a.w)/1.1),b=pulse();
 float w=K*mix(.0016,.0046,a.w*a.w)*(1.+1.3*hot),need=.62*px*-m.z,thin=min(1.,w/need);w=max(w,need);
 i=(.30+.80*run+3.4*hot+1.05*b)*thin*vis*(1.-loose)*(1.-loose)*(.55+.45*smoothstep(0.,.05,s))*mix(1.,.7,step(.5,1.-a.z));
 if(wide>.5){w=K*.135*(1.+.35*b);i=(.046+.12*hot+.070*b)*vis*(1.-loose)*smoothstep(.0,.07,abs(s-Q))*smoothstep(1.,.93,s);}
 m.xy+=vec2(-d.y,d.x)*position.y*w;v=position.y;float c=clamp(hot*1.2+.55*b+.60*run,0.,1.);
 col=wide>.5?mix(vec3(1.,.10,.12),vec3(1.,.34,.24),c):mix(mix(vec3(1.,.16,.20),vec3(1.,.50,.30),step(.80,fract(a.y*9.7))),vec3(1.,.90,.80),c);gl_Position=projectionMatrix*m;}`;
const SILKF = `varying float v,i;varying vec3 col;void main(){float e=1.-v*v;gl_FragColor=vec4(col*i*e*e,1.);}`;
const DUSTV = `${WAY}attribute vec4 a,b;varying vec2 v;varying float i,k;varying vec3 col;
void main(){v=position.xy;float s=mix(b.y<.26?Q*.5:Q+.01,.995,b.x),born=(.20*a.w)+(${TIME.draw.toFixed(3)}-.20)*pow(s,.92)*.93,j=b.y,t,life;vec3 p,go=normalize(R*(a.y-.5)+Y*(a.z-.40)+F*(b.z-.5)+1e-4);
 if(j<.26){t=T-born;life=.7+1.1*b.w;}else if(j<.46){t=T-${TIME.close.toFixed(3)}-.03*b.w;life=.9+1.5*b.w;}else{t=T-${TIME.loosen.toFixed(3)}+.15-1.0*b.w;life=1.1+1.5*a.w;}
 float o=max(t,0.),f=o/life,drag=1.-exp(-2.6*o);{float keep=T;vec4 A=a;p=way(s,A);}
 if(j<.26)p+=go*K*.34*drag*(.3+b.z);else if(j<.46){vec3 out_=normalize(p-C+1e-4);p+=(out_*(.25+.75*b.z)+go*.35)*K*.85*drag;}else{vec3 out_=normalize(p-C+1e-4);p+=(out_*(.10+.34*b.z)+Y*(.10+.22*a.y)*o+go*.16)*K*drag+vec3(sin(p.y*9.+o*2.+a.w*9.),cos(p.x*8.+o*1.7+a.z*9.),sin(p.z*9.+o*1.5))*K*.07*o;}
 p+=(Y*(-.05+.12*a.y)*o+.035*(R*sin(T*1.4+a.w*40.)+Y*cos(T*1.1+a.y*40.)))*K;
 vec4 m=viewMatrix*vec4(p,1.);float focus=length(C-cameraPosition),far=abs(-m.z-focus)/focus,size=K*mix(.0040,.0105,a.w*a.w*a.w),blur=K*.55*far*far+K*mix(0.,.016,step(.95,a.z));float whole=size+blur;
 i=step(0.,t)*smoothstep(1.,.55,f)*(.45+.55*sin(T*(5.+8.*a.y)+a.w*60.))*2.4*pow(size/whole,1.25);k=smoothstep(.0,.7,blur/size);if(t<0.||f>1.)whole=0.;
 m.xy+=position.xy*whole*1.9;col=mix(vec3(1.,.42,.26),vec3(1.,.86,.72),b.z);gl_Position=projectionMatrix*m;}`;
const DUSTF = `varying vec2 v;varying float i,k;varying vec3 col;void main(){float r=length(v),point=exp(-r*r*9.)+.12*exp(-r*2.6)*smoothstep(1.,.5,r),disc=smoothstep(.66,.38,r)*.8;gl_FragColor=vec4(col*i*mix(point,disc,k),1.);}`;
const GLOWV = `${WAY}attribute float w;varying vec2 v;varying float i,d;void main(){v=position.xy;d=w;vec4 m;float b=pulse();if(w<.5){m=viewMatrix*vec4(O,1.);m.xy+=v*K*1.15;i=smoothstep(-.45,.05,T)*(1.-smoothstep(.5,1.5,T))*(.55+.6*exp(-pow((T-.02)/.10,2.)));}else{m=viewMatrix*vec4(C,1.);m.xy+=v*K*2.1;i=(.05+.30*b)*smoothstep(${(TIME.close - .25).toFixed(2)},${TIME.close.toFixed(2)},T)*(1.-smoothstep(${TIME.loosen.toFixed(1)},${(TIME.loosen + 1.1).toFixed(1)},T));}gl_Position=projectionMatrix*m;}`;
const GLOWF = `varying vec2 v;varying float i,d;void main(){float r=length(v),e=smoothstep(1.,.35,r);vec3 c=d<.5?vec3(1.,.40,.28)*(exp(-r*r*34.)*.95+exp(-r*6.)*.42):vec3(1.,.16,.13)*exp(-r*r*3.2)*.55;gl_FragColor=vec4(c*i*e,1.);}`;

// kit: the engine's classes. -> { fire(chest), frame(t, camera, middle, px), light(t), hide(), dispose() }
export function makeBurst(kit, scene) {
  const { Mesh, Geo, Attr, Shader } = kit, vec = () => ({ value: scene.position.clone() }), attr = (g, n, list, size, one) => { const x = new Attr(new Float32Array(list), size); if (one) { x.isInstancedBufferAttribute = true; x.meshPerAttribute = 1; } g.setAttribute(n, x); };
  const u = { T: { value: -1 }, K: { value: 1 }, px: { value: .002 }, O: vec(), C: vec(), R: vec(), Y: vec(), F: vec() }, four = () => [rnd(), rnd(), rnd(), rnd()];
  const look = (v, f) => new Shader({ uniforms: u, vertexShader: v, fragmentShader: f, transparent: true, depthWrite: false, depthTest: false, side: 2, blending: 5, blendSrc: 201, blendDst: 201, blendSrcAlpha: 200, blendDstAlpha: 201 });
  const pos = [], a = [], ix = []; for (let i = 0; i < THREADS + WIDE; i++) { const w = i < THREADS ? 0 : 1, r = four(); r[0] = (i % 2 ? .75 : .25); for (let j = 0; j <= STEPS; j++) { const n = pos.length / 3; for (const y of [-1, 1]) { pos.push(j / STEPS, y, w); a.push(...r); } if (j) ix.push(n - 2, n - 1, n, n, n - 1, n + 1); } }
  const silk = new Geo(); attr(silk, 'position', pos, 3); attr(silk, 'a', a, 4); silk.setIndex(ix);
  const quad = n => { const g = new Geo(); attr(g, 'position', [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3); g.setIndex([0, 1, 2, 0, 2, 3]); g.isInstancedBufferGeometry = true; g.instanceCount = n; return g; }, dust = quad(DUST), glow = quad(2);
  attr(dust, 'a', Array.from({ length: DUST }, () => { const r = four(); r[0] = rnd() < .5 ? .25 : .75; return r; }).flat(), 4, true); attr(dust, 'b', Array.from({ length: DUST }, four).flat(), 4, true); attr(glow, 'w', [0, 1], 1, true);
  const all = [new Mesh(glow, look(GLOWV, GLOWF)), new Mesh(silk, look(SILKV, SILKF)), new Mesh(dust, look(DUSTV, DUSTF))]; all.forEach((m, i) => { m.frustumCulled = false; m.visible = false; m.renderOrder = 30 + i; scene.add(m); });
  const bump = (t, m, w) => Math.exp(-(((t - m) / w) ** 2)), beat = t => bump(t, .10, .085) + .55 * bump(t, .36, .10), sm = (p, q, x) => { x = Math.min(1, Math.max(0, (x - p) / (q - p))); return x * x * (3 - 2 * x); };
  return {
    fire(chest) { u.O.value.copy(chest); for (const m of all) m.visible = true; },
    // the heart hangs at 62 % of the way to `middle` (while it is drawn it goes with the camera, then it stays where it is), as wide as the picture allows. right, up, back: the directions of the camera
    frame(t, eye, middle, right, up, back, fov, aspect, high) {
      if (t < 1.1) { u.C.value.copy(middle).sub(eye).multiplyScalar(.62).add(eye); u.R.value.copy(right); u.Y.value.copy(up); u.F.value.copy(back); const d = u.C.value.distanceTo(eye), half = d * Math.tan(fov * Math.PI / 360); u.K.value = Math.min(half * aspect * .89, half * .56); }
      u.T.value = t; u.px.value = 2 * Math.tan(fov * Math.PI / 360) / high;
    },
    // how much light it throws on skin and bed
    light: t => .25 * sm(0, .3, t) * (1 - sm(.6, 1.2, t)) + .30 * sm(.5, 1.6, t) * (1 - sm(3, 4.4, t)) + 1.0 * beat(t - TIME.close) + .7 * beat(t - TIME.second),
    hide() { for (const m of all) m.visible = false; }, dispose() { for (const m of all) { scene.remove(m); m.geometry.dispose(); m.material.dispose(); } }, get on() { return all[1].visible; },
  };
}
