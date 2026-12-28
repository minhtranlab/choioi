# Kho cách hỏi: cùng một kỹ năng, mỗi lần một cách biểu diễn

*Phiếu #28 · 28/12/2026 · quyết định 16, 17, 19 (`claude/chot-ca-nam-26-12.md`). Minh chơi Unit 2 với con: "nhiều câu hỏi lặp lại kiểu chọn tên con, chọn đáp án… vẫn hỏi như thế nhưng cách biểu diễn phải khác đi"; "hỏi lại cái cũ thì đúng, nhưng một lần cách cũ, một lần cách mới".*

**Tình trạng:** Unit 2 đã áp (cột "Unit 2 đang dùng" ghi đúng màn đang chạy). Unit 3–7 chưa áp; cột cuối là gợi ý để làm khi tới lượt unit đó.

## Luật áp kho

1. Trong một unit, **cùng một kỹ năng không hỏi cùng một kiểu hai lần liền**.
2. Mỗi lần ôn: **một lần kiểu quen, một lần kiểu mới**. Kiểu mới dùng nội dung bé đã biết (đổi một thứ một lúc).
3. **Bài nghe** (vần, âm đầu, nghe tiếng) luôn theo quyết định 17: chạm thẻ là nghe từ (hoặc tiếng) của thẻ; trả lời bằng **kéo thẻ vào một chỗ**; ít nhất 3 thẻ; sai thì thẻ về chỗ, **các thẻ đổi chỗ**, câu hỏi đọc lại. Đúng sau từ hai lần sai là đoán: ghi `g:1` vào dữ liệu ôn (`S.u2.att`), không tính là đã thuộc, màn ôn sẽ hỏi lại. Thẻ kéo trước khi câu hỏi đọc xong thì chỉ quay về, không tính sai.
4. **Màn cuối và màn ôn** dùng nhiều cách mới nhất, không dồn trang ôn cùng kiểu.
5. Giữ luật 2 câu trước mỗi lần bé làm, và khung trang mềm.

"Máy" là việc của trang Làm trong `uN-thu/src/uN-may.js`: `pick` (thẻ, hoặc `opts`: chạm thẳng vào vật trong tranh) · `drag` · `count` · `seq` · `hold` · `mic` · `body` · `trace` · `share` · `name` (có `as`) · `nghe`.

## 1. Tìm tên mình (PH.04)

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Thẻ tên | `name` (`as:'the'`) | Màn 0, 2 | lần đầu của mỗi unit |
| Tên trên quả bóng bay (chọn đúng: bóng bay lên) | `as:'bong'` | Màn 1, 4 | Unit 3 (dọn tiệc) |
| Tên trên hộp thư | `as:'thu'` | Màn 3, 6 | Unit 7 Màn 0 (thư lá) |
| Tên trên toa tàu | `as:'toa'` | Màn 5, 8 | Unit 6 (nhà ga) |
| Tên trên lá cờ | `as:'co'` | Màn 7 | Unit 4 (tiệc bên vịnh) |
| Tên trên hộp quà | `as:'qua'` | Màn 9 | Unit 3 (tiệc tối) |
| Tên trên đèn lồng | `as:'den'` | Màn 10 | Unit 6 (đêm đom đóm) |
| Chưa làm: tên trên bánh, trên chậu cây, trên vé xe | thêm một hình vào `U2NAME` | | Unit 3, 5, 6 |

Thứ tự trong Unit 2: thẻ · **bóng bay** · thẻ · **hộp thư** · bóng bay · **toa tàu** · hộp thư · **lá cờ** · toa tàu · **hộp quà** · **đèn lồng** (in đậm: lần đầu gặp cách đó).

## 2. To và nhỏ

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Chọn cái to (cái nhỏ) | `pick` | Màn 2 (dấu chân to, nhỏ) | |
| Kéo vào hộp vừa cỡ | `drag` | | Unit 3 (hộp bánh), Unit 5 (chậu) |
| Cho con thú to phần to, con nhỏ phần nhỏ | `drag` | | Unit 4 |
| Chọn cái áo, cái mũ vừa với bạn | `pick` thẻ | | Unit 5 (bù nhìn) |
| Xếp từ bé tới lớn | `drag` nhiều chỗ | | Unit 4 Màn 10 (trò thưởng) |

