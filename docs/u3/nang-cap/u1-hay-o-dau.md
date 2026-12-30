# Unit 1 hay ở đâu (thước đo cho Unit 3)

*Phiếu #29 · 30/12/2026. Cách làm: cho máy tự chơi cả 8 màn của Unit 1 (`index.html#auto`, bé tên Bin), chụp màn hình, đọc lại 1.635 câu Chồi nói theo thứ tự (`voice/tools/thu-cau.json`), rồi đọc mã của từng trò (tên hàm ghi trong ngoặc).*

## Từng màn

| Màn | Mục tiêu truyện | Trục trặc giữa màn | Đồ chơi chính (bé làm gì bằng tay) | Cảnh hài, bất ngờ | Vì sao bé thích |
|---|---|---|---|---|---|
| 0 · Trường và vườn | Bản đồ bị rách, mất 8 mảnh. Mảnh đầu ở chỗ dấu X trong vườn. | Vườn ở xa: phải lên xe buýt, vẽ đường cho xe chạy. | **Xếp bạn lên xe buýt, mỗi ghế một bạn** (`busBoard0`), rồi **vẽ đường**: ngón tay đi tới đâu, xe chạy, nước tưới rơi, Ben trượt cầu trượt tới đó (`trace`). Thêm: nhấn giữ để ôm Ben, vỗ tay ba lần, thở cùng Lam, ú oà sau bụi cây. | Polly giật bánh của Lam rồi bay mất, sau đó mang trả và nói "Sorry!". Bụi cây có dấu X rung lên. | Việc nào của bé cũng làm một thứ chuyển động: xe chạy, hoa nở, bạn nín khóc. |
| 1 · Công viên | Tìm mảnh thứ hai ở công viên. | Mảnh bản đồ buộc vào bóng bay đỏ, gió thổi bay lên ngọn cây. | **Chọc bóng bay** chắn đường và đếm (`popStream`); **đếm tới mười bằng miệng**: mỗi số Polly kéo bóng xuống một nấc, mỗi số một chú vịt xuống ao (`duckCount`). Thả diều, vẽ dây diều. | Cái hộp lắc lư trong bụi sậy, mở ra thì bóng bay đỏ bật lên. Bong bóng xà phòng có mặt người. | Bé đếm to thì thấy ngay kết quả. Có hồi hộp: bóng tuột, kẹt, rồi mới lấy được. |
| 2 · Vườn ban đêm | Cắm trại ở vườn nhà Na, tìm mảnh thứ ba. | Mây đen, sấm, đèn lồng tắt, Lam sợ. Sau đó trời tối không thấy ai. | **Rê đèn pin** bằng ngón tay để tìm ba bạn và mảnh bản đồ trong vườn tối (`flashlightGame`). Chạm mặt trời cho nó đi ngủ, đèn lồng phát nhạc, gõ trống theo số chấm, đặt mèo vào trong, lên trên, xuống dưới. | Mở đèn lồng: bướm bay ra; cái cuối cùng đầy kẹo. Sấm nổ "Bùm". | Bóng tối và vòng sáng là thứ bé chưa gặp ở trò nào khác. Bất ngờ tới hai lần liền. |
| 3 · Nhà Na | Tới nhà Na theo đường đỏ trên bản đồ. | Mèo con nhảy lên kệ, làm đổ hai hộp đồ chơi vừa dọn xong. | **Đưa rổ hứng đồ chơi đang rơi**, chỉ hứng đồ to, rồi chỉ hứng đồ nhỏ (`toyCatch`). Xếp bút sáp vào cốc cùng màu, dọn đồ to nhỏ, lật domino, chia đồ ăn cho Lam. | Lam đánh rơi cây kem. Mèo làm đổ hộp; thứ cuối cùng rơi xuống lại chính là mảnh bản đồ. | Bài "to, nhỏ" quay lại ba lần, mỗi lần một trò: chạm gấu, dọn hộp, hứng đồ rơi. |
| 4 · Cửa hàng | Đi mua đồ, tìm mảnh thứ năm. | Mảnh bản đồ nhảy khỏi hộp, lẫn vào hàng trong tiệm. | **Xe đẩy có số**: bỏ đúng năm món đỏ vào xe. Rổ trái cây có số, đồ chơi phát tiếng (Na trốn sau thùng, bé nghe tiếng đoán đồ). | Cái hộp tự lắc rồi bật mở. Cuối màn mảnh bản đồ nằm trong hộp chạy trên băng chuyền. | Thứ bé tìm cả màn hiện ra ở chỗ không ngờ. |
| 5 · Công trường | Xây ga-ra cho xe tải của Ben, lấy mảnh thứ sáu. | Mảnh bản đồ mắc trên móc cần cẩu. Chú thợ bận, phải giúp chú xây xong tháp. | **Cần cẩu**: bấm số để cẩu đúng số gạch (`craneNumbers`), đặt hình vào chỗ (`garageBuild`), và **thả khối đúng lúc cho tháp cao lên** (`craneStack`). Đóng khung cửa bằng ván dài, ván ngắn; nghe tiếng búa, cưa, bay. | Xe tải của Ben tông đổ tháp của Lam. Lam giận, thở, rồi tự xây lại. | Cả màn là một công trình lớn dần trước mắt bé. Trò thả khối có nhịp, có hồi hộp. |
| 6 · Một ngày của Na | Theo Na từ sáng tới tối. | Na tập xe loạng choạng. Trong giấc mơ, ếch phải qua đường đông xe. | **Chờ đèn xanh rồi chạm cho ếch qua đường** (`frogCross`). Vỗ tay theo tiếng "ba-na-na", ếch nhảy theo tiếng, chạm mặt trời để ngày trôi. | Cái kẹp sách sáng lên: hoá ra là mảnh bản đồ. Ếch trong sách bước vào giấc mơ. | Truyện lồng trong truyện. Trò ếch qua đường phải canh thời điểm. |
| 7 · Đảo Kho Báu | Mảnh cuối nằm trong rương. | Hết gió giữa biển. Hải đăng khoá. Rương có khoá hình. | Mỗi chặng một trò: **chèo thuyền theo tiếng** (`row7`), chìa khoá theo hình (`lighthouse7`), sao biển xếp thành mũi tên (`starfish7`), **lật thẻ tìm cặp mặt giống nhau để mở rương** (`cave7`). | Rương mở ra có nhạc, tiền vàng và chìa khoá vàng mở đảo mới. | Màn ôn mà không giống ôn: mỗi điều đã học thành một chặng của chuyến đi. |

