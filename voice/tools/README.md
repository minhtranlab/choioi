# Công cụ tạo giọng Chồi (bản 3)

Tạo giọng Chồi bằng máy, chạy lại được: chỉ câu mới, câu đã đổi, hoặc câu đổi giọng/tốc độ mới được tạo lại.

| | Tiếng Anh | Tiếng Việt |
|---|---|---|
| Mô hình | Kokoro-82M (Apache-2.0) | VieNeu-TTS v3 Turbo (Apache-2.0) |
| Giọng Chồi | `af_heart`, speed 0.70 (≈120 từ/phút) | `Đoan Trang` (Bắc, tự nhiên, ≈3,4 tiếng/giây) |
| Giọng các bạn nhỏ | xem mục "Giọng các bạn nhỏ" | xem mục "Giọng các bạn nhỏ" |

Cấu hình nằm trong `config.json`. Đổi giọng, tốc độ hoặc `gap` thì mọi câu sẽ được tạo lại ở lần `make` sau.

## Cách làm từng câu
1. Tên bé trong app được thay bằng `{N}`. Bản ghi bỏ tên đi: "Great job, {N}!" đọc thành "Great job!", "Chào {N}!" thành "Chào con!".
2. Câu được tách thành từng câu nhỏ (ở `.`, `!`, `?`). Mỗi câu nhỏ đọc riêng rồi ghép lại, giữa các câu nghỉ 0,6 giây.
3. Tốc độ do mô hình đọc, không kéo giãn hay nâng giọng sau khi đọc.
4. **Từ tiếng Anh trong câu tiếng Việt** (phương án B, Minh chốt 22/10): phần tiếng Việt do VieNeu đọc, từ tiếng Anh (trong ngoặc kép, chuỗi tách tiếng như `lo - tus`, các từ trong `EN_WORDS`, tiếng đọc chậm đứng riêng như `~ba`) do giọng Anh của Chồi (`af_heart`) đọc; trong một câu, hai phần cách nhau 0,15 giây. Xem `vi_spans()` trong `tao_giong.py`.
5. Kokoro đọc chậm hay chèn một tiếng "ơ" trước từ đầu câu. Vì vậy câu được đọc sau một từ mồi ("Okay.") rồi cắt bỏ từ mồi ở chỗ ngắt đầu tiên.
6. Máy nghe lại từng câu nhỏ (Whisper base.en cho tiếng Anh, Zipformer tiếng Việt). Bản nghe đúng chữ nhất được giữ. Câu nghe chưa thật đúng sẽ được in ra để người nghe lại.
7. Mọi câu được chỉnh cùng độ to, rồi lưu mp3 mono 24 kHz: tiếng Anh 48 kbit/s, tiếng Việt 32 kbit/s (`mp3_kbps` trong `config.json`, chốt 22/10).

## Chạy
Cần: Python 3.10+, `ffmpeg`, `pip install kokoro-onnx vieneu sherpa-onnx soundfile soxr numpy`, và các mô hình trong `~/models` (đổi bằng biến `CHOI_MODELS`):
- `kokoro-v1.0.onnx`, `voices-v1.0.bin`: github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
- `sherpa-onnx-whisper-base.en`, `sherpa-onnx-zipformer-vi-2025-04-20`: github.com/k2-fsa/sherpa-onnx/releases (asr-models)
- `VieNeu-TTS-v3-Turbo` (huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo) và `MOSS-Audio-Tokenizer-Nano-ONNX` (huggingface.co/OpenMOSS-Team/MOSS-Audio-Tokenizer-Nano-ONNX). Tải bằng `snapshot_download(..., local_dir=...)` để được file thật, không phải symlink (onnxruntime ≥1.29 không đọc được symlink của cache).

