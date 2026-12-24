/* MÀN 10 · Tiệc picnic buổi tối ở Sân chơi (Pip's Party) — màn ôn: 6 trạm.
   4 trạm luôn có: số liền trước/liền sau · vẽ rồi kể · "Can I have ___, please?" · bốn chữ s a t p lẫn nhau.
   2 trạm chọn theo dữ liệu của bé (những điều bé chọn sai nhiều nhất trong Màn 0–9; chưa có dữ liệu: vị + ghép số với nhóm). Cuối: vè Pat-a-cake, "I feel proud". */
/* Bố cục: nền đêm hội (san-choi-toi) có sẵn dây đèn lồng treo ngang trời, phía trên hàng rào, phía dưới hàng thẻ chọn. Trang có đồ vật to để chạm dùng nền đêm trơn (san-choi-toi-tron). */
(()=>{ const N='san-choi-toi', T='san-choi-toi-tron', KIDS=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}]], PG=['Polly',38,4,{w:8}], TEAM=[...KIDS,PG], PIP=(art='pip-tiec')=>['pip','do/'+art,74,4,20,{z:3}];
 const BT=['bt','do/ban-tiec',54,4,22,{z:2}], BK=['bk','do/banh-kem',54,16.4,10,{on:'bt',z:4}];
 const TX=i=>6.8+9.6*i, S10=[1,2,3,4,5,6,7,8,9,10].map((n,i)=>['n'+n,'bang:'+n,TX(i),4,8.4,{on:'*',z:4}]);
 const W=['one','two','three','four','five','six','seven','eight','nine','ten'], V=['một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'], LAB10=W.map((w,i)=>['That is the number '+w+'.','Đó là số '+V[i]+'.']);
 const FACE=[['do/pip-yum'],['do/pip-chua'],['do/pip-man']], FLAB=[['That is Pip’s sweet face.','Đó là bộ mặt của Pip khi ăn ngọt.'],['That is Pip’s sour face.','Đó là bộ mặt của Pip khi ăn chua.'],['That is Pip’s salty face.','Đó là bộ mặt của Pip khi ăn mặn.']];
 // ---- the stations chosen by the child's own answers: one page for each group of ideas
 const POOL={
  taste:{keys:['sweet','sour','salty'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: vị (ngọt, chua, mặn)',bg:T,cast:[],props:[['ch','do/chanh',50,6,16,{on:'nen'}],['bk','do/mieng-banh',50,6,17,{on:'nen',hide:1}]],
   do:{k:'pick',cards:FACE,rowAt:'top',optCls:'big',sk:'L2.W.FOOD.03',lab:FLAB,rounds:[
    {ok:1,c:'sour',ask:['Lime juice for the party! Which face is the sour face?','Nước chanh cho bữa tiệc đây! Bộ mặt nào là bộ mặt chua?'],pr:['You found Pip’s sour face!','Con tìm ra bộ mặt chua của Pip rồi!']},
    {ok:0,c:'sweet',pre:[['hide','ch'],['show','bk']],ask:['And a slice of cake. Which face is the sweet face?','Còn đây là một miếng bánh kem. Bộ mặt nào là bộ mặt ngọt?'],pr:['You found Pip’s sweet face!','Con tìm ra bộ mặt ngọt của Pip rồi!']}]}})},
  match:{keys:['match:','numeral:','count:'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: ghép số với nhóm',bg:T,cast:[],props:[['k','nhom:8:do/nuoc-cam',50,6,46,{on:'nen'}]],
   do:{k:'pick',cards:[['num:6'],['num:8'],['num:10']],rowAt:'top',sk:'L2.M.NUM.08',rounds:[
    {ok:1,c:'match:8',ask:['Cups of juice for the party. Which number goes with this tray?','Đây là khay nước ép cho bữa tiệc. Số nào đi với khay này?'],lab:[['That is six. Count the cups!','Đó là số sáu. Con đếm lại số ly nhé!'],null,['That is ten. Count the cups!','Đó là số mười. Con đếm lại số ly nhé!']],pr:['You found it: eight cups, number eight!','Con tìm ra rồi: tám ly nước, số tám!']},
    {ok:2,c:'match:10',pre:[['art','k','nhom:10:do/banh-quy'],['sfx','pop']],ask:['And a tray of cookies. Which number goes with it?','Còn đây là một khay bánh quy. Số nào đi với khay này?'],lab:[['That is six. Count the cookies!','Đó là số sáu. Con đếm lại số bánh nhé!'],['That is eight. Count the cookies!','Đó là số tám. Con đếm lại số bánh nhé!'],null],pr:['You found it: ten cookies, number ten!','Con tìm ra rồi: mười cái bánh quy, số mười!']}]}})},
  texture:{keys:['crunchy','soft','juicy'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: giòn, mềm, mọng nước',bg:T,cast:[],props:[['cg','do/cha-gio',22,6,19,{on:'nen'}],['bk','do/mieng-banh',50,6,16,{on:'nen'}],['dh','do/dua-hau',78,6,19,{on:'nen'}]],
   do:{k:'pick',opts:['cg','bk','dh'],sk:'L2.W.FOOD.03',lab:[['A spring roll is crunchy.','Chả giò thì giòn.'],['A cake is soft.','Bánh kem thì mềm.'],['A watermelon is juicy.','Dưa hấu thì mọng nước.']],rounds:[
    {ok:'cg',c:'crunchy',ask:['Three party foods. Which one is crunchy?','Ba món của bữa tiệc đây. Cái nào giòn?'],pr:['You found the crunchy one: the spring roll!','Con tìm ra thứ giòn rồi: chả giò!']},
    {ok:'dh',c:'juicy',ask:['And which one is juicy?','Còn cái nào mọng nước?'],pr:['You found the juicy one: the watermelon!','Con tìm ra thứ mọng nước rồi: dưa hấu!']}]}})},
  sort:{keys:['sort','vegetable','drink','fruit'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: trái cây, rau củ, đồ uống',bg:N,cast:KIDS,props:[PIP()],
   do:{k:'pick',cards:[['do/ca-rot'],['do/nuoc-cam'],['do/tao']],rowAt:'top',sk:'L2.W.FOOD.02',lab:[['A carrot is a vegetable.','Cà rốt là rau củ.'],['Juice is a drink.','Nước ép là đồ uống.'],['An apple is a fruit.','Quả táo là trái cây.']],rounds:[
    {ok:0,c:'vegetable',ask:['Pip wants a vegetable. Which one is a vegetable?','Pip muốn ăn rau củ. Cái nào là rau củ?'],pr:['You found the vegetable: a carrot!','Con tìm ra rau củ rồi: cà rốt!']},
    {ok:1,c:'drink',ask:['And which one is a drink?','Còn cái nào là đồ uống?'],pr:['You found the drink: juice!','Con tìm ra đồ uống rồi: nước ép!']}]}})},
  compare:{keys:['more','fewer','same'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: bằng nhau, ít hơn',bg:T,cast:[],props:[['ka','nhom:6:do/dia-tron',50,40,34,{on:'nen'}],['kb','nhom:5:do/muong',26,5,40,{on:'nen'}],['kc','nhom:6:do/ly-nuoc',74,5,40,{on:'nen'}]],
   do:{k:'pick',opts:['kb','kc'],sk:'L2.M.SORT.05',rounds:[
    {ok:'kc',c:'same',ask:['Six plates on the top tray. Which tray has *the same*: the spoons, or the cups?','Khay trên có sáu cái đĩa. Khay nào có số món *bằng* số đĩa: muỗng, hay ly?'],lab:[['There are only five spoons: fewer than the plates.','Chỉ có năm cái muỗng: ít hơn số đĩa.'],null],pr:['You found it: six cups, the same as the plates!','Con tìm ra rồi: sáu cái ly, bằng số đĩa!']},
    {ok:'kb',c:'fewer',ask:['And which tray has *fewer* than the plates?','Còn khay nào có *ít hơn* số đĩa?'],lab:[null,['There are six cups: the same as the plates.','Có sáu cái ly: bằng số đĩa.']],pr:['You found it: fewer spoons than plates!','Con tìm ra rồi: muỗng ít hơn đĩa!']}]}})},
  oneless:{keys:['oneless:','onemore'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: bớt một',bg:T,cast:[],props:[['k','nhom:8:do/dau',50,6,46,{on:'nen'}]],
   do:{k:'pick',cards:[['num:9'],['num:7'],['num:8']],rowAt:'top',sk:'L2.M.ADD.02',rounds:[
    {ok:1,c:'oneless:8',pre:[['wait',400],['par',[['sfx','munch'],['art','k','nhom:7:do/dau']]]],ask:['Pip eats one strawberry. Eight, and one less: how many now?','Pip ăn mất một quả dâu. Tám bớt một còn mấy?'],lab:[['That is nine. Count the strawberries!','Đó là số chín. Con đếm lại số quả dâu nhé!'],null,['That is eight. One strawberry is gone now.','Đó là số tám. Giờ đã mất một quả rồi.']],pr:['You found it: eight, and one less, is seven!','Con tìm ra rồi: tám bớt một còn bảy!']}]}})},
  shape:{keys:['circle','square','triangle','rectangle','square:vs','rectangle:vs','sides'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: hình trong đồ ăn',bg:N,cast:KIDS,props:[PIP()],
   do:{k:'pick',cards:[['do/banh-quy'],['do/pho-mai'],['do/so-co-la']],rowAt:'top',sk:'L2.M.SHAPE.04',lab:[['The cookie is a circle.','Bánh quy có hình tròn.'],['The cheese is a triangle.','Miếng phô mai có hình tam giác.'],['The chocolate is a rectangle.','Thanh sô-cô-la có hình chữ nhật.']],rounds:[
    {ok:1,c:'triangle',ask:['Party snacks! Which one is a triangle?','Đồ ăn vặt của bữa tiệc đây! Món nào có hình tam giác?'],pr:['You found the triangle: the cheese!','Con tìm ra hình tam giác rồi: miếng phô mai!']},
    {ok:2,c:'rectangle',ask:['And which one is a rectangle?','Còn món nào có hình chữ nhật?'],pr:['You found the rectangle: the chocolate!','Con tìm ra hình chữ nhật rồi: thanh sô-cô-la!']}]}})},
  like:{keys:['like','dontlike'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: bạn thích món nào, không thích món nào',bg:T,cast:[['Na',12,4,{w:16}],['Ben',88,4,{w:16,dir:'trai'}]],props:[],
   do:{k:'pick',cards:[['do/banh-kem'],['do/hanh-tay']],rowAt:'top',optCls:'big',sk:'L2.W.FOOD.04',lab:[['That is a cake.','Đó là cái bánh kem: “cake”.'],['That is an onion.','Đó là củ hành tây: “onion”.']],rounds:[
    {ok:0,c:'like',replay:1,pre:[['pose','na','nhay',600],['say','Na','I like cake!','“I like cake!”']],ask:['Which one does Na like?','Na thích món nào?'],pr:['You found it: Na likes cake!','Con tìm ra rồi: Na thích bánh kem!']},
    {ok:1,c:'dontlike',replay:1,pre:[['face','ben','sad'],['say','Ben','I don’t like onion!','“I don’t like onion!”']],ask:['Which one does Ben not like?','Ben không thích món nào?'],pr:['You found it: Ben does not like onion!','Con tìm ra rồi: Ben không thích hành tây!']}]}})},
  names:{keys:['bread','egg','rice','chicken','orange','banana','grapes','apple','cake'],page:()=>({t:'lam',n:'Trạm theo dữ liệu: tên món ăn',bg:N,cast:KIDS,props:[PIP()],
   do:{k:'pick',cards:[['do/banh-mi'],['do/ga'],['do/trung']],rowAt:'top',sk:'L2.W.FOOD.01',lab:[['That is bread.','Đó là bánh mì: “bread”.'],['That is chicken.','Đó là thịt gà: “chicken”.'],['That is an egg.','Đó là quả trứng: “egg”.']],rounds:[
    {ok:1,c:'chicken',ask:['Party food! Find the chicken.','Đồ ăn của bữa tiệc đây! Con tìm “chicken” nhé.'],pr:['You found the chicken!','Con tìm ra “chicken” rồi: thịt gà!']},
    {ok:0,c:'bread',ask:['And where is the bread?','Còn “bread” ở đâu?'],pr:['You found the bread!','Con tìm ra “bread” rồi: bánh mì!']}]}})},
 };
 const ORDER=['taste','match','texture','sort','compare','oneless','shape','like','names'], group=c=>ORDER.find(g=>POOL[g].keys.some(k=>k.endsWith(':')?String(c).startsWith(k):c===k));
 const HEAD=[
 {t:'doc',n:'Tiệc tối ở Sân chơi',bg:N,go:1,cast:TEAM,props:[BT,BK,PIP()],
  say:[['C','Night at the Playground: the party begins!','Sân chơi buổi tối: bữa tiệc bắt đầu!'],['Lam','A party with Pip’s Menu!','Mở tiệc theo thực đơn của Pip!']]},
 {t:'doc',n:'Pip có mười món mình thích',bg:N,cast:TEAM,props:[BT,BK,['pip','do/pip-vui',74,4,20,{z:3}]],
  say:[['C','This morning, nobody knew what Pip likes to eat.','Sáng nay, chưa ai biết Pip thích ăn gì.'],['Ben','Now we have ten cards: let’s play!','Giờ mình có mười tấm thẻ rồi: chơi thôi!']]},
 {t:'lam',n:'Trạm 1 · số liền sau, số liền trước',bg:T,cast:[],props:S10,
  do:{k:'pick',opts:S10.map(q=>q[0]),sk:'L2.M.NUM.09',lab:LAB10,rounds:[
   {ok:'n8',c:'after:7',ask:['Game one! Which number comes after seven?','Trò thứ nhất! Số nào liền sau số bảy?'],pr:['You found it: eight comes after seven!','Con tìm ra rồi: số tám liền sau số bảy!']},
   {ok:'n3',c:'before:4',ask:['And which number comes before four?','Còn số nào liền trước số bốn?'],pr:['You found it: three comes before four!','Con tìm ra rồi: số ba liền trước số bốn!']}]}},
 {t:'lam',n:'Trạm 2 · vẽ bữa tiệc rồi kể',cast:[],props:[],
  do:[{k:'draw',area:[50,9,54,64],sk:'L2.E.WR.04',c:'draw',cmd:['Game two! Draw the party, then tap the green tick.','Trò thứ hai! Con vẽ bữa tiệc, rồi chạm vào dấu tích xanh nhé.'],pr:['You drew the party!','Con vẽ được cả bữa tiệc rồi!']},
   {k:'mic',model:['This is the party!','Đây là bữa tiệc!'],ask:['Now tap the microphone, and tell us about it!','Giờ con chạm vào micro rồi kể về bức tranh nhé!'],kws:[],x:88,b:60,ms:5200,sk:'L2.E.WR.04'}]},
 {t:'lam',n:'Trạm 3 · "Can I have ___, please?"',cast:[],props:[['bk','do/mieng-banh',22,6,16,{on:'nen'}],['nc','do/nuoc-cam',50,6,10,{on:'nen'}],['dh','do/dua-hau',78,6,19,{on:'nen'}]],
  do:{k:'like',items:[['bk','some cake','some cake'],['nc','some juice','some juice'],['dh','some watermelon','some watermelon']],frame:['Can I have {x}, please?','“Can I have {x}, please?”'],who:'Ben',kw:['have','please'],x:50,b:62,sk:'L2.W.FOOD.05',auto:1,
   cmd:['Game three! Ask for something at the table: tap one.','Trò thứ ba! Con xin một món trên bàn tiệc: con chạm vào một món nhé.'],end:[['Na','Here you are!','Của bạn đây!']]}},
 {t:'lam',n:'Trạm 4 · bốn chữ s a t p',bg:N,cast:[['Polly',10,4,{w:8,dir:'phai'}]],props:[['pip','do/pip-tiec',86,4,18,{z:3}]],
  do:{k:'pick',cards:[['chu:p'],['chu:t'],['chu:s'],['chu:a']],rowAt:'top',sk:'L2.E.PH.07',lab:[['That is the letter p, like Pip.','Đó là chữ “p” của “Pip”.'],['That is the letter t, like table.','Đó là chữ “t” của “table”.'],['That is the letter s, like sun.','Đó là chữ “s” của “sun”.'],['That is the letter a, like apple.','Đó là chữ “a” của “apple”.']],rounds:[
   {ok:2,c:'s:mix',ask:['Game four! Which letter does sun start with?','Trò thứ tư! “Sun” bắt đầu bằng chữ nào?'],pr:['You found it: sun starts with s!','Con tìm ra rồi: “sun” bắt đầu bằng chữ “s”!']},
   {ok:0,c:'p:mix',ask:['And Pip?','Còn “Pip”?'],pr:['You found it: Pip starts with p!','Con tìm ra rồi: “Pip” bắt đầu bằng chữ “p”!']},
   {ok:3,c:'a:mix',ask:['And apple?','Còn “apple”?'],pr:['You found it: apple starts with a!','Con tìm ra rồi: “apple” bắt đầu bằng chữ “a”!']},
   {ok:1,c:'t:mix',ask:['And tea?','Còn “tea”?'],pr:['You found it: tea starts with t!','Con tìm ra rồi: “tea” bắt đầu bằng chữ “t”!']}]}},
 ];
 const TAIL=[
 {t:'xem',n:'Cả đội vỗ tay đọc vè Pat-a-cake',bg:N,cast:[['Lam',8,4,{w:15,pose:'vo-tay'}],['Na',22,4,{w:15,pose:'vo-tay'}],['Ben',92,4,{w:15,dir:'trai',pose:'vo-tay'}],PG],props:[BT,BK,PIP()],
  anim:[['par',[['say','Na','Pat-a-cake, pat-a-cake, baker’s man, bake me a cake as fast as you can!','Na đọc vè làm bánh: “Pat-a-cake, pat-a-cake, baker’s man, bake me a cake as fast as you can!”'],['seq',[['wait',500],['sfx','clap'],['wait',600],['sfx','clap'],['wait',900],['sfx','clap'],['wait',600],['sfx','clap']]],['seq',[['wait',900],['cls','pip','u3hop',900]]]]],['say','P','Pat-a-cake! Pat-a-cake!','“Pat-a-cake”! “Pat-a-cake”!']]},
 {t:'lam',n:'Đến lượt bé: vỗ tay, xoa bụng',bg:N,cast:TEAM,props:[BT,BK,PIP()],
  do:{k:'body',ms:5000,cmd:['Now you! Clap your hands, and pat your tummy!','Đến con! Con vỗ tay rồi xoa bụng nhé!'],anim:[['par',[['seq',[['sfx','clap'],['wait',500],['sfx','clap'],['wait',500],['sfx','clap'],['wait',500],['sfx','clap']]],['pose','lam','nhay',2000],['pose','na','nhay',2000],['pose','ben','nhay',2000],['cls','pip','u3hop',900]]]],
   end:[['C','You clapped with Pip!','Con vỗ tay cùng Pip rồi!']]}},
 {t:'lam',n:'Nói: I feel proud.',bg:N,cast:[['Lam',14,4,{w:18,f:'proud',pose:'deo-huy-chuong'}],['Na',80,4,{w:15}],['Ben',93,4,{w:15,dir:'trai'}],['Polly',30,4,{w:8,dir:'phai'}]],props:[],
  say:[['Lam','I feel proud.','Mình thấy tự hào: “I feel proud.”']],
  do:{k:'mic',who:'Lam',model:['I feel proud.','“I feel proud.”'],kws:['proud','feel'],x:52,b:87,sk:'L2.E.LS.03'}},
 {t:'xem',n:'Pip no căng bụng, để dành một miếng bánh',funny:1,bg:N,cast:TEAM,props:[BT,['mb','do/mieng-banh',54,16.4,8,{on:'bt',z:4}],['pip','do/pip-an',74,4,20,{z:3}],['f1','do/phao-hoa',30,75,13,{hide:1,z:1}],['f2','do/phao-hoa',60,73,16,{hide:1,z:1}]],
  anim:[['par',[['sfx','munch'],['cls','pip','u3chew',900]]],['art','pip','do/pip-no'],['say','C','Pip eats, and eats, and eats…','Pip ăn, ăn nữa, ăn mãi…'],['par',[['sfx','burp'],['cls','pip','u3hop',600]]],['par',[['sfx','giggle'],['pose','lam','nhay',900],['pose','na','nhay',900],['pose','ben','nhay',900]]],
   ['par',[['sfx','firework'],['show','f1']]],['wait',400],['par',[['sfx','firework'],['show','f2']]],['say','P','Burp! Burp!','Ợ! Ợ!']]},
 {t:'doc',n:'Miếng bánh cuối cùng là để dành cho ai?',bg:N,cast:TEAM,props:[BT,['mb','do/mieng-banh',54,16.4,8,{on:'bt',z:4}],['pip','do/pip-no',74,4,20,{z:3}]],
  say:[['Na','Pip saves the last slice: who is it for?','Pip để dành miếng bánh cuối cùng: cho ai thế nhỉ?'],['C','Maybe Pip has a family somewhere.','Biết đâu Pip có một gia đình ở đâu đó.']]},
 ];
