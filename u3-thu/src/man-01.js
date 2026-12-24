/* MÀN 1 · Sạp trái cây của cô Ba (The Fruit Stall)
   ⭐ mặt số 6, 7 · ➕ chữ s: âm đầu và nét viết · 🔁 "What is this?" · tên trái cây · đếm 6–7 (U2) · âm đầu của từ (U2) · nét cong (U2) */
/* Bố cục: sạp nằm ở dải giữa của nền (mái che sọc đỏ, kệ quả phía sau); các bạn, Pip và cô Ba đứng trên vỉa hè phía trước. Trang đếm và trang
   tìm quả dùng nền mặt sạp nhìn gần (sap-ban): quả nằm trên mặt gỗ, cách nhau hơn 10,2%, không ai đứng chen; thẻ chọn ở trang này nằm dưới, trên mặt gỗ. */
(()=>{ const TEAM=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]], PIP=(art,x=53,w=17,o={})=>['Pip',x,4,{w,art:'do/'+art,...o}], BA=(art='co-ba',x=88)=>['CoBa',x,4,{w:17,art:'do/'+art}], PO=['Polly',70.5,4,{w:8}];
 const AX=[17,28.4,39.8,51.2,62.6,74], OX=[11.6,22.8,34,45.2,56.4,67.6,78.8];
 const LABN={6:['That is the number six.','Đó là số sáu.'],5:['That is the number five.','Đó là số năm.'],7:['That is the number seven.','Đó là số bảy.']};
