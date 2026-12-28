// V6.39.5 Closer: the song of the section "Grab and throw" + Heartbeat, made by Sam. V6.39.6: it begins with the section and runs through to the end, and
// NOTHING else plays meanwhile; the two songs never overlap: first the old one goes, then this one comes.
// V6.39.7 On the Kick: the waves of Heartbeat arrive on its kicks. That needs to know to the thousandth where the song is, and an <audio> element does not
// tell (every browser counts an mp3 differently). So the song lies here in pieces of 6 bars (tools/song/cut.py), each put on the sound clock at its exact
// place, one after the other; only the next is ever unpacked (two of them, 12 MB; the whole song would be 130). It goes round after 132 bars, on the beat.
//   ready()  the first piece is fetched (the menu opens)       start()  inside the tap that starts the section
//   fade(ms) the song sinks away (the eyes close)              stop()   the same, quickly; then the background music goes on where it was
//   pos()    seconds since the first kick, as you HEAR it, or null while it does not play      when(p) that moment on the sound clock of `ctx`
// The background music belongs to base.js. start.js multiplies its volume by __betaHush() and lets nothing start it while __betaSolo() is true. Only turning
// it down was not enough (V6.39.5): two players could exist at once, and the second one listened to no volume. So whatever loops in the page is stopped.
export const LOUD = .45, SINK = 1, GONE = 1.6, RISE = 2.5, BACK = 3, BEAT = 60 / 90, BARS = 132, PIECE = 16, PIECES = 22, CUT = .03, PRE = .02, HEAD = .20;   // HEAD: from the chirp to the music
// where a kick is: two hex digits a bar, a bit for every half beat (tools: measured from the song)
const KICKS = '555555555555555557575757575757575757575757575757555555555555555557575757575757571d191d5d1d191d5d575d575d5759575d555555555555555557555755575555555555555555555555555555551919595d191d591d555d555d555d555d5755575557555755575555555555555d775575555755757d5555555555555555';
export const kick = n => { const m = ((n % (BARS * 8)) + BARS * 8) % (BARS * 8), b = Math.floor(m / 8) * 2; return parseInt(KICKS.slice(b, b + 2), 16) >> (m % 8) & 1; };   // n: half beats since the first kick
const now = () => performance.now() / 1000, clamp = v => Math.min(1, Math.max(0, v));
export const line = (from, to, t0, len, t) => from + (to - from) * clamp((t - t0) / len);
// where in these samples the chirp begins, in seconds
export function chirpAt(x, rate) {
  const n = Math.round(.02 * rate), c = new Float32Array(n); for (let i = 0; i < n; i++) { const t = i / rate; c[i] = Math.sin(2 * Math.PI * (1000 * t + 125000 * t * t)) * Math.sin(Math.PI * t / .02); }
  let best = 0, at = 0; for (let o = 0, e = Math.min(x.length - n, Math.round(.18 * rate)); o < e; o++) { let s = 0; for (let i = 0; i < n; i += 2) s += x[o + i] * c[i]; if (s > best) { best = s; at = o; } } return at / rate;
}
const playing = new Set();   // every sound file that is running, whoever started it
if (typeof HTMLMediaElement !== 'undefined') { const play = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (!playing.has(this)) { playing.add(this); this.addEventListener('pause', () => playing.delete(this), { once: true }); } return play.call(this); }; }
export function makeSong(voice) {
  let gain = null, on = false, solo = false, due = false, timer = 0, pump = 0, run = 0, t0 = 0, next = 0, head = null, first = null, live = [], h = [1, 1, 0, 1], was = null;
  const ctx = () => voice()?.ctx, hush = () => line(...h, now()); window.__betaHush = hush; window.__betaSolo = () => solo;
  const bed = (to, len) => { h = [hush(), to, now(), len]; };
  const ramp = (to, len) => { const t = ctx().currentTime, g = gain.gain, v = g.value; g.cancelScheduledValues(t); g.setValueAtTime(v, t); g.linearRampToValueAtTime(to, t + len); };
  const others = all => { const bg = window.__music?.el; for (const e of [...playing]) if (e.loop && !e.muted && (all || e !== bg)) e.pause(); };
  const get = i => fetch(new URL(`./scenes/heart-song/${String(i).padStart(2, '0')}.mp3?v=6397`, import.meta.url)).then(r => { if (!r.ok) throw Error('song ' + i); return r.arrayBuffer(); });
  const ready = () => first ||= get(0).catch(() => { first = null; });
  const wake = () => { const c = ctx(); if (c && c.state !== 'running') c.resume?.()?.catch?.(() => { }); };
  // the next pieces, in time. A piece that comes late begins in the middle, at the place where the song is by then
  async function feed(me) {
    clearTimeout(pump); if (run !== me) return; const c = ctx();
    try {
      while (run === me && (!t0 || t0 - CUT + next * PIECE - c.currentTime < 9)) {
        const raw = next ? null : await ready(), b = await c.decodeAudioData(raw ? raw.slice(0) : await get(next % PIECES)); if (run !== me) return; head ??= chirpAt(b.getChannelData(0), b.sampleRate) + HEAD;
        while (!due) { await new Promise(r => setTimeout(r, 30)); if (run !== me) return; }
        if (!t0) { others(true); t0 = c.currentTime + .08 + CUT; ramp(LOUD, RISE); }
        const s = c.createBufferSource(), g = c.createGain(), at = t0 - CUT + next * PIECE, in_ = next ? .005 : 0, from = Math.max(at - in_, c.currentTime + .02), end = at + PIECE; next++; if (from > end - .1) continue;
        s.buffer = b; s.connect(g).connect(gain); g.gain.setValueAtTime(0, from); g.gain.linearRampToValueAtTime(1, from + .01); g.gain.setValueAtTime(1, end - .005); g.gain.linearRampToValueAtTime(0, end + .005);
        s.start(from, head + PRE + from - at); s.stop(end + .01); live.push(s); s.onended = () => { live = live.filter(x => x !== s); s.disconnect(); g.disconnect(); };
      }
    } catch (e) { console.warn('Song', e); }
    if (run === me) pump = setTimeout(feed, 1000, me);
  }
  const quiet = () => { run++; clearTimeout(pump); for (const s of live) try { s.stop(); } catch { } live = []; t0 = 0; };
  const down = s => { on = due = false; ramp(0, s); clearTimeout(timer); timer = setTimeout(() => { timer = 0; if (!on) quiet(); }, s * 1000 + 150); };
  // away from the app: the clock itself stands still, so the song goes on exactly there. A phone that held the sound back gets it with the next tap
  document.addEventListener('visibilitychange', () => { if (on) document.hidden ? ctx()?.suspend?.()?.catch?.(() => { }) : wake(); }); addEventListener('pointerdown', () => { if (on) wake(); }, true);
  // a phone switched to silent mutes this kind of sound, but not music: say that it is music, and give the old setting back afterwards
  const music = yes => { try { const s = navigator.audioSession; if (!s) return; if (yes) { was ??= s.type; s.type = 'playback'; } else if (was !== null) { s.type = was; was = null; } } catch { } };
  const api = {
    get on() { return on; }, get level() { return gain?.gain.value || 0; }, get ctx() { return ctx(); }, hush, playing, ready, get live() { return live.length; },
    pos() { const c = ctx(); if (!on || !t0 || !c || c.state !== 'running') return null; const p = c.currentTime - Math.min(.35, c.outputLatency || c.baseLatency || 0) - t0; return p > -CUT ? p : null; }, when: p => t0 + p,
    start() {
      try {
        voice().unlock(); const c = ctx(); if (!c) return; wake(); music(true); if (!gain) { gain = c.createGain(); gain.connect(c.destination); } const fresh = !solo; quiet(); solo = on = true; due = false; next = 0; clearTimeout(timer); gain.gain.cancelScheduledValues(0); gain.gain.value = 0;
        others(false); if (fresh) bed(0, SINK); timer = setTimeout(() => { timer = 0; others(true); due = true; }, fresh ? GONE * 1000 : 0); feed(run);
      } catch (e) { console.warn('Song', e); }
    },
    fade(ms) { if (on) down(ms / 1000); },
    stop() { const rest = on ? 1400 : timer ? 700 : 0; if (on) down(1.2); if (solo) setTimeout(() => { if (on || !solo) return; solo = false; music(false); bed(1, BACK); try { voice().unlock(); } catch { } }, rest); },   // first silence, then the old song
  };
  return api;
}
