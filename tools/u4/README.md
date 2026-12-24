# Công cụ của bản thử Unit 4 (`u4-thu/`)

Bản thử Unit 4 dùng lại engine Unit 1: `build.py` chép `index.html` ở gốc sang `u4-thu/index.html`, đổi vài đường dẫn và chỗ lưu, rồi nối thêm lớp sách truyện (`u4-thu/src/u4.css`, `u4-may.js`), hình (`art/u4/`) và 11 file màn (`u4-thu/src/man-NN.js`). Trang chính Unit 1 không bị đụng tới.

| Lệnh | Làm gì |
|---|---|
| `python3 tools/u4/ve.py` | Vẽ lại hình SVG vào `art/u4/nen` (nền) và `art/u4/do` (con vật, đồ vật), và chép các hình dùng lại từ `art/u2`. |
| `python3 tools/u4/build.py` | Dựng `u4-thu/index.html`. Chạy sau mỗi lần sửa file màn, CSS, máy hay hình. |
| `python3 tools/u4/tu_choi.py --man 0-10` | Máy tự chơi từng màn. `--sai 0.6`: cố ý chọn sai. `--lang vi`. `--browser webkit`. `--rm`: giảm chuyển động. `--anh THƯ_MỤC`: chụp từng trang. `--them tram=all`: Màn 10 mở đủ 11 trạm ôn. |
| `python3 tools/u4/chup.py --out /tmp/chup --to` | Chụp mọi trang (lúc bé đang làm và lúc trang xong), ghép thành tờ để xem bằng mắt, và in ra từng cặp hình đè nhau chưa khai báo (phải là 0). `--man 3`: một màn. `--them tram=all`: Màn 10 đủ trạm. |
| `python3 tools/u4/kiem_cau.py` | Kiểm luật "tối đa 2 câu trước mỗi lần bé làm" cho mọi màn. |
| `python3 tools/u4/xuat.py` | Xuất `docs/u4/huong-a-trang/*.md` (truyện chia trang) và `voice/pending-unit4.json` (câu cho giọng thật). |
| `python3 tools/test/u4_giong_may.py` | Mọi câu hiện ra đều được gọi đọc (giọng máy), tiếng Anh và tiếng Việt. |
| `python3 tools/test/u4_be_cham.py` | Bé chạm liên tục: không câu nào của Chồi bị cắt. |
| `python3 tools/test/u4_vung_cham.py` | Vùng chạm ≥ 64×64 trên iPad (WebKit), không bị đè. |
| `python3 tools/u4/video/quay_a.py` | Quay Video A (bản thử chạy thật, có tiếng). Trang được quay: `video/chon_trang.json`. |
| `python3 tools/u4/video/ve_phac.py && python3 tools/u4/video/phim_bc.py` | Vẽ hình phác và quay Video B, C (hai hướng so sánh). |

## Tham số trên địa chỉ của bản thử

`u4-thu/index.html?man=4&trang=5-7&lang=vi&ten=Na`

| Tham số | Nghĩa |
|---|---|
| `man=N` | Mở thẳng Màn N. |
| `trang=a-b` | Chỉ chơi từ trang a tới trang b (không hiện thẻ bạn thú). |
| `lang=en` / `lang=vi` | Tiếng. |
| `ten=Na` | Tên bé. |
| `moi=1` | Xoá tiến độ của bản thử trước khi chơi. |
| `khoa=1` | Khoá các màn chưa tới lượt (mặc định bản thử mở hết). |
| `nhan=0` | Ẩn nhãn Đọc / Xem / Làm ở góc trang. |
| `tram=all` | Màn 10: mở đủ 11 trạm ôn thay vì 2 trạm theo dữ liệu. |
| `thuong=0` | Bỏ trò thưởng cuối màn. |
| `sai=0.5` | Máy tự chơi cố ý chọn sai với xác suất này. |
| `#auto` / `#time` | Máy tự chơi thật nhanh / ở nhịp thật. |

## Thêm hay sửa một trang

Mỗi trang là một đối tượng trong `pages` của file màn:

```js
{t:'lam', n:'Mới: đếm 6 viên đá',            // loại trang (doc · xem · lam) và tên trang
 bg:'bo-suoi',                               // nền (art/u4/nen); bỏ trống: giữ nền trang trước
 cast:[['Lam',17,3,{w:16}]],                 // các bạn: tên, x%, cách đáy %, {w: bề rộng %, pose, f: mặt, dir}
 props:[['s1','do/da-buoc',23,13,11]],       // đồ vật: id, hình, x%, cách đáy %, bề rộng %
 say:[['C','Look, stepping stones!','Nhìn kìa, có đá để bước qua!']],   // lời: ai nói, tiếng Anh, tiếng Việt
 do:{k:'count', ids:['s1','s2'], cmd:['Tap each stone, and count!','Con chạm vào từng viên và đếm nhé!'], pr:['You counted…','Con đếm được…']}}
```

Các việc của trang Làm (`k`): `tap` chạm · `count` chạm và đếm · `pick` chọn một đáp án (thẻ hoặc đồ vật trong tranh, có `rounds`) · `drag` kéo thả · `share` chia đều vào hai chỗ · `trace` di ngón tay theo nét · `hold` nhấn giữ · `mic` nói vào micro · `body` việc ngoài màn hình · `seq` lệnh hai bước · `name` tìm tên mình.

