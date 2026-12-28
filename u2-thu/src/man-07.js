/* MÀN 7 · Thác nước và hang (The Waterfall and the Cave)
   ⭐ nghe bằng tai, to tiếng/khẽ (hear · loud, quiet) · ➕ âm đầu · 🔁 ngửi · vần · phân biệt âm thanh · excited/surprised */
/* 24/12 · bố cục: thác đổ xuống một vũng nước nhỏ sát chân vách; cả đội đứng trên cỏ hai bên, không ai đứng đè lên vũng nước.
   Trong hang: cả đội đứng trên nền hang, dưới chân vòm cửa; tảng đá to ở góc phải, Polly đứng dưới đất. */
(()=>{ const TEAM=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}],['Polly',79,4,{w:8}]], PG=['Polly',82,4,{w:8}], CAVE=[['Lam',40,4,{w:15}],['Na',54,4,{w:15}],['Ben',68,4,{w:15}],PG], ROCK=['dh','do/da-hang',96,24,18,{z:1,on:'nen'}];
const SND={'do/ech':'ribbit','do/vit-me':'quack','do/chim':'tweet'}, NO=[['That is the frog.','Đó là chú ếch.'],['That is the duck.','Đó là cô vịt.'],['That is the bird.','Đó là chú chim.']];
U2.L[7]={key:'thac',en:'The Waterfall',vi:'Thác nước',bg0:'thac',
 clue:['do/vet-duoi','Clue eight: it says “pip”, and it has a tail!','Manh mối số tám: nó kêu “pip” và nó có đuôi!'],
 bye:[['C','Up the steps, to the lookout!','Leo bậc thang lên chòi ngắm nào!']],
 pages:[
 {t:'doc',n:'Thác nước ầm ầm',bg:'thac',go:1,cast:TEAM,pre:[['sfx','waterfall']],
  say:[['C','A waterfall!','Một cái thác nước!'],['Lam','It is so loud!','Tiếng to quá!']]},
 {t:'lam',n:'Mới: nghe bằng tai (ears)',bg:'thac-tron',cast:[['Ben',46,2,{w:46,pose:'vay-chao'}],['Polly',8,4,{w:8,dir:'phai'}]],props:[['ze','@ben',170,106,38,{two:[30,106]}]],
  do:{k:'tap',ids:['ze'],pre:[['cls','ze','show'],['tag','t1',84,62,'ear',0,'tai']],cmd:['Ben hears the waterfall with his *ears*. Tap Ben’s ear!','Ben nghe tiếng thác bằng *tai*: “ears”. Con chạm vào tai của Ben nhé!'],
   then:{ze:[['uncls','ze','show'],['cls','ze','right'],['sfx','waterfall'],['say','P','Ears! Ears!','Tai! Tai!']]},pr:['You found Ben’s ear!','Con tìm ra tai của Ben rồi!']}},
 {t:'lam',n:'Đến lượt bé: khum tay lên tai',bg:'thac',cast:TEAM,
  do:{k:'body',ms:4200,cmd:['Now you! Put your hands on your ears, and listen.','Đến con! Con khum tay lên tai và lắng nghe nhé.'],anim:[['tag',null,22,58,'ears',3400,'tai'],['sfx','waterfall'],['wait',1700],['sfx','drip'],['wait',400],['sfx','drip']],
   end:[['C','You found your own ears!','Con tìm ra tai của chính mình rồi!']]}},
 {t:'lam',n:'Mới: to tiếng và khẽ (loud, quiet)',cast:[['Polly',88,4,{w:8}]],props:[['lg','do/la-giot',15,4,14],['zt','@',50,38,24,{ar:.62,on:'nen'}]],
  do:[{k:'tap',ids:['zt'],cmd:['Listen to the waterfall. Tap it!','Con nghe tiếng thác nhé. Con chạm vào thác nào!'],then:{zt:[['sfx','waterfall'],['tag','t1',74,62,'loud',0,'to tiếng'],['say','C','The waterfall is *loud*!','Thác nước kêu *to* lắm: “loud”!'],['say','P','Loud! Loud!','To! To!']]}},
   {k:'tap',ids:['lg'],cmd:['Now tap the little leaf!','Giờ con chạm vào chiếc lá nhỏ nhé!'],then:{lg:[['sfx','drip'],['wait',380],['sfx','drip'],['tag','t2',15,44,'quiet',0,'khẽ'],['say','C','Drip, drip: the leaf is *quiet*.','Tí tách, chiếc lá kêu *khẽ* thôi: “quiet”.'],['say','P','Quiet! Quiet!','Khẽ! Khẽ!']]}},
   {k:'pick',opts:['zt','lg'],sk:'L2.W.BODY.05',lab:[['The waterfall is loud.','Thác nước kêu to.'],['The leaf is quiet.','Chiếc lá kêu khẽ.']],rounds:[
    {ok:'lg',c:'quiet',pre:[['untag','t1'],['untag','t2']],ask:['Tap the quiet one!','Con chạm vào cái kêu khẽ nhé!'],pr:['You found the quiet one: the leaf!','Con tìm ra cái kêu khẽ: chiếc lá!']},
    {ok:'zt',c:'loud',ask:['Now tap the loud one!','Giờ con chạm vào cái kêu to nhé!'],pr:['You found the loud one: the waterfall!','Con tìm ra cái kêu to: thác nước!']}]}]},
 {t:'lam',n:'Ôn: tiếng của ai? (nghe từng thẻ, kéo vào túi)',cast:[['Polly',8,4,{w:8,dir:'phai'}]],props:[],
  do:[{k:'nghe',kind:'sound',box:'do/tui',cards:['do/ech','do/vit-me','do/chim'],snd:SND,no:NO,ok:1,sk:'L2.E.PH.02',c:'sound:duck',q:[['sfx','quack'],['wait',1500]],ask:u2hearAsk('sound',null,'do/tui'),pr:['You heard the duck!','Con nghe ra tiếng cô vịt rồi!']},
   {k:'nghe',kind:'sound',box:'do/tui',cards:['do/ech','do/vit-me','do/chim'],snd:SND,no:NO,ok:0,sk:'L2.E.PH.02',c:'sound:frog',q:[['sfx','ribbit'],['wait',1700]],ask:u2hearAsk('sound',null,'do/tui',1),pr:['You heard the frog!','Con nghe ra tiếng chú ếch rồi!']},
   {k:'nghe',kind:'sound',box:'do/tui',cards:['do/ech','do/vit-me','do/chim'],snd:SND,no:NO,ok:2,sk:'L2.E.PH.02',c:'sound:bird',q:[['sfx','tweet'],['wait',1900]],ask:u2hearAsk('sound',null,'do/tui',1),pr:['You heard the little bird!','Con nghe ra tiếng chú chim nhỏ rồi!']}]},
 {t:'doc',n:'Sau thác có một cái hang',bg:'hang',cast:CAVE,props:[ROCK],
  say:[['Na','A cave, behind the waterfall!','Sau thác có một cái hang!'],['C','It is quiet in here.','Trong này yên ắng quá.']]},
 {t:'xem',n:'Tiếng vọng trong hang, trò “bắt đầu giống nhau”',props:[ROCK,['p1','do/mat-troi',42,74,11,{hide:1,z:5}],['p2','do/tat',60,74,10,{hide:1,z:5}]],
  anim:[['say','P','Hello! Hello!','Xin chào! Xin chào!'],['par',[['tag',null,90,50,'Hello…',1300,'Xin chào…'],['sfx','soft']]],['wait',500],['say','C','The cave says it back: an echo!','Cái hang nói lại y như thế: tiếng vọng đấy!'],
   ['par',[['say','P','Sun, sock!','“Sun, sock!”'],['seq',[['show','p1'],['sfx','pop'],['wait',600],['show','p2'],['sfx','pop']]]]],['say','C','Sun and sock start the same!','“Sun” và “sock” bắt đầu giống nhau!'],['par',[['cls','p1','u2hop',800],['cls','p2','u2hop',800]]]]},
 {t:'lam',n:'Mới phụ: âm đầu (bắt đầu giống “sun”; nghe từng thẻ, kéo vào túi)',cast:[PG],props:[ROCK],
  do:[{k:'nghe',kind:'start',model:'do/mat-troi',box:'do/tui',cards:['do/tat','do/mu','do/chim'],ok:0,sk:'L2.E.PH.06',c:'firstsound',ask:u2hearAsk('start','do/mat-troi','do/tui'),pr:['Sun, sock: they start the same!','“Sun”, “sock”: hai từ bắt đầu giống nhau!']},
   {k:'nghe',kind:'start',model:'do/mu',box:'do/tui',cards:['do/la-roi','do/the-tay','do/tat'],ok:1,sk:'L2.E.PH.06',c:'firstsound',ask:u2hearAsk('start','do/mu','do/tui',1),pr:['Hat, hand: they start the same!','“Hat”, “hand”: hai từ bắt đầu giống nhau!']}]},
 {t:'lam',n:'Ôn: vần với “toes” (nghe từng thẻ, kéo vào túi)',cast:[PG],props:[ROCK],
  do:{k:'nghe',kind:'rhyme',model:'do/ban-chan',box:'do/tui',cards:['do/the-tai','do/the-mui','do/ca'],ok:1,sk:'L2.E.PH.05',c:'rhyme',ask:u2hearAsk('rhyme','do/ban-chan','do/tui'),pr:['Toes, nose: you found the rhyme!','“Toes”, “nose”: con tìm ra vần rồi!']}},
 {t:'lam',n:'Ôn: ngửi bằng gì, nghe bằng gì',cast:CAVE,props:[ROCK,['hu','do/huong',96,43,6,{cls:'u2steam'}]],
  do:{k:'pick',cards:[['do/the-mui'],['do/the-luoi'],['do/the-tai']],rowAt:'top',sk:'L2.W.BODY.03',rounds:[
   {ok:0,c:'sense:smell',ask:['Sniff, it smells like mango in here! What do we smell with?','Hít, trong này có mùi xoài! Mình ngửi bằng gì nhỉ?'],lab:[null,['That is a tongue.','Đó là cái lưỡi.'],['That is an ear.','Đó là cái tai.']],pr:['You found the nose: we smell with our nose!','Con tìm ra cái mũi: mình ngửi bằng mũi!']},
   {ok:2,c:'sense:hear',pre:[['sfx','drip'],['wait',380],['sfx','drip']],ask:['Drip, drip! What do we hear with?','Tí tách! Mình nghe bằng gì nhỉ?'],lab:[['That is a nose.','Đó là cái mũi.'],['That is a tongue.','Đó là cái lưỡi.'],null],pr:['You found the ear: we hear with our ears!','Con tìm ra cái tai: mình nghe bằng tai!']}]}},
 {t:'doc',n:'Có tiếng “pip” trong chỗ tối',cast:[['Lam',40,4,{w:15,f:'excited'}],['Na',54,4,{w:15,f:'surprised'}],['Ben',68,4,{w:15}],PG],props:[ROCK,['sa','do/song-am',96,43,7]],pre:[['sfx','pip'],['wait',500],['sfx','pip']],
  say:[['C','A sound comes from the dark: pip, pip!','Có tiếng vọng ra từ chỗ tối: pip, pip!']]},
 {t:'lam',n:'Ôn: bạn nào ngạc nhiên, bạn nào háo hức (chạm vào bạn ấy)',cast:[['Lam',34,4,{w:17,f:'excited'}],['Na',52,4,{w:17,f:'surprised'}],['Ben',70,4,{w:17}],PG],
  do:{k:'pick',opts:['na','lam','ben'],sk:'L2.W.FEEL.02',lab:[['Na looks surprised.','Na đang ngạc nhiên.'],['Lam looks excited.','Lam đang háo hức.'],['Ben looks happy.','Ben đang vui.']],rounds:[
   {ok:'na',c:'feel:surprised',ask:['Na did not know that sound. Tap the friend who looks surprised!','Na không biết đó là tiếng gì. Con chạm vào bạn đang ngạc nhiên nhé!'],pr:['You found the surprised friend: Na!','Con tìm ra bạn đang ngạc nhiên: Na!']},
   {ok:'lam',c:'feel:excited',ask:['Lam wants to find out who it is. Tap the friend who looks excited!','Lam muốn biết đó là ai. Con chạm vào bạn đang háo hức nhé!'],pr:['You found the excited friend: Lam!','Con tìm ra bạn đang háo hức: Lam!']}]}},
 {t:'doc',n:'Vệt đuôi trên cát',cast:[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}],PG],props:[ROCK,['vd','do/vet-duoi',60,6,28,{z:2}]],
  say:[['Ben','Look, a wavy line in the sand!','Nhìn kìa, một đường lượn sóng trên cát!'],['C','It drags a tail.','Nó kéo lê một cái đuôi.']]},
 {t:'lam',n:'Manh mối 8 vào sổ, bé tìm tên mình',cast:[['Ben',8,4,{w:15,pose:'cam-do'}],['Na',22,4,{w:15}],['Lam',36,4,{w:15}],PG],props:[ROCK,['so','do/so-manh-moi',8,14,7.5,{z:4,on:'ben'}],['vd','do/vet-duoi',60,6,26,{z:2}]],
  say:[['C','Ben draws the wavy line in the Clue Book.','Ben vẽ đường lượn sóng vào Sổ Manh Mối.']],do:{k:'name',as:'co'}},
 {t:'xem',n:'Cảnh hài: bụng Lam réo vang cả hang',funny:1,cast:[['Lam',44,4,{w:17}],['Na',24,4,{w:15}],['Ben',64,4,{w:15,dir:'trai'}],PG],props:[ROCK,['br','do/bung-reo',44,12,8,{hide:1,z:6,on:'lam'}]],
  anim:[['par',[['sfx','growl'],['tag',null,44,46,'GRRR…',1500,'GRỪ…']]],['par',[['face','na','scared'],['face','ben','scared'],['face','lam','surprised'],['fly','polly',96,41.6,500]]],['say','Na','Is that a monster?','Có phải quái vật không?'],
   ['par',[['sfx','growl'],['show','br'],['cls','br','u2shake',800]]],['face','lam','happy'],['say','Lam','Sorry, that was my tummy!','Xin lỗi, bụng mình réo đấy!'],
   ['par',[['sfx','giggle'],['hide','br'],['face','na','happy'],['face','ben','happy'],['pose','na','nhay',900],['pose','ben','nhay',900],['fly','polly',82,4,600]]]]},
 {t:'doc',n:'Có ánh sáng và bậc thang',cast:[['Lam',38,4,{w:15}],['Na',52,4,{w:15}],['Ben',66,4,{w:15}],['Polly',78,4,{w:8}]],props:[['ct','do/cau-thang',93,26,18,{z:2,on:'nen'}]],
  say:[['Na','I see light, and steps going up!','Mình thấy ánh sáng, và có bậc thang đi lên!']]},
]}; })();
