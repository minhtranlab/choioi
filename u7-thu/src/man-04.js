/* MÀN 4 · Ga Nông Trại (Farm Station) · quay lại Unit 4: Animals and Where They Live
   📖 My Book trang 4: "It lives in the ___." · ⭐ thử thách (tuỳ chọn): lông mao, lông vũ, vảy (ANIM.06)
   🔁 tên, tiếng kêu, "It has / It can" (ANIM.02, ANIM.04) · đếm ra 9 (NUM.10) · hai nhóm bằng nhau (GRP.02) · 📊 1 trạm của Unit 4 theo dữ liệu */
(()=>{ const {A,KIDS,PL,pip,SK,bookDoc,bookPic,bookSay,stick}=U7.H, F='nong-trai', T='co-tron', RX=[26,36.2,46.4,56.6,66.8];
 const FR=[A('bo','bo',14,5,{w:19}),A('ngua','ngua',38,5,{w:19}),A('vit','vit-me',62,5,{w:12}),A('ech','ech',84,5,{w:11})], TOA=['toa','do/toa-xanh',80,5,34,{z:1}];
U7.L[4]=U7.withTram({key:'ga-nong-trai',en:'Farm Station',vi:'Ga Nông Trại',bg0:'nong-trai',
 clue:['sach:4','Page four: an animal and its home!','Trang bốn: một con vật và nhà của nó!'],
 bye:[['C','Next: the garden at the playground.','Tiếp theo: khu vườn ở sân chơi.']],
 pages:[
 {t:'doc',n:'Cô bò đứng chắn trước đầu tàu',bg:F,cast:[PL(31,34,{on:'tau'})],props:[A('tau','dau-tau',22,5,{w:34}),A('bo','bo',66,5,{w:22,flip:1})],pre:[['sfx','toot'],['sfx','moo']],
  say:[['C','A cow stands in front of the train, so the train stops at the farm.','Một cô bò đứng chắn trước đầu tàu, nên tàu dừng lại ở nông trại.'],['P','It is our friend, the cow!','Cô bò bạn của tụi mình kìa!']]},
 {t:'doc',n:'Các bạn thú ra chào',bg:F,cast:[['Na',10,4,{w:15}]],props:[A('bo','bo',32,5,{w:19}),A('ngua','ngua',56,5,{w:19}),A('vit','vit-me',76,5,{w:11}),A('ech','ech',90,5,{w:10})],pre:[['sfx','neigh'],['sfx','quack']],
  say:[['C','The horse, the duck and the frog come to say hello.','Chú ngựa, cô vịt và chú ếch cũng ra chào.'],['Na','We have a leaf letter for each of you!','Tụi mình có thư lá cho từng bạn đây!']]},
 {t:'lam',n:'Ôn: tiếng kêu, It has, It can',bg:T,cast:[],props:FR,
  do:{k:'pick',opts:['bo','ngua','vit','ech'],sk:SK('W.ANIM.04'),sks:[SK('W.ANIM.01'),SK('W.ANIM.05'),SK('E.LS.02')],lab:[['That is the cow.','Đó là cô bò.'],['That is the horse.','Đó là chú ngựa.'],['That is the duck.','Đó là cô vịt.'],['That is the frog.','Đó là chú ếch.']],rounds:[
   {ok:'vit',c:'sound:duck',sk:SK('W.ANIM.02'),replay:1,pre:[['sfx','quack']],ask:['Listen! Who says quack?','Con nghe nhé! Ai kêu “quack”?'],pr:['You found the duck!','Con tìm ra cô vịt rồi!']},
   {ok:'ngua',c:'has:horse',ask:['It has four legs and a long tail, and it can run fast. Who is it?','Nó có bốn chân và cái đuôi dài, và nó chạy rất nhanh. Đó là ai?'],pr:['You found the horse: it can run fast!','Con tìm ra chú ngựa rồi: nó chạy rất nhanh!']},
   {ok:'ech',c:'can:frog',ask:['It has no tail, and it can hop. Who is it?','Nó không có đuôi, và nó biết nhảy. Đó là ai?'],pr:['You found the frog: it can hop!','Con tìm ra chú ếch rồi: nó biết nhảy!']}]}},
 {t:'xem',n:'Các bạn thú leo lên toa cuối',bg:F,de:'các bạn thú ngồi trong toa tàu',cast:[],props:[TOA,A('bo','bo',14,5,{w:17,z:3}),A('ngua','ngua',34,5,{w:17,z:3}),A('vit','vit-me',52,5,{w:10,z:3})],
  anim:[['say','C','The friends want to see the show, too.','Các bạn thú cũng muốn đi xem diễn.'],['par',[['mv','vit',70,14,700,{arc:10}],['sfx','quack']]],['par',[['mv','ngua',80,14,800,{arc:8}],['sfx','neigh']]],['par',[['mv','bo',90,14,900,{arc:6}],['sfx','moo']]],['sfx','thump'],
   ['say','P','All aboard, the last wagon!','Mời lên toa cuối!']]},
 {t:'lam',n:'Ôn: đếm ra 9 củ cà rốt',bg:T,de:'chú ngựa đứng sau máng ăn',cast:[],props:[A('ngua','ngua',86,18,{w:19,z:1}),['mang','do/mang',86,3,24,{z:2,on:'*'}],['chuong','do/chuong',9,4,11,{z:3}],...[...Array(10).keys()].map(i=>['c'+(i+1),'do/ca-rot',RX[i%5],i<5?4.4:19,7.4,{z:4,on:'*'}])],
  do:{k:'give',items:[...Array(10).keys()].map(i=>'c'+(i+1)),zone:'mang',bell:'chuong',n:9,per:5,spread:4,lift:6,rowUp:3.6,sk:SK('M.NUM.10'),c:'give:9',cmd:['The horse is hungry before the trip. Give the horse nine carrots, then ring the bell!','Chú ngựa đói bụng trước chuyến đi. Con cho chú ngựa chín củ cà rốt, xong thì rung chuông nhé!'],
   few:['Not nine yet! Count, and give some more.','Chưa đủ chín đâu! Con đếm rồi cho thêm nhé.'],many:['Nine is enough! Now ring the bell.','Chín củ là đủ rồi! Giờ con rung chuông nhé.'],then:[['sfx','crunch'],['cls','ngua','u7hop',700]],pr:['You gave the horse nine carrots!','Con cho chú ngựa đúng chín củ cà rốt!']}},
 {t:'doc',n:'Tàu sắp chạy tiếp',bg:F,cast:[...KIDS,PL(48)],props:[pip(62,'pip-vui')],pre:[['sfx','toot']],
  say:[['C','Toot, toot: the train is ready to go again.','Tu tu: tàu sắp chạy tiếp rồi.'],['Ben','Hold on tight, friends!','Các bạn bám chắc nhé!']]},
 {tram:{u:4,bg:T}},
 bookDoc(4,F,[...KIDS,PL(48)],[pip(62,'pip')],[['C','Now, page four of My Book: a page about animals and their homes.','Giờ làm trang bốn của “My Book”: trang nói về con vật và nơi chúng sống.'],['Lam','Where does your animal live?','Con vật của bạn sống ở đâu?']]),
 bookPic(4,T,['do/bo','do/ech','do/ca','do/khi','do/vit-me','do/cho']),
 bookSay(4,T,'Lam',[['do/bo','The cow lives on the farm.','Cô bò sống ở nông trại.',['cow','farm']],['do/ech','The frog lives in the pond.','Chú ếch sống ở ao.',['frog','pond']],['do/ca','The fish lives in the ocean.','Chú cá sống ở biển.',['fish','ocean']]],['Which animal is on your page? Choose one!','Trang của con có con vật nào? Con chọn một câu nhé!'],['Page four tells where an animal lives!','Trang bốn đã kể con vật sống ở đâu rồi!']),
 {t:'xem',n:'Cảnh hài: cô bò ăn mất tấm vé',funny:1,bg:F,cast:[['Na',12,4,{w:15,pose:'cam-do'}]],props:[['ve','do/ve',12,15,8,{z:4,on:'na'}],A('bo','bo',44,5,{w:22})],
  anim:[['say','Na','Tickets, please: one ticket for the cow!','Xin mời soát vé: một tấm vé cho cô bò!'],['walk','na',26,4,600],['mv','ve',30,15,10],['mv','ve',38,16,400],['par',[['hide','ve'],['sfx','crunch'],['cls','bo','u7hop',600]]],['face','na','surprised'],['sfx','moo'],
   ['say','P','Yum! Ticket!','Ngon! Vé!'],['say','C','The cow eats her ticket.','Cô bò ăn luôn tấm vé.'],['face','na','happy'],['sfx','giggle']]},
 {t:'lam',n:'Thử thách: lông mao, lông vũ, vảy',opt:'L2.W.ANIM.06',bg:T,cast:[],props:[A('meo','meo',20,5,{w:15}),A('vit','vit-me',50,5,{w:14}),A('ca','ca',80,5,{w:15})],
  do:{k:'pick',opts:['meo','vit','ca'],sk:SK('W.ANIM.06'),lab:[['A cat has fur.','Con mèo có lông mao.'],['A duck has feathers.','Con vịt có lông vũ.'],['A fish has scales.','Con cá có vảy.']],rounds:[
   {ok:'vit',c:'cover:feathers',ask:['Feathers are soft and light. Which animal has feathers?','Lông vũ thì mềm và nhẹ. Con vật nào có lông vũ?'],pr:['You know it: a duck has feathers!','Con biết rồi: con vịt có lông vũ!']},
   {ok:'ca',c:'cover:scales',ask:['Scales are small and shiny. Which animal has scales?','Vảy thì nhỏ và lấp lánh. Con vật nào có vảy?'],pr:['You know it: a fish has scales!','Con biết rồi: con cá có vảy!']},
   {ok:'meo',c:'cover:fur',ask:['And which animal has fur?','Còn con vật nào có lông mao?'],pr:['You know it: a cat has fur!','Con biết rồi: con mèo có lông mao!']}]}},
 {t:'lam',n:'Ôn: hai nhóm bằng nhau (vịt con đi với Lam và Na)',bg:T,cast:[['Lam',11,21,{w:12}],['Na',89,21,{w:12,dir:'trai'}]],props:[['pa','do/tham-la',11,3,21,{z:2}],['pb','do/tham-la',89,3,21,{z:2}],...[39.8,50,60.2].flatMap((x,i)=>[A('v'+(i+1),'vit-con',x,4.4,{w:6.4,z:4,on:'*'}),A('v'+(i+4),'vit-con',x,19,{w:6.4,z:4,on:'*'})])],
  do:{k:'share',items:[1,2,3,4,5,6].map(i=>'v'+i),plates:['pa','pb'],names:[['Lam','Lam'],['Na','Na']],numUp:42,lift:2.5,spread:5.4,sk:SK('M.GRP.02'),c:'equal:2x3',cmd:['Six ducklings ride with Lam and Na. Make two equal groups!','Sáu chú vịt con đi cùng Lam và Na. Con chia thành hai nhóm bằng nhau nhé!'],pr:['Two equal groups: three and three!','Hai nhóm bằng nhau: ba và ba!']}},
 {t:'doc',n:'Cả nông trại lên tàu',bg:F,cast:[...KIDS,PL(48)],props:[pip(62,'pip-vui')],
  say:[['C','Now the whole farm is on the train.','Giờ thì cả nông trại đã ở trên tàu.'],['Na','Next stop: our playground!','Ga tiếp theo: sân chơi của tụi mình!']]},
 stick(4,T,[]),
]}); })();
