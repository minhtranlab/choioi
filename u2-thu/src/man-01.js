/* MÀN 1 · Bờ suối (The Stream)
   ⭐ đếm 6–7 · ➕ nét tròn, cong, zigzag · 🟡 thêm một (5 → 6, ở đây 6 → 7) · 🔁 vai/gối/ngón chân · đếm miệng đến 10 · nhìn nhanh 1–3 */
/* 24/12 · bố cục: toàn cảnh (bo-suoi: suối ở bên phải, cả đội đứng bờ trái; bo-suoi-kia: sau khi qua suối, cả đội đứng bờ phải) chỉ để kể chuyện;
   trang đếm và trang đặt đá dùng cảnh cận (bo-suoi-gan): đá to, nằm trong nước, không có ai đứng che. Không hình nào đè lên hình nào. */
(()=>{ const SW=[53,59,65,71,77,83,89], SK=[11,17,23,29,35,41,47], XG=[12.5,25,37.5,50,62.5,75,87.5];
 const stone=(i,o)=>['s'+(i+1),'do/da-buoc',SW[i],9.3,5.5,{on:'nen',...(o||{})}], stoneK=i=>['s'+(i+1),'do/da-buoc',SK[i],9.3,5.5,{on:'nen'}], big=i=>['s'+(i+1),'do/da-buoc-to',XG[i],8.6,9.5,{on:'nen'}];
 const KIDS=[['Ben',6,4,{w:14}],['Na',18.5,4,{w:14}],['Lam',31,4,{w:14}]], FAR=[['Lam',68,4,{w:14}],['Na',80,4,{w:14}],['Ben',92,4,{w:14}]], PL=['Polly',96.5,9,{w:7}], PR=['Polly',57.5,4,{w:7,dir:'phai'}];
 const circ=(cx,cy,rx,ry)=>[...Array(13).keys()].map(k=>{ const a=-Math.PI/2+k*Math.PI/6; return [+(cx+rx*Math.cos(a)).toFixed(1),+(cy+ry*Math.sin(a)).toFixed(1)] });
U2.L[1]={key:'bo-suoi',en:'The Stream',vi:'Bờ suối',bg0:'bo-suoi',
 clue:['do/dau-chan-uot','Clue two: it can jump across the stream!','Manh mối số hai: nó nhảy được qua suối!'],
 bye:[['C','Next, we look in the forest.','Tiếp theo, mình vào rừng tìm nhé.']],
 pages:[
 {t:'doc',n:'Dấu chân dừng ở mép nước',bg:'bo-suoi',go:1,cast:[...KIDS,PL],props:[['f1','do/dau-chan-bun',40,13,4.5,{rot:60}],['f2','do/dau-chan-bun',44.5,5,4.5,{rot:60}]],
  say:[['C','The footprints go down to a stream.','Dấu chân đi xuống một con suối.'],['C','They stop at the water!','Tới mép nước thì hết!']]},
 {t:'lam',n:'Ôn: nước sâu tới gối, Polly đậu trên vai',bg:'bo-suoi-gan',cast:[['Lam',46,12,{w:44}],['Polly',88,27,{w:8,on:'lam'}]],
  props:[['nuoc','do/nuoc-suoi',50,13,130,{z:4,on:'*'}],['zm','@lam',100,120,170],['zs','@lam',128,158,34,{two:1}],['zk','@lam',100,208,66,{ar:1.375}]],
  do:{k:'pick',opts:['zs','zk','zm'],sk:'L2.W.BODY.02',lab:[['That is his shoulder.','Đó là vai.'],['That is his knee.','Đó là đầu gối.'],null],rounds:[
   {ok:'zk',c:'knee',ask:['The water comes up to Lam’s knee. Tap Lam’s knee!','Nước cao tới đầu gối của Lam. Con chạm vào đầu gối của Lam nhé!'],pr:['You found Lam’s knee!','Con tìm ra đầu gối của Lam rồi!']},
   {ok:'zs',c:'shoulder',pre:[['fly','polly',52.2,43.6,700]],ask:['Polly sits on Lam’s shoulder. Tap Lam’s shoulder!','Polly đậu trên vai Lam. Con chạm vào vai của Lam nhé!'],pr:['You found Lam’s shoulder!','Con tìm ra vai của Lam rồi!']}],
   end:[['Lam','Brr! Too deep to walk across.','Brr! Sâu quá, không lội qua được.']]}},
 {t:'doc',n:'Có đá để bước qua',bg:'bo-suoi',cast:[...KIDS,PL],props:[0,1,2,4,5,6].map(i=>stone(i)),
  say:[['Na','Look, stepping stones!','Nhìn kìa, có đá để bước qua!'],['C','Are there enough stones to get across?','Có đủ đá để qua suối không nhỉ?']]},
 {t:'lam',n:'Mới: đếm 6 viên đá',bg:'bo-suoi-gan',cast:[],props:[0,1,2,4,5,6].map(i=>big(i)),
  do:{k:'count',ids:['s1','s2','s3','s5','s6','s7'],sk:'L2.M.NUM.06',c:'count:6',cmd:['How many stones? Tap each stone, and count!','Có mấy viên đá? Con chạm vào từng viên và đếm nhé!'],pr:['You touched each one, and counted six stones!','Con chạm từng viên và đếm được sáu viên đá: “six”!']}},
 {t:'lam',n:'Mầm: thêm một, rồi đếm 7',guide:1,props2:[['s4','do/da-kho',50,27.5,9.5],['gap','zone',50,8.6,10.5,{ar:1.55,cls:'tron'}]],
  do:[{k:'drag',items:[['s4','gap']],at:{s4:[50,8.6]},onPut:{s4:[['art','s4','do/da-buoc-to'],['sfx','splash']]},sk:'L2.M.ADD.01',c:'onemore',cmd:['Oh, there is a gap! Put one more stone in the gap.','Ơ, còn hở một chỗ! Con đặt thêm một viên đá vào chỗ hở nhé.'],then:[['hide','gap']],end:[['C','Six stones, and one more.','Sáu viên đá, thêm một viên nữa: “one more”.']]},
   {k:'count',ids:['s1','s2','s3','s4','s5','s6','s7'],sk:'L2.M.NUM.06',c:'count:7',cmd:['Now count the stones again!','Giờ con đếm lại số đá nhé!'],pr:['You counted seven stones! Six and one more is seven.','Con đếm được bảy viên đá: “seven”! Sáu thêm một là bảy.']}]},
 {t:'xem',n:'Cả đội nhảy qua suối',bg:'bo-suoi',de:'các bạn nhảy trên đá',cast:[...KIDS,PL],props:SW.map((x,i)=>stone(i)),
  anim:[['fly','polly',140,30,700],['par',[['say','C','Hop, hop, hop! Across we go.','Nhảy, nhảy, nhảy! Mình qua suối nào.'],
    ['seq',[...SW.map(x=>['seq',[['mv','lam',x,11,240,{arc:9}],['sfx','tap']]]),['mv','lam',97,6,260,{arc:8}],['walk','lam',140,6,500]]]]],
   ...[1,3,5].map(i=>['seq',[['mv','na',SW[i],11,300,{arc:13}],['sfx','tap']]]),['mv','na',97,6,280,{arc:8}],['walk','na',140,6,500],
   ...[1,3,5].map(i=>['seq',[['mv','ben',SW[i],11,300,{arc:13}],['sfx','tap']]]),['mv','ben',97,6,280,{arc:8}],['walk','ben',140,6,500],['sfx','chime']]},
 {t:'lam',n:'Ôn: nhảy và đếm to đến 10',bg:'bo-suoi-kia',cast:[...FAR,PR],props:SK.map((x,i)=>stoneK(i)),
  do:{k:'body',ms:9800,cmd:['We did it! Jump and count to ten with us.','Qua được rồi! Con nhảy và đếm to đến mười cùng cả đội nhé.'],
   anim:[['par',[['say','C','One, two, three, four, five, six, seven, eight, nine, ten!','Một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười!',{gap:0}],['seq',[1,2,3,4,5,6,7,8,9,10].map(n=>['seq',[['num',n],['par',[['cls','lam','u2hop',500],['cls','na','u2hop',500],['cls','ben','u2hop',500]]],['wait',640]]])]]],['num',null]],
   end:[['C','You jumped and counted to ten!','Con vừa nhảy vừa đếm đến mười rồi!']]}},
 {t:'doc',n:'Dấu chân ướt trên đá',props2:SK.map((x,i)=>['w'+(i+1),'do/dau-chan-uot',x,11.4,2.4,{rot:90,on:'s'+(i+1)}]),
  say:[['Ben','Wet footprints on the stones!','Trên đá có dấu chân ướt!'],['C','It jumped across the stream, too.','Nó cũng nhảy qua suối.']]},
 {t:'lam',n:'Khoe: đếm 7 dấu chân ướt',bg:'bo-suoi-gan',cast:[],props:[...XG.map((x,i)=>big(i)),...XG.map((x,i)=>['w'+(i+1),'do/dau-chan-uot',x,12.6,3.6,{rot:90,on:'s'+(i+1)}])],
  do:{k:'count',ids:['w1','w2','w3','w4','w5','w6','w7'],sk:'L2.M.NUM.06',c:'count:7',cmd:['One footprint on each stone. Count the wet footprints!','Mỗi viên đá một dấu chân. Con đếm dấu chân ướt nhé!'],pr:['You counted seven footprints! Seven big jumps.','Con đếm được bảy dấu chân! Bảy cú nhảy thật xa.']}},
 {t:'lam',n:'Ôn: nhìn nhanh cá nhảy',bg:'bo-suoi-gan',cast:[],props:[['c1','do/ca',30,12,9,{hide:1}],['c2','do/ca',50,12,9,{hide:1}],['c3','do/ca',70,12,9,{hide:1}]],
  do:{k:'pick',cards:[['dots:1'],['dots:2'],['dots:3']],rowAt:'top',sk:'L2.M.NUM.05',lab:[['That is one dot.','Đó là một chấm.'],['That is two dots.','Đó là hai chấm.'],['That is three dots.','Đó là ba chấm.']],rounds:[
   {ok:1,c:'flash:2',replay:1,pre:[['sfx','splash'],['par',[['seq',[['show','c1'],['mv','c1',30,44,380],['mv','c1',30,12,380],['hide','c1']]],['seq',[['show','c2'],['mv','c2',50,48,380],['mv','c2',50,12,380],['hide','c2']]]]]],ask:['How many fish jumped? Tap the dots!','Mấy con cá vừa nhảy? Con chạm vào thẻ chấm nhé!'],pr:['You saw two fish, quick as a wink!','Con nhìn ra hai con cá thật nhanh!']},
   {ok:2,c:'flash:3',replay:1,pre:[['sfx','splash'],['par',[['seq',[['show','c1'],['mv','c1',30,44,340],['mv','c1',30,12,340],['hide','c1']]],['seq',[['show','c2'],['mv','c2',50,48,340],['mv','c2',50,12,340],['hide','c2']]],['seq',[['show','c3'],['mv','c3',70,44,340],['mv','c3',70,12,340],['hide','c3']]]]]],ask:['Splash again! How many fish this time?','Lại tõm! Lần này mấy con cá?'],pr:['You saw three fish, quick as a wink!','Con nhìn ra ba con cá thật nhanh!']}]}},
 {t:'doc',n:'Ben mở Sổ Manh Mối',bg:'bo-suoi-kia',cast:[PR,['Ben',69,4,{w:15,pose:'cam-do'}],['Na',82,4,{w:14}],['Lam',94,4,{w:14}]],props:[...SK.map((x,i)=>stoneK(i)),['so','do/so-manh-moi',69,14,7.5,{z:4,on:'ben'}]],
  say:[['C','Ben opens the Clue Book.','Ben mở Sổ Manh Mối.'],['Ben','I will draw the trail, so we do not get lost.','Mình vẽ lại đường đi để cả đội không bị lạc.']]},
 {t:'lam',n:'Mới: nét tròn, nét cong, zigzag',bg:'trang-so',cast:[],props:[['ao','do/ao-nho',24,48,20],['doi','do/doi-nho',88,57,14],['bc','do/but-chi',24,76,5,{z:7,rot:20,on:'*'}]],
  do:[{k:'trace',path:circ(24,42,13,19),mover:'bc',dx:1.5,col:'#4A9BDB',keepLine:1,sk:'L2.E.WR.03',c:'circle',cmd:['Here is the round pond. Draw a *circle* round it!','Cái ao tròn: “circle”. Con vẽ một *vòng tròn* quanh ao nhé!']},
   {k:'trace',path:[[56,16],[46,30],[56,44],[44,58],[52,74],[42,88]],mover:'bc',dx:1.5,col:'#58B592',keepLine:1,sk:'L2.E.WR.03',c:'curve',cmd:['The stream bends this way and that way. Draw a *curvy* line!','Con suối uốn qua uốn lại: “curvy”. Con vẽ một *đường cong* nhé!']},
   {k:'trace',path:[[66,90],[78,77],[66,64],[78,51],[66,38]],smooth:false,mover:'bc',dx:1.5,col:'#E8607E',keepLine:1,sk:'L2.E.WR.03',c:'zigzag',cmd:['The path goes up the hill: zig, zag. Draw a *zigzag*!','Lối mòn lên đồi, rẽ trái, rẽ phải: “zigzag”. Con vẽ một *đường zigzag* nhé!'],pr:['You drew a circle, a curvy line and a zigzag!','Con vẽ được vòng tròn, đường cong và đường zigzag rồi!']}]},
 {t:'lam',n:'Manh mối 2 vào sổ, bé tìm tên mình',bg:'bo-suoi-kia',cast:[PR,['Ben',69,4,{w:15,pose:'cam-do'}],['Na',82,4,{w:14}],['Lam',94,4,{w:14}]],props:[...SK.map((x,i)=>stoneK(i)),['so','do/so-manh-moi',69,14,7.5,{z:4,on:'ben'}]],
  say:[['C','Ben draws a wet footprint in the Clue Book.','Ben vẽ dấu chân ướt vào Sổ Manh Mối.']],do:{k:'name',as:'bong'}},
 {t:'xem',n:'Cảnh hài: chú ếch trên mũ Lam',funny:1,bg:'bo-suoi-kia',cast:[PR,...FAR],props:[...SK.map((x,i)=>stoneK(i)),['ech','do/ech',4,9,6,{on:'lam'}]],
  anim:[...SK.map(x=>['seq',[['mv','ech',x,12,170,{arc:8}],['sfx','tap']]]),['sfx','ribbit'],['wait',350],['mv','ech',68,28.2,520,{arc:18}],['sfx','ribbit'],['face','lam','surprised'],['dir','lam','trai'],['wait',450],['dir','lam','phai'],['wait',450],
   ['say','Lam','Who said ribbit?','Ai vừa kêu “ộp” thế nhỉ?'],['par',[['sfx','giggle'],['pose','na','nhay',900],['cls','ech','u2hop',900]]],['sfx','ribbit'],['face','lam','happy']],end:[['ech',68,28.2]]},
 {t:'doc',n:'Đường mòn đi vào rừng',
  say:[['C','The trail goes on, into the forest.','Lối mòn đi tiếp vào rừng.'],['Lam','Come on, explorers!','Đi thôi, các nhà thám hiểm!']]},
]}; })();
