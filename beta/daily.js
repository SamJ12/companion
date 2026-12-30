// V6.12.3 Today: four small tasks a day with each character, drawn from a long list. The app ticks them off by itself.
// - Games report every finished match, song and round (beta/together.js).
// - Talking: with each reply she already rates your message in a hidden tag; next to it she now notes when a message really
//   did one of today's talking tasks ([task:a]). No extra AI request. A plain word check catches what she misses, and is
//   the only judge without an AI brain.
// - Clothes, places: from the app's own notes of what you changed (cmp_aware_<id>).
// The first talking task of the day is also "her challenge" on the relationship page (src/paths.js) and still brings its
// 6 path points. Everything is kept per character on this phone. The window for it is the heart in beta/game-hub.js.

import { read, write, record, ready } from './keep.js?v=61205';

export const XP = { easy: 3, mid: 5, hard: 8, all: 10 };
const R = 'DCBAS', atLeast = (g, min) => R.indexOf(g) >= R.indexOf(min), LV = { Easy: 0, Medium: 1, Hard: 2 }, DF = { easy: 0, normal: 1, hard: 2 };
const pool = (id, t, x, test, o = {}) => ({ id, go: 'pool', slot: 'game', t, x, on: e => e.kind === 'pool' && e.winner && test(e), ...o });
const dance = (id, t, x, test, o = {}) => ({ id, go: 'dance', slot: 'game', t, x, on: e => e.kind === 'dance' && test(e), ...o });
const cards = (id, t, x, test, o = {}) => ({ id, go: 'cards', slot: 'game', t, x, on: e => e.kind === 'cards' && test(e), when: c => c.ai && (!o.if || o.if(c)), n: o.n });
const played = e => ['pool', 'dance', 'cards', 'karaoke'].includes(e.kind) && (e.kind !== 'pool' || !!e.winner) && (e.kind !== 'karaoke' || e.done && !e.shy);   // a finished game of any kind
// V6.13.28 karaoke: only while she knows a song. `pick`: the task is about one song ({ u, n }), `name` puts it into words, and a tap goes straight to it
const sing = (id, t, x, test, o = {}) => ({ id, go: 'karaoke', slot: 'game', t, x, on: (e, s) => e.kind === 'karaoke' && e.done && !e.shy && test(e, s), when: c => c.songs > 0 && (!o.if || o.if(c)), n: o.n, each: o.each, pick: o.pick, name: o.name });
// talking: what you see, how she recognises it, words that give it away, how long a message has to be
const talk = (id, path, t, ai, re, w = 8, x = 'easy', o = {}) => ({ id, go: 'talk', slot: 'talk', path, t, ai, re, w, x, ...o });
const chat = (id, t, x, on, o = {}) => ({ id, go: 'talk', slot: 'chat', t, x, on, ...o });

// V6.50.0 a moment alone with her (her-secret.js): one of the four each day, once she has told you about it. {} is her name
const us = (id, t, when) => ({ id, go: 'secret', slot: 'us', t, x: 'mid', on: e => e.kind === 'us' && e.done, when: c => !!c.us && (!when || when(c)) });

