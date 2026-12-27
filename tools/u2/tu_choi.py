#!/usr/bin/env python3
"""Máy tự chơi Unit 2 (bản thử u2-thu): chơi hết từng màn như một bé, có thể cố tình chọn sai, báo lỗi trang, màn kẹt, số trang, số câu.
  python3 tools/u2/tu_choi.py                      # mọi màn, nhanh (#auto), tiếng Anh
  python3 tools/u2/tu_choi.py --man 0-3 --sai 0.4  # 40% lượt cố tình sai
  python3 tools/u2/tu_choi.py --man 2 --anh /tmp/shots --toc 0.3   # chụp từng trang (tốc độ 0.3), để xem lại bằng mắt
  --lang vi · --browser webkit · --ten Na · --rm (bật giảm chuyển động)"""
import argparse, json, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ap = argparse.ArgumentParser(); ap.add_argument('--man', default='0-10'); ap.add_argument('--lang', default='en'); ap.add_argument('--sai', type=float, default=0)
ap.add_argument('--browser', default='chromium'); ap.add_argument('--ten', default='Na'); ap.add_argument('--anh', default=''); ap.add_argument('--toc', type=float, default=0.3)
ap.add_argument('--rm', action='store_true'); ap.add_argument('--size', default='1180x740'); ap.add_argument('--trang', default=''); ap.add_argument('--out', default=''); ap.add_argument('--them', default='', help='thêm vào địa chỉ, vd. tram=all (Màn 10: mở mọi trạm ôn)'); ap.add_argument('--url', default='', help='chơi trên trang có sẵn, vd. https://minhtranlab.github.io/choioi (phiếu #27: kiểm trên trang thật)'); ap.add_argument('--ipad', action='store_true', help='giả iPad nằm ngang (user agent iPad, màn 2x, chạm cảm ứng)')
A = ap.parse_args()
a, b = (A.man.split('-') + [None])[:2]; LV = list(range(int(a), int(b or a) + 1)); W, H = map(int, A.size.split('x'))
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = None if A.url else subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0 if A.url else 1)
BASE = A.url.rstrip('/') if A.url else f'http://127.0.0.1:{port}'
UA = 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
res = {'levels': [], 'errors': []}; bad = 0
try:
    with sync_playwright() as p:
        br = getattr(p, A.browser).launch()
        ctx = br.new_context(viewport={'width': W, 'height': H}, has_touch=True, device_scale_factor=2 if A.ipad else 1, reduced_motion='reduce' if A.rm else 'no-preference', **({'user_agent': UA} if A.ipad else {}))
        for li in LV:
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append('console: ' + m.text) if m.type == 'error' else None)
            hash_ = 'time' if A.anh else 'auto'
            url = f'{BASE}/u2-thu/index.html?man={li}&lang={A.lang}&ten={A.ten}&moi=1' + (f'&sai={A.sai}' if A.sai else '') + (f'&trang={A.trang}' if A.trang else '') + ('&be=500&lat=500' if A.anh else '') + (('&' + A.them) if A.them else '') + '#' + hash_
            t0 = time.time(); pg.goto(url)
            if A.anh: pg.evaluate(f"()=>{{ SPEED={A.toc}; window.__vrate={1/A.toc} }}")
            seen = 0; stuck = time.time(); done = False; last = -1
            while time.time() - t0 < (900 if A.anh else 240):
                st = pg.evaluate("()=>({n:(window.__u2log||[]).length,done:window.__u2done||0,pg:(window.__u2log||[]).filter(e=>e.ev==='page').length})")
                if st['done']: done = True; break
                if st['n'] != seen: seen = st['n']; stuck = time.time()
                if A.anh and st['pg'] != last:
                    last = st['pg']; pg.wait_for_timeout(int(1500 * A.toc) + 250); pg.screenshot(path=os.path.join(A.anh, f'u2-m{li:02d}-p{last:02d}a.png'))
                    pg.wait_for_timeout(int(5200 * A.toc)); pg.screenshot(path=os.path.join(A.anh, f'u2-m{li:02d}-p{last:02d}b.png'))
                if time.time() - stuck > (60 if A.anh else 25): break
                time.sleep(.15 if A.anh else .25)
            L = pg.evaluate("()=>window.__u2log||[]")
            pages = [e for e in L if e['ev'] == 'page']; says = [e for e in L if e['ev'] == 'say']; recs = [e for e in L if e['ev'] == 'rec']
            lv = {'level': li, 'done': done, 'pages': len(pages), 'kinds': {k: sum(1 for e in pages if e['t'] == k) for k in ('doc', 'xem', 'lam')}, 'lines': len(says), 'wrong': sum(1 for e in recs if not e['ok']), 'secs': round(time.time() - t0, 1), 'errors': errs[:5]}
            if not done: lv['stuckAt'] = pages[-1] if pages else None
            res['levels'].append(lv); ok = done and not errs; bad += 0 if ok else 1
            print(('OK  ' if ok else 'LỖI ') + f"Màn {li}: {lv['pages']} trang {lv['kinds']}, {lv['lines']} câu, {lv['wrong']} lượt sai, {lv['secs']} s" + ('' if done else f"  KẸT ở trang {lv.get('stuckAt')}") + (f"  lỗi: {errs[:3]}" if errs else ''), flush=True)
            pg.close()
        br.close()
finally:
    if srv: srv.terminate()
if A.out: json.dump(res, open(A.out, 'w'), ensure_ascii=False, indent=1)
sys.exit(1 if bad else 0)
