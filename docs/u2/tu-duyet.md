# Tự duyệt Hướng A (bản thử `u2-thu/`)

*Phiếu việc #6 · đêm 24, rạng sáng 25/12/2026 · chat "U2 Làm trọn" tự chấm, chưa có bé thật nào chơi.*

## Cách duyệt

Sau mỗi màn và sau cả chương, tớ làm ba việc:

1. Cho máy tự chơi như một bé (`tools/u2/tu_choi.py`): chơi thẳng, chơi có cố ý chọn sai (40–90% lượt đầu), chụp từng trang ở nhịp gần thật rồi nhìn từng ảnh.
2. Đọc lại truyện chia trang do máy xuất từ chính dữ liệu màn (`docs/u2/huong-a-trang/`), đọc như một bé 4–5 tuổi nghe lần đầu: câu này bé có hiểu không, bé biết phải làm gì chưa, vì sao phải làm việc đó.
3. Chấm 5 tiêu chí, thang 1–5: **truyện trôi** (trang nối trang, không hụt), **logic** (việc bé làm có lý do trong truyện, manh mối khớp nhau), **giáo dục** (đúng bảng màn, điều mới được thấy trước khi bị hỏi, ôn chỉ hỏi), **bé hiểu và chơi được** (lệnh rõ, chạm được trên iPad, không kẹt), **hấp dẫn**.

Tiêu chí nào dưới 4 thì sửa hoặc viết lại rồi chấm lại. Điểm dưới đây là điểm tớ tự cho; chỗ nào cần bé thật mới biết, tớ ghi ở cuối.

## Vòng 1 · chấm ngay sau khi dựng từng màn

| Màn | Truyện trôi | Logic | Giáo dục | Bé hiểu và chơi được | Hấp dẫn | Chỗ dưới 4 |
|---|---|---|---|---|---|---|
| 0 Sân chơi | 3 | 5 | 5 | 3 | 4 | Trang Đọc có 3–4 câu (trái luật 2 câu). Năm ngón chân sát nhau, chạm không trúng. Tranh bí ẩn lộ nguyên hình khủng long ngay Màn 0. |
| 1 Bờ suối | 3 | 5 | 5 | 3 | 4 | Trang Đọc quá 2 câu. Bảy viên đá vẽ đè mép nhau, vùng chạm chồng lên nhau. |
| 2 Rừng | 3 | 4 | 5 | 4 | 4 | Trang nóng/lạnh nói 4 câu trước khi bé làm. Cái ổ lá lơ lửng trên đầu Ben ở trang bụi cây. |
| 3 Cổng gỗ cũ | 3 | 4 | 5 | 3 | 4 | Trang cạnh/góc nói 3 câu trước khi bé làm. Trang xếp đồ sần/trơn không có câu lệnh. Đồ để xếp quá nhỏ. |
| 4 Cầu dây | 3 | 4 | 3 | 2 | 4 | "Behind / in front of" bị hỏi khi bé chưa được thấy. Trang kéo thả làm máy tự chơi kẹt (chỗ đặt của lượt trước còn sống). Polly không chạm được bằng ngón tay thật (thừa hưởng luật Unit 1), nên bé không kéo được Polly. |
| 5 Bãi cỏ picnic | 3 | 5 | 5 | 3 | 4 | Tấm thảm che mất Na. Hai cái đĩa lơ lửng ngang đầu các bạn. Mười quả dâu cách nhau 34 px, không chạm riêng từng quả được. |
| 6 Đồi hoa | 4 | 3 | 5 | 4 | 4 | Na là bạn ngửi hoa, nhưng cảnh hài lại cho bướm đậu mũi Ben. Thẻ "rose" chỉ là một vòng xoáy đỏ, trông như kẹo mút. |
| 7 Thác và hang | 4 | 4 | 5 | 3 | 4 | Trang đoán tiếng: bé chọn sai hai lần thì máy tự chơi kẹt (lượt chọn đúng rơi vào lúc Chồi đang nói). |
| 8 Chòi ngắm | 4 | 5 | 5 | 4 | 4 | Không có điểm dưới 4. |
| 9 Gặp Pip | 4 | 3 | 5 | 4 | 5 | Câu lệnh gọi tên "Pip" trước trang các bạn đặt tên cho Pip. Cái đầu Pip ló ra bị vẽ lơ lửng cạnh cây. |
| 10 Đêm hội | 4 | 5 | 5 | 3 | 4 | Tám cái bánh và hai cái đĩa chồng vùng chạm. Chưa thử hết 11 trạm ôn. |

