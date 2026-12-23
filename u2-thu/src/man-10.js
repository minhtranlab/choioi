/* MÀN 10 · Đêm hội ở Sân chơi (Party Night) — màn ôn: 6 trạm, 4 trạm luôn có (lệnh hai bước · bên cạnh/ở giữa · âm đầu · chia đều),
   2 trạm chọn theo dữ liệu của bé (những điều bé chọn sai nhiều nhất trong Màn 0–9; chưa có dữ liệu: giác quan + đếm). Cuối: nhảy, "I feel proud." */
(()=>{ const TEAM=[['Lam',8,3,{w:16}],['Na',23,3,{w:16}],['Ben',92,3,{w:16,dir:'trai'}],['Polly',56,62,{w:8}]], PIP=['pip','do/pip-tiec',74,3,20,{z:3}];
 const LAN=[['n1','do/den-long',10,62,6,{z:1,cls:'u2glow'}],['n2','do/den-long-hong',30,68,6,{z:1,cls:'u2glow'}],['n3','do/den-long-vang',70,68,6,{z:1,cls:'u2glow'}],['n4','do/den-long',90,62,6,{z:1,cls:'u2glow'}]];
 const BIG=[['Lam',46,2,{w:46,name:0}],['Polly',90,64,{w:8,dir:'trai'}]], PIPS=['pip','do/pip-tiec',86,3,18,{z:3}];
 // ---- the stations chosen by the child's own answers: one page for each group of ideas
 const POOL={
  senses:{keys:['sense:','act:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: giác quan',cast:TEAM,props:[...LAN,PIP,['trong','do/trong',42,5,12,{z:3}],['banh','do/banh',56,5,7,{z:3}]],
   do:{k:'pick',cards:[['do/the-tai'],['do/the-mui'],['do/the-luoi']],rowAt:'top',sk:'L2.W.BODY.04',lab:[['That is an ear.','Đó là cái tai.'],['That is a nose.','Đó là cái mũi.'],['That is a tongue.','Đó là cái lưỡi.']],rounds:[
    {ok:0,c:'act:hear',pre:[['sfx','drum'],['cls','trong','u2hop',500]],ask:['Boom, boom, the drum! What do we hear with?','Tùng, tùng, tiếng trống! Mình nghe bằng gì nhỉ?'],pr:['You found the ear: we hear with our ears!','Con tìm ra cái tai: mình nghe bằng tai!']},
    {ok:1,c:'act:smell',pre:[['sfx','sniff']],ask:['Mmm, the cake smells good! What do we smell with?','Ưm, bánh thơm quá! Mình ngửi bằng gì nhỉ?'],pr:['You found the nose: we smell with our nose!','Con tìm ra cái mũi: mình ngửi bằng mũi!']},
    {ok:2,c:'act:taste',pre:[['sfx','crunch'],['hide','banh']],ask:['Pip eats the cake. What does Pip taste with?','Pip ăn bánh. Pip nếm bằng gì nhỉ?'],pr:['You found the tongue: Pip tastes with its tongue!','Con tìm ra cái lưỡi: Pip nếm bằng lưỡi!']}]}})},
  count:{keys:['count:','onemore'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: đếm 9 đèn lồng',cast:[['Polly',50,16,{w:8}]],props:[PIPS,...[0,1,2,3,4,5,6,7,8].map(i=>['c'+(i+1),['do/den-long','do/den-long-hong','do/den-long-vang'][i%3],i<5?14+i*13:20.5+(i-5)*13,i<5?58:36,7,{z:2}])],
   do:{k:'count',ids:[1,2,3,4,5,6,7,8,9].map(i=>'c'+i),sk:'L2.M.NUM.06',c:'count:9',cmd:['How many lanterns for Pip’s party? Tap each one, and count!','Đêm hội của Pip có mấy chiếc đèn lồng? Con chạm vào từng chiếc và đếm nhé!'],pr:['You touched each one, and counted nine lanterns!','Con chạm từng chiếc và đếm được chín chiếc đèn lồng!']}})},
  body:{keys:['shoulder','knee','toe','head','arm','leg'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: vai, đầu gối, ngón chân',cast:BIG,props:[['zs','@lam',128,158,34],['zk','@lam',88,215,32],['zo','@lam',116,246,30]],
   do:{k:'pick',opts:['zs','zk','zo'],ring:1,sk:'L2.W.BODY.02',lab:[['That is his shoulder.','Đó là vai.'],['That is his knee.','Đó là đầu gối.'],['Those are his toes.','Đó là ngón chân.']],rounds:[
    {ok:'zk',c:'knee',ask:['Pip wants to learn our words. Tap Lam’s knee!','Pip muốn học từ của tụi mình. Con chạm vào đầu gối của Lam nhé!'],pr:['You found Lam’s knee!','Con tìm ra đầu gối của Lam rồi!']},
    {ok:'zs',c:'shoulder',ask:['Now tap Lam’s shoulder!','Giờ con chạm vào vai của Lam nhé!'],pr:['You found Lam’s shoulder!','Con tìm ra vai của Lam rồi!']},
    {ok:'zo',c:'toe',ask:['And now Lam’s toes!','Còn bây giờ là ngón chân của Lam!'],pr:['You found Lam’s toes!','Con tìm ra ngón chân của Lam rồi!']}]}})},
  arm:{keys:['elbow','finger'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: khuỷu tay, ngón tay',cast:[['Lam',44,2,{w:48,name:0,pose:'vay-chao'}],['Polly',10,64,{w:8,dir:'phai'}]],props:[['ze','@lam',142,170,30],['zf','@lam',161,128,30]],
   do:{k:'pick',opts:['zf','ze'],ring:1,sk:'L2.W.BODY.02',lab:[['Those are his fingers.','Đó là ngón tay.'],['That is his elbow.','Đó là khuỷu tay.']],rounds:[
    {ok:'ze',c:'elbow',ask:['Lam waves to Pip. Tap Lam’s elbow!','Lam vẫy tay chào Pip. Con chạm vào khuỷu tay của Lam nhé!'],pr:['You found Lam’s elbow!','Con tìm ra khuỷu tay của Lam rồi!']},
    {ok:'zf',c:'finger',ask:['Now tap Lam’s fingers!','Giờ con chạm vào ngón tay của Lam nhé!'],pr:['You found Lam’s fingers!','Con tìm ra ngón tay của Lam rồi!']}]}})},
  weight:{keys:['heavy','light'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: nặng và nhẹ',cast:[['Polly',50,66,{w:8}]],props:[PIPS,['trong','do/trong',30,5,20,{z:3}],['bb','do/bong-bay',58,12,12,{z:3}]],
   do:{k:'pick',opts:['trong','bb'],sk:'L2.M.SORT.04',lab:[['The drum is heavy.','Cái trống thì nặng.'],['The balloon is light.','Quả bóng bay thì nhẹ.']],rounds:[
    {ok:'trong',c:'heavy',ask:['The drum, and the balloon: one is heavy. Tap the heavy one!','Cái trống và quả bóng bay: có một thứ nặng. Con chạm vào thứ nặng nhé!'],pr:['You found the heavy one: the drum!','Con tìm ra thứ nặng: cái trống!']},
    {ok:'bb',c:'light',ask:['Now tap the light one!','Giờ con chạm vào thứ nhẹ nhé!'],pr:['You found the light one: the balloon!','Con tìm ra thứ nhẹ: quả bóng bay!'],then:[['mv','bb',58,40,900]]}]}})},
  temp:{keys:['hot','cold'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: nóng và lạnh',cast:[['Polly',50,66,{w:8}]],props:[PIPS,['bt','do/ban-tiec',40,3,46,{z:2}],['coc','do/coc-nong',28,22,11,{z:3}],['kem','do/kem',52,22,10,{z:3}]],
   do:{k:'pick',opts:['coc','kem'],sk:'L2.W.BODY.05',lab:[['The cocoa is hot.','Cốc ca cao thì nóng.'],['The ice cream is cold.','Cây kem thì lạnh.']],rounds:[
    {ok:'kem',c:'cold',ask:['Hot cocoa, and ice cream: one is cold. Tap the cold one!','Ca cao nóng và kem: có một thứ lạnh. Con chạm vào thứ lạnh nhé!'],pr:['You found the cold one: the ice cream!','Con tìm ra thứ lạnh: cây kem!']},
    {ok:'coc',c:'hot',ask:['Now tap the hot one!','Giờ con chạm vào thứ nóng nhé!'],pr:['You found the hot one: the cocoa!','Con tìm ra thứ nóng: cốc ca cao!']}]}})},
  shape:{keys:['corners','sides','side:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: cạnh và góc (cờ hội)',cast:TEAM,props:[...LAN,PIP],
   do:{k:'pick',cards:[['do/co-tron'],['do/co-vuong'],['do/co-tam-giac']],rowAt:'top',sk:'L2.M.SHAPE.03',lab:[['A circle has no corners.','Hình tròn không có góc.'],['A square has four corners.','Hình vuông có bốn góc.'],['A triangle has three corners.','Hình tam giác có ba góc.']],rounds:[
    {ok:1,c:'corners',ask:['Party flags! Which flag has four corners?','Cờ hội đây! Lá cờ nào có bốn góc?'],pr:['You found the flag with four corners!','Con tìm ra lá cờ có bốn góc rồi!']},
    {ok:0,c:'corners',ask:['And which flag has no corners?','Còn lá cờ nào không có góc?'],pr:['You found the flag with no corners!','Con tìm ra lá cờ không có góc rồi!']}]}})},
  texture:{keys:['rough','smooth'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: sần và trơn',cast:[['Polly',50,66,{w:8}]],props:[PIPS,['qt','do/qua-thong',30,8,13,{z:3}],['bb','do/bong-bay',58,8,13,{z:3}]],
   do:{k:'pick',opts:['qt','bb'],sk:'L2.W.BODY.05',lab:[['The pine cone feels rough.','Quả thông thì sần.'],['The balloon feels smooth.','Quả bóng bay thì trơn.']],rounds:[
    {ok:'qt',c:'rough',ask:['A pine cone, and a balloon: one feels rough. Tap the rough one!','Quả thông và quả bóng bay: có một thứ sần. Con chạm vào thứ sần nhé!'],pr:['You found the rough one: the pine cone!','Con tìm ra thứ sần: quả thông!']},
    {ok:'bb',c:'smooth',ask:['Now tap the smooth one!','Giờ con chạm vào thứ trơn nhé!'],pr:['You found the smooth one: the balloon!','Con tìm ra thứ trơn: quả bóng bay!']}]}})},
  place:{keys:['behind','infront','on','under'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: phía trước, phía sau',cast:[['Na',42,22,{w:15,z:1}],['Polly',64,6,{w:9,z:5,dir:'trai'}]],props:[['pip','do/pip-tiec',50,8,30,{z:3}]],
   do:{k:'pick',opts:['na','polly'],sk:'L2.M.POS.03',lab:[['Na is behind Pip.','Na ở phía sau Pip.'],['Polly is in front of Pip.','Polly ở phía trước Pip.']],rounds:[
    {ok:'na',c:'behind',ask:['Hide and seek! Who is behind Pip?','Chơi trốn tìm nào! Ai ở phía sau Pip?'],pr:['You found who is behind Pip: Na!','Con tìm ra bạn ở phía sau Pip: Na!']},
    {ok:'polly',c:'infront',ask:['And who is in front of Pip?','Còn ai ở phía trước Pip?'],pr:['You found who is in front of Pip: Polly!','Con tìm ra bạn ở phía trước Pip: Polly!']}]}})},
  sound:{keys:['loud','quiet','sound:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: to tiếng và khẽ',cast:[['Polly',50,66,{w:8}]],props:[PIPS,['trong','do/trong',28,5,20,{z:3}],['chim','do/chim',58,10,11,{z:3}]],
   do:{k:'pick',opts:['trong','chim'],sk:'L2.W.BODY.05',lab:[['The drum is loud.','Cái trống kêu to.'],['The little bird is quiet.','Chú chim nhỏ kêu khẽ.']],rounds:[
    {ok:'trong',c:'loud',replay:1,pre:[['par',[['sfx','drum'],['cls','trong','u2hop',500]]],['wait',900],['par',[['sfx','tweet'],['cls','chim','u2hop',500]]],['wait',500]],ask:['Listen! Tap the loud one.','Con nghe nhé! Con chạm vào cái kêu to.'],pr:['You found the loud one: the drum!','Con tìm ra cái kêu to: cái trống!']},
    {ok:'chim',c:'quiet',ask:['Now tap the quiet one!','Giờ con chạm vào cái kêu khẽ nhé!'],pr:['You found the quiet one: the little bird!','Con tìm ra cái kêu khẽ: chú chim nhỏ!']}]}})},
  rhyme:{keys:['rhyme'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: vần với “nose”',cast:[['Polly',50,18,{w:10}]],props:[...LAN,PIPS],
   do:[{k:'pick',cards:[['do/mu'],['do/hoa-hong']],ok:1,sk:'L2.E.PH.05',c:'rhyme',ask:['Which one sounds like *nose*? *Hat*, or *rose*?','Từ nào nghe giống “nose”? “Hat” hay “rose”?'],lab:[['Nose, hat: they do not sound the same.','“Nose”, “hat”: hai từ này nghe không giống nhau.'],null],pr:['Nose, rose: you found the rhyme!','“Nose”, “rose”: con tìm ra vần rồi!']},
    {k:'pick',cards:[['do/ban-chan'],['do/la-roi']],ok:0,sk:'L2.E.PH.05',c:'rhyme',ask:['Which one sounds like *rose*? *Toes*, or *leaf*?','Từ nào nghe giống “rose”? “Toes” hay “leaf”?'],lab:[null,['Rose, leaf: they do not sound the same.','“Rose”, “leaf”: hai từ này nghe không giống nhau.']],pr:['Rose, toes: you found the rhyme!','“Rose”, “toes”: con tìm ra vần rồi!']}]})},
 };
 const ORDER=['senses','count','body','arm','weight','temp','shape','texture','place','sound','rhyme'], group=c=>ORDER.find(g=>POOL[g].keys.some(k=>k.endsWith(':')?String(c).startsWith(k):c===k));
 const HEAD=[
 {t:'doc',n:'Đêm hội ở Sân chơi',bg:'san-choi-toi',go:1,cast:TEAM,props:[...LAN,PIP],
  say:[['C','Night at the Playground: lanterns on!','Sân chơi buổi tối: thắp đèn lồng lên nào!'],['Lam','A party for Pip!','Mở hội mừng Pip!']]},
 {t:'doc',n:'Pip chưa thấy đêm hội bao giờ',cast:TEAM,props:[...LAN,['pip','do/pip-o',74,3,20,{z:3}]],
  say:[['C','Pip has never seen a party before.','Pip chưa thấy đêm hội bao giờ.'],['Ben','Come and play our games, Pip!','Vào chơi với tụi mình đi, Pip!']]},
 {t:'lam',n:'Trạm 1 · lệnh hai bước',cast:[['Polly',50,70,{w:8}]],props:[PIPS,['den','do/den-long',20,30,11,{z:3}],['trong','do/trong',46,5,16,{z:3}],['chuong','do/chuong',66,26,11,{z:3}]],
  do:[{k:'seq',steps:['den','trong'],all:['den','trong','chuong'],sk:'L2.E.LS.04',c:'twostep',cmd:['Game one! Tap the lantern, then tap the drum.','Trò thứ nhất! Con chạm vào đèn lồng, rồi chạm vào cái trống nhé.'],first:['First, the lantern.','Trước tiên là đèn lồng.'],second:['Then, the drum.','Sau đó là cái trống.'],
    thenStep:[[['cls','den','u2glow']],[['sfx','drum'],['cls','trong','u2hop',500]]],pr:['You did both things, in order!','Con làm đủ hai việc, đúng thứ tự!']},
   {k:'seq',steps:['chuong','den'],all:['den','trong','chuong'],sk:'L2.E.LS.04',c:'twostep',cmd:['Now tap the bell, then tap the lantern!','Giờ con chạm vào cái chuông, rồi chạm vào đèn lồng nhé!'],first:['First, the bell.','Trước tiên là cái chuông.'],second:['Then, the lantern.','Sau đó là đèn lồng.'],
    thenStep:[[['sfx','bell'],['cls','chuong','u2shake',600]],[['cls','den','u2hop',500]]],pr:['You did both things again, in order!','Con lại làm đủ hai việc, đúng thứ tự!']}]},
 {t:'lam',n:'Trạm 2 · bên cạnh, ở giữa (xếp chỗ chụp ảnh)',cast:[['Lam',26,3,{w:16}],['Na',54,3,{w:16}],['Ben',90,3,{w:16,dir:'trai'}],['Polly',8,66,{w:8,dir:'phai'}]],props:[['pip','do/pip-tiec',10,30,15,{z:4}],['zb','zone',40,3,12,{ar:1.3}],['zn','zone',74,3,12,{ar:1.3}],['zx','zone',8,3,12,{ar:1.3}]],
  do:[{k:'drag',items:[['pip','zb']],zones:['zn','zx'],at:{pip:[40,3]},think:1,sk:'L2.M.POS.03',c:'between',cmd:['Game two! Put Pip between Lam and Na.','Trò thứ hai! Con đặt Pip vào giữa Lam và Na nhé.'],bad:['That is not between Lam and Na.','Đó chưa phải ở giữa Lam và Na.'],pr:['You put Pip between Lam and Na!','Con đặt Pip vào giữa Lam và Na rồi!']},
   {k:'drag',items:[['polly','zn']],zones:['zx'],at:{polly:[74,10]},think:1,sk:'L2.M.POS.03',c:'nextto',cmd:['Now put Polly next to Ben!','Giờ con đặt Polly ở bên cạnh Ben nhé!'],bad:['That is not next to Ben.','Đó chưa phải bên cạnh Ben.'],pr:['You put Polly next to Ben!','Con đặt Polly ở bên cạnh Ben rồi!']}]},
 {t:'lam',n:'Trạm 3 · âm đầu (bắt đầu giống “Pip”)',cast:[['Polly',50,18,{w:10}]],props:[...LAN,PIPS],
  do:[{k:'pick',cards:[['do/chao'],['do/tat']],ok:0,sk:'L2.E.PH.06',c:'firstsound',ask:['Game three! Which one starts like *Pip*: *pan*, or *sock*?','Trò thứ ba! Từ nào bắt đầu giống “Pip”: “pan” hay “sock”?'],lab:[null,['Pip, sock: they do not start the same.','“Pip”, “sock”: hai từ này bắt đầu khác nhau.']],pr:['Pip, pan: they start the same!','“Pip”, “pan”: hai từ bắt đầu giống nhau!']},
   {k:'pick',cards:[['do/mu'],['do/heo']],ok:1,sk:'L2.E.PH.06',c:'firstsound',ask:['Which one starts like *pan*? *Hat*, or *pig*?','Từ nào bắt đầu giống “pan”? “Hat” hay “pig”?'],lab:[['Pan, hat: they do not start the same.','“Pan”, “hat”: hai từ này bắt đầu khác nhau.'],null],pr:['Pan, pig: they start the same!','“Pan”, “pig”: hai từ bắt đầu giống nhau!']}]},
 {t:'lam',n:'Trạm 4 · chia đều 8 cái bánh',cast:[['Polly',92,26,{w:10,dir:'trai'}]],props:[['pip','do/pip-tiec',8,16,16,{z:1}],['pa','do/dia',13,5,22,{z:2}],['pb','do/dia',87,5,22,{z:2}],...[0,1,2,3,4,5,6,7].map(i=>['k'+(i+1),'do/banh',[34.7,44.9,55.1,65.3][i%4],i<4?5:20,5.8,{z:4}])],
  do:{k:'share',items:[1,2,3,4,5,6,7,8].map(i=>'k'+i),plates:['pa','pb'],names:[['Pip','Pip'],['Polly','Polly']],numUp:22,lift:4.4,spread:5.6,sk:'L2.M.GRP.01',cmd:['Game four! Share the cakes fairly, for Pip and Polly.','Trò thứ tư! Con chia đều bánh cho Pip và Polly nhé.'],
   pr:['You shared them fairly: four for Pip, and four for Polly!','Con chia đều rồi: Pip bốn cái, Polly bốn cái!']}},
 {t:'xem',n:'Cả đội nhảy mừng',cast:[['Lam',10,3,{w:16}],['Na',28,3,{w:16}],['Ben',90,3,{w:16,dir:'trai'}],['Polly',50,66,{w:8}]],props:[...LAN,['trong','do/trong',48,5,14,{z:3}],['pip','do/pip-tiec',68,3,20,{z:3}]],
  anim:[['say','C','Everybody dance!','Cả nhà cùng nhảy nào!'],['par',[['seq',[['sfx','drum'],['wait',450],['sfx','drum'],['wait',450],['sfx','drum'],['wait',450],['sfx','drum']]],['pose','lam','nhay',1800],['pose','na','nhay',1800],['pose','ben','nhay',1800],['seq',[['cls','pip','u2hop',900],['wait',900],['sfx','thump'],['cls','pip','u2hop',900]]],['cls','polly','u2spin',900]]],['say','P','Dance! Dance!','Nhảy! Nhảy!']]},
 ];
 const TAIL=[
 {t:'lam',n:'Đến lượt bé: giậm chân, lắc vai',cast:TEAM,props:[...LAN,PIP],
  do:{k:'body',ms:5000,cmd:['Now you! Stomp your feet, and shake your shoulders!','Đến con! Con giậm chân rồi lắc vai nhé!'],anim:[['par',[['seq',[['sfx','drum'],['wait',500],['sfx','drum'],['wait',500],['sfx','drum'],['wait',500],['sfx','drum']]],['pose','lam','nhay',2000],['pose','na','nhay',2000],['pose','ben','nhay',2000],['cls','pip','u2hop',900]]],['tag',null,50,66,'shoulders',1800,'vai']],
   end:[['C','You danced with Pip!','Con nhảy cùng Pip rồi!']]}},
 {t:'lam',n:'Nói: I feel proud.',cast:[['Lam',24,3,{w:22,f:'proud',pose:'deo-huy-chuong'}],['Na',72,3,{w:16}],['Ben',90,3,{w:16,dir:'trai'}],['Polly',42,72,{w:8}]],props:[...LAN],
  say:[['Lam','I feel proud.','Mình thấy tự hào.']],
  do:{k:'mic',who:'Lam',model:['I feel proud.','Mình thấy tự hào.'],kws:['proud','feel'],x:56,b:62,sk:'L2.E.LS.03'}},
 {t:'lam',n:'Ảnh đêm hội vào sổ, bé tìm tên mình',cast:[['Ben',20,3,{w:19,pose:'cam-do'}],['Na',40,3,{w:16}],['Lam',92,3,{w:16,dir:'trai'}],['Polly',56,62,{w:8}]],props:[...LAN,['so','do/so-manh-moi',20,15,10,{z:4}],['pip','do/pip-tiec',72,3,20,{z:3}]],
  say:[['C','Ben puts a photo of Pip in the Clue Book.','Ben dán ảnh của Pip vào Sổ Manh Mối.']],do:{k:'name'}},
 {t:'xem',n:'Pháo hoa, Pip ngủ trong hố cát',bg:'san-choi-toi',cast:[['Lam',8,3,{w:16}],['Na',23,3,{w:16}],['Ben',92,3,{w:16,dir:'trai'}],['Polly',56,62,{w:8}]],props:[...LAN,['f1','do/phao-hoa',28,60,16,{hide:1,z:1}],['f2','do/phao-hoa',62,68,20,{hide:1,z:1}],['f3','do/phao-hoa',84,58,14,{hide:1,z:1}],['pip','do/pip-tiec',60,3,20,{z:3}]],
  anim:[['par',[['sfx','firework'],['show','f1']]],['wait',500],['par',[['sfx','firework'],['show','f2']]],['wait',500],['par',[['sfx','firework'],['show','f3']]],['wait',700],['say','C','Pip yawns, and curls up to sleep.','Pip ngáp rồi cuộn mình ngủ.'],
   ['par',[['hide','f1'],['hide','f2'],['hide','f3'],['art','pip','do/pip-tiec-ngu']]],['sfx','snore'],['wait',900],['sfx','snore']]},
 {t:'doc',n:'Chúc Pip ngủ ngon',cast:[['Lam',8,3,{w:16}],['Na',23,3,{w:16}],['Ben',92,3,{w:16,dir:'trai'}],['Polly',56,62,{w:8}]],props:[...LAN,['pip','do/pip-tiec-ngu',60,3,20,{z:3}]],
  say:[['Na','Good night, Pip.','Chúc Pip ngủ ngon.'],['C','What will Pip eat for breakfast?','Sáng mai Pip sẽ ăn gì nhỉ?']]},
 ];
