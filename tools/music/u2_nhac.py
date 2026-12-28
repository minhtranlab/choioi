#!/usr/bin/env python3
"""Nhạc và tiếng con vật cho Unit 2–7 (phiếu #28, 28/12/2026). Tự dựng, không dùng bản thu nào của người khác.

  python3 tools/music/u2_nhac.py music            # ghi vào music/: hskt-1.mp3, hskt-2.mp3, dance.mp3, sfx-*.mp3
  python3 tools/music/u2_nhac.py music --chi sfx  # chỉ tiếng con vật

Nhạc: nốt viết tay bên dưới, chơi bằng bộ âm FluidR3 GM (© Frank Wen, giấy phép MIT) qua TinySoundFont
(pip install --no-deps tinysoundfont; file FluidR3_GM.sf2 đặt ở ~/models hoặc /usr/share/sounds/sf2, đổi bằng biến CHOI_SF2).
  hskt   "Head, Shoulders, Knees and Toes": giai điệu dân gian Anh "London Bridge Is Falling Down" (thế kỷ 18, đã hết bản quyền),
         một trong hai giai điệu quen dùng cho bài hát này. Bản phối là của mình. hskt-1: chậm (96 nhịp/phút); hskt-2: nhanh hơn (120), cao hơn một quãng tám.
  dance  điệu nhảy đêm hội (Unit 2 Màn 10 và các trang nhảy): tự viết.
Tiếng con vật (sfx-*): tổng hợp bằng numpy, không phải bản thu thật. Mỗi con một quãng cao, một nhịp, một màu tiếng khác hẳn:
  vịt  : ba tiếng "quạc" khàn, giọng mũi, quãng giữa (nguồn răng cưa 300→210 Hz qua hai cộng hưởng 950 Hz và 2,4 kHz)
  ếch  : hai tiếng "ộp ộp" trầm, từng xung rời nghe rõ (40–56 xung mỗi giây, cộng hưởng 300 → 560 Hz)
  chim : chuỗi "chíp chíp" cao và trong (sóng sin 2,8–5,5 kHz lướt nhanh, có láy)
Mọi file được cân cùng độ to (EBU R128) và có bộ giới hạn đỉnh, như nhạc của Unit 1."""
import argparse, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf

SR = 44100
SF2 = os.environ.get('CHOI_SF2') or next((p for p in (os.path.expanduser('~/models/FluidR3_GM.sf2'), '/usr/share/sounds/sf2/FluidR3_GM.sf2') if os.path.exists(p)), '')
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def pitch(n):
    p = NOTE[n[0]]; r = n[1:]
    if r[0] in '#b': p += 1 if r[0] == '#' else -1; r = r[1:]
    return 12 * (int(r) + 1) + p
def seq(text, dflt=1.0):
    """'G4:1.5 A4:.5 r | C4+E4:2' → [(pitches, beats)]; '|' chỉ để dễ đọc"""
    out = []
    for tok in text.replace('|', ' ').split():
        n, _, d = tok.partition(':'); out.append(([] if n == 'r' else [pitch(x) for x in n.split('+')], float(d) if d else dflt))
    return out

def render(parts, bpm, tail=1.6):
    """parts: [{prog, bank, ch, notes, vel, legato}] → float32 stereo"""
    import tinysoundfont
    if not SF2: sys.exit('Không thấy FluidR3_GM.sf2 (đặt ở ~/models, hoặc đặt biến CHOI_SF2)')
    syn = tinysoundfont.Synth(samplerate=SR); sfid = syn.sfload(SF2); ev = []; end = 0
    for i, P in enumerate(parts):
        ch = P.get('ch', i); syn.program_select(ch, sfid, P.get('bank', 0), P['prog']); t = 0.0
        for k, (ps, d) in enumerate(P['notes']):
            v = P['vel'](t, k) if callable(P.get('vel')) else P.get('vel', 90)
            for p in ps: ev.append((t * 60 / bpm, 1, ch, p, int(v))); ev.append(((t + d * P.get('legato', .9)) * 60 / bpm, 0, ch, p, 0))
            t += d
        end = max(end, t * 60 / bpm)
    ev.sort(key=lambda e: (e[0], e[1])); out = []; now = 0
    for (t, on, ch, p, v) in ev:
        n = int(round(t * SR)) - now
        if n > 0: out.append(np.frombuffer(syn.generate(n), dtype=np.float32).reshape(-1, 2).copy()); now += n
        (syn.noteon(ch, p, v) if on else syn.noteoff(ch, p))
    out.append(np.frombuffer(syn.generate(int((end + tail) * SR) - now), dtype=np.float32).reshape(-1, 2).copy())
    return np.concatenate(out)