## Sáu điều rút ra

1. **Trò sinh ra từ nơi chốn.** Công trường thì có cần cẩu, vườn tối thì có đèn pin, kệ đổ thì có cái rổ hứng. Trong 8 màn không có hai màn nào cùng trò chính.
2. **Bé làm thì cảnh đổi.** Đếm to thì bóng hạ xuống, vẽ thì xe chạy, bấm số thì gạch được cẩu lên. Trang chỉ chọn thẻ rồi nghe khen là rất ít.
3. **Một mục tiêu theo suốt, và mỗi màn một lần tuột mất.** Mảnh bản đồ thường hiện ra ngay đầu màn, tuột khỏi tay (bay lên cây, mắc trên móc cẩu, lẫn trong tiệm), cuối màn mới lấy được. Bé biết mình đang đi tìm gì và còn mấy mảnh.
4. **Bất ngờ đến từ đồ vật.** Hộp lắc, đèn lồng có bướm, kẹp sách hoá mảnh bản đồ. Không cần lời giải thích: bé nhìn là hiểu.
5. **Một điều học, nhiều vỏ.** "To, nhỏ" có ba trò ở Màn 3; đếm tới mười khi là diều, khi là vịt, khi là kéo bóng.
6. **Cuối màn hứa màn sau.** "Đường đỏ dẫn tới một cửa hàng. Lần sau mình tới đó!"

## Dùng làm thước đo thế nào

Mỗi màn của Unit 3 phải trả lời được năm câu, giống các cột của bảng trên: hôm nay giúp ai, để làm gì; giữa màn hỏng chuyện gì; bé làm gì bằng tay mà màn khác không có; cảnh nào làm bé cười; cuối màn hứa gì. Màn nào còn một ô phải ghi "chọn thẻ" thì chưa đạt.
