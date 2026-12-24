#!/usr/bin/env python3
"""Dựng trang duyệt u3-thu/duyet.html (cùng kiểu với trang duyệt Unit 2; kiểu chữ và màu đọc từ u2-thu/duyet.html, không sửa file đó).
Số liệu kiểm thử nằm ở tools/u3/ket-qua.json; độ dài video đọc bằng ffprobe.
    python3 tools/u3/trang_duyet.py"""
import json, os, re, subprocess, html
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); U3 = os.path.join(ROOT, 'u3-thu')
KQ = json.load(open(os.path.join(ROOT, 'tools', 'u3', 'ket-qua.json'), encoding='utf-8'))
style = re.search(r'<style>.*?</style>', open(os.path.join(ROOT, 'u2-thu', 'duyet.html'), encoding='utf-8').read(), re.S).group(0)
style = style.replace('</style>', '  .xo td:first-child{font-weight:900;white-space:nowrap}\n  .xo td{font-size:14.5px}\n  .moi{color:#B5462F;font-weight:800}\n</style>')
def dur(f):
    p = os.path.join(U3, 'video', f)
    if not os.path.exists(p): return 'chưa quay'
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout or 0)
    return f'{int(d // 60)} phút {int(d % 60):02d} giây, {os.path.getsize(p) / 1e6:.1f} MB'
e = html.escape
MAN = [  # màn, nơi, ⭐, ➕, 🟡, 🔁 (gọn), thẻ
 (0, 'Sân chơi buổi sáng', '“What is this?”', '–', 'apple, banana, orange, grapes', 'đếm 10 · nếm bằng lưỡi · mặt số 1–5 · vui/buồn', 'chuối'),
 (1, 'Sạp trái cây cô Ba', 'mặt số 6, 7', 'chữ s', '–', '“What is this?” · tên trái cây · đếm 6–7 · âm đầu · nét cong', 'nho'),
 (2, 'Trong chợ (dì Sáu)', 'xếp nhóm: trái cây, rau củ, đồ uống', 'nói vật ở đâu', 'carrot, milk, water, juice', 'mặt số 6–7, lên 8 · chữ s · vị trí · “They are all ___”', 'cà rốt'),
 (3, 'Xe trái cây bác Tư', 'vị: sweet, sour, salty', 'chữ a', '–', 'xếp nhóm · vật ở đâu · mặt số 8 · chữ s · ngửi, nếm · nét tròn', 'xoài ngọt'),
 (4, 'Xe bánh mì cô Năm', 'nhiều hơn, ít hơn, bằng nhau', '–', 'bread, egg', 'vị · chữ a · lên mặt số 9 · chia đều · nhìn nhanh · “I feel happy”', 'bánh mì'),
 (5, 'Ghế đá công viên', 'crunchy, soft, juicy', 'bớt một', '–', 'ít hơn/nhiều hơn · bread, egg · mặt số 9, lên 10 · thêm một · to/khẽ', 'dưa hấu'),
 (6, 'Quán phở', '“I like / I don’t like”', 'chữ t', 'rice, fish, chicken', 'kết cấu · bớt một · vị · mặt số 10 · “I feel hungry” · đường thẳng', 'cá'),
 (7, 'Siêu thị', 'ghép mặt số với nhóm, 1–10', 'hình quanh ta', '–', '“I like” · chữ t lẫn s, a · rice, fish, chicken · cạnh của hình · vuông/chữ nhật', 'sữa'),
 (8, 'Bếp nhà Na (mẹ Na)', '“Can I have ___, please?”', 'chữ p', 'cake', 'ghép số–nhóm · bớt một · hình · “What is this?” · lệnh 2 bước · nóng/lạnh', 'bánh kem'),
 (9, 'Sân chơi buổi chiều', 'số liền trước, liền sau', 'vẽ rồi kể', '–', '“Can I have” · chữ p lẫn s, a, t · bằng nhau/ít hơn · xếp nhóm · vật ở đâu · vần · “I feel proud”', 'tranh bé vẽ'),
 (10, 'Tiệc tối ở Sân chơi', 'màn ôn', '–', '–', '4 trạm luôn có (liền trước/sau · vẽ rồi kể · “Can I have” · s a t p) + 2 trạm theo dữ liệu bé · vè Pat-a-cake · “I feel proud”', 'thực đơn đủ 10 thẻ'),
]
QD = KQ['quyet_dinh']
rows = ''.join(f'<tr><td><a href="index.html?man={m}">Màn {m}</a></td><td>{e(noi)}</td><td class="moi">{e(a)}</td><td>{e(b)}</td><td>{e(c)}</td><td>{e(d)}</td><td>{e(the)}</td></tr>' for m, noi, a, b, c, d, the in MAN)
T = KQ['kiem']
page = f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Trang duyệt · Unit 3 · Phiếu #7</title>
{style}
</head>
<body>
<header><div class="in">
 <small>Chồi Ơi · Unit 3 (Chương 3 · Food &amp; Drink) · Phiếu việc #7 · {e(KQ['ngay'])}</small>
 <h1>Bảng học, ba hướng truyện, một hướng chơi được, ba video</h1>
 <p>Tớ chọn Hướng A “Thực đơn của Pip” và dựng trọn 11 màn. Pip đói, cả đội dắt Pip đi một vòng quanh khu phố tìm món Pip thích, tối về mở tiệc. Chờ cậu duyệt: hướng truyện, bảng học và {len(QD)} chỗ tớ tự chọn ở mục 5.</p>