```bash
cd voice/tools
python3 tao_giong.py lines --log thu-cau.json thu-mix.json so-thu.json   # danh sách câu (--parts chung,man0 để chỉ lấy vài phần)
python3 tao_giong.py make --lang en,vi      # tạo câu còn thiếu (thư mục tạm ~/.cache/choi-voice), theo thứ tự chung, Màn 0, Màn 1…
python3 tao_giong.py pack --lang en,vi      # thêm câu mới/đã sửa vào voice/en.json, voice/vi.json, trong các file mp3 mới ở cuối
python3 tao_giong.py page                   # voice/nghe-thu.html: nghe từng câu giọng mới
```

**Khi có câu mới hoặc câu sửa:** cập nhật `voice/pending-unit1.json`, chạy lại 4 lệnh trên.
- Trong `pending-unit1.json`, câu của một bạn nhỏ ghi thêm `"who": "Lam"` (hoặc Na, Ben, Bac): câu được tạo bằng giọng bạn đó, khoá `@Lam:` + câu.
- Câu tiếng Việt có từ tiếng Anh ghi thêm `"tiengAnhTrongCauViet": ["banana", "ba - na - na"]`: chỉ các chữ đó do giọng Anh của Chồi đọc (phương án B). Danh sách được giữ lại trong `tieng-anh-trong-cau-viet.json` (theo khoá câu), để lần tạo sau vẫn đọc đúng. Câu không ghi danh sách thì công cụ tự đoán (chữ trong ngoặc kép, chuỗi tách tiếng, từ trong `EN_WORDS`). Chỉ câu mới/đã đổi được tạo; các file mp3 đã có trên GitHub giữ nguyên, câu mới nằm trong file mp3 mới ở cuối.

- `lines` giữ mọi câu đã có giọng mới (`manifest-<lang>.json`), thêm câu trong `voice/pending-unit1.json` (các phần trong `--parts`, bỏ trống là tất cả), và mọi câu trong các file `--log`.
- `thu_cau.py` cho app tự chơi các màn trong trình duyệt không đầu và ghi lại mọi câu Chồi nói, để không sót câu nào không có trong `pending-unit1.json` (vd. "See you next time!"): `python3 thu_cau.py 8 0,1,2,3 thu-cau.json` (cần `python3 -m http.server 8765` ở thư mục gốc repo và `pip install playwright`). Kết quả đã chạy cho cả 8 màn: `thu-cau.json` (có cả câu của các bạn nhỏ, cờ `k`). `thu_mix.py` chơi hết 8 màn rồi chơi Fun Mix 3 lần (có trò thưởng): `thu-mix.json`.
- `so_thu.py` liệt kê mọi câu cho thú ăn ở sở thú (8 loài × 7 món), lấy từ dữ liệu của app: `so-thu.json`.
- `pack` mặc định chỉ thêm, không ghi đè file mp3 cũ: câu mới hoặc câu đã sửa nằm trong file mới ở cuối, mỗi file chỉ chứa câu của một nhóm, và số file được xếp vào nhóm đó trong khoá `p` theo thứ tự câu được nói (file đầu của nhóm luôn giữ nguyên, vẫn là đầu màn). `pack --compact` ghi lại toàn bộ theo cấu trúc ở mục dưới (chạy lần đầu 22/10; chạy lại khi đã sửa nhiều lời, để bỏ các đoạn câu cũ đã bị thay).
- `thu_thu_tu.py` cho app tự chơi 8 màn × 8 lần và ghi lại thứ tự câu nói (`thu-thu-tu.json`); `pack` dùng file này để xếp câu theo thứ tự nói và chia nhóm. Có màn mới hoặc đổi nhiều lời thì chạy lại trước `pack --compact`.
- `make --redo '<mẫu>'` tạo lại những câu khớp mẫu (vd. khi đổi cách đọc câu vỗ tay), rồi `pack` thay bản cũ.
- `pack` chỉ đóng gói clip đang chờ trong `~/.cache/choi-voice/<lang>/`; clip đã đóng gói chuyển sang `…/packed/`.

## Trước mỗi lần đẩy giọng (luật từ 28/10)

Chạy bộ kiểm giọng thật `tools/test/giong_that.py` (hướng dẫn: `tools/test/README.md`), ít nhất cho các màn có câu mới, cả hai thứ tiếng, bé tên **Na**:

