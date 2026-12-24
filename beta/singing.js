// V6.13.15 Singing: she learns a song of yours and sings it in her own voice.
//
// The part of the song the dance uses goes to a private GitHub repository of yours, together with a few seconds of her own
// voice. A free machine there (tools/sing/sing.py) takes the singer out of the music and sings the same melody, with the same
// timing, in her voice: first the hook (about ten minutes), then the whole song (up to half an hour). Two tracks come back, the music and her singing, plus the time of every word for her mouth. They are
// played on top of each other, each with its own volume. The copies on GitHub are removed as soon as the song is here.
// Songs are learned per voice: another character, or another voice, learns it again.
import { records } from './storage.js?v=535';
import { score, pose } from './articulation.js';

const API = 'https://api.github.com', REPO = 'companion-songs', FILE = '.github/workflows/sing.yml', DB = 'settings/singing', SR = 44100, LIMIT = 75 * 60e3;
export const KEY_URL = 'https://github.com/settings/personal-access-tokens/new?name=Companion+songs&description=Lets+Companion+teach+her+your+songs&expires_in=366&contents=write&actions=write&workflows=write';
export const REPO_URL = `https://github.com/new?name=${REPO}&visibility=private&description=Songs+she+is+learning`;
const WORKFLOW = `name: Learn a song
# Made by the Companion app. The work itself is described in SamJ12/companion.
run-name: "Song \${{ inputs.id }}"
on:
  workflow_dispatch:
    inputs:
      id: { description: "Which song", required: true }
permissions:
  contents: write
jobs:
  sing:
    uses: SamJ12/companion/.github/workflows/learn-song.yml@main
    with: { id: "\${{ inputs.id }}" }
`;
// what she reads once, so the machine knows how she sounds: many different sounds, a lively but natural voice
const SAMPLE = 'Okay, are you ready? I love this song. When the music starts, I just close my eyes and let it carry me away. We could stay here all night, you and me, dancing and laughing until the morning comes. Come on, sing it with me!';
const WHY = {
  'no-singing': 'I can\'t hear anyone singing in this one, so there is nothing for her to sing.', 'bad-audio': 'That song could not be read. Try adding it again as an MP3, M4A or WAV.',
  'bad-voice': 'Her voice sample came out too short. Try again.', failed: 'GitHub could not finish this song. Try again.',
};
const wait = ms => new Promise(r => setTimeout(r, ms));
class Say extends Error { }   // a message made for the user

/* ---------- small, testable pieces ---------- */
export const hash = s => { let a = 5381, b = 52711; for (const c of String(s)) { const n = c.codePointAt(0); a = (a * 33 ^ n) >>> 0; b = (b * 31 ^ n) >>> 0; } return a.toString(36) + b.toString(36); };
export function wav(chs, from, to) {
  const n = to - from, k = chs.length, v = new DataView(new ArrayBuffer(44 + n * k * 2)), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + n * k * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, k, true); v.setUint32(24, SR, true); v.setUint32(28, SR * k * 2, true); v.setUint16(32, k * 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * k * 2, true);
  const out = new Int16Array(v.buffer, 44); for (let c = 0; c < k; c++) for (let i = 0, d = chs[c]; i < n; i++) { const s = d[from + i] || 0; out[i * k + c] = Math.max(-1, Math.min(1, s)) * 32767; }
  return v.buffer;
}
// Her mouth, from the words and their real times. In singing the consonants stay short and the vowels are held.
const latin = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/æ/gi, 'ae').replace(/ø/gi, 'o').toLowerCase().replace(/[^a-z]/g, '');
const VOWEL = new Set(['aa', 'ee', 'ih', 'oh', 'ou']);
export function mouth(words) {
  const frames = [];
  for (let i = 0; i < words.length; i++) {
    const [raw, a, z] = words[i], text = latin(raw), b = Math.min(z, words[i + 1]?.[1] ?? z); if (!text || b - a < .03) continue;
    const ps = score(text).frames.map(f => f.p).filter(Boolean), vs = ps.filter(p => VOWEL.has(p)).length; if (!ps.length) continue;
    const c = vs ? Math.min(.085, (b - a) * .45 / Math.max(1, ps.length - vs)) : (b - a) / ps.length, v = vs ? (b - a - c * (ps.length - vs)) / vs : 0;
    let t = a; for (const p of ps) { const d = VOWEL.has(p) ? v : c; frames.push({ t, d, i, p }); t += d; }
  }
  return frames;
}
export function levels(d, rate) {
  const hop = Math.round(rate / 100), out = new Float32Array(Math.ceil(d.length / hop)); let top = 1e-4;
  for (let i = 0; i < out.length; i++) { let s = 0, n = 0; for (let j = i * hop; j < Math.min(d.length, (i + 1) * hop); j += 2) { s += d[j] * d[j]; n++; } out[i] = Math.sqrt(s / Math.max(1, n)); if (out[i] > top) top = out[i]; }
  for (let i = 0; i < out.length; i++) out[i] /= top; return out;
}
const b64 = buf => new Promise((ok, bad) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(',')[1]); f.onerror = () => bad(f.error); f.readAsDataURL(new Blob([buf])); });