def save(a, path, lufs=-17, kbps=96, fade=.5):
    """cân độ to (EBU R128), giới hạn đỉnh, mp3"""
    a = a.astype(np.float32); n = int(fade * SR)
    if n and len(a) > n: a[-n:] *= np.linspace(1, 0, n)[:, None] if a.ndim == 2 else np.linspace(1, 0, n)
    with tempfile.TemporaryDirectory() as d:
        sf.write(d + '/i.wav', a, SR)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', d + '/i.wav', '-af', f'loudnorm=I={lufs}:TP=-1.5:LRA=11,alimiter=limit=0.89', '-ar', '44100', '-ac', '2' if a.ndim == 2 else '1', '-b:a', f'{kbps}k', path], check=True)
    print(f'{path}: {len(a) / SR:.1f} s, {os.path.getsize(path) / 1024:.0f} KB')

# ---------------------------------------------------------------- nhạc
def hskt():
    """London Bridge, giọng Đô trưởng. 8 ô nhịp 4/4. Lượt 1: 96 nhịp/phút; lượt 2: 120 (trẻ em hay hát nhanh dần)."""
    mel = 'G4:1.5 A4:.5 G4 F4 | E4 F4 G4:2 | D4 E4 F4:2 | E4 F4 G4:2 | G4:1.5 A4:.5 G4 F4 | E4 F4 G4:2 | D4:2 G4:2 | E4 C4:3'
    bass = 'C3:2 G2:2 | C3:2 G2:2 | G2:2 D3:2 | C3:2 G2:2 | C3:2 G2:2 | C3:2 E3:2 | G2:2 G2:2 | C3:2 C3:2'
    ch = 'r C4+E4+G4 r C4+E4+G4 | r C4+E4+G4 r C4+E4+G4 | r B3+D4+G4 r B3+D4+G4 | r C4+E4+G4 r C4+E4+G4 | r C4+E4+G4 r C4+E4+G4 | r C4+E4+G4 r C4+E4+G4 | r B3+D4+F4 r B3+D4+F4 | r C4+E4+G4 C4+E4+G4:2'
    # trống: 37 = gõ vành, 42 = hi-hat, 54 = lục lạc, 39 = vỗ tay
    drum = ' '.join(['F#2:.5 F#2:.5 D#2:.5 F#2:.5 F#2:.5 F#2:.5 D#2:.5 F#2:.5'] * 7 + ['F#2:.5 F#2:.5 D#2:.5 F#2:.5 D#2 D#2'])
    def one(bpm, hi):
        up = (lambda s: s.replace('4', '5').replace('3', '4x').replace('4x', '4')) if hi else (lambda s: s)
        return render([
            {'prog': 12, 'notes': seq(mel.replace('4', '5')), 'vel': 108, 'legato': .95},                 # marimba, quãng 5
            {'prog': 73, 'notes': seq(mel.replace('4', '5') if not hi else mel.replace('4', '6')), 'vel': 74 if not hi else 86, 'legato': .9},   # sáo
            {'prog': 24, 'notes': seq(ch), 'vel': 62, 'legato': .5},                                     # ghi-ta dây ni-lông
            {'prog': 32, 'notes': seq(bass), 'vel': 92, 'legato': .8},                                   # bass gỗ
            {'prog': 0, 'bank': 128, 'ch': 9, 'notes': seq(drum), 'vel': lambda t, k: 70 if k % 4 == 2 else 46, 'legato': .5},
        ], bpm, tail=1.2 if not hi else 1.8)
    a, b = one(96, False), one(120, True)
    count = render([{'prog': 0, 'bank': 128, 'ch': 9, 'notes': seq('C#2 C#2 C#2 C#2'), 'vel': 80, 'legato': .4}], 96, tail=0)   # bốn tiếng gõ que đếm nhịp vào
    cnt2 = render([{'prog': 0, 'bank': 128, 'ch': 9, 'notes': seq('C#2 C#2 C#2 C#2'), 'vel': 84, 'legato': .4}], 120, tail=0)
    return np.concatenate([count, a]), np.concatenate([cnt2, b])   # hskt-1: 4 phách đếm + 32 phách ở 96 (0,625 s/phách) · hskt-2: 4 + 32 phách ở 120 (0,5 s/phách)

