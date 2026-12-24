/* TRÒ THƯỞNG sau mỗi màn · chơi tự do, không có đúng sai, tự kết thúc sau vài lần chạm. Mỗi màn một trò, dùng chính đồ vật của màn đó.
   Bốn kiểu chơi (máy ở u4-may.js, U4RW): pop đồ vật bay qua, bé chạm · music chạm phím nào phím đó kêu · peek chạm chỗ nấp, có bạn ló ra · fire chạm lên trời, pháo hoa nổ.
   Sau thẻ bạn thú là trò thưởng; câu rủ đi tiếp (bye) của màn được nói ở cuối trò thưởng. Tắt: ?thuong=0 */
(()=>{ const K=n=>[...Array(n).keys()], X6=[14,28.4,42.8,57.2,71.6,86], X4=[14,38,62,86];
U4.RW={
 0:{k:'pop',n:'Chọc bong bóng xà phòng',bg:'san-choi-tron',cast:[['Lam',7,4,{w:14}],['Na',93,4,{w:14,dir:'trai'}]],art:['do/bong-bong'],w:11,x0:22,x1:78,goal:5,
    cmd:['Play time! Pop the bubbles!','Giờ chơi rồi! Con chạm vào bong bóng cho vỡ nhé!'],pr:['Pop, pop, pop! You popped five bubbles!','Bụp, bụp, bụp! Con làm vỡ năm cái bong bóng!']},
 1:{k:'peek',n:'Ai trốn sau đống cỏ khô?',bg:'nong-trai-tron',props:[['a1','do/heo',14,7,9,{hide:1,z:1}],['a2','do/vit-me',38,7,8,{hide:1,z:1}],['a3','do/cho',62,7,9,{hide:1,z:1}],['a4','do/meo',86,7,7.4,{hide:1,z:1}],...X4.map((x,i)=>['b'+(i+1),'do/co-kho',x,4,18,{z:3}])],
    hides:[['b1','a1','oink',11],['b2','a2','quack',11],['b3','a3','woof',11],['b4','a4','meow',11]],
    cmd:['Who is hiding? Tap the hay!','Ai đang trốn thế? Con chạm vào các đống cỏ khô nhé!'],pr:['Peekaboo! You found everyone!','Ú oà! Con tìm ra hết các bạn rồi!']},
 2:{k:'pop',n:'Bắt cà rốt và táo',bg:'chuong',props:[['ro','do/ro',50,4,18,{z:3}]],art:['do/ca-rot','do/tao'],w:8,from:[50,20],x0:14,x1:86,goal:7,sfx:'crunch',
    cmd:['Play time! Catch seven carrots and apples!','Giờ chơi rồi! Con bắt bảy củ cà rốt và quả táo nhé!'],pr:['Yum! You caught seven!','Ngon quá! Con bắt được bảy cái!']},
 3:{k:'music',n:'Đàn lon sữa',bg:'san-kho-tron',props:K(6).map(i=>['l'+(i+1),'do/lon'+(i%2?'-xanh':''),X6[i],5,9,{}]),keys:K(6).map(i=>'l'+(i+1)),notes:[523,587,659,784,880,1047],goal:8,
    cmd:['Play time! Tap the cans, and make music!','Giờ chơi rồi! Con chạm vào các cái lon để chơi nhạc nhé!'],pr:['Ting, ting! What a happy song!','Tinh, tinh! Bài nhạc vui quá!']},
 4:{k:'music',n:'Ếch nhảy trên lá súng',bg:'ao-gan',props:[...K(6).map(i=>['s'+(i+1),'do/la-sung',X6[i],9,13,{on:'nen'}]),['ech','do/ech',X6[0],12,8,{z:4,on:'*'}]],keys:K(6).map(i=>'s'+(i+1)),mover:'ech',dy:3,goal:8,
    cmd:['Play time! Tap the lily pads, and the frog will hop!','Giờ chơi rồi! Con chạm vào lá súng cho chú ếch nhảy nhé!'],pr:['Ribbit! What a happy song!','Ộp ộp! Bài nhạc vui quá!']},
 5:{k:'pop',n:'Bướm trên bờ lau',bg:'bo-lau-tron',art:['do/buom'],w:10,goal:8,sfx:'soft',
    cmd:['Play time! Tap the butterflies!','Giờ chơi rồi! Con chạm vào những chú bướm nhé!'],pr:['So many butterflies! You touched eight.','Nhiều bướm quá! Con chạm được tám chú.']},
 6:{k:'peek',n:'Ai trốn trong bụi cây?',bg:'rung-gia-tron',props:[['a1','do/khi',14,7,8.4,{hide:1,z:1}],['a2','do/chim',38,7,8,{hide:1,z:1}],['a3','do/ran',62,7,11,{hide:1,z:1}],['a4','do/khi',86,7,8.4,{hide:1,z:1}],...X4.map((x,i)=>['b'+(i+1),'do/bui',x,5,18,{z:3}])],
    hides:[['b1','a1','ooh',10.5],['b2','a2','tweet',10.5],['b3','a3','hiss',9],['b4','a4','ooh',10.5]],
    cmd:['Who is hiding? Tap the bushes!','Ai đang trốn thế? Con chạm vào các bụi cây nhé!'],pr:['Peekaboo! You found everyone!','Ú oà! Con tìm ra hết các bạn rồi!']},
 7:{k:'music',n:'Đàn biển chữ',bg:'rung-tron-0',props:['s','a','t','p','d','c'].map((c,i)=>['v'+(i+1),'bien:'+c,X6[i],4,11,{}]),keys:K(6).map(i=>'v'+(i+1)),notes:[262,330,392,523,659,784],goal:8,
    cmd:['Play time! Tap the letter signs, and make music!','Giờ chơi rồi! Con chạm vào các tấm biển chữ để chơi nhạc nhé!'],pr:['Every sign sings its own note!','Mỗi tấm biển hát một nốt riêng!']},
 8:{k:'pop',n:'Cá nhảy trên sóng',bg:'bai-bien',art:['do/ca'],w:10,dir:'across',b0:44,b1:62,ms:7000,goal:8,sfx:'splash',
    cmd:['Play time! Tap the jumping fish!','Giờ chơi rồi! Con chạm vào những con cá đang nhảy nhé!'],pr:['Splash! You found eight fish.','Tõm! Con tìm được tám con cá.']},
 9:{k:'peek',n:'Ú oà với các em Pip',bg:'vinh-tron',props:[['a1','do/pip-nup',20,7,11,{hide:1,z:1}],['a2','do/pip-nup',50,7,11,{hide:1,z:1}],['a3','do/pip-nup',80,7,11,{hide:1,z:1}],...[20,50,80].map((x,i)=>['d'+(i+1),'do/da-to',x,3,18,{z:3}])],
    hides:[['d1','a1','pip',11],['d2','a2','pip',11],['d3','a3','pip',11]],
    cmd:['The little ones are hiding. Tap the rocks!','Các em Pip đang trốn. Con chạm vào các tảng đá nhé!'],pr:['Peekaboo! You found Pip’s little ones!','Ú oà! Con tìm ra các em của Pip rồi!']},
 10:{k:'fire',n:'Bắn pháo hoa trên biển',bg:'vinh-chieu-tron',cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]],props:[['pip','do/pip-vui',62,4,12,{z:3}],['me','do/me-pip-vui',82,4,30,{z:2}]],goal:8,
    cmd:['Play time! Tap the sky, and make fireworks!','Giờ chơi rồi! Con chạm lên trời để bắn pháo hoa nhé!'],pr:['Boom! What a party for Pip!','Bùm! Bữa tiệc của Pip vui quá!']},
}; })();
