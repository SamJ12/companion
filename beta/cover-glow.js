// The light around her on the relationship page (V6.22.0 Real Light). Two lamps stand behind her. How her surface is turned is read
// from the 3D model itself (surface(), one extra small picture), so the light runs over her hair, cheek and shoulders the way it
// would in a room: bright where she faces a lamp, fading out as the surface turns away, and only near her outline. Then it spills
// a little around her, and a soft glow in her color stands behind.
// Made once, right after her picture is taken. The blur is worked out here on a small copy: iPhones ignore the canvas's own blur
// (ctx.filter).
const SMALL = 300, FINE = 600, clamp = x => x < 0 ? 0 : x > 1 ? 1 : x;

// three passes of a box blur: as good as a real one for light
export function soften(a, n, r) {
  let from = a, to = new Float32Array(n * n), spare = new Float32Array(n * n);   // the original is only read
  for (let pass = 0; pass < 6; pass++) {
    const step = pass % 2 ? n : 1, line = pass % 2 ? 1 : n, q = 1 / (2 * r + 1);
    for (let l = 0; l < n; l++) { const o = l * line; let v = 0; for (let x = -r; x <= r; x++) v += from[o + Math.min(n - 1, Math.max(0, x)) * step]; for (let x = 0; x < n; x++) { to[o + x * step] = v * q; v += from[o + Math.min(n - 1, x + r + 1) * step] - from[o + Math.max(0, x - r) * step]; } }
    from = to; to = spare; spare = from;
  }
  return from;
}
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const rgb = hex => { const v = parseInt(hex.slice(1), 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; };

// Her surface as the camera sees it: which way every point is turned. Works with any model, drawn or lifelike.
const VERTEX = `varying vec3 vN;
#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
void main(){
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
vN=normalize(transformedNormal);
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <project_vertex>
}`, FRAGMENT = 'varying vec3 vN;void main(){vec3 n=normalize(vN);if(n.z<0.)n=-n;gl_FragColor=vec4(n*.5+.5,1.);}';
let paint = null;
export function surface(renderer, scene, camera, Shader, Target) {
  paint ||= new Shader({ vertexShader: VERTEX, fragmentShader: FRAGMENT, side: 2 }); const t = new Target(FINE, FINE), px = new Uint8Array(FINE * FINE * 4), was = scene.overrideMaterial, to = renderer.getRenderTarget();
  try { scene.overrideMaterial = paint; renderer.setRenderTarget(t); renderer.clear(); renderer.render(scene, camera); renderer.readRenderTargetPixels(t, 0, 0, FINE, FINE, px); } finally { scene.overrideMaterial = was; renderer.setRenderTarget(to); t.dispose(); }
  return px;
}
const LAMPS = [{ at: [.93, .22, -.30], power: 1, white: .9 }, { at: [-.93, .22, -.30], power: .9, white: .45 }];
// how much of each lamp reaches every point: the lamp's angle, more where the surface turns away from us, only near the outline
export function lit(a, px, n) {
  const band = soften(a, n, 12), N = [0, 1, 2].map(k => { const v = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) v[y * n + x] = px[((n - 1 - y) * n + x) * 4 + k] / 127.5 - 1; return soften(v, n, 1); });
  return LAMPS.map(({ at: [x, y, z], power }) => { const out = new Float32Array(n * n); for (let i = 0; i < out.length; i++) {
    if (a[i] < .02) continue; const l = Math.hypot(N[0][i], N[1][i], N[2][i]) || 1, nz = clamp(N[2][i] / l), d = (N[0][i] * x + N[1][i] * y) / l + nz * z + .1; if (d <= 0) continue;
    const near = clamp((1 - band[i]) * 1.75), turn = 1 - nz, v = d * near * (.25 + 1.5 * turn), k = clamp((v - .3) / .28);   // sharp: a clear edge where the light ends, soft only for a few pixels
    out[i] = a[i] * power * k * k * (3 - 2 * k) * (.55 + .45 * clamp(v));
  } return out; });
}

// picture: a square canvas with her on nothing; px: her surface(). Returns a new one with the light in it
export function glow(picture, color, px) {
  const W = picture.width, c = rgb(/^#[0-9a-f]{6}$/i.test(color) ? color : '#ffffff'), out = canvas(W, W), g = out.getContext('2d'); g.imageSmoothingQuality = 'high';
  const layer = (n, fill) => { const k = canvas(n, n), s = k.getContext('2d', { willReadFrequently: true }); s.imageSmoothingQuality = 'high'; s.drawImage(picture, 0, 0, n, n); const d = s.getImageData(0, 0, n, n), a = new Float32Array(n * n); for (let i = 0; i < a.length; i++) a[i] = d.data[i * 4 + 3] / 255; fill(a, d.data, n); s.putImageData(d, 0, 0); return k; };
  const back = layer(SMALL, (a, p, n) => { const wide = soften(a, n, 8), hot = c.map(v => v * .72 + 255 * .28); for (let i = 0; i < a.length; i++) { for (let j = 0; j < 3; j++) p[i * 4 + j] = hot[j]; p[i * 4 + 3] = clamp(wide[i] * 1.1) * .32 * 255; } });
  g.drawImage(back, 0, 0, W, W); g.drawImage(picture, 0, 0); back.width = back.height = 1;
  if (px) {
    let spill; const on = layer(FINE, (a, p, n) => {
      const L = lit(a, px, n); spill = new Float32Array(n * n);
      for (let i = 0; i < a.length; i++) { let r = 0; const sum = [0, 0, 0]; for (const [k, l] of L.entries()) { const v = l[i], w = clamp(LAMPS[k].white * (.35 + v)); r += v; for (let j = 0; j < 3; j++) sum[j] += v * (c[j] * (1 - w) + (j === 2 ? 240 : 255) * w); }   // her color where it fades, nearly white where it is strongest
        spill[i] = Math.min(1.2, r); for (let j = 0; j < 3; j++) p[i * 4 + j] = Math.min(255, sum[j]); p[i * 4 + 3] = a[i] * 255; }
    });
    g.globalCompositeOperation = 'screen'; g.drawImage(on, 0, 0, W, W); on.width = on.height = 1;
    const around = layer(FINE, (a, p, n) => { const soft = soften(spill, n, 9); for (let i = 0; i < a.length; i++) { for (let j = 0; j < 3; j++) p[i * 4 + j] = c[j] * .55 + 255 * .45; p[i * 4 + 3] = clamp(soft[i]) * .22 * 255; } });
    g.globalCompositeOperation = 'lighter'; g.drawImage(around, 0, 0, W, W); around.width = around.height = 1;
  }
  // it fades before the picture ends, so there is never a hard cut
  g.globalCompositeOperation = 'destination-in';
  for (const [x0, y0, x1, y1] of [[0, 0, W * .035, 0], [W, 0, W * .965, 0], [0, 0, 0, W * .02], [0, W, 0, W * .9]]) { const f = g.createLinearGradient(x0, y0, x1, y1); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, '#000'); g.fillStyle = f; g.fillRect(0, 0, W, W); }
  return out;
}
