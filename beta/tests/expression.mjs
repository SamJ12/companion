// V6.4 expression layer: brain tags -> one Expression per line -> what each voice performs.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as X from '../expression.js';

// The app's own reply parser, taken from the pinned bundle, so the test runs the real pipeline.
const base = readFileSync(new URL('../base.js', import.meta.url), 'utf8');
const src = base.slice(base.indexOf('function E3('), base.indexOf('function o6('));
const E3 = new Function('eo', src + 'return E3;')(X.FACES);
const parse = reply => X.lines(E3(X.pre(reply)));

const tricky = [
  '[surprised] Wait, really? [very happy] [laughs] Okay, that is AMAZING. [thoughtful] Hmm… I kind of saw it coming.',
  '[softly] [sad] [sighs] I miss her too. [pause] Some days are just heavy. [laughs]',
  '[slightly nervous, hesitant] [um] So, uh… I was wondering — no, forget it. [embarrassed] [giggles] [gesture:wave] [bond:fun=1]',
  '[happy] Ha, nice try! [playful] [whispers] But the NASA thing? I KNOW you made that up. [smiles] [moves: talk: ok | play: no]',
  'Plain reply with no tags at all.',
  '[curious] What did you do next? [pause] Tell me everything. [dance]',
  '[excitedly] Oh my god! [laughing nervously] That is so you.',
  '[She leans closer] [warmly] You came back. [long pause] I am glad.',
  '[very angry] Stop. [deep breath] [calm] Okay. Let us talk.',
  '[happy][laughs][laughs][chuckles][giggles] Too many sounds here!',
  '[tired] [yawns] It is late… [sleepy] [softly] Goodnight. [choices: night | stay]',
  '[sad] [crying] I cannot believe it. [sniffles] Thank you for staying.',
  '[joy] Yes! [sorrow] But no. [anger] Ugh. [calm] Fine.',
  '[happy] Text with a *wink* action and [unknown thing that is long] inside.',
  '[shouts] HEY! [laughs] Over here!',
  '[happy] Hello [laughs]',
];

test('tags never reach the words that are spoken or shown', () => {
  for (const reply of tricky) {
    X.reset();
    for (const line of parse(reply)) {
      const e = line.expr;
      assert.equal(line.text, e.text);
      assert.doesNotMatch(line.text, /[\[\]<>\u2045\u2046*]/, reply);
      for (const out of [X.plain(e), X.openai(e).input, X.deepgram(e).text, X.device(e).text, X.eleven(e, {model: 'eleven_multilingual_v2'}).text, X.gemini(e, {model: 'gemini-2.5-flash-preview-tts'}).text])
        assert.doesNotMatch(out, /[\[\]<>\u2045\u2046]/, reply + ' -> ' + out);
      // the tagged forms contain only tags the adapters wrote, never the brain's raw markers
      for (const out of [X.eleven(e).text, X.fish(e), X.gemini(e, {model: 'gemini-3.8-flash-tts'}).text]) assert.doesNotMatch(out, /[\u2045\u2046]/);
      assert.ok(X.FACES.includes(line.emotion));
    }
  }
});

