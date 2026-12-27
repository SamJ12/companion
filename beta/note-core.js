// V6.15.0: the notes of the dancing game never wait for her again. The track is drawn by a second processor core
// (note-core-worker.js) straight onto its own layer, at the screen's full rate, however long the page takes for everything else.
// The page tells it what happens (the song's time, a press, a hit). Touch, timing and scoring stay the engine's.
// A phone that can't do this gets the engine's own track, as before.
// V6.25.0: that core paints with the graphics chip (note-paint.js), and it has the combo and the score too. What they are cut out of,
// letters, rings and glows, is drawn here once, before the song.
import { top } from './note-core-worker.js?v=6250';
import { DIGITS } from './digits.js?v=6250';
let chip = null; const paint = () => { if (chip === null) try { const g = new OffscreenCanvas(1, 1).getContext('webgl2'); chip = !!g; g?.getExtension('WEBGL_lose_context')?.loseContext(); } catch { chip = false; } return chip; };
let worker = null, cv = null, dead = false, live = null, sent = null, clockOf = null, sprites = false, fps = 0, up = false;
const now = () => performance.timeOrigin + performance.now(), abs = t => t ? performance.timeOrigin + t : 0, give = (m, t) => worker.postMessage(m, t || []);
export const can = () => !dead && typeof OffscreenCanvas === 'function' && !!HTMLCanvasElement.prototype.transferControlToOffscreen && typeof Worker === 'function';
export const mark = n => (n.hit ? n.hit === 'miss' ? 2 : 1 : 0) | (n.broken ? 4 : 0) | (n.done ? 8 : 0);
function fail(why) { console.warn('note core', why); dead = true; try { worker?.terminate(); } catch { } worker = null; cv?.remove(); cv = null; if (live) { const { r, full } = live; full.style.opacity = ''; full.width = r.L.W * r.L.dpr; full.height = r.L.H * r.L.dpr; } live = null; document.body.classList.remove('hudcore'); ready?.(false); }
let ready = null, isReady = null;
// words are made here, where the app's font is
async function words(tr, font) {
  try { await Promise.race([Promise.all([document.fonts.load(`700 30px ${font}`), document.fonts.load(`700 40px ${font}`)]), new Promise(r => setTimeout(r, 1500))]); } catch { }
  const d = Math.min(3, (devicePixelRatio || 1) * 1.3), out = {};
  for (const [k, text, size] of [['perfect', tr('PERFECT'), 30], ['great', tr('GREAT'), 30], ['good', tr('GOOD'), 30], ['miss', tr('MISS'), 20], ['fever', tr('FEVER') + ' ✦', 40]]) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), style = () => { x.font = `700 ${size}px ${font}`; x.letterSpacing = /[A-Za-z]/.test(text) ? (k === 'fever' ? '3px' : '2px') : '0px'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; };
    style(); const tw = x.measureText(text).width, w = Math.ceil(tw + 24), h = Math.ceil(size * 1.8), base = Math.round(size * 1.25); c.width = w * d; c.height = h * d; x.scale(d, d); style(); x.translate(w / 2, base);
    if (k === 'perfect') { const g = x.createLinearGradient(-tw / 2, 0, tw / 2, 0); ['#ffc6e6', '#fff1b8', '#c8ffe8', '#d2e4ff', '#ecd4ff'].forEach((q, i) => g.addColorStop(i / 4, q)); x.fillStyle = g; }
    else if (k === 'fever') x.fillStyle = '#fff'; else { x.lineJoin = 'round'; x.lineWidth = 3; x.strokeStyle = 'rgba(20,10,40,.35)'; x.strokeText(text, 0, 0); x.fillStyle = { great: '#b9f7de', good: '#ffe6a8', miss: 'rgba(225,210,240,.6)' }[k]; }
    x.fillText(text, 0, 0); out[k] = { img: await createImageBitmap(c), w, h, base, tw };
  }
  if (!paint()) { if (worker) give({ words: out }); return; }
  try { const m = await sheet(out, d); if (worker) worker.postMessage({ sheet: m }, [m.img]); } catch (e) { fail('sheet ' + e.message); }
}
// one picture with every character, ring and glow of the combo and the score (the styles of #rh .cbm and #rh .rsc .num in index.html)
async function sheet(words, wd) {
  const N = "italic 900 66px MCRubik", R = "italic 900 32px MCRubik", B = "italic 900 12.5px MCRubik"; try { await Promise.race([document.fonts.load(N, '0123456789'), new Promise(r => setTimeout(r, 1500))]); } catch { }
  const d = live.r.L.dpr, map = {}, parts = [], make = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * d); c.height = Math.ceil(h * d); const x = c.getContext('2d'); x.scale(d, d); x.fillStyle = '#fff'; return [c, x]; }, keep = (k, c, o, dd = d) => { map[k] = { w: c.width / dd, h: c.height / dd, pw: c.width, ph: c.height, ...o }; parts.push([k, c]); };
  const [, mx] = make(1, 1), size = (font, t) => { mx.font = font; return mx.measureText(t); }, base = (font, line) => { const m = size(font, 'M'), a = m.fontBoundingBoxAscent, q = m.fontBoundingBoxDescent; return (line - a - q) / 2 + a; };
  const soft = (c, blur) => { const [o, y] = make(c.width / d, c.height / d); y.setTransform(1, 0, 0, 1, 0, 0); y.shadowColor = '#fff'; y.shadowBlur = blur * 2 * d; y.shadowOffsetX = 9000; y.drawImage(c, -9000, 0); return o; };   // only the blurred shadow of a picture
  // spacing: numbers are all equally wide, as on the page
  const probe = (font, ls) => { const e = document.createElement('span'); e.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;font:${font.replace('MCRubik', 'MCRubik,system-ui')};letter-spacing:${ls}em;font-variant-numeric:tabular-nums`; document.body.append(e); const w = t => { e.textContent = t; return e.getBoundingClientRect().width / t.length; }; const out = Object.fromEntries([...'0123456789,'].map(c => [c, w(c.repeat(10))])); e.remove(); return out; };
  const text = (set, font, px, t, adv, ls, looks) => {   // looks: [name, blur, how far the edge underneath reaches]
    const pad = Math.ceil(px * .5 + 8), m = size(font, t); let w = 0; const xs = [...t].map(c => { const x = w; w += size(font, c).width + (t.length > 1 ? ls * px : 0); return x; }), own = m.width, W = (t.length > 1 ? w : own) + pad * 2, H = px * 1.3 + pad * 2, by = pad + px, dx = t.length > 1 || /\d/.test(t) ? 0 : (adv - ls * px - own) / 2;
    const digit = DIGITS[t]; const ink = (x, y) => { if (digit) { x.save(); x.translate(pad, by + y); x.scale(px / 1000, -px / 1000); x.fill(new Path2D(digit)); x.restore(); return; } x.font = font; [...t].forEach((c, i) => x.fillText(c, pad + xs[i], by + y)); }; for (const [name, blur, low] of looks) { const [c, x] = make(W, H); ink(x, 0); if (low) ink(x, low); keep(set + name + t, blur ? soft(c, blur) : c, { ox: -pad + dx, oy: -by, adv: t.length > 1 ? w : adv }); }
  };
  const nA = probe(N, -.02), sA = probe(R, -.01); for (const c of '0123456789') text('n', N, 66, c, nA[c], -.02, [['s', 0, 0], ['g', GLOW * 18, 4], ['b', 3, 0]]); for (const c of '0123456789,') text('s', R, 32, c, sA[c], -.01, [['s', 0, 0], ['g', GLOW * 14, 3], ['G', GLOW * 20, 3]]);
  for (const w of ['Nice!', 'Sweet!', 'Dreamy!', 'Wild!', 'Unstoppable!']) text('r', R, 32, w, 0, -.01, [['s', 0, 0], ['g', GLOW * 16, 3]]);
  text('l', B, 12.5, document.querySelector('#rh .cbm .lab')?.textContent || 'COMBO', 0, .08, [['', 0, 0]]); map.lab = Object.entries(map).find(([k]) => k[0] === 'l')[1];
  { const [c, x] = make(210, 150), g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.translate(105, 75); x.scale(95, 65); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); keep('aura', soft(c, 4)); }
  { const [c, x] = make(170, 170), o = 85, disc = (y, r) => { y.beginPath(); y.arc(o, o, r, 0, 7); }, lay = (pic, inside) => { x.save(); x.beginPath(); x.arc(o, o, 40, 0, 7); if (!inside) x.rect(170, 0, -170, 170); x.clip('evenodd'); x.globalAlpha = .6; x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(pic, 0, 0); x.restore(); };
    { const [a, y] = make(170, 170); y.fillRect(0, 0, 170, 170); y.globalCompositeOperation = 'destination-out'; disc(y, 40); y.fill(); lay(soft(a, 9), true); } { const [a, y] = make(170, 170); disc(y, 46); y.fill(); lay(soft(a, 12), false); } { const [a, y] = make(170, 170); disc(y, 42.5); y.fill(); lay(a, false); } keep('ring', soft(c, 1.5)); }
  for (const [k, stops] of [['powA', [[0, 1], [.45, 0], [1, 0]]], ['powB', [[0, 0], [.45, 1], [1, 0]]]]) { const [c, x] = make(212, 30), g = x.createRadialGradient(0, 0, 0, 0, 0, 1); for (const [t, a] of stops) g.addColorStop(t, `rgba(255,255,255,${a})`); x.translate(106, 15); x.scale(100, 9); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); keep(k, soft(c, 1.5), { ox: -6, oy: -15 }); }
  { const [c, x] = make(130, 14), g = x.createLinearGradient(5, 0, 125, 0); for (const [t, a] of [[0, 0], [.3, 1], [.7, .6], [1, 0]]) g.addColorStop(t, `rgba(255,255,255,${a})`); x.fillStyle = g; x.beginPath(); x.roundRect(5, 5, 120, 4, 2); x.fill(); keep('streak', soft(c, 1)); }
  for (const [k, w] of Object.entries(words)) { const c = document.createElement('canvas'); c.width = w.img.width; c.height = w.img.height; c.getContext('2d').drawImage(w.img, 0, 0); w.img.close?.(); keep(k, c, { w: w.w, h: w.h, base: w.base, tw: w.tw }); }
  parts.sort((a, b) => b[1].height - a[1].height); const W = 2048; let x = 2, y = 2, row = 0; for (const [k, c] of parts) { if (x + c.width + 2 > W) { x = 2; y += row + 2; row = 0; } map[k].x = x; map[k].y = y; x += c.width + 2; row = Math.max(row, c.height); }
  const all = document.createElement('canvas'); all.width = W; all.height = y + row + 2; const g = all.getContext('2d'); for (const [k, c] of parts) { g.drawImage(c, map[k].x, map[k].y); c.width = c.height = 1; }
  const img = await createImageBitmap(all), H = all.height; all.width = all.height = 1;
  return { img, W, H, map, combo: { line: 59.4, base: base(N, 59.4), rbase: base(R, 32), lbase: base(B, 12.5), sbase: base(R, 32) } };
}
const GLOW = 1;
// the engine measured the screen (a song starts, or the phone was turned)
export function layout(r, full, e) {
  if (!can()) return false;
  try {
    if (!worker) {
      worker = new Worker(new URL('./note-core-worker.js?v=6250', import.meta.url), { type: 'module' }); worker.onerror = x => fail(x.message); worker.onmessage = m => { if (m.data.error) fail(m.data.error); if (m.data.first) up = true; if (m.data.ready) { isReady = live?.r; ready?.(true); if (paint()) document.body.classList.add('hudcore'); } if (m.data.fps) fps = m.data.fps; };
      cv = document.createElement('canvas'); cv.id = 'rhcore'; cv.style.cssText = 'position:absolute;left:0;pointer-events:none'; full.after(cv); const c = cv.transferControlToOffscreen(); give({ canvas: c, paint: paint() }, [c]);
    }
    if (!sprites) { sprites = true; const w = worker; Promise.all(Object.entries(e.sprites).map(async ([k, c]) => [k, await createImageBitmap(c)])).then(all => { if (w === worker) w.postMessage({ sprites: Object.fromEntries(all) }); }).catch(x => fail(x)); }
    const { W, H, dpr, hw, hitY, farY, cx, SF } = r.L, L = { W, H, dpr, hw, hitY, farY, cx, SF }, y = paint() ? 0 : top(L); cv.style.display = ''; cv.style.top = y + 'px'; cv.style.width = W + 'px'; cv.style.height = H - y + 'px'; full.width = full.height = 1; full.style.opacity = 0;   // it still takes the touches
    give({ layout: L }); clockOf = e.now; if (live?.r === r && isReady === r) requestAnimationFrame(where);
    if (live?.r !== r) {
      live = { r, full }; sent = { hits: new Uint8Array(r.S.notes.length), held: '', pop: null, fever: '', first: 0, score: -1, hot: null }; up = false; const S = r.S, mq = r.mq || (r.mq = e.lanes(S, r.song)); let longest = 0; const notes = S.notes.map(n => { longest = Math.max(longest, n.len || 0); return { t: n.t, lane: n.lane, len: n.len || 0 }; });
      give({ song: { notes, lead: S.lead, st: S.st, start: r.song.user ? r.song.an.off : 0, longest, mq: mq.map(q => ({ t: q.t, l: q.l, k: q.k })) } }); words(e.tr, e.font);
      if (!full.__core) { full.__core = true; for (const k of ['pointerdown', 'pointerup', 'pointercancel']) full.addEventListener(k, () => live && !live.r.paused && tell()); }   // a press shows at once, not with the next picture of her
    }
    if (!document.body.classList.contains('songon')) document.body.classList.remove('songdeep'); document.body.classList.add('songon'); return true;
  } catch (x) { fail(x); return false; }
}
function tell() {
  const { r } = live, m = {}, S = r.S, t = clockOf(); if (Number.isFinite(t) && t > -1) m.clock = [now(), t];
  while (sent.first < S.notes.length && S.notes[sent.first].t + (S.notes[sent.first].len || 0) < t - 3) sent.first++;
  for (let i = sent.first; i < S.notes.length && S.notes[i].t < t + 1; i++) { const h = mark(S.notes[i]); if (h !== sent.hits[i]) { sent.hits[i] = h; (m.notes ||= []).push([i, h]); } }
  const hold = r.hold.map(h => h ? S.notes.indexOf(h) : -1), key = r.held.join() + hold.join() + r.heldAt.join() + r.relAt.join(); if (key !== sent.held) { sent.held = key; m.held = r.held.map(h => h ? 1 : 0); m.heldAt = r.heldAt.map(abs); m.relAt = r.relAt.map(abs); m.hold = hold; }
  if (r.bursts.length) { m.bursts = r.bursts.map(b => [b.l, b.k, abs(b.t)]); r.bursts.length = 0; } r.sparks.length = 0;
  if (r.pop && r.pop !== sent.pop) { sent.pop = r.pop; m.pop = { k: r.pop.k, t: abs(r.pop.t) }; } const f = `${!!r.fever}${r.feverAt || 0}`; if (f !== sent.fever) { sent.fever = f; m.fever = [r.fever ? 1 : 0, abs(r.feverAt)]; }
  if (paint() && (r.score !== sent.score || (r.mult >= 3 || !!r.fever) !== sent.hot)) { sent.score = r.score; sent.hot = r.mult >= 3 || !!r.fever; m.score = [r.score, sent.hot]; }
  give(m);
}
// is the combo and the score painted there? Then the page's own rest
const where = () => { const b = document.querySelector('#rh .rsc .num')?.getBoundingClientRect(); if (b && worker && paint()) give({ box: { x: b.left, y: b.top } }); };
export const board = r => !!live && live.r === r && !dead && isReady === r && paint();
export function combo(r, broken) { if (!board(r)) return false; try { give({ combo: [broken ? 0 : r.combo, now()] }); } catch (x) { fail(x); return false; } return true; }
// before the song's clock starts: everything drawn once, everything on the graphics chip
export const whenReady = (r, ms = 2500) => { where(); return !live || dead || !paint() || isReady === r ? Promise.resolve() : new Promise(ok => { const t = setTimeout(ok, ms); ready = () => { clearTimeout(t); ready = null; ok(); }; }); };
// how wide the page's own score must be, so the bar next to it keeps its place
export const still = (r, V, was) => board(r) && String(Math.round(V)).length === was.replace(/\D/g, '').length;
// called where the engine would draw the track. True: it's taken care of
export function sync(r) { if (!live || live.r !== r || dead) return false; try { tell(); } catch (x) { fail(x); return false; } return true; }
export function pause(on) { if (live && worker) give({ pause: !!on }); }
export function release() { document.body.classList.remove('songon', 'songdeep', 'hudcore'); isReady = null; if (live) live.full.style.opacity = ''; live = null; if (worker) give({ stop: true }); if (cv) cv.style.display = 'none'; }
export const info = () => ({ on: !!live && !dead, dead, fps: Math.round(fps), up });
