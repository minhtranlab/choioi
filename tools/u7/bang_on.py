#!/usr/bin/env python3
"""Viết docs/u7/bang-on-ca-nam.md từ tools/u7/ky_nang.py (115 kỹ năng, chỗ ôn theo kế hoạch) và bảng màn bên dưới.
Chạy: python3 tools/u7/bang_on.py"""
import os, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); ROOT = os.path.dirname(os.path.dirname(HERE))
from ky_nang import SK, STRAND, AREA, TRAM
MAN = [  # màn, nơi, unit được ôn, trang cố định, trạm theo dữ liệu, My Book, thử thách
 (0, 'Sân chơi buổi sáng', '–', 'cầm sách đúng (bìa, lật trang) · đếm và xếp 6 trang theo số · tìm trang bị thiếu · tìm tên mình, tô chữ đầu của tên · đếm 7 tấm thiệp', '–', 'bìa: tên bé, chữ đầu, màu bìa và một hình dán', '–'),
 (1, 'Công viên (Unit 1)', '1 · Me and My Feelings', '"I feel ___ when ___." · in / on / under · xếp theo màu và nói "They are all ___."', '1 trong 4: cảm xúc · nhìn nhanh · hình · âm thanh', 'trang 1: "I feel ___."', 'thấy bạn buồn thì giúp (FEEL.06)'),
 (2, 'Đỉnh đồi, nơi gặp Pip (Unit 2)', '2 · My Body and Five Senses', 'bộ phận cơ thể, lệnh hai bước · thêm một, to/nhỏ · từ tả của giác quan', '1 trong 4: đếm 6–10 · giác quan · vần · âm đầu', 'trang 2: "I see with my eyes." (và bốn giác quan kia)', 'ghép âm c-a-t = cat (PH.12)'),
 (3, 'Sạp trái cây ở chợ (Unit 3)', '3 · Food and Drink', 'tên món, "Can I have ___, please?", số 6–10 và khớp số với nhóm · xếp món theo nhóm, vị', '1 trong 4: liền trước/sau · nhiều hơn · bớt một · chữ s a t p', 'trang 3: "I like ___."', 'món từ cây hay từ con vật (FOOD.06) · xếp hai nhóm, nhóm nào nhiều hơn (SORT.07)'),
 (4, 'Vịnh Dương Xỉ, nhà của Pip (Unit 4)', '4 · Animals and Where They Live', 'tên và tiếng kêu, "It has / It can" · đếm ra 9 · hai nhóm bằng nhau', '1 trong 4: nơi sống · đếm lùi · gộp đến 5 · chữ d g c m', 'trang 4: "It lives in the ___."', 'lông mao, lông vũ, vảy (ANIM.06)'),
 (5, 'Khu vườn (Unit 5)', '5 · Plants', 'bộ phận của cây · hạt → mầm → cây (first, then, last), số nào nhiều hơn', '1 trong 6: cây cần gì · thiếu số · mẫu AB · tách 5 · chữ i n o k · ghép hình', 'trang 5: "A plant needs ___."', 'thời tiết, mưa giúp cây (PLANT.06) · mẫu ABC (SORT.08)'),
 (6, 'Trạm xe buýt (Unit 6)', '6 · Transport and Journeys', 'bánh xe, cánh, động cơ; hình quanh ta · thứ tự chuyến về, tô số 7', '1 trong 4: xe đi ở đâu · gộp đến 10 · phần bị giấu · 12 chữ', 'trang 6: "I go to school by ___."', 'đếm 11–20 đồ vật (NUM.17, có đếm miệng 11–20) · kể chuyện số "3 and 2 make 5" (ADD.07)'),
 (7, 'Nhà hát: tổng duyệt', 'cả năm', 'kể lại một ngày theo tranh (sáng, chiều, tối; first, next, last) · xếp khối dựng bục · tả tranh bằng 2 câu · làm gì khi hồi hộp', '**3 trạm** bé cần nhất trong 26 trạm (màn ôn theo dữ liệu)', 'trang cuối: dấu tay, dấu chân của cả đội', '–'),
 (8, 'Nhà hát: đêm diễn', 'cả năm', 'xếp chỗ ngồi (ở giữa, bên cạnh) · đếm lùi từ 5 mở màn · "I feel proud." · chia đều, hai phần bằng nhau · "because"', '1 trạm tiếp theo trong danh sách bé cần', '**Show my family:** lật từng trang, phát lại giọng bé', 'trình bày "My Book" cho cả nhà (LS.10)'),
]
o = []
o += ['# Unit 7 · Bảng ôn cả năm (bản 1, 24/12/2026 · phiếu #15)', '',
 'Chương 7 · Review and Showcase, chương cuối của lớp Chồi. Chương này không dạy kỹ năng chính nào mới. Nó làm ba việc: ôn lại 105 kỹ năng Mầm và chính của sáu chương trước, cho bé thử 10 kỹ năng thử thách hướng lên lớp Lá (tuỳ chọn), và cho bé làm cuốn "My Book" rồi kể cho cả nhà nghe. **9 màn: Màn 0–8.** Ba hướng truyện ở `docs/u7/ba-huong/` dùng chung bảng này.', '',
 'File này do `tools/u7/bang_on.py` viết ra từ `tools/u7/ky_nang.py`. Sửa thì sửa ở hai file đó rồi chạy lại. Bảng "thực tế" (kỹ năng nào có ở trang nào của bản thử) do `tools/u7/xuat.py` viết ở `docs/u7/doi-chieu-thuc-te.md`.', '',
 '## Nguồn của cột "dạy ở unit nào"', '',
 '- Unit 1: `claude/bang-8-man-xoan-oc.md` (Project). Unit 2, 3, 4: `docs/u2..u4/bang-man-xoan-oc.md` trong repo (Unit 2: `claude/u2-bang-man-xoan-oc.md`).',
 '- **Đã khớp với bảng của Unit 5 và Unit 6** (`docs/u5/bang-man-xoan-oc.md`, `docs/u6/bang-man-xoan-oc.md`, có trên `main` từ tối 24/12). Ba thứ đã soát: (1) từ vựng: Màn 5 chỉ hỏi flower, leaf, stem, root, seed, sprout, plant, soil, water, sun; Màn 6 chỉ hỏi car, bus, bike, motorbike, truck, train, boat, plane, helicopter, wheels, wings, engine, đường / nước / trời, và khung câu "I go to ___ by ___." của Unit 6 Màn 9; (2) chữ i, n, o, k tô đúng nét như Unit 5 (i và k hai nét); (3) đếm miệng tới 20 đã dạy ở Unit 6 Màn 4, nên đếm đồ vật 11–14 (NUM.17) là bậc kế tiếp và nằm ở trang thử thách. Mẫu ABC (SORT.08) và thời tiết giúp cây (PLANT.06) là điều mới của Chương 7, chỉ có ở trang thử thách.',
 '- Số đếm: giáo trình ghi 115 kỹ năng = 16 Mầm + 88 chính + 11 thử thách. Trong 11 kỹ năng thử thách, đếm miệng 11–20 (NUM.15) thuộc Chương 6; 10 kỹ năng còn lại thuộc Chương 7.', '',
 '## Vì sao 9 màn', '',
 'Sáu unit, mỗi unit một màn "quay lại nơi cũ" (Màn 1–6): ôn nhóm kỹ năng của unit đó, làm một trang "My Book", gặp một hoặc hai bài thử thách hợp chủ đề. Thêm Màn 0 (ý tưởng làm sách, làm bìa), Màn 7 (tổng duyệt: màn ôn theo dữ liệu của bé) và Màn 8 (đêm diễn: bé trình bày cả cuốn). Mỗi màn 14–16 trang, đúng khung đã chốt: Đọc 5 / Xem 2–3 / Làm 7–8.', '',
 'Luật "màn cuối của chương là màn ôn theo dữ liệu bé" và yêu cầu "màn cuối là buổi trình bày My Book" cùng đúng: phần ôn theo dữ liệu nằm chủ yếu ở Màn 7 (3 trạm), và Màn 8 mở đầu bằng thêm 1 trạm theo dữ liệu trước khi kéo màn. Mỗi màn 1–6 cũng có 1 trạm chọn theo dữ liệu trong nhóm của unit đó. Một bé chơi hết chương gặp 10 trạm theo dữ liệu.', '',
 '## Cấu trúc một màn "quay lại nơi cũ" (Màn 1–6)', '',
 '| Trang | Kiểu | Việc |', '|---|---|---|',
 '| 1–2 | Đọc | xe buýt tới nơi cũ, gặp lại bạn cũ |', '| 3, 5 | Làm | hai trang ôn cố định của unit |', '| 4 | Xem | chuyện xảy ra ở nơi đó |', '| 6 | Đọc | nối sang trạm |',
 '| 7 | Làm | **trạm theo dữ liệu** của unit (1 trong 4–5 trạm) |', '| 8 | Đọc | "giờ làm trang sách" |', '| 9 | Làm | **My Book: tranh** (vẽ tự do, hoặc chọn hình dán của unit, hoặc cả hai) |',
 '| 10 | Làm | **My Book: câu** (chọn một câu theo mẫu câu của unit, nói vào micro, app phát lại giọng bé) |', '| 11 | Xem | cảnh hài |',
 '| 12–13 | Làm | **bài thử thách** (tuỳ chọn, có ngôi sao); màn chỉ có một bài thử thách thì trang còn lại là trang ôn cố định thứ ba |',
 '| 14 | Đọc | đưa thiệp mời, bạn cũ hẹn tối tới xem |', '| 15 | Làm | dán trang vừa làm vào sách |', '',
 '## Bảng màn', '', '| Màn | Nơi | Ôn unit | 🔁 Trang ôn cố định | 📊 Trạm theo dữ liệu | 📖 My Book | ⭐ Thử thách (tuỳ chọn) |', '|---|---|---|---|---|---|---|']
