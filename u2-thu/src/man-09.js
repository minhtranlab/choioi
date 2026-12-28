/* MÀN 9 · Gặp Pip (Meeting Pip)
   ⭐ việc nào dùng giác quan nào · ➕ lệnh hai bước · 🔁 nhìn · bên cạnh/ở giữa · dài/ngắn · "They are all ___" */
/* 24/12 · bố cục: cái cây đứng sát mép trái đỉnh đồi (không chạm hàng thẻ chọn), hai tảng đá và cái ổ ở giữa nằm phía phải; cả đội đứng dưới chân đồi.
   Polly đậu trên tảng đá. Pip lúc đầu ló ra sau gốc cây (đấy là chuyện của trang: Pip đang nấp). */
(()=>{ const PD=['Polly',84,50.4,{w:8,on:'d2'}], PG=['Polly',92,4,{w:8,dir:'trai'}], TEAM=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}],PD];
 const TREE=['cay','do/cay-to',8,38,20,{z:1}], D1=['d1','do/da-to',56,36,14,{z:2}], D2=['d2','do/da-to',84,36,14,{z:2}], NEST=['o','do/o-la',70,35,13,{z:1}], SHELL=['vo','do/hoa-cam',70,40,5,{z:2,on:'o'}], NUP=['nup','do/pip-nup',11.5,37,5.5,{z:0,on:'cay'}];
