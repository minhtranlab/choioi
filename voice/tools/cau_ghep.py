#!/usr/bin/env python3
"""Câu app ghép lúc chạy (Unit 3+), xuat.py không xuất: tìm trong mã của uN-thu/ (chỉ đọc), ghi voice/tools/uN-cau-ghep.json.
Ba kiểu câu ghép có trong các bản thử (25/12, phiếu #16):
  - trò chia đều, khi bé chia chưa đều: "<A> has more. That is not fair! Move one to <B>." (A, B lấy từ names:[[en,vi],[en,vi]] của trang)
  - trang micro có bạn làm mẫu (who:'Na'), khi app nghe bé nói đúng: "You said it, just like Na!" / "Con nói giống hệt Na!"
  - đếm quá mười (Unit 6: U6.W, U6.VW tới 20): "Eleven." … "Twenty." / "Mười một." … "Hai mươi." (khung chỉ xuất 1–10)
Cả hai do Chồi nói. File ra cùng dạng với u2-cau-ghep.json: [phần, en, vi, 0]; tao_giong.py lines tự đọc mọi file u*-cau-ghep.json.
    python3 voice/tools/cau_ghep.py            # Unit 3 … 7
    python3 voice/tools/cau_ghep.py --units 4"""
import argparse, glob, json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
ap = argparse.ArgumentParser(); ap.add_argument('--units', default='3,4,5,6,7'); A = ap.parse_args()
for n in [int(x) for x in A.units.split(',')]:
    src = os.path.join(ROOT, f'u{n}-thu', 'src'); code = open(os.path.join(src, f'u{n}-may.js'), encoding='utf-8').read()
    share = 'has more. That is not fair! Move one to' in code; mic = 'You said it, just like ${D.who}!' in code
    out, seen = [], set()
    def add(part, en, vi):
        if (en, vi) not in seen: seen.add((en, vi)); out.append([part, en, vi, 0])
    for f in sorted(glob.glob(os.path.join(src, 'man-*.js'))):
        part = f'u{n}-man{int(re.search(r"man-(\d+)", f).group(1))}'; t = open(f, encoding='utf-8').read()
        if share:
            for m in re.finditer(r"names:\[\['([^']*)','([^']*)'\],\['([^']*)','([^']*)'\]\]", t):
                N = [(m.group(1), m.group(2)), (m.group(3), m.group(4))]
                for more in (0, 1):
                    add(part, f'{N[more][0]} has more. That is not fair! Move one to {N[1 - more][0]}.',
                        f'{N[more][1]} có nhiều hơn. Chưa đều! Con chuyển một cái sang cho {N[1 - more][1]} nhé.')
        if mic:
            for blk in re.findall(r"\{[^{}]*k:'mic'[^{}]*\}", t):
                w = re.search(r"who:'([A-Za-z]+)'", blk)
                if w: add(part, f'You said it, just like {w.group(1)}!', f'Con nói giống hệt {w.group(1)}!')
    # counting past ten: U6.W=[...W,'eleven',…] / U6.VW=[...VI_N,'mười một',…]; the count page says cap(word)+'.' (the frame only lists 1–10)
    we = re.search(r"U%d\.W=\[\.\.\.W,([^\]]*)\]" % n, code); wv = re.search(r"U%d\.VW=\[\.\.\.VI_N,([^\]]*)\]" % n, code)
    if we and wv:
        for e, v in zip(re.findall(r"'([^']*)'", we.group(1)), re.findall(r"'([^']*)'", wv.group(1))):
            add(f'u{n}-chung', e[:1].upper() + e[1:] + '.', v[:1].upper() + v[1:] + '.')
    p = os.path.join(HERE, f'u{n}-cau-ghep.json'); json.dump(out, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(f'Unit {n}: {len(out)} câu ghép -> {os.path.relpath(p, ROOT)}')
