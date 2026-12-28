# Trò thưởng cả năm (Unit 2–7): mỗi màn một trò, không lặp

*Phiếu #28 · 28/12/2026 · quyết định 11 và 18 (`claude/chot-ca-nam-26-12.md`). Minh chơi Unit 2 với con: "mấy game cuối không sáng tạo, chơi cứ giống nhau, chưa hấp dẫn".*

**Tình trạng:** Unit 2 đã làm xong cả 11 trò (đang chạy trong `u2-thu/src/tro-thuong.js`). Unit 3–7 mới là thiết kế trong bảng này, chưa viết mã; các unit đó vẫn đang chạy bốn kiểu cũ (`pop`, `music`, `peek`, `fire`).

## Luật chung của một trò thưởng

1. **Mỗi màn một cách chơi khác**, không lặp trong cả năm (63 màn có trò thưởng). Hai trò cùng họ (ví dụ cùng là "xếp theo mẫu") phải khác việc tay làm.
2. Dùng **đồ vật và nơi chốn của chính màn đó**, và nếu được thì dùng lại điều màn đó dạy (đếm, màu, hình, từ mới).
3. **Mục tiêu nhìn thấy**: hàng chấm ở mép trên, mỗi việc cần làm một chấm, làm xong chấm nào chấm đó vàng lên, kèm con số (`u2goal`).
4. **Khó dần nhẹ** trong cùng một trò (nhanh hơn một chút, dài hơn một chút, vòng sáng nhỏ dần…).
5. **Kết thúc rõ**: đủ mục tiêu thì dừng, pháo giấy, một câu khen nói đúng việc bé vừa làm (kiểu Montessori).
6. **Không có thua.** Làm sai thì vật lắc, kêu "boing", làm lại. Bé đứng yên: bàn tay chỉ sau 5, 7, 9 giây; từ lần chỉ thứ ba bàn tay làm giúp một bước, để không bé nào kẹt.
7. Lời: chỉ một câu lệnh (tối đa 2 câu) và một câu khen. Nhạc nền nhẹ chạy suốt trò.
8. Vật bé phải chạm: vùng chạm ít nhất 64 × 64 px trên iPad. Trò nào cũng tự chơi được (`#auto`, `#time`) để bộ kiểm chạy.

## Unit 2 · Dấu chân trên đồi (đã làm)

