# Công cụ của bản thử Unit 3 (`u3-thu/`)

Bản thử Unit 3 dùng lại engine Unit 1 và khung sách truyện của Unit 2, không có engine mới. `build.py` chép `index.html` ở gốc sang `u3-thu/index.html`, đổi vài đường dẫn và chỗ lưu (`choi-oi.u3thu`), rồi nối thêm lớp sách truyện (`u3-thu/src/u3.css`, `u3-may.js`, `chu.js`), hình và 11 file màn (`u3-thu/src/man-NN.js`), trò thưởng (`tro-thuong.js`). Trang chính Unit 1 và bản thử Unit 2 không bị đụng tới.

Hình: `art/u3/` là hình vẽ mới của Unit 3. Hình của Unit 2 mà Unit 3 dùng lại (Pip dự tiệc, Sân chơi, hố cát, đèn lồng…) được **đọc thẳng** từ `art/u2/` theo danh sách `tools/u3/dung-lai-u2.txt`; không chép, không sửa bản gốc. Nền của Unit 1 (siêu thị, bếp, công viên) lấy từ bảng `PLACE` có sẵn trong `index.html`.

| Lệnh | Làm gì |
|---|---|
| `python3 tools/u3/ve.py` | Vẽ lại hình SVG vào `art/u3/nen` (nền) và `art/u3/do` (đồ ăn, đồ vật, Pip, người lớn). Đồ ăn và đồ vật: `ve_do.py`; người lớn: `ve_nguoi.py`; nền: `ve_nen.py`. |
| `python3 tools/u3/build.py` | Dựng `u3-thu/index.html`. Chạy sau mỗi lần sửa file màn, CSS, máy hay hình. |
| `python3 tools/u3/tu_choi.py --man 0-10` | Máy tự chơi từng màn. `--sai 0.6`: cố ý chọn sai. `--lang vi`. `--browser webkit`. `--rm`: giảm chuyển động. `--them tram=all`: Màn 10 mở đủ 9 trạm theo dữ liệu. |
| `python3 tools/u3/chup.py --out /tmp/chup --to` | Chụp mọi trang (lúc bé đang làm và lúc trang xong), ghép thành tờ để xem bằng mắt, in ra từng cặp hình đè nhau chưa khai báo (phải là 0). |
| `python3 tools/u3/kiem_cau.py` | Kiểm luật "tối đa 2 câu trước mỗi lần bé làm" cho mọi màn. |
| `python3 tools/u3/xuat.py` | Xuất `docs/u3/huong-a-trang/*.md` (truyện chia trang) và `voice/pending-unit3.json` (câu cho giọng thật, có `who`). |
| `python3 tools/test/u3_giong_may.py` | Mọi câu hiện ra đều được gọi đọc (giọng máy), tiếng Anh và tiếng Việt. |
| `python3 tools/test/u3_be_cham.py` | Bé chạm liên tục: không câu nào của Chồi bị cắt. |
| `python3 tools/test/u3_vung_cham.py` | Vùng chạm ≥ 64×64 trên iPad (WebKit), không bị đè. Chạy khoảng 25 phút, in kết quả ở cuối. |
| `python3 tools/u3/video/quay_a.py` | Quay Video A (bản thử chạy thật, có tiếng). Trang được quay: `video/chon_trang.json`. |
| `python3 tools/u3/video/ve_phac.py && python3 tools/u3/video/phim_bc.py` | Vẽ hình phác (`art/u3/phac/`) và quay Video B, C (hai hướng so sánh, truyện ở `video/huong-bc.js`). |

Tham số trên địa chỉ giống Unit 2: `u3-thu/index.html?man=4&trang=5-7&lang=vi&ten=Na`, thêm `moi=1`, `khoa=1`, `nhan=0`, `tram=all`, `thuong=0`, `sai=0.5`, `#auto`, `#time`.

## Những thứ Unit 3 thêm vào khung sách truyện

Cách viết một trang giống Unit 2 (`tools/u2/README.md`, mục "Thêm hay sửa một trang"). Unit 3 thêm:

| Thứ thêm | Dùng thế nào |
|---|---|
| Việc `write` | Tô một chữ, từng nét, bắt đầu ở chấm xanh: `{k:'write',ch:'s',at:[x%,y%],size:.96}`. `guide:1`: chỉ còn chữ mờ, không có đường chấm (lần ôn). Nét chữ nằm ở `u3-thu/src/chu.js` (s, a, t, p và A–Z, Đ). |
| Việc `sign` | Bé ký lên thẻ món ăn bằng chữ đầu của tên mình. Trang cuối mỗi màn: `U3.signPage(cast,{bg})`. Ba lần đầu có đường chấm, sau đó chỉ còn chữ mờ. Chồi không đọc tên bé. |
| Việc `draw` | Vẽ tự do bằng năm màu sáp trên một tờ giấy, dấu tích xanh để xong. `save:1`: tranh thành thẻ thứ mười của thực đơn (hình `ve:pic`). |
| Việc `like` | Bé tự chọn một món (món nào cũng đúng), nghe cả câu với món đó, rồi nói vào micro: `{k:'like',items:[[id,en,vi]],frame:['I like {x}!','“I like {x}!”'],who:'Lam'}`. |
| `mic` có `ask` | Bé tự kể (tranh mình vẽ): Chồi nói câu `ask` thay cho "Tap the microphone, and say it!". |
| Hình `bang:N` | Biển số cắm que. `bang:?` là biển chưa có số. |
| Hình `nhom:N:do/x` | Một khay mười ô (hai hàng năm) có N món `do/x`: một nhóm để ghép với mặt số. |
| Hình `ban:N` | Thẻ "các bạn": N cái đầu (bạn thứ tư là Pip). |
| Hình `chu:x` | Một chữ vẽ từ nét của `chu.js`. |
| Lệnh `hop` | Một thứ nhảy tại chỗ. |
| Luật chạm sai dồn dập | Trong việc `pick`, các cú chạm sai cách nhau dưới 1,5 giây (hoặc rơi vào lúc Chồi đang trả lời) chỉ tính một lần sai và nghe một câu; cú chạm đúng trong 0,7 giây ngay sau một cú chạm sai bị bỏ qua khi bé chưa sai đủ hai lần. Việc `drag` và `seq` dùng cùng cửa chặn. |
| Giọng người lớn | `CoBa`, `DiSau`, `BacTu`, `CoNam`, `Me`: mỗi người một cao độ và tốc độ riêng của giọng máy (`U3V` trong `u3-may.js`). |

