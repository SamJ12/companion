// V6.39.5 Closer: the song of the scene Heartbeat, made by Sam. It takes over from the background music and gives it back.
//   prime()  inside the tap that starts a scene: an iPhone only lets a sound begin later if it was touched in a tap
//   start()  from the beginning, every time: the background music sinks away while the song rises
//   fade(ms) the song sinks away (the eyes close)       stop() the same, quickly, and the background music rises again
// The background music belongs to base.js. start.js multiplies its volume by window.__betaHush() (1 = as always, 0 = silent); it is never stopped, so it
// goes on where it is. It only sinks once the song really plays: a slow or missing connection leaves the old music on instead of silence.
// One <audio> streams the file. Never decode it: six minutes would take 130 MB. Loudness is a ramp of the sound clock, so nothing here runs per picture.
export const LOUD = .45, RISE = 3, SINK = 3, BACK = 3;
const now = () => performance.now() / 1000, clamp = v => Math.min(1, Math.max(0, v));
export const line = (from, to, t0, len, t) => from + (to - from) * clamp((t - t0) / len);
export function makeSong(voice, src = new URL('./scenes/heart-song.mp3?v=6395', import.meta.url).href) {
  let el = null, gain = null, on = false, up = false, timer = 0, h = [1, 1, 0, 1]; const hush = () => line(...h, now()); window.__betaHush = hush;
  const bed = (to, len) => { h = [hush(), to, now(), len]; };
  const ramp = (to, len) => { const c = voice().ctx, t = c.currentTime, v = gain.gain.value; gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(v, t); gain.gain.linearRampToValueAtTime(to, t + len); };
  const make = () => {
    const c = voice()?.ctx; if (!c) return false; if (c.state !== 'running') c.resume?.()?.catch?.(() => { }); if (el) return true;
    el = Object.assign(new Audio(src), { loop: true, preload: 'auto' }); gain = c.createGain(); gain.gain.value = 0; c.createMediaElementSource(el).connect(gain).connect(c.destination); return true;
  };
  const go = () => { if (!on || document.hidden) return; el.play().then(() => { if (!on) { if (!timer) el.pause(); return; } if (!up) { up = true; ramp(LOUD, RISE); bed(0, SINK); } }).catch(() => { }); };
  const down = s => { on = up = false; if (!el) return; ramp(0, s); clearTimeout(timer); timer = setTimeout(() => { timer = 0; if (!on) el.pause(); }, s * 1000 + 150); };
  // away from the app: silent. Back again, or the phone held the song back: on it goes, at the latest with the next tap
  document.addEventListener('visibilitychange', () => { if (on) document.hidden ? el.pause() : go(); }); addEventListener('pointerdown', () => { if (on && (el.paused || voice().ctx.state !== 'running')) { make(); go(); } }, true);
  return {
    get on() { return on; }, get el() { return el; }, get level() { return gain?.gain.value || 0; }, hush,
    prime() { try { voice().unlock(); if (make() && !on && el.paused) el.play().then(() => { if (!on && !timer) el.pause(); }).catch(() => { }); } catch (e) { console.warn('Song', e); } },
    start() { try { if (!make()) return; clearTimeout(timer); timer = 0; on = true; up = false; gain.gain.cancelScheduledValues(0); gain.gain.value = 0; if (el.currentTime > .05) el.currentTime = 0; go(); } catch (e) { console.warn('Song', e); } },
    fade(ms) { if (on) down(ms / 1000); },
    stop() { if (on) down(1.2); if (h[1] !== 1) bed(1, BACK); },
  };
}
