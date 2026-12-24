#!/usr/bin/env python3
"""115 kỹ năng lớp Chồi (giao-trinh/curriculum_handoff_for_app_chat.md, mục 5) và chỗ Unit 7 ôn từng kỹ năng theo KẾ HOẠCH.
Dùng bởi tools/u7/bang_on.py (viết docs/u7/bang-on-ca-nam.md) và tools/u7/xuat.py (đối chiếu kế hoạch với các trang thật của bản thử).
Mỗi dòng: mã | loại (B Mầm · C chính · S thử thách) | chương dạy | tên ngắn | ôn ở đâu trong Unit 7.
Cột cuối: M3 = trang cố định của Màn 3 · T:dem = trạm theo dữ liệu có khoá `dem` · S:M6 = trang thử thách (tuỳ chọn) ở Màn 6 ·
B3 = trang "My Book" của Unit 3 · * = ôn trong lúc chơi, không có trang riêng · FM = chỉ ôn trong Fun Mix (luật đã chốt) · NG = làm ngoài app."""
ROWS = """
L2.M.NUM.01|B|1|đếm miệng 1–5|M0*
L2.M.NUM.02|B|1|đếm 1–5 đồ vật|M0*
L2.M.NUM.03|B|1|mặt số 1–5|M0
L2.M.NUM.04|C|1|đếm miệng đến 10|T:dem* M8*
L2.M.NUM.05|C|1|nhìn nhanh 1–3|T:nhin-nhanh
L2.M.NUM.06|C|2|đếm 6–10 đồ vật|T:dem M0
L2.M.NUM.07|C|3|mặt số 1–10|M3 M0
L2.M.NUM.08|C|3|khớp số với nhóm|M3
L2.M.NUM.09|C|3|số liền trước, liền sau|T:truoc-sau
L2.M.NUM.10|C|4|đếm ra theo yêu cầu|M4
L2.M.NUM.11|C|4|đếm lùi từ 5, từ 10|T:dem-lui M8
L2.M.NUM.12|C|4|xếp số theo thứ tự|M0
L2.M.NUM.13|C|5|số nào nhiều hơn, ít hơn|M5
L2.M.NUM.14|C|5|thiếu số nào|T:thieu-so M0
L2.M.NUM.16|C|6|tô số 1–10|M6
L2.M.NUM.15|S|6|đếm miệng 11–20|S:M6*
L2.M.NUM.17|S|7|đếm 11–20 đồ vật|S:M6
L2.M.POS.01|B|1|in / on / under|M1
L2.M.POS.02|C|1|sáng, chiều, tối|M7
L2.M.POS.03|C|2|bên cạnh, phía sau, phía trước, ở giữa|M8
L2.M.POS.04|C|3|nói thứ gì ở đâu|M1* M8*
L2.M.POS.05|C|4|first, then, last|M5 M7
L2.M.POS.06|C|6|xếp thứ tự một chuyến đi|M6
L2.M.SHAPE.01|B|1|tròn, vuông, tam giác|T:hinh
L2.M.SHAPE.02|C|1|chữ nhật (khác hình vuông)|T:hinh
L2.M.SHAPE.03|C|2|cạnh và góc|T:hinh
L2.M.SHAPE.04|C|3|hình quanh ta|M6
L2.M.SHAPE.05|C|4|ball, box, can|M7
L2.M.SHAPE.06|C|5|ghép tranh từ các hình|T:ghep-hinh
L2.M.SHAPE.07|C|6|xếp khối: chồng được, lăn được|M7
L2.M.SORT.01|B|1|phân loại theo màu|M1
L2.M.SORT.02|C|1|phân loại theo cỡ, theo hình|M1*
L2.M.SORT.03|C|1|nói luật phân loại ("They are all red.")|M1
L2.M.SORT.04|C|2|so cỡ: to/nhỏ, dài/ngắn, nặng/nhẹ|M2
L2.M.SORT.05|C|3|nhiều hơn, ít hơn, bằng nhau|T:nhieu-hon
L2.M.SORT.06|C|5|mẫu AB|T:mau-ab
L2.M.SORT.07|S|7|xếp hai nhóm, nhóm nào nhiều hơn|S:M3
L2.M.SORT.08|S|7|mẫu ABC|S:M5
L2.M.ADD.01|B|2|thêm một|M2
L2.M.ADD.02|C|3|bớt một|T:bot-mot
L2.M.ADD.03|C|4|gộp hai nhóm đến 5|T:gop-5
L2.M.ADD.04|C|5|tách một nhóm đến 5|T:tach-5
L2.M.ADD.05|C|6|gộp hai nhóm đến 10|T:gop-10
L2.M.ADD.06|C|6|tìm phần bị giấu|T:phan-thieu
L2.M.ADD.07|S|7|kể chuyện số "3 and 2 make 5"|S:M6
L2.M.GRP.01|C|2|chia đều cho hai bạn|M8
L2.M.GRP.02|C|4|nhóm bằng nhau|M4
L2.M.GRP.03|C|5|phần và toàn thể|T:tach-5
L2.M.GRP.04|C|6|hai phần bằng nhau hay không|M8
L2.W.FEEL.01|B|1|vui, buồn, giận|T:cam-xuc B1
L2.W.FEEL.02|C|1|sợ, mệt, hào hứng, ngạc nhiên, tự hào|T:cam-xuc B1 M8
L2.W.FEEL.03|C|1|thể hiện và nhận ra cảm xúc|T:cam-xuc
L2.W.FEEL.04|C|1|"I feel ___ when ___."|M1
L2.W.FEEL.05|C|1|làm gì khi cảm xúc quá lớn|M7
L2.W.FEEL.06|S|7|thấy bạn buồn thì giúp|S:M1
L2.W.BODY.01|B|2|bộ phận cơ thể chính|M2*
L2.W.BODY.02|C|2|thêm bộ phận cơ thể|M2
L2.W.BODY.03|C|2|năm giác quan và bộ phận|T:giac-quan B2
L2.W.BODY.04|C|2|việc nào, giác quan nào|T:giac-quan
L2.W.BODY.05|C|2|từ tả: loud/quiet, rough/smooth, hot/cold|M2
L2.W.FOOD.01|B|3|tên món ăn, thức uống|M3 B3
L2.W.FOOD.02|C|3|xếp món theo nhóm|M3
L2.W.FOOD.03|C|3|vị: sweet, sour, salty, crunchy, soft, juicy|M3
L2.W.FOOD.04|C|3|"I like ___." "I don't like ___."|B3
L2.W.FOOD.05|C|3|"Can I have ___, please?"|M3
L2.W.FOOD.06|S|7|món từ cây hay từ con vật|S:M3
L2.W.ANIM.01|B|4|tên con vật quen|M4 B4
L2.W.ANIM.02|C|4|nhiều con vật hơn, tiếng kêu|M4
L2.W.ANIM.03|C|4|con vật và nơi sống|T:noi-song B4
L2.W.ANIM.04|C|4|"It has ___. It can ___."|M4
L2.W.ANIM.05|C|4|ăn gì, đi thế nào|M4*
L2.W.ANIM.06|S|7|lông mao, lông vũ, vảy|S:M4
L2.W.PLANT.01|B|5|bộ phận của cây|M5
L2.W.PLANT.02|C|5|cây cần nước, nắng, đất|T:cay-can B5
L2.W.PLANT.03|C|5|thiếu nước, thiếu nắng thì sao|T:cay-can
L2.W.PLANT.04|C|5|trồng một hạt, ghi lại thay đổi|M5* NG
L2.W.PLANT.05|C|5|hạt, mầm, cây|M5
L2.W.PLANT.06|S|7|thời tiết; mưa giúp cây|S:M5
L2.W.TRANS.01|B|6|tên xe quen|M6 B6
L2.W.TRANS.02|C|6|thêm xe: train, plane, boat, helicopter, truck|M6
L2.W.TRANS.03|C|6|đi nhanh/chậm; trên đường, dưới nước, trên trời|T:xe
L2.W.TRANS.04|C|6|bánh xe, cánh, động cơ|M6
L2.W.TRANS.05|C|6|"I go to ___ by ___."|B6
L2.E.LS.01|B|1|làm theo lệnh một bước|M0* (mọi trang Làm)
L2.E.LS.02|C|1|trả lời What / Who / Where|M1 (mọi trang hỏi)
L2.E.LS.03|C|1|nói cả câu theo mẫu|B1 B2 B3 B4 B5 B6
L2.E.LS.04|C|2|lệnh hai bước|M2
L2.E.LS.05|C|3|đặt câu hỏi đơn giản|M3
L2.E.LS.06|C|4|lượt lời|M7 (mọi trang micro)
L2.E.LS.07|C|5|tả một bức tranh bằng 2 câu|M7
L2.E.LS.09|C|6|trả lời "why" bằng "because"|M8
L2.E.LS.08|C|6|kể lại chuyện theo tranh|M7
L2.E.LS.10|S|7|trình bày "My Book" cho cả nhà|S:M8
L2.E.PH.01|B|1|cầm sách đúng: bìa, lật trang, trái sang phải|M0
L2.E.PH.02|C|1|phân biệt âm thanh quen|T:am-thanh
L2.E.PH.03|C|1|vỗ tay theo tiếng|FM
L2.E.PH.05|C|2|vần (cat / hat)|T:van
L2.E.PH.04|C|2|nhận ra tên mình|M0
L2.E.PH.06|C|2|âm đầu của một từ|T:am-dau
L2.E.PH.07|C|3|âm của s, a, t, p|T:chu-satp
L2.E.PH.08|C|4|âm của d, g, c, m|T:chu-dgcm
L2.E.PH.09|C|4|hình và chữ đầu|T:chu-dgcm T:chu-12
L2.E.PH.10|C|5|âm của i, n, o, k|T:chu-inok
L2.E.PH.11|C|6|12 chữ lẫn lộn|T:chu-12
L2.E.PH.12|S|7|ghép âm /c/ /a/ /t/ = cat|S:M2
L2.E.WR.01|B|1|cầm bút, vẽ nét có chủ ý|B1* (mọi trang vẽ)
L2.E.WR.02|C|1|nét thẳng|M0*
L2.E.WR.03|C|2|vòng tròn, nét cong, zíc zắc|B2*
L2.E.WR.06|C|3|viết s, a, t, p|T:chu-satp
L2.E.WR.05|C|3|tô chữ đầu của tên|M0
L2.E.WR.04|C|3|vẽ rồi kể về tranh|B1 B2 B3 B4 B5 B6
L2.E.WR.08|C|4|viết d, g, c, m|T:chu-dgcm*
L2.E.WR.10|C|5|viết i, n, o, k|T:chu-inok
L2.E.WR.07|C|5|tô hoặc viết tên mình|M0* NG
L2.E.WR.09|C|6|ghi chữ đầu cho bức vẽ|T:chu-12
"""
SK = [dict(zip(('id', 'type', 'ch', 'vi', 'on'), r.split('|'))) for r in ROWS.strip().split('\n')]
assert len(SK) == 115, len(SK)
STRAND = {'NUM': 'Số', 'POS': 'Vị trí và thời gian', 'SHAPE': 'Hình', 'SORT': 'Phân loại và so sánh', 'ADD': 'Thêm và bớt', 'GRP': 'Nhóm và phần',
          'FEEL': 'Cảm xúc', 'BODY': 'Cơ thể và giác quan', 'FOOD': 'Đồ ăn, thức uống', 'ANIM': 'Con vật', 'PLANT': 'Cây', 'TRANS': 'Xe cộ',
          'LS': 'Nghe và nói', 'PH': 'Âm và chữ', 'WR': 'Tập viết'}
