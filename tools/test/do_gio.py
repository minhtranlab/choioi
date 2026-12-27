#!/usr/bin/env python3
"""Ước thời gian từng màn khi máy tự chơi ở nhịp thật (#time: câu dài theo số tiếng, bé trả lời sau 1,5 giây, lật trang sau 0,9 giây).
Chạy nhanh gấp K lần (SPEED=1/K, __vrate=K) rồi nhân lại. Chạy lúc máy rảnh: máy bận thì số đo dài hơn thật.
  python3 tools/test/do_gio.py 2 [--k 5] [--man 3,9]"""
import argparse, json, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser(); ap.add_argument('unit',type=int); ap.add_argument('--k',type=float,default=5); ap.add_argument('--lang',default='en'); ap.add_argument('--man',default='',help='chỉ các màn này, vd. 3,9'); ap.add_argument('--root',default=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); A=ap.parse_args()
n=A.unit; s=socket.socket(); s.bind(('127.0.0.1',0)); port=s.getsockname()[1]; s.close()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(port),'--bind','127.0.0.1'],cwd=A.root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1); out=[]
try:
    with sync_playwright() as p:
        br=p.chromium.launch(); li=0; NL=None
        ONLY=[int(x) for x in A.man.split(',')] if A.man else None
        while NL is None or li<NL:
            if ONLY is not None and NL is not None and li not in ONLY: li+=1; continue
            pg=br.new_page(viewport={'width':1180,'height':740})
            pg.add_init_script(f"window.__u{n}nomusic=1;")
            pg.goto(f'http://127.0.0.1:{port}/u{n}-thu/index.html?man={li}&lang={A.lang}&ten=Na&moi=1#time'); pg.wait_for_function(f'()=>!!(window.__u{n}&&window.__u{n}.L)')
            if NL is None:
                NL=pg.evaluate(f'()=>window.__u{n}.L.length')
                if ONLY is not None and li not in ONLY: pg.close(); li+=1; continue
            pg.evaluate(f"()=>{{ SPEED={1/A.k}; window.__vrate={A.k} }}")
            try: pg.wait_for_function(f"()=>window.__u{n}done",timeout=600000,polling=250)
            except Exception: print(f'Màn {li}: không xong'); 
            L=pg.evaluate(f"()=>(window.__u{n}log||[]).filter(e=>e.ev==='level'||e.ev==='end'||e.ev==='page').map(e=>[e.ev,e.t])")
            t0=next(t for e,t in L if e=='level'); t1=next((t for e,t in L if e=='end'),L[-1][1]); mins=(t1-t0)*A.k/60000; pages=sum(1 for e,_ in L if e=='page')
            out.append((li,round(mins,1),pages)); print(f'U{n} Màn {li}: khoảng {mins:.1f} phút ({pages} trang)',flush=True); pg.close(); li+=1
        br.close()
finally: srv.terminate()
print(f'U{n}: dài nhất Màn {max(out,key=lambda x:x[1])[0]} ({max(o[1] for o in out)} phút), ngắn nhất {min(o[1] for o in out)} phút, cộng {sum(o[1] for o in out):.0f} phút'); json.dump(out,open(f'/tmp/gio-u{n}{"-"+A.man.replace(",","_") if A.man else ""}.json','w'))
