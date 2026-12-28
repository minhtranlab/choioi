# Kiểm tra trước khi đẩy

## Kiểm giọng thật: `giong_that.py` (bắt buộc trước mỗi lần đẩy, từ 28/10)

Chơi các màn với **giọng ghi âm thật**, đi đúng đường phát như trên máy phụ huynh, và báo mọi câu **chỉ hiện chữ, không có tiếng**.

Máy tự chơi nhanh (`#fast`, `#auto`, `#time`) không dùng giọng ghi âm, nên không bắt được câu im. Ví dụ ngày 28/10: bé tên Na thì nhiều câu ở Màn 0 chỉ có chữ, máy tự chơi nhanh vẫn báo "không lỗi".

```bash
python3 tools/test/giong_that.py                                   # 8 màn, Chromium, tiếng Anh, bé tên Na (~25–35 phút)
python3 tools/test/giong_that.py --lang vi --name Ben              # tiếng Việt
python3 tools/test/giong_that.py --browser webkit --levels 0-1     # WebKit (bộ máy của Safari), Màn 0–1
python3 tools/test/giong_that.py --speed 1 --vrate 1 --levels 0    # tốc độ thật hoàn toàn
```

**Cách chạy:**
- Mở app như máy mới (bộ nhớ trống), vào trang chào, gõ tên bé, bấm **Chơi ngay** thật. Cú chạm thật mới mở được âm thanh, như trên máy thật.
- Mỗi màn qua màn chờ tải giọng (`voiceGate`), nên chạy ở chế độ giọng ghi âm (`VOICE.mode 'rec'`). Các màn sau, bé chạm trên bản đồ.
- Sau màn chờ, app tự chạm.
- **Tua** cho nhanh: `--speed` (chờ và chuyển động ngắn lại, mặc định 0,3) và `--vrate` (tiếng phát nhanh hơn, mặc định 2,5).
- Mỗi câu vẫn đi đúng đường thật: tìm bản ghi → tải file → giải mã → phát.

**Một câu tính là có tiếng** khi tiếng của đúng câu đó thật sự bắt đầu phát (bắt `AudioBufferSourceNode.start`).

**Câu im được báo kèm lý do:**
- chưa có bản ghi;
- file giọng chưa tải kịp;
- âm thanh bị chặn;
- màn không ở chế độ giọng ghi âm.

**Kết quả:**
- In ra màn hình và ghi file JSON (`--out`).
- Thoát với mã 1 khi có câu im.

**Tên mặc định là Na**, trùng tên một bạn trong đội, nên bắt được cả lỗi tên bé lẫn câu thiếu bản ghi.

**Câu nào thật sự chưa có bản ghi** thì đưa vào `voice/pending-unit1.json` cho chat Giọng.

**Cần:** `pip install playwright` và `python3 -m playwright install chromium webkit`.

## Bé chạm liên tục: `be_cham_lien_tuc.py` (29/10)

Chơi Màn 0 ở **tốc độ thật**, giọng ghi âm thật, với một bé chạm suốt (bấm chuột thật, như ngón tay). Báo câu nào của Chồi bị cắt vì bé chạm.

Luật (mục 131 tài liệu thiết kế): câu dẫn chuyện và câu lệnh của Chồi không bao giờ bị cắt vì bé chạm. Bé chạm đồ vật khi Chồi đang nói thì vẫn có tiếng động nhưng nhỏ hơn. Câu Chồi gọi tên đồ vật ("A taxi!") thì bỏ qua.

```bash
python3 tools/test/be_cham_lien_tuc.py                       # Màn 0, Chromium, bé tên Na (~10 phút)
python3 tools/test/be_cham_lien_tuc.py --browser webkit      # WebKit (bộ máy của Safari, iPad)
python3 tools/test/be_cham_lien_tuc.py --levels 0,1
```

**Cách chạy:**
- Mở app như máy mới, gõ tên bé, bấm **Chơi ngay**, qua màn chờ tải giọng.
- App tự trả lời để màn đi tiếp.
- "Bé" bấm thật:
  - ở trang phố: bấm xe mỗi ~0,45 giây, cả lúc Chồi nói "Here comes my school bus!";
  - ở các trang khác: bấm các bạn, đồ vật trong tranh mỗi ~1,3 giây.

**Kết quả:**
- Số câu của Chồi bị cắt ngay sau cú chạm của bé (phải là 0).
- Số tên đồ vật bị bỏ qua lúc Chồi đang nói.
- Độ to tiếng còi lúc Chồi nói.
- Thoát mã 1 khi có câu của Chồi bị cắt vì bé chạm.

**Chạy khi** sửa phần tiếng (`say`), phần chạm, hoặc trang phố.


## Vùng chạm trên iPad: `vung_cham_ipad.py` (15/11)

