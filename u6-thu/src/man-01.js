/* MÀN 1 · Ngã tư (The Crossroads)
   ⭐ nhanh / chậm: "It is fast. It is slow." · ➕ truck; "It goes on the road."
   🔁 car, bus, bike, motorbike · first, next, last · đếm lùi từ 5 (Unit 4) · mẫu AB (Unit 5) · to tiếng / khẽ (Unit 2) */
(()=>{ const {A,KIDS,pip,SK,sign}=U6.H, P='pho', T='pho-tron', X='nga-tu', DEN=A('den','den-do',90,34.5,{w:5,on:'nen',z:0});
 const race=(slow,fast,x0,x1)=>[['par',[['mv',slow,x0,5,1],['mv',fast,x0,5,1]]],['wait',250],['par',[['mv',slow,x0+(x1-x0)*.3,5,2200,{ease:'linear'}],['mv',fast,x1,5,900,{ease:'ease-in'}]]]];
 const CARD=(id,art,x,b)=>[id,'ve:do/'+art,x,b,18,{on:'nen'}];
U6.L[1]={key:'nga-tu',en:'The Crossroads',vi:'Ngã tư',bg0:'nga-tu',
 clue:['ve:do/xe-tai','A ticket for the Ticket Book: the truck!','Một tấm vé cho Sổ Vé: chiếc xe tải!'],
 bye:[['C','Next, we get on the bus.','Tiếp theo, mình lên xe buýt nhé.']],
 pages:[
 {t:'doc',n:'Đi bộ ra trạm xe buýt',bg:P,go:1,cast:[...KIDS],props:[pip(52,'pip-o')],
  say:[['C','The team walks down the street to the bus stop.','Cả đội đi bộ dọc con phố ra trạm xe buýt.'],['C','So many things on the road: Pip looks left and right!','Trên đường bao nhiêu là xe: Pip hết nhìn bên trái lại nhìn bên phải!']]},
 {t:'lam',n:'Ôn Màn 0: motorbike, car, bus',bg:T,cast:[],props:[A('may','xe-may',12,5),A('bus','xe-buyt',42,5,{w:36}),A('oto','o-to',75,5),A('dap','xe-dap',93,5)],
  do:{k:'pick',opts:['may','bus','oto','dap'],sk:SK.t1,lab:[['That is the motorbike.','Đó là chiếc xe máy.'],['That is the bus.','Đó là chiếc xe buýt.'],['That is the car.','Đó là chiếc ô tô.'],['That is the bike.','Đó là chiếc xe đạp.']],rounds:[
   {ok:'may',c:'name:motorbike',ask:['Pip wants to know them all. Which one is the motorbike?','Pip muốn biết hết tên các xe. Xe nào là xe máy?'],pr:['You found the motorbike!','Con tìm ra chiếc xe máy rồi!']},
   {ok:'oto',c:'name:car',ask:['And which one is the car?','Còn xe nào là ô tô?'],pr:['You found the car!','Con tìm ra chiếc ô tô rồi!']}]}},
 {t:'doc',n:'Đèn đỏ: dừng lại',bg:X,cast:[...KIDS],props:[pip(52),DEN],
  say:[['C','At the crossroads, the light is red.','Tới ngã tư, đèn đang đỏ.'],['Na','Red means stop, Pip!','Đèn đỏ là dừng lại, Pip ơi!']]},
 {t:'lam',n:'Ôn Unit 4: đếm lùi từ 5 cùng đèn đỏ',bg:'nga-tu-tron',cast:[],props:[A('den','den-do',92,34.5,{w:9,on:'nen',z:0}),...[3,5,1,4,2].map((n,i)=>['n'+n,'dem:'+n,10+i*16,8,11,{}])],
  do:{k:'order',ids:['n5','n4','n3','n2','n1'],sk:'L2.M.NUM.11',c:'back:5',cmd:['The red light counts back. Tap five, four, three, two, one!','Đèn đỏ đang đếm lùi. Con chạm năm, bốn, ba, hai, một nhé!'],
   each:{n5:['Five.','Năm.'],n4:['Four.','Bốn.'],n3:['Three.','Ba.'],n2:['Two.','Hai.'],n1:['One.','Một.']},bad:['Count back: which number comes next?','Đếm lùi nhé: số nào tiếp theo?'],
   done:[['art','den','do/den-xanh'],['sfx','ding']],pr:['Green light: now we can go!','Đèn xanh rồi: giờ mình đi được rồi!']}},
 {t:'lam',n:'Mới phụ: truck; ôn to tiếng / khẽ; "It goes on the road."',bg:T,cast:[],props:[A('tai','xe-tai',24,5),A('oto','o-to',62,5),A('dap','xe-dap',88,5)],
  do:[{k:'pick',opts:['tai','oto','dap'],lab:[['That is the truck.','Đó là chiếc xe tải.'],['That is the car.','Đó là chiếc ô tô.'],['That is the bike.','Đó là chiếc xe đạp.']],rounds:[
    {ok:'tai',sk:SK.t2,c:'name:truck',pre:[['sfx','horn']],ask:['Honk, this big one is a *truck*: it carries heavy things. Tap the truck!','Bim bim, chiếc xe to này là “truck”, xe tải: nó chở đồ nặng. Con chạm vào xe tải nhé!'],pr:['You found the truck!','Con tìm ra chiếc xe tải rồi!']},
    {ok:'dap',sk:'L2.W.BODY.05',c:'quiet',ask:['The truck is loud. Which one is quiet?','Xe tải kêu to. Xe nào đi khẽ?'],lab:[['The truck is loud!','Xe tải kêu to lắm!'],['The car is not so quiet.','Ô tô không khẽ lắm đâu.'],null],pr:['The bike is quiet!','Xe đạp đi rất khẽ!']}]},
   {k:'mic',who:'Lam',model:['It goes on the road.','Nó đi trên đường.'],kws:['road','goes'],x:58,b:87,sk:SK.t3}]},
 {t:'xem',n:'Cảnh hài: xe tải bấm còi, Pip kêu đáp lại',funny:1,bg:T,cast:[['Polly',92,4,{w:8}]],props:[A('tai','xe-tai',22,5),pip(64,'pip-o')],
  anim:[['par',[['sfx','horn'],['cls','tai','u6hop',600]]],['wait',300],['par',[['sfx','pip'],['cls','pip','u6hop',600],['art','pip','do/pip-vui']]],['wait',300],['par',[['sfx','horn'],['cls','tai','u6hop',600]]],['par',[['sfx','pip'],['cls','pip','u6hop',600]]],
   ['say','P','Too loud! Too loud!','To quá! To quá!'],['par',[['sfx','horn'],['sfx','pip'],['cls','tai','u6hop',600],['cls','pip','u6hop',600]]],['sfx','giggle']]},
 {t:'doc',n:'Xe nào cũng đi trên đường',bg:X,cast:[...KIDS],props:[pip(52),A('den','den-xanh',90,34.5,{w:5,on:'nen',z:0})],
  say:[['Lam','Trucks, cars and buses all go on the road.','Xe tải, ô tô, xe buýt đều đi trên đường.'],['C','The team crosses on the white stripes.','Cả đội băng qua đường trên vạch trắng.']],
  after:[['par',[['walk','lam',52,4,900],['walk','na',66,4,900],['walk','ben',80,4,900],['mv','pip',93,4,900]]]]},
 {t:'doc',n:'Xe đạp đi chậm, xe máy đi nhanh',bg:T,cast:[],props:[A('dap','xe-dap',8,5),A('may','xe-may',8,22,{z:0})],
  pre:[['par',[['mv','dap',36,5,2600,{ease:'linear'}],['seq',[['wait',500],['sfx','vroom'],['mv','may',94,22,800,{ease:'ease-in'}]]]]]],
  say:[['C','Look: the bike is *slow*.','Nhìn kìa: xe đạp đi “slow”, đi *chậm*.'],['C','And the motorbike is *fast*!','Còn xe máy thì đi “fast”, đi *nhanh*!']]},
 {t:'lam',n:'Mới: xe nào nhanh, xe nào chậm',bg:T,cast:[],props:[A('dap','xe-dap',8,5),A('may','xe-may',8,24,{z:0})],
  do:{k:'pick',opts:['dap','may'],sk:SK.t3,lab:[['The bike is slow.','Xe đạp đi chậm.'],['The motorbike is fast.','Xe máy đi nhanh.']],rounds:[
   {ok:'may',c:'fast',replay:1,pre:[['par',[['mv','dap',8,5,1],['mv','may',8,24,1]]],['wait',250],['sfx','vroom'],['par',[['mv','dap',34,5,2200,{ease:'linear'}],['mv','may',90,24,900,{ease:'ease-in'}]]]],ask:['Which one is *fast*?','Xe nào đi “fast”, đi *nhanh*?'],pr:['The motorbike is fast!','Xe máy đi nhanh!']},
   {ok:'dap',c:'slow',ask:['And which one is *slow*?','Còn xe nào đi “slow”, đi *chậm*?'],pr:['The bike is slow!','Xe đạp đi chậm!']}]}},
 {t:'lam',n:'Mới: ô tô nhanh, xe tải chậm; bé nói "The car is fast."',bg:T,cast:[],props:[A('tai','xe-tai',20,5),A('oto','o-to',12,26,{z:0})],
  do:[{k:'pick',opts:['tai','oto'],sk:SK.t3,lab:[['The truck is slow: it is heavy.','Xe tải đi chậm: nó nặng lắm.'],['The car is fast.','Ô tô đi nhanh.']],rounds:[
    {ok:'tai',c:'slow',replay:1,pre:[['par',[['mv','tai',20,5,1],['mv','oto',12,26,1]]],['wait',250],['sfx','vroom'],['par',[['mv','tai',40,5,2200,{ease:'linear'}],['mv','oto',86,26,900,{ease:'ease-in'}]]]],ask:['The truck is heavy. Tap the *slow* one!','Xe tải rất nặng. Con chạm vào xe đi *chậm* nhé!'],pr:['The truck is slow!','Xe tải đi chậm!']},
    {ok:'oto',c:'fast',ask:['Now tap the *fast* one!','Giờ con chạm vào xe đi *nhanh* nhé!'],pr:['The car is fast!','Ô tô đi nhanh!']}]},
   {k:'mic',who:'Na',model:['The car is fast.','Ô tô đi nhanh.'],kws:['fast','car'],x:50,b:87,sk:SK.t3}]},
 {t:'xem',n:'Cảnh hài: chú ốc sên qua đường',funny:1,bg:'nga-tu-tron',cast:[['Lam',16,4,{w:15}],['Na',30,4,{w:15}]],props:[A('oc','oc-sen',46,5,{w:10}),pip(84,'pip')],
  anim:[['mv','oc',52,5,1600,{ease:'linear'}],['face','lam','surprised'],['say','Na','It is so slow!','Bạn ấy đi chậm quá!'],['walk','lam',40,4,500],['par',[['mv','oc',66,5,700,{arc:10}],['walk','lam',54,4,700]]],['face','lam','happy'],['wait',400],
   ['par',[['mv','oc',60,5,1200,{ease:'linear'}],['sfx','giggle']]],['face','lam','surprised'],['say','P','Slow! Slow!','Chậm! Chậm!']],end:[['oc',60,5],['lam',54,4]]},
 {t:'lam',n:'Ôn Unit 5: mẫu AB của hàng cọc tiêu',bg:T,cast:[],props:[...[0,1,2,3,4].map(i=>A('k'+(i+1),'coc-'+(i%2?'xanh':'cam'),14+i*13,5,{w:8})),A('k6','coc-xanh',79,5,{w:8,hide:1})],
  do:{k:'pick',cards:[['do/coc-cam'],['do/coc-xanh']],rowAt:'top',ok:1,sk:'L2.M.SORT.06',c:'ab:cone',ask:['Cones by the road: orange, blue, orange, blue, orange. What comes next?','Hàng cọc bên đường: cam, xanh, cam, xanh, cam. Tiếp theo là cọc màu gì?'],lab:[['Look again: orange, blue, orange, blue…','Con nhìn lại nhé: cam, xanh, cam, xanh…'],null],
   pr:['Blue comes next!','Tiếp theo là cọc xanh!'],then:[['show','k6'],['sfx','pop']]}},
 {t:'lam',n:'Ôn Màn 0: đầu tiên, tiếp theo, cuối cùng',bg:'ban-do',cast:[],props:[CARD('c3','thuyen',29,14),CARD('c1','xe-buyt',50,14),CARD('c2','dau-tau',71,14)],
  say:[['Ben','First the bus, next the train, last the boat.','Đầu tiên xe buýt, tiếp theo tàu hoả, cuối cùng thuyền.']],
  do:{k:'order',ids:['c1','c2','c3'],sk:SK.pos6,c:'trip:tell',keepMark:1,cmd:['Tap them in that order!','Con chạm theo đúng thứ tự đó nhé!'],each:{c1:['First, the bus.','Đầu tiên là xe buýt.'],c2:['Next, the train.','Tiếp theo là tàu hoả.'],c3:['Last, the boat.','Cuối cùng là thuyền.']},
   bad:['First the bus, next the train, last the boat.','Đầu tiên xe buýt, tiếp theo tàu hoả, cuối cùng thuyền.'],pr:['You told the trip in order!','Con kể đúng thứ tự chuyến đi rồi!']}},
 {t:'doc',n:'Trạm xe buýt kia rồi',bg:'tram-xe',cast:[...KIDS],props:[pip(52,'pip-vui')],
  say:[['C','There is the bus stop, and a bus is coming fast.','Trạm xe buýt kia rồi, và một chiếc xe buýt đang tới thật nhanh.'],['Na','Walk fast, or we miss the bus!','Đi nhanh lên, kẻo lỡ xe buýt!']]},
 sign(P,'chiếc xe tải','Polly gives you the ticket of the crossroads.','Polly tặng con tấm vé của ngã tư.'),
]}; })();