```bash
python3 tools/test/giong_that.py --levels 4-5 --lang en      # bé tên Na (mặc định)
python3 tools/test/giong_that.py --levels 4-5 --lang vi
```

Bộ này mở app như máy mới, gõ tên bé, chơi bằng giọng ghi âm thật và bắt từng câu có thật sự phát tiếng không. Nó bắt được lỗi mà các cách kiểm cũ (`vEntry` / `vClip`, máy tự chơi nhanh) không bắt được, ví dụ câu im khi tên bé trùng tên Na / Ben / Lam. Có câu im (thoát mã 1) thì không đẩy. Kết quả ghi vào báo cáo gửi chat chính.

## Cấu trúc file giọng (đóng gói theo màn, 22/10)
`voice/en.json`, `voice/vi.json`: `{"n": số file, "c": {hash: [file, vị trí byte, độ dài]}, "p": {nhóm: [các file, theo thứ tự]}, "h": [dấu vân tay từng file]}`. File mp3: `voice/en-00.mp3` … (2 chữ số, quá 99 thì 3 chữ số).

Mỗi nhóm là các file ghi trong `p`, mỗi file khoảng 400 KB: sau `pack --compact` là các file liền nhau; câu thêm hoặc sửa sau đó nằm ở file mới cuối bộ, được xếp vào đúng chỗ trong `p` của nhóm. App luôn đọc thứ tự file theo `p`, không theo số file. Trong nhóm, câu xếp theo thứ tự được nói (lấy từ 64 lần app tự chơi). Ai cũng tải được mọi câu: câu nào nằm ở file chưa tải thì app tải file đó khi cần.

| Nhóm (`p`) | Gồm | EN (48 kbit/s) | VI (32 kbit/s) |
|---|---|---|---|
| `chung` | câu dùng ở từ 2 màn trở lên (khen, nhắc, đếm, Polly và bạn nhỏ nói ở nhiều màn), câu bạn nhỏ không gặp trong lần tự chơi (vd. khi bé chạm vào bạn ấy) | 3 file, 1,10 MB | 2 file, 0,54 MB |
| `man0` … `man7` | câu chỉ màn đó dùng (kể cả câu Polly, bạn nhỏ chỉ có ở màn đó). **File đầu = đầu màn** | 5–11 file/màn, 1,7–4,1 MB | 3–6 file/màn, 1,0–2,3 MB |
| `sothu` | phần cuối mỗi màn: thành phố, sở thú, cho thú ăn (từ câu "This is your city!") | 6 file, 2,23 MB | 4 file, 1,32 MB |
| `ngoai` | câu 64 lần tự chơi không gặp: giảng lại khi bé sai nhiều, Fun Mix, My Games, hộp nhạc… | 7 file, 2,57 MB | 4 file, 1,44 MB |
| `cu` | giọng cũ chưa được thay (khoảng 1.300 đoạn) và giọng bạn nhỏ chung cũ (`@câu`). **Không tải trước**; chỉ tải khi một câu cần tới | 12 file, 11,5 MB | 10 file, 9,3 MB |

- Giọng bản 3 (không tính `cu`): EN 29,3 MB, VI 15,9 MB. Tất cả file giọng: EN 43,4 → 40,8 MB, VI 35,2 → 25,2 MB.
- `chung` + file đầu của màn chứa ít nhất 70–170 giây giọng Chồi đầu màn (EN 19–58 câu, VI 41–101 câu). Trong lúc bé chơi phần đó, 4G chậm (1,6 Mbit/s) tải xong một file 400 KB trong khoảng 2 giây.
- `h`: dấu vân tay nội dung từng file (8 ký tự). App ghép vào đường dẫn (`?v=`), nên file nào đổi thì máy bé tải lại đúng file đó, file không đổi giữ trong máy.
- **Nhóm `cu`:** chưa xoá vì nhiều câu trong app ghép từ chữ lúc chạy (vd. `Look, it’s a ${w}.`), không thể biết chắc đoạn cũ nào không còn dùng. Khi đã thử đủ thành phố, My Games, hộp nhạc, Cài đặt mà không gặp câu giọng cũ nào, có thể bỏ cả nhóm này.

