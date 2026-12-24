#!/usr/bin/env python3
"""Video A: quay bản thử Hướng A đang chạy thật (u7-thu/), WebKit giả iPad nằm ngang, tốc độ thật, có tiếng.
Mỗi màn: tên màn 2,4 giây, rồi các trang trong tools/u7/video/chon_trang.json, rồi trang "trang sách mới vào sách". App tự chơi như một bé.
My Book: mỗi màn được nạp sẵn cuốn sách mẫu của bé Na (tools/u7/sach-mau.json) tới đúng chỗ màn đó bắt đầu (Màn 1 mới có bìa; Màn 8 có đủ 7 trang).
Micro: máy quay không có micro và không có bé, nên riêng lúc quay (KID bên dưới, không nằm trong bản thử) micro được thay bằng một "bé giả":
chạm micro → một giọng trẻ con đọc câu → app phát lại đúng giọng đó và giữ cho trang sách, y như đường đi thật khi bé nói.
Tiếng: trình duyệt quay không thu được loa, nên từng câu được đọc sẵn bằng giọng máy Kokoro (tools/u7/video/giong.py), app được cho biết
độ dài từng câu để chữ sáng khớp tiếng (window.__u7dur), tiếng động của app (tone/noise) được ghi lại lúc quay và dựng lại, rồi ghép.
    python3 tools/u7/video/quay_a.py                # mọi màn → u7-thu/video/video-a.mp4
    python3 tools/u7/video/quay_a.py --levels 4     # thử một màn (không ghép)
    python3 tools/u7/video/quay_a.py --levels 8 --ghep   # quay lại một màn rồi ghép lại cả video từ các phần đã có"""
import argparse, json, os, re, socket, subprocess, sys, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE))); sys.path.insert(0, HERE)
from giong import en_clip
import am
ap = argparse.ArgumentParser(); ap.add_argument('--levels', default='0,1,2,3,4,5,6,7,8'); ap.add_argument('--tmp', default='/tmp/va'); ap.add_argument('--out', default=os.path.join(ROOT, 'u7-thu', 'video', 'video-a.mp4'))
ap.add_argument('--ghep', action='store_true', help='sau khi quay lại vài màn, ghép lại đủ 9 phần đã có trong --tmp'); ap.add_argument('--w', type=int, default=960); ap.add_argument('--crf', type=int, default=29); ap.add_argument('--maxrate', default='230k'); A = ap.parse_args()
BOOK = json.load(open(os.path.join(ROOT, 'tools', 'u7', 'sach-mau.json'), encoding='utf-8'))
SEL = json.load(open(os.path.join(HERE, 'chon_trang.json'), encoding='utf-8')); W, H = 1180, 740; OH = int(round(A.w * H / W / 2)) * 2
UA = 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
os.makedirs(A.tmp, exist_ok=True); os.makedirs(os.path.dirname(A.out), exist_ok=True)
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
from playwright.sync_api import sync_playwright
def head(li):
    src = open(os.path.join(ROOT, 'u7-thu', 'src', f'man-{li:02d}.js'), encoding='utf-8').read(); m = re.match(r'/\*(.*?)\*/', src, re.S); ln = m.group(1).strip().split('\n')
    t = ln[1].strip() if len(ln) > 1 else ''
    return t.replace('⭐', 'Mới:').replace('➕', 'Mới phụ:').replace('🔁', 'Ôn:').replace('🟡', 'Mầm:')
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
def book_for(li):   # the sample book as it is when chapter li starts; pages one to six carry a (pretend) recording of the child.
    # When the film skips the two pages where the chapter's own page is made (9 and 10; page 15 in chapter 7), that page is put in too, so the end card shows the book as it is after the whole chapter
    b = {'cover': dict(BOOK['cover']) if li >= 1 else {}, 'p': {}, 'badge': dict(BOOK.get('badge', {})) if li >= 8 else {}}   # the badges of the challenges: all in by the last chapter
    for n, pg in BOOK['p'].items():
        if int(n) < li or (int(n) == li and not {9, 10} <= set(SEL['pages'][str(li)])): b['p'][n] = {**pg, 'clip': f'kid-{n}' if int(n) <= 6 else None}
    return b
KID = """(book)=>{ window.__u7kid=1; window.__kid=[]; const B=u7B(); Object.assign(B,book); save(); const wait=ms=>new Promise(r=>setTimeout(r,ms)), dur=t=>(window.__u7dur['en|Kid|'+t]||1800);
  micTurn=async(mic)=>{ mic.classList.remove('idle'); mic.classList.add('ready'); mic.dataset.ok='1'; mic.dataset.live='1'; await new Promise(r=>mic.addEventListener('click',r,{once:true})); delete mic.dataset.live; mic.classList.remove('ready'); SFX.pop(); mic.classList.add('rec');
    const w=document.querySelector('.u7words'), text=w?w.textContent.replace(/\\s+/g,' ').trim():''; await wait(450); window.__kid.push({t:performance.now(),text}); const t0=performance.now();
    while(performance.now()-t0<dur(text)+500){ mic.style.setProperty('--lvl',(.25+.7*Math.random()).toFixed(2)); await wait(90) } mic.style.setProperty('--lvl',0); mic.classList.remove('rec'); mic.classList.add('idle'); const blob=new Blob(['kid']); blob.__text=text; return {r:{voiced:true,blob},heard:[text]} };
  playBlob=async b=>{ const text=(b&&b.__text)||''; if(!text) return; window.__kid.push({t:performance.now(),text}); await wait(dur(text)+250) };
  getClip=async id=>{ const p=Object.values(u7B().p).find(q=>q.clip===id); if(!p) return null; const b=new Blob(['kid']); b.__text=p.en; return b } }"""
