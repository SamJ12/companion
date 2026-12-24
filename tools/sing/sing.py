"""Teaches her a song (V6.13.20). In: the part of the song the dance uses, and a few seconds of her voice.
Out: the music without the singer, the same singing in her voice, and when every word is sung.

1. Demucs splits singer and music.  2. Seed-VC sings the singer's part in her voice: same melody, same timing, one machine
per piece of about 12 s.  3. Whisper writes down the words with their times.  Everything keeps the exact length of the song
that came in. `sing.py all` does it on one machine (test); .github/workflows/learn-song.yml spreads it."""
import argparse, gc, json, os, subprocess, sys, time
import numpy as np

SR = 44100
LYRICS = 2   # 2: every part in the language it is sung in
T0 = time.time()
def log(*a): print(f'[{time.time() - T0:6.0f}s]', *a, flush=True)


class Known(Exception):
    """Something the app explains to the user; the text is the code it knows."""


def level(x, hop=441):
    n = len(x) // hop
    return np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)   # one value every 10 ms


def phrases(x, longest):
    """Where somebody sings: [start, end) in samples, no piece longer than `longest` seconds, cut at the quietest spot."""
    e = np.convolve(level(x), np.ones(5) / 5, 'same'); top = np.percentile(e, 98); on = e > max(top * .045, 10 ** (-52 / 20))
    runs, i = [], 0
    while i < len(on):
        if not on[i]: i += 1; continue
        j = i
        while j < len(on) and on[j]: j += 1
        if runs and i - runs[-1][1] < 45: runs[-1][1] = j   # breaths belong to the phrase
        else: runs.append([i, j])
        i = j
    out, cap = [], int(longest * 100)
    for a, b in runs:
        if b - a < 12: continue   # a click, not a voice
        a, b = max(0, a - 12), min(len(e), b + 25)
        while b - a > cap:
            lo = a + cap // 2; c = lo + int(np.argmin(e[lo:a + cap])); out.append([a, c]); a = c
        out.append([a, b])
    return [(a * 441, min(len(x), b * 441)) for a, b in out]


def pack(parts, most):
    """Several phrases are sung in one go: every go costs the time of hearing her sample again."""
    out = []
    for s, e in parts:
        if out and sum(b - a for a, b in out[-1]) + e - s <= most * SR: out[-1].append((s, e))
        else: out.append([(s, e)])
    return out


def split(song):
    import torch
    from demucs.apply import apply_model
    from demucs.pretrained import get_model
    m = get_model('htdemucs'); x = torch.from_numpy(song.T.copy()).float(); ref = x.mean(0); mean, std = ref.mean(), ref.std() + 1e-8
    with torch.no_grad(): y = apply_model(m, ((x - mean) / std)[None], shifts=1, overlap=.25, split=True)[0]
    v = (y[m.sources.index('vocals')] * std).numpy().T
    return song - v, v   # together they are exactly the song


class Singer:
    def __init__(self, seed_vc, ref):
        import torch, torchaudio, transformers
        cwd = os.getcwd(); os.chdir(seed_vc); sys.path.insert(0, os.getcwd())
        load = transformers.WhisperModel.from_pretrained   # half precision only helps on a graphics card
        transformers.WhisperModel.from_pretrained = lambda name, **k: load(name)
        import inference
        try: self.model, self.sem, self.f0, self.voc, camp, self.mel, args = inference.load_models(argparse.Namespace(fp16=False, f0_condition=True, checkpoint=None, config=None))
        finally: os.chdir(cwd); transformers.WhisperModel.from_pretrained = load
        self.torch, self.to16 = torch, lambda x: torchaudio.functional.resample(x, SR, 16000)
        assert args['sampling_rate'] == SR
        r = torch.from_numpy(ref.copy()).float()[None]; r16 = self.to16(r); self.rmel = self.mel(r)
        feat = torchaudio.compliance.kaldi.fbank(r16, num_mel_bins=80, dither=0, sample_frequency=16000)
        with torch.no_grad():
            self.style = camp((feat - feat.mean(0, keepdim=True))[None]); f = self.pitch(r16)
            self.prompt = self.model.length_regulator(self.sem(r16), ylens=torch.LongTensor([self.rmel.size(2)]), n_quantizers=3, f0=f)[0]
        self.home = float(f[f > 1].median()) if (f > 1).any() else 210.

    def pitch(self, x16): return self.torch.from_numpy(self.f0(x16[0], thred=.03)).float()[None]

    def sing(self, x, octave, steps, cfg, seed):
        torch = self.torch; s = torch.from_numpy(x.copy()).float()[None]; s16 = self.to16(s)
        with torch.no_grad():
            f = self.pitch(s16); f = torch.where(f > 1, f * 2. ** octave, f); mel = self.mel(s)
            cond = self.model.length_regulator(self.sem(s16), ylens=torch.LongTensor([mel.size(2)]), n_quantizers=3, f0=f)[0]
            both = torch.cat([self.prompt, cond], 1); torch.manual_seed(seed)
            y = self.model.cfm.inference(both, torch.LongTensor([both.size(1)]), self.rmel, self.style, None, steps, inference_cfg_rate=cfg)
            y = self.voc(y[:, :, self.rmel.size(-1):].float()).squeeze().numpy()
        return np.pad(y, (0, max(0, len(x) - len(y))))[:len(x)]


