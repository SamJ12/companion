"""Test on GitHub only: is the result in time, in tune, in her voice, and are the words still there? Prints numbers, keeps no audio."""
import json, sys
import librosa, numpy as np, soundfile as sf
d, truth, ref = sys.argv[1:4]; j = json.load(open(d + '/song.json')); print('song.json', {k: v for k, v in j.items() if k != 'words'}, len(j.get('words', [])), 'words')
if j.get('error'): sys.exit(0 if len(sys.argv) > 4 and sys.argv[4] == j['error'] else 1)
v, sr = sf.read(d + '/voice.flac'); m, _ = sf.read(d + '/music.flac'); t, _ = sf.read(truth); print('lengths', len(v), len(m), len(t)); assert len(v) == len(m) == len(t)
env = lambda x: np.sqrt(np.convolve(x ** 2, np.ones(882) / 882, 'same')[::441]); a, b = env(v), env(t); a, b = a - a.mean(), b - b.mean()
c = [(np.dot(a[max(0, k):len(a) + min(0, k)], b[max(0, -k):len(b) - max(0, k)]) / np.linalg.norm(a) / np.linalg.norm(b), k * 10) for k in range(-30, 31)]; print('timing: best match %.2f at %d ms' % max(c))
f = lambda x: librosa.pyin(librosa.resample(x, orig_sr=sr, target_sr=16000), fmin=70, fmax=900, sr=16000, hop_length=320)[0]
p, q = f(v), f(t); ok = np.isfinite(p) & np.isfinite(q); cents = 1200 * np.log2(p[ok] / q[ok]) - 1200 * j['octave']; print('tune: median error %.0f cents, within a quarter tone %.0f%%' % (np.median(np.abs(cents)), 100 * np.mean(np.abs(cents) < 50)))
gap = np.ones(len(v), bool)
for s, e in j['phrases']: gap[int(s * sr) - 2000:int(e * sr) + 2000] = False
print('noise between phrases: %.5f' % (np.sqrt(np.mean(v[gap] ** 2)) if gap.any() else 0), 'peaks', np.abs(v).max(), np.abs(m).max(), 'first word', j['words'][:1])
import difflib, sing
try: mine = ' '.join(w[0] for w in sing.words(v.astype('float32'))).lower(); print('words kept: %.0f%%' % (100 * difflib.SequenceMatcher(None, mine.split(), ' '.join(w[0] for w in j['words']).lower().split()).ratio()))
except Exception as e: print('words check failed', repr(e))
from resemblyzer import VoiceEncoder, preprocess_wav
E_ = VoiceEncoder('cpu'); emb = lambda x, r: E_.embed_utterance(preprocess_wav(x.astype('float32'), source_sr=r)); r, rs = librosa.load(ref, sr=None); R = emb(r, rs)
print('voice: like her %.2f (the original singer is %.2f)' % (emb(v, sr) @ R, emb(t, sr) @ R))
