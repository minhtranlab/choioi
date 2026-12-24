/* MÀN 5 · Bờ lau (The Reeds)
   ⭐ gộp hai nhóm, tổng đến 5 (đếm tất cả) · ➕ âm /g/, chữ g (goose, goat), tô chữ g
   🔁 con vật ở ao · đếm lùi từ 5 · nhìn nhanh 1–3 (Unit 1) · nhiều hơn/ít hơn (Unit 3) · thêm một (Unit 2: 4 và thêm 1)
   Ngỗng con dùng hình vịt con của Unit 2 (chép sang art/u4), cỡ nhỏ. */
(()=>{ const {A,KIDS,pip,SK}=U4.H, R='bo-lau', T='bo-lau-tron', C0='co-tron', PL=['Polly',50,4,{w:8}];
 const gl=(id,x,b,o)=>A(id,'vit-con',x,b==null?5:b,{w:7.6,...(o||{})}), L2=[14,25], R3=[66,77,88], MID=[28,39,50,61,72];
U4.L[5]={key:'bo-lau',en:'The Reeds',vi:'Bờ lau',bg0:'bo-lau',
 clue:['do/ngong','A friend card: the mother goose!','Thẻ bạn thú: cô ngỗng mẹ!'],
 bye:[['C','Next, we follow the river into the forest.','Tiếp theo, mình đi theo con sông vào rừng nhé.']],
 pages:[
 {t:'doc',n:'Ngỗng mẹ chạy tìm con',bg:R,go:1,cast:[...KIDS],props:[pip(52,'pip-o',{w:13}),A('ngong','ngong',80,5,{w:14})],pre:[['sfx','honk']],
  say:[['C','In the reeds, a mother goose runs here and there.','Trong đám lau, một cô ngỗng mẹ chạy tới chạy lui.'],['C','Honk, honk: she cannot find her babies.','Quác, quác: cô ấy không tìm thấy các con.']]},
 {t:'doc',n:'Pip hiểu ngay: Pip cũng lạc mẹ',bg:R,cast:[...KIDS],props:[pip(62,'pip-so',{w:13}),A('ngong','ngong',80,5,{w:14})],
  say:[['C','Pip knows how that feels.','Pip hiểu cảm giác ấy lắm.'],['Na','We will help you, mother goose!','Tụi mình sẽ giúp cô, ngỗng mẹ ơi!']]},
 {t:'lam',n:'Từ mới goose; ôn con vật ở ao',bg:T,cast:[],props:[A('ngong','ngong',20,5,{w:16}),A('ech','ech',52,5,{w:12}),A('vit','vit-me',82,5,{w:14})],
  do:{k:'pick',opts:['ngong','ech','vit'],sk:SK.an2,lab:[['That is the goose.','Đó là cô ngỗng.'],['That is the frog.','Đó là chú ếch.'],['That is the duck.','Đó là cô vịt.']],rounds:[
   {ok:'ngong',c:'name:goose',pre:[['sfx','honk']],ask:['The *goose* has a long neck, and says honk. Tap the goose!','“Goose”, cô ngỗng, có cái cổ dài và kêu “honk”. Con chạm vào cô ngỗng nhé!'],pr:['You found the goose!','Con tìm ra cô ngỗng rồi!']},
   {ok:'ech',c:'pond',sk:SK.an3,ask:['Who lives in the pond, and says ribbit?','Bạn nào sống ở ao và kêu “ộp ộp”?'],pr:['The frog lives in the pond!','Chú ếch sống ở ao!']}]}},
 {t:'lam',n:'Ôn Unit 1: nhìn nhanh ngỗng con ló ra',bg:T,cast:[],props:[['l1','do/lau',22,3,20,{z:3}],['l2','do/lau',76,3,24,{z:3}],gl('a1',16,8,{hide:1,z:2}),gl('a2',27,8,{hide:1,z:2}),gl('b1',66,8,{hide:1,z:2}),gl('b2',76,8,{hide:1,z:2}),gl('b3',86,8,{hide:1,z:2})],de:'ngỗng con nấp sau bụi lau',
  do:{k:'pick',cards:[['dots:1'],['dots:2'],['dots:3']],rowAt:'top',sk:'L2.M.NUM.05',lab:[['That is one dot.','Đó là một chấm.'],['That is two dots.','Đó là hai chấm.'],['That is three dots.','Đó là ba chấm.']],rounds:[
   {ok:1,c:'flash:2',replay:1,pre:[['sfx','tweet'],['par',[['seq',[['show','a1'],['mv','a1',16,30,350],['wait',350],['mv','a1',16,8,350],['hide','a1']]],['seq',[['show','a2'],['mv','a2',27,30,350],['wait',350],['mv','a2',27,8,350],['hide','a2']]]]]],ask:['How many goslings popped up? Tap the dots!','Mấy chú ngỗng con vừa ló ra? Con chạm vào thẻ chấm nhé!'],pr:['You saw two goslings, quick as a wink!','Con nhìn ra hai chú ngỗng con thật nhanh!']},
   {ok:2,c:'flash:3',replay:1,pre:[['sfx','tweet'],['par',[['seq',[['show','b1'],['mv','b1',66,30,350],['wait',350],['mv','b1',66,8,350],['hide','b1']]],['seq',[['show','b2'],['mv','b2',76,30,350],['wait',350],['mv','b2',76,8,350],['hide','b2']]],['seq',[['show','b3'],['mv','b3',86,30,350],['wait',350],['mv','b3',86,8,350],['hide','b3']]]]]],ask:['And how many on this side?','Còn bên này mấy chú?'],pr:['You saw three goslings, quick as a wink!','Con nhìn ra ba chú ngỗng con thật nhanh!']}]}},
 {t:'lam',n:'Ôn Unit 3: nhóm nào nhiều hơn',bg:T,cast:[],props:[...L2.map((x,i)=>gl('a'+(i+1),x)),...R3.map((x,i)=>gl('b'+(i+1),x)),['ga','@',19.5,2,28,{ar:1.5}],['gb','@',77,2,36,{ar:1.9}]],
  do:{k:'pick',opts:['ga','gb'],sk:'L2.M.SORT.05',lab:[['That group has two: fewer.','Nhóm đó có hai chú: ít hơn.'],['That group has three: more.','Nhóm đó có ba chú: nhiều hơn.']],rounds:[
   {ok:'gb',c:'more',ask:['The goslings come out. Tap the group with *more* goslings!','Ngỗng con chui ra rồi. Con chạm vào nhóm có *nhiều* ngỗng con hơn nhé!'],pr:['Three is more than two!','Ba thì nhiều hơn hai!']}]}},
 {t:'lam',n:'Mới: gộp 2 và 3, đếm tất cả',bg:T,cast:[],props:[...L2.map((x,i)=>gl('a'+(i+1),x)),...R3.map((x,i)=>gl('b'+(i+1),x))],
  say:[['C','Two goslings here, and three goslings there.','Bên này hai chú ngỗng con, bên kia ba chú.']],
  do:{k:'count',pre:[['par',[['mv','a1',MID[0],5,700],['mv','a2',MID[1],5,700],['mv','b1',MID[2],5,700],['mv','b2',MID[3],5,700],['mv','b3',MID[4],5,700],['sfx','tweet']]]],ids:['a1','a2','b1','b2','b3'],sk:SK.add3,c:'add:2+3',
   cmd:['Now they are all together: tap each one, and count them all!','Giờ các chú đứng chung một chỗ: con chạm vào từng chú và đếm tất cả nhé!'],pr:['Two and three make five!','Hai với ba là năm!']}},
 {t:'doc',n:'Đủ năm con, ngỗng mẹ mừng rỡ',bg:R,cast:[...KIDS],props:[pip(50,'pip-vui',{w:13}),A('ngong','ngong',64,5,{w:14}),...[76,84,92].map((x,i)=>gl('g'+i,x,5,{w:6}))],pre:[['sfx','honk']],
  say:[['C','Five goslings: all her babies are here!','Năm chú ngỗng con: các con của cô đủ cả rồi!'],['C','Pip watches them, and thinks of its own mum.','Pip nhìn theo và nhớ tới mẹ của mình.']]},
 {t:'lam',n:'Mới: gộp 1 và 4 (một chú trên lưng mẹ, bốn chú dưới nước)',bg:'ao-gan',de:'ngỗng con ngồi trên lưng mẹ',cast:[],props:[A('ngong','ngong',22,8,{w:20,on:'nen'}),gl('g0',19,22.5,{w:7,z:3,on:'ngong'}),...[46,58,70,82].map((x,i)=>gl('g'+(i+1),x,8,{on:'nen'}))],
  do:{k:'pick',cards:[['num:3'],['num:4'],['num:5']],rowAt:'top',ok:2,sk:SK.add3,c:'add:1+4',ask:['One gosling on her back, and four in the water. How many altogether?','Một chú ngồi trên lưng mẹ, bốn chú dưới nước. Tất cả là mấy chú?'],lab:[['That is three. Count them all!','Đó là số ba. Con đếm tất cả xem!'],['That is four. Count the one on her back, too!','Đó là số bốn. Con đếm cả chú trên lưng mẹ nữa nhé!'],null],pr:['One and four make five!','Một với bốn là năm!']}},
 {t:'xem',n:'Cảnh hài: ngỗng con xếp hàng đi theo Lam',funny:1,bg:T,cast:[['Lam',56,4,{w:15}]],props:[40,31,22,13].map((x,i)=>gl('g'+(i+1),x)),
  anim:[['par',[['walk','lam',84,4,1200],...[68,59,50,41].map((x,i)=>['mv','g'+(i+1),x,5,1200])]],['dir','lam','trai'],['face','lam','surprised'],['wait',700],['dir','lam','phai'],
   ['par',[['walk','lam',92,4,600],...[76,67,58,49].map((x,i)=>['mv','g'+(i+1),x,5,600])]],['dir','lam','trai'],['sfx','tweet'],
   ['say','Lam','I am not your mum! I am Lam!','Mình không phải mẹ các bạn! Mình là Lam mà!'],['par',[['sfx','giggle'],...[1,2,3,4].map(i=>['cls','g'+i,'u4hop',900])]]],end:[['lam',92,4],...[76,67,58,49].map((x,i)=>['g'+(i+1),x,5])]},
 {t:'lam',n:'Ôn: đếm lùi từ 5, số nào tiếp theo',bg:'ao-gan',cast:[],props:[...[18,30,42].map((x,i)=>gl('g'+(i+1),x,8,{on:'nen'})),gl('g4',62,30,{z:2,on:'bo'}),gl('g5',78,30,{z:2,on:'bo'}),['bo','do/khuc-go',70,24,50,{on:'nen',z:1}]],
  do:{k:'pick',cards:[['num:4'],['num:2'],['num:1']],rowAt:'top',ok:1,sk:SK.n11,c:'back:next',ask:['Count back with the goslings: five, four, three, and what comes next?','Đếm lùi cùng ngỗng con: năm, bốn, ba, rồi tới số mấy?'],lab:[['Four comes before. Count back: five, four, three…','Số bốn ở phía trước rồi. Đếm lùi nhé: năm, bốn, ba…'],null,['Not yet! Count back: five, four, three…','Chưa tới! Đếm lùi nhé: năm, bốn, ba…']],
   pr:['Five, four, three, two!','Năm, bốn, ba, hai!'],then:[['par',[['mv','g4',54,8,400,{arc:10}],['sfx','splash']]]]}},
 {t:'lam',n:'Mới phụ: âm đầu của goose và goat; chữ g',bg:C0,cast:[],props:[['bien','bien:g',50,4,15],A('ngong','ngong',20,5,{w:16}),A('de','de',80,5,{w:18})],
  say:[['C','Mother goose wants a letter for her nest: *g*, for *goose*.','Ngỗng mẹ muốn có một chữ cho tổ của mình: chữ “g”, chữ đầu của “goose”.']],
  do:[{k:'pick',cards:[['do/de'],['do/vit-me']],rowAt:'top',ok:0,sk:SK.ph8,c:'ltr:g',ask:['Which one starts like *goose*: *goat*, or *duck*?','Từ nào bắt đầu giống “goose”: “goat” hay “duck”?'],lab:[null,['Goose, duck: they do not start the same.','“Goose”, “duck”: hai từ này bắt đầu không giống nhau.']],pr:['Goose, goat: they start the same!','“Goose”, “goat”: hai từ bắt đầu giống nhau!']},
   {k:'pick',cards:[['ltr:d'],['ltr:c'],['ltr:g']],rowAt:'top',ok:2,sk:SK.ph8,c:'ltr:g',ask:['Goose and goat start with *g*. Tap the letter *g*!','“Goose” và “goat” bắt đầu bằng chữ “g”. Con chạm vào chữ “g” nhé!'],lab:[['That letter is for duck.','Chữ đó là chữ đầu của “duck”.'],['That letter is for cat.','Chữ đó là chữ đầu của “cat”.'],null],pr:['You found the letter g!','Con tìm ra chữ “g” rồi!']}]},
 {t:'lam',n:'Mới phụ: tô chữ g cho tổ ngỗng',bg:'bang-go',cast:[],props:[['bc','do/but-chi',64,66,5,{z:7,rot:20,on:'*'}]],
  do:{k:'trace',path:U4.glyPath('g',52,37,80),mover:'bc',dx:1.5,col:'#3A1B49',keepLine:1,sk:SK.wr8,c:'write:g',cmd:['The nest needs its letter. Write *g* for goose!','Tổ ngỗng cần có chữ. Con viết chữ “g” cho ngỗng nhé!'],pr:['You wrote the letter g!','Con viết được chữ “g” rồi!']}},
 {t:'xem',n:'Cảnh hài: chú dê nhai cái biển chữ',funny:1,bg:T,cast:[['Ben',16,4,{w:15}]],props:[['bien','bien:g',44,4,13],A('de','de',74,5,{w:18,flip:1})],
  anim:[['mv','de',58,5,800],['sfx','baa'],['par',[['rot','bien',24,300],['sfx','crunch']]],['face','ben','surprised'],['walk','ben',30,4,500],['par',[['rot','bien',-10,200],['sfx','creak']]],['par',[['rot','bien',24,200],['sfx','crunch']]],
   ['say','Ben','Stop, goat: that is not grass, it is a g!','Dừng lại, dê ơi: đó không phải cỏ, đó là chữ “g”!'],['rot','bien',0,300],['par',[['sfx','baa'],['cls','de','u4hop',800],['sfx','giggle']]],['face','ben','happy']],end:[['de',58,5],['ben',30,4]]},
 {t:'doc',n:'Ngỗng mẹ chỉ đường',bg:R,cast:[...KIDS,PL],props:[pip(63,'pip',{w:13}),A('ngong','ngong',82,5,{w:14})],pre:[['sfx','honk']],
  say:[['C','Mother goose points with her wing.','Ngỗng mẹ giơ cánh chỉ đường.'],['P','She says: follow the river into the forest!','Cô ấy bảo: cứ theo con sông mà vào rừng!']]},
 {t:'lam',n:'Thẻ bạn thú: cô ngỗng mẹ, bé ký chữ đầu của tên',bg:R,cast:[['Ben',14,4,{w:15,pose:'cam-do'}],['Na',30,4,{w:15}],['Lam',46,4,{w:15}]],props:[['so','do/so-manh-moi',14,14,7.5,{z:4,on:'ben'}],pip(64,'pip-vui',{w:13}),A('ngong','ngong',82,5,{w:14})],
  say:[['C','Mother goose gives Ben a card for the Friends Book.','Ngỗng mẹ tặng Ben một tấm thẻ để dán vào Sổ Bạn Thú.']],do:{k:'sign'}},
]}; })();
