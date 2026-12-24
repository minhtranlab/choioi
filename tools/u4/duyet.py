#!/usr/bin/env python3
"""Dựng trang duyệt u4-thu/duyet.html (cùng kiểu trang duyệt của Unit 2: lấy lại phần <style> của u2-thu/duyet.html, không sửa file đó).
Số liệu kiểm đọc từ docs/u4/kiem.json (ghi tay sau khi chạy các bộ kiểm). Chạy: python3 tools/u4/duyet.py"""
import os, re, json, html
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
css = re.search(r'<style>.*?</style>', open(os.path.join(ROOT, 'u2-thu', 'duyet.html'), encoding='utf-8').read(), re.S).group(0)
K = json.load(open(os.path.join(ROOT, 'docs', 'u4', 'kiem.json'), encoding='utf-8'))
LV = [(0, 'Sân chơi lúc sáng sớm', 'tiếng kêu dog, cat, bird', 'lượt lời', 'nghe, to tiếng/khẽ · buồn · mặt số 6', 'chú chim nhỏ'),
      (1, 'Cổng nông trại', 'cow, pig, horse, duck · It lives on the farm', 'chữ d', 'tiếng kêu · âm đầu · s, p · đếm 7, số 7', 'cô bò'),
      (2, 'Chuồng ngựa', 'đếm ra: Give me 7', 'first, then, last', 'con vật nông trại · chữ d · Can I have ___, please? · số 7', 'chú ngựa'),
      (3, 'Sân kho', 'ball, box, can', 'chữ c', 'đếm ra 8 · first, then, last · tròn, có góc · bớt một', 'cô mèo mẹ'),
      (4, 'Cái ao', 'frog, fish, duck · It lives in the pond', 'đếm lùi từ 5', 'ball, box, can · chữ c, d · số liền trước · on', 'chú ếch'),
      (5, 'Bờ lau', 'gộp hai nhóm đến 5', 'chữ g', 'con vật ở ao · đếm lùi · nhìn nhanh · nhiều hơn', 'cô ngỗng mẹ'),
      (6, 'Khu rừng', 'monkey, snake, elephant, lion · It lives in the forest', 'chữ m', 'gộp 3 và 1 · chữ g · đếm ra 9 · phía sau, bên cạnh', 'chú khỉ con'),
      (7, 'Ngã ba trong rừng', 'It has ___. It can ___.', 'hình và chữ đầu', 'con vật rừng · ba nơi sống · leg, arm · chữ m', 'bà voi già'),
      (8, 'Bãi biển', 'xếp số 1–10', 'crab, turtle, fish · It lives in the ocean', 'It has / It can · số liền sau · đếm lùi từ 10 · gộp 3 và 2', 'bà rùa già'),
      (9, 'Vịnh Dương Xỉ', 'ăn gì, đi thế nào', 'nhóm bằng nhau', 'xếp số 1–10 · đếm ra 10 · first, last · bốn nơi sống · I feel happy', 'mẹ của Pip'),
      (10, 'Tiệc bên vịnh (ôn)', '–', '–', '6 trạm luôn có + 2 trạm theo dữ liệu của bé (11 nhóm)', 'ảnh cả nhà Pip')]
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
<title>Trang duyệt · Unit 4 · Phiếu #9</title>
{css}
</head>
<body>
<header><div class="in">
  <small>Chồi Ơi · Unit 4 (Chương 4 · Animals and Where They Live) · Phiếu việc #9 · {e(K['ngay'])}</small>
  <h1>Bảng học, ba hướng truyện, một hướng chơi được, ba video</h1>
  <p>Bản thô để Minh duyệt. Hướng A “Theo dòng nước về nhà”: cả đội đưa Pip đi theo dòng nước qua nông trại, ao, rừng, biển để tìm mẹ. 11 màn, màn nào cũng chơi được. Chờ cậu: {len(QD)} chỗ tớ đã tự chọn ở mục 5.</p>
</div></header>
<main>

<div class="play">
  <a class="btn" href="index.html">▶ Chơi thử Hướng A</a>
  <a class="btn sec" href="index.html?lang=vi">Chơi bằng tiếng Việt</a>
  <a class="btn sec" href="../u3-thu/">Unit 3 (bản thử)</a>
  <a class="btn sec" href="../u2-thu/">Unit 2 (bản thử)</a>
</div>
<p class="note">Bản thử mở sẵn mọi màn, lưu tiến độ riêng, không gửi gì lên Google Sheet. Mở trên iPad nằm ngang. Giọng là giọng máy của trình duyệt (Minh chốt dùng tạm), tiếng kêu con vật là tiếng tổng hợp. Địa chỉ nhận các tham số như bản thử Unit 2: <code>?man=4&amp;trang=5-7&amp;lang=vi&amp;ten=Na</code>, <code>#auto</code>.</p>

