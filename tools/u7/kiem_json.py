#!/usr/bin/env python3
"""Ghi docs/u7/kiem.json (số liệu cho trang duyệt u7-thu/duyet.html). Số ở đầu file ghi tay sau khi chạy các bộ kiểm trên bản dựng cuối.
    python3 tools/u7/kiem_json.py && python3 tools/u7/duyet.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
GIONG = (1641, 0)       # (số câu hiện chữ, số câu câm)             tools/test/u7_giong_may.py
CHAM = (743, 2455, 0)     # (số câu, số cú chạm, số câu bị cắt)        tools/test/u7_be_cham.py
VUNG = (1645, 0, 0)     # (số chỗ đo, số chỗ dưới 64 px, số chỗ bị đè) tools/test/u7_vung_cham.py
VUNG_GHI = '. Lượt đo đầu có 15 chỗ chưa đạt, thuộc ba thứ: đầu gối và ngón chân của Lam nằm sát nhau (Màn 2), thân cây mảnh bị chiếc lá che bớt (Màn 5), góc của nút bút màu trên iPad mini. Đã sửa cả ba rồi đo lại các màn đó'
K = {
 'ngay': '25/12/2026',
 'video': {
  'a': '11,0 phút, 12,9 MB. Bản thử chạy thật trong WebKit giả iPad nằm ngang, tốc độ thật, máy tự chơi như một bé. Mỗi màn có tên màn, 3–4 trang và trang “trang sách mới vào sách”. Đoạn My Book: Màn 1 làm một trang (vẽ, chọn câu, nói vào micro, nghe lại), Màn 8 trình bày cả cuốn. Giọng của app do giọng máy Kokoro đọc lại theo nhật ký từng câu; máy quay không có micro nên giọng “bé” cũng là giọng máy (chỉ thay lúc quay, bản thử không đổi).',
  'b': '3,0 phút, 7,4 MB. Truyện tranh động, kể bằng tiếng Việt (giọng máy Piper): đủ 9 màn, mỗi màn một cảnh, cách My Book nằm trong hướng này, 3 trang Làm chơi thật (xếp trang 1–6, trái cây hay thức uống, xe đi ở đâu), nhận xét cuối.',
  'c': '3,0 phút, 6,8 MB. Truyện tranh động, kể bằng tiếng Việt: đủ 9 màn, mỗi màn một cảnh, cách My Book nằm trong hướng này, 3 trang Làm chơi thật (ai đang ngạc nhiên, hạt / mầm / cây, đếm lùi từ 5), nhận xét cuối.'},
 'kiem': [
  ['Tự duyệt 7 tiêu chí (cả chương)', 'truyện trôi 5 · logic 5 · giáo dục 5 · bé hiểu và chơi được 4 · hấp dẫn 4 · kết cả năm 5 · ôn đúng 5. Không màn nào còn điểm dưới 4. Lượt đầu có 10 chỗ bị 3 điểm, đã sửa hết.'],
  ['Xem ảnh mọi trang (chup.py)', 'ba lượt; lượt cuối xem đủ 245 ảnh của 9 màn + ảnh chụp lại của Màn 2 và Màn 5 sau mỗi lần sửa. Sửa 20 chỗ về hình và 1 chỗ về tiếng. Lượt cuối: 0 cặp hình đè nhau chưa khai.'],
  ['Máy tự chơi (tu_choi.py)', '72 lượt, 0 lỗi, không kẹt: chơi thẳng, cố tình chọn sai 60% (46 lượt sai), tiếng Việt, WebKit, giảm chuyển động, mở đủ 26 trạm có chọn sai (96 lượt sai), bỏ hết thử thách (mỗi kiểu đủ Màn 0–8 và Show my family), và Màn 7–8 với ?yeu=…; sau lần sửa vùng chạm chạy lại 30 lượt nữa, 0 lỗi'],
  ['Luật 2 câu (kiem_cau.py)', '479 lần bé làm (mở đủ 26 trạm), nhiều nhất 2 câu trước một lần làm, 0 chỗ quá (lượt đầu 36 chỗ, đã viết lại)'],
  ['Giọng máy (u7_giong_may.py)', f'bé tên Na, tiếng Anh và tiếng Việt: {GIONG[0]} câu hiện chữ, {GIONG[1]} câu câm; từ tiếng Anh trong câu tiếng Việt do giọng Anh đọc'],
  ['Bé chạm liên tục (u7_be_cham.py)', f'{CHAM[0]} câu, {CHAM[1]} cú chạm ngẫu nhiên, {CHAM[2]} câu của Chồi bị cắt; hai màn có sửa (2 và 5) chạy lại: 521 cú chạm, 0 câu bị cắt'],
  ['Chạm sai dồn dập (u7_cham_don_dap.py)', '6 cú chạm sai trong 1 giây: tính 1 lần, Chồi trả lời 1 câu; 4 cú sau đó hơn 1,5 giây: lần sai thứ hai, bàn tay gợi ý ở lại trên đáp án'],
  ['Vùng chạm ≥ 64×64 px (u7_vung_cham.py, WebKit giả iPad)', f'{VUNG[0]} chỗ đo trên iPad 10 và iPad mini: {VUNG[1]} chỗ dưới 64 px, {VUNG[2]} chỗ bị đè{VUNG_GHI}'],
  ['My Book (u7_my_book.py, micro giả)', '12 / 12 mục đạt: bìa; đủ 6 trang có tranh và câu; 6 trang có ghi âm; trang 7; đóng mở lại vẫn còn sách và giọng; lưu ảnh PNG; trình bày lật đủ bìa + 7 trang và phát đúng giọng bé của từng trang; không có micro vẫn chơi hết, Chồi đọc thay'],
  ['Ôn theo dữ liệu', 'không có dữ liệu: bộ mặc định; ?yeu=gop-10,chu-inok,cam-xuc,hinh: Màn 7 lấy đúng ba nhóm đầu, Màn 8 lấy nhóm thứ tư, Màn 5 và 6 đổi sang trạm bé yếu của unit đó'],
  ['Không đụng unit khác', 'trang chính Unit 1 (index.html ở gốc) không đổi một byte; các lần commit của Unit 7 chỉ có file ở u7-thu/, art/u7/, tools/u7/, docs/u7/, tools/test/u7_*, voice/pending-unit7.json; voice/tools/ không đổi'],
 ],
 'quyet_dinh': [
  '9 màn (Màn 0–8) thay vì 11: mở đầu + sáu màn “quay lại” (mỗi unit một màn) + tổng duyệt + đêm diễn. Mỗi màn 15–16 trang, Đọc 5 / Xem 2–3 / Làm 8.',
  'Chọn Hướng A “Cuốn sách trên đường về” (tự chấm 18/20; B 16, C 15).',
  'Hai luật “màn cuối là màn ôn theo dữ liệu” và “màn cuối là buổi trình bày” cùng giữ: Màn 7 có 3 trạm theo dữ liệu, Màn 8 mở bằng 1 trạm nữa rồi mới kéo màn.',
  'Mỗi màn 1–6 có thêm 1 trạm của đúng unit đó, cũng chọn theo dữ liệu. Tất cả có 26 trạm; bé chơi hết chương gặp 10 trạm.',
  'Trạm bé đã gặp trong chương chỉ quay lại ở Màn 7–8 khi bé sai nhóm đó từ 2 lần.',
  'Chưa có dữ liệu thì dùng bộ mặc định: đếm, vần, số liền trước / sau, nhiều hơn, âm đầu, đếm lùi, cảm xúc, nơi sống, cây cần gì, xe.',
  'My Book có 7 trang: 6 trang của 6 unit như phiếu yêu cầu, thêm trang 7 “My friends and me.” do các bạn tặng ở Màn 7 (bé không phải làm, không có ghi âm).',
  'Trang sách không có đúng sai: tranh là vẽ tự do cộng hình dán của unit đó; câu là một trong ba thẻ câu theo mẫu câu của unit, bé chọn rồi nói vào micro.',
  'Bìa: bé chọn màu, chọn một hình, tô chữ đầu của tên mình. Chồi không đọc tên bé.',
  'Không có micro, hoặc bé không nói: câu bé chọn vẫn vào sách, lúc trình bày Chồi đọc thay. Giọng bé chỉ nằm trên máy (IndexedDB), không gửi đi đâu.',
  'Lưu sách: một ảnh PNG (bìa, 7 trang, tờ huy hiệu) và nút In / PDF dùng hộp in của trình duyệt. Không nhúng thư viện làm PDF để app không nặng thêm.',
  '10 kỹ năng thử thách: 9 trang có nhãn “Thử thách” ở Màn 1–6, bé chạm ngôi sao mới vào, không chạm thì truyện đi tiếp; thử thách thứ 10 (trình bày trước nhóm) chính là Show my family. Làm được thì có huy hiệu ở tờ cuối sách; không tính vào tiến độ.',
  'Ghép âm thành từ (c-a-t): giọng máy không đọc được âm rời, tạm đọc “c… a… t.”. Ba câu này có ghi chú trong voice/pending-unit7.json để chat Giọng thu âm rời.',
  'Hình xe, Sổ Vé, thư lá lấy của Unit 6, hướng dương và chậu cây lấy của Unit 5 (trỏ tới, không chép): 99 hình dùng lại, 78 hình mới của Unit 7.',
  'Cái kết của cả năm: Pip nói tiếng đầu tiên (“Friends!”), mẹ Pip tới xem, cả đội hẹn gặp ở lớp Lá.',
  'Dữ liệu ôn trong bản thử: đọc thêm (chỉ đọc) chỗ lưu của trang chính và các bản thử Unit 2–6 trên cùng máy; không có thì dùng ?yeu=… hoặc bộ mặc định. Khi gộp vào trang chính chỉ phải bỏ đoạn đọc thêm (tools/u7/README.md).',
  'Video A: máy quay không có micro, nên lúc quay micro được thay bằng một “bé giả” (giọng máy trẻ con) để thấy đúng đường đi khi bé nói. Bản thử không có đoạn thay này.',
  'Video B và C làm thành mỗi màn một cảnh cho đủ 3 phút, thay vì gộp hai màn một cảnh như Unit 4.',
 ],
 'con_mo': [
  'Chưa thử trên iPad thật: giọng máy của iPad (Anh và Việt), micro và phát lại giọng bé, vẽ bằng ngón tay, kéo hình dán, vuốt lật trang.',
  'Chưa thử trên iPad thật: “Lưu thành ảnh” và “In / PDF” (hộp chia sẻ và hộp in của iOS); giọng thu của bé có còn sau nhiều tuần không (Safari có thể tự dọn dữ liệu của trang lâu không mở).',
  'Chưa thử với bé thật: trang vẽ có bốn loại nút; bé có chịu nói vào micro và có muốn cho cả nhà xem không.',
  'Ôn theo dữ liệu mới chạy với dữ liệu giả lập (?yeu=…) và dữ liệu của chính bản thử; cần chạy lại khi Unit 2–7 gộp vào trang chính.',
  'Sáu kỹ năng không có trang riêng trong Unit 7 (gặp lẫn trong trang khác, trong Fun Mix hoặc ngoài app): nói thứ gì ở đâu, phân loại theo cỡ / hình, bộ phận cơ thể chính, ghi lại cây lớn lên, vỗ tay theo tiếng, viết d g c m. Chi tiết: docs/u7/doi-chieu-thuc-te.md.',
  'Âm rời cho bài ghép âm; 765 câu của Unit 7 chờ giọng thật (voice/pending-unit7.json).',
  'Unit 5 và Unit 6 còn đang sửa: nếu hai unit đó đổi tên hình, chạy lại tools/u7/dung_lai.py và build.py.',
 ],
}
json.dump(K, open(os.path.join(ROOT, 'docs', 'u7', 'kiem.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('docs/u7/kiem.json:', len(K['kiem']), 'mục kiểm,', len(K['quyet_dinh']), 'quyết định,', len(K['con_mo']), 'việc còn mở')