def windows(parts, longest=28):
    """Phrases that follow each other, heard in one go: the listener always takes 30 s of work, and more context means better words."""
    out = []
    for a, b in parts:
        if out and b - out[-1][0] <= longest * SR: out[-1][1] = b
        else: out.append([a, b])
    return out


def tongues(asr, x16, spots):
    """Which language every stretch is sung in. Songs change language: a guest, a chorus, half a verse. Heard in the wrong one,
    the listener writes a translation instead of what is sung, so every stretch gets its own.
    Returns one language per spot, and what each stretch sounded like."""
    import torch
    m, tk = asr.model, asr.tokenizer; ids = m.generation_config.lang_to_id; names = [k.strip('<|>') for k in ids]; at = list(ids.values()); P = []
    start = torch.tensor([[m.config.decoder_start_token_id]])
    for a, b in spots:   # a short stretch is heard together with a little of what is around it
        f = asr.feature_extractor(x16[a:b], sampling_rate=16000, return_tensors='pt').input_features
        with torch.no_grad(): l = m(input_features=f, decoder_input_ids=start).logits[0, -1, at]
        P.append(torch.log_softmax(l.float(), 0).numpy())
    P = np.array(P); secs = np.array([(b - a) / 16000 for a, b in spots]); share = (np.exp(P) * secs[:, None]).sum(0) / secs.sum()
    able = [i for i in np.argsort(-share) if share[i] >= .04 or (np.exp(P[:, i]) * secs > 3).any()][:6]   # a language that shows up once for a moment is a mistake
    E = np.maximum(P[:, able], np.log(1e-3)) * np.clip(secs / 5, .3, 1.6)[:, None] + .35 * np.log(share[able] + 1e-3); best = E[0].copy(); back = []
    for e in E[1:]:   # the likeliest way through the song: changing the language has to be worth it
        stay = best[:, None] - 1.6 * (1 - np.eye(len(able))); back.append(stay.argmax(0)); best = stay.max(0) + e
    k = int(best.argmax()); way = [k]
    for b in reversed(back): way.append(int(b[way[-1]]))
    way = [names[able[k]] for k in way[::-1]]; main = max(set(way), key=lambda n: sum(s for s, w in zip(secs, way) if w == n))
    return way, main, [(names[int(p.argmax())], float(np.exp(p.max()))) for p in P]


def certain(asr, x, lang):
    """What it hears in this language, and how sure it is of it (0 is certain)."""
    import torch
    f = asr.feature_extractor(x, sampling_rate=16000, return_tensors='pt').input_features; m = asr.model
    with torch.no_grad():
        y = m.generate(f, language=lang, task='transcribe', max_new_tokens=180); y = y if torch.is_tensor(y) else y['sequences']; txt = asr.tokenizer.decode(y[0], skip_special_tokens=True).strip()
        head = [m.config.decoder_start_token_id, m.generation_config.lang_to_id[f'<|{lang}|>'], m.generation_config.task_to_id['transcribe'], m.generation_config.no_timestamps_token_id]; ids = asr.tokenizer(txt, add_special_tokens=False).input_ids[:180]
        if not ids: return -9.
        l = torch.log_softmax(m(input_features=f, decoder_input_ids=torch.tensor([head + ids])).logits[0, len(head) - 1:-1].float(), -1); return float(l[torch.arange(len(ids)), ids].mean())