AREA = {'M': 'Toán', 'W': 'Thế giới quanh em', 'E': 'Tiếng Anh'}
# các trạm ôn theo dữ liệu: khoá (dùng cho ?yeu=…), unit, tên
TRAM = [('cam-xuc', 1, 'nhìn mặt, gọi tên cảm xúc'), ('nhin-nhanh', 1, 'nhìn nhanh 1–3'), ('hinh', 1, 'tròn, vuông, tam giác, chữ nhật; cạnh và góc'), ('am-thanh', 1, 'nghe tiếng, đoán là gì'),
        ('dem', 2, 'đếm 6–10 đồ vật'), ('giac-quan', 2, 'việc nào, giác quan nào'), ('van', 2, 'vần'), ('am-dau', 2, 'âm đầu'),
        ('truoc-sau', 3, 'số liền trước, liền sau'), ('nhieu-hon', 3, 'nhiều hơn, ít hơn, bằng nhau'), ('bot-mot', 3, 'bớt một'), ('chu-satp', 3, 'chữ s, a, t, p'),
        ('noi-song', 4, 'con vật và nơi sống'), ('dem-lui', 4, 'đếm lùi'), ('gop-5', 4, 'gộp đến 5'), ('chu-dgcm', 4, 'chữ d, g, c, m'),
        ('cay-can', 5, 'cây cần gì'), ('thieu-so', 5, 'thiếu số nào'), ('mau-ab', 5, 'mẫu AB'), ('tach-5', 5, 'tách 5, phần và toàn thể'), ('chu-inok', 5, 'chữ i, n, o, k'), ('ghep-hinh', 5, 'ghép tranh từ các hình'),
        ('xe', 6, 'xe đi ở đâu'), ('gop-10', 6, 'gộp đến 10'), ('phan-thieu', 6, 'phần bị giấu'), ('chu-12', 6, '12 chữ lẫn lộn, ghi chữ đầu cho tranh')]
