// V6.39.5 Closer: the song of the section "Grab and throw" + Heartbeat, made by Sam. V6.39.6: it begins with the section, so with the grab, not only with
// the heart, and runs through to the end; and NOTHING else plays meanwhile. The two songs never overlap: first the old one goes, then this one comes.
//   start()  inside the tap that starts the section (an iPhone wants the tap): the background music sinks and is stopped, then the song rises from its beginning
//   fade(ms) the song sinks away (the eyes close)       stop() the same, quickly; the background music goes on where it was
// The background music belongs to base.js. start.js multiplies its volume by __betaHush() and lets nothing start it while __betaSolo() is true. Only turning
// it down was not enough (V6.39.5): two players could exist at once, and the second one listened to no volume. So whatever loops in the page is stopped.
// One <audio> streams the file. Never decode it: six minutes would take 130 MB. Loudness is a ramp of the sound clock, so nothing here runs per picture.
export const LOUD = .45, SINK = 1, GONE = 1.6, RISE = 2.5, BACK = 3;
const now = () => performance.now() / 1000, clamp = v => Math.min(1, Math.max(0, v));
export const line = (from, to, t0, len, t) => from + (to - from) * clamp((t - t0) / len);
const playing = new Set();   // every sound file that is running, whoever started it
if (typeof HTMLMediaElement !== 'undefined') { const play = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (!playing.has(this)) { playing.add(this); this.addEventListener('pause', () => playing.delete(this), { once: true }); } return play.call(this); }; }
export function makeSong(voice, src = new URL('./scenes/heart-song.mp3?v=6395', import.meta.url).href) {
  let el = null, gain = null, on = false, solo = false, due = false, up = false, timer = 0, h = [1, 1, 0, 1]; const hush = () => line(...h, now()); window.__betaHush = hush; window.__betaSolo = () => solo;
  const bed = (to, len) => { h = [hush(), to, now(), len]; };
  const ramp = (to, len) => { const c = voice().ctx, t = c.currentTime, v = gain.gain.value; gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(v, t); gain.gain.linearRampToValueAtTime(to, t + len); };
  const make = () => {
    const c = voice()?.ctx; if (!c) return false; if (c.state !== 'running') c.resume?.()?.catch?.(() => { }); if (el) return true;
    el = Object.assign(new Audio(src), { loop: true, preload: 'auto' }); gain = c.createGain(); gain.gain.value = 0; c.createMediaElementSource(el).connect(gain).connect(c.destination); return true;
  };
  const others = all => { const bg = window.__music?.el; for (const e of [...playing]) if (e !== el && e.loop && !e.muted && (all || e !== bg)) e.pause(); };
  const rise = () => { if (!on || !due || up || el.paused) return; up = true; others(true); if (el.currentTime > .05) el.currentTime = 0; ramp(LOUD, RISE); };
  const go = () => { if (!on || document.hidden) return; el.play().then(() => on ? rise() : timer || el.pause()).catch(() => { }); };
  const down = s => { on = up = due = false; if (!el) return; ramp(0, s); clearTimeout(timer); timer = setTimeout(() => { timer = 0; if (!on) el.pause(); }, s * 1000 + 150); };
  // away from the app: silent. Back again, or the phone held the song back: on it goes, at the latest with the next tap
  document.addEventListener('visibilitychange', () => { if (on) document.hidden ? el.pause() : go(); }); addEventListener('pointerdown', () => { if (on && (el.paused || voice().ctx.state !== 'running')) { make(); go(); } }, true);
  return {
    get on() { return on; }, get el() { return el; }, get level() { return gain?.gain.value || 0; }, hush, playing,
    start() {
      try {
        voice().unlock(); if (!make()) return; const first = !solo; solo = on = true; up = due = false; clearTimeout(timer); gain.gain.cancelScheduledValues(0); gain.gain.value = 0;
        others(false); if (first) bed(0, SINK); timer = setTimeout(() => { timer = 0; others(true); due = true; rise(); }, first ? GONE * 1000 : 0); go();
      } catch (e) { console.warn('Song', e); }
    },
    fade(ms) { if (on) down(ms / 1000); },
    stop() { const rest = on ? 1400 : timer ? 700 : 0; if (on) down(1.2); if (solo) setTimeout(() => { if (on || !solo) return; solo = false; bed(1, BACK); try { voice().unlock(); } catch { } }, rest); },   // first silence, then the old song
  };
}
