#!/usr/bin/env python3
"""Dựng trang duyệt u7-thu/duyet.html (cùng kiểu trang duyệt của Unit 2: lấy lại phần <style> của u2-thu/duyet.html, không sửa file đó;
thêm ảnh cuốn "My Book" mẫu ở u7-thu/duyet/, do tools/u7/sach_mau.py chụp).
Số liệu kiểm đọc từ docs/u7/kiem.json (ghi tay sau khi chạy các bộ kiểm). Chạy: python3 tools/u7/duyet.py"""
import os, re, json, html
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
css = re.search(r'<style>.*?</style>', open(os.path.join(ROOT, 'u2-thu', 'duyet.html'), encoding='utf-8').read(), re.S).group(0)
K = json.load(open(os.path.join(ROOT, 'docs', 'u7', 'kiem.json'), encoding='utf-8'))
LV = [(0, 'Vịnh Dương Xỉ buổi sáng', 'mở đầu', 'bìa: màu, một hình, ký chữ đầu của tên', '–', 'bìa sách, đếm và xếp trang 1–6, thiếu số mấy, tên mình'),
      (1, 'Lên xe tải', 'Unit 1 · Me and My Feelings', 'trang 1 · “I feel ___.”', 'thấy bạn buồn thì giúp', '“I feel ___ when ___.”, in / on / under, xếp theo màu + 1 trạm Unit 1'),
      (2, 'Thuyền trên sông', 'Unit 2 · My Body', 'trang 2 · “I see / hear / smell with my ___.”', 'ghép âm thành từ: c-a-t', 'bộ phận cơ thể, thêm một, to / nhỏ + 1 trạm Unit 2'),
      (3, 'Bữa trưa ở nhà ga', 'Unit 3 · Food', 'trang 3 · “I like ___.”', 'món từ cây hay từ con vật · so hai nhóm đã xếp', '“Can I have ___, please?”, số 8, trái cây / thức uống + 1 trạm Unit 3'),
      (4, 'Ga Nông Trại', 'Unit 4 · Animals', 'trang 4 · “The ___ lives on the farm / in the pond / in the ocean.”', 'con vật giúp gì cho người', 'tiếng kêu, nơi sống, “It has / It can” + 1 trạm Unit 4'),
      (5, 'Khu vườn ở sân chơi', 'Unit 5 · Plants', 'trang 5 · “A plant needs ___.”', 'thời tiết giúp cây · mẫu ABC', 'hoa, lá, thân, rễ; hạt, mầm, cây; số nào nhiều hơn + 1 trạm Unit 5'),
      (6, 'Xe buýt tới nhà hát', 'Unit 6 · Transport', 'trang 6 · “I go to school by ___.”', 'đếm 14 đồ vật · phép cộng bằng lời', 'xe và bộ phận của xe, hình của bánh xe, gộp đến 10 + 1 trạm Unit 6'),
      (7, 'Tổng duyệt ở nhà hát', 'màn ôn theo dữ liệu', 'trang 7 · trang các bạn', '–', '3 trạm theo dữ liệu của bé, xếp khối, kể lại cả ngày, tả tranh bằng hai câu'),
      (8, 'Đêm diễn', 'trình bày', 'Show my family: lật cả cuốn, nghe lại giọng mình', 'trình bày trước cả nhà (có huy hiệu)', '1 trạm theo dữ liệu, xếp chỗ ngồi, đếm lùi từ 5, “I feel proud.”, chia đều bánh, because')]
QD = K['quyet_dinh']
def e(s): return html.escape(str(s))
rows = ''.join(f'<tr><td class="n">{i}</td><td class="lv"><a href="index.html?man={i}">{e(n)}</a></td><td>{e(a)}</td><td>{e(b)}</td><td>{e(c)}</td><td>{e(d)}</td></tr>' for i, n, a, b, c, d in LV)
vid = lambda f, t, d: f'<div class="vid{" wide" if f.endswith("a.mp4") else ""}"><h3>{e(t)}</h3><p>{e(d)}</p><video controls preload="metadata" playsinline src="video/{f}"></video></div>'
img = lambda f, t: f'<figure><img loading="lazy" src="duyet/{f}" alt="{e(t)}"><figcaption>{e(t)}</figcaption></figure>'
BOOK = [('sach-bia.png', 'Bìa: màu bé chọn, một hình, chữ N bé tô'), ('sach-1.png', 'Trang 1 · Unit 1 · “I feel proud.”'), ('sach-2.png', 'Trang 2 · Unit 2 · “I hear with my ears.”'), ('sach-3.png', 'Trang 3 · Unit 3 · “I like bananas.”'),
        ('sach-4.png', 'Trang 4 · Unit 4 · “The fish lives in the ocean.”'), ('sach-5.png', 'Trang 5 · Unit 5 · “A plant needs the sun.”'), ('sach-6.png', 'Trang 6 · Unit 6 · “I go to school by bus.”'), ('sach-7.png', 'Trang 7 · trang các bạn (làm ở Màn 7)'), ('sach-sao.png', 'Tờ huy hiệu thử thách (không bắt buộc)')]
