#!/usr/bin/env python3
"""Video A: quay bản thử Hướng A đang chạy thật (u5-thu/), WebKit giả iPad nằm ngang, tốc độ thật, có tiếng.
Mỗi màn: tên màn 2,4 giây, rồi các trang trong tools/u5/video/chon_trang.json, rồi thẻ manh mối. App tự chơi như một bé.
Tiếng: trình duyệt quay không thu được loa, nên từng câu được đọc sẵn bằng giọng máy Kokoro (tools/u5/video/giong.py), app được cho biết
độ dài từng câu để chữ sáng khớp tiếng (window.__u5dur), tiếng động của app (tone/noise) được ghi lại lúc quay và dựng lại, rồi ghép.
    python3 tools/u5/video/quay_a.py                # mọi màn → u5-thu/video/video-a.mp4
    python3 tools/u5/video/quay_a.py --levels 4     # thử một màn (không ghép)"""
import argparse, json, os, re, socket, subprocess, sys, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE))); sys.path.insert(0, HERE)
from giong import en_clip
import am
ap = argparse.ArgumentParser(); ap.add_argument('--levels', default='0,1,2,3,4,5,6,7,8,9'); ap.add_argument('--tmp', default='/tmp/va'); ap.add_argument('--out', default=os.path.join(ROOT, 'u5-thu', 'video', 'video-a.mp4'))
ap.add_argument('--w', type=int, default=960); ap.add_argument('--crf', type=int, default=29); ap.add_argument('--maxrate', default='230k'); A = ap.parse_args()
SEL = json.load(open(os.path.join(HERE, 'chon_trang.json'), encoding='utf-8')); W, H = 1180, 740; OH = int(round(A.w * H / W / 2)) * 2
UA = 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
os.makedirs(A.tmp, exist_ok=True); os.makedirs(os.path.dirname(A.out), exist_ok=True)
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
from playwright.sync_api import sync_playwright
def head(li):
    src = open(os.path.join(ROOT, 'u5-thu', 'src', f'man-{li:02d}.js'), encoding='utf-8').read(); m = re.match(r'/\*(.*?)\*/', src, re.S); ln = m.group(1).strip().split('\n')
    t = ln[1].strip() if len(ln) > 1 else ''
    return t.replace('⭐', 'Mới:').replace('➕', 'Mới phụ:').replace('🔁', 'Ôn:').replace('🟡 Mầm:', 'Mầm:').replace('🟡', 'Mầm:')
TITLE = """([a,b,c])=>{ const d=document.createElement('div'); d.id='vtitle'; d.style.cssText='position:fixed;inset:0;z-index:99999;background:#FFB81C;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:Nunito,system-ui,sans-serif;color:#3A1B49;text-align:center;padding:0 60px';
  d.innerHTML=`<div style="position:absolute;left:0;top:0;width:28px;height:28px;background:#FF00FF" id="vmark"></div><div style="font-size:64px;font-weight:900">${a}</div><div style="font-size:34px;font-weight:800;opacity:.85">${b}</div><div style="font-size:24px;font-weight:700;background:#FFF6E0;border:3px solid #3A1B49;border-radius:18px;padding:10px 22px;max-width:980px">${c}</div>`;
  document.body.append(d); setTimeout(()=>{ const m=document.getElementById('vmark'); if(m) m.remove() },400); return performance.now() }"""
