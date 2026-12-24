/* Unit 7 · thứ dùng chung của các màn: chỗ đứng của ba bạn, bề rộng (% khung) của con vật và xe, các trang "My Book" lặp lại ở Màn 1–6,
   chữ i, n, o, k, vài hình vẽ ngay trong mã (trang có số, quân đô-mi-nô). */
Object.assign(U7.GLY,{ i:[[[30,24],[30,44]],[[30,14],[30,15]]], n:[[[21,24],[21,44],[21,30],...u7arc(30,32,9,-170,-10,6),[39,44]]], o:[u7arc(30,34,10,-60,-420,16)], k:[[[22,10],[22,44]],[[38,24],[23,35],[38,44]]] });
U7.SIGN_T[1]=['Sign your book: trace your letter!','Con ký tên lên cuốn sách nhé: tô chữ của con!']; U7.SIGN=U7.SIGN_T; U7.COMMON.push(['C',...U7.SIGN_T[1]]);
Object.assign(SFX,{ toot(){ tone(622,.3,'square',.05); tone(523,.5,'square',.05,.36) }, putt(){ for(let i=0;i<4;i++) tone(95,.07,'sawtooth',.1,i*.16,70) }, beep(){ tone(440,.16,'square',.06); tone(440,.22,'square',.06,.24) },
  clap(){ for(let i=0;i<14;i++) noise(.05,.16,i*.085+Math.random()*.03,1800+Math.random()*900) }, rain(){ for(let i=0;i<10;i++) tone(1100+Math.random()*500,.04,'sine',.03,i*.09,700) }, wind(){ noise(1.1,.14,0,500); noise(.8,.1,.3,900) } });
U7.H=(()=>{ const W={cho:13,meo:10,chim:8,ca:9,bo:18,heo:12,ngua:19,'vit-me':10,'vit-con':6,tho:8,ech:8,ngong:12,de:13,khi:11,ran:15,voi:24,'su-tu':17,cua:10,rua:13,
   'xe-tai':46,'xe-buyt':44,'o-to':24,'xe-dap':16,'xe-may':18,thuyen:40,'may-bay':26,'truc-thang':24,'dau-tau':30,toa:24};
 const A=(id,art,x,b,o)=>[id,'do/'+art,x,b,(o&&o.w)||W[art]||10,o||{}];
 const KIDS=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]], PL=(x,b,o)=>['Polly',x,b==null?4:b,{w:8,...(o||{})}];
 const pip=(x,art,o)=>['pip','do/'+(art||'pip'),x,(o&&o.b)||4,(o&&o.w)||14,{z:3,...(o||{})}];
 const SK=s=>'L2.'+s;
 /** a sheet of paper with a number on it (the six empty pages of Màn 0) */
 const pgNum=n=>`<svg viewBox="0 0 48 60"><path d="M4 3 H36 L44 11 V57 H4Z" fill="#fff" stroke="#3A1B49" stroke-width="2.4" stroke-linejoin="round"/><path d="M36 3 V11 H44" fill="#EDE6F2" stroke="#3A1B49" stroke-width="2" stroke-linejoin="round"/>${n?`<text x="24" y="42" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="28" fill="#3A1B49">${n}</text>`:'<path d="M12 22 H34 M12 31 H34 M12 40 H27" stroke="#D9CFE2" stroke-width="2.4" stroke-linecap="round"/>'}</svg>`;
 /** two groups of dots side by side: "4 and 1" */
 const domino=(a,b)=>{ const D=(n,x0)=>({1:[[12,22]],2:[[7,15],[17,29]],3:[[6,13],[12,22],[18,31]],4:[[7,15],[17,15],[7,29],[17,29]],5:[[6,13],[18,13],[12,22],[6,31],[18,31]]}[n]||[]).map(([x,y])=>`<circle cx="${x0+x}" cy="${y+8}" r="3.6" fill="#3A1B49"/>`).join('');
   return `<svg viewBox="0 0 60 60"><rect x="3" y="12" width="54" height="36" rx="7" fill="#fff" stroke="#3A1B49" stroke-width="2.6"/><path d="M30 14 V46" stroke="#3A1B49" stroke-width="2"/>${D(a,3)}${D(b,33)}</svg>` };
 /** a square of one colour (the cover colours) */
 const swatch=c=>`<svg viewBox="0 0 60 60"><rect x="8" y="8" width="44" height="44" rx="10" fill="${c}" stroke="#3A1B49" stroke-width="3"/><rect x="8" y="8" width="9" height="44" rx="4" fill="#fff" opacity=".4"/></svg>`;
 /* ---- the My Book pages of a unit chapter (Màn 1–6): a Đọc page, the picture, the sentence; and the last page of the chapter ---- */
 const bookDoc=(n,bg,cast,props,say)=>({t:'doc',n:'Giờ làm trang '+n+' của My Book',bg,cast,props,say});
 const bookPic=(n,bg,stickers)=>({t:'lam',n:'My Book · trang '+n+': tranh (vẽ hoặc hình dán)',bg,cast:[],props:[],de:'giấy vẽ và hình dán',
   do:{k:'bookpic',n,stickers,sk:'L2.E.WR.04',sks:['L2.E.WR.01'],cmd:U7.BOOK_T.pick,pr:['What a lovely picture!','Bức tranh đẹp quá!']}});
 const bookSay=(n,bg,who,cards,ask,pr)=>({t:'lam',n:'My Book · trang '+n+': câu (chọn, rồi nói vào micro)',bg,cast:[[who,88,4,{w:15}]],props:[],de:'trang sách của bé',
   do:{k:'booksay',n,who,cards,sk:'L2.E.LS.03',sks:[['L2.W.FEEL.02'],['L2.W.BODY.03'],['L2.W.FOOD.04','L2.W.FOOD.01'],['L2.W.ANIM.03','L2.W.ANIM.01'],['L2.W.PLANT.02'],['L2.W.TRANS.05','L2.W.TRANS.01']][n-1],cmd:ask,pr}});
 const stick=(n,bg,cast,pr)=>({t:'lam',n:'Dán trang '+n+' vào sách',bg,cast,props:[['sach','do/sach-mo',72,5,40,{on:'*'}],['tr','sach:'+n,40,8,20,{z:4,on:'*'}]],
   do:{k:'drag',items:[['tr','sach']],at:{tr:[63,14.5]},sk:'L2.E.PH.01',c:'book:stick',cmd:['Put your page in the book!','Con đặt trang của mình vào sách nhé!'],pr:pr||['Page '+['','one','two','three','four','five','six','seven'][n]+' is in your book!','Trang '+['','một','hai','ba','bốn','năm','sáu','bảy'][n]+' đã nằm trong sách rồi!']}});
 return {W,A,KIDS,PL,pip,SK,pgNum,domino,swatch,bookDoc,bookPic,bookSay,stick} })();
