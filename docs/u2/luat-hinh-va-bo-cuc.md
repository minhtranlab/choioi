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
- Micro và ô chữ của trang nói nằm giữa trời. Micro là nút bấm: nó có thể nằm trước cảnh xa (đồi, sợi dây đèn), không nằm trước một bạn hay một đồ vật của trang.
- Mặt trời ban ngày và mặt trăng nằm ở góc trái trên, thay cho đám mây (chòi ngắm ban ngày, sân chơi buổi tối). Mặt trời buổi chiều nằm sát đường chân trời, ở dải giữa.

Những chỗ hình được phép chạm nhau, và phải khai báo trong file màn:

- Thứ này nằm trên, nằm trong, đậu trên, được cầm bởi thứ kia: ghi `on:'id của thứ kia'` (dâu trên thảm, sổ trên tay Ben, Polly trên nóc cổng). `on:'nen'` là tì lên một thứ thuộc nền (hàng rào, cọc cầu, mặt nước).
- Trang mà hình đè nhau chính là bài học (phía trước, phía sau) hoặc là trò đùa của cảnh hài: ghi `de:'lý do'` ở trang đó.

## 2b. Pip cao tới vai Lam (Brain chốt 26/12, áp dụng 27/12)

- Pip là khủng long con: đứng cạnh các bạn thì đỉnh đầu Pip (cả mảnh vỏ trứng trên đầu) chỉ tới vai, tới cằm của Lam. Tính ra bề rộng: **Pip rộng bằng 0,6 lần bề rộng của bạn đứng cạnh** (các bạn rộng 15% thì Pip rộng 9%; bạn 20% thì Pip 12%; bạn 30% thì Pip 18%).
- Cảnh cận có cả Pip và một bạn (Pip ngửi, nghe, nhìn bằng gì; Na vuốt lưng Pip): phóng to cả hai cùng tỉ lệ đó (Na 30%, Pip 18%), không phóng riêng Pip.
- Cảnh cận chỉ có Pip (đuôi dài, tay ngắn) thì Pip to bao nhiêu cũng được. Trang trạm ôn không có bạn nào: Pip 10%, gần bằng Polly (8%).
- Phần của Pip ló ra sau cây, sau đá (đầu, lưng, đuôi) thu nhỏ theo cùng tỉ lệ: đầu ló ra rộng 5,5%, lưng 7%, đuôi 6% ở cảnh cỡ thường. Hai trang nhìn gần qua ống nhòm ở Màn 8 (tảng đá rộng 30%) giữ cỡ cũ.
- Đồ Pip ăn (xoài, dâu) ở trang Pip đứng cạnh thì nhỏ theo Pip; ở trang bé phải chạm vào quả thì quả vẫn to (cảnh cận, không có Pip đứng cạnh).
- Unit 3–7 chưa áp luật này (hàm `PIP` của Unit 3 đang để Pip rộng 19% cạnh các bạn 14%): việc còn lại của phiếu #27.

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

`chup.py` in ra từng cặp hình đè nhau (theo khung vừa khít nét vẽ) mà không được khai báo `on` hay `de`. Kết quả phải là 0 cặp. Sau đó vẫn phải xem các tờ ghép bằng mắt. Máy không thấy được ba loại lỗi: hình trong nền đè nhau; thẻ, nhãn từ, ô chữ nằm trên một hình của nền (ở Unit 2: mặt trời nằm dưới hàng thẻ, nhãn từ nằm trên hàng rào); và thứ gì đang lơ lửng.

## 6. Luật cùng loại Minh đã góp ý ở Unit 1 (vẫn áp dụng)

Minh nhắc: các lỗi kiểu này đã được góp ý ở Unit 1. Đây là những luật cùng loại trong tài liệu thiết kế (Project: `claude/thiet-ke-app-dong-hanh-choi.md`, số mục trong ngoặc). Unit 2 đã được soát lại theo từng dòng; unit sau soát theo danh sách này trước khi giao.

| Luật từ Unit 1 | Ở Unit 2 |
|---|---|
| Vật lý hợp lý: dây nối liền vào đồ được buộc, đồ rơi thì rơi xuống, không ai lơ lửng (86, 94, 79, 119) | Mục 1 ở trên. Sổ nằm trên tay Ben, Polly đậu hoặc đứng, đá nằm trong nước, ếch ngồi trên đá hoặc trên mũ Lam. |
| Đồ đặt trên bàn thì nằm trên mặt bàn (97, 128) | Dâu, bánh, đĩa nằm trên thảm picnic hoặc trên bàn tiệc (`on`). |
| Các bạn cùng cỡ, chân cùng một mặt đất (79, 97) | Các bạn rộng 15%, cùng đứng cách đáy 4%. |
| Đồ cầm trên tay ở ngang bụng, không che mặt; đồ đã đưa thì nằm trên tay người nhận, cùng cỡ (100, 106, 115) | Sổ của Ben, tấm ván của Lam, thẻ manh mối. |
| Polly và bong bóng lời không che mặt bạn nào (70, 122) | Polly có chỗ đậu riêng ở từng cảnh. |
| Ô số đếm nằm ở chỗ trống, không đè lên mây hay đồ vật; đồ đã đếm có viền vàng (86) | Ô số nằm ở dải trên; nền chỉ có một đám mây ở góc trái. |
| Hàng thẻ chọn nằm ở chỗ tranh không có chi tiết chính (110, 112) | Thẻ nằm ở dải trên; cảnh đỉnh đồi thì nằm dưới. |
| Micro đặt thấp, không dính vào đồ vật; mũi tên vàng không bao giờ bị che (101, 132) | `chup.py` tính cả micro và thẻ tên khi dò hình đè. |
| Chỗ bé cần chạm thì chính đồ vật nổi lên; quầng vàng chỉ để "nhìn đây" và báo đúng (120, 121) | Mục 3 ở trên: cạnh, đỉnh sáng vàng khi bé chạm. |
| Chỗ thả có viền trắng nét đứt (120) | Đổi theo góp ý 24/12: chỉ hiện ở lượt giới thiệu (mục 4 ở trên). |
| Đồ để chạm rộng khoảng 12% khung, vùng chạm ít nhất 64×64 px, không lớp nào đè (110, 132) | Đo bằng `tools/test/u2_vung_cham.py`. |

