# Hướng A · Cuốn sách trên đường về: truyện chia trang

Các file trong thư mục này do `tools/u7/xuat.py` viết ra từ chính dữ liệu màn của bản thử (`u7-thu/src/man-NN.js`), nên lời ở đây luôn trùng với lời trong app. Sửa lời thì sửa trong file màn, rồi chạy `python3 tools/u7/build.py && python3 tools/u7/xuat.py`.

## Cách đọc

- **Đọc**: trang truyện, tối đa 2 câu, bé nghe rồi lật trang. **Xem**: trang chỉ xem (cảnh chuyển động, cảnh hài). **Làm**: bé làm việc của trang, làm xong góc lật trang mới hiện.
- Mỗi dòng lời: người nói, câu tiếng Anh, rồi câu tiếng Việt in nghiêng. Từ mới của màn nằm giữa hai dấu sao trong file màn và được tô trên màn hình.
- "→ Bé …" là một lần bé làm. Trước mỗi lần bé làm có tối đa 2 câu (kiểm bằng `tools/u7/kiem_cau.py`).
- "Nếu chọn sai" là câu Chồi chỉ nói khi bé chọn sai lựa chọn đó.

## Đúng, sai chung cho mọi trang Làm (luật phiếu #6, giữ nguyên ở phiếu #15)

- Lựa chọn chạm được ngay khi câu hỏi bắt đầu. Bé chọn đúng trước khi câu hỏi hết: câu hỏi dừng, Chồi khen luôn.
- Bé chọn sai trước khi câu hỏi hết: không tính là sai. Chồi nói "Listen!" rồi đọc lại câu hỏi.
- Bé chọn sai sau khi câu hỏi hết: Chồi nói lựa chọn đó là gì, rồi "Try again!". Sai lần thứ hai: bàn tay tới chỉ đáp án và ở lại đó.
- Bé không làm gì: bàn tay gợi ý hiện theo đồng hồ (kiểu chạm mới 4 giây → thêm 6 → thêm 8 → làm cùng bé; kiểu quen 5,5 → 8 → 10; câu cần nghĩ 8 giây, tay lướt dưới vùng lựa chọn).
- Việc ngoài màn hình (vỗ tay, sờ mũi, giậm chân): không chạm, app chờ vài giây rồi đi tiếp.
- Trang nói vào micro: micro luôn hiện, app phát lại giọng bé. Bé không nói thì Chồi nói cùng bé một lần rồi đi tiếp.
- Trang ký tên (Màn 0): bé tô chữ đầu của tên mình lên bìa sách, từng nét một, bắt đầu từ chấm xanh (thói quen nối từ Unit 3, 4). Chồi không đọc tên bé.
- Trang "My Book: tranh": bé chạm hình dán (chạm lần nữa thì gỡ ra), hoặc vẽ bằng bút màu, hoặc cả hai; có cục tẩy. Không có đúng sai. Dấu tích xanh hiện khi trang đã có ít nhất một hình dán hoặc vài nét vẽ.
- Trang "My Book: câu": bé chọn một trong ba thẻ câu (chọn gì cũng được), bạn nhỏ đọc câu đó, rồi bé nói vào micro; app phát lại và giữ giọng bé cho buổi trình bày. Không có micro hoặc bé không nói: câu bé chọn vẫn được ghi vào trang, buổi trình bày sẽ do giọng của app đọc.
- Trang thử thách (có chữ "Thử thách" ở góc): ngôi sao và góc lật trang hiện cùng lúc. Bé chạm ngôi sao thì làm bài và nhận một ngôi sao thử thách; bé lật trang thì đi tiếp, không mất gì.
- Trạm theo dữ liệu: mỗi màn 1–6 có một trạm của unit đó, Màn 7 có ba trạm, Màn 8 có một trạm; app chọn theo những điều bé hay sai. File này in đủ mọi trạm có thể gặp.

## Các màn

