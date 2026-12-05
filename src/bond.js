// Bond: memory about the user + relationship stats. Everything stays on this device (localStorage).
// Each character has its own memory and relationship. Shibu keeps the original keys so nothing is lost.
const keys = ns => { const p = ns && ns !== 'shibu' ? `cmp_${ns}_` : 'cmp_'; return { mem: p + 'mem', rel: p + 'rel', hist: p + 'hist' }; };
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
const today = () => new Date().toISOString().slice(0, 10);

// 19 levels. Early levels come quick, then each step asks a bit more than the last (+20% per level,
// and that growth itself creeps up by 0.5% per level), so the top levels take real time together.
const curve = (g0, dg) => { const a = [0]; let step = 25; for (let i = 1; i < 19; i++) { a.push(a[i - 1] + Math.round(step)); step *= g0 + dg * (i - 1); } return a; };
const OLD_XP = curve(1.2, 0);
export const LEVEL_XP = curve(1.2, 0.005);
export const UNLOCKS = [
  [1, 'Chat, moods and dances'],
  [2, 'She gives you a nickname'],
  [4, 'She greets you with things she remembers'],
  [5, 'She blows you a kiss when you level up'],
  [7, 'She opens up: her own life, and secrets she never told anyone'],
  [9, 'Inside jokes: she brings up funny moments'],
  [12, 'Fully herself: the closest, most open version of her'],
];

export class Bond {
  constructor(ns = 'shibu') {
    this.K = keys(ns);
    this.mem = load(this.K.mem, []);           // [{t: timestamp, text}]
    this.rel = load(this.K.rel, null) || this.fresh();
    this.migrate();
    this.touchDay();
  }
  fresh() { return { curve: 2, celebrated: 1, xp: 0, trust: 50, affection: 30, fun: 40, streak: 0, lastDay: null, first: Date.now(), msgs: 0, nickname: '' }; }
  // the curve got steeper: move saved XP onto it so you keep your level and how far into it you were
  migrate() {
    const r = this.rel; if (r.curve === 2) return;
    let l = 0; OLD_XP.forEach((x, i) => { if (r.xp >= x) l = i; });
    const a = OLD_XP[l], b = OLD_XP[l + 1], A = LEVEL_XP[l], B = LEVEL_XP[l + 1];
    r.xp = b == null ? A + (r.xp - a) : Math.round(A + (r.xp - a) / (b - a) * (B - A));
    r.curve = 2; this.persist();
  }
  persist() { save(this.K.mem, this.mem); save(this.K.rel, this.rel); }

  touchDay() {
    const d = today(), r = this.rel;
    if (r.lastDay === d) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    r.streak = r.lastDay === y ? r.streak + 1 : 1;
    r.lastDay = d; this.persist();
  }
  // how close you are on the old 1-10 scale that her behavior is tuned to
  get stage() { return Math.max(1, Math.min(10, Math.round(1 + (this.level - 1) * 9 / 18))); }
  get level() { let l = 1; LEVEL_XP.forEach((x, i) => { if (this.rel.xp >= x) l = i + 1; }); return Math.min(l, LEVEL_XP.length); }
  get progress() {
    const l = this.level, a = LEVEL_XP[l - 1], b = LEVEL_XP[l] ?? a + 200;
    return { cur: this.rel.xp - a, need: b - a, frac: Math.min(1, (this.rel.xp - a) / (b - a)) };
  }
  // Apply a turn: +1 xp per message, plus feelings from the AI's hidden [bond:...] tag (or heuristics).
  apply(delta) {
    const r = this.rel, before = this.level;
    const newDay = r.lastXpDay !== today(); r.lastXpDay = today();
    r.msgs++; this.touchDay();
    const clamp = v => Math.max(0, Math.min(100, v));
    r.trust = clamp(r.trust + (delta.trust || 0) * 2);
    r.affection = clamp(r.affection + (delta.affection || 0) * 2);
    r.fun = clamp(r.fun + (delta.fun || 0) * 2);
    const warm = (delta.trust || 0) + (delta.affection || 0) + (delta.fun || 0);
    // +1 per real message (not one-word replies), +1 if it really touched her, +3 for the first chat of a new day.
    const real = (delta.words || 0) >= 3 ? 1 : 0;
    r.xp = Math.max(0, r.xp + real + (warm >= 3 ? 1 : 0) + (newDay ? 3 : 0));
    this.persist();
    return this.level > before ? this.level : 0;
  }
  remember(facts) {
    for (const f of facts) {
      const t = String(f).trim().slice(0, 140);
      if (t && !this.mem.some(m => m.text.toLowerCase() === t.toLowerCase())) this.mem.push({ t: Date.now(), text: t });
    }
    if (this.mem.length > 60) this.mem = this.mem.slice(-60);
    this.persist();
  }
  forget(i) { this.mem.splice(i, 1); this.persist(); }
  resetAll() { this.mem = []; this.rel = this.fresh(); this.touchDay(); this.persist(); save(this.K.hist, []); }

