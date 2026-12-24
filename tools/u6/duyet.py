#!/usr/bin/env python3
"""Dựng trang duyệt u6-thu/duyet.html (cùng kiểu trang duyệt của Unit 2: lấy lại phần <style> của u2-thu/duyet.html, không sửa file đó).
Số liệu kiểm đọc từ docs/u6/kiem.json (ghi tay sau khi chạy các bộ kiểm). Chạy: python3 tools/u6/duyet.py"""
import os, re, json, html
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
css = re.search(r'<style>.*?</style>', open(os.path.join(ROOT, 'u2-thu', 'duyet.html'), encoding='utf-8').read(), re.S).group(0)
K = json.load(open(os.path.join(ROOT, 'docs', 'u6', 'kiem.json'), encoding='utf-8'))
LV = [(0, 'Sân chơi buổi sáng', 'xếp thứ tự chuyến đi: first, next, last', '– (Mầm: car, bus, bike, motorbike)', 'first, then · đếm ra 6 · cây cần nước và nắng · sáng, chiều, tối · I feel excited', 'bản đồ'),
      (1, 'Ngã tư', 'fast / slow', 'truck · It goes on the road', 'bốn xe quen · first, next, last · đếm lùi từ 5 · mẫu AB · to tiếng / khẽ', 'xe tải'),
      (2, 'Xe buýt số 8', 'gộp hai nhóm đến 10', 'tô số 1–5', 'fast / slow · truck · gộp đến 5 · mặt số 6–10 · 6 hay 9 số nào nhiều hơn · nét lượn', 'xe buýt'),
      (3, 'Nhà ga', 'train · It goes on the track', 'tô số 6–10', 'gộp đến 10 · tô số 1–5 · thiếu số nào · mẫu AB · fast / slow · Can I have ___, please?', 'tàu hoả'),
      (4, 'Đường hầm', 'phần còn thiếu (trong 5)', 'đếm thành tiếng 11–20', 'train · tô số 6–10 · tách 5 thành hai phần · đếm lùi từ 10 · sợ, nắm tay bạn · bớt một', 'đường hầm'),
      (5, 'Bến sông', 'boat · It goes in the water · đường hay nước', 'bằng nhau / không bằng nhau', 'phần còn thiếu · đếm đến 20 · chia đều · nặng / nhẹ · train, truck', 'thuyền'),
      (6, 'Xuôi dòng sông', 'plane, helicopter · It goes in the sky · đường, nước, trời', 'wheels, wings, engine · It has ___', 'boat · bằng nhau · It has, It can · tả tranh bằng hai câu · chữ i, n, o, k', 'máy bay'),
      (7, 'Bến cảng', 'xếp khối: lăn, chồng, mặt phẳng', 'because', 'plane, helicopter · đường, nước, trời · wheels, wings · ball, box, can · ghép hình xe tải · đếm 13 thùng', 'bến cảng'),
      (8, 'Đường ven biển', '12 chữ hỏi lẫn (chữ đầu của từ)', 'ghi chữ đầu lên hình vẽ: c, t, p, m', 'xếp khối · because · hình và chữ đầu · tô số 10 · fast / slow', 'biển chữ'),
      (9, 'Vịnh Dương Xỉ lúc hoàng hôn', 'kể lại chuyến đi bằng các tấm vé', 'I go to ___ by ___.', '12 chữ · ghi chữ đầu · first, next, last · because · gộp đến 10 · tối, I feel happy', 'Vịnh Dương Xỉ'),
      (10, 'Đêm Đom Đóm (ôn)', '–', '–', '3 trạm luôn có + 2 trạm theo dữ liệu của bé (11 nhóm) · bài “Off We Go”', 'Đêm Đom Đóm')]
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
<title>Trang duyệt · Unit 6 · Phiếu #14</title>
{css}
</head>
<body>
<header><div class="in">
  <small>Chồi Ơi · Unit 6 (Chương 6 · Transport and Journeys) · Phiếu việc #14 · {e(K['ngay'])}</small>
  <h1>Bảng học, ba hướng truyện, một hướng chơi được, ba video</h1>
  <p>Bản thô để Minh duyệt. Hướng A “Kịp hoàng hôn ở Vịnh Dương Xỉ”: mẹ Pip mời cả đội tới Đêm Đom Đóm; cả đội mang sáu chậu hướng dương đi xe buýt, tàu hoả, thuyền, xe tải để kịp về vịnh trước khi mặt trời lặn. 11 màn, màn nào cũng chơi được. Chờ cậu: {len(QD)} chỗ tớ đã tự chọn ở mục 5.</p>
</div></header>
<main>

<div class="play">
  <a class="btn" href="index.html">▶ Chơi thử Hướng A</a>
  <a class="btn sec" href="index.html?lang=vi">Chơi bằng tiếng Việt</a>
  <a class="btn sec" href="index.html?man=10&amp;tram=all">Màn ôn, mở đủ 11 trạm</a>
  <a class="btn sec" href="../u4-thu/">Unit 4 (bản thử)</a>
</div>
<p class="note">Bản thử mở sẵn mọi màn, lưu tiến độ riêng, không gửi gì lên Google Sheet. Mở trên iPad nằm ngang. Giọng là giọng máy của thiết bị (Minh chốt dùng tạm), tiếng xe là tiếng tổng hợp. Địa chỉ nhận các tham số như bản thử Unit 2: <code>?man=4&amp;trang=5-7&amp;lang=vi&amp;ten=Na</code>, <code>#auto</code>.</p>