## Đã sửa sau vòng 1

- **Luật 2 câu:** viết `tools/u2/kiem_cau.py` để đếm. Lần chạy đầu ra 31 chỗ quá 2 câu ở Màn 0–5; tớ viết lại từng chỗ (gộp câu, bỏ câu thừa, dời một ý sang trang sau). Màn 6–10 viết theo luật ngay từ đầu. Hiện 344 lần bé làm, chỗ nhiều nhất là 2 câu.
- **Màn 0:** vẽ lại bàn chân cho năm ngón xoè ra, cho bàn chân hiện một mình thật to. Tranh bí ẩn chỉ hiện phần đã tìm ra, phần còn lại là dấu hỏi.
- **Màn 1:** bảy viên đá cách nhau 10,4% bề ngang, không đè mép.
- **Màn 2:** bỏ cái ổ lơ lửng; trang nóng/lạnh còn 1 câu trước mỗi lần nhấn giữ.
- **Màn 3:** thêm câu lệnh "Put each thing in its place!"; đồ để xếp to hơn; tấm ván Na cầm để thẳng (tấm nghiêng làm vùng chạm lệch).
- **Màn 4:** thêm một trang Polly làm mẫu ("Polly flies in front of Lam. / Now Polly hides behind Lam.") ngay trước trang kéo thả. Dọn chỗ đặt sau mỗi lượt kéo. Polly chạm được và kéo được.
- **Màn 5:** xếp lại thảm, đĩa, các bạn. Dâu cách nhau 9,4% bề ngang và 14% bề dọc.
- **Màn 6:** cảnh hài chuyển sang Na (bướm đậu đúng cái mũi vừa ngửi hoa). Thẻ "rose" là bông hồng có cuống.
- **Màn 7:** máy tự chơi kiên trì chọn tới khi câu hỏi xong (lỗi của máy tự chơi, bé thật chạm lại là được).
- **Màn 9:** trước trang đặt tên, câu lệnh nói "It loves fruit." thay cho "Pip loves fruit."; đầu Pip ló ra sát thân cây. Cảnh hài đổi thành Pip bắt chước Na, để cảnh hài chia đều: Lam 3, Na 3, Ben 3, Polly góp mặt 3.
- **Màn 10:** xếp lại bánh và đĩa; cho máy chơi đủ 11 trạm ôn (`--them tram=all`), kể cả chọn sai.
- **Chung:** đồ vật không thuộc việc của trang thì không chặn ngón tay (vùng chạm nằm dưới một hình khác, quả xoài nằm sau cái giỏ). Vùng chạm tối thiểu 64×64.

## Vòng 2 · chấm lại sau khi sửa, đọc lại cả chương

| Màn | Truyện trôi | Logic | Giáo dục | Bé hiểu và chơi được | Hấp dẫn | Ghi chú |
|---|---|---|---|---|---|---|
| 0 Sân chơi | 4 | 5 | 5 | 4 | 4 | Nhiều nhịp (cổng, khởi động, hố cát, lâu đài cát, cổng sau) nhưng mỗi nhịp ngắn. Chưa có cảnh hài riêng. |
| 1 Bờ suối | 5 | 5 | 5 | 4 | 4 | Đếm 6, thêm một, đếm 7 có lý do rõ: đủ đá mới qua được suối. |
| 2 Rừng | 5 | 4 | 5 | 4 | 5 | "Something heavy stepped on it" hơi quá so với một chú khủng long con cao bằng Lam; tớ giữ vì nó dẫn vào bài nặng/nhẹ. |
| 3 Cổng gỗ cũ | 4 | 5 | 5 | 4 | 4 | Màn nhiều việc nhất (9 trang Làm), giống giờ học nhất. Mảnh vỏ trứng là điểm sáng. |
| 4 Cầu dây | 4 | 4 | 5 | 4 | 4 | Trang đếm ngón tay (5 của Lam, 3 của dấu tay) lặp lại ý trang ngón chân ở Màn 0; cố ý, để bé tự so. |
| 5 Bãi cỏ picnic | 5 | 5 | 5 | 4 | 5 | Chia đều có số hiện trên hai đĩa, đúng yêu cầu ôn mặt số 1–5. |
| 6 Đồi hoa | 4 | 4 | 5 | 4 | 5 | Vần được Polly làm mẫu ở trang Xem trước khi hỏi. |
| 7 Thác và hang | 4 | 5 | 5 | 4 | 4 | Dài nhất (16 trang). Âm đầu là bài khó nhất của chương. |
| 8 Chòi ngắm | 4 | 5 | 5 | 4 | 4 | Năm thứ ôn trong một màn nên hơi nhiều trang Làm liền nhau; trang nhìn qua ống nhòm và cảnh hài đỡ lại. |
| 9 Gặp Pip | 5 | 5 | 5 | 4 | 5 | Mọi manh mối khớp với Pip: ba ngón chân, tay nhỏ, mũi tròn, đuôi, mắt to, vỏ trứng trên đầu. |
| 10 Đêm hội | 4 | 5 | 5 | 4 | 4 | Màn ôn nên truyện mỏng hơn; kết bằng Pip ngủ trong hố cát, đúng chỗ dấu chân đầu tiên. |
| **Cả chương** | **4** | **5** | **5** | **4** | **5** | Một ngày trọn vẹn: sáng ở Sân chơi, trưa picnic, chiều ở chòi ngắm, hoàng hôn gặp Pip, tối mở hội. |