U3.L[1]={key:'sap-trai-cay',en:'The Fruit Stall',vi:'Sạp trái cây của cô Ba',bg0:'sap-trai-cay',
 clue:['do/nho','Card two: Pip likes grapes!','Thẻ số hai: Pip thích nho!'],
 bye:[['C','Quick! Follow the orange into the market!','Nhanh lên! Mình đuổi theo quả cam vào chợ nào!']],
 pages:[
 {t:'doc',n:'Tới sạp trái cây của cô Ba',bg:'sap-trai-cay',go:1,cast:[...TEAM,PIP('pip-o'),PO,BA('co-ba-vay')],
  say:[['C','Here is Miss Ba’s fruit stall.','Đây là sạp trái cây của cô Ba.'],['CoBa','Good morning, little friends!','Chào các con!']]},
 {t:'lam',n:'Mới: đếm 6 quả táo, gặp số 6',bg:'sap-ban',cast:[],props:[...AX.map((x,i)=>['a'+(i+1),'do/tao',x,9,8.4,{on:'nen'}]),['b6','bang:6',90,8,12,{hide:1,on:'nen'}]],
  do:{k:'count',ids:AX.map((x,i)=>'a'+(i+1)),sk:'L2.M.NUM.06',c:'count:6',cmd:['How many apples? Tap each one, and count!','Có mấy quả táo? Con chạm vào từng quả và đếm nhé!'],done:[['show','b6'],['sfx','ding']],
   pr:['You touched each one, and counted six apples!','Con chạm từng quả và đếm được sáu quả táo!'],end:[['CoBa','Six apples: this is the number *six*.','Sáu quả táo: đây là số *sáu*.']]}},
 {t:'lam',n:'Mới: đếm 7 quả cam, gặp số 7',props:[...OX.map((x,i)=>['o'+(i+1),'do/cam',x,9,8.2,{on:'nen'}]),['b7','bang:7',92,8,12,{hide:1,on:'nen'}]],
  do:{k:'count',ids:OX.map((x,i)=>'o'+(i+1)),sk:'L2.M.NUM.06',c:'count:7',cmd:['How many oranges? Tap each one, and count!','Có mấy quả cam? Con chạm vào từng quả và đếm nhé!'],done:[['show','b7'],['sfx','ding']],
   pr:['You touched each one, and counted seven oranges!','Con chạm từng quả và đếm được bảy quả cam!'],end:[['CoBa','Seven oranges: this is the number *seven*.','Bảy quả cam: đây là số *bảy*.']]}},
 {t:'lam',n:'Mới: tìm số 6, số 7',props:[['b6','bang:6',30,8,13,{on:'nen'}],['a1','do/tao',17,9,8.4,{on:'nen'}],['b7','bang:7',70,8,13,{on:'nen'}],['o1','do/cam',83,9,8.2,{on:'nen'}]],
  do:{k:'pick',cards:[['num:6'],['num:5'],['num:7']],rowAt:'top',ok:0,sk:'L2.M.NUM.07',lab:[LABN[6],LABN[5],LABN[7]],rounds:[
   {ok:0,c:'numeral:6',ask:['Six apples for Pip. Find the number six!','Sáu quả táo cho Pip. Con tìm số sáu nhé!'],pr:['You found the number six!','Con tìm ra số sáu rồi!']},
   {ok:2,c:'numeral:7',ask:['Now find the number seven!','Giờ con tìm số bảy nhé!'],pr:['You found the number seven!','Con tìm ra số bảy rồi!']}]}},
 {t:'doc',n:'Pip thấy một quả lạ',bg:'sap-trai-cay',cast:[...TEAM,PIP('pip-o'),PO,BA()],props:[['tl','do/thanh-long',62,8.6,6.6,{z:4,on:'pip'}]],
  say:[['C','Pip finds a pink fruit with green tips.','Pip thấy một quả màu hồng có tai xanh.'],['Lam','I don’t know this one!','Mình không biết quả này!']]},
 {t:'lam',n:'Ôn: bé hỏi cô Ba "What is this?"',say:[['Na','What is this?','“What is this?”']],
  do:{k:'mic',who:'Na',model:['What is this?','“What is this?”'],kws:['what','this'],x:50,b:66,sk:'L2.E.LS.05',end:[['CoBa','It is a dragon fruit!','Đó là quả thanh long, “dragon fruit”!']]}},
 {t:'lam',n:'Ôn: tìm quả cô Ba gọi tên',bg:'sap-ban',cast:[],props:[['tao','do/tao',14,9,8.4,{on:'nen'}],['chuoi','do/chuoi',32,9,11,{on:'nen'}],['cam','do/cam',50,9,8.2,{on:'nen'}],['nho','do/nho',68,9,8.2,{on:'nen'}],['tl','do/thanh-long',86,9,8.4,{on:'nen'}]],
  do:{k:'pick',opts:['tao','chuoi','cam','nho','tl'],sk:'L2.W.FOOD.01',lab:[['That is an apple.','Đó là quả táo.'],['That is a banana.','Đó là quả chuối.'],['That is an orange.','Đó là quả cam.'],['Those are grapes.','Đó là chùm nho.'],['That is a dragon fruit.','Đó là quả thanh long.']],rounds:[
   {ok:'nho',c:'grapes',ask:['Miss Ba calls: grapes! Tap the grapes.','Cô Ba gọi: nho! Con chạm vào chùm nho nhé.'],pr:['You found the grapes!','Con tìm ra chùm nho rồi!']},
   {ok:'tao',c:'apple',ask:['Now tap the apple!','Giờ con chạm vào quả táo nhé!'],pr:['You found the apple!','Con tìm ra quả táo rồi!']}]}},
 {t:'lam',n:'Ôn: âm đầu (sun, six)',props:[['mt','do/the-mat-troi',50,8,17,{on:'nen'}]],
  do:{k:'pick',cards:[['num:6'],['do/tao']],rowAt:'top',ok:0,sk:'L2.E.PH.06',c:'first:s',ask:['Which one starts like sun: six, or apple?','Từ nào bắt đầu giống “sun”: “six”, hay “apple”?'],
   lab:[null,['Apple starts like ant.','“Apple” bắt đầu giống “ant”.']],pr:['You heard it: sun and six start the same!','Con nghe ra rồi: “sun” và “six” bắt đầu giống nhau!']}},
 {t:'xem',n:'Mới phụ: cô Ba viết chữ s lên bảng',bg:'sap-trai-cay',cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],BA('co-ba-dua',40),['Polly',93,4,{w:8,dir:'trai'}]],props:[['bd','do/bang-den',70,4,30],['s','chu:s',70,16,13,{hide:1,z:4,on:'bd',cls:'u3phan'}]],
  anim:[['say','CoBa','I write my signs with chalk.','Cô viết bảng giá bằng phấn.'],['sfx','tick'],['show','s'],['wait',400],['say','C','Sun, six, seven: they all start with this letter, *s*.','“Sun”, “six”, “seven”: các từ này đều bắt đầu bằng chữ này, chữ “s”.'],['cls','s','u3hop',900]]},
 {t:'lam',n:'Mới phụ: từ nào bắt đầu bằng chữ s',props:[['bd','do/bang-den',70,4,30],['s','chu:s',70,16,13,{z:4,on:'bd',cls:'u3phan'}]],
  do:[{k:'pick',cards:[['do/tao'],['num:7']],rowAt:'top',ok:1,sk:'L2.E.PH.07',c:'s',ask:['Which one starts with this letter: apple, or seven?','Từ nào bắt đầu bằng chữ này: “apple”, hay “seven”?'],lab:[['Apple starts like ant.','“Apple” bắt đầu giống “ant”.'],null],pr:['You found it: seven starts with s!','Con tìm ra rồi: “seven” bắt đầu bằng chữ “s”!']},
   {k:'pick',cards:[['do/mat-troi'],['do/chuoi']],rowAt:'top',ok:0,sk:'L2.E.PH.07',c:'s',ask:['And now: sun, or banana?','Còn bây giờ: “sun”, hay “banana”?'],lab:[null,['Banana starts like ball.','“Banana” bắt đầu giống “ball”.']],pr:['You found it: sun starts with s!','Con tìm ra rồi: “sun” bắt đầu bằng chữ “s”!']}]},
 {t:'lam',n:'Ôn: nét cong (quả cam lăn trên sạp)',bg:'sap-ban',cast:[],props:[['cam','do/cam',10,18,8.2,{z:4,on:'*'}]],
  do:{k:'trace',path:[[10,76],[24,84],[38,76],[52,68],[66,76],[80,84],[91,78]],mover:'cam',dy:-6,col:'#FF9F1C',sk:'L2.E.WR.03',c:'curve',cmd:['One orange rolls along the stall. Move your finger along the curvy line!','Một quả cam lăn trên mặt sạp. Con di ngón tay theo đường cong nhé!'],
   pr:['You drew a curvy line, all the way!','Con vẽ được đường cong tới tận cuối rồi!']}},
 {t:'lam',n:'Mới phụ: viết chữ s',bg:'via-he-tron',cast:[['Polly',93,4,{w:8,dir:'trai'}]],props:[['bd','do/bang-den',48,3,64]],
  do:{k:'write',ch:'s',at:[48,54],size:.96,sk:'L2.E.WR.06',c:'write:s',cmd:['Help Miss Ba write the letter s. Start at the green dot!','Con giúp cô Ba viết chữ “s” nhé. Bắt đầu từ chấm xanh!'],pr:['You wrote the letter s!','Con viết được chữ “s” rồi!'],
   end:[['P','S for six! S for seven!','“S” của “six”! “S” của “seven”!']]}},
 {t:'xem',n:'Cảnh hài: quả xoài thứ bảy biết chớp mắt',funny:1,bg:'sap-ban',cast:[['Polly',79,9,{w:8,pose:'dung',dir:'trai',on:'nen'}]],props:[...[0,1,2,3,4,5].map(i=>['x'+(i+1),'do/xoai-xanh',13+i*11,9,9.4,{on:'nen'}])],
  anim:[['say','CoBa','Let me count my green mangoes.','Để cô đếm xoài xanh nào.'],...[1,2,3,4,5,6].flatMap(n=>[['par',[['cls','x'+n,'u3hop',400],['num',n],['sfx','tick']]],['wait',330]]),['par',[['cls','polly','u3hop',500],['num',7],['sfx','tick']]],['wait',500],
   ['say','P','Hello! Hello!','Xin chào! Xin chào!'],['par',[['sfx','giggle'],['fly','polly',79,24,300,4]]],['fly','polly',92,9,400,6],['say','CoBa','Number seven is a parrot!','Số bảy là một bạn vẹt!'],['num',null]]},
 {t:'lam',n:'Khoe: bảng nào có số 7',bg:'sap-trai-cay',cast:[PIP('pip-ha',13),['Ben',91,4,{w:15,dir:'trai'}]],props:[['s5','bang:5',36,5,11.4],['s7','bang:7',52,5,11.4],['s6','bang:6',68,5,11.4],['nho','do/nho',26,5,7.4,{hide:1}]],
  do:{k:'pick',opts:['s5','s7','s6'],ok:'s7',sk:'L2.M.NUM.07',c:'numeral:7',ask:['Seven grapes for Pip. Tap the sign with the number seven!','Bảy quả nho cho Pip. Con chạm vào bảng có số bảy nhé!'],lab:[LABN[5],null,LABN[6]],
   pr:['You found the number seven!','Con tìm ra số bảy rồi!'],then:[['show','nho'],['wait',350],['mv','nho',18,14,420,{arc:6}],['par',[['sfx','munch'],['hide','nho'],['art','pip','do/pip-an'],['cls','pip','u3chew',1200]]],['wait',700],['art','pip','do/pip-yum']],
   end:[['Ben','Pip likes grapes! Card two for the menu.','Pip thích nho! Thẻ số hai của thực đơn đây.']]}},
 {t:'xem',n:'Một quả cam lăn vào chợ',cast:[...TEAM,PIP('pip-yum'),PO,BA()],props:[['cam','do/cam',64,37,5.4,{z:4,on:'nen'}]],
  anim:[['say','C','One orange rolls off the stall…','Một quả cam lăn khỏi sạp…'],['mv','cam',76,5,520,{ease:'ease-in'}],['sfx','thump'],['par',[['mv','cam',112,5,1100,{ease:'linear'}],['rot','cam',540,1100],['face','lam','surprised'],['face','na','surprised'],['art','pip','do/pip-o'],['art','coba','do/co-ba-o']]],
   ['say','Lam','After it, into the market!','Đuổi theo nó vào chợ nào!']]},
 U3.signPage([['Ben',9,4,{w:15}],['Na',23,4,{w:15,dir:'phai'}],PIP('pip',82,17)],{bg:'via-he-tron'}),
]}; })();