**Gợi ý cho app (chat U1):**
1. Màn chờ: chỉ chờ `p.chung` và `p['man'+li][0]`. Các file sau của màn tải nối tiếp trong lúc bé chơi, theo thứ tự trong `p`.
2. Tải ngầm theo thứ tự: phần còn lại của màn đang chơi, rồi `sothu`, rồi file đầu của màn kế tiếp. `ngoai` tải khi vào Fun Mix / My Games / hộp nhạc, hoặc sau cùng. Không tải trước `cu`.
3. Câu nằm ở file chưa tải: tải ngay file đó (app hiện đã làm vậy, chờ 1,5 giây rồi hiện chữ).

### Unit 2 (phiếu #8, 24/12)

Câu của bản thử Unit 2 (`u2-thu/`) lấy từ `voice/pending-unit2.json` (xuất bằng `python3 tools/u2/xuat.py`, không sửa tay). `lines` đọc cả file này; `pack` xếp mỗi phần vào nhóm riêng: `u2-chung`, `u2-man0` … `u2-man10`, theo thứ tự trong file. Câu trùng hệt một câu Unit 1 (vd. "Great job!") giữ bản ghi cũ ở chỗ cũ; app tìm được câu ở bất kỳ file nào. Cùng cấu hình giọng như Unit 1 (Chồi, Lam, Na, Ben; Polly là bản ghi của Chồi phát nhanh 1,32; từ tiếng Anh trong câu Việt của Chồi theo `tiengAnhTrongCauViet`). Pip không có câu nói: tiếng "pip" là âm thanh tổng hợp trong app (`SFX.pip`).

```bash
python3 tools/u2/xuat.py                            # pending-unit2.json mới nhất
python3 voice/tools/tao_giong.py lines && python3 voice/tools/tao_giong.py make && python3 voice/tools/tao_giong.py pack
python3 tools/test/u2_giong_that.py --lang en && python3 tools/test/u2_giong_that.py --lang vi   # 11 màn, bé tên Na: 0 câu im, 0 câu về giọng máy
python3 voice/tools/tao_giong.py page              # voice/nghe-thu.html (?unit=2: chỉ Unit 2); câu máy nghe chưa khớp: can-nghe.json
```

Lưu ý: một màn Unit 2 chỉ phát giọng ghi âm khi **mọi** câu của màn có bản ghi (`u2allRecorded`); thiếu một câu là cả màn về giọng máy. Mỗi lần chat U2 sửa lời, chạy lại cả chuỗi trên.

**Bổ sung sau khi kiểm chéo (24/12, `docs/bao-cao/8b_2026-12-24.md`):**
- **App chưa tự phát giọng ghi âm.** Bản thử dựng ngày 24/12 không bao giờ tải `voice/<lang>.json` (`tools/u2/build.py` bỏ dòng `voiceWant`, `u2level` không gọi `voiceInit`), nên trên máy thật `u2allRecorded()` luôn sai và mọi màn đọc bằng giọng máy, dù gói giọng đã đủ. Bản vá gợi ý cho chat U2, đã thử: `docs/bao-cao/media/8-u2-nap-giong.patch`. Kiểm đúng như máy thật: `python3 tools/test/u2_giong_that.py --may-that` (không nạp chỉ mục hộ app).
- **Từ tiếng Anh trong ngoặc kép cong** (`“nose”`): `vi_spans` nay bỏ dấu ngoặc, không đưa cho VieNeu các mẩu không có chữ (trước đó VieNeu nhận riêng dấu "?" và đọc thành một tiếng "ừm" sau từ tiếng Anh), dấu "?" đi cùng từ tiếng Anh ("nose?"), và sau từ tiếng Anh có dấu phẩy hoặc dấu hai chấm (`“Nose”, “rose”: …`) thì nghỉ 0,3 giây. 10 câu hỏi vần / âm đầu ("Từ nào nghe giống “nose”? “Rose” hay “hat”?"…) đã được tạo lại. Tiếng trong ngoặc có dấu tiếng Việt (`“ộp”`) không còn bị coi là tiếng Anh.
- **Câu app ghép lúc chạy** không có trong `pending-unit2.json`: trò chia đều nói "Na has more. That is not fair! Move one to Ben." khi bé chia chưa đều (Màn 5: Lam và Na; Màn 6: Na và Ben; Màn 10: Pip và Polly; 6 câu mỗi thứ tiếng). Danh sách: `u2-cau-ghep.json` (dạng file `--log`); lần đầu chạy `python3 tao_giong.py lines --log u2-cau-ghep.json`, sau đó các câu này nằm trong `manifest-<lang>.json` nên `lines` tự giữ. App đổi lời câu này hoặc thêm cặp tên thì sửa file rồi chạy lại. Khi `xuat.py` xuất được các câu này thì bỏ file.
- Whisper của sherpa-onnx 2.x mặc định dừng ở 6 token mỗi giây, câu ngắn bị cắt chữ khi nghe lại: `transcribe` đặt lại giới hạn (`more_tokens`).

