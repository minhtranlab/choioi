/* MÀN 5 · Bến sông (The River Landing)
   ⭐ boat; "It goes in the water."; xếp xe: trên đường hay dưới nước · ➕ bằng nhau / không bằng nhau
   🔁 phần còn thiếu (5 quả chuối) · đếm 12 bậc (đếm đến 20) · chia đều (Unit 2) · nặng / nhẹ (Unit 2) · train, truck */
(()=>{ const {A,KIDS,pip,SK,sign}=U6.H, B='ben-song', W='song';
 const bag=(id,x,b,o)=>A(id,'bao',x,b,{w:7,...(o||{})});
 const BANK=[['Lam',6,4,{w:14}],['Na',18,4,{w:14}],['Ben',30,4,{w:14}]], PB=a=>pip(41,a||'pip',{w:12});   // the bank of 'ben-song' ends at 46%: nobody stands in the water
 const CREW=[['Lam',39,25,{w:13,z:1,on:'th'}],['Na',52,25,{w:13,z:1,on:'th'}],['Ben',65,25,{w:13,z:1,on:'th'}],['Polly',80,34,{w:7,z:4,on:'th'}]], PIPB=a=>pip(27,a||'pip-vui',{b:29,w:11,z:1,on:'th'});
U6.L[5]={key:'ben-song',en:'The River Landing',vi:'Bến sông',bg0:'ben-song',
 clue:['ve:do/thuyen','A ticket for the Ticket Book: the boat!','Một tấm vé cho Sổ Vé: chiếc thuyền!'],
 bye:[['C','Next, we ride down the river.','Tiếp theo, mình đi thuyền xuôi dòng sông nhé.']],
 pages:[
 {t:'doc',n:'Không có cầu, nhưng có thuyền',bg:B,go:1,cast:[...BANK],props:[PB(),A('th','thuyen',78,7,{w:36,on:'nen'})],
  say:[['C','No bridge, but look: something waits on the water.','Không có cầu, nhưng nhìn kìa: có thứ gì đang chờ trên mặt nước.'],['Ben','Last on my map: the boat!','Chặng cuối trên bản đồ: thuyền!']]},
 {t:'lam',n:'Ôn Màn 4: đếm 12 bậc xuống bến',bg:'ben-cang-tron',cast:[],props:[...Array(12).keys()].map(i=>A('b'+(i+1),'bac',10+(i%6)*16,i<6?24:6,{w:13})),
  do:{k:'count',ids:[...Array(12).keys()].map(i=>'b'+(i+1)),sk:SK.n15,c:'count:12',cmd:['Steps go down to the boat. Tap each step, and count past ten!','Có những bậc gỗ đi xuống thuyền. Con chạm vào từng bậc và đếm quá mười nhé!'],pr:['Ten, eleven, twelve: twelve steps!','Mười, mười một, mười hai: mười hai bậc!']}},
 {t:'lam',n:'Mới: boat; ôn truck, train; "It goes in the water."',bg:W,cast:[],props:[A('th','thuyen',50,7,{w:44,on:'nen'})],
  do:[{k:'pick',cards:[['do/xe-tai'],['do/thuyen'],['do/dau-tau']],rowAt:'top',optCls:'wide',rounds:[
    {ok:1,sk:SK.t2,c:'name:boat',pre:[['sfx','putt']],ask:['This is a *boat*: it floats on the water. Tap the picture of the boat!','Đây là “boat”, chiếc thuyền: nó đi trên “water”, mặt nước. Con chạm vào tấm hình chiếc thuyền nhé!'],lab:[['That is a truck.','Đó là xe tải.'],null,['That is a train.','Đó là tàu hoả.']],pr:['You found the boat!','Con tìm ra chiếc thuyền rồi!']},
    {ok:0,sk:SK.t2,c:'name:truck',ask:['Which one is the truck?','Hình nào là xe tải?'],lab:[null,['That is the boat.','Đó là chiếc thuyền.'],['That is a train.','Đó là tàu hoả.']],pr:['You found the truck!','Con tìm ra xe tải rồi!']},
    {ok:2,sk:SK.t3,c:'on:track',ask:['And which one goes on the track?','Còn xe nào chạy trên đường ray?'],lab:[['A truck goes on the road.','Xe tải đi trên đường.'],['A boat goes in the water.','Thuyền đi dưới nước.'],null],pr:['The train goes on the track!','Tàu hoả chạy trên đường ray!']}]},
   {k:'mic',who:'Lam',model:['It goes in the water.','Nó đi dưới nước.'],kws:['water','goes'],x:50,b:88,sk:SK.t3}]},
 {t:'xem',n:'Cảnh hài: chú cá nhảy vào chỗ của Polly',funny:1,bg:W,cast:[['Polly',26,30.6,{w:8,z:4,on:'th'}]],props:[A('th','thuyen-mo',50,8,{w:60,on:'nen'}),A('ca','ca',84,6,{w:9,hide:1,z:4})],
  anim:[['par',[['show','ca'],['sfx','splash']]],['mv','ca',40,30.6,700,{arc:22}],['face','polly','surprised'],['cls','ca','u6hop',600],['say','P','No ticket, no ride!','Không có vé thì không được đi!'],['par',[['mv','ca',86,5,700,{arc:26}],['sfx','splash']]],['hide','ca'],['sfx','giggle']]},
 {t:'doc',n:'Thuyền không đi trên đường được',bg:B,cast:[...BANK],props:[PB('pip-vui'),A('th','thuyen',78,7,{w:36,on:'nen'})],
  say:[['Na','A boat cannot go on the road, and a bus cannot go in the water!','Thuyền không đi trên đường được, và xe buýt không đi dưới nước được!'],['C','Pip laughs: a bus in the water, what a funny idea.','Pip bật cười: xe buýt dưới nước, nghĩ thôi đã thấy buồn cười.']]},
 {t:'lam',n:'Mới: xếp xe về đúng chỗ: trên đường hay dưới nước',guide:1,bg:'ba-noi',cast:[],props:[['zr','zone',24,5,40,{ar:2.3}],['zw','zone',76,5,40,{ar:2.3}],A('tai','xe-tai',24,37.6,{w:22,on:'nen'}),A('th','thuyen-mo',52,37.6,{w:22,on:'nen'}),A('oto','o-to',78,37.6,{w:15,on:'nen'})],
  do:{k:'drag',items:[['tai','zr'],['th','zw'],['oto','zr']],at:{tai:[16,7],oto:[38,7],th:[76,8]},sk:SK.t3,c:'where:2',cmd:['On the road, or in the water? Put each one where it goes!','Trên đường hay dưới nước? Con đặt mỗi chiếc về đúng chỗ của nó nhé!'],
   bad:{tai:['A truck goes on the road.','Xe tải đi trên đường.'],oto:['A car goes on the road.','Ô tô đi trên đường.'],th:['A boat goes in the water.','Thuyền đi dưới nước.']},pr:['You put them all in the right place!','Con đặt đúng chỗ hết rồi!']}},
 {t:'doc',n:'Thuyền nhỏ, Pip thì nặng',bg:B,cast:[...BANK],props:[PB(),A('th','thuyen',78,7,{w:36,on:'nen'})],
  say:[['C','The boat is small, and Pip is heavy.','Thuyền thì nhỏ, mà Pip thì nặng.'],['Lam','Careful, Pip: step in slowly!','Cẩn thận nhé Pip: bước xuống từ từ thôi!']]},
 {t:'xem',n:'Cảnh hài: Pip bước lên, thuyền nghiêng, giỏ chuối trượt về phía Pip',funny:1,bg:W,cast:[['Lam',66,17,{w:14,z:1,on:'ts'}]],props:[A('ts','thuyen-sau',50,6,{w:60,z:2,on:'nen'}),pip(12,'pip',{z:3,on:'ts'}),A('gio','gio',62,30,{w:12,z:3,on:'ts'})],
  anim:[['mv','pip',34,24,600,{arc:12}],['par',[['rot','ts',-9,400],['sfx','creak'],['mv','pip',34,20,400],['mv','lam',66,21,400]]],['face','lam','surprised'],['par',[['mv','gio',46,27,900,{ease:'linear'}],['sfx','slide']]],['art','pip','do/pip-vui'],
   ['say','Lam','Pip, do not eat them all!','Pip ơi, đừng ăn hết đó nhé!'],['sfx','giggle']],end:[['pip',34,20],['gio',46,27],['lam',66,21]]},
 {t:'lam',n:'Ôn Unit 2: bên nào nặng',bg:W,de:'Pip ngồi trên thuyền',cast:[],props:[A('ts','thuyen-sau',50,6,{w:60,z:2,on:'nen',rot:-9}),pip(34,'pip',{b:20,z:3,on:'ts'}),A('gio','gio',66,30,{w:12,z:3,on:'ts'}),['zl','@',34,8,28,{ar:.95}],['zr','@',66,8,28,{ar:.95}]],
  do:{k:'pick',opts:['zl','zr'],ok:'zl',sk:'L2.M.SORT.04',c:'heavy',ask:['The boat tips to one side. Tap the *heavy* side!','Thuyền nghiêng về một bên. Con chạm vào bên *nặng* nhé!'],lab:[null,['That side is light: it goes up.','Bên đó nhẹ: nó nhô lên cao.']],pr:['Pip’s side is heavy!','Bên của Pip nặng hơn!']}},
 {t:'lam',n:'Mới phụ: thuyền nào hai bên bằng nhau',bg:W,de:'bao hàng nằm trên thuyền',cast:[],props:[A('ta','thuyen-sau',26,6,{w:42,z:2,on:'nen'}),A('tb','thuyen-sau',74,6,{w:42,z:2,on:'nen',rot:-7}),
   bag('a1',14,24,{on:'ta',z:3}),bag('a2',21,24,{on:'ta',z:3}),bag('a3',31,24,{on:'ta',z:3}),bag('a4',38,24,{on:'ta',z:3}),bag('b1',59,26,{on:'tb',z:3}),bag('b2',65.5,25,{on:'tb',z:3}),bag('b3',62,33,{on:'tb',z:3}),bag('b4',86,21.5,{on:'tb',z:3}),['ga','@',26,6,44,{ar:1.3}],['gb','@',74,6,44,{ar:1.3}]],
  do:{k:'pick',opts:['ga','gb'],sk:SK.grp4,rounds:[
   {ok:'ga',c:'equal',ask:['Two bags on each side: the two sides are *equal*. Tap the boat with equal sides!','Mỗi bên hai bao: hai bên “equal”, *bằng nhau*. Con chạm vào chiếc thuyền có hai bên bằng nhau nhé!'],lab:[null,['Three on one side, one on the other: not equal.','Một bên ba bao, một bên một bao: không bằng nhau.']],pr:['Two and two: equal!','Hai và hai: bằng nhau!']},
   {ok:'gb',c:'unequal',ask:['Now tap the boat with sides that are *not equal*!','Giờ con chạm vào chiếc thuyền có hai bên “not equal”, *không bằng nhau*, nhé!'],lab:[['Two and two are equal.','Hai và hai là bằng nhau.'],null],pr:['Three and one: not equal, so the boat tips!','Ba và một: không bằng nhau, nên thuyền bị nghiêng!']}]}},
 {t:'lam',n:'Mới phụ: xếp 6 bao cho hai bên bằng nhau',bg:B,de:'bao hàng nằm trên thuyền',cast:[],props:[A('ts','thuyen-sau',73,6,{w:50,z:2,on:'nen'}),['pl','zone',61,19.6,20,{ar:1.9,on:'ts',z:3}],['pr','zone',85,19.6,20,{ar:1.9,on:'ts',z:3}],...[0,1,2,3,4,5].map(i=>bag('g'+(i+1),9+(i%3)*12,i<3?5:22,{on:'*',z:4}))],
  do:{k:'share',items:['g1','g2','g3','g4','g5','g6'],plates:['pl','pr'],names:[['The left side','Bên trái'],['the right side','bên phải']],numUp:21,lift:1,spread:6,sk:SK.grp4,c:'equal:6',
   cmd:['Load six bags so that the two sides are *equal*: the same on each side!','Con xếp sáu bao lên thuyền sao cho hai bên *bằng nhau*: mỗi bên một số như nhau nhé!'],pr:['Three and three: the two sides are equal!','Ba và ba: hai bên bằng nhau rồi!']}},
 {t:'lam',n:'Ôn Màn 4: có 5 quả chuối, thấy 3, Pip giấu mấy quả',bg:B,cast:[],props:[pip(8,'pip'),A('gio','gio',31,4,{w:26,z:1}),...[0,1,2,3,4].map(i=>A('c'+(i+1),'chuoi',23.6+(i%3)*7.4+(i>2?3.6:0),10.6+(i>2?6.4:0),{w:6.6,on:'gio',z:2}))],de:'chuối nằm trong giỏ',
  do:{k:'pick',cards:[['num:1'],['num:2'],['num:3']],rowAt:'top',ok:1,sk:SK.add6,c:'hide:5-3',pre:[['par',[['mv','c4',11,10,600,{arc:10}],['mv','c5',6,10,600,{arc:10}],['sfx','pip']]],['par',[['hide','c4'],['hide','c5'],['art','pip','do/pip-nup']]]],
   ask:['Five bananas were in the basket. Now I see three: how many is Pip hiding?','Trong giỏ có năm quả chuối. Giờ mình thấy ba quả: Pip đang giấu mấy quả?'],lab:[['One is too few. Five were in the basket!','Một thì ít quá. Trong giỏ có năm quả mà!'],null,['Three is what I see. How many do I not see?','Ba là số quả mình thấy. Còn mấy quả mình không thấy?']],
   pr:['Pip was hiding two: three and two make five!','Pip giấu hai quả: ba với hai là năm!'],then:[['art','pip','do/pip-vui'],['par',[['show','c4'],['show','c5'],['sfx','giggle']]]]}},
 {t:'doc',n:'Thuyền nằm cân trên mặt nước',bg:W,de:'các bạn ngồi trong thuyền',cast:[...CREW],props:[A('th','thuyen-mo',50,8,{w:70,z:2,on:'nen'}),PIPB()],
  say:[['C','Now both sides are equal, and the boat sits flat on the water.','Giờ hai bên đã bằng nhau, và thuyền nằm cân trên mặt nước.'],['P','Captain Polly says: go!','Thuyền trưởng Polly ra lệnh: xuất phát!']]},
 {t:'doc',n:'Nổ máy; mặt trời đứng bóng',bg:W,de:'các bạn ngồi trong thuyền',cast:[...CREW],props:[A('th','thuyen-mo',50,8,{w:70,z:2,on:'nen'}),PIPB()],pre:[['sfx','putt']],
  say:[['C','Putt, putt: the engine starts.','Bạch bạch: máy thuyền nổ rồi.'],['C','The sun is high now: half the day is gone.','Mặt trời đã lên cao: nửa ngày trôi qua rồi.']]},
 sign('ben-cang-tron','chiếc thuyền','Polly gives you the boat ticket.','Polly tặng con tấm vé đi thuyền.'),
]}; })();
