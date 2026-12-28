/* TRÒ THƯỞNG sau mỗi màn · làm lại 28/12 (phiếu #28, quyết định 11 và 18)
   Minh chơi với con: "mấy game cuối không sáng tạo, chơi cứ giống nhau". Từ nay mỗi màn một trò KHÁC CÁCH CHƠI, không lặp trong cả năm
   (bảng cả năm: docs/ca-nam/tro-thuong.md). Trò nào cũng có: mục tiêu nhìn thấy (hàng chấm ở trên: mỗi việc một chấm, kèm con số),
   khó dần nhẹ, kết thúc rõ, lời khen. Không có thua: sai thì thử lại, bé đứng yên lâu thì bàn tay chỉ rồi làm giúp một bước.
   11 cách chơi của Unit 2:
     0 trail  rê ngón tay theo dấu chân      4 cross  vá cầu kịp lúc cho vịt qua      8 spy   rê ống nhòm đi tìm
     1 hop    nhảy đá theo số 1–7             5 catch  đưa giỏ đi hứng quả              9 feed  chọn đồ màu cam cho Pip
     2 memo   nhớ ai trốn ở bụi nào           6 grow   nhấn giữ tưới cho hoa nở        10 beat  gõ trống đúng nhịp nhạc
     3 fit    kéo ván vào chỗ hở vừa với nó   7 echo   nhại lại chuỗi pha lê sáng
   Sau thẻ manh mối là trò thưởng; câu rủ đi tiếp (bye) của màn được nói ở cuối trò thưởng. Tắt: ?thuong=0 */
