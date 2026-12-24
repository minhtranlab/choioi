#!/usr/bin/env python3
"""Video B và C: truyện tranh động của Hướng B (Bảo tàng tí hon ở Sân chơi) và Hướng C (Vở kịch sáu màn), mỗi video khoảng 3 phút.
Dùng lại khung sách truyện của bản thử (trang Xem có chuyển động, 3 trang Làm chơi thật mỗi hướng), hình phác trong art/u7/phac/,
truyện trong tools/u7/video/huong-bc.js. Lời kể tiếng Việt bằng giọng máy Piper (vais1000), từ tiếng Anh bằng Kokoro; tiếng động của app
được ghi lại lúc quay và dựng lại. Quay trong Chromium 1280×720, tốc độ thật.
    python3 tools/u7/video/ve_phac.py && python3 tools/u7/video/phim_bc.py            # → u7-thu/video/video-b.mp4, video-c.mp4
    python3 tools/u7/video/phim_bc.py --chi b --trang 0-2                              # thử vài trang"""
import argparse, glob, hashlib, json, os, socket, subprocess, sys, time
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE))); sys.path.insert(0, HERE)
from giong import en_clip, vi_clip, CACHE, SR
import am
ap = argparse.ArgumentParser(); ap.add_argument('--chi', default='b,c'); ap.add_argument('--trang', default=''); ap.add_argument('--tmp', default='/tmp/vbc'); ap.add_argument('--crf', type=int, default=27); ap.add_argument('--chuan-bi', action='store_true', help='chỉ đọc sẵn lời kể, chưa quay'); A = ap.parse_args()
os.makedirs(A.tmp, exist_ok=True); OUTDIR = os.path.join(ROOT, 'u7-thu', 'video'); os.makedirs(OUTDIR, exist_ok=True); W, H = 1280, 720
ART = {}
for f in glob.glob(os.path.join(ROOT, 'art', 'u7', 'phac', '*.svg')):
    n = os.path.basename(f)[:-4]; ART[('nen/phac-' + n[4:]) if n.startswith('nen-') else ('do/phac-' + n)] = open(f, encoding='utf-8').read().replace(' xmlns="http://www.w3.org/2000/svg"', '')
for k, f in {'nen/san-choi-toi': 'art/u2/nen/san-choi-toi.svg'}.items():   # one more picture, only for the films: read from Unit 2's art, not copied
    ART[k] = open(os.path.join(ROOT, f), encoding='utf-8').read().replace(' xmlns="http://www.w3.org/2000/svg"', '')
JS = open(os.path.join(HERE, 'huong-bc.js'), encoding='utf-8').read()
INJ = 'Object.assign(U7.ART,' + json.dumps(ART, ensure_ascii=False) + ');\n' + JS
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
def line_clip(segs):   # one line: Vietnamese parts by the Vietnamese voice, English words by the English voice
    h = hashlib.md5(json.dumps(segs, ensure_ascii=False).encode()).hexdigest()[:16]; p = os.path.join(CACHE, 'L' + h + '.wav')
    if not os.path.exists(p):
        xs = []
        for lang, t in segs:
            q = vi_clip(t, 1.08)[0] if lang == 'vi' else en_clip('C', t)[0]; x, sr = sf.read(q, dtype='float32'); xs += [x, np.zeros(int(.1 * SR), np.float32)]
        sf.write(p, np.concatenate(xs[:-1]), SR)
    return p, sf.info(p).duration
