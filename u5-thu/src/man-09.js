/* MÀN 9 · Tiệc vườn (The Garden Party) — màn ôn theo dữ liệu của bé
   Trạm luôn có: tả tranh bằng hai câu (LS.07) · hình và chữ đầu trong o, n, k, i, rồi tô chữ k · hai phần của 5 · mẫu AB (dây cờ) · "I feel proud" · tô cả tên mình (WR.07).
   2 trạm chọn theo dữ liệu của bé trong 10 nhóm (những điều bé chọn sai nhiều nhất ở Màn 0–8; chưa có dữ liệu: "cây cần gì" + "số còn thiếu").
   Kết: sáu chậu hướng dương con lên mầm, Pip sắp phải về, vịnh thì xa, chậu thì nặng: "How will we get there?" (chỗ nối sang Unit 6). */
(()=>{ const {A,PL,SK,sign,pip}=U5.H, N='goc-vuon-chieu', T='goc-vuon-chieu-tron', KIDS=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]], HD=(x,o)=>A('to','huong-duong',x==null?80:x,4,{w:19,z:1,...(o||{})}), X5=[29.6,39.8,50,60.2,70.4];
 const FL=[14,26.4,38.8,51.2,63.6,76], OL='stroke="#3A1B49" stroke-width="3" stroke-linejoin="round"';
 const SH={c:`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="22" fill="#FFE8C9" ${OL}/></svg>`,t:`<svg viewBox="0 0 60 60"><path d="M30 8 L54 50 H6Z" fill="#F4C95D" ${OL}/></svg>`,s:`<svg viewBox="0 0 60 60"><rect x="10" y="10" width="40" height="40" fill="#5BA7E0" ${OL}/></svg>`};
 const POOL={
  needs:{keys:['need:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: cây cần gì',bg:T,cast:[],props:[A('chau','chau-cay',50,4,{w:15})],
   do:[{k:'pick',cards:[['do/binh-tuoi'],['do/banh'],['do/chuong']],rowAt:'top',ok:0,sk:SK.pl2,c:'need:water',ask:['Party game: what does a thirsty plant need?','Trò của bữa tiệc: cây đang khát thì cần gì?'],lab:[null,['That is a cake. A thirsty plant needs water.','Đó là cái bánh. Cây khát thì cần nước.'],['That is a bell. A thirsty plant needs water.','Đó là cái chuông. Cây khát thì cần nước.']],pr:['A plant needs water!','Cây cần nước!']},
    {k:'pick',cards:[['do/ca'],['do/dat'],['do/mat-troi']],rowAt:'top',ok:2,sk:SK.pl2,c:'need:sun',ask:['And what does it need from the sky?','Còn trên trời, cây cần gì?'],lab:[['That is a fish. A plant needs sun.','Đó là con cá. Cây cần nắng.'],['That is soil: a plant needs it too, but it is not in the sky.','Đó là đất: cây cũng cần đất, nhưng đất đâu có ở trên trời.'],null],pr:['A plant needs sun!','Cây cần nắng!']}]})},
  missing:{keys:['missing:','order:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: thiếu số nào',bg:T,cast:[],props:[...[14,32,50,68,86].map((x,i)=>A('c'+(i+1),'chau-mam',x-3,4,{w:9})),...[14,32,50,68,86].map((x,i)=>['t'+(i+1),'tag:'+[4,5,6,7,8][i],x+4,3,5.4,{hide:i===2}])],
   do:[{k:'pick',cards:[['num:9'],['num:6'],['num:3']],rowAt:'top',ok:1,sk:SK.n14,c:'missing:4-8',ask:['The baby pots get tags: four, five, then seven, eight. Which number is missing?','Mấy chậu cây con được gắn thẻ: bốn, năm, rồi tới bảy, tám. Thiếu số nào nhỉ?'],
     lab:[['Nine comes after eight. Count on: four, five…','Số chín đứng sau số tám. Con đếm tiếp nhé: bốn, năm…'],null,['Three comes before four. Count on: four, five…','Số ba đứng trước số bốn. Con đếm tiếp nhé: bốn, năm…']],pr:['Six is missing!','Thiếu số sáu!'],then:[['show','t3'],['sfx','pop']]},
    {k:'pick',pre:[['par',[...[6,7,8,9,10].map((n,i)=>['art','t'+(i+1),'tag:'+n]),['hide','t4'],['sfx','magic']]]],cards:[['num:9'],['num:5'],['num:7']],rowAt:'top',ok:0,sk:SK.n14,c:'missing:6-10',ask:['New tags: six, seven, eight, then ten. Which number is missing?','Thẻ mới đây: sáu, bảy, tám, rồi tới mười. Thiếu số nào nhỉ?'],
     lab:[null,['Five comes before six. Count on: six, seven, eight…','Số năm đứng trước số sáu. Con đếm tiếp nhé: sáu, bảy, tám…'],['Seven is there already. Count on: six, seven, eight…','Số bảy có rồi. Con đếm tiếp nhé: sáu, bảy, tám…']],pr:['Nine is missing!','Thiếu số chín!'],then:[['show','t4'],['sfx','pop']]}]})},
  vocab:{keys:['word:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: seed, soil, pot',bg:T,cast:[],props:[A('chau','chau',20,5,{w:15}),A('hat','hat-to',50,5,{w:9}),A('dat','dat',80,5,{w:17})],
   do:{k:'pick',opts:['chau','hat','dat'],sk:SK.pl2,lab:[['That is the pot.','Đó là cái chậu.'],['That is the seed.','Đó là hạt.'],['That is the soil.','Đó là đất.']],rounds:[
    {ok:'hat',c:'word:seed',ask:['Party game: tap the *seed*!','Trò của bữa tiệc: con chạm vào “seed”, hạt nhé!'],pr:['You found the seed!','Con tìm ra hạt rồi!']},
    {ok:'dat',c:'word:soil',ask:['Tap the *soil*!','Con chạm vào “soil”, đất nhé!'],pr:['You found the soil!','Con tìm ra đất rồi!']},
    {ok:'chau',c:'word:pot',ask:['And tap the *pot*!','Con chạm vào “pot”, cái chậu nữa nhé!'],pr:['You found the pot!','Con tìm ra cái chậu rồi!']}]}})},
  parts:{keys:['part:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: flower, leaf, stem, root',bg:T,de:'cây hướng dương gồm bốn bộ phận nối liền nhau',cast:[],props:[['re','do/bp-re',50,3,30,{z:1}],['than','do/bp-than',50,22,4.6,{z:2,on:'re'}],['la','do/bp-la',60,36,16,{z:3,on:'than'}],['hoa','do/dau-hoa',50,52,24,{z:4,on:'than'}]],
   do:{k:'pick',opts:['hoa','la','than','re'],sk:SK.pl1,lab:[['That is the flower.','Đó là bông hoa.'],['That is the leaf.','Đó là cái lá.'],['That is the stem.','Đó là cái thân.'],['That is the root.','Đó là cái rễ.']],rounds:[
    {ok:'re',c:'part:root',ask:['Party game: where is the *root*?','Trò của bữa tiệc: “root”, cái rễ, ở đâu?'],pr:['You found the root!','Con tìm ra cái rễ rồi!']},
    {ok:'la',c:'part:leaf',ask:['Tap the *leaf*!','Con chạm vào “leaf”, cái lá nhé!'],pr:['You found the leaf!','Con tìm ra cái lá rồi!']},
    {ok:'than',c:'part:stem',ask:['And tap the *stem*!','Con chạm vào “stem”, cái thân nữa nhé!'],pr:['You found the stem!','Con tìm ra cái thân rồi!']}]}})},
  nolight:{keys:['pl3:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: cây nào thiếu nước, cây nào thiếu nắng',bg:T,cast:[],props:[A('vang','chau-cay-vang',20,4,{w:15}),A('xanh','chau-cay',50,4,{w:15}),A('ru','chau-cay-ru',80,4,{w:15})],
   do:{k:'pick',opts:['vang','xanh','ru'],sk:SK.pl3,lab:[['That plant is pale and thin.','Cây đó vàng và gầy.'],['That plant is green and strong.','Cây đó xanh và khoẻ.'],['That plant droops.','Cây đó rũ xuống.']],rounds:[
    {ok:'ru',c:'pl3:which',ask:['Party game: which plant had no water?','Trò của bữa tiệc: cây nào thiếu nước?'],pr:['No water: the plant droops!','Thiếu nước thì cây rũ xuống!']},
    {ok:'vang',c:'pl3:which',ask:['And which plant had no sun?','Còn cây nào thiếu nắng?'],pr:['No sun: the plant is pale and thin!','Thiếu nắng thì cây vàng và gầy!']}]}})},
  stages:{keys:['stages:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: seed, sprout, plant',bg:T,cast:[],props:[A('mam','tr-mam',22,3,{w:20}),A('cay','tr-cay',50,3,{w:20}),A('hat','tr-hat',78,3,{w:20})],
   do:{k:'order',ids:['hat','mam','cay'],keepMark:1,sk:SK.pl5,c:'stages:order',cmd:['Party game: how does a plant grow? Tap the pages in order.','Trò của bữa tiệc: cái cây lớn lên thế nào? Con chạm các trang theo thứ tự nhé.'],bad:['Think: what was there at the very start?','Con nghĩ xem: lúc đầu tiên thì có gì?'],
    each:{hat:['First, a seed.','Trước tiên là hạt.'],mam:['Then, a sprout.','Sau đó là mầm.'],cay:['Last, a plant.','Cuối cùng là cây.']},pr:['Seed, sprout, plant!','Hạt, mầm, cây!']}})},
  record:{keys:['new:','draw:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: hôm nay có gì mới',bg:T,de:'vùng chạm nằm trên bông hoa và cái chậu',cast:[],props:[A('trang','tr-nu',16,4,{w:22,rot:-4}),A('to','huong-duong',56,4,{w:19}),['zh','@',56,54,14,{ar:1}],['zc','@',56,5,14,{ar:1.1}],A('binh','binh-tuoi',86,5,{w:14})],
   do:{k:'pick',opts:['zh','zc','binh'],ok:'zh',sk:SK.pl4,c:'new:flower',ask:['Here is the page with the bud, and here is the plant today. Tap the new thing!','Đây là trang nhật ký có cái nụ, còn đây là cái cây hôm nay. Con chạm vào thứ mới có nhé!'],
    lab:[null,['The pot was there before.','Cái chậu thì trước đó đã có rồi.'],['The watering can was there before.','Bình tưới thì trước đó đã có rồi.']],pr:['The flower is new!','Bông hoa là thứ mới!']}})},
  more:{keys:['more:','less:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: số nào nhiều hơn, ít hơn',bg:T,cast:[],props:[HD(50)],
   do:[{k:'pick',cards:[['num:7'],['num:9']],rowAt:'top',ok:1,sk:SK.n13,c:'more:9v7',ask:['Party game: which number is *more*, seven or nine?','Trò của bữa tiệc: số nào *nhiều* hơn, bảy hay chín?'],lab:[['Seven is less than nine.','Bảy thì ít hơn chín.'],null],pr:['Nine is more than seven!','Chín thì nhiều hơn bảy!']},
    {k:'pick',cards:[['num:2'],['num:5']],rowAt:'top',ok:0,sk:SK.n13,c:'less:2v5',ask:['And which is *less*: two, or five?','Còn số nào *ít* hơn: hai hay năm?'],lab:[null,['Five is more than two.','Năm thì nhiều hơn hai.']],pr:['Two is less than five!','Hai thì ít hơn năm!']}]})},
  split:{keys:['split:','share:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: tách 4 hạt theo hai cách',bg:T,cast:[],props:[A('d1','dia',12,4,{w:19,z:1}),A('d2','dia',88,4,{w:19,z:1}),...[34.4,44.8,55.2,65.6].map((x,i)=>A('h'+(i+1),'hat-hd',x,5,{w:6,z:3,on:'*'}))],
   do:{k:'split',items:['h1','h2','h3','h4'],zones:['d1','d2'],ways:2,lift:2,spread:3.6,numUp:14,sk:SK.add4,c:'split:4',cmd:['Party game: four sunflower seeds, two plates. Put some on each plate!','Trò của bữa tiệc: bốn hạt hướng dương, hai cái đĩa. Con bỏ vào mỗi đĩa vài hạt nhé!'],
    more:['Now split the four seeds another way!','Giờ con chia bốn hạt theo một cách khác nhé!'],same:['That is the same as before. Try another way!','Cách này giống lúc nãy rồi. Con thử cách khác nhé!'],empty:['One plate is empty! Put some on each plate.','Có một cái đĩa chưa có gì! Đĩa nào cũng phải có hạt nhé.'],pr:['You split four in two ways!','Con tách bốn theo hai cách rồi!']}})},
  shapes:{keys:['shape:','build:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: bù nhìn làm từ hình gì',bg:T,cast:[],props:[A('bn','bu-nhin',50,4,{w:21.6})],
   do:{k:'pick',cards:[[SH.s],[SH.c],[SH.t]],rowAt:'top',sk:SK.sh6,lab:[['That is a square.','Đó là hình vuông.'],['That is a circle.','Đó là hình tròn.'],['That is a triangle.','Đó là hình tam giác.']],rounds:[
    {ok:2,c:'shape:used',ask:['The scarecrow came to the party! What shape is its hat?','Bạn bù nhìn cũng tới dự tiệc! Cái mũ của bạn ấy là hình gì?'],pr:['The hat is a triangle!','Cái mũ là hình tam giác!']},
    {ok:1,c:'shape:used',ask:['What shape is its head?','Cái đầu là hình gì?'],pr:['The head is a circle!','Cái đầu là hình tròn!']},
    {ok:0,c:'shape:used',ask:['And its body?','Còn cái thân?'],pr:['The body is a square!','Cái thân là hình vuông!']}]}})},
 };
 const ORDER=['needs','missing','vocab','parts','nolight','stages','record','more','split','shapes'], group=c=>ORDER.find(g=>POOL[g].keys.some(k=>String(c).startsWith(k)));
 const HEAD=[
 {t:'doc',n:'Buổi chiều: tiệc vườn mừng bông hướng dương',bg:N,go:1,cast:[...KIDS,PL(50)],props:[pip(62,'pip-vui',{w:12}),HD(82)],
  say:[['C','Afternoon in the garden: a party for the sunflower, before Pip goes home!','Buổi chiều ở khu vườn: mở tiệc mừng bông hướng dương, trước khi Pip về nhà!'],['Lam','Every game is a garden game.','Trò nào cũng là trò làm vườn.']]},
 {t:'lam',n:'Trạm 1 · tả tranh: nghe Na tả, rồi bé tự tả hai câu',bg:T,cast:[['Na',9,4,{w:14}]],props:[A('cay','tr-cay',32,3,{w:19}),A('hoa','tr-hoa',56,3,{w:19}),A('bn','tr-bu-nhin',80,3,{w:19})],
  do:[{k:'tap',ids:['na'],cmd:['First game: Na tells about a picture. Tap Na, then tap the picture she tells about!','Trò đầu tiên: Na tả một bức tranh. Con chạm vào Na, rồi chạm vào bức tranh mà Na tả nhé!']},
   {k:'pick',opts:['cay','hoa','bn'],who:'Na',sk:SK.ls7,lab:[['That picture shows the bean plant.','Bức đó vẽ cây đậu.'],['That picture shows the sunflower.','Bức đó vẽ bông hướng dương.'],['That picture shows the scarecrow.','Bức đó vẽ bạn bù nhìn.']],rounds:[
    {ok:'bn',c:'tell:scarecrow',ask:['This is a scarecrow. It has a hat.','Đây là bạn bù nhìn. Bạn ấy có một cái mũ.'],pr:['Na told about the scarecrow!','Na tả bạn bù nhìn đấy!']},
    {ok:'cay',c:'tell:plant',ask:['This is a plant. It is green.','Đây là cái cây. Nó màu xanh.'],pr:['Na told about the plant!','Na tả cái cây đấy!']}]},
   {k:'mic',who:'Na',ask:['Your turn: tell about the sunflower! Tap the microphone.','Tới lượt con: con tả bông hướng dương nhé! Con chạm vào micro.'],model:['This is a sunflower. It is yellow.','Đây là bông hướng dương. Nó màu vàng.'],kws:['sunflower','yellow'],x:56,b:88,ms:6500,sk:SK.ls7}]},
 {t:'lam',n:'Trạm 2 · hình và chữ đầu: o, n, k, i',bg:T,cast:[],props:[A('pic','chia-khoa',50,5,{w:16})],
  do:{k:'pick',cards:[['ltr:i'],['ltr:k'],['ltr:o'],['ltr:n']],rowAt:'top',sk:SK.ph10,lab:[['That letter is for insect.','Chữ đó là chữ đầu của “insect”.'],['That letter is for kite.','Chữ đó là chữ đầu của “kite”.'],['That letter is for orange.','Chữ đó là chữ đầu của “orange”.'],['That letter is for nest.','Chữ đó là chữ đầu của “nest”.']],rounds:[
   {ok:1,c:'ltr:k',ask:['Every guest gets a letter card. Which letter does *key* start with?','Khách nào cũng có một thẻ chữ. “Key” bắt đầu bằng chữ nào?'],pr:['Key starts with k!','“Key” bắt đầu bằng chữ “k”!']},
   {ok:0,c:'ltr:i',pre:[['art','pic','do/lo-muc']],ask:['Which letter does *ink* start with?','“Ink” bắt đầu bằng chữ nào?'],pr:['Ink starts with i!','“Ink” bắt đầu bằng chữ “i”!']},
   {ok:3,c:'ltr:n',pre:[['art','pic','do/mui']],ask:['Which letter does *nose* start with?','“Nose” bắt đầu bằng chữ nào?'],pr:['Nose starts with n!','“Nose” bắt đầu bằng chữ “n”!']},
   {ok:2,c:'ltr:o',pre:[['art','pic','do/bach-tuoc']],ask:['And which letter does *octopus* start with?','Còn “octopus” bắt đầu bằng chữ nào?'],pr:['Octopus starts with o!','“Octopus” bắt đầu bằng chữ “o”!']}]}},
 {t:'lam',n:'Trạm 2b · tô chữ k lên thẻ của chiếc chìa khoá',bg:'bang-go',cast:[],props:[['bc','do/but-chi',68,70,5,{z:7,rot:20,on:'*'}]],
  do:{k:'write',ch:'k',at:[50,48],size:1,mover:'bc',dx:1.5,sk:SK.wr10,c:'write:k',cmd:['Write the first letter of *key* on its card!','Con viết chữ đầu của “key” lên tấm thẻ nhé!'],pr:['You wrote the letter k!','Con viết được chữ “k” rồi!']}},
 {t:'lam',n:'Trạm 3 · hai phần của 5: hạt hướng dương trên hai cái đĩa',bg:T,cast:[PL(6,{w:8})],props:[pip(95,'pip',{w:9}),A('d1','dia',27,4,{w:24,z:1}),A('d2','dia',71,4,{w:28,z:1}),A('h1','hat-hd',27,7,{w:5.4,z:3,on:'*'}),...[59,67,75,83].map((x,i)=>A('h'+(i+2),'hat-hd',x,7,{w:5.4,z:3,on:'*'}))],
  do:[{k:'pick',cards:[['num:5'],['num:3'],['num:4']],rowAt:'top',ok:0,sk:SK.grp3,c:'parts:1+4',ask:['One seed for Polly, and four seeds for Pip to take home. One and four are parts of which number?','Polly một hạt, còn bốn hạt để Pip mang về. Một và bốn là hai phần của số mấy?'],
    lab:[null,['That is three. Count all the seeds!','Đó là số ba. Con đếm hết các hạt xem!'],['That is four. Count all the seeds!','Đó là số bốn. Con đếm hết các hạt xem!']],pr:['One and four are parts of five!','Một và bốn là hai phần của năm!']},
   {k:'pick',pre:[['mv','h2',35,7,700,{arc:12}],['sfx','pop']],cards:[['pair:2:3'],['pair:3:2'],['pair:1:4']],rowAt:'top',ok:0,sk:SK.grp3,c:'parts:2+3',ask:['Polly takes one more! Which card shows the two parts now?','Polly lấy thêm một hạt nữa! Thẻ nào vẽ đúng hai phần lúc này?'],
    lab:[null,['That card shows three and two. Count each plate!','Thẻ đó là ba và hai. Con đếm từng đĩa xem!'],['That card shows one and four. Count each plate!','Thẻ đó là một và bốn. Con đếm từng đĩa xem!']],pr:['Two and three are parts of five, too!','Hai và ba cũng là hai phần của năm!']}]},
 {t:'lam',n:'Trạm 4 · mẫu AB: dây cờ vàng, xanh',bg:T,de:'lá cờ treo trên sợi dây',cast:[],props:[A('day','que-dai',45,30,{w:76,z:1}),...FL.map((x,i)=>A('f'+(i+1),i%2?'co-xanh':'co-vang',x,19,{w:9,z:2,on:'day',hide:i>3}))],
  do:{k:'pick',cards:[['do/co-vang'],['do/co-xanh']],rowAt:'top',sk:SK.so6,lab:[['That flag is yellow. Say the row again!','Lá cờ đó màu vàng. Con đọc lại cả hàng xem!'],['That flag is green. Say the row again!','Lá cờ đó màu xanh. Con đọc lại cả hàng xem!']],rounds:[
   {ok:0,c:'ab:next',ask:['Flags for the party: yellow, green, yellow, green… What comes next?','Cờ cho bữa tiệc: vàng, xanh, vàng, xanh… Tiếp theo là màu gì?'],pr:['Yellow comes next!','Tiếp theo là màu vàng!'],then:[['show','f5'],['sfx','pop']]},
   {ok:1,c:'ab:next',ask:['And then?','Rồi tới màu gì nữa?'],pr:['Green: the pattern goes on!','Màu xanh: mẫu cứ thế nối dài!'],then:[['show','f6'],['sfx','pop']]}]}},
 ];
 const TAIL=[
 {t:'lam',n:'Bài vè có động tác: I am a seed',bg:N,cast:[...KIDS],props:[pip(56,'pip-ngu',{w:13}),HD(82)],
  do:{k:'body',ms:9500,cmd:['Stand up, and do the seed rhyme with us!','Con đứng dậy, cùng cả đội đọc bài vè hạt giống nhé!'],
   anim:[['par',[['pose','lam','ngoi'],['pose','na','ngoi'],['pose','ben','ngoi']]],['say','C','I am a seed, small and round.','“I am a seed, small and round.”'],['par',[['pose','lam','dung'],['pose','na','dung'],['pose','ben','dung'],['art','pip','do/pip-ngoi']]],['say','C','I push up, up from the ground.','“I push up, up from the ground.”'],
    ['par',[['pose','lam','nhay'],['pose','na','nhay'],['pose','ben','nhay'],['art','pip','do/pip-vui'],['sfx','magic']]],['say','C','I am a plant: I reach for the sun!','“I am a plant: I reach for the sun!”']],pr:['You grew like a real plant!','Con lớn lên y như một cái cây thật!']}},
 {t:'lam',n:'Nói: I feel proud.',bg:N,cast:[['Lam',12,4,{w:15,f:'proud'}],['Na',28,4,{w:15}]],props:[pip(46,'pip-vui',{w:12}),HD(82)],
  say:[['Lam','We grew a garden, and I feel proud.','Tụi mình trồng được cả một khu vườn, mình thấy tự hào.']],
  do:{k:'mic',who:'Lam',model:['I feel proud.','Mình thấy tự hào.'],kws:['feel','proud'],x:56,b:88,sk:SK.ls3}},
 {t:'xem',n:'Sáu chậu hướng dương con đã lên mầm',bg:N,cast:[...KIDS],props:[pip(48,'pip-o',{w:11}),...[57.5,65,72.5,80,87.5,95].map((x,i)=>A('c'+(i+1),'chau-hat',x,4,{w:6.6}))],
  anim:[...[1,2,3,4,5,6].flatMap(i=>[['par',[['art','c'+i,'do/chau-mam'],['sfx','pop']]],['wait',180]]),['par',[['art','pip','do/pip-vui'],['sfx','pip'],['cls','pip','u5hop',900]]],
   ['say','C','The six little pots have sprouts already: a present for Pip’s mum.','Sáu cái chậu nhỏ đã lên mầm: quà tặng mẹ Pip.'],['say','Ben','Pip can take them home!','Pip mang về nhà được rồi!']]},
 {t:'doc',n:'Vịnh thì xa, chậu thì nặng: đi bằng gì?',bg:N,cast:[...KIDS],props:[pip(48,'pip',{w:11}),...[57.5,65,72.5,80,87.5,95].map((x,i)=>A('c'+(i+1),'chau-mam',x,4,{w:6.6}))],
  say:[['Na','Fern Cove is far away, and the pots are heavy.','Vịnh Dương Xỉ ở xa lắm, mà mấy cái chậu thì nặng.'],['C','How will we get there?','Mình tới đó bằng cách nào đây?']]},
 sign(N,['C','The last page of the Plant Diary: everyone by the sunflower.','Trang cuối của Nhật ký cây: cả đội bên bông hướng dương.'],'all'),
 ];
