#!/usr/bin/env python3
"""Xuất từ dữ liệu màn của u3-thu/ (không gõ tay, nên luôn khớp với app):
  1. docs/u3/huong-a-trang/man-NN-<tên>.md : truyện chia trang của Hướng A, Thực đơn của Pip (loại trang, lời EN + VI, bé làm gì, đúng/sai thế nào);
  2. voice/pending-unit3.json              : mọi câu của Unit 3 cho voice/tools/tao_giong.py (cùng dạng với pending-unit1.json).
Chạy sau python3 tools/u3/build.py:   python3 tools/u3/xuat.py"""
import json, os, re, socket, subprocess, sys, time, collections
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(); pg.goto(f'http://127.0.0.1:{port}/u3-thu/index.html'); pg.wait_for_function('()=>!!(window.__u3&&window.__u3.walk)')
        D = pg.evaluate("""()=>({common:U3.COMMON, levels:window.__u3.L.map((L,i)=>({i,key:L.key,en:L.en,vi:L.vi,clue:L.clue,pool:L.pool||null,lines:window.__u3.lines(L),pages:window.__u3.walk(L,!!L.pool)}))})"""); b.close()
finally:
    srv.terminate()
KIND = {'doc': 'Đọc', 'xem': 'Xem', 'lam': 'Làm', 'the': 'Thẻ'}; WHO = {'C': 'Chồi', 'P': 'Polly', 'Lam': 'Lam', 'Na': 'Na', 'Ben': 'Ben', 'Bac': 'Bác', 'BacTu': 'Bác Tư', 'CoBa': 'Cô Ba', 'DiSau': 'Dì Sáu', 'CoNam': 'Cô Năm', 'Me': 'Mẹ Na'}
def head(li):   # what the chapter teaches: the comment at the top of its file
    src = open(os.path.join(ROOT, 'u3-thu', 'src', f'man-{li:02d}.js'), encoding='utf-8').read(); m = re.match(r'/\*(.*?)\*/', src, re.S)
    return [x.strip() for x in m.group(1).strip().split('\n')] if m else []
out = os.path.join(ROOT, 'docs', 'u3', 'huong-a-trang'); os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if f.startswith('man-'): os.remove(os.path.join(out, f))
idx = ['# Hướng A · Thực đơn của Pip: truyện chia trang', '',
       'Các file trong thư mục này do `tools/u3/xuat.py` viết ra từ chính dữ liệu màn của bản thử (`u3-thu/src/man-NN.js`), nên lời ở đây luôn trùng với lời trong app. Sửa lời thì sửa trong file màn, rồi chạy `python3 tools/u3/build.py && python3 tools/u3/xuat.py`.', '',
       '## Cách đọc', '',
       '- **Đọc**: trang truyện, tối đa 2 câu, bé nghe rồi lật trang. **Xem**: trang chỉ xem (cảnh chuyển động, cảnh hài). **Làm**: bé làm việc của trang, làm xong góc lật trang mới hiện.',
       '- Mỗi dòng lời: người nói, câu tiếng Anh, rồi câu tiếng Việt in nghiêng. Từ mới của màn nằm giữa hai dấu sao trong file màn và được tô trên màn hình.',
       '- "→ Bé …" là một lần bé làm. Trước mỗi lần bé làm có tối đa 2 câu (kiểm bằng `tools/u3/kiem_cau.py`).',
       '- "Nếu chọn sai" là câu Chồi chỉ nói khi bé chọn sai lựa chọn đó.',
       '- Người lớn trong truyện: cô Ba (sạp trái cây), dì Sáu (hàng rau), bác Tư (xe trái cây), cô Năm (xe bánh mì), mẹ Na. Pip không nói, chỉ kêu "pip".', '',
       '## Đúng, sai chung cho mọi trang Làm (luật phiếu #6 và #7)', '',
       '- Lựa chọn chạm được ngay khi câu hỏi bắt đầu. Bé chọn đúng trước khi câu hỏi hết: câu hỏi dừng, Chồi khen luôn.',
       '- Bé chọn sai trước khi câu hỏi hết: không tính là sai. Chồi nói "Listen!" rồi đọc lại câu hỏi.',
       '- Bé chọn sai sau khi câu hỏi hết: Chồi nói lựa chọn đó là gì, rồi "Try again!". Sai lần thứ hai: bàn tay tới chỉ đáp án và ở lại đó.',
       '- Bé chạm sai dồn dập: các cú chạm sai trong khoảng 1,5 giây (và những cú chạm lúc Chồi đang trả lời) chỉ tính là một lần sai và chỉ được trả lời một lần. Một cú chạm đúng lọt vào giữa loạt chạm đó (cách cú chạm sai dưới 0,7 giây) chưa được tính, để bé không qua bài bằng cách gõ lung tung.',
       '- Bé không làm gì: bàn tay gợi ý hiện theo đồng hồ (kiểu chạm mới 4 giây → thêm 6 → thêm 8 → làm cùng bé; kiểu quen 5,5 → 8 → 10; câu cần nghĩ 8 giây, tay lướt dưới vùng lựa chọn).',
       '- Việc ngoài màn hình (vỗ tay, sờ mũi, giậm chân): không chạm, app chờ vài giây rồi đi tiếp.',
       '- Trang nói vào micro: micro luôn hiện, app phát lại giọng bé. Bé không nói thì Chồi nói cùng bé một lần rồi đi tiếp.',
       '- Trang tìm tên (Màn 0): chỉ có tên bé. Từ Màn 1, trang cuối mỗi màn là trang ký tên: bé tô chữ đầu của tên mình lên thẻ món ăn; ba lần đầu có nét đứt, sau đó chỉ còn chữ mờ và chấm xanh. Chồi không đọc tên bé.',
       '- Trang tô chữ: bé di ngón tay theo chữ, bắt đầu từ chấm xanh, từng nét một, đúng chiều. Trang vẽ: vẽ gì cũng đúng, bé chạm dấu tích xanh khi xong.',
       '- Trang "I like": bé chọn món nào cũng đúng, rồi nói cả câu vào micro.', '',
       '## Các màn', '', '| Màn | Tên | Số trang (Đọc / Xem / Làm) | Học gì | File |', '|---|---|---|---|---|']