</div></header>
<main>
 <div class="play">
  <a class="btn" href="index.html">▶ Chơi thử Hướng A</a>
  <a class="btn sec" href="index.html?lang=vi">Chơi bằng tiếng Việt</a>
  <a class="btn sec" href="../u2-thu/">Bản thử Unit 2 (không đổi)</a>
  <a class="btn sec" href="../">Trang chính Unit 1 (không đổi)</a>
 </div>
 <p class="note">Bản thử mở sẵn mọi màn, lưu tiến độ riêng, không gửi gì lên Google Sheet. Mở trên iPad nằm ngang. Giọng là giọng có sẵn của máy (Web Speech), tiếng Anh và tiếng Việt, mỗi bạn một cao độ; chữ sáng theo giọng. Câu cho giọng thật đã xuất ra <code>voice/pending-unit3.json</code> ({KQ['so_cau']} câu).</p>

 <h2><span>1</span>Bảng màn xoắn ốc (bản gọn)</h2>
 <p>Mọi kỹ năng mới đều thuộc Chương 3 (17 kỹ năng). Điều mới nào cũng được ôn ngay màn sau. Ôn Unit 1 và Unit 2 đặt trước bài cần nó. Bản đầy đủ và bảng đối chiếu kỹ năng: <a href="https://github.com/minhtranlab/choioi/blob/main/docs/u3/bang-man-xoan-oc.md">docs/u3/bang-man-xoan-oc.md</a>.</p>
 <div class="tbl xo"><table>
  <thead><tr><th>Màn</th><th>Nơi</th><th>⭐ Mới chính</th><th>➕ Mới phụ</th><th>🟡 Mầm</th><th>🔁 Ôn</th><th>Thẻ của Pip</th></tr></thead>
  <tbody>{rows}</tbody>
 </table></div>
 <p class="note">Mặt số đi từng bậc: 6–7 (Màn 1), 8 (Màn 2), 9 (Màn 4), 10 (Màn 5). Bốn chữ s, a, t, p: mỗi chữ nghe âm đầu qua từ quen (sun, apple, table, Pip) rồi mới tô nét. Từ Màn 1, bé ký mỗi thẻ bằng chữ đầu của tên mình.</p>

 <h2><span>2</span>Ba video</h2>
 <div class="vids">
  <div class="vid wide"><h3>Video A · Hướng A chạy thật ({dur('video-a.mp4')})</h3>
   <p>Quay bản thử trong WebKit giả iPad nằm ngang, tốc độ thật, máy tự chơi như một bé. Mỗi màn: tên màn, hai ba trang tiêu biểu, thẻ món ăn. Ở Màn 4 máy cố ý chọn sai để cậu thấy app xử lý thế nào. Tiếng trong video là giọng máy Kokoro ghép sau, vì trình duyệt quay không thu được loa; trên iPad thật, app đọc bằng giọng của máy.</p>
   <video controls playsinline preload="metadata" src="video/video-a.mp4"></video></div>
  <div class="vid"><h3>Video B · Quán Sân Chơi ({dur('video-b.mp4')})</h3>
   <p>Truyện tranh động kể trọn chương bằng hình phác, lời kể tiếng Việt, có 3 trang Làm chơi thật (đếm chuối cho Voi, bảy bớt một, ghế liền sau số 6).</p>
   <video controls playsinline preload="metadata" src="video/video-b.mp4"></video></div>
  <div class="vid"><h3>Video C · Chuyến ghe chợ nổi ({dur('video-c.mp4')})</h3>
   <p>Truyện tranh động kể trọn chương bằng hình phác, lời kể tiếng Việt, có 3 trang Làm chơi thật (tìm ghe số 7, bánh mì nhiều hơn các bạn, chén liền sau số 6).</p>
   <video controls playsinline preload="metadata" src="video/video-c.mp4"></video></div>
 </div>

 <h2><span>3</span>So sánh ba hướng</h2>
 <p>Phần học của 11 màn giống nhau ở cả ba hướng. Chỉ truyện khác. Hướng A nối tiếp chuyện Pip của Unit 2.</p>
 <div class="tbl pick"><table>
  <thead><tr><th></th><th>A · Thực đơn của Pip</th><th>B · Quán Sân Chơi</th><th>C · Chuyến ghe chợ nổi</th></tr></thead>
  <tbody>
   <tr><th>Một câu</th><td>Pip đói. Cả đội dắt Pip đi quanh khu phố tìm món Pip thích, rồi mở tiệc picnic.</td><td>Tám con thú tới ăn tối. Cả đội dựng quán, nấu mười món cho mười vị khách kén ăn.</td><td>Chèo ghe qua chợ nổi, gom mười món cho mâm cỗ mừng thọ bà ngoại của Na.</td></tr>
   <tr><th>Mục tiêu lớn</th><td>Pip thích ăn gì?</td><td>Kịp mở quán tối nay.</td><td>Tới nhà bà trước bữa cơm.</td></tr>
   <tr><th>Thứ thu thập</th><td>Thẻ món ăn trong “Thực đơn của Pip”</td><td>Đĩa món ăn úp chuông bạc</td><td>Món trong khoang ghe</td></tr>
   <tr><th>Đường đi giữa các màn</th><td>Một vòng liền quanh khu phố trong một ngày</td><td>Mười góc của một cái sân, không góc nào dẫn tới góc nào</td><td>Một chuyến đi liền dọc con kênh</td></tr>
   <tr><th>Hấp dẫn</th><td class="n">5</td><td class="n">4</td><td class="n">4</td></tr>
   <tr><th>Khớp giáo trình</th><td class="n">5</td><td class="n">4</td><td class="n">4</td></tr>
   <tr><th>Dễ làm</th><td class="n">4</td><td class="n">5</td><td class="n">2</td></tr>
   <tr><th>Dùng lại cho Unit 4, 5</th><td class="n">5</td><td class="n">4</td><td class="n">3</td></tr>
   <tr><th>Tổng (trên 20)</th><td class="n"><b>19</b></td><td class="n"><b>17</b></td><td class="n"><b>13</b></td></tr>
   <tr><th>Dùng lại thế nào</th><td>Unit 4: miếng bánh Pip để dành mở ra chuyện tìm gia đình cho Pip. Unit 5: hạt quả Pip ăn thành vườn của Pip.</td><td>Unit 4: đưa từng vị khách về nhà. Không nối được chuyện Pip.</td><td>Hợp Unit 5 và 6. Không nối được chuyện Pip.</td></tr>
  </tbody>
 </table></div>
 <p class="note">Chi tiết từng hướng: <a href="https://github.com/minhtranlab/choioi/tree/main/docs/u3/ba-huong">docs/u3/ba-huong/</a>. Truyện Hướng A chia từng trang: <a href="https://github.com/minhtranlab/choioi/tree/main/docs/u3/huong-a-trang">docs/u3/huong-a-trang/</a>.</p>

 <h2><span>4</span>Tự duyệt và kiểm thử</h2>
 <div class="tbl"><table>
  <thead><tr><th>Việc</th><th>Kết quả</th></tr></thead>
  <tbody>
   <tr><td>Máy tự chơi 11 màn (thẳng, cố ý sai, tiếng Việt, WebKit, giảm chuyển động)</td><td>{e(T['tu_choi'])}</td></tr>
   <tr><td>Luật 2 câu trước mỗi lần bé làm</td><td>{e(T['hai_cau'])}</td></tr>
   <tr><td>Giọng máy, bé tên Na, tiếng Anh và tiếng Việt</td><td>{e(T['giong'])}</td></tr>
   <tr><td>Bé chạm liên tục</td><td>{e(T['cham'])}</td></tr>
   <tr><td>Vùng chạm trên iPad 10 và iPad mini</td><td>{e(T['vung'])}</td></tr>
   <tr><td>Chụp và nhìn từng trang</td><td>{e(T['anh'])}</td></tr>
   <tr><td>Trang chính Unit 1 và mọi thứ của Unit 2</td><td>{e(T['nguyen'])}</td></tr>
   <tr><td>Điểm tự duyệt vòng cuối (thang 1–5)</td><td>{e(T['diem'])}</td></tr>
  </tbody>
 </table></div>
 <p class="note">Các vòng chấm và từng chỗ đã sửa: <a href="https://github.com/minhtranlab/choioi/blob/main/docs/u3/tu-duyet.md">docs/u3/tu-duyet.md</a>. Chưa có bé thật nào chơi; chưa thử trên iPad thật (giọng của máy, micro, cảm giác kéo thả và tô chữ bằng ngón tay).</p>

 <h2><span>5</span>Những chỗ tớ tự chọn, chờ cậu duyệt</h2>
 <div class="box"><ol class="qd">{''.join(f'<li>{e(q)}</li>' for q in QD)}</ol></div>

 <h2><span>6</span>Mở thẳng từng màn</h2>
 <p class="lv">{' · '.join(f'<a href="index.html?man={m}">Màn {m} {e(noi)}</a>' for m, noi, *_ in MAN)}</p>
 <p class="note">Thêm <code>&amp;lang=vi</code> để nghe tiếng Việt, <code>&amp;ten=Tên</code> để đổi tên bé, <code>&amp;tram=all</code> ở Màn 10 để mở đủ 9 trạm theo dữ liệu.</p>
</main>
</body>
</html>
"""
open(os.path.join(U3, 'duyet.html'), 'w', encoding='utf-8').write(page); print('u3-thu/duyet.html', len(page), 'ký tự,', len(QD), 'quyết định')
