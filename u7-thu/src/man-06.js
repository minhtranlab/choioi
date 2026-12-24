/* MÀN 6 · Xe buýt tới nhà hát (The Bus to the Theatre) · quay lại Unit 6: Transport and Journeys
   📖 My Book trang 6: "I go to school by ___." · ⭐ thử thách (tuỳ chọn): đếm 11–20 đồ vật (NUM.17, NUM.15) · kể chuyện số "Three and two make five." (ADD.07)
   🔁 tên xe, wings, wheels, engine (TRANS.02, TRANS.04) · hình quanh ta: bánh xe hình tròn (SHAPE.04) · thứ tự chuyến đi (POS.06) · tô số 7 (NUM.16) · 📊 1 trạm của Unit 6 theo dữ liệu
   Xe ở đây là hình riêng của Unit 7 (Unit 6 chưa có hình trên main lúc vẽ); chuyến về đi ngược chuyến đi của Unit 6: xe tải, thuyền, tàu hoả, xe buýt. */
(()=>{ const {A,KIDS,PL,pip,SK,bookDoc,bookPic,bookSay,stick}=U7.H, P='pho', T='pho-tron', TEAM=[...KIDS,PL(48)], BUS=A('bus','xe-buyt',80,4,{w:38,z:2}), LX=[11,24,37,50,63,76,89];
U7.L[6]=U7.withTram({key:'xe-buyt',en:'The Bus to the Theatre',vi:'Xe buýt tới nhà hát',bg0:'pho',
 clue:['sach:6','Page six: how you go to school!','Trang sáu: con đi học bằng gì!'],
 bye:[['C','Next: getting ready at the theatre.','Tiếp theo: chuẩn bị ở nhà hát.']],
 pages:[
 {t:'doc',n:'Trạm xe buýt',bg:P,go:1,cast:TEAM,props:[pip(62,'pip')],
  say:[['C','At the bus stop, cars, bikes and motorbikes go by.','Ở trạm xe buýt, ô tô, xe đạp và xe máy chạy qua.'],['Ben','Our bus is number seven.','Xe của tụi mình là xe số bảy.']]},
 {t:'doc',n:'Xe buýt xanh tới',bg:P,cast:[...KIDS],props:[pip(50,'pip-vui'),BUS],pre:[['sfx','beep']],
  say:[['C','Here comes a big green bus.','Một chiếc xe buýt xanh thật to đang tới.'],['Lam','Pip, this time keep your tail inside!','Pip ơi, lần này nhớ cho đuôi vào trong xe nha!']]},
 {t:'lam',n:'Ôn: wings, wheels, engine; bánh xe hình gì',bg:T,cast:[],props:[A('oto','o-to',15,5,{w:18}),A('dap','xe-dap',39,5,{w:13}),A('may','xe-may',62,5,{w:15}),A('mb','may-bay',85,44,{w:19})],
  do:[{k:'pick',opts:['oto','dap','may','mb'],sk:SK('W.TRANS.04'),sks:[SK('W.TRANS.01'),SK('W.TRANS.02')],lab:[['That is a car.','Đó là ô tô.'],['That is a bike.','Đó là xe đạp.'],['That is a motorbike.','Đó là xe máy.'],['That is a plane.','Đó là máy bay.']],rounds:[
    {ok:'mb',c:'feature:wings',ask:['It has wings, and it goes in the sky. Tap it!','Nó có cánh, và nó bay trên trời. Con chạm vào nó nhé!'],pr:['You found the plane: it has wings!','Con tìm ra máy bay rồi: nó có cánh!']},
    {ok:'dap',c:'feature:noengine',ask:['It has two wheels, and no engine. Tap it!','Nó có hai bánh xe, và không có động cơ. Con chạm vào nó nhé!'],pr:['You found the bike: two wheels, no engine!','Con tìm ra xe đạp rồi: hai bánh, không có động cơ!']}]},
   {k:'pick',cards:[['do/hinh-vuong'],['do/hinh-tron'],['do/hinh-tg']],rowAt:'top',ok:1,sk:SK('M.SHAPE.04'),c:'around:wheel',pre:[['cls','oto','u7hop',600]],ask:['Look at the wheels of the car. Which shape is a wheel?','Con nhìn bánh xe của ô tô nhé. Bánh xe là hình gì?'],lab:[['That is a square.','Đó là hình vuông.'],null,['That is a triangle.','Đó là hình tam giác.']],pr:['You found it: a wheel is a circle!','Con tìm ra rồi: bánh xe là hình tròn!']}]},
 {t:'xem',n:'Pip lên xe, đuôi vào trong',bg:P,cast:[['Lam',26,4,{w:15}]],props:[BUS,pip(46,'pip')],
  anim:[['say','C','Pip gets on the bus.','Pip bước lên xe buýt.'],['mv','pip',64,7,700,{arc:6}],['sfx','creak'],['op','pip',.0,300],['sfx','pop'],['pose','lam','vo-tay',900],['say','Lam','The doors close, and the tail is inside!','Cửa đóng lại, và cái đuôi đã ở trong xe!'],['sfx','beep']]},
 {t:'lam',n:'Ôn: thứ tự chuyến về; tô số 7',bg:'bang-go',cast:[],props:[A('th','thuyen',18,5,{w:20}),A('tau','dau-tau',50,5,{w:19}),A('xt','xe-tai',82,5,{w:23}),['ve','do/ve-to',50,44,34,{hide:1,z:3,on:'*'}]],
  do:[{k:'order',ids:['xt','th','tau'],sk:SK('M.POS.06'),c:'journey:order',cmd:['How did we come home today? Tap first the truck, next the boat, last the train!','Hôm nay mình về bằng gì? Con chạm trước tiên là xe tải, tiếp theo là thuyền, cuối cùng là tàu hoả!'],bad:['Not yet! First the truck, next the boat, last the train.','Chưa đúng! Trước tiên là xe tải, tiếp theo là thuyền, cuối cùng là tàu hoả.'],
    each:{xt:['First, by truck.','Trước tiên, đi xe tải.'],th:['Next, by boat.','Tiếp theo, đi thuyền.'],tau:['Last, by train.','Cuối cùng, đi tàu hoả.']},then:{xt:[['sfx','beep'],['cls','xt','u7hop',500]],th:[['sfx','putt'],['cls','th','u7hop',500]],tau:[['sfx','toot'],['cls','tau','u7hop',500]]},pr:['Truck, boat, train: you told the trip in order!','Xe tải, thuyền, tàu hoả: con kể đúng thứ tự chuyến đi rồi!']},
   {k:'trace',path:[[42,22],[58,22],[49,46]],smooth:false,col:'#C2315A',keepLine:1,sk:SK('M.NUM.16'),sks:[SK('E.WR.02')],c:'write:7',pre:[['show','ve']],cmd:['Now write seven on the bus ticket!','Giờ con viết số bảy lên tấm vé xe buýt nhé!'],pr:['You wrote the number seven!','Con viết được số bảy rồi!']}]},
 {t:'doc',n:'Xe chạy qua thành phố',bg:P,cast:[],props:[A('bus','xe-buyt',40,4,{w:38,z:2})],pre:[['sfx','beep']],
  say:[['C','The bus rolls through the city.','Xe buýt chạy qua thành phố.'],['Na','I can see the theatre!','Mình thấy nhà hát rồi!']]},
 {tram:{u:6,bg:T}},
 bookDoc(6,P,TEAM,[pip(62,'pip')],[['C','Now, page six, the last page: how we get around.','Giờ làm trang sáu, trang cuối: mình đi lại bằng gì.'],['Ben','How do you go to school?','Bạn đi học bằng gì?']]),
 bookPic(6,T,['do/xe-buyt','do/o-to','do/xe-may','do/xe-dap','do/thuyen','do/may-bay']),
 bookSay(6,T,'Ben',[['do/xe-buyt','I go to school by bus.','Con đi học bằng xe buýt.',['school','bus']],['do/o-to','I go to school by car.','Con đi học bằng ô tô.',['school','car']],['do/xe-may','I go to school by motorbike.','Con đi học bằng xe máy.',['school','motorbike']]],['How do you go to school? Choose one for your page!','Con đi học bằng gì? Con chọn một câu cho trang của mình nhé!'],['Page six says how you go to school!','Trang sáu đã nói con đi học bằng gì rồi!']),
 {t:'xem',n:'Cảnh hài: Pip lại bấm chuông dừng xe',funny:1,bg:P,cast:[PL(14)],props:[A('bus','xe-buyt',44,4,{w:40,z:2})],
  anim:[['say','C','On the bus, Pip finds the stop bell again.','Trên xe, Pip lại tìm thấy cái chuông báo dừng.'],['sfx','bell'],['mv','bus',52,4,300],['rot','bus',2,120],['rot','bus',0,120],['say','P','Stop!','Dừng!'],['mv','bus',62,4,500],['sfx','bell'],['rot','bus',2,120],['rot','bus',0,120],['say','P','Stop! Stop!','Dừng! Dừng!'],['mv','bus',72,4,500],['sfx','bell'],['rot','bus',2,120],['rot','bus',0,120],
   ['say','Ben','Pip, not the bell again!','Pip ơi, đừng bấm chuông nữa mà!'],['sfx','pip'],['sfx','giggle']]},
 {t:'lam',n:'Thử thách: đếm 14 chiếc đèn lồng',opt:'L2.M.NUM.17',bg:T,cast:[],props:[['day1','do/day-dai',44,75.5,84,{on:'*'}],['day2','do/day-dai',50,55.5,96,{on:'*'}],...[8,20,32,44,56,68,80].map((x,i)=>['l'+(i+1),'do/'+(i%2?'den-long-vang':'den-long'),x,58,7.4,{on:'day1'}]),...LX.map((x,i)=>['l'+(i+8),'do/'+(i%2?'den-long':'den-long-hong'),x,38,7.4,{on:'day2'}])],
  do:{k:'count',ids:[...Array(14).keys()].map(i=>'l'+(i+1)),sk:SK('M.NUM.17'),sks:[SK('M.NUM.15')],c:'count:14',cmd:['So many lanterns on the way to the theatre! Tap each one, and count past ten!','Đường tới nhà hát treo nhiều đèn lồng quá! Con chạm vào từng chiếc và đếm qua số mười nhé!'],pr:['You counted fourteen lanterns!','Con đếm được mười bốn chiếc đèn lồng!']}},
 {t:'lam',n:'Thử thách: kể chuyện số (three and two make five)',opt:'L2.M.ADD.07',bg:T,cast:[['Lam',10,4,{w:15}],['Na',25,4,{w:15}],['Ben',40,4,{w:15}],PL(86,4,{w:9})],props:[pip(70,'pip-vui')],
  do:[{k:'count',ids:['lam','na','ben','pip','polly'],sk:SK('M.ADD.07'),c:'story:3+2',cmd:['Three friends wait at the door, and two more come. Tap each one, and count them all!','Ba bạn đứng chờ ở cửa, thêm hai bạn nữa tới. Con chạm vào từng bạn và đếm hết nhé!'],pr:['You counted five friends!','Con đếm được năm bạn!']},
   {k:'mic',who:'Ben',model:['Three and two make five.','Ba và hai là năm.'],kws:['three','two','five','make'],x:55,b:66,sk:SK('M.ADD.07'),pre:[['say','Ben','My turn to tell it: Three and two make five.','Tới lượt mình kể: Ba và hai là năm.']]}]},
 {t:'doc',n:'Tới nhà hát',bg:'nha-hat',cast:[...KIDS,PL(48)],props:[pip(60,'pip-vui')],
  say:[['C','The bus stops in front of the theatre.','Xe buýt dừng trước nhà hát.'],['Lam','We are here, and the book has six pages!','Tới nơi rồi, và cuốn sách đã có sáu trang!']]},
 stick(6,'nha-hat-tron',[]),
]}); })();
