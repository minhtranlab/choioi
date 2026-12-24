# tools/u7 · công cụ của Unit 7 (Phiếu #15)

Unit 7 (Chương 7 · Review and Showcase) là chương cuối của lớp Chồi. Bản thử ở `u7-thu/`, dựng từ trang chính Unit 1 (`index.html` ở gốc, không sửa) + máy sách truyện + 9 file màn. Mọi thứ của Unit 7 nằm ở `u7-thu/`, `art/u7/`, `tools/u7/`, `docs/u7/`, cộng `voice/pending-unit7.json` và `tools/test/u7_*.py`.

## Dựng lại bản thử

```
python3 tools/u7/ve.py            # vẽ hình của Unit 7 vào art/u7/ (nen/, do/)
python3 tools/u7/dung_lai.py      # tìm hình của Unit 2–6 mà Unit 7 dùng lại → tools/u7/dung-lai.txt (trỏ tới, không chép, không sửa)
python3 tools/u7/build.py         # → u7-thu/index.html (báo lỗi nếu thiếu hình nào)
```

Thêm tên hình mới trong file màn thì chạy lại `dung_lai.py` trước `build.py`. Thứ tự ưu tiên khi trùng tên: art/u7 > u6 > u5 > u4 > u3 > u2.

## File nguồn (u7-thu/src/)

| File | Việc |
|---|---|
| `u7-may.js` | máy sách truyện (bản của Unit 4 đổi tên, thêm nạp giọng thật theo phiếu #8b, trang thử thách, trang trạm) |
| `u7-sach.js` | **My Book** (bìa, 7 trang, tờ huy hiệu, Show my family, lưu ảnh, in / PDF), **ôn theo dữ liệu của bé**, huy hiệu thử thách |
| `chung.js` | tiếng động, nét chữ i, n, o, k, các hàm dùng chung của file màn (`U7.H`) |
| `tram.js` | 26 trạm ôn (mỗi unit 4–6 trạm) |
| `man-00.js` … `man-08.js` | 9 màn của Hướng A "Cuốn sách trên đường về" |
| `tro-thuong.js` | 9 trò thưởng cuối màn |

## My Book lưu ở đâu

`S.u7.book = {cover:{col,st,sign}, p:{1..7:{ink,st,en,vi,who,clip}}, badge:{}}`, lưu cùng tiến độ (localStorage `choi-oi.u7thu`). Giọng bé thu ở mỗi trang nằm trong IndexedDB (kho `clips` của Unit 1, khoá là `clip`). Không có micro: trang vẫn có câu bé chọn, lúc trình bày Chồi đọc thay.

## Ôn theo dữ liệu của bé

`u7yearData()` (trong `u7-sach.js`) đếm số lần sai theo mã kỹ năng từ `S.attempts` (Unit 1) và `S.u2.att` … `S.u7.att`. Trong bản thử, mỗi unit lưu riêng, nên hàm đọc thêm (chỉ đọc) các chỗ lưu `choi-oi.v2`, `choi-oi.u2thu` … `choi-oi.u6thu` trên cùng máy. Khi gộp vào trang chính, mọi unit ở chung một `S`, bỏ đoạn đọc thêm đó là xong; không phải sửa gì ở các trạm.

Giả lập trong bản thử:

| Địa chỉ | Việc |
|---|---|
| `?yeu=dem,van,truoc-sau` | coi như bé yếu ba nhóm này (tên nhóm = khoá trong `tram.js`) |
| `?tram=all` | mở mọi trạm (để kiểm) |
| `?thuthach=0` | bé bỏ qua mọi trang thử thách |
| `?man=4&trang=5-7&lang=vi&ten=Na&moi=1`, `#auto`, `#time` | như bản thử Unit 2–4 |

Không có dữ liệu và không có `yeu=`: dùng bộ mặc định `U7.TRAM_DEF`.

## Kiểm

```
python3 tools/u7/tu_choi.py --man 0-9 [--sai 0.6] [--lang vi] [--browser webkit] [--rm] [--them tram=all]   # máy tự chơi
python3 tools/u7/kiem_cau.py                 # luật 2 câu
python3 tools/u7/chup.py --man 0-8           # chụp mọi trang + tìm cặp đè nhau chưa khai
python3 tools/u7/sach_mau.py                 # cuốn My Book mẫu của bé Na → tools/u7/sach-mau.json, u7-thu/duyet/*.png
python3 tools/test/u7_my_book.py             # My Book: 12 phép kiểm (micro giả)
python3 tools/test/u7_giong_may.py           # 0 câu câm (Anh + Việt)
python3 tools/test/u7_be_cham.py             # bé chạm liên tục: 0 câu của Chồi bị cắt
python3 tools/test/u7_cham_don_dap.py        # chạm sai dồn dập trong 1,5 giây tính một lần
python3 tools/test/u7_vung_cham.py           # vùng chạm ≥ 64×64 trên hai cỡ iPad
```

## Xuất

```
python3 tools/u7/bang_on.py     # docs/u7/bang-on-ca-nam.md
python3 tools/u7/xuat.py        # docs/u7/huong-a-trang/, voice/pending-unit7.json, docs/u7/doi-chieu-thuc-te.md
python3 tools/u7/duyet.py       # u7-thu/duyet.html (số liệu ở docs/u7/kiem.json)
```

## Video (tools/u7/video/)

```
python3 tools/u7/video/quay_a.py                                  # Video A: bản thử chạy thật, WebKit giả iPad
python3 tools/u7/video/ve_phac.py && python3 tools/u7/video/phim_bc.py   # Video B, C: truyện tranh động của hai hướng so sánh
```

Cần Playwright (chromium, webkit), ffmpeg, Kokoro ONNX và Piper `vi_VN-vais1000-medium` ở `/home/claude/models` (đổi bằng biến `CHOI_MODELS`). `huong-bc.js` và `art/u7/phac/` chỉ dùng lúc quay, không nằm trong bản thử. Lúc quay Video A, micro được thay bằng một "bé giả" (giọng máy trẻ con) để thấy đúng đường đi khi bé nói; đoạn thay nằm trong `quay_a.py`, không nằm trong bản thử.
