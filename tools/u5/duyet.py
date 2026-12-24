#!/usr/bin/env python3
"""Dựng trang duyệt u5-thu/duyet.html (cùng kiểu trang duyệt của Unit 2: lấy lại phần <style> của u2-thu/duyet.html, không sửa file đó).
Số liệu kiểm đọc từ docs/u5/kiem.json (ghi tay sau khi chạy các bộ kiểm). Chạy: python3 tools/u5/duyet.py"""
import os, re, json, html
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
css = re.search(r'<style>.*?</style>', open(os.path.join(ROOT, 'u2-thu', 'duyet.html'), encoding='utf-8').read(), re.S).group(0)
K = json.load(open(os.path.join(ROOT, 'docs', 'u5', 'kiem.json'), encoding='utf-8'))
LV = [(0, 'Túi hạt giống', 'seed, soil, pot · This is a ___.', '– (Mầm: flower, leaf, stem, root)', 'đếm ra 10 · con vật ăn gì · What is this?', 'túi hạt và hạt to'),
      (1, 'Chợ hoa', 'mẫu AB: chép lại, xếp tiếp', 'chữ o', 'seed, soil, pot · xếp theo màu · đếm ra 6 · Can I have ___, please? · chữ c, d', 'hàng chậu vàng, hồng'),
      (2, 'Ngày gieo hạt', 'cây cần soil, water, sun', 'tách 4 rồi 5 thành hai phần', 'mẫu AB · chữ o · first, then, last · chia đều', 'gieo hạt'),
      (3, 'Cái mầm đầu tiên', 'ghi nhật ký: cái gì đổi khác, vẽ lại', 'chữ n', 'cây cần gì · tách 5 cách khác · root, stem, leaf · chữ o', 'cái mầm'),
      (4, 'Cái cây ủ rũ', 'thiếu nước, thiếu nắng thì sao', 'số còn thiếu', 'cái gì đổi khác · chữ n · cây cần gì · xếp số 1–5', 'cây xanh trở lại'),
      (5, 'Hàng cây cao', 'số nào nhiều hơn, ít hơn', 'chữ k', 'thiếu nước, thiếu nắng · số còn thiếu · dài, ngắn · nhiều hơn', 'cây buộc que'),
      (6, 'Pip tới thăm', 'seed, sprout, plant', 'hai phần của 5', 'số nào nhiều hơn · chữ k · tách 5 · first, then · con vật ăn gì', 'cái nụ'),
      (7, 'Bạn bù nhìn', 'ghép tranh từ hình, gọi tên hình', 'chữ i', 'seed, sprout, plant · hai phần của 5 · tên hình, góc · chữ k', 'bạn bù nhìn'),
      (8, 'Hoa nở', 'tả tranh bằng hai câu', 'tô cả tên mình', 'ghép hình · o, n, k, i · bộ phận của cây · cây cần gì · số nào nhiều hơn', 'bông hướng dương'),
      (9, 'Tiệc vườn (ôn)', '–', '–', '6 trạm luôn có + 2 trạm theo dữ liệu của bé (10 nhóm)', 'bìa cuốn nhật ký')]
QD = K['quyet_dinh']
def e(s): return html.escape(str(s))
rows = ''.join(f'<tr><td class="n">{i}</td><td class="lv"><a href="index.html?man={i}">{e(n)}</a></td><td>{e(a)}</td><td>{e(b)}</td><td>{e(c)}</td><td>{e(d)}</td></tr>' for i, n, a, b, c, d in LV)
vid = lambda f, t, d: f'<div class="vid{" wide" if f.endswith("a.mp4") else ""}"><h3>{e(t)}</h3><p>{e(d)}</p><video controls preload="metadata" playsinline src="video/{f}"></video></div>'
H = f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Trang duyệt · Unit 5 · Phiếu #13</title>
{css}
</head>
<body>
<header><div class="in">
  <small>Chồi Ơi · Unit 5 (Chương 5 · Plants) · Phiếu việc #13 · {e(K['ngay'])}</small>
  <h1>Bảng học, ba hướng truyện, một hướng chơi được, ba video</h1>
  <p>Bản thô để Minh duyệt. Hướng A “Hạt to bí ẩn”: trong túi hạt mẹ Pip tặng có một hạt thật to, cả đội gieo nó ở góc vườn Sân chơi, chăm và ghi Nhật ký cây cho tới ngày nó nở thành bông hướng dương. 10 màn, màn nào cũng chơi được. Chờ cậu: {len(QD)} chỗ tớ đã tự chọn ở mục 5.</p>
</div></header>
<main>

<div class="play">
  <a class="btn" href="index.html">▶ Chơi thử Hướng A</a>
  <a class="btn sec" href="index.html?lang=vi">Chơi bằng tiếng Việt</a>
  <a class="btn sec" href="../u4-thu/">Unit 4 (bản thử)</a>
  <a class="btn sec" href="../u6-thu/">Unit 6 (bản thử)</a>
