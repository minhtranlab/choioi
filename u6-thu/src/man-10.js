/* MÀN 10 · Đêm Đom Đóm (The Firefly Night) — màn ôn: 5 trạm; 3 trạm luôn có (thứ tự chuyến đi và "I go home by ___" · đường, nước, trời và 12 chữ ·
   đếm tiếp tới 20 và "I feel proud"), 2 trạm chọn theo dữ liệu của bé (những điều bé chọn sai nhiều nhất trong Màn 0–9; chưa có dữ liệu:
   gộp đến 10 + phần còn thiếu). Cuối: hát "The Wheels on the Bus", tấm vé cuối cùng, Sổ Vé còn trang trắng (để ngỏ cho "My Book" của Unit 7). */
(()=>{ const {A,pip,SK}=U6.H, N='vinh-dem', T='vinh-dem-tron', KIDS=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]], PG=['Polly',48,4,{w:8}], TEAM=[...KIDS,PG], MUM=['me','do/me-pip-vui',84,4,30,{z:2}], PIP=pip(64,'pip-vui',{w:12});
 const ff=(id,x,b,o)=>A(id,'dom-dom',x,b,{w:7,...(o||{})}), X5=[14,32,50,68,86];
 const wg=(id,c,x,o)=>A(id,'toa-nho-'+c,x,10.5,{w:10.6,on:'nen',...(o||{})});
 const CARD=(id,art,x,b)=>[id,'ve:do/'+art,x,b,18,{on:'*',z:3}];
 const POOL={
  ten:{keys:['add:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: gộp 6 và 3 đom đóm',bg:T,cast:[],props:[...[0,1,2,3,4,5].map(i=>ff('a'+(i+1),12+(i%3)*11,i<3?8:26,{w:9})),...[0,1,2].map(i=>ff('b'+(i+1),66+i*11,8,{w:9}))],
   do:{k:'count',ids:['a1','a2','a3','a4','a5','a6','b1','b2','b3'],sk:SK.add5,c:'add:6+3',cmd:['Six fireflies here, and three fireflies there. Tap each one, and count them all!','Bên này sáu con đom đóm, bên kia ba con. Con chạm vào từng con và đếm tất cả nhé!'],pr:['Six and three make nine!','Sáu với ba là chín!']}})},
  hide:{keys:['hide:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: 5 đom đóm, thấy 2, mấy con trốn trong lọ',bg:T,de:'đom đóm chui vào lọ',cast:[],props:[A('lo','lo',70,5,{w:16,z:3}),...[0,1,2,3,4].map(i=>ff('f'+(i+1),14+i*9.4,10,{w:8}))],
   do:{k:'pick',cards:[['num:2'],['num:3'],['num:4']],rowAt:'top',ok:1,sk:SK.add6,c:'hide:5-2',replay:1,pre:[['par',[['mv','f3',68,12,700,{arc:10}],['mv','f4',70,10,800,{arc:12}],['mv','f5',72,12,900,{arc:14}],['sfx','twinkle']]],['par',[['hide','f3'],['hide','f4'],['hide','f5']]]],
    ask:['Five fireflies play hide and seek. I see two: how many are hiding in the jar?','Năm con đom đóm chơi trốn tìm. Mình thấy hai con: mấy con đang trốn trong lọ?'],lab:[['Two is what I see. How many do I not see?','Hai là số con mình thấy. Còn mấy con mình không thấy?'],null,['Four is too many. Two are out here!','Bốn thì nhiều quá. Có hai con ở ngoài này rồi!']],
    pr:['Three were hiding: two and three make five!','Ba con đang trốn: hai với ba là năm!'],then:[['par',[['show','f3'],['show','f4'],['show','f5'],['sfx','twinkle']]]]}})},
  names:{keys:['name:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: tên xe',bg:T,cast:[],props:[],
   do:{k:'pick',cards:[['do/truc-thang'],['do/dau-tau'],['do/thuyen'],['do/xe-tai']],rowAt:'top',optCls:'wide',sk:SK.t2,lab:[['That is the helicopter.','Đó là trực thăng.'],['That is the train.','Đó là tàu hoả.'],['That is the boat.','Đó là chiếc thuyền.'],['That is the truck.','Đó là xe tải.']],rounds:[
    {ok:1,c:'name:train',ask:['Mum wants to know every ride. Which one is the train?','Mẹ Pip muốn biết từng chiếc xe. Hình nào là tàu hoả?'],pr:['You found the train!','Con tìm ra tàu hoả rồi!']},
    {ok:3,c:'name:truck',ask:['Which one is the truck?','Hình nào là xe tải?'],pr:['You found the truck!','Con tìm ra xe tải rồi!']},
    {ok:0,c:'name:helicopter',ask:['And which one is the helicopter?','Còn hình nào là trực thăng?'],pr:['You found the helicopter!','Con tìm ra trực thăng rồi!']}]}})},
  speed:{keys:['fast','slow'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: nhanh, chậm',bg:T,cast:[],props:[A('em','pip-em',10,4,{w:11}),ff('dd',10,40,{w:9})],
   do:{k:'pick',opts:['em','dd'],sk:SK.t3,lab:[['The little one is slow.','Em Pip đi chậm.'],['The firefly is fast.','Đom đóm bay nhanh.']],rounds:[
    {ok:'dd',c:'fast',replay:1,pre:[['par',[['mv','em',10,4,1],['mv','dd',10,40,1]]],['wait',250],['par',[['mv','em',32,4,2200,{ease:'linear'}],['mv','dd',88,40,900,{ease:'ease-in'}],['sfx','twinkle']]]],ask:['A race on the sand! Which one is *fast*?','Thi chạy trên bãi cát! Bạn nào *nhanh*?'],pr:['The firefly is fast!','Đom đóm bay nhanh!']},
    {ok:'em',c:'slow',ask:['And which one is *slow*?','Còn bạn nào *chậm*?'],pr:['The little one is slow!','Em Pip đi chậm!']}]}})},
  where:{keys:['on:','in:','where:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: xe nào đi ở đâu',bg:'ba-noi',cast:[],props:[['zs','zone',50,66,70,{ar:3.6}],['zr','zone',24,5,40,{ar:2.3}],['zw','zone',76,5,40,{ar:2.3}],A('tt','truc-thang',22,38,{w:16}),A('th','thuyen-mo',50,38,{w:18}),A('oto','o-to',78,38,{w:15})],
   do:{k:'drag',items:[['tt','zs'],['th','zw'],['oto','zr']],at:{tt:[50,70],oto:[24,7],th:[76,8]},sk:SK.t3,c:'where:3',cmd:['A game on Mum’s sand map: on the road, in the water, or in the sky? Put each one where it goes!','Trò chơi trên bản đồ cát của mẹ Pip: trên đường, dưới nước hay trên trời? Con đặt mỗi chiếc về đúng chỗ nhé!'],
    bad:{tt:['A helicopter goes in the sky.','Trực thăng đi trên trời.'],oto:['A car goes on the road.','Ô tô đi trên đường.'],th:['A boat goes in the water.','Thuyền đi dưới nước.']},pr:['You put them all in the right place!','Con đặt đúng chỗ hết rồi!']}})},
  parts:{keys:['part:','has:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: wheels, wings, engine',bg:T,cast:[],props:[A('xe','may-bay',50,30,{w:50})],
   do:{k:'pick',cards:[['do/banh-xe'],['do/canh'],['do/dong-co']],rowAt:'top',sk:SK.t4,lab:[['Those are wheels.','Đó là bánh xe.'],['Those are wings.','Đó là cánh.'],['That is an engine.','Đó là động cơ.']],rounds:[
    {ok:1,c:'part:wings',ask:['Pip draws a plane in the sand. What does a plane fly with? Tap the wings!','Pip vẽ một chiếc máy bay lên cát. Máy bay bay bằng gì? Con chạm vào đôi cánh nhé!'],pr:['It has wings!','Nó có cánh!']},
    {ok:0,c:'part:wheels',pre:[['par',[['art','xe','do/xe-buyt'],['mv','xe',50,6,1]]]],ask:['And what does a bus roll on? Tap the wheels!','Còn xe buýt lăn bằng gì? Con chạm vào bánh xe nhé!'],pr:['It has wheels!','Nó có bánh xe!']}]}})},
  trip:{keys:['trip:','retell:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: đầu tiên, tiếp theo, cuối cùng',bg:T,de:'tấm vé đặt trên hòn đá',cast:[],props:[['s1','da:1',24,5,17,{}],['s2','da:2',50,5,17,{}],['s3','da:3',76,5,17,{}],CARD('c2','dau-tau',20,64),CARD('c3','thuyen',50,64),CARD('c1','xe-buyt',80,64)],
   do:{k:'drag',items:[['c1','s1'],['c2','s2'],['c3','s3']],at:{c1:[24,23],c2:[50,23],c3:[76,23]},sk:SK.pos6,c:'trip:order',cmd:['The little ones mixed up the tickets. Put them back: first the bus, next the train, last the boat.','Các em Pip làm lộn mấy tấm vé rồi. Con xếp lại nhé: đầu tiên xe buýt, tiếp theo tàu hoả, cuối cùng thuyền.'],
    bad:{c1:['The bus came first.','Xe buýt là chặng đầu tiên.'],c2:['The train came next.','Tàu hoả là chặng tiếp theo.'],c3:['The boat came last.','Thuyền là chặng cuối cùng.']},pr:['You put the trip in order!','Con xếp đúng thứ tự chuyến đi rồi!']}})},
  write:{keys:['write:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: viết số 8 cho tấm vé cuối cùng',bg:'ve-to',cast:[],props:[],
   do:{k:'write',ch:'8',at:[60,50],size:66,sk:SK.n16,c:'write:8',cmd:['The last ticket has no number yet. Start at the green dot, and write *eight*!','Tấm vé cuối cùng chưa có số. Con bắt đầu từ chấm xanh và viết số *tám* nhé!'],pr:['You wrote the number eight!','Con viết được số tám rồi!']}})},
  equal:{keys:['equal','unequal'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: chia 6 đom đóm vào hai lọ cho bằng nhau',bg:T,de:'đom đóm trong lọ',cast:[],props:[A('p1','lo',22,5,{w:20,z:2}),A('p2','lo',78,5,{w:20,z:2}),...[0,1,2,3,4,5].map(i=>ff('g'+(i+1),36+(i%3)*14,i<3?64:50,{w:8,on:'*',z:4}))],
   do:{k:'share',items:['g1','g2','g3','g4','g5','g6'],plates:['p1','p2'],names:[['The first jar','Lọ thứ nhất'],['the second jar','lọ thứ hai']],numUp:42,lift:6,spread:5,sk:SK.grp4,c:'equal:6',
    cmd:['Two jars, six fireflies. Make the two jars *equal*!','Hai cái lọ, sáu con đom đóm. Con chia cho hai lọ *bằng nhau* nhé!'],pr:['Three and three: equal!','Ba và ba: bằng nhau!']}})},
  blocks:{keys:['roll','stack','shape3'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: cái nào lăn, cái nào chồng được',bg:T,cast:[],props:[],
   do:{k:'pick',cards:[['do/dua-hau'],['do/hop'],['do/lon']],rowAt:'top',sk:SK.sh7,rounds:[
    {ok:1,c:'roll:no',ask:['Gifts from the truck! Which one *cannot* roll?','Quà từ xe tải đây! Cái nào *không* lăn được?'],lab:[['The watermelon rolls.','Quả dưa hấu lăn được.'],null,['The can rolls on its side.','Cái lon nằm nghiêng thì lăn được.']],pr:['The box cannot roll: it has flat sides!','Cái hộp không lăn được: các mặt của nó phẳng!']},
    {ok:0,c:'stack:no',ask:['And which one *cannot* stack?','Còn cái nào *không* chồng lên được?'],lab:[null,['Boxes stack well: they are flat.','Hộp chồng lên nhau rất dễ: chúng phẳng mà.'],['A can stands on its flat end: it can stack.','Cái lon đứng trên mặt phẳng của nó: nó chồng lên được.']],pr:['The round watermelon cannot stack!','Quả dưa hấu tròn không chồng lên được!']}]}})},
  because:{keys:['because:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: because',bg:T,cast:[],props:[A('dua','dua-hau',30,5,{w:14}),A('hop','hop',70,5,{w:14})],
   do:[{k:'pick',cards:[['do/bong'],['do/m-vuong']],rowAt:'top',ok:0,sk:SK.ls9,c:'because:round',ask:['Why does the watermelon roll: because it is round, or because it is flat?','Vì sao quả dưa hấu lăn: vì nó tròn, hay vì nó phẳng?'],lab:[null,['Flat things do not roll.','Thứ phẳng thì không lăn.']],pr:['It rolls because it is round!','Nó lăn vì nó tròn!']},
    {k:'mic',who:'Ben',model:['Because it is round.','Vì nó tròn.'],kws:['because','round'],x:50,b:56,sk:SK.ls9}]})},
 };
 const ORDER=['ten','hide','names','speed','where','parts','trip','write','equal','blocks','because'], group=c=>ORDER.find(g=>POOL[g].keys.some(k=>k.endsWith(':')?String(c).startsWith(k):(c===k||String(c).startsWith(k+':'))));
 const HEAD=[
 {t:'doc',n:'Đêm xuống trên vịnh',bg:N,cast:TEAM,props:[PIP,MUM,ff('f1',20,64),ff('f2',44,72),ff('f3',70,62)],pre:[['sfx','twinkle']],
  say:[['C','Night falls on Fern Cove, and the fireflies light up.','Đêm xuống trên Vịnh Dương Xỉ, và đom đóm thắp sáng.'],['P','Mum says: every light is a little game!','Mẹ Pip bảo: mỗi đốm sáng là một trò chơi nhỏ!']]},
 {t:'lam',n:'Trạm 1 · kể lại bốn chặng theo thứ tự; "I go home by ___."',bg:T,cast:[],props:[CARD('c3','thuyen',14,10),CARD('c1','xe-buyt',38,10),CARD('c4','xe-tai',62,10),CARD('c2','dau-tau',86,10)],
  do:[{k:'order',ids:['c1','c2','c3','c4'],keepMark:1,sk:SK.pos6,c:'trip:four',cmd:['Tell Mum the whole trip. Tap the four tickets in order!','Con kể cho mẹ Pip nghe cả chuyến đi nhé. Con chạm bốn tấm vé theo đúng thứ tự!'],each:{c1:['First, by bus.','Đầu tiên, đi xe buýt.'],c2:['Next, by train.','Tiếp theo, đi tàu hoả.'],c3:['Then, by boat.','Sau đó, đi thuyền.'],c4:['Last, by truck.','Cuối cùng, đi xe tải.']},
    bad:['Think of our trip: bus, train, boat, truck.','Con nhớ lại chuyến đi nhé: xe buýt, tàu hoả, thuyền, xe tải.'],pr:['You told the whole trip in order!','Con kể đúng thứ tự cả chuyến đi rồi!']},
   {k:'like',items:[['c1','bus','xe buýt'],['c2','train','tàu hoả'],['c3','boat','thuyền'],['c4','truck','xe tải']],frame:['I go home by {x}.','Con về nhà bằng {x}.'],auto:1,sk:SK.t5,c:'goby:home',x:50,b:90,cmd:['Tap the ride you like best for the way home!','Con chạm vào chiếc xe con thích nhất cho đường về nhé!']}]},
 {t:'xem',n:'Các em Pip đuổi theo đom đóm',bg:T,cast:[],props:[...[0,1,2].map(i=>['e'+i,'do/pip-em',16+i*14,4,10,{z:3}]),ff('f1',30,40),ff('f2',52,52),ff('f3',76,44)],
  anim:[['par',[['mv','f1',60,56,900],['mv','e0',40,4,900],['sfx','twinkle']]],['par',[['mv','f2',20,46,900],['mv','e1',28,4,900]]],['par',[['mv','f3',50,60,900],['mv','e2',64,4,900],['sfx','twinkle']]],['say','C','The little ones chase the lights, round and round.','Các em Pip đuổi theo những đốm sáng, vòng quanh vòng quanh.'],['par',[['cls','e0','u6hop',600],['cls','e1','u6hop',600],['cls','e2','u6hop',600],['sfx','giggle']]]]},
 {t:'doc',n:'Đốm sáng viết chữ',bg:N,cast:TEAM,props:[PIP,MUM],
  say:[['Lam','Look: the fireflies sit on the letter signs from the road!','Nhìn kìa: đom đóm đậu lên mấy tấm biển chữ mang về từ con đường!'],['C','Time for the next little game.','Tới trò chơi nhỏ tiếp theo rồi.']]},
 {t:'lam',n:'Trạm 2 · trên đường, dưới nước, trên trời; 12 chữ',bg:T,cast:[],props:[],
  do:[{k:'pick',cards:[['do/may-bay'],['do/thuyen'],['do/xe-buyt']],rowAt:'top',optCls:'wide',sk:SK.t3,lab:[['A plane goes in the sky.','Máy bay đi trên trời.'],['A boat goes in the water.','Thuyền đi dưới nước.'],['A bus goes on the road.','Xe buýt đi trên đường.']],rounds:[
    {ok:1,c:'in:water',ask:['Which one goes in the water?','Chiếc nào đi dưới nước?'],pr:['The boat goes in the water!','Thuyền đi dưới nước!']},
    {ok:0,c:'in:sky',ask:['Which one goes in the sky?','Chiếc nào đi trên trời?'],pr:['The plane goes in the sky!','Máy bay đi trên trời!']},
    {ok:2,c:'on:road',ask:['And which one goes on the road?','Còn chiếc nào đi trên đường?'],pr:['The bus goes on the road!','Xe buýt đi trên đường!']}]},
   {k:'pick',cards:[['ltr:t'],['ltr:p'],['ltr:s'],['ltr:d']],rowAt:'top',sk:SK.ph11,lab:[['That letter is for truck.','Chữ đó là chữ đầu của “truck”.'],['That letter is for Pip.','Chữ đó là chữ đầu của “Pip”.'],['That letter is for sea.','Chữ đó là chữ đầu của “sea”.'],['That letter is for dinosaur.','Chữ đó là chữ đầu của “dinosaur”.']],rounds:[
    {ok:1,c:'ltr:p',ask:['Now letters! Tap the first letter of *Pip*.','Giờ tới chữ! Con chạm vào chữ đầu của “Pip” nhé.'],pr:['Pip starts with p!','“Pip” bắt đầu bằng chữ “p”!']},
    {ok:3,c:'ltr:d',ask:['Pip is a little *dinosaur*. Tap the first letter of dinosaur!','Pip là một chú “dinosaur”, khủng long con. Con chạm vào chữ đầu của “dinosaur” nhé!'],pr:['Dinosaur starts with d!','“Dinosaur” bắt đầu bằng chữ “d”!']},
    {ok:0,c:'ltr:t',ask:['And tap the first letter of *truck*!','Còn chữ đầu của “truck”, con chạm vào nhé!'],pr:['Truck starts with t!','“Truck” bắt đầu bằng chữ “t”!']}]}]},
 ];
 const MID=[{t:'doc',n:'Thêm đom đóm bay lên',bg:N,cast:TEAM,props:[PIP,MUM],
  say:[['Na','More and more lights: I cannot count them all!','Đốm sáng mỗi lúc một nhiều: mình đếm không xuể!'],['C','Yes, you can: we know the numbers after ten.','Đếm được chứ: mình biết các số sau số mười rồi mà.']]}];
 const TAIL=[
 {t:'lam',n:'Trạm 5 · đếm tiếp từ 11 tới 20; "I feel proud."',bg:T,cast:[],props:[...Array(10).keys()].map(i=>ff('l'+(i+1),X5[i%5],i<5?44:14,{w:9,hide:1})),
  pre:[['par',[...Array(10).keys()].map(i=>['seq',[['wait',i*90],['show','l'+(i+1)]]])]],
  do:[{k:'count',from:10,ids:[...Array(10).keys()].map(i=>'l'+(i+1)),sk:SK.n15,c:'count:11-20',cmd:['Ten fireflies are in the jar already. Tap each new one, and count on from eleven!','Trong lọ đã có mười con đom đóm rồi. Con chạm vào từng con mới và đếm tiếp từ mười một nhé!'],pr:['You counted all the way to twenty!','Con đếm được tới tận hai mươi!']},
   {k:'mic',who:'Lam',pre:[['say','Lam','We got Pip home before sunset.','Tụi mình đưa được Pip về nhà trước khi mặt trời lặn.']],model:['I feel proud.','Mình thấy tự hào.'],kws:['proud','feel'],x:50,b:88,sk:'L2.E.LS.03'}]},
 {t:'lam',n:'Hát: The Wheels on the Bus',bg:N,cast:TEAM,props:[PIP,MUM],
  do:{k:'body',ms:12500,cmd:['Sing with us, and roll your arms like wheels!','Con hát cùng cả đội và quay hai tay như bánh xe nhé!'],
   anim:[['par',[['seq',[['say','C','The wheels on the bus go round and round, round and round, round and round.','“The wheels on the bus go round and round, round and round, round and round.”',{gap:0}],['say','C','The wheels on the bus go round and round, all through the town!','“The wheels on the bus go round and round, all through the town!”',{gap:0}]]],
     ['seq',[1,2,3,4,5,6].map(i=>['seq',[['par',[['cls','lam','u6hop',500],['cls','na','u6hop',500],['cls','ben','u6hop',500],['cls','pip','u6hop',500]]],['wait',900],...(i===5?[['sfx','beep']]:[])]])]]]],
   pr:['You sang and rolled with everyone!','Con hát và quay tay cùng mọi người rồi!']}},
 {t:'doc',n:'Sổ Vé còn những trang trắng',bg:N,cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15,pose:'cam-do'}],PG],props:[PIP,MUM,['so','do/so-ve',36,10.5,5.6,{z:4,on:'ben'}]],
  say:[['Ben','The Ticket Book is full of tickets, but the last pages are still empty.','Sổ Vé đã đầy vé, nhưng mấy trang cuối vẫn còn trắng.'],['C','What will go on them: tomorrow will tell.','Rồi sẽ có gì trên những trang ấy: ngày mai sẽ biết.']]},
 {t:'lam',n:'Tấm vé cuối cùng: Đêm Đom Đóm; bé ký tên mình',bg:T,cast:[['Ben',12,4,{w:15,pose:'cam-do'}],['Na',27,4,{w:15}],['Lam',73,4,{w:15,dir:'trai'}]],props:[['so','do/so-ve',12,10.5,5.6,{z:4,on:'ben'}],pip(88,'pip-vui',{w:13})],
  say:[['C','Polly gives you the last ticket: the Firefly Night.','Polly tặng con tấm vé cuối cùng: Đêm Đom Đóm.']],do:{k:'sign'}},
 {t:'xem',n:'Pip ngủ bên mẹ dưới trời đom đóm',bg:N,cast:TEAM,props:[['pip','do/pip-vui',64,4,12,{z:3}],MUM,ff('f1',24,74,{hide:1}),ff('f2',50,68,{hide:1}),ff('f3',74,76,{hide:1}),ff('f4',38,60,{hide:1})],
  anim:[['par',[['sfx','twinkle'],['show','f1'],['show','f3']]],['wait',500],['par',[['sfx','twinkle'],['show','f2'],['show','f4']]],['wait',600],['say','C','Pip yawns, and curls up next to Mum.','Pip ngáp rồi cuộn mình nằm cạnh mẹ.'],
   ['art','pip','do/pip-ngu'],['sfx','snore'],['wait',700],['say','C','Good night, Pip: you got home in time.','Chúc Pip ngủ ngon: Pip đã về nhà kịp lúc.']],end:[['pip',null,null,{art:'do/pip-ngu'}],['f1',null,null,{hide:false}],['f2',null,null,{hide:false}],['f3',null,null,{hide:false}],['f4',null,null,{hide:false}]]},
 {t:'doc',n:'Hẹn ngày mai',bg:N,cast:TEAM,props:[['pip','do/pip-ngu',64,4,12,{z:3}],MUM,ff('f1',24,74),ff('f2',50,68),ff('f3',74,76),ff('f4',38,60)],
  say:[['P','Mum says: what a journey, you should put it in a book!','Mẹ Pip bảo: chuyến đi hay quá, các con nên làm thành một cuốn sách!'],['C','A book: that is a story for tomorrow.','Một cuốn sách: đó là chuyện của ngày mai.']]},
 ];