## 7. Luật thêm sau buổi Minh chơi Unit 2 với con (28/12/2026, phiếu #28; quyết định 10–19)

Áp dụng cho Unit 2–7. Unit 2 đã làm; Unit 3–7 làm khi tới lượt (xem `docs/bao-cao/28_2026-12-29.md`).

| Luật | Trong máy |
|---|---|
| **Bộ phận có hai bên thì bên nào cũng đúng** (tay, vai, gối, bàn tay, khuỷu tay, tai). Ngón chân trong giày: vùng chạm là cả hai bàn chân. | Vùng trên người bạn có `{two:1}` (đối xứng qua giữa người) hoặc `{two:[x,y]}` (tư thế lệch: tay đang vẫy, tay đang chỉ). Vùng thứ hai sáng, tắt, đúng, sai y như vùng thứ nhất. Hai đầu gối, hai bàn chân nằm sát nhau: một vùng bầu dục `{ar:…}` trùm cả hai. Hai vùng khác bộ phận trên cùng một cánh tay phải cách nhau ít nhất 64 px (đã lùi khuỷu tay lên, ngón tay xuống). |
| **Nhấn giữ một bạn thì chạm vào đâu trên người bạn cũng được.** Lỗi cũ: bạn đang phóng to thu nhỏ, ngón tay ở gần đầu bị "rời" khỏi bạn mỗi lần bạn thu nhỏ, nên chỉ nhấn ở phía dưới mới ăn. | `hold`: bạn đứng yên ngay khi ngón tay chạm vào, ngón tay được giữ lại (`setPointerCapture`), trang không cuộn hay phóng to khi nhấn lâu. Unit 3–7 có cùng lỗi (cùng hàm `holdOn` của Unit 1): sửa y như vậy. |
| **Trang hát, trang nhảy có nhạc và mọi người cử động.** Các bạn trên trang hát cùng một cỡ, cùng làm động tác. Câu mời bé làm theo nói từng việc một, mỗi việc có vài giây cho bé làm. | Lệnh `['music',file]`, `['musicend']`, `['musicstop']`; lớp `u2dance`, `u2stomp`, `u2shim`, `u2bend`, `u2bendh`. Nhạc trong `music/` (nguồn: `music/README.md`). Trang rời đi thì nhạc tắt. |
| **Trang chủ và trò thưởng có nhạc nền nhẹ** như Unit 1. | `u2homeMusic()` (bật sau cú chạm đầu tiên, trình duyệt không cho bật sớm hơn); `u2reward` gọi `Music.start()`. |
| **Tiếng con vật, tiếng xe phải khác hẳn nhau**: khác quãng cao, khác nhịp, khác màu tiếng. Không dùng hai tiếng "bíp bíp" đổi cao độ. | `music/sfx-*.mp3`, khai trong `U2SND`; tiếng tổng hợp cũ chỉ còn để dự phòng lúc file chưa tải. |
| **Đếm rồi chọn số: chạm từng vật để đếm trước** (số hiện ở góc), rồi mới hiện thẻ số. Trang "nhìn nhanh" (1–3, không đếm) là ngoại lệ. | Hai việc liền nhau trong `do`: `count` rồi `pick`. |
| **Bài nghe không bấm bừa được** (vần, âm đầu, tiếng của ai): chạm thẻ để nghe, kéo thẻ vào chỗ để trả lời, ít nhất ba thẻ, sai thì các thẻ đổi chỗ và câu hỏi đọc lại. Đúng sau từ hai lần sai là đoán (`g:1`), không tính là đã thuộc. Sau ba lần sai, thẻ đúng mới sáng lên. | Việc `nghe`. Câu hỏi sinh từ `u2hearAsk(kiểu, từ mẫu, chỗ bỏ)`; câu sai ghép từ hai từ (`u2hearNo`); từ của thẻ ở `U2.WORD`. |
| **Cùng một kỹ năng không hỏi cùng một kiểu hai lần liền**; ôn thì một lần kiểu quen, một lần kiểu mới. | `docs/ca-nam/kho-cach-hoi.md`. Tìm tên: `name` có `as`. |
| **Các màn mở theo thứ tự.** Màn đã chơi từ trước vẫn mở. | `u2home`: ổ khoá vàng trên màn chưa tới lượt; chạm vào thì bàn tay chỉ màn đang chờ. `?duyet=1` (hoặc `?mo=1`) mở hết. `?man=N` vẫn mở thẳng một màn (cho bộ kiểm). |
| **Trò thưởng là trò thật, mỗi màn một cách chơi**, có hàng chấm mục tiêu, khó dần, kết thúc rõ. | `docs/ca-nam/tro-thuong.md`, `u2-thu/src/tro-thuong.js`, `u2goal`. |
| **Đồ rơi, đồ xếp không xuyên qua nhau; chỉ cần một phần chạm đích là tính.** | Unit 1, trò thả khối: `craneStack` trong `index.html`; bộ kiểm `tools/test/tha_khoi.py`. Trò `fit`, `catch`, `drag` của Unit 2 dùng "thả gần là tự hút" (`holdPlace`) hoặc vùng hứng rộng. |