EXTRA = """<style>
.book{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:14px 0}
.book figure,.two figure{margin:0;background:#fff;border:2px solid #3A1B49;border-radius:14px;overflow:hidden;box-shadow:0 3px 0 #3A1B49}
.book img,.two img{display:block;width:100%;height:auto}
.book figcaption,.two figcaption{font-size:.82rem;font-weight:700;padding:6px 10px;border-top:2px solid #3A1B49;background:#FFF6E0}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}
@media (max-width:640px){.book{grid-template-columns:repeat(2,1fr)}.two{grid-template-columns:1fr}}
</style>"""
H = f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Trang duyệt · Unit 7 · Phiếu #15</title>
{css}
{EXTRA}
</head>
<body>
<header><div class="in">
  <small>Chồi Ơi · Unit 7 (Chương 7 · Review and Showcase, chương cuối của lớp Chồi) · Phiếu việc #15 · {e(K['ngay'])}</small>
  <h1>Bảng ôn cả năm, cuốn “My Book”, một hướng chơi được, ba video</h1>
  <p>Bản thô để Minh duyệt. Hướng A “Cuốn sách trên đường về”: sáng hôm sau Đêm Đom Đóm, cả đội rời Vịnh Dương Xỉ về thành phố bằng xe tải, thuyền, tàu, xe buýt; mỗi chặng gợi lại một unit và bé làm một trang sách; tối đó bé trình bày cả cuốn ở nhà hát. 9 màn, màn nào cũng chơi được. Chờ cậu: {len(QD)} chỗ tớ đã tự chọn ở mục 6.</p>
</div></header>
<main>

<div class="play">
  <a class="btn" href="index.html">▶ Chơi thử Hướng A</a>
  <a class="btn sec" href="index.html?lang=vi">Chơi bằng tiếng Việt</a>
  <a class="btn sec" href="index.html?man=9">Show my family</a>
  <a class="btn sec" href="index.html?man=7&amp;yeu=dem,van,truoc-sau">Màn ôn (giả lập bé yếu đếm, vần, trước-sau)</a>
