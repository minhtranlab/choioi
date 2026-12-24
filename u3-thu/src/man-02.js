/* MÀN 2 · Trong chợ: hàng rau, hàng nước của dì Sáu (Inside the Market)
   ⭐ xếp nhóm: fruit, vegetable, drinks · ➕ nói vật ở đâu · 🟡 carrot, milk, water, juice · 🔁 mặt số 6–7, bước tiếp số 8 · chữ s · bên cạnh/ở giữa/trước/sau (U2) · "They are all ___" (U1) · in/on/under (U1) */
/* Bố cục: nhà lồng chợ, các sạp xa nhạt ở dải giữa. Trang xếp nhóm: sáu món nằm trên cái kệ gắn tường, ba cái sọt có hình đứng dưới sàn, cách nhau 30%.
   Trang đếm và trang gọi tên dùng mặt quầy nhìn gần (cho-ban). Trang phía trước/phía sau: hình đè nhau là bài học (de). */
(()=>{ const TEAM=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]], PIP=(art,x=51,w=16,o={})=>['Pip',x,4,{w,art:'do/'+art,...o}], SAU=(art='di-sau',x=90,o={})=>['DiSau',x,4,{w:17,art:'do/'+art,...o}];
 const LABN={6:['That is the number six.','Đó là số sáu.'],7:['That is the number seven.','Đó là số bảy.'],8:['That is the number eight.','Đó là số tám.']};
 const CR=[['sq','do/sot-qua',20,3,21,{z:3}],['sr','do/sot-rau',50,3,21,{z:3}],['sn','do/sot-nuoc',80,3,21,{z:3}]], BX=[...Array(8).keys()].map(i=>9+i*10.6);
 const MESS=[['sot','do/sot-do',68,3,17,{on:'*'}],['i1','do/ca-rot',57,3,4.4,{rot:64,on:'*'}],['i2','do/tao',76,3,5.6,{on:'*'}],['i3','do/nuoc',61,3,3.6,{rot:-80,on:'*'}],['i4','do/dua-leo',80,10,8,{on:'*',rot:-12}]];
