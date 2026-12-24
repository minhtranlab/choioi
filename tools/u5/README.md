# Công cụ của bản thử Unit 5 (`u5-thu/`)

Bản thử Unit 5 dùng lại engine Unit 1: `build.py` chép `index.html` ở gốc sang `u5-thu/index.html`, đổi vài đường dẫn và chỗ lưu, rồi nối thêm lớp sách truyện (`u5-thu/src/u5.css`, `u5-may.js`), hình (`art/u5/`) và 10 file màn (`u5-thu/src/man-NN.js`, Màn 0–9). Trang chính Unit 1 không bị đụng tới.

| Lệnh | Làm gì |
|---|---|
| `python3 tools/u5/ve.py` | Vẽ lại hình SVG vào `art/u5/nen` (nền) và `art/u5/do` (đồ vật, cây, nhân vật phụ), và chép các hình dùng lại từ `art/u4`, `art/u3`. |
| `python3 tools/u5/build.py` | Dựng `u5-thu/index.html`. Chạy sau mỗi lần sửa file màn, CSS, máy hay hình. |
| `python3 tools/u5/tu_choi.py --man 0-9` | Máy tự chơi từng màn. `--sai 0.6`: cố ý chọn sai. `--lang vi`. `--browser webkit`. `--rm`: giảm chuyển động. `--anh THƯ_MỤC`: chụp từng trang. `--them tram=all`: Màn 9 mở đủ 10 trạm theo dữ liệu. |
| `python3 tools/u5/chup.py --out /tmp/chup --to` | Chụp mọi trang (lúc bé đang làm và lúc trang xong), ghép thành tờ để xem bằng mắt, và in ra từng cặp hình đè nhau chưa khai báo (phải là 0). `--man 3`: một màn. `--them tram=all`: Màn 9 đủ trạm. |
| `python3 tools/u5/kiem_cau.py` | Kiểm luật "tối đa 2 câu trước mỗi lần bé làm" cho mọi màn. |
| `python3 tools/u5/xuat.py` | Xuất `docs/u5/huong-a-trang/*.md` (truyện chia trang) và `voice/pending-unit5.json` (câu cho giọng thật). |
| `python3 tools/test/u5_giong_may.py` | Mọi câu hiện ra đều được gọi đọc (giọng máy), tiếng Anh và tiếng Việt. |
| `python3 tools/test/u5_be_cham.py` | Bé chạm liên tục: không câu nào của Chồi bị cắt. |
| `python3 tools/test/u5_vung_cham.py` | Vùng chạm ≥ 64×64 trên iPad (WebKit), không bị đè. |
| `python3 tools/test/u5_cham_don_dap.py` | Chạm sai dồn dập trong 1,5 giây chỉ tính một lần. |
| `python3 tools/u5/video/quay_a.py` | Quay Video A (bản thử chạy thật, có tiếng). Trang được quay: `video/chon_trang.json`. |
| `python3 tools/u5/video/ve_phac.py && python3 tools/u5/video/phim_bc.py` | Vẽ hình phác và quay Video B, C (hai hướng so sánh). |

## Tham số trên địa chỉ của bản thử

`u5-thu/index.html?man=4&trang=5-7&lang=vi&ten=Na`

| Tham số | Nghĩa |
|---|---|
| `man=N` | Mở thẳng Màn N. |
| `trang=a-b` | Chỉ chơi từ trang a tới trang b (không hiện trang nhật ký cuối màn). |
| `lang=en` / `lang=vi` | Tiếng. |
| `ten=Na` | Tên bé. |
| `moi=1` | Xoá tiến độ của bản thử trước khi chơi. |
| `khoa=1` | Khoá các màn chưa tới lượt (mặc định bản thử mở hết). |
| `nhan=0` | Ẩn nhãn Đọc / Xem / Làm ở góc trang. |
| `tram=all` | Màn 9: mở đủ 10 trạm theo dữ liệu thay vì 2 trạm bé hay nhầm nhất. |
| `thuong=0` | Bỏ trò thưởng cuối màn. |
| `sai=0.5` | Máy tự chơi cố ý chọn sai với xác suất này. |
| `#auto` / `#time` | Máy tự chơi thật nhanh / ở nhịp thật. |

## Thêm hay sửa một trang

Mỗi trang là một đối tượng trong `pages` của file màn:

```js
{t:'lam', n:'Mới: đếm 6 viên đá',            // loại trang (doc · xem · lam) và tên trang
 bg:'bo-suoi',                               // nền (art/u5/nen); bỏ trống: giữ nền trang trước
 cast:[['Lam',17,3,{w:16}]],                 // các bạn: tên, x%, cách đáy %, {w: bề rộng %, pose, f: mặt, dir}
 props:[['s1','do/da-buoc',23,13,11]],       // đồ vật: id, hình, x%, cách đáy %, bề rộng %
 say:[['C','Look, stepping stones!','Nhìn kìa, có đá để bước qua!']],   // lời: ai nói, tiếng Anh, tiếng Việt
 do:{k:'count', ids:['s1','s2'], cmd:['Tap each stone, and count!','Con chạm vào từng viên và đếm nhé!'], pr:['You counted…','Con đếm được…']}}
```

Các việc của trang Làm (`k`): `tap` chạm · `count` chạm và đếm · `pick` chọn một đáp án (thẻ hoặc đồ vật trong tranh, có `rounds`) · `drag` kéo thả · `share` chia đều vào hai chỗ · `trace` di ngón tay theo nét · `hold` nhấn giữ · `mic` nói vào micro · `body` việc ngoài màn hình · `seq` lệnh hai bước · `name` tìm tên mình.

