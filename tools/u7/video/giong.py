#!/usr/bin/env python3
"""Giọng máy cho video (không phải giọng thật của app): đọc sẵn từng câu bằng Kokoro (tiếng Anh) hoặc Piper vais1000 (tiếng Việt), lưu
wav 24 kHz vào thư mục tạm, trả về độ dài từng câu. Mỗi bạn một giọng và một cao độ riêng (nâng cao độ bằng cách đọc chậm rồi tua nhanh).
    from giong import en_clip, vi_clip"""
import os, hashlib, subprocess, sys, json
import numpy as np, soundfile as sf
MODELS = os.environ.get('CHOI_MODELS', '/home/claude/models'); CACHE = os.environ.get('U7_VIDEO_CACHE', '/tmp/va/giong'); os.makedirs(CACHE, exist_ok=True)
SR = 24000
VOICE = {'C': ('af_heart', .86, 1.0), 'Kid': ('af_sky', .9, 1.38),   # 'Kid': the child who plays (the voice the microphone 'hears' in the film)
          'Lam': ('am_puck', 1.0, 1.2), 'Na': ('af_nova', 1.0, 1.22), 'Ben': ('am_adam', .98, 1.26), 'P': ('af_bella', 1.12, 1.5), 'Bac': ('am_michael', .9, .95), 'Mum': ('af_heart', .8, .82), 'Pip': ('af_bella', 1.2, 1.6), 'Dog': ('am_adam', 1.1, .9), 'Cat': ('af_nova', .9, 1.4), 'Bird': ('af_bella', 1.2, 1.6), 'Cow': ('am_michael', .75, .7), 'Pig': ('am_puck', 1.1, .85), 'Horse': ('am_adam', 1, .8), 'Duck': ('af_bella', 1.15, 1.3)}
_k = None
def _kokoro():
    global _k
    if _k is None:
        from kokoro_onnx import Kokoro
        _k = Kokoro(os.path.join(MODELS, 'kokoro-v1.0.onnx'), os.path.join(MODELS, 'voices-v1.0.bin'))
    return _k
def _resample(x, factor):   # play `factor` times faster (and higher)
    n = int(len(x) / factor); return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype(np.float32)
def _trim(x, thr=.008):
    idx = np.where(np.abs(x) > thr)[0]
    return x if len(idx) == 0 else x[max(0, idx[0] - 600): min(len(x), idx[-1] + 2400)]
def _norm(x, peak=.82):
    m = float(np.max(np.abs(x))) if len(x) else 0; return x if m < 1e-4 else (x * (peak / m)).astype(np.float32)
def en_clip(who, text):
    v, sp, pitch = VOICE.get(who, VOICE['C']); h = hashlib.md5(f'en|{v}|{sp}|{pitch}|{text}'.encode()).hexdigest()[:16]; p = os.path.join(CACHE, h + '.wav')
    if not os.path.exists(p):
        t = text.replace('“', '').replace('”', '').replace('’', "'").replace('…', '.')
        x, sr = _kokoro().create(t, voice=v, speed=sp / pitch, lang='en-us'); x = np.asarray(x, np.float32)
        if pitch != 1: x = _resample(x, pitch)
        sf.write(p, _norm(_trim(x)), SR)
    return p, sf.info(p).duration
def vi_clip(text, speed=1.0):
    h = hashlib.md5(f'vi|vais1000|{speed}|{text}'.encode()).hexdigest()[:16]; p = os.path.join(CACHE, h + '.wav')
    if not os.path.exists(p):
        raw = p[:-4] + '.raw.wav'; m = os.path.join(MODELS, 'vits-piper-vi_VN-vais1000-medium', 'vi_VN-vais1000-medium.onnx')
        subprocess.run([sys.executable, '-m', 'piper', '-m', m, '-f', raw, '--length-scale', str(1 / speed)], input=text.encode('utf-8'), check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        x, sr = sf.read(raw, dtype='float32'); os.remove(raw)
        if sr != SR: x = np.interp(np.linspace(0, len(x) - 1, int(len(x) * SR / sr)), np.arange(len(x)), x).astype(np.float32)
        sf.write(p, _norm(_trim(x)), SR)
    return p, sf.info(p).duration