<h2><span>1</span>Bảng màn xoắn ốc Unit 6 (gọn)</h2>
<p class="note">16 kỹ năng của Chương 6 (14 chính, 1 Búp, 1 Mầm). Màn nào cũng 15 trang: Đọc 5, Xem 2, Làm 8 (màn ôn 14 trang: 5, 2, 7). Chạm tên màn để chơi màn đó. Bảng đầy đủ, bảng đối chiếu kỹ năng và lịch ôn Unit 1–5: <code>docs/u6/bang-man-xoan-oc.md</code>.</p>
<div class="tbl"><table>
<thead><tr><th class="n">Màn</th><th>Nơi</th><th>⭐ Mới chính</th><th>➕ Mới phụ</th><th>🔁 Ôn</th><th>Tấm vé</th></tr></thead>
<tbody>{rows}</tbody></table></div>

<h2><span>2</span>Ba video</h2>
<div class="vids">
{vid('video-a.mp4', 'Video A · Hướng A chạy thật', K['video']['a'])}
{vid('video-b.mp4', 'Video B · Hướng B · Bưu tá nhí', K['video']['b'])}
{vid('video-c.mp4', 'Video C · Hướng C · Xưởng xe thùng giấy', K['video']['c'])}
</div>

<h2><span>3</span>So sánh ba hướng</h2>
<div class="tbl pick"><table>
<thead><tr><th>Tiêu chí</th><th>A · Kịp hoàng hôn ở Vịnh Dương Xỉ</th><th>B · Bưu tá nhí</th><th>C · Xưởng xe thùng giấy</th></tr></thead>
<tbody>
<tr><td>Một câu</td><td>Mẹ Pip gửi thư lá mời cả đội tới Đêm Đom Đóm tối nay; sáu chậu hướng dương nặng, vịnh thì xa, nên cả đội đi xe buýt, tàu hoả, thuyền, xe tải để kịp về trước hoàng hôn.</td><td>Bưu điện nhờ cả đội giao mười gói quà trong một ngày, mỗi gói đi bằng một loại xe.</td><td>Trời mưa cả tuần; cả đội lắp xe bằng thùng giấy và khối gỗ để mở cuộc diễu hành.</td></tr>
<tr><td>Thứ thu thập</td><td>tấm vé dán vào Sổ Vé</td><td>con tem trong Sổ Tem</td><td>huy hiệu xe trên tường xưởng</td></tr>
<tr><td>Nối chuyện Pip</td><td>có: tiếp đúng chỗ Unit 5 dừng</td><td>chỉ tấm ảnh ở gói cuối</td><td>không (chỉ có Pip bông)</td></tr>
<tr><td>Hấp dẫn</td><td class="n">5</td><td class="n">4</td><td class="n">3</td></tr>
<tr><td>Khớp giáo trình</td><td class="n">5</td><td class="n">5</td><td class="n">3</td></tr>
<tr><td>Dễ làm</td><td class="n">4</td><td class="n">4</td><td class="n">3</td></tr>
<tr><td>Dùng lại cho Unit 7</td><td class="n">5</td><td class="n">3</td><td class="n">4</td></tr>
<tr><td><b>Tổng</b></td><td class="n"><b>19 / 20</b></td><td class="n"><b>16 / 20</b></td><td class="n"><b>13 / 20</b></td></tr>
</tbody></table></div>
<p>Chọn A vì điều lớn nhất chương này dạy là “đi bằng gì, đi thế nào, kể lại chuyến đi”, và Hướng A là một chuyến đi thật có đầu có cuối: mỗi lần đổi xe đều có lý do nhìn thấy được, nên các màn tự nối nhau. Pip chưa từng thấy xe nên bé được làm người dạy. Sổ Vé còn trang trắng để mở sang “My Book” của Unit 7. Ba hướng đầy đủ: <code>docs/u6/ba-huong/</code>.</p>

<h2><span>4</span>Tự duyệt và kết quả kiểm</h2>
<div class="tbl"><table>
<thead><tr><th>Việc</th><th>Kết quả</th></tr></thead>
<tbody>{''.join(f'<tr><td>{e(a)}</td><td>{e(b)}</td></tr>' for a, b in K['kiem'])}</tbody></table></div>
<p class="note">Bảng chấm từng vòng: <code>docs/u6/tu-duyet.md</code>. Truyện chia trang (xuất từ dữ liệu màn): <code>docs/u6/huong-a-trang/</code>.</p>

<h2><span>5</span>{len(QD)} chỗ tớ đã tự chọn, chờ Minh đồng ý hoặc đổi</h2>
<div class="box"><ol class="qd">{''.join(f'<li>{e(q)}</li>' for q in QD)}</ol></div>

<h2><span>6</span>Chưa thử được, và việc còn mở</h2>
<div class="box"><ol class="qd">{''.join(f'<li>{e(q)}</li>' for q in K['con_mo'])}</ol></div>

</main>
</body>
</html>
'''
open(os.path.join(ROOT, 'u6-thu', 'duyet.html'), 'w', encoding='utf-8').write(H)
print('u6-thu/duyet.html:', len(H), 'ký tự,', len(QD), 'quyết định')