(()=>{ const K=n=>[...Array(n).keys()], PXB=K(9).map(i=>50+(i-4)*10.2);
const quick=()=>AUTO&&HASH==='auto', win=(g,ms=700)=>setTimeout(()=>g.done(),quick()?5:u2ms(ms)), wob=e=>{ e.classList.remove('nope'); void e.offsetWidth; e.classList.add('nope') };
const boxXY=(box,e)=>{ const r=box.getBoundingClientRect(); return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100] };
Object.assign(U2RW,{
 /* 0 · rê ngón tay (hoặc chạm lần lượt) theo dấu chân tới cái cổng: {path:[[x,y từ trên]…], art, mover} */
 async trail(sc,R){ const g=gate(), P=R.path, N=P.length, box=sc.box, mv=sc.ids[R.mover]; let k=0, down=false; u2goal(sc,0,N);
   const fs=P.map(([x,y],i)=>{ const e=el(`<div class="u2p u2step" data-on="*" style="left:${x}%;bottom:${100-y}%;width:${R.w||7}%;rotate:${(R.rot||[])[i]||0}deg">${u2art(R.art)}</div>`); e.dataset.id='fp'+i; box.append(e); return e });
   const mark=()=>fs.forEach((e,i)=>{ e.classList.toggle('zoomme',i===k); e.classList.toggle('done',i<k); if(i===k) e.dataset.live='1'; else delete e.dataset.live });
   const step=()=>{ if(k>=N) return; const e=fs[k]; k++; nd.hit(); u2sfx('thump'); tone(392+k*30,.12,'triangle',.1); burst(center(e),{n:5}); u2goal(sc,k,N); if(mv) u2mv(mv,P[k-1][0],100-P[k-1][1]+(R.dy||0),220,{arc:5}).catch(()=>{}); mark(); if(k>=N) win(g) };
   const near=e=>{ if(k>=N) return; const p=boxXY(box,e), q=P[k]; if(Math.hypot((p[0]-q[0])*2,(p[1]-q[1])*1.4)<(R.tol||13)) step() };
   const dn=e=>{ down=true; near(e) }, mm=e=>{ if(down) near(e) }, up=()=>{ down=false };
   box.addEventListener('pointerdown',dn); box.addEventListener('pointermove',mm); addEventListener('pointerup',up); box.style.touchAction='none';
   const nd=u2rwNudge(()=>fs[k],()=>step()); mark();
   if(AUTO) (async()=>{ while(k<N&&RUN&&!RUN.aborted){ await u2wait(quick()?3:u2kidMs()*.5+60); step() } })();
   try{ await g.p }finally{ nd.stop(); box.removeEventListener('pointerdown',dn); box.removeEventListener('pointermove',mm); removeEventListener('pointerup',up); box.style.touchAction='' } },
 /* 1 · chạm các viên đá theo thứ tự số, chú ếch nhảy theo: {stones:[[x,b]…], art, mover} */
 async hop(sc,R){ const g=gate(), N=R.stones.length, fr=sc.ids[R.mover], NOTE=[523,587,659,698,784,880,988,1047,1175]; let k=0; u2goal(sc,0,N);
   const ss=R.stones.map(([x,b],i)=>{ const e=el(`<button class="u2p u2stone" data-on="*" style="left:${x}%;bottom:${b}%;width:${R.w||10.5}%">${u2art(R.art)}<b>${i+1}</b></button>`); e.dataset.live='1'; e.dataset.id='st'+(i+1); sc.box.append(e); return e });
   const hit=e=>{ const i=ss.indexOf(e); if(i<k) return; if(i!==k){ wob(e); u2sfx('splash'); return } k++; nd.hit(); delete e.dataset.live; e.classList.add('lit2'); tone(NOTE[i%9],.4,'triangle',.13); u2sfx('ribbit'); burst(center(e),{n:5}); u2goal(sc,k,N);
     if(fr){ const p=u2pos(e); u2mv(fr,p.x,p.b+(R.dy||5),260,{arc:9}).catch(()=>{}) } if(k>=N) win(g,900) };
   ss.forEach(e=>e.addEventListener('click',ev=>{ ev.stopPropagation(); hit(e) }));
   const nd=u2rwNudge(()=>ss[k],e=>hit(e));
   if(AUTO) (async()=>{ while(k<N&&RUN&&!RUN.aborted){ await u2wait(quick()?3:u2kidMs()*.6+80); if(k<N) hit(ss[k]) } })();
   try{ await g.p }finally{ nd.stop(); ss.forEach(e=>delete e.dataset.live) } },
 /* 2 · các bạn thú ló ra rồi trốn vào bụi; hỏi một bạn: bạn ấy ở bụi nào? {bushes:[ids], animals:[art], rounds:[1,2,2,3]} */
 async memo(sc,R){ const B=R.bushes.map(i=>sc.ids[i]), box=sc.box, G=R.rounds.length; let n=0, tok=0; u2goal(sc,0,G);
   const want=el('<div class="u2want hide"></div>'); box.append(want);
   const peek=async(b,art,ms)=>{ const p=u2pos(b), e=el(`<div class="u2p" data-on="*" style="left:${p.x}%;bottom:${p.b+2}%;width:${R.aw||8}%;z-index:1;pointer-events:none">${u2art(art)}</div>`); box.append(e); u2sfx('pop'); try{ await u2mv(e,p.x,p.b+(R.up||11),240,{arc:2}); await sleep(ms); await u2mv(e,p.x,p.b+2,200) }finally{ e.remove() } };
   try{ for(const [ri,cnt] of R.rounds.entries()){ const bs=shuffle(B).slice(0,cnt), as=shuffle(R.animals).slice(0,cnt); want.classList.add('hide'); turn('choi'); await sleep(500);
     for(let j=0;j<cnt;j++) await peek(bs[j],as[j],Math.max(650,1100-ri*130));
     const t=rand(cnt), okB=bs[t], my=++tok; want.innerHTML=u2art(as[t])+'<b>?</b>'; want.classList.remove('hide'); turn('kid');
     await new Promise((res,rej)=>{ let wrong=0, busy=false; const ab=()=>rej(ABORT); abortFns.add(ab); const done=()=>{ abortFns.delete(ab); B.forEach(b=>{ delete b.dataset.live; b.onclick=null }); nd.stop(); res() };
       const hit=async b=>{ if(busy||my!==tok) return; if(b===okB){ busy=true; B.forEach(x=>delete x.dataset.live); SFX.chime(); burst(center(b),{n:8}); n++; u2goal(sc,n,G); try{ await peek(b,as[t],700) }catch(e){} done() }
         else { wrong++; nd.hit(); b.classList.remove('u2shake'); void b.offsetWidth; b.classList.add('u2shake'); boing(); const j=bs.indexOf(b); if(j>=0) peek(b,as[j],450).catch(()=>{}); if(wrong>=2) peek(okB,as[t],600).catch(()=>{}) } };
       B.forEach(b=>{ b.dataset.live='1'; b.onclick=ev=>{ ev.stopPropagation(); hit(b) } });
       const nd=u2rwNudge(()=>okB,b=>hit(b)); if(AUTO) setTimeout(()=>hit(okB),quick()?3:u2kidMs()+200) }) } }
   finally{ want.remove(); B.forEach(b=>{ delete b.dataset.live; b.onclick=null }) } },
 /* 3 · hàng rào có chỗ hở cao thấp khác nhau; kéo mỗi tấm ván vào chỗ hở vừa với nó: {gaps:[[x,cỡ]…] (cỡ 1 ngắn · 2 vừa · 3 dài)} */
 async fit(sc,R){ const g=gate(), box=sc.box, H=[0,15,23,31], N=R.gaps.length, FB=R.fb||46; let n=0; u2goal(sc,0,N);
   const fence=el(`<div class="u2fence" style="bottom:${FB}%"><i></i><i></i>${K(11).map(i=>R.gaps.some(([x])=>Math.abs(x-(5+i*9))<1)?'':`<b style="left:${5+i*9}%;height:${[27,31,29][i%3]}cqh"></b>`).join('')}</div>`); box.append(fence);
   const zones=R.gaps.map(([x,z],i)=>{ const e=el(`<div class="u2zone dash u2gapz" data-on="*" style="left:${x}%;bottom:${FB}%;width:7.2%;height:${H[z]}cqh;aspect-ratio:auto"></div>`); e.dataset.id='gap'+i; e.dataset.z=z; box.append(e); return e });
   const order=shuffle(K(N)), items=R.gaps.map(([x,z],i)=>{ const e=el(`<button class="u2p u2plank" data-on="*" style="left:${12+order[i]*(76/(N-1))}%;bottom:2.5%;width:6%;height:${H[z]}cqh"></button>`); e.dataset.id='pl'+i; e.dataset.z=z; e.dataset.live='1'; box.append(e); return e });
   const put=async(t,z)=>{ if(z.dataset.full||z.dataset.z!==t.dataset.z){ boing(); wob(t); z.classList.remove('u2shake'); void z.offsetWidth; z.classList.add('u2shake'); return false }
     z.dataset.full='1'; z.classList.add('hide'); delete z.dataset.zone; t.dataset.used='1'; delete t.dataset.live; t.style.pointerEvents='none'; nd.hit(); const p=u2pos(z); setOff(t,0,0); await u2mv(t,p.x,p.b,300,{arc:4}); t.classList.add('set'); u2sfx('tap'); tone(440+n*50,.12,'triangle',.11); burst(center(t),{n:6}); n++; u2goal(sc,n,N); if(n>=N) win(g,800); return true };
   const fitZ=t=>zones.find(z=>!z.dataset.full&&z.dataset.z===t.dataset.z);
   holdPlace(box,items,()=>zones.filter(z=>!z.dataset.full),{put,want:fitZ});
   const nd=u2rwNudge(()=>items.find(t=>!t.dataset.used),t=>{ const z=fitZ(t); if(z) put(t,z) });
   if(AUTO) (async()=>{ for(const t of items){ await u2wait(quick()?3:u2kidMs()*.6+100); if(!RUN||RUN.aborted) return; if(!t.dataset.used){ const z=fitZ(t); if(z) await put(t,z) } } })();
   try{ await g.p }finally{ nd.stop(); items.forEach(t=>{ delete t.dataset.live; delete t.dataset.hold }); zones.forEach(z=>delete z.dataset.zone) } },
 /* 4 · ván cầu rơi mất, chạm vào chỗ hở để vá kịp cho từng chú vịt đi qua: {planks:[ids], mover, goal} */
 async cross(sc,R){ const g=gate(), V=R.planks.map(i=>sc.ids[i]), duck=sc.ids[R.mover], X=V.map(v=>u2pos(v).x), half=(X[1]-X[0])/2, open=new Set(); let n=0, x=-8, alive=true, waited=false; u2goal(sc,0,R.goal);
   const gaps=()=>{ const k=Math.min(3,1+Math.floor(n/2)); shuffle(K(V.length-2).map(i=>i+1)).slice(0,k).forEach(i=>{ open.add(i); V[i].classList.add('u2hole'); V[i].dataset.live='1' }); u2sfx('splash') };
   const fix=i=>{ if(!open.has(i)) return; open.delete(i); V[i].classList.remove('u2hole'); delete V[i].dataset.live; nd.hit(); u2sfx('tap'); tone(660,.1,'triangle',.1); burst(center(V[i]),{n:5}) };
   const hs=V.map((v,i)=>{ const h=ev=>{ if(open.has(i)){ ev.stopPropagation(); fix(i) } }; v.addEventListener('click',h); return h });
   const nextOpen=()=>[...open].filter(i=>X[i]+half>x).sort((a,b)=>X[a]-X[b])[0];
   duck.style.left=x+'%'; gaps();
   const stop=rafLoop(dt=>{ if(!alive) return; const i=nextOpen(), lim=i==null?200:X[i]-half-3, nx=Math.min(x+(R.sp||12)*(1+n*.12)*(quick()?20:1)*dt,Math.max(x,lim));
     if(nx===x&&!waited){ waited=true; u2sfx('quack'); duck.classList.remove('u2shake'); void duck.offsetWidth; duck.classList.add('u2shake') } if(nx>x) waited=false; x=nx; duck.style.left=x+'%';
     if(x>=108){ n++; u2goal(sc,n,R.goal); SFX.chime(); if(n>=R.goal){ alive=false; win(g,500) } else { x=-8; gaps() } } });
   const nd=u2rwNudge(()=>{ const i=nextOpen(); return i==null?null:V[i] },e=>fix(V.indexOf(e)));
   if(AUTO) (async()=>{ while(alive&&RUN&&!RUN.aborted){ await u2wait(quick()?2:u2kidMs()*.6+80); const i=nextOpen(); if(i!=null) fix(i) } })();
   try{ await g.p }finally{ alive=false; stop(); nd.stop(); V.forEach((v,i)=>{ v.classList.remove('u2hole'); delete v.dataset.live; v.removeEventListener('click',hs[i]) }) } },
 /* 5 · quả rơi từ trên cây, rê (hoặc chạm) để đưa cái giỏ tới hứng: {basket:id, art:[…], goal} */
 async catch(sc,R){ const g=gate(), box=sc.box, bk=sc.ids[R.basket], by=u2pos(bk).b+(R.top||11), F=[]; let n=0, bx=50, alive=true, acc=9, id=0; u2goal(sc,0,R.goal); box.style.touchAction='none'; bk.dataset.live='1';
   const mv=e=>{ bx=Math.max(8,Math.min(92,boxXY(box,e)[0])); nd.hit() }; box.addEventListener('pointerdown',mv); box.addEventListener('pointermove',mv);
   const low=()=>F.slice().sort((a,b)=>a.y-b.y)[0];
   const stop=rafLoop(dt=>{ if(!alive) return; const q=quick()?20:1, cx=u2pos(bk).x; if(AUTO&&F.length) bx=low().x; bk.style.left=(cx+(bx-cx)*Math.min(1,dt*9*q))+'%'; acc+=dt*q;
     if(acc>(R.every||1.5)&&F.length<3){ acc=0; const x=12+Math.random()*76, e=el(`<div class="u2p" data-on="*" style="left:${x}%;bottom:104%;width:${R.w||8}%;z-index:2;pointer-events:none">${u2art(R.art[id++%R.art.length])}</div>`); box.append(e); F.push({e,x,y:104}) }
     for(const f of F.slice()){ const y0=f.y; f.y-=(R.fall||24)*(1+n*.07)*dt*q; f.e.style.bottom=f.y+'%';
       if(y0>by-10&&f.y<=by&&(quick()||Math.abs(f.x-u2pos(bk).x)<(R.tol||10))){ F.splice(F.indexOf(f),1); f.e.remove(); n++; u2sfx('crunch'); tone(520+n*40,.1,'triangle',.1); burst(center(bk),{n:6}); bk.classList.remove('u2pop'); void bk.offsetWidth; bk.classList.add('u2pop'); u2goal(sc,n,R.goal); if(n>=R.goal){ alive=false; win(g,600) } }
       else if(f.y<3){ F.splice(F.indexOf(f),1); const e=f.e; e.animate([{opacity:1,scale:'1 1'},{opacity:0,scale:'1.5 .3'}],{duration:320,fill:'forwards'}); setTimeout(()=>e.remove(),340) } } });
   const nd=u2rwNudge(()=>bk,()=>{ if(F.length) bx=low().x });
   try{ await g.p }finally{ alive=false; stop(); nd.stop(); box.removeEventListener('pointerdown',mv); box.removeEventListener('pointermove',mv); F.forEach(f=>f.e.remove()); box.style.touchAction=''; delete bk.dataset.live } },
 /* 6 · nhấn giữ vào từng nụ hoa để tưới; đủ nước thì hoa nở, bướm bay tới: {spots:[[x,b]…], art:[…], fly} */
 async grow(sc,R){ const g=gate(), box=sc.box; let n=0, held=null, alive=true, tick=0; const N=R.spots.length; u2goal(sc,0,N);
   const B=R.spots.map(([x,b],i)=>{ const e=el(`<button class="u2p u2bud" data-on="*" style="left:${x}%;bottom:${b}%;width:${R.w||11}%;--g:0">${u2art(R.art[i%R.art.length])}<i class="can"></i></button>`); e.dataset.live='1'; e.dataset.id='bud'+i; e.style.touchAction='none'; box.append(e); return {e,g:0,need:1+.16*i,done:false} });
   const bloom=o=>{ o.done=true; o.e.style.setProperty('--g',1); o.e.classList.remove('wet'); o.e.classList.add('bloom'); delete o.e.dataset.live; n++; nd.hit(); SFX.chime(); burst(center(o.e),{n:8}); u2goal(sc,n,N);
     const p=u2pos(o.e), f=el(`<div class="u2p u2flap" data-on="*" style="left:${p.x<50?-8:108}%;bottom:${p.b+30}%;width:6%;z-index:3;pointer-events:none">${u2art(R.fly||'do/buom')}</div>`); box.append(f); u2mv(f,p.x+3,p.b+15,900,{arc:8}).catch(()=>{}); if(n>=N){ alive=false; win(g,1000) } };
   B.forEach(o=>{ o.e.addEventListener('pointerdown',ev=>{ ev.preventDefault(); if(o.done) return; held=o; try{ o.e.setPointerCapture(ev.pointerId) }catch(_){} }); ['pointerup','pointercancel'].forEach(k=>o.e.addEventListener(k,()=>{ if(held===o&&!o.auto) held=null })); o.e.addEventListener('click',ev=>ev.stopPropagation()) });
   const stop=rafLoop(dt=>{ if(!alive) return; const q=quick()?25:1; for(const o of B){ if(o.done) continue; if(o===held){ o.g=Math.min(1,o.g+dt*q/o.need); tick+=dt*q; if(tick>.3){ tick=0; u2sfx('drip') } if(o.g>=1){ held=null; bloom(o); continue } } else o.g=Math.max(0,o.g-dt*q*.1); o.e.style.setProperty('--g',o.g.toFixed(3)); o.e.classList.toggle('wet',o===held) } });
   const nd=u2rwNudge(()=>{ const o=B.find(o=>!o.done); return o&&o.e },e=>{ const o=B.find(o=>o.e===e); if(o&&!o.done){ o.auto=1; held=o } });
   if(AUTO) (async()=>{ for(const o of B){ await u2wait(quick()?2:u2kidMs()*.4+100); if(!RUN||RUN.aborted||!alive) return; o.auto=1; held=o; while(!o.done&&alive&&RUN&&!RUN.aborted) await u2wait(quick()?4:60) } })();
   try{ await g.p }finally{ alive=false; stop(); nd.stop(); B.forEach(o=>delete o.e.dataset.live) } },
 /* 7 · pha lê sáng lên theo một chuỗi (có tiếng), bé chạm lại đúng chuỗi đó; chuỗi dài dần: {keys:[ids], notes, rounds:[2,3,3,4]} */
 async echo(sc,R){ const Ks=R.keys.map(i=>sc.ids[i]), F=R.notes, G=R.rounds.length; let n=0, tok=0; u2goal(sc,0,G);
   const flash=async(i,ms)=>{ const e=Ks[i]; e.classList.add('lit'); tone(F[i],.4,'triangle',.14); tone(F[i]*2,.2,'sine',.04); burst(center(e),{n:3}); await sleep(ms); e.classList.remove('lit'); await sleep(ms*.35) };
   try{ for(const len of R.rounds){ const seq=K(len).map(()=>rand(Ks.length)); for(let j=1;j<len;j++) if(seq[j]===seq[j-1]) seq[j]=(seq[j]+1)%Ks.length;
     for(let ok=false;!ok;){ turn('choi'); await sleep(450); for(const i of seq) await flash(i,Math.max(300,480-n*40)); turn('kid'); const my=++tok;
       ok=await new Promise((res,rej)=>{ let k=0; const ab=()=>rej(ABORT); abortFns.add(ab); const fin=v=>{ abortFns.delete(ab); Ks.forEach(e=>{ delete e.dataset.live; e.onclick=null }); nd.stop(); res(v) };
         const hit=e=>{ if(my!==tok) return; const i=Ks.indexOf(e); if(i===seq[k]){ k++; nd.hit(); e.classList.add('lit'); setTimeout(()=>e.classList.remove('lit'),300); tone(F[i],.4,'triangle',.14); burst(center(e),{n:4}); if(k>=seq.length) fin(true) } else { wob(e); boing(); tok++; fin(false) } };
         Ks.forEach(e=>{ e.dataset.live='1'; e.onclick=ev=>{ ev.stopPropagation(); hit(e) } });
         const nd=u2rwNudge(()=>Ks[seq[k]],e=>hit(e));
         if(AUTO) (async()=>{ for(const i of seq){ await u2wait(quick()?2:u2kidMs()*.5+120); if(!RUN||RUN.aborted||my!==tok) return; hit(Ks[i]) } })() });
       if(!ok) await sleep(700) }
     n++; SFX.chime(); u2goal(sc,n,G); await sleep(600) } }
   finally{ Ks.forEach(e=>{ delete e.dataset.live; e.onclick=null; e.classList.remove('lit') }) } },
 /* 8 · trời tối, rê ống nhòm (một vòng sáng) đi tìm các bạn đang nấp; vòng sáng nhỏ dần: {items:[[art,x,b,w]…]} */
 async spy(sc,R){ const g=gate(), box=sc.box, N=R.items.length; let n=0, sx=50, sy=55, alive=true, down=false; u2goal(sc,0,N); box.style.touchAction='none';
   const rad=()=>(R.r0||17)-n*(R.dr||.9), ov=el('<div class="u2spy" data-on="*"></div>'); box.append(ov);
   const set=()=>{ ov.style.setProperty('--x',sx+'%'); ov.style.setProperty('--y',sy+'%'); ov.style.setProperty('--r',rad()+'cqw') };
   const I=R.items.map(([art,x,b,w],i)=>{ const e=el(`<div class="u2p" data-on="*" style="left:${x}%;bottom:${b}%;width:${w}%;z-index:1;pointer-events:none">${u2art(art)}</div>`); e.dataset.id='spy'+i; box.append(e); return {e,found:false,t:0} });
   const at=e=>{ const p=boxXY(box,e); sx=Math.max(0,Math.min(100,p[0])); sy=Math.max(0,Math.min(100,p[1])); set(); nd.hit() };
   const dn=e=>{ down=true; at(e) }, mm=e=>{ if(down||e.pointerType==='mouse') at(e) }, up=()=>{ down=false }; box.addEventListener('pointerdown',dn); box.addEventListener('pointermove',mm); addEventListener('pointerup',up);
   const find=o=>{ o.found=true; n++; SFX.chime(); o.e.style.zIndex=9; burst(center(o.e),{n:8}); u2goal(sc,n,N); set(); u2mv(o.e,8+n*9,70,600,{arc:6}).catch(()=>{}); if(n>=N){ alive=false; ov.animate([{opacity:1},{opacity:0}],{duration:u2ms(800),fill:'forwards'}); win(g,1200) } };
   const stop=rafLoop(dt=>{ if(!alive) return; const r=box.getBoundingClientRect(), px=r.left+sx/100*r.width, py=r.top+sy/100*r.height, R0=rad()/100*r.width;
     for(const o of I){ if(o.found) continue; const c=center(o.e); if(Math.hypot(c.x-px,c.y-py)<R0*.6){ o.t+=dt; if(o.t>.22||quick()) find(o) } else o.t=0 } });
   const go=o=>{ const r=box.getBoundingClientRect(), c=center(o.e); sx=(c.x-r.left)/r.width*100; sy=(c.y-r.top)/r.height*100; set() };
   const nd=u2rwNudge(()=>{ const o=I.find(o=>!o.found); return o&&o.e },e=>{ const o=I.find(o=>o.e===e); if(o) go(o) }); set();
   if(AUTO) (async()=>{ while(alive&&RUN&&!RUN.aborted){ await u2wait(quick()?3:u2kidMs()*.7+150); const o=I.find(o=>!o.found); if(o) go(o) } })();
   try{ await g.p }finally{ alive=false; stop(); nd.stop(); box.removeEventListener('pointerdown',dn); box.removeEventListener('pointermove',mm); removeEventListener('pointerup',up); box.style.touchAction=''; ov.remove() } },
 /* 9 · đồ vật lăn qua; Pip chỉ thích đồ màu cam: chạm đồ màu cam thì nó bay vào miệng Pip: {mover:'pip', ok:[art], no:[art], goal, b} */
 async feed(sc,R){ const g=gate(), box=sc.box, pip=sc.ids[R.mover], T=[]; let n=0, alive=true, acc=9, id=0; u2goal(sc,0,R.goal);
   const eat=o=>{ if(o.gone||!alive) return; o.gone=true; T.splice(T.indexOf(o),1); delete o.e.dataset.live; nd.hit();
     if(!o.ok){ boing(); wob(o.e); pip.classList.remove('u2shake'); void pip.offsetWidth; pip.classList.add('u2shake'); setTimeout(()=>o.e.remove(),420); return }
     n++; u2goal(sc,n,R.goal); tone(520+n*40,.1,'triangle',.1); const p=u2pos(pip); u2mv(o.e,p.x+2,p.b+7,380,{arc:10}).then(()=>{ o.e.remove(); u2sfx('crunch'); pip.classList.remove('u2hop'); void pip.offsetWidth; pip.classList.add('u2hop') }).catch(()=>{}); if(n>=R.goal){ alive=false; win(g,1000) } };
   const stop=rafLoop(dt=>{ if(!alive) return; const q=quick()?20:1; acc+=dt*q;
     if(acc>(R.every||1.7)&&T.length<4){ acc=0; const ok=id%2===0||Math.random()<.25, L=ok?R.ok:R.no, e=el(`<button class="u2p" data-on="*" style="left:108%;bottom:${R.b}%;width:${R.w||9}%;z-index:2">${u2art(L[(id>>1)%L.length])}</button>`); id++; e.dataset.live='1'; e.dataset.id='fd'+id; box.append(e); const o={e,x:108,ok}; e.addEventListener('click',ev=>{ ev.stopPropagation(); eat(o) }); T.push(o); if(quick()&&ok) eat(o) }
     for(const o of T.slice()){ o.x-=(R.sp||9)*(1+n*.08)*dt*q; o.e.style.left=o.x+'%'; if(o.x<(R.x0||26)){ o.gone=true; T.splice(T.indexOf(o),1); const e=o.e; delete e.dataset.live; e.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}); setTimeout(()=>e.remove(),320) } } });
   const nd=u2rwNudge(()=>{ const o=T.find(o=>o.ok); return o&&o.e },e=>{ const o=T.find(o=>o.e===e); if(o) eat(o) });
   if(AUTO) (async()=>{ while(alive&&RUN&&!RUN.aborted){ await u2wait(quick()?2:u2kidMs()*.6+100); const o=T.find(o=>o.ok&&o.x<96); if(o) eat(o) } })();
   try{ await g.p }finally{ alive=false; stop(); nd.stop(); T.forEach(o=>o.e.remove()) } },
 /* 10 · nhạc nhảy nổi lên; một vòng vàng thu nhỏ dần về cái trống theo nhịp: gõ trống lúc vòng chạm trống thì pháo hoa nổ: {drum:id, goal, dance:[ids]} */
 async beat(sc,R){ const g=gate(), box=sc.box, dr=sc.ids[R.drum], B=R.beat||.968, lead=1.936, D=(R.dance||[]).map(i=>sc.ids[i]).filter(Boolean); let n=0, alive=true, t=0, last=-1, mus=null, help=false; u2goal(sc,0,R.goal); dr.dataset.live='1';
   const start=async()=>{ if(quick()) return; try{ Music.level(.05) }catch(e){} mus=await playMusic(R.music||'dance',{gain:.9}); t=0; last=-1 }; await start();
   const ring=el('<i class="u2ring"></i>'); dr.append(ring); D.forEach(e=>e.classList.add('u2dance'));
   const fire=()=>{ const f=el(`<div class="u2p u2pop" data-on="*" style="left:${15+Math.random()*70}%;bottom:${50+Math.random()*24}%;width:${12+Math.random()*8}%;pointer-events:none;z-index:1">${u2art('do/phao-hoa')}</div>`); box.append(f); setTimeout(()=>f.remove(),u2ms(900)) };
   const hit=()=>{ if(!alive) return; u2sfx('drum'); dr.classList.remove('u2pop'); void dr.offsetWidth; dr.classList.add('u2pop'); nd.hit(); const k=Math.round((t-lead)/B), d=Math.abs(t-lead-k*B);
     if(k>=0&&k!==last&&d<(R.win||.3)){ last=k; n++; u2goal(sc,n,R.goal); u2sfx('firework'); fire(); if(n>=R.goal){ alive=false; win(g,1000) } } };
   const h=ev=>{ ev.stopPropagation(); hit() }; dr.addEventListener('click',h);
   let pt=performance.now();   // the beat follows the clock, not the frames: a slow device must stay in time with the music
   const stop=rafLoop(()=>{ const now=performance.now(), d=Math.min(.5,(now-pt)/1000); pt=now; if(!alive) return; t+=d*(quick()?25:1); const ph=((t-lead)/B%1+1)%1, k=Math.round((t-lead)/B); ring.style.setProperty('--p',t<lead-B?0:ph.toFixed(3));
     if((AUTO||help)&&k>=0&&k!==last&&Math.abs(t-lead-k*B)<.07) hit(); if(mus&&t>16.4){ t=0; last=-1; try{ mus.stop() }catch(_){} mus=null; start() } });
   const nd=u2rwNudge(()=>dr,()=>{ help=true; setTimeout(()=>{ help=false },2200) });
   try{ await g.p }finally{ alive=false; stop(); nd.stop(); dr.removeEventListener('click',h); delete dr.dataset.live; ring.remove(); D.forEach(e=>e.classList.remove('u2dance')); if(mus){ try{ mus.stop() }catch(_){} } try{ Music.level(1) }catch(e){} } },
});
U2.RW={
 0:{k:'trail',n:'Đi theo dấu chân',bg:'ho-cat-tron',cast:[['Lam',8,26,{w:11}]],props:[['cs','do/cong-sau',91,36,17]],mover:'lam',dy:-2,art:'do/dau-chan',w:7,tol:13,
    path:[[17,80],[27,69],[38,78],[48,64],[57,78],[66,62],[73,76],[80,58],[85,70],[90,54]],rot:[80,55,105,50,110,45,100,40,95,30],
    cmd:['Play time! Follow the footprints to the gate!','Giờ chơi rồi! Con đi theo dấu chân tới cái cổng nhé!'],pr:['You followed ten footprints, all the way to the gate!','Con đi theo mười dấu chân, tới tận cái cổng!']},
 1:{k:'hop',n:'Ếch nhảy đá theo số',bg:'bo-suoi-gan',props:[['ech','do/ech',4,16,7,{z:4,on:'*'}]],mover:'ech',dy:5.5,art:'do/da-buoc-to',w:10.5,
    stones:[[13,7],[25,19],[38,6],[50,20],[62,7],[74,19],[87,8]],
    cmd:['Play time! Tap the stones, one, two, three, and help the frog across!','Giờ chơi rồi! Con chạm vào đá theo số một, hai, ba, giúp chú ếch qua suối nhé!'],pr:['Seven hops! The frog is across the stream.','Bảy bước nhảy! Chú ếch qua suối rồi.']},
 2:{k:'memo',n:'Ai trốn ở bụi nào?',bg:'rung',props:[14,38,62,86].map((x,i)=>['b'+(i+1),'do/bui',x,5,18,{z:3}]),bushes:['b1','b2','b3','b4'],animals:['do/tho','do/chim','do/ech','do/vit-con'],rounds:[1,2,2,3],
    cmd:['Play time! Watch who hides, then find them!','Giờ chơi rồi! Con xem ai trốn ở đâu, rồi tìm bạn ấy nhé!'],pr:['You remembered every hiding place!','Con nhớ hết các chỗ trốn rồi!']},
 3:{k:'fit',n:'Vá hàng rào',bg:'hang-rao-tron',gaps:[[14,2],[32,1],[50,3],[68,2],[86,1]],
    cmd:['Play time! Mend the fence: put each board in a gap that fits!','Giờ chơi rồi! Con vá hàng rào nhé: đặt mỗi tấm ván vào chỗ hở vừa với nó!'],pr:['Five boards, and the fence is mended!','Năm tấm ván, hàng rào lành rồi!']},
 4:{k:'cross',n:'Vá cầu cho vịt qua',bg:'cau-day-gan',props:[...PXB.map((x,i)=>['v'+(i+1),'do/van-cau',x,28.6,9.8,{on:'*'}]),['vit','do/vit-con',-8,33.4,6,{z:4,on:'*'}]],planks:K(9).map(i=>'v'+(i+1)),mover:'vit',goal:6,
    cmd:['Play time! Tap the gaps, so the ducklings can cross!','Giờ chơi rồi! Con chạm vào chỗ hở để vá cầu cho vịt con qua nhé!'],pr:['Six ducklings are across the bridge!','Sáu chú vịt con qua cầu rồi!']},
 5:{k:'catch',n:'Đưa giỏ hứng quả',bg:'bai-co-tron',props:[['gio','do/gio',50,4,15,{z:3}]],basket:'gio',art:['do/dau','do/xoai','do/tao'],w:7.5,goal:8,
    cmd:['Play time! Move the basket, and catch the fruit!','Giờ chơi rồi! Con đưa cái giỏ đi hứng trái cây nhé!'],pr:['You caught eight! A basket full of fruit.','Con hứng được tám quả! Đầy một giỏ trái cây.']},
 6:{k:'grow',n:'Tưới cho hoa nở',bg:'doi-hoa-tron',spots:[[14,6],[30,20],[46,6],[62,20],[78,6],[92,20]],art:['do/hoa-hong','do/hoa-hong-vang','do/hoa-cam'],w:11,fly:'do/buom',
    cmd:['Play time! Press and hold each bud, and water it!','Giờ chơi rồi! Con nhấn giữ vào từng nụ hoa để tưới nước nhé!'],pr:['Six flowers are open, and the butterflies came!','Sáu bông hoa nở rồi, bướm bay tới kìa!']},
 7:{k:'echo',n:'Nhại theo pha lê',bg:'hang',props:K(4).map(i=>['p'+(i+1),['do/pha-le','do/pha-le-hong','do/pha-le-vang','do/pha-le'][i],23+i*18,5,11,{}]),keys:K(4).map(i=>'p'+(i+1)),notes:[523,659,784,1047],rounds:[2,3,3,4],
    cmd:['Play time! Watch the crystals light up, then tap them the same way!','Giờ chơi rồi! Con xem pha lê sáng lên, rồi chạm lại đúng như thế nhé!'],pr:['You played the crystal song back, four times!','Con chơi lại đúng bài nhạc pha lê, bốn lần liền!']},
 8:{k:'spy',n:'Rê ống nhòm đi tìm',bg:'dinh-doi',items:[['do/chim',16,62,8],['do/buom',84,48,7],['do/ech',33,8,8],['do/tho',64,10,8],['do/vit-con',90,8,7]],
    cmd:['Play time! Move the spyglass, and find five friends!','Giờ chơi rồi! Con rê ống nhòm đi tìm năm người bạn nhé!'],pr:['Your eyes found all five friends!','Mắt con tìm ra đủ năm người bạn rồi!']},
 9:{k:'feed',n:'Món màu cam cho Pip',bg:'dinh-doi-chieu',props:[['pip','do/pip-ngoi',13,30,13,{z:3}]],mover:'pip',ok:['do/ca-rot','do/hoa-cam','do/la-cam','do/xoai'],no:['do/tao','do/la-roi','do/dau','do/hoa-hong'],b:31,w:8.5,goal:6,x0:27,
    cmd:['Pip loves orange things. Tap the orange ones!','Pip thích đồ màu cam. Con chạm vào những thứ màu cam nhé!'],pr:['Six orange treats for Pip. They are all orange!','Sáu món màu cam cho Pip. Tất cả đều màu cam!']},
 10:{k:'beat',n:'Gõ trống đúng nhịp',bg:'san-choi-toi-tron',cast:[['Lam',10,4,{w:14}],['Na',24,4,{w:14}],['Ben',90,4,{w:14,dir:'trai'}]],props:[['trong','do/trong',50,5,17,{z:3}],['pip','do/pip-tiec',74,4,10,{z:3}]],drum:'trong',dance:['lam','na','ben','pip'],goal:8,
    cmd:['Play time! Tap the drum when the ring touches it!','Giờ chơi rồi! Con gõ trống khi vòng tròn chạm vào trống nhé!'],pr:['Boom! You kept the beat for Pip’s party!','Bùm! Con gõ đúng nhịp cho đêm hội của Pip!']},
}; })();
