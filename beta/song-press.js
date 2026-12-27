// V6.32.0 Last Chorus: the three built-in songs are pressed like a record. They used to be made live, note by note, by a synthesizer:
// several thousand little sound sources in one song, which kept a good part of a processor core busy the whole time, most of all in the
// last chorus, where the most notes come too. They are always the same songs, so tools/songs/press.py lets that same synthesizer play
// them once, on a computer, into beta/songs (without loss). Here the record is played.
//
// Two tracks, because a missed note takes the melody away for a moment: everything, and the melody's own direct sound. Volume and
// compressor stay live, behind them. While a record is still on its way (first time: about 8 MB, then it stays on the phone), the live
// synthesizer plays as before and the record takes over on a beat. If it never comes, the synthesizer plays the song to its end.
const LOUD = 2, TAIL = 2.5, KEEP = 60000, SONGS = ['glitter', 'velvet', 'starlight'], STORE = 'companion-songs-1';
const url = (id, k) => new URL(`./songs/${id}-${k}.flac?v=6320`, import.meta.url).href;
let kept = null, drop = 0; const coming = new Map();
async function file(u) {
  let c = null; try { c = await caches.open(STORE); const r = await c.match(u); if (r) return r.arrayBuffer(); } catch { }
  const r = await fetch(u); if (!r.ok) throw Error('song ' + r.status); if (c) try { await c.put(u, r.clone()); } catch { } return r.arrayBuffer();
}
const get = u => { if (!coming.has(u)) coming.set(u, file(u).finally(() => coming.delete(u))); return coming.get(u); };
const decode = (ctx, a) => new Promise((ok, bad) => { const p = ctx.decodeAudioData(a, ok, bad); p?.then?.(ok, bad); });
async function load(id, dur, ctx) {
  const [all, line] = await Promise.all((await Promise.all(['all', 'line'].map(k => get(url(id, k))))).map(a => decode(ctx, a.slice(0))));
  if (all.numberOfChannels !== 2 || Math.abs(all.duration - dur - TAIL) > .05 || Math.abs(line.duration - all.duration) > .001) throw Error('song length'); return { all, line };
}
// a song was chosen: its record comes. One at a time, put away a minute after the last song
export function ahead(song, S, ctx) {
  clearTimeout(drop); if (song.user || !SONGS.includes(song.id) || !ctx) return; if (kept?.id === song.id) return;
  const me = kept = { id: song.id, data: null, wait: null }; me.wait = load(song.id, S.dur, ctx).then(d => me.data = d).catch(e => { console.warn('song press', e); if (kept === me) kept = null; return null; });
}
export function done() { clearTimeout(drop); drop = setTimeout(() => { kept = null; }, KEEP); }
// where in the song the record can come in: at the start, if nothing has been played yet, otherwise on the next beat that is far enough away
export const entry = (t, beat, fresh) => fresh && t < -.05 ? 0 : Math.max(0, Math.ceil((t + .45) / beat) * beat);
export function play(s, r, c) { const me = kept; if (!me || me.id !== r.song.id) return; const put = d => { if (!d || s._danceDead) return; try { take(s, r, c, d); } catch (e) { console.warn('song press', e); kill(s); } }; if (me.data) put(me.data); else me.wait.then(put); }
function take(s, r, c, d) {
  const from = entry(c.currentTime - r.t0, r.S.st * 4, !r.next), T = r.t0 + from; if (from > r.S.dur - 4) return;
  const all = c.createGain(), line = c.createGain(), gate = c.createGain(), src = [d.all, d.line].map(b => { const n = c.createBufferSource(); n.buffer = b; return n; }), loud = c.createGain(); loud.gain.value = LOUD;
  src[0].connect(all); src[1].connect(line).connect(all); all.connect(loud).connect(s.out); s.filt.disconnect(); s.filt.connect(gate).connect(s.out); line.gain.value = s._missing ? .12 : 1;
  s._press = { from, line: line.gain, src, nodes: [all, line, gate, loud] };
  if (!from) { gate.gain.value = 0; for (const n of src) n.start(T, 0); }
  else { const a = T - .02; all.gain.setValueAtTime(0, a); all.gain.linearRampToValueAtTime(1, T); gate.gain.setValueAtTime(1, a); gate.gain.linearRampToValueAtTime(0, T); for (const n of src) n.start(a, from - .02); }
  // the live one has nothing left to do: its notes, its echo and its room stop working too
  const rest = () => { if (s._danceDead || !s._press) return; if (c.currentTime < T + .3) { setTimeout(rest, 400); return; } for (const g of [...s._danceGroups]) s._danceDispose(g, true); s.filt.disconnect(); gate.disconnect(); }; rest();
}
export const skip = (s, e) => !!s._press && e.t >= s._press.from - 1e-6;
// a missed note: the melody steps back; the next hit brings it back. Nothing to do when it is already there
export function miss(s, t) { s._missing = true; turn(s, .12, t, .015); }
export function hit(s, t) { if (!s._missing) return false; s._missing = false; turn(s, 1, t, .02); return true; }
function turn(s, v, t, k) { const g = s._press?.line; if (g) { g.cancelScheduledValues(t); g.setTargetAtTime(v, t, k); } }
export function kill(s) { const p = s._press; if (!p) return; s._press = null; for (const n of p.src) { try { n.stop(); } catch { } try { n.disconnect(); n.buffer = null; } catch { } } for (const n of p.nodes) try { n.disconnect(); } catch { } }
