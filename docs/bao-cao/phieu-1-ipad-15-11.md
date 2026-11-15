# Phiếu việc #1 · Lỗi Minh gặp khi chơi Unit 1 trên iPad (07–08/11, 11/11)

*Báo cáo 15/11/2026. Mục 132 (bản 40) của tài liệu thiết kế ghi các luật mới. Video ở `docs/bao-cao/media/`.*

## Cách thử

Mọi mục được thử trong **WebKit**, nhân trình duyệt của Safari, chạy bằng Playwright và giả iPad: chạm cảm ứng, màn 2x, user agent iPad, đúng cỡ khung Safari.

| Máy giả | Khung (px CSS) |
|---|---|
| iPad 10,9" ngang, có thanh địa chỉ | 1180×740 |
| iPad 10,9" ngang, có thêm thanh tab | 1180×700 |
| iPad mini ngang | 1133×660 |
| iPad Pro 13" ngang | 1366×950 |
| Mở từ Màn hình chính | 1180×820 |
| Safari phóng to chữ 115%, 125%, 150% | 1026×643, 944×592, 786×493 |
| iPad dọc | 820×1106, 744×1060 |

**Về iPad dọc:** app chỉ chơi màn hình ngang (mục 92, 96). Cầm dọc thì lớp phủ "Turn your phone sideways!" hiện và màn đang chơi tạm dừng; xoay ngang lại thì chơi tiếp.

- Ở dọc đã thử: lớp phủ hiện đúng.
- Sửa thêm: trước đây một màn **bắt đầu** lúc iPad đang dọc vẫn chạy sau lớp phủ, Chồi nói mà bé không thấy. Nay màn đó dừng chờ, như khi xoay giữa chừng.
- Bố cục chơi chỉ đo ở ngang.

**Giả lập không làm được:**
- chụm hai ngón (pinch);
- ngón tay thật kéo trên kính (Playwright chỉ kéo được bằng con trỏ chuột);
- hộp xin quyền micro của Safari, micro thật, ghi âm audio/mp4 (WebKit của Playwright trên Linux không có MediaRecorder);
- vùng an toàn và thanh công cụ thật của Safari.

Những phần này cần Minh thử lại trên iPad thật (xem cuối báo cáo).

**Video:** quay bằng WebKit giả iPad 10,9" ngang, tốc độ thật, chỉ phụ đề (không có tiếng), 960 px, 20 khung/giây. Bộ ghi hình WebKit trên máy chủ chậm thỉnh thoảng cho ra vài khung trắng cả tranh, lúc tranh phải vẽ lại nhiều (cửa cuốn bắt đầu chạy, trời đổi màu); các khung đó đã được thay bằng khung ngay trước. Nếu trên iPad thật thấy tranh nháy trắng thì báo lại.

## Chín mục

### 1. Kéo–thả: thả gần là tự hút vào

**Nguyên nhân (đã kiểm trong code).** Từ 20/10 (mục 100), app không có kéo–thả, chỉ có "chạm để cầm, chạm để đặt".

- Bé kéo theo bản năng: đặt ngón lên đồ rồi trượt tới chỗ. Ngón tay di chuyển thì Safari không gửi cú chạm (click) nào, nên đồ không được cầm lên.
- Nếu đồ đã được cầm bằng một cú chạm, kéo tới chỗ rồi nhấc tay cũng không có cú chạm, nên đồ không được đặt.
- Chỗ đặt chỉ nhận chạm trong mép 18–24 px quanh nó.

**Sửa.** Kéo thật được ở mọi trò "cầm và đặt":
- `holdPlace`: nhà để xe, dọn đồ, bút màu, quả vào giỏ, vỏ sò, cua…;
- `makeDrag`: các trò cũ còn trong Fun Mix;
- `holdAndGive`: chia đồ ăn cho bạn.

