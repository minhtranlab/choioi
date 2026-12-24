#!/usr/bin/env python3
"""Xuất từ dữ liệu màn của u7-thu/ (không gõ tay, nên luôn khớp với app):
  1. docs/u7/huong-a-trang/man-NN-<tên>.md : truyện chia trang của Hướng A (loại trang, lời EN + VI, bé làm gì, đúng/sai thế nào);
  2. voice/pending-unit7.json              : mọi câu của Unit 7 cho voice/tools/tao_giong.py (cùng dạng với pending-unit1.json).
Chạy sau python3 tools/u7/build.py:   python3 tools/u7/xuat.py"""
import json, os, re, socket, subprocess, sys, time, collections
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(); pg.goto(f'http://127.0.0.1:{port}/u7-thu/index.html'); pg.wait_for_function('()=>!!(window.__u7&&window.__u7.walk)')
        D = pg.evaluate("""()=>({common:U7.COMMON, levels:window.__u7.L.map((L,i)=>({i,key:L.key,en:L.en,vi:L.vi,clue:L.clue,pool:L.pool||null,extra:!!L.extra,chosen:(L.build&&L.build(L,false),L.chosen||[]),lines:window.__u7.lines(L),pages:window.__u7.walk(L,true)}))})"""); b.close()
finally:
    srv.terminate()
KIND = {'doc': 'Đọc', 'xem': 'Xem', 'lam': 'Làm', 'the': 'Thẻ'}; WHO = {'C': 'Chồi', 'P': 'Polly', 'Lam': 'Lam', 'Na': 'Na', 'Ben': 'Ben', 'Bac': 'Bác', 'Mum': 'Mẹ Pip', 'Dog': 'Chó', 'Cat': 'Mèo', 'Bird': 'Chim', 'Cow': 'Bò', 'Pig': 'Lợn', 'Horse': 'Ngựa', 'Duck': 'Vịt'}
def head(li):   # what the chapter teaches: the comment at the top of its file
    p = os.path.join(ROOT, 'u7-thu', 'src', f'man-{li:02d}.js')
    if not os.path.exists(p): return []
    src = open(p, encoding='utf-8').read(); m = re.match(r'/\*(.*?)\*/', src, re.S)
    return [x.strip() for x in m.group(1).strip().split('\n')] if m else []
out = os.path.join(ROOT, 'docs', 'u7', 'huong-a-trang'); os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if f.startswith('man-'): os.remove(os.path.join(out, f))
idx = ['# Hướng A · Cuốn sách trên đường về: truyện chia trang', '',
       'Các file trong thư mục này do `tools/u7/xuat.py` viết ra từ chính dữ liệu màn của bản thử (`u7-thu/src/man-NN.js`), nên lời ở đây luôn trùng với lời trong app. Sửa lời thì sửa trong file màn, rồi chạy `python3 tools/u7/build.py && python3 tools/u7/xuat.py`.', '',
       '## Cách đọc', '',
       '- **Đọc**: trang truyện, tối đa 2 câu, bé nghe rồi lật trang. **Xem**: trang chỉ xem (cảnh chuyển động, cảnh hài). **Làm**: bé làm việc của trang, làm xong góc lật trang mới hiện.',
       '- Mỗi dòng lời: người nói, câu tiếng Anh, rồi câu tiếng Việt in nghiêng. Từ mới của màn nằm giữa hai dấu sao trong file màn và được tô trên màn hình.',
       '- "→ Bé …" là một lần bé làm. Trước mỗi lần bé làm có tối đa 2 câu (kiểm bằng `tools/u7/kiem_cau.py`).',
       '- "Nếu chọn sai" là câu Chồi chỉ nói khi bé chọn sai lựa chọn đó.', '',
       '## Đúng, sai chung cho mọi trang Làm (luật phiếu #6, giữ nguyên ở phiếu #15)', '',
       '- Lựa chọn chạm được ngay khi câu hỏi bắt đầu. Bé chọn đúng trước khi câu hỏi hết: câu hỏi dừng, Chồi khen luôn.',
       '- Bé chọn sai trước khi câu hỏi hết: không tính là sai. Chồi nói "Listen!" rồi đọc lại câu hỏi.',
       '- Bé chọn sai sau khi câu hỏi hết: Chồi nói lựa chọn đó là gì, rồi "Try again!". Sai lần thứ hai: bàn tay tới chỉ đáp án và ở lại đó.',
       '- Bé không làm gì: bàn tay gợi ý hiện theo đồng hồ (kiểu chạm mới 4 giây → thêm 6 → thêm 8 → làm cùng bé; kiểu quen 5,5 → 8 → 10; câu cần nghĩ 8 giây, tay lướt dưới vùng lựa chọn).',
       '- Việc ngoài màn hình (vỗ tay, sờ mũi, giậm chân): không chạm, app chờ vài giây rồi đi tiếp.',
       '- Trang nói vào micro: micro luôn hiện, app phát lại giọng bé. Bé không nói thì Chồi nói cùng bé một lần rồi đi tiếp.',
       '- Trang ký tên (Màn 0): bé tô chữ đầu của tên mình lên bìa sách, từng nét một, bắt đầu từ chấm xanh (thói quen nối từ Unit 3, 4). Chồi không đọc tên bé.',
       '- Trang "My Book: tranh": bé chạm hình dán (chạm lần nữa thì gỡ ra), hoặc vẽ bằng bút màu, hoặc cả hai; có cục tẩy. Không có đúng sai. Dấu tích xanh hiện khi trang đã có ít nhất một hình dán hoặc vài nét vẽ.',
       '- Trang "My Book: câu": bé chọn một trong ba thẻ câu (chọn gì cũng được), bạn nhỏ đọc câu đó, rồi bé nói vào micro; app phát lại và giữ giọng bé cho buổi trình bày. Không có micro hoặc bé không nói: câu bé chọn vẫn được ghi vào trang, buổi trình bày sẽ do giọng của app đọc.',
       '- Trang thử thách (có chữ "Thử thách" ở góc): ngôi sao và góc lật trang hiện cùng lúc. Bé chạm ngôi sao thì làm bài và nhận một ngôi sao thử thách; bé lật trang thì đi tiếp, không mất gì.',
       '- Trạm theo dữ liệu: mỗi màn 1–6 có một trạm của unit đó, Màn 7 có ba trạm, Màn 8 có một trạm; app chọn theo những điều bé hay sai. File này in đủ mọi trạm có thể gặp.', '',
       '## Các màn', '', '| Màn | Tên | Số trang (Đọc / Xem / Làm) | Học gì | File |', '|---|---|---|---|---|']