for m in MAN: o.append('| ' + ' | '.join(str(x) for x in m) + ' |')
o += ['', '## Bài thử thách: 10 kỹ năng mức S của Chương 7', '',
 'Bài thử thách là trang Làm có ngôi sao. Trang hiện ra cùng lúc ngôi sao và góc lật trang: bé chạm ngôi sao thì làm bài, lật trang thì bỏ qua. Làm xong (kể cả có chọn sai) bé được một **huy hiệu thử thách** dán ở bìa sau cuốn sách. Không bài nào chặn đường đi tiếp, và dữ liệu của bài thử thách không tính vào "bé còn yếu gì".', '',
 '| Kỹ năng | Màn | Trang (theo kế hoạch) | Bé làm gì |', '|---|---|---|---|',
 '| L2.W.FEEL.06 thấy bạn buồn thì giúp | 1 | 12 | Một bạn làm rơi bóng bay và khóc. Bé chọn việc nên làm: ôm bạn, chia cho bạn (cả hai đều đúng); bỏ đi là chưa đúng. |',
 '| L2.E.PH.12 ghép âm | 2 | 12 | Polly nói kiểu rô-bốt "c… a… t". Bé chọn hình: cat, dog hay pig. Ba lượt: cat, dog, pig (chỉ dùng 12 chữ đã học). |',
 '| L2.W.FOOD.06 món từ cây hay từ con vật | 3 | 12 | Bé kéo táo, cà rốt về phía cái cây; trứng, sữa về phía con gà và con bò. |',
 '| L2.M.SORT.07 hai nhóm, nhóm nào nhiều hơn | 3 | 13 | Bé xếp trái cây đỏ và trái cây vàng vào hai rổ, rồi chọn rổ nhiều hơn. |',
 '| L2.W.ANIM.06 lông mao, lông vũ, vảy | 4 | 12 | "Which animal has feathers?" Ba lượt: feathers, scales, fur. |',
 '| L2.W.PLANT.06 thời tiết, mưa giúp cây | 5 | 12 | Bốn thẻ thời tiết. Bé nghe tiếng gió, tiếng mưa rồi chọn thẻ; rồi chọn thời tiết cho cây uống nước. |',
 '| L2.M.SORT.08 mẫu ABC | 5 | 13 | Dây đèn lồng đỏ, vàng, hồng lặp lại; bé chọn chiếc tiếp theo (hai lượt). |',
 '| L2.M.NUM.17 đếm 11–20 đồ vật | 6 | 12 | Chồi đếm miệng tới 14 cùng bé; bé chạm và đếm 14 chiếc ghế của nhà hát (NUM.15 đi kèm). |',
 '| L2.M.ADD.07 kể chuyện số | 6 | 13 | Ba bạn lên xe, thêm hai bạn nữa. Bé nói vào micro: "Three and two make five." |',
 '| L2.E.LS.10 trình bày "My Book" | 8 | 5 | Chế độ "Show my family": bé cầm iPad, lật từng trang, app phát lại câu bé đã nói. |', '',
 '## 26 trạm ôn theo dữ liệu', '',
 'Mỗi trạm là một trang Làm, gắn với một nhóm kỹ năng. App chọn trạm theo số lần bé chọn sai ở các kỹ năng của trạm đó.', '',
 '- **App thật (sau khi gộp):** hàm `u7yearData()` trong `u7-thu/src/u7-sach.js` đọc mọi lượt làm của bé ở Unit 1–6 (mỗi lượt có mã kỹ năng `s` và `ok`), đếm số lần sai theo mã kỹ năng, rồi xếp hạng 26 trạm. Trong app chính các lượt này nằm cùng một chỗ lưu (`S.attempts` của Unit 1, `S.u2.att` … `S.u6.att`), hàm đã đọc đúng các tên đó.',
 '- **Bản thử:** mỗi bản thử lưu riêng. Hàm trên đọc thêm (chỉ đọc) chỗ lưu của trang chính Unit 1 và của các bản thử `u2-thu` … `u6-thu` trên cùng máy, nếu có. Không có gì thì dùng bộ mặc định.',
 '- **Giả lập:** thêm `?yeu=dem,van,truoc-sau` vào địa chỉ: các khoá liệt kê được coi là bé yếu nhất, theo đúng thứ tự. `?tram=all` mở mọi trạm.',
 '- **Bộ mặc định** khi không có dữ liệu: Màn 7 lấy `dem`, `van`, `truoc-sau`; Màn 8 lấy `nhieu-hon`; mỗi màn 1–6 lấy trạm đầu tiên của unit đó.', '',
 '| Khoá | Unit | Trạm | Kỹ năng |', '|---|---|---|---|']