U2.L[10]={key:'dem-hoi',en:'Party Night',vi:'Đêm hội ở Sân chơi',bg0:'san-choi-toi',
 clue:['do/anh-hoi','The last card: a photo with Pip!','Tấm thẻ cuối cùng: ảnh chụp cùng Pip!'],
 bye:[['C','See you tomorrow, Pip!','Hẹn gặp lại ngày mai nhé, Pip!']],
 pool:ORDER,
 /** the two more stations: what this child got wrong most often (all=true: every station, for the lists of lines) */
 build(L,all){ if(U2.q&&U2.q.get('tram')==='all') all=true; const miss={}; try{ for(const a of (u2S().att||[]).slice(-500)) if(!a.ok){ const g=group(a.c); if(g) miss[g]=(miss[g]||0)+1 } }catch(e){}
  const by=ORDER.slice().sort((a,b)=>(miss[b]||0)-(miss[a]||0)||ORDER.indexOf(a)-ORDER.indexOf(b)), pick=all?ORDER:by.slice(0,2);
  L.chosen=pick; L.miss=miss; L.pages=[...HEAD,...pick.map((g,i)=>{ const P=POOL[g].page(); P.n=(all?'':'Trạm '+(5+i)+' · ')+P.n; P.station=g; return P }),...TAIL] },
 pages:[] }; U2.L[10].build(U2.L[10]); })();
