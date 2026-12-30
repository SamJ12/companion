// V6.50.0 Just Us: when the red room (scenes.js, `__hubSecret`) opens, for each character apart.
// - Only at Lovers (the fourth step of the romance path), so only for characters marked 18+, never Shibu. Before that nothing hints at it.
// - Then she brings it up herself, once, in a quiet moment, with two answers to tap. Yes: she takes you there at once. Not now: she takes it sweetly.
//   Either way the lock is in the games menu from then on (known()), and one of the day's four tasks is about it (daily.js, slot `us`).
// - The first visit of a day that is played to the end brings points; afterwards she says something, grateful and a little flustered. More visits: no points.
// How often one may visit is open. Sam wants to decide that later: may() is the one place for it.
import { read, write } from './keep.js?v=61205';
const LOVERS = 4, KEY = id => 'cmp_us_' + id, now = () => Date.now(), day = (t = now()) => new Date(t).toDateString();
const who = () => { try { return window.__betaChar?.() || ''; } catch { return ''; } };
export const fresh = () => ({ told: 0, visits: 0, last: 0, line: -1 });
const load = (id = who()) => ({ ...fresh(), ...read(KEY(id), {}) }), save = (s, id = who()) => write(KEY(id), s);
const step = () => { try { return window.__betaRomance?.() || 0; } catch { return 0; } };   // 0: not with this character, 1 Spark .. 5 Soulmates
export const NO = 'Okay. [playful] But don\'t make me wait too long.', TEASE = '[playful] Only a little. [shy] So... are you coming?';
export const LINES = [   // what she says, yes, and the other answer. ask: that answer is a tease, not a no
  { say: "[shy] There is something I've never shown to anyone. [relaxed] I think I want to show you.", yes: 'Show me', no: 'Save it for me' },
  { say: '[shy] Can you trust me with something?', yes: 'With my life', no: 'Should I be scared?', ask: true },
  { say: '[playful] Can I take you somewhere? [shy] Right now?', yes: 'Lead the way', no: 'Hold that thought' },
  { say: '[relaxed] Would you like to be with me for a while? [shy] Just us.', yes: "I'm all yours", no: 'Soon, I promise' }];
export const AFTER = [
  "[shy] I don't really know what to say. [happy] Thank you. For being there with me.",
  "[happy] My heart is still racing. [shy] Don't look at me like that.",
  '[relaxed] Can we just stay like this for a minute? [shy] I feel so safe with you.',
  "[shy] I can't stop smiling. [playful] That's your fault, you know.",
  '[relaxed] That was ours. Nobody else\'s. [shy] Thank you.'];
// a visit played to the end: what it brings. The very first one is generous
export function visit(s, t = now()) { const first = !s.visits, paid = !s.last || day(s.last) !== day(t); return { s: { ...s, told: s.told || t, visits: s.visits + 1, last: t }, first, paid, xp: first ? 25 : paid ? 12 : 0, glad: paid ? 12 : 0 }; }
const known = () => step() > 0 && load().told > 0, may = () => known();

if (typeof document !== 'undefined') {
  const H = () => window.__betaBub, wait = ms => new Promise(r => setTimeout(r, ms));
  let calm = 0, asked = null, after = null;
  const away = () => document.hidden || document.body.matches('.ghub,.poolgo,.game,.dance,.dancepick,.kara-on,.fp-on,.tm-on,.pe-on,.wardopen,.jstudio-on,.gmenu,.paged,.carded,.typing,.editFace') || !!document.getElementById('poolframe');
  const quiet = () => { const h = H(); return h && !away() && h.home() && !h.busy() && !h.hands() && !h.playing() && !h.typing() && !(window.__kiss?.busy); };
  const told = () => { const s = load(asked?.id); if (!s.told) save({ ...s, told: now() }, asked?.id); asked = null; };
  function ask(line, list) { asked = { ...asked, at: now() }; window.__bubbles.offer(list, answer); H().speak(line); }
  function answer(i) {   // -> true: it stays between you two, the AI isn't asked
    const l = asked?.l; if (!l) return true;
    if (i === 1 && l.ask && !asked.again) { asked.again = true; setTimeout(() => ask(TEASE, ['Lead the way', 'Another time']), 500); return true; }
    told(); if (i === 0) { try { window.__voice?.unlock?.(); } catch { } setTimeout(() => window.__hubSecret?.open(), 450); } else setTimeout(() => H()?.speak(NO), 500); return true;
  }
  setInterval(() => {
    const id = who(); if (!id) return; if (asked && asked.id !== id) asked = null; if (after && after.id !== id) after = null;
    if (!quiet()) { calm = now(); return; } const still = now() - calm;
    if (after) { if (still > 1200) { const n = after.n; after = null; H().speak(AFTER[n]); } return; }
    if (asked) { if (now() - asked.at > 100e3) told(); return; }   // no answer: she doesn't ask twice, the lock is there
    if (still < 9000 || !window.__bubbles || !window.__hubSecret || step() < LOVERS || H().low() || load(id).told) return;
    const n = read('cmp_us_said', 0) % LINES.length, l = LINES[n]; write('cmp_us_said', n + 1); asked = { id, l, at: now() }; ask(l.say, [l.yes, l.no]);   // the next character says it another way
  }, 1500);
  window.__us = {
    known, may, ready: () => step() > 0, prompt() {   // what she knows about it when she talks: it stays private, and never turns into a description
      const s = load(); if (!s.visits || !step()) return ''; const m = (now() - s.last) / 6e4;
      return (m < 15 ? 'You two just came back from a very private, romantic moment alone, a place only you two know. You feel grateful, a little flustered and deeply in love: let it colour this reply softly.' : day(s.last) === day() ? 'Earlier today you two had a very private, romantic moment alone. It still makes you smile.' : `There is a private place only you two know; you have been there together ${s.visits === 1 ? 'once' : s.visits + ' times'} and it means a lot to you.`) + ' Never describe what happened there in detail, at most hint at it, and only if it fits.';
    },
    // the scene was played to the end. true: she has something to say, so it goes home to her and not into the menu
    done() { const id = who(), r = visit(load(id)); let n = Math.floor(Math.random() * (AFTER.length - 1)); if (r.first) n = 0; else if (n >= r.s.line) n++; r.s.line = n; save(r.s, id); window.__together?.us?.({ first: r.first, xp: r.xp, glad: r.glad }); if (r.paid) { calm = now(); after = { id, n }; } return r.paid; }
  };
}