by = collections.defaultdict(list)
for s in SK:
    for tok in s['on'].split():
        if tok.startswith('T:'): by[tok[2:].rstrip('*')].append(s['id'].replace('L2.', ''))
for k, u, n in TRAM: o.append(f"| `{k}` | {u} | {n} | {', '.join(by[k])} |")
def where(tok):
    star = tok.endswith('*'); t = tok.rstrip('*')
    if t.startswith('T:'): r = f'trạm `{t[2:]}`'
    elif t.startswith('S:M'): r = f'Màn {t[3:]} ⭐'
    elif t[0] == 'B' and t[1:].isdigit(): r = f'My Book trang {t[1:]} (Màn {t[1:]})'
    elif t[0] == 'M' and t[1:].isdigit(): r = f'Màn {t[1:]}'
    elif t == 'FM': r = 'chỉ trong Fun Mix'
    elif t == 'NG': r = 'ngoài app'
    else: return None
    return r + (' (trong lúc chơi)' if star else '')
o += ['', '## Bảng đối chiếu: 115 kỹ năng → dạy ở unit nào → Unit 7 ôn ở đâu', '',
 'B = nối từ Mầm · C = chính · S = thử thách. "Trong lúc chơi": bé dùng kỹ năng đó khi làm việc khác, không có lượt hỏi riêng. "Trạm": chỉ gặp khi dữ liệu của bé chọn trạm đó (hoặc `?tram=all`).', '']
