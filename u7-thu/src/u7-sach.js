/* =========================================================
   UNIT 7 · "My Book", bài thử thách (ngôi sao), ôn theo dữ liệu của bé        (phiếu #15, 24/12)
   Nối sau u7-may.js (máy sách truyện chép từ Unit 4). Ở đây có:
     · cuốn sách của bé: lưu trong tiến độ của app (S.u7.book), tiếng bé nói lưu trong IndexedDB (putClip của Unit 1)
     · bốn việc mới của trang Làm: bookpic (vẽ + hình dán) · booksay (chọn câu, nói vào micro) · choose (chọn tự do) · show (Show my family)
     · trang thử thách (P.opt): ngôi sao và góc lật trang hiện cùng lúc; làm xong có huy hiệu; không chặn bé
     · u7yearData(): chỗ đọc dữ liệu cả năm của bé; U7.tram…: chọn trạm ôn theo dữ liệu, hoặc theo ?yeu=dem,van,truoc-sau
     · trang chủ của bản thử: cuốn sách, nút "Show my family", lưu thành ảnh, in / PDF
   ========================================================= */
U7.COMMON.push(...[11,12,13,14,15,16,17,18,19,20].map(n=>['C',cap(U7W[n])+'.',cap(U7VN[n])+'.']));
U7.STAR=[['A star challenge! Tap the star to try it, or turn the page.','Thử thách ngôi sao đây! Con chạm vào ngôi sao để thử, hoặc lật trang.'],['You got a challenge star!','Con được một ngôi sao thử thách!']];
U7.BOOK_T={pick:['Tap a sticker, or draw with the crayons. Then tap the green tick!','Con chạm vào hình dán, hoặc vẽ bằng bút màu. Xong thì chạm dấu tích xanh nhé!'],
  end:['The end. What a wonderful book!','Hết rồi. Cuốn sách tuyệt quá!'],next:['Tap the arrow to turn the page!','Con chạm vào mũi tên để lật trang nhé!']};
U7.COMMON.push(['C',...U7.STAR[0]],['C',...U7.STAR[1]],['C',...U7.BOOK_T.end],['C',...U7.BOOK_T.next]);

/* ---------------- the child's book ---------------- */
const u7B=()=>{ const s=u7S(); if(!s.book) s.book={cover:{},p:{},badge:{}}; return s.book };
const U7COL={do:'#F2676B',vang:'#FFD21F',xanh:'#58B592',lam:'#5DB7E8',tim:'#B58BE0'};
/** a sticker inside another picture: the art, centred at (x, y), w wide */
function u7stk(art,x,y,w){ const s=u7art(art); if(!s) return ''; const m=s.match(/viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/), vw=m?+m[3]:60, vh=m?+m[4]:60, h=w*vh/vw;
  return s.replace(/^<svg/,`<svg x="${(x-w/2).toFixed(1)}" y="${(y-h/2).toFixed(1)}" width="${w}" height="${h.toFixed(1)}"`) }
