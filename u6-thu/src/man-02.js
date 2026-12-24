/* MÀN 2 · Xe buýt số 8 (Bus Number Eight)
   ⭐ gộp hai nhóm, tổng đến 10 (5 + 2 đếm tất cả; 7 + 3 chọn số) · ➕ tô số 1–5 đúng điểm bắt đầu
   🔁 nhanh / chậm, truck · gộp đến 5 (Unit 4) · mặt số 6–10 (Unit 3) · số nào lớn nhất (Unit 5) · nét lượn (Unit 2) */
(()=>{ const {A,KIDS,pip,SK,sign}=U6.H, T='pho-tron', IN='xe-buyt-trong', V='ve-to', SX=[14,32,50,68,86];
 const seat=(i)=>A('s'+(i+1),'ghe',SX[i%5],i<5?30:6,{w:11,z:1,on:'nen'});
 const SEATS=[...Array(10).keys()].map(seat);
 const at=i=>[SX[i%5],(i<5?30:6)+5.5];
 const K=['khach-a','khach-b','khach-c','khach-d','khach-e','khach-f','khach-g','head:Lam:happy','head:Na:happy','head:Ben:happy'];
 const who=(i,seated,o)=>{ const [x,b]=at(i); return ['p'+(i+1),K[i].startsWith('head')?K[i]:'do/'+K[i],seated?x:-8-(i%3)*9,seated?b:6,9.5,{z:2,on:'s'+(i+1),...(o||{})}] };
 const sit=i=>['mv','p'+(i+1),at(i)[0],at(i)[1],700,{arc:5}];
U6.L[2]={key:'xe-buyt',en:'Bus Number Eight',vi:'Xe buýt số 8',bg0:'tram-xe',
 clue:['ve:do/xe-buyt','A ticket for the Ticket Book: the bus!','Một tấm vé cho Sổ Vé: chiếc xe buýt!'],
 bye:[['C','Next, we look for our train at the station.','Tiếp theo, mình tìm đoàn tàu ở nhà ga nhé.']],
 pages:[
 {t:'doc',n:'Ba chiếc xe buýt ở trạm',bg:'tram-xe',go:1,cast:[...KIDS],props:[pip(52)],
  say:[['C','At the bus stop, three buses come by.','Ở trạm, có ba chiếc xe buýt chạy tới.'],['Ben','We need bus number eight: it goes to the train station.','Mình cần xe số tám: xe đó chạy tới ga tàu.']]},
 {t:'lam',n:'Ôn Unit 3, 5: xe buýt số 8; số nào lớn nhất',bg:T,cast:[],props:[['b6','bxe:6',17,5,28,{}],['b8','bxe:8',50,5,28,{}],['b9','bxe:9',83,5,28,{}]],
  do:{k:'pick',opts:['b6','b8','b9'],rounds:[
   {ok:'b8',sk:'L2.M.NUM.07',c:'numeral:8',ask:['Which bus is number *eight*?','Xe nào là xe số *tám*?'],lab:[['That is bus number six.','Đó là xe số sáu.'],null,['That is bus number nine.','Đó là xe số chín.']],pr:['You found bus number eight!','Con tìm ra xe số tám rồi!']},
   {ok:'b9',sk:'L2.M.NUM.13',c:'more:9',ask:['Look at bus six and bus nine. Which number is *more*?','Con nhìn xe số sáu và xe số chín. Số nào *lớn hơn*?'],lab:[['Six is less than nine.','Sáu nhỏ hơn chín.'],['Look at six and nine!','Con nhìn số sáu và số chín nhé!'],null],pr:['Nine is more than six!','Chín lớn hơn sáu!']}]}},
 {t:'xem',n:'Cảnh hài: cửa xe đóng, đuôi Pip còn ở ngoài',funny:1,bg:T,cast:[['Na',12,4,{w:15}]],props:[['bus','bxe:8',60,5,56,{z:2}],pip(30,'pip'),A('duoi','pip-duoi',35,8,{w:9,hide:1,z:3,rot:-20})],
  anim:[['mv','pip',40,5,700],['par',[['hide','pip'],['show','duoi'],['sfx','click']]],['wait',300],['par',[['cls','duoi','u6hop',700],['sfx','pip']]],['face','na','surprised'],['par',[['cls','duoi','u6hop',700],['sfx','pip']]],
   ['say','Na','Wait! Pip’s tail is still outside!','Khoan đã! Đuôi của Pip còn ở ngoài kìa!'],['par',[['sfx','click'],['hide','duoi']]],['sfx','giggle'],['face','na','happy'],['walk','na',34,4,600],['hide','na'],['sfx','beep']]},
 {t:'doc',n:'Trên xe: vé chưa có số',bg:IN,cast:[...KIDS,['Polly',68,4,{w:8}]],props:[pip(52)],
  say:[['C','The team is on bus number eight.','Cả đội đã lên xe buýt số tám.'],['P','Tickets, please: every ticket needs a number!','Xin mời soát vé: vé nào cũng phải có số!']]},
 {t:'lam',n:'Ôn Unit 2: nét lượn · Mới phụ: tô số 1, 2',bg:V,cast:[],props:[],
  do:[{k:'trace',path:[[34,52],[44,40],[54,52],[64,64],[74,52],[84,40]],col:'#E8607E',sk:'L2.E.WR.03',c:'curve',cmd:['Warm up your finger: trace the bumpy road on the ticket!','Con khởi động ngón tay nhé: tô theo con đường uốn lượn trên tấm vé!'],pr:['You traced the road!','Con tô xong con đường rồi!']},
   {k:'write',ch:'1',at:[48,50],size:62,sk:SK.n16,c:'write:1',pre:[['bg','ve-to']],cmd:['Lam’s ticket is number *one*. Start at the green dot, and write one!','Vé của Lam là số *một*. Con bắt đầu từ chấm xanh và viết số một nhé!'],pr:['You wrote the number one!','Con viết được số một rồi!']},
   {k:'write',ch:'2',at:[72,50],size:62,sk:SK.n16,c:'write:2',cmd:['Na’s ticket is number *two*. Write two!','Vé của Na là số *hai*. Con viết số hai nhé!'],pr:['You wrote the number two!','Con viết được số hai rồi!']}]},
 {t:'lam',n:'Mới phụ: tô số 3, 4, 5',bg:V,cast:[],props:[],
  do:[{k:'write',ch:'3',at:[40,50],size:58,sk:SK.n16,c:'write:3',cmd:['Ben’s ticket is number *three*. Write three!','Vé của Ben là số *ba*. Con viết số ba nhé!'],pr:['You wrote the number three!','Con viết được số ba rồi!']},
   {k:'write',ch:'4',at:[58,50],size:58,sk:SK.n16,c:'write:4',cmd:['Pip’s ticket is number *four*. Write four!','Vé của Pip là số *bốn*. Con viết số bốn nhé!'],pr:['You wrote the number four!','Con viết được số bốn rồi!']},
   {k:'write',ch:'5',at:[76,50],size:58,sk:SK.n16,c:'write:5',cmd:['And Polly’s ticket is number *five*. Write five!','Còn vé của Polly là số *năm*. Con viết số năm nhé!'],pr:['You wrote the number five!','Con viết được số năm rồi!']}]},
 {t:'doc',n:'Xe chạy; trạm sau có người lên',bg:IN,cast:[...KIDS,['Polly',68,4,{w:8}]],props:[pip(52,'pip-vui')],
  say:[['C','Now everyone has a ticket, and the bus goes.','Giờ ai cũng có vé rồi, xe bắt đầu chạy.'],['C','At every stop, more people get on.','Tới trạm nào cũng có thêm người lên xe.']]},
 {t:'lam',n:'Ôn Unit 4: gộp 2 và 3, đếm tất cả',bg:IN,de:'khách ngồi trên ghế',cast:[],props:[...SEATS,who(0,1),who(1,1),who(2,0),who(3,0),who(4,0)],
  say:[['C','Two people sit on the bus, and three more get on.','Trên xe có hai người đang ngồi, và ba người nữa bước lên.']],
  do:{k:'count',pre:[['par',[sit(2),sit(3),sit(4),['sfx','ring']]]],ids:['p1','p2','p3','p4','p5'],sk:'L2.M.ADD.03',c:'add:2+3',cmd:['Tap each one, and count them all!','Con chạm vào từng người và đếm tất cả nhé!'],pr:['Two and three make five!','Hai với ba là năm!']}},
 {t:'lam',n:'Mới: gộp 5 và 2, đếm tất cả',bg:IN,de:'khách ngồi trên ghế',cast:[],props:[...SEATS,...[0,1,2,3,4].map(i=>who(i,1)),who(5,0),who(6,0)],
  say:[['C','Five people are on the bus, and two more get on.','Trên xe có năm người, và hai người nữa bước lên.']],
  do:{k:'count',pre:[['par',[sit(5),sit(6),['sfx','ring']]]],ids:['p1','p2','p3','p4','p5','p6','p7'],sk:SK.add5,c:'add:5+2',cmd:['Tap each one, and count them all!','Con chạm vào từng người và đếm tất cả nhé!'],pr:['Five and two make seven!','Năm với hai là bảy!']}},
 {t:'xem',n:'Cảnh hài: Pip mê cái chuông báo dừng',funny:1,bg:IN,cast:[['Na',14,4,{w:15}],['Polly',90,4,{w:8}]],props:[pip(62,'pip'),['chuong','do/chuong',74,5,8,{}]],
  anim:[['par',[['mv','pip',66,4,300],['cls','chuong','u6hop',500],['sfx','ring']]],['par',[['sfx','brake'],['mv','na',17,4,250],['mv','polly',92,4,250]]],['par',[['mv','na',14,4,300],['mv','polly',90,4,300]]],['face','na','surprised'],
   ['par',[['cls','chuong','u6hop',500],['sfx','ring']]],['par',[['sfx','brake'],['mv','na',17,4,250],['mv','polly',92,4,250]]],['par',[['mv','na',14,4,300],['mv','polly',90,4,300]]],
   ['say','Na','Pip, the bell means stop!','Pip ơi, rung chuông là xe dừng đó!'],['art','pip','do/pip-so'],['say','P','Pip says sorry!','Pip nói xin lỗi!'],['sfx','giggle']],end:[['pip',66,4]]},
 {t:'lam',n:'Mới: gộp 7 và 3 là 10',bg:IN,de:'khách ngồi trên ghế',cast:[],props:[...SEATS,...[0,1,2,3,4,5,6].map(i=>who(i,1)),who(7,0),who(8,0),who(9,0)],
  do:{k:'pick',cards:[['num:9'],['num:10'],['num:8']],rowAt:'top',ok:1,sk:SK.add5,c:'add:7+3',pre:[['par',[sit(7),sit(8),sit(9),['sfx','pop']]]],ask:['Seven people, and our three friends sit down. How many altogether?','Bảy người, và ba bạn của mình ngồi xuống. Tất cả là mấy người?'],
   lab:[['That is nine. Count them all!','Đó là số chín. Con đếm tất cả xem!'],null,['That is eight. Count them all!','Đó là số tám. Con đếm tất cả xem!']],pr:['Seven and three make ten!','Bảy với ba là mười!']}},
 {t:'doc',n:'Mười ghế, mười người; bài hát trên xe',bg:IN,de:'khách ngồi trên ghế',cast:[],props:[...SEATS,...[...Array(10).keys()].map(i=>who(i,1))],
  pre:[['par',[['sfx','magic'],...[...Array(10).keys()].map(i=>['cls','p'+(i+1),'u6hop',900])]]],
  say:[['C','Ten seats, ten people: the bus is full!','Mười ghế, mười người: xe đầy rồi!'],['C','The bus rolls on through the busy town, and the whole team hums a song.','Xe lăn bánh qua phố đông, và cả đội ngân nga một bài hát.']]},
 {t:'lam',n:'Ôn Màn 1: truck; xe nào nhanh',bg:T,cast:[],props:[A('tai','xe-tai',22,5),['bus','bxe:8',22,26,34,{z:0}]],
  do:{k:'pick',opts:['tai','bus'],rounds:[
   {ok:'tai',sk:SK.t2,c:'name:truck',ask:['Look out of the window! Which one is the *truck*?','Con nhìn ra cửa sổ kìa! Xe nào là xe tải?'],lab:[null,['That is our bus.','Đó là xe buýt của mình.']],pr:['You found the truck!','Con tìm ra chiếc xe tải rồi!']},
   {ok:'bus',sk:SK.t3,c:'fast',replay:1,pre:[['par',[['mv','tai',22,5,1],['mv','bus',22,26,1]]],['wait',250],['par',[['mv','tai',38,5,2200,{ease:'linear'}],['mv','bus',80,26,1000,{ease:'ease-in'}],['sfx','vroom']]]],ask:['Now, which one is *fast*?','Giờ thì xe nào đi *nhanh*?'],lab:[['The truck is slow.','Xe tải đi chậm.'],null],pr:['Our bus is fast!','Xe buýt của mình đi nhanh!']}]}},
 {t:'doc',n:'Tới ga: bến cuối của xe buýt',bg:'nha-ga',cast:[...KIDS],props:[pip(52,'pip-o')],
  say:[['C','Last stop: the train station!','Bến cuối: ga tàu hoả!'],['C','The bus goes no farther, and the sun is climbing.','Xe buýt không đi xa hơn nữa, còn mặt trời thì đang lên cao.']]},
 sign('san-ga-tron','chiếc xe buýt','Polly gives you the bus ticket.','Polly tặng con tấm vé xe buýt.'),
]}; })();
