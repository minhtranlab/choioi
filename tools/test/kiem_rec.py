#!/usr/bin/env python3
"""Kiểm nhanh "màn nào phát giọng ghi âm" như trên máy phụ huynh: mở từng màn, chạm một cú thật, đọc dòng nhật ký 'level' (rec) của app.
Không ai nạp chỉ mục giọng hộ app. In thêm số câu của màn chưa có bản ghi. Không chơi hết màn (bộ uN_giong_that.py mới làm việc đó).
  python3 kiem_rec.py 3            # Unit 3, 11 màn × EN/VI, máy chủ tại chỗ
  python3 kiem_rec.py 2 --url https://minhtranlab.github.io/choioi"""
import argparse, json, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser(); ap.add_argument('unit',type=int); ap.add_argument('--url',default=''); ap.add_argument('--browser',default='chromium'); ap.add_argument('--root',default=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); A=ap.parse_args()
n=A.unit; srv=None
if A.url: base=A.url.rstrip('/')
else:
    s=socket.socket(); s.bind(('127.0.0.1',0)); port=s.getsockname()[1]; s.close()
    srv=subprocess.Popen([sys.executable,'-m','http.server',str(port),'--bind','127.0.0.1'],cwd=A.root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1); base=f'http://127.0.0.1:{port}'
bad=0
try:
    with sync_playwright() as p:
        br=getattr(p,A.browser).launch()
        for lang in ('en','vi'):
            row=[]
            NL=None
            li=0
            while NL is None or li<NL:
                ctx=br.new_context(viewport={'width':1180,'height':740}); pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
                pg.goto(f'{base}/u{n}-thu/index.html?man={li}&lang={lang}&ten=Na&moi=1&tram=all'); pg.wait_for_function(f'()=>!!(window.__u{n}&&window.__u{n}.L)',timeout=60000); pg.wait_for_timeout(600)
                if NL is None: NL=pg.evaluate(f'()=>window.__u{n}.L.length')
                pg.mouse.click(590,410)
                try: pg.wait_for_function(f"()=>(window.__u{n}log||[]).some(e=>e.ev==='level')",timeout=40000,polling=200)
                except Exception: errs.append('không vào được màn')
                lv=pg.evaluate(f"()=>(window.__u{n}log||[]).find(e=>e.ev==='level')||{{}}")
                miss=pg.evaluate(f"""()=>{{ try{{ const set=vSet(isVi()?'vi':'en'); if(!VOICE.idx[set]) return ['(chưa có chỉ mục)']; const L=window.__u{n}.L[{li}]; return window.__u{n}.lines(L).filter(l=>!vEntry(set,String(isVi()?l.vi:l.en).replace(/\\*/g,''),false,l.who&&l.who!=='C'&&l.who!=='P'?l.who:false)).map(l=>l.who+': '+(isVi()?l.vi:l.en)) }}catch(e){{ return ['lỗi: '+e.message] }} }}""")
                ok=bool(lv.get('rec')) and not miss and not errs; bad+=0 if ok else 1
                row.append((li,ok)); 
                if not ok: print(f'  U{n} Màn {li} {lang}: giọng ghi âm {"CÓ" if lv.get("rec") else "KHÔNG"}; thiếu {len(miss)} câu {miss[:4]} {errs[:2]}',flush=True)
                ctx.close(); li+=1
            print(f'U{n} {lang}: {sum(1 for _,o in row if o)}/{len(row)} màn tự phát giọng ghi âm (app tự tải chỉ mục, mọi câu có bản ghi)',flush=True)
        br.close()
finally:
    if srv: srv.terminate()
sys.exit(1 if bad else 0)