cur = None
for s in SK:
    a, st = s['id'].split('.')[1], s['id'].split('.')[2]
    if (a, st) != cur:
        cur = (a, st); o += ['', f'### {AREA[a]} · {STRAND[st]}', '', '| Mã | Loại | Dạy ở | Kỹ năng | Unit 7 ôn ở |', '|---|---|---|---|---|']
    toks = s['on'].split(); parts = []; extra = ''
    i = 0
    while i < len(toks):
        w = where(toks[i])
        if w: parts.append(w); i += 1
        else: extra = ' ' + ' '.join(toks[i:]); break
    o.append(f"| {s['id']} | {s['type']} | Unit {s['ch']} | {s['vi']} | {' · '.join(parts)}{extra} |")
cnt = collections.Counter(s['type'] for s in SK)
page = sum(1 for s in SK if any(t[0] in 'MB' and not t.endswith('*') and t[1:2].isdigit() for t in s['on'].split()))
tram = sum(1 for s in SK if s['type'] != 'S' and not any(t[0] in 'MB' and not t.endswith('*') and t[1:2].isdigit() for t in s['on'].split()) and any(t.startswith('T:') for t in s['on'].split()))
o += ['', '## Đếm lại', '',
 f"- {len(SK)} kỹ năng: {cnt['B']} Mầm, {cnt['C']} chính, {cnt['S']} thử thách.",
 f"- Có trang cố định hoặc trang My Book (bé nào cũng gặp): {page} kỹ năng.",
 f"- Chỉ có ở trạm theo dữ liệu (gặp khi bé cần): {tram} kỹ năng.",
 '- Không có lượt hỏi riêng: vỗ tay theo tiếng (PH.03, luật đã chốt: chỉ ôn trong Fun Mix); các kỹ năng "trong lúc chơi" ghi ở bảng trên.',
 '', '## Kiểm luật', '',
 '- **Điều mới của chương** chỉ là 10 kỹ năng thử thách và việc làm sách. Mỗi màn nhiều nhất 2 bài thử thách, đặt sau các trang ôn và sau trang My Book của màn, để bé nào bỏ qua cũng đã xong phần chính.',
 '- **Bài thử thách đứng sau nền của nó trong cùng màn.** FEEL.06 sau trang cảm xúc; PH.12 sau trạm vần hoặc âm đầu; FOOD.06 và SORT.07 sau trang xếp món; ANIM.06 sau "It has"; PLANT.06 sau "cây cần gì"; SORT.08 dùng lại đèn lồng của mẫu AB; NUM.17 có đếm miệng 11–20 ngay trước; ADD.07 sau trang gộp.',
 '- **Đếm đi từng bậc trong chương:** 6 trang (Màn 0) → 7 thiệp (Màn 0) → 6–10 (Màn 2, 3) → đếm ra 9 (Màn 4) → 14 ghế (Màn 6, thử thách) → đếm lùi từ 5 lúc mở màn (Màn 8).',
 '- **Ôn: chỉ hỏi.** Không trang ôn nào giảng lại, không câu nào có chữ "Remember". Sai hai lần thì bàn tay chỉ đáp án, như các unit trước.',
 '- **Thứ tự cần có của My Book:** bìa (Màn 0) → trang 1–6 theo đúng thứ tự unit (Màn 1–6) → trang cuối (Màn 7) → trình bày (Màn 8). Bé chơi nhảy màn thì trang nào chưa làm sẽ hiện là trang trống trong buổi trình bày, không lỗi.',
 '', '## Ghi chú', '',
 '- Mẫu câu của My Book lấy đúng mẫu câu của từng chương trong giáo trình: "I feel ___." · "I see with my ___." · "I like ___." · "It lives in the ___." · "A plant needs ___." · "I go to school by ___."',
 '- Từ vựng Unit 5, 6 dùng trong Unit 7 chỉ lấy trong danh sách từ của giáo trình (seed, soil, root, stem, leaf, flower, tree, pot, water, sun; car, bus, bike, motorbike, truck, train, plane, boat, helicopter, wheels, wings).',
 '- Giọng máy đọc tên chữ chứ không đọc âm rời (việc còn mở từ Unit 4). Bài ghép âm ở Màn 2 vì vậy cần giọng thật mới đúng nghĩa; với giọng máy, Polly đọc chậm từng chữ.']
out = os.path.join(ROOT, 'docs', 'u7', 'bang-on-ca-nam.md'); open(out, 'w', encoding='utf-8').write('\n'.join(o) + '\n')
print('docs/u7/bang-on-ca-nam.md:', len(SK), 'kỹ năng,', len(TRAM), 'trạm · có trang riêng', page, '· chỉ ở trạm', tram)
