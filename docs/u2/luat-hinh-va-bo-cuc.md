# Luật hình và bố cục (rút ra từ góp ý của Minh, 24/12/2026)

Áp dụng cho Unit 2 và các unit sau. Minh chơi bản thử Unit 2 sáng 24/12 và góp ý: hình đè lên nhau, nhìn rối; bập bênh không chạm tam giác; đá qua suối trông như bay; ô gợi ý hiện mãi. Các luật dưới đây đã được áp dụng cho cả 11 màn của Unit 2. Hình nằm ở `tools/u2/ve_3.py`, bố cục nằm trong `u2-thu/src/man-NN.js`.

## 1. Đúng vật lý

- Thứ gì cũng tì lên một thứ đỡ nó: đất, nước, mặt bàn, cành cây, đầu cọc. Không có thứ gì lơ lửng, trừ thứ đang bay (Polly lúc vỗ cánh, bướm, bong bóng, pháo hoa).
- Bập bênh: tấm ván tì lên đỉnh tam giác; đầu nặng chúi xuống chạm đất; đồ vật nằm trên mặt ván và nghiêng theo ván.
- Đá bước qua suối nằm trong nước: nửa dưới chìm, quanh đá có vòng sóng. Đá không nằm trên bờ, không che ai.
- Polly lúc không bay thì đậu: trên nóc cổng, trên đầu cọc cầu, trên quai giỏ, trên bụi hồng, trên vách gỗ, trên tảng đá, hoặc đứng dưới đất.
- Đồ cầm trên tay thì nằm đúng chỗ bàn tay (sổ của Ben, tấm ván của Lam).
- Hàng rào hở đúng chỗ cái cổng. Cọc cầu cắm vào bờ. Mặt cầu ngang bằng mặt bờ.

## 2. Mỗi chỗ một thứ, không hình nào đè hình nào

Nền của mọi cảnh chia ba dải (khung 200 × 140):

| Dải | Chỗ | Có gì |
|---|---|---|
| Trên | y dưới 40 | Trời (hoặc tán lá, vòm hang) và một đám mây ở góc trái. Để dành cho thẻ chọn, nhãn từ, ô số. |
| Giữa | y 40–88 | Cảnh xa, nhạt. Hàng rào, vách gỗ, dây đèn lồng nằm ở đây. |
| Dưới | y 88–140 | Chỗ chơi. Nền không vẽ đồ vật nào. Các bạn và đồ vật của trang đứng ở đây. |

- Các bạn rộng 15% khung, đứng cách đáy 4%, cách nhau ít nhất 14%. Như vậy đầu các bạn nằm dưới chân hàng rào, không ai che ai.
- Đồ vật của trang đứng ở chỗ trống giữa các bạn. Đồ để chạm cách nhau ít nhất 10,2% bề ngang (đủ 64 px trên iPad mini).
- Cảnh cận (một bạn thật to, một đồ vật thật to) dùng nền trơn: chỉ trời và đất (tên nền có đuôi `-tron`).
- Trang đếm và trang kéo thả dùng cảnh cận của chính nơi đó (suối: `bo-suoi-gan`, cầu: `cau-day-gan`): đồ vật to, cách nhau, không có ai đứng chen vào.
- Thẻ chọn nằm ở dải trên. Riêng cảnh đỉnh đồi (cái cây cao tới dải trên) thì thẻ nằm dưới, chỗ cỏ trống.
- Tên của các bạn không hiện dưới chân nữa (các bạn đã quen từ Unit 1); số trang nằm ở góc dưới bên trái, ngoài chỗ chơi.

Những chỗ hình được phép chạm nhau, và phải khai báo trong file màn:

- Thứ này nằm trên, nằm trong, đậu trên, được cầm bởi thứ kia: ghi `on:'id của thứ kia'` (dâu trên thảm, sổ trên tay Ben, Polly trên nóc cổng). `on:'nen'` là tì lên một thứ thuộc nền (hàng rào, cọc cầu, mặt nước).
- Trang mà hình đè nhau chính là bài học (phía trước, phía sau) hoặc là trò đùa của cảnh hài: ghi `de:'lý do'` ở trang đó.

## 3. Bé chạm vào đâu thì chính chỗ đó sáng lên

- Cạnh và đỉnh của một hình là những hình riêng đặt đúng lên mép tấm ván. Bé chạm cạnh nào thì cạnh đó sáng vàng; chạm đỉnh nào thì đỉnh đó hiện chấm vàng. Không dùng ô vuông để đánh dấu chỗ chạm.
- "Chạm vào một cạnh dài": cạnh trên và cạnh dưới đều đúng (một lượt hỏi có thể có nhiều đáp án đúng: `oks`).
- Bộ phận trên người (vai, đầu gối, ngón tay…): ở trang giới thiệu, chỗ cần chạm sáng lên rồi bé chạm. Ở các trang ôn không có vòng đánh dấu; bé chạm trượt ra chỗ khác trên người bạn thì Chồi nói "Try again!".

## 4. Ô gợi ý chỉ hiện ở lượt giới thiệu

- Trang nào giới thiệu một kiểu đặt chỗ mới thì ghi `guide:1`: ô nét đứt (chỗ đặt) và vòng trắng (chỗ chạm) hiện ra. Ngay sau lượt làm đúng đầu tiên, các ô biến mất; những lượt sau bé tự làm.
- Unit 2 có ba trang như vậy: đặt viên đá vào chỗ hở (Màn 1), phía trước và phía sau Lam (Màn 4), bên cạnh và ở giữa (Màn 8). Mọi trang ôn về sau không có ô.
- Chỗ đặt là đồ vật thật khi có thể: cái khay, cái đĩa, cái bình hoa. Khi không có ô, bé kéo đồ tới gần chỗ đúng thì chỗ đó sáng viền vàng và đồ tự hút vào (luật kéo thả của phiếu #1).
- Bé đặt sai hai lần thì ô của chỗ đúng hiện ra và bàn tay chỉ vào đó.

## 5. Kiểm bằng máy trước khi giao

```bash
python3 tools/u2/chup.py --out /tmp/chup --to    # chụp mọi trang lúc bé đang làm và lúc trang xong, ghép thành tờ để xem bằng mắt
```

`chup.py` in ra từng cặp hình đè nhau (theo khung vừa khít nét vẽ) mà không được khai báo `on` hay `de`. Kết quả phải là 0 cặp. Sau đó vẫn phải xem các tờ ghép bằng mắt: máy không thấy được hình trong nền đè nhau, cũng không thấy được thứ gì đang lơ lửng.