tot = collections.Counter()
for L in D['levels']:
    if L['extra']: continue   # the "Show my family" button: the same page as page 7 of Màn 8
    li = L['i']; H = head(li); pages = [P for P in L['pages'] if P['t'] in ('doc', 'xem', 'lam')]; cnt = collections.Counter(P['t'] for P in pages); fn = f"man-{li:02d}-{L['key']}.md"
    fixed = [P for P in pages if not P.get('station')]; nst = len(L['chosen']); c2 = collections.Counter(P['t'] for P in fixed); c2['lam'] += nst
    if L['extra']: note = 'ngoài truyện: nút "Show my family" ở trang chủ'
    else: note = f"{len(fixed) + nst} ({c2['doc']} / {c2['xem']} / {c2['lam']})" + (f", trong đó {nst} trạm theo dữ liệu" if nst else ''); tot.update(c2)
    idx.append(f"| {li} | {L['vi']} · {L['en']} | {note} | {H[1] if len(H) > 1 else ''} | [{fn}]({fn}) |")
    md = [f"# Màn {li} · {L['vi']} ({L['en']})", ''] + [h for h in H[1:]] + ['']
    if L.get('clue'): md += [f"Thẻ cuối màn (trang sách vào sách): “{L['clue'][1]}” · *{L['clue'][2]}*", '']
    if L['pool']: md += [f"Trạm theo dữ liệu: khi không có dữ liệu, màn này lấy {', '.join('`' + k + '`' for k in L['chosen'])}. Dưới đây in đủ mọi trạm màn này có thể gặp (trang có chữ \"Trạm theo dữ liệu\").", '']
    for pi, P in enumerate(L['pages']):
        t = '## Trang sách vào sách' if P['t'] == 'the' else ('## ' + P['n'] + ' (chơi tự do, không có đúng sai)') if P['t'] == 'thuong' else f"## Trang {pi + 1} · {KIND[P['t']]} · {P['n']}" + (' · cảnh hài' if P.get('funny') else '') + (' · ⭐ tuỳ chọn' if P.get('opt') else '')
        md.append(t)
        if P['sk']: md.append('Kỹ năng: ' + ', '.join(f'`{k}`' for k in P['sk']))
        md.append('')
        for e in P['ev']:
            if e['k'] == 'act': md.append(f"- → **Bé {e['what']}.**"); continue
            tag = {'react': 'Nếu chọn sai · ', 'praise': 'Khen · ', 'echo': '', 'cmd': '', 'story': ''}[e['role']]
            md.append(f"- {tag}**{WHO.get(e['who'], e['who'])}:** {e['en']}  \n  *{e['vi']}*")
        md.append('')
    open(os.path.join(out, fn), 'w', encoding='utf-8').write('\n'.join(md) + '\n')