### Unit 3 – 7 (phiếu #16, 25/12)

`lines` đọc mọi file `voice/pending-unitN.json` có trong repo (N = 2 … 9; xuất bằng `python3 tools/uN/xuat.py`, không sửa tay). Mỗi phần thành một nhóm riêng (`u3-chung`, `u3-man0` …), theo thứ tự trong file. Câu trùng hệt một câu đã có (Unit 1, Unit 2 hoặc unit trước) giữ bản ghi cũ ở chỗ cũ. File mp3 và khoá cũ không đổi: `pack` chỉ thêm file mới.

```bash
for n in 3 4 5 6 7; do python3 tools/u$n/xuat.py; done
python3 voice/tools/cau_ghep.py                     # câu app ghép lúc chạy -> voice/tools/uN-cau-ghep.json (lines tự đọc)
python3 voice/tools/tao_giong.py lines
python3 voice/tools/tao_giong.py make --unit 3      # chỉ Unit 3 (làm và đẩy từng unit)
python3 voice/tools/tao_giong.py pack --unit 3      # chỉ gói câu mới của Unit 3
python3 tools/test/u3_giong_that.py --may-that --lang en && python3 tools/test/u3_giong_that.py --may-that --lang vi
python3 voice/tools/tao_giong.py page               # voice/nghe-thu.html?unit=3 … ?unit=7
```

**Người lớn (chốt 25/12).** Mỗi người một giọng, khoá `@Tên:câu` như các bạn nhỏ (tên là mã `who` trong app). Tiếng Anh: Kokoro đọc chậm 0,80 có từ mồi (như Chồi, Bác), giọng `bf_` / `bm_` đọc giọng Anh-Anh. Tiếng Việt: giọng có sẵn của VieNeu. Lý do chọn:

| Người | Mã | Tiếng Anh | Tiếng Việt | Vì sao |
|---|---|---|---|---|
| cô Ba (sạp trái cây) | `CoBa` | `af_bella` | Mỹ Duyên (nữ, miền Nam) | người bán hàng vui, ấm; tên "cô Ba" là cách gọi miền Nam nên giọng Việt miền Nam |
| dì Sáu (sạp rau, sọt) | `DiSau` | `bf_emma` | Thục Đoan (nữ, miền Nam) | lớn tuổi hơn cô Ba, hay "Ối"; giọng Anh-Anh trầm hơn để nghe khác cô Ba |
| bác Tư (xe trái cây) | `BacTu` | `bm_george` | Thái Sơn (nam, miền Nam) | đàn ông lớn tuổi, giọng trầm; khác bác lái cần cẩu Unit 1 (`am_michael`, Hải Đăng) |
| cô Năm (xe bánh mì) | `CoNam` | `af_nova` | Kim Thanh (nữ, miền Nam) | trẻ, sáng giọng, rao bánh |
| mẹ Na | `Me` | `af_sarah` | Ngọc Linh (nữ, miền Bắc) | mẹ của bạn nhỏ nói giọng Bắc như Na; điềm, kể chuyện; khác Chồi (Đoan Trang) |
| mẹ Pip (khủng long mẹ, Unit 7) | `Mum` | `af_kore` | Ngọc Trân (nữ, miền Trung) | giọng trầm, ấm, khác hẳn mọi người còn lại |
| Pip (một câu: "Friends!" / "Bạn bè!") | `Pip` | `af_bella`, khoang giọng 1,3, cao độ 1,9 | Trúc Ly, khoang giọng 1,3, cao độ 1,9 (`vieneu_shift`) | khủng long con nói tiếng đầu tiên: nhỏ và cao hơn ba bạn nhỏ; thử 2,3 thì máy nghe "Thanks", 1,9 vẫn nghe ra |