U3.L[2]={key:'trong-cho',en:'Inside the Market',vi:'Trong chợ',bg0:'cho',
 clue:['do/ca-rot','Card three: Pip likes carrots!','Thẻ số ba: Pip thích cà rốt!'],
 bye:[['C','Ding, ding! Who is ringing that bell?','Leng keng! Ai đang rung chuông thế nhỉ?']],
 pages:[
 {t:'xem',n:'Quả cam lăn vào chợ, làm đổ sọt của dì Sáu',bg:'cho',go:1,cast:[...TEAM,PIP('pip-o'),SAU()],props:[['sot','do/sot-rau',68,3,19,{on:'*'}],['cam','do/cam',-6,4,5.4,{z:4,on:'*'}],...MESS.slice(1).map(p=>[p[0],p[1],p[2],p[3],p[4],{...p[5],hide:1}])],
  anim:[['say','C','The orange rolls into the market…','Quả cam lăn vào trong chợ…'],['par',[['mv','cam',63,4,1100,{ease:'linear'}],['rot','cam',720,1100]]],['sfx','thump'],
   ['par',[['art','sot','do/sot-do'],['show','i1'],['show','i2'],['show','i3'],['show','i4'],['art','disau','do/di-sau-o'],['mv','cam',72,3,300,{arc:6}]]],['say','DiSau','Oh dear, my crate!','Ối, cái sọt của dì!']]},
 {t:'lam',n:'Ôn: ở giữa, phía sau (cam lăn khắp nơi)',de:'bài học: ở giữa, phía trước, phía sau',bg:'cho-tron',cast:[],props:[['ra','do/ro',18,4,15],['rb','do/ro',46,4,15],['o1','do/cam',32,4,7,{z:4}],['sot','do/sot-qua',77,5,20,{z:3}],['o2','do/cam',77,21,7,{z:1}],['o3','do/cam',68,2,7,{z:5}]],
  do:{k:'pick',opts:['o1','o2','o3'],sk:'L2.M.POS.03',lab:[['That orange is between the two baskets.','Quả cam đó ở giữa hai cái rổ.'],['That orange is behind the crate.','Quả cam đó ở phía sau cái sọt.'],['That orange is in front of the crate.','Quả cam đó ở phía trước cái sọt.']],rounds:[
   {ok:'o1',c:'between',ask:['Oranges, everywhere! Tap the orange between the two baskets.','Cam lăn khắp nơi! Con chạm vào quả cam ở giữa hai cái rổ nhé.'],pr:['You found the orange between the two baskets!','Con tìm ra quả cam ở giữa hai cái rổ rồi!']},
   {ok:'o2',c:'behind',ask:['Now tap the orange behind the crate!','Giờ con chạm vào quả cam ở phía sau cái sọt nhé!'],pr:['You found the orange behind the crate!','Con tìm ra quả cam ở phía sau cái sọt rồi!']}]}},
 {t:'lam',n:'Mới phụ: nói vật ở đâu (Polly ở trên cái sọt)',cast:[['Na',90,4,{w:15,dir:'trai'}],['Polly',58,22.6,{w:8,on:'sot',dir:'trai'}]],props:[['ban','do/ban-go',24,4,30],['sot','do/sot-rau',58,4,20,{z:3}]],
  do:[{k:'pick',cards:[['do/vt-on'],['do/vt-under']],rowAt:'top',ok:0,sk:'L2.M.POS.04',c:'say:on',ask:['Where is Polly: on the crate, or under the table?','Polly ở đâu: trên cái sọt, hay dưới gầm bàn?'],lab:[null,['That card says: under.','Thẻ đó là: ở dưới.']],pr:['You found it: Polly is on the crate!','Con tìm ra rồi: Polly ở trên cái sọt!']},
   {k:'mic',who:'Na',pre:[['say','Na','Polly is on the crate.','Polly ở trên cái sọt.']],model:['Polly is on the crate.','Polly ở trên cái sọt.'],kws:['on','crate'],x:30,b:62,sk:'L2.M.POS.04'}]},
 {t:'doc',n:'Hàng của dì Sáu lẫn lộn hết',bg:'cho',cast:[...TEAM,PIP('pip'),SAU('di-sau-o')],props:MESS,
  say:[['DiSau','My fruit, my vegetables, my drinks: all mixed up!','Trái cây, rau củ, đồ uống của dì: lẫn lộn hết rồi!'],['C','Let’s help Auntie Sau.','Mình giúp dì Sáu nào.']]},
 {t:'lam',n:'Mầm: carrot, milk, water, juice',bg:'cho-ban',cast:[],props:[['carot','do/ca-rot',20,8,6.6,{on:'nen'}],['sua','do/sua',40,8,7.4,{on:'nen'}],['nuoc','do/nuoc',60,8,5.4,{on:'nen'}],['nc','do/nuoc-cam',80,8,8,{on:'nen'}]],
  do:{k:'tap',ids:['carot','sua','nuoc','nc'],cmd:['Four new things for Pip. Tap each one, and hear its name!','Bốn thứ mới cho Pip. Con chạm vào từng thứ để nghe tên nhé!'],
   each:{carot:['A carrot.','Củ cà rốt: “carrot”.'],sua:['Milk.','Sữa: “milk”.'],nuoc:['Water.','Nước: “water”.'],nc:['Juice.','Nước ép: “juice”.']}}},
 {t:'lam',n:'Ôn: "They are all green."',props:[['dl','do/dua-leo',20,8,12,{on:'nen'}],['bc','do/bap-cai',41,8,10,{on:'nen'}],['ch','do/chanh-lat',60,8,8,{on:'nen'}],['xx','do/xoai-xanh',79,8,10,{on:'nen'}]],
  pre:[['cls','dl','u3hop',500],['wait',260],['cls','bc','u3hop',500],['wait',260],['cls','ch','u3hop',500],['wait',260],['cls','xx','u3hop',500]],
  say:[['Lam','They are all green!','Tất cả đều màu xanh lá!']],
  do:{k:'mic',who:'Lam',model:['They are all green.','Tất cả đều màu xanh lá.'],kws:['all','green'],x:50,b:60,sk:'L2.M.SORT.03',end:[['DiSau','All green, but not all the same kind!','Cùng màu xanh, nhưng không cùng một loại đâu!']]}},
 {t:'xem',n:'Mới: ba cái sọt, ba nhóm',bg:'cho-tron',cast:[SAU('di-sau-dua',9)],props:[['sq','do/sot-qua',34,3,21,{z:3}],['sr','do/sot-rau',59,3,21,{z:3}],['sn','do/sot-nuoc',84,3,21,{z:3}]],
  anim:[['par',[['cls','sq','u3hop',900],['say','DiSau','*Fruit* goes here, and *vegetables* go here.','*Trái cây* để ở đây, còn *rau củ* để ở đây.'],['seq',[['wait',1500],['cls','sr','u3hop',900]]]]],['par',[['cls','sn','u3hop',900],['say','DiSau','And *drinks* go in the blue crate.','Còn *đồ uống* để vào cái sọt màu xanh dương.']]]]},
 {t:'lam',n:'Mới: xếp sáu món vào ba sọt',guide:1,cast:[],props:[...CR,['ke','do/ke-go',50,44,90,{on:'nen'}],['tao','do/tao',12,49.6,7,{on:'*',z:4}],['carot','do/ca-rot',27,49.6,5.2,{on:'*',z:4}],['sua','do/sua',42,49.6,6,{on:'*',z:4}],['chuoi','do/chuoi',57,49.6,9.6,{on:'*',z:4}],['dualeo','do/dua-leo',72,49.6,10.4,{on:'*',z:4}],['nuoc','do/nuoc',87,49.6,4.6,{on:'*',z:4}]],
  do:{k:'drag',items:[['tao','sq'],['carot','sr'],['sua','sn'],['chuoi','sq'],['dualeo','sr'],['nuoc','sn']],think:1,zIn:1,lift:12,spread:5.4,sk:'L2.W.FOOD.02',c:'sort',
   bad:{tao:['An apple is a fruit.','Quả táo là trái cây.'],carot:['A carrot is a vegetable.','Cà rốt là rau củ.'],sua:['Milk is a drink.','Sữa là đồ uống.'],chuoi:['A banana is a fruit.','Quả chuối là trái cây.'],dualeo:['A cucumber is a vegetable.','Dưa leo là rau củ.'],nuoc:['Water is a drink.','Nước là đồ uống.']},
   cmd:['Fruit, vegetables, drinks. Put each one in its crate!','Trái cây, rau củ, đồ uống. Con xếp từng thứ vào đúng sọt nhé!'],pr:['You put each one in its crate: fruit, vegetables and drinks!','Con xếp từng thứ vào đúng sọt rồi: trái cây, rau củ và đồ uống!']}},
 {t:'lam',n:'Mới: cái nào là rau củ, cái nào là đồ uống',cast:[PIP('pip-ha',50,18)],props:[],
  do:{k:'pick',cards:[['do/cam'],['do/bap-cai'],['do/nuoc-cam']],rowAt:'top',sk:'L2.W.FOOD.02',lab:[['An orange is a fruit.','Quả cam là trái cây.'],['A cabbage is a vegetable.','Bắp cải là rau củ.'],['Juice is a drink.','Nước ép là đồ uống.']],rounds:[
   {ok:1,c:'vegetable',ask:['Pip wants a vegetable. Which one is a vegetable?','Pip muốn ăn rau củ. Cái nào là rau củ?'],pr:['You found the vegetable: a cabbage!','Con tìm ra rau củ rồi: bắp cải!']},
   {ok:2,c:'drink',ask:['And which one is a drink?','Còn cái nào là đồ uống?'],pr:['You found the drink: juice!','Con tìm ra đồ uống rồi: nước ép!']}]}},
 {t:'xem',n:'Cảnh hài: cây bắp cải có mắt',funny:1,cast:[['Na',14,4,{w:15}],['Lam',90,4,{w:15,dir:'trai'}],['Polly',76,4,{w:8,dir:'trai'}]],props:[['sot','do/sot-rau',52,3,22,{z:3}],['pn','do/pip-nup',52,17.6,13,{z:2,hide:1,on:'sot'}],['la','do/la-bap-cai',52,22,15,{z:5,on:'sot'}]],
  anim:[['say','C','But where is Pip?','Nhưng Pip đâu rồi nhỉ?'],['cls','la','u3hop',600],['sfx','pip'],['wait',400],['walk','na',34],['pose','na','chi-tay'],['par',[['show','pn'],['mv','la',52,33,420],['mv','pn',52,21,420]]],['sfx','pip'],
   ['par',[['face','na','surprised'],['face','lam','surprised'],['sfx','giggle']]],['say','Na','This cabbage has eyes!','Cây bắp cải này có mắt!'],['par',[['pose','lam','nhay',900],['cls','polly','u3hop',900]]]]},
 {t:'lam',n:'Khoe: nói "Pip is in the crate."',cast:[['Na',34,4,{w:15,pose:'chi-tay'}],['Lam',90,4,{w:15,dir:'trai'}],['Polly',76,4,{w:8,dir:'trai'}]],props:[['sot','do/sot-rau',52,3,22,{z:3}],['pn','do/pip-nup',52,21,13,{z:2,on:'sot'}],['la','do/la-bap-cai',52,33,15,{z:5,on:'pn'}]],
  say:[['Na','Pip is in the crate.','Pip ở trong cái sọt.']],
  do:{k:'mic',who:'Na',model:['Pip is in the crate.','Pip ở trong cái sọt.'],kws:['in','crate'],x:20,b:64,sk:'L2.M.POS.04',c:'say:in'}},
 {t:'lam',n:'Ôn và bước tiếp: đếm 8 chai nước, số 8; tìm số 8, số 6',bg:'cho-ban',cast:[],props:[...BX.map((x,i)=>['n'+(i+1),'do/nuoc',x,8,4.8,{on:'nen'}]),['b8','bang:8',93.4,8,11.6,{hide:1,on:'nen'}]],
  do:[{k:'count',ids:BX.map((x,i)=>'n'+(i+1)),sk:'L2.M.NUM.06',c:'count:8',cmd:['How many bottles of water? Tap each one, and count!','Có mấy chai nước? Con chạm vào từng chai và đếm nhé!'],done:[['show','b8'],['sfx','ding']],
    pr:['You touched each one, and counted eight bottles!','Con chạm từng chai và đếm được tám chai nước!'],end:[['DiSau','Eight bottles: this is the number *eight*.','Tám chai nước: đây là số *tám*.']]},
   {k:'pick',cards:[['num:7'],['num:8'],['num:6']],rowAt:'top',sk:'L2.M.NUM.07',lab:[LABN[7],LABN[8],LABN[6]],rounds:[
    {ok:1,c:'numeral:8',ask:['Find the number eight!','Con tìm số tám nhé!'],pr:['You found the number eight!','Con tìm ra số tám rồi!']},
    {ok:2,c:'numeral:6',ask:['Now find the number six!','Giờ con tìm số sáu nhé!'],pr:['You found the number six!','Con tìm ra số sáu rồi!']}]}]},
 {t:'lam',n:'Ôn: chữ s (soup), viết lại chữ s',bg:'cho-tron',cast:[['Polly',10,4,{w:8,dir:'phai'}]],props:[['bd','do/bang-den',66,4,44]],
  do:[{k:'pick',cards:[['do/to-sup'],['do/sua']],rowAt:'top',ok:0,sk:'L2.E.PH.07',c:'s',ask:['Auntie Sau sells soup too. Which one starts with s: soup, or milk?','Dì Sáu còn bán cả súp. Từ nào bắt đầu bằng chữ “s”: “soup”, hay “milk”?'],lab:[null,['Milk starts like mango.','“Milk” bắt đầu giống “mango”.']],pr:['You found it: soup starts with s!','Con tìm ra rồi: “soup” bắt đầu bằng chữ “s”!']},
   {k:'write',ch:'s',at:[66,66.7],size:.66,guide:1,sk:'L2.E.WR.06',c:'write:s',cmd:['Write s for soup on the board!','Con viết chữ “s” của “soup” lên bảng nhé!'],pr:['You wrote the letter s again!','Con lại viết được chữ “s” rồi!']}]},
 {t:'doc',n:'Pip gặm cà rốt; có tiếng chuông ngoài cổng chợ',bg:'cho',cast:[...TEAM,PIP('pip-an'),SAU()],props:[['cr','do/ca-rot',58.6,9,4,{rot:70,z:4,on:'pip'}]],pre:[['sfx','crunch'],['cls','pip','u3chew',1200]],
  say:[['C','Pip crunches a carrot, and wants one more.','Pip gặm một củ cà rốt, rồi đòi thêm củ nữa.'],['DiSau','Listen: a bell, outside the market!','Nghe kìa: có tiếng chuông ngoài cổng chợ!']]},
 U3.signPage([['Ben',9,4,{w:15}],['Na',23,4,{w:15}],PIP('pip',82,17)],{bg:'cho-tron'}),
]}; })();