parts = []
try:
    with sync_playwright() as p:
        br = p.webkit.launch()
        DUR = {}
        for li in [int(x) for x in A.levels.split(',')]:
            pages = SEL['pages'][str(li)]; rawdir = os.path.join(A.tmp, f'raw{li:02d}'); os.makedirs(rawdir, exist_ok=True)
            # 1 · the lines of these pages, read beforehand: how long each one is
            pg = br.new_page(); pg.goto(f'http://127.0.0.1:{port}/u7-thu/index.html'); pg.wait_for_function('()=>!!(window.__u7&&window.__u7.walk)')
            info = pg.evaluate("(li)=>{ const L=U7.L[li]; const kid=[]; for(const P of L.pages) for(const D of [].concat(P.do||[])){ if(D.k==='mic'&&D.model) kid.push(u7clean(D.model[0]).replace(/[“”]/g,'')); if(D.k==='booksay') for(const c of D.cards) kid.push(u7clean(c[1]).replace(/[“”]/g,'')) } return {en:L.en,vi:L.vi,n:L.pages.length,walk:window.__u7.walk(L),common:U7.COMMON,kid,cast:['Lam','Na','Ben','Polly','Pip','Mum']} }", li); pg.close()
            lines = [(l[0], l[1]) for l in info['common']] + [('C', 'Listen!'), ('C', 'Try again!'), ('C', 'Listen! That’s you!')] + [('C', f'You said it, just like {w}!') for w in info['cast']]
            lines += [('Kid', t) for t in info['kid']] + [('Kid', q['en']) for q in book_for(li)['p'].values() if q.get('en')]
            for n in pages + [len(info['walk'])]: lines += [(e['who'], e['en']) for e in info['walk'][n - 1]['ev'] if e['k'] == 'say']
            for who, en in lines:
                k = f'en|{who}|{en}'
                if k not in DUR: DUR[k] = round(en_clip(who, en)[1] * 1000)
            # 2 · film
            ctx = br.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA, record_video_dir=rawdir, record_video_size={'width': W, 'height': H})
            ctx.add_init_script('window.__u7dur=' + json.dumps(DUR, ensure_ascii=False) + '; window.__u7nomusic=1; window.__u7sai=' + json.dumps({f'{li}:{n - 1}': 1 for n in SEL.get('sai', {}).get(str(li), [])}))
            pg = ctx.new_page(); pg.goto(f'http://127.0.0.1:{port}/u7-thu/index.html?ten=Na&lang=en&moi=1&be=1100&lat=1300&nhan=0#time'); pg.wait_for_function('()=>!!(window.__u7&&window.__u7.level)'); pg.wait_for_timeout(700); pg.evaluate(am.HOOK); pg.evaluate(KID, book_for(li))
            t0 = pg.evaluate(TITLE, [f"Màn {li} · {info['vi']}", info['en'], head(li)]); pg.wait_for_timeout(2400)
            pg.evaluate("([li,list])=>{ window.__u7done=0; const t=document.getElementById('vtitle'); window.__u7.level(li,0,'end',list).then(()=>{}); setTimeout(()=>t&&t.remove(),60) }", [li, [n - 1 for n in pages]])
            pg.wait_for_function('()=>window.__u7done', timeout=600000, polling=200); tend = pg.evaluate('()=>performance.now()')
            log = pg.evaluate("()=>(window.__u7log||[]).filter(e=>e.ev==='say')"); kid = pg.evaluate('()=>window.__kid'); snd = pg.evaluate('()=>window.__snd'); vid = pg.video.path(); ctx.close()
            # 3 · sound, cut, encode this part
            off = mark_time(vid); dur = (tend - t0) / 1000 - .15; clips = []
            for e in log:
                k = (e['who'], e['en'] if e['lang'] == 'en' else e['text'])
                clips.append(((e['t'] - t0) / 1000, en_clip(*k)[0]))
            clips += [((e['t'] - t0) / 1000, en_clip('Kid', e['text'])[0]) for e in kid if e['text']]
            wav = os.path.join(A.tmp, f'a{li:02d}.wav'); am.mix(dur, clips, snd, t0, wav)
            part = os.path.join(A.tmp, f'a{li:02d}.mp4'); tmp = part[:-4] + '.tmp.mp4'
            ff('-ss', f'{off + SKIP:.3f}', '-t', f'{dur - SKIP:.3f}', '-i', vid, '-ss', f'{SKIP}', '-i', wav, '-map', '0:v', '-map', '1:a', '-vf', f'fps=25,scale={A.w}:{OH}:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', str(A.crf), '-maxrate', A.maxrate, '-bufsize', '700k', '-g', '125',
               '-c:a', 'aac', '-b:a', '40k', '-ac', '1', '-ar', '24000', '-shortest', tmp); os.replace(tmp, part); parts.append(part)
            print(f"Màn {li}: trang {pages} + trang sách, {dur:.1f} giây, {len(log)} câu, {len(kid)} lần giọng bé, {len(snd)} tiếng động, lệch mốc {off:.2f} s", flush=True)
        br.close()
finally:
    srv.terminate()
if A.ghep: parts = [os.path.join(A.tmp, f'a{li:02d}.mp4') for li in range(9)]; assert all(os.path.exists(p) for p in parts), 'thiếu phần đã quay'
if len(parts) > 1:
    lst = os.path.join(A.tmp, 'a.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts)); tmp = A.out[:-4] + '.tmp.mp4'
    ff('-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', tmp); os.replace(tmp, A.out)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', A.out], capture_output=True, text=True).stdout)
    print(f'{A.out}: {d/60:.1f} phút, {os.path.getsize(A.out)/1e6:.1f} MB')
