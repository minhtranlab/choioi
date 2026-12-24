/* MÀN 10 · Tiệc bên vịnh (Party at the Cove) — màn ôn: 6 trạm; 4 trạm luôn có (lượt lời · hình và chữ đầu · đếm lùi từ 10 · nhóm bằng nhau),
   2 trạm chọn theo dữ liệu của bé (những điều bé chọn sai nhiều nhất trong Màn 0–9; chưa có dữ liệu: nơi sống + đếm ra). Cuối: hát, "I feel proud.", túi hạt giống. */
(()=>{ const {A,pip,SK}=U4.H, N='vinh-chieu', T='chieu-tron', KIDS=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]], PG=['Polly',48,4,{w:8}], TEAM=[...KIDS,PG], MUM=['me','do/me-pip-vui',82,4,30,{z:2}], PIP=pip(62,'pip-vui',{w:12}), R5=[18,34,50,66,82], RX=[26,36.2,46.4,56.6,66.8];
 const POOL={
  home:{keys:['farm','pond','forest','ocean','home:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: bạn nào sống ở đâu',bg:T,cast:[],props:[['nt','do/nha-kho',11,9,17,{on:'*'}],['bi','do/the-bien',89,9,18,{on:'*'}],A('bo','bo',30,5,{w:10.5,z:4}),A('cua','cua',42,5,{w:9.6,z:4}),A('ngua','ngua',57,5,{w:11,z:4}),A('rua','rua',70,5,{w:10.4,z:4})],
   do:{k:'drag',items:[['bo','nt'],['cua','bi'],['ngua','nt'],['rua','bi']],at:{bo:[6,2],ngua:[17.4,2],cua:[84,2],rua:[94.4,2]},sk:SK.an3,c:'home:sort',cmd:['Party game: take each animal home. Farm, or ocean?','Trò của bữa tiệc: con đưa từng bạn về nhà. Nông trại hay biển?'],
    bad:{bo:['The cow lives on the farm.','Cô bò sống ở nông trại.'],ngua:['The horse lives on the farm.','Chú ngựa sống ở nông trại.'],cua:['The crab lives in the ocean.','Chú cua sống ở biển.'],rua:['The turtle lives in the ocean.','Bà rùa sống ở biển.']},pr:['You took every animal home!','Con đưa bạn nào về nhà bạn nấy rồi!']}})},
  give:{keys:['give:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: đếm ra 8 quả chuối',bg:T,de:'chú khỉ ngồi sau cái rổ',cast:[],props:[A('khi','khi',86,18,{w:13,z:1}),['ro','do/ro',86,3,24,{z:2,on:'*'}],['chuong','do/chuong',9,4,11,{z:3}],...[...Array(10).keys()].map(i=>['c'+(i+1),'do/chuoi',RX[i%5],i<5?4.4:19,7.4,{z:4,on:'*'}])],
   do:{k:'give',items:[...Array(10).keys()].map(i=>'c'+(i+1)),zone:'ro',bell:'chuong',n:8,per:5,spread:4,lift:9,rowUp:3.6,sk:SK.n10,c:'give:8',cmd:['The monkey wants *eight* bananas for the party. Give eight, then ring the bell!','Chú khỉ muốn *tám* quả chuối cho bữa tiệc. Con đưa tám quả, xong thì rung chuông nhé!'],
    few:['Not eight yet! Count, and give some more.','Chưa đủ tám đâu! Con đếm rồi cho thêm nhé.'],many:['Eight is enough! Now ring the bell.','Tám quả là đủ rồi! Giờ con rung chuông nhé.'],pr:['You gave the monkey eight bananas!','Con đưa chú khỉ đúng tám quả chuối!']}})},
  sound:{keys:['sound','name:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: ai kêu thế',bg:T,cast:[],props:[A('bo','bo',16,5,{w:19}),A('ech','ech',40,5,{w:12}),A('khi','khi',62,5,{w:12}),A('vit','vit-me',85,5,{w:13})],
   do:{k:'pick',opts:['bo','ech','khi','vit'],sk:SK.an2,lab:[['That is the cow.','Đó là cô bò.'],['That is the frog.','Đó là chú ếch.'],['That is the monkey.','Đó là chú khỉ.'],['That is the duck.','Đó là cô vịt.']],rounds:[
    {ok:'bo',c:'sound:cow',replay:1,pre:[['sfx','moo']],ask:['The friends sing! Who says moo?','Các bạn hát lên nào! Ai kêu “moo”?'],pr:['You found the cow!','Con tìm ra cô bò rồi!']},
    {ok:'vit',c:'sound:duck',replay:1,pre:[['sfx','quack']],ask:['Who says quack?','Ai kêu “quack”?'],pr:['You found the duck!','Con tìm ra cô vịt rồi!']},
    {ok:'khi',c:'name:monkey',ask:['And tap the monkey!','Con chạm vào chú khỉ nữa nhé!'],pr:['You found the monkey!','Con tìm ra chú khỉ rồi!']}]}})},
  first:{keys:['first','last'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: first, then, last',bg:T,cast:[],props:[A('rua','rua',20,5,{w:16}),A('ech','ech',50,5,{w:12}),A('chim','chim',80,5,{w:12})],
   do:{k:'order',ids:['chim','ech','rua'],sk:SK.pos5,c:'first3',cmd:['A race to the cake! First tap the bird, then the frog, last the turtle.','Thi chạy tới chỗ bánh! Trước tiên con chạm con chim, sau đó chú ếch, cuối cùng bà rùa.'],bad:['Not yet! First the bird, then the frog, last the turtle.','Chưa đúng! Trước tiên con chim, sau đó chú ếch, cuối cùng bà rùa.'],
    then:{chim:[['sfx','tweet'],['cls','chim','u4hop',500]],ech:[['sfx','ribbit'],['cls','ech','u4hop',500]],rua:[['sfx','soft'],['cls','rua','u4hop',500]]},pr:['First, then, last: you did it in order!','Trước tiên, sau đó, cuối cùng: con làm đúng thứ tự rồi!']}})},
  shape3:{keys:['shape3','around:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: ball, box, can',bg:T,cast:[],props:[['hop','do/hop-xanh',22,5,17],['bong','do/bong',50,5,15],['lon','do/lon-xanh',78,5,12]],
   do:{k:'pick',opts:['hop','bong','lon'],sk:SK.sh5,lab:[['That is a box.','Đó là cái hộp.'],['That is a ball.','Đó là quả bóng.'],['That is a can.','Đó là cái lon.']],rounds:[
    {ok:'hop',c:'shape3:box',ask:['Presents for Pip! Tap the box.','Quà cho Pip đây! Con chạm vào cái hộp nhé.'],pr:['You found the box!','Con tìm ra cái hộp rồi!']},
    {ok:'lon',c:'shape3:can',ask:['Tap the can!','Con chạm vào cái lon nhé!'],pr:['You found the can!','Con tìm ra cái lon rồi!']},
    {ok:'bong',c:'shape3:ball',ask:['And tap the ball!','Con chạm vào quả bóng nữa nhé!'],pr:['You found the ball!','Con tìm ra quả bóng rồi!']}]}})},
  add:{keys:['add:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: gộp 2 và 2',bg:T,cast:[],props:[...[14,26].map((x,i)=>['a'+(i+1),'do/banh',x,5,9]),...[70,82].map((x,i)=>['b'+(i+1),'do/banh',x,5,9])],
   do:{k:'count',ids:['a1','a2','b1','b2'],sk:SK.add3,c:'add:2+2',cmd:['Two cakes here, and two cakes there. Count them all!','Bên này hai cái bánh, bên kia hai cái. Con đếm tất cả nhé!'],pr:['Two and two make four!','Hai với hai là bốn!']}})},
  ltrs:{keys:['ltr:','write:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: chữ d, c, g, m',bg:T,cast:[],props:[A('vit','vit-me',50,5,{w:16})],
   do:{k:'pick',cards:[['ltr:d'],['ltr:c'],['ltr:g'],['ltr:m']],rowAt:'top',sk:SK.ph8,lab:[['That letter is for duck.','Chữ đó là chữ đầu của “duck”.'],['That letter is for cat.','Chữ đó là chữ đầu của “cat”.'],['That letter is for goose.','Chữ đó là chữ đầu của “goose”.'],['That letter is for monkey.','Chữ đó là chữ đầu của “monkey”.']],rounds:[
    {ok:0,c:'ltr:d',ask:['Name cards for the party! Which letter does *duck* start with?','Làm thẻ tên cho bữa tiệc nào! “Duck” bắt đầu bằng chữ nào?'],pr:['Duck starts with d!','“Duck” bắt đầu bằng chữ “d”!']},
    {ok:2,c:'ltr:g',pre:[['art','vit','do/ngong']],ask:['Which letter does *goose* start with?','“Goose” bắt đầu bằng chữ nào?'],pr:['Goose starts with g!','“Goose” bắt đầu bằng chữ “g”!']},
    {ok:1,c:'ltr:c',pre:[['art','vit','do/bo']],ask:['And which letter does *cow* start with?','Còn “cow” bắt đầu bằng chữ nào?'],pr:['Cow starts with c!','“Cow” bắt đầu bằng chữ “c”!']}]}})},
  hascan:{keys:['has','can','riddle'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: It has… It can…',bg:T,cast:[],props:[A('chim','chim',20,5,{w:14}),A('ca','ca',50,5,{w:15}),A('ech','ech',80,5,{w:13})],
   do:{k:'pick',opts:['chim','ca','ech'],sk:SK.an4,lab:[['The bird has wings, and it can fly.','Con chim có cánh và biết bay.'],['The fish has no legs, and it can swim.','Con cá không có chân và biết bơi.'],['The frog has four legs, and it can hop.','Chú ếch có bốn chân và biết nhảy.']],rounds:[
    {ok:'ech',c:'riddle',ask:['It has four legs, and it can hop. Who is it?','Nó có bốn chân và biết nhảy. Đó là ai?'],pr:['The frog has four legs, and it can hop!','Chú ếch có bốn chân và biết nhảy!']},
    {ok:'chim',c:'riddle',ask:['It has wings. It can fly. Who is it?','Nó có cánh. Nó biết bay. Đó là ai?'],pr:['The bird has wings, and it can fly!','Con chim có cánh và biết bay!']}]}})},
  order:{keys:['order'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: chạm số theo thứ tự 1–5',bg:T,cast:[],props:[3,1,5,2,4].map((n,i)=>['s'+n,'da:'+n,R5[i],5,12,{z:3}]),
   do:{k:'order',ids:[1,2,3,4,5].map(n=>'s'+n),keepMark:1,sk:SK.n12,c:'order:1-5',cmd:['The number stones! Tap them in order, from one to five.','Đá số đây! Con chạm theo thứ tự, từ một tới năm nhé.'],bad:['Look for the next number.','Con tìm số tiếp theo nhé.'],each:Object.fromEntries([1,2,3,4,5].map(n=>['s'+n,[cap(W[n])+'.',cap(VI_N[n])+'.']])),pr:['From one to five: in order!','Từ một tới năm: đúng thứ tự rồi!']}})},
  eat:{keys:['eat','move:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: ai ăn gì',bg:T,cast:[],props:[A('khi','khi',50,5,{w:15})],
   do:{k:'pick',cards:[['do/ca-rot'],['do/chuoi'],['do/ca']],rowAt:'top',sk:SK.an5,lab:[['Those are carrots.','Đó là cà rốt.'],['Those are bananas.','Đó là chuối.'],['That is a fish.','Đó là con cá.']],rounds:[
    {ok:1,c:'eat:monkey',ask:['Time to eat! What does the monkey eat?','Tới giờ ăn rồi! Chú khỉ ăn gì nhỉ?'],pr:['The monkey eats bananas!','Chú khỉ ăn chuối!']},
    {ok:0,c:'eat:rabbit',pre:[['art','khi','do/tho']],ask:['What does the rabbit eat?','Bạn thỏ ăn gì?'],pr:['The rabbit eats carrots!','Bạn thỏ ăn cà rốt!']},
    {ok:2,c:'eat:cat',pre:[['art','khi','do/meo']],ask:['And what does the cat eat?','Còn cô mèo ăn gì?'],pr:['The cat eats fish!','Cô mèo ăn cá!']}]}})},
  number:{keys:['numeral:','match:','before','after','count:','oneless','flash:','more'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: đếm 9 quả trứng, tìm số 9',bg:T,cast:[],props:[...Array(9).keys()].map(i=>['e'+(i+1),'do/trung',[29.6,39.8,50,60.2,70.4][i%5],i<5?4.4:19,6,{z:3}]),
   do:[{k:'count',ids:[...Array(9).keys()].map(i=>'e'+(i+1)),sk:'L2.M.NUM.06',c:'count:9',cmd:['So many eggs at the cove! Tap each one, and count.','Ở vịnh nhiều trứng quá! Con chạm vào từng quả và đếm nhé.'],pr:['You counted nine eggs!','Con đếm được chín quả trứng!']},
    {k:'pick',cards:[['num:6'],['num:9'],['num:8']],rowAt:'top',ok:1,sk:'L2.M.NUM.08',c:'match:9',ask:['Which number is nine?','Số nào là số chín?'],lab:[['That is six.','Đó là số sáu.'],null,['That is eight.','Đó là số tám.']],pr:['You found the number nine!','Con tìm ra số chín rồi!']}]})},
 };
 const ORDER=['home','give','sound','first','shape3','add','ltrs','hascan','order','eat','number'], group=c=>ORDER.find(g=>POOL[g].keys.some(k=>k.endsWith(':')?String(c).startsWith(k):(c===k||String(c).startsWith(k+':'))));
 const HEAD=[
 {t:'doc',n:'Buổi chiều ở Vịnh Dương Xỉ: mở tiệc',bg:N,go:1,cast:TEAM,props:[PIP,MUM],
  say:[['C','Evening at Fern Cove: a party for Pip!','Buổi chiều ở Vịnh Dương Xỉ: mở tiệc mừng Pip!'],['Lam','All our animal friends are here.','Các bạn thú của tụi mình tới đủ cả rồi.']]},
 {t:'lam',n:'Trạm 1 · lượt lời: từng bạn chào mẹ Pip',bg:N,cast:[['Lam',8,4,{w:15}],['Na',27,4,{w:15}],['Ben',46,4,{w:15}]],props:[PIP,MUM],
  do:[{k:'tap',ids:['lam','na','ben'],sk:SK.ls6,c:'turn',cmd:['Say hello to Pip’s mum, one at a time. Tap a friend!','Từng bạn chào mẹ Pip nhé. Con chạm vào một bạn!'],
    each:{lam:['My turn: hello, I am Lam.','Tới lượt cháu: cháu chào cô, cháu là Lam.','Lam'],na:['My turn: hello, I am Na.','Tới lượt cháu: cháu chào cô, cháu là Na.','Na'],ben:['My turn: hello, I am Ben.','Tới lượt cháu: cháu chào cô, cháu là Ben.','Ben']}},
   {k:'mic',who:'Na',model:['Hello, Pip’s mum!','Cháu chào mẹ của Pip ạ!'],kws:['hello','mum','pip'],x:60,b:87,sk:SK.ls6}]},
 {t:'lam',n:'Trạm 2 · hình và chữ đầu: thẻ tên cho khách',bg:T,cast:[],props:[A('khi','khi',50,5,{w:16})],
  do:{k:'pick',cards:[['ltr:d'],['ltr:m'],['ltr:g']],rowAt:'top',sk:SK.ph9,lab:[['That letter is for duck.','Chữ đó là chữ đầu của “duck”.'],['That letter is for monkey.','Chữ đó là chữ đầu của “monkey”.'],['That letter is for goat.','Chữ đó là chữ đầu của “goat”.']],rounds:[
   {ok:1,c:'pic2ltr',ask:['Every guest gets a name card. Which letter does *monkey* start with?','Khách nào cũng có thẻ tên. “Monkey” bắt đầu bằng chữ nào?'],pr:['Monkey starts with m!','“Monkey” bắt đầu bằng chữ “m”!']},
   {ok:2,c:'pic2ltr',pre:[['art','khi','do/de']],ask:['Which letter does *goat* start with?','“Goat” bắt đầu bằng chữ nào?'],pr:['Goat starts with g!','“Goat” bắt đầu bằng chữ “g”!']},
   {ok:0,c:'pic2ltr',pre:[['art','khi','do/cho']],ask:['And which letter does *dog* start with?','Còn “dog” bắt đầu bằng chữ nào?'],pr:['Dog starts with d!','“Dog” bắt đầu bằng chữ “d”!']}]}},
 {t:'lam',n:'Trạm 2b · tô chữ m lên thẻ tên của khỉ',bg:'bang-go',cast:[],props:[['bc','do/but-chi',24,40,5,{z:7,rot:20,on:'*'}]],
  do:{k:'trace',path:U4.glyPath('m',50,45,96),mover:'bc',dx:1.5,col:'#3A1B49',keepLine:1,sk:SK.wr8,c:'write:m',cmd:['Write the monkey’s letter on its name card: *m*!','Con viết chữ của chú khỉ lên thẻ tên nhé: chữ “m”!'],pr:['You wrote the letter m!','Con viết được chữ “m” rồi!']}},
 {t:'lam',n:'Trạm 3 · đếm lùi từ 10 để mở nhạc',bg:T,cast:[],props:[...[10,9,8,7,6].map((n,i)=>['s'+n,'da:'+n,R5[i],21,11,{z:3}]),...[5,4,3,2,1].map((n,i)=>['s'+n,'da:'+n,R5[i],4.4,11,{z:3}])],
  do:{k:'order',ids:[10,9,8,7,6,5,4,3,2,1].map(n=>'s'+n),keepMark:1,sk:SK.n11,c:'back:10',cmd:['Count back from ten to start the music! Tap ten, then nine, and on down to one.','Mình đếm lùi từ mười để mở nhạc nhé! Con chạm số mười, rồi chín, cứ thế tới một.'],
   bad:['Count back: ten, nine, eight, and on down.','Đếm lùi nhé: mười, chín, tám, cứ thế đi xuống.'],each:Object.fromEntries([1,2,3,4,5,6,7,8,9,10].map(n=>['s'+n,[cap(W[n])+'!',cap(VI_N[n])+'!']])),
   pr:['Ten down to one: music!','Từ mười về một: mở nhạc nào!']}},
 {t:'lam',n:'Trạm 4 · nhóm bằng nhau: chia 6 cái bánh ra hai đĩa',bg:T,cast:[],props:[['p1','do/dia',12,3,21,{z:2}],['p2','do/dia',88,3,21,{z:2}],...[...Array(6).keys()].map(i=>['b'+(i+1),'do/banh',[34.6,44.8,55,65.2][i%4]+(i>3?10.2:0),i<4?4.4:19,7,{z:4,on:'*'}])],
  do:{k:'share',items:[1,2,3,4,5,6].map(i=>'b'+i),plates:['p1','p2'],names:[['Plate one','Đĩa số một'],['Plate two','Đĩa số hai']],lift:5,spread:5.4,numUp:22,sk:SK.grp2,c:'groups:2x3',
   cmd:['Six cakes, two plates. Make two equal groups!','Sáu cái bánh, hai cái đĩa. Con chia thành hai nhóm bằng nhau nhé!'],pr:['Two equal groups of three!','Hai nhóm bằng nhau, mỗi nhóm ba cái!']}},
 ];
 const TAIL=[
 {t:'lam',n:'Hát: Old MacDonald Had a Farm',bg:N,cast:TEAM,props:[PIP,MUM],
  do:{k:'body',ms:12500,cmd:['Sing and dance with us!','Con hát và nhảy cùng cả đội nhé!'],
   anim:[['par',[['seq',[['say','C','Old MacDonald had a farm, E-I-E-I-O!','“Old MacDonald had a farm, E-I-E-I-O!”',{gap:0}],['say','C','And on that farm he had a cow: moo, moo!','“And on that farm he had a cow: moo, moo!”',{gap:0}]]],
     ['seq',[1,2,3,4,5,6].map(i=>['seq',[['par',[['cls','lam','u4hop',500],['cls','na','u4hop',500],['cls','ben','u4hop',500],['cls','pip','u4hop',500]]],['wait',900],...(i===5?[['sfx','moo']]:[])]])]]]],
   pr:['You sang and danced with everyone!','Con hát và nhảy cùng mọi người rồi!']}},
 {t:'lam',n:'Nói: I feel proud.',bg:N,cast:[['Lam',14,4,{w:18,f:'proud'}],['Na',32,4,{w:15}]],props:[PIP,MUM],
  say:[['Lam','We took Pip home, and I feel proud.','Tụi mình đưa được Pip về nhà, mình thấy tự hào.']],
  do:{k:'mic',who:'Lam',model:['I feel proud.','Mình thấy tự hào.'],kws:['proud','feel'],x:50,b:87,sk:'L2.E.LS.03'}},
 {t:'doc',n:'Mẹ Pip tặng một túi hạt giống',bg:N,cast:TEAM,props:[PIP,MUM,['hat','do/hat',22,12,6.4,{z:4,on:'na'}]],
  say:[['C','Pip’s mum gives the team a bag of seeds from the cove.','Mẹ Pip tặng cả đội một túi hạt giống của vịnh.'],['Na','We will plant them at the Playground!','Tụi mình sẽ gieo ở Sân chơi!']]},
 {t:'lam',n:'Ảnh cả nhà Pip vào sổ, bé ký chữ đầu của tên',bg:N,cast:[['Ben',10,4,{w:15,pose:'cam-do'}],['Na',25,4,{w:15}],['Lam',40,4,{w:15}]],props:[['so','do/so-manh-moi',10,14,7.5,{z:4,on:'ben'}],PIP,MUM],
  say:[['C','Ben puts a photo of Pip’s family in the Friends Book.','Ben dán ảnh cả nhà Pip vào Sổ Bạn Thú.']],do:{k:'sign'}},
 {t:'xem',n:'Đom đóm bay lên, Pip ngủ bên mẹ',bg:N,cast:TEAM,props:[['pip','do/pip-vui',62,4,12,{z:3}],MUM,['f1','do/phao-hoa',24,74,10,{hide:1,z:1}],['f2','do/phao-hoa',50,72,13,{hide:1,z:1}],['f3','do/phao-hoa',74,76,9,{hide:1,z:1}]],
  anim:[['par',[['sfx','firework'],['show','f1']]],['wait',500],['par',[['sfx','firework'],['show','f2']]],['wait',500],['par',[['sfx','firework'],['show','f3']]],['wait',700],['say','C','Pip yawns, and curls up next to mum.','Pip ngáp rồi cuộn mình nằm cạnh mẹ.'],
   ['par',[['hide','f1'],['hide','f2'],['hide','f3'],['art','pip','do/pip-ngu']]],['sfx','snore'],['wait',800],['say','C','Good night, Pip: you are home.','Chúc Pip ngủ ngon: Pip về nhà rồi.']],end:[['pip',null,null,{art:'do/pip-ngu'}]]},
 {t:'doc',n:'Hẹn gặp lại',bg:N,cast:TEAM,props:[['pip','do/pip-ngu',62,4,12,{z:3}],MUM],
  say:[['Ben','Pip will come and play again soon.','Pip sẽ sớm quay lại chơi với tụi mình.'],['C','And what will grow from the seeds?','Còn túi hạt giống kia sẽ mọc lên cây gì nhỉ?']]},
 ];
