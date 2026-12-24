/* TRÒ THƯỞNG sau mỗi màn (24/12) · chơi tự do, không có đúng sai, tự kết thúc sau vài lần chạm.
   Mỗi màn một trò, dùng chính đồ vật của màn đó. Bốn kiểu chơi (máy ở u2-may.js, U2RW):
   pop: đồ vật bay qua, bé chạm cho nổ · music: chạm phím nào phím đó kêu · peek: chạm chỗ nấp, có bạn ló ra · fire: chạm lên trời, pháo hoa nổ.
   Sau thẻ manh mối là trò thưởng; câu rủ đi tiếp (bye) của màn được nói ở cuối trò thưởng. Tắt: ?thuong=0 */
(()=>{ const SX=[12.5,25,37.5,50,62.5,75,87.5], PXB=[...Array(9).keys()].map(i=>50+(i-4)*10.2), K=n=>[...Array(n).keys()];
U2.RW={
 0:{k:'pop',n:'Chọc bong bóng xà phòng',bg:'san-choi-tron',cast:[['Lam',7,4,{w:14}],['Na',93,4,{w:14,dir:'trai'}]],art:['do/bong-bong'],w:11,x0:22,x1:78,goal:5,
    cmd:['Play time! Pop the bubbles!','Giờ chơi rồi! Con chạm vào bong bóng cho vỡ nhé!'],pr:['Pop, pop, pop! You popped five bubbles!','Bụp, bụp, bụp! Con làm vỡ năm cái bong bóng!']},
 1:{k:'music',n:'Đàn đá qua suối',bg:'bo-suoi-gan',props:[...SX.map((x,i)=>['s'+(i+1),'do/da-buoc-to',x,8.6,9.5,{on:'nen'}]),['ech','do/ech',SX[0],13.6,7,{z:4,on:'*'}]],keys:K(7).map(i=>'s'+(i+1)),mover:'ech',dy:5,goal:7,
    cmd:['Play time! Tap the stones, and make music!','Giờ chơi rồi! Con chạm vào đá để chơi nhạc nhé!'],pr:['Ribbit! What a happy song!','Ộp ộp! Bài nhạc vui quá!']},
 2:{k:'peek',n:'Ai trốn trong bụi cây?',bg:'rung',props:[['a1','do/tho',14,7,8,{hide:1,z:1}],['a2','do/chim',38,7,8,{hide:1,z:1}],['a3','do/ech',62,7,8,{hide:1,z:1}],['a4','do/vit-con',86,7,7,{hide:1,z:1}],...[14,38,62,86].map((x,i)=>['b'+(i+1),'do/bui',x,5,18,{z:3}])],
    hides:[['b1','a1','pop',9],['b2','a2','tweet',10.5],['b3','a3','ribbit',10.5],['b4','a4','quack',10.5]],
    cmd:['Who is hiding? Tap the bushes!','Ai đang trốn thế? Con chạm vào các bụi cây nhé!'],pr:['Peekaboo! You found everyone!','Ú oà! Con tìm ra hết các bạn rồi!']},
 3:{k:'music',n:'Đàn ván dài ngắn',bg:'hang-rao-tron',cast:[['Polly',93,4,{w:8}]],props:K(6).map(i=>['v'+(i+1),'do/van-nhac-'+(i+1),17+i*12.4,5,8,{}]),keys:K(6).map(i=>'v'+(i+1)),notes:[262,330,392,523,659,784],goal:8,
    cmd:['Play time! Tap the boards, and make music!','Giờ chơi rồi! Con chạm vào các tấm ván để chơi nhạc nhé!'],pr:['Long boards sing low, and short boards sing high!','Ván dài kêu trầm, ván ngắn kêu cao!']},
 4:{k:'music',n:'Cô vịt qua cầu',bg:'cau-day-gan',props:[...PXB.map((x,i)=>['v'+(i+1),'do/van-cau',x,28.6,9.8,{on:'*'}]),['vit','do/vit-me',PXB[0],33,7,{z:4,on:'*'}]],keys:K(9).map(i=>'v'+(i+1)),mover:'vit',dy:4.4,goal:9,
    cmd:['Play time! Tap the planks, and help the duck across!','Giờ chơi rồi! Con chạm vào ván cầu để giúp cô vịt qua cầu nhé!'],pr:['Quack, quack! The duck is across.','Quạc, quạc! Cô vịt qua cầu rồi.']},
 5:{k:'pop',n:'Bắt trái cây',bg:'bai-co-tron',props:[['tham','do/tham',50,2,40],['gio','do/gio',50,8,14,{z:3,on:'tham'}]],art:['do/dau','do/xoai','do/tao'],w:8,from:[50,24],x0:14,x1:86,goal:8,sfx:'crunch',
    cmd:['Play time! Catch the fruit!','Giờ chơi rồi! Con bắt lấy trái cây nhé!'],pr:['Yum! You caught eight!','Ngon quá! Con bắt được tám quả!']},
 6:{k:'pop',n:'Bướm trên đồi hoa',bg:'doi-hoa-tron',art:['do/buom','do/buom-vang'],w:10,goal:8,sfx:'soft',
    cmd:['Play time! Tap the butterflies!','Giờ chơi rồi! Con chạm vào những chú bướm nhé!'],pr:['So many butterflies! You touched eight.','Nhiều bướm quá! Con chạm được tám chú.']},
 7:{k:'music',n:'Pha lê trong hang',bg:'hang',props:K(6).map(i=>['p'+(i+1),['do/pha-le','do/pha-le-hong','do/pha-le-vang'][i%3],22+i*11.6,5,8.6,{}]),keys:K(6).map(i=>'p'+(i+1)),notes:[784,880,988,1175,1319,1568],stay:1,goal:8,
    cmd:['Play time! Tap the crystals, and light up the cave!','Giờ chơi rồi! Con chạm vào pha lê cho hang sáng lên nhé!'],pr:['The cave is full of light!','Cả hang sáng rực rồi!']},
 8:{k:'pop',n:'Chim bay qua chòi ngắm',bg:'choi-ngam',art:['do/chim'],w:10,dir:'across',b0:54,b1:82,ms:7000,goal:8,sfx:'tweet',
    cmd:['Play time! Tap the birds!','Giờ chơi rồi! Con chạm vào những chú chim nhé!'],pr:['Tweet, tweet! You found eight birds.','Chíp, chíp! Con tìm được tám chú chim.']},
 9:{k:'peek',n:'Ú oà với Pip',bg:'dinh-doi-chieu',props:[['a1','do/chim',22,36,8,{hide:1,z:1}],['a2','do/pip-nup',50,35,12,{hide:1,z:1}],['a3','do/ech',78,36,8,{hide:1,z:1}],...[22,50,78].map((x,i)=>['d'+(i+1),'do/da-to',x,30,17,{z:3}])],
    hides:[['d1','a1','tweet',11.4],['d2','a2','pip',12],['d3','a3','ribbit',11.4]],
    cmd:['Pip is hiding. Tap the rocks!','Pip đang trốn. Con chạm vào các tảng đá nhé!'],pr:['Peekaboo! You found Pip and friends!','Ú oà! Con tìm ra Pip và các bạn rồi!']},
 10:{k:'fire',n:'Bắn pháo hoa',bg:'san-choi-toi-tron',cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}],['Polly',46,4,{w:8}]],props:[['pip','do/pip-tiec',70,4,20,{z:3}]],goal:8,
    cmd:['Play time! Tap the sky, and make fireworks!','Giờ chơi rồi! Con chạm lên trời để bắn pháo hoa nhé!'],pr:['Boom! What a party for Pip!','Bùm! Đêm hội của Pip vui quá!']},
}; })();