</div>
<p class="note">Bản thử mở sẵn mọi màn, lưu tiến độ riêng, không gửi gì lên Google Sheet. Mở trên iPad nằm ngang. Giọng là giọng máy của trình duyệt (Minh chốt dùng tạm); khi chat Giọng ghi xong, bản thử tự chuyển sang giọng thật theo từng màn. Địa chỉ nhận các tham số như bản thử Unit 2: <code>?man=4&amp;trang=5-7&amp;lang=vi&amp;ten=Na</code>, <code>#auto</code>.</p>

<h2><span>1</span>Bảng màn xoắn ốc Unit 5 (gọn)</h2>
<p class="note">15 kỹ năng của Chương 5 (14 chính + 1 Mầm). Chạm tên màn để chơi màn đó. Mỗi màn truyện có 14–15 trang: Đọc 5, Xem 2, Làm 7–8 (đúng khung đã chốt). Bảng đầy đủ, bảng đối chiếu kỹ năng và lịch ôn Unit 1–4: <code>docs/u5/bang-man-xoan-oc.md</code>.</p>
<div class="tbl"><table>
<thead><tr><th class="n">Màn</th><th>Tên màn</th><th>⭐ Mới chính</th><th>➕ Mới phụ</th><th>🔁 Ôn</th><th>Trang nhật ký</th></tr></thead>
<tbody>{rows}</tbody></table></div>

<h2><span>2</span>Ba video</h2>
<div class="vids">
{vid('video-a.mp4', 'Video A · Hướng A chạy thật', K['video']['a'])}
{vid('video-b.mp4', 'Video B · Hướng B · Đường hoa Sân chơi', K['video']['b'])}
{vid('video-c.mp4', 'Video C · Hướng C · Đội bác sĩ cây', K['video']['c'])}
</div>

<h2><span>3</span>So sánh ba hướng</h2>
<div class="tbl pick"><table>
<thead><tr><th>Tiêu chí</th><th>A · Hạt to bí ẩn</th><th>B · Đường hoa Sân chơi</th><th>C · Đội bác sĩ cây</th></tr></thead>
<tbody>
<tr><td>Một câu</td><td>Trong túi hạt mẹ Pip tặng có một hạt thật to; cả đội gieo, chăm, ghi nhật ký, và chờ xem nó mọc thành cây gì.</td><td>Khu phố mở hội hoa; cả đội trồng một đường hoa từ cổng tới cầu trượt cho kịp tối hội.</td><td>Cả đội lập Đội bác sĩ cây, mỗi màn đi chữa một cái cây ốm trong khu phố.</td></tr>
<tr><td>Thứ thu thập</td><td>trang Nhật ký cây</td><td>chậu hoa cho đường hoa</td><td>huy hiệu chiếc lá</td></tr>
<tr><td>Hấp dẫn</td><td class="n">5</td><td class="n">4</td><td class="n">4</td></tr>
<tr><td>Khớp giáo trình</td><td class="n">5</td><td class="n">4</td><td class="n">4</td></tr>
<tr><td>Dễ làm</td><td class="n">4</td><td class="n">4</td><td class="n">3</td></tr>
<tr><td>Dùng lại cho Unit 6</td><td class="n">5</td><td class="n">3</td><td class="n">3</td></tr>
<tr><td><b>Tổng</b></td><td class="n"><b>19 / 20</b></td><td class="n"><b>15 / 20</b></td><td class="n"><b>14 / 20</b></td></tr>
</tbody></table></div>
<p>Chọn A vì Chương 5 dạy một điều cần thời gian (hạt thành cây), và chỉ Hướng A cho bé theo cùng một cái cây từ hạt tới hoa, đúng hoạt động giáo trình ghi (gieo hạt, ghi nhật ký bằng tranh). Câu hỏi của truyện (“hạt to mọc thành cây gì?”) là câu Unit 4 để lại, và chỗ kết (sáu chậu hướng dương con phải mang về Vịnh Dương Xỉ) mở sẵn lý do lên đường cho Unit 6. Ba hướng đầy đủ: <code>docs/u5/ba-huong/</code>.</p>

<h2><span>4</span>Tự duyệt và kết quả kiểm</h2>
<div class="tbl"><table>
<thead><tr><th>Việc</th><th>Kết quả</th></tr></thead>
<tbody>{''.join(f'<tr><td>{e(a)}</td><td>{e(b)}</td></tr>' for a, b in K['kiem'])}</tbody></table></div>
<p class="note">Bảng chấm từng vòng: <code>docs/u5/tu-duyet.md</code>. Truyện chia trang (xuất từ dữ liệu màn): <code>docs/u5/huong-a-trang/</code>.</p>

<h2><span>5</span>{len(QD)} chỗ tớ đã tự chọn, chờ Minh đồng ý hoặc đổi</h2>
<div class="box"><ol class="qd">{''.join(f'<li>{e(q)}</li>' for q in QD)}</ol></div>

<h2><span>6</span>Chưa thử được, và việc còn mở</h2>
<div class="box"><ol class="qd">{''.join(f'<li>{e(q)}</li>' for q in K['con_mo'])}</ol></div>

</main>
</body>
</html>
'''
open(os.path.join(ROOT, 'u5-thu', 'duyet.html'), 'w', encoding='utf-8').write(H)
print('u5-thu/duyet.html:', len(H), 'ký tự,', len(QD), 'quyết định')
