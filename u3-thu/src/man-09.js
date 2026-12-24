/* MÀN 9 · Sân chơi buổi chiều, dọn tiệc (Setting Up the Party)
   ⭐ số liền trước, số liền sau (before, after) · ➕ vẽ rồi kể về tranh · 🔁 "Can I have ___, please?" · chữ p (lẫn s, a, t) · bằng nhau/ít hơn · xếp nhóm · nói vật ở đâu · vần (U2) · "I feel proud" */
/* Bố cục: Sân chơi buổi chiều có hàng rào ở dải giữa, bãi cỏ ở dải dưới. Trang số liền trước, liền sau: mười biển số đứng thành một hàng sát mép dưới, cách nhau 9,6%;
   bạn nào ngồi chỗ nào thì đứng ngay sau biển số đó. Trang vẽ dùng nền trơn (san-choi-chieu-tron) với tờ giấy to ở giữa. */
(()=>{ const N='san-choi-chieu', T='san-choi-chieu-tron', PIP=(art,x=88,w=16,o={})=>['Pip',x,4,{w,art:'do/'+art,...o}], TEAM=[['Lam',8,4,{w:15}],['Na',21.5,4,{w:15}],['Ben',35,4,{w:15}]];
 const X6=i=>10+16*i, S6=[1,2,3,4,5,6].map((n,i)=>['n'+n,'bang:'+n,X6(i),4,11,{on:'*',z:4}]);
 const TX=i=>6.8+9.6*i, S10=[1,2,3,4,5,6,7,8,9,10].map((n,i)=>['n'+n,'bang:'+n,TX(i),4,8.4,{on:'*',z:4}]);
 const W=['one','two','three','four','five','six','seven','eight','nine','ten'], V=['một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'], LAB=n=>[...Array(n).keys()].map(i=>['That is the number '+W[i]+'.','Đó là số '+V[i]+'.']);
 const BT=['bt','do/ban-tiec',50,4,40,{z:2}], TOPT=25.6;
U3.L[9]={key:'don-tiec',en:'Setting Up the Party',vi:'Dọn tiệc ở Sân chơi',bg0:N,
 clue:['ve:pic','Card ten: your own picture for Pip!','Thẻ số mười: bức tranh của chính con cho Pip!'],
 bye:[['C','The lanterns are on: let the party begin!','Đèn lồng sáng rồi: mình mở tiệc thôi!']],
 pages:[
 {t:'doc',n:'Chiều rồi, cả đội dọn tiệc ở Sân chơi',bg:N,go:1,cast:[...TEAM,PIP('pip-ha')],props:[['bt','do/ban-tiec',62,4,26,{z:2}],['bk','do/banh-kem',62,18.6,11,{on:'bt',z:4}]],
  say:[['C','It is afternoon, and the friends set up the party.','Chiều rồi, cả đội dọn tiệc ở Sân chơi.'],['Lam','Every seat gets a number!','Chỗ ngồi nào cũng có một số!']]},
 {t:'lam',n:'Mới: số liền sau, số liền trước (Pip ngồi chỗ số 3)',bg:T,de:'bài học: bạn ngồi chỗ nào thì đứng ngay sau biển số đó',cast:[['Pip',X6(2),18,{w:13,art:'do/pip',on:'*'}]],props:S6,
  do:{k:'pick',opts:S6.map(q=>q[0]),sk:'L2.M.NUM.09',lab:LAB(6),rounds:[
   {ok:'n4',c:'after:3',ask:['Pip sits at number three. Four comes *after* three: tap the number after three!','Pip ngồi chỗ số ba. Số bốn là số *liền sau* số ba: con chạm vào số liền sau số ba nhé!'],pr:['You found it: four comes after three!','Con tìm ra rồi: số bốn liền sau số ba!']},
   {ok:'n2',c:'before:3',ask:['Two comes *before* three. Tap the number before three!','Số hai là số *liền trước* số ba. Con chạm vào số liền trước số ba nhé!'],pr:['You found it: two comes before three!','Con tìm ra rồi: số hai liền trước số ba!']}]}},
 {t:'lam',n:'Mới: xếp chỗ cho cả đội (liền sau 5, liền trước 5, liền sau 9, liền trước 9)',de:'bài học: bạn ngồi chỗ nào thì đứng ngay sau biển số đó',
  cast:[['Na',TX(4),15,{w:10.6,on:'*'}],['Ben',TX(5),15,{w:10.6,on:'*',hide:1}],['Lam',TX(3),15,{w:10.6,on:'*',hide:1}],['Pip',TX(8),15,{w:10.6,art:'do/pip',on:'*',hide:1}],['Polly',TX(9),15,{w:7,on:'*',hide:1,dir:'trai'}],['Me',TX(7),15,{w:10.6,art:'do/me-na',on:'*',hide:1}]],props:S10,
  do:{k:'pick',opts:S10.map(q=>q[0]),sk:'L2.M.NUM.09',lab:LAB(10),rounds:[
   {ok:'n6',c:'after:5',ask:['Na sits at five. Ben wants the seat after five: which one?','Na ngồi chỗ số năm. Ben muốn ngồi chỗ liền sau số năm: là số mấy?'],pr:['You found it: six comes after five!','Con tìm ra rồi: số sáu liền sau số năm!'],then:[['show','ben'],['sfx','pop']]},
   {ok:'n4',c:'before:5',ask:['Lam wants the seat before five. Which one is it?','Lam muốn ngồi chỗ liền trước số năm. Là số mấy nhỉ?'],pr:['You found it: four comes before five!','Con tìm ra rồi: số bốn liền trước số năm!'],then:[['show','lam'],['sfx','pop']]},
   {ok:'n10',c:'after:9',pre:[['show','pip'],['sfx','pip']],ask:['Pip sits at nine. Polly wants the seat after nine: which one?','Pip ngồi chỗ số chín. Polly muốn ngồi chỗ liền sau số chín: là số mấy?'],pr:['You found it: ten comes after nine!','Con tìm ra rồi: số mười liền sau số chín!'],then:[['show','polly'],['sfx','pop']]},
   {ok:'n8',c:'before:9',ask:['And Mum’s seat is before nine. Which one is it?','Còn chỗ của mẹ Na liền trước số chín. Là số mấy nhỉ?'],pr:['You found it: eight comes before nine!','Con tìm ra rồi: số tám liền trước số chín!'],then:[['show','me'],['sfx','pop']]}]}},
 {t:'lam',n:'Khoe: biển số nào còn thiếu',cast:[],props:[['a','bang:6',28,5,17,{on:'nen'}],['q','bang:?',50,5,17,{on:'nen'}],['c','bang:8',72,5,17,{on:'nen'}]],
  do:{k:'pick',cards:[['num:5'],['num:7'],['num:10']],rowAt:'top',sk:'L2.M.NUM.09',lab:[['That is the number five.','Đó là số năm.'],['That is the number seven.','Đó là số bảy.'],['That is the number ten.','Đó là số mười.']],rounds:[
   {ok:1,c:'between:6-8',ask:['One seat has no number. Which number comes after six, and before eight?','Có một chỗ chưa có số. Số nào liền sau số sáu và liền trước số tám?'],pr:['You found it: seven is after six, and before eight!','Con tìm ra rồi: số bảy liền sau số sáu, liền trước số tám!'],then:[['art','q','bang:7'],['sfx','ding']]},
   {ok:2,c:'after:9',pre:[['art','a','bang:8'],['art','q','bang:9'],['art','c','bang:?'],['sfx','pop']],ask:['Eight, nine: which number comes after nine?','Tám, chín: số nào liền sau số chín?'],pr:['You found it: ten comes after nine!','Con tìm ra rồi: số mười liền sau số chín!'],then:[['art','c','bang:10'],['sfx','ding']]},
   {ok:0,c:'before:6',pre:[['art','a','bang:?'],['art','q','bang:6'],['art','c','bang:7'],['sfx','pop']],ask:['Now the first seat: which number comes before six?','Giờ tới chỗ đầu tiên: số nào liền trước số sáu?'],pr:['You found it: five comes before six!','Con tìm ra rồi: số năm liền trước số sáu!'],then:[['art','a','bang:5'],['sfx','ding']]}]}},
 {t:'lam',n:'Mới phụ: bé vẽ tấm thẻ cuối cùng cho thực đơn',cast:[['Ben',92,4,{w:14,dir:'trai'}]],props:[],
  say:[['Ben','Pip’s Menu has one empty place: you draw the last card!','Thực đơn của Pip còn trống một chỗ: con vẽ tấm thẻ cuối cùng nhé!']],
  do:{k:'draw',save:1,area:[56,9,54,64],sk:'L2.E.WR.04',c:'draw',cmd:['Draw a food for Pip, then tap the green tick!','Con vẽ một món ăn cho Pip, rồi chạm vào dấu tích xanh nhé!'],pr:['You drew your own card for Pip’s Menu!','Con tự vẽ được một tấm thẻ cho thực đơn của Pip rồi!']}},
 {t:'lam',n:'Mới phụ: bé kể về bức tranh của mình',cast:[['Na',10,4,{w:15}]],props:[['tr','ve:pic',42,10,44,{on:'nen'}]],
  say:[['Na','Tell us about your picture!','Con kể cho tụi mình nghe về bức tranh đi!']],
  do:{k:'mic',model:['This is my picture for Pip!','Đây là tranh con vẽ tặng Pip!'],ask:['Tap the microphone, and tell us!','Con chạm vào micro rồi kể nhé!'],kws:[],x:82,b:62,ms:5200,sk:'L2.E.WR.04'}},
 {t:'lam',n:'Ôn: nói "Can I have some juice, please?"',bg:N,cast:[['Na',16,4,{w:15}],['Ben',84,4,{w:16,dir:'trai'}]],props:[BT,['binh','do/binh-nuoc-cam',42,TOPT,8,{on:'bt',z:4}],['ly','do/nuoc-cam',58,TOPT,5.4,{on:'*',z:4}]],
  say:[['Ben','Can I have some juice, please?','“Can I have some juice, please?”']],
  do:{k:'mic',who:'Ben',model:['Can I have some juice, please?','“Can I have some juice, please?”'],kws:['can','have','please'],x:50,b:76,sk:'L2.W.FOOD.05',then:[['mv','ly',74,11,500,{arc:10}],['sfx','pop']],end:[['Na','Here you are, Ben!','Của bạn đây, Ben!']]}},
 {t:'lam',n:'Ôn: bốn chữ s a t p; viết lại chữ p',bg:T,cast:[['Polly',10,4,{w:8,dir:'phai'}]],props:[['bd','do/bang-den',66,4,44]],
  do:[{k:'pick',cards:[['chu:s'],['chu:a'],['chu:t'],['chu:p']],rowAt:'top',sk:'L2.E.PH.07',lab:[['That is the letter s, like sun.','Đó là chữ “s” của “sun”.'],['That is the letter a, like apple.','Đó là chữ “a” của “apple”.'],['That is the letter t, like table.','Đó là chữ “t” của “table”.'],['That is the letter p, like Pip.','Đó là chữ “p” của “Pip”.']],rounds:[
    {ok:3,c:'p:mix',ask:['Ben writes the word party. Which letter does party start with?','Ben viết chữ “party”. “Party” bắt đầu bằng chữ nào?'],pr:['You found it: party starts with p!','Con tìm ra rồi: “party” bắt đầu bằng chữ “p”!']},
    {ok:2,c:'t:mix',ask:['And table?','Còn “table”?'],pr:['You found it: table starts with t!','Con tìm ra rồi: “table” bắt đầu bằng chữ “t”!']},
    {ok:0,c:'s:mix',ask:['And seat?','Còn “seat”?'],pr:['You found it: seat starts with s!','Con tìm ra rồi: “seat” bắt đầu bằng chữ “s”!']}]},
   {k:'write',ch:'p',at:[66,59.5],size:.5,guide:1,sk:'L2.E.WR.06',c:'write:p',cmd:['Write p for party on the board!','Con viết chữ “p” của “party” lên bảng nhé!'],pr:['You wrote the letter p again!','Con lại viết được chữ “p” rồi!']}]},
 {t:'lam',n:'Ôn: bằng nhau, ít hơn (đĩa, ly, muỗng)',cast:[],props:[['ka','nhom:5:do/dia-tron',50,40,34,{on:'nen'}],['kb','nhom:5:do/ly-nuoc',26,5,40,{on:'nen'}],['kc','nhom:4:do/muong',74,5,40,{on:'nen'}]],
  do:{k:'pick',opts:['kb','kc'],sk:'L2.M.SORT.05',rounds:[
   {ok:'kb',c:'same',ask:['Five plates on the top tray. Which tray has *the same*: the cups, or the spoons?','Khay trên có năm cái đĩa. Khay nào có số món *bằng* số đĩa: ly, hay muỗng?'],lab:[null,['There are only four spoons: fewer than the plates.','Chỉ có bốn cái muỗng: ít hơn số đĩa.']],pr:['You found it: five cups, the same as the plates!','Con tìm ra rồi: năm cái ly, bằng số đĩa!']},
   {ok:'kc',c:'fewer',ask:['And which tray has *fewer* than the plates?','Còn khay nào có *ít hơn* số đĩa?'],lab:[['There are five cups: the same as the plates.','Có năm cái ly: bằng số đĩa.'],null],pr:['You found it: fewer spoons than plates!','Con tìm ra rồi: muỗng ít hơn đĩa!']}]}},
 {t:'lam',n:'Ôn: xếp nhóm (trái cây, đồ uống)',cast:[],props:[['sq','do/sot-qua',26,3,21,{z:3}],['sn','do/sot-nuoc',74,3,21,{z:3}],['khay','do/khay-go',50,37,66,{on:'nen'}],['chuoi','do/chuoi',29,40.4,9.6,{on:'*',z:4}],['nc','do/nuoc-cam',43,40.4,5.6,{on:'*',z:4}],['tao','do/tao',57,40.4,7,{on:'*',z:4}],['sua','do/sua',71,40.4,6,{on:'*',z:4}]],
  do:{k:'drag',items:[['chuoi','sq'],['nc','sn'],['tao','sq'],['sua','sn']],think:1,zIn:1,lift:12,spread:5.4,sk:'L2.W.FOOD.02',c:'sort',
   bad:{chuoi:['A banana is a fruit.','Quả chuối là trái cây.'],nc:['Juice is a drink.','Nước ép là đồ uống.'],tao:['An apple is a fruit.','Quả táo là trái cây.'],sua:['Milk is a drink.','Sữa là đồ uống.']},
   cmd:['Fruit here, and drinks there. Put each one in its crate!','Trái cây bên này, đồ uống bên kia. Con xếp từng thứ vào đúng sọt nhé!'],pr:['You put each one in its crate: fruit and drinks!','Con xếp từng thứ vào đúng sọt rồi: trái cây và đồ uống!']}},
 {t:'lam',n:'Ôn: nói vật ở đâu (bánh ở trên bàn)',cast:[['Lam',12,4,{w:15}]],props:[BT,['bk','do/banh-kem',50,TOPT,13,{on:'bt',z:4}]],
  do:[{k:'pick',cards:[['do/vt-under'],['do/vt-on']],rowAt:'top',ok:1,sk:'L2.M.POS.04',c:'say:on',ask:['Where is the cake: under the table, or on the table?','Cái bánh ở đâu: dưới bàn, hay trên bàn?'],lab:[['That card says: under.','Thẻ đó là: ở dưới.'],null],pr:['You found it: the cake is on the table!','Con tìm ra rồi: cái bánh ở trên bàn!']},
   {k:'mic',who:'Lam',pre:[['say','Lam','The cake is on the table.','Cái bánh ở trên bàn.']],model:['The cake is on the table.','Cái bánh ở trên bàn.'],kws:['on','table'],x:84,b:62,sk:'L2.M.POS.04'}]},
 {t:'lam',n:'Ôn: vần (fish, dish · ice, rice)',cast:[['Polly',10,4,{w:8,dir:'phai'}]],props:[],
  do:[{k:'pick',cards:[['do/dia-tron'],['do/ly-nuoc']],rowAt:'top',ok:0,sk:'L2.E.PH.05',c:'rhyme',ask:['Which one sounds like *fish*? *Dish*, or *cup*?','Từ nào nghe giống “fish”? “Dish” hay “cup”?'],lab:[null,['Fish, cup: they do not sound the same.','“Fish”, “cup”: hai từ này nghe không giống nhau.']],pr:['Fish, dish: you found the rhyme!','“Fish”, “dish”: con tìm ra vần rồi!']},
   {k:'pick',cards:[['do/ca'],['do/com']],rowAt:'top',ok:1,sk:'L2.E.PH.05',c:'rhyme',ask:['Which one sounds like *ice*? *Fish*, or *rice*?','Từ nào nghe giống “ice”? “Fish” hay “rice”?'],lab:[['Ice, fish: they do not sound the same.','“Ice”, “fish”: hai từ này nghe không giống nhau.'],null],pr:['Ice, rice: you found the rhyme!','“Ice”, “rice”: con tìm ra vần rồi!']}]},
 {t:'lam',n:'Ôn: nói "I feel proud!"',bg:N,cast:[['Lam',8,4,{w:17,pose:'nhay'}],['Na',22,4,{w:15}],['Ben',80,4,{w:15,dir:'trai'}],PIP('pip-vui',93,13)],props:[BT,['bk','do/banh-kem',50,TOPT,13,{on:'bt',z:4}],['dc','do/day-co',50,62,84,{on:'*'}]],
  say:[['Lam','We made a party: I feel proud!','Tụi mình tự dọn được cả một bữa tiệc: mình thấy tự hào quá!']],
  do:{k:'mic',who:'Lam',model:['I feel proud!','“I feel proud!”'],kws:['feel','proud'],x:50,b:68,sk:'L2.E.LS.03'}},
 {t:'xem',n:'Cảnh hài: dây cờ quấn cả đội',funny:1,bg:T,cast:[['Lam',22,4,{w:15}],['Na',40,4,{w:15}],['Ben',58,4,{w:15}],PIP('pip-ha',78,16),['Polly',93,4,{w:8,dir:'trai'}]],props:[['dc','do/day-co',50,64,84,{on:'*',z:6}]],
  anim:[['say','C','Lam and Ben hang up the flags, but the wind comes…','Lam và Ben đang treo dây cờ thì gió thổi tới…'],['par',[['sfx','wind'],['mv','dc',50,13,900,{ease:'ease-in'}],['sc','dc',.86,900]]],
   ['par',[['face','lam','surprised'],['face','na','surprised'],['face','ben','surprised'],['art','pip','do/pip-o'],['cls','dc','u3shake',700]]],['say','Na','We are wrapped up like a present!','Tụi mình bị gói lại như một món quà rồi!'],
   ['par',[['sfx','giggle'],['cls','polly','u3hop',900],['cls','pip','u3hop',900]]],['say','P','Surprise! Surprise!','Bất ngờ chưa! Bất ngờ chưa!']]},
 {t:'doc',n:'Bàn tiệc xong, mặt trời lặn',bg:N,cast:[...TEAM,PIP('pip-vui')],props:[['bt','do/ban-tiec',62,4,26,{z:2}],['bk','do/banh-kem',62,18.6,11,{on:'bt',z:4}],['dc','do/day-co',50,62,84,{on:'*'}]],
  say:[['C','The table is ready, and the sun goes down.','Bàn tiệc đã xong, và mặt trời đang lặn.'],['Ben','Pip’s Menu is full: time for the party!','Thực đơn của Pip đầy rồi: tới giờ mở tiệc!']]},
 U3.signPage([['Ben',9,4,{w:15}],['Na',23,4,{w:15}],PIP('pip-vui',82,17)],{bg:T}),
]}; })();