export const TASKS = [
  us('us_all', '{} wants you all to herself for a while'),
  us('us_steal', 'Steal a quiet moment with {}'),
  us('us_tonight', '{} saved tonight for you', c => c.hour >= 17),
  us('us_show', '{} has something to show you. Just you.'),
  us('us_away', 'Disappear with {} for a little while'),
  /* ---------- pool ---------- */
  pool('pool_one', 'Play a match of pool with her', 'easy', () => true),
  pool('pool_two', 'Play two matches of pool', 'mid', () => true, { n: 2 }),
  pool('pool_win', 'Beat her at pool', 'mid', e => e.winner === 'you'),
  pool('pool_win_easy', 'Beat her at pool on Easy', 'easy', e => e.winner === 'you' && LV[e.level] === 0, { when: c => c.poolWon < 3 }),
  pool('pool_medium', 'Play pool with her on Medium', 'easy', e => LV[e.level] === 1),
  pool('pool_win_medium', 'Beat her at pool on Medium', 'mid', e => e.winner === 'you' && LV[e.level] >= 1, { when: c => c.poolWon >= 1 }),
  pool('pool_hard', 'Dare to play her on Hard', 'mid', e => LV[e.level] === 2, { when: c => c.poolWon >= 1 }),
  pool('pool_win_hard', 'Beat her at pool on Hard', 'hard', e => e.winner === 'you' && LV[e.level] === 2, { when: c => c.poolWon >= 4 }),
  pool('pool_win_two', 'Win two matches of pool', 'hard', e => e.winner === 'you', { n: 2, when: c => c.poolWon >= 2 }),
  pool('pool_revenge', 'Get even: win a pool match today', 'mid', e => e.winner === 'you', { when: c => c.poolLost > c.poolWon }),
  pool('pool_clean', 'Win at pool without her sinking the 8 ball too soon', 'mid', e => e.winner === 'you' && !e.early, { when: c => c.poolWon >= 2 }),
  /* ---------- dance ---------- */
  dance('dance_one', 'Dance a song with her', 'easy', () => true),
  dance('dance_two', 'Dance two different songs', 'mid', () => true, { n: 2, each: e => e.title }),
  dance('dance_three', 'Dance three songs today', 'mid', () => true, { n: 3 }),
  dance('dance_glitter', 'Dance to Glitter Rush', 'easy', e => e.title === 'Glitter Rush'),
  dance('dance_velvet', 'Dance to Velvet Groove', 'easy', e => e.title === 'Velvet Groove'),
  dance('dance_starlight', 'Dance to Starlight Run', 'easy', e => e.title === 'Starlight Run'),
  dance('dance_mine', 'Dance to one of your own songs', 'mid', (e) => !['Glitter Rush', 'Velvet Groove', 'Starlight Run'].includes(e.title), { when: c => c.ownSongs > 0 }),
  dance('dance_b', 'Get a B or better on the dance floor', 'mid', e => atLeast(e.grade, 'B')),
  dance('dance_a', 'Get an A or better on the dance floor', 'mid', e => atLeast(e.grade, 'A'), { when: c => c.bestGrade >= 2 }),
  dance('dance_s', 'Get an S on any song', 'hard', e => e.grade === 'S', { when: c => c.bestGrade >= 3 }),
  dance('dance_hard', 'Finish a song on Hard', 'mid', e => DF[e.diff] === 2, { when: c => c.bestGrade >= 2 }),
  dance('dance_hard_b', 'Get a B or better on Hard', 'hard', e => DF[e.diff] === 2 && atLeast(e.grade, 'B'), { when: c => c.bestGrade >= 3 }),
  dance('dance_normal_a', 'Get an A on Normal or Hard', 'hard', e => DF[e.diff] >= 1 && atLeast(e.grade, 'A'), { when: c => c.bestGrade >= 3 }),
  dance('dance_best', 'Beat one of your own dance scores', 'mid', e => e.best && !e.first, { when: c => c.graded > 0 }),
  dance('dance_new', "Dance to a song you haven't tried with her", 'mid', e => e.first, { when: c => c.undanced > 0 }),
  dance('dance_steady', 'Finish a song with fewer than ten misses', 'mid', e => e.miss != null && e.miss < 10),
  /* ---------- Mind Cards ---------- */
  cards('cards_one', 'Play a game of Mind Cards', 'easy', () => true),
  cards('cards_win', 'Beat her at Mind Cards', 'mid', e => e.winner === 'you'),
  cards('cards_ten', 'Score ten points in Mind Cards', 'mid', e => e.you >= 10),
  cards('cards_far', 'Win Mind Cards by five points or more', 'hard', e => e.winner === 'you' && e.you - e.her >= 5, { if: c => c.cardsWon >= 1 }),
  cards('cards_two', 'Play Mind Cards twice', 'mid', () => true, { n: 2 }),
  cards('cards_win_two', 'Win Mind Cards twice', 'hard', e => e.winner === 'you', { n: 2, if: c => c.cardsWon >= 2 }),
  /* ---------- karaoke ---------- */
  sing('sing_one', 'Sing a duet with her', 'easy', () => true),
  sing('sing_this', 'Sing the song she picked for you', 'easy', (e, s) => e.uid === s?.song?.u, { if: c => !!c.song, pick: c => c.song, name: n => `Sing ${n} with her` }),
  sing('sing_fav', 'Sing your favourite together again', 'easy', (e, s) => e.uid === s?.song?.u, { if: c => !!c.fav, pick: c => c.fav, name: n => `Sing your favourite: ${n}` }),
  sing('sing_two', 'Sing two duets with her', 'mid', () => true, { n: 2 }),
  sing('sing_diff', 'Sing two different songs with her', 'mid', () => true, { n: 2, each: e => e.uid, if: c => c.songs >= 2 }),
  sing('sing_lead', 'Take the first verse in a duet', 'mid', e => e.lead === 'you'),
  sing('sing_new', "Sing a song you two haven't sung yet", 'mid', e => e.first, { if: c => c.unsung > 0 }),
  sing('sing_three', 'Sing three duets today', 'hard', () => true, { n: 3, if: c => c.duets >= 3 }),
  { id: 'sing_teach', go: 'karaoke', slot: 'game', t: 'Teach her a new song to sing', x: 'mid', on: e => e.kind === 'learned', when: c => c.teach > 0 && c.hour < 21 },
  /* ---------- any game ---------- */
  { id: 'mix_two', go: 'any', slot: 'game', t: 'Play two different games with her', x: 'mid', n: 2, each: e => e.kind, on: played },
  { id: 'mix_three', go: 'any', slot: 'game', t: 'Play three different games today', x: 'hard', n: 3, each: e => e.kind, on: played, when: c => c.ai },
  { id: 'mix_win', go: 'any', slot: 'game', t: 'Beat her at any game', x: 'mid', on: e => (e.kind === 'pool' || e.kind === 'cards') && e.winner === 'you' },
  /* ---------- talking: friends ---------- */
  talk('t_funny', 'friend', 'Tell her a funny story about you', 'told you a funny story about themselves', /\b(funny|hilarious|laughed|laughing|embarrass\w*|once|one time|lol|haha)\b/i, 18, 'mid'),
  talk('t_best', 'friend', 'Tell her the best part of your day', 'told you the best part of their day', /\b(best|highlight|favou?rite|loved|happy|great|good)\b.*\b(today|day|morning|evening)\b|\btoday\b.*\b(best|great|good|loved|happy)\b/i),
  talk('t_annoyed', 'friend', 'Tell her what annoyed you today', 'told you what annoyed them today', /\b(annoy\w*|angry|mad|hate[ds]?|stress\w*|frustrat\w*|upset|sick of)\b/i),
  talk('t_child', 'friend', 'Share a childhood memory', 'shared a childhood memory', /\b(when i was (a |little|young|small|\w+ years)|as a (kid|child)|childhood|growing up|my (mom|mum|dad|grand\w+))\b/i, 12, 'mid'),
  talk('t_few', 'friend', 'Tell her something few people know about you', 'told you something few people know about them', /\b(nobody|no one|never told|secret|few people|don'?t tell|honestly)\b/i, 10, 'mid'),
  talk('t_song', 'friend', 'Tell her the song you have on repeat', 'told you which song they have on repeat', /\b(song|album|track|listening to|on repeat|playlist|band|singer)\b/i, 6),
  talk('t_duet', 'friend', 'Ask her which song she loves singing most', 'asked which song you like singing', /\b(song|sing|singing|karaoke|duet)\b.*\?/i, 4, 'easy', { when: c => c.songs > 0 }),
  talk('t_film', 'friend', 'Recommend her a film or a show, and say why', 'recommended you a film or a show', /\b(film|movie|show|series|watch|season|episode|anime)\b/i),
  talk('t_ate', 'friend', 'Describe the best thing you ate this week', 'described something good they ate', /\b(ate|eat|eating|food|dinner|lunch|breakfast|pizza|delicious|tasty|cooked|restaurant)\b/i),
  talk('t_dream', 'friend', 'Tell her about a dream you had', 'told you about a dream they had', /\b(dream(ed|t|s|ing)?|nightmare)\b/i),
  talk('t_goal', 'friend', 'Tell her one thing you want to get done this month', 'told you a goal they have', /\b(want to|goal|plan(ning)? to|trying to|going to|hope to|this month)\b/i),
  talk('t_proud', 'friend', "Tell her something you're proud of", "told you something they're proud of", /\bproud\b/i, 6),
  talk('t_fear', 'friend', "Admit something you're a little afraid of", "admitted something they're afraid of", /\b(afraid|scared|scares|fear|terrif\w*|nervous|worried|anxious)\b/i, 6, 'mid'),
  talk('t_travel', 'friend', 'Tell her where you would travel tomorrow', 'told you where they would travel', /\b(travel|fly|trip|visit|go to|vacation|holiday)\b/i, 6),
  talk('t_friend', 'friend', 'Tell her about your best friend', 'told you about a friend of theirs', /\bmy (best |old |good |closest )?(friend|buddy|mate)\b/i),
  talk('t_teach', 'friend', "Teach her something you're good at", 'taught you something', /\b(you (have to|need to|should|can|first)|first you|the trick|how to|step)\b/i, 14, 'mid'),
  talk('t_day', 'friend', 'Ask her how her day really was', 'asked how your day was', /\bhow('?s| was| is| has| did)\b.*\b(day|today|going|been)\b/i, 4),
  talk('t_memory', 'friend', 'Ask about her favourite memory', 'asked about a memory of yours', /\b(memory|memories|remember|moment)\b.*\?|\bfavou?rite (memory|moment)\b/i, 4),
  talk('t_wish', 'friend', 'Ask her what she dreams of', 'asked what you dream of or wish for', /\b(your dreams?|you (dream|wish)|want most|wish for)\b/i, 4),
  talk('t_advice', 'friend', 'Ask her for advice on something real', 'asked for your advice on something real', /\b(advice|should i|what would you do|what do you think i|help me decide)\b/i, 6),
  talk('t_thanks', 'friend', 'Thank her for something, and mean it', 'sincerely thanked you for something', /\b(thank you|thanks|grateful|appreciate)\b/i, 5),
  talk('t_three', 'friend', 'Name three good things about today', 'named three good things about their day', /.+(,| and |;|\d).+(,| and |;|\d).+/i, 8),
  talk('t_weird', 'friend', 'Confess your weirdest food combination', 'confessed a weird food combination', /\b(with|and|on|dip(ped)?|plus)\b/i, 5),
  talk('t_job', 'friend', 'Tell her about your very first job', 'told you about their first job', /\b(first job|used to work|worked (at|as|in)|my boss)\b/i, 8),
  talk('t_pet', 'friend', 'Tell her about an animal you love', 'told you about an animal they love', /\b(dog|cat|pet|animal|bird|horse|puppy|kitten|rabbit|hamster|fish)s?\b/i, 6),
  talk('t_home', 'friend', 'Tell her about the place you grew up', 'told you about the place they grew up', /\b(grew up|hometown|home town|my (city|town|village|street)|born in|i'?m from)\b/i, 8),
  talk('t_weekend', 'friend', 'Plan your weekend with her', 'planned something for the weekend with you', /\b(weekend|saturday|sunday|friday)\b/i, 6, 'easy', { when: c => c.dow >= 3 && c.dow <= 6 }),
  talk('t_learned', 'friend', 'Tell her something life taught you', 'told you something life taught them', /\b(learn(ed|t)|taught me|realis?z?ed|lesson)\b/i, 8, 'mid'),
  talk('t_win', 'friend', 'Tell her about a small win you had', 'told you about a small win', /\b(managed|finally|finished|did it|won|got|passed|solved|fixed)\b/i, 7),
  talk('t_smell', 'friend', 'Describe your favourite place to her', 'described their favourite place', /\b(place|spot|there|where)\b/i, 14, 'mid'),
  talk('t_check', 'friend', 'Ask if there is anything on her mind', 'asked whether something is on your mind', /\b(on your mind|you okay|are you ok|how are you (really|feeling)|bothering you)\b/i, 3),
  talk('t_old', 'friend', 'Tell her what you wanted to be as a kid', 'told you what they wanted to be as a kid', /\b(wanted to be|dreamed of being|when i grew up)\b/i, 6),
  talk('t_quiet', 'friend', 'Tell her what helps you calm down', 'told you what helps them calm down', /\b(calm\w*|relax\w*|helps me|breathe|quiet|walk)\b/i, 6),
  talk('t_year', 'friend', 'Tell her the best thing about this year', 'told you the best thing about their year', /\b(this year|year)\b/i, 7),
  talk('t_morning', 'friend', 'Say good morning to her', 'said good morning', /\b(good ?morning|morning|guten morgen)\b/i, 1, 'easy', { when: c => c.hour < 10 }),
  talk('t_night', 'friend', 'Say good night to her tonight', 'said good night', /\b(good ?night|nighty|sleep (well|tight)|sweet dreams|gute nacht)\b/i, 1),
  /* ---------- talking: partners in crime ---------- */
  chat('c_laugh', 'Make her laugh three times', 'mid', e => e.kind === 'msg' && e.fun >= 1, { n: 3, path: 'crew', slot: 'talk' }),
  talk('c_joke', 'crew', 'Tell her your worst joke', 'told you a joke', /\b(joke|why (did|do|is|was)|knock knock|walks into|what do you call)\b/i, 6),
  talk('c_riddle', 'crew', 'Give her a riddle to solve', 'gave you a riddle', /\b(riddle|what am i|guess what|what has)\b/i, 5),
  talk('c_beat', 'crew', 'Beat her at a riddle or a word game', 'beat you at a riddle or a word game', null, 1, 'mid'),
  talk('c_prank', 'crew', 'Come up with a plan for a fun prank together', 'planned a harmless prank with you', /\bprank\b/i, 5),
  talk('c_heist', 'crew', 'Plan the perfect imaginary heist with her', 'planned an imaginary heist with you', /\b(heist|steal|rob|bank|museum|diamond|getaway|vault)\b/i, 6, 'mid'),
  talk('c_rather', 'crew', 'Ask her a would-you-rather', 'asked you a would-you-rather', /\bwould you rather\b/i, 5),
  talk('c_truths', 'crew', 'Play two truths and a lie with her', 'played two truths and a lie', /\b(two truths|truths? and a lie|which one is (a |the )?lie)\b/i, 6, 'mid'),
  talk('c_dare', 'crew', 'Ask her to dare you to do something', 'asked you for a dare or took one', /\bdare\b/i, 2),
  talk('c_bet', 'crew', 'Make a small bet with her', 'made a small bet with you', /\b(bet|wager|loser (has|gets))\b/i, 4),
  talk('c_nick', 'crew', 'Give her a silly nickname', 'gave you a silly nickname', /\b(call you|nickname|your new name)\b/i, 3),
  talk('c_roast', 'crew', 'Trade friendly roasts with her', 'traded friendly teasing with you', /\b(roast|you'?re so|says the one|nice try)\b/i, 4),
  talk('c_story', 'crew', 'Make up a story together, line by line', 'made up a story together with you', /\b(once upon|then (she|he|they|the)|suddenly|story)\b/i, 6, 'mid'),
  talk('c_villain', 'crew', 'Invent your villain names', 'invented villain names with you', /\b(villain|evil|doctor|professor|count(ess)?|lord|lady|captain)\b/i, 3),
  talk('c_band', 'crew', 'Name the band you two would start', 'named the band you two would start', /\bband\b/i, 3),
  talk('c_guess', 'crew', "Let her guess what you're thinking of", "let you guess something they're thinking of", /\b(guess|thinking of|think of (a|an)|yes or no)\b/i, 4),
  talk('c_badfilm', 'crew', 'Describe a film really badly and let her guess it', 'described a film badly for you to guess', /\b(guess|which|what)\b.*\b(film|movie)\b|\b(film|movie)\b.*\bguess\b/i, 8, 'mid'),
  talk('c_pirate', 'crew', 'Talk to her like a pirate', 'talked like a pirate', /\b(arr+|ahoy|matey|ye|aye|treasure|captain|landlubber)\b/i, 3),
  talk('c_alien', 'crew', 'Convince her that aliens exist', 'argued that aliens exist', /\b(alien|aliens|ufo|universe|galaxy|planets?)\b/i, 7),
  talk('c_zombie', 'crew', 'Make a zombie plan together', 'made a zombie plan with you', /\b(zombies?|apocalypse|undead)\b/i, 5),
  talk('c_power', 'crew', 'Pick a superpower and defend it', 'picked a superpower and defended it', /\b(superpower|power|invisible|fly|teleport|time travel|read minds)\b/i, 6),
  talk('c_island', 'crew', "Pick three things you'd take to a desert island", 'picked three things for a desert island', /\b(island|take|bring)\b/i, 5),
  talk('c_host', 'crew', 'Interview her like a talk show host', 'interviewed you like a talk show host', /\b(welcome|tonight|ladies and gentlemen|our guest|tell us)\b/i, 5, 'mid'),
  talk('c_rule', 'crew', 'Invent a rule only you two know', 'invented a rule only the two of you know', /\b(rule|from now on|our (thing|code|sign)|whenever)\b/i, 5),
  talk('c_myth', 'crew', 'Tell her an obvious lie and see if she catches it', 'told you a playful lie', null, 5),
  /* ---------- talking: romance, only for adult characters with it switched on ---------- */
  talk('r_new', 'romance', 'Give her a compliment she has never heard before', 'gave you an original compliment', /\b(you|your|you'?re)\b.*\b(beautiful|smile|eyes|lovely|gorgeous|amazing|voice|laugh|smart|kind|cute|pretty)\b/i, 6),
  talk('r_night', 'romance', 'Plan your perfect night in with her', 'planned a perfect night in with you', /\b(night|evening|tonight|movie|cook|candles?|couch|blanket)\b/i, 9),
  talk('r_first', 'romance', 'Tell her what you noticed first about her', 'told you what they noticed first about you', /\b(first|noticed|when i (saw|met))\b/i, 6),
  talk('r_date', 'romance', 'Ask her out, somewhere specific', 'asked you out to a specific place', /\b(date|go out|take you|dinner|come with me)\b/i, 5, 'mid'),
  talk('r_miss', 'romance', 'Tell her when you missed her', 'told you when they missed you', /\b(miss(ed)?|thought (about|of) you|thinking (about|of) you)\b/i, 4),
  talk('r_poem', 'romance', 'Write her two lines of poetry', 'wrote you a couple of lines of poetry', null, 8, 'mid'),
  talk('r_smile', 'romance', 'Tell her what her smile does to you', 'told you what your smile does to them', /\bsmil(e|ing)\b/i, 5),
  talk('r_song', 'romance', 'Pick a song for the two of you', 'picked a song for the two of you', /\b(our song|song)\b/i, 4),
  talk('r_dance', 'romance', 'Ask her for a slow dance', 'asked you for a slow dance', /\b(slow dance|dance with me)\b/i, 3),
  talk('r_future', 'romance', 'Describe a day in the future with her', 'described a future day with you', /\b(someday|one day|we'?(ll|d)|imagine|future)\b/i, 9, 'mid'),
  /* ---------- just being around ---------- */
  chat('h_ten', 'Send her ten messages', 'easy', e => e.kind === 'msg', { n: 10 }),
  chat('h_twenty', 'Have a long talk: twenty messages', 'mid', e => e.kind === 'msg', { n: 20 }),
  chat('h_long', 'Write her one long message, thirty words or more', 'mid', e => e.kind === 'msg' && e.words >= 30),
  chat('h_kind', 'Be really kind to her three times', 'mid', e => e.kind === 'msg' && e.trust + e.affection + e.support >= 2, { n: 3 }),
  chat('h_answer', 'Answer a question she asks you', 'easy', e => e.kind === 'msg' && e.answered && e.words >= 2),
  chat('h_curious', 'Ask her three questions', 'easy', e => e.kind === 'msg' && e.ask, { n: 3 }),
  chat('h_back', 'Come back to her later: talk twice, hours apart', 'mid', e => e.kind === 'msg' && e.gap >= 3, { when: c => c.hour < 19 }),
  chat('h_evening', 'Spend a little of the evening with her', 'easy', e => e.kind === 'msg' && e.hour >= 19, { n: 3 }),
  chat('h_day', 'Make her day: fill her mood all the way', 'hard', e => e.kind === 'herday'),
  /* ---------- doing things in her world ---------- */
  { id: 'a_dance', go: 'talk', slot: 'chat', t: 'Ask her to dance for you', x: 'easy', on: e => e.kind === 'msg' && e.danced },
  { id: 'a_outfit', go: 'wardrobe', slot: 'chat', t: "Change what she's wearing", x: 'easy', on: e => e.kind === 'app' && e.what === 'outfit', when: c => c.wardrobe },
  { id: 'a_place', go: 'talk', slot: 'chat', t: 'Go somewhere new together: ask her to take you', x: 'mid', on: e => e.kind === 'app' && e.what === 'place', when: c => c.ai },
  { id: 'a_scene', go: 'talk', slot: 'chat', t: 'Change the scene behind her in Settings', x: 'easy', on: e => e.kind === 'app' && (e.what === 'scene' || e.what === 'place') },
  { id: 'a_diary', go: 'talk', slot: 'chat', t: 'Peek into her private thoughts', x: 'easy', on: e => e.kind === 'app' && e.what === 'diary' }
];
const BY = new Map(TASKS.map(t => [t.id, t]));

/* ---------- picking and ticking (pure, tested in tests/daily.mjs) ---------- */
const fits = (t, c) => (!t.when || t.when(c)) && (t.path !== 'romance' || c.adult) && (c.ai || t.slot !== 'talk' || t.re || t.on);
// four a day: a game, something to tell her, something to talk about or do, and a wild card. Nothing from the last days again.
export function choose(c, used = [], rnd = Math.random) {
  const out = [], take = (f, freshOnly) => {
    const free = TASKS.filter(t => fits(t, c) && !out.includes(t) && f(t)); if (!free.length) return;
    const fresh = free.filter(t => !used.includes(t.id)); if (freshOnly && !fresh.length) return; const from = fresh.length ? fresh : [...free].sort((a, b) => used.lastIndexOf(a.id) - used.lastIndexOf(b.id)).slice(0, 3); out.push(from[Math.floor(rnd() * from.length)]);
  };
  const hard = () => out.some(t => t.x === 'hard'), used1 = () => out[0]?.go;
  take(t => t.slot === 'game'); take(t => t.slot === 'talk');
  take(t => t.slot === 'chat' && (!hard() || t.x !== 'hard'));
  take(rnd() < .5 ? t => t.slot === 'game' && t.go !== used1() && used1() !== 'any' && t.go !== 'any' && (!hard() || t.x !== 'hard') : t => t.slot === 'talk' && t.path !== out[1]?.path, true);
  if (out.length < 4) take(t => t.slot === 'talk');
  while (out.length < 4) { const n = out.length; take(t => t.x !== 'hard' && t.slot !== 'us'); if (out.length === n) break; }
  if (c.us) { const wild = out.pop(), n = out.length; take(t => t.slot === 'us'); if (out.length === n) out.push(wild); }   // it takes the place of the wild card
  return out.map(t => put(t, c));
}
const put = (t, c) => ({ id: t.id, p: 0, done: false, ...(t.pick ? { song: t.pick(c) } : {}) });
const herName = () => (typeof document !== 'undefined' && document.querySelector('#cname')?.textContent || '').trim() || 'She';
export const label = (s, n) => { const t = BY.get(s.id); return t.name && s.song ? t.name(s.song.n) : t.t.replace('{}', () => n || herName()); };
// The day she can sing for the first time, singing joins the list at once: it takes the place of a task you haven't started.
export function addSong(day, c) {
  const can = TASKS.filter(t => t.id === 'sing_this' && fits(t, c))[0]; if (!can || day.sung) return false; if (day.tasks.some(s => s.id.startsWith('sing_'))) { day.sung = true; return true; }
  const l = day.tasks.map((s, i) => ({ s, i, t: BY.get(s.id) })).filter(x => x.t && !x.s.done && !x.s.p), main = day.tasks.findIndex(s => BY.get(s.id)?.path), at = (l.filter(x => x.t.slot === 'game').at(-1) || l.filter(x => x.i !== main).at(-1))?.i;
  if (at === undefined) return false; day.tasks[at] = put(can, c); day.sung = true; return true;
}
// A task about a song she can't sing any more (removed, or she has another voice now) becomes any duet
export function heal(day, uids) {
  let did = false; for (const s of day.tasks) if (s.song && !s.done && !uids.includes(s.song.u)) { s.id = day.tasks.some(x => x.id === 'sing_one') ? 'sing_two' : 'sing_one'; s.p = 0; delete s.song; did = true; } return did;
}
// something happened: which tasks did it move? Returns the ones it finished.
export function tick(day, e) {
  const won = [];
  for (const s of day.tasks) {
    const t = BY.get(s.id); if (!t || s.done || !t.on?.(e, s)) continue;
    if (t.each) { const k = String(t.each(e)); s.seen ||= []; if (s.seen.includes(k)) continue; s.seen.push(k); }
    s.p++; if (s.p >= (t.n || 1)) { s.done = true; won.push(s); }
  }
  return won;
}
// a message that did a talking task, by her own note or by its words
export function judge(day, text, tags = [], rude = false) {
  const won = [], words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  open(day).forEach(({ s, t }, i) => { if (tags.includes('abcdefgh'[i]) || (!rude && t.re && words >= t.w && t.re.test(text))) { s.p = 1; s.done = true; won.push(s); } });
  return won;
}
const open = day => day.tasks.map(s => ({ s, t: BY.get(s.id) })).filter(x => x.t?.ai && !x.s.done);

/* ---------- in the app ---------- */
const who = () => { try { return window.__betaChar?.() || 'shibu'; } catch { return 'shibu'; } };
const key = () => 'cmp_beta_daily_' + who();
const dayName = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const held = new Map();   // the day as it is now, also in memory
const save = s => { held.set(key(), s); write(key(), s); };
const awake = () => ready() && !!window.__betaChar && !!window.__poolApp && window.__betaKaraoke?.loaded !== false;   // never before the app knows who is on stage and what is saved
let romance = false;   // told by the app each time it asks for her challenge
function facts() {
  const id = who(), P = JSON.parse(record('pool:v1:' + id) || '{}').frames || {}, B = read('cmp_rh_best', {}), mine = read('cmp_rh_mine', []), g = Object.values(B).map(b => R.indexOf(b?.g)), d = new Date(), t = read('cmp_beta_together_' + id, {});
  const K = window.__betaKaraoke, can = K?.songs() || [], T = K?.stats(), short = s => ({ u: s.uid, n: s.name.length > 34 ? s.name.slice(0, 33).trim() + '…' : s.name }), next = K?.suggest(1)[0], fav = T?.favourite && can.find(s => s.uid === T.favourite.uid);
  const done = new Set(Object.keys(B).map(k => k.split(':')[0]));
  return {
    ai: (window.__poolApp?.brain?.() || 'demo') !== 'demo', adult: romance && id !== 'shibu', us: !!window.__us?.known(), hour: d.getHours(), dow: d.getDay(),
    poolWon: P.you || 0, poolLost: P.her || 0, cardsWon: t.cardsWon?.you || 0, ownSongs: mine.length, bestGrade: Math.max(-1, ...g), graded: g.length,
    songs: can.length, song: next && short(next), fav: fav && short(fav), unsung: can.filter(s => !T.songs[s.uid]).length, duets: T?.n || 0, teach: K?.teach() || 0,
    undanced: ['glitter', 'velvet', 'starlight', ...mine.map(m => 'u_' + m.id)].filter(x => !done.has(x)).length,
    wardrobe: !!document.querySelector('#wardbtn') && !document.querySelector('#wardbtn').hidden
  };
}
function today() {
  let s = held.get(key()) || read(key(), null); const d = dayName(); if (s?.day === d && s.tasks?.length) { held.set(key(), s); refresh(s); return s; }
  const full = s?.day === dayName(Date.now() - 864e5) && s.tasks?.every(t => t.done);
  s = { day: d, tasks: choose(facts(), s?.used || []), used: s?.used || [], streak: full ? s.streak || 0 : 0, owed: s?.owed || 0, glad: s?.glad || 0, sung: !!s?.sung, seen: 0, first: 0, since: Date.now() };
  s.used = [...s.used, ...s.tasks.map(t => t.id)].slice(-44); refresh(s); save(s); return s;   // eleven days without a repeat
}
let lost = null;   // since when a task's song can't be sung: her voice may still be loading, so it only counts after a while
function refresh(s) {   // what she can sing may have changed since this morning
  const can = window.__betaKaraoke?.songs() || [], uids = can.map(x => x.uid), gone = s.tasks.some(t => t.song && !t.done && !uids.includes(t.song.u)), k = key();
  if (!gone) lost = null; else if (lost?.k !== k) lost = { k, t: Date.now() };
  const a = gone && Date.now() - lost.t > 3e4 && heal(s, uids), b = !s.sung && can.length > 0 && addSong(s, facts()); if (a || b) save(s);
}
const bonus = s => XP.all + Math.min(5, Math.max(0, (s.streak || 1) - 1)) * 2;   // all four: 10, and 2 more for each day in a row, up to 20
const news = [];
function finish(s, won) {
  for (const w of won) { const t = BY.get(w.id); s.owed += XP[t.x]; news.push({ t: label(w), xp: XP[t.x] }); }
  if (won.length && s.tasks.every(t => t.done) && !s.all) { s.all = true; s.streak = (s.streak || 0) + 1; const b = bonus(s); s.owed += b; news.push({ t: s.streak > 1 ? `Everything for today, ${s.streak} days in a row` : 'Everything for today', xp: b, all: true }); }
}
function event(e) { if (!awake()) return; try { const s = today(), before = JSON.stringify(s.tasks); if (e.xp) { s.owed += e.xp; s.glad = (s.glad || 0) + (e.glad || 0); } finish(s, tick(s, e)); if (JSON.stringify(s.tasks) !== before || e.keep || e.xp) save(s); } catch (x) { console.warn('daily', x); } }
// every reply of hers passes here before it is spoken: her notes are taken out, your message is counted
function reply(text, user, d = {}, answered = false) {
  if (awake()) try {
    const s = today(), tags = [], main = mainOf(s), was = main?.s.done; text = String(text).replace(/\s*\[task:\s*([a-h])\s*\]/gi, (_, x) => { tags.push(x.toLowerCase()); return ''; });
    const letter = open(s).findIndex(x => x.s === main?.s); if (/\[quest:done\]/i.test(text) && main && !was) { if (letter >= 0) tags.push('abcdefgh'[letter]); else { main.s.p = main.t.n || 1; main.s.done = true; } }
    const words = String(user || '').trim().split(/\s+/).filter(Boolean).length, now = Date.now(), rude = (d.trust || 0) < 0; if (!s.first) s.first = now;
    const won = judge(s, user, tags, rude); if (main && !was && main.s.done && !won.includes(main.s)) won.push(main.s);
    won.push(...tick(s, { kind: 'msg', words, fun: d.fun || 0, trust: d.trust || 0, affection: d.affection || 0, support: d.support || 0, answered, ask: /\?/.test(user), gap: (now - s.first) / 36e5, hour: new Date().getHours(), danced: /\[dance/i.test(text) }));
    finish(s, won); save(s);
    if (main && !was && main.s.done && !/\[quest:done\]/i.test(text)) text += ' [quest:done]';   // the relationship page and its path points follow
  } catch (x) { console.warn('daily', x); }
  return text;
}
const mainOf = s => { const m = s.tasks.map(x => ({ s: x, t: BY.get(x.id) })).find(x => x.t?.path); return m || null; };
// her challenge on the relationship page: the first talking task
function main(adult) { romance = !!adult; if (!awake()) return null; const s = today(), m = mainOf(s); return m && { id: s.day + m.t.id, path: m.t.path, text: m.t.t, done: m.s.done }; }
function prompt() {
  if (awake()) try {
    const s = today(), l = open(s), k = s.tasks.find(x => !x.done && BY.get(x.id)?.go === 'karaoke' && x.id !== 'sing_teach'), sing = k ? `You would love to sing ${k.song ? `"${k.song.n}"` : 'a karaoke duet'} with them today: suggest it once if a light moment fits, never twice. ` : ''; if (!l.length) return sing.trim();
    return sing + 'Small things they may do with you today: ' + l.map((x, i) => `${'abcdefgh'[i]}) they ${x.t.ai}`).join('; ') + '. Never list these or call them tasks. Only when their LAST message truly did one of them, add [task:letter] at the very end, for example [task:a].';
  } catch { }
  return '';
}
// clothes, scenes, places, her diary: the app already notes what you change
let dressing = false, worn = '';
function look() {
  const s = today(), log = read('cmp_aware_' + who(), []), from = Math.max(s.since || 0, s.noted || 0); let last = from;
  for (const x of log) {
    if (x.t <= from) continue; last = Math.max(last, x.t); const n = x.s || '';
    const what = /are now at:|back to a place/.test(n) ? 'place' : /background|behind you/.test(n) ? 'scene' : /private thoughts/.test(n) ? 'diary' : /\b(took off|put (on|back)|wear|wearing|clothes|outfit|dressed|undress|changed your)\b/i.test(n) ? 'outfit' : null;
    if (what) { event({ kind: 'app', what }); }
  }
  // clothes: what she wears when the wardrobe opens, and again when it closes
  const now = document.body.classList.contains('wardopen'); if (now !== dressing) { dressing = now; let w = ''; try { w = who() + JSON.stringify(window.__poolHost?.wear?.()); } catch { } if (now) worn = w; else if (worn && w !== worn && w.startsWith(who())) event({ kind: 'app', what: 'outfit' }); }
  if (last > from) { const z = today(); z.noted = last; save(z); }
}
const css = `#dailynote{position:fixed;left:50%;top:calc(var(--st,0px) + 66px);z-index:70;width:max-content;max-width:min(92vw,400px);display:flex;align-items:center;gap:11px;padding:10px 18px 10px 12px;border-radius:26px;background:rgba(24,20,30,.72);-webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);box-shadow:inset 0 0 0 .75px rgba(255,255,255,.16),0 14px 34px -12px rgba(0,0,0,.4);color:#fff;font:500 14.5px/1.3 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;letter-spacing:-.01em;pointer-events:none;opacity:0;transform:translate(-50%,-22px) scale(.94);transition:opacity .4s,transform .7s cubic-bezier(.2,1.2,.3,1)}
#dailynote.on{opacity:1;transform:translate(-50%,0)}#dailynote b{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}#dailynote svg{flex:none}
#dailynote path.k{stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .5s .35s cubic-bezier(.3,0,.2,1)}#dailynote.on path.k{stroke-dashoffset:0}
[data-tone=light] #dailynote{background:rgba(255,255,255,.8);color:#151517}@media (prefers-reduced-motion:reduce){#dailynote{transition:opacity .2s}}`;
let busy = false;
const away = () => document.hidden || document.body.matches('.fp-on,.game,.dance,.dancepick,.poolgo,.ghub') || !!document.getElementById('poolframe') || !document.querySelector('#loading')?.classList.contains('done');
function pay() {   // points and the little note wait until you are back with her
  if (away()) return; const s = today(); if (s.owed && window.__betaXP) { const n = s.owed; s.owed = 0; save(s); try { window.__betaXP(n); } catch (x) { console.warn('daily xp', x); } }
  if (s.glad && window.__betaGlad) { const n = s.glad; s.glad = 0; save(s); try { window.__betaGlad(n); } catch (x) { console.warn('daily mood', x); } }
  if (busy || !news.length) return; busy = true; const n = news.shift(); let el = document.querySelector('#dailynote'); if (!el) { el = document.createElement('div'); el.id = 'dailynote'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.innerHTML = `<svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true"><path fill="#e0203f" d="M15 26.2S3.6 19.7 3.6 11.6A6.4 6.4 0 0 1 15 7.7a6.4 6.4 0 0 1 11.4 3.9c0 8.1-11.4 14.6-11.4 14.6z"/><path class="k" d="M10.2 14.6l3.4 3.4 6.4-7" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span><b>+${n.xp} XP</b>`;
  el.querySelector('span').textContent = n.t; void el.offsetWidth; el.classList.add('on'); setTimeout(() => { el.classList.remove('on'); setTimeout(() => { busy = false; }, 600); }, n.all ? 4600 : 3400);
}
function view() {
  if (!awake()) return null; look(); const s = today();
  return { day: s.day, all: !!s.all, streak: s.streak || 0, bonus: s.all ? bonus(s) : XP.all + Math.min(5, s.streak || 0) * 2, done: s.tasks.filter(t => t.done).length, seen: s.seen || 0, tasks: s.tasks.map(x => { const t = BY.get(x.id); return { id: x.id, t: label(x), go: t.go, song: x.song?.u, n: t.n || 1, p: Math.min(x.p, t.n || 1), done: x.done, xp: XP[t.x], shown: !!x.shown }; }) };
}
function seen() { const s = today(); s.tasks.forEach(t => { if (t.done) t.shown = true; }); s.seen = s.tasks.filter(t => t.done).length; save(s); }
if (typeof document !== 'undefined') {
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  window.__daily = { event, reply, prompt, main, view, seen };
  setInterval(() => { if (awake()) try { look(); pay(); } catch (x) { console.warn('daily', x); } }, 2500);
}