Bố cục và hình (từ 24/12, luật đầy đủ: `docs/u2/luat-hinh-va-bo-cuc.md`):

- `on:'id'` ở một bạn hay một đồ vật: thứ này nằm trên, nằm trong, đậu trên hoặc được cầm bởi thứ có id đó (`on:'nen'`: tì lên một thứ thuộc nền; `on:'*'`: thứ gì cũng được chạm vào nó, ví dụ tấm ván cầu). `chup.py` không báo các cặp đã khai báo.
- `de:'lý do'` ở một trang: hình đè nhau ở trang này là bài học (phía trước, phía sau) hoặc là trò đùa. Trang `funny:1` tự có.
- `guide:1` ở một trang: trang giới thiệu một kiểu đặt chỗ mới, ô nét đứt và vòng trắng hiện ra cho tới lượt làm đúng đầu tiên. Lệnh `['unguide']` tắt sớm hơn. Trang không có `guide` thì chỗ đặt, chỗ chạm không hiện gì.
- Một lượt `pick` có nhiều đáp án đúng: `oks:['s1','s3']` thay cho `ok`.
- Vùng `zm` (đặt trước các vùng khác trên cùng một bạn hay một đồ vật) hứng những cú chạm trượt: Chồi nói "Try again!".
- Trò thưởng của từng màn: `u5-thu/src/tro-thuong.js` (ba kiểu đang dùng: `pop`, `music`, `peek`).

Từ mới của màn viết giữa hai dấu sao (`*heavy*`). Trong câu tiếng Việt, từ tiếng Anh viết trong ngoặc kép cong (`“nose”`) để giọng Anh đọc.

## Khác với công cụ của Unit 4

- `tools/u5/` chép từ `tools/u4/`, `u5-thu/src/` chép từ `u4-thu/src/` rồi đổi tên (`U4` → `U5`). Không file nào của Unit 2, 3, 4 bị sửa.
- `tools/u5/ve.py` vẽ hình mới của Unit 5 vào `art/u5/` và chép các hình dùng lại từ `art/u4/`, `art/u3/` (danh sách `CHEP` trong file). `ve_chung.py` chỉ để lấy các hàm vẽ chung và hình Pip.
- `u5-thu/src/chu.js` có thêm nét của 22 chữ thường (đủ a–z) trên ô 100×140, và `u5nameLetters(name)`: các chữ của tên bé, bỏ dấu, tối đa 6 chữ.
- `u5-thu/src/chung.js`: `U5.H` (chỗ đứng `KIDS`, `pip()`, trang nhật ký `sign(bg, line, n)`, mã kỹ năng `SK`).
- Máy `u5-thu/src/u5-may.js` thêm:
  - `write`: viết một chữ thường nhiều nét (o, n, k, i), từng nét một, có chấm bắt đầu. `{ch, at:[x,y], size}`.
  - `split`: tách một số thành hai phần theo nhiều cách (ADD.04). `{items, zones:[a,b], ways:2, cmd, again}`. Bé kéo hết đồ vào hai chỗ, Chồi đọc "Three and two make five."; lượt sau phải ra một cách khác, tách lại y như cũ thì Chồi nhắc, không tính sai.
  - `draw`: vẽ tự do bằng bút sáp vào trang nhật ký (chép từ Unit 3). Không chấm đúng sai.
  - `sign` nhận `n`: `1` chữ đầu của tên (Màn 0–4), `2` hai chữ đầu (Màn 5–7), `'all'` cả tên (Màn 8, 9). Ghi kỹ năng WR.05 hoặc WR.07.
  - `pick` nhận `who` (một bạn hỏi thay Chồi); `mic` nhận `ask` (câu hỏi riêng); `drag` nhận `grp` (các món, các chỗ tương đương nhau) và `adj` (hai chỗ sát nhau: thả lệch sang chỗ bên cạnh vẫn nhận).
  - Thẻ và biển: `ltr:o`, `bien:n`, `pair:a:b`, `tag:7` (thẻ số cắm chậu).
  - Nạp gói giọng thật theo màn: `u5voice(li)` đọc `voice/<lang>.json`, nhóm `u5-chung` và `u5-man<li>` (cùng cách vá của `docs/bao-cao/media/8-u2-nap-giong.patch`). Chưa có gói thì dùng giọng máy.
- Màn 9: 6 trạm luôn có + 2 trạm chọn theo dữ liệu của bé trong 10 trạm (`tram=all` mở hết).
- `python3 tools/u5/duyet.py` dựng `u5-thu/duyet.html` từ `docs/u5/kiem.json`.
- Video: `tools/u5/video/giong.py` cần Kokoro (`kokoro-v1.0.onnx`, `voices-v1.0.bin`) và Piper `vi_VN-vais1000-medium` trong thư mục `CHOI_MODELS` (mặc định `/home/claude/models`).
- `kiem_cau.py` cần một máy chủ tĩnh ở gốc repo: `python3 -m http.server 8766 --bind 127.0.0.1`.

## Khi có giọng thật

`xuat.py` đã ghi mọi câu vào `voice/pending-unit5.json` theo đúng dạng của `pending-unit1.json` (phần `u5-chung`, `u5-man0` … `u5-man9`; câu của Lam, Na, Ben, dì Sáu có `who`). `voice/tools/tao_giong.py lines` đọc cả hai file. Khi mọi câu của một màn đã có trong gói giọng, màn đó tự chuyển sang phát giọng ghi âm (cùng cách tìm câu như Unit 1), không phải sửa gì trong `u5-may.js`. Việc còn lại lúc đó: cho `pack` biết các phần `u5-man*` để xếp nhóm file.
