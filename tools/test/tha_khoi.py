#!/usr/bin/env python3
"""Trò thả khối của Unit 1 (cần cẩu, Màn 5 và My Games) · phiếu #28, 28/12/2026.
Luật: (1) khối chỉ cần MỘT PHẦN chạm đích (ô đánh dấu, hoặc khối trên cùng) là đậu, lệch trái hay lệch phải đều được;
      (2) khối không bao giờ rơi xuyên qua khối khác: khối trượt hẳn ra ngoài thì nằm lại trên mặt đất (hoặc trên tầng dưới đang chìa ra) rồi mới tan.
Cách kiểm: mở trò bằng chế độ dev, chờ lúc khối lệch đúng một khoảng định trước rồi bấm thả; đo hình chữ nhật của từng khối khi nó dừng.
  python3 tools/test/tha_khoi.py            # Chromium;  --browser webkit
Thoát mã 1 khi có khối chạm đích mà bị tính trượt, hoặc có khối nằm đè lên khối khác."""
import argparse, json, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ap = argparse.ArgumentParser(); ap.add_argument('--browser', default='chromium'); ap.add_argument('--anh', default=''); A = ap.parse_args()
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
# mỗi kịch bản: danh sách độ lệch muốn thả cho từng khối, tính theo "tầm với" = (bề rộng đích + bề rộng khối) / 2. |lệch| < 1: phải đậu; > 1: phải trượt
PLANS = {'giữa': [0, 0, 0, 0, 0], 'lệch nhiều, vẫn chạm': [.8, -.8, .85, -.8, .8], 'lệch vừa': [.6, .6, -.6, .55, -.6], 'có khối trượt hẳn': [0, 1.25, 0, -1.25, .7, 0, .5]}
JS_STATE = """()=>{ const f=document.querySelector('.sbox')||document.body, R=f.getBoundingClientRect(), hook=document.querySelector('.chook'), b=hook&&hook.querySelector('.cblock'), pad=document.querySelector('.ctarget');
  const land=[...document.querySelectorAll('.cblock.land')].map(e=>{ const r=e.getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom] });
  const hb=b&&b.getBoundingClientRect(), pr=pad&&pad.getBoundingClientRect();
  return {W:R.width, hx:hb?hb.left+hb.width/2:null, bw:hb?hb.width:null, land, pad:pr?[pr.left,pr.right]:null, sink:document.querySelectorAll('.cblock.sink').length, fall:document.querySelectorAll('.cblock.falling:not(.land):not(.sink)').length} }"""
bad = []
try:
    with sync_playwright() as p:
        br = getattr(p, A.browser).launch()
        for name, plan in PLANS.items():
            pg = br.new_context(viewport={'width': 1180, 'height': 740}).new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_timeout(600)
            pg.evaluate("()=>{ S.child={name:'Na'}; S.music=false; DEV.mute=true; SPEED=.6; window.__vrate=3; RUN=null; devRun(async()=>{ RUN.games=true; await craneStack() }).then(()=>{ window.__craneDone=1 }) }")
            pg.wait_for_timeout(900); landed = 0; missed = 0; log = []
            for k, want in enumerate(plan):
                t0 = time.time(); done = False
                while time.time() - t0 < 25:
                    st = pg.evaluate(JS_STATE)
                    if st['hx'] is None or st['fall']: pg.wait_for_timeout(40); continue
                    if st['land']: tl, tt, tr, tb = min(st['land'], key=lambda r: r[1]); tx, tw = (tl + tr) / 2, tr - tl
                    elif st['pad']: tx, tw = (st['pad'][0] + st['pad'][1]) / 2, st['pad'][1] - st['pad'][0]
                    else: pg.wait_for_timeout(40); continue
                    reach = (tw + st['bw']) / 2; off = (st['hx'] - tx) / reach
                    if abs(off - want) < .07:
                        n0, s0 = len(st['land']), st['sink']; pg.mouse.click(600, 300); pg.wait_for_timeout(110)
                        fx = pg.evaluate("()=>{ const e=[...document.querySelectorAll('.cblock.falling:not(.land):not(.sink)')].pop(); if(!e) return null; const r=e.getBoundingClientRect(); return r.left+r.width/2 }")
                        if fx is not None: off = (fx - tx) / reach   # độ lệch thật lúc khối rơi (khối còn đung đưa một chút giữa lúc đo và lúc bấm)
                        pg.wait_for_timeout(800); st2 = pg.evaluate(JS_STATE); ok = len(st2['land']) > n0
                        log.append((round(off, 2), 'đậu' if ok else 'trượt'))
                        if abs(off) < .95 and not ok: bad.append(f'[{name}] khối {k + 1} lệch {off:+.2f} tầm với (có chạm đích) mà bị tính trượt')
                        if abs(off) > 1.05 and ok: bad.append(f'[{name}] khối {k + 1} lệch {off:+.2f} tầm với (không chạm đích) mà vẫn đậu')
                        landed += ok; missed += (not ok); done = True; break
                    pg.wait_for_timeout(16)
                if not done: log.append((want, 'không gặp được độ lệch này')); 
                pg.wait_for_timeout(500)
            st = pg.evaluate(JS_STATE); L = sorted(st['land'], key=lambda r: -r[3])
            for i in range(len(L)):
                for j in range(i + 1, len(L)):
                    a, b = L[i], L[j]; ox = min(a[2], b[2]) - max(a[0], b[0]); oy = min(a[3], b[3]) - max(a[1], b[1])
                    if ox > 3 and oy > 4: bad.append(f'[{name}] hai khối đè lên nhau {ox:.0f}×{oy:.0f} px')
            for i in range(1, len(L)):   # mỗi khối nằm ngay trên khối dưới nó, và có chạm nhau theo chiều ngang
                a, b = L[i - 1], L[i]
                if abs(b[3] - a[1]) > 5: bad.append(f'[{name}] khối tầng {i + 1} không nằm sát trên tầng {i} (hở {b[3] - a[1]:.0f} px)')
                if min(a[2], b[2]) - max(a[0], b[0]) < 2: bad.append(f'[{name}] khối tầng {i + 1} không chạm tầng {i} theo chiều ngang')
            if A.anh: pg.screenshot(path=os.path.join(A.anh, f'tha-khoi-{list(PLANS).index(name)}.png'))
            print(f'{name}: đậu {landed}, trượt {missed}  {log}' + (f'  lỗi trang: {errs[:2]}' if errs else ''), flush=True)
            if errs: bad.append(f'[{name}] lỗi trang: {errs[0]}')
            pg.close()
        br.close()
finally:
    srv.terminate()
print('ĐẠT' if not bad else 'CHƯA ĐẠT:\n  ' + '\n  '.join(bad)); sys.exit(1 if bad else 0)
