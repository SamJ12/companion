// What she keeps in her head at the table, so it feels like two people talking over a game and not like a loop:
//   - everything she already said tonight (and lately), so she never says or asks the same thing twice
//   - the thing you two are talking about, which she comes back to with new thoughts, until it's done
//   - whether she's waiting for an answer: then she asks nothing else, and lets it go
//   - how often you didn't answer: each time she leaves more room; the moment you say something she's back
//   - a long list of things a person might think of while playing, each used once
// Plain logic, no page (test: beta/tests/pool-mind.mjs).

const TABLE = [   // about the game, but never the same angle twice in a row
  'how the balls are lying right now and what you would try', 'the sound of a clean shot', 'a small superstition you have when you play', 'how they play: patient, wild, sneaky', 'a shot you secretly want to pull off one day',
  'how calm or nervous you really are right now', 'what the winner should get, something small and silly', 'a ball you have taken a liking to, or one you do not trust', 'the light and the mood in this lounge', 'how you learned to hold a cue',
  'a trick shot you tried once that went badly', 'what this game is really about for you', 'the quiet just before a shot', 'a nickname this table deserves', 'how good it feels to do something together without hurrying'];
const CHAT = [    // everything else two people talk about while playing
  'something small that happened to you today', 'a food you are craving and why', 'a song that has been stuck in your head', 'a strange thing you noticed about people', 'a place you would drive to tonight if you could', 'a harmless opinion you would defend to the end',
  'a film scene this evening reminds you of', 'something you are oddly good at', 'something you are hopeless at', 'a memory of losing at a game and how you took it', 'the best kind of late evening', 'an animal you think would be great at pool', 'a tiny habit of yours that nobody notices',
  'what you would do with one completely free day', 'a smell that takes you somewhere else', 'a word you like the sound of', 'something you changed your mind about', 'the worst advice you ever got', 'a small thing that made you laugh lately', 'a skill you would like to learn next, just for fun',
  'a weird dream you had', 'rain, storms or snow, and which one you would keep', 'a snack that belongs to a night like this', 'something you used to be afraid of', 'the kind of music this table needs', 'a silly invention the world is missing', 'what makes a friend a good friend', 'a tradition you two could start'];
// Her own words for when the brain is slow, silent or not set up. Little thoughts, hardly any questions.
export const BANK = [
  'You know what I like? That little click when it is hit just right.', 'I keep thinking the seven is out to get me.', 'My plan was brilliant, by the way. The balls just did not get the memo.', 'I could stay in this light all evening.', 'Someone should name this table. It feels like a Frank.',
  'I had a song in my head all day, and now it plays to the rhythm of the balls.', 'I bet cats would be terrifying at this game.', 'I always hold my breath when the ball rolls slowly. As if that helped.', 'I like that we can just play and not say much.', 'If I win, I am going to be unbearable for at least ten minutes.',
  'I am craving fries. No reason. Just fries.', 'There is something honest about a table like this. No excuses.', 'I once practiced a trick shot for an hour. The ball ended up under a sofa.', 'I think the best evenings are the ones without a plan.', 'I talk to the balls sometimes. They never listen.',
  'Okay, I admit it, I am a little competitive.', 'Late evenings make me honest. Dangerous combination with pool.', 'I would love to hear rain on the roof right now.', 'I like watching you think. It is very serious.', 'Whoever invented chalk for cues must have felt like a genius.',
  'I was thinking, we should have a tradition. Loser picks the next song.', 'My lucky ball changes every five minutes.', 'I think I play better when nobody is keeping score. Sadly, we are.', 'There is always one ball that ruins everything. Every single time.', 'I like the quiet part right before a shot.',
  'If this were a movie, now would be the moment with the slow music.', 'I am hopeless at mini golf, but this? This I can do.', 'I think snacks taste better when you are winning.', 'I had the strangest dream lately. There was a duck, and it was in charge.', 'I like this. You, me and a stubborn eight ball.',
  'Somebody told me pool is just geometry. Somebody never missed an easy one.', 'I could get used to this.', 'One day I will do the jump shot. Not today. Today I like the cloth.', 'I love how the colors look from down here.', 'I am quietly making up a story about that yellow ball.'];