U6.L[10]={key:'dem-dom-dom',en:'The Firefly Night',vi:'Đêm Đom Đóm',bg0:'vinh-dem',
 clue:['ve:do/dom-dom','The last ticket: the Firefly Night!','Tấm vé cuối cùng: Đêm Đom Đóm!'],
 bye:[['C','Good night, Fern Cove!','Chúc Vịnh Dương Xỉ ngủ ngon!']],
 pool:ORDER,
 /** the two more stations: what this child got wrong most often (all=true: every station, for the lists of lines) */
 build(L,all){ if(U6.q&&U6.q.get('tram')==='all') all=true; const miss={}; try{ for(const a of (u6S().att||[]).slice(-500)) if(!a.ok){ const g=group(a.c); if(g) miss[g]=(miss[g]||0)+1 } }catch(e){}
  const by=ORDER.slice().sort((a,b)=>(miss[b]||0)-(miss[a]||0)||ORDER.indexOf(a)-ORDER.indexOf(b)), pick=all?ORDER:by.slice(0,2);
  L.chosen=pick; L.miss=miss; const st=pick.map((g,i)=>{ const P=POOL[g].page(); P.n=(all?'':'Trạm '+(3+i)+' · ')+P.n; P.station=g; return P });
  L.pages=[...HEAD,st[0],...MID,...st.slice(1),...TAIL] },
 pages:[] }; U6.L[10].build(U6.L[10]); })();