## Đồ chơi chính (phiếu #29, 30/12/2026)

Thiết kế: `docs/u3/nang-cap/thiet-ke.md` (bản 4), bảng chấm: `docs/u3/nang-cap/cham.md`. Mã: `u3-thu/src/u3-do-choi.js`, nối sau `u3-may.js` và `chu.js`. Mỗi đồ chơi là một việc `k` của trang Làm; dữ liệu mẫu cho từng việc nằm ngay trong `tools/test/u3_do_choi.py`.

| Việc | Màn | Bé làm gì | Dữ liệu chính |
|---|---|---|---|
| `dig` | 0 | chà cát, chạm bong bóng dấu hỏi | `spots:[{id,ask,ans,tag,again}]`, `bub`, `tip` |
| `chute` | 1 | kéo cần gạt máng trái cây | `levers:[[n,art,ẩn bảng?]]`, `rounds:[{ok}|{pull,count}]`, `mix` |
| `toss` | 2 | vuốt hất (hoặc chạm món rồi chạm sọt) | `bins`, `items:[[id,sọt,[câu khi nhầm]]]` |
| `shake` | 3 | kéo lọ lên đĩa, lắc ba cái, chạm bạn để mời ăn | `jars:[[id,vị]]`, `plate`, `food`, `rounds:[{who,want: vị | [hai vị]}]`, `re` |
| `crack` | 4 | gõ hai cái vào trứng | `rings`, `eggs`, `guess`, `back`, `bell`, `tickle`, `extra`, `L` |
| `squish` | 5 | ấn và giữ | `foods:[[id,kết cấu]]`, `cup`, `rounds:[{explore}|{want,need,to}]`, `words` |
| `spin` | 6 | vuốt cho mâm quay một nấc | `dishes`, `seats`, `likes`, `re`, `rounds:[{explore}|{who}|{all}]` |
| `scan` | 7 | `mode:'belt'`: bấm nút cho băng chạy, đập nút bíp · `mode:'key'`: bấm phím số | `rounds:[{n,packs,art}|{n,art,sneak,ask2}]` |
| `keys` | nhiều màn | bấm đúng số trên mười phím 1–10 | `n`, `ask` |
| `serve` | 8 | gõ chuông (bạn quên please) hoặc kéo món vào đĩa | `shelf`, `plate`, `bell`, `mum`, `said`, `rounds:[{who,want,ask,rude,fix}]` |
| `seat` | 9 | kéo bạn đi dọc hàng đệm | `seats` (10 đệm, hình `dem:N`), `rounds:[{who,rel,n}]`, `read` |
| `clap` | 10 | vỗ bàn tay đang sáng | `lines`, `per`, `lights` |

- Lời của đồ chơi: mọi mảng `[en,vi]`, `[en,vi,who]`, `[who,en,vi]` hoặc lệnh `['say',…]` nằm trong bước làm đều được `u3lines` tìm thấy (`U3.toyScan`); câu ghép lúc chạy ("That is five.", "After six comes seven.") khai ở `U3.GEN`. Nhờ vậy `xuat.py` xuất đủ câu cho giọng thật.
- Đồ chạm cho vui: thêm `{fun:'meo'}` vào một đồ vật của trang (bảng `U3.FUN`). Chuyển động nền: lớp `u3drift`, `u3sway`, `u3hang`, `u3bobb`; trang có `rain:1` thì có mưa.
- Chép từ Unit 2: việc `nghe`, `name` có `as`, `hold` đã sửa, lệnh `music`, `u3goal`, mở màn theo thứ tự, `?duyet=1`, `?mo=1`.
- Thử máy đồ chơi không cần màn nào dùng tới: `python3 tools/test/u3_do_choi.py --sai 0.5` (thêm `--cham --anh THƯ_MỤC` để chụp). Bé mệt bấm bừa: `python3 tools/test/u3_bam_bua.py --levels 0,1 --them trang=4-10`.
- Hình thêm của phiếu #29: `tools/u3/ve_moi.py`.

## Việc còn lại cho giọng thật

`voice/pending-unit3.json` có đủ câu của 11 màn, mỗi câu có `who`. Năm người lớn mới chưa có giọng trong `voice/tools/config.json`; `voice/tools/tao_giong.py` chưa đọc file `pending-unit3.json`. Tớ không sửa hai file đó để khỏi đụng chat Giọng; việc này ghi trong báo cáo.
