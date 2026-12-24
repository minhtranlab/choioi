#!/usr/bin/env python3
"""Kiểm luật "tối đa 2 câu trước mỗi lần bé làm gì" (lật trang tính là một lần làm) cho mọi màn của u7-thu/.
Cách đếm: giữa hai lần bé làm, đếm câu kể + câu lệnh/câu hỏi (cả tiếng Anh và tiếng Việt, lấy số lớn hơn).
Không đếm: câu khen đầu tiên ngay sau việc bé vừa làm, tiếng Polly nhại một từ ("Nose! Nose!"), câu chỉ nói khi bé chọn sai, số đếm khi bé chạm.
Chạy: python3 tools/u7/kiem_cau.py   (cần máy chủ tĩnh ở gốc repo: python3 -m http.server 8766)"""
import re, sys, json, argparse
from playwright.sync_api import sync_playwright
ap = argparse.ArgumentParser(); ap.add_argument('--url', default='http://127.0.0.1:8766/u7-thu/index.html'); ap.add_argument('--json'); ap.add_argument('--them', default='tram=all', help='thêm vào địa chỉ; mặc định mở mọi trạm ôn để kiểm cả 26 trạm'); A = ap.parse_args()
def n_sent(t):
    t = re.sub(r'[“”"*]', '', t).strip()
    return len([x for x in re.split(r'(?<=[.!?…])\s+', t) if re.search(r'\w', x)])
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.goto(A.url + '?ngay=0' + ('&' + A.them if A.them else '')); pg.wait_for_function('()=>!!(window.__u7&&window.__u7.walk)')
    data = pg.evaluate('()=>window.__u7.L.map((L,i)=>({i,en:L.en,vi:L.vi,pages:window.__u7.walk(L)}))'); b.close()
if A.json: json.dump(data, open(A.json, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
bad = 0; tot = 0; mx = 0
for L in data:
    for pi, P in enumerate(L['pages']):
        seg = []; praised = False
        for e in P['ev']:
            if e['k'] == 'act':
                n = sum(x[0] for x in seg); tot += 1; mx = max(mx, n)
                if n > 2:
                    bad += 1; print(f"Màn {L['i']} trang {pi+1} ({P['t']}) · trước khi bé {e['what']}: {n} câu → " + ' | '.join(x[1] for x in seg))
                seg = []; praised = False; continue
            if e['role'] in ('echo', 'react'): continue
            ne, nv = n_sent(e['en']), n_sent(e['vi'])
            n = max(ne, nv)
            if e['role'] == 'praise' and not praised: praised = True; n -= 1
            if n > 0: seg.append((n, e['en']))
print(f'{tot} lần bé làm, nhiều nhất {mx} câu trước một lần làm, {bad} chỗ quá 2 câu')
sys.exit(1 if bad else 0)