</div>
<p class="note">Bản thử mở sẵn mọi màn, lưu tiến độ và cuốn sách riêng (không đụng trang chính), không gửi gì lên Google Sheet. Mở trên iPad nằm ngang. Giọng là giọng máy của trình duyệt. Địa chỉ nhận các tham số như bản thử Unit 2–4 (<code>?man=4&amp;trang=5-7&amp;lang=vi&amp;ten=Na</code>, <code>#auto</code>), thêm <code>?yeu=…</code> (giả lập nhóm bé còn yếu), <code>?tram=all</code> (mở mọi trạm), <code>?thuthach=0</code> (bé bỏ qua mọi thử thách).</p>

<h2><span>1</span>Bảng ôn cả năm (gọn)</h2>
<p class="note">Chương 7 không dạy kỹ năng chính nào mới: ôn 105 kỹ năng Mầm và chính của sáu chương, 10 kỹ năng thử thách tuỳ chọn, và cuốn “My Book”. Chạm tên màn để chơi màn đó. Bảng đầy đủ (115 kỹ năng → màn, 26 trạm ôn, 10 thử thách → trang): <code>docs/u7/bang-on-ca-nam.md</code>; bảng thực tế xuất từ bản thử: <code>docs/u7/doi-chieu-thuc-te.md</code>.</p>
<div class="tbl"><table>
<thead><tr><th class="n">Màn</th><th>Nơi</th><th>Quay lại</th><th>📖 My Book</th><th>⭐ Thử thách (tuỳ chọn)</th><th>🔁 Ôn</th></tr></thead>
<tbody>{rows}</tbody></table></div>

<h2><span>2</span>“My Book” của một bé giả tên Na</h2>
<p class="note">Máy tự chơi Màn 0 → 7 như một bé, rồi chụp cuốn sách ra (<code>tools/u7/sach_mau.py</code>). Mỗi trang: tranh bé vẽ bằng bút màu hoặc hình dán của unit đó, và một câu theo mẫu câu của unit. Bé nói câu vào micro, app phát lại và giữ giọng đó cho buổi trình bày; không có micro thì bé chọn câu, Chồi đọc thay.</p>
<div class="book">{''.join(img(f, t) for f, t in BOOK)}</div>
<div class="two">{img('show.png', 'Chế độ “Show my family”: lật từng trang, phát lại giọng bé')}{img('trang-chu.png', 'Trang chủ bản thử: cuốn sách, nút Show my family, Lưu thành ảnh, In / PDF')}</div>

<h2><span>3</span>Ba video</h2>
<div class="vids">
{vid('video-a.mp4', 'Video A · Hướng A chạy thật', K['video']['a'])}
{vid('video-b.mp4', 'Video B · Hướng B · Bảo tàng tí hon ở Sân chơi', K['video']['b'])}
{vid('video-c.mp4', 'Video C · Hướng C · Vở kịch sáu màn', K['video']['c'])}
</div>

<h2><span>4</span>So sánh ba hướng</h2>
<div class="tbl pick"><table>
<thead><tr><th>Tiêu chí</th><th>A · Cuốn sách trên đường về</th><th>B · Bảo tàng tí hon ở Sân chơi</th><th>C · Vở kịch sáu màn</th></tr></thead>
<tbody>
<tr><td>Một câu</td><td>Chuyến về thành phố ngược chiều chuyến đi của Unit 6; mỗi chặng gợi một unit và thêm một trang sách; tối đó trình bày ở nhà hát, Pip nói tiếng đầu tiên.</td><td>Cả đội mở bảo tàng sáu gian ở Sân chơi; mỗi gian trưng kỷ vật của một unit; bé cầm sách dẫn cả nhà đi xem.</td><td>Cả đội dựng vở kịch sáu màn ở nhà hát; bé là người nhắc tuồng; sách là tờ chương trình.</td></tr>
<tr><td>Thứ thu thập</td><td>trang sách</td><td>ruy băng</td><td>vé xem kịch</td></tr>
<tr><td>Kết cả năm</td><td>mở đúng chỗ Unit 6 dừng, đi lại các nơi cũ, khép chuyện Pip</td><td>nhắc đủ sáu unit nhưng không đi lại nơi nào</td><td>kết trên sân khấu tốt, mở đầu phải nhảy cóc từ vịnh</td></tr>
<tr><td>Hấp dẫn</td><td class="n">5</td><td class="n">4</td><td class="n">4</td></tr>
<tr><td>Khớp giáo trình</td><td class="n">5</td><td class="n">4</td><td class="n">4</td></tr>
<tr><td>Dễ làm</td><td class="n">3</td><td class="n">5</td><td class="n">3</td></tr>
<tr><td>Dùng lại được</td><td class="n">5</td><td class="n">3</td><td class="n">4</td></tr>
<tr><td><b>Tổng</b></td><td class="n"><b>18 / 20</b></td><td class="n"><b>16 / 20</b></td><td class="n"><b>15 / 20</b></td></tr>
</tbody></table></div>
<p>Chọn A vì đây là hướng duy nhất mở đầu đúng ở chỗ Unit 6 kết thúc (Vịnh Dương Xỉ, Sổ Vé còn trang trắng, câu “làm thành một cuốn sách” của mẹ Pip), cho bé đi lại các nơi đã gặp, và sáu chặng xếp đúng thứ tự sáu unit nên cuốn sách cũng đi đúng thứ tự. Ba hướng đầy đủ: <code>docs/u7/ba-huong/</code>.</p>

<h2><span>5</span>Tự duyệt và kết quả kiểm</h2>
<div class="tbl"><table>
<thead><tr><th>Việc</th><th>Kết quả</th></tr></thead>
<tbody>{''.join(f'<tr><td>{e(a)}</td><td>{e(b)}</td></tr>' for a, b in K['kiem'])}</tbody></table></div>
<p class="note">Bảng chấm từng màn theo 7 tiêu chí: <code>docs/u7/tu-duyet.md</code>. Truyện chia trang (xuất từ dữ liệu màn): <code>docs/u7/huong-a-trang/</code>.</p>

<h2><span>6</span>{len(QD)} chỗ tớ đã tự chọn, chờ Minh đồng ý hoặc đổi</h2>
<div class="box"><ol class="qd">{''.join(f'<li>{e(q)}</li>' for q in QD)}</ol></div>

<h2><span>7</span>Chưa thử được, và việc còn mở</h2>
<div class="box"><ol class="qd">{''.join(f'<li>{e(q)}</li>' for q in K['con_mo'])}</ol></div>

</main>
</body>
</html>
'''
open(os.path.join(ROOT, 'u7-thu', 'duyet.html'), 'w', encoding='utf-8').write(H)
print('u7-thu/duyet.html:', len(H), 'ký tự,', len(QD), 'quyết định')