Cách chạy:
- Bé ấn vào đồ và kéo quá 12 px thì đồ được cầm lên và đi theo ngón tay.
- Nhấc tay trong **vùng hút** của một chỗ đặt thì đồ tự vào, không cần chạm thêm.
- Vùng hút là hình chữ nhật của chỗ đặt, nới mỗi phía thêm 1/4 cỡ của nó và ít nhất 48 px (khoảng 1 cm trên iPad). Như vậy vùng hút luôn ≥ 1,5 lần cỡ chỗ đặt.
- Mấy chỗ cùng trong tầm thì chỗ có tâm gần nhất thắng.
- Trong lúc kéo, khi vào vùng hút: chỗ đặt sáng viền vàng, có tiếng "tinh" nhỏ, đồ bị hút về phía chỗ đó 35%.
- Thả xa mọi chỗ: đồ bay về chỗ cũ, như chạm ra ngoài.
- Thả gần chỗ sai: như đặt sai trước đây (đồ bay về, Chồi nói vì sao).
- Chạm–chạm vẫn dùng được, và cũng nhận chạm gần trong vùng hút.

Riêng cho Safari:
- Đồ để kéo có `touch-action: none`.
- Trong lúc kéo, trang không cuộn và không phóng to (`touchmove` bị chặn).
- Ấn lâu không hiện menu.

