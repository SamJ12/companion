// Talking at the table. Inside the app she keeps her own brain, voice and memory; here we decide when she says something and
// what about: the shot that just happened, the conversation you two were having, or whatever crosses her mind (mind.js). She
// never repeats herself, never asks again when you don't answer, and never talks over you.
import { Mind, plain } from './mind.js';
export class Talk {
  constructor(host, on, kept, keep) { this.h = host; this.on = on; this.mind = new Mind(kept); this.keep = keep; this.at = -60; this.ai = -60; this.busy = false; this.n = 0; this.t = 0; this.voice = true; this.mail = []; this.talking = this.reading = false; }
  get app() { return this.h?.app?.() || null; }
  get smart() { const b = this.app?.brain?.(); return !!b && b !== 'demo'; }
  get quiet() { return this.t - this.at; }              // seconds since anyone spoke
  touch() { this.at = this.t; }
  tick(dt) { this.t += dt; }
  // a fixed line, in her voice
  async say(text, mood) { this.touch(); if (!this.app || !this.voice) return false; if (this.busy || this.reading || this.ending || this.h.mic()) return false; this.busy = this.talking = true; try { await this.app.say(`[${mood === 'angry' || mood === 'sad' || mood === 'surprised' ? mood : 'happy'}] ${text}`); } catch (e) { console.warn('talk', e); } finally { this.busy = this.talking = false; this.touch(); } return true; }
  // You write to her: the normal conversation, she answers out loud. If she's in the middle of a line she finishes it first,
  // then she comes to yours (several in a row are read together).
  async send(text) {
    text = text.trim(); if (!text || !this.app) return; this.mail.push(text); if (this.reading) return; this.reading = true;
    try {
      if (!this.talking && !this.app.busy()) this.n++;     // she was only thinking of something to say: your message goes first
      while (this.mail.length) {
        for (let i = 0; i < 150 && (this.talking || this.app.busy()); i++) await new Promise(r => setTimeout(r, 120));
        const all = this.mail.splice(0).join('\n'); this.touch(); this.busy = true; this.talking = true;
        try { await this.app.send(all); } catch (e) { console.warn('talk', e); } finally { this.busy = this.talking = false; this.touch(); }
      }
    } finally { this.reading = false; }
  }
  // What was said since we last looked, by typing, by voice or in the app: it all counts as one conversation
  sync() {
    const h = this.app?.heard?.(); if (!h) return; const k = h.n + '|' + h.text;
    if (this.seen === undefined) { this.seen = k; this.hers = h.her; if (h.text && h.fresh) this.mind.heard(h.text); if (h.her) this.mind.spoke(h.her, false); return; }   // she arrives with what you two were just talking about
    if (k !== this.seen) { this.seen = k; this.mind.heard(h.text); }
    if (h.her !== this.hers) { this.hers = h.her; if (!this.mind.said.slice(-3).includes(plain(h.her))) this.mind.spoke(h.her, false); }
  }
  // would she say something of her own right now? (decided at once, so a stock line can step in when not)
  wants({ big = false, calm = false } = {}) {
    if (!this.app || !this.voice || this.busy || this.reading || this.ending || this.h.mic() || this.app.busy()) return false;
    this.sync(); const room = this.mind.room;
    if (calm) return this.quiet > room && this.t - this.ai > room;
    return this.smart && this.quiet > (big ? 3 : 6) && this.t - this.ai > (big ? 8 : Math.max(13, room * .8)) && Math.random() < (big ? .9 : .6);
  }
  /* Something happened, or it has been quiet and she has a thought. Ask wants() first. */
  async remark(what, { big = false, calm = false } = {}) {
    this.ai = this.t; this.busy = true; const id = ++this.n, m = this.mind; let line = '', beat = null;
    const gone = () => id !== this.n || this.h.mic() || !this.on();
    try {
      for (let i = 0; i < 2 && this.smart && !line; i++) {   // if it turns out to be something she already said, one more try with another idea
        beat = m.next({ event: !calm, big, topics: this.app.topics?.() || [] }); let raw = '';
        try { raw = await this.app.think(`(At the pool table. ${what} ${beat.ask}${m.note()} One sentence, at most 18 words, one emotion tag, no other tags. This note is not something they said.)`); } catch (e) { console.warn('remark', e); }
        if (gone()) return false; line = trim(raw); if (line && m.repeats(line)) { if (beat.kind !== 'game') m.done(beat); line = ''; }
      }
      if (!line) { if (!calm) return false; beat = null; line = m.line(); if (!line) return false; line = '[relaxed] ' + line; }
      if (beat) m.done(beat); m.spoke(line); this.keep?.(m.keep);
      this.h.remember(line); this.talking = true; try { await this.app.say(line); } finally { this.talking = false; } return true;
    } catch (e) { console.warn('remark', e); return false; } finally { if (id === this.n) this.busy = false; this.touch(); }
  }
  /* The match is over: here she always says something. Her words are thought up while she straightens up; ready() says when she may
     speak. Without her own brain, or when that takes too long, she uses the line that was made from the match (plan). */
  async finale(what, plan, mood, ready, still, first) {
    this.n++; const nap = ms => new Promise(r => setTimeout(r, ms)); if (!this.app || !this.voice) return false; this.ending = true;   // no stock lines or remarks from now on
    try {
      let line = null, over = false; const own = this.smart ? this.app.think(`(At the pool table. ${what}${this.mind.note()} Two short sentences out loud, at most 30 words together, one emotion tag, no other tags. Mention something that really happened in this match, never list numbers. Do not ask for a rematch. This note is not something they said.)`).then(r => { line = trim(r); }, e => console.warn('finale', e)).finally(() => { over = true; }) : (over = true);
      for (let i = 0; i < 120 && still() && (!ready() || this.talking || this.app.busy?.() && over); i++) await nap(100);
      if (first && still()) { this.mind.spoke(first, false); this.h.remember(first); this.busy = this.talking = true; this.touch(); try { await this.app.say(first); } catch (e) { console.warn('finale', e); } finally { this.busy = this.talking = false; this.touch(); } await nap(350); }   // first the thanks, then what she thinks of the match
      for (let i = 0; i < 45 && still() && !over; i++) await nap(100);
      for (let i = 0; i < 80 && still() && this.h.mic(); i++) await nap(100);
      while (still() && this.talking) await nap(100);           // you wrote something: that is answered first
      if (!still()) return false; if (!line || this.mind.said.some(s => s === plain(line))) line = `[${mood}] ${plan}`; this.mind.spoke(line, false); this.keep?.(this.mind.keep); this.h.remember(line);
      this.busy = this.talking = true; this.touch(); try { await this.app.say(line); } catch (e) { console.warn('finale', e); } finally { this.busy = this.talking = false; this.touch(); } return true;
    } finally { this.ending = false; }
  }
}
// her tag and at most two short sentences, whatever the model felt like writing
function trim(raw) { const t = String(raw || '').replace(/\[(?!\w+\])[^\]]*\]/g, '').replace(/\[(dance|gesture|scene|talk|told)\w*\]/gi, '').replace(/\s+/g, ' ').trim(), parts = t.match(/(\[\w+\]\s*)?[^.!?…\[]+[.!?…]*/g) || []; let out = ''; for (const p of parts.slice(0, 2)) { if (out && (out + p).length > 150) break; out += (out ? ' ' : '') + p.trim(); } return out.replace(/\[\w+\]/g, '').trim() ? out : ''; }
