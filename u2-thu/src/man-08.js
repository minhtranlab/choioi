/* MÀN 8 · Chòi ngắm (The Lookout)
   ⭐ nhìn bằng mắt (see) · ➕ bên cạnh, ở giữa (next to, between) · 🔁 to tiếng/khẽ · âm đầu · trước/sau · mặt số 1–5 · sáng/chiều/tối */
/* 24/12 · bố cục: chòi ngắm có sàn gỗ rộng và một bức vách gỗ thấp ở mép sàn; cả đội đứng trên sàn, dưới chân vách; Polly đậu trên vách.
   Cảnh trên đỉnh đồi (nhìn qua ống nhòm): cái cây và hai tảng đá đứng trên cỏ, cách nhau; thẻ chọn ở trang này nằm dưới thấp, chỗ cỏ trống. */
(()=>{ const PW=['Polly',50,48.4,{w:8,on:'nen'}], TEAM=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}],PW], KE=['ke','do/ke-ong-nhom',72,5,13,{z:3}];
 const TREE=['cay','do/cay-to',20,38,24,{z:1}], D1=['d1','do/da-to',58,36,14,{z:2}], D2=['d2','do/da-to',86,36,14,{z:2}];
U2.L[8]={key:'choi-ngam',en:'The Lookout',vi:'Chòi ngắm',bg0:'choi-ngam',
 clue:['do/pip-nup','Clue nine: two big eyes, and it is very shy!','Manh mối số chín: hai con mắt to, và nó rất nhút nhát!'],
 bye:[['C','To the big tree, on tiptoe!','Nhón chân tới chỗ cái cây to nào!']],
 pages:[
 {t:'doc',n:'Lên tới chòi ngắm',bg:'choi-ngam',go:1,cast:TEAM,props:[KE],
  say:[['C','The lookout, at the top of the steps!','Chòi ngắm, ngay trên đầu bậc thang!'],['Ben','We can see the whole hill.','Mình nhìn được cả ngọn đồi.']]},
 {t:'lam',n:'Mới: nhìn bằng mắt (eyes)',bg:'choi-ngam-tron',cast:[['Na',46,2,{w:46}],['Polly',92,4,{w:8}]],props:[['zy','@na',103,105,58]],
  do:{k:'tap',ids:['zy'],pre:[['cls','zy','show'],['tag','t1',16,58,'eyes',0,'mắt']],cmd:['Na looks far away with her *eyes*. Tap Na’s eyes!','Na nhìn ra xa bằng *mắt*: “eyes”. Con chạm vào mắt của Na nhé!'],
   then:{zy:[['uncls','zy','show'],['cls','zy','right'],['say','P','Eyes! Eyes!','Mắt! Mắt!']]},pr:['You found Na’s eyes!','Con tìm ra mắt của Na rồi!']}},
 {t:'lam',n:'Nói: I see with my eyes',bg:'choi-ngam',cast:[['Na',14,4,{w:18,f:'happy'}],['Lam',78,4,{w:15}],['Ben',92,4,{w:15,dir:'trai'}],['Polly',30,48.4,{w:8,on:'nen',dir:'phai'}]],props:[],
  say:[['Na','I see with my eyes.','Mình nhìn bằng mắt.']],
  do:{k:'mic',who:'Na',model:['I see with my eyes.','Mình nhìn bằng mắt.'],kws:['see','eyes'],x:54,b:80,sk:'L2.W.BODY.03'}},
 {t:'doc',n:'Nhìn lại cả quãng đường',cast:TEAM,props:[KE],
  say:[['C','Look down: the stream, the forest, the bridge!','Nhìn xuống kìa: con suối, khu rừng, cây cầu!'],['Lam','We walked all that way!','Mình đã đi hết chừng ấy đường!']]},
 {t:'lam',n:'Mới phụ: bên cạnh, ở giữa (next to, between)',bg:'dinh-doi',guide:1,cast:[['Polly',86,50.4,{w:8,on:'d2'}]],
  props:[TREE,D1,D2,['lung','do/pip-lung',38,37,7,{z:1}],['zn','@',38,34,15,{cls:'ring',on:'*'}],['zb','@',72,34,15,{cls:'ring',on:'*'}]],
  do:[{k:'tap',ids:['zn'],pre:[['tag','t1',38,58,'next to',0,'bên cạnh']],cmd:['Something orange is *next to* the tree. Tap next to the tree!','Có cái gì màu cam ở *bên cạnh* cái cây: “next to”. Con chạm vào bên cạnh cái cây nhé!'],
    then:{zn:[['cls','lung','u2hop',500],['say','P','Next to! Next to!','Bên cạnh! Bên cạnh!']]}},
   {k:'tap',ids:['zb'],pre:[['untag','t1'],['mv','lung',72,37,700,{arc:6}],['tag','t2',72,58,'between',0,'ở giữa']],cmd:['Now it is *between* the two rocks. Tap between the rocks!','Giờ nó ở *giữa* hai tảng đá: “between”. Con chạm vào giữa hai tảng đá nhé!'],
    then:{zb:[['cls','lung','u2hop',500],['say','P','Between! Between!','Ở giữa! Ở giữa!'],['untag','t2'],['mv','lung',106,37,700],['hide','lung']]}},
   {k:'pick',opts:['zn','zb'],sk:'L2.M.POS.03',lab:[['That is next to the tree.','Đó là bên cạnh cái cây.'],['That is between the two rocks.','Đó là giữa hai tảng đá.']],rounds:[
    {ok:'zb',c:'between',pre:[['unguide']],ask:['Polly flies down to look. Tap between the two rocks!','Polly bay xuống xem. Con chạm vào giữa hai tảng đá nhé!'],pr:['You found the place between the two rocks!','Con tìm ra chỗ giữa hai tảng đá rồi!'],then:[['fly','polly',72,37,800]]},
    {ok:'zn',c:'nextto',ask:['Now tap next to the tree!','Giờ con chạm vào bên cạnh cái cây nhé!'],pr:['You found the place next to the tree!','Con tìm ra chỗ bên cạnh cái cây rồi!'],then:[['fly','polly',38,37,800]]}]}]},
 {t:'xem',n:'Nhìn qua ống nhòm: nó chạy ra sau tảng đá',de:'nhìn qua ống nhòm; nó nấp sau tảng đá',cast:[],props:[TREE,D1,['d2','do/da-to',86,34,16,{z:3}],['lung','do/pip-lung',72,37,7,{z:1}],['duoi','do/pip-duoi',95,44,6,{z:1,hide:1}],['kn','do/kinh-nhin',50,0,100,{z:8}]],
  anim:[['say','C','Ben looks through the binoculars.','Ben nhìn qua ống nhòm.'],['wait',300],['cls','lung','u2hop',500],['wait',500],['mv','lung',86,37,900],['hide','lung'],['show','duoi'],['say','C','It runs behind the rock!','Nó chạy ra sau tảng đá!']]},
 {t:'lam',n:'Ôn: phía trước, phía sau tảng đá',de:'bài học: phía trước, phía sau tảng đá',cast:[],props:[['cay','do/cay-to',14,38,22,{z:1}],['d2','do/da-to',60,18,30,{z:3}],['duoi','do/pip-duoi',79,37,12,{z:1}],['chim','do/chim',58,11,11,{z:5}]],
  do:{k:'pick',opts:['duoi','chim'],sk:'L2.M.POS.03',lab:[['The tail is behind the rock.','Cái đuôi ở phía sau tảng đá.'],['The bird is in front of the rock.','Chú chim ở phía trước tảng đá.']],rounds:[
   {ok:'duoi',c:'behind',ask:['Something hides behind the rock. Tap it!','Có cái gì trốn phía sau tảng đá. Con chạm vào nhé!'],pr:['You found what is behind the rock: a tail!','Con tìm ra thứ ở phía sau tảng đá: một cái đuôi!']},
   {ok:'chim',c:'infront',ask:['Now tap what is in front of the rock!','Giờ con chạm vào thứ ở phía trước tảng đá nhé!'],pr:['You found what is in front of the rock: the bird!','Con tìm ra thứ ở phía trước tảng đá: chú chim!']}]}},
 {t:'lam',n:'Ôn: mặt số 1–5 (nhìn, đếm, chọn số)',cast:[],props:[['cay','do/cay-to',26,36,30,{z:1}],['b1','do/chim',15,66,8,{z:3,on:'cay'}],['b2','do/chim',26,76,8,{z:3,on:'cay'}],['b3','do/chim',37,68,8,{z:3,on:'cay'}],['b4','do/chim',27,58,8,{z:3,on:'cay'}],['d1','do/da-to',66,36,14,{z:2}],['d2','do/da-to',86,36,14,{z:2}]],
  do:[{k:'pick',cards:[['num:3'],['num:4'],['num:5']],ok:1,sk:'L2.M.NUM.03',c:'numeral:4',ask:['Look at the birds in the tree. How many birds?','Con nhìn mấy chú chim trên cây. Có mấy chú chim?'],lab:[['That is the number three.','Đó là số ba.'],null,['That is the number five.','Đó là số năm.']],pr:['You found the number four: four birds!','Con tìm ra số bốn: bốn chú chim!']},
   {k:'pick',cards:[['num:1'],['num:2'],['num:3']],ok:1,sk:'L2.M.NUM.03',c:'numeral:2',ask:['Now look at the rocks. How many rocks?','Giờ con nhìn mấy tảng đá. Có mấy tảng đá?'],lab:[['That is the number one.','Đó là số một.'],null,['That is the number three.','Đó là số ba.']],pr:['You found the number two: two rocks!','Con tìm ra số hai: hai tảng đá!']}]},
 {t:'lam',n:'Ôn: to tiếng hay khẽ (chuông và chim)',bg:'choi-ngam',cast:[],props:[['chuong','do/chuong',26,5,14],['chim','do/chim',74,48.2,10,{on:'nen'}]],
  do:{k:'pick',opts:['chuong','chim'],sk:'L2.W.BODY.05',lab:[['The bell is loud.','Cái chuông kêu to.'],['The little bird is quiet.','Chú chim nhỏ kêu khẽ.']],rounds:[
   {ok:'chim',c:'quiet',replay:1,pre:[['par',[['sfx','bell'],['cls','chuong','u2shake',700]]],['wait',900],['par',[['sfx','tweet'],['cls','chim','u2hop',600]]],['wait',500]],ask:['Listen! Tap the quiet one.','Con nghe nhé! Con chạm vào cái kêu khẽ.'],pr:['You found the quiet one: the little bird!','Con tìm ra cái kêu khẽ: chú chim nhỏ!']},
   {ok:'chuong',c:'loud',ask:['Now tap the loud one!','Giờ con chạm vào cái kêu to nhé!'],pr:['You found the loud one: the bell!','Con tìm ra cái kêu to: cái chuông!'],then:[['sfx','bell'],['cls','chuong','u2shake',700]]}]}},
 {t:'lam',n:'Ôn: âm đầu (bắt đầu giống “bell”, “sun”)',cast:[PW],props:[['chuong','do/chuong',12,5,14]],
  do:[{k:'pick',cards:[['do/mat-troi'],['do/chim']],rowAt:'top',ok:1,sk:'L2.E.PH.06',c:'firstsound',ask:['Which one starts like *bell*? *Sun*, or *bird*?','Từ nào bắt đầu giống “bell”? “Sun” hay “bird”?'],lab:[['Bell, sun: they do not start the same.','“Bell”, “sun”: hai từ này bắt đầu khác nhau.'],null],pr:['Bell, bird: they start the same!','“Bell”, “bird”: hai từ bắt đầu giống nhau!']},
   {k:'pick',cards:[['do/tat'],['do/mu']],rowAt:'top',ok:0,sk:'L2.E.PH.06',c:'firstsound',ask:['Which one starts like *sun*? *Sock*, or *hat*?','Từ nào bắt đầu giống “sun”? “Sock” hay “hat”?'],lab:[null,['Sun, hat: they do not start the same.','“Sun”, “hat”: hai từ này bắt đầu khác nhau.']],pr:['Sun, sock: they start the same!','“Sun”, “sock”: hai từ bắt đầu giống nhau!']}]},
 {t:'lam',n:'Ôn: sáng, chiều hay tối',bg:'choi-ngam-chieu',cast:TEAM,props:[KE],
  do:{k:'pick',cards:[['mot-ngay-sang'],['mot-ngay-chieu'],['mot-ngay-toi']],rowAt:'top',ok:1,sk:'L2.M.POS.02',c:'time:afternoon',ask:['The sun is low, and the sky is orange. Is it morning, afternoon, or night?','Mặt trời xuống thấp, trời ngả màu cam. Bây giờ là buổi sáng, buổi chiều hay buổi tối?'],
   lab:[['That is the morning.','Đó là buổi sáng.'],null,['That is the night.','Đó là buổi tối.']],pr:['You found it: it is afternoon!','Con tìm ra rồi: bây giờ là buổi chiều!']}},
 {t:'doc',n:'Hai con mắt to nhìn lại',bg:'dinh-doi-chieu',de:'nhìn qua ống nhòm; nó nấp sau tảng đá',cast:[],props:[['cay','do/cay-to',16,38,22,{z:1}],['nup','do/pip-nup',60,41,17,{z:1}],['d2','do/da-to',60,20,30,{z:3}],['kn','do/kinh-nhin',50,0,100,{z:8}]],
  say:[['Ben','Two big eyes are looking at us!','Có hai con mắt to đang nhìn mình!'],['C','It is small, and it looks shy.','Nó nhỏ xíu và có vẻ nhút nhát.']]},
 {t:'lam',n:'Manh mối 9 vào sổ, bé tìm tên mình',bg:'choi-ngam-chieu',cast:[['Ben',8,4,{w:15,pose:'cam-do'}],['Na',22,4,{w:15}],['Lam',92,4,{w:15,dir:'trai'}],PW],props:[KE,['so','do/so-manh-moi',8,14,7.5,{z:4,on:'ben'}]],
  say:[['C','Ben draws the two big eyes in the Clue Book.','Ben vẽ hai con mắt to vào Sổ Manh Mối.']],do:{k:'name'}},
 {t:'xem',n:'Cảnh hài: con mắt khổng lồ trong ống nhòm',funny:1,cast:[['Ben',59,4,{w:15}],['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Polly',88,48.4,{w:8,dir:'trai',on:'nen'}]],props:[KE,['kn','do/kinh-nhin',50,0,100,{z:8,hide:1}],['mt','do/mat-to',50,22,40,{z:7,hide:1}]],
  anim:[['say','C','Ben looks one more time.','Ben nhìn thêm một lần nữa.'],['fly','polly',79.5,25,700,8],['par',[['show','kn'],['show','mt'],['sfx','magic']]],['wait',900],['par',[['hide','kn'],['hide','mt']]],
   ['par',[['face','ben','scared'],['pose','ben','nhay',700],['say','Ben','Aaah, a giant eye!','Á, một con mắt khổng lồ!']]],['par',[['say','P','Eyes! Eyes!','Mắt! Mắt!'],['cls','polly','u2hop',900]]],
   ['par',[['sfx','giggle'],['face','ben','happy'],['pose','lam','nhay',900],['pose','na','nhay',900]]]]},
 {t:'doc',n:'Nó chạy về phía cái cây to',cast:TEAM,props:[KE],
  say:[['Na','It went to the big tree.','Nó chạy về phía cái cây to rồi.'],['C','Let’s go and say hello, very quietly.','Mình tới chào nó thật khẽ nhé.']]},
]}; })();