SKIP = .48   # the magenta square that marks second 0 shows for 0.4 s: the film starts just after it
def ff(*a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
def mark_time(video):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-t', '8', '-i', video, '-vf', 'fps=50,crop=20:20:4:4,scale=1:1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    for i, (r, g, b) in enumerate(np.frombuffer(raw, np.uint8).reshape(-1, 3).astype(int)):
        if r > 200 and b > 200 and g < 90: return i / 50
    raise SystemExit('không thấy dấu mốc trong ' + video)
TITLE = """([a,b,c])=>{ const d=document.createElement('div'); d.id='vtitle'; d.style.cssText='position:fixed;inset:0;z-index:99999;background:#FFF6E0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;font-family:Nunito,system-ui,sans-serif;color:#3A1B49;text-align:center;padding:0 80px';
  d.innerHTML=`<div style="position:absolute;left:0;top:0;width:28px;height:28px;background:#FF00FF" id="vmark"></div><div style="font-size:30px;font-weight:800;opacity:.7">${c}</div><div style="font-size:72px;font-weight:900">${a}</div><div style="font-size:36px;font-weight:800;opacity:.85">${b}</div>`;
  document.body.append(d); setTimeout(()=>{ const m=document.getElementById('vmark'); if(m) m.remove() },400); return performance.now() }"""
from playwright.sync_api import sync_playwright
FILM = {'b': (20, 'Hướng B · Bảo tàng tí hon ở Sân chơi', 'The Tiny Museum', 'video-b.mp4'), 'c': (21, 'Hướng C · Vở kịch sáu màn', 'A Play in Six Acts', 'video-c.mp4')}
try:
    with sync_playwright() as p:
        br = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        for k in A.chi.split(','):
            li, vi, en, fn = FILM[k]
            pg = br.new_page(); pg.goto(f'http://127.0.0.1:{port}/u7-thu/index.html?lang=vi'); pg.wait_for_function('()=>!!(window.__u7&&window.__u7.lines)'); pg.add_script_tag(content=INJ)
            L = pg.evaluate("""(li)=>{ const add=[['C','Listen!','Con nghe nhé!'],['C','Try again!','Con thử lại nhé!'],...U7.COMMON].map(l=>({who:l[0],en:l[1],vi:l[2]}));
               return {n:U7.L[li].pages.length, lines:[...add,...window.__u7.lines(U7.L[li])].map(l=>({who:l.who,key:'vi|'+l.who+'|'+u7clean(l.vi),segs:u7segs(u7clean(l.vi),'vi').map(g=>[g.lang,g.t])}))} }""", li); pg.close()
            DUR = {}; CLIP = {}
            for l in L['lines']:
                if l['key'] in DUR or not l['segs']: continue
                q, d = line_clip(l['segs']); DUR[l['key']] = round(d * 1000); CLIP[l['key']] = q
            print(f'{vi}: {len(DUR)} câu đã đọc sẵn, {sum(DUR.values())/1000:.0f} giây lời', flush=True)
            if A.chuan_bi: continue
            a, b = (0, L['n'] - 1)
            if A.trang: a, b = [int(x) for x in A.trang.split('-')]
            rawdir = os.path.join(A.tmp, 'raw-' + k); os.makedirs(rawdir, exist_ok=True)
            ctx = br.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1, has_touch=True, record_video_dir=rawdir, record_video_size={'width': W, 'height': H})
            ctx.add_init_script('window.__u7dur=' + json.dumps(DUR, ensure_ascii=False) + '; window.__u7nomusic=1;')
            pg = ctx.new_page(); pg.goto(f'http://127.0.0.1:{port}/u7-thu/index.html?ten=Na&lang=vi&moi=1&be=1000&lat=1000&nhan=0#time'); pg.wait_for_function('()=>!!(window.__u7&&window.__u7.level)'); pg.add_script_tag(content=INJ); pg.wait_for_timeout(600); pg.evaluate(am.HOOK)
            t0 = pg.evaluate(TITLE, [vi, en, 'Phương án so sánh · truyện tranh động · Phiếu #15']); pg.wait_for_timeout(2600)
            pg.evaluate("([li,a,b])=>{ window.__u7done=0; const t=document.getElementById('vtitle'); window.__u7.level(li,a,b); setTimeout(()=>t&&t.remove(),60) }", [li, a, b])
            pg.wait_for_function('()=>window.__u7done', timeout=900000, polling=200); tend = pg.evaluate('()=>performance.now()')
            log = pg.evaluate("()=>(window.__u7log||[]).filter(e=>e.ev==='say')"); snd = pg.evaluate('()=>window.__snd'); vid = pg.video.path(); ctx.close()
            off = mark_time(vid); dur = (tend - t0) / 1000 - .2; clips = []
            for e in log:
                key = 'vi|' + e['who'] + '|' + e['text']
                if key not in CLIP: CLIP[key] = line_clip(e['segs'])[0]
                clips.append(((e['t'] - t0) / 1000, CLIP[key]))
            wav = os.path.join(A.tmp, k + '.wav'); am.mix(dur, clips, snd, t0, wav)
            out = os.path.join(OUTDIR, fn) if not A.trang else os.path.join(A.tmp, 'thu-' + fn); tmp = out[:-4] + '.tmp.mp4'
            ff('-ss', f'{off + SKIP:.3f}', '-t', f'{dur - SKIP:.3f}', '-i', vid, '-ss', f'{SKIP}', '-i', wav, '-map', '0:v', '-map', '1:a', '-vf', 'fps=25,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', str(A.crf), '-maxrate', '700k', '-bufsize', '1400k', '-g', '125',
               '-c:a', 'aac', '-b:a', '56k', '-ac', '1', '-ar', '24000', '-movflags', '+faststart', '-shortest', tmp); os.replace(tmp, out)
            print(f'{out}: {dur/60:.2f} phút, {os.path.getsize(out)/1e6:.1f} MB, {len(log)} câu, {len(snd)} tiếng động, lệch mốc {off:.2f} s', flush=True)
        br.close()
finally:
    srv.terminate()
