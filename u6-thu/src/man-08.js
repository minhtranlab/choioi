/* MÀN 8 · Đường ven biển (The Coast Road)
   ⭐ 12 chữ đã học, hỏi lẫn (s a t p · d g c m · i n o k) · ➕ ghi chữ đầu cho hình vẽ (car: c, train: t, plane: p, motorbike: m)
   🔁 xếp khối, because · hình và chữ đầu (Unit 4) · tô số (số 10 trên cột cây số) · fast / slow */
(()=>{ const {A,KIDS,pip,SK,sign}=U6.H, D='duong-bien', T='duong-bien-tron', X6=[10,26,42,58,74,90];
 const TRUCK=A('xe','xe-tai',50,5,{w:70,z:2,on:'nen'}), CREW=[['Lam',22,30,{w:11.5,z:1,on:'xe'}],['Na',32.5,30,{w:11.5,z:1,on:'xe'}],['Ben',43,30,{w:11.5,z:1,on:'xe'}],['Polly',76,48.5,{w:7,z:4,on:'xe'}]], PIPT=a=>pip(53.4,a||'pip',{b:32,w:9.4,z:1,on:'xe'});
 const LAB={s:['That letter is for sun.','Chữ đó là chữ đầu của “sun”.'],a:['That letter is for apple.','Chữ đó là chữ đầu của “apple”.'],t:['That letter is for truck.','Chữ đó là chữ đầu của “truck”.'],p:['That letter is for plane.','Chữ đó là chữ đầu của “plane”.'],d:['That letter is for dog.','Chữ đó là chữ đầu của “dog”.'],g:['That letter is for goose.','Chữ đó là chữ đầu của “goose”.'],
  c:['That letter is for car.','Chữ đó là chữ đầu của “car”.'],m:['That letter is for motorbike.','Chữ đó là chữ đầu của “motorbike”.'],i:['That letter is for insect.','Chữ đó là chữ đầu của “insect”.'],n:['That letter is for nest.','Chữ đó là chữ đầu của “nest”.'],o:['That letter is for orange.','Chữ đó là chữ đầu của “orange”.'],k:['That letter is for kite.','Chữ đó là chữ đầu của “kite”.']};
 const signs=L=>L.map((c,i)=>['b'+c,'bien:'+c,X6[i],4,11.4,{}]);
 const ask=(c,en,vi)=>({ok:'b'+c,c:'ltr:'+c,ask:[en,vi],pr:[`You found the letter ${c}!`,`Con tìm ra chữ “${c}” rồi!`]});
 const label=(art,w,x,word,vi,c,others)=>[{k:'pick',cards:[c,...others].sort().map(l=>['ltr:'+l]),rowAt:'top',ok:[c,...others].sort().indexOf(c),sk:SK.wr9,c:'label:'+word,ask:[`This drawing is the *${word}*. Which letter does ${word} start with?`,`Hình vẽ này là “${word}”, ${vi}. “${word}” bắt đầu bằng chữ nào?`],lab:[c,...others].sort().map(l=>l===c?null:LAB[l]),pr:[`${word[0].toUpperCase()+word.slice(1)} starts with ${c}!`,`“${word}” bắt đầu bằng chữ “${c}”!`]},
   {k:'write',ch:c,at:[x,62],size:36,col:'#C2315A',sk:SK.wr9,c:'label:write:'+c,cmd:[`Write *${c}* under the ${word}!`,`Con viết chữ “${c}” dưới hình ${vi} nhé!`],pr:[`You labelled the ${word}!`,`Con ghi được chữ cho hình ${vi} rồi!`]}];
U6.L[8]={key:'duong-bien',en:'The Coast Road',vi:'Đường ven biển',bg0:'duong-bien',
 clue:['ve:bien:t','A ticket for the Ticket Book: the letter sign!','Một tấm vé cho Sổ Vé: tấm biển chữ!'],
 bye:[['C','Next: Fern Cove, at last!','Tiếp theo: cuối cùng cũng tới Vịnh Dương Xỉ!']],
 pages:[
 {t:'doc',n:'Xe tải leo dốc',bg:D,de:'cả đội ngồi trên thùng xe',cast:[...CREW],props:[TRUCK,PIPT('pip-vui')],pre:[['sfx','vroom']],
  say:[['C','The truck climbs the hill road, slow and steady.','Xe tải leo lên con đường đồi, chậm mà chắc.'],['C','Far below, the sea shines, and the sun is low.','Phía dưới xa, mặt biển lấp lánh, và mặt trời đã xuống thấp.']]},
 {t:'lam',n:'Ôn: fast / slow; cái gì lăn; because',bg:T,cast:[],props:[A('xe','xe-tai',24,5,{w:38}),A('may','xe-may',10,28,{z:0})],
  do:[{k:'pick',opts:['xe','may'],ok:'xe',sk:SK.t3,c:'slow',pre:[['par',[['mv','xe',36,5,2200,{ease:'linear'}],['mv','may',88,28,1000,{ease:'ease-in'}],['sfx','vroom']]]],ask:['A motorbike goes by. Which one is *slow* on the hill?','Một chiếc xe máy vượt qua. Trên dốc, xe nào đi *chậm*?'],lab:[null,['The motorbike is fast.','Xe máy đi nhanh.']],pr:['The truck is slow, because it is heavy!','Xe tải đi chậm, vì nó nặng!']},
   {k:'pick',cards:[['do/hop'],['do/dua-hau']],rowAt:'top',ok:1,sk:SK.sh7,c:'roll:which',ask:['The road is bumpy. Which one can roll off the truck?','Đường xóc lắm. Thứ nào có thể lăn khỏi xe?'],lab:[['A box has flat sides: it stays.','Cái hộp có mặt phẳng: nó nằm yên.'],null],pr:['The watermelon can roll, because it is round!','Quả dưa hấu lăn được, vì nó tròn!']}]},
 {t:'doc',n:'Biển chữ bên đường',bg:D,de:'cả đội ngồi trên thùng xe',cast:[...CREW],props:[TRUCK,PIPT('pip-o')],
  say:[['Lam','Look, letter signs by the road: let’s play a game!','Nhìn kìa, bên đường có biển chữ: mình chơi một trò đi!'],['C','Every sign shows one of the letters we know.','Mỗi tấm biển có một chữ mình đã biết.']]},
 {t:'lam',n:'Ôn Unit 4: hình nào, chữ đầu nào (d, s, c)',bg:T,cast:[],props:[A('cho','cho',22,35,{w:13,on:'nen'}),A('meo','meo',78,35,{w:11,on:'nen'})],
  do:{k:'pick',cards:[['ltr:c'],['ltr:d'],['ltr:m'],['ltr:s']],rowAt:'top',sk:'L2.E.PH.09',lab:[LAB.c,LAB.d,LAB.m,LAB.s],rounds:[
   {ok:1,c:'ltr:d',pre:[['sfx','woof']],ask:['A *dog* runs after the truck. Tap the first letter of dog!','Một chú “dog”, chú chó, chạy theo xe tải. Con chạm vào chữ đầu của “dog” nhé!'],pr:['Dog starts with d!','“Dog” bắt đầu bằng chữ “d”!']},
   {ok:0,c:'ltr:c',pre:[['sfx','meow']],ask:['A *cat* sits by the road. Tap the first letter of cat!','Một chú “cat”, chú mèo, ngồi bên đường. Con chạm vào chữ đầu của “cat” nhé!'],pr:['Cat starts with c!','“Cat” bắt đầu bằng chữ “c”!']},
   {ok:3,c:'ltr:s',ask:['And the *sun* is going down. Tap the first letter of sun!','Còn “sun”, mặt trời, đang xuống. Con chạm vào chữ đầu của “sun” nhé!'],pr:['Sun starts with s!','“Sun” bắt đầu bằng chữ “s”!']}]}},
 {t:'lam',n:'Mới: 12 chữ hỏi lẫn (t, m, k, n, a)',bg:T,cast:[],props:signs(['k','t','a','n','m','s']),
  do:{k:'pick',opts:['k','t','a','n','m','s'].map(c=>'b'+c),sk:SK.ph11,lab:['k','t','a','n','m','s'].map(c=>LAB[c]),rounds:[
   ask('t','Six signs go by. Tap the letter *t*, for truck!','Sáu tấm biển lướt qua. Con chạm vào chữ “t”, chữ đầu của “truck”, nhé!'),ask('m','Tap *m*, for motorbike!','Con chạm vào chữ “m”, chữ đầu của “motorbike”, nhé!'),ask('k','Tap *k*, for kite!','Con chạm vào chữ “k”, chữ đầu của “kite”, nhé!'),
   ask('n','Tap *n*, for nest!','Con chạm vào chữ “n”, chữ đầu của “nest”, nhé!'),ask('a','And tap *a*, for apple!','Còn chữ “a”, chữ đầu của “apple”, con chạm vào nhé!')]}},
 {t:'lam',n:'Mới: 12 chữ hỏi lẫn (p, o, i, g); bé đọc ba chữ',bg:T,cast:[],props:signs(['o','g','p','d','i','c']),
  do:[{k:'pick',opts:['o','g','p','d','i','c'].map(c=>'b'+c),sk:SK.ph11,lab:['o','g','p','d','i','c'].map(c=>LAB[c]),rounds:[
    ask('p','Six more signs! Tap the letter *p*, for plane.','Thêm sáu tấm biển nữa! Con chạm vào chữ “p”, chữ đầu của “plane”, nhé.'),ask('o','Tap *o*, for orange!','Con chạm vào chữ “o”, chữ đầu của “orange”, nhé!'),
    ask('i','Tap *i*, for insect!','Con chạm vào chữ “i”, chữ đầu của “insect”, nhé!'),ask('g','And tap *g*, for goose!','Còn chữ “g”, chữ đầu của “goose”, con chạm vào nhé!')]},
   {k:'mic',who:'Na',model:['p, d, c.','p, d, c.'],kws:['p','d','c'],x:50,b:88,sk:SK.ph11}]},
 {t:'xem',n:'Cảnh hài: xe xóc, bút của Ben chạy ngoằn ngoèo thành một con đường',funny:1,bg:'trang-so',cast:[],props:[['bc','do/but-chi',20,50,5,{z:7,rot:20,on:'*'}],['zz','<svg viewBox="0 0 120 24"><polyline points="2,12 14,4 26,20 38,4 50,20 62,4 74,20 86,6 98,16 118,12" fill="none" stroke="#3A1B49" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',50,40,56,{hide:1}],A('oto','o-to',66,49,{w:16,hide:1,on:'zz'})],
  anim:[['sfx','thump'],['say','C','Bump: the truck jumps, and so does Ben’s pencil.','Xóc một cái: xe tải nảy lên, bút của Ben cũng nảy theo.'],['par',[['show','zz'],['mv','bc',80,46,900],['sfx','slide']]],
   ['say','Na','It is a road: draw a car on it!','Thành con đường rồi: bạn vẽ thêm chiếc ô tô lên đi!'],['par',[['show','oto'],['sfx','pop']]],['sfx','giggle']]},
 {t:'doc',n:'Hình vẽ chưa có tên',bg:D,de:'cả đội ngồi trên thùng xe',cast:[...CREW],props:[TRUCK,PIPT('pip')],
  say:[['C','Ben draws every ride of the trip in the Ticket Book.','Ben vẽ lại từng chiếc xe của chuyến đi vào Sổ Vé.'],['Ben','But my drawings have no letters yet!','Nhưng hình vẽ của mình chưa có chữ nào cả!']]},
 {t:'lam',n:'Mới phụ: ghi chữ đầu cho hình car và train',bg:'trang-so',cast:[],props:[A('h1','o-to',30,54,{w:24}),A('h2','dau-tau',72,54,{w:22})],
  do:[...label('o-to',26,30,'car','ô tô','c',['m','t']),...label('dau-tau',30,72,'train','tàu hoả','t',['c','p'])]},
 {t:'lam',n:'Mới phụ: ghi chữ đầu cho hình plane và motorbike',bg:'trang-so',cast:[],props:[A('h1','may-bay',30,54,{w:30}),A('h2','xe-may',72,54,{w:13})],
  do:[...label('may-bay',32,30,'plane','máy bay','p',['d','t']),...label('xe-may',16,72,'motorbike','xe máy','m',['n','p'])]},
 {t:'xem',n:'Cảnh hài: Pip vẽ "máy bay" trông như quả chuối',funny:1,bg:'trang-so',cast:[['Polly',84,8,{w:9}]],props:[pip(16,'pip-vui',{b:8,w:15}),A('ch','chuoi',50,48,{w:22,hide:1,rot:-12}),['lp','ltr:p',50,26,10,{hide:1}]],
  anim:[['say','C','Pip wants to draw a plane, too.','Pip cũng muốn vẽ một chiếc máy bay.'],['par',[['show','ch'],['sfx','slide']]],['wait',500],['par',[['show','lp'],['sfx','pop']]],['say','P','P for Pip’s banana!','P là quả chuối của Pip!'],['par',[['cls','pip','u6hop',700],['sfx','giggle']]]]},
 {t:'lam',n:'Ôn Màn 3: viết số 10 lên cột cây số',bg:T,cast:[],props:[['c8','cot:8',14,5,13,{}],['c9','cot:9',34,5,13,{}],['c10','cot:',66,5,34,{}]],
  do:{k:'write',ch:'10',at:[66,67],size:30,sk:SK.n16,c:'write:10',cmd:['The stones count the way: eight, nine, and then? Write *ten* on the big stone!','Những cột đá đếm đường đi: tám, chín, rồi tới số mấy? Con viết số *mười* lên cột đá to nhé!'],pr:['You wrote the number ten!','Con viết được số mười rồi!']}},
 {t:'doc',n:'Cột số mười: sắp tới nơi',bg:D,de:'cả đội ngồi trên thùng xe',cast:[...CREW],props:[TRUCK,PIPT('pip-vui')],
  say:[['Na','Stone number ten: we are nearly there!','Cột đá số mười: mình sắp tới nơi rồi!'],['C','The sky turns orange and pink.','Bầu trời ngả sang màu cam và hồng.']]},
 {t:'doc',n:'Trên đỉnh dốc: Vịnh Dương Xỉ',bg:'vinh-chieu',cast:[...KIDS],props:[pip(52,'pip-chao')],pre:[['sfx','brake']],
  say:[['C','At the top of the hill, the truck stops.','Lên tới đỉnh dốc, xe tải dừng lại.'],['C','Down there, in the last light: Fern Cove!','Phía dưới kia, trong ánh nắng cuối ngày: Vịnh Dương Xỉ!']]},
 sign(T,'tấm biển chữ','Polly gives you the ticket of the coast road.','Polly tặng con tấm vé của đường ven biển.'),
]}; })();
