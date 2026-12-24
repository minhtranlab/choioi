# Hướng A · Thực đơn của Pip: truyện chia trang

Các file trong thư mục này do `tools/u3/xuat.py` viết ra từ chính dữ liệu màn của bản thử (`u3-thu/src/man-NN.js`), nên lời ở đây luôn trùng với lời trong app. Sửa lời thì sửa trong file màn, rồi chạy `python3 tools/u3/build.py && python3 tools/u3/xuat.py`.

## Cách đọc

- **Đọc**: trang truyện, tối đa 2 câu, bé nghe rồi lật trang. **Xem**: trang chỉ xem (cảnh chuyển động, cảnh hài). **Làm**: bé làm việc của trang, làm xong góc lật trang mới hiện.
- Mỗi dòng lời: người nói, câu tiếng Anh, rồi câu tiếng Việt in nghiêng. Từ mới của màn nằm giữa hai dấu sao trong file màn và được tô trên màn hình.
- "→ Bé …" là một lần bé làm. Trước mỗi lần bé làm có tối đa 2 câu (kiểm bằng `tools/u3/kiem_cau.py`).
- "Nếu chọn sai" là câu Chồi chỉ nói khi bé chọn sai lựa chọn đó.
- Người lớn trong truyện: cô Ba (sạp trái cây), dì Sáu (hàng rau), bác Tư (xe trái cây), cô Năm (xe bánh mì), mẹ Na. Pip không nói, chỉ kêu "pip".

## Đúng, sai chung cho mọi trang Làm (luật phiếu #6 và #7)

- Lựa chọn chạm được ngay khi câu hỏi bắt đầu. Bé chọn đúng trước khi câu hỏi hết: câu hỏi dừng, Chồi khen luôn.
- Bé chọn sai trước khi câu hỏi hết: không tính là sai. Chồi nói "Listen!" rồi đọc lại câu hỏi.
- Bé chọn sai sau khi câu hỏi hết: Chồi nói lựa chọn đó là gì, rồi "Try again!". Sai lần thứ hai: bàn tay tới chỉ đáp án và ở lại đó.
- Bé chạm sai dồn dập: các cú chạm sai trong khoảng 1,5 giây (và những cú chạm lúc Chồi đang trả lời) chỉ tính là một lần sai và chỉ được trả lời một lần. Một cú chạm đúng lọt vào giữa loạt chạm đó (cách cú chạm sai dưới 0,7 giây) chưa được tính, để bé không qua bài bằng cách gõ lung tung.
- Bé không làm gì: bàn tay gợi ý hiện theo đồng hồ (kiểu chạm mới 4 giây → thêm 6 → thêm 8 → làm cùng bé; kiểu quen 5,5 → 8 → 10; câu cần nghĩ 8 giây, tay lướt dưới vùng lựa chọn).
- Việc ngoài màn hình (vỗ tay, sờ mũi, giậm chân): không chạm, app chờ vài giây rồi đi tiếp.
- Trang nói vào micro: micro luôn hiện, app phát lại giọng bé. Bé không nói thì Chồi nói cùng bé một lần rồi đi tiếp.
- Trang tìm tên (Màn 0): chỉ có tên bé. Từ Màn 1, trang cuối mỗi màn là trang ký tên: bé tô chữ đầu của tên mình lên thẻ món ăn; ba lần đầu có nét đứt, sau đó chỉ còn chữ mờ và chấm xanh. Chồi không đọc tên bé.
- Trang tô chữ: bé di ngón tay theo chữ, bắt đầu từ chấm xanh, từng nét một, đúng chiều. Trang vẽ: vẽ gì cũng đúng, bé chạm dấu tích xanh khi xong.
- Trang "I like": bé chọn món nào cũng đúng, rồi nói cả câu vào micro.

## Các màn

