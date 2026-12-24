/* MÀN 10 · Đêm hội ở Sân chơi (Party Night) — màn ôn: 6 trạm, 4 trạm luôn có (lệnh hai bước · bên cạnh/ở giữa · âm đầu · chia đều),
   2 trạm chọn theo dữ liệu của bé (những điều bé chọn sai nhiều nhất trong Màn 0–9; chưa có dữ liệu: giác quan + đếm). Cuối: nhảy, "I feel proud." */
/* 24/12 · bố cục: nền đêm hội (san-choi-toi) có sẵn dây đèn lồng treo ngang trời, phía trên hàng rào, phía dưới hàng thẻ chọn; không ai, không thứ gì đứng đè lên đèn.
   Trang có đồ vật to để chạm (đèn lồng, trống, bàn tiệc, Lam thật to) dùng nền đêm trơn (san-choi-toi-tron): chỉ trời sao và cỏ. */
(()=>{ const N='san-choi-toi', T='san-choi-toi-tron', KIDS=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}]], PG=['Polly',46,4,{w:8}], TEAM=[...KIDS,PG], PIP=['pip','do/pip-tiec',70,4,20,{z:3}];
 const LAN=[], BIG=[['Lam',46,3,{w:44}],['Polly',92,4,{w:8,dir:'trai'}]], PIPS=['pip','do/pip-tiec',86,4,18,{z:3}];
 // ---- the stations chosen by the child's own answers: one page for each group of ideas
 const POOL={
  senses:{keys:['sense:','act:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: giác quan',bg:N,cast:KIDS,props:[PIP,['trong','do/trong',38,5,12,{z:3}],['banh','do/banh',51,5,6,{z:3}]],
   do:{k:'pick',cards:[['do/the-tai'],['do/the-mui'],['do/the-luoi']],rowAt:'top',sk:'L2.W.BODY.04',lab:[['That is an ear.','Đó là cái tai.'],['That is a nose.','Đó là cái mũi.'],['That is a tongue.','Đó là cái lưỡi.']],rounds:[
    {ok:0,c:'act:hear',pre:[['sfx','drum'],['cls','trong','u2hop',500]],ask:['Boom, boom, the drum! What do we hear with?','Tùng, tùng, tiếng trống! Mình nghe bằng gì nhỉ?'],pr:['You found the ear: we hear with our ears!','Con tìm ra cái tai: mình nghe bằng tai!']},
    {ok:1,c:'act:smell',pre:[['sfx','sniff']],ask:['Mmm, the cake smells good! What do we smell with?','Ưm, bánh thơm quá! Mình ngửi bằng gì nhỉ?'],pr:['You found the nose: we smell with our nose!','Con tìm ra cái mũi: mình ngửi bằng mũi!']},
    {ok:2,c:'act:taste',pre:[['sfx','crunch'],['hide','banh']],ask:['Pip eats the cake. What does Pip taste with?','Pip ăn bánh. Pip nếm bằng gì nhỉ?'],pr:['You found the tongue: Pip tastes with its tongue!','Con tìm ra cái lưỡi: Pip nếm bằng lưỡi!']}]}})},
  count:{keys:['count:','onemore'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: đếm 9 đèn lồng',bg:T,cast:[['Polly',10,4,{w:8,dir:'phai'}]],props:[PIPS,['d1','do/day-treo',50,71,104,{on:'*'}],['d2','do/day-treo',50,49,104,{on:'*'}],...[0,1,2,3,4,5,6,7,8].map(i=>['c'+(i+1),['do/den-long','do/den-long-hong','do/den-long-vang'][i%3],i<5?14+i*13:20.5+(i-5)*13,i<5?56.4:34.4,7,{z:2}])],
   do:{k:'count',ids:[1,2,3,4,5,6,7,8,9].map(i=>'c'+i),sk:'L2.M.NUM.06',c:'count:9',cmd:['How many lanterns for Pip’s party? Tap each one, and count!','Đêm hội của Pip có mấy chiếc đèn lồng? Con chạm vào từng chiếc và đếm nhé!'],pr:['You touched each one, and counted nine lanterns!','Con chạm từng chiếc và đếm được chín chiếc đèn lồng!']}})},
  body:{keys:['shoulder','knee','toe','head','arm','leg'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: vai, đầu gối, ngón chân',bg:T,cast:BIG,props:[['zm','@lam',100,140,190],['zs','@lam',128,158,34],['zk','@lam',88,215,32],['zo','@lam',116,246,30]],
   do:{k:'pick',opts:['zs','zk','zo','zm'],sk:'L2.W.BODY.02',lab:[['That is his shoulder.','Đó là vai.'],['That is his knee.','Đó là đầu gối.'],['Those are his toes.','Đó là ngón chân.'],null],rounds:[
    {ok:'zk',c:'knee',ask:['Pip wants to learn our words. Tap Lam’s knee!','Pip muốn học từ của tụi mình. Con chạm vào đầu gối của Lam nhé!'],pr:['You found Lam’s knee!','Con tìm ra đầu gối của Lam rồi!']},
    {ok:'zs',c:'shoulder',ask:['Now tap Lam’s shoulder!','Giờ con chạm vào vai của Lam nhé!'],pr:['You found Lam’s shoulder!','Con tìm ra vai của Lam rồi!']},
    {ok:'zo',c:'toe',ask:['And now Lam’s toes!','Còn bây giờ là ngón chân của Lam!'],pr:['You found Lam’s toes!','Con tìm ra ngón chân của Lam rồi!']}]}})},
  arm:{keys:['elbow','finger'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: khuỷu tay, ngón tay',bg:T,cast:[['Lam',46,3,{w:44,pose:'vay-chao'}],['Polly',8,4,{w:8,dir:'phai'}]],props:[['zm','@lam',100,140,180],['ze','@lam',142,170,30],['zf','@lam',161,128,30]],
   do:{k:'pick',opts:['zf','ze','zm'],sk:'L2.W.BODY.02',lab:[['Those are his fingers.','Đó là ngón tay.'],['That is his elbow.','Đó là khuỷu tay.'],null],rounds:[
    {ok:'ze',c:'elbow',ask:['Lam waves to Pip. Tap Lam’s elbow!','Lam vẫy tay chào Pip. Con chạm vào khuỷu tay của Lam nhé!'],pr:['You found Lam’s elbow!','Con tìm ra khuỷu tay của Lam rồi!']},
    {ok:'zf',c:'finger',ask:['Now tap Lam’s fingers!','Giờ con chạm vào ngón tay của Lam nhé!'],pr:['You found Lam’s fingers!','Con tìm ra ngón tay của Lam rồi!']}]}})},
  weight:{keys:['heavy','light'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: nặng và nhẹ',bg:T,cast:[],props:[PIPS,['trong','do/trong',30,5,20,{z:3}],['bb','do/bong-bay',60,5,12,{z:3}]],
   do:{k:'pick',opts:['trong','bb'],sk:'L2.M.SORT.04',lab:[['The drum is heavy.','Cái trống thì nặng.'],['The balloon is light.','Quả bóng bay thì nhẹ.']],rounds:[
    {ok:'trong',c:'heavy',ask:['The drum, and the balloon: one is heavy. Tap the heavy one!','Cái trống và quả bóng bay: có một thứ nặng. Con chạm vào thứ nặng nhé!'],pr:['You found the heavy one: the drum!','Con tìm ra thứ nặng: cái trống!']},
    {ok:'bb',c:'light',ask:['Now tap the light one!','Giờ con chạm vào thứ nhẹ nhé!'],pr:['You found the light one: the balloon!','Con tìm ra thứ nhẹ: quả bóng bay!'],then:[['mv','bb',60,46,900]]}]}})},
  temp:{keys:['hot','cold'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: nóng và lạnh',bg:T,cast:[],props:[PIPS,['bt','do/ban-tiec',40,4,46,{z:2}],['coc','do/coc-nong',28,28.8,11,{z:3,on:'bt'}],['kem','do/kem',52,28.8,10,{z:3,on:'bt'}]],
   do:{k:'pick',opts:['coc','kem'],sk:'L2.W.BODY.05',lab:[['The cocoa is hot.','Cốc ca cao thì nóng.'],['The ice cream is cold.','Cây kem thì lạnh.']],rounds:[
    {ok:'kem',c:'cold',ask:['Hot cocoa, and ice cream: one is cold. Tap the cold one!','Ca cao nóng và kem: có một thứ lạnh. Con chạm vào thứ lạnh nhé!'],pr:['You found the cold one: the ice cream!','Con tìm ra thứ lạnh: cây kem!']},
    {ok:'coc',c:'hot',ask:['Now tap the hot one!','Giờ con chạm vào thứ nóng nhé!'],pr:['You found the hot one: the cocoa!','Con tìm ra thứ nóng: cốc ca cao!']}]}})},
  shape:{keys:['corners','sides','side:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: cạnh và góc (cờ hội)',bg:N,cast:TEAM,props:[PIP],
   do:{k:'pick',cards:[['do/co-tron'],['do/co-vuong'],['do/co-tam-giac']],rowAt:'top',sk:'L2.M.SHAPE.03',lab:[['A circle has no corners.','Hình tròn không có góc.'],['A square has four corners.','Hình vuông có bốn góc.'],['A triangle has three corners.','Hình tam giác có ba góc.']],rounds:[
    {ok:1,c:'corners',ask:['Party flags! Which flag has four corners?','Cờ hội đây! Lá cờ nào có bốn góc?'],pr:['You found the flag with four corners!','Con tìm ra lá cờ có bốn góc rồi!']},
    {ok:0,c:'corners',ask:['And which flag has no corners?','Còn lá cờ nào không có góc?'],pr:['You found the flag with no corners!','Con tìm ra lá cờ không có góc rồi!']}]}})},
  texture:{keys:['rough','smooth'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: sần và trơn',bg:T,cast:[],props:[PIPS,['qt','do/qua-thong',30,5,13,{z:3}],['bb','do/bong-bay',58,5,13,{z:3}]],
   do:{k:'pick',opts:['qt','bb'],sk:'L2.W.BODY.05',lab:[['The pine cone feels rough.','Quả thông thì sần.'],['The balloon feels smooth.','Quả bóng bay thì trơn.']],rounds:[
    {ok:'qt',c:'rough',ask:['A pine cone, and a balloon: one feels rough. Tap the rough one!','Quả thông và quả bóng bay: có một thứ sần. Con chạm vào thứ sần nhé!'],pr:['You found the rough one: the pine cone!','Con tìm ra thứ sần: quả thông!']},
    {ok:'bb',c:'smooth',ask:['Now tap the smooth one!','Giờ con chạm vào thứ trơn nhé!'],pr:['You found the smooth one: the balloon!','Con tìm ra thứ trơn: quả bóng bay!']}]}})},
  place:{keys:['behind','infront','on','under'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: phía trước, phía sau',bg:T,de:'bài học: phía trước, phía sau Pip',cast:[['Na',40,22,{w:15,z:1}],['Polly',62,5,{w:9,z:5,dir:'trai'}]],props:[['pip','do/pip-tiec',50,8,30,{z:3}]],
   do:{k:'pick',opts:['na','polly'],sk:'L2.M.POS.03',lab:[['Na is behind Pip.','Na ở phía sau Pip.'],['Polly is in front of Pip.','Polly ở phía trước Pip.']],rounds:[
    {ok:'na',c:'behind',ask:['Hide and seek! Who is behind Pip?','Chơi trốn tìm nào! Ai ở phía sau Pip?'],pr:['You found who is behind Pip: Na!','Con tìm ra bạn ở phía sau Pip: Na!']},
    {ok:'polly',c:'infront',ask:['And who is in front of Pip?','Còn ai ở phía trước Pip?'],pr:['You found who is in front of Pip: Polly!','Con tìm ra bạn ở phía trước Pip: Polly!']}]}})},
  sound:{keys:['loud','quiet','sound:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: to tiếng và khẽ',bg:T,cast:[],props:[PIPS,['trong','do/trong',28,5,20,{z:3}],['chim','do/chim',60,5,11,{z:3}]],
   do:{k:'pick',opts:['trong','chim'],sk:'L2.W.BODY.05',lab:[['The drum is loud.','Cái trống kêu to.'],['The little bird is quiet.','Chú chim nhỏ kêu khẽ.']],rounds:[
    {ok:'trong',c:'loud',replay:1,pre:[['par',[['sfx','drum'],['cls','trong','u2hop',500]]],['wait',900],['par',[['sfx','tweet'],['cls','chim','u2hop',500]]],['wait',500]],ask:['Listen! Tap the loud one.','Con nghe nhé! Con chạm vào cái kêu to.'],pr:['You found the loud one: the drum!','Con tìm ra cái kêu to: cái trống!']},
    {ok:'chim',c:'quiet',ask:['Now tap the quiet one!','Giờ con chạm vào cái kêu khẽ nhé!'],pr:['You found the quiet one: the little bird!','Con tìm ra cái kêu khẽ: chú chim nhỏ!']}]}})},
  rhyme:{keys:['rhyme'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: vần với “nose”',bg:N,cast:[['Polly',10,4,{w:8,dir:'phai'}]],props:[PIPS],
   do:[{k:'pick',cards:[['do/mu'],['do/hoa-hong']],rowAt:'top',ok:1,sk:'L2.E.PH.05',c:'rhyme',ask:['Which one sounds like *nose*? *Hat*, or *rose*?','Từ nào nghe giống “nose”? “Hat” hay “rose”?'],lab:[['Nose, hat: they do not sound the same.','“Nose”, “hat”: hai từ này nghe không giống nhau.'],null],pr:['Nose, rose: you found the rhyme!','“Nose”, “rose”: con tìm ra vần rồi!']},
    {k:'pick',cards:[['do/ban-chan'],['do/la-roi']],rowAt:'top',ok:0,sk:'L2.E.PH.05',c:'rhyme',ask:['Which one sounds like *rose*? *Toes*, or *leaf*?','Từ nào nghe giống “rose”? “Toes” hay “leaf”?'],lab:[null,['Rose, leaf: they do not sound the same.','“Rose”, “leaf”: hai từ này nghe không giống nhau.']],pr:['Rose, toes: you found the rhyme!','“Rose”, “toes”: con tìm ra vần rồi!']}]})},
 };
 const ORDER=['senses','count','body','arm','weight','temp','shape','texture','place','sound','rhyme'], group=c=>ORDER.find(g=>POOL[g].keys.some(k=>k.endsWith(':')?String(c).startsWith(k):c===k));
 const HEAD=[
 {t:'doc',n:'Đêm hội ở Sân chơi',bg:N,go:1,cast:TEAM,props:[PIP],
  say:[['C','Night at the Playground: lanterns on!','Sân chơi buổi tối: thắp đèn lồng lên nào!'],['Lam','A party for Pip!','Mở hội mừng Pip!']]},
 {t:'doc',n:'Pip chưa thấy đêm hội bao giờ',bg:N,cast:TEAM,props:[['pip','do/pip-o',70,4,20,{z:3}]],
  say:[['C','Pip has never seen a party before.','Pip chưa thấy đêm hội bao giờ.'],['Ben','Come and play our games, Pip!','Vào chơi với tụi mình đi, Pip!']]},
 {t:'lam',n:'Trạm 1 · lệnh hai bước',bg:T,cast:[],props:[PIPS,['den','do/den-long',20,5,10,{z:3}],['trong','do/trong',43,5,16,{z:3}],['chuong','do/chuong',66,5,11,{z:3}]],
  do:[{k:'seq',steps:['den','trong'],all:['den','trong','chuong'],sk:'L2.E.LS.04',c:'twostep',cmd:['Game one! Tap the lantern, then tap the drum.','Trò thứ nhất! Con chạm vào đèn lồng, rồi chạm vào cái trống nhé.'],first:['First, the lantern.','Trước tiên là đèn lồng.'],second:['Then, the drum.','Sau đó là cái trống.'],
    thenStep:[[['cls','den','u2glow']],[['sfx','drum'],['cls','trong','u2hop',500]]],pr:['You did both things, in order!','Con làm đủ hai việc, đúng thứ tự!']},
   {k:'seq',steps:['chuong','den'],all:['den','trong','chuong'],sk:'L2.E.LS.04',c:'twostep',cmd:['Now tap the bell, then tap the lantern!','Giờ con chạm vào cái chuông, rồi chạm vào đèn lồng nhé!'],first:['First, the bell.','Trước tiên là cái chuông.'],second:['Then, the lantern.','Sau đó là đèn lồng.'],
    thenStep:[[['sfx','bell'],['cls','chuong','u2shake',600]],[['cls','den','u2hop',500]]],pr:['You did both things again, in order!','Con lại làm đủ hai việc, đúng thứ tự!']}]},
 {t:'lam',n:'Trạm 2 · bên cạnh, ở giữa (xếp chỗ chụp ảnh)',bg:N,cast:[['Lam',24,4,{w:15}],['Na',50,4,{w:15}],['Ben',90,4,{w:15,dir:'trai'}],['Polly',64,4,{w:8,dir:'phai'}]],props:[['pip','do/pip-tiec',8,4,14,{z:4}],['zb','zone',37,4,12,{ar:.9}],['zn','zone',77,4,11,{ar:.9}],['zx','zone',8,4,12,{ar:.9}]],
  do:[{k:'drag',items:[['pip','zb']],zones:['zn','zx'],at:{pip:[37,4]},think:1,sk:'L2.M.POS.03',c:'between',cmd:['Game two! Put Pip between Lam and Na.','Trò thứ hai! Con đặt Pip vào giữa Lam và Na nhé.'],bad:['That is not between Lam and Na.','Đó chưa phải ở giữa Lam và Na.'],pr:['You put Pip between Lam and Na!','Con đặt Pip vào giữa Lam và Na rồi!']},
   {k:'drag',items:[['polly','zn']],zones:['zx'],at:{polly:[77,4]},think:1,sk:'L2.M.POS.03',c:'nextto',cmd:['Now put Polly next to Ben!','Giờ con đặt Polly ở bên cạnh Ben nhé!'],bad:['That is not next to Ben.','Đó chưa phải bên cạnh Ben.'],pr:['You put Polly next to Ben!','Con đặt Polly ở bên cạnh Ben rồi!']}]},
 {t:'lam',n:'Trạm 3 · âm đầu (bắt đầu giống “Pip”)',bg:N,cast:[['Polly',10,4,{w:8,dir:'phai'}]],props:[PIPS],
  do:[{k:'pick',cards:[['do/chao'],['do/tat']],rowAt:'top',ok:0,sk:'L2.E.PH.06',c:'firstsound',ask:['Game three! Which one starts like *Pip*: *pan*, or *sock*?','Trò thứ ba! Từ nào bắt đầu giống “Pip”: “pan” hay “sock”?'],lab:[null,['Pip, sock: they do not start the same.','“Pip”, “sock”: hai từ này bắt đầu khác nhau.']],pr:['Pip, pan: they start the same!','“Pip”, “pan”: hai từ bắt đầu giống nhau!']},
   {k:'pick',cards:[['do/mu'],['do/heo']],rowAt:'top',ok:1,sk:'L2.E.PH.06',c:'firstsound',ask:['Which one starts like *pan*? *Hat*, or *pig*?','Từ nào bắt đầu giống “pan”? “Hat” hay “pig”?'],lab:[['Pan, hat: they do not start the same.','“Pan”, “hat”: hai từ này bắt đầu khác nhau.'],null],pr:['Pan, pig: they start the same!','“Pan”, “pig”: hai từ bắt đầu giống nhau!']}]},
 {t:'lam',n:'Trạm 4 · chia đều 8 cái bánh',bg:T,cast:[['Polly',89,23,{w:9,dir:'trai'}]],props:[['pip','do/pip-tiec',11,23,14,{z:1}],['pa','do/dia',11,3,19,{z:2}],['pb','do/dia',89,3,19,{z:2}],...[0,1,2,3,4,5,6,7].map(i=>['k'+(i+1),'do/banh',[34.7,44.9,55.1,65.3][i%4],i<4?4:19,5.8,{z:4,on:'*'}])],
  do:{k:'share',items:[1,2,3,4,5,6,7,8].map(i=>'k'+i),plates:['pa','pb'],names:[['Pip','Pip'],['Polly','Polly']],numUp:44,lift:4.4,spread:5.6,sk:'L2.M.GRP.01',cmd:['Game four! Share the cakes fairly, for Pip and Polly.','Trò thứ tư! Con chia đều bánh cho Pip và Polly nhé.'],
   pr:['You shared them fairly: four for Pip, and four for Polly!','Con chia đều rồi: Pip bốn cái, Polly bốn cái!']}},
 {t:'xem',n:'Cả đội nhảy mừng',bg:N,cast:[...KIDS,['Polly',53,4,{w:8}]],props:[['trong','do/trong',39,5,13,{z:3}],['pip','do/pip-tiec',70,4,20,{z:3}]],
  anim:[['say','C','Everybody dance!','Cả nhà cùng nhảy nào!'],['par',[['seq',[['sfx','drum'],['wait',450],['sfx','drum'],['wait',450],['sfx','drum'],['wait',450],['sfx','drum']]],['pose','lam','nhay',1800],['pose','na','nhay',1800],['pose','ben','nhay',1800],['seq',[['cls','pip','u2hop',900],['wait',900],['sfx','thump'],['cls','pip','u2hop',900]]],['cls','polly','u2spin',900]]],['say','P','Dance! Dance!','Nhảy! Nhảy!']]},
 ];
 const TAIL=[
 {t:'lam',n:'Đến lượt bé: giậm chân, lắc vai',bg:N,cast:TEAM,props:[PIP],
  do:{k:'body',ms:5000,cmd:['Now you! Stomp your feet, and shake your shoulders!','Đến con! Con giậm chân rồi lắc vai nhé!'],anim:[['par',[['seq',[['sfx','drum'],['wait',500],['sfx','drum'],['wait',500],['sfx','drum'],['wait',500],['sfx','drum']]],['pose','lam','nhay',2000],['pose','na','nhay',2000],['pose','ben','nhay',2000],['cls','pip','u2hop',900]]],['tag',null,50,54,'shoulders',1800,'vai']],
   end:[['C','You danced with Pip!','Con nhảy cùng Pip rồi!']]}},
 {t:'lam',n:'Nói: I feel proud.',bg:N,cast:[['Lam',14,4,{w:18,f:'proud',pose:'deo-huy-chuong'}],['Na',78,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}],['Polly',30,4,{w:8,dir:'phai'}]],props:[],
  say:[['Lam','I feel proud.','Mình thấy tự hào.']],
  do:{k:'mic',who:'Lam',model:['I feel proud.','Mình thấy tự hào.'],kws:['proud','feel'],x:50,b:78,sk:'L2.E.LS.03'}},
 {t:'lam',n:'Ảnh đêm hội vào sổ, bé tìm tên mình',bg:N,cast:[['Ben',8,4,{w:15,pose:'cam-do'}],['Na',22,4,{w:15}],['Lam',92,4,{w:15,dir:'trai'}],['Polly',40,4,{w:8}]],props:[['so','do/so-manh-moi',8,14,7.5,{z:4,on:'ben'}],['pip','do/pip-tiec',66,4,20,{z:3}]],
  say:[['C','Ben puts a photo of Pip in the Clue Book.','Ben dán ảnh của Pip vào Sổ Manh Mối.']],do:{k:'name'}},
 {t:'xem',n:'Pháo hoa, Pip ngủ trong hố cát',bg:N,cast:TEAM,props:[['f1','do/phao-hoa',30,75,13,{hide:1,z:1}],['f2','do/phao-hoa',54,73,17,{hide:1,z:1}],['f3','do/phao-hoa',76,76,12,{hide:1,z:1}],['pip','do/pip-tiec',70,4,20,{z:3}]],
  anim:[['par',[['sfx','firework'],['show','f1']]],['wait',500],['par',[['sfx','firework'],['show','f2']]],['wait',500],['par',[['sfx','firework'],['show','f3']]],['wait',700],['say','C','Pip yawns, and curls up to sleep.','Pip ngáp rồi cuộn mình ngủ.'],
   ['par',[['hide','f1'],['hide','f2'],['hide','f3'],['art','pip','do/pip-tiec-ngu']]],['sfx','snore'],['wait',900],['sfx','snore']]},
 {t:'doc',n:'Chúc Pip ngủ ngon',bg:N,cast:TEAM,props:[['pip','do/pip-tiec-ngu',70,4,20,{z:3}]],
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
