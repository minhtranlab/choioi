/* MÀN 0 · Sân chơi buổi sáng · "Bụng Pip sôi" (Pip’s Tummy Rumbles) · phiếu #29, bản 4 của docs/u3/nang-cap/thiet-ke.md; hình sửa ở phiếu #30
   ⭐ hỏi "What is this?" · 🟡 apple, banana, orange, grapes · 🔁 đếm 10 đồ vật (U2) · nếm bằng lưỡi (U2) · mặt số 1–5 (U1) · vui/buồn (U1) · tìm tên mình (U2)
   Đồ chơi chính: ĐÀO CÁT (dig). Trục trặc: giỏ trái cây đổ, quả lấp dưới cát; Pip quẫy đuôi hất cát lấp lại quả chuối. Trò lặp: mũ rơm. Món 1: chuối.
   Hình (quyết định 8, 24, 26): mọi trang dùng nền cận cảnh hố cát; bạn rộng 18–19, Pip rộng 15 (cao tới vai bạn); trang nào cũng có mây trôi và ba thứ chạm cho vui. */
(()=>{ const K=20, KIDS=[['Lam',9,4,{w:K}],['Na',25,4,{w:K}],['Ben',90.5,4,{w:K,dir:'trai'}]], PO=['Polly',76,4,{w:9.4}], PIP=(art,x=52,w=16,o={})=>['Pip',x,4,{w,art:'do/'+art,...o}];
 const WAG=[['art','pip','do/pip-vui'],['par',[['cls','pip','u3wig',1300],['sfx','giggle'],['burst','pip']]]];
 // cảnh sống: mây trôi, và ba thứ chạm cho vui ở dải sau (xích đu, chim sẻ trên hàng rào, cái xô)
 const MAY=['may1','do/may',56,84,15,{cls:'u3drift',on:'*',z:0}], XD=['xd','do/xich-du',63,43,12,{fun:'ket',on:'*',z:1}], CS=['cs','do/chim-se',37,68,5.6,{fun:'chim',on:'*',z:1}], XO=['xof','do/xo-xeng',31,44,7,{fun:'xo',on:'*',z:1}];
 const FUN=[MAY,XD,CS,XO], BG='ho-cat-can', SAT='ho-cat-sat';
 // cảnh sát mặt cát: hàng rào ở b = 62, nên xích đu, chim sẻ, cái xô dời lên theo
 const MAY2=['may1','do/may',44,88,14,{cls:'u3drift',on:'*',z:0}], XD2=['xd','do/xich-du',63,60,12,{fun:'ket',on:'*',z:1}], CS2=['cs','do/chim-se',37,85,5.6,{fun:'chim',on:'*',z:1}], XO2=['xof','do/xo-xeng',52,50,8,{fun:'xo',on:'*',z:1}], FUN2=[MAY2,XD2,CS2,XO2];
 const DIGC=[['Ben',82,4,{w:20,dir:'trai'}],['Na',96,4,{w:20,dir:'trai',on:'ben'}],PIP('pip-o',9,18)], HOI=['hoi','do/bong-hoi',13,37,12,{hide:1,z:9,on:'*'}];
 const Q=['Ben','What is this?','“What is this?”'];
 const GX=[26,38,50,62,74], grape=i=>['g'+(i+1),'do/nho-1',GX[i%5],i<5?31:8,9.4,{z:4,on:'nen'}];
U3.L[0]={key:'san-choi',en:'Pip’s Tummy Rumbles',vi:'Bụng Pip sôi',bg0:'ho-cat-can',
 clue:['do/chuoi','Plate one: bananas for Pip!','Đĩa số một: chuối cho Pip!'],
 bye:[['C','The basket is empty, and Pip is still hungry. Off to the fruit stall!','Giỏ hết rồi mà Pip vẫn đói. Mình ra sạp trái cây nào!']],
 pages:[
 {t:'doc',n:'Bụng Pip sôi làm cả đội thức giấc',bg:BG,go:1,cast:[...KIDS,PO,PIP('pip-ngu')],props:[...FUN],
  pre:[['sfx','rumble'],['cls','pip','u3rumble',1100],['wait',700],['par',[['art','pip','do/pip-doi'],['fly','polly',77,18,280,5],['face','lam','surprised'],['face','na','surprised'],['face','ben','surprised']]],['fly','polly',77,4,280,3]],
  say:[['C','That noise is Pip’s tummy!','Tiếng đó là bụng của Pip đấy!'],['Na','Pip is hungry, and Pip feels sad.','Pip đói nên Pip đang buồn.']]},
 {t:'lam',n:'Ôn: Pip buồn, ôm Pip (vui/buồn)',cast:[...KIDS,PO,PIP('pip-doi')],props:[...FUN],
  do:{k:'hold',id:'pip',cmd:['Let’s give Pip a hug. Press and hold Pip!','Mình ôm Pip một cái nhé. Con nhấn giữ vào Pip!'],then:[['art','pip','do/pip'],['burst','pip']],pr:['You hugged Pip. Pip feels happy now!','Con ôm Pip rồi. Giờ Pip thấy vui!']}},
 {t:'xem',n:'Trò lặp "Not food!": Pip ngoạm cái mũ rơm',funny:1,cast:[...KIDS,PO,PIP('pip',45)],props:[...FUN,['mu','do/mu-rom',64,4,14,{on:'nen'}]],
  anim:[['say','C','Pip sees a straw hat. It looks like a pie!','Pip thấy cái mũ rơm. Trông nó giống cái bánh quá!'],['sfx','sniff'],['mv','pip',53,4,500],['art','pip','do/pip-ha'],['par',[['sfx','crunch'],['cls','pip','u3chew',900],['art','mu','do/mu-rom-can']]],
   ['par',[['art','pip','do/pip-chua'],['sfx','bleh'],['cls','pip','u3shake',700]]],['par',[['fly','polly',70,22,300,4],['say','P','Not food! Not food!','Không phải đồ ăn! Không phải đồ ăn!']]],['fly','polly',77,4,300,3],
   ['par',[['sfx','giggle'],['pose','lam','nhay',900],['face','na','happy']]]]},
 {t:'doc',n:'Mục tiêu: mười cái đĩa trống. Giỏ của Na đổ trong cát',cast:[['Lam',9,4,{w:K}],['Na',24,4,{w:K}],['Ben',90,4,{w:K,dir:'trai',pose:'cam-do'}],PO,PIP('pip-doi')],props:[...FUN,['mu','do/mu-rom-can',64,4,12,{on:'nen'}],['so','do/thuc-don',90,8.4,7,{on:'ben',z:4}]],
  say:[['Ben','Tonight, a feast for Pip: ten foods Pip likes!','Tối nay mở tiệc cho Pip: mười món Pip thích!'],['Na','My fruit basket fell over, and the fruit is under the sand!','Giỏ trái cây của mình đổ rồi, quả lấp hết dưới cát!']]},
 {t:'lam',n:'Mới: đào cát 1, hỏi giùm Pip "What is this?" (cam, táo)',bg:SAT,cast:DIGC,props:[...FUN2,HOI,['cam','do/cam',35,12,15,{hide:1,on:'nen'}],['tao','do/tao',61,12,15,{hide:1,on:'nen'}]],
  do:{k:'dig',who:'pip',bub:'hoi',sk:'L2.E.LS.05',cmd:['Something is under the sand! Rub the sand away.','Dưới cát có gì kìa! Con chà cho cát bay đi nhé.'],tip:['Pip wants to know. Tap the question mark!','Pip muốn hỏi đấy. Con chạm vào dấu hỏi nhé!'],
   spots:[{id:'cam',ask:Q,ans:['Na','It is an *orange*!','Quả cam: “orange”!'],tag:['orange','cam'],up:28},{id:'tao',ask:Q,ans:['Na','It is an *apple*!','Quả táo: “apple”!'],tag:['apple','táo'],up:28}],
   pr:['You asked for Pip, and you found two fruits!','Con hỏi giùm Pip và tìm ra hai quả rồi!']}},
 {t:'lam',n:'Mới: đào cát 2 (chuối bị Pip hất cát lấp lại, nho, cái xẻng)',bg:SAT,cast:DIGC,props:[...FUN2,HOI,['chuoi','do/chuoi',28,12,13,{hide:1,on:'nen'}],['nho','do/nho',48,12,11.6,{hide:1,on:'nen'}],['xeng','do/xeng',65.5,12,7.6,{hide:1,on:'nen'}]],
  do:{k:'dig',who:'pip',bub:'hoi',sk:'L2.E.LS.05',cmd:['There is more! Rub the sand away.','Vẫn còn nữa! Con chà cho cát bay đi nhé.'],
   spots:[{id:'chuoi',ask:Q,ans:['Na','It is a *banana*!','Quả chuối: “banana”!'],tag:['banana','chuối'],up:18,again:[['par',[['art','pip','do/pip-vui'],['cls','pip','u3wig',900],['sfx','whoosh']]],['say','C','Oh no! Pip’s tail put the sand back. Rub again!','Ôi! Đuôi Pip hất cát lấp lại rồi. Con chà lại nhé!'],['art','pip','do/pip-o']]},
    {id:'nho',ask:Q,ans:['Na','They are *grapes*!','Chùm nho: “grapes”!'],tag:['grapes','nho'],up:27},
    {id:'xeng',ask:Q,ans:['Lam','It is a spade! That is not fruit.','Cái xẻng! Cái này đâu phải trái cây.'],then:[['par',[['sfx','giggle'],['cls','xeng','u3hop',900]]]]}],
   pr:['You found the banana, the grapes, and a spade!','Con tìm ra quả chuối, chùm nho và một cái xẻng!']}},
 {t:'lam',n:'Mới: ụ cát cuối, bé tự hỏi vào micro',bg:SAT,cast:DIGC,props:[...FUN2.slice(0,3),['le','do/le',48,10,12,{on:'nen'}],['cat','<svg viewBox="0 0 80 46"><path d="M3 44 Q2 30 20 26 Q30 18 44 22 Q60 20 68 30 Q80 34 77 44Z" fill="#F4D58D" stroke="#3A1B49" stroke-width="2.4" stroke-linejoin="round"/></svg>',48,6,27,{on:'*',z:5}]],
  pre:[['sfx','pip'],['cls','pip','u3hop',900]],
  do:{k:'mic',who:'Ben',pre:[['say','Ben','What is this?','“What is this?”']],model:['What is this?','“What is this?”'],kws:['what','this'],x:48,b:60,sk:'L2.E.LS.05',
   then:[['hide','cat'],['cls','le','u3hop',900],['sfx','pop']],end:[['Na','It is a pear!','Quả lê: “pear”!']]}},
 {t:'lam',n:'Rửa trái cây ở vòi nước; ôn: Pip nếm bằng lưỡi; Pip quẫy đuôi với quả chuối',bg:SAT,cast:[PIP('pip-ha',16,26)],props:[MAY2,CS2,XD2,['voi','do/voi-nuoc',92,38,11,{on:'*',z:3}],['tham','do/tham',64,3,58,{on:'nen'}],['cam','do/cam',45,10,10.6,{on:'tham',z:4}],['tao','do/tao',58,10,10.8,{on:'tham',z:4}],['nho','do/nho',70,10,10,{on:'tham',z:4}],['chuoi','do/chuoi',83,10.6,12.6,{on:'tham',z:4}]],
  do:[{k:'tap',ids:['voi'],cmd:['The fruit is sandy. Tap the tap to wash it!','Trái cây dính cát rồi. Con chạm vào vòi nước để rửa nhé!'],then:{voi:[['par',[['sfx','splash'],['cls','voi','u3shake',600],['cls','cam','u3hop',700],['cls','tao','u3hop',700],['cls','nho','u3hop',700],['cls','chuoi','u3hop',700]]]]}},
   {k:'drag',items:[['cam','pip'],['tao','pip'],['nho','pip'],['chuoi','pip']],at:{cam:[28,20],tao:[28,20],nho:[28,20],chuoi:[29,20]},zIn:6,sk:'L2.W.BODY.03',c:'tongue',
   cmd:['Pip tastes with his tongue. Give Pip each fruit!','Pip nếm bằng lưỡi. Con đưa cho Pip từng quả nhé!'],
   onPut:{cam:[['par',[['sfx','slurp'],['cls','pip','u3chew',700]]],['hide','cam']],tao:[['par',[['sfx','crunch'],['cls','pip','u3chew',700]]],['hide','tao']],
    nho:[['par',[['sfx','slurp'],['cls','pip','u3chew',700]]],['hide','nho']],
    chuoi:[['par',[['sfx','munch'],['cls','pip','u3chew',900]]],['hide','chuoi'],...WAG,['say','Ben','Pip wags his tail: Pip likes bananas!','Pip quẫy đuôi kìa: Pip thích chuối!']]},
   pr:['You gave Pip four fruits to taste!','Con cho Pip nếm bốn loại quả rồi!']}]},
 {t:'xem',n:'Cảnh hài: Pip giẫm vỏ chuối, trượt quanh hố cát, cái xô úp lên đầu',funny:1,bg:BG,cast:[['Lam',9,4,{w:K}],['Na',25,4,{w:K}],['Ben',92,4,{w:K,dir:'trai'}],PO,PIP('pip-yum',42)],props:[MAY,CS,XD,['vo','do/vo-chuoi',54,4,9,{on:'nen'}],['xo','do/xo-xeng',66,4,11,{on:'nen'}]],
  anim:[['say','C','Pip ate four bananas. Then…','Pip ăn liền bốn quả chuối. Rồi thì…'],['mv','pip',51,4,400],['par',[['sfx','whoosh'],['art','pip','do/pip-so'],['mv','pip',64,4,700,{ease:'ease-in'}],['mv','vo',64,4,700,{ease:'ease-in'}],['rot','pip',360,700]]],
   ['par',[['sfx','thump'],['mv','xo',64,27,300,{arc:10}],['rot','xo',180,300],['face','lam','surprised'],['face','na','surprised']]],['wait',500],['par',[['sfx','pip'],['cls','pip','u3hop',900],['cls','xo','u3hop',900]]],
   ['par',[['sfx','giggle'],['pose','lam','nhay',900],['pose','na','nhay',900],['say','P','Banana! Banana!','“Banana”! “Banana”!']]]]},
 {t:'lam',n:'Ôn: đếm vỏ chuối, kéo vào xô có đúng số (mặt số 1–5)',bg:SAT,cast:[PIP('pip-yum',91,17)],props:[MAY2,CS2,XD2,...[0,1,2,3].map(i=>['v'+(i+1),'do/vo-chuoi',15+i*14,36,11.6,{on:'nen',z:4}]),...[1,2,3,4,5].map(n=>['x'+n,'do/xo-'+n,9+(n-1)*16.5,3,14.5,{on:'nen'}])],
  do:[{k:'count',ids:['v1','v2','v3','v4'],sk:'L2.M.NUM.02',c:'count:4',cmd:['How many banana peels? Tap each one, and count!','Có mấy cái vỏ chuối? Con chạm vào từng cái và đếm nhé!'],done:[['par',[['mv','v2',15,36,300],['mv','v3',15,37,300],['mv','v4',15,38,300]]],['hide','v2'],['hide','v3'],['hide','v4'],['num',null]]},
   {k:'drag',items:[['v1','x4']],zones:['x1','x2','x3','x5'],lift:13,sk:'L2.M.NUM.03',c:'numeral:4',cmd:['Four peels. Put them in the bucket with the number four!','Bốn cái vỏ. Con bỏ vào cái xô có số bốn nhé!'],bad:['Look for the number four.','Con tìm số bốn nhé.'],
    pr:['You found the number four!','Con tìm ra số bốn rồi!']}]},
 {t:'lam',n:'Ôn: đếm mười quả nho cho chim sẻ',bg:SAT,cast:[],props:[MAY2,XD2,XO2,...[...Array(10).keys()].map(grape),['c1','do/chim-se',90,31,10,{fun:'chim',on:'nen'}],['c2','do/chim-se',92,8,10,{fun:'chim',on:'nen'}],['c3','do/chim-se',10,8,10,{fun:'chim',on:'nen',flip:1}]],
  do:{k:'count',ids:[...Array(10).keys()].map(i=>'g'+(i+1)),sk:'L2.M.NUM.06',c:'count:10',cmd:['The sparrows are hungry too. Tap each grape, and count!','Mấy chú chim sẻ cũng đói. Con chạm vào từng quả nho và đếm nhé!'],
   done:[['par',[...[...Array(10).keys()].map(i=>['mv','g'+(i+1),[90,92,10][i%3],[34,12,12][i%3],500+i*40,{arc:8}]),['sfx','tweet']]],...[...Array(10).keys()].map(i=>['hide','g'+(i+1)]),['par',[['cls','c1','u3hop',900],['cls','c2','u3hop',900],['cls','c3','u3hop',900],['sfx','tweet']]]],
   pr:['You touched each one, and counted ten grapes!','Con chạm từng quả và đếm được mười quả nho!']}},
 {t:'lam',n:'Ôn: tìm tên mình trên bìa sổ của Ben',bg:BG,cast:[['Ben',50,4,{w:24,pose:'cam-do'}],PIP('pip',72,19)],props:[MAY,CS,XO,XD,['so','do/thuc-don',50,10,9.2,{on:'ben',z:4}]],
  say:[['Ben','Banana goes on plate one!','Chuối vào đĩa số một!']],
  do:{k:'name',all:1,as:'the'}},
 {t:'doc',n:'Kết: món 1 là chuối; ra sạp cô Ba',cast:[...KIDS,PO,PIP('pip-doi')],props:[...FUN,['mu','do/mu-rom-can',65,4,12,{on:'nen'}]],
  pre:[['sfx','rumble'],['cls','pip','u3rumble',1000]],
  say:[['C','One food for the feast, and nine more to find!','Một món cho bữa tiệc rồi, còn chín món nữa!'],['Lam','Quick, before Pip eats my hat again!','Nhanh lên, kẻo Pip lại gặm mũ của mình!']]},
]}; })();
