#!/usr/bin/env python3
"""Một bé đã mệt, bấm bừa (phiếu #28, 28/12/2026): bé không nghe câu hỏi, cứ chạm đại vào một thứ đang chạm được, khoảng một cú mỗi giây.
Mục đích: xem trang nào bấm bừa mà vẫn qua DỄ, và dữ liệu ôn có ghi lại đó là đoán hay không.

  python3 tools/test/u3_bam_bua.py                     # Màn 10 (đủ 11 trạm), Màn 6, 7, 8 (các bài nghe)
  python3 tools/test/u3_bam_bua.py --levels 10 --lan 3 # chơi mỗi màn 3 lần (bấm bừa mỗi lần một khác)

Cách bấm: mỗi lượt lấy một thứ đang chờ bé (thẻ, vật có data-live, vật để kéo), chọn ngẫu nhiên, bấm; nếu đang cầm một vật thì bấm ngẫu nhiên vào
một chỗ đặt. Trang kể chuyện, trang micro, trang nhấn giữ, trang làm động tác: chờ hoặc lật trang như thường. Không dùng máy tự chơi của app.
In ra cho từng trang có câu hỏi: số cú bấm bừa để qua, số lần sai được ghi, có bị ghi là đoán (g) không.
"Qua dễ" = qua trong 3 cú bấm trở xuống ở một trang có đáp án đúng sai."""
import argparse, json, os, random, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ap = argparse.ArgumentParser(); ap.add_argument('--levels', default='10,6,7,8'); ap.add_argument('--lan', type=int, default=2); ap.add_argument('--toc', type=float, default=.3); ap.add_argument('--seed', type=int, default=28); ap.add_argument('--out', default='/tmp/u3-bam-bua.json'); ap.add_argument('--them', default='', help='thêm vào địa chỉ, vd. trang=4-10 (bỏ các trang tô chữ: máy bấm bừa không biết di ngón tay)'); A = ap.parse_args()
random.seed(A.seed)
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
PICK = """(r)=>{ const vis=e=>{ const b=e.getBoundingClientRect(); return b.width>4&&b.height>4&&getComputedStyle(e).display!=='none' };
  const turn=document.querySelector('.u3turn.nextbtn'); if(turn&&turn.dataset.live){ turn.click(); return 'lật' }
  const mic=document.querySelector('.u3mic'); if(mic&&mic.dataset.live){ mic.click(); return 'micro' }
  if(typeof HELD!=='undefined'&&HELD){ const z=[...document.querySelectorAll('[data-zone]')].filter(vis); if(z.length){ z[Math.floor(r*z.length)].click(); return 'đặt' } }
  const live=[...document.querySelectorAll('.u3box [data-live], .u3row .u3opt[data-live], .u3box [data-hold]')].filter(e=>vis(e)&&!e.dataset.used&&!e.classList.contains('u3turn'));
  if(!live.length) return null; const e=live[Math.floor(r*live.length)]; const b=e.getBoundingClientRect();
  if(e.classList.contains('holdring')||e.querySelector(':scope > .holdring')){ e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1,clientX:b.left+b.width/2,clientY:b.top+b.height/2})); setTimeout(()=>e.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:1})),2600*SPEED+200); return 'giữ' }
  e.click(); return 'bấm' }"""
res = []; easy = []
try:
    with sync_playwright() as p:
        br = p.chromium.launch()
        for li in [int(x) for x in A.levels.split(',')]:
            for lan in range(A.lan):
                pg = br.new_context(viewport={'width': 1180, 'height': 740}, has_touch=True).new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
                pg.goto(f'http://127.0.0.1:{port}/u3-thu/index.html?man={li}&ten=Na&moi=1&ngay=1&thuong=0' + ('&tram=all' if li == 10 else '') + ('&' + A.them if A.them else ''))
                pg.evaluate(f"()=>{{ SPEED={A.toc}; window.__vrate={1 / A.toc}; window.__u3mute=1 }}"); t0 = time.time(); taps = {}
                while time.time() - t0 < 300:
                    st = pg.evaluate("()=>({done:window.__u3done||0,pg:RUN&&RUN.u3?RUN.u3.pg:-1})")
                    if st['done']: break
                    k = pg.evaluate(PICK, random.random())
                    if k in ('bấm', 'đặt'): taps[st['pg']] = taps.get(st['pg'], 0) + 1
                    pg.wait_for_timeout(int(950 * A.toc) + 120)
                L = pg.evaluate("()=>window.__u3log||[]"); done = pg.evaluate("()=>window.__u3done||0")
                pages = [e for e in L if e['ev'] == 'page']; recs = [e for e in L if e['ev'] == 'rec']
                att = pg.evaluate("()=>(S.u3&&S.u3.att||[]).filter(a=>a.g).length")
                for P in pages:
                    n = P['n']; rs = [r for r in recs if r.get('pg') == n]
                    if not rs: continue
                    wrong = sum(1 for r in rs if not r['ok']); row = {'man': li, 'lan': lan + 1, 'trang': n + 1, 'ten': P.get('title', ''), 'bam': taps.get(n, 0), 'sai': wrong, 'dung_ngay': sum(1 for r in rs if r['ok'])}
                    res.append(row)
                    if row['bam'] <= 3 and row['dung_ngay'] and not wrong: easy.append(row)
                print(f"Màn {li} lần {lan + 1}: {'xong' if done else 'CHƯA XONG'} sau {time.time() - t0:.0f} s, {sum(taps.values())} cú bấm bừa; trang có câu hỏi: {len([r for r in res if r['man'] == li and r['lan'] == lan + 1])}; lượt bị ghi là đoán (g): {att}" + (f'  lỗi trang: {errs[:2]}' if errs else ''), flush=True)
                pg.close()
        br.close()
finally:
    srv.terminate()
by = {}
for r in res: by.setdefault((r['man'], r['trang'], r['ten']), []).append(r)
print('\nTrang · số cú bấm bừa để qua (từng lần chơi) · lần nào ghi "đúng ngay từ lượt đầu"')
for (m, t, ten), rs in sorted(by.items()):
    print(f"  Màn {m} trang {t:2d} {ten[:58]:58s} bấm {[r['bam'] for r in rs]}  đúng ngay {[r['dung_ngay'] for r in rs]}  sai {[r['sai'] for r in rs]}")
print(f"\nQua dễ (≤ 3 cú bấm bừa, được ghi là đúng ngay): {len(easy)} lượt trang trên {len(res)}")
json.dump({'rows': res, 'easy': easy}, open(A.out, 'w'), ensure_ascii=False, indent=1)
