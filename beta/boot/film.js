// V6.63.0 First Light: the intro, about 9 seconds, drawn from her real movements (film.json: her outline, 60 times a second, made with
// tools/boot/film.py from the app's own animations). One line draws her, then Talk, Sing, Dance in hard black and white, and at the end the
// white pulls back into her shape, exactly where the loading screen shows her.
// Made to run on its own core (a worker with its own canvas), because the page is busy building the app in those seconds. Phones that can't do
// that run the same code on the page (boot.js then lets the app wait for it).
(function () {
  const clamp = x => x < 0 ? 0 : x > 1 ? 1 : x, io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, out = x => 1 - Math.pow(1 - x, 4), inn = x => x * x * x * x;
  function unpack(k) {   // every frame: how many lines, then for each its number of points and the steps from point to point
    const s = atob(k.d), F = []; let i = 0; const u = () => s.charCodeAt(i++), v = () => { let z = 0, sh = 0, b; do { b = u(); z |= (b & 127) << sh; sh += 7; } while (b & 128); return z & 1 ? -(z + 1) / 2 : z / 2; };
    for (let n = 0; n < k.n; n++) {
      const cs = []; for (let c = u(); c > 0; c--) { const m = u() | u() << 8; let x = 0, y = 0; const pts = new Int16Array(m * 2); for (let j = 0; j < m; j++) { pts[j * 2] = x += v(); pts[j * 2 + 1] = y += v(); } cs.push(pts); }
      const p = new Path2D(); for (const q of cs) { p.moveTo(q[0], q[1]); for (let j = 2; j < q.length; j += 2) p.lineTo(q[j], q[j + 1]); p.closePath(); } F.push({ p, c: cs[0], hx: k.h[n * 2], hy: k.h[n * 2 + 1] });
    }
    return F;
  }
  function thread(f) {   // along the floor, then once around her, as one line
    const q = f.c, n = q.length / 2; let k = 0; for (let j = 1; j < n; j++) if (q[j * 2 + 1] > q[k * 2 + 1]) k = j;
    const pts = [[-1400, q[k * 2 + 1]]]; for (let j = 0; j <= n; j++) { const a = (k + j) % n; pts.push([q[a * 2], q[a * 2 + 1]]); }
    const len = [0]; for (let j = 1; j < pts.length; j++) len.push(len[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1])); return { pts, len };
  }
  const at = (t, L) => { let a = 0, b = t.len.length - 1; while (b - a > 1) { const m = a + b >> 1; t.len[m] > L ? b = m : a = m; } const k = (L - t.len[a]) / (t.len[b] - t.len[a] || 1); return [t.pts[a][0] + (t.pts[b][0] - t.pts[a][0]) * k, t.pts[a][1] + (t.pts[b][1] - t.pts[a][1]) * k, a]; };
  // view: { w, h, q } in points and the screen's sharpness; shape: her standing picture; box: its place { top, height } as parts of the screen
  function play({ canvas, view, data, shape, box, make, done }) {
    const X = canvas.getContext('2d'), T = unpack(data.talk), S = unpack(data.sing), D = unpack(data.dance), th = thread(T[0]), end = th.len[th.len.length - 1], floor = th.len[1];
    const words = {}; for (const k in data.words) words[k] = { w: data.words[k].w, l: data.words[k].l.map(([x, d]) => [x, new Path2D(d)]) };
    const glow = make(64, 64), g0 = glow.getContext('2d'), r = g0.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(.12, '#fff'); r.addColorStop(.2, 'rgba(255,255,255,.4)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g0.fillStyle = r; g0.fillRect(0, 0, 64, 64);
    let { w: W, h: H, q: Q } = view, stop = false, t0 = 0, lastL = 0; const size = v => { W = v.w; H = v.h; Q = v.q; canvas.width = Math.round(W * Q); canvas.height = Math.round(H * Q); }; size(view);
    const word = (k, t, o) => {   // the letters rise one after another and turn to the other colour where they cross her
      const { w, l } = words[k], fs = Math.min(W * .9 / w, H * .0024), y = H * .79; X.globalCompositeOperation = 'difference'; X.fillStyle = '#fff'; X.save(); X.beginPath(); X.rect(0, y - 100 * fs, W, 134 * fs); X.clip(); X.translate((W - w * fs) / 2, y); X.scale(fs, fs);
      l.forEach(([x, p], i) => { const a = out(clamp((t - i * .045) / .55)), b = inn(clamp((o - i * .02) / .28)), d = 140 * (1 - a) - 140 * b; X.translate(x, d); X.fill(p); X.translate(-x, -d); }); X.restore(); X.globalCompositeOperation = 'source-over';
    };
    const figure = (F, t, z, col) => {
      const f = F[Math.min(F.length - 1, Math.max(0, Math.round(t * 60)))], s = H * .92 / 2200, hx = W / 2 + (f.hx - 620) * s, hy = H * .06 + f.hy * s, m = clamp((z - 1) / 8);
      X.save(); X.translate(hx + (W / 2 - hx) * m, hy + (H * .45 - hy) * m); X.scale(s * z, s * z); X.translate(-f.hx, -f.hy); X.fillStyle = col; X.fill(f.p, 'evenodd'); X.restore();
    };
    const zoom = (t, a) => t < a ? 1 : Math.exp(Math.log(60) * Math.pow(clamp((t - a) / .5), 2.2)), arrive = t => 1 + .35 * (1 - out(clamp(t / .7)));
    const A = 2.5, B = A + 1.75, C = B + 1.6, E = C + 2.15, Z = E + .85, next = typeof requestAnimationFrame === 'function' ? f => requestAnimationFrame(f) : f => setTimeout(() => f(performance.now()), 16);
    const frame = now => {
      if (stop) return; t0 = t0 || now; const t = (now - t0) / 1000; X.setTransform(Q, 0, 0, Q, 0, 0); X.globalAlpha = 1;
      const white = t >= B && t < C, ink = white ? '#000' : '#fff'; X.fillStyle = t >= E ? '#050506' : white ? '#fff' : '#000'; X.fillRect(0, 0, W, H);
      if (t < A) {
        const s = H * .92 / 2200, f = T[0], hx = W / 2 + (f.hx - 620) * s, hy = H * .06 + f.hy * s, L = end * io(clamp((t - .15) / 2.1)), tail = floor * out(clamp((t - 1.7) / .7)), [x, y, n] = at(th, L);
        X.save(); X.translate(hx, hy); X.scale(s, s); X.translate(-f.hx, -f.hy); const k = clamp((t - 2.2) / .3); if (k) { X.globalAlpha = k * k; X.fillStyle = '#fff'; X.fill(f.p, 'evenodd'); X.globalAlpha = 1; }
        X.strokeStyle = '#fff'; X.lineWidth = 2.2 / s; X.lineJoin = X.lineCap = 'round';
        if (L > 0) { X.beginPath(); X.moveTo(Math.min(x, th.pts[0][0] + tail), th.pts[0][1]); for (let j = 1; j <= n; j++) X.lineTo(th.pts[j][0], th.pts[j][1]); X.lineTo(x, y); X.stroke(); const g = (70 + Math.min(60, (L - lastL) * .25)) / s * clamp((2.35 - t) / .2); if (g > 0) X.drawImage(glow, x - g / 2, y - g / 2, g, g); }
        lastL = L; X.restore();
      } else if (t < B) { const k = t - A; figure(T, k, zoom(k, 1.25), ink); word('Talk.', k - .1, k - 1.1); }
      else if (t < C) { const k = t - B; figure(S, k, k < 1.1 ? arrive(k) : zoom(k, 1.1), ink); word('Sing.', k - .1, k - .95); }
      else if (t < E) { const k = t - C; figure(D, k, k < 1.65 ? arrive(k) : zoom(k, 1.65), ink); word('Dance.', k - .1, k - 1.5); }
      else { const k = clamp((t - E) / .85), z = Math.exp(Math.log(60) * Math.pow(1 - k, 2.6)), h = H * box.height, w = h * shape.width / shape.height; X.save(); X.translate(W / 2, H * box.top + h * .09); X.scale(z, z); X.drawImage(shape, -w / 2, -h * .09, w, h); X.restore(); }
      if (t < Z) next(frame); else { stop = true; done(); }
    };
    next(frame); return { size, stop() { stop = true; } };
  }
  if (typeof document === 'undefined') {
    let film = null;
    self.onmessage = ({ data: m }) => {
      if (m.size) return film?.size(m.size); if (m.stop) { film?.stop(); return; }
      try { film = play({ ...m, make: (w, h) => new OffscreenCanvas(w, h), done: () => postMessage('done') }); postMessage('on'); } catch (e) { postMessage('no'); }
    };
  } else window.__bootFilm = play;
})();