Không còn tiêu chí nào dưới 4.

## Vòng 3 · sau khi chạy các bộ kiểm trên WebKit giả iPad

Điểm không đổi, nhưng mấy chỗ này chỉ lộ ra khi đo bằng ngón tay giả trên iPad 10,9" và iPad mini:

- **Màn 1:** ở trang nước sâu tới gối, ngón chân của Lam nằm dưới nước và ngoài mép trang mà vẫn là một lựa chọn. Trang này giờ chỉ hỏi vai và đầu gối.
- **Màn 4:** chín tấm ván trên cây cầu cách nhau 59 px trên iPad mini. Trang đếm ván chuyển sang cảnh nhìn gần cây cầu, ván cách nhau 10,2% bề ngang.
- **Màn 5, 6, 10:** dâu, hoa hồng, bánh giãn ra 10,2% bề ngang; hai chỗ đặt lùi ra hai mép.
- **Màn 0:** chìa khoá vàng vẽ nghiêng làm vùng chạm lệch khỏi hình; để thẳng lại.
- **Mọi màn:** vùng chạm trên người các bạn (vai, gối, mũi, tai, mắt) vẫn chạm được khi bạn đó không phải là thứ để kéo; Polly nhận chạm.

Sau các sửa này, bé chạm liên tục ở nhịp của trẻ (khoảng 1 cú mỗi giây, có vuốt) không cắt câu nào của Chồi ở cả 11 màn.

## Vòng 4 · Minh chơi thử và góp ý (sáng 24/12), sửa cả 11 màn

Ba vòng trước tớ chấm "hấp dẫn" 5 và "bé hiểu và chơi được" 4, nhưng bỏ sót một điều mà Minh thấy ngay khi chơi: **hình đè lên nhau và sai vật lý**. Máy tự chơi không thấy lỗi này, và tớ đã không mở từng trang ra xem bằng mắt ở cỡ thật. Phần hình của ba vòng trước vì vậy chấm quá tay.

Góp ý của Minh và việc đã sửa:

| Góp ý | Đã sửa |
|---|---|
| Bập bênh phải chạm vào tam giác | Tấm ván tì lên đỉnh tam giác, đầu nặng chạm đất, đồ vật nằm trên mặt ván và nghiêng theo ván (Màn 2). |
| Đá qua suối trông như bay, có viên đè lên bờ, có viên che các bạn | Đá vẽ lại: nửa chìm, có vòng sóng. Trang đếm dùng cảnh cận suối, không có ai đứng chen. Toàn cảnh: suối ở một bên, cả đội đứng trên bờ bên kia (Màn 1). |
| Hình đè lên nhau ở nhiều khung, rối mắt; đèn che mất xích đu | Vẽ lại mọi nền theo luật ba dải, bố cục lại cả 164 trang: mỗi chỗ một thứ. Đèn lồng treo trên dây ở khoảng trời phía trên hàng rào. Bỏ xích đu, cầu trượt, toà nhà xa, hoa và bụi cây ở chỗ chơi. |
| Chọn cạnh thì cạnh phải sáng vàng, chọn đỉnh thì đỉnh sáng | Cạnh và đỉnh là hình riêng đặt trên mép tấm ván; chạm vào là sáng vàng (Màn 3). |
| Ô vuông gợi ý chỉ nên hiện lần đầu, lần sau bé tự làm | Ô chỉ hiện ở ba trang giới thiệu (Màn 1, 4, 8) và tắt ngay sau lượt đúng đầu tiên. Các trang ôn không còn vòng, không còn ô. |
| Vẽ khủng long đẹp hơn | Vẽ lại Pip ở mọi dáng: đầu to, mắt to có ánh sáng, má hồng, bụng kem, gai lưng tròn, đuôi mập. |
| Lỗi kiểu này đã góp ý ở Unit 1 | Soát lại cả 11 màn theo 11 luật cùng loại trong tài liệu thiết kế Unit 1 (`docs/u2/luat-hinh-va-bo-cuc.md`, mục 6). Lượt soát cuối tìm thêm và sửa ba chỗ: mặt trời ở chòi ngắm nằm dưới hàng thẻ (dời về góc trái trên), nhãn từ nằm trên hàng rào ở trang bài hát Màn 0 (đưa lên trời), hàng dâu trên chạm mép thảm ở Màn 5 (thảm to hơn). |
| Màn phần thưởng sau khi chơi | Mỗi màn thêm một trò thưởng chơi tự do sau thẻ manh mối (`u2-thu/src/tro-thuong.js`). |