| Màn | Trò | Cách chơi | Mục tiêu trên màn hình | Khó dần | Mã |
|---|---|---|---|---|---|
| 0 Sân chơi | Đi theo dấu chân | Rê ngón tay (hoặc chạm lần lượt) theo dấu chân ngoằn ngoèo trên cát; Lam nhảy theo từng dấu, tới cái cổng nhỏ | 10 chấm = 10 dấu chân | Dấu chân sau xa hơn, ngoặt nhiều hơn | `trail` |
| 1 Bờ suối | Ếch nhảy đá theo số | Bảy viên đá có số 1–7 rải trên suối; chạm đúng thứ tự thì ếch nhảy sang; chạm sai: đá lắc, nước bắn | 7 chấm | Số lớn nằm lệch hàng, phải tìm | `hop` |
| 2 Khu rừng | Ai trốn ở bụi nào? | Các bạn thú ló ra rồi trốn vào bụi; một vòng tròn hỏi "bạn này đâu?"; chạm đúng bụi | 4 vòng | Vòng 1 một bạn, sau đó hai, rồi ba bạn cùng trốn | `memo` |
| 3 Cổng gỗ cũ | Vá hàng rào | Hàng rào có năm chỗ hở cao thấp khác nhau; kéo mỗi tấm ván vào chỗ hở vừa với nó (ngắn, vừa, dài) | 5 chấm | Hai cỡ gần nhau nằm cạnh nhau | `fit` |
| 4 Cầu dây | Vá cầu cho vịt qua | Ván cầu rơi mất; chạm chỗ hở để đặt ván lại trước khi vịt con đi tới (vịt đứng chờ, kêu "quạc", không rơi) | 6 chú vịt qua cầu | Mỗi chú đi nhanh hơn, số chỗ hở 1 → 3 | `cross` |
| 5 Bãi cỏ picnic | Đưa giỏ hứng quả | Quả rơi từ trên xuống; rê hoặc chạm để đưa cái giỏ tới hứng | 8 quả | Quả rơi nhanh dần | `catch` |
| 6 Đồi hoa | Tưới cho hoa nở | Nhấn giữ vào từng nụ: nước rơi, nụ lớn dần rồi nở, bướm bay tới; nhả tay sớm thì nụ héo lại từ từ | 6 bông | Bông sau cần giữ lâu hơn | `grow` |
| 7 Thác nước, hang | Nhại theo pha lê | Bốn viên pha lê sáng lên theo một chuỗi, mỗi viên một nốt; bé chạm lại đúng chuỗi; sai thì xem lại | 4 chuỗi | Chuỗi dài 2 → 3 → 3 → 4, nhanh dần | `echo` |
| 8 Chòi ngắm | Rê ống nhòm đi tìm | Màn hình tối, một vòng sáng đi theo ngón tay; soi trúng bạn nào thì bạn ấy bay lên khay | 5 bạn | Vòng sáng nhỏ dần sau mỗi lần tìm ra | `spy` |
| 9 Gặp Pip | Món màu cam cho Pip | Đồ vật lăn qua trước mặt Pip; chỉ chạm thứ màu cam, nó bay vào miệng Pip; chạm thứ khác: Pip lắc đầu | 6 món | Đồ lăn nhanh dần | `feed` |
| 10 Đêm hội | Gõ trống đúng nhịp | Nhạc nhảy nổi lên, cả đội nhảy; một vòng vàng thu nhỏ dần về cái trống theo nhịp; gõ lúc vòng chạm trống thì pháo hoa nổ | 8 phát pháo hoa | Nhịp rộng rãi (± 0,3 giây); hết bài mà chưa đủ thì nhạc chơi lại | `beat` |

## Unit 3 · đồ ăn (thiết kế, chưa làm)

| Màn | Trò | Cách chơi | Mục tiêu | Khó dần |
|---|---|---|---|---|
| 0 Sân chơi, buổi sáng | Bữa sáng theo bóng | Đĩa có ba cái bóng đen hình trái cây; trái cây nảy quanh đĩa, chạm quả khớp bóng | 6 quả, 2 đĩa | Bóng xoay nghiêng |
| 1 Sạp trái cây | Kim tự tháp cam | Xếp cam thành tháp 4–3–2–1: kéo từng quả vào hàng, hàng đủ thì sáng | 4 hàng, 10 quả | Hàng trên chênh vênh hơn (phải thả đúng giữa hai quả) |
| 2 Trong chợ | Mê cung trong chợ | Chạm ô kế bên để đẩy xe đi giữa các sạp, nhặt đủ đồ trên đường rồi tới quầy | 5 món | Lối cụt nhiều dần |
| 3 Xe trái cây | Rót nước ép tới vạch | Nhấn giữ để rót, nhả tay đúng lúc nước tới vạch kẻ trên ly | 5 ly | Vạch mỗi ly một độ cao, ly sau hẹp hơn |
| 4 Xe bánh mì | Cắt bánh chia đều | Vuốt ngang ổ bánh mì ở chỗ có chấm mờ để cắt cho 2, rồi 3, rồi 4 chú chim sẻ | 3 ổ bánh | Chấm mờ nhạt dần |
| 5 Ghế đá công viên | Đường lăn dưa hấu | Chạm tấm ván để đổi chiều nghiêng, rồi thả quả dưa lăn qua các tấm ván vào giỏ của Pip | 4 quả | Thêm một tấm ván mỗi lượt |
| 6 Quán phở | Gắp theo đơn | Tấm thẻ vẽ ba món theo thứ tự; chạm các món đúng thứ tự đó để làm một tô | 4 tô | Đơn dài 2 → 4 món |
| 7 Siêu thị | Xếp kín kệ hàng | Hộp vuông và hộp chữ nhật rơi chậm; rê trái phải để chúng lấp kín một hàng kệ | 4 hàng kệ | Hộp rơi nhanh hơn một chút |
| 8 Bếp nhà Na | Khuấy nồi súp | Vẽ vòng tròn quanh nồi để khuấy; nồi sủi bọt thì chạm nguyên liệu đang nhấp nháy để thả vào | 3 nồi | Phải khuấy nhiều vòng hơn |
| 9 Dọn tiệc | Dây cờ theo quy luật | Dây cờ đỏ, vàng, đỏ, …; chọn lá cờ kế tiếp trong ba lá | 6 lá | Quy luật 2 màu → 3 màu |
| 10 Tiệc tối | Chuyền bánh cho đủ | Các bạn ngồi quanh bàn; chạm bạn chưa có bánh, mỗi bạn đúng một miếng (chạm bạn đã có: bạn ấy lắc tay) | 8 bạn | Các bạn đổi chỗ một lần giữa chừng |