const u7fit=(t,max,big)=>Math.min(big,max/Math.max(1,String(t).length)*1.75).toFixed(1);
/** one page of the book as a picture, 120 × 90. n: 'bia' (cover) · 1…6 (a page for each unit) · 7 (the friends' page) · 'sao' (the challenge stars) · 'dong' (the closed book) */
function u7bookArt(n){ const B=u7B(), PL='#3A1B49', F='font-family="Nunito,Arial Rounded MT Bold,Arial,sans-serif"', name=(S.child&&S.child.name||'').trim();
  if(n==='bia'||n==='dong'){ const c=U7COL[B.cover.col]||'#5DB7E8', signed=!!(B.cover.sign&&name);   // phiếu #27: the cover is signed with the whole name (before: the first letter in a circle)
    const body=`<rect x="1" y="1" width="118" height="88" rx="6" fill="${c}" stroke="${PL}" stroke-width="1.8"/><rect x="1" y="1" width="13" height="88" rx="5" fill="#fff" opacity=".35"/><path d="M14 2 V88" stroke="${PL}" stroke-width="1.2" stroke-dasharray="3 3" opacity=".5"/>
      <rect x="24" y="9" width="86" height="24" rx="6" fill="#fff" stroke="${PL}" stroke-width="1.4"/><text x="67" y="26" text-anchor="middle" ${F} font-weight="900" font-size="15" fill="${PL}">My Book</text>
      ${B.cover.st?u7stk(B.cover.st,48,57,34):''}${signed?`<rect x="70" y="44" width="44" height="24" rx="7" fill="#fff" stroke="${PL}" stroke-width="1.4"/><text x="92" y="${(56+ +u7fit(name,40,14)*.36).toFixed(1)}" text-anchor="middle" ${F} font-weight="900" font-size="${u7fit(name,40,14)}" fill="#C2315A">${esc(name)}</text>`:''}
      ${name&&!signed?`<text x="67" y="84" text-anchor="middle" ${F} font-weight="900" font-size="${u7fit(name,80,9)}" fill="${PL}">${esc(name)}</text>`:''}`;
    return n==='bia'?`<svg viewBox="0 0 120 90">${body}</svg>`:`<svg viewBox="0 0 126 98"><path d="M8 96 H124 V10 H118 V90 H8Z" fill="#fff" stroke="${PL}" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 92 H120 M12 94.5 H122" stroke="#C9BBD2" stroke-width=".8"/>${body}</svg>` }
  if(n==='sao'){ const ks=Object.keys(B.badge||{}), P=[[20,34],[40,34],[60,34],[80,34],[100,34],[20,62],[40,62],[60,62],[80,62],[100,62]];
    return `<svg viewBox="0 0 120 90"><rect x="1" y="1" width="118" height="88" rx="5" fill="#FFF8E6" stroke="${PL}" stroke-width="1.6"/><text x="60" y="16" text-anchor="middle" ${F} font-weight="900" font-size="9" fill="${PL}">★ ${ks.length} / 10</text>${P.map((p,i)=>`<path transform="translate(${p[0]} ${p[1]}) scale(.9)" d="M0 -10 L3 -3.4 L10 -3 L4.6 1.6 L6.4 8.6 L0 4.8 L-6.4 8.6 L-4.6 1.6 L-10 -3 L-3 -3.4Z" fill="${i<ks.length?'#FFD21F':'#fff'}" stroke="${PL}" stroke-width="1.4" stroke-linejoin="round" ${i<ks.length?'':'stroke-dasharray="2 2" opacity=".55"'}/>`).join('')}</svg>` }
  const p=B.p[n], txt=p&&(isVi()?p.vi:p.en)||'';
  return `<svg viewBox="0 0 120 90"><rect x="1" y="1" width="118" height="88" rx="5" fill="#fff" stroke="${PL}" stroke-width="1.6"/>${(p&&p.st||[]).map(q=>u7stk(q[0],q[1],q[2],q[3])).join('')}${p&&p.ink?`<g fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${p.ink}</g>`:''}
    ${txt?`<rect x="5" y="71" width="110" height="14.5" rx="4.5" fill="#FFF6D6" stroke="${PL}" stroke-width=".9"/><text x="60" y="81.4" text-anchor="middle" ${F} font-weight="900" font-size="${u7fit(txt,104,8)}" fill="${PL}">${esc(u7clean(txt).replace(/[“”]/g,''))}</text>`:''}
    <circle cx="110" cy="10" r="6" fill="#FFD21F" stroke="${PL}" stroke-width="1.1"/><text x="110" y="12.8" text-anchor="middle" ${F} font-weight="900" font-size="7.5" fill="${PL}">${n}</text>${p?'':`<text x="60" y="50" text-anchor="middle" ${F} font-weight="900" font-size="22" fill="#E7DFEE">${n}</text>`}</svg>` }
/** the whole book in one row (the end card of a chapter, the home page) */
const u7bookRow=()=>`<div class="u7brow">${['bia',1,2,3,4,5,6,7].map(n=>`<div class="u7bth ${n==='bia'?(u7B().cover.col?'got':''):(u7B().p[n]?'got':'')}">${u7bookArt(n)}</div>`).join('')}</div>`;

/* ---------------- a challenge page: the star and the page corner come together ---------------- */
const U7STARSVG='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#3A1B49" stroke-width="5"/><path d="M50 14 L60.6 37.4 L86 39.4 L66.4 56 L72.6 81 L50 67.4 L27.4 81 L33.6 56 L14 39.4 L39.4 37.4Z" fill="#FFD21F" stroke="#3A1B49" stroke-width="5" stroke-linejoin="round"/></svg>';
/** true: the child tapped the star (the task comes) · false: the child turned the page (nothing is lost) */
async function u7star(sc,P){ const star=el(`<button class="u7star" aria-label="Thử thách">${U7STARSVG}</button>`), nx=el(`<button class="u7turn nextbtn show" aria-label="Lật trang">${U7CORNER}</button>`); star.dataset.live='1'; star.dataset.ok='1'; star.dataset.id='sao'; nx.dataset.live='1'; nx.dataset.ok='1';
  sc.box.append(star); sc.pg.append(nx); sc.pg.append(el('<i class="u7kind u7opt2">Thử thách</i>'));
  const g=gate(); let done=false; const end=v=>{ if(done) return; done=true; g.done(v) };
  star.addEventListener('click',e=>{ e.stopPropagation(); end(true) }); nx.addEventListener('click',e=>{ e.stopPropagation(); end(false) });
  RUN.qfn=()=>say(U7.STAR[0][0],U7.STAR[0][1],{replay:true}); const sp=say(U7.STAR[0][0],U7.STAR[0][1],{q:true}).catch(e=>{ if(e===ABORT) throw e }); RUN.gate=true;
  const hh=u7hint(()=>star,{kind:'tap'});
  if(AUTO) (async()=>{ try{ await sp }catch(e){} await u7wait(u7kidMs()); if(!done) (U7.q.get('thuthach')==='0'?nx:star).click() })();
  let go=false; try{ go=await g.p }finally{ hh(); star.remove(); nx.remove(); Hand.hide() }
  u7stop(); try{ await sp }catch(e){ if(e===ABORT) throw e }
  u7log({ev:'opt',sk:P.opt,go}); if(go){ SFX.magic(); burst(center(sc.box),{n:10}) } else SFX.soft(); return go }
