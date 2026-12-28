/* MÀN 5 · Bãi cỏ picnic (The Picnic Meadow)
   ⭐ nếm bằng lưỡi (tongue) · ➕ chia đều · 🔁 elbow/finger · trước/sau · đếm 10 · mặt số 1–5 (số trên đĩa) */
/* 24/12 · bố cục: tấm thảm nằm giữa bãi cỏ, đồ ăn nằm trên thảm; các bạn đứng trên cỏ hai bên, không ai đứng đè lên thảm hay lên nhau.
   Polly đậu trên quai giỏ. Trang cận (lưỡi của Lam, ngón tay của Na) dùng nền trơn. */
(()=>{ const BX=[35.6,45.8,56,66.2,76.4], berry=i=>['d'+(i+1),'do/dau',BX[i%5],i<5?19:6,5.6,{z:4,on:'tham'}], KIDS=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}]];
 const MAT=['tham','do/tham',55,2,42], GIO=['gio','do/gio',55,9,12,{z:3,on:'tham'}], PG=['Polly',55,23.2,{w:7,on:'gio',z:4}], TEAM=[...KIDS,PG];
U2.L[5]={key:'bai-co',en:'The Picnic Meadow',vi:'Bãi cỏ picnic',bg0:'bai-co',
 clue:['do/xoai-can','Clue six: it loves fruit!','Manh mối số sáu: nó thích ăn quả!'],
 bye:[['C','Something smells sweet, up on the hill!','Trên đồi có mùi gì thơm quá!']],
 pages:[
 {t:'doc',n:'Bãi cỏ nắng, giờ ăn trưa',bg:'bai-co',go:1,cast:TEAM,props:[MAT,GIO],
  say:[['C','A sunny meadow: time for a picnic!','Một bãi cỏ đầy nắng: tới giờ ăn trưa rồi!'],['Na','I have strawberries for everyone.','Mình có dâu cho cả đội đây.']]},
 {t:'lam',n:'Bước tiếp: đếm 10 quả dâu',cast:[['Na',9,4,{w:15}],['Polly',95,4,{w:7}]],props:[['tham','do/tham',56,2,62],...[...Array(10).keys()].map(i=>berry(i))],
  do:{k:'count',ids:[...Array(10).keys()].map(i=>'d'+(i+1)),sk:'L2.M.NUM.06',c:'count:10',cmd:['How many strawberries? Tap each one, and count!','Có mấy quả dâu? Con chạm vào từng quả và đếm nhé!'],pr:['You touched each one, and counted ten strawberries!','Con chạm từng quả và đếm được mười quả dâu: “ten”!']}},
 {t:'doc',n:'Mười quả dâu, chia cho hai bạn',cast:[['Lam',9,4,{w:15}],['Na',94,4,{w:14,dir:'trai'}],['Polly',19.5,4,{w:7,dir:'phai'}]],
  say:[['C','Ten strawberries, for Lam and Na.','Mười quả dâu cho Lam và Na.'],['C','Let’s share them fairly: the same for each friend.','Mình chia đều nhé: mỗi bạn được bằng nhau.']]},
 {t:'lam',n:'Mới phụ: chia đều',props:[['tham','do/tham',50,1.5,58],['pa','do/dia',10.5,3,19,{z:2}],['pb','do/dia',89.5,3,19,{z:2}],...[...Array(10).keys()].map(i=>['d'+(i+1),'do/dau',[29.6,39.8,50,60.2,70.4][i%5],i<5?4.4:19,5.6,{z:4,on:'*'}])],
  cast:[['Lam',11,21,{w:12}],['Na',89,21,{w:12,dir:'trai'}],['Polly',50,31,{w:7}]],
  do:{k:'share',items:[...Array(10).keys()].map(i=>'d'+(i+1)),plates:['pa','pb'],names:[['Lam','Lam'],['Na','Na']],numUp:42,lift:4,spread:4.6,sk:'L2.M.GRP.01',cmd:['One for Lam, one for Na. Put the strawberries on the two plates!','Một quả cho Lam, một quả cho Na. Con đặt dâu vào hai cái đĩa nhé!'],
   pr:['You shared them fairly: five for Lam, and five for Na!','Con chia đều rồi, “fair”: Lam năm quả, Na năm quả!']}},
 {t:'xem',n:'Ăn thôi',cast:[['Lam',9,4,{w:15}],['Na',91,4,{w:15,dir:'trai'}],['Polly',50,31,{w:7}]],props:[['tham','do/tham',50,2,50],['pa','do/dia',39,7,17,{z:2,on:'tham'}],['pb','do/dia',61,7,17,{z:2,on:'tham'}],['e1','do/dau',36,10,5,{z:4,on:'*'}],['e2','do/dau',42,10,5,{z:4,on:'*'}],['e3','do/dau',58,10,5,{z:4,on:'*'}],['e4','do/dau',64,10,5,{z:4,on:'*'}]],
  anim:[['par',[['say','C','Yum, yum! The same for each friend.','Măm, măm! Mỗi bạn được bằng nhau.'],['seq',[['sfx','crunch'],['hide','e1'],['hide','e3'],['wait',600],['sfx','crunch'],['hide','e2'],['hide','e4'],['par',[['pose','lam','nhay',900],['pose','na','nhay',900]]]]]]],['cls','polly','u2hop',800]]},
 {t:'lam',n:'Mới: nếm bằng lưỡi (tongue)',bg:'bai-co-tron',cast:[['Lam',46,2,{w:46}],['Polly',96,4,{w:7}]],props:[['luoi','do/luoi',46,39.6,5.4,{z:5,hide:1,on:'lam'}],['dia','do/dia',82,4,16],['dau','do/dau',82,8,6,{z:5,on:'dia'}],['zl','@lam',100,134,38]],
  do:{k:'tap',ids:['zl'],pre:[['show','luoi'],['cls','zl','show'],['tag','t1',80,52,'tongue',0,'lưỡi']],cmd:['Lam tastes a strawberry with his *tongue*. Tap Lam’s tongue!','Lam nếm quả dâu bằng *lưỡi*: “tongue”. Con chạm vào lưỡi của Lam nhé!'],
   then:{zl:[['uncls','zl','show'],['cls','zl','right'],['mv','dau',46,36,450,{arc:6}],['sfx','crunch'],['hide','dau'],['say','P','Tongue! Tongue!','Lưỡi! Lưỡi!']]},pr:['You found Lam’s tongue!','Con tìm ra lưỡi của Lam rồi!']}},
 {t:'lam',n:'Đến lượt bé: thè lưỡi ra',bg:'bai-co',cast:TEAM,props:[MAT,GIO],
  do:{k:'body',ms:4200,cmd:['Now you! Stick out your tongue, and say: mmm!','Đến con! Con thè lưỡi ra rồi nói: măm măm!'],anim:[['tag',null,50,64,'tongue',3400,'lưỡi'],['par',[['cls','lam','u2hop',900],['cls','na','u2hop',900],['cls','ben','u2hop',900]]],['wait',1400],['sfx','giggle']],
   end:[['C','You found your own tongue!','Con tìm ra lưỡi của chính mình rồi!']]}},
 {t:'lam',n:'Nói: I taste with my tongue',cast:[['Lam',14,4,{w:18,f:'happy'}],['Na',78,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}],['Polly',30,4,{w:7,dir:'phai'}]],props:[],
  say:[['Lam','I taste with my tongue.','Mình nếm bằng lưỡi.']],
  do:{k:'mic',who:'Lam',model:['I taste with my tongue.','Mình nếm bằng lưỡi.'],kws:['taste','tongue'],x:52,b:64,sk:'L2.W.BODY.03'}},
 {t:'doc',n:'Quả xoài bị cắn',cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15,f:'surprised'}],['Ben',92,4,{w:15,dir:'trai'}],['Polly',48,22.8,{w:7,on:'gio',z:4}]],props:[MAT,['gio','do/gio',48,9,12,{z:3,on:'tham'}],['xc','do/xoai-can',63,8,8,{z:4,on:'tham'}]],
  say:[['Na','Oh, look at our mango!','Ơ, nhìn quả xoài của mình này!'],['C','Someone took a big bite!','Có ai đó đã cắn một miếng to!']]},
 {t:'lam',n:'Ôn: phía trước, phía sau cái giỏ',de:'bài học: phía trước, phía sau cái giỏ',cast:[['Polly',90,4,{w:8}]],props:[['tham','do/tham',50,2,58],['xc','do/xoai-can',56,25,13,{z:1}],['gio','do/gio',50,8,24,{z:3}],['tao','do/tao',44,3,9,{z:5}]],
  do:{k:'pick',opts:['xc','tao'],sk:'L2.M.POS.03',lab:[['The mango is behind the basket.','Quả xoài ở phía sau cái giỏ.'],['The apple is in front of the basket.','Quả táo ở phía trước cái giỏ.']],rounds:[
   {ok:'xc',c:'behind',ask:['One fruit is behind the basket. Tap it!','Có một quả ở phía sau cái giỏ. Con chạm vào nhé!'],pr:['You found the fruit behind the basket: the mango!','Con tìm ra quả ở phía sau cái giỏ: quả xoài!']},
   {ok:'tao',c:'infront',ask:['Now tap the fruit in front of the basket!','Giờ con chạm vào quả ở phía trước cái giỏ nhé!'],pr:['You found the fruit in front of the basket: the apple!','Con tìm ra quả ở phía trước cái giỏ: quả táo!']}]}},
 {t:'lam',n:'Ôn: ngón tay và khuỷu tay của Na',bg:'bai-co-tron',cast:[['Na',34,2,{w:46,pose:'chi-tay',f:'surprised'}]],props:[['gio','do/gio',86,3,20],['xc','do/xoai-can',86,20.5,12,{z:1,on:'gio'}],['zm','@na',100,140,180],['zf','@na',186,152,30,{two:[44,212]}],['ze','@na',146,160,30,{two:[54,172]}]],
  do:{k:'pick',opts:['zf','ze','zm'],sk:'L2.W.BODY.02',lab:[['That is her finger.','Đó là ngón tay.'],['That is her elbow.','Đó là khuỷu tay.'],null],rounds:[
   {ok:'zf',c:'finger',ask:['Na points at the bite. Tap Na’s finger!','Na chỉ vào vết cắn. Con chạm vào ngón tay của Na nhé!'],pr:['You found Na’s finger!','Con tìm ra ngón tay của Na rồi!']},
   {ok:'ze',c:'elbow',ask:['Now tap Na’s elbow!','Giờ con chạm vào khuỷu tay của Na nhé!'],pr:['You found Na’s elbow!','Con tìm ra khuỷu tay của Na rồi!']}]}},
 {t:'lam',n:'Khoe: mình nếm bằng gì?',bg:'bai-co',cast:TEAM,props:[MAT,GIO],
  do:{k:'pick',cards:[['do/the-tai'],['do/the-luoi'],['do/the-tay']],rowAt:'top',ok:1,sk:'L2.W.BODY.03',c:'sense:taste',ask:['We taste the strawberries. What do we taste with?','Mình nếm dâu. Mình nếm bằng gì nhỉ?'],
   lab:[['That is an ear.','Đó là cái tai.'],null,['That is a hand.','Đó là bàn tay.']],pr:['You found the tongue! We taste with our tongue.','Con tìm ra cái lưỡi! Mình nếm bằng lưỡi.']}},
 {t:'lam',n:'Manh mối 6 vào sổ, bé tìm tên mình',cast:[['Ben',9,4,{w:15,pose:'cam-do'}],['Na',23,4,{w:15}],['Lam',92,4,{w:15,dir:'trai'}],['Polly',72,4,{w:7}]],props:[['so','do/so-manh-moi',9,14,7.5,{z:4,on:'ben'}],['xc','do/xoai-can',56,5,8]],
  say:[['C','Ben draws the bitten mango in the Clue Book.','Ben vẽ quả xoài bị cắn vào Sổ Manh Mối.']],do:{k:'name',as:'toa'}},
 {t:'xem',n:'Cảnh hài: vết cắn hình mỏ vẹt',funny:1,cast:[['Lam',34,4,{w:18,pose:'cam-do'}],['Na',9,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}],['Polly',66,22,{w:7,on:'gio',z:4}]],props:[['tham','do/tham',66,2,34],['gio','do/gio',66,8,11,{on:'tham',z:3}],['bm','do/banh-mi',34,15.4,10,{z:4,on:'lam'}]],
  anim:[['say','Lam','My sandwich! One big bite…','Bánh mì của mình! Cắn một miếng thật to…'],['fly','polly',42.5,21,500,6],['sfx','crunch'],['art','bm','do/banh-mi-can'],['fly','polly',66,22,500,6],['wait',300],['face','lam','surprised'],['wait',600],['dir','lam','phai'],
   ['par',[['say','P','Yum! Yum!','Măm! Măm!'],['cls','polly','u2hop',900]]],['par',[['sfx','giggle'],['pose','na','nhay',900],['pose','ben','nhay',900],['face','lam','happy']]]]},
 {t:'doc',n:'Mùi gì thơm thế?',cast:TEAM,props:[MAT,GIO,['hu','do/huong',81,42,6,{cls:'u2steam'}]],
  say:[['Ben','Sniff, sniff, what smells so sweet?','Hít, hít, mùi gì mà thơm thế nhỉ?'],['C','Flowers, up on the hill!','Hoa đấy, ở trên đồi!']]},
]}; })();
