/* MÀN 3 · Cổng gỗ cũ (The Old Gate)
   ⭐ cạnh và góc (cạnh dài, cạnh ngắn) · ➕ sờ bằng tay, bằng da (touch, skin) · sần/trơn · 🔁 nặng/nhẹ · nóng/lạnh · các hình · "I feel ___" */
/* 24/12 · bố cục: cái cổng nằm đúng chỗ hở của hàng rào, Polly đậu trên nóc cổng; cả đội đứng trên cỏ phía trước, dưới chân hàng rào.
   Trang cận (hình trên cổng, tấm ván, đồ sần đồ trơn) dùng nền trơn. Cạnh và đỉnh của tấm ván là những hình riêng: bé chạm thì chính cạnh, chính đỉnh đó sáng vàng. */
(()=>{ const GATE=['cg','do/cong-go',50,35,30,{on:'nen'}], OPEN=['cg','do/cong-go-mo',50,35,30,{on:'nen'}], PT=['Polly',50,69.6,{w:8,on:'cg'}], PG=['Polly',50,4,{w:8}];
 const TEAM=[['Lam',9,4,{w:15}],['Na',23,4,{w:15}],['Ben',91,4,{w:15,dir:'trai'}],PT];
 // tấm ván to đứng trên đất: mép trái 19, mép phải 81, mép dưới 7.5, mép trên 51.7 (phần trăm của khung)
 const SH=`<svg viewBox="0 0 124 8"><path class="hl0" d="M5 4 H119" stroke-width="7.5"/><path class="hl" d="M5 4 H119" stroke-width="4.4"/></svg>`, SV=`<svg viewBox="0 0 8 64"><path class="hl0" d="M4 5 V59" stroke-width="7.5"/><path class="hl" d="M4 5 V59" stroke-width="4.4"/></svg>`, DOT=`<svg viewBox="0 0 20 20"><circle class="hl0" cx="10" cy="10" r="8.6"/><circle class="hl" cx="10" cy="10" r="6"/></svg>`;
 const SIDES=[['s1',SH,50,48.75,64],['s3',SH,50,4.55,64],['s2',SV,81,6,4.13],['s4',SV,19,6,4.13]].map(p=>[...p,{z:5,on:'vt'}]), CORN=[['c1',19,48.1],['c2',81,48.1],['c3',81,3.9],['c4',19,3.9]].map(([id,x,b])=>[id,DOT,x,b,5,{z:6,on:'vt'}]);
U2.L[3]={key:'cong-go',en:'The Old Gate',vi:'Cổng gỗ cũ',bg0:'hang-rao',
 clue:['do/vay-bong','Clue four: it left a smooth, shiny scale!','Manh mối số bốn: nó để lại một chiếc vảy bóng, trơn!'],
 bye:[['C','Up the hill, a rope bridge is waiting.','Trên đồi có một cây cầu dây đang chờ.']],
 pages:[
 {t:'doc',n:'Cổng gỗ cũ, một tấm ván gãy',bg:'hang-rao',go:1,cast:TEAM,props:[GATE,['f1','do/dau-chan-bun',46,7,5],['f2','do/dau-chan-bun',52,18,4.5]],
  say:[['C','An old wooden gate, with a broken board!','Một cái cổng gỗ cũ, có tấm ván bị gãy!'],['Na','The footprints go right up to it.','Dấu chân đi thẳng tới đây.']]},
 {t:'lam',n:'Ôn: các hình trên cổng',bg:'hang-rao-tron',cast:[['Polly',95,4,{w:8}]],props:[['cg','do/cong-go',50,4,78],['zm','@',50,6,56,{ar:1.3}],['zc','@',29.1,44.7,10,{cls:'ring',on:'cg'}],['zq','@',62.9,32.3,10,{cls:'ring',on:'cg'}],['zt','@',45.8,76,10,{cls:'ring',on:'cg'}]],
  do:{k:'pick',opts:['zc','zq','zt','zm'],sk:'L2.M.SHAPE.01',lab:[['That is a circle.','Đó là hình tròn.'],['That is a square.','Đó là hình vuông.'],['That is a triangle.','Đó là hình tam giác.'],null],rounds:[
   {ok:'zc',c:'shape:circle',ask:['The gate is made of shapes. Tap the circle!','Cái cổng có nhiều hình. Con chạm vào hình tròn nhé!'],pr:['You found the circle: the round hole!','Con tìm ra hình tròn: cái lỗ tròn!']},
   {ok:'zt',c:'shape:triangle',ask:['Now tap the triangle!','Giờ con chạm vào hình tam giác nhé!'],pr:['You found the triangle: the little roof!','Con tìm ra hình tam giác: cái mái nhỏ!']},
   {ok:'zq',c:'shape:square',ask:['And tap the square!','Còn hình vuông? Con chạm vào nhé!'],pr:['You found the square: the lock!','Con tìm ra hình vuông: cái ổ khoá!']}]}},
 {t:'doc',n:'Cổng kẹt, phải thay ván',bg:'hang-rao',cast:TEAM,props:[GATE],
  say:[['Lam','The gate will not open.','Cổng không mở được.'],['C','Let’s put in a new board!','Mình thay một tấm ván mới nhé!']]},
 {t:'lam',n:'Mới: cạnh và góc của tấm ván',bg:'hang-rao-tron',cast:[['Polly',93,4,{w:8}]],props:[['vt','do/van-to',50,6,64],...SIDES,...CORN],
  do:[{k:'count',ids:['s1','s2','s3','s4'],sk:'L2.M.SHAPE.03',c:'sides',cmd:['A board has *sides*. Tap each side, and count!','Tấm ván có các *cạnh*: “sides”. Con chạm vào từng cạnh và đếm nhé!'],end:[['C','Four sides: two long sides, and two short sides.','Bốn cạnh: hai cạnh dài và hai cạnh ngắn.']]},
   {k:'count',ids:['c1','c2','c3','c4'],sk:'L2.M.SHAPE.03',c:'corners',pre:[['num',null],...['s1','s2','s3','s4'].map(z=>['uncls',z,'counted'])],cmd:['Now tap each *corner*, and count!','Giờ con chạm vào từng *góc*, “corners”, và đếm nhé!'],end:[['C','Four corners!','Bốn góc!']]},
   {k:'pick',opts:['s1','s2','s3','s4'],sk:'L2.M.SHAPE.03',lab:[['That side is long.','Cạnh đó dài.'],['That side is short.','Cạnh đó ngắn.'],['That side is long.','Cạnh đó dài.'],['That side is short.','Cạnh đó ngắn.']],rounds:[
    {oks:['s1','s3'],c:'side:long',pre:[['num',null],...['c1','c2','c3','c4'].map(z=>['uncls',z,'counted'])],ask:['Tap a long side!','Con chạm vào một cạnh dài nhé!'],pr:['You found a long side!','Con tìm ra cạnh dài rồi!']},
    {oks:['s2','s4'],c:'side:short',ask:['Which side is short? Tap a short side!','Cạnh nào ngắn? Con chạm vào một cạnh ngắn nhé!'],pr:['You found a short side! Four sides and four corners.','Con tìm ra cạnh ngắn rồi! Bốn cạnh và bốn góc.']}]}]},
 {t:'lam',n:'Luyện: tấm ván nào vừa chỗ hở?',bg:'hang-rao',cast:[['Lam',9,4,{w:15}],PT],props:[GATE,['vn','do/van-ngan',27,5,12],['vv','do/van-vuong',45,5,8],['vd','do/van-dai',72,5,22]],
  do:{k:'pick',opts:['vn','vv','vd'],ok:'vd',sk:'L2.M.SHAPE.03',c:'side:fit',ask:['The hole has two long sides. Tap the board that fits!','Chỗ hở có hai cạnh dài. Con chạm vào tấm ván vừa chỗ hở nhé!'],
   lab:[['That board is too short.','Tấm ván đó ngắn quá.'],['That one is a square: four sides, all the same.','Tấm đó là hình vuông: bốn cạnh bằng nhau.'],null],pr:['You found the board with two long sides!','Con tìm ra tấm ván có hai cạnh dài rồi!'],
   then:[['par',[['mv','vd',49.7,40.5,600,{arc:12}],['sc','vd',.52,600]]],['sfx','thump'],['hide','vd'],['art','cg','do/cong-go-xong']]}},
 {t:'lam',n:'Ôn: ván nào nặng?',cast:[['Lam',22,4,{w:17,pose:'cam-do',f:'tired'}],['Na',76,4,{w:15,pose:'vay-chao'}],PT],props:[GATE,['vd','do/van-dai',22,10,26,{z:4,on:'lam'}],['mh','do/mo-hoi',32,28,5],['vn','do/van-ngan',82.5,29.5,11,{z:4,on:'na'}]],
  do:{k:'pick',opts:['vd','vn'],sk:'L2.M.SORT.04',lab:[['The long board is heavy.','Tấm ván dài thì nặng.'],['The short board is light.','Tấm ván ngắn thì nhẹ.']],rounds:[
   {ok:'vd',c:'heavy',ask:['Lam puffs, and Na lifts her board with one hand. Tap the heavy board!','Lam thở phì phò, còn Na nhấc tấm ván bằng một tay. Con chạm vào tấm ván nặng nhé!'],pr:['You found the heavy board: the long one!','Con tìm ra tấm ván nặng: tấm dài!']},
   {ok:'vn',c:'light',ask:['Now tap the light board!','Giờ con chạm vào tấm ván nhẹ nhé!'],pr:['You found the light board: the short one!','Con tìm ra tấm ván nhẹ: tấm ngắn!']}]}},
 {t:'xem',n:'Đóng ván mới, cổng mở',de:'đóng tấm ván vào cổng',cast:[['Na',9,4,{w:15}],['Lam',23,4,{w:15}],['Ben',91,4,{w:15,dir:'trai'}],PT],props:[GATE,['vd','do/van-dai',50,5,22,{z:4}],['bua','do/bua',64,44,6,{z:5,hide:1}]],
  anim:[['par',[['say','C','Bang, bang, bang! The new board is in.','Cộc, cộc, cộc! Tấm ván mới đã vào chỗ.'],['seq',[['par',[['mv','vd',49.7,40.5,500],['sc','vd',.52,500]]],['hide','vd'],['art','cg','do/cong-go-xong'],['show','bua'],['rot','bua',-40,160],['sfx','drum'],['rot','bua',0,160],['rot','bua',-40,160],['sfx','drum'],['rot','bua',0,160],['rot','bua',-40,160],['sfx','drum'],['rot','bua',0,160],['hide','bua']]]]],
   ['sfx','creak'],['art','cg','do/cong-go-mo'],['cls','polly','u2hop',900],['par',[['pose','lam','nhay',900],['pose','na','nhay',900],['pose','ben','nhay',900]]]],end:[['cg',null,null,{art:'do/cong-go-mo'}]]},
 {t:'doc',n:'Có gì lấp lánh dưới đất',cast:TEAM,props:[OPEN,['vt','do/vay-bong',50,6,8,{cls:'u2glow'}]],
  say:[['Na','The old gate is so scratchy!','Cái cổng cũ ram ráp ghê!'],['C','And look: something shiny on the ground.','Nhìn kìa: dưới đất có gì lấp lánh.']]},
 {t:'lam',n:'Mới: sờ bằng tay (touch, skin)',bg:'hang-rao-tron',cast:[['Lam',46,2,{w:46}],['Polly',92,4,{w:8}]],props:[['zh','@lam',60,200,34,{two:1}],['zk','@lam',140,172,30,{two:1}]],
  do:[{k:'tap',ids:['zh'],pre:[['cls','zh','show'],['tag','t1',22,26,'touch',0,'sờ']],cmd:['Lam *touches* things with his hands. Tap Lam’s hand!','Lam *sờ* mọi thứ bằng bàn tay: “touch”. Con chạm vào bàn tay của Lam nhé!'],then:{zh:[['uncls','zh','show'],['cls','zh','right'],['say','P','Touch! Touch!','Sờ! Sờ!']]}},
   {k:'tap',ids:['zk'],pre:[['untag','t1'],['cls','zk','show'],['tag','t2',79,36,'skin',0,'da']],cmd:['His *skin* feels hot and cold, rough and smooth. Tap the skin on Lam’s arm!','*Da* của bạn ấy biết nóng, lạnh, sần, trơn: “skin”. Con chạm vào da trên cánh tay của Lam nhé!'],then:{zk:[['uncls','zk','show'],['cls','zk','right'],['untag','t2'],['say','P','Skin! Skin!','Da! Da!']]},
    pr:['You found Lam’s hand, and his skin!','Con tìm ra bàn tay và làn da của Lam rồi!']}]},
 {t:'lam',n:'Mới phụ: sần và trơn',bg:'hang-rao-tron',cast:[PG],props:[['vc','do/vo-cay',26,6,32],['vt','do/vay-bong',76,6,26]],
  do:[{k:'hold',id:'vc',cmd:['Touch the old wood. Press and hold!','Con sờ thử miếng gỗ cũ. Con nhấn giữ nhé!'],then:[['sfx','crunch'],['cls','vc','u2shiver',600],['tag','t1',26,46,'rough',0,'sần'],['say','C','It feels *rough* and scratchy!','Nó *sần*, ram ráp: “rough”!']]},
   {k:'hold',id:'vt',cmd:['Now press and hold the shiny thing!','Giờ con nhấn giữ cái thứ lấp lánh nhé!'],then:[['sfx','slide'],['cls','vt','u2glow'],['tag','t2',76,46,'smooth',0,'trơn'],['say','C','It feels *smooth*: a shiny scale!','Nó *trơn*, “smooth”: một chiếc vảy bóng!']]},
   {k:'pick',opts:['vc','vt'],sk:'L2.W.BODY.05',lab:[['The old wood feels rough.','Miếng gỗ cũ thì sần.'],['The scale feels smooth.','Chiếc vảy thì trơn.']],rounds:[
    {ok:'vt',c:'smooth',pre:[['untag','t1'],['untag','t2']],ask:['Tap the smooth one!','Con chạm vào cái trơn nhé!'],pr:['You found the smooth one: the shiny scale!','Con tìm ra cái trơn: chiếc vảy bóng!']},
    {ok:'vc',c:'rough',ask:['Now tap the rough one!','Giờ con chạm vào cái sần nhé!'],pr:['You found the rough one: the old wood!','Con tìm ra cái sần: miếng gỗ cũ!']}]}]},
 {t:'lam',n:'Luyện: xếp đồ sần, đồ trơn',cast:[PG],props:[['kl','do/khay',20,4,34],['kr','do/khay',80,4,34],['zr','zone',20,4,34,{ar:3.1}],['zs','zone',80,4,34,{ar:3.1}],['mr','do/vo-cay',9.5,8.5,9,{on:'kl'}],['ms','do/vay-bong',69.5,8.5,8,{on:'kr'}],
   ['i1','do/qua-thong',30,23,6,{on:'kl'}],['i2','do/soi',43,23,8,{on:'kr'}],['i3','do/van-cu',58,23,13,{on:'kl'}],['i4','do/tay-vin',75,23,12,{on:'kr'}]],
  do:{k:'drag',items:[['i1','zr'],['i2','zs'],['i3','zr'],['i4','zs']],at:{i1:[19.5,8.5],i3:[30,8.5],i2:[79.5,8.5],i4:[90.5,8.5]},think:1,sk:'L2.W.BODY.05',c:'roughsmooth',spread:7,cmd:['Rough things go with the old wood, smooth things with the shiny scale. Put each thing in its place!','Đồ sần để cạnh miếng gỗ cũ, đồ trơn để cạnh chiếc vảy bóng. Con đặt mỗi thứ vào đúng chỗ nhé!'],
   bad:{i1:['The pine cone feels rough.','Quả thông thì sần.'],i2:['The pebble feels smooth.','Viên sỏi thì trơn.'],i3:['The old board feels rough.','Tấm ván cũ thì sần.'],i4:['The handle feels smooth.','Cái tay vịn thì trơn.']},
   pr:['You put the rough things together, and the smooth things together!','Con xếp đồ sần với nhau, đồ trơn với nhau rồi!']}},
 {t:'lam',n:'Ôn: nóng và lạnh',cast:[PG],props:[['ts','do/then-sat',26,5,22],['ng','do/nang',26,62,15],['hn','do/hoi-nong',26,21.5,7,{cls:'u2steam',on:'ts'}],['br','do/bong-ram',76,2,30],['sd','do/soi',76,5,17,{on:'br'}],['tuyet','do/bong-tuyet',76,24,7]],
  do:{k:'pick',opts:['ts','sd'],sk:'L2.W.BODY.05',lab:[['The iron bolt feels hot.','Cái then sắt thì nóng.'],['The stone feels cold.','Viên đá thì lạnh.']],rounds:[
   {ok:'ts',c:'hot',ask:['The bolt sat in the sun, the stone in the shade. Tap the hot one!','Cái then nằm ngoài nắng, viên đá nằm trong bóng râm. Con chạm vào cái nóng nhé!'],pr:['You found the hot one: the bolt in the sun!','Con tìm ra cái nóng: cái then ngoài nắng!']},
   {ok:'sd',c:'cold',ask:['Now tap the cold one!','Giờ con chạm vào cái lạnh nhé!'],pr:['You found the cold one: the stone in the shade!','Con tìm ra cái lạnh: viên đá trong bóng râm!']}]}},
 {t:'lam',n:'Ôn: nói "I feel excited!"',bg:'hang-rao',de:'micro nằm trong khung cổng đang mở',cast:[['Lam',12,4,{w:17,pose:'cam-do',f:'excited'}],['Na',77,4,{w:15}],['Ben',91,4,{w:15,dir:'trai'}],['Polly',22,67.6,{w:8,on:'nen'}]],props:[OPEN,['vt','do/vay-bong',12,14.5,6,{z:4,on:'lam'}]],
  say:[['Lam','I feel excited!','Mình thấy háo hức!']],
  do:{k:'mic',who:'Lam',model:['I feel excited!','Mình thấy háo hức!'],kws:['excited','feel'],x:50,b:76,sk:'L2.E.LS.03'}},
 {t:'lam',n:'Manh mối 4 vào sổ, bé tìm tên mình',cast:[['Ben',9,4,{w:15,pose:'cam-do'}],['Na',23,4,{w:15}],['Lam',91,4,{w:15,dir:'trai'}],['Polly',22,67.6,{w:8,on:'nen'}]],props:[OPEN,['so','do/so-manh-moi',9,14,7.5,{z:4,on:'ben'}]],
  say:[['C','Ben draws the shiny scale in the Clue Book.','Ben vẽ chiếc vảy bóng vào Sổ Manh Mối.']],do:{k:'name',as:'thu'}},
 {t:'xem',n:'Cảnh hài: cái cổng chở Ben',funny:1,cast:[['Ben',50,36.4,{w:13,on:'cg',z:5}],['Lam',9,4,{w:15}],['Na',23,4,{w:15}],PT],props:[['cg','do/cong-go-xong',50,35,30],['so','do/so-manh-moi',50,45,6.5,{z:6,on:'ben'}]],
  anim:[['pose','ben','cam-do'],['wait',500],['sfx','creak'],['par',[['mv','cg',68,35,1500],['mv','ben',68,36.4,1500],['mv','so',68,45,1500],['mv','polly',68,69.6,1500]]],['sfx','creak'],['par',[['mv','cg',84,35,1300],['mv','ben',84,36.4,1300],['mv','so',84,45,1300],['mv','polly',84,69.6,1300]]],
   ['face','ben','surprised'],['dir','ben','trai'],['say','Ben','Oh! Where did everybody go?','Ơ! Mọi người đi đâu hết rồi?'],['par',[['say','P','Wheee! Wheee!','Uyyy! Uyyy!'],['cls','polly','u2hop',900],['sfx','giggle'],['pose','lam','nhay',900],['pose','na','nhay',900]]]]},
 {t:'doc',n:'Qua cổng, lên đồi',cast:[['Lam',9,4,{w:15}],['Na',23,4,{w:15}],['Ben',91,4,{w:15,dir:'trai'}],PT],props:[OPEN],
  say:[['C','Through the gate, and up the hill!','Qua cổng rồi, lên đồi thôi!'],['Lam','I can see a rope bridge.','Mình thấy một cây cầu dây.']]},
]}; })();