async function u7badge(sc,P){ const B=u7B(); const had=!!B.badge[P.opt]; B.badge[P.opt]=(B.badge[P.opt]||0)+1; save();
  const st=el(`<div class="u7starfly">${U7STARSVG}</div>`); sc.box.append(st); SFX.magic(); confetti(); await say(U7.STAR[1][0],U7.STAR[1][1],{gap:150}); st.remove(); u7log({ev:'badge',sk:P.opt,had}) }

/* ---------------- the review by this child's data ----------------
   The real app (all units in one place): every try of the year is in S (Unit 1: S.attempts; Unit 2…6: S.u2.att … S.u6.att), each
   with the skill id (s) and ok. The trial keeps its own storage, so here the same reader also looks (read only) at what the Unit 1
   page and the other trials left on this device; with nothing there, the stations come from ?yeu=… or from a fixed first list. */
const U7STRETCH={'L2.M.NUM.17':1,'L2.M.SORT.07':1,'L2.M.SORT.08':1,'L2.M.ADD.07':1,'L2.W.FEEL.06':1,'L2.W.FOOD.06':1,'L2.W.ANIM.06':1,'L2.W.PLANT.06':1,'L2.E.PH.12':1,'L2.E.LS.10':1,'L2.M.NUM.15':1};
function u7yearData(){ const miss={}, add=a=>{ if(a&&a.s&&!a.ok&&!U7STRETCH[a.s]) miss[a.s]=(miss[a.s]||0)+1 };
  const scan=o=>{ if(!o) return; (o.attempts||[]).forEach(add); for(const k of ['u2','u3','u4','u5','u6','u7']) ((o[k]||{}).att||[]).forEach(add) };
  scan(S);
  if(U7.TRIAL) for(const key of ['choi-oi.v2','choi-oi.u2thu','choi-oi.u3thu','choi-oi.u4thu','choi-oi.u5thu','choi-oi.u6thu']){ try{ scan(JSON.parse(localStorage.getItem(key)||'null')) }catch(e){} }
  return miss }
U7.TRAM={}; U7.TRAM_DEF=['dem','van','truoc-sau','nhieu-hon','am-dau','dem-lui','cam-xuc','noi-song','cay-can','xe'];
/** the stations, the one this child needs most first: {keys, why:{key:score}, src:'yeu'|'data'|'none'} */
U7.weak=()=>{ const all=Object.keys(U7.TRAM), q=(U7.q.get('yeu')||'').split(',').map(s=>s.trim()).filter(k=>U7.TRAM[k]);
  if(q.length) return {keys:[...q,...all.filter(k=>!q.includes(k))],why:Object.fromEntries(q.map((k,i)=>[k,99-i])),src:'yeu'};
  const miss=u7yearData(), sc={}; for(const k of all) sc[k]=(U7.TRAM[k].sk||[]).reduce((a,s)=>a+(miss[s]||0),0);
  const any=all.some(k=>sc[k]>0), base=[...U7.TRAM_DEF.filter(k=>U7.TRAM[k]),...all.filter(k=>!U7.TRAM_DEF.includes(k))];
  return {keys:any?base.slice().sort((a,b)=>sc[b]-sc[a]||base.indexOf(a)-base.indexOf(b)):base,why:sc,src:any?'data':'none'} };
