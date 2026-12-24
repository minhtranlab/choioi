# Hướng A · Theo dòng nước về nhà: truyện chia trang

Các file trong thư mục này do `tools/u4/xuat.py` viết ra từ chính dữ liệu màn của bản thử (`u4-thu/src/man-NN.js`), nên lời ở đây luôn trùng với lời trong app. Sửa lời thì sửa trong file màn, rồi chạy `python3 tools/u4/build.py && python3 tools/u4/xuat.py`.

## Cách đọc

- **Đọc**: trang truyện, tối đa 2 câu, bé nghe rồi lật trang. **Xem**: trang chỉ xem (cảnh chuyển động, cảnh hài). **Làm**: bé làm việc của trang, làm xong góc lật trang mới hiện.
- Mỗi dòng lời: người nói, câu tiếng Anh, rồi câu tiếng Việt in nghiêng. Từ mới của màn nằm giữa hai dấu sao trong file màn và được tô trên màn hình.
- "→ Bé …" là một lần bé làm. Trước mỗi lần bé làm có tối đa 2 câu (kiểm bằng `tools/u4/kiem_cau.py`).
- "Nếu chọn sai" là câu Chồi chỉ nói khi bé chọn sai lựa chọn đó.

## Đúng, sai chung cho mọi trang Làm (luật phiếu #6, giữ nguyên ở phiếu #9)

- Lựa chọn chạm được ngay khi câu hỏi bắt đầu. Bé chọn đúng trước khi câu hỏi hết: câu hỏi dừng, Chồi khen luôn.
- Bé chọn sai trước khi câu hỏi hết: không tính là sai. Chồi nói "Listen!" rồi đọc lại câu hỏi.
- Bé chọn sai sau khi câu hỏi hết: Chồi nói lựa chọn đó là gì, rồi "Try again!". Sai lần thứ hai: bàn tay tới chỉ đáp án và ở lại đó.
- Bé không làm gì: bàn tay gợi ý hiện theo đồng hồ (kiểu chạm mới 4 giây → thêm 6 → thêm 8 → làm cùng bé; kiểu quen 5,5 → 8 → 10; câu cần nghĩ 8 giây, tay lướt dưới vùng lựa chọn).
- Việc ngoài màn hình (vỗ tay, sờ mũi, giậm chân): không chạm, app chờ vài giây rồi đi tiếp.
- Trang nói vào micro: micro luôn hiện, app phát lại giọng bé. Bé không nói thì Chồi nói cùng bé một lần rồi đi tiếp.
- Trang ký tên (cuối mỗi màn): bé tô chữ đầu của tên mình lên thẻ bạn thú, từng nét một, bắt đầu từ chấm xanh (thói quen nối từ Unit 3). Chồi không đọc tên bé.

## Các màn

| Màn | Tên | Số trang (Đọc / Xem / Làm) | Học gì | File |
|---|---|---|---|---|
| 0 | Sân chơi lúc sáng sớm · The Playground at Dawn | 15 (4 / 2 / 9) | ⭐ tiếng kêu của con vật quen: dog (woof), cat (meow), bird (tweet) · ➕ lượt lời · 🟡 tên dog, cat, bird, fish | [man-00-san-choi.md](man-00-san-choi.md) |
| 1 | Cổng nông trại · The Farm Gate | 14 (3 / 2 / 9) | ⭐ con vật nông trại và tiếng kêu: cow, pig, horse, duck; "It lives on the farm." · ➕ âm /d/, chữ d (dog, duck), tô chữ d | [man-01-nong-trai.md](man-01-nong-trai.md) |
| 2 | Chuồng ngựa · The Barn | 14 (2 / 2 / 10) | ⭐ đếm ra theo yêu cầu: "Give me 7" · ➕ first, then, last (ba bước cho ăn) | [man-02-chuong.md](man-02-chuong.md) |
| 3 | Sân kho · The Barnyard | 14 (2 / 2 / 10) | ⭐ ball, box, can (khối cầu, khối hộp, khối trụ) · ➕ âm /c/, chữ c (cow, cat, can), tô chữ c | [man-03-san-kho.md](man-03-san-kho.md) |
| 4 | Cái ao · The Pond | 15 (4 / 1 / 10) | ⭐ con vật ở ao: frog, fish, duck; "It lives in the pond."; nông trại hay ao · ➕ đếm lùi từ 5 | [man-04-ao.md](man-04-ao.md) |
| 5 | Bờ lau · The Reeds | 15 (4 / 2 / 9) | ⭐ gộp hai nhóm, tổng đến 5 (đếm tất cả) · ➕ âm /g/, chữ g (goose, goat), tô chữ g | [man-05-bo-lau.md](man-05-bo-lau.md) |
| 6 | Khu rừng · The Forest | 15 (3 / 2 / 10) | ⭐ con vật trong rừng: monkey, snake, elephant, lion; "It lives in the forest." · ➕ âm /m/, chữ m (monkey), tô chữ m | [man-06-rung.md](man-06-rung.md) |
| 7 | Ngã ba trong rừng · The Crossroads | 15 (3 / 2 / 10) | ⭐ "It has ___. It can ___." (wings, tail, legs; fly, swim, hop) · ➕ hình nào, chữ đầu nào (trong các chữ đã học) | [man-07-nga-ba.md](man-07-nga-ba.md) |
| 8 | Bãi biển · The Beach | 16 (3 / 2 / 11) | ⭐ xếp số 1–10 theo thứ tự (1–5, rồi 6–10) · ➕ con vật ở biển: fish, crab, turtle; "It lives in the ocean." | [man-08-bai-bien.md](man-08-bai-bien.md) |
| 9 | Vịnh Dương Xỉ · Fern Cove | 16 (3 / 3 / 10) | ⭐ con vật ăn gì, đi thế nào (eats · flies, swims, hops) · ➕ nhóm bằng nhau: 2 nhóm 3 | [man-09-vinh.md](man-09-vinh.md) |
| 10 | Tiệc bên vịnh · Party at the Cove | 12 trang cố định + 2 trong 11 trạm theo dữ liệu | 2 trạm chọn theo dữ liệu của bé (những điều bé chọn sai nhiều nhất trong Màn 0–9; chưa có dữ liệu: nơi sống + đếm ra). Cuối: hát, "I feel proud.", túi hạt giống. | [man-10-tiec.md](man-10-tiec.md) |

Màn 0–9 cộng lại: 149 trang (31 Đọc, 20 Xem, 98 Làm).
