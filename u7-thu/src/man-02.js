/* MÀN 2 · Thuyền trên sông (A Boat on the River) · quay lại Unit 2: My Body and Five Senses
   📖 My Book trang 2: "I see with my eyes." · ⭐ thử thách (tuỳ chọn): ghép âm c-a-t = cat (PH.12)
   🔁 bộ phận cơ thể, lệnh hai bước (BODY.02, LS.04) · thêm một, to/nhỏ (ADD.01, SORT.04) · từ tả: cold, rough, loud (BODY.05) · 📊 1 trạm của Unit 2 theo dữ liệu */
(()=>{ const {A,KIDS,PL,pip,SK,bookDoc,bookPic,bookSay,stick}=U7.H, D='san-thuyen', T='san-thuyen-tron', TEAM=[...KIDS,PL(48)];
 const FISH=[A('c1','ca',18,48,{w:8,on:'nen'}),A('c2','ca',34,48,{w:8,on:'nen'}),A('c3','ca',50,48,{w:8,on:'nen'})], BIG=A('c4','ca',72,48,{w:13,on:'nen',hide:1});
U7.L[2]=U7.withTram({key:'thuyen',en:'A Boat on the River',vi:'Thuyền trên sông',bg0:'san-thuyen',
 clue:['sach:2','Page two: your body and your senses!','Trang hai: cơ thể và các giác quan!'],
 bye:[['C','Next: lunch at the train station.','Tiếp theo: ăn trưa ở nhà ga.']],
 pages:[
 {t:'doc',n:'Xuống thuyền ở bến cảng',bg:D,go:1,cast:TEAM,props:[pip(62,'pip-vui')],
  say:[['C','At the port, the team gets on a boat.','Ở bến cảng, cả đội xuống một chiếc thuyền.'],['Na','Putt, putt: the river takes us to the train!','Phành phạch: con sông đưa mình tới chỗ tàu hoả!']]},
 {t:'doc',n:'Ngọn đồi nơi gặp Pip',bg:D,cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15,pose:'chi-tay'}],PL(48)],props:[pip(62,'pip-chao')],pre:[['sfx','pip']],
  say:[['Ben','Look, the green hill where we found Pip!','Nhìn kìa, ngọn đồi xanh nơi tụi mình gặp Pip!'],['C','Pip waves at the hill.','Pip vẫy tay chào ngọn đồi.']]},
 {t:'lam',n:'Ôn: vai, đầu gối, ngón chân (lệnh hai bước)',bg:T,cast:[['Lam',50,4,{w:24}]],props:[['zm','@lam',100,140,190],['zs','@lam',128,158,34],['zk','@lam',88,215,32],['zt','@lam',116,246,30]],
  do:[{k:'seq',steps:['zs','zk'],all:['zs','zk','zt'],sk:SK('E.LS.04'),c:'twostep',cmd:['The boat rocks, and Lam stretches. Tap Lam’s shoulder, then tap his knee!','Thuyền lắc lư, Lam vươn vai. Con chạm vào vai của Lam, rồi chạm vào đầu gối nhé!'],first:['First, his shoulder.','Trước tiên là vai.'],second:['Then, his knee.','Sau đó là đầu gối.'],pr:['Shoulder, then knee: two steps!','Vai, rồi đầu gối: con làm đủ hai bước!']},
   {k:'pick',opts:['zs','zk','zt','zm'],ok:'zt',sk:SK('W.BODY.02'),c:'body:toes',ask:['And where are Lam’s toes?','Còn ngón chân của Lam ở đâu?'],lab:[['That is his shoulder.','Đó là vai.'],['That is his knee.','Đó là đầu gối.'],null,null],pr:['You found Lam’s toes!','Con tìm ra ngón chân của Lam rồi!']}]},
 {t:'xem',n:'Cá nhảy lên khỏi mặt sông',bg:T,cast:[],props:[...FISH.map(f=>{ const q=f.slice(); q[5]={...q[5],hide:1}; return q })],
  anim:[['say','C','Splash, fish jump up from the river!','Tõm, mấy con cá nhảy lên khỏi mặt sông!'],...['c1','c2','c3'].map(id=>['seq',[['show',id],['sfx','splash'],['cls',id,'u7hop',500]]]),['say','Na','One, two, three fish!','Một, hai, ba con cá!']],end:[['c1',null,null,{hide:false}],['c2',null,null,{hide:false}],['c3',null,null,{hide:false}]]},
 {t:'lam',n:'Ôn: thêm một; con to, con nhỏ',bg:T,cast:[],props:[...FISH,BIG],
  do:[{k:'pick',cards:[['num:3'],['num:4'],['num:5']],rowAt:'top',ok:1,sk:SK('M.ADD.01'),c:'more:3',pre:[['show','c4'],['sfx','splash'],['cls','c4','u7hop',600]],ask:['Three fish, and one more jumps up. How many fish now?','Ba con cá, thêm một con nữa nhảy lên. Giờ có mấy con cá?'],lab:[['Three was before. Now there is one more.','Ba là lúc nãy. Giờ có thêm một con.'],null,['Count again: one, two, three, four.','Con đếm lại nhé: một, hai, ba, bốn.']],pr:['You know it: three and one more is four!','Con biết rồi: ba thêm một là bốn!']},
   {k:'pick',opts:['c1','c2','c3','c4'],sk:SK('M.SORT.04'),lab:[['That fish is small.','Con cá đó nhỏ.'],['That fish is small.','Con cá đó nhỏ.'],['That fish is small.','Con cá đó nhỏ.'],['That fish is big.','Con cá đó to.']],rounds:[
    {ok:'c4',c:'size:big',ask:['Tap the big fish!','Con chạm vào con cá to nhé!'],pr:['You found the big fish!','Con tìm ra con cá to rồi!']},
    {ok:'c1',oks:['c1','c2','c3'],c:'size:small',ask:['Now tap a small fish!','Giờ con chạm vào một con cá nhỏ nhé!'],pr:['You found a small fish!','Con tìm ra một con cá nhỏ rồi!']}]}]},
 {t:'doc',n:'Pip mải nhìn cá',bg:D,cast:TEAM,props:[pip(66,'pip-o')],
  say:[['C','Pip looks and looks at the fish in the water.','Pip cứ nhìn mãi mấy con cá dưới nước.'],['Ben','Careful, Pip: do not fall in!','Cẩn thận đó Pip: kẻo ngã xuống sông!']]},
 {tram:{u:2,bg:T}},
 bookDoc(2,D,TEAM,[pip(62,'pip')],[['C','Now, page two of My Book: a page about your body and your senses.','Giờ làm trang hai của “My Book”: trang nói về cơ thể và các giác quan.'],['Lam','What can you see, hear and smell on the river?','Trên sông, bạn nhìn thấy gì, nghe thấy gì, ngửi thấy gì?']]),
 bookPic(2,T,['do/the-mat','do/the-tai','do/the-mui','do/ca','do/mat-troi','do/thuyen']),
 bookSay(2,T,'Lam',[['do/the-mat','I see with my eyes.','Con nhìn bằng mắt.',['see','eyes']],['do/the-tai','I hear with my ears.','Con nghe bằng tai.',['hear','ears']],['do/the-mui','I smell with my nose.','Con ngửi bằng mũi.',['smell','nose']]],['What does your page say? Choose one!','Trang của con nói gì? Con chọn một câu nhé!'],['Page two tells about your senses!','Trang hai đã kể về giác quan của con rồi!']),
 {t:'xem',n:'Cảnh hài: Pip cúi nhìn cá, cả thuyền ướt',funny:1,bg:D,cast:[['Ben',30,4,{w:15}],PL(12)],props:[pip(56,'pip-o'),A('ca','ca',80,48,{w:10,on:'nen',hide:1})],
  anim:[['say','C','Pip leans out to see one more fish.','Pip nhoài người ra xem thêm một con cá.'],['mv','pip',66,4,500],['par',[['rot','pip',30,400],['show','ca'],['sfx','splash']]],['par',[['cls','ca','u7hop',500],['rot','pip',0,300],['mv','pip',52,4,400,{arc:8}]]],['sfx','splash'],['hide','ca'],
   ['par',[['face','ben','surprised'],['cls','ben','u7hop',500]]],['say','Ben','Brr, the water is cold!','Brr, nước lạnh quá!'],['say','P','Cold! Cold!','Lạnh! Lạnh!'],['face','ben','happy'],['sfx','giggle']]},
 {t:'lam',n:'Thử thách: ghép âm thành từ',opt:'L2.E.PH.12',bg:T,cast:[PL(9,4,{w:9})],props:[A('meo','meo',34,5,{w:13}),A('cho','cho',58,5,{w:14}),A('heo','heo',82,5,{w:14})],   // Polly says the sounds from the side: she is not one of the three to choose from

  do:{k:'pick',opts:['meo','cho','heo'],sk:SK('E.PH.12'),lab:[['That is a cat.','Đó là con mèo.'],['That is a dog.','Đó là con chó.'],['That is a pig.','Đó là con lợn.']],rounds:[
   {ok:'meo',c:'blend:cat',replay:1,pre:[['cls','polly','u7hop',500],['say','P','c… a… t.','“c… a… t.”']],ask:['Put the sounds together: which animal is it?','Con ghép các âm lại nhé: đó là con gì?'],pr:['You did it: c, a, t makes cat!','Con làm được rồi: “c, a, t” ghép lại là “cat”!']},
   {ok:'cho',c:'blend:dog',replay:1,pre:[['cls','polly','u7hop',500],['say','P','d… o… g.','“d… o… g.”']],ask:['And which animal is this?','Còn đây là con gì?'],pr:['You did it: d, o, g makes dog!','Con làm được rồi: “d, o, g” ghép lại là “dog”!']},
   {ok:'heo',c:'blend:pig',replay:1,pre:[['cls','polly','u7hop',500],['say','P','p… i… g.','“p… i… g.”']],ask:['And this one?','Còn con này?'],pr:['You did it: p, i, g makes pig!','Con làm được rồi: “p, i, g” ghép lại là “pig”!']}]}},
 {t:'lam',n:'Ôn: lạnh, sần, to tiếng',bg:T,cast:[],props:[],
  do:[{k:'pick',cards:[['do/coc-nong'],['do/kem']],rowAt:'top',ok:1,sk:SK('W.BODY.05'),c:'sense:cold',ask:['Touch with your hands. Which one feels cold?','Con sờ bằng tay nhé. Thứ nào lạnh?'],lab:[['The cup feels hot.','Cái cốc thì nóng.'],null],pr:['You know it: the ice cream feels cold!','Con biết rồi: que kem thì lạnh!']},
   {k:'pick',cards:[['do/vo-cay'],['do/soi']],rowAt:'top',ok:0,sk:SK('W.BODY.05'),c:'sense:rough',ask:['Which one feels rough?','Thứ nào sần sùi?'],lab:[null,['The stone feels smooth.','Viên sỏi thì trơn nhẵn.']],pr:['You know it: the tree bark feels rough!','Con biết rồi: vỏ cây thì sần sùi!']},
   {k:'pick',cards:[['do/long-vu'],['do/trong']],rowAt:'top',ok:1,sk:SK('W.BODY.05'),c:'sense:loud',ask:['Listen with your ears. Which one is loud?','Con nghe bằng tai nhé. Thứ nào kêu to?'],lab:[['A feather is very quiet.','Chiếc lông vũ thì khẽ lắm.'],null],pr:['You know it: the drum is loud!','Con biết rồi: cái trống kêu to!'],then:[['sfx','drum']]}]},
 {t:'doc',n:'Thuyền tới ga, Polly đưa thư lên đồi',bg:D,cast:[...KIDS],props:[pip(56,'pip')],
  say:[['C','Polly flies a leaf letter up to the friends on the green hill.','Polly bay mang một lá thư lên cho các bạn trên ngọn đồi xanh.'],['Na','And here is the train station!','Còn đây là nhà ga rồi!']]},
 stick(2,T,[]),
]}); })();
