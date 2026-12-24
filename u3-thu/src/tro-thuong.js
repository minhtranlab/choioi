/* TRÒ THƯỞNG sau mỗi màn · chơi tự do, không có đúng sai, tự kết thúc sau vài lần chạm. Mỗi màn một trò, dùng chính đồ vật của màn đó.
   Bốn kiểu chơi của Unit 2 (máy ở u3-may.js, U3RW): pop: đồ vật bay qua, bé chạm · music: chạm phím nào phím đó kêu ·
   peek: chạm chỗ nấp, có bạn ló ra · fire: chạm lên trời, pháo hoa nổ. Sau thẻ món ăn là trò thưởng; câu rủ đi tiếp (bye) nói ở cuối trò. Tắt: ?thuong=0 */
(()=>{ const K=n=>[...Array(n).keys()];
U3.RW={
 0:{k:'pop',n:'Bắt trái cây cho Pip',bg:'ho-cat-tron',cast:[['Pip',10,4,{w:18,art:'do/pip-ha'}]],props:[['gio','do/gio-qua',50,4,14,{z:3}]],art:['do/tao','do/chuoi','do/cam'],w:9,from:[50,16],x0:22,x1:88,goal:6,sfx:'munch',
    cmd:['Play time! Catch the fruit for Pip!','Giờ chơi rồi! Con bắt trái cây cho Pip nhé!'],pr:['You caught six fruits for Pip!','Con bắt được sáu quả cho Pip rồi!']},
 1:{k:'pop',n:'Bắt cam lăn',bg:'via-he-tron',cast:[['Pip',10,4,{w:17,art:'do/pip-o'}]],art:['do/cam'],w:8.4,dir:'across',b0:6,b1:34,ms:6400,goal:7,
    cmd:['Play time! Catch the rolling oranges!','Giờ chơi rồi! Con bắt những quả cam đang lăn nhé!'],pr:['You caught seven oranges!','Con bắt được bảy quả cam rồi!']},
}; })();