def dance():
    """điệu nhảy đêm hội: 8 ô nhịp, Đô trưởng, 124 nhịp/phút, kết rõ"""
    mel = 'E5:.5 G5:.5 C6 G5:.5 E5:.5 G5 | F5:.5 A5:.5 C6 A5:.5 F5:.5 A5 | G5:.5 B5:.5 D6 B5:.5 G5:.5 D6 | C6:.5 B5:.5 A5:.5 G5:.5 E5 G5 | ' \
          'E5:.5 G5:.5 C6 G5:.5 E5:.5 C6 | F5:.5 A5:.5 C6 D6:.5 C6:.5 A5 | G5:.5 G5:.5 A5:.5 B5:.5 C6:.5 D6:.5 E6 | C6 G5 C6:2'
    bass = 'C3 C3:.5 G2:.5 C3 E3 | F2 F2:.5 C3:.5 F2 A2 | G2 G2:.5 D3:.5 G2 B2 | C3 C3:.5 G2:.5 C3 G2 | C3 C3:.5 G2:.5 C3 E3 | F2 F2:.5 C3:.5 F2 A2 | G2 G2:.5 D3:.5 G2 B2 | C3 G2 C3:2'
    ch = ' | '.join(f'r:.5 {c}:.5 r:.5 {c}:.5 r:.5 {c}:.5 r:.5 {c}:.5' for c in ['C4+E4+G4', 'C4+F4+A4', 'B3+D4+G4', 'C4+E4+G4', 'C4+E4+G4', 'C4+F4+A4', 'B3+D4+G4']) + ' | C4+E4+G4 B3+D4+G4 C4+E4+G4:2'
    kick = ' '.join(['C2 r C2:.5 C2:.5 r'] * 7 + ['C2 C2 C2:2'])            # 36 trống trầm
    snare = ' '.join(['r D#2 r D#2'] * 7 + ['r D#2 D#2:2'])                  # 39 vỗ tay
    hat = ' '.join(['F#2:.5'] * 56 + ['A#3:2', 'r:2'])                       # 42 hi-hat, 58 … kết
    tamb = ' '.join(['r:.5 F#3:.5'] * 28 + ['r:4'])                          # 54 lục lạc
    return render([
        {'prog': 114, 'notes': seq(mel), 'vel': 110, 'legato': .9},          # trống thép
        {'prog': 12, 'notes': seq(mel), 'vel': 84, 'legato': .9},            # marimba
        {'prog': 24, 'notes': seq(ch), 'vel': 66, 'legato': .5},
        {'prog': 32, 'notes': seq(bass), 'vel': 100, 'legato': .8},
        {'prog': 0, 'bank': 128, 'ch': 9, 'notes': seq(kick), 'vel': 104, 'legato': .5},
        {'prog': 0, 'bank': 128, 'ch': 9, 'notes': seq(snare), 'vel': 84, 'legato': .5},
        {'prog': 0, 'bank': 128, 'ch': 9, 'notes': seq(hat), 'vel': 50, 'legato': .5},
        {'prog': 0, 'bank': 128, 'ch': 9, 'notes': seq(tamb), 'vel': 58, 'legato': .5},
    ], 124, tail=1.6)

# ---------------------------------------------------------------- tiếng con vật (tổng hợp)
def bp(x, f, q):
    """bộ lọc thông dải bậc hai (RBJ)"""
    from scipy.signal import lfilter
    w = 2 * np.pi * f / SR; al = np.sin(w) / (2 * q); b = [al, 0, -al]; a = [1 + al, -2 * np.cos(w), 1 - al]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)
def env(n, a=.01, r=.05, hold=1.0):
    e = np.ones(n) * hold; na, nr = int(a * SR), int(r * SR); e[:na] = np.linspace(0, hold, na); e[-nr:] = np.linspace(hold, 0, nr); return e
