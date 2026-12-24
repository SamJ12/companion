// Karaoke, before the first word: the name of the song stands big behind her, then 3, 2, 1. Real things on her stage, so she
// dances in front of them. Drawn on a canvas, shown on a plane; the engine's classes are taken from what is on stage already.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ez = v => v * v * (3 - 2 * v), out = v => 1 - (1 - v) ** 3, BACK = .45;

export function createSign(A) {
  let name = null, nums = [], Tex = null;
  function kind() {   // the plain texture class
    if (Tex) return Tex; let t = null; const see = m => { for (const v of [m.map, m.shadeMultiplyTexture, ...Object.values(m.uniforms || {}).map(u => u?.value)]) if (v?.isTexture) t ||= v; };
    A.vrm.scene.traverse(o => { if (!t && o.material) [].concat(o.material).forEach(see); }); if (!t) A.scene.traverse(o => { if (!t && o.material) [].concat(o.material).forEach(see); }); if (!t) return null;
    let c = t.constructor; while (Object.getPrototypeOf(c)?.prototype?.isTexture) c = Object.getPrototypeOf(c); return Tex = c;
  }
  // Painted right after the scene behind her and before any see-through part of her, or it would lie on top of her hair.
  function plane(canvas) {
    const U = A.stageFx?.userData, T = kind(); if (!U?.bg || !T) return null; const Mesh = U.bg.constructor, Shader = U.bg.material.constructor, Geo = U.dust.geometry.constructor, Attr = U.dust.geometry.attributes.position.constructor, g = new Geo(), t = new T(canvas); t.needsUpdate = true;
    g.setAttribute('position', new Attr(new Float32Array([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0]), 3)); g.setAttribute('uv', new Attr(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const m = new Mesh(g, new Shader({ transparent: true, depthWrite: false, uniforms: { map: { value: t }, p: { value: 1 }, a: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform sampler2D map;uniform float p,a;varying vec2 v;void main(){vec4 c=texture2D(map,v,-.7);float e=p*1.5-.25,k=smoothstep(e,e-.22,v.x+(1.-v.y)*.12),s=exp(-pow((v.x-e+.1)*9.,2.));gl_FragColor=vec4(c.rgb*(1.+s*.5),c.a*k*a);}' })); m.frustumCulled = false; U.bg.renderOrder = -.95; m.renderOrder = -.9; m.visible = false; m.userData.r = canvas.width / canvas.height; A.scene.add(m); return m;
  }
  const free = m => { if (!m) return; A.scene.remove(m); m.geometry.dispose(); m.material.uniforms.map.value.dispose(); m.material.dispose(); };
  const digit = n => { const c = document.createElement('canvas'); c.width = 560; c.height = 480; const x = c.getContext('2d'), g = x.createLinearGradient(0, 70, 0, 400); g.addColorStop(0, '#fff'); g.addColorStop(1, '#cfc8e6'); x.fillStyle = g; x.font = 'italic 900 480px MCRubik,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText(n, 272, 404); return c; };
  // how tall the picture is, and where its middle is, for the shot from a little further away and the one close to her
  const shot = wide => { const e = A.headY, s = wide ? 2.3 : 1.3; return { s, o: wide ? e - .248 : e - s * .2, d: s / (2 * Math.tan(A.camera.fov * Math.PI / 360)) }; };
  function put(m, wide, width, low) {   // `low`: where its lower edge has to be seen, beside her
    const { s, o, d } = shot(wide), f = (d + BACK) / d, w = Math.min(width * s * Math.min(A.camera.aspect, .62) * f, (wide ? .74 : 9) * m.userData.r * f), h = w / m.userData.r, eye = o + (wide ? .06 : .03); m.userData.w = w; m.userData.y = eye + (low - eye) * f + h / 2; m.scale.set(w, h, 1); m.position.set(0, m.userData.y, -BACK);
  }
  return {
    async ready(canvas) { this.clear(); await document.fonts?.load?.('italic 900 60px MCRubik').catch?.(() => { }); free(name); name = plane(canvas); if (!nums.length) nums = ['3', '2', '1'].map(n => plane(digit(n))).filter(Boolean); },
    wide() { const { s, o, d } = shot(true), c = A.camTarget; return { pos: c.pos.clone().set(0, o + .06, d), look: c.look.clone().set(0, o, 0) }; },
    // t: now; from..to: when the name is there; count: when the 3 comes; step: from one number to the next
    show(t, { from, to, count, step }) {
      if (name) { const i = clamp((t - from) / 1.4), z = clamp((t - to + .7) / .7); name.visible = t > from && z < 1; if (name.visible) { put(name, true, .93, A.headY - .02); name.material.uniforms.p.value = out(i); name.material.uniforms.a.value = 1 - ez(z); name.position.y += -.045 * (1 - out(i)) + .05 * ez(z); } }
      nums.forEach((m, i) => { const h = (t - count - i * step) / step; m.visible = h > 0 && h < 1; if (!m.visible) return; const a = h < .7 ? ez(clamp(h / .2)) : 1 - ez(clamp((h - .7) / .28)), k = 1.1 - .1 * out(clamp(h / .42)); put(m, false, .7, A.headY + .045); m.scale.multiplyScalar(k); m.material.uniforms.a.value = a; });
    },
    clear() { for (const m of [name, ...nums]) if (m) m.visible = false; },
    dispose() { const bg = A.stageFx?.userData?.bg; if (bg) bg.renderOrder = 0; free(name); nums.forEach(free); name = null; nums = []; },
  };
}