/** the station of one unit (Màn 1–6): the one this child needs most among that unit's */
U7.tramOf=u=>{ const w=U7.weak(), of=Object.keys(U7.TRAM).filter(k=>U7.TRAM[k].u===u); if(w.src==='none') return of[0]; return w.keys.find(k=>U7.TRAM[k].u===u) };
/** the next n stations over the whole year (Màn 7, Màn 8): what the child needs most; a station already met in this chapter comes again only when the child really needs it */
U7.tramTop=(n,skip=0)=>{ const w=U7.weak(), seen=(u7S().seen)||{}; const ks=w.keys.filter(k=>!(seen[k]&&(w.why[k]||0)<2)); return (ks.length>=skip+n?ks:w.keys).slice(skip,skip+n) };
/** a chapter with stations: L.raw holds {tram:{u:2}} (the unit's station) or {tram:{top:3,skip:0}}; build() puts the real pages in */
U7.withTram=L=>{ L.raw=L.pages; L.build=(L2,all)=>{ if(U7.q.get('tram')==='all') all=true; const used=[];
    const m7=()=>{ const s=u7S().m7; return s&&s.length?s:U7.tramTop(3,0) };
    L.pages=L.raw.flatMap(P=>{ if(!P.tram) return [P]; const T=P.tram, keys=all?(T.u?Object.keys(U7.TRAM).filter(k=>U7.TRAM[k].u===T.u):(T.skip||T.after7?[]:Object.keys(U7.TRAM))):(T.u?[U7.tramOf(T.u)]:T.after7?[U7.weak().keys.find(k=>!m7().includes(k))]:U7.tramTop(T.top,T.skip||0));
      return keys.filter(Boolean).map(k=>{ used.push(k); const Q=U7.TRAM[k].page(T.bg||'co-tron'); Q.station=k; Q.n='Trạm theo dữ liệu · '+Q.n; return Q }) }); L.chosen=used; L.pool=Object.keys(U7.TRAM); if(!all&&L.key==='tong-duyet'&&used.length){ try{ u7S().m7=used.slice() }catch(e){} } }; L.build(L); return L };