test('feelings, strength, delivery, sounds and their positions', () => {
  X.reset();
  const [a, b, c] = parse(tricky[0]);
  assert.deepEqual([a.emotion, a.expr.feeling], ['surprised', 'surprised']);
  assert.equal(b.text, 'Okay, that is AMAZING.');
  assert.equal(b.expr.feeling, 'happy');
  assert.ok(b.expr.intensity >= .85);
  assert.deepEqual(b.expr.events, [{type: 'laugh', at: 0}]);
  assert.deepEqual(b.expr.emphasis.map(m => m.word), ['AMAZING']);
  assert.equal(c.expr.feeling, 'thoughtful');
  assert.equal(c.emotion, 'neutral');
  X.reset();
  const [s] = parse(tricky[1]);
  assert.equal(s.text, 'I miss her too. Some days are just heavy.');
  assert.equal(s.expr.delivery, 'soft');
  assert.deepEqual(s.expr.events.map(v => v.type), ['sigh', 'pause']);
  assert.equal(s.expr.events[1].at, 'I miss her too.'.length);
  assert.ok(s.expr.speed < 1);
  X.reset();
  const [n] = parse(tricky[2]);
  assert.equal(n.text, 'Um, so, uh… I was wondering — no, forget it.');
  assert.equal(n.expr.feeling, 'nervous');
  assert.ok(n.expr.intensity <= .3);
  assert.equal(n.expr.delivery, 'hesitant');
  assert.deepEqual(parse(tricky[2]).actions, ['gesture:wave']);
  X.reset();
  const lines = parse(tricky[3]);
  assert.equal(lines[1].expr.delivery, 'whisper');
  assert.deepEqual(lines[1].expr.emphasis.map(m => m.word), ['KNOW']);     // NASA is an acronym, not stress
  assert.equal(parse(tricky[5]).actions[0], 'dance');
  assert.deepEqual(parse(tricky[12]).map(l => l.emotion), ['happy', 'sad', 'angry', 'relaxed']);
});

test('variety and taste: no laughing at sad news, no sound twice in a row, a laugh is not in every reply', () => {
  X.reset();
  assert.ok(!parse(tricky[1]).some(l => l.expr.events.some(v => v.type === 'laugh')));
  X.reset();
  const [many] = parse(tricky[9]);
  assert.deepEqual(many.expr.events.map(v => v.type), ['laugh']);
  assert.ok(parse('[happy] [chuckles] Okay.')[0].expr.events.length === 0, 'laughed last reply, mild line: no laugh');
  assert.ok(parse('[very happy] [laughs] Stop it!')[0].expr.events.length === 1, 'genuinely funny: allowed');
  X.reset();
  assert.ok(!parse(tricky[11]).some(l => l.expr.events.some(v => /laugh|giggle|chuckle/.test(v.type))));
});

test('natural rhythm between lines and emotional continuity for the next reply', () => {
  X.reset();
  const t0 = 1e12;
  const lines = X.lines(E3(X.pre(tricky[0])), t0);
  assert.equal(lines[0].expr.gap, 0);
  assert.ok(lines[1].expr.gap >= .3, 'a beat after a question');
  assert.match(X.carry(t0 + 1000), /thoughtful/);
  assert.equal(X.carry(t0 + 16 * 60e3), '', 'a mood from long ago does not linger');
  X.reset();
  const [, after] = parse('[happy] Hi. [long pause] [sad] I have news.');
  assert.ok(after.expr.gap >= 1, 'a long pause between lines is real silence');
});

test('each voice gets the expression in its own form', () => {
  X.reset();
  const [, laugh] = parse(tricky[0]);
  const e = laugh.expr;
  assert.equal(X.eleven(e).text, '[very happy] [laughs] Okay, that is AMAZING.');
  assert.equal(X.eleven(e).model_id, 'eleven_v4_turbo');
  assert.deepEqual(Object.keys(X.eleven(e).voice_settings), ['stability', 'similarity_boost']);
  const v2 = X.eleven(e, {model: 'eleven_multilingual_v2'});
  assert.equal(v2.text, 'Okay, that is amazing.');
  assert.ok(v2.voice_settings.style > .35 && v2.voice_settings.stability < .35, 'strong feeling: more expressive settings');
  assert.match(X.fish(e), /^\[very happy\] \[laughing\] Okay, that is \[emphasis\] amazing\.$/);
  const o = X.openai(e);
  assert.equal(o.input, 'Okay, that is amazing.');
  assert.match(o.instructions, /very happy.*Begin with a short, genuine laugh.*Stress the word "amazing"/);
  assert.deepEqual(X.gemini(e, {model: 'gemini-3.8-flash-tts'}), {text: '<laugh> Okay, that is amazing.', style: 'very happy, natural and conversational'});
  assert.equal(X.gemini(e, {model: 'gemini-3.1-flash-tts-preview'}).text, '[very happy] [laughs] Okay, that is amazing.');
  X.reset();
  const [sad] = parse(tricky[1]);
  assert.equal(X.deepgram(sad.expr, {voice: 'aura-2-thalia-en'}).speed, .9);
  assert.equal(X.deepgram(sad.expr, {voice: 'aura-2-celeste-fr'}).speed, null, 'speed only where Aura-2 supports it');
  assert.equal(X.deepgram(sad.expr).text, 'I miss her too. … Some days are just heavy.');
  const d = X.device(sad.expr);
  assert.ok(d.rate < 1 && d.pitch < 1 && d.volume < 1);
  assert.match(X.gemini(sad.expr, {model: 'gemini-3.8-flash-tts'}).style, /sad, soft and gentle, a little slow/);
  assert.equal(X.fish(X.fromText('Hello there.', 'neutral'), {flirty: true}), '[soft tone][warm, flirty and a little teasing] Hello there.');
});