| Màn | Tên | Số trang (Đọc / Xem / Làm) | Học gì | File |
|---|---|---|---|---|
| 0 | Sân chơi, buổi sáng · Good Morning, Pip! | 16 (4 / 3 / 9) | ⭐ hỏi "What is this?" · 🟡 apple, banana, orange, grapes · 🔁 đếm 10 đồ vật (U2) · nếm bằng lưỡi (U2) · mặt số 1–5 (U1) · vui/buồn (U1) · tìm tên mình (U2) | [man-00-san-choi.md](man-00-san-choi.md) |
| 1 | Sạp trái cây của cô Ba · The Fruit Stall | 16 (2 / 3 / 11) | ⭐ mặt số 6, 7 · ➕ chữ s: âm đầu và nét viết · 🔁 "What is this?" · tên trái cây · đếm 6–7 (U2) · âm đầu của từ (U2) · nét cong (U2) | [man-01-sap-trai-cay.md](man-01-sap-trai-cay.md) |
| 2 | Trong chợ · Inside the Market | 15 (2 / 3 / 10) | ⭐ xếp nhóm: fruit, vegetable, drinks · ➕ nói vật ở đâu · 🟡 carrot, milk, water, juice · 🔁 mặt số 6–7, bước tiếp số 8 · chữ s · bên cạnh/ở giữa/trước/sau (U2) · "They are all ___" (U1) · in/on/under (U1) | [man-02-trong-cho.md](man-02-trong-cho.md) |
| 3 | Xe trái cây ở cổng chợ · The Fruit Cart | 15 (3 / 1 / 11) | ⭐ vị: sweet, sour, salty · ➕ chữ a: âm đầu và nét viết · 🔁 xếp nhóm · nói vật ở đâu · mặt số 8 · chữ s · việc nào dùng giác quan nào: ngửi, nếm (U2) · nét tròn (U2) | [man-03-xe-trai-cay.md](man-03-xe-trai-cay.md) |
| 4 | Xe bánh mì của cô Năm · The Bread Cart | 15 (3 / 1 / 11) | ⭐ nhiều hơn, ít hơn, bằng nhau (ghép một–một) · 🟡 bread, egg · 🔁 vị · chữ a · bước tiếp: mặt số 9 · chia đều (U2) · nhìn nhanh 1–3 (U1) · "I feel ___" (U1) | [man-04-xe-banh-mi.md](man-04-xe-banh-mi.md) |
| 5 | Ghế đá công viên · The Park Bench | 14 (3 / 1 / 10) | ⭐ kết cấu: crunchy, soft, juicy · ➕ bớt một (one less) · 🔁 nhiều hơn/ít hơn · tên bread, egg · mặt số 9 · bước tiếp: mặt số 10 · thêm một (U2) · nghe to/khẽ (U2) | [man-05-ghe-da.md](man-05-ghe-da.md) |
| 6 | Quán phở · The Noodle Shop | 16 (3 / 1 / 12) | ⭐ "I like ___." / "I don't like ___." · ➕ chữ t: âm đầu và nét viết · 🟡 rice, fish, chicken · 🔁 kết cấu · bớt một · vị · mặt số 10 · "I feel ___" (U1) · kẻ đường thẳng (U2) | [man-06-quan-pho.md](man-06-quan-pho.md) |
| 7 | Siêu thị · The Supermarket | 14 (3 / 1 / 10) | ⭐ ghép mặt số với nhóm đồ vật, 1–10 · ➕ hình quanh ta trong đồ ăn: tròn, vuông, tam giác, chữ nhật · 🔁 "I like ___" · chữ t (lẫn s, a) · tên rice, fish, chicken · cạnh của hình (U2) · vuông khác chữ nhật | [man-07-sieu-thi.md](man-07-sieu-thi.md) |
| 8 | Bếp nhà Na · Na’s Kitchen | 16 (2 / 3 / 11) | ⭐ "Can I have ___, please?" · ➕ chữ p: âm đầu và nét viết (vè Pat-a-cake: "mark it with p") · 🟡 cake · 🔁 ghép số với nhóm · bớt một · hình quanh ta · "What is this?" · lệnh 2 bước (U2) · nóng/lạnh (U2) | [man-08-bep-nha-na.md](man-08-bep-nha-na.md) |
| 9 | Dọn tiệc ở Sân chơi · Setting Up the Party | 16 (2 / 1 / 13) | ⭐ số liền trước, số liền sau (before, after) · ➕ vẽ rồi kể về tranh · 🔁 "Can I have ___, please?" · chữ p (lẫn s, a, t) · bằng nhau/ít hơn · xếp nhóm · nói vật ở đâu · vần (U2) · "I feel proud" | [man-09-don-tiec.md](man-09-don-tiec.md) |
| 10 | Tiệc tối ở Sân chơi · Pip’s Party | 11 trang cố định + 2 trong 9 trạm theo dữ liệu | 4 trạm luôn có: số liền trước/liền sau · vẽ rồi kể · "Can I have ___, please?" · bốn chữ s a t p lẫn nhau. | [man-10-tiec-picnic.md](man-10-tiec-picnic.md) |

Màn 0–9 cộng lại: 153 trang (27 Đọc, 18 Xem, 108 Làm).
