# Công cụ của bản thử Unit 6 (`u6-thu/`)

Bản thử Unit 6 dùng lại engine Unit 1: `build.py` chép `index.html` ở gốc sang `u6-thu/index.html`, đổi vài đường dẫn và chỗ lưu, rồi nối thêm lớp sách truyện (`u6-thu/src/u6.css`, `u6-may.js`), hình (`art/u6/`) và 11 file màn (`u6-thu/src/man-NN.js`). Trang chính Unit 1 và bản thử các unit khác không bị đụng tới.

Công cụ và máy sách truyện chép từ Unit 4 (`tools/u4/`, `u4-thu/src/`), nên đã có sẵn: chặn chạm sai dồn dập, bản sửa "phần mở đầu câu hỏi chạy hai lần", ô gợi ý chỉ hiện ở lượt giới thiệu.

| Lệnh | Làm gì |
|---|---|
| `python3 tools/u6/ve.py` | Vẽ hình SVG mới vào `art/u6/nen` (nền) và `art/u6/do` (xe, đồ vật), và chép các hình dùng lại từ `art/u2`, `art/u4`, `art/props/xe` (bốn xe quen của Unit 1). |
| `python3 tools/u6/build.py` | Dựng `u6-thu/index.html`. Chạy sau mỗi lần sửa file màn, CSS, máy hay hình. |
| `python3 tools/u6/tu_choi.py --man 0-10` | Máy tự chơi từng màn. `--sai 0.6`: cố ý chọn sai. `--lang vi`. `--browser webkit`. `--rm`: giảm chuyển động. `--anh THƯ_MỤC`: chụp từng trang. `--them tram=all`: Màn 10 mở đủ 11 trạm ôn. `--ten Hoàng`: tên bé (trang ký tên tô cả tên). |
| `python3 tools/u6/chup.py --out /tmp/chup --to` | Chụp mọi trang (lúc bé đang làm và lúc trang xong), ghép thành tờ để xem bằng mắt, và in ra từng cặp hình đè nhau chưa khai báo (phải là 0). |
| `python3 tools/u6/kiem_cau.py` | Kiểm luật "tối đa 2 câu trước mỗi lần bé làm" cho mọi màn (cần `python3 -m http.server 8766` ở gốc repo). |
| `python3 tools/u6/xuat.py` | Xuất `docs/u6/huong-a-trang/*.md` (truyện chia trang) và `voice/pending-unit6.json` (câu cho giọng thật). |
| `python3 tools/u6/duyet.py` | Dựng `u6-thu/duyet.html` từ `docs/u6/kiem.json`. |
| `python3 tools/test/u6_giong_may.py` | Mọi câu hiện ra đều được gọi đọc (giọng máy), tiếng Anh và tiếng Việt. |
| `python3 tools/test/u6_be_cham.py` | Bé chạm liên tục: không câu nào của Chồi bị cắt. |
| `python3 tools/test/u6_vung_cham.py` | Vùng chạm ≥ 64×64 trên iPad (WebKit), không bị đè. |
| `python3 tools/test/u6_cham_don_dap.py` | Chạm sai dồn dập trong 1,5 giây chỉ tính và trả lời một lần (đo ở Màn 7, trang 2). |
| `python3 tools/u6/video/quay_a.py` | Quay Video A (bản thử chạy thật, có tiếng). Trang được quay: `video/chon_trang.json`. |
| `python3 tools/u6/video/ve_phac.py && python3 tools/u6/video/phim_bc.py` | Vẽ hình phác và quay Video B, C (hai hướng so sánh). |

## Tham số trên địa chỉ của bản thử

`u6-thu/index.html?man=4&trang=5-7&lang=vi&ten=Na`: giống bản thử Unit 2 và Unit 4 (`man`, `trang`, `lang`, `ten`, `moi=1`, `khoa=1`, `nhan=0`, `tram=all`, `thuong=0`, `sai=0.5`, `#auto`, `#time`).

