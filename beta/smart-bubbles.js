// V6.10.7 Smart Bubbles: one place that decides which bubbles appear, and when. Before, five separate pieces did (a batch right
// after launch, another after 20 s, answers only if the AI happened to add some), so they felt disconnected.
//
//   She asks something     answers that fit the question. Her own [choices] first, then what the question itself allows
//                          (yes/no, this or that, how are you...). At launch they wait: she speaks first, you get a moment.
//   She invites you        "Up for a game of pool?" -> yes starts the game on the spot, "maybe later" is a real answer.
//                          Saying or typing yes works too.
//   You go quiet           nothing for a minute and a half. Then a few ways to carry on, or she suggests a game herself.
//                          At most twice, until you say something again.
// They never cover a game, a menu, your typing or her voice, they leave by themselves, they don't repeat themselves, and
// they learn a little: kinds you tap come up more, kinds you ignore come up less.
// start.js hands over what this needs from the engine as window.__betaBub. Everything above "The director" is plain logic
// without a page (tests: beta/tests/smart-bubbles.mjs).

import { read, write } from './keep.js?v=61205';
// V6.13.28 Karaoke: she names songs she can really sing. One bubble per song, and a tap goes straight to that duet.
export const GAMES = {
  cards: { hit: /\bmind ?cards\b|\bcard game\b|\bplay (?:some |a round of )?cards\b|\bround of cards\b|\bguess (?:my|the|a) (?:secret )?card\b|\bkarten(?:spiel)?\b/i },
  dance: { hit: /\bdance ?floor\b|\bdance[- ]?off\b|\bdance (?:with|together|battle)\b|\b(?:rhythm|dance) game\b|\btanzfl[aä]che\b|\btanz(?:en|t|t du)? (?:mit mir|zusammen)\b/i },
  pool: { hit: /\b(?:8|eight)[- ]?ball\b|\bbilliards?\b|\bbillard\b|\bpool (?:night|game|table|match)\b|\b(?:game|round|match|bit) of pool\b|\b(?:play|shoot|playing|some) pool\b|\brack (?:'em|’em|them|em)\b/i },
  karaoke: { hit: /\bkaraoke\b|\b(?:a|another|one more|next|quick|little) duet\b|\bduett\b|\bsing(?:ing)?\b.{0,60}\b(?:with me|together|with you)\b|\bsing(?:en|st du)?\b.{0,60}\b(?:mit mir|zusammen)\b/i }
};
const T = {   // en, de, es, fr, it, pt. Other languages use the AI's own [choices]
  cards: ['Deal me in', 'Ich bin dabei', 'Reparte', 'Distribue', 'Dai le carte', 'Dá as cartas'],
  dance: ["Let's dance", 'Lass uns tanzen', 'A bailar', 'On danse', 'Balliamo', 'Vamos dançar'],
  pool: ["Rack 'em up", 'Bau auf', 'Coloca las bolas', 'Place les billes', 'Prepara il tavolo', 'Arruma as bolas'],
  karaoke: ["Let's sing", 'Lass uns singen', 'A cantar', 'On chante', 'Cantiamo', 'Vamos cantar'],
  sing: ['Sing {}', '{} singen', 'Cantar {}', 'Chanter {}', 'Cantare {}', 'Cantar {}'],
  other: ['Another song', 'Ein anderes Lied', 'Otra canción', 'Une autre chanson', "Un'altra canzone", 'Outra música'],
  Pkaraoke: ['Sing with me', 'Sing mit mir', 'Canta conmigo', 'Chante avec moi', 'Canta con me', 'Canta comigo'],
  Psong: ['Sing {} with me', 'Sing {} mit mir', 'Canta {} conmigo', 'Chante {} avec moi', 'Canta {} con me', 'Canta {} comigo'],
  Pcards: ['Play Mind Cards with me', 'Spiel Mind Cards mit mir', 'Juguemos a Mind Cards', 'On joue à Mind Cards', 'Giochiamo a Mind Cards', 'Vamos jogar Mind Cards'],
  Pdance: ['Hit the Dance Floor', 'Ab auf den Dance Floor', 'Vamos al Dance Floor', 'On va au Dance Floor', 'Andiamo al Dance Floor', 'Vamos ao Dance Floor'],
  Ppool: ['Play pool with me', 'Spiel Billard mit mir', 'Juguemos al billar', 'On joue au billard', 'Giochiamo a biliardo', 'Vamos jogar sinuca'],
  again: ['One more', 'Noch eine Runde', 'Otra más', 'Encore une', "Un'altra", 'Mais uma'],
  later: ['Maybe later', 'Vielleicht später', 'Quizás luego', 'Peut-être plus tard', 'Magari dopo', 'Talvez depois'],
  how: ['How does it work?', 'Wie geht das?', '¿Cómo funciona?', 'Comment ça marche ?', 'Come funziona?', 'Como funciona?'],
  talk: ["Let's just talk", 'Lass uns reden', 'Mejor hablemos', 'Parlons plutôt', 'Parliamo e basta', 'Vamos só conversar']
};
const LANGS = [/^en/i, /^(de|ger)/i, /^(es|spa)/i, /^(fr)/i, /^(it)/i, /^(pt|por|bra)/i];
export const langIndex = l => LANGS.findIndex(r => r.test(String(l || 'English').trim()));
export const say = (key, li) => T[key][li < 0 ? 0 : li];
export const short = (n, max = 26) => n.length > max ? n.slice(0, max - 1).trim() + '…' : n;
const fill = (key, li, n) => say(key, li).replace('{}', () => n);
export const clean = t => String(t || '').replace(/\[[^\]]*\]/g, ' ').replace(/[’‘]/g, "'").replace(/[“”"]/g, '').replace(/\s+/g, ' ').trim();
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

// The question she left you with: the last sentence, or the one before a short tag like "Hmm?" or "Just curious."
export function question(text) {
  const s = clean(text).match(/[^.!?…]+[.!?…]*/g)?.map(x => x.trim()).filter(Boolean) || [];
  for (let i = s.length - 1; i >= 0 && i >= s.length - 2; i--) if (/\?/.test(s[i])) {
    if (i === s.length - 1 && s[i].split(' ').length <= 2 && i > 0 && /\?/.test(s[i - 1])) return s[i - 1];   // "Coffee or tea? Hmm?"
    if (i < s.length - 1 && s[i + 1].split(' ').length > 7) return '';   // she moved on after asking
    return s[i];
  }
  return '';
}

// Is she inviting you to a game right now? -> 'cards' | 'dance' | 'pool' | 'any' | null
export function invitation(text, last = null) {
  const t = clean(text); if (!t) return null; const q = question(t), tail = q || (t.match(/[^.!?…]+[.!?…]*/g) || []).slice(-2).join(' ');
  if (/\b(?:did|do) you (?:like|enjoy|remember|know|often|usually|ever)\b|\bhave you (?:ever|played)\b|\bhow (?:was|did|do you like)\b|\bswimming pool\b|\bwe (?:played|danced)\b/i.test(tail)) return null;
  if (/\b(?:want|like|need) me to sing\b|\b(?:should|shall|can|may) i sing\b|\bdo you sing\b|\bwe sang\b|\bi(?:'ll| will) sing (?:for|to) you\b/i.test(tail)) return null;   // singing for you, or about it: no duet
  if (/\bme (?:to )?dance\b|\bi(?:'ll| will|'m going to)? dance\b/i.test(tail) && !GAMES.dance.hit.test(tail)) return null;   // she'd dance for you: that's no game
  const asks = !!q || /\b(?:let's|let us|come on|join me|play with me|i challenge you|i dare you|wanna|want to|lass uns|komm)\b/i.test(tail); if (!asks) return null;
  for (const id in GAMES) if (GAMES[id].hit.test(tail)) return id;
  if (q) {   // "Up for some fun? Mind Cards is calling." or "Pool. You in?"
    if (/\b(?:you in|are you in|you up for it|deal|shall we|ready|wanna try|want to try|interested|care to|game)\s*\?$/i.test(q)) for (const id in GAMES) if (GAMES[id].hit.test(t)) return id;
    if (last && /\b(?:one more|again|another (?:round|one|go|game|song)|rematch|revanche|noch (?:eine?|mal))\b/i.test(q)) return last;
    if (/\b(?:play|spielen)\b.{0,24}\b(?:something|a game|game|with me|together|etwas|was|mit mir)\b|\bgame (?:night|time)\b/i.test(q) && !/\b(?:guitar|piano|music|song|instrument|sports?|football|soccer)\b/i.test(q)) return 'any';
  }
  return null;
}

// "Something silly or something real?" -> ['Something silly', 'Something real']
export function eitherOr(q) {
  let s = q.replace(/\?+$/, '').trim(); if (!/ or /i.test(s) || / or (?:not|what|so|something|anything|are you|do you|is it|was it|should|am i|did you|would you|will you|have you|whatever|maybe)\b/i.test(s.replace(/\bor (something|anything) (?=\w+)/i, 'or $1_'))) return null;
  s = s.split(/[,:;] (?=[^,:;]* or )/).pop().trim();   // the part after "If we had an hour anywhere,"
  s = s.replace(/^(?:so|okay|ok|well|hmm+|quick question|be honest|tell me|now)[, ]+/i, '')
    .replace(/^(?:are|were) you (?:more )?(?:of )?(?:an? |the |in the mood for |feeling |into |team )?/i, '').replace(/^(?:would|do|did|will|should|shall|could|can) (?:you|we|i|it) (?:rather|prefer|like|want|say|choose|pick|go for|have|be)?\s*(?:to )?/i, '')
    .replace(/^(?:is|was) (?:it|that|this) (?:an? |the )?/i, '').replace(/^(?:what'?s|what is|which is) (?:better|worse|your (?:pick|favou?rite))[, ]*/i, '').replace(/^(?:you )?(?:want|prefer|rather|feel like|more of an?|in the mood for) (?:to )?/i, '');
  const m = s.split(/ or /i); if (m.length !== 2) return null;
  let [a, b] = m.map(x => x.trim().replace(/^(?:an?|the) (?=\w+(?: \w+)?$)/i, '').replace(/ (?:person|today|tonight|right now|then|instead)$/i, '').replace(/[.,]$/, '')); a = a.split(', ').pop();
  if (!a || !b || a.toLowerCase() === b.toLowerCase() || [a, b].some(x => x.split(' ').length > 5 || x.length > 28)) return null;
  return [cap(a), cap(b)];
}

// Answers for a plain question. calm: a serious moment, so nothing jokey. [] = better let you answer yourself.
export function answers(text, { romance = false, calm = false } = {}) {
  const q = question(text); if (!q) return [];
  const Q = q.toLowerCase().replace(/^(?:so|okay|ok|well|hmm+|hey|wait|and|but|now|oh|um+|uh+|anyway|honestly|seriously|also|be honest|tell me|quick question)[,.… -]+/i, '').trim(), is = r => r.test(Q), pick = (...sets) => sets[hash(Q) % sets.length];
  const pair = eitherOr(q); if (pair) return [...pair, pick('You pick', 'Both, honestly', 'Which one are you?')];
  // how you are
  if (is(/\b(?:are you|you) (?:okay|ok|alright|all right|feeling (?:okay|better|good|well|alright))\b/)) return ["I'm good", 'Could be better', 'Not really'];
  if (is(/\b(?:did you|have you|you) (?:sleep|slept)\b|\bhow (?:did|was) .{0,6}(?:you )?sleep\b/)) return calm ? ['I slept fine', 'Not much'] : ['Like a baby', 'Not much', "Don't ask"];
  if (is(/\b(?:did you|have you|you) (?:eat|eaten|had (?:lunch|dinner|breakfast|anything))\b/)) return ['Yeah, I did', 'Not yet', "What's on your menu?"];
  if (is(/\bhow(?:'s| is| was|'d| did) (?:your|the) (?:day|morning|evening|night|week|weekend)|\bhow did (?:it|your day) go\b/)) return ['Pretty good', 'Long one', 'Better now'];
  if (is(/\bhow (?:are|have) you\b|\bhow(?:'s| is) it going\b|\bhow you (?:doing|feeling|holding)\b|\bwie geht/)) return ['Doing well', 'A bit tired', 'Better now'];
  if (is(/\bwhat (?:are|have) you (?:up to|doing|been)\b|\bwhat'?re you (?:up to|doing)\b/)) return ['Just relaxing', 'Keeping busy', 'Talking to you'];
  if (is(/\bwhat(?:'s| is| has been) (?:on your mind|wrong|bothering|going on|up)\b/)) return romance && !calm ? ['Nothing much', 'A lot, actually', 'You, honestly'] : ['Nothing much', 'A lot, actually', 'Ask me something'];
  if (is(/\bwhat was that\b/)) return ['Sorry!', "Couldn't resist"];
  // she offers something
  if (is(/\b(?:want|wanna|like|care)\b.{0,12}\b(?:hear|know|listen)\b|\bcan i (?:tell|ask|say|share|be honest|confess)\b|\bguess (?:what|who|why)\b|\bshould i tell\b/)) return ['Go on, tell me', 'Is it good?', 'Later'];
  if (is(/\b(?:want|like|need) me to\b|\b(?:should|shall|can|may) i\b/)) return ['Yes please', 'Surprise me', 'Not now'];
  if (is(/^(?:do you )?(?:want to|wanna|would you like to|you want to|care to)\b|\b(?:up for|feel like|fancy|in the mood for|shall we|should we|how about|what about|ready (?:to|for)|you in)\b|^(?:wollen wir|lust auf|hast du lust)/)) return ["Sure, let's do it", 'Tell me more', 'Not right now'];
  if (is(/\b(?:right|huh|eh|no|yeah|okay|deal|agree)\?$|\bback me up\b|\bam i (?:wrong|right|crazy)\b|\b(?:don't|do) you (?:think|agree)\b|\bisn't (?:it|that)\b/)) return calm ? ['You are right', 'Not sure'] : ['Totally', 'No way', 'Convince me'];
  if (is(/^(?:have you|did you|you) ever\b|\bhave you (?:ever|been|seen|tried|heard|watched|played|read)\b/)) return ['Yeah, actually', 'Never', 'Have you?'];
  if (is(/\bmiss(?:ed)? me\b/)) return ['Of course', 'Maybe a little', 'Did you miss me?'];
  if (is(/\bwhat do you (?:think|say)\b|\bthoughts\b/)) return ['I like it', 'Not sure yet', 'You decide'];
  if (is(/^(?:which|what) (?:song|movie|film|game|music|one|colou?r|show|dance|place)\b|\bwhat should (?:we|i)\b/)) return ['You pick', 'Surprise me', "What's yours?"];
  if (is(/\bwhat made you (?:smile|laugh)\b/)) return ['You just did', 'Give me a second', 'You go first'];
  if (is(/^(?:do|does|did|are|is|was|were|have|has|had|can|could|will|would|should|isn't|aren't|don't|doesn't|didn't|won't|wouldn't|you)\b/)) return ['Yeah', 'Not really', 'Why do you ask?'];
  if (is(/^(?:what|who|where|when|why|how|which)\b/) && Q.split(' ').length >= 3) return calm ? ['Let me think', 'You go first'] : pick(['Let me think', 'You go first', 'Ask me something easier'], ['Good question', 'You tell me first', 'Next question']);
  return [];
}

export const yes = t => /^(?:(?:oh |ok(?:ay)?,? |hell |well,? )?(?:yes+|yeah+|yep|yup|sure(?: thing)?|ok(?:ay)?|let'?s (?:go|do it|play|dance)|of course|definitely|absolutely|i'?m in|why not|deal|bring it(?: on)?|gladly|with pleasure|ja|klar|gerne|los geht'?s|s[ií]|claro|vamos|oui|d'accord|bien s[uû]r|certo|va bene|sim|bora)\b[\s,!.]*(?:please|let'?s (?:go|do it|play)|why not|bitte|sure|i'?d love to|sounds (?:good|fun)|gerne)?[\s,!.]*)$/i.test(clean(t));
export const no = t => /^(?:no|nope|nah|not (?:now|today|really|right now)|maybe later|later|nein|jetzt nicht|vielleicht später)\b/i.test(clean(t));

// Which bubbles her line calls for. Order: a game, her app question, her own choices, the question itself.
// song / songs: for karaoke, the one she named and the ones worth suggesting, [{ uid, name }]
export function reply({ line, invite, last, asked, choices, li = 0, can = {}, romance, calm, song = null, songs = [] }) {
  const game = invite || invitation(line, last), open = Object.keys(GAMES).filter(g => can[g]);
  if (game === 'any' && open.length) return { kind: 'game', game, list: [...open.map(g => ({ t: g === 'cards' ? 'Mind Cards' : g === 'dance' ? 'Dance Floor' : g === 'karaoke' ? 'Karaoke' : li === 1 ? 'Billard' : 'Pool', act: 'bb:' + g })), { t: say('talk', li), act: 'bb:no' }] };
  if (game === 'karaoke' && can.karaoke) {
    const l = song ? [song] : songs.slice(0, 3), one = s => ({ t: fill('sing', li, short(s.name)), say: li > 0 ? fill('sing', li, s.name) : `Let's sing ${s.name}`, act: 'bb:karaoke/' + s.uid });
    return { kind: 'game', game, song, songs: l, list: [...l.map(one), { t: say(l.length ? 'other' : 'karaoke', li), act: 'bb:karaoke' }, { t: say('later', li), act: 'bb:no' }] };
  }
  if (can[game]) {
    const again = last === game && /\b(?:one more|again|another|rematch|revanche|noch)\b/i.test(clean(line));
    return { kind: 'game', game, list: [{ t: say(again ? 'again' : game, li), act: 'bb:' + game }, { t: say('later', li), act: 'bb:no' }, ...(again ? [] : [{ t: say('how', li) }])] };
  }
  const own = asked?.length ? asked : choices?.length ? choices : null;
  if (own) return { kind: 'answer', list: own.slice(0, 4).map(t => ({ t })) };
  if (li !== 0) return null;   // the question rules below read English; elsewhere the AI's own choices do the job
  const a = answers(line, { romance, calm }); return a.length ? { kind: 'answer', list: a.map(t => ({ t })) } : null;
}

// Ways to carry on when you've gone quiet: what the conversation suggests first, then the classic ones that fit the
// moment, never two of a kind, nothing you saw lately, and at most one game.
export function starters({ moves = [], pool = [], need = null, fit = () => 0, seen = [], liked = {}, tired = false, game = null, song = null, li = 0, n = 4, rnd = Math.random }) {
  const w = k => { const s = liked[k]; return s ? (s[0] + 1) / (s[1] + 2) * 2 : 1; };
  const stale = new Set(seen), out = [], kinds = new Set();
  const add = m => { const key = m.t.toLowerCase(); if (kinds.has(m.k) || out.some(o => o.t.toLowerCase() === key)) return false; kinds.add(m.k); out.push(m); return true; };
  for (const m of moves) if (out.length < (game ? 3 : n) && !stale.has(m.t)) add({ ...m });
  const rest = pool.filter(m => !(tired && /dance|push-up/i.test(m.t)) && !(need !== 'share' && /so happy/i.test(m.t)))
    .map(m => ({ m, s: w(m.k) + (need && fit(need, m.k) === 2 ? 1.2 : 0) - (stale.has(m.t) ? 3 : 0) + rnd() * 0.9 })).sort((a, b) => b.s - a.s);
  for (const { m } of rest) { if (out.length >= n - (game ? 1 : 0)) break; add(m); }
  if (game) out.splice(Math.min(1 + Math.floor(rnd() * 2), out.length), 0, { k: 'game', ic: 'star', t: song ? fill('Psong', li, short(song.name)) : say('P' + game, li), act: 'bb:' + game + (song ? '/' + song.uid : '') });
  return out;
}

const INVITES = {
  cards: ['[playful] Hey, want to play a round of Mind Cards with me?', "[curious] I bet you can't guess my card. [playful] Up for a round of Mind Cards?", '[happy] We could play something. [playful] Fancy some Mind Cards?'],
  dance: ["[playful] There's a song stuck in my head. [happy] Want to hit the Dance Floor with me?", '[excited] I feel like moving. [playful] Dance Floor, you and me?'],
  karaoke: ['[playful] I have {} stuck in my head. Want to sing it with me?', '[happy] You know what I feel like? [playful] Singing {} together with you. Are you in?', '[excited] Karaoke, you and me? [playful] I was thinking of {}.'],
  pool: ['[playful] I kind of feel like a game of pool. You in?', "[amused] I've been practicing, just so you know. [playful] Want to play some pool?", '[relaxed] How about a game of pool?']
};

const LEARNED = ['[excited] Guess what, I learned a new song! I can sing {} now. [playful] Want to sing it with me?', '[happy] I have been practising. I finally know {}! [playful] Will you sing it together with me?'];

// ---------- The director (needs the page)
if (typeof document !== 'undefined') {
  const now = () => Date.now(), H = () => window.__betaBub, el = () => document.getElementById('chips');
  const LAUNCH_WAIT = 7000, ANSWER_STAY = 75e3, IDEA_STAY = 45e3, NO_REST = 3 * 36e5, PLAYED_REST = 25 * 6e4, HER_INVITE_REST = 45 * 6e4;
  const mem = (() => { let s = {}; try { s = read('cmp_beta_bubbles', {}); } catch { } return { seen: [], liked: {}, no: {}, played: {}, invited: 0, told: [], ...s }; })();
  const keep = () => { write('cmp_beta_bubbles', mem); };
  const raw = m => typeof m?.content === 'string' ? m.content : m?.content?.text || '';
  const away = () => document.hidden || document.body.matches('.ghub,.poolgo,.game,.dance,.dancepick,.tm-on,.pe-on,.wardopen,.jstudio-on,.gmenu,.paged,.carded,.typing,.editFace') || !!document.getElementById('poolframe');
  const can = g => { return g === 'cards' ? !!window.__game?.start : g === 'dance' ? !!window.__dance?.start : g === 'karaoke' ? !!window.__betaKaraoke?.songs().length : !!window.__pool?.open; };
  const cans = () => Object.fromEntries(Object.keys(GAMES).map(g => [g, can(g)]));
  let who = null, key = '', lineAt = 0, calmAt = 0, talkAt = now(), touchAt = 0, spoke = false, tagged = null, set = null, shown = null, ideas = 0, wait = 0, lastGame = null, starting = false, said = -1;
  const pause = () => { wait = ideas ? 240e3 + Math.random() * 60e3 : 80e3 + Math.random() * 30e3; }; pause();
  const K = () => window.__betaKaraoke, ideasFor = () => K()?.suggest(3) || [];
  // a song she has just learned: told once, by her hello or by herself in a quiet moment
  const knows = uid => { const k = who + '/' + uid; if (mem.told.includes(k)) return; mem.told = [k, ...mem.told].slice(0, 40); keep(); };
  const news = () => { const s = K()?.news(); return s && !mem.told.includes(who + '/' + s.uid) ? s : null; };
  const lastOf = g => mem.played[g] || 0;
  const recent = () => { const g = Object.keys(GAMES).sort((a, b) => lastOf(b) - lastOf(a))[0]; return now() - lastOf(g) < 15 * 6e4 ? g : null; };
  // a game worth bringing up now: the one you haven't played for longest, not right after a "later" or a round
  const nextGame = () => { const h = H(); return Object.keys(GAMES).filter(g => can(g) && !(g === 'dance' && h.tired()) && now() - (mem.no[g + '!'] || 0) > NO_REST && now() - lastOf(g) > PLAYED_REST).sort((a, b) => lastOf(a) - lastOf(b) || Math.random() - .5)[0] || null; };

  function show(list, kind) {
    const h = H(), e = el(); if (!e || !h) return false;
    h.show(list.map(m => ({ ic: '', ...m, say: m.say || m.t })), null, kind !== 'idea');
    if (!e.classList.contains('on')) return false;
    e.querySelectorAll('.chip').forEach(c => { if (/^bb:(?!no)/.test(c.dataset.act || '') && kind === 'game') { c.classList.add('bbgo'); c.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'); } });
    shown = { kind, at: now(), list };
    if (kind === 'idea') { for (const m of list) { (mem.liked[m.k] ||= [0, 0])[1]++; mem.seen = [m.t, ...mem.seen.filter(x => x !== m.t)].slice(0, 28); } keep(); }
    return true;
  }
  function leave() {   // float off softly
    const e = el(); shown = null; if (!e?.classList.contains('on')) return;
    e.classList.add('leaving'); setTimeout(() => { e.classList.remove('leaving'); H()?.hide(); }, 450);
  }
  function told(text) { const t = H()?.history(); if (!t) return; t.push({ role: 'user', content: text }); try { window.__betaSaveHistory?.(); } catch { } }
  function start(g, text, uid) {   // yes: what you said joins the conversation, and the game opens
    if (starting) return; starting = true; mem.played[g] = now(); delete mem.no[g + '!']; keep(); if (text) told(text);
    set = null; tagged = null; spoke = true; talkAt = now(); ideas = 0; pause();
    try { window.__voice?.unlock?.(); window.__av?.activity?.(); } catch { }
    setTimeout(() => { H()?.hide(); shown = null; starting = false; if (away() && !document.body.matches('.typing')) return; try { g === 'cards' ? window.__game.start() : g === 'dance' ? window.__dance.start() : g === 'karaoke' ? K().open(uid) : window.__pool.open(); } catch (e) { console.warn('bubble game', e); } }, 420);
  }
  function tick() {
    const h = H(), e = el(); if (!h || !e) return; const t = now();
    if (h.id() !== who) { who = h.id(); key = ''; set = null; shown = null; tagged = null; spoke = false; ideas = 0; talkAt = t; said = -1; pause(); }
    if (away() || !h.home() || h.hands() || h.playing() || h.typing()) { calmAt = t; talkAt = Math.max(talkAt, t - 30e3); if (shown && !e.classList.contains('on')) shown = null; return; }
    if (h.busy()) { calmAt = t; talkAt = t; return; }
    const rows = h.history(), last = rows.at(-1), id = rows.length + '|' + raw(last).slice(0, 80);
    if (id !== key) {   // something new was said
      const mine = rows.reduce((n, m) => n + (m.role === 'user'), 0); if (said >= 0 && mine > said) { spoke = true; ideas = 0; pause(); } said = mine;   // her answer can come faster than one tick
      key = id; lineAt = t; set = null; if (shown && last?.role === 'assistant' && shown.kind === 'idea') leave();
      if (last?.role === 'user') { spoke = true; ideas = 0; talkAt = t; pause(); return; }
      if (last?.role === 'assistant') {
        const line = raw(last), li = langIndex(h.lang()), c = cans();
        const song = K()?.songs().length ? tagged?.song || K().find(line) : null;
        if (tagged?.list) set = { kind: 'answer', list: tagged.list.map((x, i) => ({ t: x, act: 'bb:offer/' + i })), offer: tagged.on };   // V6.50.0: her own question with its own answers (her-secret.js)
        else set = reply({ line, invite: tagged?.g, song, songs: ideasFor(), last: recent(), asked: h.asked(), choices: h.choices(), li, can: c, romance: h.romance(), calm: /\b(?:sorry|worried|hurt|sad|scared|lonely|rough|hard (?:day|time)|died|passed away|crying)\b/i.test(clean(line)) });
        tagged = null; if (set?.song) knows(set.song.uid); if (set) { set.at = t; set.key = id; }
      }
    }
    if (last?.role !== 'assistant' && rows.length) return;
    const on = e.classList.contains('on'); if (!on && shown) shown = null;
    // answers: a beat after her line; at launch you first get a moment with her
    if (set && !on && !set.done && t - calmAt > (spoke ? 500 : LAUNCH_WAIT)) { if (t - set.at > ANSWER_STAY) set = null; else if (show(set.list, set.kind)) { set.shownAt ||= t; return; } }
    if (shown && t - shown.at > (shown.kind === 'idea' ? IDEA_STAY : ANSWER_STAY)) { if (set) set.done = true; leave(); talkAt = Math.max(talkAt, t - 25e3); return; }
    // she has learned a song: she can hardly wait to tell you
    if (!on && !set && t - talkAt > 25e3 && t - touchAt > 3000 && langIndex(h.lang()) === 0 && !h.low()) { const s = news(); if (s) { knows(s.uid); invite('karaoke', LEARNED, s); return; } }
    // quiet: ways to carry on
    if (!on && ideas < 2 && t - talkAt > wait && t - touchAt > 3000) idea();
  }
  function invite(g, lines, song) {
    mem.invited = now(); talkAt = now(); pause(); keep(); tagged = { g, song }; H().speak(lines[Math.floor(Math.random() * lines.length)].replace('{}', () => song?.name || ''));
  }
  async function idea() {
    const h = H(), li = langIndex(h.lang()), first = ideas === 0, g = nextGame(); ideas++; talkAt = now(); pause();
    if (first && g && li === 0 && h.level() >= 1 && !h.low() && now() - mem.invited > HER_INVITE_REST && Math.random() < .4) {   // she brings it up herself
      invite(g, INVITES[g], g === 'karaoke' ? ideasFor()[0] : null); return;
    }
    let moves = (h.moves() || []).map(m => ({ k: m.k, t: m.t, ic: ICON[m.k] }));
    if (li !== 0 && !moves.length && !h.demo()) { try { moves = ((await h.suggest()) || []).map(m => ({ k: m.k, t: m.t, ic: ICON[m.k] })); } catch { } if (h.busy() || away() || h.typing()) return; }
    const play = g && li >= 0 && Math.random() < .75 ? g : null, list = starters({ moves, pool: li === 0 ? h.pool() : [], need: h.need(), fit: h.fit, seen: mem.seen, liked: mem.liked, tired: h.tired(), game: play, song: play === 'karaoke' ? ideasFor()[0] : null, li });
    if (list.length >= 2) show(list, 'idea');
  }
  const ICON = { play: 'star', comfort: 'cloud', chill: 'moon', talk: 'chat', curious: 'bulb', share: 'sun', flirt: 'heart' };

  // games you start any other way count as played too
  new MutationObserver(() => { const g = document.body.matches('.poolgo') ? 'pool' : document.body.matches('.kara-on') ? 'karaoke' : document.body.matches('.dance') ? 'dance' : document.body.matches('.game') ? 'cards' : null; if (g && g !== lastGame) { mem.played[g] = now(); keep(); } lastGame = g; }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  addEventListener('pointerdown', () => { touchAt = now(); }, { passive: true, capture: true });
  document.head.insertAdjacentHTML('beforeend', `<style>#chips .chip.bbgo{background:#fff;color:#111;border-color:#fff;font-weight:600}#chips .chip.bbgo svg{fill:#111}[data-tone=light] #chips .chip.bbgo{background:#111;color:#fff;border-color:#111}[data-tone=light] #chips .chip.bbgo svg{fill:#fff}</style>`);
  setInterval(tick, 400);
  window.__bubbles = {
    // her raw reply: takes out the hidden [invite:game] and remembers it for the line she's about to say
    // [invite:karaoke: a song] also names the song
    read(text) { const m = String(text || '').match(/\[invite:\s*(cards|dance|pool|karaoke)\s*(?:[:=|,]\s*([^\]]*))?\]/i), g = m?.[1].toLowerCase(); tagged = g ? { g, song: g === 'karaoke' && m[2] ? K()?.find(m[2], 'note') || null : null } : null; return m ? text.replace(/\s*\[invite:[^\]]*\]/gi, '') : text; },
    // what you say or type: a plain yes to a game invitation starts it
    said(text) { if (set?.offer && now() - set.at < 3 * 6e4) { const on = set.offer, i = yes(text) || set.list[0].t.toLowerCase() === text.trim().toLowerCase() ? 0 : no(text) || set.list[1].t.toLowerCase() === text.trim().toLowerCase() ? 1 : -1; if (i < 0) return false; set.done = true; delete set.offer; told(text); return on(i); }
      const g = set?.kind === 'game' ? set.game : null; if (!g || now() - set.at > 3 * 6e4) return false; if (no(text)) { mem.no[g + '!'] = now(); keep(); return false; } 
      if (g === 'karaoke' && can(g) && !yes(text) && !/\?/.test(text) && !/\b(?:not|don'?t|no|nicht|kein\w*)\b/i.test(text)) { const s = K().find(text, 'answer'); if (s) { start(g, text, s.uid); return true; } }   // "let's do California"
      if (g === 'any' || !yes(text) || !can(g)) return false; start(g, text, set.song?.uid || (set.songs?.length === 1 ? set.songs[0].uid : undefined)); return true; },
    // a tapped bubble. true = handled here
    tap(act, text, kind) {
      talkAt = now(); spoke = true; if (kind) { (mem.liked[kind] ||= [0, 0])[0]++; keep(); }
      const [, g, uid] = String(act || '').match(/^bb:(\w+)(?:\/(\w+))?$/) || []; const inv = set?.game, on = set?.offer; if (set) { set.done = true; delete set.offer; } shown = null;
      if (g === 'offer') { if (!on) return false; told(text); return on(+uid); }
      if (g === 'no') { for (const x of inv === 'any' ? Object.keys(GAMES) : inv ? [inv] : []) mem.no[x + '!'] = now(); keep(); return false; }   // she hears it like any answer
      if (g && GAMES[g]) { start(g, text, uid); return true; } return false;
    },
    wake() { calmAt = now(); },
    offer(list, on) { tagged = { list, on }; talkAt = now(); pause(); },
    get state() { return { set, shown, ideas, wait, spoke, quiet: now() - talkAt, tagged }; }, _hurry(ms) { wait = ms; talkAt = now(); }
  };
}