def words(voice, parts=None, model='openai/whisper-small'):
    """Every word with its time, for her mouth and for the karaoke, written the way it is sung: in the language of each part,
    never translated. Without it her mouth follows the sound alone, so a failure here is not fatal."""
    import librosa, torch
    from transformers import pipeline
    asr = pipeline('automatic-speech-recognition', model, torch_dtype=torch.float32)
    ear = asr.model.get_encoder(); hear = ear.forward; ear.forward = lambda *x, **k: hear(*x, **{**k, 'output_attentions': False})   # word times need the notes of the writing half only; those of the listening half fill 6 GB
    x16 = librosa.resample(voice, orig_sr=SR, target_sr=16000); out = []; to = lambda n: int(n * 16000 / SR); spots = windows(parts or phrases(voice, 10), 10)
    if not spots: return out
    try:
        way, main, heard = tongues(asr, x16, [(max(0, to(a) - 4000), to(b) + 4000) for a, b in spots]); log('languages:', ' | '.join(f'{a / SR:.0f}s {w} ({h[0]} {h[1]:.2f})' for (a, b), w, h in zip(spots, way, heard)))
        i = 0
        while i < len(way):   # a part that may be in another language than most of the song: if that is not clear, it has to read better that way too
            j = i
            while j < len(way) and way[j] == way[i]: j += 1
            if way[i] != main and not all(l == way[i] and p > .85 for l, p in heard[i:j]):
                bit = x16[to(spots[i][0]):min(to(spots[j - 1][1]), to(spots[i][0]) + 28 * 16000)]; own, usual = certain(asr, bit, way[i]), certain(asr, bit, main); log(f'{spots[i][0] / SR:.0f}s: {way[i]} {own:.2f}, {main} {usual:.2f}')
                if usual > own + .12: way[i:j] = [main] * (j - i)
            i = j
    except Exception as err: log('language not found:', repr(err)); way = [None] * len(spots)
    goes = []
    for (a, b), l in zip(spots, way):   # as much as possible in one go, but only one language at a time
        if goes and goes[-1][2] == l and b - goes[-1][0] <= 28 * SR: goes[-1][1] = b
        else: goes.append([a, b, l])
    for a, b, lang in goes:
        r = asr({'raw': x16[to(a):to(b)], 'sampling_rate': 16000}, return_timestamps='word', generate_kwargs={'task': 'transcribe', **({'language': lang} if lang else {})})
        for c in r.get('chunks', []):
            s, e = c['timestamp']; w = c['text'].strip()
            if s is None or not w: continue
            e = min(e if e is not None else s + .4, (b - a) / SR); s = min(s, e)
            if out and w[0] in "'’" and not c['text'].startswith(' '): out[-1][0] = (out[-1][0] + w)[:40]; out[-1][2] = round(a / SR + max(e, s + .04), 3); continue   # jusqu + 'au
            out.append([w[:40], round(a / SR + s, 3), round(a / SR + max(e, s + .04), 3)])
    return out


def lean():
    """Give memory back to the machine: a free private one has 7 GB, and is shut down when that runs out."""
    gc.collect()
    try: import ctypes; ctypes.CDLL('libc.so.6').malloc_trim(0)
    except Exception: pass


def memory():
    try: return ', '.join(f"{k} {int(v.split()[0]) / 1e6:.1f} GB" for k, v in (l.split(':') for l in open('/proc/self/status')) if k in ('VmRSS', 'VmHWM'))
    except Exception: return ''


