/* MÀN 7 · Bạn bù nhìn (The Scarecrow)
   ⭐ ghép một bức tranh từ các hình và gọi tên hình đã dùng (SHAPE.06) · ➕ âm đầu và chữ i (insect, ink), tô chữ i (hai nét: nét sổ, rồi dấu chấm)
   🔁 seed, sprout, plant · hai phần của 5 · tròn, vuông, tam giác, chữ nhật (Unit 1) và góc (Unit 2) · chữ k (làm đáp án nhiễu của chữ i, cùng với t của Unit 3)
   Bốn tấm hình là ván gỗ trong kho của Sân chơi (ván của Unit 2). Bù nhìn thân thiện: chim sẻ đậu lên mũ bù nhìn thay vì mổ lá đậu. */
(()=>{ const {A,KIDS,PL,SK,sign,pip}=U5.H, G='goc-vuon', T='goc-vuon-tron', OL='stroke="#3A1B49" stroke-width="3" stroke-linejoin="round"';
 const SH={c:`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="22" fill="#FFE8C9" ${OL}/></svg>`,t:`<svg viewBox="0 0 60 60"><path d="M30 8 L54 50 H6Z" fill="#F4C95D" ${OL}/></svg>`,s:`<svg viewBox="0 0 60 60"><rect x="10" y="10" width="40" height="40" fill="#5BA7E0" ${OL}/></svg>`,r:`<svg viewBox="0 0 60 60"><rect x="4" y="22" width="52" height="16" fill="#E58A5B" ${OL}/></svg>`};
 /* the scarecrow at x: the pole, then the four boards stacked (arms, body, head, hat) */
 const SC=x=>[A('coc','coc',x,4,{w:2.4,z:1}),A('cn','h-chu-nhat',x,24.6,{w:21.6,z:3,on:'*'}),A('vuong','h-vuong',x,9.1,{w:10.8,z:3,on:'*'}),A('tron','h-tron',x,39.7,{w:10.2,z:3,on:'*'}),A('tg','h-tam-giac',x,54.35,{w:13.4,z:3,on:'*'})];
 const LEAF=[A('la1','la',28,4,{w:28,z:1}),A('la2','la',72,4,{w:28,z:1})], BUG=xs=>xs.map((x,i)=>A('b'+(i+1),'bo-rua',x,13,{w:6,z:3,on:'*'}));
U5.L[7]={key:'bu-nhin',en:'The Scarecrow',vi:'Bạn bù nhìn',bg0:'goc-vuon',
 clue:['do/nk-7','A page for the Plant Diary: our scarecrow!','Một trang cho Nhật ký cây: bạn bù nhìn!'],
 bye:[['C','Next: the big bud is ready to open!','Tiếp theo: cái nụ to sắp nở rồi!']],
 pages:[
 {t:'doc',n:'Lá đậu bị mổ lỗ chỗ',bg:T,cast:[['Ben',88,4,{w:15,dir:'trai'}]],props:[pip(14,'pip-o'),A('c1','chau-cay',40,4,{w:12}),A('c2','chau-cay',58,4,{w:12}),A('ch1','chim',49,5,{w:6}),A('ch2','chim',70,5,{w:6,flip:1})],pre:[['sfx','tweet']],
  say:[['C','This morning, the bean leaves are full of little holes.','Sáng nay lá đậu thủng lỗ chỗ.'],['Ben','Some hungry sparrows had breakfast here!','Có mấy chú chim sẻ đói bụng vừa ăn sáng ở đây!']]},
 {t:'lam',n:'Ôn: seed, sprout, plant',bg:T,cast:[],props:[A('mam','chau-mam',20,4,{w:14}),A('cay','chau-cay',50,4,{w:14}),A('hat','chau-hat',80,4,{w:14})],
  do:{k:'pick',opts:['mam','cay','hat'],sk:SK.pl5,lab:[['That is the sprout.','Đó là mầm.'],['That is the plant.','Đó là cây.'],['That is the seed.','Đó là hạt.']],rounds:[
   {ok:'hat',c:'stages:first',ask:['Ben plants one more seed. Which pot has only a *seed*?','Ben gieo thêm một hạt nữa. Chậu nào mới chỉ có “seed”, hạt?'],pr:['You found the seed!','Con tìm ra hạt rồi!']},
   {ok:'mam',c:'stages:after',ask:['What comes after the seed?','Sau hạt là gì?'],pr:['After the seed comes the sprout!','Sau hạt là mầm!']},
   {ok:'cay',c:'stages:after',ask:['And after the sprout?','Còn sau mầm?'],pr:['Seed, sprout, plant!','Hạt, mầm, cây!']}]}},
 {t:'doc',n:'Na: làm một bạn bù nhìn thân thiện',bg:G,cast:[...KIDS],props:[pip(52,'pip'),A('s1','h-tron',66,4,{w:8}),A('s2','h-vuong',76,4,{w:8}),A('s3','h-tam-giac',86,4,{w:9})],
  say:[['Na','Let’s make a scarecrow: a friendly one!','Mình làm một bạn bù nhìn đi: một bạn bù nhìn thân thiện!'],['C','In the shed are the old shape boards.','Trong kho còn mấy tấm ván hình ngày trước.']]},
 {t:'lam',n:'Ôn Unit 1 và Unit 2: tên hình, hình nào không có góc',bg:T,cast:[],props:[A('tron','h-tron',13,4,{w:14}),A('vuong','h-vuong',35,4,{w:14}),A('tg','h-tam-giac',57,4,{w:16}),A('cn','h-chu-nhat',83,4,{w:26})],
  do:{k:'pick',opts:['tron','vuong','tg','cn'],sk:SK.sh1,lab:[['That is a circle.','Đó là hình tròn.'],['That is a square.','Đó là hình vuông.'],['That is a triangle.','Đó là hình tam giác.'],['That is a rectangle.','Đó là hình chữ nhật.']],rounds:[
   {ok:'tg',c:'shape:triangle',ask:['Four boards for the scarecrow. Tap the *triangle*!','Bốn tấm ván để làm bù nhìn. Con chạm vào hình tam giác nhé!'],pr:['You found the triangle!','Con tìm ra hình tam giác rồi!']},
   {ok:'cn',c:'shape:rectangle',ask:['Which one is the *rectangle*?','Hình nào là hình chữ nhật?'],pr:['You found the rectangle!','Con tìm ra hình chữ nhật rồi!']},
   {ok:'tron',sk:SK.sh3,c:'shape:corners',ask:['Which shape has no corners?','Hình nào không có góc?'],pr:['The circle has no corners!','Hình tròn không có góc!']},
   {ok:'vuong',c:'shape:square',ask:['And tap the *square*!','Con chạm vào hình vuông nữa nhé!'],pr:['You found the square!','Con tìm ra hình vuông rồi!']}]}},
 {t:'lam',n:'Mới: ghép bù nhìn từ bốn hình',bg:T,guide:1,de:'bốn tấm hình ghép chồng lên cái cọc thành bù nhìn',cast:[],props:[A('coc','coc',18,4,{w:2.4,z:1}),['zb','zone',18,9.1,10.8,{ar:1}],['za','zone',18,24.6,21.6,{ar:2.059}],['zh','zone',18,39.7,10.2,{ar:1}],['zt','zone',18,54.35,13.4,{ar:1.333}],
   A('cn','h-chu-nhat',46,4,{w:21.6,z:3,on:'*'}),A('vuong','h-vuong',91.5,4,{w:10.8,z:3,on:'*'}),A('tron','h-tron',79,4,{w:10.2,z:3,on:'*'}),A('tg','h-tam-giac',66,4,{w:13.4,z:3,on:'*'})],
  do:{k:'drag',items:[['vuong','zb'],['cn','za'],['tron','zh'],['tg','zt']],adj:{zt:['zh'],zh:['zt','za'],za:['zh','zb'],zb:['za']},spread:0,lift:0,sk:SK.sh6,c:'build:scarecrow',
   cmd:['Build the scarecrow from four shapes! Put each shape in its place.','Con ghép bù nhìn từ bốn tấm hình nhé! Hình nào đặt vào chỗ của hình đó.'],
   bad:{tg:['The triangle is the pointed hat, at the very top.','Hình tam giác là cái mũ nhọn, ở trên cùng.'],tron:['The circle is the head.','Hình tròn là cái đầu.'],vuong:['The square is the body.','Hình vuông là cái thân.'],cn:['The long rectangle makes the two arms.','Hình chữ nhật dài làm hai cánh tay.']},
   onPut:{tg:[['say','C','A triangle for the hat.','Hình tam giác làm mũ.',{gap:150}]],tron:[['say','C','A circle for the head.','Hình tròn làm đầu.',{gap:150}]],vuong:[['say','C','A square for the body.','Hình vuông làm thân.',{gap:150}]],cn:[['say','C','A rectangle for the arms.','Hình chữ nhật làm tay.',{gap:150}]]},
   pr:['You made a scarecrow from four shapes!','Con ghép được bù nhìn từ bốn hình rồi!']}},
 {t:'xem',n:'Cảnh hài: Polly sợ bù nhìn, chim sẻ thì đậu lên mũ',funny:1,bg:T,cast:[PL(48,{w:9,dir:'trai'})],props:[A('bn','bu-nhin',18,4,{w:21.6,z:1}),pip(74,'pip',{w:14}),A('chim','chim',106,50,{w:7,z:5,flip:1})],
  anim:[['fly','polly',36,4,500],['par',[['cls','polly','u5hop',600],['sfx','pop']]],['say','P','Aaah! Who is that?','Áaa! Ai thế kia?'],['fly','polly',92,4,700],
   ['par',[['fly','chim',18,66.5,900],['sfx','tweet']]],['say','C','The sparrow is not scared at all: it likes the hat!','Chim sẻ chẳng sợ chút nào: nó còn thích cái mũ nữa!'],
   ['par',[['art','pip','do/pip-vui'],['sfx','magic']]],['fly','chim',70,27,800],['par',[['sfx','achoo'],['cls','pip','u5hop',700],['fly','chim',40,60,500]]],['sfx','giggle']]},
 {t:'lam',n:'Mới: gọi tên hình đã dùng',bg:'co-tron',de:'bốn tấm hình ghép chồng lên cái cọc thành bù nhìn',cast:[],props:SC(50),
  do:{k:'pick',cards:[[SH.c],[SH.t],[SH.s],[SH.r]],rowAt:'top',sk:SK.sh6,lab:[['That is a circle.','Đó là hình tròn.'],['That is a triangle.','Đó là hình tam giác.'],['That is a square.','Đó là hình vuông.'],['That is a rectangle.','Đó là hình chữ nhật.']],rounds:[
   {ok:1,c:'shape:used',pre:[['cls','tg','u5hop',800]],ask:['Look at our scarecrow. What shape is the hat?','Con nhìn bạn bù nhìn xem. Cái mũ là hình gì?'],pr:['The hat is a triangle!','Cái mũ là hình tam giác!']},
   {ok:0,c:'shape:used',pre:[['cls','tron','u5hop',800]],ask:['What shape is the head?','Cái đầu là hình gì?'],pr:['The head is a circle!','Cái đầu là hình tròn!']},
   {ok:3,c:'shape:used',pre:[['cls','cn','u5hop',800]],ask:['What shape are the arms?','Hai cánh tay là hình gì?'],pr:['The arms are a rectangle!','Hai cánh tay là một hình chữ nhật!']},
   {ok:2,c:'shape:used',pre:[['cls','vuong','u5hop',800]],ask:['And the body?','Còn cái thân?'],pr:['The body is a square!','Cái thân là hình vuông!']}]}},
 {t:'doc',n:'Chim đậu trên bù nhìn, lá đậu yên ổn; khách mới tới',bg:G,cast:[...KIDS],props:[A('bn','bu-nhin',56,4,{w:18,z:1}),A('chim','chim',56,56,{w:6,z:3,on:'bn'}),A('to','to-nu',80,4,{w:15}),A('b1','bo-rua',93,6,{w:5})],
  say:[['C','Now the sparrows sit on the scarecrow, and the leaves are safe.','Giờ chim sẻ đậu trên bạn bù nhìn, lá đậu được yên.'],['Ben','Look: little insects have come to the bud!','Nhìn kìa: có mấy bạn côn trùng nhỏ tới thăm cái nụ!']]},
 {t:'lam',n:'Ôn: hai phần của 5 (bọ rùa trên hai chiếc lá)',bg:T,cast:[],props:[...LEAF,...BUG([22,31,64,73,82])],
  do:[{k:'pick',cards:[['num:6'],['num:4'],['num:5']],rowAt:'top',ok:2,sk:SK.grp3,c:'parts:2+3',ask:['Two ladybirds on this leaf, and three on that leaf. Two and three are parts of which number?','Lá này có hai bạn bọ rùa, lá kia có ba bạn. Hai và ba là hai phần của số mấy?'],
    lab:[['That is six. Count all the ladybirds!','Đó là số sáu. Con đếm hết các bạn bọ rùa xem!'],['That is four. Count all the ladybirds!','Đó là số bốn. Con đếm hết các bạn bọ rùa xem!'],null],pr:['Two and three are parts of five!','Hai và ba là hai phần của năm!']},
   {k:'pick',pre:[['mv','b1',55,13,700,{arc:14}],['sfx','pop']],cards:[['pair:1:4'],['pair:2:3'],['pair:3:2']],rowAt:'top',ok:0,sk:SK.grp3,c:'parts:1+4',ask:['One ladybird flies across! Which card shows the two parts now?','Một bạn bọ rùa bay sang lá bên kia! Thẻ nào vẽ đúng hai phần lúc này?'],
    lab:[null,['That card shows two and three. Count each leaf!','Thẻ đó là hai và ba. Con đếm từng chiếc lá xem!'],['That card shows three and two. Count each leaf!','Thẻ đó là ba và hai. Con đếm từng chiếc lá xem!']],pr:['One and four are parts of five, too!','Một và bốn cũng là hai phần của năm!']}]},
 {t:'lam',n:'Mới phụ: âm đầu của insect và ink; chữ i',bg:T,cast:[],props:[['bien','bien:',36,4,14],A('to','to-nu',70,4,{w:15}),A('b1','bo-rua',84,6,{w:6}),A('o1','ong',93,8,{w:6})],
  do:[{k:'pick',cards:[['do/tao'],['do/lo-muc']],rowAt:'top',ok:1,sk:SK.ph10,c:'ltr:i',ask:['A ladybird is an *insect*. Which one starts like insect: *apple*, or *ink*?','Bọ rùa là một loài “insect”, côn trùng. Từ nào bắt đầu giống “insect”: “apple” hay “ink”?'],
    lab:[['Insect, apple: they do not start the same.','“Insect”, “apple”: hai từ này bắt đầu không giống nhau.'],null],pr:['Insect, ink: they start the same!','“Insect”, “ink”: hai từ bắt đầu giống nhau!']},
   {k:'pick',cards:[['ltr:t'],['ltr:k'],['ltr:i']],rowAt:'top',ok:2,sk:SK.ph10,c:'ltr:i',ask:['Insect and ink start with *i*. Tap the letter *i*!','“Insect” và “ink” bắt đầu bằng chữ “i”. Con chạm vào chữ “i” nhé!'],
    lab:[['That letter is for table: it has a little bar.','Chữ đó là chữ đầu của “table”: nó có một nét ngang nhỏ.'],['That letter is for kite.','Chữ đó là chữ đầu của “kite”.'],null],pr:['You found the letter i!','Con tìm ra chữ “i” rồi!'],then:[['art','bien','bien:i'],['sfx','magic']]}]},
 {t:'lam',n:'Mới phụ: tô chữ i cho tấm biển mời côn trùng',bg:'bang-go',cast:[],props:[['bc','do/but-chi',64,62,5,{z:7,rot:20,on:'*'}]],
  do:{k:'write',ch:'i',at:[50,56],size:.86,mover:'bc',dx:1.5,sk:SK.wr10,c:'write:i',cmd:['Ben makes a sign: insects are welcome! Write *i*: the line first, then the dot.','Ben làm một tấm biển: mời các bạn côn trùng! Con viết chữ “i”: nét sổ trước, rồi tới dấu chấm.'],pr:['You wrote the letter i!','Con viết được chữ “i” rồi!']}},
 {t:'doc',n:'Tấm biển chữ i cắm cạnh cái nụ',bg:G,cast:[...KIDS],props:[pip(52,'pip'),['bien','bien:i',66,4,10],A('to','to-nu',82,4,{w:15})],
  say:[['C','The sign stands by the bud: i for insect.','Tấm biển cắm cạnh cái nụ: chữ “i” của “insect”.'],['Lam','Welcome, little insects!','Chào mừng các bạn côn trùng nhỏ!']]},
 {t:'xem',n:'Cảnh hài: Polly giẫm vào mực',funny:1,bg:T,cast:[['Ben',12,4,{w:15,pose:'chi-tay'}],PL(34,{w:9})],props:[A('muc','lo-muc',46,4,{w:9}),...[58,66,74,82].map((x,i)=>A('v'+(i+1),'vet-muc',x,4,{w:4.6,hide:1}))],
  anim:[['fly','polly',46,13,500],['par',[['sfx','splash'],['cls','muc','u5shake',500]]],['mv','polly',54,4,300],...[58,66,74,82].flatMap((x,i)=>[['par',[['mv','polly',x+4,4,260,{arc:4}],['show','v'+(i+1)],['sfx','tap']]]]),
   ['face','ben','surprised'],['say','Ben','Polly! Your feet are full of ink!','Polly ơi! Chân bạn dính đầy mực kìa!'],['say','P','Ink! Ink! Ink!','Mực! Mực! Mực!'],['sfx','giggle'],['face','ben','happy']]},
 {t:'doc',n:'Cái nụ to và xanh; Na tả bằng hai câu',bg:G,cast:[['Na',22,4,{w:15,pose:'chi-tay'}]],props:[pip(40,'pip-o'),A('to','to-nu-to',72,4,{w:17})],
  say:[['Na','This is a bud. It is big and green.','Đây là cái nụ. Nó to và xanh.']]},
 sign(G,['C','Page eight of the Plant Diary: our scarecrow.','Trang tám của Nhật ký cây: bạn bù nhìn.'],2),
]}; })();