// ---- the voice engine itself, with every provider faked at the network
const calls = [];
globalThis.window = globalThis;
globalThis.requestAnimationFrame = () => 0;
globalThis.AudioContext = class { constructor() { this.state = 'running'; this.sampleRate = 24000; }
  resume() { return Promise.resolve(); }
  decodeAudioData(b, ok) { ok({duration: 1, length: 24000, numberOfChannels: 1, sampleRate: 24000, getChannelData: () => new Float32Array(24000)}); }
  createBuffer(c, n, rate) { return {duration: n / rate, length: n, numberOfChannels: c, sampleRate: rate, getChannelData: () => new Float32Array(n)}; } };
globalThis.WebSocket = class { constructor(url) { calls.push({url}); this.url = url; setTimeout(() => {
  if (/speed=/.test(url) && globalThis.refuseSpeed) return this.onerror?.();
  this.onopen?.(); this.onmessage?.({data: new ArrayBuffer(480)}); this.onmessage?.({data: JSON.stringify({type: 'Flushed'})}); }, 0); }
  send(m) { calls.push({ws: m}); } close() {} };
let reply = () => ({ok: true, status: 200, json: async () => ({audio_base64: 'AAAA', alignment: null, candidates: [{content: {parts: [{inlineData: {data: 'AAAA', mimeType: 'audio/L16;rate=24000'}}]}}]}), arrayBuffer: async () => new ArrayBuffer(8)});
globalThis.fetch = async (url, opts) => { const body = opts?.body ? JSON.parse(opts.body) : null; calls.push({url, body}); return reply(url, body); };
const {Voice} = await import('../voice.js');
const voice = engine => { const v = new Voice({setMouth() {}, setTalking() {}}); Object.assign(v.cfg, {engine, elevenKey: 'k', openaiKey: 'k', fishKey: 'k', googleKey: 'k', deepgramKey: 'k'}); v.ctx = new AudioContext(); return v; };

