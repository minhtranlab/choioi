/* MÀN 8 · Đêm diễn (The Big Show) · màn cuối của chương và của cả năm
   📖 Show my family: bé cầm iPad, lật từng trang "My Book", app phát lại câu bé đã nói (LS.10, có huy hiệu) · 📊 thêm 1 trạm theo dữ liệu của bé trước giờ diễn
   🔁 ở giữa, bên cạnh (POS.03) · đếm lùi từ 5 (NUM.11) · "I feel proud." (FEEL.02) · chia đều, hai phần bằng nhau (GRP.01, GRP.04) · because (LS.09)
   Kết chuyện Pip: Pip tự làm một cuốn sách lá, và nói được tiếng đầu tiên. */
(()=>{ const {A,KIDS,PL,pip,SK}=U7.H, K='san-khau', N='san-khau-toi', T='san-khau-tron', TEAM=[...KIDS,PL(48)], MUM=['me','do/me-pip-vui',86,4,26,{z:2}];
 const lan=n=>`<svg viewBox="0 0 44 60"><path d="M22 2 V10" stroke="#3A1B49" stroke-width="2"/><rect x="14" y="8" width="16" height="5" rx="2" fill="#FFD21F" stroke="#3A1B49" stroke-width="1.8"/><ellipse cx="22" cy="32" rx="18" ry="20" fill="#F2676B" stroke="#3A1B49" stroke-width="2.4"/><path d="M12 16 Q4 32 12 48 M32 16 Q40 32 32 48" stroke="#C2315A" stroke-width="1.6" fill="none"/><rect x="14" y="50" width="16" height="5" rx="2" fill="#FFD21F" stroke="#3A1B49" stroke-width="1.8"/><text x="22" y="41" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="24" fill="#fff" stroke="#3A1B49" stroke-width=".8">${n}</text></svg>`;
 const SHOW=['Now show your family: turn the pages, and tell them about your book!','Giờ con cho cả nhà xem nhé: lật từng trang và kể về cuốn sách của mình!'];
U7.L[8]=U7.withTram({key:'dem-dien',en:'The Big Show',vi:'Đêm diễn',bg0:'san-khau-toi',
 clue:['sach:dong','My Book is finished!','Cuốn “My Book” đã hoàn thành!'],
 bye:[['C','A whole year of adventures: you did it!','Cả một năm phiêu lưu: con làm được rồi!']],
 pages:[
 {t:'doc',n:'Trời tối, khách tới nhà hát',bg:'nha-hat-toi',cast:[['Na',10,4,{w:15,pose:'vay-chao'}]],props:[A('bo','bo',32,5,{w:18}),A('ech','ech',50,5,{w:9}),['em','do/pip-em',63,4,10],MUM],pre:[['sfx','moo']],
  say:[['C','It is night, and the friends are here.','Trời đã tối, và các bạn đã tới.'],['Na','Mum, the cow, the frog: everyone came!','Mẹ Pip, cô bò, chú ếch: ai cũng tới rồi!']]},
 {t:'lam',n:'Ôn: xếp chỗ ngồi (ở giữa, bên cạnh)',bg:T,cast:[],props:[['g1','do/ghe',30,4,11,{z:1}],['g2','do/ghe',44,4,11,{z:1}],['g3','do/ghe',58,4,11,{z:1}],['g4','do/ghe',72,4,11,{z:1}],A('bo','bo',28,13,{w:14,on:'g1',z:2}),A('ngua','ngua',59,13,{w:14,on:'g3',z:2}),['zg','zone',44,13,10],['zc','zone',72,13,10],A('ech','ech',10,5,{w:9,z:4,on:'*'}),['em','do/pip-em',90,4,9,{z:4,on:'*'}]],
  do:[{k:'drag',items:[['ech','zg']],zones:['zc'],at:{ech:[44,14.5]},sk:SK('M.POS.03'),c:'pos:between',cmd:['Help the friends sit down. Put the frog between the cow and the horse!','Con giúp các bạn ngồi vào chỗ nhé. Con đặt chú ếch vào giữa cô bò và chú ngựa!'],bad:['Between: in the middle of the two.','Ở giữa: nằm chính giữa hai bạn.']},
   {k:'drag',items:[['em','zc']],zones:[],at:{em:[72,13.5]},sk:SK('M.POS.03'),c:'pos:next',cmd:['Now put Pip’s sister next to the horse!','Giờ con đặt em gái của Pip ngồi bên cạnh chú ngựa nhé!'],pr:['Between and next to: everyone has a seat!','Ở giữa và bên cạnh: ai cũng có chỗ ngồi rồi!']}]},
 {tram:{after7:1,bg:T}},
 {t:'doc',n:'Đèn tắt, màn còn đóng',bg:N,cast:[['Ben',14,4,{w:15}]],props:[['man','do/man-do',50,3,96,{on:'*',z:1}]],
  say:[['C','The lights go down, and the curtain is still closed.','Đèn tắt bớt, và tấm màn vẫn còn đóng.'],['Ben','Count down with me, and it will open!','Bạn đếm lùi cùng mình là màn sẽ mở!']]},
 {t:'lam',n:'Ôn: đếm lùi từ 5 để mở màn',bg:N,cast:[],props:[['day','do/day-dai',50,38,92,{on:'*'}],...[5,4,3,2,1].map((n,i)=>['s'+n,lan(n),[14,32,50,68,86][i],20,10,{on:'day'}])],
  do:{k:'order',ids:[5,4,3,2,1].map(n=>'s'+n),sk:SK('M.NUM.11'),c:'back:5',keepMark:1,cmd:['Count down from five: tap five, four, three, two, one!','Đếm lùi từ năm nào: con chạm năm, bốn, ba, hai, một nhé!'],bad:['Not yet! Find the next number down.','Chưa đúng! Con tìm số nhỏ hơn liền kề nhé.'],
   each:Object.fromEntries([5,4,3,2,1].map(n=>['s'+n,[cap(W[n])+'.',cap(VI_N[n])+'.']])),pr:['Five, four, three, two, one: curtain up!','Năm, bốn, ba, hai, một: kéo màn lên!']}},
 {t:'xem',n:'Màn mở, cả nhà hát vỗ tay',bg:N,cast:[],props:[['man','do/man-do',50,3,96,{on:'*',z:4}],['bia','sach:dong',50,8,24,{hide:1}]],
  anim:[['par',[['sfx','whoosh'],['mv','man',50,110,900]]],['show','bia'],['sfx','magic'],['say','C','The curtain goes up, and there is your book!','Tấm màn kéo lên, và cuốn sách của con ở ngay đó!'],['sfx','clap'],['say','P','Hooray! Hooray!','Hoan hô! Hoan hô!']]},
 {t:'lam',n:'Show my family: trình bày My Book (thử thách LS.10, có huy hiệu)',bg:N,cast:[],props:[],de:'cuốn sách mở trên sân khấu',do:{k:'show',open:SHOW,sk:SK('E.LS.10'),badge:'L2.E.LS.10'}},
 {t:'xem',n:'Pháo hoa và tiếng vỗ tay',bg:N,cast:[['Lam',10,4,{w:15,pose:'vo-tay'}],['Na',24,4,{w:15,pose:'vo-tay'}],['Ben',38,4,{w:15,pose:'vo-tay'}]],props:[MUM,['f1','do/phao-hoa',30,66,18,{hide:1}],['f2','do/phao-hoa',62,72,16,{hide:1}]],
  anim:[['sfx','clap'],['par',[['show','f1'],['sfx','firework']]],['par',[['show','f2'],['sfx','firework']]],['say','Mum','What a wonderful book!','Cuốn sách tuyệt quá!'],['sfx','clap'],['say','C','Your family and your friends clap and clap.','Cả nhà và các bạn vỗ tay mãi không thôi.']]},
 {t:'lam',n:'Ôn: I feel proud',bg:N,cast:[['Na',14,4,{w:15,f:'proud'}]],props:[['bia','sach:dong',40,6,24]],
  do:{k:'mic',who:'Na',model:['I feel proud.','Con thấy tự hào.'],kws:['proud','feel'],x:74,b:62,sk:SK('W.FEEL.02'),pre:[['say','Na','My turn: I feel proud.','Tới lượt mình: Mình thấy tự hào.']]}},
 {t:'doc',n:'Pip bước ra, ôm một cuốn sách lá',bg:N,cast:[...KIDS],props:[pip(57,'pip',{w:15}),['ps','do/pip-sach',73,6,11]],pre:[['sfx','pip']],
  say:[['C','Now Pip walks onto the stage, with a little leaf book.','Giờ tới lượt Pip bước ra sân khấu, ôm theo một cuốn sách lá nhỏ.'],['Lam','Pip made a book, too!','Pip cũng làm một cuốn sách!']]},
 {t:'xem',n:'Tiếng đầu tiên của Pip',bg:N,cast:[...KIDS],props:[pip(57,'pip',{w:15}),['ps','do/pip-sach',73,6,11]],
  anim:[['par',[['sc','ps',1.5,500],['sfx','soft']]],['wait',500],['cls','pip','u7hop',600],['wait',300],['art','pip','do/pip-vui'],['say','Pip','Friends!','Bạn bè!'],['par',[['face','lam','surprised'],['face','na','surprised'],['face','ben','surprised']]],['wait',300],
   ['say','C','That is Pip’s very first word!','Đó là tiếng đầu tiên Pip nói được!'],['par',[['face','lam','excited'],['face','na','excited'],['face','ben','excited'],['pose','na','nhay',900],['sfx','clap']]]]},
 {t:'lam',n:'Ôm Pip một cái',bg:N,cast:[],props:[pip(50,'pip-vui',{w:20})],
  do:{k:'hold',id:'pip',ms:1800,sk:SK('W.FEEL.03'),cmd:['Give Pip a big hug. Press and hold on Pip!','Con ôm Pip một cái thật chặt nào. Con nhấn giữ vào Pip nhé!'],then:[['sfx','magic'],['tag',null,50,56,'♥',2500,'♥'],['cls','pip','u7hop',800],['sfx','pip']],pr:['What a warm hug!','Cái ôm ấm quá!']}},
 {t:'doc',n:'Tiệc bánh sau buổi diễn',bg:K,cast:[['Na',12,4,{w:15}]],props:[pip(34,'pip-vui'),['em','do/pip-em',50,4,10],['bk','do/banh-kem',72,5,14]],
  say:[['C','After the show, there is cake for everyone.','Diễn xong, ai cũng có bánh ăn.'],['Na','Pip, share with your sister!','Pip ơi, chia cho em gái với nha!']]},
 {t:'lam',n:'Ôn: chia đều bánh quy; bánh nào cắt hai phần bằng nhau',bg:T,de:'Pip và em gái đứng sau hai cái đĩa',cast:[],props:[['pip','do/pip-vui',11,19,13,{z:1}],['em','do/pip-em',89,19,11,{z:1}],['pa','do/dia',11,3,19,{z:2}],['pb','do/dia',89,3,19,{z:2}],...[39.8,50,60.2].flatMap((x,i)=>[['q'+(i+1),'do/banh-quy',x,4.4,6,{z:4,on:'*'}],['q'+(i+4),'do/banh-quy',x,19,6,{z:4,on:'*'}]])],
  do:[{k:'share',items:[1,2,3,4,5,6].map(i=>'q'+i),plates:['pa','pb'],names:[['Pip','Pip'],['Pip’s sister','Em gái của Pip']],numUp:44,lift:4,spread:4.6,sk:SK('M.GRP.01'),c:'share:6',cmd:['Six cookies for Pip and Pip’s sister. Share them fairly!','Sáu cái bánh quy cho Pip và em gái. Con chia cho đều nhé!'],pr:['You shared fairly: three and three!','Con chia đều rồi: ba cái và ba cái!']},
   {k:'pick',cards:[['do/banh-lech'],['do/banh-doi']],rowAt:'top',ok:1,sk:SK('M.GRP.04'),c:'equal:cake',ask:['Now the cake. Which cake has two equal parts?','Giờ tới bánh kem. Cái bánh nào được cắt thành hai phần bằng nhau?'],lab:[['These two parts are not equal: one is bigger.','Hai phần này không bằng nhau: một phần to hơn.'],null],pr:['You found it: two equal parts!','Con tìm ra rồi: hai phần bằng nhau!']}]},
 {t:'lam',n:'Ôn: because',bg:K,cast:[['Ben',14,4,{w:15}]],props:[['bia','sach:dong',40,6,24]],
  do:{k:'mic',quiet:1,who:'Ben',model:['I am happy because I made a book.','Con vui vì con đã làm được một cuốn sách.'],kws:['because','happy','book'],x:66,b:62,ms:4600,sk:SK('E.LS.09'),pre:[['say','Ben','Why are you happy tonight? Say it: I am happy because I made a book.','Vì sao tối nay bạn vui? Bạn nói nhé: Con vui vì con đã làm được một cuốn sách.']]}},
 {t:'doc',n:'Hẹn gặp ở lớp Lá',bg:N,cast:[...KIDS,PL(48)],props:[pip(60,'pip-vui'),MUM],
  say:[['Mum','You all grew so much this year, just like the little seeds.','Năm nay các con lớn nhanh quá, y như những hạt giống nhỏ.'],['C','Goodnight, friends, and see you in the next class!','Chúc các bạn ngủ ngon, và hẹn gặp lại ở lớp tiếp theo nhé!']]},
]});
/* "Show my family" on its own (the button on the home page): the book again, any time */
U7.L[9]={key:'show',extra:1,en:'Show my family',vi:'Kể cho cả nhà nghe',bg0:'san-khau-toi',pages:[{t:'lam',n:'Show my family',bg:N,cast:[],props:[],de:'cuốn sách mở trên sân khấu',do:{k:'show',open:SHOW,sk:SK('E.LS.10')}}]};
/* the lines of the "share" task and of the hold task (said by the engine itself) */
U7.COMMON.push(['C','Pip has more. That is not fair! Move one to Pip’s sister.','Pip có nhiều hơn. Chưa đều! Con chuyển một cái sang cho Em gái của Pip nhé.'],['C','Pip’s sister has more. That is not fair! Move one to Pip.','Em gái của Pip có nhiều hơn. Chưa đều! Con chuyển một cái sang cho Pip nhé.'],
  ['C','Lam has more. That is not fair! Move one to Na.','Lam có nhiều hơn. Chưa đều! Con chuyển một cái sang cho Na nhé.'],['C','Na has more. That is not fair! Move one to Lam.','Na có nhiều hơn. Chưa đều! Con chuyển một cái sang cho Lam nhé.']);
})();