Luật rút ra, dùng cho các unit sau: `docs/u2/luat-hinh-va-bo-cuc.md`.

Cách kiểm mới: `tools/u2/chup.py` chụp mọi trang lúc bé đang làm và lúc trang xong, ghép thành tờ để xem bằng mắt, và in ra từng cặp hình đè nhau chưa khai báo. Lần chạy cuối trên bản đã đẩy: 306 ảnh ở 11 màn, 0 cặp; Màn 10 mở đủ 11 trạm: 46 ảnh, 0 cặp. Tớ đã xem hết 20 tờ ghép của lần chạy áp chót (ba chỗ ở trên là từ lượt xem đó), rồi xem lại riêng các trang vừa sửa.

Máy không thấy được: hình trong nền nằm dưới thẻ hay nhãn (ba chỗ vừa kể đều thuộc loại này), và thứ gì đang lơ lửng. Hai loại này vẫn phải xem bằng mắt.

Một chỗ tớ để nguyên: ở trang "I feel proud." của Màn 10, mép dưới của nút micro nằm trước sợi dây treo đèn lồng (không che chiếc đèn nào).

Điểm cả chương sau vòng 4 (tự chấm lại, lần này đã xem từng trang):

| Tiêu chí | Vòng 3 | Vòng 4 | Ghi chú |
|---|---|---|---|
| Truyện trôi | 4 | 4 | Không đổi lời thoại. |
| Logic | 5 | 5 | Hình giờ khớp với lời hơn (đá trong nước, bập bênh). |
| Giáo dục | 5 | 5 | Cạnh và đỉnh sáng lên đúng chỗ bé chạm; bé tự làm ở lượt ôn. |
| Bé hiểu và chơi được | 4 | 4 | Bỏ ô gợi ý ở trang ôn làm bài khó hơn một chút: cần xem bé thật. |
| Hấp dẫn | 5 | 4 | Hình gọn và đúng hơn, có trò thưởng; nhưng tớ chưa đủ căn cứ để chấm 5 khi lần trước đã chấm sai. Chờ Minh và bé thật. |

## Vì sao "bé hiểu và chơi được" chỉ dừng ở 4

Mấy điều này máy không chấm thay bé được:

- Giọng máy của iPad đọc có rõ với bé không, nhất là hai trang âm đầu và trang vần.
- Bé có hiểu "starts like" khi chỉ nghe hai từ, không nghe âm rời.
- Nhấn giữ để "sờ" (nóng/lạnh, sần/trơn) có tự nhiên với bé không.
- Trang lệnh hai bước: bé có nhớ được bước hai không.
- Trang ôn không còn ô gợi ý (từ 24/12): bé có tự tìm ra chỗ đặt, chỗ chạm không, hay phải chờ bàn tay gợi ý.
- Một bé chạm loạn xạ rất nhanh (5 cú mỗi giây, liên tục) làm Màn 4 kéo dài quá 10 phút vì app trả lời từng lượt chọn sai. Ở nhịp chạm của trẻ (khoảng 1 cú mỗi giây) màn chơi hết bình thường và không câu nào của Chồi bị cắt.

## Kết quả các bộ kiểm

Số liệu lần chạy cuối nằm trong `docs/bao-cao/6_2026-12-25.md`.