idx += ['', f"Màn 0–8 cộng lại: {sum(tot.values())} trang ({tot['doc']} Đọc, {tot['xem']} Xem, {tot['lam']} Làm), mỗi màn 15 hoặc 16 trang, đúng khung Đọc 5 / Xem 2–3 / Làm 7–8."]
open(os.path.join(out, 'README.md'), 'w', encoding='utf-8').write('\n'.join(idx) + '\n')
# ---- the lines for the recorded voice: same shape as voice/pending-unit1.json
seen = collections.OrderedDict()
def add(part, who, en, vi):
    en = en.strip(); vi = (vi or '').strip()
    if not en: return
    w = who if who in ('Lam', 'Na', 'Ben', 'Bac') else None; k = (w, en, vi)
    if k in seen:
        if seen[k]['part'] != part: seen[k]['part'] = 'u7-chung'
        return
    o = {'part': part, 'en': en, 'vi': vi}
    if w: o['who'] = w
    if who == 'P': o['polly'] = True
    if who in ('Mum', 'Pip'): o['nguoiNoi'] = {'Mum': 'mẹ Pip', 'Pip': 'Pip (tiếng đầu tiên Pip nói được)'}[who]
    if re.fullmatch(r'[a-z]… [a-z]… [a-z]\.', en): o['ghiChu'] = 'ghép âm: đọc từng ÂM rời (ví dụ /k/ /æ/ /t/), không đọc tên chữ'
    eng = re.findall(r'“([^”]+)”', vi)
    if eng: o['tiengAnhTrongCauViet'] = eng
    seen[k] = o
for l in D['common']: add('u7-chung', l[0], l[1], l[2])
for L in D['levels']:
    for l in L['lines']: add(f"u7-man{L['i']}", l['who'], l['en'], l['vi'])
P2 = list(seen.values()); json.dump(P2, open(os.path.join(ROOT, 'voice', 'pending-unit7.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
by = collections.Counter(o['part'] for o in P2)
print(f"docs/u7/huong-a-trang: {len(D['levels'])} màn; voice/pending-unit7.json: {len(P2)} câu", dict(by))

# ---- which skill is met on which page of the trial (to compare with the plan in docs/u7/bang-on-ca-nam.md)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ky_nang import SK as PLAN
real = collections.defaultdict(list); opt = collections.defaultdict(list); tram = collections.defaultdict(list)
for L in D['levels']:
    if L['extra']: continue
    seen_st = set()
    for pi, P in enumerate(L['pages']):
        for sk in P['sk']:
            if P.get('station'):
                if L['i'] < 7 and P['station'] not in tram[sk]: tram[sk].append(P['station'])
            elif P.get('opt'): opt[sk].append(f"Màn {L['i']} trang {pi + 1}")
            else: real[sk].append(f"Màn {L['i']} trang {pi + 1}")
rows = ['# Unit 7 · Kỹ năng nào có ở trang nào của bản thử (do `tools/u7/xuat.py` viết ra từ chính các file màn)', '',
        'Cột "trang cố định": bé nào chơi cũng gặp. Cột "trạm": chỉ gặp khi dữ liệu của bé chọn trạm đó. Cột "thử thách": trang tuỳ chọn có ngôi sao. Số trang của Màn 1–6 tính theo bản mở đủ mọi trạm (`?tram=all`), nên có thể lệch vài trang so với lúc chơi thường.', '',
        '| Mã | Loại | Kỹ năng | Trang cố định | Trạm theo dữ liệu | Thử thách |', '|---|---|---|---|---|---|']
none = []
for s in PLAN:
    a, b, c = real.get(s['id'], []), tram.get(s['id'], []), opt.get(s['id'], [])
    if not (a or b or c): none.append(s)
    rows.append(f"| {s['id']} | {s['type']} | {s['vi']} | {' · '.join(a) or '–'} | {' · '.join('`' + k + '`' for k in b) or '–'} | {' · '.join(c) or '–'} |")
rows += ['', f"Có trang riêng trong bản thử: {len(PLAN) - len(none)} / {len(PLAN)} kỹ năng. Không có lượt hỏi riêng ({len(none)}): " + '; '.join(f"{s['id'].replace('L2.', '')} {s['vi']}" for s in none) + '.',
         '', 'Các kỹ năng không có lượt hỏi riêng được dùng trong lúc chơi (làm theo lệnh một bước, cầm bút vẽ, nói cả câu…) hoặc để ngoài app; cột "Unit 7 ôn ở" của `bang-on-ca-nam.md` ghi rõ từng cái.']
open(os.path.join(ROOT, 'docs', 'u7', 'doi-chieu-thuc-te.md'), 'w', encoding='utf-8').write('\n'.join(rows) + '\n')
print(f"docs/u7/doi-chieu-thuc-te.md: {len(PLAN) - len(none)} / {len(PLAN)} kỹ năng có trang riêng; không có: " + ', '.join(s['id'].replace('L2.', '') for s in none))
