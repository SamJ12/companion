// V6.63.0 First Light: the loading screen, and the intro before it on the very first start.
//
// - Your last character stands there as a dark shape and fills with white. One small line under
//   them says how far it is (V6.63.1). At 100 the shape moves to where they really stand and melts into them.
// - A plain script, not a module: it is there before the app is even downloaded.
// - The phone is busiest exactly now, the page can stand still for a second. So the rest of the way is always handed to the graphics chip in one
//   piece (`element.animate`, only transform): the white and the bar keep moving by themselves. Only the digits need the page.
// - How long is the rest? Every start writes down when each step came (`times`), the next one counts by it. A step that comes early or late moves
//   the plan, never backwards. A model that is being downloaded counts by its real speed.
// - The shapes are made once per character, in a quiet moment (shape.js), and lie in the database as `shape/<id>`. Shibu's comes with the app.
//   No shape yet: the line with a thin bar.
// - The intro (boot/film.js) plays once, only on a phone that has never had anything saved. `?intro=1` plays it again, to look at it.
(function () {
  const KEY = 'companion-beta:boot', SEEN = 'companion-beta:boot-seen', box = { top: .095, height: .74 }, SHIBU = { src: 'beta/boot/shibu.webp?v=6630', head: .1504, foot: .8757 };
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch { } }, parse = (t, d) => { try { return JSON.parse(t) ?? d; } catch { return d; } };
  // when each step usually comes, in milliseconds. Only the first start counts by these
  const USUAL = { engine: 500, settings: 1100, saved: 1700, model: 1800, read: 3000, textures: 3900, rig: 4400, moves: 5000, done: 5600 }, ORDER = Object.keys(USUAL);

  /* ---------- the plan: where the number is at any time ---------- */
  const TOP = .96;
  const plan = (from, at, rest) => ({ from, at, rest: Math.max(200, rest) });
  const value = (p, now) => { const x = Math.max(0, now - p.at) / p.rest; return p.from >= TOP ? p.from + (.99 - p.from) * (1 - Math.exp(-x)) : x < 1 ? p.from + (TOP - p.from) * x : TOP + .03 * (1 - Math.exp(-(x - 1))); };
  const rest = (times, step, part = 0) => { const a = times[step] ?? USUAL[step], n = ORDER[ORDER.indexOf(step) + 1], b = n ? times[n] ?? USUAL[n] : a; return Math.max(150, (times.done ?? USUAL.done) - a - (b - a) * part); };
  const first = (keys, seen) => seen !== '1' && (seen === 'due' || !keys.some(k => /^(companion-beta:)?cmp_/.test(k)));
  if (typeof document === 'undefined') { globalThis.__bootPlan = { plan, value, rest, first, ORDER, USUAL, TOP }; return; }

  const load = document.getElementById('loading'), $ = s => load.querySelector(s), info = parse(get(KEY), {}), query = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const times = info.times || {}, mine = {}, t0 = performance.now(), root = $('#boot'), shape = $('.bt-shape'), lq = $('.bt-lq'), bar = $('.bt-bar i'), pct = $('.bt-pct'), movers = [lq, bar], wait = ms => new Promise(r => setTimeout(r, ms));
  const Y = (v, e = lq) => e === bar ? `translateX(${v * 100 - 100}%)` : `translateY(${103 - v * 106}%)`; let now = plan(0, t0, rest(times, 'engine') + (times.engine ?? USUAL.engine)), shown = false, runs = [], handed = 0, last = -1, over = false, ready = false, film = null, pic = null;
  if (info.tone === 'light') load.classList.add('light');

  /* ---------- drawing ---------- */
  const write = n => { if (n !== last) { last = n; pct.textContent = n + '%'; root.setAttribute('aria-valuenow', n); } };
  const clock = () => shown && runs[0] && !over ? handed + (Number(runs[0].currentTime) || 0) : performance.now();   // the movement's own time: if the phone starts it late, the digits wait for it
  const clear = () => { for (const a of runs) a.cancel(); runs = []; };
  function hand() {   // the whole rest of the way, in one piece
    if (!shown || over) return; const t = handed = performance.now(), v = value(now, t), K = [[v, 0]], left = Math.max(0, now.at + now.rest - t), all = left + now.rest * 4;
    if (left > 0 && now.from < TOP) K.push([TOP, left / all]); for (let i = 1; i <= 8; i++) { const x = left + now.rest * 4 * i / 8; K.push([value(now, t + x), Math.min(1, x / all)]); }
    const old = runs; runs = movers.map(e => e.animate(K.map(([v, offset]) => ({ transform: Y(v, e), offset })), { duration: all, fill: 'forwards' })); for (const a of old) a.cancel();
  }
  const tick = () => { if (over) return; if (shown) write(Math.floor(value(now, clock()) * 100)); requestAnimationFrame(tick); };
  function show() { if (shown || over) return; shown = true; root.classList.add('on'); hand(); tick(); }
  function steer(left) { const t = performance.now(), c = clock(), v = value(now, c), next = plan(v, t, left); if (Math.abs(value(next, t + 700) - value(now, c + 700)) < .012) return; now = next; hand(); }

  /* ---------- the steps of a start ---------- */
  function step(name, part = 0, left) {
    if (ready || !(name in USUAL)) return; const t = performance.now() - t0; if (!part) { if (name in mine) return; mine[name] = Math.round(t); }
    if (name === 'read' && part > .08) { const went = t - (mine.model ?? t), real = went / part * (1 - part); left = real + rest(times, 'textures'); }   // the real speed of the download
    steer(left ?? rest(times, name, part));
  }
  const STAGES = { 'Downloading app engine': 'engine', 'Reading saved settings': 'settings', 'Reading saved characters': 'saved', 'Loading selected character': 'model' };
  let stage = window.__betaBootStage; Object.defineProperty(window, '__betaBootStage', { configurable: true, get: () => stage, set(v) { stage = v; if (STAGES[v]) step(STAGES[v]); } });
  function model(d) {   // the engine's own steps while it opens a character, 0 to 100
    if (ready) return; if (d >= 4 && d < 36) { if (d > 4) step('read', (d - 4) / 30 * .999 + .0001); } else if (d < 74) { step('textures'); if (d > 41) step('textures', (d - 40) / 34); } else step('rig');
  }

  /* ---------- who ---------- */
  function who() {
    if (query.has('safe')) return 'shibu'; const a = parse(get('companion-beta:cmp_current'), null); if (a) return parse(a, 'shibu'); if (get('companion-beta:reset')) return 'shibu'; return parse(get('cmp_current'), info.id || 'shibu');
  }
  const stored = id => new Promise(ok => {
    try {
      const r = indexedDB.open('companion-beta', 1); r.onupgradeneeded = () => r.result.createObjectStore('models'); r.onerror = () => ok(null);
      r.onsuccess = () => { const d = r.result; try { const g = d.transaction('models').objectStore('models').get('shape/' + id); g.onsuccess = () => { d.close(); ok(g.result?.blob ? g.result : null); }; g.onerror = () => { d.close(); ok(null); }; } catch { d.close(); ok(null); } };
    } catch { ok(null); }
  });
  const text = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(blob); });
  async function dress() {
    const id = who(), rec = id === 'shibu' ? SHIBU : await stored(id); if (!rec) return root.classList.add('bare');
    const src = rec.src || await text(rec.blob), img = new Image(); img.src = src; await img.decode(); pic = { img, head: rec.head, foot: rec.foot };
    shape.style.aspectRatio = img.naturalWidth + '/' + img.naturalHeight; for (const e of load.querySelectorAll('.bt-em,.bt-fl')) e.style.webkitMaskImage = e.style.maskImage = `url("${src}")`;
  }
  const dressed = Promise.race([dress().catch(() => root.classList.add('bare')), wait(2500).then(() => { if (!pic) root.classList.add('bare'); })]);

  /* ---------- the intro ---------- */
  let keys = []; try { keys = Object.keys(localStorage); } catch { } let open; const gate = new Promise(r => open = r), again = query.get('intro') === '1', due = !calm && !query.has('safe') && (again || first(keys, get(SEEN)));
  async function intro() {
    if (!again) set(SEEN, 'due'); load.classList.remove('light');
    const c = document.createElement('canvas'), skip = Object.assign(document.createElement('button'), { type: 'button', className: 'bt-skip', textContent: 'Skip' }); c.className = 'bt-film';
    const view = () => ({ w: innerWidth, h: innerHeight, q: Math.min(2.5, devicePixelRatio || 1) }); let end; const ended = new Promise(r => end = r);
    const coming = fetch('beta/boot/film.json?v=6630').then(r => { if (!r.ok) throw Error('film'); return r.json(); }), data = await Promise.race([coming, wait(7000).then(() => null)]); await dressed; if (!data || !pic || ready) return;   // too slow, or the app was quicker: next time
    const shape = await createImageBitmap(pic.img), set_ = { view: view(), data, shape, box }; root.before(c, skip); set(SEEN, '1');
    let worker = null, film = null; const resize = () => { const v = view(); worker ? worker.postMessage({ size: v }) : film?.size(v); }; addEventListener('resize', resize); skip.onclick = () => end('skip'); setTimeout(() => skip.classList.add('on'), 700);
    const later = setTimeout(() => end('late'), 16000);   // never stuck behind a film
    const onPage = async cv => { await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'beta/boot/film.js?v=6630'; s.onload = ok; s.onerror = no; document.head.append(s); }); film = window.__bootFilm({ ...set_, canvas: cv, make: (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), done: () => end('') }); };
    try {
      if (c.transferControlToOffscreen && window.Worker && window.OffscreenCanvas) {
        // its own core. If that fails the canvas is used up: a new one, on the page
        open(); worker = new Worker('beta/boot/film.js?v=6630'); const off = c.transferControlToOffscreen();
        const ok = await new Promise(r => { worker.onmessage = e => { if (e.data === 'done') end(''); else r(e.data === 'on'); }; worker.onerror = () => r(false); setTimeout(() => r(false), 4000); worker.postMessage({ ...set_, canvas: off }, [off]); });
        if (!ok) { worker.terminate(); worker = null; const d = c.cloneNode(); c.replaceWith(d); await onPage(d); }
      } else await onPage(c);
      await ended;
    } catch (e) { console.warn('intro', e); }
    clearTimeout(later); removeEventListener('resize', resize); film?.stop(); skip.remove(); open();
    return () => { const d = load.querySelector('.bt-film'); d?.remove(); worker?.terminate(); shape.close?.(); };
  }
  // after the intro she is white all over. If the app needs a little longer the white sinks to where it really is, and goes on from there
  const film_ = due ? intro().catch(e => { console.warn('intro', e); }).then(async away => {
    open(); if (away) { for (const e of movers) e.style.transform = Y(1, e); root.classList.add('on', 'white'); await wait(40); away(); film = 'seen';
      if (!ready) { const v = Math.min(.9, value(now, performance.now() + 650)); await lq.animate([{ transform: Y(1) }, { transform: Y(v) }], { duration: 650, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' }).finished.catch(() => { }); for (const a of lq.getAnimations()) runs.push(a); root.classList.remove('white'); show(); }
    } else await dressed.then(show);
  }) : (open(), dressed.then(show), Promise.resolve());

  /* ---------- the end ---------- */
  function home() {   // where she really stands on the screen: from the head and the ankles, in the picture and in her room
    try {
      const a = window.__av, cam = a.camera, h = a.vrm.humanoid, V = cam.position.constructor, at = b => h.getRawBoneNode(b)?.getWorldPosition(new V()), head = at('head'), l = at('leftFoot'), r = at('rightFoot'); if (!head || !l || !r || !pic || !(pic.foot > pic.head)) return null;
      cam.updateMatrixWorld(); const H = innerHeight, W = innerWidth, on = p => { p.project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; }, [hx, hy] = on(head), fy = (on(l)[1] + on(r)[1]) / 2, y0 = H * (box.top + box.height * pic.head), y1 = H * (box.top + box.height * pic.foot), s = (fy - hy) / (y1 - y0);
      return s > .3 && s < 5 && Number.isFinite(hx) ? `translate(${(hx - W / 2).toFixed(1)}px,${(hy - s * y0).toFixed(1)}px) scale(${s.toFixed(3)})` : null;
    } catch { return null; }
  }
  async function finish() {
    if (ready) return; const t = performance.now() - t0; ready = true; mine.done = Math.round(t); const a = window.__av, was = a?.paused;
    try {
      if (due) { if (a) a.paused = true; await film_; if (a) { a.paused = was; await wait(120); } } else { await Promise.race([dressed, wait(600)]); show(); }
      const v = shown ? value(now, clock()) : 1, ms = shown ? Math.max(260, 750 * (1 - v)) : 0; over = true;
      if (shown) {   // the last stretch
        const K = []; for (let i = 0; i <= 12; i++) K.push(v + (1 - v) * (1 - Math.pow(1 - i / 12, 2))); const old = runs; runs = movers.map(e => e.animate(K.map(v => ({ transform: Y(v, e) })), { duration: ms, fill: 'forwards' })); for (const x of old) x.cancel();
        const s = performance.now(); await new Promise(ok => { const go = () => { const x = Math.min(1, (performance.now() - s) / ms); write(Math.max(last, Math.round((v + (1 - v) * (1 - Math.pow(1 - x, 2))) * 100))); x < 1 ? requestAnimationFrame(go) : ok(); }; go(); setTimeout(ok, ms + 500); }); write(100); await wait(160);
      }
      const to = calm ? null : home(); root.classList.add('out'); if (to) $('.bt-move').animate([{ transform: 'none' }, { transform: to }], { duration: 800, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' });
      await wait(to ? 260 : 120);
    } catch (e) { console.warn('loading screen', e); if (a && a.paused && !was) a.paused = false; }
    load.classList.add('done'); set(KEY, JSON.stringify({ ...info, times: Object.keys(mine).length < 5 ? info.times : mix(mine) })); setTimeout(() => { clear(); root.remove(); }, 1000);
  }
  const mix = m => { const o = {}; for (const k of ORDER) o[k] = Math.round(k in m ? times[k] ? times[k] * .4 + m[k] * .6 : m[k] : times[k] ?? USUAL[k]); let p = 0; for (const k of ORDER) p = o[k] = Math.max(p + 20, o[k]); return o; };
  // the room's colour and who was here last, for the next start
  const note = () => { if (!load.classList.contains('done')) return; const i = parse(get(KEY), {}), tone = document.documentElement.dataset.tone || 'dark', id = window.__betaChar?.() || i.id; if (i.tone !== tone || i.id !== id) set(KEY, JSON.stringify({ ...i, tone, id })); };
  document.addEventListener('visibilitychange', () => document.hidden && note()); addEventListener('pagehide', note);
  window.__boot = { step, model, finish, gate };
})();
