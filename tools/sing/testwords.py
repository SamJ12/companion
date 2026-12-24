"""Test on GitHub only: is every part written in the language it is sung in? Speaks known lines in several languages over music, the way a mixed song goes."""
import difflib, re, subprocess, sys, unicodedata
import librosa, numpy as np, soundfile as sf, sing
from gtts import gTTS
SONGS = {
    'French': [('fr', 'Je marche seul dans la ville, les lumières brillent sur la Seine'), ('fr', 'Tu me manques chaque nuit, je rêve encore de toi'), ('fr', 'Danse avec moi jusqu\'au matin, mon amour')],
    'French with an English guest': [('fr', 'Je marche seul dans la ville, les lumières brillent sur la Seine'), ('fr', 'Tu me manques chaque nuit, je rêve encore de toi'), ('en', 'Hold me closer tonight, I never want to let you go'), ('en', 'We can dance until the morning, baby stay with me'), ('fr', 'Danse avec moi jusqu\'au matin, mon amour')],
    'English with an Arabic verse': [('en', 'Every road I take is leading me back to your door'), ('en', 'I hear your voice in the wind, calling my name'), ('ar', 'يا حبيبي قلبي معك في كل مكان وفي كل زمان'), ('ar', 'تعال معي نرقص تحت ضوء القمر الليلة'), ('en', 'Hold me closer tonight, I never want to let you go')],
    'Spanish and English': [('es', 'Esta noche quiero bailar contigo bajo las estrellas'), ('en', 'Turn the music up, let me see you move'), ('es', 'No me digas que te vas, mi corazón es tuyo')],
}
plain = lambda s: ' '.join(re.sub(r'[^\w ]', ' ', ''.join(c for c in unicodedata.normalize('NFKD', s.lower()) if not unicodedata.combining(c))).split())
bad = 0
for name, ls in SONGS.items():
    v = [np.zeros(sing.SR)]; at = []
    for i, (l, t) in enumerate(ls):
        gTTS(t, lang=l).save('/tmp/l.mp3'); y = librosa.load('/tmp/l.mp3', sr=sing.SR)[0]; y = librosa.effects.time_stretch(librosa.effects.pitch_shift(y, sr=sing.SR, n_steps=[0, 2, -2, 3, 1][i % 5]), rate=.85); a = sum(map(len, v)) / sing.SR; v += [y / np.abs(y).max() * .6, np.zeros(int(sing.SR * [.35, 1.1][i % 2]))]; at.append((a, a + len(y) / sing.SR))
    v = np.concatenate(v); print('=====', name, f'{len(v) / sing.SR:.0f}s', flush=True); w = sing.words(v.astype('float32'), model='openai/whisper-large-v3-turbo')
    for (l, t), (a, b) in zip(ls, at):
        got = ' '.join(x[0] for x in w if a - .2 <= (x[1] + x[2]) / 2 <= b + .3); r = difflib.SequenceMatcher(None, plain(got), plain(t)).ratio(); bad += r < .7; print(f'  {l} {r:.0%}  {got}', flush=True)
print('lines in the wrong language or badly heard:', bad); sys.exit(bad > 1)