Luật (phiếu #1 mục 8, mục 132 tài liệu thiết kế): mọi thứ bé phải chạm có **vùng chạm ít nhất 64×64 px CSS** trên iPad, và **không lớp nào đè lên** (kể cả lớp trong suốt).

```bash
python3 tools/test/vung_cham_ipad.py                        # Màn 6, 7 · iPad 10,9" và iPad mini ngang (~25 phút)
python3 tools/test/vung_cham_ipad.py --levels 5 --sizes ipad10,ipadmini,ipadpro
```

**Cách chạy:**
- WebKit (nhân của Safari) giả iPad: chạm cảm ứng, màn 2x, user agent iPad, khung Safari ngang (iPad 10,9" 1180×740, iPad mini 1133×660, iPad Pro 13" 1366×950).
- Màn tự chơi (chế độ dev, tự trả lời, tốc độ thật, chỉ phụ đề). Màn 7 chạy đủ ba bộ trạm để gặp mọi trò.
- Mỗi thứ đang chờ bé chạm (đồ có `data-live`, đồ để cầm, chỗ đặt, mũi tên vàng, micro) được đo khi đã hiện 0,55 giây và đã thôi lớn dần (mũi tên vàng phóng từ nhỏ ra):
  - **vùng chạm**: từ tâm đi ra bốn phía tới chỗ `elementFromPoint` không còn là nó (tính cả vùng chạm vô hình `::before`);
  - **bị đè**: 9 điểm trong hình của nó, điểm nào thứ trên cùng không phải nó (lớp `pointer-events:none` không tính).

**Kết quả:** in danh sách chỗ chạm nhỏ hoặc bị đè; thoát mã 1 khi có.

**Không đo được ở đây:** ngón tay thật (to hơn con trỏ), iPad thật, vùng an toàn thật. Đồ đang bay (hải âu) được đo ở chỗ nó đang ở lúc đo.

## Bản thử Unit 2 (`u2-thu/`, phiếu #6)

Ba bộ trên chạy engine Unit 1 qua chế độ dev. Bản thử Unit 2 có khung sách truyện riêng và dùng giọng máy, nên có ba bộ tương ứng, cùng cách đo:

| Bộ | Kiểm gì | Lệnh |
|---|---|---|
| `u2_giong_may.py` | Mọi câu hiện trên màn hình đều được gọi đọc bằng giọng máy; câu Việt có từ Anh thì từ Anh do giọng Anh đọc. Bé tên Na, tiếng Anh và tiếng Việt, đủ 11 màn (Màn 10 mở đủ trạm). | `python3 tools/test/u2_giong_may.py` |
| `u2_be_cham.py` | Bé bấm chuột thật liên tục (khoảng 1 cú mỗi giây, có vuốt): không câu dẫn chuyện, câu lệnh hay câu khen nào bị cắt. Câu hỏi dừng khi bé chọn sớm là đúng luật phiếu #6, được đếm riêng. | `python3 tools/test/u2_be_cham.py` |
| `u2_vung_cham.py` | WebKit giả iPad: mọi thứ bé phải chạm có vùng chạm ≥ 64×64 và không bị đè. Đo cả thứ đang bay trong trò thưởng (lúc đã vào hẳn trong trang). Không tính là bị đè: chỗ hứng cú chạm trượt `zm` nằm dưới các chỗ chạm thật, góc khung của hình tròn hoặc hình nghiêng. | `python3 tools/test/u2_vung_cham.py --sizes ipad10,ipadmini` |
| `u2_giong_that.py` (phiếu #8) | Giọng ghi âm thật của Unit 2: mỗi màn như máy mới, bé tên Na, bắt từng câu có thật sự phát bằng bản ghi không; báo câu im và câu về giọng máy. Mặc định bộ kiểm gọi `voiceWant()` hộ app (bản thử 24/12 không tự tải chỉ mục giọng), để kiểm được gói giọng. **`--may-that`: không gọi hộ, đúng như trên máy phụ huynh**; phải qua được phép kiểm này thì mới nói Unit 2 đã chạy giọng thật. `--net 2500`: mạng chậm. | `python3 tools/test/u2_giong_that.py --lang vi` · `… --may-that` |

Máy tự chơi (kể cả cố ý chọn sai) và luật 2 câu: `tools/u2/tu_choi.py`, `tools/u2/kiem_cau.py` (xem `tools/u2/README.md`).

## Ba công cụ thêm ở phiếu #27 (27/12)

Dùng cho bản thử Unit 2–7 (`uN-thu/`), chạy được trên bản trong repo hoặc trên trang thật.

```bash
python3 tools/test/kiem_rec.py 3                                              # Unit 3: màn nào tự vào chế độ giọng ghi âm (không ai nạp chỉ mục hộ app), câu nào thiếu bản ghi
python3 tools/test/kiem_rec.py 2 --url https://minhtranlab.github.io/choioi   # như trên, trên trang thật
python3 tools/test/do_gio.py 2 --k 5                                          # ước thời gian từng màn ở nhịp #time (chạy nhanh gấp k lần rồi nhân lại; chạy lúc máy rảnh)
python3 tools/test/tai_4g.py https://minhtranlab.github.io/choioi 2 0         # tải lần đầu và thời gian mở trên 4G chậm (1,6 Mbit/s)
```

- `kiem_rec.py` chỉ mở màn và đọc dòng nhật ký `level` của app; nó không chơi hết màn. Muốn biết từng câu có phát tiếng không thì chạy `uN_giong_that.py --may-that`.
- `tools/uN/tu_choi.py` nay nhận `--url <trang>` và `--ipad` (user agent iPad, màn 2x) để chơi trên trang thật.
- `u2_cham_don_dap.py`: luật chạm sai dồn dập cho Unit 2 (như các bản của Unit 3–7).

## Trò thả khối của Unit 1: `tha_khoi.py` (28/12, phiếu #28)

Luật: khối chỉ cần **một phần** chạm đích (ô đánh dấu, hoặc khối trên cùng) là đậu, lệch trái hay phải đều được; khối **không bao giờ rơi xuyên** qua khối khác.

```bash
python3 tools/test/tha_khoi.py            # Chromium, bốn kịch bản thả lệch (~1 phút);  --browser webkit · --anh THƯ_MỤC
```

Mở trò bằng chế độ dev, chờ khối lệch đúng một khoảng rồi bấm thả, đo hình chữ nhật của từng khối khi nó dừng. Thoát mã 1 khi có khối chạm đích mà bị tính trượt, khối không chạm mà vẫn đậu, hai khối đè lên nhau, hoặc khối không nằm sát trên khối dưới nó. Chạy khi sửa `craneStack` trong `index.html`.
