// Paths: how you play with her decides where the relationship goes. Three tracks fill from the way you talk
// (Friendship, Partner in crime, Romance for adult characters). Points alone never open the next tier: when you
// are ready, a key Moment becomes possible and SHE makes it happen in conversation (or doesn't, if it doesn't fit).
// Spamming one thing stops working (daily caps, repetition fades), being rude costs you, her mood matters.
// Everything is stored inside the bond's relationship data, per character, on this phone.

export const TIER_PTS = [0, 14, 38, 75, 125, 190];   // points needed to make tier 2..5 possible

export const PATHS = {
  friend: {
    name: 'Friendship', tiers: ['Acquaintance', 'Buddy', 'Close', 'Best friend', 'Ride or die'],
    moments: [null,
      { id: 'inside_joke', name: 'First inside joke', hint: 'Make her laugh, often', cue: 'make up a little inside joke with them, based on something funny from your chats, and say it is "your thing" now' },
      { id: 'first_secret', name: 'First secret', hint: 'Be someone she can trust', cue: 'trust them with a real secret about yourself that you have never told anyone' },
      { id: 'got_your_back', name: 'Got your back', hint: 'Be there when she needs it', cue: 'tell them, in your own words, that they can always count on you, that you have their back no matter what' },
      { id: 'ride_or_die', name: 'Ride or die', hint: 'Stick around through everything', cue: 'tell them they are one of the most important people in your life, your ride or die' }],
    unlocks: ['', 'She gets a nickname for you', 'She tells you about her own life', 'She sends you a selfie', 'She remembers your important days'],
  },
  crew: {
    name: 'Partner in crime', tiers: ['Stranger', 'Accomplice', 'Partner', 'Wingman', 'Legend'],
    moments: [null,
      { id: 'first_scheme', name: 'First scheme', hint: 'Banter, plot, play along', cue: 'propose a small, playful scheme or plan the two of you could pull off together (a prank, a bet, a challenge) and get them in on it' },
      { id: 'first_dare', name: 'First dare', hint: 'Take her up on things', cue: 'dare them to do something fun and harmless, and make a big deal of it if they accept' },
      { id: 'got_away', name: 'Got away with it', hint: 'Keep the adventures going', cue: 'celebrate something you two "got away with" or pulled off together, like partners after a heist' },
      { id: 'legend', name: 'Legends', hint: 'Be the best team', cue: 'declare that the two of you are a legendary team; nobody else even comes close' }],
    unlocks: ['', 'She gives you dares and bets', 'She plans little schemes with you', 'She sends you a selfie', 'She brags about your team'],
  },
  romance: {
    name: 'Romance', adult: true, tiers: ['Spark', 'Crush', 'Dating', 'Lovers', 'Soulmates'],
    moments: [null,
      { id: 'noticed', name: 'She noticed you', hint: 'A little charm goes a long way', cue: 'let it slip, a little flustered, that you have started to notice them in a different way' },
      { id: 'first_date', name: 'First date', hint: 'Ask her out, at the right time', cue: 'if they ask you out, say yes; if they have not, hint that you would say yes. Then plan a first date night together' },
      { id: 'first_kiss', name: 'First kiss', hint: 'Make the moment right', cue: 'make the first move: lean in and kiss them, described in your own words, then react to it' },
      { id: 'together', name: 'Together', hint: 'Only the closest get here', cue: 'tell them you are completely theirs and want to be together; this is your most intimate moment yet' }],
    unlocks: ['', 'She flirts back', 'Date nights', 'She sends you a selfie', 'Your most intimate moments'],
  },
};
const DAY_CAP = 14;          // points per path per day
const today = () => new Date().toISOString().slice(0, 10);

export class Paths {
  constructor(bond) { this.bond = bond; }
  get s() {
    const r = this.bond.rel;
    if (!r.paths) r.paths = { pts: { friend: 0, crew: 0, romance: 0 }, tier: { friend: 1, crew: 1, romance: 1 }, day: '', got: { friend: 0, crew: 0, romance: 0 }, last: [], moments: [], quest: null, fails: {} };
    return r.paths;
  }
  open(adult) { return Object.keys(PATHS).filter(k => !PATHS[k].adult || adult); }
  ready(k) { const s = this.s, t = s.tier[k]; return t < 5 && s.pts[k] >= TIER_PTS[t] ? PATHS[k].moments[t] : null; }

