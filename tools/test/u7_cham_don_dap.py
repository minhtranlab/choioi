#!/usr/bin/env python3
"""Luật chạm sai dồn dập của Unit 7 (bản của u3_cham_don_dap.py cho u7-thu): trong một lượt chọn, các cú chạm sai cách nhau dưới 1,5 giây chỉ được tính
MỘT lần sai và Chồi chỉ trả lời MỘT câu; cú chạm sai sau đó hơn 1,5 giây (khi Chồi đã nói xong) mới tính lần sai thứ hai.
Chạy ở nhịp thật (#time, máy tự chơi bị hoãn 60 giây bằng be=60000) trên trang "thiếu trang số mấy" của Màn 0 (ba thẻ số 2, 4, 7; đáp án là 4), bấm chuột thật vào thẻ số 2.
    python3 tools/test/u7_cham_don_dap.py
Thoát mã 1 khi đếm sai."""
import os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
LAB = 'That is two. Two is here.'; bad = 0
def react(pg): return pg.evaluate("(t)=>(window.__u7log||[]).filter(e=>e.ev==='say'&&(e.en===t||e.text===t)).length", LAB)
try:
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page(viewport={'width': 1180, 'height': 740})
        pg.goto(f'http://127.0.0.1:{port}/u7-thu/index.html?man=0&trang=8-8&ten=Na&lang=en&moi=1&thuong=0&be=60000#time')
        pg.wait_for_function("()=>document.querySelector('.u7pg [data-id=\"k0\"][data-live]')", timeout=90000); pg.wait_for_timeout(9500)   # the question has been read
        box = pg.evaluate("()=>{ const r=document.querySelector('.u7pg [data-id=\"k0\"]').getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2] }")
        for i in range(6): pg.mouse.click(*box); pg.wait_for_timeout(180)          # six wrong taps in about one second
        pg.wait_for_timeout(600); a = react(pg)
        pg.wait_for_timeout(12000)                                                   # Chồi has finished answering and asking again; far more than 1.5 s have passed
        for i in range(4): pg.mouse.click(*box); pg.wait_for_timeout(150)          # a second flurry
        pg.wait_for_timeout(5000); b = react(pg)   # the second reply has been said: the hint hand comes after it
        if '--log' in sys.argv: print(pg.evaluate("()=>(window.__u7log||[]).filter(e=>e.ev==='say').map(e=>Math.round(e.t/100)/10+' '+(e.en||e.text))"))
        hint = pg.evaluate("()=>!!document.querySelector('.u7pg .hint, .u7box .hint, .hint')")
        print(f'6 cú chạm sai trong 1 giây: Chồi trả lời {a} câu (phải là 1)'); print(f'thêm 4 cú chạm sai sau đó hơn 1,5 giây: tổng {b} câu (phải là 2); bàn tay gợi ý ở đáp án sau 2 lần sai: {"có" if hint else "không"}')
        bad = (a != 1) + (b != 2) + (not hint); br.close()
finally:
    srv.terminate()
print('ĐẠT' if not bad else 'CHƯA ĐẠT'); sys.exit(1 if bad else 0)
