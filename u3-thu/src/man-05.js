/* MÀN 5 · Ghế đá công viên (The Park Bench)
   ⭐ kết cấu: crunchy, soft, juicy · ➕ bớt một (one less) · 🔁 nhiều hơn/ít hơn · tên bread, egg · mặt số 9 · bước tiếp: mặt số 10 · thêm một (U2) · nghe to/khẽ (U2) */
/* Bố cục: công viên có bãi cỏ ở dải dưới. Ghế đá là đồ vật của trang, giỏ trái cây đặt trên ghế. Trang nếm: Pip đứng bên trái, ba món nằm trên tấm thảm,
   cách nhau 16%. Trang bớt một: bảy miếng dưa nằm thành một hàng trên khay gỗ, Pip đứng bên phải. */
(()=>{ const PIP=(art,x=88,w=16,o={})=>['Pip',x,4,{w,art:'do/'+art,...o}];
 const GHE=['ghe','do/ghe-da',47,4,32], GIO=['gio','do/gio-qua',47,17.4,11,{on:'ghe',z:4}], TEAM=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',72,4,{w:15,dir:'trai'}]];
 const THAM=['tham','do/tham-dai',62,3,60,{on:'nen'}], FOOD=[['cr','do/ca-rot',44,8,7.4,{on:'tham',z:4}],['ch','do/chuoi',62,8,14,{on:'tham',z:4}],['dh','do/dua-hau',81,8,15,{on:'tham',z:4}]];
 const TL=[['The carrot is crunchy.','Cà rốt thì giòn.'],['The banana is soft.','Chuối thì mềm.'],['The watermelon is juicy.','Dưa hấu thì mọng nước.']];
 const SX=i=>11+i*10.6, SL=[0,1,2,3,4,5,6].map(i=>['s'+(i+1),'do/dua-hau-tam-giac',SX(i),9,9,{on:'khay',z:4}]);
 const HX=[20,33,46,59,72], HAT=[...HX.map((x,i)=>['h'+(i+1),'do/hat-dua',x,21,6,{on:'nen'}]),...HX.map((x,i)=>['h'+(i+6),'do/hat-dua',x,6,6,{on:'nen'}])];
 const FX=[16,36,56,76], ROW=[['Lam',FX[0],4,{w:14}],['Na',FX[1],4,{w:14}],['Ben',FX[2],4,{w:14}],['Pip',FX[3],4,{w:15,art:'do/pip'}]];
U3.L[5]={key:'ghe-da',en:'The Park Bench',vi:'Ghế đá công viên',bg0:'cong-vien',
 clue:['do/dua-hau','Card six: Pip likes juicy watermelon!','Thẻ số sáu: Pip thích dưa hấu mọng nước!'],
 bye:[['C','It is lunch time: off to the noodle shop!','Tới giờ ăn trưa rồi: mình ra quán phở nào!']],
 pages:[
 {t:'doc',n:'Cả đội ngồi nghỉ ở ghế đá công viên',bg:'cong-vien',go:1,cast:[...TEAM,PIP('pip-ha')],props:[GHE,GIO],
  say:[['C','The friends stop at a bench in the park.','Cả đội dừng lại ở cái ghế đá trong công viên.'],['Na','Picnic time, Pip!','Tới giờ ăn ngoài trời rồi, Pip ơi!']]},
 {t:'lam',n:'Mới: Pip cắn ba món (crunchy, soft, juicy)',bg:'cong-vien-tron',cast:[PIP('pip-ha',14,20)],props:[THAM,...FOOD],
  do:[{k:'tap',ids:['cr'],cmd:['Pip tries three foods. Tap the carrot!','Pip ăn thử ba món. Con chạm vào củ cà rốt nhé!'],
     then:{cr:[['mv','cr',24,19,450,{arc:8}],['par',[['sfx','bigcrunch'],['art','pip','do/pip-an'],['cls','pip','u3chew',900]]],['mv','cr',44,8,400,{arc:6}],['art','pip','do/pip-yum'],['tag','t1',44,30,'crunchy',0,'giòn'],['say','Lam','The carrot is *crunchy*!','Cà rốt thì *giòn*!'],['say','P','Crunchy! Crunchy!','Giòn! Giòn!']]}},
   {k:'tap',ids:['ch'],pre:[['art','pip','do/pip-ha']],cmd:['Now tap the banana!','Giờ con chạm vào quả chuối nhé!'],
     then:{ch:[['mv','ch',25,19,450,{arc:8}],['par',[['sfx','softbite'],['art','pip','do/pip-an'],['cls','pip','u3chew',900]]],['mv','ch',62,8,400,{arc:6}],['art','pip','do/pip-yum'],['tag','t2',62,30,'soft',0,'mềm'],['say','Na','The banana is *soft*!','Chuối thì *mềm*!'],['say','P','Soft! Soft!','Mềm! Mềm!']]}},
   {k:'tap',ids:['dh'],pre:[['art','pip','do/pip-ha']],cmd:['And now the watermelon!','Còn bây giờ là miếng dưa hấu!'],
     then:{dh:[['mv','dh',26,19,450,{arc:8}],['par',[['sfx','slurp'],['art','pip','do/pip-an'],['cls','pip','u3chew',900]]],['mv','dh',81,8,400,{arc:6}],['art','pip','do/pip-yum'],['tag','t3',81,30,'juicy',0,'mọng nước'],['say','Ben','The watermelon is *juicy*!','Dưa hấu thì *mọng nước*!'],['say','P','Juicy! Juicy!','Mọng nước! Mọng nước!']]},
     pr:['You gave Pip three bites: crunchy, soft and juicy!','Con cho Pip cắn ba miếng: giòn, mềm và mọng nước!']}]},
 {t:'lam',n:'Mới: cái nào giòn, cái nào mọng nước, cái nào mềm',cast:[PIP('pip',14,20)],props:[THAM,...FOOD],
  do:[{k:'pick',opts:['cr','ch','dh'],sk:'L2.W.FOOD.03',lab:TL,rounds:[
   {ok:'dh',c:'juicy',ask:['Which one is juicy? Tap it!','Cái nào mọng nước? Con chạm vào nhé!'],pr:['You found the juicy one: the watermelon!','Con tìm ra thứ mọng nước rồi: dưa hấu!']},
   {ok:'cr',c:'crunchy',ask:['And which one is crunchy?','Còn cái nào giòn?'],pr:['You found the crunchy one: the carrot!','Con tìm ra thứ giòn rồi: cà rốt!']},
   {ok:'ch',c:'soft',ask:['Now, the soft one!','Giờ tới cái mềm!'],pr:['You found the soft one: the banana!','Con tìm ra thứ mềm rồi: quả chuối!']}]},
   {k:'mic',who:'Lam',pre:[['say','Lam','The carrot is crunchy!','Cà rốt thì giòn!']],model:['The carrot is crunchy!','Cà rốt thì giòn!'],kws:['carrot','crunchy'],x:50,b:62,sk:'L2.W.FOOD.03'}]},
 {t:'lam',n:'Khoe: món khác cũng giòn, mọng nước, mềm',cast:[PIP('pip-ha',50,18)],props:[],
  do:{k:'pick',cards:[['do/dua-leo'],['do/mieng-banh'],['do/cam-cat']],rowAt:'top',sk:'L2.W.FOOD.03',lab:[['A cucumber is crunchy.','Dưa leo thì giòn.'],['A cake is soft.','Bánh kem thì mềm.'],['An orange is juicy.','Cam thì mọng nước.']],rounds:[
   {ok:0,c:'crunchy',ask:['Three more foods for Pip. Which one is crunchy?','Thêm ba món nữa cho Pip. Cái nào giòn?'],pr:['You found the crunchy one: the cucumber!','Con tìm ra thứ giòn rồi: dưa leo!']},
   {ok:2,c:'juicy',ask:['And which one is juicy?','Còn cái nào mọng nước?'],pr:['You found the juicy one: the orange!','Con tìm ra thứ mọng nước rồi: quả cam!']},
   {ok:1,c:'soft',ask:['Now, the soft one!','Giờ tới cái mềm!'],pr:['You found the soft one: the cake!','Con tìm ra thứ mềm rồi: bánh kem!']}]}},
 {t:'lam',n:'Ôn: nghe to, nghe khẽ (miếng cắn nào kêu to)',cast:[PIP('pip-an',50,18)],props:[],
  do:{k:'pick',cards:[['do/ca-rot'],['do/chuoi']],rowAt:'top',sk:'L2.W.BODY.04',cmd:['Listen to Pip’s bite!','Con nghe tiếng Pip cắn nhé!'],lab:[['A carrot is crunchy and loud.','Cà rốt giòn nên kêu to.'],['A banana is soft and quiet.','Chuối mềm nên kêu khẽ.']],rounds:[
   {ok:0,c:'loud',replay:1,pre:[['par',[['sfx','bigcrunch'],['cls','pip','u3chew',700]]],['wait',700]],ask:['Which bite is so loud?','Miếng nào kêu to thế?'],pr:['You heard it: the crunchy carrot is loud!','Con nghe ra rồi: cà rốt giòn kêu thật to!']},
   {ok:1,c:'quiet',replay:1,pre:[['par',[['sfx','softbite'],['cls','pip','u3chew',700]]],['wait',700]],ask:['And which bite is so quiet?','Còn miếng nào kêu khẽ thế?'],pr:['You heard it: the soft banana is quiet!','Con nghe ra rồi: chuối mềm kêu thật khẽ!']}]}},
 {t:'doc',n:'Na cắt dưa hấu thành từng miếng',bg:'cong-vien',cast:[['Lam',8,4,{w:15}],['Na',24,4,{w:16,pose:'cam-do'}],['Ben',72,4,{w:15,dir:'trai'}],PIP('pip-o')],props:[GHE,['dq','do/dua-hau-qua',47,17.4,13,{on:'ghe',z:4}],['d1','do/dua-hau-tam-giac',24,8.6,6.6,{on:'na',z:4}]],
  say:[['Na','I have a big watermelon!','Mình có một quả dưa hấu thật to!'],['C','Na cuts it into slices for everyone.','Na cắt dưa thành từng miếng cho cả đội.']]},
 {t:'lam',n:'Mới phụ: bớt một (bảy bớt một còn sáu), ôn thêm một',bg:'cong-vien-tron',cast:[PIP('pip-ha',91,15)],props:[['khay','do/khay-go',42,5,80,{on:'nen'}],...SL,['s8','do/dua-hau-tam-giac',SX(5),9,9,{on:'khay',z:4,hide:1}]],
  do:[{k:'count',ids:SL.map(q=>q[0]),sk:'L2.M.NUM.06',c:'count:7',cmd:['How many slices on the tray? Tap each one, and count!','Trên khay có mấy miếng dưa? Con chạm vào từng miếng và đếm nhé!'],pr:['You touched each one, and counted seven slices!','Con chạm từng miếng và đếm được bảy miếng dưa!']},
   {k:'pick',cards:[['num:7'],['num:6'],['num:5']],rowAt:'top',sk:'L2.M.ADD.02',rounds:[
    {ok:1,c:'oneless:7',pre:[['num',''],['mv','s7',84,13,500,{arc:8}],['par',[['sfx','munch'],['hide','s7'],['art','pip','do/pip-an'],['cls','pip','u3chew',800]]],['art','pip','do/pip-yum']],ask:['Pip eats one slice: that is *one less*. Seven, and one less: how many now?','Pip ăn mất một miếng: vậy là *bớt một*. Bảy bớt một còn mấy?'],
     lab:[['That is seven. One slice is gone now.','Đó là số bảy. Giờ đã mất một miếng rồi.'],null,['That is five. Count the slices!','Đó là số năm. Con đếm lại số miếng dưa nhé!']],pr:['You found it: seven, and one less, is six!','Con tìm ra rồi: bảy bớt một còn sáu!']},
    {ok:2,c:'oneless:6',pre:[['art','pip','do/pip-ha'],['mv','s6',84,13,500,{arc:8}],['par',[['sfx','munch'],['hide','s6'],['art','pip','do/pip-an'],['cls','pip','u3chew',800]]],['art','pip','do/pip-yum']],ask:['Pip eats one more slice. Six, and one less: how many now?','Pip ăn thêm một miếng nữa. Sáu bớt một còn mấy?'],
     lab:[['That is seven. Count the slices!','Đó là số bảy. Con đếm lại số miếng dưa nhé!'],['That is six. One more slice is gone.','Đó là số sáu. Lại mất thêm một miếng rồi.'],null],pr:['You found it: six, and one less, is five!','Con tìm ra rồi: sáu bớt một còn năm!']}]},
   {k:'pick',cards:[['num:4'],['num:6'],['num:5']],rowAt:'top',ok:1,sk:'L2.M.ADD.01',c:'onemore',pre:[['show','s8'],['cls','s8','u3hop',700],['sfx','pop']],ask:['Na puts one more slice on the tray. Five, and one more: how many now?','Na đặt thêm một miếng lên khay. Năm thêm một là mấy?'],
    lab:[['That is four. Count the slices!','Đó là số bốn. Con đếm lại số miếng dưa nhé!'],null,['That is five. There is one more slice now.','Đó là số năm. Giờ đã có thêm một miếng rồi.']],pr:['You found it: five, and one more, is six!','Con tìm ra rồi: năm thêm một là sáu!']}]},
 {t:'lam',n:'Bước tiếp: đếm 10 hạt dưa, số 10; tìm số 10',cast:[],props:[...HAT,['b10','bang:10',90,8,12,{hide:1,on:'nen'}]],
  do:[{k:'count',ids:HAT.map(q=>q[0]),sk:'L2.M.NUM.06',c:'count:10',cmd:['Pip does not eat the seeds. Tap each seed, and count!','Pip không ăn hạt dưa. Con chạm vào từng hạt và đếm nhé!'],done:[['show','b10'],['sfx','ding']],
    pr:['You touched each one, and counted ten seeds!','Con chạm từng hạt và đếm được mười hạt dưa!'],end:[['Ben','Ten seeds: this is the number *ten*.','Mười hạt dưa: đây là số *mười*.']]},
   {k:'pick',cards:[['num:9'],['num:10'],['num:6']],rowAt:'top',ok:1,sk:'L2.M.NUM.07',c:'numeral:10',ask:['Find the number ten!','Con tìm số mười nhé!'],lab:[['That is the number nine.','Đó là số chín.'],null,['That is the number six.','Đó là số sáu.']],pr:['You found the number ten!','Con tìm ra số mười rồi!']}]},
 {t:'lam',n:'Ôn: ít hơn, nhiều hơn (ba ly nước, bốn bạn)',cast:ROW,props:[...[0,1,2].map(i=>['c'+(i+1),'do/nuoc-cam',FX[i]+9,4,6,{on:'*',z:4}]),['c4','do/nuoc-cam',FX[3]+12,4,6,{on:'*',z:4,hide:1}]],
  do:{k:'pick',cards:[['do/nuoc-cam'],['ban:4']],rowAt:'top',optCls:'big',sk:'L2.M.SORT.05',rounds:[
   {ok:0,c:'fewer',ask:['One cup for each friend, but Pip has no cup! Which group has *fewer*: the cups, or the friends?','Mỗi bạn một ly, mà Pip không có ly nào! Nhóm nào *ít hơn*: ly nước, hay các bạn?'],lab:[null,['There are four friends, and only three cups.','Có bốn bạn mà chỉ có ba ly nước.']],pr:['You found it: fewer cups than friends!','Con tìm ra rồi: ly nước ít hơn các bạn!']},
   {ok:1,c:'more',ask:['And which group has *more*?','Còn nhóm nào *nhiều hơn*?'],lab:[['There are only three cups, and four friends.','Chỉ có ba ly nước mà có tới bốn bạn.'],null],pr:['You found it: more friends than cups!','Con tìm ra rồi: các bạn nhiều hơn ly nước!']}],
   then:[['show','c4'],['sfx','pop'],['art','pip','do/pip-yum']],end:[['Na','Here is a cup for you, Pip!','Ly của Pip đây nhé!']]}},
 {t:'lam',n:'Ôn: tên bread, egg',cast:[PIP('pip-ha',50,18)],props:[],
  do:{k:'pick',cards:[['do/trung'],['do/pho-mai'],['do/banh-mi']],rowAt:'top',sk:'L2.W.FOOD.01',lab:[['That is an egg.','Đó là quả trứng: “egg”.'],['That is cheese.','Đó là phô mai: “cheese”.'],['That is bread.','Đó là bánh mì: “bread”.']],rounds:[
   {ok:2,c:'bread',ask:['What is left in the basket? Find the bread!','Trong giỏ còn gì nhỉ? Con tìm “bread” nhé!'],pr:['You found the bread!','Con tìm ra “bread” rồi: bánh mì!']},
   {ok:0,c:'egg',ask:['And where is the egg?','Còn “egg” ở đâu?'],pr:['You found the egg!','Con tìm ra “egg” rồi: quả trứng!']}]}},
 {t:'lam',n:'Ôn: mặt số 9 (chín quả nho cho Polly)',bg:'cong-vien',cast:[...TEAM,PIP('pip'),['Polly',53,17.6,{w:8,on:'ghe',dir:'trai'}]],props:[GHE,['nho','do/nho',41,17.4,7,{on:'ghe',z:4}]],
  do:{k:'pick',cards:[['num:6'],['num:9'],['num:8']],rowAt:'top',ok:1,sk:'L2.M.NUM.07',c:'numeral:9',ask:['Nine grapes for Polly. Find the number nine!','Chín quả nho cho Polly. Con tìm số chín nhé!'],
   lab:[['That is the number six.','Đó là số sáu.'],null,['That is the number eight.','Đó là số tám.']],pr:['You found the number nine!','Con tìm ra số chín rồi!']}},
 {t:'xem',n:'Cảnh hài: cam mọng nước bắn lên kính của Ben',funny:1,bg:'cong-vien-tron',cast:[['Lam',8,4,{w:15}],['Na',32,4,{w:17,pose:'cam-do'}],['Ben',58,4,{w:17,dir:'trai'}],PIP('pip-ha',88,17)],
  props:[['cam','do/cam',32,9,6.6,{on:'na',z:4}],['tia','do/tia-nuoc',45,15,13,{hide:1,z:5,on:'*'}],['g1','do/nuoc-mat',55,24,2.6,{hide:1,z:6,on:'ben'}],['g2','do/nuoc-mat',61,24,2.6,{hide:1,z:6,on:'ben'}]],
  anim:[['say','Na','This orange is so juicy!','Quả cam này mọng nước quá!'],['par',[['sfx','squeak'],['cls','cam','u3shake',500]]],['par',[['sfx','slurp'],['show','tia'],['face','ben','surprised'],['cls','ben','u3shake',700]]],['hide','tia'],['show','g1'],['show','g2'],
   ['par',[['mv','g1',55,17,900,{ease:'ease-in'}],['mv','g2',61,17,900,{ease:'ease-in'}]]],['say','Ben','Now my glasses are juicy!','Giờ thì kính của mình cũng mọng nước luôn!'],
   ['par',[['sfx','giggle'],['pose','lam','nhay',900],['art','pip','do/pip-vui'],['cls','pip','u3hop',900]]],['say','P','Juicy! Juicy!','Mọng nước! Mọng nước!']]},
 {t:'doc',n:'Pip thích dưa hấu',bg:'cong-vien',cast:[...TEAM,PIP('pip-yum')],props:[GHE,['dh','do/dua-hau',88,8.6,8,{z:4,on:'pip'}]],
  say:[['C','Pip eats the last slice, down to the skin.','Pip ăn miếng dưa cuối cùng, tới sát vỏ.'],['Ben','Juicy watermelon goes on the menu.','Dưa hấu mọng nước được ghi vào thực đơn.']]},
 U3.signPage([['Ben',9,4,{w:15}],['Na',23,4,{w:15}],PIP('pip',82,17)],{bg:'cong-vien-tron'}),
]}; })();
