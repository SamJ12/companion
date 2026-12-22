// Talking at the table. Inside the app she keeps her own brain, voice and memory; here we decide when she says something and
// what about: the shot that just happened, the conversation you two were having, or a mutter to herself. Never a stream of
// remarks: she leaves room, and never talks over you.
export class Talk {
  constructor(host, on) { this.h = host; this.on = on; this.at = -60; this.ai = -60; this.busy = false; this.n = 0; this.kinds = []; this.t = 0; this.voice = true; this.mail = []; this.talking = this.reading = false; }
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
  // would she say something of her own right now? (decided at once, so a stock line can step in when not)
  wants({ big = false, calm = false } = {}) {
    if (!this.smart || !this.voice || this.busy || this.reading || this.ending || this.h.mic() || this.app.busy()) return false;
    return this.quiet > (big ? 3 : 6) && this.t - this.ai > (big ? 8 : 13) && Math.random() < (big ? .9 : calm ? .85 : .65);
  }
  /* Something happened (or it has been quiet). Ask wants() first. */
  async remark(what, { big = false, calm = false } = {}) {
    // take turns between the game, your conversation, and thinking out loud
    const last = this.kinds.at(-1), kind = big ? 'game' : calm ? (last === 'thread' && Math.random() < .5 ? 'tease' : 'thread') : last === 'game' ? (Math.random() < .6 ? 'thread' : 'mutter') : Math.random() < .55 ? 'game' : Math.random() < .6 ? 'thread' : 'mutter';
    this.kinds.push(kind); if (this.kinds.length > 6) this.kinds.shift(); this.ai = this.t; this.busy = true; const id = ++this.n;
    const ask = { game: 'Say one short, spontaneous thing about that, in your own way.', mutter: 'Mutter one short thing to yourself while you study the table.', tease: 'Tease them a little while they take their time.', thread: 'Pick up something from your conversation before, or something you know about them: carry that on with one natural sentence or question. Do not talk about the game this time.' }[kind];
    try {
      const raw = await this.app.think(`(At the pool table. ${what} ${ask} One sentence, at most 16 words, one emotion tag, no other tags. This note is not something they said.)`);
      if (id !== this.n || this.h.mic() || !this.on()) return false; const line = trim(raw); if (!line) return false;
      this.h.remember(line); this.talking = true; try { await this.app.say(line); } finally { this.talking = false; } return true;
    } catch (e) { console.warn('remark', e); return false; } finally { if (id === this.n) this.busy = false; this.touch(); }
  }
  /* The match is over: here she always says something. Her words are thought up while she straightens up; ready() says when she may
     speak. Without her own brain, or when that takes too long, she uses the line that was made from the match (plan). */
  async finale(what, plan, mood, ready, still) {
    this.n++; const nap = ms => new Promise(r => setTimeout(r, ms)); if (!this.app || !this.voice) return false; this.ending = true;   // no stock lines or remarks from now on
    try {
      let line = null, over = false; const own = this.smart ? this.app.think(`(At the pool table. ${what} Two short sentences out loud, at most 30 words together, one emotion tag, no other tags. Mention something that really happened in this match, never list numbers. Do not ask for a rematch. This note is not something they said.)`).then(r => { line = trim(r); }, e => console.warn('finale', e)).finally(() => { over = true; }) : (over = true);
      for (let i = 0; i < 120 && still() && (!ready() || this.talking || this.app.busy?.() && over); i++) await nap(100);
      for (let i = 0; i < 45 && still() && !over; i++) await nap(100);
      for (let i = 0; i < 80 && still() && this.h.mic(); i++) await nap(100);
      while (still() && this.talking) await nap(100);           // you wrote something: that is answered first
      if (!still()) return false; line ||= `[${mood}] ${plan}`; this.h.remember(line);
      this.busy = this.talking = true; this.touch(); try { await this.app.say(line); } catch (e) { console.warn('finale', e); } finally { this.busy = this.talking = false; this.touch(); } return true;
    } finally { this.ending = false; }
  }
}
// her tag and at most two short sentences, whatever the model felt like writing
function trim(raw) { const t = String(raw || '').replace(/\[(?!\w+\])[^\]]*\]/g, '').replace(/\[(dance|gesture|scene|talk|told)\w*\]/gi, '').replace(/\s+/g, ' ').trim(), parts = t.match(/(\[\w+\]\s*)?[^.!?…\[]+[.!?…]*/g) || []; let out = ''; for (const p of parts.slice(0, 2)) { if (out && (out + p).length > 150) break; out += (out ? ' ' : '') + p.trim(); } return out.replace(/\[\w+\]/g, '').trim() ? out : ''; }