<h2><span>1</span>Bảng màn xoắn ốc Unit 4 (gọn)</h2>
<p class="note">16 kỹ năng của Chương 4 (15 chính + 1 Mầm). Chạm tên màn để chơi màn đó. Bảng đầy đủ, bảng đối chiếu kỹ năng và lịch ôn Unit 1–3: <code>docs/u4/bang-man-xoan-oc.md</code>.</p>
<div class="tbl"><table>
<thead><tr><th class="n">Màn</th><th>Nơi</th><th>⭐ Mới chính</th><th>➕ Mới phụ</th><th>🔁 Ôn</th><th>Thẻ bạn thú</th></tr></thead>
<tbody>{rows}</tbody></table></div>

<h2><span>2</span>Ba video</h2>
<div class="vids">
{vid('video-a.mp4', 'Video A · Hướng A chạy thật', K['video']['a'])}
{vid('video-b.mp4', 'Video B · Hướng B · Hội diễn Thú Tài Năng', K['video']['b'])}
{vid('video-c.mp4', 'Video C · Hướng C · Đêm cắm trại: Ai kêu đó?', K['video']['c'])}
</div>

<h2><span>3</span>So sánh ba hướng</h2>
<div class="tbl pick"><table>
<thead><tr><th>Tiêu chí</th><th>A · Theo dòng nước về nhà</th><th>B · Hội diễn Thú Tài Năng</th><th>C · Đêm cắm trại</th></tr></thead>
<tbody>
<tr><td>Một câu</td><td>Pip nhớ nhà; cả đội đi theo dòng nước xuống nông trại, ao, rừng, biển, mỗi nơi hỏi “Is this your home?”, cuối đường gặp mẹ Pip.</td><td>Nông trại mở hội diễn để Pip có bạn; mỗi màn mời một tiết mục.</td><td>Cắm trại một đêm; mỗi tiếng kêu lạ dẫn tới một nơi có con vật.</td></tr>
<tr><td>Thứ thu thập</td><td>thẻ bạn thú</td><td>ngôi sao trên áp phích</td><td>đom đóm trong lọ</td></tr>
<tr><td>Hấp dẫn</td><td class="n">5</td><td class="n">4</td><td class="n">4</td></tr>
<tr><td>Khớp giáo trình</td><td class="n">5</td><td class="n">4</td><td class="n">4</td></tr>
<tr><td>Dễ làm</td><td class="n">4</td><td class="n">4</td><td class="n">3</td></tr>
<tr><td>Dùng lại cho Unit 5, 6</td><td class="n">5</td><td class="n">3</td><td class="n">3</td></tr>
<tr><td><b>Tổng</b></td><td class="n"><b>19 / 20</b></td><td class="n"><b>15 / 20</b></td><td class="n"><b>14 / 20</b></td></tr>
</tbody></table></div>
<p>Chọn A vì câu hỏi của truyện (“nhà của Pip ở đâu?”) trùng với điều lớn nhất chương này dạy (con vật và nơi sống), và vì nó nối đúng chỗ Unit 3 dừng: miếng bánh Pip để dành cho mẹ. Ba hướng đầy đủ: <code>docs/u4/ba-huong/</code>.</p>

<h2><span>4</span>Tự duyệt và kết quả kiểm</h2>
<div class="tbl"><table>
<thead><tr><th>Việc</th><th>Kết quả</th></tr></thead>
<tbody>{''.join(f'<tr><td>{e(a)}</td><td>{e(b)}</td></tr>' for a, b in K['kiem'])}</tbody></table></div>
<p class="note">Bảng chấm từng vòng: <code>docs/u4/tu-duyet.md</code>. Truyện chia trang (xuất từ dữ liệu màn): <code>docs/u4/huong-a-trang/</code>.</p>

<h2><span>5</span>{len(QD)} chỗ tớ đã tự chọn, chờ Minh đồng ý hoặc đổi</h2>
<div class="box"><ol class="qd">{''.join(f'<li>{e(q)}</li>' for q in QD)}</ol></div>

<h2><span>6</span>Chưa thử được, và việc còn mở</h2>
<div class="box"><ol class="qd">{''.join(f'<li>{e(q)}</li>' for q in K['con_mo'])}</ol></div>

</main>
</body>
</html>
'''
open(os.path.join(ROOT, 'u4-thu', 'duyet.html'), 'w', encoding='utf-8').write(H)
print('u4-thu/duyet.html:', len(H), 'ký tự,', len(QD), 'quyết định')