## Thêm hay sửa một trang

Cách viết trang giống Unit 4 (xem `tools/u4/README.md`): mỗi trang là một đối tượng trong `pages` của file màn, có `t` (doc · xem · lam), `bg`, `cast`, `props`, `say`, `do`. Các luật `on`, `de`, `guide`, `oks`, vùng `zm` giữ nguyên.

Mỗi màn của Unit 6 có đúng 15 trang: Đọc 5 / Xem 2 / Làm 8 (trang Làm cuối là trang nhận vé và ký tên, do `U6.H.sign()` trong `chung.js` tạo). Màn 10: 14 trang (5 / 2 / 7).

## Khác với máy của Unit 4

`u6-thu/src/u6-may.js` chép từ `u4-thu/src/u4-may.js` và thêm:

- **Nạp giọng thật**: `u6voice()` tải chỉ mục giọng và các nhóm `u6-chung`, `u6-man<N>` khi vào màn (bản vá của `docs/bao-cao/media/8-u2-nap-giong.patch`). Khi chat Giọng ghi xong, màn tự phát giọng thật.
- **Số đếm tới 20**: `U6.W`, `U6.VW`; việc `count` nhận `from` để đếm tiếp (`from:10` thì cú chạm đầu là "Eleven").
- **`write`**: tô một số hay một chữ, từng nét, đúng điểm bắt đầu. `{ch:'7' | '10' | 'c', at:[x%, y%], size}`. Nét của số 0–9 ở `U6.DIG` (vẽ trên lưới chữ của `chu.js`); nét của chữ ở `U6.GLY` (có thêm i, n, o, k).
- **`like`**: bé tự chọn, không có sai; Chồi nói câu mẫu với thứ bé chọn, rồi bé nói vào micro. `{items:[[id, en, vi]…], frame:[en, vi] với {x}}`. Dùng cho "I go to school by ___.".
- **`sign`** tô **cả tên** bé (chữ in hoa, không dấu, nhiều nhất 6 chữ), nối từ Unit 5.
- Thẻ và hình ghép sẵn: `ve:do/xe-buyt` (tấm vé có hình), `bxe:8` (xe buýt mang số), `cot:10` (cột cây số; `cot:` là cột trống), `dem:5` (số đếm lùi của đèn đỏ), `so:7` (số vẽ từ chính các nét để tô).
- Một lượt `pick` dùng thẻ có nhiều đáp án đúng: `oks:[0,2]` (chỉ số thẻ).
- Tiếng động của xe: `beep horn toot chug putt jet chop vroom ring brake roll crash twinkle click`.
- Trò thưởng `fire` nhận `art` và `sfx` (Màn 10 thả đom đóm).
- Màn 10: 11 nhóm trạm ôn (`tram=all` mở hết).

## Khi có giọng thật

`xuat.py` ghi mọi câu vào `voice/pending-unit6.json` theo đúng dạng của `pending-unit1.json` (phần `u6-chung`, `u6-man0` … `u6-man10`; câu của Lam, Na, Ben có `who`, câu của Polly có `polly`). Tớ không sửa `voice/tools/`: chat Giọng cần cho `tao_giong.py` đọc thêm file này. Khi mọi câu của một màn đã có trong gói giọng, màn đó tự chuyển sang phát giọng ghi âm, không phải sửa gì trong `u6-may.js`.

## Video

`tools/u6/video/giong.py` cần Kokoro (`kokoro-v1.0.onnx`, `voices-v1.0.bin`) và Piper `vi_VN-vais1000-medium` trong thư mục `CHOI_MODELS` (mặc định `/home/claude/models`).
- `ve_chung.py` là thư viện nét vẽ dùng chung (trời, mây, đất, hàng rào…) mà `ve.py` gọi; **không chạy riêng** (chạy riêng sẽ vẽ ra hình của Unit 4).
