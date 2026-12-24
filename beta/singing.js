// V6.13.15 Singing: she learns a song of yours and sings it in her own voice.
//
// The part of the song the dance uses goes to a private GitHub repository of yours, together with a few seconds of her own
// voice. Free machines there (tools/sing/sing.py) take the singer out of the music and sing the same melody, with the same
// timing, in her voice, one machine for every few seconds of the song. Two tracks come back, the music and her singing, plus
// the time of every word for her mouth and the karaoke. They are
// played on top of each other, each with its own volume. The copies on GitHub are removed as soon as the song is here.
// Songs are learned per voice: another character, or another voice, learns it again.
import { records } from './storage.js?v=535';
import { score, pose } from './articulation.js';

const API = 'https://api.github.com', REPO = 'companion-songs', FILE = '.github/workflows/sing.yml', DB = 'settings/singing', SR = 44100, LIMIT = 75 * 60e3, LYRICS = 2;   // LYRICS as in sing.py; 2: every part in the language it is sung in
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

// Which of the machines are done (see learn-song.yml): splitting first, then all pieces and the lyrics at once, then putting it together.
export function steps(jobs) {
  const is = (n, x) => new RegExp(n).test(x.name), done = l => l.filter(x => x.status === 'completed' && x.conclusion === 'success').length, split = jobs.filter(x => is('Split$', x)), work = jobs.filter(x => is('Piece \\d+$|Lyrics$', x)), n = done(work);
  if (!done(split) || !work.length) return { p: 0, to: .28, secs: 260 }; if (n < work.length) return { p: .28 + .62 * n / work.length, to: n ? Math.min(.9, .28 + .62 * (n + 2) / work.length) : .7, secs: n ? 60 : 420 }; return { p: .9, to: .99, secs: 80 };
}
/* ---------- everything else needs the app ---------- */
export function create({ db, voice, avatar, unlock, quiet, music }) {
  let data = { key: '', owner: '', branch: '', jobs: {}, have: {}, heard: {}, at: {} }, listen = () => { }, line = Promise.resolve(), timer = 0, checking = false;
  const loaded = records('readonly', s => s.get(DB)).then(d => { if (d && typeof d === 'object') data = { ...data, ...d }; for (const [k, j] of Object.entries(data.jobs)) if (!j.sent) delete data.jobs[k]; if (Object.keys(data.jobs).length) later(2000); listen(); setTimeout(relisten, 9000); }).catch(() => { });
  const save = () => records('readwrite', s => s.put(data, DB)).catch(() => { });
  const put = (k, v) => records('readwrite', s => s.put(v, k)), del = k => records('readwrite', s => s.delete(k)).catch(() => { });

  // which voice she has right now
  const LENT = { fish: ['fishKey', 'fishVoice'], elevenlabs: ['elevenKey', 'elevenVoice'], eleven: ['elevenKey', 'elevenVoice'], openai: ['openaiKey', 'openaiVoice'], deepgram: ['deepgramKey', 'deepgramVoice'], google: ['googleKey', 'googleVoice'] };
  const who = () => { const c = voice.cfg || {}, l = LENT[c.engine]; return l && c[l[0]] ? hash(c.engine + '|' + String(c[l[1]] || '').trim()) : ''; };
  const id = song => song.uid + '/' + who();

  async function api(path, opt = {}) {
    let r; try { r = await fetch(API + path, { cache: 'no-store', ...opt, headers: { Accept: opt.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', Authorization: 'Bearer ' + (opt.key || data.key) }, body: opt.body ? JSON.stringify(opt.body) : undefined }); }
    catch { const e = new Say('No connection to GitHub. Try again.'); e.offline = true; throw e; }
    if (r.ok) { if (opt.raw) return r; const t = await r.text(); return t ? JSON.parse(t) : null; }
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
    step('Listening to her voice', .02); const v = j.words ? null : await sample(); step('Getting the song ready', .05); await wait(30); let s = await part(song); j.sec = s.byteLength / SR / 4;
    step('Sending the song', .08); const blob = async b => (await api(at('/git/blobs'), { method: 'POST', body: { content: await b64(b), encoding: 'base64' } })).sha;
    const vs = v && await blob(v); step('Sending the song', .1); const ss = await blob(s); s = null;
    // its own branch without history, so removing it later leaves nothing behind
    const tree = await api(at('/git/trees'), { method: 'POST', body: { tree: [['song.wav', ss], v ? ['voice.wav', vs] : ['only-words', await blob(new Uint8Array([49]).buffer)]].map(([path, sha]) => ({ path, mode: '100644', type: 'blob', sha })) } });
    const c = await api(at('/git/commits'), { method: 'POST', body: { message: 'A song to learn', tree: tree.sha, parents: [] } });
    await api(at('/git/refs'), { method: 'POST', body: { ref: 'refs/heads/in-' + j.id, sha: c.sha } });
    for (let n = 0; ; n++) {   // a brand-new repository needs a few seconds before it knows its own jobs
      try { await api(at('/actions/workflows/sing.yml/dispatches'), { method: 'POST', body: { ref: data.branch, inputs: { id: j.id } } }); break; }
      catch (e) { if (n > 5 || !(e.status === 404 || e.status === 422)) throw e; await wait(4000); }
    }
    j.sent = Date.now(); j.step = ''; save(); listen(); later(45e3);
  }
  // Songs she learned before the lyrics kept their own language: only the words are heard again, on its own and one song at a
  // time. She can be sung with meanwhile. Not for a song whose lyrics were corrected by hand, and never tried more than twice.
  async function relisten() {
    if (!data.key || document.hidden || Object.keys(data.jobs).length) return;
    for (const k of Object.keys(data.have)) {
      if (data.have[k] !== 'yes' || (data.heard[k] || 0) >= LYRICS || (data.heard[k] || 0) <= -2) continue; const [rec, own] = await Promise.all(['sing/', 'kara/'].map(p => records('readonly', s => s.get(p + k)).catch(() => null)));
      if (!rec || (rec.lyrics || 0) >= LYRICS || Object.keys(own?.lines || {}).length) { data.heard[k] = LYRICS; continue; }
      if (Object.keys(data.jobs).length) return; data.heard[k] = (data.heard[k] || 0) - 1; const j = data.jobs[k] = { id: newId(), words: true, step: '', p: 0 }; await save();
      line = line.then(() => data.jobs[k] === j && send(j, { uid: k.split('/')[0] })).catch(e => { console.warn('Lyrics', e); if (data.jobs[k] === j) delete data.jobs[k]; tidy(j.id); save(); }); return;
    }
    save();
  }
  const newId = () => 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6).padEnd(4, '0');
  function learn(song) {
    const k = id(song); if (data.jobs[k]) return; const j = data.jobs[k] = { id: newId(), title: song.title, step: 'Waiting', p: 0 }; listen();
    line = line.then(() => data.jobs[k] === j && send(j, song)).catch(e => { console.warn('Singing', e); if (data.jobs[k] === j) delete data.jobs[k]; tidy(j.id); if (e.status === 401) data.key = ''; save(); fail(song.uid, e instanceof Say ? e.message : 'She could not learn this song. Try again.'); });
  }
  const drop = b => api(at('/git/refs/heads/' + b), { method: 'DELETE' }).catch(() => { });
  const tidy = i => { ['in-', 'hook-', 'step-', 'out-'].forEach(p => drop(p + i)); api(at(`/git/matching-refs/heads/tmp-${i}-`)).then(l => (l || []).forEach(x => drop(x.ref.replace('refs/heads/', '')))).catch(() => { }); };
  let fail = () => { }, learnt = () => { };
  function later(ms) { clearTimeout(timer); timer = setTimeout(look, ms); }
  async function look() {
    if (checking || document.hidden || !data.key) return; checking = true;
    try { for (const [k, j] of Object.entries(data.jobs)) if (j.sent) await collect(k, j); } finally { checking = false; }
    if (Object.values(data.jobs).some(j => j.sent)) later(15e3);
  }
  async function collect(k, j) {
    const over = why => { delete data.jobs[k]; save(); tidy(j.id); if (!j.words) fail(k.split('/')[0], why); else console.warn('Lyrics', why); };
    try {
      const file = async n => (await api(at(`/contents/${n}?ref=out-${j.id}`), { raw: true })); let info;
      try { info = await (await file('song.json')).json(); } catch (e) { if (e.status !== 404) throw e; }
      if (!info) {
        const runs = (await api(at('/actions/workflows/sing.yml/runs?per_page=30'))).workflow_runs || [], r = runs.find(x => x.display_title === 'Song ' + j.id);
        if (r?.status === 'completed' && r.conclusion !== 'success') {   // a machine gave up: only the missing pieces are done again, twice at most
          if ((j.again || 0) >= 2) return over(WHY.failed); j.again = (j.again || 0) + 1; save(); try { await api(at(`/actions/runs/${r.id}/rerun-failed-jobs`), { method: 'POST' }); } catch (e) { if (!e.offline) over(WHY.failed); } return;
        }
        if (r) { const g = steps((await api(at(`/actions/runs/${r.id}/jobs?per_page=50`))).jobs || []); if (g.p !== j.far?.p) { j.far = { ...g, seen: Date.now() }; save(); listen(); } }
        if (Date.now() - j.sent > LIMIT) over('This took too long. Try again.'); return;
      }
      if (info.error) { if (info.error === 'no-singing' && !j.words) data.have[k] = 'none'; return over(WHY[info.error] || WHY.failed); }
      if (j.words) {   // only the words are new
        const rec = await records('readonly', s => s.get('sing/' + k)); if (rec && info.words?.length) await put('sing/' + k, { ...rec, words: info.words, lyrics: info.lyrics }); if (info.words?.length) data.heard[k] = LYRICS; delete data.jobs[k]; await save(); tidy(j.id); listen(); setTimeout(relisten, 3000); return;
      }
      j.step = 'Bringing it home'; listen(); const get = async n => new Blob([await (await file(n)).arrayBuffer()], { type: 'audio/flac' }), [m, v] = await Promise.all([get('music.flac'), get('voice.flac')]);
      if (!data.jobs[k]) return;   // the song was removed meanwhile
      try { await put('sing/' + k, { music: m, voice: v, words: info.words || [], lyrics: info.lyrics || 1, phrases: info.phrases || [], dur: info.dur, hook: null }); } catch { return over('No space left on this phone for her song.'); }
      delete data.jobs[k]; data.have[k] = 'yes'; data.heard[k] = info.lyrics || 0; data.at[k] = Date.now(); await save(); tidy(j.id); listen(); if (k.endsWith('/' + who())) try { learnt(k.split('/')[0]); } catch (e) { console.warn('Singing', e); }
    } catch (e) { j.step = ''; if (e.status === 401) { data.key = ''; save(); } if (!e.offline) console.warn('Singing', e); }   // tried again shortly
  }
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (Object.keys(data.jobs).length) later(1200); else relisten(); });

  /* ---------- singing ---------- */
  let now = null, turn = 0;
  const vol = { music: .8, voice: 1 };
  async function open(song) {   // both tracks and the words, ready to play
    const k = id(song), rec = await records('readonly', s => s.get('sing/' + k)); if (!rec) throw Error('no song');
    const [m, v] = await Promise.all([rec.music, rec.voice].map(async b => voice.decode(await b.arrayBuffer()))); return { k, rec, m, v, own: await records('readonly', s => s.get('kara/' + k)).catch(() => null) || {} };
  }
  // Two tracks on one clock. `gain` is a list of [time, how loud she is]; the music runs on underneath, whatever she does.
  function player({ rec, m, v }, words = rec.words) {
    const ctx = voice.ctx, an = ctx.createAnalyser(), lv = levels(v.getChannelData(0), v.sampleRate), spec = new Uint8Array(512); let frames = mouth(words), M = null, V = null, I = null, O = null, t0 = 0, start = 0, held = 0, g = [[0, 1]], loud; an.fftSize = 1024;
    const mk = (b, x) => { const s = ctx.createBufferSource(), a = ctx.createGain(); s.buffer = b; a.gain.value = x; s.connect(a).connect(ctx.destination); return { s, a }; };
    const lag = () => Math.min(.25, ctx.outputLatency || ctx.baseLatency || 0), raw = () => M ? Math.max(start, ctx.currentTime - t0 + start) : held, at = t => { let x = g[0][1]; for (const [a, b] of g) if (a <= t) x = b; return x; };
    const me = {
      dur: m.duration, get on() { return !!M; }, get t() { return M ? Math.max(start, raw() - lag()) : held; }, level: t => lv[Math.max(0, Math.floor(t * 100))] || 0, words(w) { frames = mouth(w); },
      // lead / tail: seconds of music alone before and after the song, for songs that start or stop with the singer. The music has no
      // singer in it, so its own first and last bars are played once more; whole bars, so the beat runs through.
      play(from = held, gain = g, ended, { lead = 0, tail = 0, fade = null } = {}) {
        me.hold(0); g = gain; start = Math.max(-lead, Math.min(from, m.duration - .05)); t0 = ctx.currentTime + .08; M = mk(m, 0); V = mk(v, 0); V.s.connect(an); const soft = start > .3 ? .5 : .02, z = t0 + Math.max(0, -start), last = t0 + m.duration - start;
        if (start < 0) { I = mk(m, 0); I.a.gain.setValueAtTime(0, t0); I.a.gain.linearRampToValueAtTime(vol.music, t0 + .4); I.a.gain.setValueAtTime(vol.music, z); I.a.gain.linearRampToValueAtTime(0, z + .03); I.s.start(t0, lead + start, .1 - start); }
        if (tail) { O = mk(m, 0); O.a.gain.setValueAtTime(vol.music, last - .02); O.s.start(last - .02, m.duration - tail - .02); }
        M.a.gain.setValueAtTime(0, z); M.a.gain.linearRampToValueAtTime(vol.music, z + soft); if (fade) for (const s of [M, O]) if (s) { const [f, e] = fade, T = q => t0 + q - start; for (let i = 0; i <= 12; i++) { const q = f + (e - f) * i / 12, y = vol.music * (1 - i / 12) ** 1.7; if (T(q) > t0 + soft && !(s === O && q < m.duration) && !(s === M && q > m.duration)) i ? s.a.gain.linearRampToValueAtTime(y, T(q)) : s.a.gain.setValueAtTime(vol.music, T(q)); } }   // the goodbye: quieter and quieter
        let x = at(start); V.a.gain.setValueAtTime(x * vol.voice, t0);
        for (const [t, y] of g) if (t > start) { const T = t0 + t - start; V.a.gain.setValueAtTime(x * vol.voice, Math.max(t0, T - .05)); V.a.gain.linearRampToValueAtTime(y * vol.voice, T + .05); x = y; }
        M.s.start(z, Math.max(0, start)); V.s.start(z, Math.max(0, start)); if (loud === undefined) { loud = avatar.loud; avatar.loud = .6; } const mine = M; M.s.onended = () => { if (M === mine && !tail) { held = m.duration; M = V = null; me.free(); ended?.(); } }; return me;
      },
      gain(list) { g = list; if (!V) return; const e = ctx.currentTime, t = raw(); let x = at(t); V.a.gain.cancelScheduledValues(e); V.a.gain.setTargetAtTime(x * vol.voice, e, .04); for (const [a, y] of g) if (a > t + .2) { const T = t0 + a - start; V.a.gain.setValueAtTime(x * vol.voice, T - .05); V.a.gain.linearRampToValueAtTime(y * vol.voice, T + .05); x = y; } },
      hold(fade = .18) { if (!M) return held; held = raw(); const e = ctx.currentTime; for (const x of [M, V, I, O]) if (x) try { const y = x.a.gain.value; x.a.gain.cancelScheduledValues(e); x.a.gain.setValueAtTime(y, e); x.a.gain.linearRampToValueAtTime(0, e + fade); x.s.stop(e + fade + .02); } catch { } M = V = I = O = null; avatar.setMouth({}); return held; },
      free() { if (loud !== undefined) { avatar.loud = loud; loud = undefined; } avatar.setMouth({}); },
      lips(on = true) {   // once per picture
        const t = me.t, l = me.level(t + .03); let w = {}; if (on && M && l > .03) { w = pose(frames, t + .03, avatar.has);
          if (!Object.keys(w).length) {   // a word the machine didn't catch: the shape comes from the sound itself
            an.getByteFrequencyData(spec); const f0 = ctx.sampleRate / an.fftSize; let lo = 0, mid = 0, hi = 0; for (let i = 0; i < spec.length; i++) { const f = i * f0, x = spec[i] / 255; if (f < 600) lo += x; else if (f < 1800) mid += x; else if (f < 4000) hi += x; } lo /= 600; mid /= 1200; hi /= 2200; w = { [hi > mid * 1.1 ? 'ee' : lo > mid * 1.7 ? 'ou' : mid > lo ? 'aa' : 'oh']: .8 };
          }
          const q = Math.min(1.35, .5 + Math.sqrt(l)); for (const k in w) w[k] *= q; }
        avatar.setMouth(w); return l;
      },
    }; return me;
  }
  async function sing(song, { from = null, dance = null } = {}) {   // the short version in the picker
    stop(); unlock(); const me = ++turn, k = id(song), ctx = voice.ctx; now = { k, wait: true }; listen();
    let o; try { o = await open(song); } catch { if (turn === me) { now = null; lost(song); } return; }
    if (turn !== me) return; voice.stop(); quiet(); await ctx.resume?.(); if (turn !== me) return;
    const { rec } = o, end = rec.hook ? rec.hook[1] + .7 : 1e9, P = player(o); now = { k, P, stop() { P.hold(); P.free(); if (dance) avatar.stopPerform?.(); music(); } };
    P.play(from ?? Math.max(0, (rec.hook?.[0] ?? rec.phrases[0]?.[0] ?? 0) - 1.6), [[0, 1]], () => { if (turn === me) stop(); }); if (dance) avatar.danceTo?.(dance.name, dance.speed, .9); avatar.setEmotion('happy', .8); listen();
    const step = () => { if (turn !== me) return; if (P.t > end) return stop(); P.lips(); requestAnimationFrame(step); }; step();
  }
  function lost(song) { delete data.have[id(song)]; save(); fail(song.uid, 'Her song could not be opened. She needs to learn it again.'); }
  function stop() { if (!now) return; const n = now; now = null; turn++; n.stop?.(); listen(); }

  /* ---------- for the picker ---------- */
  const NEED = 14 * 60;   // seconds for a whole song, measured on GitHub's private machines
  function far(j) {   // how far she is, 0..1, and the minutes left: the machines say which pieces are done, the clock fills in between
    const s = (Date.now() - j.sent) / 1000, g = j.far || { p: 0, to: .28, secs: 260, seen: j.sent }, u = Math.max(0, (Date.now() - g.seen) / 1000) / g.secs;
    const p = j.top = Math.max(j.top || 0, Math.min(g.to, g.p + (g.to - g.p) * (1 - Math.exp(-1.6 * u)) / (1 - Math.exp(-1.6)) * .97)); return { p, min: Math.max(1, Math.ceil(Math.max(NEED - s, NEED * (1 - p) * .5) / 60)) };
  }
  function state(song) {
    if (!song?.user) return { s: 'none' }; const k = id(song), j = data.jobs[k]?.words ? null : data.jobs[k];
    if (now?.k === k) return { s: now.wait ? 'opening' : 'singing', p: now.P ? now.P.t / now.P.dur : 0 };
    if (j) {
      const hook = data.have[k] === 'hook'; if (!j.sent) return { s: 'learning', text: j.step, p: j.p, near: true, hook };
      const f = far(j), text = j.step || (f.p > .93 ? 'Almost ready' : `About ${f.min} min left`); return { s: 'learning', p: j.step ? .97 : f.p, text, hook };
    }
    if (data.have[k] === 'hook') return { s: 'new', hook: true, note: 'She only knows the hook so far' };   // from before V6.13.20
    return data.have[k] === 'yes' ? { s: 'ready' } : data.have[k] === 'none' ? { s: 'silent' } : { s: 'new' };
  }
  function tap(song) {   // returns what the picker has to show: 'connect', a sentence, or nothing
    const s = state(song).s; if (s === 'singing' || s === 'opening') return void stop(); if (s === 'ready') return 'karaoke';
    if (s === 'silent') return WHY['no-singing']; if (s === 'learning') return 'learning'; if (s === 'none') return; if (!who()) return 'She needs her own voice first. Choose one in Settings, for example Fish Audio.'; if (!data.key) return 'connect'; learn(song); return 'learning';
  }
  const change = (k, own) => put('kara/' + k, own).catch(() => { });   // lyrics and turns the user changed
  async function forget(uid) { for (const k of Object.keys(data.jobs)) if (k.startsWith(uid + '/')) { tidy(data.jobs[k].id); delete data.jobs[k]; } if (now?.k.startsWith(uid + '/')) stop(); for (const k of Object.keys(data.have)) if (k.startsWith(uid + '/')) { delete data.have[k]; delete data.heard[k]; delete data.at[k]; del('sing/' + k); del('kara/' + k); } save(); listen(); }
  const learned = song => data.at[id(song)] || 0, able = () => !!data.key && !!who();   // when she learned it; whether she can learn at all
  return { loaded, learned, able, onLearned(f) { learnt = f; }, state, tap, stop, forget, connect, sing, open, player, lost, change, vol, get busy() { return Object.values(data.jobs).some(j => !j.words); }, on(f, g) { listen = f; fail = (uid, t) => { g(uid, t); f(); }; } };
}
