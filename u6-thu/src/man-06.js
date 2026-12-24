/* MÀN 6 · Xuôi dòng sông (Down the River)
   ⭐ plane, helicopter; "It goes in the sky."; xếp xe: trên đường, dưới nước, trên trời · ➕ wheels, wings, engine: "It has ___."
   🔁 boat · bằng nhau / không bằng nhau · "It has ___. It can ___." (Unit 4) · tả tranh bằng hai câu (Unit 5) · chữ n, k (Unit 5) */
(()=>{ const {A,KIDS,pip,SK,sign}=U6.H, W='song-chieu';
 const bag=(id,x,b,o)=>A(id,'bao',x,b,{w:7,...(o||{})});
 const BOAT=[A('th','thuyen-mo',50,8,{w:70,z:2,on:'nen'})], CREW=[['Lam',39,25,{w:13,z:1,on:'th'}],['Na',52,25,{w:13,z:1,on:'th'}],['Ben',65,25,{w:13,z:1,on:'th'}],['Polly',80,34,{w:7,z:4,on:'th'}]], PIPB=(a)=>pip(27,a||'pip',{b:29,w:11,z:1,on:'th'});
U6.L[6]={key:'tren-song',en:'Down the River',vi:'Xuôi dòng sông',bg0:'song-chieu',
 clue:['ve:do/may-bay','A ticket for the Ticket Book: the plane!','Một tấm vé cho Sổ Vé: chiếc máy bay!'],
 bye:[['C','Next, the boat stops at the dock.','Tiếp theo, thuyền cập bến cảng.']],
 pages:[
 {t:'doc',n:'Thuyền xuôi dòng',bg:W,de:'các bạn ngồi trong thuyền',cast:[...CREW],props:[...BOAT,PIPB('pip-vui')],pre:[['sfx','putt']],
  say:[['C','Putt, putt: the boat goes down the river.','Bạch bạch: thuyền xuôi theo dòng sông.'],['C','The sun starts to go down, little by little.','Mặt trời bắt đầu xuống thấp dần, từng chút một.']]},
 {t:'lam',n:'Ôn Màn 5: xe nào đi dưới nước; thuyền nào hai bên bằng nhau',bg:W,de:'bao hàng nằm trên thuyền',cast:[],props:[A('ta','thuyen-sau',26,6,{w:42,z:2,on:'nen',rot:7}),A('tb','thuyen-sau',74,6,{w:42,z:2,on:'nen'}),
   bag('a1',13,21.5,{on:'ta',z:3}),bag('a2',33,26,{on:'ta',z:3}),bag('a3',39.5,27,{on:'ta',z:3}),bag('b1',62,24,{on:'tb',z:3}),bag('b2',69,24,{on:'tb',z:3}),bag('b3',79,24,{on:'tb',z:3}),bag('b4',86,24,{on:'tb',z:3}),['ga','@',26,6,44,{ar:1.3}],['gb','@',74,6,44,{ar:1.3}]],
  do:[{k:'pick',cards:[['do/xe-buyt'],['do/dau-tau'],['do/thuyen']],rowAt:'top',optCls:'wide',ok:2,sk:SK.t3,c:'in:water',ask:['Two boats go by. Which one goes in the water: the bus, the train, or the boat?','Có hai chiếc thuyền đi ngang qua. Xe nào đi dưới nước: xe buýt, tàu hoả hay thuyền?'],lab:[['A bus goes on the road.','Xe buýt đi trên đường.'],['A train goes on the track.','Tàu hoả chạy trên đường ray.'],null],pr:['The boat goes in the water!','Thuyền đi dưới nước!']},
   {k:'pick',opts:['ga','gb'],ok:'gb',sk:SK.grp4,c:'equal',ask:['Look at their bags. Tap the boat with *equal* sides!','Con nhìn các bao hàng trên thuyền. Con chạm vào chiếc thuyền có hai bên *bằng nhau* nhé!'],lab:[['One and two: not equal.','Một và hai: không bằng nhau.'],null],pr:['Two and two: equal!','Hai và hai: bằng nhau!']}]},
 {t:'doc',n:'Có thứ gì bay ngang trời',bg:W,de:'các bạn ngồi trong thuyền',cast:[...CREW],props:[...BOAT,PIPB('pip-o'),A('mb','may-bay',-24,66,{w:30})],
  pre:[['par',[['sfx','jet'],['mv','mb',124,72,2200,{ease:'linear'}]]]],
  say:[['C','Whoosh: something big flies over, and Pip thinks it is a giant bird.','Vù: có thứ gì thật to bay ngang qua, và Pip tưởng đó là một con chim khổng lồ.'],['Na','It is a *plane*, Pip: it goes in the sky!','Đó là “plane”, máy bay đó, Pip: nó đi trên trời!']]},
 {t:'lam',n:'Mới: plane, helicopter; "It goes in the sky."',bg:W,cast:[],props:[A('mb','may-bay',26,58,{w:36}),A('tt','truc-thang',76,56,{w:28}),A('th','thuyen',50,7,{w:36,on:'nen'})],
  do:[{k:'pick',opts:['mb','tt','th'],lab:[['That is the plane.','Đó là máy bay.'],['That is the helicopter.','Đó là trực thăng.'],['That is the boat.','Đó là chiếc thuyền.']],rounds:[
    {ok:'mb',sk:SK.t2,c:'name:plane',pre:[['sfx','jet']],ask:['Tap the *plane*!','Con chạm vào “plane”, chiếc máy bay, nhé!'],pr:['You found the plane!','Con tìm ra máy bay rồi!']},
    {ok:'tt',sk:SK.t2,c:'name:helicopter',pre:[['sfx','chop']],ask:['Chop, chop, chop: this one is a *helicopter*. Tap the helicopter!','Phành phạch: chiếc này là “helicopter”, trực thăng. Con chạm vào trực thăng nhé!'],pr:['You found the helicopter!','Con tìm ra trực thăng rồi!']},
    {ok:'th',sk:SK.t3,c:'in:water',ask:['Two go in the sky. Which one goes in the water?','Hai chiếc đi trên trời. Chiếc nào đi dưới nước?'],lab:[['The plane goes in the sky.','Máy bay đi trên trời.'],['The helicopter goes in the sky.','Trực thăng đi trên trời.'],null],pr:['The boat goes in the water!','Thuyền đi dưới nước!']}]},
   {k:'mic',who:'Na',model:['It goes in the sky.','Nó đi trên trời.'],kws:['sky','goes'],x:50,b:90,sk:SK.t3}]},
 {t:'xem',n:'Cảnh hài: Pip vỗ tay như cánh máy bay, rơi phịch xuống thuyền',funny:1,bg:W,de:'các bạn ngồi trong thuyền',cast:[...CREW],props:[...BOAT,PIPB('pip-chao'),A('n1','giot-nuoc',30,44,{w:3,hide:1,z:5}),A('n2','giot-nuoc',44,48,{w:3,hide:1,z:5}),A('n3','giot-nuoc',58,46,{w:3,hide:1,z:5})],
  anim:[['say','C','Pip wants to fly like the plane.','Pip muốn bay như máy bay.'],['par',[['cls','pip','u6hop',500],['sfx','pip']]],['mv','pip',27,42,350],['par',[['mv','pip',27,27,300],['sfx','splash'],['show','n1'],['show','n2'],['show','n3'],['art','pip','do/pip-ngoi']]],
   ['par',[['mv','n1',30,36,500],['mv','n2',44,38,500],['mv','n3',58,36,500],['face','lam','surprised'],['face','na','surprised'],['face','ben','surprised']]],['par',[['hide','n1'],['hide','n2'],['hide','n3']]],
   ['say','Lam','Pip, you have no wings!','Pip ơi, bạn làm gì có cánh!'],['sfx','giggle']],end:[['pip',27,27,{art:'do/pip-ngoi'}]]},
 {t:'lam',n:'Mới: xếp xe về đúng chỗ: trên đường, dưới nước, trên trời',bg:'ba-noi',cast:[],props:[['zs','zone',50,66,70,{ar:3.6}],['zr','zone',24,5,40,{ar:2.3}],['zw','zone',76,5,40,{ar:2.3}],A('mb','may-bay',14,38,{w:18}),A('bus','xe-buyt',33,38,{w:17}),A('th','thuyen-mo',52,38,{w:17}),A('tt','truc-thang',70,38,{w:15}),A('tai','xe-tai',88,38,{w:16})],
  do:{k:'drag',items:[['mb','zs'],['bus','zr'],['th','zw'],['tt','zs'],['tai','zr']],at:{mb:[36,70],tt:[66,70],bus:[14,7],tai:[36,7],th:[76,8]},sk:SK.t3,c:'where:3',cmd:['On the road, in the water, or in the sky? Put each one where it goes!','Trên đường, dưới nước hay trên trời? Con đặt mỗi chiếc về đúng chỗ của nó nhé!'],
   bad:{mb:['A plane goes in the sky.','Máy bay đi trên trời.'],tt:['A helicopter goes in the sky.','Trực thăng đi trên trời.'],bus:['A bus goes on the road.','Xe buýt đi trên đường.'],tai:['A truck goes on the road.','Xe tải đi trên đường.'],th:['A boat goes in the water.','Thuyền đi dưới nước.']},pr:['You put them all in the right place!','Con đặt đúng chỗ hết rồi!']}},
 {t:'lam',n:'Ôn Unit 4: "It has wings. It can fly."',bg:W,cast:[],props:[A('chim','chim',20,34,{w:13}),A('ca','ca',50,8,{w:13,on:'nen'}),A('ech','ech',80,8,{w:12,on:'nen'})],
  do:{k:'pick',opts:['chim','ca','ech'],sk:'L2.W.ANIM.04',lab:[['That is the bird.','Đó là chú chim.'],['That is the fish: it has no wings.','Đó là con cá: nó không có cánh.'],['That is the frog: it has no wings.','Đó là chú ếch: nó không có cánh.']],rounds:[
   {ok:'chim',c:'has:wings',ask:['Who has wings, and can fly?','Bạn nào có cánh và bay được?'],pr:['The bird has wings: it can fly!','Chú chim có cánh: nó bay được!']},
   {ok:'ca',c:'can:swim',ask:['And who can swim, like our boat?','Còn bạn nào bơi được, giống thuyền của mình?'],lab:[['The bird flies.','Chú chim thì bay.'],null,['The frog can swim too, but find the one with a tail!','Chú ếch cũng bơi được, nhưng con tìm bạn có cái đuôi nhé!']],oks:['ca','ech'],pr:['Yes, it can swim!','Đúng rồi, bạn ấy bơi được!']}]}},
 {t:'lam',n:'Mới phụ: wheels, wings, engine; "It has wings."',bg:'trang-so',cast:[],props:[A('xe','xe-buyt',50,22,{w:50})],
  do:[{k:'pick',cards:[['do/banh-xe'],['do/canh'],['do/dong-co']],rowAt:'top',sk:SK.t4,lab:[['Those are wheels.','Đó là bánh xe.'],['Those are wings.','Đó là cánh.'],['That is an engine.','Đó là động cơ.']],rounds:[
    {ok:0,c:'part:wheels',ask:['A bus has *wheels*: they go round and round. Tap the wheels!','Xe buýt có “wheels”, bánh xe: chúng quay tròn, quay tròn. Con chạm vào bánh xe nhé!'],pr:['It has wheels!','Nó có bánh xe!']},
    {ok:1,c:'part:wings',pre:[['par',[['art','xe','do/may-bay'],['mv','xe',50,22,1]]],['sfx','jet']],ask:['A plane has *wings*, so it can fly. Tap the wings!','Máy bay có “wings”, đôi cánh, nên nó bay được. Con chạm vào đôi cánh nhé!'],pr:['It has wings!','Nó có cánh!']},
    {ok:2,c:'part:engine',pre:[['par',[['art','xe','do/thuyen-mo'],['mv','xe',50,22,1]]],['sfx','putt']],ask:['Our boat has an *engine*: putt, putt, it makes the boat go. Tap the engine!','Thuyền của mình có “engine”, động cơ: bạch bạch, nó làm thuyền chạy. Con chạm vào động cơ nhé!'],pr:['It has an engine!','Nó có động cơ!']}]},
   {k:'mic',who:'Ben',model:['It has wings.','Nó có cánh.'],kws:['wings','has'],x:50,b:92,sk:SK.t4,pre:[['par',[['art','xe','do/may-bay'],['mv','xe',50,14,1]]]]}]},
 {t:'doc',n:'Bánh xe cho đường, cánh cho trời',bg:W,de:'các bạn ngồi trong thuyền',cast:[...CREW],props:[...BOAT,PIPB('pip-vui')],
  say:[['Lam','Wheels roll on the road, and wings fly in the sky!','Bánh xe thì lăn trên đường, còn cánh thì bay trên trời!'],['Ben','And our boat needs no wheels at all.','Còn thuyền của mình thì chẳng cần bánh xe nào cả.']]},
 {t:'xem',n:'Cảnh hài: gió trực thăng làm Polly xoay tít',funny:1,bg:W,cast:[['Polly',50,34,{w:9,z:4,on:'th'}]],props:[A('th','thuyen-mo',50,8,{w:70,z:2,on:'nen'}),A('tt','truc-thang',-20,62,{w:28})],
  anim:[['par',[['sfx','chop'],['mv','tt',50,62,1200,{ease:'ease-out'}]]],['par',[['sfx','whoosh'],['rot','polly',720,1200],['mv','polly',50,46,1200]]],['par',[['sfx','chop'],['mv','tt',124,66,1200,{ease:'ease-in'}]]],['par',[['rot','polly',720,200],['mv','polly',50,34,400]]],
   ['mv','polly',44,34,300],['mv','polly',56,34,300],['mv','polly',50,34,300],['say','P','I am a helicopter!','Tớ là trực thăng!'],['sfx','giggle']],end:[['polly',50,34]]},
 {t:'lam',n:'Ôn Unit 5: tả tranh bằng hai câu',bg:W,cast:[],props:[A('mb','may-bay',50,60,{w:40}),A('th','thuyen',50,7,{w:36,on:'nen'})],
  do:[{k:'mic',who:'Lam',model:['I see a plane.','Mình thấy một chiếc máy bay.'],kws:['plane','see'],x:16,b:44,sk:'L2.E.LS.07'},
   {k:'mic',who:'Lam',model:['It is in the sky.','Nó ở trên trời.'],kws:['sky'],x:16,b:44,sk:'L2.E.LS.07'}]},
 {t:'lam',n:'Ôn Unit 5: chữ đầu của nest và kite',bg:W,cast:[],props:[A('to','to',26,9,{w:18,on:'nen'}),A('chim','chim',26,20,{w:9,on:'to',z:3}),A('dieu','dieu',76,34,{w:14})],
  do:{k:'pick',cards:[['ltr:i'],['ltr:n'],['ltr:o'],['ltr:k']],rowAt:'top',sk:'L2.E.PH.10',lab:[['That letter is for insect.','Chữ đó là chữ đầu của “insect”.'],['That letter is for nest.','Chữ đó là chữ đầu của “nest”.'],['That letter is for orange.','Chữ đó là chữ đầu của “orange”.'],['That letter is for kite.','Chữ đó là chữ đầu của “kite”.']],rounds:[
   {ok:1,c:'ltr:n',ask:['A bird floats by in its *nest*. Tap the first letter of nest!','Một chú chim trôi ngang qua trong cái “nest”, cái tổ. Con chạm vào chữ đầu của “nest” nhé!'],pr:['Nest starts with n!','“Nest” bắt đầu bằng chữ “n”!']},
   {ok:3,c:'ltr:k',ask:['And a *kite* flies in the sky. Tap the first letter of kite!','Còn một con “kite”, con diều, đang bay trên trời. Con chạm vào chữ đầu của “kite” nhé!'],pr:['Kite starts with k!','“Kite” bắt đầu bằng chữ “k”!']}]}},
 {t:'doc',n:'Nắng chiều, sông rộng dần',bg:W,de:'các bạn ngồi trong thuyền',cast:[...CREW],props:[...BOAT,PIPB('pip')],
  say:[['C','The afternoon sun turns orange, and the river grows wide.','Nắng chiều ngả màu cam, và dòng sông rộng dần ra.'],['Ben','I can see the dock: we are nearly there!','Mình thấy bến cảng rồi: sắp tới nơi rồi!']]},
 {t:'doc',n:'Từ bến cảng lên vịnh là một con dốc',bg:'ben-cang',cast:[...KIDS],props:[pip(52,'pip-so')],
  say:[['C','But from the dock to the bay, the road climbs a big hill.','Nhưng từ bến cảng tới vịnh, con đường phải leo một ngọn đồi lớn.'],['Lam','How will we get up there before sunset?','Làm sao mình lên tới đó trước khi mặt trời lặn?']]},
 sign('ben-cang-tron','chiếc máy bay','Polly gives you the ticket of the sky.','Polly tặng con tấm vé của bầu trời.'),
]}; })();