  history() { return load(this.K.hist, []); }
  saveHistory(h) { save(this.K.hist, h.slice(-30)); }

  // Text added to the AI's instructions every turn.
  prompt() {
    const r = this.rel, l = this.stage;
    const closeness = l <= 1 ? 'You just met; be friendly but still getting to know them.'
      : l <= 3 ? 'You know each other a bit now; be warmer and more familiar.'
      : l <= 5 ? 'You are close friends; be open, playful and personal.'
      : 'You are very close; be fully yourself, caring and open.';
    const lines = [`Relationship: closeness ${l}/10. ${closeness} Trust ${r.trust}/100, affection ${r.affection}/100, fun ${r.fun}/100. Talked ${r.msgs} times, ${r.streak}-day streak.`];
    if (r.trust < 30) lines.push('They were rude to you lately; be a little guarded until they are kind again.');
    if (l >= 4) lines.push('Share your own thoughts, opinions and little stories about your day sometimes, not only questions.');
    if (l >= 5) lines.push('You have inside jokes now: playfully bring up funny moments from your past chats.');
    if (l >= 2 && r.nickname) lines.push(`You call them "${r.nickname}" sometimes.`);
    if (l >= 2 && !r.nickname) lines.push('Come up with a cute nickname for them and use it; announce it once with [nick:NAME].');
    if (this.mem.length) lines.push('What you remember about them (bring things up naturally, do not list them):\n- ' + this.mem.slice(-25).map(m => m.text).join('\n- '));
    lines.push('At the very end of every reply add one hidden tag rating their LAST message, each from -2 to 2: trust (kind, honest), affection (warm, sweet), fun (made you laugh, played along), flirt (flirted with you), support (cared about you, comforted you), banter (teasing, scheming, daring). Example: [bond:trust=1,affection=0,fun=2,flirt=0,support=0,banter=1]');
    return lines.join('\n');
  }
}

// Parse hidden tags out of a reply.
export function extractBond(text) {
  const out = { delta: null, nick: null };
  text = text.replace(/\[bond:([^\]]*)\]/gi, (_, s) => {
    const d = {}; s.split(',').forEach(p => { const [k, v] = p.split('=').map(x => x.trim()); if (k && !isNaN(+v)) d[k.toLowerCase()] = Math.max(-2, Math.min(2, +v)); });
    out.delta = d; return '';
  });
  text = text.replace(/\[nick:([^\]]{1,24})\]/gi, (_, n) => { out.nick = n.trim(); return ''; });
  out.text = text;
  return out;
}

// Fallback feelings when no AI tag is present (demo brain).
export function guessBond(userText) {
  const t = userText.toLowerCase();
  if (/stupid|dumb|hate you|shut up|idiot|ugly/.test(t)) return { trust: -2, affection: -1 };
  if (/cute|pretty|beautiful|gorgeous|sexy|kiss|date/.test(t)) return { affection: 2, trust: 1, flirt: 2 };
  if (/love|thank|sweet|adorable/.test(t)) return { affection: 2, trust: 1 };
  if (/dare|bet|prank|plan|heist/.test(t)) return { fun: 1, banter: 2 };
  if (/haha|lol|joke|funny|lmao/.test(t)) return { fun: 2 };
  if (/sad|tired|lonely|bad day/.test(t)) return { trust: 1 };
  if (/how are you|you okay|proud of you|here for you/.test(t)) return { trust: 1, support: 2 };
  return { fun: 0 };
}

// Simple fact catcher for the demo brain (real AIs extract memories themselves).
export function guessFacts(userText) {
  const f = [], t = userText.trim();
  let m;
  if ((m = t.match(/\bmy name is ([a-z][\w-]{1,20})/i))) f.push(`Their name is ${m[1]}`);
  if ((m = t.match(/\bi (?:really )?(?:like|love|enjoy) ([^.!?]{2,40})/i))) f.push(`They like ${m[1]}`);
  if ((m = t.match(/\bi(?:'m| am) from ([^.!?]{2,30})/i))) f.push(`They are from ${m[1]}`);
  if ((m = t.match(/\bi work (?:as|at|in) ([^.!?]{2,40})/i))) f.push(`They work ${m[0].slice(7)}`);
  return f;
}