def sil(s): return np.zeros(int(s * SR))

def duck():
    rng = np.random.default_rng(3); out = []
    for k, (dur, amp, f0) in enumerate([(.26, 1.0, 305), (.21, .82, 290), (.20, .7, 278)]):
        n = int(dur * SR); t = np.arange(n) / SR
        f = f0 * (1 - .32 * (t / dur) ** 1.4) * (1 + .03 * np.sin(2 * np.pi * 38 * t))       # giọng tụt xuống, hơi rung
        ph = 2 * np.pi * np.cumsum(f) / SR; src = 2 * ((ph / (2 * np.pi)) % 1) - 1                # răng cưa
        src = src * (1 + .55 * np.sign(np.sin(2 * np.pi * 42 * t))) + .25 * rng.standard_normal(n)   # khàn (điều biên thô) + hơi
        y = 1.0 * bp(src, 950, 4) + .9 * bp(src, 2400, 6) + .35 * bp(src, 1500, 3) + .2 * bp(src, 3600, 5)   # giọng mũi
        out += [y * env(n, .012, .07) * amp, sil(.085)]
    return np.concatenate(out[:-1])

def frog():
    rng = np.random.default_rng(5); out = []
    def croak(dur, rate0, rate1, f0, f1, amp):
        n = int(dur * SR); t = np.arange(n) / SR; rate = rate0 + (rate1 - rate0) * t / dur
        ph = np.cumsum(rate) / SR; pulses = np.zeros(n); idx = np.where(np.diff(np.floor(ph)) > 0)[0]
        pulses[idx] = 1 + .2 * rng.standard_normal(len(idx))                                    # từng xung rời: tiếng "rrr" của ếch
        y = np.zeros(n); seg = 6
        for s in range(seg):                                                                    # cộng hưởng trượt dần
            a, b = s * n // seg, (s + 1) * n // seg; fc = f0 + (f1 - f0) * (s + .5) / seg
            w = np.zeros(n); w[a:b] = 1; w = np.convolve(w, np.ones(400) / 400, 'same')
            y += w * (bp(pulses, fc, 6) + .12 * bp(pulses, fc * 2.4, 8) + .6 * bp(pulses, 170, 2.5))
        return y * env(n, .01, .05) * amp
    for _ in range(2):
        out += [croak(.15, 40, 44, 300, 330, .8), sil(.04), croak(.26, 44, 56, 340, 560, 1.0), sil(.24)]
    return np.concatenate(out[:-1])

def bird():
    out = []
    def chirp(dur, f0, f1, amp=1, vib=0):
        n = int(dur * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * (t / dur) ** .8 + vib * np.sin(2 * np.pi * 34 * t)
        ph = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(ph) + .18 * np.sin(2 * ph)) * env(n, .008, .03) * amp
    for (d, a, b, g, v) in [(.09, 3300, 4700, .9, 0), (.09, 3400, 4900, 1, 0), (.16, 5200, 3600, 1, 0), (0, 0, 0, 0, 0), (.07, 3800, 5200, .9, 0), (.07, 3900, 5400, 1, 0), (.07, 4000, 5500, 1, 0), (.28, 4600, 4200, .95, 420)]:
        out += [sil(.16)] if d == 0 else [chirp(d, a, b, g, v), sil(.05)]
    return np.concatenate(out[:-1])

SFX = {'duck': duck, 'frog': frog, 'bird': bird}
if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('out'); ap.add_argument('--chi', default='', help='nhac | sfx'); A = ap.parse_args(); os.makedirs(A.out, exist_ok=True)
    if A.chi != 'sfx':
        a, b = hskt(); save(a, os.path.join(A.out, 'hskt-1.mp3'), fade=.2); save(b, os.path.join(A.out, 'hskt-2.mp3'), fade=.3)
        save(dance(), os.path.join(A.out, 'dance.mp3'), fade=.4)
    if A.chi != 'nhac':
        for k, f in SFX.items():
            y = f(); y = y / np.abs(y).max() * .8; save(np.concatenate([sil(.02), y, sil(.06)]), os.path.join(A.out, f'sfx-{k}.mp3'), lufs=-19, kbps=64, fade=.02)