## 3. Dài và ngắn

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Chọn cái dài hơn (ngắn hơn) | `pick` | Màn 9 (đuôi và tay của Pip) | |
| Kéo tấm ván vào chỗ hở vừa với nó | trò `fit` | Màn 3 (trò thưởng) | |
| Đo bằng khối rồi chọn số | `count` + `pick` | | Unit 5 Màn 5 |
| Xếp từ ngắn tới dài | `drag` | | Unit 5, 6 (SORT.04) |

## 4. Nặng và nhẹ

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Bập bênh: đặt hai vật lên, xem bên nào chìm | `tap` rồi `pick` | Màn 2 (lần đầu) | |
| Chọn vật nặng (nhẹ) | `pick` | Màn 2 (ba lô, lông chim), Màn 3 (tấm ván), Màn 10 (trạm ôn) | |
| Nhấc thử: nhấn giữ, vật nặng lên chậm | `hold` | | Unit 3 (dưa hấu), Unit 6 (thùng hàng) |
| Chất hàng cho thuyền cân | trò | | Unit 6 Màn 5 (trò thưởng) |

## 5. Đếm

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Chạm từng vật, máy đếm to, số hiện ở góc | `count` | Màn 0, 1, 2, 4, 5, 10 | mọi unit |
| Thêm một rồi đếm lại | `drag` + `count` | Màn 1, 6 | Unit 3–6 (ADD) |
| Đếm to, nhảy theo (ngoài màn hình) | `body` | Màn 1 | |
| Chạm đá theo số, ếch nhảy theo | trò `hop` | Màn 1 (trò thưởng) | |
| **Chạm từng vật để đếm, rồi mới chọn số** (quyết định 15) | `count` rồi `pick` thẻ số | Màn 8 | mọi trang "có mấy cái?" của Unit 3–7 |
| Nhìn nhanh, không đếm (1–3) | `pick` thẻ chấm | Màn 1 (cá nhảy) | Unit 3 Màn 4, Unit 4 Màn 5 |

## 6. Chọn số (mặt số)

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Thẻ số, sau khi đã chạm đếm | `count` + `pick` | Màn 8 | |
| Số viết trên đồ vật (đá, toa tàu, giỏ) | trò, hoặc `pick` + `opts` | Màn 1 (trò thưởng) | Unit 6 (toa tàu 11–16) |
| Ổ khoá, bảng nút có số | `pick` + `opts` | | Unit 3 (cân), Unit 6 (xe buýt số 8) |
| Hái (bỏ) đúng số vào giỏ có ghi số | `drag` + đếm | | Unit 5 Màn 9 |

## 7. Chọn hình

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Tìm hình trên đồ vật trong tranh | `pick` | Màn 3 (cái cổng) | |
| Đếm cạnh, đếm góc rồi chọn | `count` + `pick` | Màn 3 | |
| Miếng nào vừa chỗ hở? Miếng nào có bốn góc? | `pick` | Màn 3, 4, Màn 10 (cờ hội) | |
| Kéo hình vào viền của nó | `drag` | | Unit 3 Màn 7, Unit 5 Màn 7 (bù nhìn) |

## 8. Cảm xúc

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Thẻ khuôn mặt của bạn đó | `pick` thẻ | Màn 0, 2 | |
| **Chạm vào bạn đang có cảm xúc đó** (ba bạn, ba vẻ mặt) | `pick` + `opts` | Màn 7 (mới) | Unit 4 Màn 0, Unit 6 Màn 4 |
| Giúp bạn: ôm, thở cùng | `hold` | Màn 2 (ôm Na) | |
| Nói "I feel …" như bạn | `mic` | Màn 3, 10 | |
| Chưa làm: nghe nhạc đoán cảm xúc (Unit 1 có) | `nghe` + nhạc | | Unit 7 Màn 1 |

