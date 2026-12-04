// Voice glow: flowing light drawn by a shader, creeping in along the bottom edge and lower sides.
const FS = `precision mediump float;
uniform vec2 R; uniform float T, L;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
vec3 pal(float t){
  vec3 a=vec3(1.,.24,.62),b=vec3(.55,.26,1.),c=vec3(.2,.5,1.),d=vec3(1.,.55,.2);
  t=fract(t)*4.;
  return t<1.?mix(a,b,t):t<2.?mix(b,c,t-1.):t<3.?mix(c,d,t-2.):mix(d,a,t-3.);}
void main(){
  vec2 px=gl_FragCoord.xy; float m=min(R.x,R.y); vec2 uv=px/m;
  float side=smoothstep(.7,.15,px.y/R.y);
  float d=min(px.y/m, min(px.x,R.x-px.x)/m+(1.-side)*2.);
  vec2 q=vec2(fbm(uv*2.2+vec2(0.,-T*.18)), fbm(uv*2.2+vec2(5.2,1.3)+T*.11));
  float f=fbm(uv*3.4+q*1.8+vec2(T*.06,-T*.22));
  float ridge=pow(1.-abs(f*2.-1.),5.);
  float w=.022+.05*L;
  float edge=exp(-d/w);
  float wisp=exp(-d/(w*3.))*ridge;
  float a=clamp((edge*.55+wisp*1.1)*L*1.0,0.,1.);
  vec3 col=pal(px.x/R.x*.9+q.y*.7+T*.025)+ridge*edge*.6;
  gl_FragColor=vec4(col*a,a);
}`;
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

export class GlowFX {
  constructor(canvas) {
    this.c = canvas; this.t0 = performance.now();
    const gl = this.gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { this.gl = null; return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.u = { R: gl.getUniformLocation(pr, 'R'), T: gl.getUniformLocation(pr, 'T'), L: gl.getUniformLocation(pr, 'L') };
    this.dirty = false;
  }
  draw(lv) {
    const gl = this.gl; if (!gl) return;
    const k = 0.5, w = Math.round(innerWidth * k), h = Math.round(innerHeight * k);   // soft light: half resolution is plenty and cheap
    if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; gl.viewport(0, 0, w, h); }
    if (lv < 0.01) { if (this.dirty) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); this.dirty = false; } return; }
    gl.uniform2f(this.u.R, w, h); gl.uniform1f(this.u.T, (performance.now() - this.t0) / 1000); gl.uniform1f(this.u.L, lv);
    gl.drawArrays(gl.TRIANGLES, 0, 3); this.dirty = true;
  }
}
