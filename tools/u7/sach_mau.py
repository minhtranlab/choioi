#!/usr/bin/env python3
"""Cuốn "My Book" mẫu của một bé giả tên Na: máy tự chơi Màn 0 → Màn 7 liền nhau trong cùng một trình duyệt (cùng chỗ lưu), rồi
  1. ghi cuốn sách ra tools/u7/sach-mau.json (video A dùng để quay đoạn trình bày);
  2. chụp bìa, 7 trang và tờ huy hiệu thành PNG ở u7-thu/duyet/sach-*.png, và một ảnh chế độ "Show my family" (cho trang duyệt);
  3. kiểm "đóng app mở lại vẫn còn": mở lại trang trong một tab mới, cuốn sách phải y nguyên.
Chạy sau build:  python3 tools/u7/sach_mau.py"""
import json, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); OUT = os.path.join(ROOT, 'u7-thu', 'duyet'); os.makedirs(OUT, exist_ok=True)
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = f'http://127.0.0.1:{port}/u7-thu/index.html'
try:
    with sync_playwright() as p:
        br = p.chromium.launch(); ctx = br.new_context(viewport={'width': 1180, 'height': 740}, has_touch=True)
        for li in range(8):
            pg = ctx.new_page(); pg.goto(f'{U}?man={li}&ten=Na&lang=en&thuong=0' + ('&moi=1' if li == 0 else '') + '#auto'); pg.wait_for_function('()=>window.__u7done', timeout=120000); pg.close()
        pg = ctx.new_page(); pg.goto(f'{U}?ten=Na&lang=en'); pg.wait_for_function('()=>!!window.__u7book')
        book = pg.evaluate('()=>window.__u7book.get()'); pg.close()
        # the app is closed and opened again: the book is still there
        pg = ctx.new_page(); pg.goto(f'{U}?lang=en'); pg.wait_for_function('()=>!!window.__u7book'); again = pg.evaluate('()=>window.__u7book.get()')
        same = json.dumps(book, sort_keys=True) == json.dumps(again, sort_keys=True)
        json.dump(book, open(os.path.join(ROOT, 'tools', 'u7', 'sach-mau.json'), 'w', encoding='utf-8'), ensure_ascii=False)
        for n in ['bia', 1, 2, 3, 4, 5, 6, 7, 'sao']:
            pg.evaluate("n=>{ let d=document.getElementById('shot'); if(!d){ d=document.createElement('div'); d.id='shot'; d.style.cssText='position:fixed;left:0;top:0;width:720px;height:540px;z-index:99999;background:#FFF8E6;padding:12px;box-sizing:border-box'; document.body.append(d) } d.innerHTML=window.__u7book.art(n).replace('<svg','<svg style=\"width:100%;height:100%\"') }", n)
            pg.locator('#shot').screenshot(path=os.path.join(OUT, f'sach-{n}.png'))
        pg.evaluate("()=>document.getElementById('shot').remove()"); pg.close()
        # "Show my family": a picture of the mode at page three
        pg = ctx.new_page(); pg.goto(f'{U}?man=9&ten=Na&lang=en&be=900#time'); pg.wait_for_function("()=>(window.__u7log||[]).filter(e=>e.ev==='show').length>=4", timeout=120000); pg.wait_for_timeout(900); pg.screenshot(path=os.path.join(OUT, 'show.png')); pg.close()
        pg = ctx.new_page(); pg.goto(f'{U}?ten=Na&lang=en'); pg.wait_for_timeout(1200); pg.screenshot(path=os.path.join(OUT, 'trang-chu.png')); pg.close(); br.close()
finally:
    srv.terminate()
pages = sorted(k for k in book['p']); clips = sum(1 for k in book['p'] if book['p'][k].get('clip'))
print(f"sach-mau.json: bìa {book['cover']}, trang {pages}, {sum(1 for k in book['p'] if book['p'][k].get('en'))} trang có câu, {clips} trang có giọng bé (máy tự chơi không có micro), huy hiệu {len(book.get('badge', {}))}/10")
print('đóng app mở lại vẫn còn:', 'ĐẠT' if same and len(pages) == 7 else 'CHƯA ĐẠT'); sys.exit(0 if same and len(pages) == 7 else 1)