**Thử (WebKit, iPad 10,9" ngang):**
- Nhà để xe: 4 hình, mỗi hình thả **ngoài** chỗ của nó 16–40 px (qua mép phải và mép dưới): cả 4 vào chỗ.
- Thả lên trời: hình bay về.
- `makeDrag`: thả lệch 30 px bên trái, 20 px bên dưới chỗ đặt: vào chỗ.
- Chia đồ ăn: thả bánh cách Lam 30 px: Lam nhận, bánh nằm trên tay Lam.

Video: `muc1-keo-tha-tu-hut.mp4`.

### 2. Trang nói theo: micro

**Nguyên nhân (đã kiểm trong code):**
1. **Micro lúc có lúc không hiện.** Nút micro chỉ hiện khi trạng thái micro chưa là "bị từ chối". Mọi lần xin micro thất bại (kể cả bấm ra ngoài hộp hỏi quyền, hay lỗi một lần) đều ghi "bị từ chối" cho cả phiên. Từ đó micro biến mất ở mọi trang nói, tới khi tải lại trang.
2. **Bấm mà không ghi trên iPad.**
   - Từ mục 54, app đặt `navigator.audioSession.type = 'playback'` (iPadOS 17 trở lên) để có tiếng cả khi gạt nút im lặng. Phiên âm thanh "playback" không dành cho ghi âm.
   - Lệnh xin micro (`getUserMedia`) được gọi **sau** cú chạm (trong một promise), không phải ngay trong cú chạm.
   - Không chọn định dạng ghi (Safari ghi `audio/mp4`).

**Sửa:**
- **Micro luôn hiện** ở cả ba chỗ: nói như bạn (`sayLikeFriend`), nói như Polly, đếm to.
- Không có tiếng từ micro (bé không chạm, bị từ chối, máy không có micro) thì đi tiếp bằng "Let's say it together!" như cũ, không kẹt. Không có câu mới.
- Lệnh xin micro gọi **ngay trong cú chạm** vào nút micro (`touchend`, `click`).
- Lúc micro mở, phiên âm thanh là `play-and-record`; đóng micro thì trở lại `playback`, và âm thanh của app được mở lại nếu iPad đã ngắt (trạng thái `interrupted`).
- Định dạng ghi: Safari `audio/mp4`, máy khác `webm/opus` (`RECMIME`).
- Trạng thái micro:
  - `denied`: chỉ khi ba mẹ bấm "Không cho phép";
  - `none`: máy không có micro;
  - `fail`: lỗi khác, lần sau thử lại.
- Settings có dòng "Chưa mở được micro. Thử lại nhé." cho `fail`.

**Thử:**
- WebKit giả iPad:
  - micro hiện, kể cả khi trước đó đã "bị từ chối";
  - lệnh xin micro chạy **trong** sự kiện `touchend` thật của cú chạm;
  - máy thử không có micro: trang đi tiếp tới mũi tên vàng.
- Chromium có micro giả: ghi được, phát lại "Listen! That's you!", lưu giọng bé (`webm/opus`).
- Không thử được: hộp hỏi quyền thật của Safari, ghi `audio/mp4`, phiên âm thanh. **Cần Minh thử trên iPad.**

### 3. Sở thú bị cắt, mất khay đồ ăn và nút Home

**Thử trước khi sửa.** Không lặp lại được trong giả lập. Ở mọi cỡ trong bảng trên (cả Safari phóng to chữ 150%, có thanh tab, iPad mini, mở từ Màn hình chính), khay đồ ăn (góc dưới trái) và nút Home (góc trên trái) đều nằm trọn trong khung.

**Nguyên nhân có lẽ nhất (đã kiểm trong code):** trang bị **phóng to bằng hai ngón**.
- Thân trang dùng `touch-action: manipulation`, cho phép chụm hai ngón; Safari bỏ qua `user-scalable`.
- Bản đồ sở thú có cử chỉ chụm riêng, nhưng cú chụm bắt đầu trên khay, nút hay phụ đề thì cả trang bị phóng to.
- Trang phóng to chỉ còn thấy một phần của sở thú toàn màn hình, nên khay (góc dưới trái) và Home (góc trên trái) ra ngoài.

Thêm một chỗ: app đã có khoảng cách vùng an toàn (`env(safe-area-inset-*)`) nhưng thẻ viewport thiếu `viewport-fit=cover`, nên các khoảng đó luôn bằng 0.

**Sửa:**
- Thẻ viewport: `maximum-scale=1, viewport-fit=cover`. Khoảng vùng an toàn của khay, Home, nút Next ở thành phố nay có giá trị thật.
- Trang của bé (`#root.kid`): `touch-action: pan-x pan-y`, không chụm phóng to được. Bản đồ sở thú vẫn chụm được bằng cử chỉ riêng.
- Chặn `gesturestart` / `gesturechange` (cử chỉ chụm của Safari) trên trang của bé.
- Nếu trang vẫn bị phóng to: sau 0,35 giây app ghi lại thẻ viewport để Safari trở về tỉ lệ 1.
- Trang ba mẹ vẫn phóng to được.

**Thử:** giả lập ở 10 cỡ khung (bảng trên): khay và Home nằm trọn trong khung; kéo đồ ăn tới khỉ, chim cánh cụt được (video `muc3-so-thu-ipad.mp4`: iPad 10,9" rồi iPad mini). Không thử được cú chụm thật: **cần Minh thử.**

### 4. Màn 5: cửa cuốn nhà để xe không chạy

**Nguyên nhân.** Cửa "cuộn lên" bằng `transition: clip-path` từ `none` tới `inset(0 0 100% 0)`. Không trình duyệt nào chuyển dần được từ `none` sang `inset()`. Đã đo: cả WebKit và Chromium đều nhảy thẳng tới cuối, nên cửa biến mất ngay. Không phải thuộc tính Safari thiếu, nhưng trên iPad đó là cái Minh thấy.

**Sửa:**
- Tấm cửa trượt lên trong khung của nó (`overflow: hidden` và `transform: translateY(-100%)`, 0,8 giây). Đóng lại theo đúng đường đó.
- Phía sau cửa có lòng nhà để xe màu tối, thay cho ô trống nét đứt của tranh. Xe tải chạy vào chỗ tối rồi mờ đi.

**Thử:** WebKit đo giá trị transform giữa chừng (−7,5 px … −143 px) khi mở và khi đóng.

Video: `muc4-cua-cuon-garage.mp4`.

### 5. Cảnh hài khi bật Giảm chuyển động (Reduce Motion)

**Nguyên nhân (đúng như Brain đoán).** Mục 128 (1) đặt luật "máy bật giảm chuyển động thì không có cảnh". iPad của Minh bật Reduce Motion nên cả 6 cảnh đều bị bỏ (Màn 5 là mái nhà biết đi).

**Luật mới: gọn lại, không bỏ qua.** Thư mục `art/canh-hai` không bị đụng; app làm cảnh nhẹ đi khi chạy (`calmScene`):
- xoay, lắc nhỏ (tới 25°) chỉ còn 1/3;
- co giãn, nhún nhảy nhỏ còn chưa tới một nửa;
- động tác lặp chỉ chạy một lần;
- cánh vỗ chậm hơn (0,7 giây);
- giữ nguyên các chuyển động của câu chuyện (đồ đi đâu, cú ngã, mắt mở), nên trò đùa vẫn y như cũ.

**Thử:** WebKit giả iPad, bật Reduce Motion: cả 6 cảnh Màn 1–6 đều chạy (bong bóng, dơi, mèo đội vịt, nải chuối, mái nhà, vỏ chuối), không lỗi, ghi nhận `calm: true`.

Video: `muc5-canh-hai-giam-chuyen-dong.mp4` (có Reduce Motion), `muc5-canh-hai-binh-thuong.mp4` (không, để so).

### 6. Sai 2 lần thì tay ở lại chỉ đáp án

**Nguyên nhân.** Sau lần sai thứ hai, code đưa tay tới đáp án đúng, chờ 0,6–0,7 giây rồi **ẩn tay**. Tối 29/10 báo "đã đúng, không cần sửa" là sai: tay chỉ ở lại chưa tới một giây.

**Sửa (`pinHand`).** Tay tới đáp án đúng và **ở lại chỉ vào đó** (không chạm thay bé) tới khi bé chạm một đáp án.
- Đồng hồ gợi ý và câu Chồi hỏi lại không làm tay đi chỗ khác.
- Sang trang mới hay rời màn thì tay ẩn.
- Áp dụng cho: mọi câu chọn (`kidRound`, `stepPick`), bọ rùa, và trò đếm (đếm lại cùng nhau xong thì tay ở lại trên số đúng).

**Thử:** WebKit, chạm sai 2 lần rồi chờ 12 giây (dài hơn lượt gợi ý 8 giây), đo vị trí bàn tay 8 lần:
- Màn 6 "Na goes to sleep. Is it morning or night?": 8/8 lần tay ở trên đáp án đúng;
- Màn 7, trò dừa to, nhỏ: 8/8 lần.

Chạm đúng thì tay đi.

### 7. Màn 6: giấc mơ mờ dần (đã có ở eca9ddc)

**Thử lại trên WebKit, không sửa.** Vào giấc mơ (phòng Na ban đêm → đường tới trường) và ra (→ phòng Na buổi sáng) đều là mờ dần với `XFADE_MS = 1000`, không trượt. Độ mờ của trang cũ giảm dần 0,99 → 0,8 → 0,3 → 0,02. Trang sau (cổng trường) vẫn trượt như luật (sang nơi khác).

### 8. Màn 6, Màn 7: vùng chạm ≥ 64×64

**Cách đo.** Công cụ mới `tools/test/vung_cham_ipad.py` đo mọi thứ bé phải chạm ở Màn 6 và Màn 7:
- Màn 7 chạy đủ ba bộ trạm (biển, hải đăng, bãi biển) để gặp cả 9 trò;
- hai cỡ: iPad 10,9" và iPad mini;
- vùng chạm đo từ tâm ra bốn phía bằng `elementFromPoint`;
- "bị đè" là 9 điểm trong hình mà thứ trên cùng không phải nó (lớp `pointer-events: none` không tính).

**Tìm ra:**

| Chỗ | Trước | Sửa |
|---|---|---|
| Màn 6, chuông xe Na | 44×44 | ít nhất 72×72 |
| Màn 7, dừa nhỏ | 48×51 | vùng chạm vô hình ít nhất 70×70 (hình giữ cỡ, dừa nhỏ vẫn nhỏ) |
| Màn 7, vỏ sò | 61×54 (mini 52×46) | ít nhất 70×70 |
| Màn 7, hải âu, phao chuông | hải âu cao 58 (mini) | ít nhất 76×76 |
| Micro (mini) | 62×62 | ít nhất 68 |
| Mũi tên vàng ở khung nhỏ | 56–63 | ít nhất 68 |
| Màn 7, vỏ sò cuối nằm một phần dưới xô hồng | mép trái xô bị vỏ sò nhận chạm, bé chạm xô có thể lại cầm vỏ sò | hai xô dời phải (61%, 75%), vỏ sò cuối dời trái 1%, xô nằm trên vỏ sò |

**Kết quả sau sửa:** mọi chỗ chạm ở Màn 6 và Màn 7 (cả ba bộ trạm, cả hai cỡ) ≥ 64×64 và không bị đè.

Không thấy lớp trong suốt nào đè lên: trang cũ đang mờ dần, lớp đêm, lớp nắng đều `pointer-events: none`.

Một điều để Minh xem: hải âu bay qua lại liên tục (16 giây một vòng, mục 120). Đồ đang bay khó chạm hơn với bé 4 tuổi; chưa đổi.

Video: `muc8-vung-cham-man7.mp4` (trò vỏ sò, Màn 7). Khung xanh nét đứt là vùng chạm thật đo trên trang, kèm số đo: mỗi vỏ sò 70×70, mỗi xô 94×94. Số đo của mọi chỗ khác lấy từ công cụ đo, ở bảng trên.

### 9. Màn 6, nhà Na sáng–chiều–tối: mũi tên vàng bị che

**Nguyên nhân (tìm bằng đo).** Ở trang "xếp một ngày của Na" (bé chọn việc Na làm theo buổi), cột ba thẻ tranh nằm bên phải tranh (`.sbunder.side`, z-index 8), đè lên mũi tên vàng (z-index 6) ở góc dưới phải. Trên iPad 10,9" ngang, thẻ "buổi tối" che 3/9 điểm của mũi tên.

Không phải lớp nắng hay lớp đêm (`.d6haze`, `.nightveil`): hai lớp đó nằm trong tranh, dưới mũi tên. Trang chạm mặt trời (đầu Màn 6) không bị.

**Sửa (cả app, trong `nextPage`):**
- Mũi tên luôn ở trên mọi hàng thẻ (z-index 9).
- Nếu một hàng thẻ sẽ chạm mũi tên thì mũi tên đứng cạnh hàng đó: bên trái cột thẻ, hoặc trên hàng thẻ dưới tranh.
- Khung đổi cỡ (xoay iPad, thanh Safari ẩn hiện) thì mũi tên tìm lại chỗ.

**Thử:** WebKit ở iPad 10,9", iPad mini, iPad Pro 13", Safari phóng to chữ 125%: cả 9/9 điểm trúng mũi tên. Đổi khung 1180×740 → 1133×660 → 1366×950 → 1180×740 khi mũi tên đang chờ: lần nào cũng 9/9.

Video: `muc9-nut-di-tiep.mp4`.

## Kiểm tra trước khi đẩy

| Bộ kiểm | Kết quả |
|---|---|
| `tools/test/giong_that.py` (bé tên Na, 8 màn, giọng ghi âm thật) | 976 câu, **0 câu chỉ hiện chữ**, không lỗi trang |
| `tools/test/be_cham_lien_tuc.py` (Màn 0, tốc độ thật, bé chạm liên tục) | 159 câu, bé chạm 161 lần, **0 câu của Chồi bị cắt vì bé chạm**; tiếng còi lúc Chồi nói ở 35% (chạy hai lần, lần trước 174 câu, 191 lần chạm, cũng 0) |
| `tools/test/vung_cham_ipad.py` (mới; Màn 6, Màn 7 đủ ba bộ trạm; iPad 10,9" và iPad mini) | 8 lượt, 305 chỗ chạm: **0 chỗ dưới 64×64, 0 chỗ bị đè** |
| Máy tự chơi 8 màn: trả lời đúng; cố tình sai 35%; chơi lại màn đã xong | không lỗi |
| Fun Mix (51 lượt), My Games (9 trò) | không lỗi |
| Trang chào, đăng ký, đăng nhập, đồng bộ Google Sheet giả (40 bước) | 40/40 |
| Kiểm riêng từng mục (WebKit giả iPad) | như ghi ở từng mục trên |

Không đụng `voice/`, `art/`. Không thêm câu thoại mới (lời mới duy nhất là một dòng chữ cho ba mẹ trong Settings: "Chưa mở được micro. Thử lại nhé.").

## Minh thử lại trên iPad thật

Các mục chỉ thử được trên giả lập: **1** (ngón tay kéo thật), **2** (micro), **3** (chụm hai ngón), và nhìn lại **4, 5, 8, 9** trên máy thật cho chắc.

**Chuẩn bị:**
- Mở Safari, tải lại link app (kéo xuống để tải lại, hoặc đóng tab rồi mở lại) để có bản mới.
- Muốn thử micro như lần đầu: iPad **Settings → Apps → Safari → Microphone** (iPadOS cũ: **Settings → Safari → Microphone**) chọn **Ask**.

**Mục 1, kéo–thả:**
1. Vào Màn 5, tới trang nhà để xe (đặt cửa cuốn, cửa sổ vuông, cửa sổ tròn, mái).
2. Ấn ngón tay lên cửa cuốn rồi kéo (không nhấc tay) về phía ô cửa lớn.
3. Khi tới gần, ô sáng viền vàng: nhấc tay ở chỗ **lệch ra ngoài ô** một chút (khoảng một đầu ngón tay). Cửa phải tự vào ô.
4. Kéo cửa sổ vuông lên trời rồi nhấc tay: cửa sổ bay về chỗ cũ.
5. Thử thêm Màn 3 (dọn đồ chơi vào hộp to, hộp nhỏ) và Màn 7 (vỏ sò vào xô).
6. Chạm–chạm (chạm đồ rồi chạm chỗ) vẫn phải được.

**Mục 2, micro:**
1. Vào Màn 5, trang sơn nhà để xe ("They are all blue.").
2. Micro phải hiện; chạm micro. iPad hỏi quyền micro: bấm **Allow**.
3. Nói "They are all blue." Sau đó app phải phát lại giọng mình ("Listen! That's you!").
4. Thử lần nữa ở Màn 3 ("I feel happy."): micro vẫn hiện.
5. Thử từ chối: Safari **aA → Website Settings → Microphone → Deny**, tải lại trang, vào lại trang nói. Micro vẫn hiện; chạm micro thì app nói "Let's say it together!" rồi đi tiếp, không đứng yên.
6. Nhớ đặt lại **Ask** hoặc **Allow** sau khi thử.

**Mục 3, sở thú:**
1. Mở My City (sở thú), chơi tự do.
2. Đặt hai ngón lên khay đồ ăn hoặc phụ đề rồi doãng ra như phóng to ảnh: trang **không** được phóng to.
3. Chụm, doãng hai ngón trên bản đồ sở thú: bản đồ vẫn phóng to, thu nhỏ như cũ.
4. Khay đồ ăn (góc dưới trái) và nút Home (góc trên trái) luôn thấy.
5. Thử cả khi mở app từ Màn hình chính (biểu tượng Chồi Ơi).

**Mục 4, cửa cuốn:** Màn 5, trang sơn xanh: cửa sơn xanh rồi **cuộn lên** (thấy lòng nhà để xe tối), xe tải chạy vào, cửa cuộn xuống.

**Mục 5, cảnh hài:**
1. Bật **Settings → Accessibility → Motion → Reduce Motion**.
2. Vào Màn 5: mái nhà dưới đất tự đi bằng hai chân vẹt, Polly kêu "Triangle!". Cảnh phải có, chỉ nhẹ hơn.
3. Nếu tiện, thử Màn 6 (sau trò vỗ tay bữa sáng: vỏ chuối).

**Mục 6, bàn tay:** một câu chọn bất kỳ (vd. Màn 6 "Is it morning or night?"): chọn sai hai lần rồi để yên: tay phải chỉ vào đáp án đúng và ở yên đó tới khi chạm.

**Mục 8, Màn 6 và 7:** bấm chuông xe Na (Màn 6), quả dừa nhỏ, các vỏ sò, hải âu (Màn 7): chạm có dễ không.

**Mục 9, mũi tên vàng:** Màn 6, trang xếp một ngày của Na: xong ba tranh, mũi tên vàng phải thấy trọn và bấm được (trên iPad 10,9" nó đứng bên trái cột tranh; khung nào cột tranh không chạm tới góc thì vẫn ở góc dưới phải). Xoay iPad dọc rồi ngang lại ở trang này: mũi tên vẫn thấy.
