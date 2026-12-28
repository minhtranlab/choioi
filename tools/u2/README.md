# Công cụ của bản thử Unit 2 (`u2-thu/`)

Bản thử Unit 2 dùng lại engine Unit 1: `build.py` chép `index.html` ở gốc sang `u2-thu/index.html`, đổi vài đường dẫn và chỗ lưu, rồi nối thêm lớp sách truyện (`u2-thu/src/u2.css`, `u2-may.js`), hình (`art/u2/`) và 11 file màn (`u2-thu/src/man-NN.js`). Trang chính Unit 1 không bị đụng tới.

| Lệnh | Làm gì |
|---|---|
| `python3 tools/u2/ve.py` | Vẽ lại hình SVG vào `art/u2/nen` (nền) và `art/u2/do` (đồ vật, Pip). Hình từng màn nằm trong `ve_1.py` (Màn 1–5), `ve_2.py` (Màn 6–10). `ve_3.py` chạy sau cùng và thay các nền, các đồ vật đã vẽ lại ngày 24/12 (luật: `docs/u2/luat-hinh-va-bo-cuc.md`). |
| `python3 tools/u2/build.py` | Dựng `u2-thu/index.html`. Chạy sau mỗi lần sửa file màn, CSS, máy hay hình. |
| `python3 tools/u2/tu_choi.py --man 0-10` | Máy tự chơi từng màn. `--sai 0.6`: cố ý chọn sai. `--lang vi`. `--browser webkit`. `--rm`: giảm chuyển động. `--anh THƯ_MỤC`: chụp từng trang. `--them tram=all`: Màn 10 mở đủ 11 trạm ôn. |
| `python3 tools/u2/chup.py --out /tmp/chup --to` | Chụp mọi trang (lúc bé đang làm và lúc trang xong), ghép thành tờ để xem bằng mắt, và in ra từng cặp hình đè nhau chưa khai báo (phải là 0). `--man 3`: một màn. `--them tram=all`: Màn 10 đủ trạm. |
| `python3 tools/u2/kiem_cau.py` | Kiểm luật "tối đa 2 câu trước mỗi lần bé làm" cho mọi màn. |
| `python3 tools/u2/xuat.py` | Xuất `docs/u2/huong-a-trang/*.md` (truyện chia trang) và `voice/pending-unit2.json` (câu cho giọng thật). |
| `python3 tools/test/u2_giong_may.py` | Mọi câu hiện ra đều được gọi đọc (giọng máy), tiếng Anh và tiếng Việt. |
| `python3 tools/test/u2_be_cham.py` | Bé chạm liên tục: không câu nào của Chồi bị cắt. |
| `python3 tools/test/u2_vung_cham.py` | Vùng chạm ≥ 64×64 trên iPad (WebKit), không bị đè. |
| `python3 tools/test/u2_cham_don_dap.py` | Chạm sai dồn dập: các cú sai cách nhau dưới 1,5 giây chỉ tính một lần sai, Chồi chỉ trả lời một câu. |
| `python3 tools/u2/video/quay_a.py` | Quay Video A (bản thử chạy thật, có tiếng). Trang được quay: `video/chon_trang.json`. |
| `python3 tools/u2/video/ve_phac.py && python3 tools/u2/video/phim_bc.py` | Vẽ hình phác và quay Video B, C (hai hướng so sánh). |

## Tham số trên địa chỉ của bản thử

`u2-thu/index.html?man=4&trang=5-7&lang=vi&ten=Na`

| Tham số | Nghĩa |
|---|---|
| `man=N` | Mở thẳng Màn N. |
| `trang=a-b` | Chỉ chơi từ trang a tới trang b (không hiện thẻ manh mối). |
| `lang=en` / `lang=vi` | Tiếng. |
| `ten=Na` | Tên bé. |
| `moi=1` | Xoá tiến độ của bản thử trước khi chơi. |
| `duyet=1` | Mở hết các màn, hiện "Trang duyệt" và "Mở từ trang". Từ 28/12 các màn **mở theo thứ tự** (xong màn trước mới mở màn sau; màn đã chơi vẫn mở). `mo=1`: chỉ mở hết. |
| `nhan=0` | Ẩn nhãn Đọc / Xem / Làm ở góc trang. |
| `tram=all` | Màn 10: mở đủ 11 trạm ôn thay vì 2 trạm theo dữ liệu. |
| `thuong=0` | Bỏ trò thưởng cuối màn. |
| `sai=0.5` | Máy tự chơi cố ý chọn sai với xác suất này. |
| `#auto` / `#time` | Máy tự chơi thật nhanh / ở nhịp thật. |

## Thêm hay sửa một trang

Mỗi trang là một đối tượng trong `pages` của file màn:

```js
{t:'lam', n:'Mới: đếm 6 viên đá',            // loại trang (doc · xem · lam) và tên trang
 bg:'bo-suoi',                               // nền (art/u2/nen); bỏ trống: giữ nền trang trước
 cast:[['Lam',17,3,{w:16}]],                 // các bạn: tên, x%, cách đáy %, {w: bề rộng %, pose, f: mặt, dir}
 props:[['s1','do/da-buoc',23,13,11]],       // đồ vật: id, hình, x%, cách đáy %, bề rộng %
 say:[['C','Look, stepping stones!','Nhìn kìa, có đá để bước qua!']],   // lời: ai nói, tiếng Anh, tiếng Việt
 do:{k:'count', ids:['s1','s2'], cmd:['Tap each stone, and count!','Con chạm vào từng viên và đếm nhé!'], pr:['You counted…','Con đếm được…']}}
```

