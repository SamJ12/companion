// V6.5 scene style: backgrounds painted in the character's own world's art style, with no extra AI request.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../scene-style.js';

const mem = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) }; };
const toon = { vrm: {}, realistic: false }, pbr = { vrm: {}, realistic: true };

test('the medium comes from the character\'s own words first', () => {
  assert.equal(S.fromWords('A cheerful anime girl from a magical girl series'), 'anime');
  assert.equal(S.fromWords('Hu Tao from Genshin Impact'), 'anime');
  assert.equal(S.fromWords('Geralt, a witcher from the video game series'), 'game');
  assert.equal(S.fromWords('A knight from a retro 16-bit pixel art game'), 'pixel');
  assert.equal(S.fromWords('Spider-Man, Marvel superhero'), 'comic');
  assert.equal(S.fromWords('A Pixar style animated movie character'), 'cartoon');
  assert.equal(S.fromWords('A realistic woman, an actress from Berlin'), 'realistic');
  assert.equal(S.fromWords('Warm, playful and a little teasing.'), null);
});

test('without words, the 3D model decides: toon shading is anime, PBR is realistic', () => {
  const shibu = { name: 'Shibu', persona: 'Warm, playful and a little teasing.' };
  assert.equal(S.decide(shibu, toon, 'shibu', mem()).medium, 'anime');
  assert.equal(S.decide(shibu, pbr, 'lucia', mem()).medium, 'realistic');
  assert.equal(S.decide(shibu, null, 'x', mem()).medium, 'realistic');
});

test('the existing scene request names the medium once per character; no extra request', async () => {
  const store = mem(), asks = [];
  const person = { name: 'Asuka', persona: 'Pilot of Unit-02, proud and fiery.' };
  const ask = async (system, msg) => { asks.push(system); return /MEDIUM/.test(system) ? 'MEDIUM: anime\nA quiet seaside city street at sunset, power lines overhead, warm orange light on the asphalt, cicadas, a vending machine glowing on the right.' : 'A rooftop at night under a sky full of stars, a water tank on the left, city lights far below, cool blue light on concrete.'; };
  const a = await S.prompt('a city street', { person, avatar: pbr, id: 'asuka', ask, store });
  assert.equal(a.medium, 'anime', 'the AI knows the source world better than the model shading');
  assert.match(a.prompt, /^Anime background art/);
  assert.doesNotMatch(a.prompt, /MEDIUM/);
  assert.match(a.prompt, /seaside city street/);
  const b = await S.prompt('a rooftop', { person, avatar: pbr, id: 'asuka', ask, store });
  assert.equal(asks.length, 2, 'one request per scene, as before');
  assert.doesNotMatch(asks[1], /MEDIUM/, 'not asked again');
  assert.equal(b.medium, 'anime');
  // the character's description changes: asked again
  const c = await S.prompt('a rooftop', { person: { ...person, persona: 'Now a different person.' }, avatar: pbr, id: 'asuka', ask, store });
  assert.match(asks[2], /MEDIUM/);
  assert.equal(c.medium, 'anime');
});

test('unknown source or a broken reply falls back safely; prompts stay under the relay limit', async () => {
  const store = mem();
  const r = await S.prompt('a park', { person: { name: 'Mia', persona: 'An original character.' }, avatar: toon, id: 'mia', ask: async () => 'MEDIUM: unknown\nA small park with a pond in the centre, gravel paths, oak trees on both sides, soft morning light.', store });
  assert.equal(r.medium, 'anime');
  const off = await S.prompt('a beach', { person: { name: 'Sam', persona: 'x' }, avatar: pbr, id: 'sam', ask: async () => { throw Error('offline'); }, store });
  assert.equal(off.medium, 'realistic');
  assert.match(off.prompt, /^Photorealistic background plate/);
  assert.match(off.prompt, /a beach/);
  const long = await S.prompt('x'.repeat(5000), { id: 'z', store });
  assert.ok(long.prompt.length < 2000);
});
