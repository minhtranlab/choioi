# Hướng A · Dấu chân trên đồi: truyện chia trang

Các file trong thư mục này do `tools/u2/xuat.py` viết ra từ chính dữ liệu màn của bản thử (`u2-thu/src/man-NN.js`), nên lời ở đây luôn trùng với lời trong app. Sửa lời thì sửa trong file màn, rồi chạy `python3 tools/u2/build.py && python3 tools/u2/xuat.py`.

## Cách đọc

- **Đọc**: trang truyện, tối đa 2 câu, bé nghe rồi lật trang. **Xem**: trang chỉ xem (cảnh chuyển động, cảnh hài). **Làm**: bé làm việc của trang, làm xong góc lật trang mới hiện.
- Mỗi dòng lời: người nói, câu tiếng Anh, rồi câu tiếng Việt in nghiêng. Từ mới của màn nằm giữa hai dấu sao trong file màn và được tô trên màn hình.
- "→ Bé …" là một lần bé làm. Trước mỗi lần bé làm có tối đa 2 câu (kiểm bằng `tools/u2/kiem_cau.py`).
- "Nếu chọn sai" là câu Chồi chỉ nói khi bé chọn sai lựa chọn đó.

## Đúng, sai chung cho mọi trang Làm (luật phiếu #6)

- Lựa chọn chạm được ngay khi câu hỏi bắt đầu. Bé chọn đúng trước khi câu hỏi hết: câu hỏi dừng, Chồi khen luôn.
- Bé chọn sai trước khi câu hỏi hết: không tính là sai. Chồi nói "Listen!" rồi đọc lại câu hỏi.
- Bé chọn sai sau khi câu hỏi hết: Chồi nói lựa chọn đó là gì, rồi "Try again!". Sai lần thứ hai: bàn tay tới chỉ đáp án và ở lại đó.
- Bé không làm gì: bàn tay gợi ý hiện theo đồng hồ (kiểu chạm mới 4 giây → thêm 6 → thêm 8 → làm cùng bé; kiểu quen 5,5 → 8 → 10; câu cần nghĩ 8 giây, tay lướt dưới vùng lựa chọn).
- Việc ngoài màn hình (vỗ tay, sờ mũi, giậm chân): không chạm, app chờ vài giây rồi đi tiếp.
- Trang nói vào micro: micro luôn hiện, app phát lại giọng bé. Bé không nói thì Chồi nói cùng bé một lần rồi đi tiếp.
- Trang tìm tên: lần đầu chỉ có tên bé; những lần sau tên bé nằm giữa hai tên khác. Chồi không đọc tên bé.

## Các màn

| Màn | Tên | Số trang (Đọc / Xem / Làm) | Học gì | File |
|---|---|---|---|---|
| 0 | Sân chơi · The Playground | 16 (4 / 2 / 10) | ⭐ shoulder, knee, toe · 🟡 bộ phận chính (head, arm, leg) · 🔁 đếm đến 5 · vui/buồn/giận · kẻ đường thẳng | [man-00-san-choi.md](man-00-san-choi.md) |
| 1 | Bờ suối · The Stream | 15 (5 / 2 / 8) | ⭐ đếm 6–7 · ➕ nét tròn, cong, zigzag · 🟡 thêm một (5 → 6, ở đây 6 → 7) · 🔁 vai/gối/ngón chân · đếm miệng đến 10 · nhìn nhanh 1–3 | [man-01-bo-suoi.md](man-01-bo-suoi.md) |
| 2 | Khu rừng · The Forest | 15 (5 / 2 / 8) | ⭐ nặng/nhẹ · ➕ nóng/lạnh · 🔁 đếm 8 rải rác · nét (zigzag, tròn) · to/nhỏ · sợ | [man-02-rung.md](man-02-rung.md) |
| 3 | Cổng gỗ cũ · The Old Gate | 16 (4 / 2 / 10) | ⭐ cạnh và góc (cạnh dài, cạnh ngắn) · ➕ sờ bằng tay, bằng da (touch, skin) · sần/trơn · 🔁 nặng/nhẹ · nóng/lạnh · các hình · "I feel ___" | [man-03-cong-go.md](man-03-cong-go.md) |
| 4 | Cầu dây · The Rope Bridge | 15 (4 / 2 / 9) | ⭐ elbow, finger · ➕ trước/sau (in front of, behind) · 🔁 cạnh/góc · sần/trơn · đếm 9 · in/on/under | [man-04-cau-day.md](man-04-cau-day.md) |
| 5 | Bãi cỏ picnic · The Picnic Meadow | 15 (4 / 2 / 9) | ⭐ nếm bằng lưỡi (tongue) · ➕ chia đều · 🔁 elbow/finger · trước/sau · đếm 10 · mặt số 1–5 (số trên đĩa) | [man-05-bai-co.md](man-05-bai-co.md) |
| 6 | Đồi hoa · The Flower Hill | 14 (4 / 2 / 8) | ⭐ ngửi bằng mũi (nose) · ➕ vần (nose, rose, toes) · 🔁 nếm · chia đều · thêm một · "They are all ___" | [man-06-doi-hoa.md](man-06-doi-hoa.md) |
| 7 | Thác nước · The Waterfall | 16 (5 / 2 / 9) | ⭐ nghe bằng tai, to tiếng/khẽ (hear · loud, quiet) · ➕ âm đầu · 🔁 ngửi · vần · phân biệt âm thanh · excited/surprised | [man-07-thac.md](man-07-thac.md) |
| 8 | Chòi ngắm · The Lookout | 15 (4 / 2 / 9) | ⭐ nhìn bằng mắt (see) · ➕ bên cạnh, ở giữa (next to, between) · 🔁 to tiếng/khẽ · âm đầu · trước/sau · mặt số 1–5 · sáng/chiều/tối | [man-08-choi-ngam.md](man-08-choi-ngam.md) |
| 9 | Gặp Pip · Meeting Pip | 14 (4 / 2 / 8) | ⭐ việc nào dùng giác quan nào · ➕ lệnh hai bước · 🔁 nhìn · bên cạnh/ở giữa · dài/ngắn · "They are all ___" | [man-09-gap-pip.md](man-09-gap-pip.md) |
| 10 | Đêm hội ở Sân chơi · Party Night | 12 trang cố định + 2 trong 11 trạm theo dữ liệu | 2 trạm chọn theo dữ liệu của bé (những điều bé chọn sai nhiều nhất trong Màn 0–9; chưa có dữ liệu: giác quan + đếm). Cuối: nhảy, "I feel proud." | [man-10-dem-hoi.md](man-10-dem-hoi.md) |

Màn 0–9 cộng lại: 151 trang (43 Đọc, 20 Xem, 88 Làm).
