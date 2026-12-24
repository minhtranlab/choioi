/* MÀN 3 · Bữa trưa ở nhà ga (Lunch at the Station) · quay lại Unit 3: Food and Drink
   📖 My Book trang 3: "I like ___." · ⭐ thử thách (tuỳ chọn): món từ cây hay từ con vật (FOOD.06) · xếp hai nhóm, nhóm nào nhiều hơn (SORT.07)
   🔁 "Can I have ___, please?", khớp số với nhóm (FOOD.05, LS.05, NUM.08) · xếp món theo nhóm, vị chua, ngọt (FOOD.02, FOOD.03) · 📊 1 trạm của Unit 3 theo dữ liệu */
(()=>{ const {A,KIDS,PL,pip,SK,bookDoc,bookPic,bookSay,stick}=U7.H, G='san-ga', T='san-ga-tron', IN='toa-tau', IT='toa-tau-tron', TEAM=[...KIDS,PL(48)], Q=['quay','do/quay',82,4,28,{on:'*'}], CB=['coba','do/co-ba',82,13,13,{z:1,on:'quay'}];
 const TRAIN=[['t1','do/toa-xanh',17,5,22],['t2','do/toa-do',41,5,22],['t0','do/dau-tau',68,5,27]];
U7.L[3]=U7.withTram({key:'nha-ga',en:'Lunch at the Station',vi:'Bữa trưa ở nhà ga',bg0:'san-ga',
 clue:['sach:3','Page three: what you like to eat!','Trang ba: món con thích ăn!'],
 bye:[['C','Next: a farm outside the window.','Tiếp theo: một nông trại ngoài cửa sổ.']],
 pages:[
 {t:'doc',n:'Tới ga, tàu chưa tới',bg:G,go:1,cast:TEAM,props:[pip(60,'pip')],
  say:[['C','At the station, the train is not here yet.','Ở nhà ga, tàu vẫn chưa tới.'],['Lam','I am so hungry! Let’s buy lunch.','Mình đói quá! Mình mua đồ ăn trưa đi.']]},
 {t:'doc',n:'Gặp lại cô bán trái cây',bg:G,de:'cô bán hàng đứng sau quầy',cast:[...KIDS],props:[pip(56,'pip-vui'),CB,Q],
  say:[['C','At the food stand, there is an old friend: the fruit seller!','Ở quầy đồ ăn có một người quen cũ: cô bán trái cây!'],['Na','Hello! Please come to our show tonight!','Con chào cô! Tối nay cô tới xem tụi con diễn nhé!']]},
 {t:'lam',n:'Ôn: Can I have eight bananas, please? rồi tìm số 8',bg:T,cast:[['Na',10,4,{w:15}]],props:[...[30,42,54,66].flatMap((x,i)=>[['b'+i,'do/chuoi',x,5,9],['b'+(i+4),'do/chuoi',x,19,9]])],
  do:[{k:'mic',who:'Na',model:['Can I have eight bananas, please?','Cho con xin tám quả chuối ạ?'],kws:['can','have','please','bananas'],x:50,b:62,sk:SK('W.FOOD.05'),pre:[['say','Na','My turn: Can I have eight bananas, please?','Tới lượt mình: Cho con xin tám quả chuối ạ?']]},
   {k:'pick',cards:[['num:6'],['num:8'],['num:9']],rowAt:'top',ok:1,sk:SK('M.NUM.08'),c:'match:8',ask:['Here they are! Which number goes with these bananas?','Chuối đây rồi! Số nào đi với chỗ chuối này?'],lab:[['That is six. Count the bananas again.','Đó là số sáu. Con đếm lại chuối nhé.'],null,['That is nine. Count the bananas again.','Đó là số chín. Con đếm lại chuối nhé.']],pr:['You matched them: eight bananas, number eight!','Con ghép đúng rồi: tám quả chuối, số tám!']}]},
 {t:'xem',n:'Tàu vào ga',bg:G,cast:[],props:TRAIN.map(p=>{ const q=p.slice(); q[2]=p[2]+120; return q }),
  anim:[['sfx','toot'],['say','C','Toot, toot! Here comes the train.','Tu tu! Tàu tới rồi.'],['par',TRAIN.map(p=>['mv',p[0],p[2],5,1500,{ease:'ease-out'}])],['sfx','creak'],['say','P','All aboard!','Mời lên tàu!']],end:TRAIN.map(p=>[p[0],p[2],5])},
 {t:'lam',n:'Ôn: xếp trái cây và thức uống; chua, ngọt',bg:T,cast:[],props:[['zq','do/nhom-qua',12,5,20,{on:'*'}],['zn','do/nhom-nuoc',88,5,20,{on:'*'}],['tao','do/tao',32,5,8,{z:4}],['sua','do/sua',44,5,7,{z:4}],['chuoi','do/chuoi',56,5,9,{z:4}],['nc','do/nuoc-cam',68,5,7,{z:4}]],
  do:[{k:'drag',items:[['tao','zq'],['sua','zn'],['chuoi','zq'],['nc','zn']],at:{tao:[7.5,8],chuoi:[16.5,8],sua:[84,8],nc:[92,8]},sk:SK('W.FOOD.02'),c:'food:sort',cmd:['Pack the lunch. Fruit goes here, drinks go there!','Con xếp bữa trưa nhé. Trái cây để bên này, thức uống để bên kia!'],
    bad:{tao:['An apple is a fruit.','Táo là trái cây.'],chuoi:['A banana is a fruit.','Chuối là trái cây.'],sua:['Milk is a drink.','Sữa là thức uống.'],nc:['Orange juice is a drink.','Nước cam là thức uống.']},pr:['Fruit and drinks: all packed!','Trái cây và thức uống: xếp xong cả rồi!']},
   {k:'pick',cards:[['do/chanh'],['do/banh-kem'],['do/banh-mi']],rowAt:'top',sk:SK('W.FOOD.03'),lab:[['A lemon is sour.','Quả chanh thì chua.'],['Cake is sweet.','Bánh kem thì ngọt.'],['That is bread.','Đó là bánh mì.']],rounds:[
    {ok:0,c:'taste:sour',ask:['Which one is sour?','Món nào chua?'],pr:['You know it: a lemon is sour!','Con biết rồi: quả chanh thì chua!']},
    {ok:1,c:'taste:sweet',ask:['And which one is sweet?','Còn món nào ngọt?'],pr:['You know it: cake is sweet!','Con biết rồi: bánh kem thì ngọt!']}]}]},
 {t:'doc',n:'Lên tàu, mang theo bữa trưa',bg:IN,cast:TEAM,props:[pip(62,'pip-vui'),['gio','do/gio',76,4,13]],
  say:[['C','Everyone gets on the train, with lunch for the trip.','Cả đội lên tàu, mang theo bữa trưa để ăn dọc đường.'],['Ben','Pip, do not eat it all now!','Pip ơi, đừng ăn hết bây giờ nha!']]},
 {tram:{u:3,bg:IT}},
 bookDoc(3,IN,TEAM,[pip(62,'pip')],[['C','Now, page three of My Book: a page about food.','Giờ làm trang ba của “My Book”: trang nói về đồ ăn.'],['Ben','What do you like to eat?','Bạn thích ăn món gì?']]),
 bookPic(3,IT,['do/chuoi','do/tao','do/banh-kem','do/cam','do/ca-rot','do/sua']),
 bookSay(3,IT,'Ben',[['do/chuoi','I like bananas.','Con thích chuối.',['like','bananas']],['do/tao','I like apples.','Con thích táo.',['like','apples']],['do/banh-kem','I like cake.','Con thích bánh kem.',['like','cake']]],['What do you like? Choose one for your page!','Con thích món gì? Con chọn một câu cho trang của mình nhé!'],['Page three says what you like!','Trang ba đã nói con thích món gì rồi!']),
 {t:'xem',n:'Cảnh hài: Pip ăn hết chuối',funny:1,bg:IN,cast:[['Ben',14,4,{w:15}],PL(30)],props:[pip(52,'pip'),['gio','do/gio',72,4,13],['c1','do/chuoi',68,12,7,{on:'gio',z:3}],['c2','do/chuoi',73,13,7,{on:'gio',z:3}],['c3','do/chuoi',78,12,7,{on:'gio',z:3}]],
  anim:[['say','C','Pip eats one banana, and one more, and one more.','Pip ăn một quả chuối, rồi một quả nữa, rồi một quả nữa.'],...['c1','c2','c3'].map(id=>['seq',[['mv',id,56,12,350,{arc:6}],['par',[['hide',id],['sfx','crunch'],['cls','pip','u7hop',300]]],['say','P','One less!','Bớt một!']]]),['art','pip','do/pip-vui'],
   ['par',[['face','ben','surprised'],['walk','ben',34,4,500]]],['say','Ben','Pip! That was lunch for everyone!','Pip! Đó là bữa trưa của cả đội mà!'],['sfx','pip'],['face','ben','happy'],['sfx','giggle']]},
 {t:'lam',n:'Thử thách: món từ cây hay từ con vật',opt:'L2.W.FOOD.06',bg:IT,cast:[],props:[['cay','do/bien-cay',12,5,20,{on:'*'}],['cv','do/bien-con-vat',88,5,20,{on:'*'}],['tao','do/tao',32,5,8,{z:4}],['trung','do/trung',44,5,6.5,{z:4}],['cr','do/ca-rot',56,5,8,{z:4}],['sua','do/sua',68,5,7,{z:4}]],
  do:{k:'drag',items:[['tao','cay'],['trung','cv'],['cr','cay'],['sua','cv']],at:{tao:[7.5,9],cr:[16.5,9],trung:[84,9],sua:[92,9]},sk:SK('W.FOOD.06'),c:'food:from',cmd:['Where does our food come from? From a plant, or from an animal?','Đồ ăn của mình từ đâu ra? Từ cây, hay từ con vật?'],
   bad:{tao:['An apple grows on a tree.','Táo mọc trên cây.'],cr:['A carrot grows in the soil.','Cà rốt mọc dưới đất.'],trung:['A hen lays the egg.','Trứng do gà mái đẻ ra.'],sua:['Milk comes from a cow.','Sữa là của con bò.']},pr:['Plants and animals give us food!','Cây và con vật cho mình đồ ăn!']}},
 {t:'lam',n:'Thử thách: xếp hai nhóm, nhóm nào nhiều hơn',opt:'L2.M.SORT.07',bg:IT,cast:[],props:[['r1','do/o-do',13,3,22,{on:'*'}],['r2','do/o-vang',87,3,22,{on:'*'}],['a1','do/tao',30,5,7.4,{z:4}],['b1','do/chuoi',40.4,5,8.4,{z:4}],['a2','do/tao',50.8,5,7.4,{z:4}],['a3','do/tao',61.2,5,7.4,{z:4}],['b2','do/chuoi',71.6,5,8.4,{z:4}]],
  do:[{k:'drag',items:[['a1','r1'],['b1','r2'],['a2','r1'],['a3','r1'],['b2','r2']],at:{a1:[6,5],a2:[13,5],a3:[20,5],b1:[82,5],b2:[92,5]},sk:SK('M.SORT.07'),c:'two:sort',cmd:['Red fruit on the red mat, yellow fruit on the yellow mat!','Trái cây đỏ lên thảm đỏ, trái cây vàng lên thảm vàng nhé!'],bad:['Look at the colour.','Con nhìn màu nhé.']},
   {k:'pick',opts:['r1','r2'],ok:'r1',sk:SK('M.SORT.07'),c:'two:more',ask:['Two groups. Which group has more?','Có hai nhóm. Nhóm nào nhiều hơn?'],lab:[null,['The yellow group has two. The red group has three.','Nhóm vàng có hai. Nhóm đỏ có ba.']],pr:['You found it: three is more than two!','Con tìm ra rồi: ba nhiều hơn hai!']}]},
 {t:'doc',n:'Tàu chạy qua cánh đồng',bg:IN,cast:[['Lam',8,4,{w:15,pose:'chi-tay'}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}],PL(48)],props:[pip(62,'pip')],pre:[['sfx','toot']],
  say:[['C','The train rolls past rivers and fields.','Tàu chạy qua những con sông và cánh đồng.'],['Lam','Look out of the window: a farm!','Nhìn ra cửa sổ kìa: một nông trại!']]},
 stick(3,IT,[]),
]}); })();
