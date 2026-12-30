/* MÀN 1 · Sạp trái cây cô Ba · "Bảng số bị cắn" (The Bitten Signs) · phiếu #29, bản 4 của docs/u3/nang-cap/thiet-ke.md
   ⭐ mặt số 6, 7 · ➕ chữ s: âm đầu và nét viết · 🔁 "What is this?" · tên trái cây · đếm 6–7 (U2) · âm đầu của từ (U2) · nét cong (U2)
   Đồ chơi chính: MÁNG TRƯỢT CÓ CẦN GẠT (chute), năm máng 3–7. Trục trặc: Pip cắn mất góc bảng 6 và bảng 7. Món 2: nho. */
(()=>{ const K=18, TEAM=[['Lam',8,4,{w:K}],['Na',23,4,{w:K}],['Ben',38,4,{w:K}]], PIP=(art,x=54,w=14.5,o={})=>['Pip',x,4,{w,art:'do/'+art,...o}], BA=(art='co-ba',x=93,w=20)=>['CoBa',x,4,{w,art:'do/'+art}], PO=['Polly',82,4,{w:9}];
 const WAG=[['art','pip','do/pip-vui'],['par',[['cls','pip','u3wig',1300],['sfx','giggle'],['burst','pip']]]];
 // cảnh sống ở sạp (quyết định 24): mây trôi; con mèo, chuông gió, cái cân chạm cho vui. FUN cho cảnh rộng, CAN cho cảnh cận (trong sạp), CAN5 khi năm cái máng che hết vách
 const FUN=[['may1','do/may',20,80,15,{cls:'u3drift',on:'*',z:0}],['meo','do/meo',47,30,6.4,{fun:'meo',on:'*',z:0}],['cg','do/chuong-gio',36,62,4.6,{fun:'ting',cls:'u3hang',on:'*',z:1}],['can','do/can-dia',81,57,6,{fun:'ting',on:'*',z:1}]];
 const CS=['cs','do/chim-se',77,3,6.4,{fun:'chim',on:'*',z:3}], CAN=[['meo','do/meo',50,38,10,{fun:'meo',on:'*',z:1}],['cg','do/chuong-gio',36,71,5.4,{fun:'ting',cls:'u3hang',on:'*',z:1}],['can','do/can-dia',66,38,8.4,{fun:'ting',on:'*',z:1}],['cs','do/chim-se',35,38,6.4,{fun:'chim',on:'*',z:1}]];
 const CAN5=[['meo','do/meo',6,3,8.4,{fun:'meo',on:'*',z:3}],['can','do/can-dia',93,3,8.4,{fun:'ting',on:'*',z:3}],CS];
 const GIO=['gio','do/gio-may',56,3,24,{on:'*'}], SAP='sap-can';
U3.L[1]={key:'sap-trai-cay',en:'The Bitten Signs',vi:'Bảng số bị cắn',bg0:'sap-trai-cay',
 clue:['do/nho','Plate two: grapes for Pip!','Đĩa số hai: nho cho Pip!'],
 bye:[['C','After that orange, into the market!','Đuổi theo quả cam, vào chợ nào!']],
 pages:[
 {t:'doc',n:'Tới sạp cô Ba: sạp có máng trượt và bảng số',bg:'sap-trai-cay',go:1,cast:[...TEAM,PIP('pip-doi',54),PO,BA('co-ba-vay')],props:[...FUN,['b6','bang:6',65.5,4,8,{on:'*'}],['b7','bang:7',74,4,8,{on:'*'}]],
  say:[['CoBa','Hello, children: my fruit slides down the chutes!','Chào các con: trái cây của cô trượt xuống theo máng đấy!'],['Na','We need fruit for Pip, please!','Tụi con cần trái cây cho Pip ạ!']]},
 {t:'xem',n:'Trò lặp "Not food!": Pip cắn bảng số 6 và 7',funny:1,cast:[...TEAM,PIP('pip',54),PO,BA('co-ba')],props:[...FUN,['b6','bang:6',65.5,4,8,{on:'*'}],['b7','bang:7',74,4,8,{on:'*'}]],
  anim:[['say','C','Pip sees the number signs: they look like cookies!','Pip thấy mấy cái bảng số: trông giống bánh quy quá!'],['sfx','sniff'],['art','pip','do/pip-ha'],['par',[['sfx','crunch'],['cls','pip','u3chew',700],['art','b6','do/bang-can-6']]],['mv','pip',61,4,250],
   ['par',[['sfx','crunch'],['cls','pip','u3chew',700],['art','b7','do/bang-can-7']]],['par',[['art','pip','do/pip-chua'],['sfx','bleh'],['cls','pip','u3shake',700],['art','coba','do/co-ba-o']]],
   ['par',[['fly','polly',70,30,300,4],['say','P','Not food! Not food!','Không phải đồ ăn! Không phải đồ ăn!']]],['fly','polly',82,4,300,3],['say','CoBa','Oh no: which chute is six, and which is seven?','Ôi: máng nào là sáu, máng nào là bảy đây?']]},
 {t:'lam',n:'Ôn: nét cong (quả cam lăn trên máng cong)',bg:SAP,cast:[PIP('pip-ha',88,18)],props:[['meo','do/meo',9,3,9,{fun:'meo',on:'*'}],['can','do/can-dia',30,3,8.4,{fun:'ting',on:'*'}],['cs','do/chim-se',55,3,6.4,{fun:'chim',on:'*'}],['cam','do/cam',10,18,9.4,{z:4,on:'*'}]],
  do:{k:'trace',path:[[10,74],[22,79],[34,70],[46,57],[58,61],[70,53],[80,38]],mover:'cam',dy:-6,col:'#FF9F1C',sk:'L2.E.WR.03',c:'curve',cmd:['An orange rolls down a curvy chute. Move your finger along the line!','Một quả cam lăn trên cái máng cong. Con di ngón tay theo đường cong nhé!'],
   pr:['You drew a curvy line, all the way!','Con vẽ được đường cong tới tận cuối rồi!']}},
 {t:'lam',n:'Mới: kéo cần chưa có bảng, đếm 6 quả táo, rồi 7 quả cam',bg:SAP,cast:[],props:[...CAN],
  do:{k:'chute',levers:[[6,'do/tao',1],[7,'do/cam',1]],sk:'L2.M.NUM.07',rounds:[
   {pull:0,count:1,ask:['How many apples are in this chute? Pull the lever, then tap each apple, and count!','Máng này có mấy quả táo? Con kéo cần xuống, rồi chạm vào từng quả và đếm nhé!'],pr:['You counted six apples!','Con đếm được sáu quả táo!']},
   {pull:1,count:1,ask:['Now the oranges. Pull the lever, then tap each orange, and count!','Giờ tới cam. Con kéo cần xuống, rồi chạm vào từng quả và đếm nhé!'],pr:['You counted seven oranges!','Con đếm được bảy quả cam!']}]}},
 {t:'lam',n:'Mới: ráp hai mảnh bìa bị cắn vào bảng 6 và bảng 7',bg:SAP,cast:[BA('co-ba-dua',89,21)],props:[['cs','do/chim-se',8,38,6.4,{fun:'chim',on:'*'}],['meo','do/meo',8,3,9,{fun:'meo',on:'*'}],['can','do/can-dia',72,3,8,{fun:'ting',on:'*'}],['b6','do/bang-can-6',27,38,21,{on:'*'}],['b7','do/bang-can-7',55,38,21,{on:'*'}],['m7','do/manh-7',30,5,8.65,{z:5,on:'*'}],['m6','do/manh-6',52,5,8.65,{z:5,on:'*'}]],
  say:[['CoBa','This is the number *six*, and this is the number *seven*.','Đây là số sáu, “six”, còn đây là số bảy, “seven”.']],
  do:{k:'drag',items:[['m6','b6'],['m7','b7']],at:{m6:[32.73,51.64],m7:[60.73,51.64]},zIn:6,sk:'L2.M.NUM.07',c:'numeral:6-7',cmd:['Put each bitten piece back on its sign!','Con ráp mỗi mảnh bị cắn về đúng bảng của nó nhé!'],bad:['Look at the shape of the number.','Con nhìn hình con số nhé.'],
   pr:['You mended the six and the seven!','Con ráp lại số sáu và số bảy rồi!']}},
 {t:'lam',n:'Mới: máng trượt A (sáu quả táo, bảy quả cam)',bg:SAP,cast:[PIP('pip-doi',21,17)],props:[...CAN5,GIO],
  do:{k:'chute',basket:[56,5],levers:[[3,'do/chanh'],[6,'do/tao'],[5,'do/xoai'],[7,'do/cam'],[4,'do/chuoi']],sk:'L2.M.NUM.07',rounds:[
   {ok:6,ask:['Six apples for Na! Pull the lever with the number six.','Sáu quả táo cho Na! Con kéo cái cần có số sáu nhé.'],pr:['You found the number six!','Con tìm ra số sáu rồi!']},
   {ok:7,ask:['Seven oranges for Ben! Pull the lever with the number seven.','Bảy quả cam cho Ben! Con kéo cái cần có số bảy nhé.'],pr:['You found the number seven!','Con tìm ra số bảy rồi!']}]}},
 {t:'lam',n:'Ôn: Pip chỉ quả thanh long, bé hỏi "What is this?"',bg:'sap-trai-cay',cast:[['Lam',8,4,{w:K}],['Ben',24,4,{w:K}],PIP('pip-o',42),BA('co-ba')],props:[...FUN,['tl','do/thanh-long',60,4,12,{on:'*'}],['hoi','do/bong-hoi',44,31,11,{z:9,on:'*'}]],
  do:[{k:'tap',ids:['hoi'],cmd:['Pip does not know this fruit. Tap the question mark!','Pip không biết quả này. Con chạm vào dấu hỏi nhé!'],then:{hoi:[['hide','hoi'],['say','Ben','What is this?','“What is this?”']]}},
   {k:'mic',who:'Ben',model:['What is this?','“What is this?”'],kws:['what','this'],x:44,b:68,sk:'L2.E.LS.05',end:[['CoBa','It is a dragon fruit!','Quả thanh long: “dragon fruit”!']]}]},
 {t:'xem',n:'Cảnh hài: "quả xoài" thứ bảy chớp mắt, Polly đang ngủ trong rổ',funny:1,bg:SAP,cast:[BA('co-ba',89,21),['Polly',66,15,{w:9,hide:1,on:'*'}]],props:[['cs','do/chim-se',10,38,6.4,{fun:'chim',on:'*'}],CAN[1],['meo','do/meo',6,3,9,{fun:'meo',on:'*'}],['ro','do/gio-may',42,6,62,{on:'*'}],...[0,1,2,3,4,5].map(i=>['x'+i,'do/xoai-xanh',18+i*8,15,9.4,{z:4,on:'*'}]),['x6','do/xoai-xanh',66,15,9.4,{z:5,on:'*'}]],
  anim:[['say','CoBa','Six green mangoes… and one more makes seven.','Sáu quả xoài xanh… thêm một quả nữa là bảy.'],['cls','x6','u3hop',700],['wait',400],['par',[['sfx','tweet'],['hide','x6'],['show','polly'],['art','coba','do/co-ba-o']]],['cls','polly','u3hop',900],
   ['say','P','Seven! Seven!','“Seven”! “Seven”!'],['par',[['sfx','giggle'],['fly','polly',70,44,500,8]]]]},
 {t:'lam',n:'Mới: máng trượt B (cần đổi chỗ; chuối, táo, rồi bảy quả nho cho Pip)',bg:SAP,cast:[PIP('pip-doi',21,17)],props:[...CAN5,GIO],
  do:{k:'chute',basket:[56,5],mix:1,levers:[[5,'do/tao'],[6,'do/chuoi'],[3,'do/cam'],[7,'do/nho-1'],[4,'do/xoai']],sk:'L2.M.NUM.07',rounds:[
   {ok:6,ask:['Six bananas for Lam! Find the number six.','Sáu quả chuối cho Lam! Con tìm số sáu nhé.'],pr:['You found six bananas!','Con tìm ra sáu quả chuối rồi!']},
   {ok:5,ask:['Miss Ba moved the chutes! Five apples for Polly.','Cô Ba đổi chỗ mấy cái máng rồi! Năm quả táo cho Polly.'],pr:['You found five apples!','Con tìm ra năm quả táo rồi!']},
   {ok:7,ask:['And seven grapes for Pip! Find the number seven.','Còn bảy quả nho cho Pip! Con tìm số bảy nhé.'],pr:['You found seven grapes!','Con tìm ra bảy quả nho rồi!'],then:[...WAG,['say','Na','Pip wags his tail: Pip likes grapes!','Pip quẫy đuôi kìa: Pip thích nho!']]}]}},
 {t:'lam',n:'Mới phụ: âm s (thẻ nào bắt đầu giống "sun")',bg:SAP,cast:[BA('co-ba-dua',91,19)],props:[['cs','do/chim-se',30,38,6.4,{fun:'chim',on:'*'}],['chs','chu:s',9,44,13,{on:'*'}]],
  say:[['CoBa','Six, seven and sun start with this letter: *s*.','“Six”, “seven” và “sun” bắt đầu bằng chữ này: “s”.']],
  do:{k:'nghe',kind:'start',model:'do/mat-troi',box:'do/gio',cards:['do/tat','do/tao','do/mu'],ok:0,sk:'L2.E.PH.07',c:'s',ask:['Tap the cards, and put the one that starts like *sun* in the basket!','Con chạm vào các thẻ để nghe, rồi bỏ vào giỏ thẻ nào bắt đầu giống “sun” nhé!'],pr:['You heard it: sun and sock start the same!','Con nghe ra rồi: “sun” và “sock” bắt đầu giống nhau!']}},
 {t:'lam',n:'Mới phụ: viết chữ s bằng phấn lên bảng giá',bg:SAP,cast:[['Polly',93,4,{w:10,dir:'trai'}]],props:[['meo','do/meo',7,3,9,{fun:'meo',on:'*'}],['bd','do/bang-den',49,3,66,{on:'*'}]],
  do:{k:'write',ch:'s',at:[48,54],size:.96,sk:'L2.E.WR.06',c:'write:s',cmd:['Help Miss Ba write the letter s. Start at the green dot!','Con giúp cô Ba viết chữ “s” nhé. Bắt đầu từ chấm xanh!'],pr:['You wrote the letter s!','Con viết được chữ “s” rồi!'],
   end:[['P','S for six! S for seven!','“S” của “six”! “S” của “seven”!']]}},
 U3.signPage([['Ben',9,4,{w:K}],['Na',24,4,{w:K,dir:'phai'}],PIP('pip',86,17)],{bg:SAP,props:[['cs','do/chim-se',70,38,6.4,{fun:'chim',on:'*'}],['meo','do/meo',27,38,9,{fun:'meo',on:'*',z:0}]]}),
 {t:'doc',n:'Kết: món 2 là nho; một quả cam lăn vào chợ',bg:'sap-trai-cay',cast:[...TEAM,PIP('pip-yum'),BA('co-ba-vay')],props:[...FUN,['cam','do/cam',66,4,8,{on:'*'}]],
  pre:[['par',[['mv','cam',104,4,1400,{ease:'ease-in'}],['rot','cam',720,1400]]]],
  say:[['C','Two foods for the feast: bananas and grapes.','Hai món cho bữa tiệc rồi: chuối và nho.'],['Lam','Look, an orange is rolling away!','Nhìn kìa, một quả cam đang lăn mất!']]},
]}; })();