test('voice engine: real requests per provider, with graceful fallbacks', async () => {
  X.reset();
  const [, laugh] = parse(tricky[0]);
  const e = laugh.expr;
  // ElevenLabs: v4 Turbo with tags; an account without it falls back to Multilingual v2 and remembers
  calls.length = 0;
  let v = voice('eleven');
  await v.prepareCloud(e.text, e);
  assert.equal(calls[0].body.model_id, 'eleven_v4_turbo');
  assert.equal(calls[0].body.text, '[very happy] [laughs] Okay, that is AMAZING.');
  calls.length = 0;
  v = voice('eleven');
  reply = (url, body) => body.model_id === 'eleven_multilingual_v2' ? {ok: true, status: 200, json: async () => ({audio_base64: 'AAAA'})} : {ok: false, status: 400, json: async () => ({detail: {message: 'model not available'}})};
  await v.prepareCloud(e.text, e);
  assert.deepEqual(calls.map(c => c.body.model_id), ['eleven_v4_turbo', 'eleven_v3', 'eleven_multilingual_v2']);
  assert.equal(calls[2].body.text, 'Okay, that is amazing.');
  assert.equal(v.cfg.elevenModel, 'eleven_multilingual_v2');
  calls.length = 0;
  await v.prepareCloud(e.text, e);
  assert.equal(calls.length, 1, 'remembered: no repeated failing requests');
  // a bad key is not retried on other models
  calls.length = 0;
  v = voice('eleven');
  reply = () => ({ok: false, status: 401, json: async () => ({detail: {message: 'invalid key'}})});
  await assert.rejects(v.prepareCloud(e.text, e), /401/);
  assert.equal(calls.length, 1);
  reply = () => ({ok: true, status: 200, json: async () => ({candidates: [{content: {parts: [{inlineData: {data: 'AAAA', mimeType: 'audio/L16;rate=24000'}}]}}]}), arrayBuffer: async () => new ArrayBuffer(8)});
  // OpenAI: instructions next to the words
  calls.length = 0;
  v = voice('openai');
  await v.prepareCloud(e.text, e);
  assert.equal(calls[0].body.input, 'Okay, that is amazing.');
  assert.match(calls[0].body.instructions, /laugh/);
  // Fish: cues inside the text
  calls.length = 0;
  v = voice('fish'); v.tone = 'happy';
  await v.prepareCloud(e.text, e);
  assert.match(calls[0].body.text, /^\[very happy\] \[laughing\]/);
  // Gemini 3.8: style annotation; a model that refuses it is asked plainly once
  calls.length = 0;
  v = voice('google');
  await v.prepareCloud(e.text, e);
  assert.deepEqual(calls[0].body.contents[0].parts[0], {text: '<laugh> Okay, that is amazing.', speech_metadata: {style: 'very happy, natural and conversational'}});
  calls.length = 0;
  v = voice('google');
  const ok = reply;
  reply = (url, body) => body.contents[0].parts[0].speech_metadata ? {ok: false, status: 400, json: async () => ({error: {message: 'unknown field'}})} : ok();
  await v.prepareCloud(e.text, e);
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[1].body.contents[0].parts[0], {text: 'Okay, that is amazing.'});
  assert.equal(v.cfg.googleModel, 'gemini-3.8-flash-tts');
  reply = ok;
  // Deepgram: pacing as speed; refused -> plain request, then never again
  X.reset();
  const [sad] = parse(tricky[1]);
  calls.length = 0;
  v = voice('deepgram');
  await v.prepareCloud(sad.expr.text, sad.expr);
  assert.match(calls[0].url, /speed=0\.9/);
  assert.match(JSON.parse(calls[1].ws).text, /I miss her too\. … Some days/);
  calls.length = 0;
  globalThis.refuseSpeed = true;
  v = voice('deepgram');
  await v.prepareCloud(sad.expr.text, sad.expr);
  assert.ok(v.cfg.deepgramNoSpeed);
  const urls = calls.filter(c => c.url).map(c => c.url);
  assert.match(urls[0], /speed=/);
  assert.doesNotMatch(urls.at(-1), /speed=/);
  globalThis.refuseSpeed = false;
});

test('prefetched audio is matched by words AND delivery', () => {
  const v = voice('openai');
  const a = X.fromText('Okay.', 'happy'), b = X.fromText('Okay.', 'sad');
  assert.notEqual(v.preKey('Okay.', 'happy', a), v.preKey('Okay.', 'happy', b));
  assert.equal(v.preKey('Okay.', 'happy', a), v.preKey('Okay.', 'happy', X.fromText('Okay.', 'happy')));
});

test('a delivery written just before the next feeling belongs to the next line', () => {
  X.reset();
  const lines = parse('[very happy] Okay, that is great. [softly] [thoughtful] Hmm… I saw it coming.');
  assert.equal(lines[0].expr.delivery, null);
  assert.equal(lines[1].expr.delivery, 'soft');
  assert.equal(lines[1].expr.feeling, 'thoughtful');
});
