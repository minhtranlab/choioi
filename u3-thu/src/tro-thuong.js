/* TRÒ THƯỞNG sau mỗi màn · chơi tự do, không có đúng sai, tự kết thúc sau vài lần chạm. Mỗi màn một trò, dùng chính đồ vật của màn đó.
   Bốn kiểu chơi của Unit 2 (máy ở u3-may.js, U3RW): pop: đồ vật bay qua, bé chạm · music: chạm phím nào phím đó kêu ·
   peek: chạm chỗ nấp, có bạn ló ra · fire: chạm lên trời, pháo hoa nổ. Sau thẻ món ăn là trò thưởng; câu rủ đi tiếp (bye) nói ở cuối trò. Tắt: ?thuong=0 */
(()=>{ const K=n=>[...Array(n).keys()];
U3.RW={
 0:{k:'pop',n:'Bắt trái cây cho Pip',bg:'ho-cat-tron',cast:[['Pip',10,4,{w:18,art:'do/pip-ha'}]],props:[['gio','do/gio-qua',50,4,14,{z:3}]],art:['do/tao','do/chuoi','do/cam'],w:9,from:[50,16],x0:22,x1:88,goal:6,sfx:'munch',
    cmd:['Play time! Catch the fruit for Pip!','Giờ chơi rồi! Con bắt trái cây cho Pip nhé!'],pr:['You caught six fruits for Pip!','Con bắt được sáu quả cho Pip rồi!']},
 1:{k:'pop',n:'Bắt cam lăn',bg:'via-he-tron',cast:[['Pip',10,4,{w:17,art:'do/pip-o'}]],art:['do/cam'],w:8.4,dir:'across',b0:6,b1:34,ms:6400,goal:7,
    cmd:['Play time! Catch the rolling oranges!','Giờ chơi rồi! Con bắt những quả cam đang lăn nhé!'],pr:['You caught seven oranges!','Con bắt được bảy quả cam rồi!']},
 2:{k:'peek',n:'Ai trốn sau cái sọt?',bg:'cho-tron',props:[['a1','do/chim-se',20,10,8,{hide:1,z:1}],['a2','do/pip-nup',50,9,13,{hide:1,z:1}],['a3','do/chim-se',80,10,8,{hide:1,z:1}],['b1','do/sot-qua',20,3,21,{z:3}],['b2','do/sot-rau',50,3,21,{z:3}],['b3','do/sot-nuoc',80,3,21,{z:3}]],
    hides:[['b1','a1','tweet',12],['b2','a2','pip',12.6],['b3','a3','tweet',12]],
    cmd:['Who is hiding? Tap the crates!','Ai đang trốn thế? Con chạm vào các cái sọt nhé!'],pr:['You found Pip and two little birds!','Con tìm ra Pip và hai chú chim nhỏ rồi!']},
 3:{k:'music',n:'Đàn ly nước',bg:'cong-cho-tron',props:[['ban','do/ban-go',50,4,84],...K(6).map(i=>['l'+(i+1),['do/nuoc-cam','do/ly-nuoc','do/tra-da'][i%3],20+i*12,52.6,7,{on:'ban',z:4}])],keys:K(6).map(i=>'l'+(i+1)),notes:[523,587,659,784,880,1047],goal:8,
    cmd:['Play time! Tap the glasses, and make music!','Giờ chơi rồi! Con chạm vào những cái ly để chơi nhạc nhé!'],pr:['You played a sweet song on the glasses!','Con chơi được một bài nhạc ngọt ngào bằng những cái ly!']},
 4:{k:'pop',n:'Chim sẻ bay qua',bg:'via-he-tron',art:['do/chim-se'],w:9,dir:'across',b0:46,b1:80,ms:7000,goal:9,sfx:'tweet',
    cmd:['Play time! Tap the little birds!','Giờ chơi rồi! Con chạm vào những chú chim sẻ nhé!'],pr:['Tweet, tweet! You found nine birds.','Chíp, chíp! Con tìm được chín chú chim.']},
 5:{k:'pop',n:'Bắt dưa hấu cho Pip',bg:'cong-vien-tron',cast:[['Pip',10,4,{w:18,art:'do/pip-ha'}]],props:[['gio','do/gio-qua',50,4,14,{z:3}]],art:['do/dua-hau-tam-giac','do/cam-cat'],w:9.6,from:[50,16],x0:22,x1:88,goal:10,sfx:'slurp',
    cmd:['Play time! Catch the juicy slices for Pip!','Giờ chơi rồi! Con bắt những miếng trái cây mọng nước cho Pip nhé!'],pr:['You caught ten juicy slices for Pip!','Con bắt được mười miếng cho Pip rồi!']},
 6:{k:'music',n:'Gõ tô làm trống',bg:'quan-ban',props:K(5).map(i=>['l'+(i+1),'do/to',14+i*18,8,15,{on:'nen',z:4}]),keys:K(5).map(i=>'l'+(i+1)),notes:[392,440,523,587,659],goal:8,
    cmd:['Play time! Tap the bowls, and make music!','Giờ chơi rồi! Con gõ vào những cái tô để chơi nhạc nhé!'],pr:['You played a song on the bowls!','Con chơi được một bài nhạc bằng những cái tô!']},
 7:{k:'pop',n:'Bắt bánh quy',bg:'sieu-thi-tron',cast:[['Pip',10,4,{w:17,art:'do/pip-ha'}]],art:['do/banh-quy','do/banh-quy-vuong','do/pho-mai'],w:9.6,dir:'across',b0:8,b1:36,ms:6400,goal:8,sfx:'crunch',
    cmd:['Play time! Catch the snacks for the party!','Giờ chơi rồi! Con bắt đồ ăn vặt cho bữa tiệc nhé!'],pr:['You caught eight snacks for the party!','Con bắt được tám món cho bữa tiệc rồi!']},
 8:{k:'music',n:'Bài nhạc nhà bếp',bg:'bep-ban',props:[['l1','do/chao',14,8,20,{on:'nen',z:4}],['l2','do/to-bot',34,8,14,{on:'nen',z:4}],['l3','do/am-tra',52,8,15,{on:'nen',z:4}],['l4','do/to',70,8,14,{on:'nen',z:4}],['l5','do/ly-nuoc',87,8,8,{on:'nen',z:4}]],keys:K(5).map(i=>'l'+(i+1)),notes:[330,392,494,587,784],goal:8,
    cmd:['Play time! Tap the pots and bowls, and make music!','Giờ chơi rồi! Con gõ vào nồi và tô để chơi nhạc nhé!'],pr:['You played a kitchen song!','Con chơi được một bài nhạc nhà bếp!']},
 9:{k:'pop',n:'Bắt bóng bay',bg:'san-choi-chieu-tron',cast:[['Pip',10,4,{w:17,art:'do/pip-vui'}]],art:['do/bong-bay'],w:9.6,dir:'across',b0:30,b1:70,ms:7000,goal:10,sfx:'pop',
    cmd:['Play time! Catch the balloons for the party!','Giờ chơi rồi! Con bắt bóng bay cho bữa tiệc nhé!'],pr:['You caught ten balloons for the party!','Con bắt được mười quả bóng bay cho bữa tiệc rồi!']},
 10:{k:'fire',n:'Bắn pháo hoa',bg:'san-choi-toi-tron',cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}],['Polly',46,4,{w:8}]],props:[['pip','do/pip-tiec',70,4,20,{z:3}]],goal:8,
    cmd:['Play time! Tap the sky, and make fireworks!','Giờ chơi rồi! Con chạm lên trời để bắn pháo hoa nhé!'],pr:['You lit up the sky for Pip’s party!','Con thắp sáng cả bầu trời cho bữa tiệc của Pip rồi!']},
}; })();
