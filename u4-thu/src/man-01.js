/* MÀN 1 · Cổng nông trại (The Farm Gate)
   ⭐ con vật nông trại và tiếng kêu: cow, pig, horse, duck; "It lives on the farm." · ➕ âm /d/, chữ d (dog, duck), tô chữ d
   🔁 tiếng kêu dog/bird · lượt lời (micro) · âm đầu · s, p (Unit 3) · đếm 7 và số 7 (Unit 3: khớp số với nhóm) */
(()=>{ const {A,KIDS,pip,SK}=U4.H, G='nong-trai-cong', F='nong-trai', T='nong-trai-tron', C0='co-tron', PL=['Polly',50,4,{w:8}];
 const FARM=[A('bo','bo',16,5,{w:20}),A('heo','heo',40,5,{w:14}),A('ngua','ngua',63,5,{w:20}),A('vit','vit-me',86,5,{w:12})];
 const DX=[14,26,38,50,62,74,86];
U4.L[1]={key:'nong-trai',en:'The Farm Gate',vi:'Cổng nông trại',bg0:'nong-trai-cong',
 clue:['do/bo','A friend card: the cow!','Thẻ bạn thú: cô bò!'],
 bye:[['C','Next, we help in the barn.','Tiếp theo, mình vào chuồng giúp một tay nhé.']],
 pages:[
 {t:'doc',n:'Dòng nước chảy tới một nông trại',bg:G,go:1,cast:[...KIDS,PL],props:[pip(66,'pip')],
  say:[['C','The water runs down the hill, to a farm.','Dòng nước chảy xuống chân đồi, tới một nông trại.'],['Lam','Is this your home, Pip?','Đây có phải nhà của bạn không, Pip?']]},
 {t:'lam',n:'Ôn: ai kêu sau hàng rào?',bg:G,cast:[...KIDS],props:[pip(66,'pip-o')],
  do:{k:'pick',cards:[['do/cho'],['do/meo'],['do/chim']],rowAt:'top',sk:SK.an2,lab:[['The dog says woof.','Con chó kêu “woof”.'],['The cat says meow.','Con mèo kêu “meow”.'],['The bird says tweet.','Con chim kêu “tweet”.']],rounds:[
   {ok:0,c:'sound:dog',replay:1,pre:[['sfx','woof'],['say','Dog','Woof, woof!','“Woof, woof!”']],ask:['Listen! Who is behind the fence?','Con nghe nhé! Ai ở sau hàng rào thế?'],pr:['You found it: a dog says woof!','Con tìm ra rồi: con chó kêu “woof”!']},
   {ok:2,c:'sound:bird',replay:1,pre:[['sfx','tweet'],['say','Bird','Tweet, tweet!','“Tweet, tweet!”']],ask:['And who is this?','Còn đây là ai?'],pr:['You found it: a bird says tweet!','Con tìm ra rồi: con chim kêu “tweet”!']}]}},
 {t:'xem',n:'Cổng mở: bò, lợn, ngựa, vịt',bg:F,cast:[],props:FARM.map(p=>{ const q=p.slice(); q[2]=p[2]+110; return q }),
  anim:[['sfx','creak'],['say','C','The gate opens. Who lives on the farm?','Cổng mở ra. Ai sống ở nông trại thế nhỉ?'],
   ...FARM.map((p,i)=>['par',[['mv',p[0],p[2],5,700],['sfx',['moo','oink','neigh','quack'][i]]]]),['say','C','A cow, a pig, a horse and a duck!','Một cô bò, một chú lợn, một chú ngựa và một cô vịt!']],end:FARM.map(p=>[p[0],p[2],5])},
 {t:'lam',n:'Mới: tên và tiếng kêu (cow, pig, horse, duck)',bg:F,cast:[],props:FARM,
  do:{k:'tap',ids:['bo','heo','ngua','vit'],sk:SK.an2,c:'sound',cmd:['Tap each animal, and listen!','Con chạm vào từng con vật rồi nghe nhé!'],
   then:{bo:[['sfx','moo'],['cls','bo','u4hop',600],['say','Cow','Moo!','“Moo!”']],heo:[['sfx','oink'],['cls','heo','u4hop',600],['say','Pig','Oink, oink!','“Oink, oink!”']],ngua:[['sfx','neigh'],['cls','ngua','u4hop',600],['say','Horse','Neigh!','“Neigh!”']],vit:[['sfx','quack'],['cls','vit','u4hop',600],['say','Duck','Quack, quack!','“Quack, quack!”']]},
   each:{bo:['The *cow* says *moo*.','“Cow” là con bò. Con bò kêu “moo”.'],heo:['The *pig* says *oink*.','“Pig” là con lợn. Con lợn kêu “oink”.'],ngua:['The *horse* says *neigh*.','“Horse” là con ngựa. Con ngựa kêu “neigh”.'],vit:['The *duck* says *quack*.','“Duck” là con vịt. Con vịt kêu “quack”.']}}},
 {t:'lam',n:'Mới: nghe tiếng, tìm con',bg:F,cast:[],props:FARM,
  do:{k:'pick',opts:['bo','heo','ngua','vit'],sk:SK.an2,lab:[['The cow says moo.','Con bò kêu “moo”.'],['The pig says oink.','Con lợn kêu “oink”.'],['The horse says neigh.','Con ngựa kêu “neigh”.'],['The duck says quack.','Con vịt kêu “quack”.']],rounds:[
   {ok:'heo',c:'sound:pig',replay:1,pre:[['sfx','oink'],['say','Pig','Oink!','“Oink!”']],ask:['Listen! Who says *oink*?','Con nghe nhé! Con gì kêu “oink”?'],pr:['You found it: the pig says oink!','Con tìm ra rồi: con lợn kêu “oink”!']},
   {ok:'bo',c:'sound:cow',replay:1,pre:[['sfx','moo'],['say','Cow','Moo!','“Moo!”']],ask:['Who says *moo*?','Con gì kêu “moo”?'],pr:['You found it: the cow says moo!','Con tìm ra rồi: con bò kêu “moo”!']},
   {ok:'ngua',c:'sound:horse',replay:1,pre:[['sfx','neigh'],['say','Horse','Neigh!','“Neigh!”']],ask:['Who says *neigh*?','Con gì kêu “neigh”?'],pr:['You found it: the horse says neigh!','Con tìm ra rồi: con ngựa kêu “neigh”!']},
   {ok:'vit',c:'sound:duck',ask:['And now, tap the duck!','Còn bây giờ, con chạm vào con vịt nhé!'],pr:['You found the duck: quack, quack!','Con tìm ra con vịt rồi: “quack, quack”!']}]}},
 {t:'lam',n:'Mới: It lives on the farm (lượt của Na, lượt của bé)',bg:F,cast:[['Na',14,4,{w:15}]],props:[A('bo','bo',78,5,{w:22})],
  say:[['Na','My turn. The cow lives on the *farm*.','Tới lượt mình. Cô bò sống ở *nông trại*.']],
  do:{k:'mic',who:'Na',model:['It lives on the farm.','Nó sống ở nông trại.'],kws:['farm','lives'],x:46,b:87,sk:SK.an3}},
 {t:'doc',n:'Pip thử kêu “moo”',bg:F,cast:[...KIDS],props:[pip(56,'pip-vui'),A('bo','bo',82,5,{w:22})],pre:[['sfx','pip']],
  say:[['C','Pip tries to say moo: pip, pip!','Pip thử kêu “moo”: píp, píp!'],['C','No animal here looks like Pip, so this is not Pip’s home.','Ở đây không con vật nào giống Pip, vậy đây không phải nhà của Pip.']]},
 {t:'lam',n:'Ôn: đếm 7 vịt con, tìm số 7',bg:T,cast:[],props:DX.map((x,i)=>A('v'+(i+1),'vit-con',x,5,{w:8})),
  do:[{k:'count',ids:[1,2,3,4,5,6,7].map(i=>'v'+i),sk:'L2.M.NUM.06',c:'count:7',cmd:['The duck has many babies. Tap each duckling, and count!','Cô vịt có nhiều con lắm. Con chạm vào từng chú vịt con và đếm nhé!'],pr:['You counted seven ducklings!','Con đếm được bảy chú vịt con!']},
   {k:'pick',cards:[['num:5'],['num:7'],['num:10']],rowAt:'top',ok:1,sk:'L2.M.NUM.08',c:'match:7',ask:['Seven ducklings. Which number is seven?','Bảy chú vịt con. Số nào là số bảy?'],lab:[['That is five.','Đó là số năm.'],null,['That is ten.','Đó là số mười.']],pr:['You found the number seven!','Con tìm ra số bảy rồi!']}]},
 {t:'lam',n:'Ôn chữ Unit 3: s và p',bg:C0,cast:[],props:[['mt','do/mat-troi',24,8,16],A('heo','heo',76,5,{w:18})],
  do:{k:'pick',cards:[['ltr:s'],['ltr:t'],['ltr:p']],rowAt:'top',sk:'L2.E.PH.07',lab:[['That letter is for sun.','Chữ đó là chữ đầu của “sun”.'],['That letter is for ten.','Chữ đó là chữ đầu của “ten”.'],['That letter is for pig.','Chữ đó là chữ đầu của “pig”.']],rounds:[
   {ok:0,c:'ltr:s',pre:[['cls','mt','u4hop',600]],ask:['The sun is up over the farm. Which letter does *sun* start with?','Mặt trời lên trên nông trại rồi. “Sun” bắt đầu bằng chữ nào?'],pr:['You found the letter for sun!','Con tìm ra chữ đầu của “sun” rồi!']},
   {ok:2,c:'ltr:p',pre:[['cls','heo','u4hop',600],['sfx','oink']],ask:['And which letter does *pig* start with?','Còn “pig” bắt đầu bằng chữ nào?'],pr:['You found the letter for pig!','Con tìm ra chữ đầu của “pig” rồi!']}]}},
 {t:'lam',n:'Mới phụ: âm đầu của dog và duck, chữ d',bg:C0,cast:[],props:[['bien','bien:d',50,4,15],A('vit','vit-me',22,5,{w:14}),A('cho','cho',80,5,{w:18})],
  say:[['C','Look, a letter on the duck house: *d*, for *duck*.','Nhìn kìa, trên chuồng vịt có một chữ: chữ “d”, chữ đầu của “duck”.']],
  do:[{k:'pick',cards:[['do/cho'],['do/meo']],rowAt:'top',ok:0,sk:SK.ph8,c:'ltr:d',ask:['Which one starts like *duck*? *Dog*, or *cat*?','Từ nào bắt đầu giống “duck”? “Dog” hay “cat”?'],lab:[null,['Duck, cat: they do not start the same.','“Duck”, “cat”: hai từ này bắt đầu không giống nhau.']],pr:['Duck, dog: they start the same!','“Duck”, “dog”: hai từ bắt đầu giống nhau!']},
   {k:'pick',cards:[['ltr:s'],['ltr:d'],['ltr:t']],rowAt:'top',ok:1,sk:SK.ph8,c:'ltr:d',ask:['Dog and duck start with *d*. Tap the letter *d*!','“Dog” và “duck” bắt đầu bằng chữ “d”. Con chạm vào chữ “d” nhé!'],lab:[['That letter is for sun.','Chữ đó là chữ đầu của “sun”.'],null,['That letter is for ten.','Chữ đó là chữ đầu của “ten”.']],pr:['You found the letter d!','Con tìm ra chữ “d” rồi!']}]},
 {t:'lam',n:'Mới phụ: tô chữ d cho chuồng vịt',bg:'bang-go',cast:[],props:[['bc','do/but-chi',60,60,5,{z:7,rot:20,on:'*'}]],
  do:{k:'trace',path:U4.glyPath('d',50,50,77),mover:'bc',dx:1.5,col:'#3A1B49',keepLine:1,sk:SK.wr8,c:'write:d',cmd:['The rain washed the letter away. Write *d* for duck!','Mưa làm trôi mất chữ rồi. Con viết chữ “d” cho chuồng vịt nhé!'],pr:['You wrote the letter d!','Con viết được chữ “d” rồi!']}},
 {t:'xem',n:'Cảnh hài: Pip lăn trong bùn với chú lợn',funny:1,bg:T,cast:[['Ben',14,4,{w:15}]],props:[['bun','do/vung-bun',60,3,40,{on:'*'}],A('heo','heo',72,7,{w:15}),pip(40,'pip-vui')],
  anim:[['par',[['sfx','oink'],['rot','heo',360,700]]],['mv','pip',52,6,500,{arc:10}],['par',[['sfx','splash'],['rot','pip',360,700]]],['sfx','pip'],['walk','ben',30,4,700],['par',[['rot','ben',-80,300],['sfx','slide'],['face','ben','surprised']]],['sfx','splash'],['wait',400],
   ['say','Ben','Oops! Now I am a muddy pig, too!','Ối! Giờ mình cũng thành lợn lấm bùn rồi!'],['par',[['sfx','giggle'],['cls','heo','u4hop',900],['cls','pip','u4hop',900]]],['rot','ben',0,400],['face','ben','happy']]},
 {t:'doc',n:'Cô bò chỉ đường',bg:F,cast:[...KIDS,PL],props:[pip(64,'pip'),A('bo','bo',86,5,{w:20})],pre:[['sfx','moo']],
  say:[['C','The cow points with her nose: the water runs past the barn.','Cô bò hất mũi chỉ đường: dòng nước chảy ngang qua cái chuồng.'],['P','She says: the horse knows the way!','Cô ấy bảo: chú ngựa biết đường đấy!']]},
 {t:'lam',n:'Thẻ bạn thú: cô bò, bé tìm tên mình',bg:F,cast:[['Ben',14,4,{w:15,pose:'cam-do'}],['Na',30,4,{w:15}],['Lam',46,4,{w:15}]],props:[['so','do/so-manh-moi',14,14,7.5,{z:4,on:'ben'}],pip(64,'pip-vui'),A('bo','bo',86,5,{w:20})],
  say:[['C','The cow gives Ben a card for the Friends Book.','Cô bò tặng Ben một tấm thẻ để dán vào Sổ Bạn Thú.']],do:{k:'name'}},
]}; })();