U2.L[9]={key:'gap-pip',en:'Meeting Pip',vi:'Gặp Pip',bg0:'dinh-doi-chieu',
 clue:['do/tim','Clue ten: Pip is our new friend!','Manh mối số mười: Pip là bạn mới của tụi mình!'],
 bye:[['P','Party! Party!','Mở hội! Mở hội!']],
 pages:[
 {t:'doc',n:'Cái cây to trên đỉnh đồi',bg:'dinh-doi-chieu',go:1,cast:TEAM,props:[TREE,D1,D2,NEST,SHELL],
  say:[['C','The big tree, at the top of the hill.','Cái cây to trên đỉnh đồi.'],['Na','Shh, on tiptoe!','Suỵt, đi nhón chân thôi!']]},
 {t:'lam',n:'Ôn: ở giữa, bên cạnh (cái ổ, và ai đang nấp)',cast:[PD],props:[TREE,D1,D2,NEST,SHELL,NUP,['zn','@',17,34,15,{cls:'ring',on:'*'}],['zb','@',70,34,15,{cls:'ring',on:'*'}]],
  do:{k:'pick',opts:['zn','zb'],sk:'L2.M.POS.03',lab:[['That is next to the tree.','Đó là bên cạnh cái cây.'],['That is between the two rocks.','Đó là giữa hai tảng đá.']],rounds:[
   {ok:'zb',c:'between',ask:['A bed of leaves is between the two rocks. Tap between the rocks!','Có một cái ổ lá ở giữa hai tảng đá. Con chạm vào giữa hai tảng đá nhé!'],pr:['You found the bed between the two rocks!','Con tìm ra cái ổ ở giữa hai tảng đá rồi!'],then:[['cls','o','u2hop',500]]},
   {ok:'zn',c:'nextto',ask:['Someone peeks out next to the tree. Tap next to the tree!','Có ai đó ló ra ở bên cạnh cái cây. Con chạm vào bên cạnh cái cây nhé!'],pr:['You found who is next to the tree!','Con tìm ra bạn ở bên cạnh cái cây rồi!'],then:[['sfx','pip'],['cls','nup','u2hop',500]]}]}},
 {t:'doc',n:'Một chú khủng long con',cast:TEAM,props:[TREE,D1,D2,NEST,SHELL,['pip','do/pip-so',32,35,9,{z:3}]],pre:[['sfx','pip']],
  say:[['C','A baby dinosaur!','Một chú khủng long con!'],['Ben','It looks scared.','Trông nó có vẻ sợ.']]},
 {t:'lam',n:'Mới phụ: lệnh hai bước (tặng quả cho bạn mới)',cast:[PD],props:[TREE,D1,D2,NEST,SHELL,NUP,['la','do/la-dia',46,18,17,{z:3}],['xoai','do/xoai',24,5,10,{z:4,on:'la'}],['dau','do/dau',68,5,8,{z:4,on:'la'}]],
  do:[{k:'seq',steps:['xoai','la'],all:['xoai','dau','la'],sk:'L2.E.LS.04',c:'twostep',cmd:['It loves fruit. Tap the mango, then tap the leaf!','Nó thích ăn quả. Con chạm vào quả xoài, rồi chạm vào chiếc lá nhé!'],first:['First, the mango.','Trước tiên là quả xoài.'],second:['Then, the leaf.','Sau đó là chiếc lá.'],
    thenStep:[[['cls','xoai','u2hop',400]],[['mv','xoai',43,20,500,{arc:8}]]],pr:['You did both things, in order!','Con làm đủ hai việc, đúng thứ tự!']},
   {k:'seq',steps:['dau','la'],all:['dau','la'],sk:'L2.E.LS.04',c:'twostep',cmd:['Now tap the strawberry, then tap the leaf!','Giờ con chạm vào quả dâu, rồi chạm vào chiếc lá nhé!'],first:['First, the strawberry.','Trước tiên là quả dâu.'],second:['Then, the leaf.','Sau đó là chiếc lá.'],
    thenStep:[[['cls','dau','u2hop',400]],[['mv','dau',50.5,20.5,500,{arc:8}]]],pr:['You did both things again, in order!','Con lại làm đủ hai việc, đúng thứ tự!']}]},
 {t:'lam',n:'Đến lượt bé: vỗ tay hai cái rồi vẫy chào',cast:TEAM,props:[TREE,D1,D2,NEST,SHELL,NUP],
  do:{k:'body',ms:5000,cmd:['Now you! Clap two times, then wave hello.','Đến con! Con vỗ tay hai cái, rồi vẫy tay chào nhé.'],
   anim:[['par',[['pose','lam','vo-tay-cham',400],['pose','na','vo-tay-cham',400],['pose','ben','vo-tay-cham',400],['sfx','tap']]],['wait',700],['par',[['pose','lam','vo-tay-cham',400],['pose','na','vo-tay-cham',400],['pose','ben','vo-tay-cham',400],['sfx','tap']]],['wait',900],['par',[['pose','lam','vay-chao',1800],['pose','na','vay-chao',1800],['pose','ben','vay-chao',1800]]]],
   end:[['C','Clap, clap, and a wave: just like that!','Vỗ, vỗ, rồi vẫy tay: đúng như thế!']]}},
 {t:'xem',n:'Bạn mới bước ra, ăn xoài, kêu “pip”',de:'Pip tới ăn quả trên chiếc lá',cast:TEAM,props:[TREE,D1,D2,NEST,SHELL,['la','do/la-dia',46,18,12,{z:3}],['xoai','do/xoai',44,19.6,5.5,{z:4,on:'la'}],['dau','do/dau',49.2,19.8,4.4,{z:4,on:'la'}],['pip','do/pip-o',28,35,9,{z:3}]],
  anim:[['cls','pip','u2hop',500],['mv','pip',56.5,19,1300],['dir','pip','trai'],['sfx','sniff'],['wait',500],['par',[['say','C','It sniffs the mango, and takes a big bite!','Nó ngửi quả xoài, rồi cắn một miếng thật to!'],['seq',[['wait',900],['sfx','crunch'],['hide','xoai'],['art','pip','do/pip-vui']]]]],
   ['sfx','pip'],['cls','pip','u2hop',600],['wait',300],['sfx','pip'],['say','Na','It says “pip”: let’s call it Pip!','Nó kêu “pip”: mình gọi bạn ấy là Pip nhé!'],['par',[['pose','na','nhay',900],['pose','lam','nhay',900],['pose','ben','nhay',900]]]]},
 {t:'lam',n:'Mới: Pip ngửi, nghe, nhìn bằng gì?',cast:[['Na',17,4,{w:30}],PG],props:[['pip','do/pip-vui',52,5,18,{z:3}],['xoai','do/xoai',69,6,6,{z:4}]],
  do:{k:'pick',cards:[['do/the-mat'],['do/the-mui'],['do/the-tai']],rowAt:'top',sk:'L2.W.BODY.04',lab:[['That is an eye.','Đó là con mắt.'],['That is a nose.','Đó là cái mũi.'],['That is an ear.','Đó là cái tai.']],rounds:[
   {ok:1,c:'act:smell',pre:[['sfx','sniff'],['cls','pip','u2hop',500]],ask:['Pip smells the mango. What does Pip smell with?','Pip ngửi quả xoài. Pip ngửi bằng gì nhỉ?'],pr:['You found the nose: Pip smells with its nose!','Con tìm ra cái mũi, “nose”: Pip ngửi bằng mũi!']},
   {ok:2,c:'act:hear',pre:[['sfx','chime'],['cls','polly','u2hop',600]],ask:['Polly sings a song. What does Pip hear with?','Polly hát một bài. Pip nghe bằng gì nhỉ?'],pr:['You found the ear: Pip hears with its ears!','Con tìm ra cái tai, “ears”: Pip nghe bằng tai!']},
   {ok:0,c:'act:see',pre:[['pose','na','vay-chao',900]],ask:['Pip looks at Na. What does Pip see with?','Pip nhìn Na. Pip nhìn bằng gì nhỉ?'],pr:['You found the eye: Pip sees with its eyes!','Con tìm ra con mắt, “eyes”: Pip nhìn bằng mắt!']}]}},
 {t:'lam',n:'Khoe: nếm bằng gì, sờ bằng gì?',cast:[['Na',24,4,{w:30,pose:'chi-tay'}],PG],props:[['pip','do/pip-vui',54,5,18,{z:3}],['dau','do/dau',70,6,5,{z:4}]],
  do:{k:'pick',cards:[['do/the-luoi'],['do/the-tay'],['do/the-mat']],rowAt:'top',sk:'L2.W.BODY.04',lab:[['That is a tongue.','Đó là cái lưỡi.'],['That is a hand.','Đó là bàn tay.'],['That is an eye.','Đó là con mắt.']],rounds:[
   {ok:0,c:'act:taste',pre:[['sfx','crunch'],['hide','dau']],ask:['Pip eats a strawberry. What does Pip taste with?','Pip ăn một quả dâu. Pip nếm bằng gì nhỉ?'],pr:['You found the tongue: Pip tastes with its tongue!','Con tìm ra cái lưỡi: Pip nếm bằng lưỡi!']},
   {ok:1,c:'act:touch',pre:[['cls','pip','u2wig',900]],ask:['Na strokes Pip’s back. What does Na touch with?','Na vuốt lưng Pip. Na sờ bằng gì nhỉ?'],pr:['You found the hand: Na touches with her hands!','Con tìm ra bàn tay: Na sờ bằng tay!']}]}},
 {t:'lam',n:'Ôn: dài và ngắn (đuôi và tay của Pip)',cast:[PG],props:[['pip','do/pip',46,4,44,{z:2}],['zm','@',46,6,40,{ar:1,on:'*'}],['zt','@',31,17.5,14,{cls:'ring',on:'*'}],['za','@',55,15,12,{cls:'ring',on:'*'}]],
  do:{k:'pick',opts:['zt','za','zm'],sk:'L2.M.SORT.04',lab:[['The tail is long.','Cái đuôi thì dài.'],['The arm is short.','Cánh tay thì ngắn.'],null],rounds:[
   {ok:'zt',c:'long',ask:['Pip’s tail, and Pip’s arm: one is long. Tap the long one!','Đuôi của Pip và tay của Pip: có một cái dài. Con chạm vào cái dài nhé!'],pr:['You found the long one: the tail!','Con tìm ra cái dài: cái đuôi!']},
   {ok:'za',c:'short',ask:['Now tap the short one!','Giờ con chạm vào cái ngắn nhé!'],pr:['You found the short one: the arm!','Con tìm ra cái ngắn: cánh tay!']}]}},
 {t:'lam',n:'Ôn: “They are all orange.” (kho báu của Pip)',cast:[['Na',9,4,{w:15}]],props:[['o','do/o-la',40,6,34,{z:2}],['t1','do/ca-rot',30,17,7,{z:4,on:'o'}],['t2','do/la-cam',41,20,9,{z:4,on:'o'}],['t3','do/hoa-cam',51,18,8,{z:4,on:'o'}],['pip','do/pip-vui',84,5,9,{z:3}]],
  do:[{k:'pick',cards:[['do/mau-xanh'],['do/mau-cam'],['do/mau-hong']],rowAt:'top',ok:1,sk:'L2.M.SORT.03',c:'rule:colour',ask:['Pip keeps a carrot, a leaf and a flower. What colour are they all?','Pip cất một củ cà rốt, một chiếc lá và một bông hoa. Tất cả có màu gì?'],lab:[['That is blue.','Đó là màu xanh.'],null,['That is pink.','Đó là màu hồng.']],pr:['You found it: orange, just like Pip!','Con tìm ra rồi: màu cam, giống hệt Pip!'],end:[['Na','They are all orange.','Tất cả đều màu cam.']]},
   {k:'mic',who:'Na',model:['They are all orange.','Tất cả đều màu cam.'],kws:['all','orange'],x:40,b:64,sk:'L2.M.SORT.03'}]},
 {t:'doc',n:'Mọi manh mối đều khớp',cast:[['Ben',8,4,{w:15}],['Lam',92,4,{w:15,dir:'trai'}],['Polly',40,44.4,{w:8,on:'so',z:4}]],props:[['so','do/trang-so-pip',40,6,36,{z:3}],['pip','do/pip-chao',72,5,9,{z:3}]],
  say:[['Ben','Three toes, little hands, a round nose, a tail!','Ba ngón chân, bàn tay nhỏ, cái mũi tròn, cái đuôi!'],['C','It was you, Pip!','Chính là bạn đấy, Pip!']]},
 {t:'lam',n:'Manh mối 10 vào sổ, bé tìm tên mình',cast:[['Ben',9,4,{w:15,pose:'cam-do'}],['Na',23,4,{w:15}],['Lam',92,4,{w:15,dir:'trai'}],['Polly',42,4,{w:8}]],props:[['so','do/so-manh-moi',9,14,7.5,{z:4,on:'ben'}],['pip','do/pip-vui',68,5,9,{z:3}],['tim','do/tim',68,21,5,{z:4,cls:'u2hop'}]],
  say:[['C','Ben draws a big heart in the Clue Book.','Ben vẽ một trái tim to vào Sổ Manh Mối.']],do:{k:'name',as:'qua'}},
 {t:'xem',n:'Cảnh hài: Pip bắt chước Na',funny:1,cast:[['Na',36,4,{w:20}],['Lam',8,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}],['Polly',20,4,{w:8,dir:'phai'}]],props:[['pip','do/pip',62,5,12,{z:3}]],
  anim:[['say','C','Pip does everything Na does!','Na làm gì, Pip làm theo nấy!'],['pose','na','vay-chao',900],['wait',500],['art','pip','do/pip-chao'],['sfx','pip'],['wait',700],
   ['pose','na','nhay',700],['wait',400],['par',[['cls','pip','u2hop',600],['sfx','thump']]],['wait',600],['pose','na','ngoi',1600],['wait',300],['par',[['rot','pip',-26,300],['mv','pip',61,3.5,300],['sfx','thump']]],['art','pip','do/pip-o'],['wait',400],
   ['par',[['say','P','Pip! Pip!','Pip! Pip!'],['sfx','giggle'],['pose','lam','nhay',900],['pose','ben','nhay',900]]],['par',[['rot','pip',0,300],['mv','pip',62,5,300]]],['art','pip','do/pip-vui']]},
 {t:'doc',n:'Mặt trời lặn, rủ Pip về Sân chơi',cast:TEAM,props:[TREE,D1,D2,NEST,['pip','do/pip-vui',44,5,9,{z:3}]],
  say:[['C','The sun goes down.','Mặt trời sắp lặn rồi.'],['Lam','Come with us, Pip: a party at the Playground!','Đi với tụi mình nhé, Pip: về Sân chơi mở hội!']]},
]}; })();