| Màn | Tên | Số trang (Đọc / Xem / Làm) | Học gì | File |
|---|---|---|---|---|
| 0 | Buổi sáng ở Vịnh Dương Xỉ · Morning at Fern Cove | 16 (5 / 3 / 8) | 📖 ý tưởng làm "My Book" và làm bìa: tên bé, chữ đầu của tên, màu bìa, một hình dán | [man-00-vinh-sang.md](man-00-vinh-sang.md) |
| 1 | Lên xe tải · All Aboard the Truck | 15 (5 / 2 / 8), trong đó 1 trạm theo dữ liệu | 📖 My Book trang 1: "I feel ___." · ⭐ thử thách (tuỳ chọn): thấy bạn buồn thì giúp (FEEL.06) | [man-01-xe-tai.md](man-01-xe-tai.md) |
| 2 | Thuyền trên sông · A Boat on the River | 15 (5 / 2 / 8), trong đó 1 trạm theo dữ liệu | 📖 My Book trang 2: "I see with my eyes." · ⭐ thử thách (tuỳ chọn): ghép âm c-a-t = cat (PH.12) | [man-02-thuyen.md](man-02-thuyen.md) |
| 3 | Bữa trưa ở nhà ga · Lunch at the Station | 15 (5 / 2 / 8), trong đó 1 trạm theo dữ liệu | 📖 My Book trang 3: "I like ___." · ⭐ thử thách (tuỳ chọn): món từ cây hay từ con vật (FOOD.06) · xếp hai nhóm, nhóm nào nhiều hơn (SORT.07) | [man-03-nha-ga.md](man-03-nha-ga.md) |
| 4 | Ga Nông Trại · Farm Station | 15 (5 / 2 / 8), trong đó 1 trạm theo dữ liệu | 📖 My Book trang 4: "It lives in the ___." · ⭐ thử thách (tuỳ chọn): lông mao, lông vũ, vảy (ANIM.06) | [man-04-ga-nong-trai.md](man-04-ga-nong-trai.md) |
| 5 | Khu vườn ở sân chơi · The Garden at the Playground | 15 (5 / 2 / 8), trong đó 1 trạm theo dữ liệu | 📖 My Book trang 5: "A plant needs ___." · ⭐ thử thách (tuỳ chọn): thời tiết, mưa giúp cây (PLANT.06) · mẫu ABC (SORT.08) | [man-05-khu-vuon.md](man-05-khu-vuon.md) |
| 6 | Xe buýt tới nhà hát · The Bus to the Theatre | 15 (5 / 2 / 8), trong đó 1 trạm theo dữ liệu | 📖 My Book trang 6: "I go to school by ___." · ⭐ thử thách (tuỳ chọn): đếm 11–20 đồ vật (NUM.17, NUM.15) · kể chuyện số "Three and two make five." (ADD.07) | [man-06-xe-buyt.md](man-06-xe-buyt.md) |
| 7 | Tổng duyệt ở nhà hát · Getting Ready at the Theatre | 15 (5 / 2 / 8), trong đó 3 trạm theo dữ liệu | 📊 3 trạm bé cần nhất trong các trạm của cả năm (bản thử: ?yeu=dem,van,truoc-sau; không có dữ liệu: dem, van, truoc-sau) | [man-07-tong-duyet.md](man-07-tong-duyet.md) |
| 8 | Đêm diễn · The Big Show | 16 (5 / 3 / 8), trong đó 1 trạm theo dữ liệu | 📖 Show my family: bé cầm iPad, lật từng trang "My Book", app phát lại câu bé đã nói (LS.10, có huy hiệu) · 📊 thêm 1 trạm theo dữ liệu của bé trước giờ diễn | [man-08-dem-dien.md](man-08-dem-dien.md) |

Màn 0–8 cộng lại: 137 trang (45 Đọc, 20 Xem, 72 Làm), mỗi màn 15 hoặc 16 trang, đúng khung Đọc 5 / Xem 2–3 / Làm 7–8.