U3.L[10]={key:'tiec-picnic',en:'Pip’s Party',vi:'Tiệc tối ở Sân chơi',bg0:N,
 clue:['do/thuc-don','Pip’s Menu is full: ten cards!','Thực đơn của Pip đã đầy: đủ mười tấm thẻ!'],
 bye:[['C','Good night, Pip: see you tomorrow!','Chúc Pip ngủ ngon: hẹn gặp lại ngày mai nhé!']],
 pool:ORDER,
 /** the two more stations: what this child got wrong most often (all=true: every station, for the lists of lines) */
 build(L,all){ if(U3.q&&U3.q.get('tram')==='all') all=true; const miss={}; try{ for(const a of (u3S().att||[]).slice(-500)) if(!a.ok){ const g=group(a.c); if(g) miss[g]=(miss[g]||0)+1 } }catch(e){}
  const by=ORDER.slice().sort((a,b)=>(miss[b]||0)-(miss[a]||0)||ORDER.indexOf(a)-ORDER.indexOf(b)), pick=all?ORDER:by.slice(0,2);
  L.chosen=pick; L.miss=miss; L.pages=[...HEAD,...pick.map((g,i)=>{ const P=POOL[g].page(); P.n=(all?'':'Trạm '+(5+i)+' · ')+P.n; P.station=g; return P }),...TAIL] },
 pages:[] }; U3.L[10].build(U3.L[10]); })();
