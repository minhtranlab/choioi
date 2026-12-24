/* MÀN 0 · Sân chơi lúc sáng sớm (The Playground at Dawn)
   ⭐ tiếng kêu của con vật quen: dog (woof), cat (meow), bird (tweet) · ➕ lượt lời · 🟡 tên dog, cat, bird, fish
   🔁 nghe, to tiếng/khẽ (Unit 2) · buồn (Unit 1) · mặt số 6 (Unit 3)
   Nối Unit 3 (Hướng A · Thực đơn của Pip): cuối Unit 3 Pip no bụng và gói một miếng bánh "cho mẹ"; Unit 4 mở đầu sáng hôm sau với miếng bánh đó. */
(()=>{ const {A,KIDS,pip,SK}=U4.H, N='san-choi', T='san-choi-tron', PL=['Polly',50,4,{w:8}];
 const MUMS=[A('cho','cho',16,5,{w:18}),A('meo','meo',49,5,{w:14}),A('chim','chim',79,5,{w:12})], BABY=[A('cho2','cho',31,5,{w:9,hide:1}),A('meo2','meo',61.5,5,{w:7.5,hide:1}),A('chim2','chim',90.5,5,{w:6.5,hide:1})];
U4.L[0]={key:'san-choi',en:'The Playground at Dawn',vi:'Sân chơi lúc sáng sớm',bg0:'san-choi',
 clue:['do/chim','A friend card: the little bird!','Thẻ bạn thú: chú chim nhỏ!'],
 bye:[['C','Next, we follow the water down to the farm.','Tiếp theo, mình đi theo dòng nước xuống nông trại nhé.']],
 pages:[
 {t:'doc',n:'Pip dậy sớm, ôm miếng bánh để dành và nhìn về phía đồi',bg:N,go:1,cast:[...KIDS,PL],props:[pip(78,'pip-so'),['banh','do/banh',84.5,9,4.6,{z:4,on:'pip'}]],
  say:[['C','This morning, Pip is not hungry.','Sáng nay Pip hết đói rồi.'],['C','But Pip holds a piece of cake, and looks at the hill.','Nhưng Pip ôm một miếng bánh và cứ nhìn về phía ngọn đồi.']]},
 {t:'lam',n:'Ôn: Pip thấy thế nào?',bg:T,cast:[],props:[pip(50,'pip-so',{w:26})],
  do:{k:'pick',cards:[['face:happy'],['face:sad'],['face:angry']],rowAt:'top',sk:'L2.W.FEEL.01',lab:[['That face is happy.','Khuôn mặt đó đang vui.'],null,['That face is angry.','Khuôn mặt đó đang giận.']],rounds:[
   {ok:1,c:'sad',ask:['Look at Pip’s face. How does Pip feel?','Con nhìn mặt Pip nhé. Pip đang thấy thế nào?'],pr:['You found it: Pip feels sad.','Con tìm ra rồi: Pip đang buồn.']}]}},
 {t:'xem',n:'Ba bạn hỏi cùng một lúc',bg:N,cast:[...KIDS,PL],props:[pip(78,'pip-so')],
  anim:[['par',[['tag','t1',8,48,'What is wrong?',0,'Bạn sao thế?'],['tag','t2',22,58,'Are you cold?',0,'Bạn lạnh à?'],['tag','t3',36,48,'Are you lost?',0,'Bạn lạc à?'],['sfx','giggle'],['pose','lam','nhay',700],['pose','na','nhay',700],['pose','ben','nhay',700]]],['sfx','pip'],['art','pip','do/pip-o'],['wait',500],
   ['say','C','Lam, Na and Ben all talk at the same time.','Lam, Na và Ben nói cùng một lúc.'],['say','C','It is too loud: Pip cannot hear them.','Ồn quá, Pip không nghe ra ai nói gì.'],['untag','t1'],['untag','t2'],['untag','t3']]},
 {t:'lam',n:'Mới: lượt lời, từng bạn nói một',bg:N,cast:[['Lam',8,4,{w:15}],['Na',27,4,{w:15}],['Ben',46,4,{w:15}],['Polly',61,4,{w:8}]],props:[pip(80,'pip-so')],
  do:{k:'tap',ids:['lam','na','ben'],sk:SK.ls6,c:'turn',cmd:['One at a time! Tap a friend, and listen.','Từng bạn nói một nhé! Con chạm vào một bạn rồi nghe.'],
   each:{lam:['My *turn*: What is wrong, Pip?','Tới *lượt* mình: Pip ơi, bạn sao thế?','Lam'],na:['My *turn*: Are you cold, Pip?','Tới *lượt* mình: Pip ơi, bạn lạnh à?','Na'],ben:['My *turn*: Are you lost, Pip?','Tới *lượt* mình: Pip ơi, bạn bị lạc à?','Ben']},
   end:[['C','Now Pip can hear every friend.','Giờ thì Pip nghe rõ từng bạn.']]}},
 {t:'lam',n:'Lượt của bé: hỏi Pip',bg:N,cast:[...KIDS,PL],props:[pip(78,'pip-so')],
  say:[['C','Now it is your *turn*.','Giờ tới *lượt* của con.']],
  do:{k:'mic',who:'Lam',model:['What is wrong, Pip?','Pip ơi, bạn sao thế?'],kws:['wrong','pip','what'],x:57,b:87,sk:SK.ls6}},
 {t:'doc',n:'Pip vẽ lên cát',bg:'ho-cat-tron',cast:[],props:[pip(22,'pip',{w:18}),['ve','do/ve-cat',62,8,44,{on:'nen'}]],
  say:[['C','Pip draws in the sand: a big one, two small ones, and big, big water.','Pip vẽ lên cát: một con to, hai con nhỏ, và nước thật là to.'],['Na','It is Pip’s family: the cake is for mum!','Đó là gia đình của Pip: miếng bánh là để dành cho mẹ!']]},
 {t:'lam',n:'Mầm: tên con vật quen (dog, cat, bird, fish)',bg:'co-tron',cast:[['Ben',14,4,{w:15,pose:'cam-do'}]],props:[['so','do/so-manh-moi',14,14,7.5,{z:4,on:'ben'}],pip(84,'pip')],
  do:{k:'pick',cards:[['do/cho'],['do/ca'],['do/meo'],['do/chim']],rowAt:'top',sk:SK.an1,lab:[['That is a dog.','Đó là con chó.'],['That is a fish.','Đó là con cá.'],['That is a cat.','Đó là con mèo.'],['That is a bird.','Đó là con chim.']],rounds:[
   {ok:0,c:'name:dog',ask:['Ben shows Pip some animals. Tap the dog!','Ben cho Pip xem hình các con vật. Con chạm vào con chó nhé!'],pr:['You found the dog!','Con tìm ra con chó rồi!']},
   {ok:1,c:'name:fish',ask:['Is Pip’s family a fish? Tap the fish!','Nhà Pip có phải là cá không? Con chạm vào con cá nhé!'],pr:['You found the fish!','Con tìm ra con cá rồi!']},
   {ok:2,c:'name:cat',ask:['Now tap the cat!','Giờ con chạm vào con mèo nhé!'],pr:['You found the cat!','Con tìm ra con mèo rồi!']},
   {ok:3,c:'name:bird',ask:['And tap the bird!','Con chạm vào con chim nữa nhé!'],pr:['You found the bird!','Con tìm ra con chim rồi!']}],
   end:[['C','Pip shakes its head: no, no, no.','Pip lắc đầu: không phải, không phải.']]}},
 {t:'lam',n:'Mới: tiếng kêu (woof, meow, tweet)',bg:T,cast:[],props:[...MUMS,...BABY],
  say:[['C','Mummy dog, mummy cat and mummy bird call their babies.','Chó mẹ, mèo mẹ và chim mẹ đang gọi con.']],
  do:{k:'tap',ids:['cho','meo','chim'],sk:SK.an2,c:'sound',cmd:['Tap each mummy, and listen!','Con chạm vào từng bạn mẹ rồi nghe nhé!'],
   then:{cho:[['sfx','woof'],['cls','cho','u4hop',600],['say','Dog','Woof, woof!','“Woof, woof!”'],['show','cho2']],meo:[['sfx','meow'],['cls','meo','u4hop',600],['say','Cat','Meow, meow!','“Meow, meow!”'],['show','meo2']],chim:[['sfx','tweet'],['cls','chim','u4hop',600],['say','Bird','Tweet, tweet!','“Tweet, tweet!”'],['show','chim2']]},
   each:{cho:['The dog says *woof*.','Con chó kêu “woof”.'],meo:['The cat says *meow*.','Con mèo kêu “meow”.'],chim:['The bird says *tweet*.','Con chim kêu “tweet”.']}}},
 {t:'lam',n:'Mới: nghe tiếng, tìm con',bg:T,cast:[],props:[...MUMS,...BABY.map(b=>{ const c=b.slice(); c[5]={...c[5]}; delete c[5].hide; return c })],
  do:{k:'pick',opts:['cho','meo','chim'],sk:SK.an2,lab:[['The dog says woof.','Con chó kêu “woof”.'],['The cat says meow.','Con mèo kêu “meow”.'],['The bird says tweet.','Con chim kêu “tweet”.']],rounds:[
   {ok:'meo',c:'sound:cat',replay:1,pre:[['sfx','meow'],['say','Cat','Meow!','“Meow!”']],ask:['Listen: who says *meow*?','Con nghe nhé: Con gì kêu “meow”?'],pr:['You found it: the cat says meow!','Con tìm ra rồi: con mèo kêu “meow”!']},
   {ok:'cho',c:'sound:dog',replay:1,pre:[['sfx','woof'],['say','Dog','Woof!','“Woof!”']],ask:['Who says *woof*?','Con gì kêu “woof”?'],pr:['You found it: the dog says woof!','Con tìm ra rồi: con chó kêu “woof”!']},
   {ok:'chim',c:'sound:bird',replay:1,pre:[['sfx','tweet'],['say','Bird','Tweet!','“Tweet!”']],ask:['And who says *tweet*?','Còn con gì kêu “tweet”?'],pr:['You found it: the bird says tweet!','Con tìm ra rồi: con chim kêu “tweet”!']}]}},
 {t:'lam',n:'Ôn: to tiếng hay khẽ',bg:T,cast:[],props:[A('cho','cho',28,5,{w:18}),A('chim2','chim',70,5,{w:7})],
  do:{k:'pick',opts:['cho','chim2'],sk:'L2.W.BODY.05',lab:[['The big dog is loud.','Chú chó to kêu to tiếng.'],['The baby bird is quiet.','Chim con kêu khe khẽ.']],rounds:[
   {ok:'cho',c:'loud',replay:1,pre:[['par',[['sfx','woof'],['cls','cho','u4hop',500]]],['wait',900],['par',[['sfx','tweet'],['cls','chim2','u4hop',500]]],['wait',400]],ask:['Listen with your ears! Tap the loud one.','Con nghe bằng tai nhé! Con chạm vào bạn kêu to.'],pr:['You found the loud one: the big dog!','Con tìm ra bạn kêu to: chú chó to!']},
   {ok:'chim2',c:'quiet',ask:['Now tap the quiet one!','Giờ con chạm vào bạn kêu khẽ nhé!'],pr:['You found the quiet one: the baby bird!','Con tìm ra bạn kêu khẽ: chim con!']}]}},
 {t:'doc',n:'Pip gọi, không ai trả lời',bg:N,cast:[...KIDS,PL],props:[pip(78,'pip-o')],pre:[['sfx','pip'],['wait',300],['sfx','pip']],
  say:[['C','Pip calls too: pip, pip!','Pip cũng gọi: píp, píp!'],['C','Nobody answers.','Không ai trả lời cả.']]},
 {t:'xem',n:'Cảnh hài: Polly kêu “meow” với chú chó',funny:1,bg:T,cast:[['Lam',10,4,{w:15}],['Polly',42,5,{w:9,dir:'phai'}]],props:[A('cho','cho',66,5,{w:16,flip:1})],
  anim:[['say','P','Meow! Meow!','“Meow! Meow!”'],['rot','cho',-14,300],['wait',500],['rot','cho',0,200],['par',[['sfx','woof'],['cls','cho','u4hop',600]]],['par',[['fly','polly',30,46,500],['sfx','whoosh']]],['face','lam','surprised'],['wait',300],
   ['say','Lam','Polly, you are not a cat!','Polly ơi, bạn có phải mèo đâu!'],['par',[['sfx','giggle'],['pose','lam','nhay',900]]],['fly','polly',42,5,700],['face','lam','happy']]},
 {t:'doc',n:'Chim sẻ chỉ con suối',bg:'bo-suoi',cast:[...KIDS],props:[pip(49,'pip-vui',{w:11}),A('chim','chim',58.5,5,{w:6})],
  say:[['C','The little bird points to the stream: the water runs down the hill.','Chú chim nhỏ chỉ về con suối: nước chảy xuống chân đồi.'],['Ben','Follow the water, and we will find the big water!','Cứ đi theo dòng nước là mình sẽ tìm ra chỗ nước thật to!']]},
 {t:'lam',n:'Ôn: đếm 6 bạn lên đường, tìm số 6',bg:T,cast:[['Lam',10,4,{w:14}],['Na',25,4,{w:14}],['Ben',40,4,{w:14}],['Polly',54,4,{w:8}]],props:[pip(69,'pip-vui',{w:13}),A('chim','chim',86,5,{w:9})],
  do:[{k:'count',ids:['lam','na','ben','polly','pip','chim'],sk:'L2.M.NUM.06',c:'count:6',cmd:['How many friends go to find Pip’s home? Tap each one, and count!','Có mấy bạn đi tìm nhà cho Pip? Con chạm vào từng bạn và đếm nhé!'],pr:['You counted six friends!','Con đếm được sáu bạn!']},
   {k:'pick',cards:[['num:9'],['num:6'],['num:7']],rowAt:'top',ok:1,sk:'L2.M.NUM.07',c:'numeral:6',ask:['Which one is the number six?','Số nào là số sáu?'],lab:[['That is nine.','Đó là số chín.'],null,['That is seven.','Đó là số bảy.']],pr:['You found the number six!','Con tìm ra số sáu rồi!']}]},
 {t:'lam',n:'Thẻ bạn thú đầu tiên, bé ký chữ đầu của tên',bg:N,cast:[['Ben',14,4,{w:15,pose:'cam-do'}],['Na',30,4,{w:15}],['Lam',46,4,{w:15}]],props:[['so','do/so-manh-moi',14,14,7.5,{z:4,on:'ben'}],pip(80,'pip-vui'),A('chim','chim',64,5,{w:8})],
  say:[['C','The little bird gives Ben a card for the Friends Book.','Chú chim nhỏ tặng Ben một tấm thẻ để dán vào Sổ Bạn Thú.']],do:{k:'sign'}},
]}; })();
