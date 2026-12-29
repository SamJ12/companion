// V6.42.0 Her Lines: what the character says in Heartbeat. Sam writes the lines himself, for each stage, in the tab Speech of the card (heart-moves.js).
// No AI is asked: a line is recorded once in the character's own voice (voice.prerecord, kept on this phone), so in the scene it starts at once.
// They come in random order, and none comes again before all of its stage have been said. Voices the app can't keep are spoken as they always are.
export const MOST = 60, LONG = 240;
export const clean = l => (Array.isArray(l) ? l : []).filter(x => typeof x === 'string').map(x => x.replace(/\s+/g, ' ').trim().slice(0, LONG)).filter(Boolean).slice(0, MOST);
// the next line: out of those not said yet. said: a Set, emptied when all were; last: never twice in a row
export function draw(list, said, last, random = Math.random) { if (!list.length) return null; let left = list.filter(x => !said.has(x)); if (!left.length) { said.clear(); left = list.filter(x => x !== last); if (!left.length) left = list; } const x = left[Math.floor(random() * left.length)]; said.add(x); return x; }
const FIRST = [1.2, 2.4], GAP = [3.5, 7];   // seconds: after a stage begins, and between two lines
export function makeSpeech(voice) {
  let lists = [], ready = new Set(), said = new Set(), last = null, at = -1, wait = 0, busy = false, run = 0, job = 0; const rnd = ([a, b]) => a + Math.random() * (b - a);
  const keeps = () => !!voice()?.canKeep?.() && !!voice().prerecord, key = x => voice().clipKey(x);
  // recorded one after the other, before they are needed
  async function record(l) { const me = ++job; if (!keeps()) return; for (const x of new Set(l)) { if (me !== job || !keeps()) return; const k = key(x); if (ready.has(k)) continue; try { if (await voice().prerecord(x)) ready.add(k); } catch (e) { console.warn('Line', e); } } }
  async function say(x) { const v = voice(); if (!v || !x) return; const me = ++run; busy = true; last = x; try { if (keeps() && !ready.has(key(x)) && await v.prerecord(x)) ready.add(key(x)); if (me !== run) return; await Promise.race([v.speak(x), new Promise(r => setTimeout(r, 25e3))]); } finally { if (me === run) { busy = false; wait = rnd(GAP); } } }
  return {
    set(l) { lists = l; record(l.flat()); }, put(l) { lists = l; }, say, get busy() { return busy; },
    any(i) { return draw(lists[i] || [], said, last); },
    step(dt, i) { if (i !== at) { at = i; said.clear(); wait = busy ? wait : rnd(FIRST); } if (busy || !lists[i]?.length || (wait -= dt) > 0) return; const l = keeps() ? lists[i].filter(x => ready.has(key(x))) : lists[i], x = draw(l, said, last); if (x) say(x).catch(e => console.warn('Line', e)); else wait = 1; },
    stop() { run++; job++; at = -1; if (busy) { busy = false; try { voice()?.stop(); } catch { } } },
  };
}