Các việc của trang Làm (`k`): `tap` chạm · `count` chạm và đếm · `pick` chọn một đáp án (thẻ hoặc đồ vật trong tranh, có `rounds`) · `drag` kéo thả · `share` chia đều vào hai chỗ · `trace` di ngón tay theo nét · `hold` nhấn giữ · `mic` nói vào micro · `body` việc ngoài màn hình · `seq` lệnh hai bước · `name` tìm tên mình.

Từ 28/12 (phiếu #28; luật: `docs/u2/luat-hinh-va-bo-cuc.md` mục 7, `docs/ca-nam/kho-cach-hoi.md`):

- `nghe`: bài nghe chống bấm bừa (vần, âm đầu, tiếng của ai). `{k:'nghe',kind:'start'|'rhyme'|'sound',model:'do/mat-troi',box:'do/tui',cards:[3 hình],ok:0,ask:u2hearAsk('start','do/mat-troi','do/tui'),pr:[…]}`. Từ của mỗi thẻ: `U2.WORD` trong `u2-may.js`. `kind:'sound'`: thêm `snd:{hình:tên tiếng}`, `q:[lệnh phát tiếng cần tìm]`, `no:[câu khi chọn sai, theo thẻ]`.
- `name` có `as`: `the` · `bong` · `thu` · `toa` · `co` · `qua` · `den` (thêm cách mới: `U2NAME`).
- Vùng trên người bạn: `['zs','@lam',128,158,34,{two:1}]` (hai bên đều đúng), `{two:[x,y]}` (bên kia ở chỗ khác), `{ar:2.4}` (vùng bầu dục).
- Lệnh trong `anim`: `['music','dance',{max:9.6}]`, `['musicend']`, `['musicstop']`; `['cls',id,'u2dance',ms]` (cũng có `u2stomp`, `u2shim`, `u2bend`, `u2bendh`); `['tag',id,x,b,chữ,ms,chữ Việt,'big']`.
- Nhạc và tiếng con vật: `python3 tools/music/u2_nhac.py music`.

Bố cục và hình (từ 24/12, luật đầy đủ: `docs/u2/luat-hinh-va-bo-cuc.md`):

- `on:'id'` ở một bạn hay một đồ vật: thứ này nằm trên, nằm trong, đậu trên hoặc được cầm bởi thứ có id đó (`on:'nen'`: tì lên một thứ thuộc nền; `on:'*'`: thứ gì cũng được chạm vào nó, ví dụ tấm ván cầu). `chup.py` không báo các cặp đã khai báo.
- `de:'lý do'` ở một trang: hình đè nhau ở trang này là bài học (phía trước, phía sau) hoặc là trò đùa. Trang `funny:1` tự có.
- `guide:1` ở một trang: trang giới thiệu một kiểu đặt chỗ mới, ô nét đứt và vòng trắng hiện ra cho tới lượt làm đúng đầu tiên. Lệnh `['unguide']` tắt sớm hơn. Trang không có `guide` thì chỗ đặt, chỗ chạm không hiện gì.
- Một lượt `pick` có nhiều đáp án đúng: `oks:['s1','s3']` thay cho `ok`.
- Vùng `zm` (đặt trước các vùng khác trên cùng một bạn hay một đồ vật) hứng những cú chạm trượt: Chồi nói "Try again!".
- Trò thưởng của từng màn: `u2-thu/src/tro-thuong.js`. Từ 28/12 mỗi màn một cách chơi (`trail`, `hop`, `memo`, `fit`, `cross`, `catch`, `grow`, `echo`, `spy`, `feed`, `beat`); bảng cả năm: `docs/ca-nam/tro-thuong.md`. Bốn kiểu cũ (`pop`, `music`, `peek`, `fire`) còn trong máy, không màn nào dùng.

Từ mới của màn viết giữa hai dấu sao (`*heavy*`). Trong câu tiếng Việt, từ tiếng Anh viết trong ngoặc kép cong (`“nose”`) để giọng Anh đọc.

## Khi có giọng thật

`xuat.py` ghi mọi câu vào `voice/pending-unit2.json` theo đúng dạng của `pending-unit1.json` (phần `u2-chung`, `u2-man0` … `u2-man10`; câu của Lam, Na, Ben có `who`), kể cả câu app ghép lúc chạy (trò chia đều "Lam has more…", câu khen ở trang micro "You said it, just like Na!"). `voice/tools/tao_giong.py lines` đọc file này.

Từ phiếu #27 (27/12), app tự tải giọng: đầu mỗi màn `u2voice(li)` trong `u2-may.js` tải chỉ mục `voice/<lang>.json`, nhóm `u2-chung` và file đầu của `u2-man<li>`, phần còn lại tải ngầm. Một màn chỉ phát giọng ghi âm khi **mọi** câu của màn có bản ghi (`u2allRecorded`); thiếu một câu là cả màn về giọng máy. Vì vậy mỗi lần sửa lời phải chạy lại cả chuỗi:

```bash
python3 tools/u2/build.py && python3 tools/u2/xuat.py
python3 voice/tools/tao_giong.py lines && python3 voice/tools/tao_giong.py make --unit 2 && python3 voice/tools/tao_giong.py pack --unit 2
python3 tools/test/u2_giong_that.py --may-that --lang en && python3 tools/test/u2_giong_that.py --may-that --lang vi   # 0 câu im, 0 câu về giọng máy
```

Trong câu tiếng Việt, tiếng trong ngoặc kép cong có dấu tiếng Việt (`“ộp”`) là tiếng Việt: app và `xuat.py` không coi là từ tiếng Anh.