## 9. Vị trí (trong, trên, dưới, trước, sau, bên cạnh, ở giữa)

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Kéo bạn (vật) đặt vào vị trí đó | `drag` | Màn 4 (trước, sau), Màn 10 (xếp chỗ chụp ảnh) | |
| Chọn vật đang ở vị trí đó | `pick` | Màn 5, 8, 9 | |
| Ai trốn ở đâu? | `pick` | Màn 4 (Polly) | |
| Trò nhớ chỗ trốn | trò `memo` | Màn 2 (trò thưởng) | |
| Lệnh hai bước có vị trí ("đặt quả táo lên bàn, rồi chạm cái ghế") | `seq` | | Unit 3 Màn 8 |

## 10. Giác quan

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Chạm bộ phận trên bạn (mũi, tai, mắt, lưỡi; tai có hai bên) | `tap` vùng trên người | Màn 5, 6, 7, 8 (lần đầu của từng giác quan) | |
| Thẻ bộ phận | `pick` thẻ | Màn 5, 7, 9 | |
| **Kéo đồ vật đặt vào bộ phận mình dùng** (hoa hồng vào mũi, dâu vào lưỡi, chim vào tai) | `drag` | Màn 6 (mới), Màn 10 (trạm ôn) | Unit 3 Màn 0, 3, 5 |
| Nói "I smell with my nose." | `mic` | Màn 5, 6, 8 | |

## 11. Vần (PH.05) · 12. Âm đầu (PH.06, PH.07) · 13. Nghe tiếng (PH.02)

Cả ba luôn là việc `nghe` (luật 3). Mỗi màn đổi **chỗ để bỏ thẻ vào** và bộ thẻ:

| Cách | Máy | Unit 2 đang dùng | Gợi ý Unit 3–7 |
|---|---|---|---|
| Kéo thẻ vào **giỏ** (trên giỏ có hình của từ mẫu) | `nghe`, `box:'do/gio'` | Màn 6 (vần với "nose"), Màn 10 (trạm vần) | |
| Kéo thẻ vào **túi** | `box:'do/tui'` | Màn 7 (âm đầu "sun", "hat"; vần với "toes"; tiếng của ai) | |
| Kéo thẻ vào **xô** | `box:'do/xo-xeng'` | Màn 8 (âm đầu "bell", "sun") | |
| Đặt thẻ lên **đĩa của Pip** | `box:'do/dia'` | Màn 10 (âm đầu "Pip", "pan") | Unit 3 (Pip ăn) |
| Nghe tiếng: thẻ là con vật, chạm thẻ nào thẻ đó kêu; tiếng cần tìm phát lại mỗi lần hỏi | `kind:'sound'`, `snd` | Màn 7 (vịt, ếch, chim) | Unit 4 (tiếng con vật), Unit 6 (tiếng xe) |
| Chưa làm: treo thẻ lên dây phơi, bỏ thẻ vào hộp thư, cho Polly "ăn" thẻ | thêm hình vào `U2BOX` | | Unit 3 Màn 1–10 (PH.07 có ở gần như mọi màn: mỗi màn một chỗ bỏ thẻ) |
| To tiếng hay khẽ (không phải bài nghe chữ) | `pick` + `opts`, có tiếng | Màn 7, 8 | |

## Những trang chưa đổi ở Unit 2 (để làm tiếp nếu Minh thấy còn lặp)

- Nặng/nhẹ, nóng/lạnh, sần/trơn: lần ôn ở Màn 3, 4 và các trạm ôn Màn 10 vẫn là "chạm một trong hai vật" hoặc thẻ.
- Giác quan ở Màn 9 (Pip ngửi, nghe, nhìn bằng gì): hai trang liền nhau cùng là thẻ.
- Ôn bộ phận cơ thể (vai, gối, ngón chân; khuỷu tay, ngón tay): Màn 0, 1, 4, 5, 10 đều là chạm lên người bạn. Hai bên đều đúng (quyết định 10), nhưng cách hỏi chưa đổi.