SKIP = .48   # the magenta square that marks second 0 shows for 0.4 s: the film starts just after it
def ff(*a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
def mark_time(video):   # the first frame that shows the magenta square: second 0 of this part
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-t', '8', '-i', video, '-vf', 'fps=50,crop=20:20:4:4,scale=1:1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    px = np.frombuffer(raw, np.uint8).reshape(-1, 3).astype(int)
    for i, (r, g, b) in enumerate(px):
        if r > 200 and b > 200 and g < 90: return i / 50
    raise SystemExit('không thấy dấu mốc trong ' + video)
parts = []
try:
    with sync_playwright() as p:
        br = p.webkit.launch()
        DUR = {}
        for li in [int(x) for x in A.levels.split(',')]:
            pages = SEL['pages'][str(li)]; rawdir = os.path.join(A.tmp, f'raw{li:02d}'); os.makedirs(rawdir, exist_ok=True)
            # 1 · the lines of these pages, read beforehand: how long each one is
            pg = br.new_page(); pg.goto(f'http://127.0.0.1:{port}/u5-thu/index.html'); pg.wait_for_function('()=>!!(window.__u5&&window.__u5.walk)')
            info = pg.evaluate("(li)=>{ const L=U5.L[li]; return {en:L.en,vi:L.vi,n:L.pages.length,walk:window.__u5.walk(L),common:U5.COMMON} }", li); pg.close()
            lines = [(l[0], l[1]) for l in info['common']] + [('C', 'Listen!'), ('C', 'Try again!')]
            for n in pages + [len(info['walk'])]: lines += [(e['who'], e['en']) for e in info['walk'][n - 1]['ev'] if e['k'] == 'say']
            for who, en in lines:
                k = f'en|{who}|{en}'
                if k not in DUR: DUR[k] = round(en_clip(who, en)[1] * 1000)
            # 2 · film
            ctx = br.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA, record_video_dir=rawdir, record_video_size={'width': W, 'height': H})
            ctx.add_init_script('window.__u5dur=' + json.dumps(DUR, ensure_ascii=False) + '; window.__u5nomusic=1; window.__u5sai=' + json.dumps({f'{li}:{n - 1}': 1 for n in SEL.get('sai', {}).get(str(li), [])}))
            pg = ctx.new_page(); pg.goto(f'http://127.0.0.1:{port}/u5-thu/index.html?ten=Na&lang=en&moi=1&be=1100&lat=1300&nhan=0#time'); pg.wait_for_function('()=>!!(window.__u5&&window.__u5.level)'); pg.wait_for_timeout(700); pg.evaluate(am.HOOK)
            t0 = pg.evaluate(TITLE, [f"Màn {li} · {info['vi']}", info['en'], head(li)]); pg.wait_for_timeout(2400)
            pg.evaluate("([li,list])=>{ window.__u5done=0; const t=document.getElementById('vtitle'); window.__u5.level(li,0,'end',list).then(()=>{}); setTimeout(()=>t&&t.remove(),60) }", [li, [n - 1 for n in pages]])
            pg.wait_for_function('()=>window.__u5done', timeout=600000, polling=200); tend = pg.evaluate('()=>performance.now()')
            log = pg.evaluate("()=>(window.__u5log||[]).filter(e=>e.ev==='say')"); snd = pg.evaluate('()=>window.__snd'); vid = pg.video.path(); ctx.close()
            # 3 · sound, cut, encode this part
            off = mark_time(vid); dur = (tend - t0) / 1000 - .15; clips = []
            for e in log:
                k = (e['who'], e['en'] if e['lang'] == 'en' else e['text'])
                clips.append(((e['t'] - t0) / 1000, en_clip(*k)[0]))
            wav = os.path.join(A.tmp, f'a{li:02d}.wav'); am.mix(dur, clips, snd, t0, wav)
            part = os.path.join(A.tmp, f'a{li:02d}.mp4'); tmp = part[:-4] + '.tmp.mp4'
            ff('-ss', f'{off + SKIP:.3f}', '-t', f'{dur - SKIP:.3f}', '-i', vid, '-ss', f'{SKIP}', '-i', wav, '-map', '0:v', '-map', '1:a', '-vf', f'fps=25,scale={A.w}:{OH}:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', str(A.crf), '-maxrate', A.maxrate, '-bufsize', '700k', '-g', '125',
               '-c:a', 'aac', '-b:a', '40k', '-ac', '1', '-ar', '24000', '-shortest', tmp); os.replace(tmp, part); parts.append(part)
            print(f"Màn {li}: trang {pages} + thẻ, {dur:.1f} giây, {len(log)} câu, {len(snd)} tiếng động, lệch mốc {off:.2f} s", flush=True)
        br.close()
finally:
    srv.terminate()
if len(parts) > 1:
    lst = os.path.join(A.tmp, 'a.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts)); tmp = A.out[:-4] + '.tmp.mp4'
    ff('-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', tmp); os.replace(tmp, A.out)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', A.out], capture_output=True, text=True).stdout)
    print(f'{A.out}: {d/60:.1f} phút, {os.path.getsize(A.out)/1e6:.1f} MB')
