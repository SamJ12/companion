// V6.15.0: the notes of the dancing game never wait for her again. The track is drawn by a second processor core
// (note-core-worker.js) straight onto its own layer, at the screen's full rate, however long the page takes for everything else.
// The page tells it what happens (the song's time, a press, a hit). Touch, timing and scoring stay the engine's.
// A phone that can't do this gets the engine's own track, as before.
import { top } from './note-core-worker.js?v=6150';
let worker = null, cv = null, dead = false, live = null, sent = null, clockOf = null, sprites = false, fps = 0, up = false;
const now = () => performance.timeOrigin + performance.now(), abs = t => t ? performance.timeOrigin + t : 0, give = (m, t) => worker.postMessage(m, t || []);
export const can = () => !dead && typeof OffscreenCanvas === 'function' && !!HTMLCanvasElement.prototype.transferControlToOffscreen && typeof Worker === 'function';
export const mark = n => (n.hit ? n.hit === 'miss' ? 2 : 1 : 0) | (n.broken ? 4 : 0) | (n.done ? 8 : 0);
function fail(why) { console.warn('note core', why); dead = true; try { worker?.terminate(); } catch { } worker = null; cv?.remove(); cv = null; if (live) { const { r, full } = live; full.style.opacity = ''; full.width = r.L.W * r.L.dpr; full.height = r.L.H * r.L.dpr; } live = null; }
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
  if (worker) give({ words: out });
}
// the engine measured the screen (a song starts, or the phone was turned)
export function layout(r, full, e) {
  if (!can()) return false;
  try {
    if (!worker) {
      worker = new Worker(new URL('./note-core-worker.js?v=6150', import.meta.url), { type: 'module' }); worker.onerror = x => fail(x.message); worker.onmessage = m => { if (m.data.error) fail(m.data.error); if (m.data.first) up = true; if (m.data.fps) fps = m.data.fps; };
      cv = document.createElement('canvas'); cv.id = 'rhcore'; cv.style.cssText = 'position:absolute;left:0;pointer-events:none'; full.after(cv); const c = cv.transferControlToOffscreen(); give({ canvas: c }, [c]);
    }
    if (!sprites) { sprites = true; const w = worker; Promise.all(Object.entries(e.sprites).map(async ([k, c]) => [k, await createImageBitmap(c)])).then(all => { if (w === worker) w.postMessage({ sprites: Object.fromEntries(all) }); }).catch(x => fail(x)); }
    const { W, H, dpr, hw, hitY, farY, cx, SF } = r.L, L = { W, H, dpr, hw, hitY, farY, cx, SF }, y = top(L); cv.style.display = ''; cv.style.top = y + 'px'; cv.style.width = W + 'px'; cv.style.height = H - y + 'px'; full.width = full.height = 1; full.style.opacity = 0;   // it still takes the touches
    give({ layout: L }); clockOf = e.now;
    if (live?.r !== r) {
      live = { r, full }; sent = { hits: new Uint8Array(r.S.notes.length), held: '', pop: null, fever: '', first: 0 }; up = false; const S = r.S, mq = r.mq || (r.mq = e.lanes(S, r.song)); let longest = 0; const notes = S.notes.map(n => { longest = Math.max(longest, n.len || 0); return { t: n.t, lane: n.lane, len: n.len || 0 }; });
      give({ song: { notes, lead: S.lead, st: S.st, start: r.song.user ? r.song.an.off : 0, longest, mq: mq.map(q => ({ t: q.t, l: q.l, k: q.k })) } }); words(e.tr, e.font);
      if (!full.__core) { full.__core = true; for (const k of ['pointerdown', 'pointerup', 'pointercancel']) full.addEventListener(k, () => live && !live.r.paused && tell()); }   // a press shows at once, not with the next picture of her
    }
    document.body.classList.add('songon'); return true;
  } catch (x) { fail(x); return false; }
}
function tell() {
  const { r } = live, m = {}, S = r.S, t = clockOf(); if (Number.isFinite(t) && t > -1) m.clock = [now(), t];
  while (sent.first < S.notes.length && S.notes[sent.first].t + (S.notes[sent.first].len || 0) < t - 3) sent.first++;
  for (let i = sent.first; i < S.notes.length && S.notes[i].t < t + 1; i++) { const h = mark(S.notes[i]); if (h !== sent.hits[i]) { sent.hits[i] = h; (m.notes ||= []).push([i, h]); } }
  const hold = r.hold.map(h => h ? S.notes.indexOf(h) : -1), key = r.held.join() + hold.join() + r.heldAt.join() + r.relAt.join(); if (key !== sent.held) { sent.held = key; m.held = r.held.map(h => h ? 1 : 0); m.heldAt = r.heldAt.map(abs); m.relAt = r.relAt.map(abs); m.hold = hold; }
  if (r.bursts.length) { m.bursts = r.bursts.map(b => [b.l, b.k, abs(b.t)]); r.bursts.length = 0; } r.sparks.length = 0;
  if (r.pop && r.pop !== sent.pop) { sent.pop = r.pop; m.pop = { k: r.pop.k, t: abs(r.pop.t) }; } const f = `${!!r.fever}${r.feverAt || 0}`; if (f !== sent.fever) { sent.fever = f; m.fever = [r.fever ? 1 : 0, abs(r.feverAt)]; }
  give(m);
}
// called where the engine would draw the track. True: it's taken care of
export function sync(r) { if (!live || live.r !== r || dead) return false; try { tell(); } catch (x) { fail(x); return false; } return true; }
export function pause(on) { if (live && worker) give({ pause: !!on }); }
export function release() { document.body.classList.remove('songon'); if (live) live.full.style.opacity = ''; live = null; if (worker) give({ stop: true }); if (cv) cv.style.display = 'none'; }
export const info = () => ({ on: !!live && !dead, dead, fps: Math.round(fps), up });