## Unit 4 · con vật (thiết kế, chưa làm)

| Màn | Trò | Cách chơi | Mục tiêu | Khó dần |
|---|---|---|---|---|
| 0 Sân chơi lúc sáng sớm | Dấu chân của ai? | Kéo mỗi con vật đặt lên vệt dấu chân của nó | 5 con | Dấu chân giống nhau hơn |
| 1 Cổng nông trại | Lùa cừu vào chuồng | Cừu đi lang thang; chạm phía sau con nào thì nó chạy về phía trước; lùa hết vào chuồng rồi đóng cổng | 8 con | Cừu sau chạy lung tung hơn |
| 2 Chuồng ngựa | Chải lông cho ngựa | Chà ngón tay lên các vết bùn cho sạch | 6 vết | Vết bùn to hơn, phải chà lâu hơn |
| 3 Sân kho | Trứng vào khay mười | Trứng lăn theo máng; chạm ô trống trên khay 10 ô để hứng từng quả, không ô nào hai quả | 10 quả | Trứng lăn nhanh dần |
| 4 Cái ao | Câu cá đúng số | Thẻ hiện một số; thả dây câu (chạm) đúng lúc con cá mang số đó bơi qua | 5 con | Cá bơi nhanh hơn, số 9–11 |
| 5 Bờ lau | Nối chấm thành con vật | Chạm các chấm theo số, nét vẽ hiện dần thành chuồn chuồn rồi thành vịt | 2 hình | Hình hai nhiều chấm hơn (tới 11) |
| 6 Khu rừng | Tiếng kêu từ đâu? | Một con vật kêu từ bụi bên trái hoặc bên phải (bụi rung khẽ); chạm đúng bụi | 5 lần | Bụi rung khẽ dần, thêm bụi thứ ba |
| 7 Ngã ba trong rừng | Xoay biển chỉ đường | Chạm biển để xoay mũi tên; xoay cho đúng thì con vật đi về tới nhà | 4 ngã rẽ | Đường có hai, rồi ba ngã rẽ |
| 8 Bãi biển | Lâu đài cát theo mẫu | Nhìn mẫu, kéo các khối cát (xô tròn, khuôn vuông, nón) vào đúng chỗ | 3 lâu đài | Mẫu 3 → 5 khối |
| 9 Vịnh Dương Xỉ | Giữ ấm cho trứng | Ba quả trứng; quả nào chuyển xanh (lạnh) thì chạm để sưởi; đủ ấm thì trứng nở | 3 quả | Trứng lạnh nhanh hơn, có lúc hai quả cùng lạnh |
| 10 Tiệc bên vịnh | Diễu hành từ bé tới lớn | Kéo các con vật vào hàng theo cỡ, bé nhất đi đầu | 2 hàng, 5 con | Hàng hai có hai con gần bằng nhau |

## Unit 5 · cây cối (thiết kế, chưa làm)

