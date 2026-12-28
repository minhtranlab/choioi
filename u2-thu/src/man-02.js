/* MÀN 2 · Rừng: khúc cây và ổ lá (The Log and the Warm Bed)
   ⭐ nặng/nhẹ · ➕ nóng/lạnh · 🔁 đếm 8 rải rác · nét (zigzag, tròn) · to/nhỏ · sợ */
(()=>{ const circ=(cx,cy,rx,ry)=>[...Array(13).keys()].map(k=>{ const a=-Math.PI/2+k*Math.PI/6; return [+(cx+rx*Math.cos(a)).toFixed(1),+(cy+ry*Math.sin(a)).toFixed(1)] });
 const KIDS=[['Lam',9,4,{w:15}],['Na',23,4,{w:15}],['Ben',37,4,{w:15}]], PG=['Polly',50,4,{w:8}], TEAM=[...KIDS,PG], NUTS=[[9,6],[19,17],[30,5],[33,25],[79,24],[84,7],[94,16],[60,29]];
 /* bập bênh (24/12): tấm ván tì lên đỉnh tam giác; đầu nặng chúi xuống chạm đất; đồ vật nằm trên mặt ván, nghiêng theo ván */
 const TRU=['tru','do/tru-bap',50,5,9], VAN=o=>['van','do/van-bap',50,11.4,56,{z:3,on:'tru',...(o||{})}];
U2.L[2]={key:'rung',en:'The Forest',vi:'Khu rừng',bg0:'rung',
 clue:['do/o-la','Clue three: it is heavy, and its bed is still hot!','Manh mối số ba: nó nặng, và cái ổ của nó vẫn còn nóng!'],
 bye:[['C','The footprints go on, to an old wooden gate.','Dấu chân đi tiếp tới một cái cổng gỗ cũ.']],
 pages:[
 {t:'doc',n:'Khúc cây to chắn lối',bg:'rung',go:1,cast:[...KIDS,['Polly',78,19.4,{w:8,on:'kc'}]],props:[['kc','do/khuc-cay',78,5,36]],
  say:[['C','The trail goes into the forest.','Lối mòn đi vào rừng.'],['C','A big log lies across the path.','Một khúc cây to nằm chắn ngang đường.']]},
 {t:'lam',n:'Ôn: dấu chân to, dấu chân nhỏ',cast:[['Na',10,4,{w:15}],['Polly',82,4,{w:8}]],props:[['fb','do/dau-chan-bun',40,6,15,{rot:10}],['fs','do/dau-chan-nho',63,8,6]],
  do:{k:'pick',opts:['fb','fs'],sk:'L2.M.SORT.04',lab:[['That footprint is big.','Dấu chân đó to.'],['That footprint is small.','Dấu chân đó nhỏ.']],rounds:[
   {ok:'fb',c:'size:big',ask:['Two footprints in the mud. Tap the big footprint!','Có hai dấu chân trên bùn. Con chạm vào dấu chân to nhé!'],pr:['You found the big footprint!','Con tìm ra dấu chân to rồi!']},
   {ok:'fs',c:'size:small',ask:['Now tap the small footprint!','Giờ con chạm vào dấu chân nhỏ nhé!'],pr:['You found the small footprint!','Con tìm ra dấu chân nhỏ rồi!']}],
   end:[['P','Small! That one is mine!','Nhỏ! Cái đó của Polly!']]}},
 {t:'doc',n:'Khúc cây bị nứt: có ai nặng giẫm lên',cast:[...KIDS,['Polly',78,19.4,{w:8,on:'kc'}]],props:[['kc','do/khuc-cay',78,5,36]],
  say:[['Na','Look, the log has a crack.','Nhìn này, khúc cây bị nứt.'],['C','Something heavy stepped on it!','Có ai đó nặng lắm đã giẫm lên!']]},
 {t:'lam',n:'Mới: nặng và nhẹ (bập bênh)',cast:[['Polly',95,4,{w:8}]],props:[TRU,VAN(),['da','do/hon-da',10,5,15,{on:'van'}],['la','do/la-roi',84,5,9,{on:'van'}]],
  do:[{k:'tap',ids:['da'],cmd:['This plank is a seesaw. Tap the rock!','Tấm ván này là cái bập bênh. Con chạm vào hòn đá nhé!'],
    then:{da:[['mv','da',27,16.2,500,{arc:10}],['par',[['rot','van',-11,380],['rot','da',-11,380],['mv','da',27,11.4,380],['sfx','thump']]],['tag','th',27,30,'heavy',0,'nặng'],['say','C','The rock goes down: it is *heavy*!','Hòn đá chúi xuống, nó *nặng*: “heavy”!'],['say','P','Heavy! Heavy!','Nặng! Nặng!']]}},
   {k:'tap',ids:['la'],cmd:['Now tap the leaf!','Giờ con chạm vào chiếc lá nhé!'],
    then:{la:[['par',[['mv','la',73,22.6,500,{arc:10}],['rot','la',-11,500]]],['sfx','soft'],['tag','tl',73,40,'light',0,'nhẹ'],['say','C','The leaf stays up high: it is *light*!','Chiếc lá vẫn ở trên cao, nó *nhẹ*: “light”!'],['say','P','Light! Light!','Nhẹ! Nhẹ!']]}},
   {k:'pick',opts:['da','la'],sk:'L2.M.SORT.04',lab:[['The rock is heavy.','Hòn đá thì nặng.'],['The leaf is light.','Chiếc lá thì nhẹ.']],rounds:[
    {ok:'da',c:'heavy',pre:[['untag','th'],['untag','tl']],ask:['Tap the heavy one!','Con chạm vào cái nặng nhé!'],pr:['You found the heavy one: the rock!','Con tìm ra cái nặng: hòn đá!']},
    {ok:'la',c:'light',ask:['Now tap the light one!','Giờ con chạm vào cái nhẹ nhé!'],pr:['You found the light one: the leaf!','Con tìm ra cái nhẹ: chiếc lá!']}]}]},
 {t:'lam',n:'Luyện: ba lô và lông chim',props:[TRU,VAN({rot:11}),['lv','do/long-vu',27,23.6,12,{rot:11,on:'van'}],['tui','do/tui',73,10.2,11,{rot:11,on:'van'}]],
  do:{k:'pick',opts:['lv','tui'],sk:'L2.M.SORT.04',lab:[['The feather is light.','Lông chim thì nhẹ.'],['The bag is heavy.','Ba lô thì nặng.']],rounds:[
   {ok:'lv',c:'light',ask:['A feather and Ben’s bag. Which one is light?','Một chiếc lông chim và ba lô của Ben. Cái nào nhẹ?'],pr:['You found the light one: the feather!','Con tìm ra cái nhẹ: chiếc lông chim!']},
   {ok:'tui',c:'heavy',ask:['And which one is heavy?','Còn cái nào nặng?'],pr:['You found the heavy one: the bag goes down!','Con tìm ra cái nặng: ba lô chúi xuống!']}]}},
 {t:'xem',n:'Cả đội đẩy khúc cây nặng',de:'khúc cây lăn đi, lộ ra cái ổ',cast:[['Ben',9,4,{w:15}],['Na',23,4,{w:15}],['Lam',37,4,{w:15}],['Polly',78,19.4,{w:8,on:'kc'}]],props:[['o','do/o-la',78,5,30,{hide:1}],['kc','do/khuc-cay',78,5,36,{z:3}]],
  anim:[['fly','polly',50,4,600],['par',[['say','C','Heave-ho! The heavy log rolls away.','Hò dô ta! Khúc cây nặng lăn sang một bên.'],['seq',[['par',[['cls','lam','u2hop',500],['cls','na','u2hop',500],['cls','ben','u2hop',500]]],['wait',500],['sfx','thump'],['show','o'],['par',[['mv','kc',150,5,1400],['rot','kc',360,1400]]]]]]],['cls','o','u2glow',1500],['par',[['face','lam','surprised'],['face','na','surprised'],['face','ben','surprised']]]],end:[['polly',50,4],['kc',150,5]]},
 {t:'doc',n:'Sau khúc cây có một ổ lá',cast:[['Lam',9,4,{w:15,f:'surprised'}],['Na',23,4,{w:15}],['Ben',37,4,{w:15}],PG],props:[['o','do/o-la',78,5,30]],
  say:[['C','Behind the log: a bed of leaves!','Sau khúc cây có một cái ổ bằng lá!'],['Ben','Who sleeps here?','Ai ngủ ở đây nhỉ?']]},
 {t:'lam',n:'Mới phụ: nóng và lạnh',cast:[['Polly',93,4,{w:8}]],props:[['o','do/o-la',30,5,34],['binh','do/binh-nuoc',70,5,10],['hn','do/hoi-nong',30,27.5,9,{hide:1,on:'o'}],['tuyet','do/bong-tuyet',70,35,7,{hide:1,on:'binh'}]],
  do:[{k:'hold',id:'o',cmd:['Touch the bed of leaves. Press and hold!','Con sờ thử cái ổ lá. Con nhấn giữ nhé!'],then:[['show','hn'],['cls','hn','u2steam'],['tag','t1',30,50,'hot',0,'nóng'],['say','C','The bed feels *hot*!','Cái ổ *nóng* quá: “hot”!']]},
   {k:'hold',id:'binh',cmd:['Now press and hold the water bottle!','Giờ con nhấn giữ bình nước suối nhé!'],then:[['show','tuyet'],['cls','binh','u2shiver',700],['tag','t2',70,48,'cold',0,'lạnh'],['say','C','Brr, the water feels *cold*!','Brr, nước *lạnh* quá: “cold”!']]},
   {k:'pick',opts:['o','binh'],sk:'L2.W.BODY.05',lab:[['The bed feels hot.','Cái ổ thì nóng.'],['The water feels cold.','Nước thì lạnh.']],rounds:[
    {ok:'binh',c:'cold',pre:[['untag','t1'],['untag','t2']],ask:['Tap the cold one!','Con chạm vào cái lạnh nhé!'],pr:['You found the cold one: the water!','Con tìm ra cái lạnh: bình nước!']},
    {ok:'o',c:'hot',ask:['Now tap the hot one!','Giờ con chạm vào cái nóng nhé!'],pr:['You found the hot one: the bed of leaves!','Con tìm ra cái nóng: cái ổ lá!']}],end:[['C','A hot bed: someone was here just now!','Ổ còn nóng: vừa có ai nằm ở đây!']]}]},
 {t:'lam',n:'Bước tiếp: đếm 8 hạt dẻ rải rác',cast:[],props:[['o','do/o-la',56,5,30],...NUTS.map(([x,b],i)=>['h'+(i+1),'do/hat-de',x,b,5.5])],
  do:{k:'count',ids:NUTS.map((_,i)=>'h'+(i+1)),sk:'L2.M.NUM.06',c:'count:8',cmd:['Nuts all around the bed! Tap each nut, and count.','Hạt dẻ rơi quanh cái ổ! Con chạm vào từng hạt và đếm nhé.'],pr:['You touched each one, and counted eight nuts!','Con chạm từng hạt và đếm được tám hạt dẻ: “eight”!']}},
 {t:'doc',n:'Bụi cây sột soạt',cast:[['Lam',9,4,{w:15}],['Na',23,4,{w:15,f:'scared'}],['Ben',37,4,{w:15}],PG],props:[['bui','do/bui',82,5,22,{z:3}],['tho','do/tho',82,6,9,{hide:1,on:'bui'}]],
  pre:[['sfx','whoosh'],['cls','bui','u2shake',900]],
  say:[['C','Rustle, rustle! The bush is moving.','Sột soạt! Bụi cây đang động đậy.']],after:[['cls','bui','u2shake',900]]},
 {t:'lam',n:'Ôn: Na thấy thế nào? Ôm Na',
  do:[{k:'pick',cards:[['head:Na:tired'],['head:Na:scared'],['head:Na:happy']],rowAt:'top',ok:1,sk:'L2.W.FEEL.02',c:'feel:scared',ask:['How does Na feel? Tap the face!','Na cảm thấy thế nào? Con chạm vào khuôn mặt nhé!'],
    lab:[['That face looks tired.','Khuôn mặt đó đang mệt.'],null,['That face looks happy.','Khuôn mặt đó đang vui.']],pr:['You found the scared face: Na feels scared!','Con tìm ra mặt sợ: Na đang sợ!']},
   {k:'hold',id:'na',cmd:['Give Na a big hug. Press and hold Na!','Mình ôm Na thật chặt nhé. Con nhấn giữ vào Na!'],then:[['burst','na'],['face','na','happy'],['show','tho'],['sfx','pop'],['mv','tho',63,5,600,{arc:16}],['say','C','It was only a little rabbit! Now Na feels better.','Chỉ là một chú thỏ con thôi! Giờ Na hết sợ rồi.']]}]},
 {t:'lam',n:'Ôn: vẽ vết nứt zigzag và cái ổ tròn',bg:'trang-so',cast:[],props:[['kc','do/van-cu',30,44,36],['o','do/o-la',72,38,24],['bc','do/but-chi',30,70,5,{z:7,rot:20,on:'*'}]],
  say:[['C','Ben draws what we found.','Ben vẽ lại những gì cả đội tìm thấy.']],
  do:[{k:'trace',path:[[30,30],[35,39],[27,48],[35,57],[28,66]],smooth:false,mover:'bc',dx:1.5,col:'#3A1B49',keepLine:1,sk:'L2.E.WR.03',c:'zigzag',cmd:['Draw the crack in the log: a zigzag!','Con vẽ vết nứt trên khúc cây: một đường zigzag nhé!']},
   {k:'trace',path:circ(72,48,15,21),mover:'bc',dx:1.5,col:'#E8607E',keepLine:1,sk:'L2.E.WR.03',c:'circle',cmd:['Now the round bed: draw a circle!','Giờ tới cái ổ tròn: con vẽ một vòng tròn nhé!'],pr:['You drew a zigzag and a circle!','Con vẽ được đường zigzag và vòng tròn rồi!']}]},
 {t:'lam',n:'Manh mối 3 vào sổ, bé tìm tên mình',bg:'rung',cast:[['Ben',12,4,{w:15,pose:'cam-do'}],['Na',27,4,{w:15}],['Lam',42,4,{w:15}],['Polly',57,4,{w:8}]],props:[['so','do/so-manh-moi',12,14,7.5,{z:4,on:'ben'}],['o','do/o-la',80,5,28]],
  say:[['C','The hot bed goes into the Clue Book.','Cái ổ còn nóng được vẽ vào Sổ Manh Mối.']],do:{k:'name',as:'the'}},
 {t:'xem',n:'Cảnh hài: Na ngồi thử ổ lá, Polly ấp trên đầu',funny:1,cast:[['Ben',9,4,{w:15}],['Lam',23,4,{w:15}],['Na',37,4,{w:15}],PG],props:[['o','do/o-la',76,5,30,{z:3}],['la','do/la-roi',79,96,7,{hide:1}]],
  anim:[['walk','na',76,10],['pose','na','ngoi'],['sfx','soft'],['say','Na','Mmm, so warm!','Ưm, ấm quá!'],['fly','polly',76,34,700],['cls','polly','u2hop',600],['wait',500],['face','na','tired'],['sfx','snore'],['wait',900],['sfx','snore'],
   ['show','la'],['mv','la',77,45,1200],['wait',300],['par',[['sfx','giggle'],['pose','lam','nhay',900],['pose','ben','nhay',900]]]]},
 {t:'doc',n:'Dấu chân đi tới một cái cổng gỗ',cast:TEAM,props:[['o','do/o-la',84,5,26],['f1','do/dau-chan-bun',60,5,5,{rot:70}],['f2','do/dau-chan-bun',67,13,4.5,{rot:70}]],
  say:[['Lam','More footprints, this way!','Lại có dấu chân, lối này!'],['C','They go to an old wooden gate.','Dấu chân đi tới một cái cổng gỗ cũ.']]},
]}; })();
