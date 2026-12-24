/* MÀN 7 · Ngã ba trong rừng (The Crossroads)
   ⭐ "It has ___. It can ___." (wings, tail, legs; fly, swim, hop) · ➕ hình nào, chữ đầu nào (trong các chữ đã học)
   🔁 con vật trong rừng · chữ m · ba nơi sống · bộ phận cơ thể (Unit 2) · lượt lời (micro) */
(()=>{ const {A,KIDS,pip,SK}=U4.H, X='nga-ba', T='rung-gia-tron', T0='rung-tron-0', PL=['Polly',50,4,{w:8}];
 const ELE=A('voi','voi',82,5,{w:27,flip:1});
U4.L[7]={key:'nga-ba',en:'The Crossroads',vi:'Ngã ba trong rừng',bg0:'nga-ba',
 clue:['do/voi','A friend card: the old elephant!','Thẻ bạn thú: bà voi già!'],
 bye:[['C','Next, we run down to the sea.','Tiếp theo, mình chạy ra biển nhé.']],
 pages:[
 {t:'doc',n:'Bà voi già bên sông',bg:T,go:1,cast:[...KIDS],props:[pip(52,'pip'),ELE],pre:[['sfx','trumpet']],
  say:[['C','By the river sits an old, wise elephant.','Bên sông có một bà voi già thông thái.'],['P','She asks: Pip, what does your family look like?','Bà hỏi: Pip ơi, nhà con trông thế nào?']]},
 {t:'lam',n:'Ôn Unit 2: bộ phận cơ thể (leg, arm)',bg:T,cast:[['Lam',46,3,{w:44}]],props:[['zm','@lam',100,140,190],['zl','@lam',90,210,40],['za','@lam',142,170,34]],
  do:{k:'pick',opts:['zl','za','zm'],sk:'L2.W.BODY.01',lab:[['That is his leg.','Đó là chân.'],['That is his arm.','Đó là tay.'],null],rounds:[
   {ok:'zl',c:'leg',ask:['To tell about an animal, we name its parts. Tap Lam’s leg!','Muốn tả một con vật thì mình gọi tên các bộ phận. Con chạm vào chân của Lam nhé!'],pr:['You found Lam’s leg!','Con tìm ra chân của Lam rồi!']},
   {ok:'za',c:'arm',ask:['Now tap Lam’s arm!','Giờ con chạm vào tay của Lam nhé!'],pr:['You found Lam’s arm!','Con tìm ra tay của Lam rồi!']}]}},
 {t:'lam',n:'Mới: It has ___ (wings, tail, legs)',bg:T,cast:[],props:[A('chim','chim',20,5,{w:14}),A('khi','khi',50,5,{w:14}),A('ca','ca',80,5,{w:15})],
  do:{k:'pick',opts:['chim','khi','ca'],sk:SK.an4,lab:[['The bird has wings.','Con chim có cánh.'],['The monkey has a long tail.','Chú khỉ có cái đuôi dài.'],['The fish has no legs.','Con cá không có chân.']],rounds:[
   {ok:'chim',c:'has:wings',ask:['The elephant plays a game. It *has* wings: who is it?','Bà voi bày một trò chơi. Nó *có* cánh: đó là ai?'],pr:['The bird has wings!','Con chim có cánh!']},
   {ok:'khi',c:'has:tail',ask:['It *has* a long tail: who is it?','Nó *có* cái đuôi dài: đó là ai?'],pr:['The monkey has a long tail!','Chú khỉ có cái đuôi dài!']},
   {ok:'ca',c:'has:nolegs',ask:['It *has* no legs: who is it?','Nó không *có* chân: đó là ai?'],pr:['The fish has no legs!','Con cá không có chân!']}]}},
 {t:'lam',n:'Mới: It can ___ (fly, swim, hop)',bg:T,cast:[],props:[A('chim','chim',20,5,{w:14}),A('ca','ca',50,5,{w:15}),A('ech','ech',80,5,{w:13})],
  do:{k:'pick',opts:['chim','ca','ech'],sk:SK.an4,lab:[['The bird can fly.','Con chim biết bay.'],['The fish can swim.','Con cá biết bơi.'],['The frog can hop.','Chú ếch biết nhảy.']],rounds:[
   {ok:'chim',c:'can:fly',ask:['It *can* fly: who is it?','Nó *biết* bay: đó là ai?'],pr:['The bird can fly!','Con chim biết bay!'],then:[['mv','chim',20,30,400],['mv','chim',20,5,400]]},
   {ok:'ech',c:'can:hop',ask:['It *can* hop: who is it?','Nó *biết* nhảy: đó là ai?'],pr:['The frog can hop!','Chú ếch biết nhảy!'],then:[['cls','ech','u4hop',700],['sfx','hop']]},
   {ok:'ca',oks:['ca','ech'],c:'can:swim',ask:['It *can* swim: who is it?','Nó *biết* bơi: đó là ai?'],pr:['Yes, it can swim!','Đúng rồi, bạn ấy biết bơi!']}]}},
 {t:'lam',n:'Mới: câu đố của bà voi (It has… It can…)',bg:T,cast:[],props:[A('bo','bo',14,5,{w:19}),A('vit','vit-me',40,5,{w:13}),A('tho','tho',62,5,{w:11}),A('ran','ran',86,5,{w:17})],
  do:{k:'pick',opts:['bo','vit','tho','ran'],sk:SK.an4,lab:[['That is the cow.','Đó là cô bò.'],['That is the duck.','Đó là cô vịt.'],['That is the rabbit.','Đó là bạn thỏ.'],['That is the snake.','Đó là chú rắn.']],rounds:[
   {ok:'vit',c:'riddle',ask:['It has wings, and it can swim. Who is it?','Nó có cánh và biết bơi. Đó là ai?'],pr:['The duck has wings, and it can swim!','Cô vịt có cánh và biết bơi!']},
   {ok:'tho',c:'riddle',ask:['It has long ears, and it can hop. Who is it?','Nó có đôi tai dài và biết nhảy. Đó là ai?'],pr:['The rabbit has long ears, and it can hop!','Bạn thỏ có đôi tai dài và biết nhảy!']},
   {ok:'ran',c:'riddle',ask:['It has no legs, and it lives in the forest. Who is it?','Nó không có chân và sống trong rừng. Đó là ai?'],pr:['The snake has no legs!','Chú rắn không có chân!']}]}},
 {t:'lam',n:'Lượt của Na, lượt của bé: tả nhà Pip',bg:T,cast:[['Na',12,4,{w:15}]],props:[pip(34,'pip-vui',{w:15}),ELE],
  say:[['Na','My turn: Pip’s mum has a long tail, and she can hop.','Tới lượt mình: Mẹ của Pip có cái đuôi dài, và mẹ biết nhảy.']],
  do:{k:'mic',who:'Na',model:['It has a long tail.','Nó có cái đuôi dài.'],kws:['tail','long','has'],x:56,b:87,sk:SK.an4}},
 {t:'doc',n:'Bà voi biết!',bg:T,cast:[...KIDS],props:[pip(52,'pip-o'),ELE],pre:[['sfx','trumpet'],['cls','voi','u4hop',700]],
  say:[['C','The old elephant flaps her big ears: she knows!','Bà voi già vẫy đôi tai to: bà biết rồi!'],['P','She says: big ones with long tails live by the sea!','Bà bảo: những con to có đuôi dài sống ở phía biển!']]},
 {t:'xem',n:'Cảnh hài: Lam cũng muốn bay',funny:1,bg:T,cast:[['Lam',40,4,{w:15}],['Polly',64,4,{w:9}]],props:[['la','do/bui',84,3,22,{z:4}]],
  anim:[['say','P','I can fly!','Mình biết bay!'],['par',[['fly','polly',64,48,600],['sfx','whoosh']]],['pose','lam','nhay',500],['say','Lam','I can fly, too!','Mình cũng biết bay!'],
   ['par',[['mv','lam',84,6,800,{arc:30}],['face','lam','surprised']]],['par',[['sfx','thump'],['cls','la','u4shake',700]]],['fly','polly',64,4,600],['par',[['sfx','giggle'],['face','lam','happy']]]],end:[['lam',84,6]]},
 {t:'doc',n:'Ngã ba: tranh trên biển chữ rơi hết',bg:X,cast:[['Ben',12,4,{w:15}],['Na',88,4,{w:15,dir:'trai'}]],props:[['b1','bien:m',32,4,13],['b2','bien:d',50,4,13],['b3','bien:s',68,4,13]],
  say:[['C','The path splits in three, and the signs have lost their pictures.','Lối đi rẽ làm ba, mà tranh trên các tấm biển rơi mất hết.'],['Ben','Each picture goes on its first letter!','Tranh nào thì gắn vào chữ đầu của nó!']]},
 {t:'lam',n:'Mới phụ: gắn tranh vào chữ đầu (m, d, s)',bg:T0,guide:1,cast:[],props:[['b1','bien:m',12,4,15,{on:'*'}],['b2','bien:d',50,4,15,{on:'*'}],['b3','bien:s',88,4,15,{on:'*'}],A('khi','khi',69,5,{w:9.6,z:4}),['mt','do/mat-troi',26,5,9.6,{z:4}],A('vit','vit-me',37,5,{w:9.6,z:4})],
  do:{k:'drag',items:[['vit','b2'],['khi','b1'],['mt','b3']],at:{vit:[50,31.5],khi:[12,31.5],mt:[88,31.5]},sk:SK.ph9,c:'pic2ltr',
   cmd:['Put each picture on the sign with its first letter.','Con gắn mỗi bức tranh vào tấm biển có chữ đầu của nó nhé.'],
   bad:{vit:['Duck starts with d.','“Duck” bắt đầu bằng chữ “d”.'],khi:['Monkey starts with m.','“Monkey” bắt đầu bằng chữ “m”.'],mt:['Sun starts with s.','“Sun” bắt đầu bằng chữ “s”.']},
   pr:['Monkey on m, duck on d, sun on s!','“Monkey” ở chữ “m”, “duck” ở chữ “d”, “sun” ở chữ “s”!']}},
 {t:'lam',n:'Mới phụ: tranh này, chữ đầu nào (g, m, c)',bg:T0,cast:[],props:[A('de','de',50,5,{w:20})],
  do:[{k:'pick',cards:[['ltr:c'],['ltr:g'],['ltr:m']],rowAt:'top',sk:SK.ph9,lab:[['That letter is for cat.','Chữ đó là chữ đầu của “cat”.'],['That letter is for goat.','Chữ đó là chữ đầu của “goat”.'],['That letter is for monkey.','Chữ đó là chữ đầu của “monkey”.']],rounds:[
    {ok:1,c:'pic2ltr',ask:['More pictures! Which letter does *goat* start with?','Còn tranh nữa này! “Goat” bắt đầu bằng chữ nào?'],pr:['Goat starts with g!','“Goat” bắt đầu bằng chữ “g”!']},
    {ok:0,c:'pic2ltr',pre:[['art','de','do/meo']],ask:['Which letter does *cat* start with?','“Cat” bắt đầu bằng chữ nào?'],pr:['Cat starts with c!','“Cat” bắt đầu bằng chữ “c”!']},
    {ok:2,c:'pic2ltr',pre:[['art','de','do/xoai']],ask:['And which letter does *mango* start with?','Còn “mango” bắt đầu bằng chữ nào?'],pr:['Mango starts with m!','“Mango” bắt đầu bằng chữ “m”!']}]}]},
 {t:'lam',n:'Ôn: ba nơi sống (farm, pond, forest)',bg:T0,cast:[],props:[['nt','do/nha-kho',11,9,17,{on:'*'}],['ao','do/ao-nho',50,4,16,{on:'*'}],['ru','do/the-rung',88,9,20,{on:'*'}],A('ech','ech',25.4,5,{w:9,z:4}),A('sutu','su-tu',35.8,5,{w:10.4,z:4}),A('heo','heo',63.6,5,{w:9.6,z:4}),A('khi','khi',73.9,5,{w:8.6,z:4})],
  do:{k:'drag',items:[['ech','ao'],['sutu','ru'],['heo','nt'],['khi','ru']],at:{ech:[50,8],sutu:[83.4,2],heo:[11,2],khi:[93.8,2]},sk:SK.an3,c:'home:sort',
   cmd:['Before we go, take each animal home: farm, pond, or forest?','Trước khi đi, con đưa từng bạn về nhà nhé: nông trại, ao, hay rừng?'],
   bad:{ech:['The frog lives in the pond.','Chú ếch sống ở ao.'],sutu:['The lion lives in the forest.','Bác sư tử sống trong rừng.'],heo:['The pig lives on the farm.','Chú lợn sống ở nông trại.'],khi:['The monkey lives in the forest.','Chú khỉ sống trong rừng.']},
   pr:['You took every animal home!','Con đưa bạn nào về nhà bạn nấy rồi!']}},
 {t:'lam',n:'Biển nào chỉ ra biển? (sea bắt đầu bằng s)',bg:X,cast:[['Ben',12,4,{w:15}]],props:[['b1','bien:m',36,4,14],['b2','bien:d',56,4,14],['b3','bien:s',76,4,14]],
  do:{k:'pick',opts:['b1','b2','b3'],ok:'b3',sk:'L2.E.PH.07',c:'ltr:s',ask:['We want the sea. Which sign has the first letter of *sea*?','Mình muốn ra biển. Tấm biển nào có chữ đầu của “sea”?'],lab:[['That letter is for monkey.','Chữ đó là chữ đầu của “monkey”.'],['That letter is for duck.','Chữ đó là chữ đầu của “duck”.'],null],pr:['Sea starts like sun: this way!','“Sea” bắt đầu giống “sun”: đi lối này!']}},
 {t:'xem',n:'Cảnh hài: chú khỉ lộn ngược tấm biển',funny:1,bg:X,cast:[['Ben',12,4,{w:15}],['Na',30,4,{w:15}]],props:[['b3','bien:s',62,4,15],A('khi','khi',84,5,{w:13})],
  anim:[['mv','khi',72,5,500,{arc:10}],['sfx','ooh'],['par',[['rot','b3',180,500],['sfx','creak']]],['face','ben','surprised'],['par',[['rot','ben',-18,400],['rot','na',-18,400]]],
   ['say','Na','It is still an s, upside down!','Lộn ngược lại vẫn là chữ “s” kìa!'],['par',[['sfx','giggle'],['cls','khi','u4hop',900]]],['par',[['rot','b3',0,400],['rot','ben',0,400],['rot','na',0,400]]],['face','ben','happy']],end:[['khi',72,5]]},
 {t:'lam',n:'Thẻ bạn thú: bà voi già, bé ký chữ đầu của tên',bg:T,cast:[['Ben',12,4,{w:15,pose:'cam-do'}],['Na',27,4,{w:15}],['Lam',42,4,{w:15}]],props:[['so','do/so-manh-moi',12,14,7.5,{z:4,on:'ben'}],ELE],
  say:[['C','The old elephant gives Ben a card for the Friends Book.','Bà voi già tặng Ben một tấm thẻ để dán vào Sổ Bạn Thú.']],do:{k:'sign'}},
]}; })();