# The song goes through several machines. 1 prep: split it, plan the pieces. 2 part: one machine per piece, all at once.
# 3 lyrics, at the same time. 4 finish: put the pieces together. Folder W is what prep made.
def prep(song_file, voice_file, seed_vc, W, piece=12):
    import librosa, soundfile as sf, torch
    song, sr = sf.read(song_file, always_2d=True, dtype='float32'); song = song[:, :2] if song.shape[1] > 1 else np.repeat(song, 2, 1)
    if sr != SR: raise Known('bad-audio')
    ref = librosa.load(voice_file, sr=SR)[0]; ref = librosa.effects.trim(ref, top_db=35)[0][:SR * 8]
    if not 10 * SR <= len(song) <= 100 * SR or not np.isfinite(song).all(): raise Known('bad-audio')
    if len(ref) < 3 * SR: raise Known('bad-voice')
    log(f'song {len(song) / SR:.1f}s, her voice {len(ref) / SR:.1f}s, {torch.get_num_threads()} threads')
    music, v = split(song); mono = v.mean(1); parts = phrases(mono, piece); sung = sum(b - a for a, b in parts) / SR; lean()
    log(f'split; {len(parts)} phrases, {sung:.1f}s of singing;', memory())
    loud = np.sqrt((song ** 2).mean()); heard = np.sqrt(np.mean(np.concatenate([mono[a:b] for a, b in parts]) ** 2)) if parts else 0
    if sung < 3 or heard < loud * .06: raise Known('no-singing')
    S = Singer(seed_vc, ref); f = S.pitch(S.to16(torch.from_numpy(mono.copy())[None])); f = f[f > 1]
    if not len(f): raise Known('no-singing')
    # whole octaves only, so she stays in tune with the music. People sing about a third above their speaking voice.
    octave = int(np.clip(round(float(np.log2(S.home * 1.35 / float(f.median())))), -1, 1))
    log(f'she speaks at {S.home:.0f} Hz, the song is sung at {float(f.median()):.0f} Hz: {octave:+d} octaves;', memory())
    goes = pack(parts, piece); peak = max(1, np.abs(music).max() / .99); os.makedirs(W, exist_ok=True)
    sf.write(f'{W}/music.flac', music / peak, SR, subtype='PCM_16'); sf.write(f'{W}/singer.flac', np.clip(mono, -1, 1), SR, subtype='PCM_24'); sf.write(f'{W}/ref.flac', ref, SR, subtype='PCM_24')
    json.dump({'n': len(song), 'octave': octave, 'peak': float(peak), 'goes': [[[int(a), int(b)] for a, b in g] for g in goes]}, open(f'{W}/plan.json', 'w')); return len(goes)


def singer(song_file, W):
    """Only the singer, for listening to the words again."""
    import soundfile as sf
    song, sr = sf.read(song_file, always_2d=True, dtype='float32'); song = song[:, :2] if song.shape[1] > 1 else np.repeat(song, 2, 1)
    if sr != SR or not np.isfinite(song).all(): raise Known('bad-audio')
    os.makedirs(W, exist_ok=True); sf.write(f'{W}/singer.flac', np.clip(split(song)[1].mean(1), -1, 1), SR, subtype='PCM_24'); log('singer;', memory())


def again(song_file, W, out):
    """A song she already sings, but whose words have to be heard again. Splitting and listening are two programs, one after the other: together they need more memory than a free private machine has."""
    import soundfile as sf
    for what in (['singer', '--song', song_file, '--work', W], ['lyrics', '--work', W, '--out', W]): subprocess.run([sys.executable, __file__, *what], check=True)
    os.makedirs(out, exist_ok=True); w = json.load(open(f'{W}/words.json')); n = sf.info(song_file)
    if not w: raise RuntimeError('no words')
    json.dump({'v': 2, 'part': 'words', 'lyrics': LYRICS, 'dur': n.frames / n.samplerate, 'words': w}, open(f'{out}/song.json', 'w')); log(f'done, {len(w)} words')