U4.L[10]={key:'tiec',en:'Party at the Cove',vi:'Tiệc bên vịnh',bg0:'vinh-chieu',
 clue:['do/me-pip-vui','A photo for the Friends Book: Pip’s family!','Tấm ảnh dán vào Sổ Bạn Thú: cả nhà Pip!'],
 bye:[['C','See you soon, Pip!','Hẹn sớm gặp lại nhé, Pip!']],
 pool:ORDER,
 /** the two more stations: what this child got wrong most often (all=true: every station, for the lists of lines) */
 build(L,all){ if(U4.q&&U4.q.get('tram')==='all') all=true; const miss={}; try{ for(const a of (u4S().att||[]).slice(-500)) if(!a.ok){ const g=group(a.c); if(g) miss[g]=(miss[g]||0)+1 } }catch(e){}
  const by=ORDER.slice().sort((a,b)=>(miss[b]||0)-(miss[a]||0)||ORDER.indexOf(a)-ORDER.indexOf(b)), pick=all?ORDER:by.slice(0,2);
  L.chosen=pick; L.miss=miss; L.pages=[...HEAD,...pick.map((g,i)=>{ const P=POOL[g].page(); P.n=(all?'':'Trạm '+(5+i)+' · ')+P.n; P.station=g; return P }),...TAIL] },
 pages:[] }; U4.L[10].build(U4.L[10]); })();