/* ---------------- the new tasks of a Làm page ---------------- */
const U7PAPER={x:40,b:23,w:50};   // the sheet of paper on a book page: centre x, bottom, width (% of the scene); 4 : 3
const U7CRAYON=['#E8484F','#FF9F1C','#FFD21F','#3FA35B','#4A9BDB','#3A1B49'];
const U7TICK='<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#3FBE7D" stroke="#3A1B49" stroke-width="3"/><path d="M11 21 L18 27 L29 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const U7WIPE='<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#fff" stroke="#3A1B49" stroke-width="3"/><path d="M12 25 L22 11 L30 17 L20 31Z" fill="#FF9DB5" stroke="#3A1B49" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 25 L20 31" stroke="#3A1B49" stroke-width="2.4"/><path d="M11 32 H29" stroke="#3A1B49" stroke-width="2.4" stroke-linecap="round"/></svg>';
Object.assign(U7DO,{
  /* bookpic: the picture of one page of My Book. Stickers of that unit (tap one: it goes onto the page; tap it on the page: it goes back),
     crayons (draw anywhere on the page), an eraser, the green tick. Nothing is wrong. {n, stickers:[art…]} */
  async bookpic(sc,D){ const B=u7B(), {x,b,w}=U7PAPER, h=w*200*3/(4*140), old=B.p[D.n]||{}; const g=gate();
    const paper=el(`<div class="u7paper" style="left:${x}%;bottom:${b}%;width:${w}%;height:${h.toFixed(2)}%"><svg class="u7ink" viewBox="0 0 120 90"><g class="st"></g><g class="ink" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></g></svg><b>${D.n}</b></div>`); paper.dataset.live='1'; paper.dataset.id='giay'; sc.box.append(paper); sc.ids.giay=paper;
    const ink=$('.ink',paper), stg=$('.st',paper); let col=U7CRAYON[0], cur=null, n=0, last=null; const placed=[], SLOT=[[30,30],[62,24],[92,32],[44,54],[80,56]];
    const tray=el('<div class="u7tray"></div>'); const tb=D.stickers.slice(0,6).map((a,i)=>{ const q=el(`<button class="u7stk" aria-label="Hình dán">${u7art(a)}</button>`); q.dataset.live='1'; q.dataset.id='hd'+i; q.dataset.art=a; tray.append(q); return q }); sc.box.append(tray);
    const bar=el('<div class="u7crayons"></div>'); U7CRAYON.forEach((c,i)=>{ const q=el(`<button class="u7cr${i?'':' on'}" style="--c:${c}" aria-label="Màu"></button>`); q.dataset.live='1'; q.dataset.id='mau'+i; q.addEventListener('click',e=>{ e.stopPropagation(); col=c; bar.querySelectorAll('.u7cr').forEach(z=>z.classList.toggle('on',z===q)); SFX.pop() }); bar.append(q) }); sc.box.append(bar);
    const ok=el(`<button class="u7done hide" aria-label="Xong">${U7TICK}</button>`); ok.dataset.live='1'; ok.dataset.id='xong'; ok.dataset.ok='1'; sc.box.append(ok);
    const wipe=el(`<button class="u7wipe" aria-label="Xoá">${U7WIPE}</button>`); wipe.dataset.live='1'; wipe.dataset.id='xoa'; sc.box.append(wipe);
    const draw=()=>{ stg.innerHTML=placed.map(q=>u7stk(q[0],q[1],q[2],q[3])).join(''); tb.forEach(t=>t.classList.toggle('used',placed.some(q=>q[0]===t.dataset.art))); ok.classList.toggle('hide',!(placed.length||n>=12)) };
    tb.forEach(t=>t.addEventListener('click',e=>{ e.stopPropagation(); const a=t.dataset.art, j=placed.findIndex(q=>q[0]===a); if(j>=0) placed.splice(j,1); else { if(placed.length>=SLOT.length) placed.shift(); const free=SLOT.find(s=>!placed.some(q=>q[1]===s[0]&&q[2]===s[1]))||SLOT[0]; placed.push([a,free[0],free[1],D.size||30]) } SFX.pop(); draw(); if(j<0) burst(center(paper),{n:5}) }));
    wipe.addEventListener('click',e=>{ e.stopPropagation(); placed.length=0; ink.innerHTML=''; n=0; SFX.soft(); draw() });
    const at=e=>{ const r=paper.getBoundingClientRect(); return [Math.min(118,Math.max(2,(e.clientX-r.left)/r.width*120)),Math.min(88,Math.max(2,(e.clientY-r.top)/r.height*90))] };
    const dn=e=>{ e.stopPropagation(); const q=at(e); cur=document.createElementNS('http://www.w3.org/2000/svg','polyline'); cur.setAttribute('stroke',col); cur.setAttribute('points',`${q[0].toFixed(1)},${q[1].toFixed(1)} ${(q[0]+.1).toFixed(1)},${q[1].toFixed(1)}`); ink.append(cur); last=q; n++; try{ paper.setPointerCapture(e.pointerId) }catch(_){} },
      mv=e=>{ if(!cur) return; const q=at(e); if(Math.hypot(q[0]-last[0],q[1]-last[1])<.9) return; cur.setAttribute('points',cur.getAttribute('points')+` ${q[0].toFixed(1)},${q[1].toFixed(1)}`); last=q; n++; if(n%6===0) tone(420+((n*7)%300),.03,'sine',.02); if(n===12) draw() }, up=()=>{ cur=null; draw() };
    paper.addEventListener('pointerdown',dn); paper.addEventListener('pointermove',mv); paper.addEventListener('pointerup',up); paper.addEventListener('pointercancel',up);
    ok.addEventListener('click',e=>{ e.stopPropagation(); if(placed.length||n>=12) g.done() });
    const hh=u7hint(()=>ok.classList.contains('hide')?(tb[0]||paper):ok,{kind:'tap'});
    if(AUTO) (async()=>{ await u7wait(u7kidMs()); const i0=(D.n*2)%tb.length, i1=(i0+3)%tb.length; if(tb[i0]) tb[i0].click(); await u7wait(u7kidMs()); if(tb[i1]) tb[i1].click(); await u7wait(u7kidMs()); const mk=(c,P)=>{ const q=document.createElementNS('http://www.w3.org/2000/svg','polyline'); q.setAttribute('stroke',c); q.setAttribute('points',P.map(z=>z.map(v=>v.toFixed(1)).join(',')).join(' ')); ink.append(q); n+=P.length };
      mk(U7CRAYON[(D.n+1)%5],[...Array(12).keys()].map(i=>[8+i*9.4,62+Math.sin(i*1.3+D.n)*3])); draw(); await u7wait(u7kidMs()); mk(U7CRAYON[D.n%5],[...Array(15).keys()].map(i=>[16+i*2.2+Math.sin(i*2.1)*3,48-i*.3+Math.cos(i*1.7)*4])); draw(); await u7wait(u7kidMs()+300*SPEED); if(RUN&&!RUN.aborted) ok.click() })();
    try{ await g.p }finally{ hh(); paper.removeEventListener('pointerdown',dn); paper.removeEventListener('pointermove',mv); paper.removeEventListener('pointerup',up); paper.removeEventListener('pointercancel',up); delete paper.dataset.live }
    tray.remove(); bar.remove(); ok.remove(); wipe.remove(); SFX.chime(); burst(center(paper),{n:10});
    if(!(RUN&&RUN.dev)){ let s=ink.innerHTML; if(s.length>40000) s=s.slice(0,s.lastIndexOf('<polyline',40000)); B.p[D.n]={...old,ink:s,st:placed.map(q=>q.slice())}; save() }
    u7rec(D.sk||'L2.E.WR.04','book:pic'+D.n,true) },
  /* booksay: what the page says. The child chooses one sentence card (nothing is wrong), hears it, then says it into the microphone;
     the app plays the child's voice and keeps it for the show. No microphone: the chosen sentence stays, Chồi reads it at the show.
     {n, cards:[[art,en,vi,kws]…], who} */
  async booksay(sc,D){ const B=u7B(); const pg=el(`<div class="u7p u7mypg" style="left:27%;bottom:9%;width:42%">${u7bookArt(D.n)}</div>`); pg.dataset.id='trang'; sc.box.append(pg); sc.ids.trang=pg;
    const row=el('<div class="u7row top"></div>'); const opts=D.cards.map((c,i)=>{ const q=el(`<button class="u7opt" data-id="k${i}">${u7art(c[0])}</button>`); q.dataset.ok='1'; row.append(q); sc.ids['k'+i]=q; return q }); sc.pg.append(row);
    const hh=u7hint(()=>opts[0],{kind:'tap',think:true,area:()=>opts}); if(AUTO) setTimeout(()=>{ const t=opts[D.auto!=null?D.auto:(D.n*2)%opts.length]; if(t&&t.isConnected) t.click() },u7kidMs()+60);
    let i=-1; try{ i=await u7tapOnce(opts,{nudge:false}) }finally{ hh() } unpinHand(); const C=D.cards[i]; SFX.chime(); opts[i].classList.add('right'); burst(center(opts[i]));
    B.p[D.n]={...(B.p[D.n]||{}),en:u7clean(C[1]),vi:u7clean(C[2]),who:D.who||'C',clip:null}; save(); pg.innerHTML=u7bookArt(D.n);
    await say(C[1],C[2],{who:D.who||'C',q:false}); row.remove();
    const M={model:[C[1],C[2]],kws:C[3]||[],who:D.who,x:76,b:58,sk:D.sk||'L2.E.LS.03',clip:'u7book-'+D.n+'-'+Date.now()}; await U7DO.mic(sc,M);
    if(M.got){ B.p[D.n].clip=M.got; save() } u7rec(D.sk||'L2.E.LS.03','book:say'+D.n,true); pg.classList.add('u7hop') },
  /* choose: a free choice (the colour of the cover, a sticker for it): nothing is wrong. {cards:[[art]…], vals:[…], key} → S.u7.book.cover[key] */
  async choose(sc,D){ const row=el(`<div class="u7row ${D.rowAt||'top'}"></div>`); const opts=D.cards.map((c,i)=>{ const q=el(`<button class="u7opt" data-id="k${i}">${u7art(c[0])}</button>`); q.dataset.ok='1'; row.append(q); sc.ids['k'+i]=q; return q }); sc.pg.append(row);
    const hh=u7hint(()=>opts[0],{kind:'tap',think:true,area:()=>opts}); if(AUTO) setTimeout(()=>{ const t=opts[D.auto||0]; if(t&&t.isConnected) t.click() },u7kidMs()+60);
    let i=-1; try{ i=await u7tapOnce(opts,{nudge:false}) }finally{ hh() } unpinHand(); SFX.chime(); opts[i].classList.add('right'); burst(center(opts[i]));
    u7B().cover[D.key]=D.vals[i]; save(); if(D.show&&sc.ids[D.show]) sc.ids[D.show].innerHTML=u7bookArt('bia'); await sleep(350); row.remove() },
  /* show: "Show my family". The book opens; each page plays the child's own voice (no recording: Chồi reads the sentence); the child
     taps the arrow to turn the page. {from, to} */
  async show(sc,D){ const B=u7B(), list=['bia',1,2,3,4,5,6,7].filter(n=>n==='bia'||n<7||B.p[7]); const st=el('<div class="u7showbk"><div class="pg"></div><div class="dots"></div></div>'); sc.box.append(st);
    const nx=el(`<button class="u7next" aria-label="Trang sau"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#FFD21F" stroke="#3A1B49" stroke-width="4"/><path d="M22 30 H40 M32 21 L41 30 L32 39" fill="none" stroke="#3A1B49" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`); nx.dataset.id='sau'; sc.box.append(nx);
    const holder=$('.pg',st), dots=$('.dots',st); dots.innerHTML=list.map(()=>'<i></i>').join('');
    for(let k=0;k<list.length;k++){ chk(); const n=list[k], p=B.p[n]; holder.innerHTML=u7bookArt(n); holder.classList.remove('flip'); void holder.offsetWidth; holder.classList.add('flip'); [...dots.children].forEach((d,j)=>d.classList.toggle('on',j<=k)); if(k) noise(.22,.07,0,2400);
      u7log({ev:'show',n,clip:!!(p&&p.clip)}); await sleep(450);
      if(n==='bia') await say(...(D.open||['This is your book. Show it to your family!','Đây là cuốn sách của con. Con cho cả nhà xem nhé!']),{q:false});
      else if(p&&p.clip){ const blob=await getClip(p.clip); if(blob&&(!AUTO||window.__u7kid)){ try{ Music.level(.15) }catch(e){} await playBlob(blob);   /* __u7kid: only the film recorder sets it (tools/u7/video/quay_a.py) */ try{ Music.level(1) }catch(e){} } else if(p.en) await say(p.en,p.vi,{who:p.who||'C',q:false}) }
      else if(p&&p.en) await say(p.en,p.vi,{who:p.who||'C',q:false});
      else await sleep(500);
      nx.dataset.live='1'; nx.dataset.ok='1'; nx.classList.add('show'); const hh=u7hint(()=>nx,{kind:'tap'}); if(AUTO) setTimeout(()=>{ if(nx.dataset.live) nx.click() },u7kidMs()+80);
      try{ await u7tapOnce([nx],{nudge:false}) }finally{ hh() } unpinHand(); delete nx.dataset.live; nx.classList.remove('show'); SFX.soft() }
    nx.remove(); holder.innerHTML=u7bookArt('sao'); holder.classList.remove('flip'); void holder.offsetWidth; holder.classList.add('flip'); confetti(); SFX.magic(); await say(U7.BOOK_T.end[0],U7.BOOK_T.end[1],{q:false}); u7rec('L2.E.LS.10','show',true); if(D.badge&&!(RUN&&RUN.dev)){ B.badge[D.badge]=(B.badge[D.badge]||0)+1; save(); holder.innerHTML=u7bookArt('sao'); await say(U7.STAR[1][0],U7.STAR[1][1],{gap:150}) }
    if(D.keep) return; st.remove() },
});
Object.assign(U7X,{
  bookpic:{walk:(d,{act})=>act('vẽ hoặc chọn hình dán cho trang sách, rồi chạm dấu tích xanh')},
  booksay:{lines:(d,add)=>d.cards.forEach(c=>add(d.who||'C',c[1],c[2])),
    walk:(d,{act,add,pair})=>{ act('chọn một câu cho trang sách'); add('story',d.who||'C',d.cards[0][1],d.cards[0][2]); pair('cmd',U7.COMMON[3].slice(1)); act('nói vào micro'); pair('praise',U7.COMMON[5].slice(1)) }},
  choose:{walk:(d,{act})=>act('chọn (chọn gì cũng được)')},
  show:{lines:(d,add)=>{ const o=d.open||['This is your book. Show it to your family!','Đây là cuốn sách của con. Con cho cả nhà xem nhé!']; add('C',o[0],o[1]) },
    walk:(d,{act,add,pair})=>{ const o=d.open||['This is your book. Show it to your family!','Đây là cuốn sách của con. Con cho cả nhà xem nhé!']; add('story','C',o[0],o[1]); for(let i=0;i<8;i++) act(i?'nghe lại câu của mình, rồi chạm mũi tên lật trang':'chạm mũi tên lật trang'); pair('praise',U7.BOOK_T.end); if(d.badge) pair('praise',U7.STAR[1]) }},
});

