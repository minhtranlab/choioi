#!/usr/bin/env python3
"""Bé chạm liên tục trong bản thử Unit 7 (u7-thu/): câu dẫn chuyện và câu lệnh của Chồi không bao giờ bị cắt vì bé chạm
(bản của be_cham_lien_tuc.py cho khung sách truyện Unit 7).

Màn tự chơi ở nhịp thật (mọi khoảng chờ và độ dài câu rút ngắn cùng một tỉ lệ để chạy nhanh hơn), còn "bé" bấm chuột thật liên tục:
mỗi ~1 giây một cú (như bộ của Unit 1: 0,45–1,3 giây), khi vào các bạn, đồ vật, thẻ lựa chọn, góc lật trang, khi vào chỗ trống; thỉnh thoảng vuốt ngang trang.
Mỗi câu được ghi: bắt đầu, lẽ ra dài bao lâu, hết lúc nào, có bị dừng sớm không và vì sao.
Được phép dừng sớm theo luật phiếu #6: câu HỎI có lựa chọn, khi bé chọn trước lúc câu hỏi hết (đúng: khen luôn; sai: "Listen!" rồi
hỏi lại). Mọi câu khác của Chồi và các bạn (dẫn chuyện, câu lệnh, câu khen) mà bị dừng sớm hoặc ngắn hơn 85% độ dài: tính là BỊ CẮT.
    python3 tools/test/u7_be_cham.py                  # 11 màn, Chromium (~15 phút)
    python3 tools/test/u7_be_cham.py --levels 0,4 --browser webkit
Thoát mã 1 khi có câu bị cắt vì bé chạm."""
import argparse, json, os, random, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ap = argparse.ArgumentParser(); ap.add_argument('--levels', default='0,1,2,3,4,5,6,7,8,9'); ap.add_argument('--browser', default='chromium'); ap.add_argument('--name', default='Na')
ap.add_argument('--toc', type=float, default=0.3, help='tỉ lệ rút ngắn thời gian (1 = đúng tốc độ thật)'); ap.add_argument('--out', default='/tmp/u7-be-cham.json'); A = ap.parse_args()
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
random.seed(7); res = []; bad = 0
PICK = """()=>{ const b=document.querySelector('.u7box')||document.querySelector('.u7pg'); if(!b) return null; const R=b.getBoundingClientRect();
  const els=[...document.querySelectorAll('.u7p,.u7c,.u7z,.u7opt,.u7turn,.mic')].filter(e=>e.getClientRects().length).map(e=>{ const r=e.getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2] });
  return {box:[R.left,R.top,R.width,R.height],els} }"""
try:
    with sync_playwright() as p:
        br = getattr(p, A.browser).launch(); ctx = br.new_context(viewport={'width': 1180, 'height': 740}, has_touch=False)
        for li in [int(x) for x in A.levels.split(',')]:
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'http://127.0.0.1:{port}/u7-thu/index.html?man={li}&ten={A.name}&moi=1&be=700&lat=900#time'); pg.evaluate(f"()=>{{ SPEED={A.toc}; window.__vrate={1/A.toc} }}")
            t0 = time.time(); taps = 0; swipes = 0
            while time.time() - t0 < 420:
                if pg.evaluate("()=>window.__u7done||0"): break
                st = pg.evaluate(PICK)
                if st:
                    x0, y0, w, h = st['box']
                    if random.random() < .08:   # a swipe across the page, to the left
                        y = y0 + h * random.uniform(.3, .7); pg.mouse.move(x0 + w * .8, y); pg.mouse.down(); pg.mouse.move(x0 + w * .3, y, steps=4); pg.mouse.up(); swipes += 1
                    elif st['els'] and random.random() < .7: x, y = random.choice(st['els']); pg.mouse.click(x, y); taps += 1
                    else: pg.mouse.click(x0 + w * random.random(), y0 + h * random.random()); taps += 1
                time.sleep(max(.05, random.uniform(.6, 1.4) * A.toc))
            done = bool(pg.evaluate("()=>window.__u7done||0")); L = pg.evaluate("()=>(window.__u7log||[]).filter(e=>e.ev==='say')"); pg.close()
            if done: L = [e for e in L if e.get('li') in (None, li)]   # the chapter is over and the last random tap opened another chapter from the home page: those lines are not this chapter's
            cut = []
            for e in L[:-1] if not done else L:
                if e.get('end') is None: cut.append({**e, 'vi_sao': 'không hết câu'}); continue
                early = e.get('cut') or (e.get('mode') == 'timed' and e.get('dur') and (e['end'] - e['t']) < e['dur'] * .85)
                if not early: continue
                if e.get('why') == 'answer' and e.get('q'): continue          # a question answered before it ended (the rule)
                if e.get('why') == 'turn' and (e.get('react') or e.get('replay')): continue   # a tap's own answer, or "Turn the page!", when the page is turned
                cut.append({k: e.get(k) for k in ('who', 'text', 'why', 'q', 'react', 'replay', 'tap', 'dur')} | {'dai': e['end'] - e['t']})
            ans = sum(1 for e in L if e.get('cut') and e.get('why') == 'answer')
            r = {'level': li, 'done': done, 'lines': len(L), 'taps': taps, 'swipes': swipes, 'cut': cut, 'answered_early': ans, 'errors': errs[:3], 'secs': round(time.time() - t0)}
            res.append(r); ok = done and not cut and not errs; bad += 0 if ok else 1
            print(('OK  ' if ok else 'LỖI ') + f"Màn {li}: {len(L)} câu, bé chạm {taps} cú và vuốt {swipes} lần; câu bị cắt vì bé chạm: {len(cut)}; câu hỏi dừng vì bé chọn sớm (đúng luật): {ans}; {r['secs']} s" + ('' if done else '  KHÔNG CHƠI HẾT') + (f'  lỗi {errs[:2]}' if errs else ''), flush=True)
            for x in cut[:5]: print('     bị cắt:', x)
        br.close()
finally:
    srv.terminate()
json.dump(res, open(A.out, 'w'), ensure_ascii=False, indent=1)
print(f"Tổng: {sum(r['lines'] for r in res)} câu, {sum(r['taps'] for r in res)} cú chạm, {sum(len(r['cut']) for r in res)} câu bị cắt vì bé chạm"); sys.exit(1 if bad else 0)
