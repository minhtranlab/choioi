/* MÀN 3 · Xe trái cây của bác Tư ở cổng chợ (The Fruit Cart)
   ⭐ vị: sweet, sour, salty · ➕ chữ a: âm đầu và nét viết · 🔁 xếp nhóm · nói vật ở đâu · mặt số 8 · chữ s · việc nào dùng giác quan nào: ngửi, nếm (U2) · nét tròn (U2) */
/* Bố cục: cổng chợ có tháp đồng hồ ở dải giữa. Xe trái cây là đồ vật của trang, đứng trên vỉa hè; Polly đậu trên nóc dù. Trang nếm: Pip đứng bên trái,
   ba món nằm trên cái bàn gỗ, cách nhau 14%. Trang nhìn gần và trang viết dùng nền trơn (cong-cho-tron). */
(()=>{ const TEAM=[['Lam',7,4,{w:15}],['Na',20.5,4,{w:15}],['Ben',34,4,{w:15}]], PIP=(art,x=47.5,w=16,o={})=>['Pip',x,4,{w,art:'do/'+art,...o}], TU=(art='bac-tu',x=90,o={})=>['BacTu',x,4,{w:16,art:'do/'+art,...o}];
 const XE=['xe','do/xe-trai-cay',69,4,24], PX=['Polly',69,34.4,{w:7,on:'xe'}], BAN=['ban','do/ban-go',62,4,50];
 const FOOD=[['xl','do/xoai-lat',46,31.6,13,{on:'ban',z:4}],['ch','do/chanh',62,31.6,11.6,{on:'ban',z:4}],['mu','do/muoi',77,31.6,10,{on:'ban',z:4}]];
 const TL=[['The mango is sweet.','Xoài chín thì ngọt.'],['The lime is sour.','Chanh thì chua.'],['Salt is salty.','Muối thì mặn.']];
 const SENSE=[['That is a nose.','Đó là cái mũi.'],['That is a tongue.','Đó là cái lưỡi.'],['That is an ear.','Đó là cái tai.']];
 const CIRC=[...Array(13).keys()].map(k=>{ const a=(-90-30*k)*Math.PI/180; return [50+15.4*Math.cos(a),60+22*Math.sin(a)] });
U3.L[3]={key:'xe-trai-cay',en:'The Fruit Cart',vi:'Xe trái cây ở cổng chợ',bg0:'cong-cho',
 clue:['do/xoai-lat','Card four: Pip likes sweet mango!','Thẻ số bốn: Pip thích xoài ngọt!'],
 bye:[['C','Sniff, sniff! Warm bread, across the street!','Hít, hít! Mùi bánh mì nóng ở bên kia đường!']],
 pages:[
 {t:'doc',n:'Tiếng chuông là xe trái cây của bác Tư',bg:'cong-cho',go:1,cast:[...TEAM,PIP('pip-o'),TU('bac-tu-vay'),PX],props:[XE],pre:[['sfx','cart']],
  say:[['C','The bell is Uncle Tu’s fruit cart.','Tiếng chuông là xe trái cây của bác Tư.'],['BacTu','Come and taste, little ones!','Lại đây nếm thử nào, các con!']]},
 {t:'lam',n:'Ôn: ngửi bằng mũi, nếm bằng lưỡi',cast:[...TEAM,PIP('pip-ha'),TU(),PX],
  do:{k:'pick',cards:[['do/the-mui'],['do/the-luoi'],['do/the-tai']],rowAt:'top',sk:'L2.W.BODY.04',lab:SENSE,rounds:[
   {ok:0,c:'act:smell',pre:[['sfx','sniff']],ask:['Pip smells the ripe mango. What does Pip smell with?','Pip ngửi mùi xoài chín. Pip ngửi bằng gì nhỉ?'],pr:['You found the nose: Pip smells with its nose!','Con tìm ra cái mũi: Pip ngửi bằng mũi!']},
   {ok:1,c:'act:taste',ask:['And what will Pip taste with?','Còn Pip sẽ nếm bằng gì?'],pr:['You found the tongue: Pip tastes with its tongue!','Con tìm ra cái lưỡi: Pip nếm bằng lưỡi!']}]}},
 {t:'lam',n:'Mới: Pip nếm ba vị (sweet, sour, salty)',bg:'cong-cho-tron',cast:[PIP('pip-ha',16,20),['Polly',93,4,{w:8,dir:'trai'}]],props:[BAN,...FOOD],
  do:[{k:'tap',ids:['xl'],cmd:['Uncle Tu has three tastes for Pip. Tap the ripe mango!','Bác Tư có ba vị cho Pip nếm thử. Con chạm vào miếng xoài chín nhé!'],
     then:{xl:[['mv','xl',25,19,450,{arc:8}],['par',[['sfx','munch'],['art','pip','do/pip-an'],['cls','pip','u3chew',900]]],['mv','xl',46,31.6,400,{arc:6}],['art','pip','do/pip-yum'],['tag','t1',46,47,'sweet',0,'ngọt'],['say','BacTu','The mango is *sweet*!','Xoài chín thì *ngọt*!'],['say','P','Sweet! Sweet!','Ngọt! Ngọt!']]}},
   {k:'tap',ids:['ch'],pre:[['art','pip','do/pip-ha']],cmd:['Now tap the lime for Pip!','Giờ con chạm vào quả chanh cho Pip nhé!'],
     then:{ch:[['mv','ch',25,19,450,{arc:8}],['par',[['sfx','slurp'],['art','pip','do/pip-chua'],['cls','pip','u3shake',800]]],['mv','ch',62,31.6,400,{arc:6}],['tag','t2',62,47,'sour',0,'chua'],['say','BacTu','The lime is *sour*!','Chanh thì *chua*!'],['say','P','Sour! Sour!','Chua! Chua!']]}},
   {k:'tap',ids:['mu'],pre:[['art','pip','do/pip-ha']],cmd:['And now a little salt!','Còn bây giờ là một chút muối!'],
     then:{mu:[['mv','mu',25,19,450,{arc:8}],['par',[['sfx','bleh'],['art','pip','do/pip-man'],['cls','pip','u3shake',800]]],['mv','mu',77,31.6,400,{arc:6}],['tag','t3',77,47,'salty',0,'mặn'],['say','BacTu','Salt is *salty*!','Muối thì *mặn*!'],['say','P','Salty! Salty!','Mặn! Mặn!']]},
     pr:['You gave Pip three tastes: sweet, sour and salty!','Con cho Pip nếm ba vị: ngọt, chua và mặn!']}]},
 {t:'lam',n:'Mới: cái nào chua, cái nào mặn, cái nào ngọt',cast:[PIP('pip',16,20),['Polly',93,4,{w:8,dir:'trai'}]],props:[BAN,...FOOD],
  do:{k:'pick',opts:['xl','ch','mu'],sk:'L2.W.FOOD.03',lab:TL,rounds:[
   {ok:'ch',c:'sour',ask:['Which one is sour? Tap it!','Cái nào chua? Con chạm vào nhé!'],pr:['You found the sour one: the lime!','Con tìm ra thứ chua rồi: quả chanh!']},
   {ok:'mu',c:'salty',ask:['And which one is salty?','Còn cái nào mặn?'],pr:['You found the salty one: the salt!','Con tìm ra thứ mặn rồi: muối!']},
   {ok:'xl',c:'sweet',ask:['Now, the sweet one!','Giờ tới cái ngọt!'],pr:['You found the sweet one: the mango!','Con tìm ra thứ ngọt rồi: xoài chín!']}]}},
 {t:'lam',n:'Khoe: Pip sẽ làm bộ mặt nào',cast:[['Polly',93,4,{w:8,dir:'trai'}]],props:[BAN,['xx','do/xoai-xanh',62,31.6,13,{on:'ban',z:4}],['chuoi','do/chuoi',62,31.6,15,{on:'ban',z:4,hide:1}]],
  do:{k:'pick',cards:[['do/pip-yum'],['do/pip-chua'],['do/pip-man']],rowAt:'top',optCls:'big',sk:'L2.W.FOOD.03',
   lab:[['That is Pip’s sweet face.','Đó là bộ mặt của Pip khi ăn ngọt.'],['That is Pip’s sour face.','Đó là bộ mặt của Pip khi ăn chua.'],['That is Pip’s salty face.','Đó là bộ mặt của Pip khi ăn mặn.']],rounds:[
   {ok:1,c:'sour',ask:['A green mango is sour. Which face will Pip make?','Xoài xanh thì chua. Pip sẽ làm bộ mặt nào?'],pr:['You found Pip’s sour face!','Con tìm ra bộ mặt chua của Pip rồi!']},
   {ok:0,c:'sweet',pre:[['hide','xx'],['show','chuoi']],ask:['A banana is sweet. Which face now?','Chuối thì ngọt. Giờ là bộ mặt nào?'],pr:['You found Pip’s sweet face!','Con tìm ra bộ mặt ngọt của Pip rồi!']}]}},
 {t:'doc',n:'Mới phụ: apple bắt đầu bằng chữ a',cast:[TU('bac-tu-dua',13),PIP('pip',90,17,{flip:1})],props:[['tao','do/tao',24,19.4,6,{z:4,on:'bactu'}],['bd','do/bang-den',58,4,32],['a','chu:a',58,17,13,{z:4,on:'bd',cls:'u3phan'}]],
  say:[['BacTu','An apple for you, Pip?','Pip ăn một quả táo nhé?'],['C','Apple starts with this letter, *a*.','“Apple” bắt đầu bằng chữ này, chữ “a”.']]},
 {t:'lam',n:'Mới phụ: từ nào bắt đầu bằng chữ a; ôn chữ s',
  do:[{k:'pick',cards:[['do/kien'],['do/the-mat-troi']],rowAt:'top',ok:0,sk:'L2.E.PH.07',c:'a',ask:['Which one starts with a: ant, or sun?','Từ nào bắt đầu bằng chữ “a”: “ant”, hay “sun”?'],lab:[null,['Sun starts with s.','“Sun” bắt đầu bằng chữ “s”.']],pr:['You found it: ant starts with a!','Con tìm ra rồi: “ant” bắt đầu bằng chữ “a”!']},
   {k:'pick',cards:[['do/sua'],['do/tao']],rowAt:'top',ok:1,sk:'L2.E.PH.07',c:'a',ask:['And now: milk, or apple?','Còn bây giờ: “milk”, hay “apple”?'],lab:[['Milk starts like mango.','“Milk” bắt đầu giống “mango”.'],null],pr:['You found it: apple starts with a!','Con tìm ra rồi: “apple” bắt đầu bằng chữ “a”!']},
   {k:'pick',cards:[['chu:a'],['chu:s']],rowAt:'top',ok:1,sk:'L2.E.PH.07',c:'s',ask:['Sweet, sour, salty: which letter do they start with?','“Sweet”, “sour”, “salty”: các từ này bắt đầu bằng chữ nào?'],lab:[['That is the letter a, like apple.','Đó là chữ “a” của “apple”.'],null],pr:['You found it: they all start with s!','Con tìm ra rồi: các từ đó đều bắt đầu bằng chữ “s”!']}]},
 {t:'lam',n:'Ôn: nét tròn (vòng quanh quả cam)',cast:[['Polly',93,4,{w:8,dir:'trai'}]],props:[['cam','do/cam',50,23,23,{z:2}]],
  do:{k:'trace',path:CIRC,col:'#FF9F1C',sk:'L2.E.WR.03',c:'circle',cmd:['Uncle Tu peels an orange, round and round. Move your finger around it!','Bác Tư gọt quả cam, một vòng thật tròn. Con di ngón tay vòng quanh quả cam nhé!'],pr:['You drew a round line, all the way around!','Con vẽ được một vòng thật tròn rồi!']}},
 {t:'lam',n:'Mới phụ: viết chữ a',cast:[['Polly',93,4,{w:8,dir:'trai'}]],props:[['bd','do/bang-den',48,3,64]],
  do:{k:'write',ch:'a',at:[48,54.4],size:.96,sk:'L2.E.WR.06',c:'write:a',cmd:['Now the letter a: round, up, and down. Start at the green dot!','Giờ là chữ “a”: vòng tròn, đi lên, rồi kéo xuống. Con bắt đầu từ chấm xanh nhé!'],pr:['You wrote the letter a!','Con viết được chữ “a” rồi!'],
   end:[['P','A for apple! A for ant!','“A” của “apple”! “A” của “ant”!']]}},
 {t:'lam',n:'Ôn: xếp nhóm (đồ uống, rau củ)',bg:'cong-cho',cast:[...TEAM,PIP('pip'),TU(),PX],props:[XE],
  do:{k:'pick',cards:[['do/ca-rot'],['do/nuoc-cam'],['do/tao']],rowAt:'top',sk:'L2.W.FOOD.02',lab:[['A carrot is a vegetable.','Cà rốt là rau củ.'],['Juice is a drink.','Nước ép là đồ uống.'],['An apple is a fruit.','Quả táo là trái cây.']],rounds:[
   {ok:1,c:'drink',ask:['Uncle Tu needs a drink for the ice box. Which one is a drink?','Bác Tư cần một thứ đồ uống cho thùng đá. Cái nào là đồ uống?'],pr:['You found the drink: juice!','Con tìm ra đồ uống rồi: nước ép!']},
   {ok:0,c:'vegetable',ask:['And which one is a vegetable?','Còn cái nào là rau củ?'],pr:['You found the vegetable: a carrot!','Con tìm ra rau củ rồi: cà rốt!']}]}},
 {t:'lam',n:'Ôn: nói vật ở đâu (Polly ở bên cạnh xe)',bg:'cong-cho-tron',cast:[['Ben',12,4,{w:15}],['Polly',71,4,{w:8,dir:'trai'}]],props:[['xe','do/xe-trai-cay',50,4,28]],
  do:[{k:'pick',cards:[['do/vt-on'],['do/vt-next']],rowAt:'top',ok:1,sk:'L2.M.POS.04',c:'say:next',ask:['Where is Polly: on the cart, or next to the cart?','Polly ở đâu: trên xe, hay bên cạnh xe?'],lab:[['That card says: on.','Thẻ đó là: ở trên.'],null],pr:['You found it: Polly is next to the cart!','Con tìm ra rồi: Polly ở bên cạnh xe!']},
   {k:'mic',who:'Ben',pre:[['say','Ben','Polly is next to the cart.','Polly ở bên cạnh xe.']],model:['Polly is next to the cart.','Polly ở bên cạnh xe.'],kws:['next','cart'],x:74,b:62,sk:'L2.M.POS.04'}]},
 {t:'lam',n:'Ôn: mặt số 8 (tám lát táo)',bg:'cong-cho',cast:[...TEAM,PIP('pip-ha'),TU('bac-tu-dua'),PX],props:[XE],
  do:{k:'pick',cards:[['num:6'],['num:8'],['num:7']],rowAt:'top',ok:1,sk:'L2.M.NUM.07',c:'numeral:8',ask:['Eight slices of apple for the team. Find the number eight!','Tám lát táo cho cả đội. Con tìm số tám nhé!'],
   lab:[['That is the number six.','Đó là số sáu.'],null,['That is the number seven.','Đó là số bảy.']],pr:['You found the number eight!','Con tìm ra số tám rồi!']}},
 {t:'xem',n:'Cảnh hài: Pip và Ben cùng nhăn mặt vì chanh',funny:1,bg:'cong-cho-tron',cast:[['Na',8,4,{w:15}],['Ben',30,4,{w:17,pose:'cam-do'}],PIP('pip-ha',64,20),['Polly',92,4,{w:8,dir:'trai'}]],props:[['c1','do/chanh-lat',76.4,15,4.6,{z:4,on:'pip'}],['c2','do/chanh-lat',30,9.4,4.6,{z:4,on:'ben'}]],
  anim:[['say','C','One more lick of lime for Pip…','Pip liếm chanh thêm một lần nữa…'],['par',[['sfx','slurp'],['art','pip','do/pip-chua'],['cls','pip','u3shake',900]]],['par',[['sfx','giggle'],['pose','ben','nhay',800]]],
   ['say','Ben','It can’t be that sour!','Làm gì mà chua tới vậy!'],['mv','c2',30,24,300],['par',[['sfx','slurp'],['face','ben','surprised'],['cls','ben','u3shake',900],['mv','c2',30,9.4,300]]],['wait',400],['sfx','pip'],
   ['par',[['sfx','giggle'],['pose','na','nhay',900],['cls','polly','u3hop',900]]],['say','P','Sour! Sour!','Chua! Chua!']]},
 {t:'doc',n:'Pip chọn xoài ngọt',bg:'cong-cho',cast:[...TEAM,PIP('pip-yum'),TU(),PX],props:[XE,['xl','do/xoai-lat',47.5,8.6,6,{z:4,on:'pip'}]],
  say:[['C','No more lime: Pip wants the sweet mango!','Không ăn chanh nữa: Pip muốn xoài ngọt cơ!'],['Ben','Sweet mango goes on the menu.','Xoài ngọt được ghi vào thực đơn.']]},
 U3.signPage([['Ben',9,4,{w:15}],['Na',23,4,{w:15}],PIP('pip',82,17)],{bg:'cong-cho-tron'}),
]}; })();
