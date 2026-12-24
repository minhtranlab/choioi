/* MÀN 5 · Khu vườn ở sân chơi (The Garden at the Playground) · quay lại Unit 5: Plants
   📖 My Book trang 5: "A plant needs ___." · ⭐ thử thách (tuỳ chọn): thời tiết, mưa giúp cây (PLANT.06) · mẫu ABC (SORT.08)
   🔁 bộ phận của cây (PLANT.01) · hạt, mầm, cây: first, then, last (PLANT.05, POS.05) · số nào nhiều hơn (NUM.13) · 📊 1 trạm của Unit 5 theo dữ liệu
   Khớp với Hướng A của Unit 5 ("Hạt to bí ẩn", docs/u5/ba-huong): hạt to của mẹ Pip mọc thành hướng dương ở góc vườn Sân chơi, cao hơn cả Lam. Hình cây ở đây là hình riêng của Unit 7 (art/u5 chưa có lúc vẽ). */
(()=>{ const {A,KIDS,PL,pip,SK,bookDoc,bookPic,bookSay,stick}=U7.H, S0='san-choi', T='co-tron', TEAM=[...KIDS,PL(48)], LX=[8,18.5,29,39.5,50,60.5,71,81.5];
 const POTS=[['c1','do/cay-hoa',62,4,14],['c2','do/chau-cay',76,4,8],['c3','do/cay-heo',89,4,9]];
U7.L[5]=U7.withTram({key:'khu-vuon',en:'The Garden at the Playground',vi:'Khu vườn ở sân chơi',bg0:'san-choi',
 clue:['sach:5','Page five: what a plant needs!','Trang năm: cây cần gì!'],
 bye:[['C','Next: the bus to the theatre.','Tiếp theo: xe buýt tới nhà hát.']],
 pages:[
 {t:'doc',n:'Về tới sân chơi',bg:S0,go:1,cast:TEAM,props:POTS,
  say:[['C','The train stops in the city, near the playground.','Tàu dừng trong thành phố, gần sân chơi.'],['Lam','Our garden: the big sunflower is taller than me!','Khu vườn của tụi mình: bông hướng dương to còn cao hơn cả mình!']]},
 {t:'doc',n:'Hạt của mẹ Pip đã nở hoa, một cây bị héo',bg:S0,cast:TEAM,props:POTS,
  say:[['C','It grew from one of the big seeds from Pip’s mum.','Nó mọc lên từ một hạt to mà mẹ Pip tặng.'],['Na','But one little plant hangs down: it is so dry.','Nhưng có một cây con rũ xuống: nó khô quá.']]},
 {t:'lam',n:'Ôn: hoa, lá, thân, rễ',bg:'vuon-cat',de:'bốn phần của một cái cây',cast:[],props:[['re','do/bp-re',50,19.4,17,{on:'*'}],['than','do/bp-than',50,34,3.6,{on:'*',z:3}],['cuong','<svg viewBox="0 0 40 6"><path d="M2 3 H38" stroke="#3FA35B" stroke-width="3.4" stroke-linecap="round"/></svg>',53.5,45.4,4,{on:'*'}],['la','do/bp-la',61.6,43,15,{on:'*'}],   /* the leaf sits clear of the stem's touch area (small iPad); a little stalk joins them */
  ['hoa','do/bp-hoa',50,61,14,{on:'*',z:3}]],
  do:{k:'pick',opts:['hoa','la','than','re'],sk:SK('W.PLANT.01'),lab:[['That is the flower.','Đó là bông hoa.'],['That is a leaf.','Đó là chiếc lá.'],['That is the stem.','Đó là thân cây.'],['That is the root.','Đó là rễ cây.']],rounds:[
   {ok:'re',c:'part:root',ask:['Here is a plant, above and under the ground. Tap the root!','Đây là một cái cây, cả phần trên và dưới mặt đất. Con chạm vào rễ nhé!'],pr:['You found the root!','Con tìm ra rễ cây rồi!']},
   {ok:'la',c:'part:leaf',ask:['Tap the leaf!','Con chạm vào chiếc lá nhé!'],pr:['You found the leaf!','Con tìm ra chiếc lá rồi!']},
   {ok:'than',c:'part:stem',ask:['And tap the stem!','Con chạm vào thân cây nữa nhé!'],pr:['You found the stem!','Con tìm ra thân cây rồi!']}]}},
 {t:'xem',n:'Ben tưới cây héo',bg:S0,cast:[['Ben',60,4,{w:15,pose:'cam-do'}]],props:[['binh','do/binh-tuoi',68,14,8,{z:4,on:'ben'}],['c3','do/cay-heo',84,4,10]],
  anim:[['say','C','Ben gives the dry plant some water.','Ben tưới nước cho cái cây bị khô.'],['par',[['rot','binh',35,400],['sfx','drip']]],['sfx','drip'],['wait',300],['sfx','drip'],['rot','binh',0,300],['wait',400],['par',[['art','c3','do/cay-hoa'],['sfx','magic'],['cls','c3','u7hop',700]]],
   ['say','Ben','Look, it stands up again!','Nhìn kìa, nó lại đứng thẳng lên rồi!']]},
 {t:'lam',n:'Ôn: hạt, mầm, cây (first, then, last); số nào nhiều hơn',bg:T,cast:[],props:[['mam','do/mam',22,5,11],['cay','do/cay-con',50,5,11],['hat','do/hat-giong',78,5,11]],
  do:[{k:'order',ids:['hat','mam','cay'],sk:SK('W.PLANT.05'),sks:[SK('M.POS.05')],c:'grow:order',cmd:['How does a plant grow? Tap what comes first, then, and last!','Cây lớn lên thế nào? Con chạm cái nào trước tiên, sau đó, rồi cuối cùng nhé!'],bad:['Not yet! First the seed, then the sprout, last the plant.','Chưa đúng! Trước tiên là hạt, sau đó là mầm, cuối cùng là cây.'],
    each:{hat:['First, a seed.','Trước tiên là hạt.'],mam:['Then, a sprout.','Sau đó là mầm.'],cay:['Last, a plant.','Cuối cùng là cây.']},then:{hat:[['cls','hat','u7hop',500]],mam:[['cls','mam','u7hop',500]],cay:[['cls','cay','u7hop',500]]},pr:['Seed, sprout, plant: you know how it grows!','Hạt, mầm, cây: con biết cây lớn lên thế nào rồi!']},
   {k:'pick',cards:[['num:4'],['num:6']],rowAt:'top',ok:1,sk:SK('M.NUM.13'),c:'more:6v4',ask:['Lam picks four flowers and Na picks six: which number is more?','Lam hái bốn bông hoa, Na hái sáu bông: số nào nhiều hơn?'],lab:[['Four is less than six.','Bốn ít hơn sáu.'],null],pr:['You know it: six is more than four!','Con biết rồi: sáu nhiều hơn bốn!']}]},
 {t:'doc',n:'Pip cũng muốn trồng',bg:S0,cast:TEAM,props:[pip(64,'pip-vui'),['ch','do/chau',80,4,10],['chuoi','do/chuoi',80,13,7,{on:'ch',z:3}]],pre:[['sfx','pip']],
  say:[['C','Pip wants to plant something, too: a banana!','Pip cũng muốn trồng một thứ: một quả chuối!'],['Lam','Bananas do not grow like that, Pip.','Chuối không mọc kiểu đó đâu, Pip ơi.']]},
 {tram:{u:5,bg:T}},
 bookDoc(5,S0,TEAM,[pip(64,'pip'),['c1','do/cay-hoa',82,4,9]],[['C','Now, page five of My Book: a page about plants.','Giờ làm trang năm của “My Book”: trang nói về cây.'],['Na','What does a plant need?','Cây cần những gì?']]),
 bookPic(5,T,['do/cay-hoa','do/mam','do/binh-tuoi','do/mat-troi','do/hat-to','do/bp-hoa']),
 bookSay(5,T,'Na',[['do/binh-tuoi','A plant needs water.','Cây cần nước.',['plant','water']],['do/mat-troi','A plant needs the sun.','Cây cần nắng.',['plant','sun']],['do/chau','A plant needs soil.','Cây cần đất.',['plant','soil']]],['What does a plant need? Choose one for your page!','Cây cần gì? Con chọn một câu cho trang của mình nhé!'],['Page five says what a plant needs!','Trang năm đã nói cây cần gì rồi!']),
 {t:'xem',n:'Cảnh hài: Lam tưới cho Pip mau lớn',funny:1,bg:S0,cast:[['Lam',26,4,{w:15,pose:'cam-do'}],['Na',8,4,{w:15}]],props:[['binh','do/binh-tuoi',34,14,8,{z:4,on:'lam'}],pip(56,'pip')],
  anim:[['say','Lam','Maybe water makes Pip grow, too!','Biết đâu tưới nước thì Pip cũng lớn nhanh!'],['par',[['walk','lam',40,4,600],['mv','binh',48,14,600]]],['par',[['rot','binh',40,300],['sfx','drip']]],['sfx','splash'],['art','pip','do/pip-o'],['rot','binh',0,300],
   ['par',[['rot','pip',-14,120],['sfx','rain']]],['rot','pip',14,120],['rot','pip',-14,120],['rot','pip',0,120],['par',[['face','lam','surprised'],['face','na','surprised'],['sfx','splash']]],
   ['say','P','Rain! Rain!','Mưa! Mưa!'],['say','C','Pip shakes, and now everyone is wet.','Pip lắc người, thế là ai cũng ướt.'],['art','pip','do/pip-vui'],['sfx','giggle']]},
 {t:'lam',n:'Thử thách: thời tiết, mưa giúp cây',opt:'L2.W.PLANT.06',bg:T,cast:[],props:[['c1','do/cay-heo',50,5,13]],
  do:{k:'pick',cards:[['do/the-nang'],['do/the-mua'],['do/the-gio'],['do/the-may']],rowAt:'top',sk:SK('W.PLANT.06'),lab:[['That is sunny.','Đó là trời nắng.'],['That is rainy.','Đó là trời mưa.'],['That is windy.','Đó là trời gió.'],['That is cloudy.','Đó là trời nhiều mây.']],rounds:[
   {ok:2,c:'weather:windy',replay:1,pre:[['sfx','wind']],ask:['Listen! Which weather is this?','Con nghe nhé! Đây là thời tiết gì?'],pr:['You heard it: windy!','Con nghe ra rồi: trời gió!']},
   {ok:1,c:'weather:rainy',replay:1,pre:[['sfx','rain']],ask:['And which weather is this?','Còn đây là thời tiết gì?'],pr:['You heard it: rainy!','Con nghe ra rồi: trời mưa!']},
   {ok:1,c:'weather:rain-helps',ask:['This plant is thirsty. Which weather gives it a drink?','Cái cây này đang khát. Thời tiết nào cho nó uống nước?'],pr:['You know it: rain gives plants water!','Con biết rồi: mưa cho cây nước uống!'],then:[['sfx','rain'],['art','c1','do/cay-hoa'],['cls','c1','u7hop',700]]}]}},
 {t:'lam',n:'Thử thách: mẫu ABC (đèn lồng đỏ, vàng, hồng)',opt:'L2.M.SORT.08',bg:T,cast:[],props:[['day','do/day-dai',50,33,96,{on:'*'}],...LX.map((x,i)=>['d'+i,'do/'+['den-long','den-long-vang','den-long-hong'][i%3],x,17,7.6,{on:'day'}]),['q','do/o-hoi',92,20,9,{on:'day'}]],
  do:{k:'pick',cards:[['do/den-long'],['do/den-long-vang'],['do/den-long-hong']],rowAt:'top',ok:2,sk:SK('M.SORT.08'),c:'abc:lantern',ask:['Lanterns for the show: red, yellow, pink, red, yellow, pink, red, yellow… Which one comes next?','Đèn lồng cho buổi diễn: đỏ, vàng, hồng, đỏ, vàng, hồng, đỏ, vàng… Chiếc nào tiếp theo?'],lab:[['Look again: after yellow comes…','Con nhìn lại nhé: sau màu vàng là…'],['Look again: after yellow comes…','Con nhìn lại nhé: sau màu vàng là…'],null],pr:['You found the pattern: pink comes next!','Con tìm ra mẫu rồi: tiếp theo là màu hồng!'],then:[['art','q','do/den-long-hong'],['cls','q','u7hop',600]]}},
 {t:'doc',n:'Hái hoa mang tới buổi diễn',bg:S0,cast:TEAM,props:[pip(64,'pip-vui'),['c1','do/cay-hoa',82,4,9]],
  say:[['C','The team picks flowers for the show tonight.','Cả đội hái hoa để mang tới buổi diễn tối nay.'],['Ben','Now we take the bus to the theatre!','Giờ mình đi xe buýt tới nhà hát thôi!']]},
 stick(5,T,[]),
]}); })();
