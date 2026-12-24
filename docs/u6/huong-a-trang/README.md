# Hướng A · Kịp hoàng hôn ở Vịnh Dương Xỉ: truyện chia trang

Các file trong thư mục này do `tools/u6/xuat.py` viết ra từ chính dữ liệu màn của bản thử (`u6-thu/src/man-NN.js`), nên lời ở đây luôn trùng với lời trong app. Sửa lời thì sửa trong file màn, rồi chạy `python3 tools/u6/build.py && python3 tools/u6/xuat.py`.

## Cách đọc

- **Đọc**: trang truyện, tối đa 2 câu, bé nghe rồi lật trang. **Xem**: trang chỉ xem (cảnh chuyển động, cảnh hài). **Làm**: bé làm việc của trang, làm xong góc lật trang mới hiện.
- Mỗi dòng lời: người nói, câu tiếng Anh, rồi câu tiếng Việt in nghiêng. Từ mới của màn nằm giữa hai dấu sao trong file màn và được tô trên màn hình.
- "→ Bé …" là một lần bé làm. Trước mỗi lần bé làm có tối đa 2 câu (kiểm bằng `tools/u6/kiem_cau.py`).
- "Nếu chọn sai" là câu Chồi chỉ nói khi bé chọn sai lựa chọn đó.

## Đúng, sai chung cho mọi trang Làm (luật phiếu #6, giữ nguyên ở phiếu #14)

- Lựa chọn chạm được ngay khi câu hỏi bắt đầu. Bé chọn đúng trước khi câu hỏi hết: câu hỏi dừng, Chồi khen luôn.
- Bé chọn sai trước khi câu hỏi hết: không tính là sai. Chồi nói "Listen!" rồi đọc lại câu hỏi.
- Bé chọn sai sau khi câu hỏi hết: Chồi nói lựa chọn đó là gì, rồi "Try again!". Sai lần thứ hai: bàn tay tới chỉ đáp án và ở lại đó.
- Bé không làm gì: bàn tay gợi ý hiện theo đồng hồ (kiểu chạm mới 4 giây → thêm 6 → thêm 8 → làm cùng bé; kiểu quen 5,5 → 8 → 10; câu cần nghĩ 8 giây, tay lướt dưới vùng lựa chọn).
- Việc ngoài màn hình (vỗ tay, sờ mũi, giậm chân): không chạm, app chờ vài giây rồi đi tiếp.
- Trang nói vào micro: micro luôn hiện, app phát lại giọng bé. Bé không nói thì Chồi nói cùng bé một lần rồi đi tiếp.
- Trang ký tên (cuối mỗi màn): bé tô cả tên mình lên tấm vé, từng chữ in hoa, từng nét một, bắt đầu từ chấm xanh (nối từ Unit 5: chữ ký đã lớn dần từ chữ đầu thành cả tên). Tên có dấu thì tô chữ không dấu, nhiều nhất 6 chữ. Chồi không đọc tên bé.
- Trang "bé tự chọn" ("I go to school by ___."): chọn xe nào cũng đúng; Chồi nói câu với chiếc xe bé chọn, rồi bé nói vào micro.

## Các màn

| Màn | Tên | Số trang (Đọc / Xem / Làm) | Học gì | File |
|---|---|---|---|---|
| 0 | Sân chơi buổi sáng · The Playground | 15 (5 / 2 / 8) | 🟡 tên xe quen: car, bus, bike, motorbike · ⭐ xếp thứ tự một chuyến đi: first, next, last | [man-00-san-choi.md](man-00-san-choi.md) |
| 1 | Ngã tư · The Crossroads | 15 (5 / 2 / 8) | ⭐ nhanh / chậm: "It is fast. It is slow." · ➕ truck; "It goes on the road." | [man-01-nga-tu.md](man-01-nga-tu.md) |
| 2 | Xe buýt số 8 · Bus Number Eight | 15 (5 / 2 / 8) | ⭐ gộp hai nhóm, tổng đến 10 (5 + 2 đếm tất cả; 7 + 3 chọn số) · ➕ tô số 1–5 đúng điểm bắt đầu | [man-02-xe-buyt.md](man-02-xe-buyt.md) |
| 3 | Nhà ga · The Station | 15 (5 / 2 / 8) | ⭐ train; "It goes on the track." · ➕ tô số 6–10 | [man-03-nha-ga.md](man-03-nha-ga.md) |
| 4 | Đường hầm · The Tunnel | 15 (5 / 2 / 8) | ⭐ phần còn thiếu: có 3, 4, 5 toa, thấy mấy toa, mấy toa đang trốn trong hầm · ➕ đếm miệng 11–20 | [man-04-duong-ham.md](man-04-duong-ham.md) |
| 5 | Bến sông · The River Landing | 15 (5 / 2 / 8) | ⭐ boat; "It goes in the water."; xếp xe: trên đường hay dưới nước · ➕ bằng nhau / không bằng nhau | [man-05-ben-song.md](man-05-ben-song.md) |
| 6 | Xuôi dòng sông · Down the River | 15 (5 / 2 / 8) | ⭐ plane, helicopter; "It goes in the sky."; xếp xe: trên đường, dưới nước, trên trời · ➕ wheels, wings, engine: "It has ___." | [man-06-tren-song.md](man-06-tren-song.md) |
| 7 | Bến cảng · The Dock | 15 (5 / 2 / 8) | ⭐ xếp khối: lăn được, chồng được, mặt phẳng (thùng hộp, dưa hấu tròn, lon sữa) · ➕ "because": trả lời câu hỏi "Why?" | [man-07-ben-cang.md](man-07-ben-cang.md) |
| 8 | Đường ven biển · The Coast Road | 15 (5 / 2 / 8) | ⭐ 12 chữ đã học, hỏi lẫn (s a t p · d g c m · i n o k) · ➕ ghi chữ đầu cho hình vẽ (car: c, train: t, plane: p, motorbike: m) | [man-08-duong-bien.md](man-08-duong-bien.md) |
| 9 | Vịnh Dương Xỉ lúc hoàng hôn · Fern Cove at Sunset | 15 (5 / 2 / 8) | ⭐ kể lại chuyến đi bằng thẻ tranh (các tấm vé): xếp thứ tự, chạm từng tấm để kể, rồi tự nói · ➕ "I go to ___ by ___." | [man-09-vinh.md](man-09-vinh.md) |
| 10 | Đêm Đom Đóm · The Firefly Night | 12 trang cố định + 2 trong 11 trạm theo dữ liệu | đếm tiếp tới 20 và "I feel proud"), 2 trạm chọn theo dữ liệu của bé (những điều bé chọn sai nhiều nhất trong Màn 0–9; chưa có dữ liệu: | [man-10-dem-dom-dom.md](man-10-dem-dom-dom.md) |

Màn 0–9 cộng lại: 150 trang (50 Đọc, 20 Xem, 80 Làm).