Không giọng người lớn nào trùng giọng của Chồi (`af_heart`, Đoan Trang), ba bạn nhỏ (`af_river`, `af_sky`, `bf_isabella`; mẫu từ Hải Đăng, Trúc Ly, Minh Đức) hay bác Unit 1. Unit 7 ghi người nói ở `nguoiNoi` ("mẹ Pip", "Pip"), app tìm khoá `@Mum:` và `@Pip:`: `lines` tự đổi. Câu Việt của người lớn hay bạn nhỏ có từ tiếng Anh (`tiengAnhTrongCauViet`, Unit 3+): từ tiếng Anh đọc bằng giọng tiếng Anh của chính người đó (Unit 1, 2 không đổi).

**Âm rời của chữ (Unit 3+, `am_roi.py`).** Một chữ cái đứng riêng trong câu ("starts with s", "the letter a,", "S for six", chữ “s” trong câu Việt, "c… a… t.") đọc bằng âm, không đọc tên chữ. "a", "A", "I" chỉ là chữ cái khi đứng như chữ ("with a!", "A for apple"); "mark it with p" trong vè Pat-a-cake và "E-I-E-I-O" giữ tên chữ. Kokoro đọc riêng một âm (đưa thẳng ký hiệu âm) không ổn: hay thêm một nguyên âm hoặc một tiếng "ừ" trước, nên âm được **cắt từ một từ** Kokoro đọc bằng ký hiệu âm, chỗ cắt tìm bằng máy (đoạn im, đoạn có tiếng thanh, đoạn xì):
- t, p, k (c): tiếng bật ở cuối "cat", "tap", "pick" (chỉ hơi bật, không kèm nguyên âm), 0,09–0,12 giây.
- d, g: đầu "dog", "gap": tiếng thanh và tiếng bật, chưa tới nguyên âm, khoảng 0,1 giây.
- s: tiếng xì cuối "kiss"; m, n: đoạn ngậm miệng ở đầu "mːː", "nːː" (Kokoro đọc dài; giữ phần gần như không có năng lượng từ 1 đến 3 kHz); kéo dài thành 0,45 giây ("sss", "mmm", "nnn").
- a, o, i: nguyên âm của "cat", "cot", "kit" (giữa hai phụ âm), kéo thành 0,28 giây.
Âm do giọng tiếng Anh của người nói (bạn nhỏ: từ `af_heart` rồi đổi khoang giọng và cao độ như giọng bạn đó). Trước âm nghỉ 0,12 giây, giữa hai âm ("c… a… t.") 0,45 giây; phần chữ trước âm đọc với dấu phẩy để giọng không hạ xuống như hết câu. Máy nghe không kiểm được âm rời, nên trang nghe đưa câu đầu tiên của mỗi âm, mỗi unit vào mục "Minh nên nghe".

**Câu ghép lúc chạy (`cau_ghep.py`).** Hai kiểu: trò chia đều ("Lam has more. That is not fair! Move one to Na.", tên lấy từ `names:` của trang) và trang micro có bạn làm mẫu khi bé nói đúng ("You said it, just like Na!" / "Con nói giống hệt Na!"). `cau_ghep.py` đọc mã của `uN-thu/src/` (không sửa) và ghi `uN-cau-ghep.json`; `lines` tự đọc mọi file `u*-cau-ghep.json`.