/* ---------------- the end card of a chapter: the new page goes into the book ---------------- */
async function u7clue(li,old){ const L=U7.L[li]; const pg=el(`<div class="u7pg"><div class="u7end u7end7"><div class="u7card u7card7">${L.clue?u7art(L.clue[0]):''}<b></b></div>${u7bookRow()}</div></div>`); const sc={pg,box:pg,ids:{},P:{t:'doc'}};
  u7log({ev:'page',t:'the',n:L.pages.length,title:'Trang sách vào sách'}); await u7show(sc,old); SFX.magic(); confetti(); if(L.clue){ $('.u7card b',pg).textContent=isVi()?L.clue[2]:L.clue[1]; await say(L.clue[1],L.clue[2],{q:false}) }
  if(!u7hasRW(li)) for(const l of L.bye||[]) await say(l[1],l[2],{who:l[0],q:false}); await u7turn(sc); return sc }

/* ---------------- keep the book: one picture (PNG), or print / save as PDF ---------------- */
function u7bookSheet(){ const B=u7B(), cells=['bia',1,2,3,4,5,6,7,'sao'], W=3, cw=120, ch=90, gap=10, H=Math.ceil(cells.length/W), vw=W*cw+(W+1)*gap, vh=H*ch+(H+1)*gap+16;
  const inner=cells.map((n,i)=>{ const s=u7bookArt(n), x=gap+(i%W)*(cw+gap), y=16+gap+Math.floor(i/W)*(ch+gap); return s.replace(/^<svg/,`<svg x="${x}" y="${y}" width="${cw}" height="${ch}"`) }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${vw*4}" height="${vh*4}"><rect width="${vw}" height="${vh}" fill="#FFF8E6"/><text x="${vw/2}" y="17" text-anchor="middle" font-family="Arial Rounded MT Bold,Arial,sans-serif" font-weight="900" font-size="12" fill="#3A1B49">My Book · ${esc((S.child&&S.child.name)||'')}</text>${inner}</svg>` }
async function u7bookPNG(){ const svg=u7bookSheet(), url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
  try{ const im=new Image(); await new Promise((res,rej)=>{ im.onload=res; im.onerror=rej; im.src=url }); const c=document.createElement('canvas'); c.width=im.naturalWidth||1640; c.height=im.naturalHeight||1640; c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,'image/png')), name='my-book-'+((S.child&&S.child.name)||'be').replace(/[^\p{L}\p{N}]+/gu,'-')+'.png';
    try{ const f=new File([blob],name,{type:'image/png'}); if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f],title:'My Book'}); return 'share' } }catch(e){ if(e&&e.name==='AbortError') return 'cancel' }
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.append(a); a.click(); a.remove(); return 'file' }
  catch(e){ return 'err' } finally{ URL.revokeObjectURL(url) } }