  // One message from the user, scored by the AI (-2..2 each): fun, flirt, support, trust, affection.
  apply(d, ctx = {}) {
    const s = this.s; if (s.day !== today()) { s.day = today(); s.got = { friend: 0, crew: 0, romance: 0 }; }
    const pos = v => Math.max(0, v || 0);
    const raw = {
      friend: pos(d.support) * 1.5 + pos(d.trust) + pos(d.fun) * 0.5,
      crew: pos(d.fun) * 1.5 + pos(d.banter) * 1.5,
      romance: ctx.adult ? pos(d.flirt) * 1.5 + pos(d.affection) * 0.5 : 0,
    };
    // her mood: a rough day makes comfort count double and flirting count half
    if (ctx.lowMood) { raw.friend *= 2; raw.romance *= 0.5; }
    // repetition fades: the same kind of message over and over earns less
    const top = Object.keys(raw).sort((a, b) => raw[b] - raw[a])[0];
    if (raw[top] > 0) { s.last = [...s.last, top].slice(-6); const same = s.last.filter(x => x === top).length; if (same >= 5) raw[top] *= 0.4; else if (same >= 4) raw[top] *= 0.7; }
    // rudeness costs, mostly on the closest tracks
    const rude = (d.trust || 0) < 0 || (d.affection || 0) < -1;
    if (rude) { s.pts.romance = Math.max(0, s.pts.romance - 4); s.pts.friend = Math.max(0, s.pts.friend - 3); s.pts.crew = Math.max(0, s.pts.crew - 1); }
    for (const k of Object.keys(raw)) {
      const add = Math.min(raw[k], DAY_CAP - s.got[k]); if (add <= 0) continue;
      s.got[k] += add; s.pts[k] = Math.round((s.pts[k] + add) * 10) / 10;
    }
    // never more than the next gate allows: you can't skip a Moment by grinding
    for (const k of Object.keys(s.pts)) { const t = s.tier[k]; if (t < 5) s.pts[k] = Math.min(s.pts[k], TIER_PTS[t] + 20); }
    if (ctx.questDone && s.quest && !s.quest.done) { s.quest.done = true; s.pts[s.quest.path] += 6; }
    this.bond.persist();
  }

  // Hidden tags she uses: [moment:ID] when she made a key moment happen, [quest:done] when they finished her challenge.
  parse(text, ctx = {}) {
    const ev = { moments: [], questDone: false };
    text = text.replace(/\[moment:([a-z_]+)\]/gi, (_, id) => {
      const s = this.s;
      for (const k of this.open(ctx.adult)) {
        const m = this.ready(k);
        if (m && m.id === id.toLowerCase()) { s.tier[k]++; const mo = { id: m.id, path: k, name: m.name, t: Date.now(), tier: s.tier[k] }; s.moments.push(mo); ev.moments.push(mo); }
      }
      return '';
    });
    text = text.replace(/\[quest:done\]/gi, () => { ev.questDone = true; return ''; });
    if (ev.moments.length) this.bond.persist();
    ev.text = text; return ev;
  }

  // A small challenge from her, a new one each day you talk (from level 2).
  quest(level, adult) {
    const s = this.s; if (level < 2) return null;
    if (s.quest && s.quest.day === today()) return s.quest;
    const pool = [
      ['friend', 'Tell her something about yourself you rarely tell anyone'], ['friend', 'Tell her about the best part of your day'],
      ['crew', 'Make her laugh three times'], ['crew', 'Beat her at a riddle or a word game'], ['crew', 'Come up with a plan for a fun prank together'],
      ...(adult ? [['romance', 'Give her a compliment she has never heard before'], ['romance', 'Plan your perfect night in with her']] : []),
    ];
    const lead = this.open(adult).sort((a, b) => s.pts[b] - s.pts[a])[0];
    const opts = pool.filter(p => p[0] === lead || Math.random() < 0.3);
    const [path, text] = opts[Math.floor(Math.random() * opts.length)] || pool[0];
    s.quest = { day: today(), path, text, done: false }; this.bond.persist(); return s.quest;
  }

  // Added to her instructions every turn.
  prompt(ctx = {}) {
    const s = this.s, lines = [], open = this.open(ctx.adult);
    const where = open.map(k => `${PATHS[k].name}: ${PATHS[k].tiers[s.tier[k] - 1]}`).join(', ');
    lines.push(`Where you two stand: ${where}. Let that shape how you act (never mention tiers or points).`);
    // if several moments are possible, the one on the path they lean into most comes first
    const lean = k => s.last.filter(x => x === k).length + s.pts[k] / 100;
    const readyNow = open.filter(k => this.ready(k)).sort((a, b) => lean(b) - lean(a)).map(k => this.ready(k));
    if (readyNow.length) {
      const m = readyNow[0];
      lines.push(`A moment is ready to happen when it fits naturally (not forced, maybe not this message): ${m.cue}. When you actually do it, add [moment:${m.id}] at the end.`);
    }
    if (ctx.adult && s.tier.romance < 2) lines.push('Romantically you are not there yet: if they flirt, enjoy it but do not fall for them instantly; make them earn it.');
    const q = this.quest(ctx.level || 1, ctx.adult);
    if (q && !q.done) lines.push(`Today you challenged them: "${q.text.replace(/\bher\b/g, 'you')}". Bring it up playfully once if they have not tried yet. When they really complete it, celebrate and add [quest:done].`);
    return lines.join('\n');
  }
}