/* ---------- everything else needs the app ---------- */
export function create({ db, voice, avatar, unlock, quiet, music }) {
  let data = { key: '', owner: '', branch: '', jobs: {}, have: {} }, listen = () => { }, line = Promise.resolve(), timer = 0, checking = false;
  const loaded = records('readonly', s => s.get(DB)).then(d => { if (d && typeof d === 'object') data = { ...data, ...d }; for (const [k, j] of Object.entries(data.jobs)) if (!j.sent) delete data.jobs[k]; if (Object.keys(data.jobs).length) later(2000); listen(); }).catch(() => { });
  const save = () => records('readwrite', s => s.put(data, DB)).catch(() => { });
  const put = (k, v) => records('readwrite', s => s.put(v, k)), del = k => records('readwrite', s => s.delete(k)).catch(() => { });

  // which voice she has right now
  const LENT = { fish: ['fishKey', 'fishVoice'], elevenlabs: ['elevenKey', 'elevenVoice'], eleven: ['elevenKey', 'elevenVoice'], openai: ['openaiKey', 'openaiVoice'], deepgram: ['deepgramKey', 'deepgramVoice'], google: ['googleKey', 'googleVoice'] };
  const who = () => { const c = voice.cfg || {}, l = LENT[c.engine]; return l && c[l[0]] ? hash(c.engine + '|' + String(c[l[1]] || '').trim()) : ''; };
  const id = song => song.uid + '/' + who();

  async function api(path, opt = {}) {
    let r; try { r = await fetch(API + path, { cache: 'no-store', ...opt, headers: { Accept: opt.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', Authorization: 'Bearer ' + (opt.key || data.key) }, body: opt.body ? JSON.stringify(opt.body) : undefined }); }
    catch { const e = new Say('No connection to GitHub. Try again.'); e.offline = true; throw e; }
    if (r.ok) return opt.raw ? r : r.status === 204 ? null : r.json();
    const e = new Say(r.status === 401 ? 'GitHub says the key is wrong or has expired. Add a new one.' : r.status === 403 || r.status === 429 ? 'GitHub said no. The key needs Contents, Actions and Workflows on "Read and write".' : `GitHub did not accept it (${r.status}). Try again.`); e.status = r.status; throw e;
  }
  const at = p => `/repos/${data.owner}/${REPO}${p}`;

  // The key is checked before it is kept, and the repository has to be private: your songs are nobody else's business.
  async function connect(key) {
    key = key.trim(); if (!/^(github_pat_|gh[a-z]_)\w+$/.test(key)) throw new Say('That does not look like a GitHub key. It starts with github_pat_.');
    const me = await api('/user', { key }); let r;
    try { r = await api(`/repos/${me.login}/${REPO}`, { key }); } catch (e) { throw e.status === 404 ? new Say(`The key can't see "${REPO}". Make the repository first, then choose it when you make the key.`) : e; }
    if (!r.private) throw new Say(`"${REPO}" is public. Make it private on GitHub first, so nobody else can hear your songs.`);
    const path = `/repos/${me.login}/${REPO}/contents/${FILE}`; let old = null;
    try { old = await api(path, { key }); } catch (e) { if (e.status !== 404) throw e; }
    const content = btoa(WORKFLOW);
    if (!old || old.content.replace(/\s/g, '') !== content) await api(path, { key, method: 'PUT', body: { message: 'She can learn songs here', content, ...(old ? { sha: old.sha } : {}) } });
    Object.assign(data, { key, owner: me.login, branch: r.default_branch || 'main' }); await save(); listen();
  }

  /* ---------- learning ---------- */
  async function sample() {
    const k = 'sing/voice/' + who(), old = await records('readonly', s => s.get(k)).catch(() => null); if (old) return old;
    let got; try { got = await voice.prepareCloud(SAMPLE); } catch (e) { throw new Say('Her voice could not be recorded: ' + String(e.message || e).slice(0, 120)); }
    const b = await render(got.buf, 1), d = b.getChannelData(0), w = wav([d], 0, Math.min(d.length, SR * 20)); if (d.length < SR * 4) throw new Say(WHY['bad-voice']);
    await put(k, w).catch(() => { }); return w;
  }
  const Off = () => window.OfflineAudioContext || window.webkitOfflineAudioContext;
  async function render(buf, ch) { const o = new (Off())(ch, Math.ceil(buf.duration * SR), SR), s = o.createBufferSource(); s.buffer = buf; s.connect(o.destination); s.start(); return o.startRendering(); }
  async function part(song) {   // exactly the stretch that is danced to, cut from the same decoded sound the beat was found in
    const rec = await db.get('rh:' + song.uid); if (!rec?.blob) throw new Say(WHY['bad-audio']); const ab = await rec.blob.arrayBuffer(), o = new (Off())(2, SR, SR);
    let b; try { b = await new Promise((ok, bad) => { const p = o.decodeAudioData(ab, ok, bad); if (p?.then) p.then(ok, bad); }); } catch { throw new Say(WHY['bad-audio']); }
    const c = rec.an?.clip || { s: 0, len: b.duration }, a = Math.round(c.s * SR), z = Math.min(b.length, a + Math.round(Math.min(c.len, 99) * SR)); return wav(b.numberOfChannels > 1 ? [b.getChannelData(0), b.getChannelData(1)] : [b.getChannelData(0)], a, z);
  }
  async function send(j, song) {
    const step = (s, p) => { j.step = s; j.p = p; listen(); };
    step('Listening to her voice', .02); const v = await sample(); step('Getting the song ready', .05); await wait(30); let s = await part(song); j.sec = s.byteLength / SR / 4;
    step('Sending the song', .08); const blob = async b => (await api(at('/git/blobs'), { method: 'POST', body: { content: await b64(b), encoding: 'base64' } })).sha;
    const vs = await blob(v); step('Sending the song', .1); const ss = await blob(s); s = null;
    // its own branch without history, so removing it later leaves nothing behind
    const tree = await api(at('/git/trees'), { method: 'POST', body: { tree: [['song.wav', ss], ['voice.wav', vs]].map(([path, sha]) => ({ path, mode: '100644', type: 'blob', sha })) } });
    const c = await api(at('/git/commits'), { method: 'POST', body: { message: 'A song to learn', tree: tree.sha, parents: [] } });
    await api(at('/git/refs'), { method: 'POST', body: { ref: 'refs/heads/in-' + j.id, sha: c.sha } });
    for (let n = 0; ; n++) {   // a brand-new repository needs a few seconds before it knows its own jobs
      try { await api(at('/actions/workflows/sing.yml/dispatches'), { method: 'POST', body: { ref: data.branch, inputs: { id: j.id } } }); break; }
      catch (e) { if (n > 5 || !(e.status === 404 || e.status === 422)) throw e; await wait(4000); }
    }
    j.sent = Date.now(); j.step = ''; save(); listen(); later(45e3);
  }
  function learn(song) {
    const k = id(song); if (data.jobs[k]) return; const j = data.jobs[k] = { id: 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6).padEnd(4, '0'), title: song.title, step: 'Waiting', p: 0 }; listen();
    line = line.then(() => data.jobs[k] === j && send(j, song)).catch(e => { console.warn('Singing', e); if (data.jobs[k] === j) delete data.jobs[k]; tidy(j.id); if (e.status === 401) data.key = ''; save(); fail(song.uid, e instanceof Say ? e.message : 'She could not learn this song. Try again.'); });
  }
  const tidy = (...ids) => ids.forEach(i => ['in-', 'hook-', 'out-'].forEach(p => api(at('/git/refs/heads/' + p + i), { method: 'DELETE' }).catch(() => { })));
  let fail = () => { };
  function later(ms) { clearTimeout(timer); timer = setTimeout(look, ms); }
  async function look() {
    if (checking || document.hidden || !data.key) return; checking = true;
    try { for (const [k, j] of Object.entries(data.jobs)) if (j.sent) await collect(k, j); } finally { checking = false; }
    if (Object.values(data.jobs).some(j => j.sent)) later(15e3);
  }
  async function collect(k, j) {
    const over = why => { delete data.jobs[k]; save(); tidy(j.id); fail(k.split('/')[0], j.hook ? 'She only managed the hook of this song. That stays.' : why); };
    try {
      const file = async n => (await api(at(`/contents/${n}?ref=${from}-${j.id}`), { raw: true })); let info, from = 'out';
      const read = async () => { try { return await (await file('song.json')).json(); } catch (e) { if (e.status !== 404) throw e; } };
      info = await read(); if (!info && !j.hook) { from = 'hook'; info = await read(); }   // the hook is ready long before the whole song
      if (!info) {
        const runs = (await api(at('/actions/workflows/sing.yml/runs?per_page=20'))).workflow_runs || [], r = runs.find(x => x.display_title === 'Song ' + j.id);
        if (r?.status === 'completed' && r.conclusion !== 'success') return over(WHY.failed); if (r?.status === 'in_progress' && !j.began) { j.began = Date.parse(r.run_started_at) || Date.now(); save(); }
        if (Date.now() - j.sent > LIMIT) over('This took too long. Try again.'); return;
      }
      if (info.error) { if (info.error === 'no-singing') data.have[k] = 'none'; return over(WHY[info.error] || WHY.failed); }
      j.step = 'Bringing it home'; listen(); const old = j.hook && await records('readonly', s => s.get('sing/' + k)).catch(() => null), get = async n => new Blob([await (await file(n)).arrayBuffer()], { type: 'audio/flac' }), [m, v] = await Promise.all([old?.music || get('music.flac'), get('voice.flac')]);
      if (!data.jobs[k]) return;   // the song was removed meanwhile
      try { await put('sing/' + k, { music: m, voice: v, words: info.words || [], phrases: info.phrases || [], dur: info.dur, hook: info.part === 'hook' ? info.hook : null }); } catch { return over('No space left on this phone for her song.'); }
      if (from === 'hook') { j.hook = true; j.step = ''; data.have[k] = 'hook'; await save(); listen(); return; }
      delete data.jobs[k]; data.have[k] = 'yes'; await save(); tidy(j.id); listen();
    } catch (e) { j.step = ''; if (e.status === 401) { data.key = ''; save(); } if (!e.offline) console.warn('Singing', e); }   // tried again shortly
  }
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (Object.keys(data.jobs).length) later(1200); });

  /* ---------- singing ---------- */
  let now = null, turn = 0;
  const vol = { music: .8, voice: 1 };
  async function sing(song, { from = null, dance = null } = {}) {
    stop(); unlock(); const me = ++turn, k = id(song), ctx = voice.ctx; now = { k, wait: true }; listen();
    let rec, m, v; try { rec = await records('readonly', s => s.get('sing/' + k)); if (!rec) throw 0; [m, v] = await Promise.all([rec.music, rec.voice].map(async b => voice.decode(await b.arrayBuffer()))); }
    catch { if (turn === me) { now = null; delete data.have[k]; save(); fail(song.uid, 'Her song could not be opened. She needs to learn it again.'); } return; }
    if (turn !== me) return; voice.stop(); quiet(); await ctx.resume?.(); if (turn !== me) return;
    const mk = (b, g) => { const s = ctx.createBufferSource(), a = ctx.createGain(); s.buffer = b; a.gain.value = g; s.connect(a).connect(ctx.destination); return { s, a }; }, M = mk(m, 0), V = mk(v, vol.voice), an = ctx.createAnalyser(); an.fftSize = 1024; V.s.connect(an);
    const end = rec.hook ? rec.hook[1] + .7 : 1e9, start = from ?? Math.max(0, (rec.hook?.[0] ?? rec.phrases[0]?.[0] ?? 0) - 1.6), t0 = ctx.currentTime + .08, lag = Math.min(.2, ctx.outputLatency || ctx.baseLatency || 0), frames = mouth(rec.words), lv = levels(v.getChannelData(0), v.sampleRate), spec = new Uint8Array(an.frequencyBinCount), hz = ctx.sampleRate / an.fftSize;
    M.a.gain.setValueAtTime(0, t0); M.a.gain.linearRampToValueAtTime(vol.music, t0 + (start > .3 ? .5 : .02)); M.s.start(t0, start); V.s.start(t0, start);
    const loud = avatar.loud; avatar.loud = .6; now = { k, M, V, t: 0, dur: m.duration, stop() { avatar.loud = loud; avatar.setMouth({}); const e = ctx.currentTime; for (const x of [M, V]) { try { x.a.gain.cancelScheduledValues(e); x.a.gain.setValueAtTime(x.a.gain.value, e); x.a.gain.linearRampToValueAtTime(0, e + .18); x.s.stop(e + .2); } catch { } } if (dance) avatar.stopPerform?.(); music(); } };
    if (dance) avatar.danceTo?.(dance.name, dance.speed, .9); avatar.setEmotion('happy', .8); M.s.onended = () => { if (turn === me) stop(); }; listen();
    const step = () => {
      if (turn !== me) return; if (ctx.currentTime - t0 + start > end) return stop(); const t = now.t = ctx.currentTime - t0 + start - lag, l = lv[Math.max(0, Math.floor((t + .03) * 100))] || 0; let w = {};
      if (l > .03) { w = pose(frames, t + .03, avatar.has);
        if (!Object.keys(w).length) {   // a word the machine didn't catch: the shape comes from the sound itself
          an.getByteFrequencyData(spec); let lo = 0, mid = 0, hi = 0; for (let i = 0; i < spec.length; i++) { const f = i * hz, x = spec[i] / 255; if (f < 600) lo += x; else if (f < 1800) mid += x; else if (f < 4000) hi += x; } lo /= 600; mid /= 1200; hi /= 2200; w = { [hi > mid * 1.1 ? 'ee' : lo > mid * 1.7 ? 'ou' : mid > lo ? 'aa' : 'oh']: .8 };
        }
        const g = Math.min(1.35, .5 + Math.sqrt(l)); for (const q in w) w[q] *= g; }
      avatar.setMouth(w); requestAnimationFrame(step);
    }; step();
  }
  function stop() { if (!now) return; const n = now; now = null; turn++; n.stop?.(); listen(); }

  /* ---------- for the picker ---------- */
  const NEED = j => 180 + Math.min(20, (j.sec || 90) * .7) * 22;   // seconds, measured on GitHub's private machines
  function state(song) {
    if (!song?.user) return { s: 'none' }; const k = id(song), j = data.jobs[k];
    if (now?.k === k) return { s: now.wait ? 'opening' : 'singing', p: now.t / now.dur };
    if (data.have[k] === 'hook') return { s: 'ready', note: j ? 'She knows the hook, the whole song is coming' : 'She knows the hook' };
    if (j) { if (!j.sent || j.step) return { s: 'learning', text: j.step, p: j.sent ? .97 : j.p, near: !j.sent }; const s = (Date.now() - j.sent) / 1000, need = NEED(j); return { s: 'learning', p: Math.min(.95, .12 + s / need * .83), text: s < need ? `Practising, about ${Math.max(1, Math.ceil((need - s) / 60))} min` : 'Almost ready' }; }
    return data.have[k] === 'yes' ? { s: 'ready' } : data.have[k] === 'none' ? { s: 'silent' } : { s: 'new' };
  }
  function tap(song) {   // returns what the picker has to show: 'connect', a sentence, or nothing
    const s = state(song).s; if (s === 'singing' || s === 'opening') return void stop(); if (s === 'ready') return void sing(song, { dance: song.groove });
    if (s === 'silent') return WHY['no-singing']; if (s === 'learning' || s === 'none') return; if (!who()) return 'She needs her own voice first. Choose one in Settings, for example Fish Audio.'; if (!data.key) return 'connect'; learn(song);
  }
  async function forget(uid) { for (const k of Object.keys(data.jobs)) if (k.startsWith(uid + '/')) { tidy(data.jobs[k].id); delete data.jobs[k]; } if (now?.k.startsWith(uid + '/')) stop(); for (const k of Object.keys(data.have)) if (k.startsWith(uid + '/')) { delete data.have[k]; del('sing/' + k); } save(); listen(); }
  return { loaded, state, tap, stop, forget, connect, sing, vol, get busy() { return Object.keys(data.jobs).length > 0; }, on(f, g) { listen = f; fail = (uid, t) => { g(uid, t); f(); }; } };
}