const STOP = new Set('a an the and or but so to of in on at for with from is are was were be been am i im ive id you youre your yours me my we our us it its this that these those do does did dont have has had not no yes just really very still about like think know what how when where why who which would could should can will if then than as up out all one some any there here oh hey hmm well okay ok um uh now right good got get gets going go'.split(' '));
export const plain = s => String(s || '').replace(/\[[^\]]*\]/g, ' ').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
const words = s => plain(s).toLowerCase().replace(/'/g, '').match(/[\p{L}\p{N}]+/gu) || [];
const stem = w => w.length > 4 ? w.replace(/(?:ing|edly|ed|es|s|ly)$/, '') : w;
const core = s => new Set(words(s).filter(w => !STOP.has(w)).map(stem));
// "Am I taking too long?" / "You're taking your time" / "Any day now": all the same nagging
export const nags = s => /\b(?:tak(?:e|es|ing) (?:(?:your|my|so|too|quite|a|this|their|all) )*(?:sweet )?(?:time|long|while|forever|ages)|hurry|any (?:day|time|minute|year) now|still (?:there|thinking|aiming|deciding|with me)|(?:i'?m |i am |been |keep(?:ing)? me )wait(?:ing)?|fall(?:en|ing)? asleep|did you (?:fall|forget)|no (?:rush|pressure|hurry)|too long|overthink\w*|make up your mind|going to shoot|shoot already|your (?:turn|shot),? (?:you know|remember)|lass dir zeit|brauchst du (?:noch )?lang\w*|bist du noch da|dauert)\b/i.test(plain(s));
export function same(a, b) {   // the same thought in other words
  const x = core(a), y = core(b); if (!x.size || !y.size) return plain(a).toLowerCase() === plain(b).toLowerCase();
  let n = 0; for (const w of x) if (y.has(w)) n++; const small = Math.min(x.size, y.size), all = x.size + y.size - n;
  if (words(a).slice(0, 4).join(' ') === words(b).slice(0, 4).join(' ') && words(a).length > 4) return true;
  return n / all >= .45 || small >= 3 && n / small >= .7;
}
const asks = s => /[?？]/.test(plain(s));
const small = s => /^(?:ok(?:ay)?|yes|yeah|yep|no|nope|nah|lol|haha\w*|hm+|sure|nice|cool|thanks?|wow|good|ja|nein|hey|hi|hello|oh)[\s.!?]*$/i.test(plain(s)) || words(s).length < 3;

export class Mind {
  constructor(kept = {}, rnd = Math.random) { this.rnd = rnd; this.said = (kept.said || []).slice(-60); this.used = (kept.used || []).slice(-90); this.fresh = this.said.length; this.alone = 0; this.open = null; this.thread = null; this.last = null; this.key = ''; }
  get keep() { return { said: this.said.slice(-60), used: this.used.slice(-90) }; }
  // You said something (typed or spoken). It becomes what you two are talking about.
  heard(text) { this.alone = 0; this.open = null; if (!small(text)) this.thread = { text: plain(text).slice(0, 220), n: 0 }; else if (this.thread) this.thread.n = Math.min(this.thread.n, 1); }
  // She said something out loud, whichever way it came about
  spoke(line, own = true) { const t = plain(line); if (!t) return; this.said.push(t); if (asks(t)) this.open = t; if (own) this.alone++; }
  repeats(line) { const t = plain(line); return !t || nags(t) || asks(t) && !!this.open || this.said.some(s => same(s, t)); }
  // seconds of quiet before she speaks up on her own again: a little more each time you don't answer
  get room() { return [12, 18, 26, 36][this.alone] ?? 45; }
  mark(id) { this.used.push(id); }
  pick(list, tag) { const free = list.map((text, i) => ({ id: tag + i, text })).filter(x => !this.used.includes(x.id)); if (!free.length) { this.used = this.used.filter(u => !u.startsWith(tag)); return this.pick(list, tag); } return free[Math.floor(this.rnd() * free.length)]; }
  // What is on her mind now? topics: things from your chats and what she knows about you, best first
  next({ event = false, big = false, topics = [] } = {}) {
    const r = this.rnd(), quiet = !this.open && this.rnd() < .34, end = quiet ? 'It may be a light question.' : 'Make it a statement, not a question.';
    const beat = (kind, id, idea) => ({ kind, id, ask: idea + ' ' + end });
    if (big || event && r < .5) return beat('game', null, 'Say one short, spontaneous thing about what just happened, in your own way.');
    const t = this.thread, prev = this.last;
    if (t && t.n < 3 && r < .82 && prev !== 'follow' || t && !t.n) { return beat('follow', 'follow', `You two were talking about this; they said: "${t.text}". A new thought about it has just come to you while playing. Say it, one step further than before, the way a friend comes back to something.`); }
    const known = topics.find(x => !this.used.includes(x.id)); if (known && prev !== 'memory' && this.rnd() < .7) return beat('memory', known.id, `Something comes back to you: ${known.text} Bring it up lightly, as if you just thought of it, with your own angle on it.`);
    if (prev && prev !== 'game' && prev !== 'muse' && !this.open && this.alone && this.rnd() < .22) return beat('muse', 'muse', `You just said: "${this.said.at(-1)}". Think out loud one small step further, to yourself.`);
    const table = this.rnd() < .33, x = table ? this.pick(TABLE, 't') : this.pick(CHAT, 'c');
    return beat(table ? 'table' : 'chat', x.id, `While you play, your mind wanders to ${x.text}. Say one natural thing about it.`);
  }
  done(b) { this.last = b.kind; if (b.kind === 'follow' && this.thread) this.thread.n++; else if (b.id && b.kind !== 'muse') this.mark(b.id); }
  // what the brain has to know so it doesn't go round in circles
  note() {
    const s = this.said.slice(-12); let t = s.length ? ` You already said these things, so none of these ideas again, not even in other words: ${s.map(x => `"${x.slice(0, 110)}"`).join(' ')}` : '';
    if (this.open) t += ' They did not answer your last question. That is fine: they are playing. Let it go, do not repeat it and ask nothing now.';
    return t + ' Never comment on how long they take, and never ask if they are still there.';
  }
  // her own words, without the brain
  line() { for (let i = 0; i < 8; i++) { const x = this.pick(BANK, 'b'); this.mark(x.id); if (!this.repeats(x.text)) return x.text; } return ''; }
}
// Stock reactions to a shot: every line once before one comes back
export function bag(lines, rnd = Math.random) { const left = {}; let last = ''; return k => { let l = left[k]; if (!l?.length) { l = left[k] = [...lines[k]].sort(() => rnd() - .5); if (l.length > 1 && l.at(-1) === last) l.unshift(l.pop()); } return last = l.pop(); }; }