| Màn | Trò | Cách chơi | Mục tiêu | Khó dần |
|---|---|---|---|---|
| 0 Túi hạt giống | Gạt hạt vào lọ | Hạt trượt xuống máng; chạm bên trái hoặc bên phải để gạt hạt to, hạt nhỏ vào đúng lọ | 10 hạt | Hạt trượt nhanh dần |
| 1 Chợ hoa | Bó hoa theo đơn | Thẻ vẽ "2 đỏ, 1 vàng"; chạm hoa trên sạp cho đủ rồi buộc nơ | 4 bó | Đơn có 2 → 3 màu |
| 2 Ngày gieo hạt | Mỗi lỗ một hạt | Chạm từng lỗ đất để thả hạt, không bỏ sót, không lỗ nào hai hạt, trước khi đám mây mưa trôi tới | 3 luống | Luống dài 5 → 8 lỗ |
| 3 Cái mầm đầu tiên | Nắng hay mưa? | Kéo ông mặt trời tới mầm đang rét, kéo đám mây tới mầm đang khát (mầm giơ biển hình) | 6 mầm | Hai mầm cùng gọi một lúc |
| 4 Cái cây ủ rũ | Nối ống dẫn nước | Chạm từng khúc ống để xoay, nối từ vòi nước tới gốc cây | 3 cây | Số khúc ống 3 → 6 |
| 5 Hàng cây cao | Đo cây bằng khối | Chạm để chồng từng khối bên cạnh cái cây cho tới khi cao bằng nó, rồi chọn số | 3 cây | Cây cao hơn (tới 14 khối) |
| 6 Pip tới thăm | Pip trốn sau chậu nào? | Pip chui vào một chậu, ba cái chậu đổi chỗ; chạm chậu có Pip | 4 lượt | Đổi chỗ nhiều lần hơn, nhanh hơn |
| 7 Bạn bù nhìn | Mặc đồ cho bù nhìn | Kéo mũ tam giác, cúc tròn, miếng vá vuông vào đúng viền trên người bù nhìn; xong thì quạ bay đi | 6 món | Viền mờ dần |
| 8 Hoa nở | Ghép tranh hoa hướng dương | Sáu mảnh tranh; kéo vào khung, mảnh đúng chỗ thì dính | 6 mảnh | Tranh hai có mảnh giống nhau hơn |
| 9 Tiệc vườn | Hái đúng số vào giỏ | Ba giỏ ghi số 3, 4, 5; chạm quả trên cây cho rơi vào giỏ đang sáng, đủ số thì giỏ đóng nắp | 3 giỏ | Số lớn dần |

## Unit 6 · xe cộ (thiết kế, chưa làm)

| Màn | Trò | Cách chơi | Mục tiêu | Khó dần |
|---|---|---|---|---|
| 0 Sân chơi buổi sáng | Lái xe đồ chơi | Rê ngón tay cho xe chạy theo con đường vẽ trên sân, nhặt sao; chạm vũng nước thì xe chậm lại | 6 sao | Đường cong gắt dần |
| 1 Ngã tư | Chú công an đèn giao thông | Chạm đèn để bật xanh cho từng hướng; xe hướng nào chờ lâu thì bấm còi | 8 xe qua | Xe tới dày hơn |
| 2 Xe buýt số 8 | Dừng đúng bến | Hành khách giơ vé có số; chạm nút chuông khi xe tới bến mang số đó | 5 khách | Xe chạy nhanh hơn một chút |
| 3 Nhà ga | Nối toa theo dãy số | Kéo các toa 11 … 16 vào sau đầu tàu theo đúng thứ tự | 6 toa | Lượt hai bắt đầu từ 12, thiếu một toa giữa |
| 4 Đường hầm | Bẻ ghi cho tàu | Chạm cần ghi để tàu màu nào về ga màu đó | 5 đoàn tàu | Hai ghi liên tiếp |
| 5 Bến sông | Chất hàng cho thuyền cân | Kéo thùng hàng lên bên trái hoặc bên phải thuyền sao cho thuyền không nghiêng | 6 thùng | Có thùng nặng gấp đôi |
| 6 Xuôi dòng sông | Lái thuyền tránh đá | Thuyền trôi; rê lên xuống để đổi luồng, tránh đá và hái hoa sen | 6 bông sen | Đá dày hơn |
| 7 Bến cảng | Cẩu thùng vào ô cùng hình | Cần cẩu chạy ngang; chạm để thả thùng (khối vuông, khối trụ) xuống ô có cùng hình | 6 thùng | Cần cẩu chạy nhanh hơn |
| 8 Đường ven biển | Biển chữ bên đường | Xe chạy, các biển chữ lướt qua; chạm khi thấy đúng chữ đang học | 6 biển | Biển lướt nhanh hơn, có chữ gần giống |
| 9 Vịnh lúc hoàng hôn | Gấp thuyền giấy | Vuốt theo mũi tên từng bước (lên, sang phải, xuống…) để gấp, rồi thả thuyền xuống nước | 3 chiếc | Thêm một nếp gấp mỗi chiếc |
| 10 Đêm Đom Đóm | Khoanh đom đóm vào lọ | Vẽ một vòng quanh nhóm đom đóm để gom vào lọ: nhóm 2, 3, rồi 4 con | 5 lọ | Đom đóm bay nhanh hơn |

