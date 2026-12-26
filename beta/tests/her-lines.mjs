import test from 'node:test';
import assert from 'node:assert/strict';
const box = new Map(); globalThis.localStorage ??= { getItem: k => box.get(k) ?? null, setItem: (k, v) => box.set(k, v) };
globalThis.matchMedia ??= () => ({ matches: false });
const { tidy, parse, fitting, moment, brief, refresh, said } = await import('../her-lines.js'), { sayings, setRows } = await import('../profile.js');
const x = (more = {}) => ({ id: 'eve', lang: 'English', feeling: 'She likes you.', titles: ['Strangers', 'Friends'], ways: ['friend', 'crew'], PATHS: { friend: { tiers: ['Stranger', 'Buddy'] }, crew: { tiers: ['Stranger', 'Partner'] } }, person: { name: 'Eve', persona: 'Dry.', style: 'Short.' },
  bond: { stage: 2, rel: { trust: 60, streak: 4, msgs: 50, nickname: 'Sam' }, mem: [{ text: 'Has an interview on Friday' }] }, paths: { s: { tier: { friend: 2, crew: 1, romance: 1 } } }, quest: { text: 'Tell her a story', done: false },
  life: { world: { threads: [{ title: 'Garage', state: 'still leaking' }], secrets: [{ text: 'SHE STOLE THE CAR', told: false }] }, day: { mood: 'restless', evening: 'fixing the roof' } }, diary: { text: 'A long day.' }, lastTalk: 0, recent: [{ role: 'user', content: 'hey [happy]' }], ...more });
const at = new Date(2026, 11, 26, 19).getTime();

test('a line is made to fit the paint, whatever the AI sends', () => {
  assert.equal(tidy('How did the *interview* go?'), 'How did the *interview* go?'); assert.equal(tidy('[happy] “You **again**?” 😊'), 'You *again?*'); assert.equal(tidy('*interview*?'), '*interview?*'); assert.equal(tidy('¿*Otra* vez tú?'), '*¿Otra* vez tú?'); assert.equal(tidy('today was*chaos*'), 'today was *chaos*');
  assert.equal(tidy('*everything is marked here*'), 'everything is marked here'); assert.equal(tidy('one * star'), 'one star'); assert.equal(tidy('You gained 5 XP *today*'), ''); assert.equal(tidy('This one is much too long to ever fit on her picture'), ''); assert.equal(tidy('...'), ''); assert.equal(tidy(null), '');
  for (const l of ['How did the *interview* go?', '*¿Otra* vez tú?', 'Heute war *Chaos*', '*Finally.* You are here']) { const w = setRows(tidy(l)).flat(); assert.ok(w.some(v => v.hot) && !w.some(v => v.t.includes('*'))); assert.ok(w.filter(v => v.hot).length <= 2, l); }
});
test('her answer is read even with words around it, without doubles and with one challenge at most', () => {
  const r = parse('Sure!\n```json\n[{"line":"Today was *chaos*","about":"day"},{"line":"today was chaos!","about":"day"},{"line":"Still *waiting*","about":"challenge"},{"line":"Your *turn*","about":"challenge"},{"line":"You *again?*","about":"nonsense"}]\n```', ['You *old* thing']);
  assert.deepEqual(r.map(e => e.about), ['day', 'challenge', 'other']); assert.deepEqual(parse('no idea'), []); assert.deepEqual(parse('["You *old* thing"]', ['you old thing']), []);
});
test('a line only shows while it is true', () => {
  const k = { ...moment(x(), at), list: ['you', 'day', 'time', 'away', 'challenge', 'secret'].map(about => ({ t: about, about })) }, see = (more, t = at) => fitting(k, moment(x(more), t));
  assert.equal(see().length, 6); assert.ok(!see({ quest: { text: 'Tell her a story', done: true } }).includes('challenge')); assert.ok(!see({ quest: { text: 'Another', done: false } }).includes('challenge'));
  assert.ok(!see({}, at + 4 * 36e5).includes('time')); assert.deepEqual(see({}, at + 864e5), ['you', 'secret']); assert.deepEqual(see({ lang: 'German' }), []);
  assert.deepEqual(see({ bond: { ...x().bond, rel: { ...x().bond.rel, msgs: 0 } } }), []);   // her memory was reset
});
test('what she is told: the facts, never the secret itself, no flirting between friends', () => {
  const b = brief(x(), ['Old *one*'], at), all = b.system + b.input; assert.ok(!/STOLE/.test(all)); assert.match(b.input, /youHaveASecretTheyDontKnow/); assert.match(b.input, /interview/); assert.match(b.input, /still leaking/); assert.match(b.system, /no flirting/); assert.match(b.system, /Old one/); assert.ok(!b.input.includes('[happy]')); JSON.parse(b.input);
  assert.match(brief(x({ ways: ['friend', 'crew', 'romance'], paths: { s: { tier: { friend: 2, crew: 1, romance: 3 } } } }), [], at).system, /light flirting/); assert.match(brief(x({ lang: 'German' }), [], at).system, /Write in German/);
  assert.ok(brief(x({ life: { world: null, day: null }, diary: null, bond: { stage: 1, rel: { trust: 50, streak: 0, msgs: 0, nickname: '' }, mem: [] }, recent: [] }), [], at).input.length > 50);   // a brand new character
});
test('one request a day, none without an AI, and the app\'s own lines when it fails', async () => {
  let n = 0; const good = JSON.stringify([1, 2, 3, 4, 5].map(i => ({ line: `Thought *number* ${'abcde'[i - 1]}`, about: 'you' }))), y = x({ id: 'a', ask: async () => { n++; return good; } });
  assert.equal(await refresh(x({ id: 'z', ask: null })), false); assert.equal(await refresh(y, () => false), false); assert.equal(n, 0);
  assert.equal(await refresh(y), true); assert.equal(await refresh(y), false); assert.equal(n, 1); assert.equal(said(y).length, 5); assert.ok(sayings(y)[0].own); assert.ok(sayings({ ...y, quest: { done: true } }).some(l => !l.own && /did/.test(l.t)));
  let bad = 0; const z = x({ id: 'b', ask: async () => { bad++; throw Error('offline'); } }); assert.equal(await refresh(z), false); assert.equal(await refresh(z), false); assert.equal(bad, 1); assert.ok(sayings(z).length > 1 && sayings(z).every(l => !l.own));
});