U5.L[9]={key:'tiec-vuon',en:'The Garden Party',vi:'Tiệc vườn',bg0:'goc-vuon-chieu',
 clue:['do/nk-9','The Plant Diary is full: here is its cover!','Cuốn Nhật ký cây đã đầy: đây là bìa của nó!'],
 bye:[['C','See you on the way to Fern Cove!','Hẹn gặp con trên đường tới Vịnh Dương Xỉ nhé!']],
 pool:ORDER,
 /** the two more stations: what this child got wrong most often (all=true: every station, for the lists of lines) */
 build(L,all){ if(U5.q&&U5.q.get('tram')==='all') all=true; const miss={}; try{ for(const a of (u5S().att||[]).slice(-500)) if(!a.ok){ const g=group(a.c); if(g) miss[g]=(miss[g]||0)+1 } }catch(e){}
  const by=ORDER.slice().sort((a,b)=>(miss[b]||0)-(miss[a]||0)||ORDER.indexOf(a)-ORDER.indexOf(b)), pick=all?ORDER:by.slice(0,2);
  L.chosen=pick; L.miss=miss; L.pages=[...HEAD,...pick.map((g,i)=>{ const P=POOL[g].page(); P.n=(all?'':'Trạm '+(5+i)+' · ')+P.n; P.station=g; return P }),...TAIL] },
 pages:[] }; U5.L[9].build(U5.L[9]); })();
