/* MÀN 6 · Quán phở (The Noodle Shop)
   ⭐ "I like ___." / "I don't like ___." · ➕ chữ t: âm đầu và nét viết · 🟡 rice, fish, chicken · 🔁 kết cấu · bớt một · vị · mặt số 10 · "I feel ___" (U1) · kẻ đường thẳng (U2) */
/* Bố cục: quán phở có quầy ở dải giữa. Cái bàn inox là đồ vật của trang, tô và đĩa nằm trên mặt bàn. Trang nhìn gần dùng mặt bàn (quan-ban): món ăn nằm thành một hàng,
   cách nhau từ 24%. Trang chữ t dùng nền trơn (quan-pho-tron) với cái bảng đen. */
(()=>{ const PIP=(art,x=91,w=16,o={})=>['Pip',x,4,{w,art:'do/'+art,...o}], TEAM=[['Lam',8,4,{w:15}],['Na',21.5,4,{w:15}],['Ben',78,4,{w:15,dir:'trai'}]];
 const BAN=['ban','do/ban-inox',50,4,40], TOP=24.6, BOWLS=[['p1','do/pho',40,TOP,10,{on:'ban',z:4}],['p2','do/pho',52,TOP,10,{on:'ban',z:4}],['p3','do/pho',64,TOP,10,{on:'ban',z:4}]];
 const DISH=[['com','do/com',20,8,17,{on:'nen'}],['ca','do/ca',50,8,21,{on:'nen'}],['ga','do/ga',80,8,13,{on:'nen'}]];
 const NO=[['ht','do/hanh-tay',22,8,13,{on:'nen'}],['ch','do/chanh',50,8,15,{on:'nen'}],['cc','do/ca-chua',78,8,13,{on:'nen'}]];
 const CX=[18,32,46,60,74], CG=[...CX.map((x,i)=>['g'+(i+1),'do/cha-gio',x,21,11,{on:'nen'}]),...CX.map((x,i)=>['g'+(i+6),'do/cha-gio',x,7,11,{on:'nen'}])];
U3.L[6]={key:'quan-pho',en:'The Noodle Shop',vi:'Quán phở',bg0:'quan-pho',
 clue:['do/ca','Card seven: Pip likes fish!','Thẻ số bảy: Pip thích cá!'],
 bye:[['C','Now let’s shop for Pip’s party: off to the supermarket!','Giờ mình đi mua đồ làm tiệc cho Pip: tới siêu thị nào!']],
 pages:[
 {t:'doc',n:'Trưa rồi, cả đội vào quán phở',bg:'quan-pho',go:1,cast:[...TEAM,PIP('pip-doi')],props:[BAN,...BOWLS,['hn','do/hoi-nong',52,36,6,{cls:'u3steam',on:'*'}]],
  say:[['C','It is lunch time at the noodle shop.','Trưa rồi, cả đội vào quán phở.'],['Na','Three bowls of noodle soup, please!','Cho tụi con ba tô phở ạ!']]},
 {t:'lam',n:'Ôn: nói "I feel hungry!"',cast:[['Lam',8,4,{w:15}],['Na',21.5,4,{w:15}],['Ben',76,4,{w:16,dir:'trai',pose:'nhay'}],PIP('pip-doi')],
  say:[['Ben','I feel hungry!','Mình thấy đói bụng: “I feel hungry!”']],
  do:{k:'mic',who:'Ben',model:['I feel hungry!','“I feel hungry!”'],kws:['feel','hungry'],x:62,b:66,sk:'L2.E.LS.03'}},
 {t:'lam',n:'Mầm: rice, fish, chicken',bg:'quan-ban',cast:[],props:DISH,
  do:{k:'tap',ids:['com','ca','ga'],cmd:['Three more dishes come to the table. Tap each one, and hear its name!','Thêm ba món nữa được mang ra bàn. Con chạm vào từng món để nghe tên nhé!'],each:{com:['Rice.','Cơm: “rice”.'],ca:['A fish.','Con cá: “fish”.'],ga:['Chicken.','Thịt gà: “chicken”.']}}},
 {t:'doc',n:'Mới: Lam thích cá, Na thích gà',bg:'quan-pho',cast:[['Lam',10,4,{w:17,pose:'cam-do'}],['Na',30,4,{w:17,pose:'cam-do'}],['Ben',78,4,{w:15,dir:'trai'}],PIP('pip-ha')],props:[['ca','do/ca',10,9,11,{on:'lam',z:4}],['ga','do/ga',30,9,7,{on:'na',z:4}]],
  say:[['Lam','I like fish!','Mình thích cá: “I like fish!”'],['Na','I like chicken!','Mình thích gà: “I like chicken!”']]},
 {t:'lam',n:'Mới: bé chọn món mình thích rồi nói "I like ___!"',bg:'quan-ban',cast:[],props:DISH,
  do:{k:'like',items:[['com','rice','rice'],['ca','fish','fish'],['ga','chicken','chicken']],frame:['I like {x}!','“I like {x}!”'],who:'Lam',kw:['like'],x:50,b:62,sk:'L2.W.FOOD.04',
   cmd:['What do you like? Tap one!','Con thích món nào? Con chạm vào một món nhé!']}},
 {t:'lam',n:'Mới: bé chọn món mình không thích rồi nói "I don’t like ___!"',props:NO,
  do:{k:'like',items:[['ht','onion','onion'],['ch','lime','lime'],['cc','tomato','tomato']],frame:['I don’t like {x}!','“I don’t like {x}!”'],who:'Na',kw:['don’t','like'],x:50,b:62,sk:'L2.W.FOOD.04',auto:1,
   pre:[['say','Na','I don’t like onion!','Mình không thích hành tây: “I don’t like onion!”']],cmd:['Now tap one that you don’t like!','Giờ con chạm vào một món mà con không thích nhé!']}},
 {t:'lam',n:'Mới: nghe bạn nói rồi tìm món bạn thích, món bạn không thích',bg:'quan-pho',cast:[['Na',12,4,{w:16}],['Ben',88,4,{w:16,dir:'trai'}]],props:[],
  do:{k:'pick',cards:[['do/ca'],['do/ga'],['do/hanh-tay']],rowAt:'top',sk:'L2.W.FOOD.04',lab:[['That is a fish.','Đó là con cá: “fish”.'],['That is chicken.','Đó là thịt gà: “chicken”.'],['That is an onion.','Đó là củ hành tây: “onion”.']],rounds:[
   {ok:1,c:'like',replay:1,pre:[['pose','na','nhay',600],['say','Na','I like chicken!','“I like chicken!”']],ask:['Which one does Na like?','Na thích món nào?'],pr:['You found it: Na likes chicken!','Con tìm ra rồi: Na thích gà!']},
   {ok:2,c:'dontlike',replay:1,pre:[['face','ben','sad'],['say','Ben','I don’t like onion!','“I don’t like onion!”']],ask:['Which one does Ben not like?','Ben không thích món nào?'],pr:['You found it: Ben does not like onion!','Con tìm ra rồi: Ben không thích hành tây!']}]}},
 {t:'lam',n:'Mới phụ: table bắt đầu bằng chữ t; ôn chữ s, a',bg:'quan-pho-tron',cast:[['Polly',10,4,{w:8,dir:'phai'}]],props:[['bd','do/bang-den',76,4,34],['t','chu:t',76,18,11,{z:4,on:'bd',cls:'u3phan'}]],
  do:[{k:'pick',cards:[['do/ban-go'],['do/the-mat-troi']],rowAt:'top',ok:0,sk:'L2.E.PH.07',c:'t',pre:[['say','C','Table starts with this letter, *t*.','“Table” bắt đầu bằng chữ này, chữ “t”.']],ask:['Which one starts with t: table, or sun?','Từ nào bắt đầu bằng chữ “t”: “table”, hay “sun”?'],lab:[null,['Sun starts with s.','“Sun” bắt đầu bằng chữ “s”.']],pr:['You found it: table starts with t!','Con tìm ra rồi: “table” bắt đầu bằng chữ “t”!']},
   {k:'pick',cards:[['do/tao'],['do/tra-da']],rowAt:'top',ok:1,sk:'L2.E.PH.07',c:'t',ask:['And now: apple, or tea?','Còn bây giờ: “apple”, hay “tea”?'],lab:[['Apple starts with a.','“Apple” bắt đầu bằng chữ “a”.'],null],pr:['You found it: tea starts with t!','Con tìm ra rồi: “tea” bắt đầu bằng chữ “t”!']},
   {k:'pick',cards:[['chu:s'],['chu:t'],['chu:a']],rowAt:'top',ok:1,sk:'L2.E.PH.07',c:'t:letter',ask:['Tomato, tea, table: which letter do they start with?','“Tomato”, “tea”, “table”: các từ này bắt đầu bằng chữ nào?'],lab:[['That is the letter s, like sun.','Đó là chữ “s” của “sun”.'],null,['That is the letter a, like apple.','Đó là chữ “a” của “apple”.']],pr:['You found it: they all start with t!','Con tìm ra rồi: các từ đó đều bắt đầu bằng chữ “t”!']}]},
 {t:'lam',n:'Ôn: kẻ đường thẳng (thẳng như chiếc đũa)',cast:[['Polly',10,4,{w:8,dir:'phai'}]],props:[['dua','do/doi-dua',50,8,34,{on:'nen'}]],
  do:[{k:'trace',path:[[38,24],[38,70]],col:'#B5733E',sk:'L2.E.WR.03',c:'straight',cmd:['Chopsticks are straight. Draw a straight line down!','Chiếc đũa thì thẳng. Con kẻ một đường thẳng từ trên xuống nhé!'],pr:['You drew a straight line down!','Con kẻ được một đường thẳng từ trên xuống rồi!']},
   {k:'trace',path:[[48,46],[84,46]],col:'#B5733E',sk:'L2.E.WR.03',c:'straight',cmd:['Now a straight line across!','Giờ con kẻ một đường thẳng nằm ngang nhé!'],pr:['You drew a straight line across!','Con kẻ được một đường thẳng nằm ngang rồi!']}]},
 {t:'lam',n:'Mới phụ: viết chữ t',cast:[['Polly',93,4,{w:8,dir:'trai'}]],props:[['bd','do/bang-den',48,3,64]],
  do:{k:'write',ch:'t',at:[48,63],size:.8,sk:'L2.E.WR.06',c:'write:t',cmd:['The letter t is two straight lines: down, then across. Start at the green dot!','Chữ “t” có hai nét thẳng: kéo xuống, rồi gạch ngang. Con bắt đầu từ chấm xanh nhé!'],pr:['You wrote the letter t!','Con viết được chữ “t” rồi!'],
   end:[['P','T for table! T for tea!','“T” của “table”! “T” của “tea”!']]}},
 {t:'lam',n:'Ôn: kết cấu (chả giò giòn, cơm mềm)',bg:'quan-ban',cast:[],props:[['cg','do/cha-gio',20,8,19,{on:'nen'}],['com','do/com',50,8,17,{on:'nen'}],['cam','do/cam-cat',80,8,17,{on:'nen'}]],
  do:{k:'pick',opts:['cg','com','cam'],sk:'L2.W.FOOD.03',lab:[['A spring roll is crunchy.','Chả giò thì giòn.'],['Rice is soft.','Cơm thì mềm.'],['An orange is juicy.','Cam thì mọng nước.']],rounds:[
   {ok:'cg',c:'crunchy',ask:['Pip wants something crunchy. Which one is crunchy?','Pip muốn ăn một món giòn. Cái nào giòn?'],pr:['You found the crunchy one: the spring roll!','Con tìm ra thứ giòn rồi: chả giò!']},
   {ok:'com',c:'soft',ask:['And which one is soft?','Còn cái nào mềm?'],pr:['You found the soft one: the rice!','Con tìm ra thứ mềm rồi: cơm!']}]}},
 {t:'lam',n:'Ôn: mặt số 10, bớt một (mười bớt một còn chín)',cast:[PIP('pip-ha',91,15)],props:CG,
  do:{k:'pick',cards:[['num:9'],['num:10'],['num:8']],rowAt:'top',rounds:[
   {ok:1,sk:'L2.M.NUM.07',c:'numeral:10',ask:['Ten spring rolls for the table. Find the number ten!','Mười cái chả giò cho cả bàn. Con tìm số mười nhé!'],lab:[['That is the number nine.','Đó là số chín.'],null,['That is the number eight.','Đó là số tám.']],pr:['You found the number ten!','Con tìm ra số mười rồi!']},
   {ok:0,sk:'L2.M.ADD.02',c:'oneless:10',pre:[['mv','g5',85,13,500,{arc:8}],['par',[['sfx','bigcrunch'],['hide','g5'],['art','pip','do/pip-an'],['cls','pip','u3chew',800]]],['art','pip','do/pip-yum']],ask:['Pip eats one spring roll. Ten, and one less: how many now?','Pip ăn mất một cái chả giò. Mười bớt một còn mấy?'],
    lab:[null,['That is ten. One spring roll is gone now.','Đó là số mười. Giờ đã mất một cái rồi.'],['That is eight. Count the spring rolls!','Đó là số tám. Con đếm lại số chả giò nhé!']],pr:['You found it: ten, and one less, is nine!','Con tìm ra rồi: mười bớt một còn chín!']}]}},
 {t:'lam',n:'Ôn: vị (chanh chua, muối mặn)',cast:[],props:[['ch','do/chanh',50,8,17,{on:'nen'}],['mu','do/muoi',50,8,15,{on:'nen',hide:1}]],
  do:{k:'pick',cards:[['do/pip-yum'],['do/pip-chua'],['do/pip-man']],rowAt:'top',optCls:'big',sk:'L2.W.FOOD.03',
   lab:[['That is Pip’s sweet face.','Đó là bộ mặt của Pip khi ăn ngọt.'],['That is Pip’s sour face.','Đó là bộ mặt của Pip khi ăn chua.'],['That is Pip’s salty face.','Đó là bộ mặt của Pip khi ăn mặn.']],rounds:[
   {ok:1,c:'sour',ask:['Na squeezes lime into her soup. Which face is the sour face?','Na vắt chanh vào tô phở. Bộ mặt nào là bộ mặt chua?'],pr:['You found Pip’s sour face!','Con tìm ra bộ mặt chua của Pip rồi!']},
   {ok:2,c:'salty',pre:[['hide','ch'],['show','mu']],ask:['Ben adds a little salt. Which face is the salty face?','Ben thêm một chút muối. Bộ mặt nào là bộ mặt mặn?'],pr:['You found Pip’s salty face!','Con tìm ra bộ mặt mặn của Pip rồi!']}]}},
 {t:'xem',n:'Cảnh hài: sợi phở dài kéo luôn tô của Lam',funny:1,bg:'quan-pho-tron',cast:[['Lam',12,4,{w:16}],['Na',92,4,{w:14,dir:'trai'}],PIP('pip-ha',72,18)],
  props:[['ban','do/ban-inox',40,4,44],['to','do/pho',30,26.6,12,{on:'ban',z:4}],['soi','do/soi-pho',47,30,26,{on:'*',z:5,hide:1}]],
  anim:[['say','C','Pip finds the end of a very long noodle…','Pip tìm thấy đầu một sợi phở rất dài…'],['show','soi'],['par',[['sfx','slurp'],['art','pip','do/pip-an'],['cls','pip','u3chew',900]]],
   ['par',[['sfx','slurp'],['mv','to',52,26.6,900],['mv','soi',60,30,900],['sc','soi',.5,900],['face','lam','surprised']]],['hide','soi'],['say','Lam','Hey, that is my bowl!','Ơ, tô của mình mà!'],
   ['par',[['sfx','giggle'],['pose','na','nhay',900],['art','pip','do/pip-vui'],['cls','pip','u3hop',900]]],['say','P','Slurp! Slurp!','Xì xụp! Xì xụp!']]},
 {t:'doc',n:'Pip thích cá',bg:'quan-pho',cast:[...TEAM,PIP('pip-yum')],props:[BAN,['dia','do/dia-tron',52,TOP,13,{on:'ban',z:4}]],
  say:[['C','Pip eats a whole fish, and licks the plate.','Pip ăn hết cả một con cá, rồi liếm sạch cái đĩa.'],['Ben','Pip likes fish: that goes on the menu.','Pip thích cá: món này được ghi vào thực đơn.']]},
 U3.signPage([['Ben',9,4,{w:15}],['Na',23,4,{w:15}],PIP('pip',82,17)],{bg:'quan-pho-tron'}),
]}; })();
