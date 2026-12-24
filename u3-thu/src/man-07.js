/* MÀN 7 · Siêu thị (The Supermarket)
   ⭐ ghép mặt số với nhóm đồ vật, 1–10 · ➕ hình quanh ta trong đồ ăn: tròn, vuông, tam giác, chữ nhật · 🔁 "I like ___" · chữ t (lẫn s, a) · tên rice, fish, chicken · cạnh của hình (U2) · vuông khác chữ nhật */
/* Bố cục: siêu thị có kệ hàng ở dải giữa. Trang ghép số: mỗi nhóm đồ nằm gọn trong một cái khay (một hình), khay nằm ở dải dưới, cách nhau từ 30%;
   biển số nằm trên cái bàn dài (sieu-thi-can-ghe). Trang hình: bốn món nằm thành một hàng, cách nhau 24%. */
(()=>{ const PIP=(art,x=91,w=16,o={})=>['Pip',x,4,{w,art:'do/'+art,...o}], TEAM=[['Lam',8,4,{w:15}],['Na',21.5,4,{w:15}],['Ben',35,4,{w:15}]], XE=['xe','do/xe-day',66,4,22];
 const SH=[['bq','do/banh-quy',14,8,15,{on:'nen'}],['bv','do/banh-quy-vuong',38,8,14,{on:'nen'}],['pm','do/pho-mai',62,8,16,{on:'nen'}],['sc','do/so-co-la',86,8,18,{on:'nen'}]];
U3.L[7]={key:'sieu-thi',en:'The Supermarket',vi:'Siêu thị',bg0:'sieu-thi',
 clue:['do/sua','Card eight: Pip likes milk!','Thẻ số tám: Pip thích sữa!'],
 bye:[['C','Na’s mum is baking today: let’s take it all to her kitchen!','Hôm nay mẹ Na làm bánh: mình mang hết đồ về bếp nhà Na nào!']],
 pages:[
 {t:'doc',n:'Cả đội vào siêu thị mua đồ làm tiệc',bg:'sieu-thi',go:1,cast:[...TEAM,PIP('pip-o')],props:[XE,['ds','do/thuc-don',35,6.6,5.8,{on:'ben',z:4}]],
  say:[['C','The supermarket has everything for a party.','Siêu thị có đủ mọi thứ để làm tiệc.'],['Ben','I have the shopping list!','Mình cầm tờ giấy ghi đồ cần mua đây!']]},
 {t:'lam',n:'Mới: số trên giấy, tìm khay có đúng ngần ấy món',bg:'sieu-thi-tron',cast:[],props:[['k1','nhom:5:do/trung',26,6,40,{on:'nen'}],['k2','nhom:6:do/trung',74,6,40,{on:'nen'}],['b','bang:6',50,40,12,{on:'nen'}]],
  do:{k:'pick',opts:['k1','k2'],sk:'L2.M.NUM.08',rounds:[
   {ok:'k2',c:'match:6',ask:['Ben’s list says six eggs. Which tray has six eggs?','Tờ giấy của Ben ghi sáu quả trứng. Khay nào có sáu quả trứng?'],lab:[['That tray has five eggs. Count them!','Khay đó có năm quả trứng. Con đếm thử nhé!'],null],pr:['You found the tray with six eggs!','Con tìm ra khay có sáu quả trứng rồi!']},
   {ok:'k1',c:'match:8',pre:[['art','b','bang:8'],['art','k1','nhom:8:do/banh-quy'],['art','k2','nhom:7:do/banh-quy'],['sfx','pop']],ask:['Now the list says eight cookies. Which tray has eight cookies?','Giờ tờ giấy ghi tám cái bánh quy. Khay nào có tám cái bánh quy?'],lab:[null,['That tray has seven cookies. Count them!','Khay đó có bảy cái bánh quy. Con đếm thử nhé!']],pr:['You found the tray with eight cookies!','Con tìm ra khay có tám cái bánh quy rồi!']}]}},
 {t:'lam',n:'Mới: nhìn khay, tìm đúng mặt số',cast:[],props:[['k','nhom:7:do/sua',50,6,46,{on:'nen'}]],
  do:{k:'pick',cards:[['num:6'],['num:7'],['num:10']],rowAt:'top',sk:'L2.M.NUM.08',rounds:[
   {ok:1,c:'match:7',ask:['Here is a tray of milk. Which number goes with it?','Đây là một khay sữa. Số nào đi với khay này?'],lab:[['That is six. Count the milk!','Đó là số sáu. Con đếm lại số hộp sữa nhé!'],null,['That is ten. Count the milk!','Đó là số mười. Con đếm lại số hộp sữa nhé!']],pr:['You found it: seven cartons, number seven!','Con tìm ra rồi: bảy hộp sữa, số bảy!']},
   {ok:2,c:'match:10',pre:[['art','k','nhom:10:do/dau'],['sfx','pop']],ask:['And a tray of strawberries. Which number goes with it?','Còn đây là một khay dâu. Số nào đi với khay này?'],lab:[['That is six. Count the strawberries!','Đó là số sáu. Con đếm lại số quả dâu nhé!'],['That is seven. Count the strawberries!','Đó là số bảy. Con đếm lại số quả dâu nhé!'],null],pr:['You found it: ten strawberries, number ten!','Con tìm ra rồi: mười quả dâu, số mười!']}]}},
 {t:'lam',n:'Khoe: kéo từng biển số về đúng khay',bg:'sieu-thi-can-ghe',cast:[],props:[['t3','nhom:3:do/tao',17,4,30,{on:'nen',z:2}],['t9','nhom:9:do/nho-1',50,4,30,{on:'nen',z:2}],['t5','nhom:5:do/ca-rot',83,4,30,{on:'nen',z:2}],['n9','bang:9',30,41,9.6,{on:'nen',z:4}],['n5','bang:5',50,41,9.6,{on:'nen',z:4}],['n3','bang:3',70,41,9.6,{on:'nen',z:4}]],
  do:{k:'drag',items:[['n9','t9'],['n5','t5'],['n3','t3']],think:1,zIn:5,lift:19,spread:0,sk:'L2.M.NUM.08',c:'match:drag',bad:['Count the things on that tray!','Con đếm lại số món trên khay đó nhé!'],
   cmd:['Each tray needs its number. Put each number on its tray!','Mỗi khay cần một biển số. Con đặt từng biển số lên đúng khay nhé!'],pr:['You gave each tray its number: three, five and nine!','Con đặt đúng biển số cho từng khay rồi: ba, năm và chín!']}},
 {t:'doc',n:'Na tìm thấy kệ bánh kẹo',bg:'sieu-thi',cast:[['Lam',8,4,{w:15}],['Na',24,4,{w:16,pose:'chi-tay'}],['Ben',78,4,{w:15,dir:'trai'}],PIP('pip-ha')],props:[['bq','do/banh-quy',50,8,13,{on:'nen'}]],
  say:[['Na','Look, a cookie is a circle!','Nhìn này, cái bánh quy có hình tròn!'],['C','Food has shapes too.','Đồ ăn cũng có hình dạng đấy.']]},
 {t:'lam',n:'Mới phụ: hình trong đồ ăn (tròn, vuông, tam giác, chữ nhật)',bg:'sieu-thi-tron',cast:[],props:SH,
  do:{k:'tap',ids:['bq','bv','pm','sc'],cmd:['Four snacks, four shapes. Tap each one, and hear its shape!','Bốn món ăn vặt, bốn hình. Con chạm vào từng món để nghe tên hình nhé!'],
   each:{bq:['The cookie is a circle.','Bánh quy có hình tròn: “circle”.'],bv:['The cracker is a square.','Bánh quy giòn có hình vuông: “square”.'],pm:['The cheese is a triangle.','Miếng phô mai có hình tam giác: “triangle”.'],sc:['The chocolate is a rectangle.','Thanh sô-cô-la có hình chữ nhật: “rectangle”.']}}},
 {t:'lam',n:'Mới phụ: tìm món có hình tam giác, hình vuông, hình tròn',cast:[PIP('pip-ha',50,18)],props:[],
  do:{k:'pick',cards:[['do/banh-chung'],['do/sandwich'],['do/cam']],rowAt:'top',sk:'L2.M.SHAPE.04',lab:[['That one is a square.','Món đó có hình vuông.'],['That one is a triangle.','Món đó có hình tam giác.'],['That one is a circle.','Món đó có hình tròn.']],rounds:[
   {ok:1,c:'triangle',ask:['Three more foods on the shelf. Which one is a triangle?','Trên kệ có thêm ba món nữa. Món nào có hình tam giác?'],pr:['You found the triangle: the sandwich!','Con tìm ra hình tam giác rồi: miếng bánh mì kẹp!']},
   {ok:0,c:'square',ask:['And which one is a square?','Còn món nào có hình vuông?'],pr:['You found the square: the rice cake!','Con tìm ra hình vuông rồi: cái bánh chưng!']},
   {ok:2,c:'circle',ask:['Now, the circle!','Giờ tới hình tròn!'],pr:['You found the circle: the orange!','Con tìm ra hình tròn rồi: quả cam!']}]}},
 {t:'lam',n:'Ôn: vuông khác chữ nhật; hình có ba cạnh',cast:[],props:[],
  do:[{k:'pick',cards:[['do/so-co-la'],['do/banh-quy-vuong']],rowAt:'top',optCls:'big',sk:'L2.M.SHAPE.04',lab:[['The chocolate is a rectangle.','Thanh sô-cô-la có hình chữ nhật.'],['The cracker is a square.','Bánh quy giòn có hình vuông.']],rounds:[
    {ok:1,c:'square:vs',ask:['A square has four sides, all the same. Which one is the square?','Hình vuông có bốn cạnh dài bằng nhau. Món nào có hình vuông?'],pr:['You found the square: four sides, all the same!','Con tìm ra hình vuông rồi: bốn cạnh dài bằng nhau!']},
    {ok:0,c:'rectangle:vs',ask:['A rectangle has two long sides and two short sides. Which one is the rectangle?','Hình chữ nhật có hai cạnh dài và hai cạnh ngắn. Món nào có hình chữ nhật?'],pr:['You found the rectangle: two long sides, two short sides!','Con tìm ra hình chữ nhật rồi: hai cạnh dài, hai cạnh ngắn!']}]},
   {k:'pick',cards:[['do/banh-quy'],['do/pho-mai'],['do/so-co-la']],rowAt:'top',ok:1,sk:'L2.M.SHAPE.03',c:'sides',ask:['One of these has three sides. Which one?','Có một món có ba cạnh. Món nào nhỉ?'],lab:[['A circle has no sides.','Hình tròn không có cạnh nào.'],null,['A rectangle has four sides.','Hình chữ nhật có bốn cạnh.']],pr:['You found it: a triangle has three sides!','Con tìm ra rồi: hình tam giác có ba cạnh!']}]},
 {t:'lam',n:'Ôn: bé chọn món mình thích rồi nói "I like ___!"',cast:[],props:[['bq','do/banh-quy',20,8,15,{on:'nen'}],['pm','do/pho-mai',50,8,16,{on:'nen'}],['sc','do/so-co-la',80,8,18,{on:'nen'}]],
  do:{k:'like',items:[['bq','cookies','cookies'],['pm','cheese','cheese'],['sc','chocolate','chocolate']],frame:['I like {x}!','“I like {x}!”'],who:'Na',kw:['like'],x:50,b:62,sk:'L2.W.FOOD.04',auto:2,
   cmd:['One snack for the trolley. Which one do you like?','Mình lấy một món ăn vặt bỏ vào xe. Con thích món nào?']}},
 {t:'lam',n:'Ôn: chữ t lẫn với s và a; viết lại chữ t',cast:[['Polly',10,4,{w:8,dir:'phai'}]],props:[['bd','do/bang-den',66,4,44]],
  do:[{k:'pick',cards:[['chu:a'],['chu:t'],['chu:s']],rowAt:'top',sk:'L2.E.PH.07',lab:[['That is the letter a, like apple.','Đó là chữ “a” của “apple”.'],['That is the letter t, like table.','Đó là chữ “t” của “table”.'],['That is the letter s, like sun.','Đó là chữ “s” của “sun”.']],rounds:[
    {ok:1,c:'t:mix',ask:['Tomato is on the list. Which letter does tomato start with?','Trên giấy có ghi “tomato”. “Tomato” bắt đầu bằng chữ nào?'],pr:['You found it: tomato starts with t!','Con tìm ra rồi: “tomato” bắt đầu bằng chữ “t”!']},
    {ok:2,c:'s:mix',ask:['And sandwich?','Còn “sandwich”?'],pr:['You found it: sandwich starts with s!','Con tìm ra rồi: “sandwich” bắt đầu bằng chữ “s”!']},
    {ok:0,c:'a:mix',ask:['And apple?','Còn “apple”?'],pr:['You found it: apple starts with a!','Con tìm ra rồi: “apple” bắt đầu bằng chữ “a”!']}]},
   {k:'write',ch:'t',at:[66,72.6],size:.56,guide:1,sk:'L2.E.WR.06',c:'write:t',cmd:['Write t for tomato on the board!','Con viết chữ “t” của “tomato” lên bảng nhé!'],pr:['You wrote the letter t again!','Con lại viết được chữ “t” rồi!']}]},
 {t:'lam',n:'Ôn: tên rice, fish, chicken',bg:'sieu-thi',cast:[...TEAM,PIP('pip')],props:[XE],
  do:{k:'pick',cards:[['do/ca'],['do/com'],['do/ga']],rowAt:'top',sk:'L2.W.FOOD.01',lab:[['That is a fish.','Đó là con cá: “fish”.'],['That is rice.','Đó là cơm: “rice”.'],['That is chicken.','Đó là thịt gà: “chicken”.']],rounds:[
   {ok:2,c:'chicken',ask:['The list says chicken. Find the chicken!','Trên giấy có ghi “chicken”. Con tìm “chicken” nhé!'],pr:['You found the chicken!','Con tìm ra “chicken” rồi: thịt gà!']},
   {ok:1,c:'rice',ask:['And where is the rice?','Còn “rice” ở đâu?'],pr:['You found the rice!','Con tìm ra “rice” rồi: cơm!']}]}},
 {t:'xem',n:'Cảnh hài: xe đẩy đầy quá, có cả Pip trong đó',funny:1,bg:'sieu-thi-tron',cast:[['Lam',14,4,{w:16,pose:'chi-tay'}],['Na',86,4,{w:15,dir:'trai'}]],
  props:[['pip','do/pip-nup',50,17,13,{hide:1,z:2,on:'*'}],['xe','do/xe-day',50,4,30,{z:3}],['h1','do/hop-qua',47,24,10,{z:4,on:'*'}],['h2','do/tui-giay',55,24,8,{z:4,on:'*'}],['h3','do/sua',50,36,6,{z:4,on:'*'}],['la','do/la-bap-cai',50,44,12,{z:5,on:'*'}]],
  anim:[['say','C','The trolley is very, very full…','Cái xe đẩy đầy ơi là đầy…'],['par',[['sfx','rumble'],['cls','h1','u3shake',700],['cls','h2','u3shake',700],['cls','h3','u3shake',700],['cls','la','u3shake',700]]],
   ['par',[['sfx','pip'],['show','pip'],['mv','pip',50,38,500],['mv','la',50,58,500],['mv','h3',34,4,600,{arc:10}],['face','lam','surprised']]],['say','Lam','Pip is not on the list!','Trên giấy đâu có ghi Pip!'],
   ['par',[['sfx','giggle'],['pose','na','nhay',900],['cls','pip','u3hop',900]]]]},
 {t:'doc',n:'Pip uống hết một hộp sữa',bg:'sieu-thi',cast:[...TEAM,PIP('pip-sua')],props:[XE,['sua','do/sua',80.6,4,5,{on:'*',z:4}]],pre:[['sfx','slurp']],
  say:[['C','Pip drinks a whole carton of milk.','Pip uống hết cả một hộp sữa.'],['Ben','A milk moustache: milk goes on the menu!','Ria mép sữa kìa: sữa được ghi vào thực đơn!']]},
 U3.signPage([['Ben',9,4,{w:15}],['Na',23,4,{w:15}],PIP('pip-sua',82,17)],{bg:'sieu-thi-tron'}),
]}; })();
