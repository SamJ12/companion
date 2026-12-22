import assert from 'node:assert/strict';
import { question, invitation, eitherOr, answers, reply, starters, yes, no, langIndex } from '../smart-bubbles.js';
const can = { cards: true, dance: true, pool: true };
// invitations, in many wordings
for (const [t, g] of [
  ['Up for a round of Mind Cards?', 'cards'], ['[playful] Hey, would you like to play a card game with me?', 'cards'], ['Want to play some pool?', 'pool'], ['I kind of feel like a game of pool. You in?', 'pool'],
  ['One song on Dance Floor, just for fun?', 'dance'], ['Dance with me?', 'dance'], ["Let's play pool!", 'pool'], ['Fancy a bit of 8-ball?', 'pool'], ['Do you want to play something?', 'any'], ['Wanna play a game with me?', 'any'],
  ['Lust auf eine Runde Mind Cards?', 'cards'], ["I've been practicing. Pool night is calling. Shall we?", 'pool'],
  ['Did you like the pool game?', null], ['Want me to dance for you?', null], ['I love the swimming pool. Do you swim?', null], ['Have you ever played pool?', null], ['We played pool yesterday, remember?', null], ['Do you play guitar?', null], ['Do you like cards?', null], ['I was at the pool hall today.', null], ['Do you play any sport or a game?', null],
]) assert.equal(invitation(t), g, t);
assert.equal(invitation('That was close! One more?', 'pool'), 'pool'); assert.equal(invitation('One more?', null), null);
// this or that
for (const [q, a] of [['Something silly or something real?', ['Something silly', 'Something real']], ['Coffee or tea?', ['Coffee', 'Tea']], ['Are you a morning person or a night owl?', ['Morning', 'Night owl']], ['If we had an hour anywhere, beach or rooftop?', ['Beach', 'Rooftop']],
  ['Would you rather fly or be invisible?', ['Fly', 'Be invisible']], ['Do you prefer cats or dogs?', ['Cats', 'Dogs']], ['Are you coming or not?', null], ['Did you sleep or what?', null], ['Is it raining or are you crying?', null]]) assert.deepEqual(eitherOr(q), a, q);
// plain questions
const has = (t, w) => assert(answers(t).includes(w), t + ' -> ' + answers(t));
has('How was your day?', 'Pretty good'); has("[calm] Hey. How are you feeling?", 'Doing well'); has('Are you okay?', "I'm good"); has('Do you want to hear a secret?', 'Go on, tell me'); has('Want me to dance for you?', 'Yes please'); has('Did you sleep well?', 'Like a baby');
has('Breakfast for dinner counts, right?', 'Totally'); has('Have you ever been to Japan?', 'Never'); has('Did you miss me?', 'Of course'); has('What are you up to?', 'Just relaxing'); has('Want to unwind together?', "Sure, let's do it"); has('Do you believe in ghosts?', 'Why do you ask?');
assert.deepEqual(answers('I had such a nice day.'), []); assert.deepEqual(answers('Why not? I mean, I could go on and on about it for hours today.'), []);
assert.equal(question('Coffee or tea? Hmm?'), 'Coffee or tea?');
assert(!answers('What is wrong?', { romance: true, calm: true }).includes('You, honestly'));
// order: game, her app question, her choices, the question
assert.equal(reply({ line: 'Want to play some pool?', can }).list[0].act, 'bb:pool'); assert.equal(reply({ line: 'Want to play some pool?', can }).list[1].act, 'bb:no');
assert.equal(reply({ line: 'Okay, you are on!', invite: 'cards', can }).list[0].act, 'bb:cards');
assert.deepEqual(reply({ line: 'Coffee or tea?', choices: ['Espresso', 'Green tea'], can }).list.map(x => x.t), ['Espresso', 'Green tea']);
assert.equal(reply({ line: 'Want to play a game?', can }).list.length, 4); assert.equal(reply({ line: 'Nice weather.', can }), null);
assert.equal(reply({ line: 'Want to play some pool?', can: { cards: true } }).kind, 'answer'); assert.equal(reply({ line: 'Kaffee oder Tee?', li: 1, can }), null); assert.equal(reply({ line: 'Lust auf eine Runde Mind Cards?', li: 1, can }).list[0].t, 'Ich bin dabei');
for (const t of ['yes', 'Yeah!', 'sure, why not', "let's go", 'okay', 'Yes please', 'Klar', 'ok sure']) assert(yes(t), t); for (const t of ['yes but first tell me about your day', 'no', 'maybe', 'I am sure you cheat', 'okay so what happened']) assert(!yes(t), t); assert(no('maybe later') && no('Nah') && !no('nobody knows'));
// quiet moments
const pool = [{ k: 'play', t: 'Show me a dance' }, { k: 'play', t: 'Surprise me' }, { k: 'talk', t: "What's on your mind?" }, { k: 'chill', t: "Let's just chill" }, { k: 'curious', t: 'Teach me something cool' }, { k: 'share', t: 'Why so happy today?' }, { k: 'comfort', t: 'You okay?' }];
for (let i = 0; i < 400; i++) {
  const a = starters({ pool, need: 'comfort', fit: (n, k) => n === k ? 2 : 0, tired: true, game: i % 2 ? 'pool' : null });
  assert.equal(a.length, 4); assert.equal(new Set(a.map(x => x.k)).size, 4); assert(!a.some(x => /dance|so happy/i.test(x.t) && !x.act)); assert.equal(a.filter(x => x.act).length, i % 2);
  const b = starters({ moves: [{ k: 'talk', t: 'Tell me more about Rome' }, { k: 'curious', t: 'Did you try the food?' }], pool, seen: ["Let's just chill"] }); assert.equal(b[0].t, 'Tell me more about Rome'); assert(!b.some(x => x.t === "Let's just chill"));
}
assert.equal(langIndex('German'), 1); assert.equal(langIndex('English'), 0); assert.equal(langIndex('Japanese'), -1);
console.log('Smart Bubbles checks passed');