## Unit 7 · ôn cả năm (thiết kế, chưa làm)

| Màn | Trò | Cách chơi | Mục tiêu | Khó dần |
|---|---|---|---|---|
| 0 Buổi sáng ở Vịnh | Đưa thư đúng hộp | Mỗi lá thư ghi một chữ đầu; kéo vào hộp thư có cùng chữ | 6 lá | Thêm hộp thư thứ tư |
| 1 Lên xe tải | Tìm khuôn mặt theo lệnh | Các bạn ló mặt ở cửa xe; thẻ hiện một cảm xúc; chạm hết các mặt như thế trước khi xe lăn bánh | 4 chặng | Nhiều cửa sổ hơn, đổi cảm xúc mỗi chặng |
| 2 Thuyền trên sông | Lật vỏ sò tìm cặp | Tám vỏ sò úp; lật hai vỏ, giống nhau thì mở hẳn | 4 cặp | Lượt hai 5 cặp |
| 3 Bữa trưa ở nhà ga | Hộp cơm theo mẫu | Nhìn hộp mẫu, kéo món ăn vào đúng ngăn | 3 hộp | Hộp 3 → 5 ngăn |
| 4 Ga Nông Trại | Ba cái máng ăn | Ngựa, thỏ, mèo; thanh đói tụt dần; kéo đúng món cho đúng con để không thanh nào cạn | giữ được 30 giây | Thanh tụt nhanh dần |
| 5 Khu vườn ở sân chơi | Đường đi của giun | Vẽ tự do một đường dưới đất cho giun tới rễ cây, vòng qua hòn đá | 3 đường | Nhiều đá hơn |
| 6 Xe buýt tới nhà hát | Xếp mũi tên chỉ đường | Chọn ba, bốn mũi tên (lên, sang phải…) rồi bấm "đi": xe chạy theo đúng các mũi tên | 3 chuyến | Đường dài hơn một bước |
| 7 Tổng duyệt ở nhà hát | Nhạc trưởng | Thẻ vẽ ba bạn sẽ chơi nhạc; chạm để bật, tắt từng bạn cho đúng nhóm đó | 4 bản | Nhóm đổi nhanh hơn |
| 8 Đêm diễn | Tràng pháo tay | Sau mỗi tiết mục, chạm thật nhanh để thanh vỗ tay đầy trước khi rèm khép | 3 tiết mục | Thanh dài hơn mỗi lần |

## Khi làm một trò mới

- Máy của trò nằm cạnh dữ liệu trong `uN-thu/src/tro-thuong.js` (`Object.assign(U2RW,{…})`), dùng chung: `u2goal` (hàng chấm), `u2rwNudge` (bàn tay chỉ rồi làm giúp), `rafLoop` (dừng thật khi Pause).
- Trò nào cũng phải tự chơi được ở `#auto` (thật nhanh) và `#time` (nhịp thật), và qua `uN_vung_cham.py`.
- Chép một dòng vào bảng này, cột "Mã", khi trò đã chạy.
