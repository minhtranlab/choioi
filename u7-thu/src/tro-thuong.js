/* Unit 7 · trò thưởng sau mỗi màn (chơi tự do, không có đúng sai, tự kết thúc sau vài lần chạm; tắt bằng ?thuong=0).
   Bốn kiểu của máy (u7-may.js, U7RW): pop đồ vật bay qua, bé chạm · music chạm phím nào phím đó kêu · peek chạm chỗ nấp, có bạn ló ra · fire chạm lên trời, pháo hoa nổ.
   Sau trang sách vào sách là trò thưởng; câu rủ đi tiếp (bye) của màn được nói ở cuối trò thưởng. */
(()=>{ const K=n=>[...Array(n).keys()], X6=[14,28.4,42.8,57.2,71.6,86], X4=[14,38,62,86];
U7.RW={
 0:{k:'pop',n:'Bắt thư lá bay trong gió',bg:'vinh-phang',art:['do/thu-la'],w:10,x0:20,x1:80,goal:5,
    cmd:['Play time! Catch the leaf letters in the wind!','Giờ chơi rồi! Con bắt những lá thư đang bay trong gió nhé!'],pr:['Whoosh! You caught five leaf letters!','Vù! Con bắt được năm lá thư!']},
 1:{k:'pop',n:'Bắt trái tim gửi em gái của Pip',bg:'cat-tron',props:[['em','do/pip-em',50,4,13,{z:3}]],art:['do/tim'],w:9,from:[50,16],x0:14,x1:86,goal:6,
    cmd:['Play time! Send hearts to Pip’s little sister!','Giờ chơi rồi! Con gửi những trái tim cho em gái của Pip nhé!'],pr:['So many hearts! She feels happy now.','Nhiều trái tim quá! Giờ em ấy vui rồi.']},
 2:{k:'music',n:'Đàn vỏ sò trên boong thuyền',bg:'san-thuyen-tron',props:K(6).map(i=>['s'+(i+1),'do/vo-so',X6[i],5,10,{}]),keys:K(6).map(i=>'s'+(i+1)),notes:[523,587,659,784,880,1047],goal:8,
    cmd:['Play time! Tap the shells, and make music!','Giờ chơi rồi! Con chạm vào các vỏ sò để chơi nhạc nhé!'],pr:['Ting, ting! What a happy river song!','Tinh, tinh! Bài nhạc trên sông vui quá!']},
 3:{k:'pop',n:'Bắt trái cây cho bữa trưa',bg:'toa-tau-tron',props:[['gio','do/gio',50,4,16,{z:3}]],art:['do/chuoi','do/tao','do/cam'],w:8,from:[50,18],x0:14,x1:86,goal:7,sfx:'crunch',
    cmd:['Play time! Catch seven fruits for lunch!','Giờ chơi rồi! Con bắt bảy quả cho bữa trưa nhé!'],pr:['Yum! You caught seven!','Ngon quá! Con bắt được bảy quả!']},
 4:{k:'peek',n:'Ai trốn sau bụi cây?',bg:'co-tron',props:[['a1','do/vit-me',14,7,8,{hide:1,z:1}],['a2','do/ech',38,7,8,{hide:1,z:1}],['a3','do/tho',62,7,7.4,{hide:1,z:1}],['a4','do/meo',86,7,7.4,{hide:1,z:1}],...X4.map((x,i)=>['b'+(i+1),'do/bui',x,5,18,{z:3}])],
    hides:[['b1','a1','quack',11],['b2','a2','ribbit',11],['b3','a3','hop',11],['b4','a4','meow',11]],
    cmd:['Play time! Who is hiding? Tap the bushes!','Giờ chơi rồi! Ai đang trốn thế? Con chạm vào các bụi cây nhé!'],pr:['Peekaboo! You found everyone!','Ú oà! Con tìm ra hết các bạn rồi!']},
 5:{k:'music',n:'Đàn hoa hướng dương',bg:'co-tron',props:K(6).map(i=>['c'+(i+1),'do/chau-cay',X6[i],5,9,{}]),keys:K(6).map(i=>'c'+(i+1)),notes:[523,659,784,880,1047,1319],goal:8,
    cmd:['Play time! Tap the sunflowers, and make music!','Giờ chơi rồi! Con chạm vào các bông hướng dương để chơi nhạc nhé!'],pr:['La, la! The flowers sing for you!','La, la! Những bông hoa hát cho con nghe!']},
 6:{k:'pop',n:'Chạm xe chạy qua phố',bg:'pho-tron',art:['do/o-to','do/xe-may','do/xe-dap'],w:15,dir:'across',b0:5,b1:16,ms:6000,goal:6,sfx:'beep',
    cmd:['Play time! Tap the cars and bikes as they go by!','Giờ chơi rồi! Con chạm vào ô tô và xe đang chạy qua nhé!'],pr:['Beep, beep! You tapped six!','Bíp, bíp! Con chạm được sáu chiếc!']},
 7:{k:'music',n:'Đàn đèn lồng trên sân khấu',bg:'san-khau-tron',props:[['day','do/day-dai',50,40,94,{on:'*'}],...K(6).map(i=>['d'+(i+1),'do/'+['den-long','den-long-vang','den-long-hong'][i%3],X6[i],20,9.4,{on:'day'}])],keys:K(6).map(i=>'d'+(i+1)),notes:[523,587,659,784,880,1047],goal:8,
    cmd:['Play time! Tap the lanterns, and light up the stage!','Giờ chơi rồi! Con chạm vào đèn lồng để thắp sáng sân khấu nhé!'],pr:['The stage is bright and ready!','Sân khấu sáng rực và sẵn sàng rồi!']},
 8:{k:'fire',n:'Pháo hoa mừng cuốn sách',bg:'nha-hat-toi',cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]],props:[['pip','do/pip-vui',60,4,12,{z:3}],['me','do/me-pip-vui',84,4,28,{z:2}]],goal:8,
    cmd:['Fireworks for your book! Tap the sky!','Pháo hoa mừng cuốn sách của con! Con chạm lên bầu trời nhé!'],pr:['Boom! What a night!','Bùm! Một đêm thật tuyệt!']},
}; })();