Bố cục và hình (từ 24/12, luật đầy đủ: `docs/u4/luat-hinh-va-bo-cuc.md`):

- `on:'id'` ở một bạn hay một đồ vật: thứ này nằm trên, nằm trong, đậu trên hoặc được cầm bởi thứ có id đó (`on:'nen'`: tì lên một thứ thuộc nền; `on:'*'`: thứ gì cũng được chạm vào nó, ví dụ tấm ván cầu). `chup.py` không báo các cặp đã khai báo.
- `de:'lý do'` ở một trang: hình đè nhau ở trang này là bài học (phía trước, phía sau) hoặc là trò đùa. Trang `funny:1` tự có.
- `guide:1` ở một trang: trang giới thiệu một kiểu đặt chỗ mới, ô nét đứt và vòng trắng hiện ra cho tới lượt làm đúng đầu tiên. Lệnh `['unguide']` tắt sớm hơn. Trang không có `guide` thì chỗ đặt, chỗ chạm không hiện gì.
- Một lượt `pick` có nhiều đáp án đúng: `oks:['s1','s3']` thay cho `ok`.
- Vùng `zm` (đặt trước các vùng khác trên cùng một bạn hay một đồ vật) hứng những cú chạm trượt: Chồi nói "Try again!".
- Trò thưởng của từng màn: `u4-thu/src/tro-thuong.js` (bốn kiểu: `pop`, `music`, `peek`, `fire`).

Từ mới của màn viết giữa hai dấu sao (`*heavy*`). Trong câu tiếng Việt, từ tiếng Anh viết trong ngoặc kép cong (`“nose”`) để giọng Anh đọc.

## Khác với công cụ của Unit 2

- `tools/u4/ve.py` vẽ hình mới của Unit 4 vào `art/u4/` và chép các hình dùng lại từ `art/u2/` (danh sách `CHEP` trong file). `ve_chung.py` là bản chép `tools/u2/ve.py`, chỉ để lấy các hàm vẽ chung và hình Pip. `art/u2`, `art/u3` không bị sửa.
- `u4-thu/src/chu.js` chép từ `u3-thu/src/chu.js` (nét chữ s, a, t, p và 26 chữ hoa cho chữ đầu của tên bé). `u4-thu/src/chung.js`: chỗ đứng, bề rộng con vật, mã kỹ năng dùng chung cho các màn.
- Máy `u4-thu/src/u4-may.js` chép từ máy Unit 2 và thêm:
  - `give`: đếm ra theo yêu cầu. `{items, zone, bell, n, few:[en,vi], many:[en,vi]}`. Bé kéo đồ vào `zone`, đủ `n` thì chạm `bell`. Rung sớm hay bỏ thêm khi đã đủ: Chồi nhắc, tính một lượt sai.
  - `order`: chạm theo thứ tự cho sẵn (đếm lùi, xếp số, first/then/last). `{ids (đúng thứ tự), each:{id:[en,vi,who]}, then:{id:[ops]}, bad:[en,vi], keepMark}`.
  - `sign`: bé tô chữ đầu của tên mình lên một tấm thẻ (thói quen của Unit 3). Không cần tham số.
  - `seq` nhận ba bước (`steps:[a,b,a]`, câu nhắc `first`, `second`, `third`).
  - Thẻ và biển: `ltr:d` (thẻ chữ), `bien:d` (biển gỗ có chữ), `da:7` (tảng đá số). `U4.glyPath('d',cx,cy,size)` trả về đường tô của chữ d, c, g, m.
  - Chạm sai dồn dập: trong 1,5 giây chỉ tính và trả lời một lần (`u4burstW`), cho `pick`, `drag`, `seq`, `order`, `give`.
  - Tiếng kêu con vật: `moo oink neigh woof meow honk baa ooh hiss trumpet wave hop` (tổng hợp, như các tiếng động khác).
- Màn 10: 11 trạm ôn (`tram=all` mở hết).
- `python3 tools/u4/duyet.py` dựng `u4-thu/duyet.html` từ `docs/u4/kiem.json`.
- Video: `tools/u4/video/giong.py` cần Kokoro (`kokoro-v1.0.onnx`, `voices-v1.0.bin`) và Piper `vi_VN-vais1000-medium` trong thư mục `CHOI_MODELS` (mặc định `/home/claude/models`).

## Khi có giọng thật

`xuat.py` đã ghi mọi câu vào `voice/pending-unit4.json` theo đúng dạng của `pending-unit1.json` (phần `u4-chung`, `u4-man0` … `u4-man10`; câu của Lam, Na, Ben có `who`). `voice/tools/tao_giong.py lines` đọc cả hai file. Khi mọi câu của một màn đã có trong gói giọng, màn đó tự chuyển sang phát giọng ghi âm (cùng cách tìm câu như Unit 1), không phải sửa gì trong `u4-may.js`. Việc còn lại lúc đó: cho `pack` biết các phần `u4-man*` để xếp nhóm file.
