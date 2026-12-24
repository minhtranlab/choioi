"""Letter sounds for phonics, cut from whole words that Kokoro reads from phonemes (no letter names).
   stops t p k: the final release of a word (cat, tap, pick): burst + puff only, no vowel after it
   stops d g: the start of a word (dog, gap): voicing + burst, no vowel
   s: the final hiss of "kiss"; m n: the hum at the end of "ham", "tin" (where the voice falls); then held to ~0.45 s
   short vowels a (æ) o (ɑ) i (ɪ): the vowel of cat, cot, kit, between the two stops"""
import numpy as np, subprocess, tempfile, soundfile as sf
W = {'t': ('kˈæt', 'final'), 'p': ('tˈæp', 'final'), 'k': ('pˈɪk', 'final'), 'c': ('pˈɪk', 'final'),
     'd': ('dˈɑɡ', 'initial'), 'g': ('ɡˈæp', 'initial'), 's': ('kˈɪs', 'hiss'), 'm': ('mːː', 'hum'), 'n': ('nːː', 'hum'),
     'a': ('kˈæt', 'vowel'), 'o': ('kˈɑt', 'vowel'), 'i': ('kˈɪt', 'vowel')}
def labels(a, sr, w=0.005):
    n = int(sr * w); E, Lb = [], []
    for i in range(0, len(a) - n * 4, n):
        f = a[i:i + n * 4]; E.append(np.sqrt(np.mean(a[i:i + n] ** 2)))
        f0 = f - f.mean(); ac = np.correlate(f0, f0, 'full')[len(f) - 1:]; ac /= (ac[0] + 1e-9)
        Lb.append(ac[int(sr / 400):int(sr / 70)].max())
    E = np.array(E); mx = E.max()
    return np.array([0 if e < mx * 0.03 else (2 if v > 0.45 else 1) for e, v in zip(E, Lb)]), E, n
def runs(L):
    out, i = [], 0
    while i < len(L):
        j = i
        while j < len(L) and L[j] == L[i]: j += 1
        out.append((int(L[i]), i, j)); i = j
    return out
def fade(x, sr, ms=8):
    k = min(len(x) // 3, int(sr * ms / 1000)); x = x.copy()
    if k: x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k)
    return x
def hold(x, sr, secs):
    if len(x) / sr >= secs: return x
    with tempfile.TemporaryDirectory() as d:
        sf.write(d + '/i.wav', x, sr)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', d + '/i.wav', '-af', f'rubberband=tempo={len(x) / sr / secs:.4f}:pitchq=quality', d + '/o.wav'], check=True)
        y, _ = sf.read(d + '/o.wav', dtype='float32')
    return y
def cut(a, sr, how):
    L, E, n = labels(a, sr); R = runs(L)
    if how == 'final':        # the last noise run after a silence (the release of the final stop)
        r = [x for x in R if x[0] == 1][-1]; s, e = r[1], r[2] + 2
    elif how == 'initial':    # from the start to the end of the first noise run after the first voiced run (voicing + burst)
        i = next(k for k, x in enumerate(R) if x[0] == 2); j = next(k for k in range(i + 1, len(R)) if R[k][0] == 1)
        s, e = R[i][1], R[j][2]
    elif how == 'hiss':       # the last noise run (final s)
        r = [x for x in R if x[0] == 1][-1]; s, e = r[1] + 2, r[2]
    elif how == 'hum':        # Kokoro's long m / n: the first part is a closed-mouth hum (almost nothing between 1 and 3 kHz), then it opens into a vowel
        w = int(sr * 0.02); q = np.fft.rfftfreq(w, 1 / sr)
        def mid(i): sp = np.abs(np.fft.rfft(a[i:i + w] * np.hanning(w))) ** 2; return sp[(q > 1000) & (q < 3000)].sum() / sp.sum()
        st = next(k for k in range(len(L)) if L[k]) * n
        while mid(st) > 0.1 and st < len(a) // 2: st += w // 4      # a soft start that is not yet the hum
        e = st
        while e + w < len(a) and mid(e) <= 0.1: e += w // 4
        s, e = st // n + 2, e // n - 1
    elif how == 'vowel':      # the longest voiced run, without its edges
        r = max((x for x in R if x[0] == 2), key=lambda x: x[2] - x[1]); s, e = r[1] + 3, r[2] - 3
    x = fade(np.asarray(a[s * n:e * n], dtype=np.float32), sr)
    if how in ('hiss', 'hum'): x = fade(hold(x, sr, 0.45), sr, 25)
    if how == 'vowel': x = fade(hold(x, sr, 0.28), sr, 15)
    return x
def letter_sound(K, letter, voice='af_heart', speed=0.8, lang='en-us'):
    w, how = W[letter.lower()]
    a, sr = K.create(w, voice=voice, speed=speed, lang=lang, is_phonemes=True)
    return cut(np.asarray(a, dtype=np.float32), sr, how), sr