**Tiếng con vật, tiếng xe:** giữ tiếng tổng hợp có sẵn của app.

## Phần trong index.html (đã làm 21/10, commit 186183a; chat U1 sửa lại 22/10, commit 1c80eaf)
1. **Tải trước theo màn, có màn chờ.** Màn có `I.p['chung']` và `I.p['man'+li]`: app chỉ chờ `p.chung` và file đầu `p['man'+li][0]` (22/10 tối, chat U1), màn chờ có thanh "Đang tải giọng nói của bài" với bóng bay và trò chạm bong bóng. Sau đó tải ngầm lần lượt: phần còn lại của màn, `sothu`, file đầu của màn kế tiếp, rồi `ngoai`; vào thành phố thì tải `sothu`, vào My Games / Fun Mix / hộp nhạc thì tải `ngoai`. Không tải trước `cu`. Giọng đã tải được giữ trong máy (Cache Storage, theo `h`).
2. **Không lẫn giọng máy.** Câu thiếu bản ghi hoặc chưa tải kịp chỉ hiện chữ; không bao giờ đọc cả màn bằng giọng máy (bỏ từ 22/10).
3. **Giọng bạn nhỏ.** App tìm khoá `"@" + khoá câu` (hash của chuỗi đó) cho câu của Lam, Na, Ben trước; có thì phát nguyên tốc độ, chưa có thì dùng bản của Chồi nâng 1.12. Polly giữ 1.32. Khi ghi giọng `kid`, `pack` cần ghi câu đó dưới khoá có `@`.
4. **Tốc độ Chậm / Vừa / Nhanh (hoãn 22/10, chưa có bộ nào).** App đọc `voice/<lang>-s.json` với `voice/<lang>-s-NN.mp3` (Chậm), `voice/<lang>-f.json` với `voice/<lang>-f-NN.mp3` (Nhanh), cùng định dạng `en.json` (có khoá `p`); Vừa là bộ hiện có. Nghỉ sau câu 800 / 650 / 520 ms. Dòng chọn tốc độ trong Cài đặt chỉ hiện khi có đủ bộ Chậm và Nhanh.

## Giọng các bạn nhỏ (chốt 22/10)
- Mỗi người nói một giọng riêng, khoá `"@" + tên + ":" + câu` (`@Lam:Yes!`, `@Na:Ừ.`, `@Bac:…`). Danh sách câu: `cau-ban-nho.json`, tạo bằng `ban_nho.py`: câu chung `ANY` ghi cho cả ba bạn; câu riêng `OWN` ghi cho đúng người đó; câu sở thú lấy từ dữ liệu app. Thêm câu mới cho bạn nhỏ thì sửa `ban_nho.py`, chạy lại, rồi `lines` → `make` → `pack`.
- Tiếng Anh (`kokoro_kid`): Kokoro đọc ở tốc độ thường, không có từ mồi. Sau đó thu nhỏ khoang giọng (`formant`) và nâng cao độ (`pitch`) thành giọng trẻ 5 tuổi. Lam: `af_river` 1.15 / 1.45; Na: `af_sky` 1.15 / 1.55; Ben: `bf_isabella` (Anh-Anh) 1.12 / 1.25.
- Tiếng Việt (`vieneu_clone`): VieNeu đọc theo giọng mẫu trẻ con trong `kid-ref/` (mẫu làm từ giọng VieNeu Hải Đăng, Trúc Ly, Minh Đức đổi khoang giọng và cao độ). Giọng ra do mô hình đọc, không xử lý sau.
- Câu của bạn nhỏ được đọc liền một hơi khi máy nghe đủ rõ; nếu không thì đọc từng câu nhỏ, nghỉ 0,4 giây.
- Bác lái cần cẩu (`Bac`): Kokoro `am_michael`, VieNeu `Hải Đăng`.
- App cần sửa để tìm các khoá này: xem `claude/prompt-chat-chinh-giong-ban-nho.md` trong Project.
