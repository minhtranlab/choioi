/* MÀN 7 · Tổng duyệt ở nhà hát (Getting Ready at the Theatre) · màn ôn theo dữ liệu của bé
   📊 3 trạm bé cần nhất trong các trạm của cả năm (bản thử: ?yeu=dem,van,truoc-sau; không có dữ liệu: dem, van, truoc-sau)
   🔁 khối nào lăn, khối nào chồng được (SHAPE.07, SHAPE.05) · kể lại một ngày: sáng, chiều, tối; first, next, last (POS.02, POS.05, LS.08) · tả sách bằng 2 câu (LS.07) · làm gì khi hồi hộp (FEEL.05)
   📖 My Book trang 7: trang của các bạn (dấu tay, dấu chân, một chiếc lông vũ) */
(()=>{ const {A,KIDS,PL,pip,SK}=U7.H, K='san-khau', T='san-khau-tron', TEAM=[...KIDS,PL(48)];
 const STAMP={lam:['do/ban-tay-do',22,26,22],na:['do/tim',50,22,20],ben:['do/ban-tay-xanh',80,28,22],pip:['do/dau-chan',36,52,20],polly:['do/long-vu',70,52,20]};
 const stamp=who=>sc=>{ const B=u7B(), p=B.p[7]||(B.p[7]={st:[],en:'My friends and me.',vi:'Các bạn và con.',who:'C'}); if(!p.st.some(q=>q[4]===who)) p.st.push([...STAMP[who],who]); save(); if(sc.ids.tr) sc.ids.tr.innerHTML=u7bookArt(7) };
U7.L[7]=U7.withTram({key:'tong-duyet',en:'Getting Ready at the Theatre',vi:'Tổng duyệt ở nhà hát',bg0:'san-khau',
 clue:['sach:7','The last page: from your friends!','Trang cuối: của các bạn tặng con!'],
 bye:[['C','Next: the big show!','Tiếp theo: buổi diễn lớn!']],
 pages:[
 {t:'doc',n:'Mặt trời xuống sau nhà hát',bg:'nha-hat',go:1,cast:TEAM,props:[pip(62,'pip')],
  say:[['C','The sun goes down behind the theatre.','Mặt trời xuống dần sau nhà hát.'],['Na','Quick, inside: we must get ready!','Nhanh lên, vào trong thôi: mình phải chuẩn bị!']]},
 {t:'doc',n:'Sân khấu còn trống',bg:K,cast:TEAM,props:[pip(62,'pip-o')],
  say:[['C','The stage is big, and still empty.','Sân khấu thật rộng, và vẫn còn trống.'],['Ben','First, we build a little step for the book.','Trước tiên, mình dựng một cái bục nhỏ để đặt sách.']]},
 {t:'lam',n:'Ôn: khối nào lăn, khối nào chồng được',bg:T,cast:[],props:[['hop','do/hop',22,5,15],['bong','do/bong',50,5,13],['lon','do/lon',78,5,11]],
  do:{k:'pick',opts:['hop','bong','lon'],sk:SK('M.SHAPE.07'),sks:[SK('M.SHAPE.05')],lab:[['That is a box.','Đó là cái hộp.'],['That is a ball.','Đó là quả bóng.'],['That is a can.','Đó là cái lon.']],rounds:[
   {ok:'bong',c:'block:roll',ask:['We cannot build with this one: it rolls away. Which one is it?','Thứ này không xếp được: nó cứ lăn đi mất. Đó là thứ nào?'],pr:['You know it: a ball rolls away!','Con biết rồi: quả bóng thì lăn đi mất!'],then:[['mv','bong',56,5,300],['mv','bong',50,5,300]]},
   {ok:'hop',c:'block:stack',ask:['Which one has flat sides all round, so it can stack?','Thứ nào có các mặt đều phẳng, nên xếp chồng lên nhau được?'],pr:['You know it: a box can stack!','Con biết rồi: cái hộp thì xếp chồng được!']},
   {ok:'lon',c:'block:both',ask:['And which one can roll and stack?','Còn thứ nào vừa lăn được, vừa xếp chồng được?'],pr:['You know it: a can can roll and stack!','Con biết rồi: cái lon vừa lăn được, vừa xếp chồng được!']}]}},
 {t:'xem',n:'Lam xếp bục, Polly kéo dây màn',bg:K,cast:[['Lam',22,4,{w:15,pose:'cam-do'}],PL(90,4)],props:[['h1','do/hop',50,5,13,{on:'*'}],['h2','do/hop',63,5,13,{on:'*'}],['h3','do/hop',22,14,10,{z:4,on:'lam'}]],
  anim:[['say','C','Lam stacks the boxes: a step for the book.','Lam xếp chồng mấy cái hộp: thành cái bục để đặt sách.'],['par',[['walk','lam',34,4,600],['mv','h3',34,14,600]]],['mv','h3',56.5,20.5,500,{arc:8}],['sfx','thump'],['pose','lam','vo-tay',800],
   ['fly','polly',90,40,500],['par',[['sfx','whoosh'],['fly','polly',90,4,500]]],['say','P','Curtain up! Curtain down!','Kéo màn lên! Kéo màn xuống!']]},
 {tram:{top:1,skip:0,bg:T}},
 {t:'doc',n:'Tập kể lại chuyện của một ngày',bg:K,cast:TEAM,props:[pip(62,'pip')],
  say:[['C','Now the team practises the story of the day.','Giờ cả đội tập kể lại chuyện của ngày hôm nay.'],['Lam','What came first?','Chuyện gì xảy ra trước tiên nhỉ?']]},
 {t:'lam',n:'Ôn: kể lại một ngày theo tranh (sáng, chiều, tối)',bg:T,cast:[],props:[['chieu','do/the-chieu',20,6,22],['toi','do/the-toi',50,6,22],['sang','do/the-sang',80,6,22]],
  do:{k:'order',ids:['sang','chieu','toi'],sk:SK('E.LS.08'),sks:[SK('M.POS.02'),SK('M.POS.05')],c:'retell:day',cmd:['Tell the story of today. Tap first the morning, next the afternoon, last the night!','Con kể lại chuyện hôm nay nhé. Chạm trước tiên là buổi sáng, tiếp theo là buổi chiều, cuối cùng là buổi tối!'],bad:['Not yet! First the morning, next the afternoon, last the night.','Chưa đúng! Trước tiên là buổi sáng, tiếp theo là buổi chiều, cuối cùng là buổi tối.'],
   each:{sang:['First, in the morning, we made the cover at the cove.','Trước tiên, buổi sáng, mình làm bìa sách ở vịnh.'],chieu:['Next, in the afternoon, we rode the train.','Tiếp theo, buổi chiều, mình đi tàu hoả.'],toi:['Last, at night, we are at the theatre.','Cuối cùng, buổi tối, mình ở nhà hát.']},
   then:{sang:[['cls','sang','u7hop',500]],chieu:[['cls','chieu','u7hop',500]],toi:[['cls','toi','u7hop',500]]},pr:['Morning, afternoon, night: you told the whole day!','Sáng, chiều, tối: con kể được cả một ngày rồi!']}},
 {tram:{top:1,skip:1,bg:T}},
 {t:'lam',n:'Ôn: tả cuốn sách bằng hai câu',bg:T,cast:[['Na',12,4,{w:15}]],props:[['bia','sach:dong',40,6,26]],
  do:[{k:'mic',who:'Na',model:['This is my book.','Đây là cuốn sách của con.'],kws:['this','my','book'],x:74,b:62,sk:SK('E.LS.07'),pre:[['say','Na','My turn: This is my book.','Tới lượt mình: Đây là cuốn sách của mình.']]},
   {k:'mic',quiet:1,who:'Na',model:['It has six pages.','Nó có sáu trang.'],kws:['six','pages'],x:74,b:62,sk:SK('E.LS.07'),pre:[['say','Na','Now say one more thing: It has six pages.','Giờ bạn nói thêm một câu: Nó có sáu trang.']],pr:['Two sentences about your book!','Con nói được hai câu về cuốn sách của mình!']}]},
 {t:'doc',n:'Pip hồi hộp',bg:K,cast:TEAM,props:[pip(64,'pip-so')],pre:[['sfx','pip']],
  say:[['C','Pip looks at all the empty chairs, and Pip’s legs shake.','Pip nhìn những hàng ghế trống, và chân Pip run run.'],['Lam','Pip feels scared of the big show.','Pip thấy sợ buổi diễn lớn.']]},
 {t:'lam',n:'Ôn: làm gì khi sợ; hít thở cùng Pip',bg:T,cast:[['Lam',14,4,{w:15}]],props:[pip(52,'pip-so',{w:17})],
  do:[{k:'pick',cards:[['do/the-tho'],['do/the-om'],['do/the-bo-di']],rowAt:'top',ok:0,oks:[0,1],sk:SK('W.FEEL.05'),c:'bigfeeling',ask:['Pip feels very scared. What can help Pip?','Pip đang sợ lắm. Làm gì thì giúp được Pip?'],lab:[null,null,['Running away does not make the fear smaller.','Bỏ chạy thì nỗi sợ không nhỏ đi đâu.']],pr:['You know it: a slow breath and a hug can help!','Con biết rồi: hít thở chậm và một cái ôm sẽ giúp được!']},
   {k:'hold',id:'pip',ms:2200,sk:SK('W.FEEL.05'),cmd:['Breathe slowly with Pip. Press and hold on Pip!','Con hít thở thật chậm cùng Pip nhé. Con nhấn giữ vào Pip!'],then:[['art','pip','do/pip-vui'],['sfx','magic'],['cls','pip','u7hop',700],['say','Lam','Pip feels better now.','Giờ Pip thấy đỡ hơn rồi.']]}]},
 {t:'xem',n:'Cảnh hài: Polly tập cúi chào, màn rơi xuống',funny:1,bg:K,cast:[['Ben',14,4,{w:15}],PL(50,4)],props:[['man','do/man-do',50,60,26,{hide:1,z:5}]],
  anim:[['say','P','Thank you! Thank you!','Cảm ơn! Cảm ơn!'],['cls','polly','u7hop',500],['cls','polly','u7hop',500],['say','C','Polly practises her bow, again and again.','Polly tập cúi chào, hết lần này tới lần khác.'],['show','man'],['mv','man',50,3,450],['sfx','thump'],['hide','polly'],['wait',400],
   ['mv','man',60,3,500],['mv','man',42,3,600],['par',[['face','ben','surprised'],['sfx','giggle']]],['say','Ben','Who turned off the lights, Polly?','Ai tắt đèn vậy, Polly?']]},
 {tram:{top:1,skip:2,bg:T}},
 {t:'doc',n:'Đèn lồng sáng, khách đang tới',bg:K,cast:TEAM,props:[pip(62,'pip-vui')],
  say:[['C','Outside, the lanterns come on.','Bên ngoài, đèn lồng đã sáng.'],['Na','Our friends are coming, so one more page, quick!','Các bạn đang tới rồi, thêm một trang nữa, nhanh lên!']]},
 {t:'lam',n:'My Book · trang 7: trang của các bạn',bg:T,de:'trang sách của các bạn',cast:[['Lam',9,4,{w:14}],['Na',23,4,{w:14}],['Ben',77,4,{w:14}],PL(64,4,{w:8})],props:[['tr','sach:7',44,9,26,{z:1,on:'*'}],pip(91,'pip-vui',{w:13})],
  do:{k:'tap',ids:['lam','na','ben','pip','polly'],sk:SK('E.LS.06'),c:'book:friends',cmd:['One last page, from your friends. Tap each friend!','Một trang cuối, do các bạn tặng con. Con chạm vào từng bạn nhé!'],
   then:{lam:[['do',stamp('lam')],['sfx','pop']],na:[['do',stamp('na')],['sfx','pop']],ben:[['do',stamp('ben')],['sfx','pop']],pip:[['do',stamp('pip')],['sfx','pip']],polly:[['do',stamp('polly')],['sfx','tweet']]},
   each:{lam:['My hand, for you!','Bàn tay của mình, tặng bạn!','Lam'],na:['A heart, for you!','Một trái tim, tặng bạn!','Na'],ben:['My hand, too!','Bàn tay của mình nữa!','Ben'],pip:['Pip gives a footprint.','Pip tặng một dấu chân.','C'],polly:['A feather, for you!','Một chiếc lông vũ, tặng bạn!','P']},pr:['Now your book is full of friends!','Giờ cuốn sách của con đầy ắp bạn bè!']}},
]}); })();
