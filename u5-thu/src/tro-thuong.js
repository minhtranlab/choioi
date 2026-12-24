/* TRÒ THƯỞNG sau mỗi màn · chơi tự do, không có đúng sai, tự kết thúc sau vài lần chạm. Mỗi màn một trò, dùng chính đồ vật của màn đó.
   Bốn kiểu chơi (máy ở u5-may.js, U5RW): pop đồ vật bay qua, bé chạm · music chạm phím nào phím đó kêu · peek chạm chỗ nấp, có bạn ló ra · fire chạm lên trời, pháo hoa nổ.
   Sau trang nhật ký là trò thưởng; câu rủ đi tiếp (bye) của màn được nói ở cuối trò thưởng. Tắt: ?thuong=0 */
(()=>{ const K=n=>[...Array(n).keys()], X6=[14,28.4,42.8,57.2,71.6,86], X4=[14,38,62,86];
U5.RW={
 0:{k:'pop',n:'Bắt hạt cho Polly',bg:'san-choi-tron',cast:[['Polly',50,4,{w:10}]],art:['do/hat-dau'],w:7,from:[50,16],x0:14,x1:86,goal:6,sfx:'crunch',
    cmd:['Play time! Catch six seeds for Polly!','Giờ chơi rồi! Con bắt sáu hạt cho Polly nhé!'],pr:['Crunch, crunch! Polly got six seeds.','Rộp rộp! Polly được sáu hạt rồi.']},
 1:{k:'music',n:'Đàn chậu hoa',bg:'cho-hoa-tron',props:K(6).map(i=>['l'+(i+1),'do/'+(i%2?'hoa-hong':'hoa-vang'),X6[i],5,10,{}]),keys:K(6).map(i=>'l'+(i+1)),notes:[523,587,659,784,880,1047],goal:8,
    cmd:['Play time! Tap the flower pots, and make music!','Giờ chơi rồi! Con chạm vào các chậu hoa để chơi nhạc nhé!'],pr:['Yellow, pink, yellow, pink: what a happy song!','Vàng, hồng, vàng, hồng: bài nhạc vui quá!']},
 2:{k:'pop',n:'Hứng giọt nước',bg:'goc-vuon-tron',props:[['chau','do/chau-hat',50,4,12,{z:3}]],art:['do/nuoc'],w:8,goal:7,sfx:'drip',
    cmd:['Play time! Tap the drops of water!','Giờ chơi rồi! Con chạm vào những giọt nước nhé!'],pr:['Drip, drop! Seven drops for the seeds.','Tí tách! Bảy giọt nước cho hạt rồi.']},
 3:{k:'peek',n:'Ai trốn sau chậu cây?',bg:'goc-vuon-tron',props:[['a1','do/chim',14,7,7,{hide:1,z:1}],['a2','do/bo-rua',38,7,6,{hide:1,z:1}],['a3','do/buom',62,7,7,{hide:1,z:1}],['a4','do/chim',86,7,7,{hide:1,z:1}],...X4.map((x,i)=>['b'+(i+1),'do/chau-to',x,4,17,{z:3}])],
    hides:[['b1','a1','tweet',13],['b2','a2','pop',13],['b3','a3','soft',13],['b4','a4','tweet',13]],
    cmd:['Who is hiding? Tap the big pots!','Ai đang trốn thế? Con chạm vào các chậu to nhé!'],pr:['Peekaboo! You found everyone!','Ú oà! Con tìm ra hết các bạn rồi!']},
 4:{k:'music',n:'Đàn thẻ số',bg:'goc-vuon-tron',props:K(5).map(i=>['v'+(i+1),'tag:'+(i+1),[14,32,50,68,86][i],4,10,{}]),keys:K(5).map(i=>'v'+(i+1)),notes:[523,587,659,784,880],goal:8,
    cmd:['Play time! Tap the number tags, and make music!','Giờ chơi rồi! Con chạm vào các thẻ số để chơi nhạc nhé!'],pr:['One, two, three, four, five: every tag sings!','Một, hai, ba, bốn, năm: thẻ nào cũng hát!']},
 5:{k:'pop',n:'Lá rơi trong công viên',bg:'cong-vien-tron',art:['do/la','do/la-roi'],w:9,goal:8,sfx:'soft',
    cmd:['Play time! Catch the falling leaves!','Giờ chơi rồi! Con bắt những chiếc lá đang bay nhé!'],pr:['So many leaves! You caught eight.','Nhiều lá quá! Con bắt được tám chiếc.']},
 6:{k:'peek',n:'Ú oà với Pip',bg:'goc-vuon-tron',props:[['a1','do/pip-nup',20,7,11,{hide:1,z:1}],['a2','do/chim',50,7,7,{hide:1,z:1}],['a3','do/pip-nup',80,7,11,{hide:1,z:1}],...[20,50,80].map((x,i)=>['d'+(i+1),'do/bui',x,4,20,{z:3}])],
    hides:[['d1','a1','pip',11],['d2','a2','tweet',13],['d3','a3','pip',11]],
    cmd:['Pip is hiding! Tap the bushes.','Pip đang trốn đấy! Con chạm vào các bụi cây nhé.'],pr:['Peekaboo! You found Pip!','Ú oà! Con tìm ra Pip rồi!']},
 7:{k:'pop',n:'Bọ rùa, ong và bướm',bg:'goc-vuon-tron',art:['do/bo-rua','do/ong','do/buom'],w:9,dir:'across',b0:40,b1:70,ms:7000,goal:8,sfx:'soft',
    cmd:['Play time! Tap the little insects!','Giờ chơi rồi! Con chạm vào các bạn côn trùng nhé!'],pr:['Buzz, buzz! You met eight insects.','Vo ve! Con gặp được tám bạn côn trùng.']},
 8:{k:'music',n:'Đàn hướng dương',bg:'goc-vuon-tron',props:K(6).map(i=>['h'+(i+1),'do/dau-hoa',X6[i],6,11,{}]),keys:K(6).map(i=>'h'+(i+1)),notes:[392,440,523,587,659,784],goal:8,
    cmd:['Play time! Tap the sunflowers, and make music!','Giờ chơi rồi! Con chạm vào các bông hướng dương để chơi nhạc nhé!'],pr:['Every sunflower sings its own note!','Mỗi bông hướng dương hát một nốt riêng!']},
 9:{k:'pop',n:'Mưa hạt hướng dương cho Polly',bg:'goc-vuon-chieu-tron',cast:[['Polly',50,4,{w:10}]],props:[['pip','do/pip-vui',86,4,13,{z:3}]],art:['do/hat-hd'],w:6,from:[50,16],x0:14,x1:74,goal:8,sfx:'crunch',
    cmd:['Play time! Catch the sunflower seeds for Polly!','Giờ chơi rồi! Con bắt hạt hướng dương cho Polly nhé!'],pr:['At last, Polly has all the seeds she wants!','Cuối cùng Polly cũng được ăn hạt thoả thích!']},
}; })();
