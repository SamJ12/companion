import assert from 'node:assert/strict';
import { Mind, same, nags, bag, BANK, plain } from '../../src/pool/mind.js';
import { Talk } from '../../src/pool/talk.js';
for (const t of ['Am I taking too long?', "You're taking your time.", 'Are you still there?', 'Any day now!', 'Did you fall asleep?', 'I am waiting...', 'No pressure, take your time.', 'Still thinking?']) assert(nags(t), t);
for (const t of ['I like the quiet part right before a shot.', 'It takes me back to summer.', 'What a long day.', ...BANK]) assert(!nags(t), t);
assert(same('So how was your day at work?', 'How was work today?') || same('Tell me about your trip to Rome', 'So, tell me about that Rome trip')); assert(!same('I am craving fries.', 'That was a nice bank shot.'));
for (let i = 0; i < BANK.length; i++) for (let j = 0; j < i; j++) assert(!same(BANK[i], BANK[j]), BANK[i] + ' / ' + BANK[j]);
const b = bag({ a: ['1', '2', '3'] }); let prev = ''; for (let i = 0; i < 60; i++) { const x = b('a'); assert.notEqual(x, prev); prev = x; }
// one open question at a time, more room each time you don't answer, back to normal when you do
const m = new Mind(); m.spoke('What is your favourite film?'); assert(m.repeats('Do you like rain?')); assert(!m.repeats('I like rain.')); const r0 = m.room; m.spoke('I like rain.'); assert(m.room > r0); m.heard('Alien, easily the best one'); assert.equal(m.room, 12); assert(!m.open); assert.equal(m.next().kind, 'follow'); assert(m.next().ask.includes('Alien'));
// ---- ten minutes at the table with somebody who never answers, and a brain that loves to repeat itself
async function play({ answers = false, brain, kept }) {
  const out = [], hist = []; let users = [{ t: 'I started learning the piano last week' }];
  const app = { brain: () => brain ? 'x' : 'demo', busy: () => false, think: async q => { out.asked = (out.asked || 0) + 1; return brain(q); }, say: async l => { out.push({ t: Math.round(talk.t), l: plain(l) }); }, heard: () => ({ n: users.length, text: users.at(-1).t, her: hist.at(-1) || '', fresh: true }), topics: () => [{ id: 'know:tea', text: 'something you know about them: they love green tea.' }, { id: 'joke:duck', text: 'a joke you two share: the duck in charge.' }] };
  const talk = new Talk({ app: () => app, mic: () => false, remember: l => hist.push(plain(l)) }, () => true, kept, () => { }); const step = async s => { for (let i = 0; i < s * 4; i++) { talk.tick(.25); if (i % 6 === 0 && talk.wants({ calm: true })) await talk.remark('Quiet.', { calm: true }); } };
  for (let i = 0; i < 24; i++) { await step(25); if (answers && i % 4 === 3) users.push({ t: 'message number ' + i + ' about gardens and tomatoes ' + i }); if (talk.wants({})) await talk.remark('Just now: they missed.', {}); }
  return { out, talk };
}
const parrot = () => { const L = ['[curious] Am I taking too long?', '[curious] So how is the piano going?', '[playful] Are you still thinking?', '[curious] So, how is the piano going now?']; let i = 0; return () => L[i++ % L.length]; };
let { out } = await play({ brain: parrot() }); const L = out.map(x => x.l);
assert.equal(new Set(L).size, L.length, 'never the same line twice'); assert(!L.some(nags)); assert(L.filter(x => x.includes('?')).length <= 1, L.join(' | ')); assert(L.length >= 7 && L.length <= 22, 'lines ' + L.length);
if (process.argv[2]) { console.log('\nNEW, nobody answers, stubborn brain:'); out.forEach(x => console.log(`  ${Math.floor(x.t / 60)}:${String(x.t % 60).padStart(2, '0')}  ${x.l}`)); }
let k = 0; const kinds = []; const good = q => { kinds.push(/were talking about this/.test(q) ? 'your topic' : /comes back to you/.test(q) ? 'memory' : /Think out loud/.test(q) ? 'thinking on' : /just happened/.test(q) ? 'shot' : 'own thought'); return `[happy] Thought ${['apple', 'river', 'candle', 'velvet', 'thunder', 'marble', 'lantern', 'pepper', 'violin', 'harbor', 'comet', 'pillow', 'garden', 'anchor', 'ribbon', 'walnut', 'copper', 'meadow', 'puzzle', 'saddle', 'magnet', 'walrus', 'tunnel', 'orchid', 'pickle', 'bucket', 'helmet', 'jigsaw', 'kettle', 'locket'][k++ % 30]} ${k}.`; };
({ out } = await play({ brain: good, answers: true })); assert.equal(new Set(out.map(x => x.l)).size, out.length); assert(kinds[0] === 'your topic' && new Set(kinds).size >= 4, kinds.join()); if (process.argv[2]) console.log('\nideas she used with a normal brain, you answer now and then:', kinds.join(', '));
({ out } = await play({ brain: null })); assert(out.length >= 6 && new Set(out.map(x => x.l)).size === out.length);
console.log('Pool mind checks passed');
