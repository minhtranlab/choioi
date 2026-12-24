"""Tiếng cho video: ghép giọng đọc sẵn và tiếng động của app (tone/noise được ghi lại lúc quay, dựng lại ở đây) thành một file wav."""
import numpy as np, soundfile as sf
from scipy.signal import lfilter
SR = 24000
HOOK = """()=>{ if(window.__snd) return; window.__snd=[]; const ot=tone, on=noise;
  tone=(f,d,type='sine',vol=.18,when=0,slide,dest)=>{ window.__snd.push({k:'t',t:performance.now(),f,d,type,vol,when:when||0,slide:slide||0}); return ot(f,d,type,vol,when,slide,dest) };
  noise=(d,vol=.4,when=0,freq=1800)=>{ window.__snd.push({k:'n',t:performance.now(),d,vol,when:when||0,freq}); return on(d,vol,when,freq) } }"""
def tone(f, d, typ, vol, slide):
    n = int((d + .05) * SR); t = np.arange(n) / SR; u = np.minimum(t / d, 1)
    fr = f * (slide / f) ** u if slide else np.full(n, float(f)); ph = np.cumsum(fr) / SR
    x = {'sine': np.sin(2 * np.pi * ph), 'square': np.sign(np.sin(2 * np.pi * ph)), 'sawtooth': 2 * (ph % 1) - 1, 'triangle': 2 * np.abs(2 * (ph % 1) - 1) - 1}.get(typ, np.sin(2 * np.pi * ph))
    return (x * vol * (0.001 / vol) ** u).astype(np.float32)
def noise(d, vol, freq, rng):
    n = max(8, int(SR * d)); x = (rng.random(n) * 2 - 1) * (1 - np.arange(n) / n) ** 3
    w = 2 * np.pi * min(freq, SR * .45) / SR; al = np.sin(w) / 2; b = [al, 0, -al]; a = [1 + al, -2 * np.cos(w), 1 - al]   # band-pass, Q = 1
    return (lfilter(b, a, x) * vol).astype(np.float32)
def mix(dur, clips, snd, t0, out, sfx_gain=.9):
    """clips: [(time s, wav path)] · snd: the page's log of tone/noise calls · t0: performance.now() of second 0"""
    buf = np.zeros(int(dur * SR) + SR, np.float32); rng = np.random.default_rng(3)
    def put(at, x, g=1.0):
        i = int(at * SR)
        if i < 0: x = x[-i:]; i = 0
        j = min(len(buf), i + len(x))
        if j > i: buf[i:j] += x[:j - i] * g
    for at, p in clips:
        x, sr = sf.read(p, dtype='float32'); put(at, x)
    for e in snd:
        at = (e['t'] - t0) / 1000 + e.get('when', 0)
        put(at, tone(e['f'], e['d'], e['type'], e['vol'], e['slide']) if e['k'] == 't' else noise(e['d'], e['vol'], e['freq'], rng), sfx_gain)
    sf.write(out, np.clip(buf[:int(dur * SR)], -1, 1), SR)
