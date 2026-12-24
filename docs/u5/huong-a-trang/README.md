# Hướng A · Hạt to bí ẩn: truyện chia trang

Các file trong thư mục này do `tools/u5/xuat.py` viết ra từ chính dữ liệu màn của bản thử (`u5-thu/src/man-NN.js`), nên lời ở đây luôn trùng với lời trong app. Sửa lời thì sửa trong file màn, rồi chạy `python3 tools/u5/build.py && python3 tools/u5/xuat.py`.

## Cách đọc

- **Đọc**: trang truyện, tối đa 2 câu, bé nghe rồi lật trang. **Xem**: trang chỉ xem (cảnh chuyển động, cảnh hài). **Làm**: bé làm việc của trang, làm xong góc lật trang mới hiện.
- Mỗi dòng lời: người nói, câu tiếng Anh, rồi câu tiếng Việt in nghiêng. Từ mới của màn nằm giữa hai dấu sao trong file màn và được tô trên màn hình.
- "→ Bé …" là một lần bé làm. Trước mỗi lần bé làm có tối đa 2 câu (kiểm bằng `tools/u5/kiem_cau.py`).
- "Nếu chọn sai" là câu Chồi chỉ nói khi bé chọn sai lựa chọn đó.

## Đúng, sai chung cho mọi trang Làm (luật phiếu #6, giữ nguyên ở phiếu #13)

- Lựa chọn chạm được ngay khi câu hỏi bắt đầu. Bé chọn đúng trước khi câu hỏi hết: câu hỏi dừng, Chồi khen luôn.
- Bé chọn sai trước khi câu hỏi hết: không tính là sai. Chồi nói "Listen!" rồi đọc lại câu hỏi.
- Bé chọn sai sau khi câu hỏi hết: Chồi nói lựa chọn đó là gì, rồi "Try again!". Sai lần thứ hai: bàn tay tới chỉ đáp án và ở lại đó.
- Bé không làm gì: bàn tay gợi ý hiện theo đồng hồ (kiểu chạm mới 4 giây → thêm 6 → thêm 8 → làm cùng bé; kiểu quen 5,5 → 8 → 10; câu cần nghĩ 8 giây, tay lướt dưới vùng lựa chọn).
- Việc ngoài màn hình (vỗ tay, sờ mũi, giậm chân): không chạm, app chờ vài giây rồi đi tiếp.
- Trang nói vào micro: micro luôn hiện, app phát lại giọng bé. Bé không nói thì Chồi nói cùng bé một lần rồi đi tiếp.
- Trang ký tên (cuối mỗi màn): bé tô tên mình lên trang nhật ký, từng nét một, bắt đầu từ chấm xanh. Màn 0–4 tô chữ đầu (thói quen nối từ Unit 3, 4), Màn 5–7 tô hai chữ đầu, Màn 8 và 9 tô cả tên. Chồi không đọc tên bé.
- Trang tách thành hai phần: bé kéo mọi thứ vào hai chỗ, cách nào cũng đúng miễn chỗ nào cũng có; Chồi nói lại hai phần ("Two and three make five."). Lượt hai phải là một cách khác; lặp lại cách cũ không tính là sai, Chồi chỉ nhắc thử cách khác.

## Các màn

| Màn | Tên | Số trang (Đọc / Xem / Làm) | Học gì | File |
|---|---|---|---|---|
| 0 | Túi hạt giống · The Seed Bag | 14 (5 / 2 / 7) | ⭐ từ của việc trồng cây: seed, soil, pot; "This is a ___." · 🟡 Mầm: bộ phận của cây: flower, leaf, stem, root | [man-00-tui-hat.md](man-00-tui-hat.md) |
| 1 | Chợ hoa · The Flower Market | 15 (5 / 2 / 8) | ⭐ mẫu AB: chép lại, rồi xếp tiếp (vàng, hồng, vàng, hồng) · ➕ âm đầu và chữ o (orange, octopus), tô chữ o | [man-01-cho-hoa.md](man-01-cho-hoa.md) |
| 2 | Ngày gieo hạt · Planting Day | 15 (5 / 2 / 8) | ⭐ cây cần gì: soil, water, sun; "A plant needs ___." · ➕ tách một nhóm thành hai phần: 4 (chia đều), rồi 5 theo hai cách | [man-02-gieo-hat.md](man-02-gieo-hat.md) |
| 3 | Cái mầm đầu tiên · The First Sprout | 15 (5 / 2 / 8) | ⭐ ghi nhật ký cây: nhìn xem cái gì đổi khác, rồi vẽ lại (PLANT.04) · ➕ âm đầu và chữ n (nest, nose), tô chữ n | [man-03-mam.md](man-03-mam.md) |
| 4 | Cái cây ủ rũ · The Droopy Plant | 15 (5 / 2 / 8) | ⭐ thiếu nước, thiếu ánh sáng thì cây ra sao (PLANT.03); "The plant is ___." · ➕ số còn thiếu trong dãy: trong 1–5, rồi trong 6–10 (NUM.14) | [man-04-u-ru.md](man-04-u-ru.md) |
| 5 | Hàng cây cao · The Tall Trees | 15 (5 / 2 / 8) | ⭐ số nào nhiều hơn, số nào ít hơn: có đồ vật kèm mặt số, rồi chỉ còn mặt số (NUM.13) · ➕ âm đầu và chữ k (kite, key), tô chữ k (hai nét) | [man-05-cay-cao.md](man-05-cay-cao.md) |
| 6 | Pip tới thăm · Pip Comes to Visit | 15 (5 / 2 / 8) | ⭐ cây lớn lên theo thứ tự: seed, sprout, plant; "First a seed, then a sprout." (PLANT.05) · ➕ một số gồm hai phần, gọi tên hai phần: "2 and 3 are parts of 5." (GRP.03) | [man-06-pip-tham.md](man-06-pip-tham.md) |
| 7 | Bạn bù nhìn · The Scarecrow | 15 (5 / 2 / 8) | ⭐ ghép một bức tranh từ các hình và gọi tên hình đã dùng (SHAPE.06) · ➕ âm đầu và chữ i (insect, ink), tô chữ i (hai nét: nét sổ, rồi dấu chấm) | [man-07-bu-nhin.md](man-07-bu-nhin.md) |
| 8 | Hoa nở · The Flower Opens | 14 (5 / 2 / 7) | ⭐ tả một bức tranh bằng hai câu (LS.07): nghe hai câu rồi chọn tranh, rồi tự nói hai câu · ➕ tô cả tên mình lên bìa nhật ký (WR.07) | [man-08-hoa-no.md](man-08-hoa-no.md) |
| 9 | Tiệc vườn · The Garden Party | 11 trang cố định + 2 trong 10 trạm theo dữ liệu | Trạm luôn có: tả tranh bằng hai câu (LS.07) · hình và chữ đầu trong o, n, k, i, rồi tô chữ k · hai phần của 5 · mẫu AB (dây cờ) · "I feel proud" · tô cả tên mình (WR.07). | [man-09-tiec-vuon.md](man-09-tiec-vuon.md) |

Màn 0–8 cộng lại: 133 trang (45 Đọc, 18 Xem, 70 Làm).
