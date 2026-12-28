/* MÀN 4 · Cầu dây (The Rope Bridge)
   ⭐ elbow, finger · ➕ trước/sau (in front of, behind) · 🔁 cạnh/góc · sần/trơn · đếm 9 · in/on/under */
/* 24/12 · bố cục: toàn cảnh (cau-day): hai bờ vực rộng, cả đội đứng trên bờ, cây cầu ở giữa, Polly đậu trên đầu cọc;
   trang đếm ván và trang "phía trước, phía sau" dùng cảnh cận (cau-day-gan): mặt cầu chạy hết khung, các bạn đứng trên ván, cách nhau.
   Trang cận Lam bám dây và trang đồ sần, đồ trơn dùng nền trơn có mặt cầu ở dưới (cau-day-tron). G = mặt đất và mặt cầu (cách đáy 31.4%). */
(()=>{ const G=31.4, PX=[...Array(9).keys()].map(i=>34.9+i*3.78), plank=i=>['v'+(i+1),'do/van-cau',PX[i],30.5,3.3,{on:'*'}], big=i=>['v'+(i+1),'do/van-cau',50+(i-4)*10.2,28.6,9.8,{on:'*'}];
 const LEFT=[['Ben',3.5,G,{w:12}],['Na',14,G,{w:12}],['Lam',24.5,G,{w:12}]], RIGHT=[['Ben',75.5,G,{w:12}],['Na',86,G,{w:12}],['Lam',96.5,G,{w:12}]], PL=['Polly',32,52.8,{w:7,on:'nen'}], PR=['Polly',68,52.8,{w:7,on:'nen',dir:'phai'}];
U2.L[4]={key:'cau-day',en:'The Rope Bridge',vi:'Cầu dây',bg0:'cau-day',
 clue:['do/dau-tay','Clue five: little hands, with three fingers!','Manh mối số năm: bàn tay nhỏ xíu, có ba ngón!'],
 bye:[['C','Picnic time, in the meadow!','Ra bãi cỏ ăn trưa thôi!']],
 pages:[
 {t:'doc',n:'Một cây cầu dây',bg:'cau-day',go:1,cast:[...LEFT,PL],props:[0,1,2,3,5,6,7,8].map(plank),
  say:[['C','A rope bridge, long and very thin!','Một cây cầu dây, dài mà hẹp lắm!'],['Ben','Oh, one plank is missing.','Ơ, thiếu mất một tấm ván.']]},
 {t:'lam',n:'Ôn: miếng nào có bốn góc?',
  do:{k:'pick',cards:[['do/nap-tron'],['do/mieng-cn'],['do/mieng-tg']],rowAt:'top',ok:1,sk:'L2.M.SHAPE.03',c:'corners',ask:['We need a plank for the gap. Which piece has four corners?','Mình cần một tấm ván cho chỗ hở. Miếng nào có bốn góc?'],
   lab:[['A circle has no corners.','Hình tròn không có góc.'],null,['A triangle has three corners.','Hình tam giác có ba góc.']],pr:['You found the piece with four corners!','Con tìm ra miếng có bốn góc rồi!'],
   then:[['sfx','thump']]},props2:[['v5','do/van-cau',PX[4],30.5,3.3,{on:'*',hide:1}]],after:[['show','v5']]},
 {t:'lam',n:'Bước tiếp: đếm 9 tấm ván (nhìn gần cây cầu)',bg:'cau-day-gan',cast:[],props:PX.map((x,i)=>big(i)),
  do:{k:'count',ids:PX.map((x,i)=>'v'+(i+1)),sk:'L2.M.NUM.06',c:'count:9',cmd:['Is every plank there now? Tap each plank, and count!','Giờ đủ ván chưa nhỉ? Con chạm vào từng tấm ván và đếm nhé!'],pr:['You touched each one, and counted nine planks!','Con chạm từng tấm và đếm được chín tấm ván: “nine”!']}},
 {t:'doc',n:'Polly làm mẫu: phía trước, phía sau',bg:'cau-day-gan',cast:[['Lam',50,G,{w:13,on:'*'}],['Polly',12,G,{w:8,dir:'phai'}]],props:PX.map((x,i)=>big(i)),
  anim:[['par',[['say','C','Polly flies *in front of* Lam.','Polly bay ra *phía trước* Lam.'],['seq',[['fly','polly',69,G,900],['tag','t1',69,62,'in front of',0,'phía trước']]]]],
   ['par',[['say','C','Now Polly hides *behind* Lam.','Giờ Polly nấp ở *phía sau* Lam.'],['seq',[['untag','t1'],['fly','polly',31,G,900,12],['tag','t2',31,62,'behind',0,'phía sau']]]]]]},
 {t:'lam',n:'Mới phụ: phía trước, phía sau',guide:1,cast:[['Lam',50,G,{w:13}],['Na',11,G,{w:13}],['Polly',90,G,{w:8,dir:'trai'}]],props:[...PX.map((x,i)=>big(i)),['zb','zone',31,G,12,{ar:.56}],['zf','zone',69,G,12,{ar:.56}]],
  do:[{k:'drag',items:[['na','zb']],zones:['zf'],at:{na:[31,G]},think:1,sk:'L2.M.POS.03',c:'behind',cmd:['Lam walks first. Put Na *behind* Lam!','Lam đi trước. Con đặt Na ở *phía sau* Lam: “behind”!'],bad:['That is in front of Lam. Behind is at his back.','Đó là phía trước Lam. Phía sau là sau lưng bạn ấy.'],end:[['P','Behind! Behind!','Phía sau! Phía sau!']]},
   {k:'drag',items:[['polly','zf']],zones:['zb'],at:{polly:[69,G]},think:1,sk:'L2.M.POS.03',c:'infront',cmd:['Polly shows the way. Put Polly *in front of* Lam!','Polly dẫn đường. Con đặt Polly ở *phía trước* Lam: “in front”!'],bad:['That is behind Lam. In front is where he looks.','Đó là phía sau Lam. Phía trước là chỗ bạn ấy đang nhìn.'],end:[['P','In front! In front!','Phía trước! Phía trước!']]},
   {k:'pick',opts:['na','polly'],sk:'L2.M.POS.03',lab:[['Na is behind Lam.','Na ở phía sau Lam.'],['Polly is in front of Lam.','Polly ở phía trước Lam.']],rounds:[
    {ok:'na',c:'behind',pre:[['hide','zb'],['hide','zf']],ask:['Who is behind Lam? Tap!','Ai ở phía sau Lam? Con chạm vào nhé!'],pr:['You found who is behind Lam: Na!','Con tìm ra bạn ở phía sau Lam: Na!']},
    {ok:'polly',c:'infront',ask:['Who is in front of Lam? Tap!','Ai ở phía trước Lam? Con chạm vào nhé!'],pr:['You found who is in front of Lam: Polly!','Con tìm ra bạn ở phía trước Lam: Polly!']}]}]},
 {t:'lam',n:'Mới: elbow, finger',bg:'cau-day-tron',cast:[['Lam',46,7.6,{w:44,pose:'vay-chao',on:'*'}],['Polly',10,49.4,{w:8,dir:'phai',on:'day'}]],props:[['day','do/day-ngang',50,46.6,110,{z:1,on:'*'}],['zm','@lam',100,140,180],['ze','@lam',142,170,30,{two:[64,167]}],['zf','@lam',161,128,30,{two:[58,212]}]],
  do:[{k:'tap',ids:['zf'],pre:[['cls','zf','show'],['tag','t1',84,60,'fingers',0,'ngón tay']],cmd:['Lam holds the rope with his *fingers*. Tap Lam’s fingers!','Lam bám dây bằng các *ngón tay*: “fingers”. Con chạm vào ngón tay của Lam nhé!'],then:{zf:[['uncls','zf','show'],['cls','zf','right'],['say','P','Fingers! Fingers!','Ngón tay! Ngón tay!']]}},
   {k:'tap',ids:['ze'],pre:[['untag','t1'],['cls','ze','show'],['tag','t2',82,28,'elbow',0,'khuỷu tay']],cmd:['His arm bends at the *elbow*. Tap Lam’s elbow!','Cánh tay bạn ấy gập lại ở *khuỷu tay*: “elbow”. Con chạm vào khuỷu tay của Lam nhé!'],then:{ze:[['uncls','ze','show'],['cls','ze','right'],['say','P','Elbow! Elbow!','Khuỷu tay! Khuỷu tay!']]}},
   {k:'pick',opts:['zf','ze','zm'],sk:'L2.W.BODY.02',lab:[['Those are his fingers.','Đó là ngón tay.'],['That is his elbow.','Đó là khuỷu tay.'],null],rounds:[
    {ok:'ze',c:'elbow',pre:[['untag','t2']],ask:['Where is Lam’s elbow? Tap it!','Khuỷu tay của Lam đâu? Con chạm vào nhé!'],pr:['You found Lam’s elbow!','Con tìm ra khuỷu tay của Lam rồi!']},
    {ok:'zf',c:'finger',ask:['And where are his fingers?','Còn ngón tay của bạn ấy đâu?'],pr:['You found Lam’s fingers!','Con tìm ra ngón tay của Lam rồi!']}]}]},
 {t:'lam',n:'Đến lượt bé: ngọ nguậy ngón tay, gập khuỷu tay',bg:'cau-day',cast:[...LEFT,PL],props:PX.map((x,i)=>plank(i)),
  do:{k:'body',ms:5000,cmd:['Now you! Wiggle your fingers, and bend your elbows!','Đến con! Con ngọ nguậy ngón tay và gập khuỷu tay nhé!'],
   anim:[['tag',null,50,70,'fingers',2000,'ngón tay'],['par',[['pose','lam','vay-chao',1900],['pose','na','vay-chao',1900],['pose','ben','vay-chao',1900]]],['wait',2300],['tag',null,50,70,'elbows',2000,'khuỷu tay'],['par',[['pose','lam','vo-tay-mo',1900],['pose','na','vo-tay-mo',1900],['pose','ben','vo-tay-mo',1900]]]],
   end:[['C','You wiggled your fingers, and bent your elbows!','Con ngọ nguậy ngón tay và gập khuỷu tay rồi!']]}},
 {t:'xem',n:'Cả đội qua cầu thành một hàng',de:'các bạn đi trên ván cầu',
  anim:[['par',[['say','C','Hold on tight! Across the bridge we go.','Bám chắc nhé! Mình qua cầu nào.'],['seq',[['sfx','creak'],['par',[['walk','lam',96.5,G,2600],['seq',[['wait',700],['walk','na',86,G,2600]]],['seq',[['wait',1400],['sfx','creak'],['walk','ben',75.5,G,2600]]],['fly','polly',68,52.8,2600]]]]]]],['sfx','chime']],
  end:[['lam',96.5,G],['na',86,G],['ben',75.5,G],['polly',68,52.8]]},
 {t:'doc',n:'Dấu tay bùn trên cọc cầu',cast:[...RIGHT,PR],props:[...PX.map((x,i)=>plank(i)),['d1','do/dau-tay',68,46,3,{z:3,on:'nen'}],['d2','do/dau-tay',68,40,3,{z:3,rot:14,on:'nen'}]],
  say:[['Na','Little muddy handprints on the post!','Trên cọc có những dấu tay bùn bé xíu!'],['C','Whose hands are these?','Bàn tay của ai thế nhỉ?']]},
 {t:'lam',n:'Khoe: ngón tay của Lam 5, của dấu tay 3',bg:'go-can',cast:[],
  props:[['bt','do/ban-tay',50,-14,70],['dt','do/dau-tay',50,6,50,{hide:1}],
   ['a1','@',34.8,60.3,8],['a2','@',47.1,75.3,8],['a3','@',58.8,80.3,8],['a4','@',70.4,67,8],['a5','@',81.5,33.7,8],['b1','@',38,44.6,10,{cls:'hide'}],['b2','@',50,51.7,10,{cls:'hide'}],['b3','@',62,44.6,10,{cls:'hide'}]],
  do:[{k:'count',ids:['a1','a2','a3','a4','a5'],sk:'L2.W.BODY.02',c:'finger',cmd:['This is Lam’s hand. Count Lam’s *fingers*!','Đây là bàn tay của Lam. Con đếm *ngón tay* của Lam nhé!'],end:[['C','Lam has five fingers.','Lam có năm ngón tay.']]},
   {k:'count',ids:['b1','b2','b3'],sk:'L2.W.BODY.02',c:'finger',pre:[['num',null],['hide','bt'],...['a1','a2','a3','a4','a5'].map(z=>['cls',z,'hide']),['show','dt'],...['b1','b2','b3'].map(z=>['uncls',z,'hide'])],cmd:['Now count the fingers of the muddy handprint!','Giờ con đếm ngón tay của dấu tay bùn nhé!'],end:[['C','Three little fingers! It is not Lam’s hand.','Ba ngón tay bé xíu! Không phải bàn tay của Lam.']]}]},
 {t:'lam',n:'Ôn: sần và trơn',bg:'cau-day-tron',cast:[],props:[['dy','do/day-thung',30,7.6,26,{z:4,on:'nen'}],['tv','do/tay-vin',70,7.6,28,{z:4,on:'nen'}]],
  do:{k:'pick',opts:['dy','tv'],sk:'L2.W.BODY.05',lab:[['The rope feels rough.','Dây thừng thì sần.'],['The rail feels smooth.','Tay vịn thì trơn.']],rounds:[
   {ok:'dy',c:'rough',ask:['Feel the rope, and feel the rail. Tap the rough one!','Con sờ dây thừng, rồi sờ tay vịn. Con chạm vào cái sần nhé!'],pr:['You found the rough one: the rope!','Con tìm ra cái sần: dây thừng!']},
   {ok:'tv',c:'smooth',ask:['Now tap the smooth one!','Giờ con chạm vào cái trơn nhé!'],pr:['You found the smooth one: the rail!','Con tìm ra cái trơn: tay vịn!']}]}},
 {t:'lam',n:'Ôn: Polly trốn (in, on, under)',bg:'cau-day',cast:[...RIGHT,['Polly',23,G,{w:7,dir:'phai',on:'*'}]],props:[...PX.map((x,i)=>plank(i)),['tui','do/tui',11,G,8],['zu','@',50,3,30,{ar:1.5}],['zo','@',68,51,10],['zi','@',11,G,10,{ar:.9}]],
  do:{k:'pick',opts:['zo','zu','zi'],sk:'L2.M.POS.01',lab:[['That is on the post.','Đó là trên cái cọc.'],['That is under the bridge.','Đó là dưới gầm cầu.'],['That is in the bag.','Đó là trong ba lô.']],rounds:[
   {ok:'zu',c:'under',ask:['Polly wants to hide under the bridge. Tap under the bridge!','Polly muốn trốn dưới gầm cầu. Con chạm vào dưới gầm cầu nhé!'],pr:['You found the place under the bridge!','Con tìm ra chỗ dưới gầm cầu rồi!'],then:[['fly','polly',50,13.4,800]]},
   {ok:'zo',c:'on',ask:['Now Polly wants to sit on the post. Tap on the post!','Giờ Polly muốn đậu trên cái cọc. Con chạm vào trên cái cọc nhé!'],pr:['You found the place on the post!','Con tìm ra chỗ trên cái cọc rồi!'],then:[['fly','polly',68,52.8,800]]}]}},
 {t:'lam',n:'Manh mối 5 vào sổ, bé tìm tên mình',cast:[['Na',75.5,G,{w:12}],['Ben',86,G,{w:13,pose:'cam-do'}],['Lam',96.5,G,{w:12}],PR],props:[...PX.map((x,i)=>plank(i)),['so','do/so-manh-moi',86,40.1,6.5,{z:4,on:'ben'}],['d1','do/dau-tay',68,46,3,{z:1,on:'nen'}]],
  say:[['C','Ben draws the little handprint in the Clue Book.','Ben vẽ dấu tay bé xíu vào Sổ Manh Mối.']],do:{k:'name',as:'bong'}},
 {t:'xem',n:'Cảnh hài: đàn vịt đi sau Ben',funny:1,cast:[['Ben',75.5,G,{w:12}],['Na',86,G,{w:12}],['Lam',96.5,G,{w:12}],PR],
  props:[...PX.map((x,i)=>plank(i)),['vm','do/vit-me',-4,G,5,{hide:1}],['vc1','do/vit-con',-9,G,3,{hide:1}],['vc2','do/vit-con',-13,G,3,{hide:1}],['vc3','do/vit-con',-17,G,3,{hide:1}]],
  anim:[['par',[['show','vm'],['show','vc1'],['show','vc2'],['show','vc3']]],['par',[['mv','vm',62,G,2600,{ease:'linear'}],['mv','vc1',57,G,2600,{ease:'linear'}],['mv','vc2',53,G,2600,{ease:'linear'}],['mv','vc3',49,G,2600,{ease:'linear'}],['seq',[['sfx','tap'],['wait',500],['sfx','tap'],['wait',500],['sfx','tap'],['wait',500],['sfx','tap']]]]],
   ['sfx','quack'],['par',[['dir','ben','trai'],['face','ben','surprised'],['dir','na','trai'],['face','na','surprised'],['dir','lam','trai'],['face','lam','surprised']]],['wait',500],['sfx','quack'],['say','P','Behind! Behind!','Phía sau! Phía sau!'],
   ['par',[['sfx','giggle'],['face','ben','happy'],['face','na','happy'],['face','lam','happy'],['cls','vm','u2hop',900],['cls','vc1','u2hop',900],['cls','vc2','u2hop',900],['cls','vc3','u2hop',900]]]]},
 {t:'doc',n:'Đói bụng rồi',cast:[...RIGHT,PR],props:PX.map((x,i)=>plank(i)),
  say:[['Lam','All this walking makes me hungry.','Đi bộ nhiều thế này làm mình đói quá.'],['Na','I know a good place for a picnic!','Mình biết một chỗ ăn trưa rất thích!']]},
]}; })();
