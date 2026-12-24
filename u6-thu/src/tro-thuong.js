/* TRÒ THƯỞNG sau mỗi màn · chơi tự do, không có đúng sai, tự kết thúc sau vài lần chạm. Mỗi màn một trò, dùng chính đồ vật của màn đó.
   Bốn kiểu chơi (máy ở u6-may.js, U6RW): pop đồ vật bay qua, bé chạm · music chạm phím nào phím đó kêu · peek chạm chỗ nấp, có bạn ló ra · fire chạm lên trời, có thứ sáng lên.
   Sau tấm vé là trò thưởng; câu rủ đi tiếp (bye) của màn được nói ở cuối trò thưởng. Tắt: ?thuong=0 */
(()=>{ const K=n=>[...Array(n).keys()], X6=[14,28.4,42.8,57.2,71.6,86], X4=[14,38,62,86];
U6.RW={
 0:{k:'pop',n:'Chọc bong bóng xà phòng',bg:'san-choi-tron',cast:[['Lam',7,4,{w:14}],['Na',93,4,{w:14,dir:'trai'}]],art:['do/bong-bong'],w:11,x0:22,x1:78,goal:5,
    cmd:['Play time! Pop the bubbles!','Giờ chơi rồi! Con chạm vào bong bóng cho vỡ nhé!'],pr:['Pop, pop, pop! You popped five bubbles!','Bụp, bụp, bụp! Con làm vỡ năm cái bong bóng!']},
 1:{k:'pop',n:'Chạm xe cho xe bấm còi',bg:'pho-tron',art:['do/o-to','do/xe-may','do/xe-dap','do/taxi'],w:15,dir:'across',b0:5,b1:13,ms:7000,goal:6,sfx:'beep',
    cmd:['Play time! Tap the cars and bikes: beep, beep!','Giờ chơi rồi! Con chạm vào xe cho xe bấm còi nhé: bíp, bíp!'],pr:['Beep, beep! You tapped six.','Bíp, bíp! Con chạm được sáu chiếc.']},
 2:{k:'music',n:'Đàn chuông xe buýt',bg:'xe-buyt-trong',props:K(6).map(i=>['l'+(i+1),'do/chuong',X6[i],6,10,{}]),keys:K(6).map(i=>'l'+(i+1)),notes:[523,587,659,784,880,1047],goal:8,
    cmd:['Play time! Ring the bus bells, and make music!','Giờ chơi rồi! Con rung những cái chuông xe buýt để chơi nhạc nhé!'],pr:['Ding, ding! What a happy song!','Kính coong! Bài nhạc vui quá!']},
 3:{k:'pop',n:'Bắt những tấm vé đang bay',bg:'san-ga-tron',art:['do/ve'],w:13,goal:6,sfx:'click',
    cmd:['Play time! The wind takes the tickets: catch them!','Giờ chơi rồi! Gió thổi bay vé: con bắt lấy nhé!'],pr:['Click! You caught six tickets.','Tách! Con bắt được sáu tấm vé.']},
 4:{k:'music',n:'Đoàn tàu biết hát',bg:'duong-ray',props:[['d0','do/dau-nho',90,10.5,12,{on:'nen'}],...K(6).map(i=>['w'+(i+1),'do/toa-nho-'+['do','xanh','vang'][i%3],10+i*12.6,10.5,11,{on:'nen'}])],keys:K(6).map(i=>'w'+(i+1)),notes:[392,440,523,587,659,784],goal:8,
    cmd:['Play time! Tap the wagons, and the train will sing!','Giờ chơi rồi! Con chạm vào các toa cho đoàn tàu hát nhé!'],pr:['Toot, toot! What a happy song!','Tu tu! Bài nhạc vui quá!']},
 5:{k:'pop',n:'Cá nhảy trên sông',bg:'song',art:['do/ca'],w:10,dir:'across',b0:10,b1:34,ms:7000,goal:8,sfx:'splash',
    cmd:['Play time! Tap the jumping fish!','Giờ chơi rồi! Con chạm vào những con cá đang nhảy nhé!'],pr:['Splash! You found eight fish.','Tõm! Con tìm được tám con cá.']},
 6:{k:'pop',n:'Vẫy máy bay và trực thăng',bg:'song-chieu',art:['do/may-bay','do/truc-thang'],w:17,dir:'across',b0:50,b1:78,ms:7500,goal:6,sfx:'whoosh',
    cmd:['Play time! Tap the planes and the helicopters in the sky!','Giờ chơi rồi! Con chạm vào máy bay và trực thăng trên trời nhé!'],pr:['Whoosh! You waved to six of them.','Vù! Con vẫy được sáu chiếc.']},
 7:{k:'music',n:'Đàn lon sữa và thùng hàng',bg:'ben-cang-tron',props:K(6).map(i=>['l'+(i+1),'do/'+(i%2?'hop':'lon'),X6[i],5,i%2?10:9,{}]),keys:K(6).map(i=>'l'+(i+1)),notes:[262,330,392,523,659,784],goal:8,
    cmd:['Play time! Tap the cans and the boxes, and make music!','Giờ chơi rồi! Con gõ vào lon và hộp để chơi nhạc nhé!'],pr:['Ting, tong! What a happy song!','Tinh, tong! Bài nhạc vui quá!']},
 8:{k:'music',n:'Đàn biển chữ bên đường',bg:'duong-bien-tron',props:['t','c','p','m','k','n'].map((c,i)=>['v'+(i+1),'bien:'+c,X6[i],4,11,{}]),keys:K(6).map(i=>'v'+(i+1)),notes:[262,330,392,523,659,784],goal:8,
    cmd:['Play time! Tap the letter signs, and make music!','Giờ chơi rồi! Con chạm vào các tấm biển chữ để chơi nhạc nhé!'],pr:['Every sign sings its own note!','Mỗi tấm biển hát một nốt riêng!']},
 9:{k:'peek',n:'Ú oà với các em Pip',bg:'vinh-chieu-tron',props:[['a1','do/pip-nup',20,7,11,{hide:1,z:1}],['a2','do/pip-nup',50,7,11,{hide:1,z:1}],['a3','do/pip-nup',80,7,11,{hide:1,z:1}],...[20,50,80].map((x,i)=>['d'+(i+1),'do/da-to',x,3,18,{z:3}])],
    hides:[['d1','a1','pip',11],['d2','a2','pip',11],['d3','a3','pip',11]],
    cmd:['The little ones are hiding. Tap the rocks!','Các em Pip đang trốn. Con chạm vào các tảng đá nhé!'],pr:['Peekaboo! You found Pip’s little ones!','Ú oà! Con tìm ra các em của Pip rồi!']},
 10:{k:'fire',n:'Thả đom đóm lên trời',bg:'vinh-dem-tron',cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]],props:[['pip','do/pip-vui',62,4,12,{z:3}],['me','do/me-pip-vui',82,4,30,{z:2}]],art:'do/dom-dom',sfx:'twinkle',goal:8,
    cmd:['Play time! Tap the sky, and the fireflies will light up!','Giờ chơi rồi! Con chạm lên trời cho đom đóm sáng lên nhé!'],pr:['So many lights! What a Firefly Night!','Bao nhiêu là ánh sáng! Đêm Đom Đóm đẹp quá!']},
}; })();