function u7bookPrint(){ const w=window.open('','_blank'); if(!w) return false; w.document.write(`<!doctype html><meta charset="utf-8"><title>My Book</title><style>@page{size:A4 landscape;margin:10mm}body{margin:0;font-family:Arial,sans-serif}.p{page-break-after:always;height:180mm;display:grid;place-items:center}.p svg{width:240mm;height:180mm}</style>${['bia',1,2,3,4,5,6,7,'sao'].map(n=>`<div class="p">${u7bookArt(n).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"')}</div>`).join('')}<script>onload=()=>setTimeout(()=>print(),300)<\/script>`); w.document.close(); return true }

/* ---------------- home of the trial: the book and the chapters ---------------- */
function u7home(){ document.body.classList.remove('dimbg','tcpage'); document.body.classList.add('u7'); const st=u7S(), LS=U7.L.filter(L=>!L.extra), n=LS.length, next=Math.min(n-1,[...Array(n).keys()].find(i=>!st.done[i])??n-1), open=U7.q.get('khoa')!=='1', B=u7B(), w=U7.weak();
  root.className='kid'; const name=S.child&&S.child.name||'', stars=Object.keys(B.badge||{}).length, showI=U7.L.findIndex(L=>L.extra);
  root.innerHTML=SCENE+`<div class="u7home"><div class="u7top"><div class="u7title">My Book</div><span class="u7badge">Unit 7 · bản thử</span><div class="u7sp"></div>
    <button class="u7btn ${isVi()?'':'on'}" id="u7en">English</button><button class="u7btn ${isVi()?'on':''}" id="u7vi">Tiếng Việt</button><a class="u7btn" href="duyet.html">Trang duyệt</a></div>
   <div class="u7book"><div class="u7left"><div class="u7bigbk">${u7bookArt('dong')}</div>${u7bookRow()}<div class="u7stars">★ ${stars} / 10</div>
     <div class="u7bkbtn"><button class="u7btn on" id="u7show">▶ Show my family</button><button class="u7btn" id="u7png">${isVi()?'Lưu thành ảnh':'Save picture'}</button><button class="u7btn" id="u7pdf">${isVi()?'In / PDF':'Print / PDF'}</button></div></div>
   <div class="u7right u7r3">${LS.map((L,i)=>`<button class="u7ch ${!open&&i>next?'lock':''} ${i===next?'next':''}" data-i="${i}" aria-label="${esc(L.en)}"><b class="n">${i}</b>${st.done[i]?'<b class="ok"></b>':''}<span class="pic">${u7art('nen/'+L.bg0).replace(/^<svg/,'<svg preserveAspectRatio="xMidYMid slice"')}</span><span class="lb">${esc(isVi()?L.vi:L.en)}</span></button>`).join('')}</div></div>
   <div class="u7foot"><span>Bản thử để duyệt:</span><label>Tên bé <input id="u7name" value="${esc(name)}" maxlength="12"></label><label>Mở từ trang <select id="u7from"><option value="0">1</option></select></label><span id="u7note">Chạm một màn để chơi. Trạm ôn: ${w.src==='yeu'?'theo ?yeu=':w.src==='data'?'theo dữ liệu trên máy này':'bộ mặc định'} (${w.keys.slice(0,3).join(', ')}).</span></div></div><div id="fx"></div>`;
  const sel=$('#u7from'); sel.innerHTML=[...Array(20).keys()].map(i=>`<option value="${i}">${i+1}</option>`).join('');
  $('#u7en').onclick=()=>{ S.lang='en'; save(); u7home() }; $('#u7vi').onclick=()=>{ S.lang='vi'; save(); u7home() };
  $('#u7name').onchange=e=>{ const v=e.target.value.trim(); if(v){ S.child={...(S.child||{}),name:v}; save(); u7home() } };
  $('#u7show').onclick=()=>{ SFX.pop(); if(showI>=0) u7level(showI,0) }; $('#u7png').onclick=async()=>{ const r=await u7bookPNG(); $('#u7note').textContent=r==='err'?'Chưa lưu được ảnh trên máy này.':r==='cancel'?'':'Đã lưu ảnh cuốn sách.' }; $('#u7pdf').onclick=()=>{ if(!u7bookPrint()) $('#u7note').textContent='Trình duyệt chặn cửa sổ in.' };
  root.querySelectorAll('.u7ch').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; if(b.classList.contains('lock')){ b.classList.add('nope'); setTimeout(()=>b.classList.remove('nope'),400); SFX.soft(); return } SFX.pop(); const f=Math.min(+sel.value||0,U7.L[i].pages.length-1); u7level(i,f) }) }
window.__u7book={art:u7bookArt,sheet:u7bookSheet,png:u7bookPNG,get:u7B,weak:()=>U7.weak(),year:u7yearData};
