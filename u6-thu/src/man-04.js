/* MÀN 4 · Đường hầm (The Tunnel)
   ⭐ phần còn thiếu: có 3, 4, 5 toa, thấy mấy toa, mấy toa đang trốn trong hầm · ➕ đếm miệng 11–20
   🔁 train, tô số 6–10 (7, 9) · tách 5 thành hai phần (Unit 5) · đếm lùi từ 10 (Unit 4) · bớt một (Unit 3) · sợ, làm gì khi sợ (Unit 1) */
(()=>{ const {A,KIDS,pip,SK,sign}=U6.H, IN='toa-trong', DK='toa-toi', HT='ham-trong', R='duong-ray', LX=[14,32,50,68,86];
 const wg=(id,c,x,o)=>A(id,'toa-nho-'+c,x,10.5,{w:10.6,on:'nen',...(o||{})}), HAM=A('ham','ham',81.6,7.6,{w:46,z:5,on:'*'});
 const lamp=(i,o,hi,lo)=>A('l'+(i+1),'den-ham',LX[i%5],i<5?(hi||66):(lo||42),{w:9,...(o||{hide:1})});
 /* wagons in a row from x0, 13 apart; into(n,vis,x0): the row rolls on until only the first `vis` are still seen, the rest are under the hill */
 const row=(n,x0)=>[...Array(n).keys()].map(i=>['mv','w'+(i+1),x0+i*13,10.5,1]);
 const into=(n,vis,x0)=>{ const sh=51.5-(x0+(vis-1)*13); return [['par',[...[...Array(n).keys()].map(i=>['mv','w'+(i+1),x0+i*13+sh,10.5,1300,{ease:'ease-in-out'}]),['sfx','chug']]]] };
 const back=(n,x0)=>[['par',[...[...Array(n).keys()].map(i=>['mv','w'+(i+1),x0+i*13,10.5,900]),['sfx','toot']]]];
U6.L[4]={key:'duong-ham',en:'The Tunnel',vi:'Đường hầm',bg0:'toa-trong',
 clue:['ve:do/ham','A ticket for the Ticket Book: the tunnel!','Một tấm vé cho Sổ Vé: đường hầm!'],
 bye:[['C','Next, the track ends at a river.','Tiếp theo, đường ray dừng lại bên một con sông.']],
 pages:[
 {t:'doc',n:'Trên tàu',bg:IN,cast:[...KIDS],props:[pip(52,'pip-vui')],pre:[['sfx','chug']],
  say:[['C','Clickety-clack: the train runs past fields and hills.','Xình xịch, xình xịch: đoàn tàu chạy qua những cánh đồng và ngọn đồi.'],['Lam','We go so fast: the trees fly by!','Mình đi nhanh quá: hàng cây lướt vèo qua!']]},
 {t:'lam',n:'Ôn Màn 3: tô số 7 và số 9 trên ghế',bg:'ve-to',cast:[],props:[],
  do:[{k:'write',ch:'7',at:[48,50],size:62,sk:SK.n16,c:'write:7',cmd:['The number on Na’s seat rubbed off. Start at the green dot, and write *seven*!','Số trên ghế của Na bị mờ mất rồi. Con bắt đầu từ chấm xanh và viết số *bảy* nhé!'],pr:['You wrote the number seven!','Con viết được số bảy rồi!']},
   {k:'write',ch:'9',at:[72,50],size:62,sk:SK.n16,c:'write:9',cmd:['Pip’s seat is number *nine*. Write nine!','Ghế của Pip là số *chín*. Con viết số chín nhé!'],pr:['You wrote the number nine!','Con viết được số chín rồi!']}]},
 {t:'doc',n:'Tàu chui vào hầm, tối om',bg:DK,cast:[...KIDS],props:[pip(52,'pip-so')],pre:[['sfx','whoosh']],
  say:[['C','Suddenly, everything goes dark: a tunnel!','Bỗng nhiên, mọi thứ tối om: tàu vào đường hầm!'],['C','Pip does not like the dark at all.','Pip chẳng thích bóng tối chút nào.']]},
 {t:'lam',n:'Ôn Unit 1: Pip thấy sợ; nắm tay bạn',bg:DK,cast:[['Lam',10,4,{w:15}],['Na',29,4,{w:15}],['Ben',48,4,{w:15}]],props:[pip(76,'pip-so')],
  do:[{k:'pick',cards:[['face:happy'],['face:scared'],['face:angry']],rowAt:'top',ok:1,sk:'L2.W.FEEL.02',c:'feel:scared',ask:['Look at Pip. How does Pip feel?','Con nhìn Pip kìa. Pip thấy thế nào?'],lab:[['That face is happy.','Mặt đó là vui.'],null,['That face is angry.','Mặt đó là giận.']],pr:['Pip feels scared.','Pip đang thấy sợ.']},
   {k:'pick',opts:['lam','na','ben'],ok:'na',oks:['lam','na','ben'],sk:'L2.W.FEEL.05',c:'scared:hand',ask:['When we are scared, we hold a friend’s hand. Tap a friend to hold Pip’s hand!','Khi sợ, mình nắm tay một người bạn. Con chạm vào một bạn để bạn ấy nắm tay Pip nhé!'],pr:['A friend’s hand helps!','Có bạn nắm tay là đỡ sợ ngay!'],then:[['art','pip','do/pip'],['cls','pip','u6hop',700]]}]},
 {t:'xem',n:'Cảnh hài: trong tối chỉ thấy mắt; đèn sáng thì ai cũng ngồi sai chỗ',funny:1,bg:DK,cast:[['Lam',64,4,{w:15,hide:1}],['Na',20,4,{w:15,hide:1}],['Ben',84,4,{w:15,hide:1}],['Polly',40,20,{w:8,hide:1,z:4}]],props:[pip(40,'pip',{hide:1}),...[20,40,64,84].map((x,i)=>A('m'+i,'mat',x,i===1?12:22,{w:8}))],
  anim:[['say','C','In the dark, we only see eyes.','Trong bóng tối, mình chỉ thấy những đôi mắt.'],['par',[['cls','m0','u6hop',600],['cls','m2','u6hop',600]]],['par',[['cls','m1','u6hop',600],['cls','m3','u6hop',600],['sfx','giggle']]],['wait',300],
   ['par',[['bg','toa-trong'],['sfx','ding'],['hide','m0'],['hide','m1'],['hide','m2'],['hide','m3'],['show','lam'],['show','na'],['show','ben'],['show','pip'],['show','polly']]],['face','ben','surprised'],
   ['say','Ben','Polly, that is Pip’s head, not your seat!','Polly ơi, đó là đầu của Pip, không phải ghế của bạn!'],['sfx','giggle']]},
 {t:'doc',n:'Đếm đèn cho đỡ sợ',bg:DK,cast:[...KIDS],props:[pip(52)],
  say:[['Na','Let’s count the tunnel lamps: then we feel brave.','Mình đếm đèn trong hầm đi: đếm là hết sợ ngay.'],['C','Ten lamps have gone by: after ten comes *eleven*.','Mười ngọn đèn đã trôi qua: sau mười là *mười một*.']]},
 {t:'lam',n:'Mới phụ: đếm tiếp từ 11 tới 20',bg:HT,cast:[],props:[...Array(10).keys()].map(i=>lamp(i)),
  pre:[['par',[...Array(10).keys()].map(i=>['seq',[['wait',i*90],['show','l'+(i+1)]]])]],
  do:[{k:'count',from:10,ids:[...Array(10).keys()].map(i=>'l'+(i+1)),sk:SK.n15,c:'count:11-20',cmd:['Ten more lamps! Tap each one, and count on from eleven.','Thêm mười ngọn đèn nữa! Con chạm vào từng ngọn và đếm tiếp từ mười một nhé.'],pr:['You counted all the way to twenty!','Con đếm được tới tận hai mươi!']},
   {k:'mic',who:'Na',model:['Eighteen, nineteen, twenty!','Mười tám, mười chín, hai mươi!'],kws:['eighteen','nineteen','twenty'],x:50,b:27,sk:SK.n15}]},
 {t:'xem',n:'Cảnh hài: tiếng "gừ gừ" trong hầm là bụng Pip đói',funny:1,bg:DK,cast:[['Ben',24,4,{w:15}]],props:[pip(58,'pip-so'),A('ch','chuoi',24,13,{w:6,hide:1,z:4})],
  anim:[['par',[['sfx','growl'],['cls','pip','u6hop',700]]],['face','ben','surprised'],['say','C','Grrr: is there a monster in the tunnel?','Gừ gừ: trong hầm có quái vật à?'],['par',[['sfx','growl'],['cls','pip','u6hop',700]]],
   ['say','Ben','That is your tummy, Pip: you are hungry!','Đó là bụng của bạn đó, Pip: bạn đói rồi!'],['show','ch'],['mv','ch',52,14,600,{arc:10}],['par',[['hide','ch'],['sfx','crunch'],['art','pip','do/pip-vui']]],['sfx','giggle'],['face','ben','happy']]},
 {t:'lam',n:'Ôn Unit 4, 3: đếm lùi từ 10; bớt một',bg:HT,cast:[],props:[...Array(10).keys()].map(i=>lamp(i,{},46,20)),
  do:[{k:'pick',cards:[['num:9'],['num:7'],['num:6']],rowAt:'top',ok:1,sk:'L2.M.NUM.11',c:'back:10',ask:['Count back to get out of the tunnel: ten, nine, eight, and what comes next?','Mình đếm lùi để ra khỏi hầm nhé: mười, chín, tám, rồi tới số mấy?'],lab:[['Nine comes before. Count back: ten, nine, eight…','Số chín ở phía trước rồi. Đếm lùi nhé: mười, chín, tám…'],null,['Not yet! Count back: ten, nine, eight…','Chưa tới! Đếm lùi nhé: mười, chín, tám…']],pr:['Ten, nine, eight, seven!','Mười, chín, tám, bảy!']},
   {k:'pick',cards:[['num:10'],['num:8'],['num:9']],rowAt:'top',ok:2,sk:'L2.M.ADD.02',c:'less:10',pre:[['par',[['hide','l10'],['sfx','drip']]]],ask:['Ten lamps, and one goes out. How many lamps are left?','Mười ngọn đèn, và một ngọn tắt đi. Còn lại mấy ngọn?'],lab:[['Ten was before. One lamp went out.','Mười là lúc nãy. Một ngọn đã tắt rồi.'],['Eight is too few. Count the lamps!','Tám thì ít quá. Con đếm đèn xem!'],null],pr:['Ten take away one is nine!','Mười bớt một là chín!']}]},
 {t:'doc',n:'Ra khỏi hầm',bg:IN,cast:[...KIDS],props:[pip(52,'pip-vui')],pre:[['sfx','toot']],
  say:[['C','Light again: the train is out of the tunnel!','Sáng lại rồi: đoàn tàu đã ra khỏi hầm!'],['C','Out of the window, a little train rolls into another tunnel.','Ngoài cửa sổ, một đoàn tàu nhỏ đang chui vào một đường hầm khác.']]},
 {t:'lam',n:'Ôn Unit 5: 5 toa tách thành hai phần',bg:R,cast:[],props:[...[0,1,2,3,4].map(i=>wg('w'+(i+1),i<2?'do':'xanh',24+i*13)),['ga','@',20,6,28,{ar:1.6}],['gb','@',70,6,42,{ar:2.3}]],
  do:{k:'pick',opts:['ga','gb'],sk:'L2.M.GRP.03',pre:[['par',[['mv','w1',13.5,10.5,700],['mv','w2',26.5,10.5,700],['mv','w3',57,10.5,700],['mv','w4',70,10.5,700],['mv','w5',83,10.5,700],['sfx','click']]]],rounds:[
   {ok:'ga',c:'split:2',ask:['Five wagons split into two parts. Tap the part with *two* wagons!','Năm toa tàu tách thành hai phần. Con chạm vào phần có *hai* toa nhé!'],lab:[null,['That part has three wagons.','Phần đó có ba toa.']],pr:['This part has two wagons.','Phần này có hai toa.']},
   {ok:'gb',c:'split:3',ask:['And tap the part with *three* wagons!','Còn phần có *ba* toa, con chạm vào nhé!'],lab:[['That part has two wagons.','Phần đó có hai toa.'],null],pr:['Two and three are the parts of five!','Hai và ba là hai phần của năm!']}]}},
 {t:'lam',n:'Mới: 3 toa, rồi 4 toa: mấy toa đang trốn trong hầm',bg:R,de:'toa tàu chui vào hầm',cast:[],props:[...[0,1,2].map(i=>wg('w'+(i+1),'do',8+i*13)),wg('w4','do',47,{hide:1}),HAM],
  do:{k:'pick',cards:[['num:1'],['num:2'],['num:3']],rowAt:'top',sk:SK.add6,rounds:[
   {ok:0,c:'hide:3-2',replay:1,pre:[...row(3,8),...into(3,2,8)],ask:['Three wagons roll to the tunnel. I see two: how many are hiding?','Ba toa tàu chạy vào hầm. Mình thấy hai toa: mấy toa đang trốn?'],lab:[null,['Two is what I see. How many do I not see?','Hai là số toa mình thấy. Còn mấy toa mình không thấy?'],['Three is all of them. How many do I not see?','Ba là tất cả. Còn mấy toa mình không thấy?']],pr:['One wagon was hiding: two and one make three!','Một toa đang trốn: hai với một là ba!'],then:back(3,8)},
   {ok:1,c:'hide:4-2',replay:1,pre:[['show','w4'],...row(4,4),...into(4,2,4)],ask:['Now four wagons. I see two: how many are hiding?','Giờ có bốn toa. Mình thấy hai toa: mấy toa đang trốn?'],lab:[['Look: two are out, and four went in all.','Con nhìn nhé: hai toa ở ngoài, mà có tất cả bốn toa.'],null,['Three is too many. Two are out here!','Ba thì nhiều quá. Có hai toa ở ngoài này rồi!']],pr:['Two wagons were hiding: two and two make four!','Hai toa đang trốn: hai với hai là bốn!'],then:back(4,4)}]}},
 {t:'lam',n:'Mới: 5 toa: thấy 3, thấy 4, mấy toa đang trốn',bg:R,de:'toa tàu chui vào hầm',cast:[],props:[...[0,1,2,3,4].map(i=>wg('w'+(i+1),'xanh',1+i*13)),HAM],
  do:{k:'pick',cards:[['num:1'],['num:2'],['num:3']],rowAt:'top',sk:SK.add6,rounds:[
   {ok:1,c:'hide:5-3',replay:1,pre:[...row(5,1),...into(5,3,1)],ask:['Five wagons this time. I see three: how many are hiding?','Lần này có năm toa. Mình thấy ba toa: mấy toa đang trốn?'],lab:[['One is too few. Five went in all!','Một thì ít quá. Có tất cả năm toa mà!'],null,['Three is what I see. How many do I not see?','Ba là số toa mình thấy. Còn mấy toa mình không thấy?']],pr:['Two wagons were hiding: three and two make five!','Hai toa đang trốn: ba với hai là năm!'],then:back(5,1)},
   {ok:0,c:'hide:5-4',replay:1,pre:[...row(5,1),...into(5,4,1)],ask:['Five wagons again. I see four: how many are hiding?','Lại năm toa nữa. Mình thấy bốn toa: mấy toa đang trốn?'],lab:[null,['Two is too many. Four are out here!','Hai thì nhiều quá. Có bốn toa ở ngoài này rồi!'],['Three is too many. Four are out here!','Ba thì nhiều quá. Có bốn toa ở ngoài này rồi!']],pr:['One wagon was hiding: four and one make five!','Một toa đang trốn: bốn với một là năm!'],then:back(5,1)}]}},
 {t:'doc',n:'Đường ray dừng lại bên sông',bg:'ben-song',cast:[['Lam',6,4,{w:14}],['Na',18,4,{w:14}],['Ben',30,4,{w:14}]],props:[pip(41,'pip-o',{w:12})],pre:[['sfx','brake']],
  say:[['C','The train slows down, and stops by a wide river.','Đoàn tàu chạy chậm lại, rồi dừng bên một con sông rộng.'],['Ben','The track ends here: there is no bridge!','Đường ray hết ở đây rồi: không có cầu!']]},
 sign('san-ga-tron','đường hầm','Polly gives you the ticket of the tunnel.','Polly tặng con tấm vé của đường hầm.'),
]}; })();