tot = collections.Counter()
for L in D['levels']:
    li = L['i']; H = head(li); pages = [P for P in L['pages'] if P['t'] in ('doc', 'xem', 'lam')]; cnt = collections.Counter(P['t'] for P in pages); fn = f"man-{li:02d}-{L['key']}.md"
    if L['pool']: note = f"{len([P for P in pages if not P['n'].startswith('Trạm theo')])} trang cố định + 2 trong {len(L['pool'])} trạm theo dữ liệu"
    else: note = f"{len(pages)} ({cnt['doc']} / {cnt['xem']} / {cnt['lam']})"; tot.update(cnt)
    idx.append(f"| {li} | {L['vi']} · {L['en']} | {note} | {H[1] if len(H) > 1 else ''} | [{fn}]({fn}) |")
    md = [f"# Màn {li} · {L['vi']} ({L['en']})", ''] + [h for h in H[1:]] + ['', f"Thẻ món ăn cuối màn: “{L['clue'][1]}” · *{L['clue'][2]}*", '']
    if L['pool']: md += ['Màn ôn: bốn trạm đầu luôn có. Hai trạm tiếp theo app chọn theo những điều bé chọn sai nhiều nhất ở Màn 0–9 (chưa có dữ liệu thì lấy "vị" và "ghép số với nhóm"). Dưới đây in đủ mọi trạm có thể gặp.', '']
    for pi, P in enumerate(L['pages']):
        t = '## Thẻ món ăn' if P['t'] == 'the' else ('## ' + P['n'] + ' (chơi tự do, không có đúng sai)') if P['t'] == 'thuong' else f"## Trang {pi + 1} · {KIND[P['t']]} · {P['n']}" + (' · cảnh hài' if P.get('funny') else '')
        md.append(t)
        if P['sk']: md.append('Kỹ năng: ' + ', '.join(f'`{k}`' for k in P['sk']))
        md.append('')
        for e in P['ev']:
            if e['k'] == 'act': md.append(f"- → **Bé {e['what']}.**"); continue
            tag = {'react': 'Nếu chọn sai · ', 'praise': 'Khen · ', 'echo': '', 'cmd': '', 'story': ''}[e['role']]
            md.append(f"- {tag}**{WHO.get(e['who'], e['who'])}:** {e['en']}  \n  *{e['vi']}*")
        md.append('')
    open(os.path.join(out, fn), 'w', encoding='utf-8').write('\n'.join(md) + '\n')
idx += ['', f"Màn 0–9 cộng lại: {sum(tot.values())} trang ({tot['doc']} Đọc, {tot['xem']} Xem, {tot['lam']} Làm)."]
open(os.path.join(out, 'README.md'), 'w', encoding='utf-8').write('\n'.join(idx) + '\n')
# ---- the lines for the recorded voice: same shape as voice/pending-unit1.json
seen = collections.OrderedDict()
def add(part, who, en, vi):
    en = en.strip(); vi = (vi or '').strip()
    if not en: return
    w = who if who in ('Lam', 'Na', 'Ben', 'Bac', 'BacTu', 'CoBa', 'DiSau', 'CoNam', 'Me') else None; k = (w, en, vi)
    if k in seen:
        if seen[k]['part'] != part: seen[k]['part'] = 'u3-chung'
        return
    o = {'part': part, 'en': en, 'vi': vi}
    if w: o['who'] = w
    if who == 'P': o['polly'] = True
    eng = re.findall(r'“([^”]+)”', vi)
    if eng: o['tiengAnhTrongCauViet'] = eng
    seen[k] = o
for l in D['common']: add('u3-chung', l[0], l[1], l[2])
for L in D['levels']:
    for l in L['lines']: add(f"u3-man{L['i']}", l['who'], l['en'], l['vi'])
P2 = list(seen.values()); json.dump(P2, open(os.path.join(ROOT, 'voice', 'pending-unit3.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
by = collections.Counter(o['part'] for o in P2)
print(f"docs/u3/huong-a-trang: {len(D['levels'])} màn; voice/pending-unit3.json: {len(P2)} câu", dict(by))
