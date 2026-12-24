"""Teaches her a song (V6.13.15). In: the part of the song the dance uses, and a few seconds of her voice.
Out: the music without the singer, the same singing in her voice, and when every word is sung (for her mouth).

  python sing.py --song song.wav --voice voice.wav --out DIR --seed-vc PATH

1. Demucs splits singer and music.  2. Seed-VC sings the singer's part in her voice: same melody, same timing.
3. Whisper writes down the words with their times.  The hook is sung and handed over first, the rest follows. Everything keeps the exact length of the song that came in."""
import argparse, gc, json, os, subprocess, sys, time
import numpy as np

SR = 44100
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


def hook(parts, song, most=20):
    """The part to sing first: phrases that follow each other, about 20 s of singing, where the song is at its fullest."""
    e = level(song.mean(1)); best, pick = -1, (0, 1)
    for i in range(len(parts)):
        j, sung = i, 0
        while j < len(parts) and (j == i or sung + parts[j][1] - parts[j][0] <= most * SR and parts[j][0] - parts[j - 1][1] < 4 * SR): sung += parts[j][1] - parts[j][0]; j += 1
        loud = np.concatenate([e[s // 441:t // 441] for s, t in parts[i:j]]).mean() * min(1, sung / (12 * SR))   # too short is no hook
        if loud > best * 1.02: best, pick = loud, (i, j)
    return pick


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


def language(asr, x16):
    import torch
    try:
        n = 30 * 16000; loud = max(range(0, max(1, len(x16) - n + 1), 5 * 16000), key=lambda i: float(np.abs(x16[i:i + n]).sum()))
        f = asr.feature_extractor(x16[loud:loud + n], sampling_rate=16000, return_tensors='pt').input_features
        with torch.no_grad(): t = asr.model.detect_language(f)[0].item()
        return asr.tokenizer.decode([t]).strip('<|>') or None
    except Exception as err: log('language not found:', repr(err)); return None


def words(voice, parts=None, model='openai/whisper-small'):
    """Every word with its time, for her mouth and for the karaoke. Without it her mouth follows the sound alone, so a failure here is not fatal."""
    import librosa, torch
    from transformers import pipeline
    asr = pipeline('automatic-speech-recognition', model, torch_dtype=torch.float32)
    x16 = librosa.resample(voice, orig_sr=SR, target_sr=16000); out = []; lang = language(asr, x16)   # one language for the whole song, or a short line comes out in another one
    for a, b in windows(parts or phrases(voice, 26)):
        r = asr({'raw': x16[int(a * 16000 / SR):int(b * 16000 / SR)], 'sampling_rate': 16000}, return_timestamps='word', generate_kwargs={'task': 'transcribe', **({'language': lang} if lang else {})})
        for c in r.get('chunks', []):
            s, e = c['timestamp']; w = c['text'].strip()
            if s is None or not w: continue
            e = min(e if e is not None else s + .4, (b - a) / SR); s = min(s, e)
            out.append([w[:40], round(a / SR + s, 3), round(a / SR + max(e, s + .04), 3)])
    return out


def listen(mono, out):
    """The careful listener, in a process of its own: if it runs out of memory the song is still there."""
    f = out + '-voice.npy'; np.save(f, mono)
    try: subprocess.run([sys.executable, os.path.abspath(__file__), '--listen', f], check=True, timeout=1500); return json.load(open(f + '.json'))
    except Exception as err: log('the careful listener failed:', repr(err)); return []


def tell(a, done, soon, secs):
    """How far she is: done now, and where she will be in about `secs` seconds. The app shows it."""
    if not a.hand: return
    d = a.out + '-step'; os.makedirs(d, exist_ok=True); json.dump({'v': 1, 'p': round(done, 3), 'to': round(soon, 3), 'secs': round(secs), 'at': int(time.time())}, open(d + '/progress.json', 'w'))
    subprocess.run(['bash', a.hand, d, 'step'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def main():
    import librosa, soundfile as sf, torch
    p = argparse.ArgumentParser(); [p.add_argument('--' + k, required=True) for k in ('song', 'voice', 'out', 'seed-vc')]
    p.add_argument('--steps', type=int, default=14); p.add_argument('--hand', help='run with the folder as soon as the hook can be heard'); p.add_argument('--cfg', type=float, default=.7); a = p.parse_args(); os.makedirs(a.out, exist_ok=True)
    song, sr = sf.read(a.song, always_2d=True, dtype='float32'); song = song[:, :2] if song.shape[1] > 1 else np.repeat(song, 2, 1)
    if sr != SR: raise Known('bad-audio')
    ref = librosa.load(a.voice, sr=SR)[0]; ref = librosa.effects.trim(ref, top_db=35)[0][:SR * 8]
    if not 10 * SR <= len(song) <= 100 * SR or not np.isfinite(song).all(): raise Known('bad-audio')
    if len(ref) < 3 * SR: raise Known('bad-voice')
    log(f'song {len(song) / SR:.1f}s, her voice {len(ref) / SR:.1f}s, {torch.get_num_threads()} threads')
    tell(a, .06, .12, 100); music, v = split(song); mono = v.mean(1); parts = phrases(mono, 17); sung = sum(b - a for a, b in parts) / SR
    log(f'split; {len(parts)} phrases, {sung:.1f}s of singing')
    loud = np.sqrt((song ** 2).mean()); heard = np.sqrt(np.mean(np.concatenate([mono[a:b] for a, b in parts]) ** 2)) if parts else 0
    if sung < 3 or heard < loud * .06: raise Known('no-singing')
    S = Singer(a.__dict__['seed_vc'], ref); f = S.pitch(S.to16(torch.from_numpy(mono.copy())[None])); f = f[f > 1]
    if not len(f): raise Known('no-singing')
    # whole octaves only, so she stays in tune with the music. People sing about a third above their speaking voice.
    octave = int(np.clip(round(float(np.log2(S.home * 1.35 / float(f.median())))), -1, 1))
    log(f'she speaks at {S.home:.0f} Hz, the song is sung at {float(f.median()):.0f} Hz: {octave:+d} octaves')
    out, X = np.zeros(len(song), 'float32'), int(.03 * SR)
    i, j = hook(parts, song); quiet = np.zeros(int(.2 * SR), 'float32'); first = parts[i:j]; span = [round(first[0][0] / SR, 2), round(first[-1][1] / SR, 2)]
    goes = [first] + pack(parts[:i], 21) + pack(parts[j:], 21); goes = [g for g in goes if g]; peak = max(1, np.abs(music).max() / .99)
    sf.write(f'{a.out}/music.flac', music / peak, SR, subtype='PCM_16')

    def keep(part, w):   # music and voice are turned down together, or the balance changes
        done = [p for g in goes[:1] for p in g] if part == 'hook' else parts
        sf.write(f'{a.out}/voice.flac', out * min(1, .97 / (np.abs(out).max() + 1e-6)) / peak, SR, subtype='PCM_16')
        json.dump({'v': 1, 'part': part, 'hook': span, 'dur': len(song) / SR, 'octave': octave, 'words': w, 'phrases': [[round(s / SR, 2), round(e / SR, 2)] for s, e in done]}, open(f'{a.out}/song.json', 'w'))

    def said(where=None):
        try: return words(mono, where)
        except Exception as err: log('no words:', repr(err)); return []
    size = [sum(e - s for s, e in g) / SR for g in goes]; total, pace, t1 = sum(size), 22., time.time(); at_ = lambda k: .12 + .78 * sum(size[:k]) / total   # pace: seconds of work for one second of singing
    for i, go in enumerate(goes):
        tell(a, at_(i), at_(i + 1), size[i] * pace)
        at = [(max(0, s - X // 2), min(len(mono), e + X // 2)) for s, e in go]
        y = S.sing(np.concatenate([q for s, e in at for q in (mono[s:e], quiet)]), octave, a.steps, a.cfg, 7 + i); o = 0
        for s, e in at:
            z, src = y[o:o + e - s].copy(), mono[s:e]; o += e - s + len(quiet); r = np.linspace(0, 1, X, dtype='float32')
            z *= np.clip(np.sqrt((src ** 2).mean()) / (np.sqrt((z ** 2).mean()) + 1e-6), 0, 4); z[:X] *= r; z[-X:] *= r[::-1]; out[s:e] += z
        pace = (time.time() - t1) / sum(size[:i + 1]); log(f'sung {i + 1}/{len(goes)}: {len(y) / SR:.1f}s')
        if i == 0 and len(goes) > 1 and a.hand:
            keep('hook', said(first)); log(f'the hook, {span[0]} to {span[1]} s'); r = subprocess.run(['bash', a.hand, a.out, 'hook']); log('handed over' if r.returncode == 0 else 'handing over failed, the whole song still follows')
    tell(a, .9, .99, 110); keep('full', []); del S; gc.collect()   # the big listener needs the memory
    w = listen(mono, a.out)
    if len(w) < 5: w = said()
    keep('full', w)
    log(f'done, {len(w)} words')


if __name__ == '__main__':
    if sys.argv[1:2] == ['--listen']: json.dump(words(np.load(sys.argv[2]), model='openai/whisper-large-v3-turbo'), open(sys.argv[2] + '.json', 'w')); sys.exit()
    out = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else '.'
    try: main()
    except Known as e: log(e); os.makedirs(out, exist_ok=True); json.dump({'v': 1, 'error': str(e)}, open(f'{out}/song.json', 'w'))
