/* MÀN 5 · Hàng cây cao (The Tall Trees)
   ⭐ số nào nhiều hơn, số nào ít hơn: có đồ vật kèm mặt số, rồi chỉ còn mặt số (NUM.13) · ➕ âm đầu và chữ k (kite, key), tô chữ k (hai nét)
   🔁 thiếu nước, thiếu nắng · số còn thiếu trong 1–10 (dãy bắt đầu ở giữa) · dài/ngắn (Unit 2) · nhiều hơn (Unit 3)
   Vòng hỏi của chữ k không dùng từ bắt đầu bằng c làm đáp án sai (c và k cùng một âm). Từ màn này bé ký hai chữ đầu của tên. */
(()=>{ const {A,KIDS,PL,SK,sign}=U5.H, G='goc-vuon', C='cong-vien', T='cong-vien-tron', TX=[13,37,61,85];
 const TREES=tags=>[...TX.map((x,i)=>A('cay'+(i+1),'cay-cao',x,4,{w:17,z:1})),...TX.map((x,i)=>['t'+(i+1),'tag:'+tags[i],x+10.4,3,7.4,{z:2,on:'cay'+(i+1),hide:tags[i]===''}])];
 const KITE=[A('cay','cay-cao',84,4,{w:22,z:1}),A('dieu','dieu',84,36,{w:9,z:2,rot:24,on:'cay'})];
U5.L[5]={key:'cay-cao',en:'The Tall Trees',vi:'Hàng cây cao',bg0:'cong-vien',
 clue:['do/nk-5','A page for the Plant Diary: the big plant and its stick!','Một trang cho Nhật ký cây: cái cây to và cây que chống!'],
 bye:[['C','Next: who is knocking at the gate?','Tiếp theo: ai đang gõ cổng thế nhỉ?']],
 pages:[
 {t:'doc',n:'Hạt to đã mọc, lớn nhanh tới mức nghiêng đi',bg:G,go:1,cast:[...KIDS],props:[A('to','to-nghieng',72,4,{w:19})],
  say:[['C','The big seed is up at last, and it grows so fast that it leans over!','Cuối cùng hạt to cũng mọc, và nó lớn nhanh tới mức nghiêng hẳn sang một bên!'],['Ben','It needs a stick to hold on to.','Nó cần một cây que để tựa vào.']]},
 {t:'doc',n:'Công viên có hàng cây cao',bg:C,go:1,cast:[...KIDS,PL(52)],props:[A('q1','que-ngan',70,5,{w:11}),A('q2','que-dai',86,5,{w:17})],
  say:[['C','The park has very tall trees, and sticks on the ground below.','Công viên có những cái cây thật cao, và dưới gốc cây có nhiều cành khô.'],['Na','A tree is a very big plant!','Cái cây to cũng là một cái cây, nhưng thật là lớn!']]},
 {t:'lam',n:'Ôn: cây rũ cần gì, cây vàng cần gì',bg:T,cast:[],props:[A('ru','chau-cay-ru',28,4,{w:15}),A('vang','chau-cay-vang',68,4,{w:15})],
  do:{k:'pick',cards:[['do/binh-tuoi'],['do/mat-troi'],['do/ca']],rowAt:'top',sk:SK.pl3,lab:[['That is water.','Đó là nước.'],['That is the sun.','Đó là mặt trời.'],['That is a fish. A plant does not need a fish!','Đó là con cá. Cây đâu có cần cá!']],rounds:[
   {ok:0,c:'pl3:water',pre:[['cls','ru','u5hop',700]],ask:['By the park gate, one plant droops, and its soil is dry. What does it need?','Cạnh cổng công viên có một cái cây rũ xuống, đất thì khô. Nó cần gì?'],pr:['A drooping plant needs water!','Cây rũ thì cần nước!'],then:[['art','ru','do/chau-cay'],['sfx','magic']]},
   {ok:1,c:'pl3:sun',pre:[['cls','vang','u5hop',700]],ask:['This one stood in the dark: it is pale and thin. What does it need?','Còn cây này đứng trong chỗ tối: nó vàng và gầy. Nó cần gì?'],pr:['A pale plant needs sun!','Cây vàng thì cần nắng!'],then:[['art','vang','do/chau-cay'],['sfx','magic']]}]}},
 {t:'lam',n:'Ôn: cây nào mất biển số (dãy bắt đầu ở giữa)',bg:T,cast:[],props:TREES(['6','7','','9']),
  do:[{k:'pick',cards:[['num:5'],['num:8'],['num:10']],rowAt:'top',ok:1,sk:SK.n14,c:'missing:6-9',ask:['Every tree in the park has a number: six, seven, then nine. Which number is missing?','Cây nào trong công viên cũng có số: sáu, bảy, rồi tới chín. Thiếu số nào nhỉ?'],
    lab:[['Five comes before six. Count on: six, seven…','Số năm đứng trước số sáu. Con đếm tiếp nhé: sáu, bảy…'],null,['Ten comes after nine. Count on: six, seven…','Số mười đứng sau số chín. Con đếm tiếp nhé: sáu, bảy…']],pr:['Eight is missing!','Thiếu số tám!'],then:[['art','t3','tag:8'],['show','t3'],['sfx','pop']]},
   {k:'pick',pre:[['par',[['art','t1','tag:3'],['hide','t2'],['art','t3','tag:5'],['art','t4','tag:6'],['sfx','magic']]]],cards:[['num:4'],['num:2'],['num:7']],rowAt:'top',ok:0,sk:SK.n14,c:'missing:3-6',
    ask:['Here are four more trees: three, then five, six. Which number is missing?','Đây là bốn cái cây nữa: ba, rồi tới năm, sáu. Thiếu số nào nhỉ?'],
    lab:[null,['Two comes before three. Count on: three…','Số hai đứng trước số ba. Con đếm tiếp nhé: ba…'],['Seven comes after six. Count on: three…','Số bảy đứng sau số sáu. Con đếm tiếp nhé: ba…']],pr:['Four is missing!','Thiếu số bốn!'],then:[['art','t2','tag:4'],['show','t2'],['sfx','pop']]}]},
 {t:'lam',n:'Ôn Unit 2: que dài, que ngắn',bg:T,cast:[],props:[A('dai','que-dai',30,5,{w:34}),A('ngan','que-ngan',76,5,{w:17})],
  do:{k:'pick',opts:['dai','ngan'],sk:SK.so4,lab:[['That is the long stick.','Đó là cây que dài.'],['That is the short stick.','Đó là cây que ngắn.']],rounds:[
   {ok:'dai',c:'long',ask:['The big plant is tall: it needs a *long* stick. Tap the long stick!','Cái cây to rất cao: nó cần một cây que *dài*. Con chạm vào cây que dài nhé!'],pr:['You found the long stick!','Con tìm ra cây que dài rồi!']},
   {ok:'ngan',c:'short',ask:['The bean plants are small. Tap the *short* stick!','Mấy cây đậu thì thấp. Con chạm vào cây que *ngắn* nhé!'],pr:['You found the short stick!','Con tìm ra cây que ngắn rồi!']}]}},
 {t:'lam',n:'Mới: sáu que và bốn que, bên nào nhiều hơn, bên nào ít hơn',bg:T,de:'vùng chạm trùm lên từng nhóm que',cast:[['Lam',8,4,{w:14}],['Na',92,4,{w:14,dir:'trai'}]],
  props:[...[20,25,30,35,40,45].map((x,i)=>A('a'+i,'que',x,4,{w:2.8})),...[62,67,72,77].map((x,i)=>A('b'+i,'que',x,4,{w:2.8})),['ta','txt:6',32.5,27],['tb','txt:4',69.5,27],['ga','@',32.5,3,30,{ar:1.5}],['gb','@',69.5,3,22,{ar:1.1}]],
  do:{k:'pick',opts:['ga','gb'],sk:SK.n13,lab:[['That group has six sticks.','Nhóm đó có sáu que.'],['That group has four sticks.','Nhóm đó có bốn que.']],rounds:[
   {ok:'ga',c:'more:6v4',ask:['Lam has six sticks, and Na has four. Tap the group with *more*!','Lam có sáu que, Na có bốn que. Con chạm vào nhóm có *nhiều* que hơn nhé!'],pr:['Six is more than four!','Sáu thì nhiều hơn bốn!']},
   {ok:'gb',c:'less:6v4',ask:['And which group has *less*?','Còn nhóm nào *ít* hơn?'],pr:['Four is less than six!','Bốn thì ít hơn sáu!']}]}},
 {t:'lam',n:'Mới: chỉ còn mặt số: số nào nhiều hơn, số nào ít hơn',bg:T,cast:[['Ben',14,4,{w:15,pose:'cam-do'}]],props:[['so','do/nhat-ky',14,9.5,5.6,{z:4,on:'ben'}]],
  do:[{k:'pick',cards:[['num:5'],['num:7']],rowAt:'top',ok:1,sk:SK.n13,c:'more:7v5',ask:['Ben writes two numbers in the diary. Which number is *more*: five, or seven?','Ben viết hai số vào nhật ký. Số nào *nhiều* hơn: năm hay bảy?'],lab:[['Five is less. Think of five sticks, and seven sticks.','Năm thì ít hơn. Con nghĩ tới năm que và bảy que xem.'],null],pr:['Seven is more than five!','Bảy thì nhiều hơn năm!']},
   {k:'pick',cards:[['num:8'],['num:3']],rowAt:'top',ok:1,sk:SK.n13,c:'less:3v8',ask:['Which number is *less*: eight, or three?','Số nào *ít* hơn: tám hay ba?'],lab:[['Eight is more. Think of eight sticks, and three sticks.','Tám thì nhiều hơn. Con nghĩ tới tám que và ba que xem.'],null],pr:['Three is less than eight!','Ba thì ít hơn tám!']},
   {k:'pick',cards:[['num:10'],['num:9']],rowAt:'top',ok:0,sk:SK.n13,c:'more:10v9',ask:['And which is *more*: ten, or nine?','Còn số nào *nhiều* hơn: mười hay chín?'],lab:[null,['Nine is less. Ten comes after nine.','Chín thì ít hơn. Mười đứng sau chín mà.']],pr:['Ten is more than nine!','Mười thì nhiều hơn chín!']}]},
 {t:'xem',n:'Cảnh hài: Ben vác cây que dài',funny:1,bg:T,cast:[['Ben',26,4,{w:15,pose:'cam-do'}],['Lam',56,4,{w:15,dir:'trai'}],['Na',76,4,{w:15,dir:'trai'}],PL(94,{w:8,dir:'trai'})],props:[['que','do/que-dai',34,12,34,{z:5,on:'ben'}]],
  anim:[['say','Ben','I found the longest stick in the park!','Mình tìm được cây que dài nhất công viên!'],['par',[['dir','ben','trai'],['rot','que',-12,250],['mv','que',22,13,250],['sfx','whoosh']]],['par',[['dir','ben','phai'],['rot','que',10,250],['mv','que',38,13,250],['sfx','whoosh'],['face','lam','surprised'],['pose','lam','ngoi'],['face','na','surprised'],['pose','na','ngoi']]],
   ['par',[['fly','polly',46,17,600],['rot','que',0,200]]],['say','P','Wheee!','Uyyy!'],['say','Ben','Sorry, this stick is very long!','Xin lỗi nhé, cây que này dài quá!'],['par',[['pose','lam','dung'],['pose','na','dung'],['face','lam','happy'],['face','na','happy'],['sfx','giggle']]]]},
 {t:'doc',n:'Một con diều mắc trên cây',bg:T,cast:[...KIDS],props:[...KITE,A('chim','chim',68,36,{w:7,z:3,on:'*'})],
  say:[['C','Up in a tree, a kite is stuck!','Trên cây có một con diều bị mắc!'],['Ben','I will draw the kite in the diary.','Mình sẽ vẽ con diều vào nhật ký.']]},
 {t:'lam',n:'Mới phụ: âm đầu của kite và key; chữ k',bg:T,cast:[],props:[A('trang','tr-dieu',50,4,{w:24})],
  do:[{k:'pick',cards:[['do/chia-khoa'],['do/mat-troi']],rowAt:'top',ok:0,sk:SK.ph10,c:'ltr:k',ask:['Which one starts like *kite*: *key*, or *sun*?','Từ nào bắt đầu giống “kite”: “key” hay “sun”?'],
    lab:[null,['Kite, sun: they do not start the same.','“Kite”, “sun”: hai từ này bắt đầu không giống nhau.']],pr:['Kite, key: they start the same!','“Kite”, “key”: hai từ bắt đầu giống nhau!']},
   {k:'pick',cards:[['ltr:n'],['ltr:o'],['ltr:k']],rowAt:'top',ok:2,sk:SK.ph10,c:'ltr:k',ask:['Kite and key start with *k*. Tap the letter *k*!','“Kite” và “key” bắt đầu bằng chữ “k”. Con chạm vào chữ “k” nhé!'],
    lab:[['That letter is for nest.','Chữ đó là chữ đầu của “nest”.'],['That letter is for orange.','Chữ đó là chữ đầu của “orange”.'],null],pr:['You found the letter k!','Con tìm ra chữ “k” rồi!']}]},
 {t:'lam',n:'Mới phụ: tô chữ k cạnh hình con diều',bg:'bang-go',cast:[],props:[['bc','do/but-chi',68,70,5,{z:7,rot:20,on:'*'}]],
  do:{k:'write',ch:'k',at:[50,54],size:.84,mover:'bc',dx:1.5,sk:SK.wr10,c:'write:k',cmd:['Ben wants the kite’s letter next to his drawing. Write *k* for kite!','Ben muốn viết chữ của con diều cạnh hình vẽ. Con viết chữ “k” cho con diều nhé!'],pr:['You wrote the letter k!','Con viết được chữ “k” rồi!']}},
 {t:'xem',n:'Cảnh hài: chim sẻ gỡ diều, Polly bị diều kéo bay',funny:1,bg:T,cast:[['Na',20,4,{w:15}],PL(48,{w:9})],props:[...KITE,A('chim','chim',66,40,{w:7,z:3,on:'*'})],
  anim:[['fly','chim',80,42,600],['par',[['sfx','tweet'],['cls','dieu','u5shake',500]]],['par',[['mv','dieu',62,30,700],['rot','dieu',0,400]]],['fly','polly',62,22,600],['say','P','I have got it!','Tớ giữ được rồi!'],
   ['par',[['sfx','whoosh'],['mv','dieu',40,62,1200],['mv','polly',40,54,1200],['face','na','surprised']]],['say','P','Help! Hello! Help!','Cứu với! Xin chào! Cứu với!'],['say','Na','Hold on, Polly!','Bám chắc vào, Polly!'],
   ['par',[['mv','dieu',34,13,900],['mv','polly',34,4,900]]],['par',[['face','na','happy'],['sfx','giggle']]]]},
 {t:'doc',n:'Về vườn, buộc cây to vào que',bg:G,cast:[...KIDS],props:[A('to','to-que',72,4,{w:17})],
  say:[['C','Back in the garden, Lam ties the big plant to the long stick.','Về tới vườn, Lam buộc cái cây to vào cây que dài.'],['Lam','Now it stands up straight!','Giờ thì nó đứng thẳng rồi!']]},
 {t:'doc',n:'Ngoài cổng có tiếng thịch, thịch',bg:G,cast:[['Lam',8,4,{w:15,f:'surprised'}],['Na',22,4,{w:15,f:'surprised'}],['Ben',36,4,{w:15,f:'surprised'}]],props:[A('to','to-que',72,4,{w:17})],pre:[['sfx','thump'],['wait',400],['sfx','thump']],
  say:[['C','Thump, thump: someone is at the gate!','Thịch, thịch: có ai đang ở ngoài cổng!'],['Na','Who can it be?','Ai thế nhỉ?']]},
 sign(G,['C','Page six of the Plant Diary: the big plant and its stick.','Trang sáu của Nhật ký cây: cái cây to và cây que chống.'],2),
]}; })();
