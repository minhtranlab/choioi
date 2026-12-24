/* MÀN 0 · Túi hạt giống (The Seed Bag)
   ⭐ từ của việc trồng cây: seed, soil, pot; "This is a ___." · 🟡 Mầm: bộ phận của cây: flower, leaf, stem, root
   🔁 đếm ra 10 (Unit 4) · con vật ăn gì (Unit 4: chim ăn hạt) · "What is this?" (Unit 3)
   Nối Unit 4: sáng hôm sau bữa tiệc ở Vịnh Dương Xỉ, cả đội đã về Sân chơi với túi hạt mẹ Pip tặng. */
(()=>{ const {A,KIDS,PL,SK,sign}=U5.H, G='san-choi', T='san-choi-tron', XS=[30,40.4,50.8,61.2,71.6,82];
 const PLANT=(big)=>big?[['re','do/bp-re',50,1,30,{z:1}],['than','do/bp-than',50,26.5,4.6,{z:3,on:'re'}],['la','do/bp-la',62,42.5,16,{z:2,on:'than'}],['hoa','do/bp-hoa',50,64,18,{z:4,on:'than'}]]
   :[['re','do/bp-re',78,3,18,{z:1}],['than','do/bp-than',78,14.4,2.8,{z:2,on:'re'}],['la','do/bp-la',84,24,9.6,{z:3,on:'than'}],['hoa','do/bp-hoa',78,36,11,{z:4,on:'than'}]];
U5.L[0]={key:'tui-hat',en:'The Seed Bag',vi:'Túi hạt giống',bg0:'san-choi',
 clue:['do/nk-0','A page for the Plant Diary: the bag of seeds!','Một trang cho Nhật ký cây: túi hạt giống!'],
 bye:[['C','Next, we go to the flower market for pots and soil.','Tiếp theo, mình ra chợ hoa mua chậu và đất nhé.']],
 pages:[
 {t:'doc',n:'Sáng hôm sau: cả đội đã về Sân chơi',bg:G,go:1,cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15,pose:'cam-do'}],['Ben',36,4,{w:15,pose:'cam-do'}],PL(52)],props:[['tui','do/tui-hat',22,9.5,6,{z:4,on:'na'}],['so','do/so-manh-moi',36,9.5,6,{z:4,on:'ben'}]],
  say:[['C','The team is back at the Playground, with a present from Fern Cove.','Cả đội đã về tới Sân chơi, mang theo một món quà từ Vịnh Dương Xỉ.'],['Na','The bag of seeds from Pip’s mum!','Túi hạt giống mẹ Pip tặng đây!']]},
 {t:'doc',n:'Na mở túi: hạt nhỏ, và một hạt thật to',bg:T,cast:[],props:[A('tui','tui-hat',12,5,{w:13,rot:-20}),...XS.map((x,i)=>A('h'+i,'hat-dau',x,5)),...XS.map((x,i)=>A('g'+i,'hat-dau',x,20)),A('hatto','hat-to',94,5,{w:8})],pre:[['sfx','pop']],
  say:[['C','Na opens the bag: little seeds roll out, and one very big seed!','Na mở túi: những hạt nhỏ lăn ra, và có một hạt thật to!'],['Ben','What will grow from them?','Chúng sẽ mọc thành cây gì nhỉ?']]},
 {t:'lam',n:'Ôn Unit 4: đếm ra 10 hạt vào tô',bg:T,cast:[],props:[A('to','to',13,4,{w:21,z:2,on:'*'}),A('chuong','chuong',94,4,{z:3}),...XS.map((x,i)=>A('h'+i,'hat-dau',x,5,{z:4,on:'*'})),...XS.map((x,i)=>A('g'+i,'hat-dau',x,20,{z:4,on:'*'}))],
  do:{k:'give',items:[...XS.map((x,i)=>'h'+i),...XS.map((x,i)=>'g'+i)],zone:'to',bell:'chuong',n:10,per:5,spread:3.5,lift:6.4,rowUp:3,sk:SK.n10,c:'give:10',
   cmd:['Ben needs *ten* seeds to plant. Put ten in the bowl, then ring the bell!','Ben cần *mười* hạt để gieo. Con bỏ mười hạt vào tô, xong thì rung chuông nhé!'],
   few:['Not ten yet! Count, and put in some more.','Chưa đủ mười đâu! Con đếm rồi bỏ thêm nhé.'],many:['Ten is enough! Now ring the bell.','Mười hạt là đủ rồi! Giờ con rung chuông nhé.'],pr:['You counted out ten seeds!','Con đếm ra đúng mười hạt rồi!']}},
 {t:'lam',n:'Ôn Unit 4: con chim ăn gì',bg:T,cast:[PL(50,{w:11})],props:[A('h1','hat-dau',68,5),A('h2','hat-dau',78,5)],
  do:{k:'pick',cards:[['do/ca'],['do/hat-dau'],['do/chuoi']],rowAt:'top',ok:1,sk:SK.an5,c:'eat:bird',ask:['Polly looks at the two seeds left. What does a bird eat?','Polly nhìn hai hạt còn lại. Con chim ăn gì nhỉ?'],
   lab:[['That is a fish.','Đó là con cá.'],null,['That is a banana.','Đó là quả chuối.']],pr:['A bird eats seeds!','Con chim ăn hạt!'],
   then:[['par',[['fly','polly',62,4,500],['sfx','crunch']]],['hide','h1'],['wait',300],['par',[['fly','polly',72,4,400],['sfx','crunch']]],['hide','h2'],['say','P','Yum! More seeds?','Ngon quá! Còn hạt không?']]}},
 {t:'xem',n:'Cảnh hài: Polly tha trộm hạt to',funny:1,bg:T,cast:[PL(26,{w:10,dir:'phai'}),['Lam',84,4,{w:15,dir:'trai'}]],props:[A('hatto','hat-to',52,5,{w:8})],
  anim:[['fly','polly',47,4,700],['par',[['mv','hatto',52,13,450],['mv','polly',47,11,450],['sfx','creak']]],['par',[['mv','hatto',52,5,180],['mv','polly',40,4,260],['rot','polly',-100,260],['sfx','thump']]],['face','lam','surprised'],
   ['say','Lam','Not the big one, Polly: that seed is for planting!','Hạt to thì không được đâu Polly: hạt đó để gieo mà!'],['rot','polly',0,300],['say','P','For planting!','Để gieo!'],['sfx','giggle'],['face','lam','happy']],end:[['polly',40,4]]},
 {t:'doc',n:'Hạt to là hạt gì?',bg:G,cast:[['Lam',8,4,{w:15,pose:'cam-do'}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}],PL(52)],props:[['hatto','do/hat-to',8,10,4.6,{z:4,on:'lam'}]],
  say:[['C','Nobody knows what the big seed will be.','Không ai biết hạt to sẽ thành cây gì.'],['Ben','We plant it, and then we will see!','Mình gieo nó xuống, rồi sẽ biết thôi!']]},
 {t:'lam',n:'Ôn Unit 3: hỏi "What is this?"',bg:T,cast:[['Na',20,4,{w:15,pose:'chi-tay'}]],props:[A('chau','chau',60,5,{w:15})],
  say:[['Na','What is this?','Cái gì đây nhỉ?']],
  do:{k:'mic',who:'Na',model:['What is this?','Cái gì đây nhỉ?'],kws:['what','this'],x:60,b:87,sk:SK.ls5,end:[['C','This is a *pot*.','Đây là “pot”, cái chậu.']]}},
 {t:'lam',n:'Mới: seed, soil, pot; nói "This is a seed."',bg:T,cast:[],props:[A('hat','hat-to',20,5,{w:9}),A('dat','dat',50,5,{w:17}),A('chau','chau',80,5,{w:15})],
  do:[{k:'pick',opts:['hat','dat','chau'],sk:SK.pl2,lab:[['That is the seed.','Đó là hạt.'],['That is the soil.','Đó là đất.'],['That is the pot.','Đó là cái chậu.']],rounds:[
   {ok:'chau',c:'word:pot',ask:['We plant in a *pot*. Tap the pot!','Mình trồng cây trong “pot”, cái chậu. Con chạm vào cái chậu nhé!'],pr:['You found the pot!','Con tìm ra cái chậu rồi!']},
   {ok:'dat',c:'word:soil',ask:['*Soil* is soft and brown. Tap the soil!','“Soil” là đất, mềm và có màu nâu. Con chạm vào đất nhé!'],pr:['You found the soil!','Con tìm ra đất rồi!']},
   {ok:'hat',c:'word:seed',ask:['And this little thing is a *seed*. Tap the seed!','Còn cái nho nhỏ này là “seed”, hạt giống. Con chạm vào hạt nhé!'],pr:['You found the seed!','Con tìm ra hạt rồi!']}]},
   {k:'mic',who:'Lam',pre:[['say','Lam','This is a seed.','Đây là hạt giống.']],model:['This is a seed.','Đây là hạt giống.'],kws:['this','seed'],x:50,b:87,sk:SK.ls3}]},
 {t:'doc',n:'Hạt sẽ lớn thành cây, như cây hoa cạnh hàng rào',bg:G,cast:[...KIDS],props:PLANT(false),
  say:[['C','A seed grows into a plant, like this one by the fence.','Hạt sẽ lớn lên thành cây, như cái cây cạnh hàng rào này.'],['Lam','Come and look at all its parts!','Lại xem nó có những gì nào!']]},
 {t:'lam',n:'Mầm: chạm từng bộ phận của cây',bg:T,de:'cây hoa gồm bốn bộ phận nối liền nhau',cast:[],props:PLANT(true),
  do:{k:'tap',ids:['hoa','la','than','re'],sk:SK.pl1,cmd:['A plant has four parts. Tap each part!','Cái cây có bốn bộ phận. Con chạm vào từng bộ phận nhé!'],
   each:{hoa:['This is the *flower*.','Đây là “flower”, bông hoa.'],la:['This is a *leaf*.','Đây là “leaf”, cái lá.'],than:['This is the *stem*.','Đây là “stem”, cái thân.'],re:['Down in the soil is the *root*.','Nằm dưới đất là “root”, cái rễ.']}}},
 {t:'lam',n:'Mầm: flower, leaf, stem, root ở đâu',bg:T,de:'cây hoa gồm bốn bộ phận nối liền nhau',cast:[],props:PLANT(true),
  do:{k:'pick',opts:['hoa','la','than','re'],sk:SK.pl1,lab:[['That is the flower.','Đó là bông hoa.'],['That is the leaf.','Đó là cái lá.'],['That is the stem.','Đó là cái thân.'],['That is the root.','Đó là cái rễ.']],rounds:[
   {ok:'la',c:'part:leaf',ask:['Tap the *leaf*!','Con chạm vào “leaf”, cái lá nhé!'],pr:['You found the leaf!','Con tìm ra cái lá rồi!']},
   {ok:'re',c:'part:root',ask:['Where is the *root*?','“Root”, cái rễ, ở đâu?'],pr:['You found the root!','Con tìm ra cái rễ rồi!']},
   {ok:'than',c:'part:stem',ask:['Tap the *stem*!','Con chạm vào “stem”, cái thân nhé!'],pr:['You found the stem!','Con tìm ra cái thân rồi!']},
   {ok:'hoa',c:'part:flower',ask:['And tap the *flower*!','Con chạm vào “flower”, bông hoa nữa nhé!'],pr:['You found the flower!','Con tìm ra bông hoa rồi!']}]}},
 {t:'xem',n:'Na tưởng tượng: hạt nằm trong đất rồi lớn lên',bg:T,cast:[['Na',18,4,{w:15,f:'excited'}]],props:[A('chau','chau-dat',60,5,{w:15}),A('hat','hat-dau',60,34,{w:5,z:4,on:'*'})],
  anim:[['mv','hat',60,15,600],['hide','hat'],['sfx','pop'],['wait',500],['art','chau','do/chau-mam'],['sfx','magic'],['wait',700],['art','chau','do/chau-cay'],['sfx','magic'],['cls','chau','u5hop',800],
   ['say','Na','One day, our seeds will be plants, too!','Rồi một ngày, hạt của tụi mình cũng thành cây như thế!']]},
 {t:'doc',n:'Sân chơi chỉ có một cái chậu: ra chợ hoa',bg:G,cast:[...KIDS,PL(52)],props:[A('chau','chau',72,5,{w:13})],
  say:[['C','But the Playground has only one pot, and no soil.','Nhưng Sân chơi chỉ có một cái chậu, và không có đất.'],['Lam','Let’s go to the flower market!','Mình ra chợ hoa đi!']]},
 sign(G,['C','Ben starts a Plant Diary: page one is the bag of seeds.','Ben mở một cuốn Nhật ký cây: trang đầu là túi hạt giống.']),
]}; })();