X = int(.03 * SR)
def part(W, ks, seed_vc, out, steps=14, cfg=.7):
    import soundfile as sf
    P = json.load(open(f'{W}/plan.json')); mono = sf.read(f'{W}/singer.flac', dtype='float32')[0]; S = Singer(seed_vc, sf.read(f'{W}/ref.flac', dtype='float32')[0]); quiet = np.zeros(int(.2 * SR), 'float32'); os.makedirs(out, exist_ok=True); lean(); log('ready;', memory())
    for k in ks:
        at = [(max(0, s - X // 2), min(len(mono), e + X // 2)) for s, e in P['goes'][k]]; y = S.sing(np.concatenate([q for s, e in at for q in (mono[s:e], quiet)]), P['octave'], steps, cfg, 7 + k)
        if not np.isfinite(y).all(): raise RuntimeError('silence came out')
        sf.write(f'{out}/p{k}.flac', np.clip(y, -1, 1), SR, subtype='PCM_24'); lean(); log(f'piece {k + 1} of {len(P["goes"])}: {len(y) / SR:.1f}s;', memory())


def lyrics(W, out):
    """The careful listener, and the quick one if that fails."""
    import soundfile as sf
    mono = sf.read(f'{W}/singer.flac', dtype='float32')[0]; w = []
    for m in ('openai/whisper-large-v3-turbo', 'openai/whisper-small'):
        try: w = words(mono, model=m)
        except Exception as err: log('no words from', m, repr(err))
        lean(); log(m, len(w), 'words;', memory())
        if len(w) >= 5: break
    os.makedirs(out, exist_ok=True); json.dump(w, open(f'{out}/words.json', 'w'))


def finish(W, got, out, seed_vc):
    import soundfile as sf
    P = json.load(open(f'{W}/plan.json')); mono = sf.read(f'{W}/singer.flac', dtype='float32')[0]; os.makedirs(got, exist_ok=True); lost = [k for k in range(len(P['goes'])) if not os.path.exists(f'{got}/p{k}.flac')]
    if len(lost) > 3: raise RuntimeError(f'{len(lost)} pieces are missing')
    if lost: log('singing the missing pieces', lost); part(W, lost, seed_vc, got)
    if not os.path.exists(f'{got}/words.json'): lyrics(W, got)
    v = np.zeros(P['n'], 'float32'); r = np.linspace(0, 1, X, dtype='float32'); gap = int(.2 * SR)
    for k, go in enumerate(P['goes']):
        y = sf.read(f'{got}/p{k}.flac', dtype='float32')[0]; o = 0
        for s, e in go:
            s, e = max(0, s - X // 2), min(len(mono), e + X // 2); z, src = y[o:o + e - s].copy(), mono[s:e]; o += e - s + gap
            z *= np.clip(np.sqrt((src ** 2).mean()) / (np.sqrt((z ** 2).mean()) + 1e-6), 0, 4); z[:X] *= r; z[-X:] *= r[::-1]; v[s:e] += z
    os.makedirs(out, exist_ok=True); w = json.load(open(f'{got}/words.json'))   # music and voice are turned down together, or the balance changes
    sf.write(f'{out}/voice.flac', v * min(1, .97 / (np.abs(v).max() + 1e-6)) / P['peak'], SR, subtype='PCM_16'); import shutil; shutil.copy(f'{W}/music.flac', f'{out}/music.flac')
    json.dump({'v': 2, 'part': 'full', 'lyrics': LYRICS, 'dur': P['n'] / SR, 'octave': P['octave'], 'words': w, 'phrases': sorted([round(a / SR, 2), round(b / SR, 2)] for g in P['goes'] for a, b in g)}, open(f'{out}/song.json', 'w')); log(f'done, {len(w)} words')


if __name__ == '__main__':
    p = argparse.ArgumentParser(); p.add_argument('what', choices=['prep', 'part', 'lyrics', 'finish', 'all', 'singer', 'again'])
    for k in ('song', 'voice', 'seed-vc', 'work', 'got', 'out'): p.add_argument('--' + k)
    p.add_argument('--n', type=int); p.add_argument('--steps', type=int, default=14); a = p.parse_args(); sv = a.__dict__['seed_vc']
    try:
        if a.what in ('prep', 'all'):
            n = prep(a.song, a.voice, sv, a.work); log(n, 'pieces')
            if os.environ.get('GITHUB_OUTPUT') and a.what == 'prep': open(os.environ['GITHUB_OUTPUT'], 'a').write(f'parts={json.dumps(list(range(n)))}\n')
        if a.what == 'singer': singer(a.song, a.work)
        if a.what == 'again': again(a.song, a.work, a.out)
        if a.what == 'part': part(a.work, [a.n], sv, a.out, a.steps)
        if a.what == 'lyrics': lyrics(a.work, a.out)
        if a.what == 'all': part(a.work, range(n), sv, a.got, a.steps); lyrics(a.work, a.got)
        if a.what in ('finish', 'all'): finish(a.work, a.got, a.out, sv)
    except Known as e: log(e); os.makedirs(a.out, exist_ok=True); json.dump({'v': 2, 'error': str(e)}, open(f'{a.out}/song.json', 'w'))
