/* =====================================================================================================================
   UNIT 3 · ĐỒ CHƠI CHÍNH (phiếu #29, 30/12/2026). Mỗi màn một cách chơi bằng tay, gắn với truyện, dạy điều ⭐ của màn:
   dig (đào cát) · chute (máng trượt có cần gạt) · toss (ném vào sọt) · shake (lắc lọ rắc) · crack (đập trứng vào chảo) ·
   squish (ấn thử đồ ăn) · spin (mâm xoay) · scan (quét mã, bàn phím máy tính tiền) · serve (bé đứng quầy bánh) ·
   seat (dắt khách vào đệm số) · clap (vỗ tay theo vè).
   Luật chung: việc nào cũng tự chơi được (#auto, #time: máy bấm bằng click), có bàn tay chỉ khi bé đứng yên, đúng sai đều
   thấy kết quả trong cảnh, và không qua được bằng ba cú bấm bừa. Lời của đồ chơi nằm trong dữ liệu của trang (để xuất
   giọng): mọi mảng [en,vi] hoặc [who,en,vi] trong bước làm đều được u3lines tìm thấy (U3.toyLines).
   ===================================================================================================================== */
U3.PRE={};
const u3T={
  mk(sc,html,x,b,w,id,cls){ const e=el(`<div class="u3p ${cls||''}" data-on="*" style="left:${x}%;bottom:${b}%;width:${w}%">${html}</div>`); if(id){ e.dataset.id=id; sc.ids[id]=e } sc.box.append(e); return e },
  /* a small thing that flies from one place to another and is gone (sand, sugar, juice, crumbs) */
  bit(sc,x,b,x2,b2,col,ms,size){ if(FAST) return; const d=el(`<i class="u3bit" style="left:${x}%;bottom:${b}%;background:${col};width:${size||1.2}cqw;height:${size||1.2}cqw"></i>`); sc.box.append(d);
    d.animate([{left:x+'%',bottom:b+'%',opacity:1},{left:(x+x2)/2+'%',bottom:Math.max(b,b2)+6+'%',opacity:1,offset:.5},{left:x2+'%',bottom:b2+'%',opacity:.2}],{duration:u3ms(ms||450),easing:'ease-in'}).finished.catch(()=>{}).then(()=>d.remove()) },
  spray(sc,x,b,col,n,up){ for(let i=0;i<(n||5);i++) u3T.bit(sc,x,b,x+(Math.random()-.5)*16,b+(up==null?6:up)+(Math.random()-.5)*8,col,380+i*40) },
  nope(e){ e.classList.remove('nope'); void e.offsetWidth; e.classList.add('nope') },
  line(L,o){ return L?say(L[L.length>2&&/[.!?…]$/.test(u3clean(L[1]))?1:0],L[L.length>2&&/[.!?…]$/.test(u3clean(L[1]))?2:1],{who:u3T.who(L),q:false,gap:150,...(o||{})}):Promise.resolve() },
  who(L){ return L.length>2&&/[.!?…]$/.test(u3clean(L[1]))?L[0]:(L[2]||'C') },
  async ask(R){ if(!R.ask) return; RUN.qfn=()=>say(R.ask[0],R.ask[1],{replay:true,who:R.askWho||'C'}); await say(R.ask[0],R.ask[1],{q:true,who:R.askWho||'C'}) },
  bp(sc,e){ const r=sc.box.getBoundingClientRect(); return {x:(e.clientX-r.left)/r.width*100,b:(r.bottom-e.clientY)/r.height*100,w:r.width,h:r.height} },
  num:n=>[`That is ${W[n]}.`,`Đó là ${VI_N[n]}.`],
  /* the child is waited for; the app plays by itself in #auto and #time */
  auto(fn){ if(AUTO) (async()=>{ try{ await fn() }catch(e){} })() },
  alive:()=>RUN&&!RUN.aborted,
};
function u3toy(k,fn,what){ U3.OWN[k]=what||k; U3DO[k]=async(sc,D,P)=>{ RUN.u3.first=true; await fn(sc,D,P); if(D.then) await u3anim(sc,D.then); if(D.pr) await u3praise(D.pr,RUN.u3.first!==false) } }
/* every line a toy can say, for the recorded voice: [en,vi] · [en,vi,who] · [who,en,vi] · ['say',who,en,vi] anywhere in the step */
U3.toyScan=function(v,add,skip){ if(!v||typeof v!=='object') return; if(!Array.isArray(v)){ for(const k of Object.keys(v)){ if(skip&&skip.includes(k)) continue; U3.toyScan(v[k],add) } return }
  const str=x=>typeof x==='string', end=x=>str(x)&&/[.!?…]$/.test(u3clean(x));
  if(v[0]==='say'&&str(v[2])){ add(v[1],v[2],v[3]); return }
  if(v.length>=2&&v.length<=3&&end(v[0])&&str(v[1])&&(v.length===2||str(v[2]))){ add(v[2]||'C',v[0],v[1]); return }
  if(v.length===3&&str(v[0])&&end(v[1])&&str(v[2])){ add(v[0],v[1],v[2]); return }
  v.forEach(x=>U3.toyScan(x,add)) };
U3.GEN={   // lines put together while playing: listed here too, so each one is recorded
  chute:d=>d.levers.map(l=>u3T.num(l[0])),
  scan:d=>d.mode==='key'?[1,2,3,4,5,6,7,8,9,10].map(n=>u3T.num(n)):[...new Set(d.rounds.flatMap(R=>R.packs))].map(n=>u3T.num(n)),
  keys:d=>[1,2,3,4,5,6,7,8,9,10].filter(n=>n!==d.n).map(n=>u3T.num(n)),
  seat:d=>d.rounds.flatMap(R=>[u3seatLine(R),u3seatOk(R)]),
};
U3.toyLines=function(d,add,ops,pair){ if(!U3.OWN[d.k]) return; U3.toyScan(d,(w,en,vi)=>add(w,en,vi),['cmd','pre','then','done','pr','end','ask','first','second','rounds','lab','bad','each','onPut','thenStep','model','anim','onPick']);
  for(const R of d.rounds||[]) U3.toyScan(R,(w,en,vi)=>add(w,en,vi),['ask','pr','pre','then','lab']);
  if(U3.GEN[d.k]) U3.GEN[d.k](d).forEach(x=>add('C',x[0],x[1])) };
U3.toyWalk=function(d,{add,ops,pair,act}){ const R0=d.rounds||[{}];
  for(const R of R0){ ops(R.pre); pair('cmd',R.ask); U3.toyScan(R,(w,en,vi)=>add('react',w,en,vi),['ask','pr','pre','then','lab']); act(U3.OWN[d.k]); pair('praise',R.pr); ops(R.then) }
  U3.toyScan(d,(w,en,vi)=>add('react',w,en,vi),['cmd','pre','then','done','pr','end','ask','first','second','rounds','lab','bad','each','onPut','thenStep','model','anim','onPick']);
  ops(Array.isArray(d.then)?d.then:null); pair('praise',d.pr) };

/* ---------------------------------------------------------------- 0 · dig: đào cát
   {k:'dig',who:'pip',bub:'hoi',spots:[{id,ask:[who,en,vi],ans:[who,en,vi],tag:[en,vi]}…]}
   Chà ngón tay trên ụ cát (hoặc chạm): cát bay, thứ bên dưới lộ một nửa. Pip kêu "pip?", bong bóng dấu hỏi hiện ra:
   bé chạm bong bóng để hỏi giùm Pip "What is this?", một bạn trả lời, cát bay hết. */
const U3SAND=`<svg viewBox="0 0 80 46"><path d="M3 44 Q2 22 20 14 Q30 2 44 8 Q60 4 68 20 Q80 28 77 44Z" fill="#F4D58D" stroke="#3A1B49" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 26 q6 -6 14 -4 M42 16 q8 -2 14 6 M30 36 q8 -4 18 0" fill="none" stroke="#E0B861" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="34" r="1.6" fill="#E0B861"/><circle cx="58" cy="32" r="1.6" fill="#E0B861"/></svg>`;
U3.PRE.dig=function(sc,D){ if(sc.toyDig) return; sc.toyDig=D.spots.map(S=>{ const it=sc.ids[S.id], p=u3pos(it), w=parseFloat(it.style.width)||10; const m=u3T.mk(sc,U3SAND,p.x,p.b-1.5,Math.max(15,w*1.75),'cat-'+S.id,'u3sand'); m.style.zIndex=5; return m }) };
u3toy('dig',async(sc,D)=>{ U3.PRE.dig(sc,D); const M=sc.toyDig, bub=sc.ids[D.bub||'hoi'], who=sc.ids[D.who||'pip'], g=gate(); let cur=-1, left=D.spots.length, first=true; const n=M.map(()=>0), acc=M.map(()=>0), ag={};
  const step=async i=>{ if(cur>=0&&cur!==i) return; if(n[i]>=2||M[i].dataset.used) return; n[i]++; const m=M[i], p=u3pos(m); tone(240+n[i]*60,.09,'triangle',.07); try{ noise(.12,.12,0,900) }catch(e){} u3T.spray(sc,p.x,p.b+8,'#E9C46A',6,10);
    m.style.transition='scale .25s,opacity .25s'; m.style.scale=String(1-n[i]*.14); m.style.opacity=String(1-n[i]*.22); sc.ids[D.spots[i].id].classList.remove('hide');
    if(n[i]===2&&ag[i]===1){ ag[i]=2; cur=i; M.forEach(x=>delete x.dataset.live); await reveal(i); return }
    if(n[i]===2){ cur=i; delete m.dataset.live; M.forEach(x=>delete x.dataset.live); u3sfx('pip'); if(who){ who.classList.remove('u3hop'); void who.offsetWidth; who.classList.add('u3hop') } bub.classList.remove('hide'); bub.classList.add('u3pop','zoomme'); bub.dataset.live='1'; if(D.tip&&!sc.toyTip){ sc.toyTip=1; RUN.qfn=()=>say(D.tip[0],D.tip[1],{replay:true}); say(D.tip[0],D.tip[1],{q:true}).catch(()=>{}) } } };
  const onBub=async e=>{ e.stopPropagation(); if(cur<0||!bub.dataset.live) return; delete bub.dataset.live; bub.classList.remove('zoomme'); const i=cur, S=D.spots[i], m=M[i], it=sc.ids[S.id]; SFX.pop(); burst(center(bub),{n:6});
    if(first){ u3rec(D.sk||'L2.E.LS.05',D.c||'whatisthis',true); first=false }
    await u3T.line(S.ask); bub.classList.add('hide'); await reveal(i) };
  const reveal=async i=>{ const S=D.spots[i], m=M[i], it=sc.ids[S.id]; m.style.scale='.2'; m.style.opacity='0'; u3T.spray(sc,u3pos(m).x,u3pos(m).b+6,'#E9C46A',8,12); SFX.chime(); it.style.zIndex=6; it.classList.add('u3hop'); setTimeout(()=>it.classList.remove('u3hop'),900*Math.max(.05,SPEED));
    if(S.again&&!ag[i]){ ag[i]=1; await u3T.line(S.ans); await u3anim(sc,S.again); it.style.zIndex=''; n[i]=0; acc[i]=0; m.style.scale='1'; m.style.opacity='1'; u3T.spray(sc,u3pos(m).x,u3pos(m).b+12,'#E9C46A',10,-6); u3sfx('whoosh'); cur=-1; M.forEach(x=>{ if(!x.dataset.used) x.dataset.live='1' }); return }
    m.dataset.used='1'; setTimeout(()=>m.remove(),900*Math.max(.05,SPEED)); if(ag[i]!==2) await u3T.line(S.ans); else if(S.ans2) await u3T.line(S.ans2); if(S.tag) await u3op(sc,['tag','tg'+i,u3pos(it).x,u3pos(it).b+(S.up||14),S.tag[0],0,S.tag[1]]); if(S.then) await u3anim(sc,S.then);
    cur=-1; left--; if(!left){ g.done(); return } M.forEach(x=>{ if(!x.dataset.used) x.dataset.live='1' }) };
  M.forEach((m,i)=>{ m.dataset.live='1'; m.style.touchAction='none'; m.addEventListener('click',e=>{ e.stopPropagation(); if(m._rub){ m._rub=0; return } step(i) });
    let last=null; m.addEventListener('pointerdown',e=>{ last=u3T.bp(sc,e); try{ m.setPointerCapture(e.pointerId) }catch(_){} }); m.addEventListener('pointermove',e=>{ if(!last) return; const q=u3T.bp(sc,e); acc[i]+=Math.hypot(q.x-last.x,(q.b-last.b)*.7); last=q; if(acc[i]>16){ acc[i]=0; m._rub=1; step(i) } }); const up=()=>{ last=null; setTimeout(()=>{ m._rub=0 },60) }; m.addEventListener('pointerup',up); m.addEventListener('pointercancel',up) });
  bub.addEventListener('click',onBub);
  const hh=u3hint(()=>cur>=0?bub:M.find(x=>x.dataset.live),{kind:'tap'});
  u3T.auto(async()=>{ for(let i=0;i<M.length;i++){ for(let k=0;k<400&&!M[i].dataset.used;k++){ await u3wait(u3kidMs()); if(!u3T.alive()) return; if(bub.dataset.live) bub.click(); else if(M[i].dataset.live) M[i].click() } await u3wait(300*SPEED+40) } });
  try{ await g.p }finally{ hh(); bub.removeEventListener('click',onBub); M.forEach(m=>delete m.dataset.live) } sc.toyDig=null },'đào cát rồi chạm dấu hỏi');

/* ---------------------------------------------------------------- 1 · chute: máng trượt có cần gạt
   {k:'chute',levers:[[n,art,hide?]…] (ba tới năm máng; hide: bảng số còn là dấu hỏi),basket:[x,b],rounds:[{ok:n,ask,pr} | {pull:i,pr} (kéo đúng máng i, chưa có bảng: để đếm)],mix:1}
   Kéo cần xuống (hoặc chạm): đúng ngần ấy quả lăn xuống giỏ, máy đếm to. Nhầm cần: "That is five.", quả lăn về. */
const u3chx=n=>[...Array(n).keys()].map(i=>n===1?50:11+i*78/(n-1));
function u3chuteSVG(n,art,hide){ return `<svg viewBox="0 0 60 84"><path d="M6 4 H54 L48 40 H12Z" fill="#FFE9B8" stroke="#3A1B49" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 40 H48 L42 66 H18Z" fill="#C98A4B" stroke="#3A1B49" stroke-width="2.4" stroke-linejoin="round"/><path d="M18 66 H42 V74 H18Z" fill="#8A5A2B" stroke="#3A1B49" stroke-width="2.2"/>${[[18,12],[32,10],[44,13],[24,24],[38,25]].map(([x,y])=>(U3.ART[art]||'').replace(/^<svg/,`<svg x="${x-7}" y="${y-7}" width="14" height="14"`)).join('')}${hide?'<path d="M17 42 H43 V58 L37 64 L33 59 L28 64 H17Z" fill="#FFF6E0" stroke="#3A1B49" stroke-width="2" stroke-linejoin="round"/>':`<rect x="17" y="42" width="26" height="22" rx="5" fill="#FFF6E0" stroke="#3A1B49" stroke-width="2"/><text x="30" y="60" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="19" fill="#3A1B49">${n}</text>`}</svg>` }
const U3LEVER=`<svg viewBox="0 0 40 40"><rect x="17" y="4" width="6" height="26" rx="3" fill="#B9B4C6" stroke="#3A1B49" stroke-width="2"/><circle class="knob" cx="20" cy="8" r="7.5" fill="#E8484F" stroke="#3A1B49" stroke-width="2.4"/><rect x="8" y="28" width="24" height="9" rx="4" fill="#6B6380" stroke="#3A1B49" stroke-width="2"/></svg>`;
U3.PRE.chute=function(sc,D){ if(sc.toyCh) return; const N=D.levers.length, X=u3chx(N), w=N>3?15:17, T=sc.toyCh={order:D.levers.map((_,i)=>i),body:[],lev:[],X};
  D.levers.forEach((L,i)=>{ T.body.push(u3T.mk(sc,u3chuteSVG(L[0],L[1],L[2]),X[i],46,w,'mang'+i,'u3chute')); const lv=u3T.mk(sc,U3LEVER,X[i],32,N>3?10.4:11,'can'+i,'u3lever'); lv.style.zIndex=4; T.lev.push(lv) }) };
u3toy('chute',async(sc,D)=>{ U3.PRE.chute(sc,D); const T=sc.toyCh, X=T.X, BX=(D.basket||[50,5])[0], BB=(D.basket||[50,5])[1]; let busy=false, res=null, wrong=0, fruits=[];
  const setLever=(i,k)=>{ const L=D.levers[k]; T.body[i].innerHTML=u3chuteSVG(L[0],L[1],L[2]); T.body[i]._k=k; T.lev[i]._k=k }; T.order.forEach((k,i)=>setLever(i,k));
  const clear=async()=>{ const f=fruits; fruits=[]; await Promise.all(f.map(e=>e.animate([{opacity:1},{opacity:0}],{duration:u3ms(250)}).finished.catch(()=>{}))); f.forEach(e=>e.remove()); u3num(sc,null) };
  const right=R=>lv=>R.pull!=null?lv._k===R.pull:D.levers[lv._k][0]===R.ok;
  const pull=async i=>{ if(busy||!res) return; const R=res.R, lv=T.lev[i]; if(R.pull!=null&&lv._k!==R.pull){ u3T.nope(lv); return } busy=true; const k=lv._k, n=D.levers[k][0], art=D.levers[k][1]; lv.classList.add('down'); u3sfx('creak'); T.lev.forEach(x=>delete x.dataset.live); await clear(); u3num(sc,0);
    for(let j=1;j<=n;j++){ chk(); const f=u3T.mk(sc,u3art(art),X[i],40,R.count?7:5.4,null,'u3roll'); fruits.push(f); const tx=R.count?50+(j-(n+1)/2)*11.4:BX+((j-1)%4-1.5)*4.6+(Math.floor((j-1)/4)%2)*2.2, tb=R.count?7:BB+3+Math.floor((j-1)/4)*4.2; u3mv(f,tx,tb,360,{arc:3,ease:'ease-in'}).then(()=>tone(180+j*14,.07,'sine',.12)); if(R.count){ await sleep(260); continue } u3num(sc,j); await say(cap(W[j])+'.',cap(VI_N[j])+'.',{gap:0,q:false,queue:true,react:true}); await sleep(120) }
    lv.classList.remove('down');
    if(R.count){ await sleep(400); u3num(sc,0); await u3tapAll(fruits.slice(),async(t,m)=>{ t.classList.add('counted','u3pop'); tone(520+m*40,.1,'triangle',.1); u3num(sc,m); await say(cap(W[m])+'.',cap(VI_N[m])+'.',{gap:0,q:false,queue:true,react:true}) },{think:true}); fruits.forEach(f=>{ delete f.dataset.used }); await sleep(250) }   // the child counts what rolled out, one tap for each
    if(right(R)(lv)){ SFX.chime(); burst(center(T.body[i]),{n:9}); if(R.pull==null){ if(wrong===0) u3rec(D.sk||'L2.M.NUM.07','numeral:'+n,true); else if(wrong>=2) u3rec(D.sk||'L2.M.NUM.07','numeral:'+n,false,true) } else u3rec('L2.M.NUM.06','count:'+n,true); RUN.u3.first=RUN.u3.first!==false&&wrong===0; const r=res; res=null; busy=false; r.done(); return }
    wrong++; if(wrong===1) u3rec(D.sk||'L2.M.NUM.07','numeral:'+R.ok,false); boing(); const L=u3T.num(n); await say(L[0],L[1],{gap:150}); await clear(); await say('Try again!','Con thử lại nhé!',{gap:120});
    if(wrong>=2){ const ok=T.lev.find(right(R)); ok.classList.add('hint'); pinHand(ok) } T.lev.forEach(x=>x.dataset.live='1'); busy=false };
  T.lev.forEach((lv,i)=>{ lv.style.touchAction='none'; let y0=null, fired=false; lv.addEventListener('pointerdown',e=>{ y0=e.clientY; fired=false; try{ lv.setPointerCapture(e.pointerId) }catch(_){} }); lv.addEventListener('pointermove',e=>{ if(y0==null||fired) return; if(e.clientY-y0>sc.box.getBoundingClientRect().height*.035){ fired=true; pull(i) } }); lv.addEventListener('pointerup',()=>{ y0=null });
    lv.addEventListener('click',e=>{ e.stopPropagation(); if(fired){ fired=false; return } pull(i) }) });
  for(const R of D.rounds){ chk(); wrong=0; if(R.pre) await u3anim(sc,R.pre); await clear();
    if(D.mix&&R!==D.rounds[0]){ let o; do{ o=shuffle(T.order.slice()) }while(o.every((v,i)=>v===T.order[i])); T.order=o; o.forEach((k,i)=>setLever(i,k)); T.body.forEach(b=>{ b.classList.add('u3pop'); setTimeout(()=>b.classList.remove('u3pop'),500) }); SFX.pop() }
    T.lev.forEach(x=>{ x.classList.remove('hint','zoomme'); x.dataset.live='1' }); if(R.pull!=null) T.lev.find(right(R)).classList.add('zoomme'); unpinHand(); const g=gate(); res={R,done:g.done}; const A=u3T.ask(R);
    const hh=u3hint(()=>R.pull!=null?T.lev.find(right(R)):null,{kind:'tap',think:R.pull==null,area:()=>T.lev});
    u3T.auto(async()=>{ await A; for(let k=0;k<40&&res&&res.R===R;k++){ await u3wait(u3kidMs()+80); if(!u3T.alive()||!res||res.R!==R) return; if(busy) continue; const ok=T.lev.find(right(R)), bad=T.lev.find(x=>!right(R)(x)); (k===0&&R.pull==null&&u3wrongNow()?bad:ok).click() } });
    try{ await g.p }finally{ hh() } try{ await A }catch(e){ if(e===ABORT) throw e } unpinHand(); T.lev.forEach(x=>x.classList.remove('zoomme')); if(R.pr) await u3praise(R.pr,wrong===0); if(R.then) await u3anim(sc,R.then); await sleep(300) }
  T.lev.forEach(x=>delete x.dataset.live) },'kéo cần gạt');

/* ---------------------------------------------------------------- 2 · toss: ném vào sọt
   {k:'toss',bins:[id…],items:[[id,binId,[en,vi] (lời khi ném nhầm)]…],goal:1}
   Vuốt hất một món về phía một cái sọt (hoặc chạm món rồi chạm sọt): món bay vòng cung. Nhầm sọt thì nảy ra, lăn về. */
u3toy('toss',async(sc,D)=>{ const bins=D.bins.map(i=>sc.ids[i]), items=D.items.map(([i])=>sc.ids[i]), want=t=>sc.ids[D.items.find(([i])=>i===t.dataset.id)[1]], g=gate(), fresh=u3burstGate(), cnt={}; let sel=null, n=0, wrong=0, busy=false;
  const home=new Map(items.map(t=>[t,u3pos(t)])); if(D.goal!==0) u3goal(sc,0,items.length);
  const pickUp=t=>{ if(sel) sel.classList.remove('sel','zoomme'); sel=t; if(t){ t.classList.add('sel','zoomme'); tone(700,.06,'sine',.05) } };
  const fling=async(t,z)=>{ if(busy||t.dataset.used) return; busy=true; pickUp(null); const zp=u3pos(z), zi=z.dataset.id; u3sfx('whoosh'); t.style.zIndex=7;
    if(z===want(t)){ const k=cnt[zi]=(cnt[zi]||0)+1; await u3mv(t,zp.x+((k-1)%3-1)*3.4,zp.b+(D.lift==null?7:D.lift)+Math.floor((k-1)/3)*3,420,{arc:16}); t.dataset.used='1'; delete t.dataset.live; t.style.zIndex=3; tone(160,.1,'sine',.2); z.classList.remove('hint','u3pop'); void z.offsetWidth; z.classList.add('u3pop'); n++; if(D.goal!==0) u3goal(sc,n,items.length); if(wrong===0&&n===1) u3rec(D.sk,D.c,true); busy=false; if(n>=items.length) g.done(); return }
    await u3mv(t,zp.x,zp.b+12,380,{arc:14}); boing(); u3T.nope(z); const h=home.get(t); await u3mv(t,h.x,h.b,420,{arc:10}); t.style.zIndex=''; busy=false;
    if(!fresh()) return; wrong++; if(wrong===1) u3rec(D.sk,D.c,false); const L=D.items.find(([i])=>i===t.dataset.id)[2]; if(L) say(L[0],L[1],{gap:0,q:false,react:true}).catch(()=>{}); if(wrong>=2) want(t).classList.add('hint') };
  items.forEach(t=>{ t.dataset.live='1'; t.style.touchAction='none'; let p0=null, flung=false;
    t.addEventListener('pointerdown',e=>{ p0=u3T.bp(sc,e); flung=false; try{ t.setPointerCapture(e.pointerId) }catch(_){} });
    t.addEventListener('pointerup',e=>{ if(!p0) return; const q=u3T.bp(sc,e), dx=q.x-p0.x, db=(q.b-p0.b)*.7; p0=null; if(Math.hypot(dx,db)<5) return; flung=true; const tp=u3pos(t); let best=null, bd=9; for(const z of bins){ const zp=u3pos(z), a=Math.atan2((zp.b-tp.b)*.7,zp.x-tp.x), d=Math.abs(Math.atan2(Math.sin(a-Math.atan2(db,dx)),Math.cos(a-Math.atan2(db,dx)))); if(d<bd){ bd=d; best=z } } if(best&&bd<.62) fling(t,best); else if(!busy&&!t.dataset.used){ busy=true; const h=home.get(t); u3sfx('whoosh'); u3mv(t,tp.x+dx*.5,Math.max(3,tp.b+db*.4),260,{arc:6}).then(()=>u3mv(t,h.x,h.b,360,{arc:3})).then(()=>{ busy=false }) } });
    t.addEventListener('click',e=>{ e.stopPropagation(); if(flung){ flung=false; return } if(t.dataset.used||busy) return; pickUp(sel===t?null:t) }) });
  bins.forEach(z=>{ z.dataset.live='1'; z.addEventListener('click',e=>{ e.stopPropagation(); if(sel) fling(sel,z); else u3T.nope(z) }) });
  const hh=u3hint(()=>sel?want(sel):items.find(x=>!x.dataset.used),{kind:'tap'});
  u3T.auto(async()=>{ for(const t of items){ await u3wait(u3kidMs()); if(!u3T.alive()) return; if(u3wrongNow()){ const wz=bins.find(z=>z!==want(t)); t.click(); await u3wait(140); wz.click(); await u3wait(1100*SPEED+250) } for(let k=0;k<30&&!t.dataset.used;k++){ if(!u3T.alive()) return; if(!busy){ if(sel!==t) t.click(); await u3wait(120); want(t).click() } await u3wait(520*SPEED+150) } } });
  try{ await g.p }finally{ hh(); items.forEach(t=>delete t.dataset.live); bins.forEach(z=>{ delete z.dataset.live; z.classList.remove('hint') }) } RUN.u3.first=wrong===0; await sleep(300); if(D.goal!==0) u3goal(sc,null) },'ném vào sọt');

/* ---------------------------------------------------------------- 3 · shake: lắc lọ rắc
   {k:'shake',jars:[[id,'sweet'|'sour'|'salty']…],plate:id,food:id,rounds:[{who:id,want:'salty' | ['sweet','sour'],art,ask,pr}],re:{sweet:[ops],sour:[ops],salty:[ops]}}
   Kéo một lọ lên trên đĩa rồi lắc (chạm lọ, hoặc đưa qua đưa lại) ba lần: hạt rơi xuống. Rắc xong thì chạm bạn để mời ăn:
   bạn làm đúng bộ mặt của từng vị có trên đĩa. Hai vị một lúc ("sweet and sour") thì phải rắc đủ hai lọ. */
const U3TASTE={sweet:['sweet','ngọt','#FFFFFF'],sour:['sour','chua','#B8E04A'],salty:['salty','mặn','#DCE8F2']};
u3toy('shake',async(sc,D)=>{ const jars=D.jars.map(([i])=>sc.ids[i]), taste=t=>D.jars.find(([i])=>i===t.dataset.id)[1], plate=sc.ids[D.plate], food=sc.ids[D.food], home=new Map(jars.map(t=>[t,u3pos(t)])), fp=u3pos(food); let cur=null;
  const wantOf=R=>Array.isArray(R.want)?R.want:[R.want], same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
  const put=async(t,z)=>{ if(!cur||cur.busy) return false; cur.busy=true; const C=cur, pp=u3pos(plate); setOff(t,0,0); t.dataset.used='1'; delete t.dataset.live; await u3mv(t,pp.x+5,pp.b+19,260,{arc:3}); t.style.rotate='-125deg'; t.style.zIndex=8; t.classList.add('zoomme');
    let k=0; const tk=taste(t), gs=gate(); const sh=()=>{ if(k>=3) return; k++; u3sfx('tick'); t.classList.remove('u3shk'); void t.offsetWidth; t.classList.add('u3shk'); for(let i=0;i<5;i++) u3T.bit(sc,pp.x+2+(Math.random()-.5)*5,pp.b+17,pp.x+(Math.random()-.5)*7,pp.b+5,U3TASTE[tk][2],300+i*50,.8); if(k>=3) gs.done() };
    const onC=e=>{ e.stopPropagation(); sh() }; let lx=null, dir=0; const onM=e=>{ if(lx!=null){ const d=e.clientX-lx; if(Math.abs(d)>6){ const s=Math.sign(d); if(dir&&s!==dir) sh(); dir=s; lx=e.clientX } } else lx=e.clientX };
    t.addEventListener('click',onC); t.addEventListener('pointermove',onM); t.dataset.live='1'; C.shaking=t; const hs=u3hint(()=>t,{kind:'tap3'});
    try{ await gs.p }finally{ hs(); t.removeEventListener('click',onC); t.removeEventListener('pointermove',onM) } C.shaking=null; t.classList.remove('zoomme','u3shk'); t.style.rotate=''; t.style.zIndex=''; const h=home.get(t); await u3mv(t,h.x,h.b,260,{arc:3}); delete t.dataset.used; t.dataset.live='1';
    if(!C.got.includes(tk)) C.got.push(tk); food.classList.add('counted'); C.who.classList.add('zoomme'); C.who.dataset.live='1'; C.busy=false; return true };
  const eat=async()=>{ const C=cur; if(!C||C.busy||!C.got.length) return; C.busy=true; const who=C.who, wp=u3pos(who); delete who.dataset.live; who.classList.remove('zoomme'); food.classList.remove('counted'); await u3mv(food,wp.x+(wp.x<fp.x?5:-5),wp.b+(D.mouth||17),420,{arc:8}); u3sfx('munch'); food.classList.add('hide'); who.classList.add('u3chew'); await sleep(650); who.classList.remove('u3chew');
    for(const tk of C.got) if(D.re&&D.re[tk]) await u3anim(sc,D.re[tk].map(o=>o.map(v=>v==='$who'?C.R.who:v==='$Who'?(who.dataset.who||'C'):v)));
    const W0=wantOf(C.R), key=W0.join('+');
    if(same(C.got,W0)){ SFX.chime(); burst(center(who),{n:9}); if(C.wrong===0) u3rec(D.sk||'L2.W.FOOD.03',key,true); else if(C.wrong>=2) u3rec(D.sk||'L2.W.FOOD.03',key,false,true); C.done(); return }
    C.wrong++; if(C.wrong===1) u3rec(D.sk||'L2.W.FOOD.03',key,false); boing(); if(D.reset) await u3anim(sc,D.reset.map(o=>o.map(v=>v==='$who'?C.R.who:v))); await say('Try again!','Con thử lại nhé!',{gap:120});
    C.got=[]; food.style.left=fp.x+'%'; food.style.bottom=fp.b+'%'; food.classList.remove('hide'); food.classList.add('u3pop'); setTimeout(()=>food.classList.remove('u3pop'),500); SFX.pop(); if(C.wrong>=2) jars.filter(j=>W0.includes(taste(j))).forEach(j=>j.classList.add('hint')); C.busy=false; if(RUN.qfn) RUN.qfn().catch(()=>{}) };
  holdPlace(sc.box,jars,()=>[plate],{put,want:()=>plate}); jars.forEach(t=>t.dataset.live='1');
  const whoClick=e=>{ if(cur&&e.currentTarget===cur.who&&cur.who.dataset.live){ e.stopPropagation(); eat() } }; const whos=[...new Set(D.rounds.map(R=>sc.ids[R.who]))]; whos.forEach(w=>w.addEventListener('click',whoClick,true));
  const hh=u3hint(()=>cur&&!cur.busy?(cur.got.length>=wantOf(cur.R).length?cur.who:jars[0]):null,{kind:'tap'});
  for(const R of D.rounds){ chk(); if(R.pre) await u3anim(sc,R.pre); if(R.art){ food.innerHTML=u3art(R.art); food.dataset.art=R.art } food.style.left=fp.x+'%'; food.style.bottom=fp.b+'%'; food.classList.remove('hide','counted'); jars.forEach(j=>j.classList.remove('hint'));
    const g=gate(); cur={R,who:sc.ids[R.who],got:[],wrong:0,busy:false,done:g.done}; const A=u3T.ask(R), C=cur, W0=wantOf(R);
    u3T.auto(async()=>{ await A; let bad=u3wrongNow(); for(let k=0;k<60&&cur===C;k++){ await u3wait(u3kidMs()+100); if(!u3T.alive()||cur!==C) return; if(C.shaking){ C.shaking.click(); continue } if(C.busy) continue;
        const need=bad?[Object.keys(U3TASTE).find(x=>!W0.includes(x))]:W0, nx=need.find(x=>!C.got.includes(x)); if(nx){ jars.find(j=>taste(j)===nx).click(); await u3wait(150); plate.click(); continue } bad=false; C.who.click(); await u3wait(900*SPEED+200) } });
    await g.p; try{ await A }catch(e){ if(e===ABORT) throw e } RUN.u3.first=RUN.u3.first!==false&&C.wrong===0; cur=null; if(R.pr) await u3praise(R.pr,C.wrong===0); if(R.then) await u3anim(sc,R.then); await sleep(300) }
  hh(); whos.forEach(w=>w.removeEventListener('click',whoClick,true)); jars.forEach(t=>{ delete t.dataset.live; delete t.dataset.hold }); delete plate.dataset.zone },'kéo lọ lên đĩa, lắc, rồi mời bạn ăn');

/* ---------------------------------------------------------------- 4 · crack: đập trứng vào chảo
   {k:'crack',rings:[id…],eggs:[id…],guess:{eggs:id,pan:id,ask:[en,vi],yes:[…],no:[…]},back:id (rổ: quả thừa về đây),bell:id,fix:[ops],tickle:{id,n,then:[ops]},extra:id,
    L:{same:[[…]],more:[[…]],moreDone:[[…]],fewer:[[…]],same2:[[…]]}}
   Gõ hai cái vào một quả trứng: nứt, rồi rơi vào khuôn trống kế tiếp. Có guess: bé đoán trước bên nào nhiều hơn (chạm rổ trứng hay cái chảo),
   rồi đập để kiểm. Thừa: chạm quả thừa cho nó về rổ. Thiếu: gõ chuông, cù Polly lấy quả cuối, đập nốt cho bằng. */
u3toy('crack',async(sc,D)=>{ const rings=D.rings.map(i=>sc.ids[i]), RA=D.ringArt||['do/khuon','do/khuon-trung'], EA=D.eggArt||['do/trung','do/trung-nut']; let eggs=D.eggs.map(i=>sc.ids[i]), filled=0, g=gate(), busy=false, guess=null; const tapN=new Map();
  const live=()=>eggs.filter(e=>!e.dataset.used);
  const one=async(e,fn,kind)=>{ e.dataset.live='1'; e.classList.add('zoomme'); const gb=gate(), h=ev=>{ ev.stopPropagation(); gb.done() }; e.addEventListener('click',h); const hh=u3hint(()=>e,{kind:kind||'tap'}); if(AUTO) setTimeout(()=>{ if(e.dataset.live) e.click() },u3kidMs()+80); try{ await gb.p }finally{ hh(); e.removeEventListener('click',h); delete e.dataset.live; e.classList.remove('zoomme') } if(fn) await fn() };
  if(D.guess){ const G=D.guess, opts=[sc.ids[G.eggs],sc.ids[G.pan]], truth=eggs.length>rings.length?0:eggs.length<rings.length?1:-1; opts.forEach(o=>{ o.dataset.live='1'; o.classList.add('zoomme') }); RUN.qfn=()=>say(G.ask[0],G.ask[1],{replay:true}); const A=say(G.ask[0],G.ask[1],{q:true}); if(AUTO) A.then(()=>setTimeout(()=>{ const o=opts[u3wrongNow()?1-Math.max(0,truth):Math.max(0,truth)]; if(o.dataset.live) o.click() },u3kidMs()+80)).catch(()=>{});
    const hh=u3hint(()=>null,{think:true,area:()=>opts}); let i; try{ i=await u3tapOnce(opts) }finally{ hh() } u3stop(); try{ await A }catch(e){ if(e===ABORT) throw e } opts.forEach(o=>{ delete o.dataset.live; o.classList.remove('zoomme') }); guess={i,truth}; SFX.pop(); opts[i].classList.add('counted'); if(G.go) await u3T.line(G.go) }
  const endCheck=()=>{ if(filled>=rings.length||!live().length) g.done() };
  const onEgg=async e=>{ const t=e.currentTarget; e.stopPropagation(); if(t.dataset.used||busy||filled>=rings.length) return; const k=(tapN.get(t)||0)+1; tapN.set(t,k);
    if(k===1){ tone(900,.05,'square',.06); tone(600,.05,'square',.05,.06); t.innerHTML=u3art(EA[1]); u3T.nope(t); return }
    busy=true; t.dataset.used='1'; delete t.dataset.live; const r=rings[filled], rp=u3pos(r), tp=u3pos(t); tone(1200,.04,'square',.07); try{ noise(.08,.18,0,2500) }catch(_){ } u3T.spray(sc,tp.x,tp.b+4,'#FFF6E0',4,5);
    const y=u3T.mk(sc,'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#FFC233" stroke="#3A1B49" stroke-width="2"/></svg>',tp.x,tp.b+3,3.2,null,'u3yolk'); y.style.zIndex=8; t.classList.add('hide'); await u3mv(y,rp.x,rp.b+2,330,{arc:6,ease:'ease-in'}); y.remove();
    r.innerHTML=u3art(RA[1]); r.dataset.art=RA[1]; r.classList.add('u3pop'); setTimeout(()=>r.classList.remove('u3pop'),500); u3sfx('sizzle'); filled++; busy=false; endCheck() };
  const arm=()=>{ live().forEach(e=>{ e.dataset.live='1'; e.addEventListener('click',onEgg) }) }; arm();
  let hh=u3hint(()=>live()[0],{kind:'tap'});
  const auto=()=>u3T.auto(async()=>{ for(let k=0;k<60;k++){ await u3wait(u3kidMs()); if(!u3T.alive()) return; const e=live()[0]; if(!e||filled>=rings.length) return; if(!busy) e.click() } }); auto();
  try{ await g.p }finally{ hh() } await sleep(350);
  const left=live(), empty=rings.length-filled, rel=left.length>0?'more':empty>0?'fewer':'same'; eggs.forEach(e=>{ delete e.dataset.live; e.removeEventListener('click',onEgg) });
  if(guess){ const ok=guess.truth<0||guess.i===guess.truth; u3rec(D.sk||'L2.M.SORT.05',D.c||rel,ok); RUN.u3.first=ok; sc.ids[D.guess.eggs].classList.remove('counted'); sc.ids[D.guess.pan].classList.remove('counted'); await u3T.line(ok?D.guess.yes:D.guess.no) } else u3rec(D.sk||'L2.M.SORT.05',D.c||rel,true);
  if(rel==='more') left.forEach(e=>e.classList.add('counted')); if(rel==='fewer') rings.slice(filled).forEach(r=>r.classList.add('hint'));
  for(const l of (D.L&&D.L[rel])||[]) await u3T.line(l);
  if(rel==='more'&&D.back){ const bk=u3pos(sc.ids[D.back]); for(const e of left) await one(e,async()=>{ e.classList.remove('counted'); e.style.zIndex=7; await u3mv(e,bk.x,bk.b+5,380,{arc:8}); e.classList.add('hide'); SFX.pop() }); for(const l of (D.L&&D.L.moreDone)||[]) await u3T.line(l) }
  if(rel==='fewer'&&D.bell){ const bell=sc.ids[D.bell]; bell.classList.remove('hide'); await one(bell,async()=>{ u3sfx('bell'); if(D.fix) await u3anim(sc,D.fix) });
    if(D.tickle){ const p=sc.ids[D.tickle.id]; for(let k=0;k<(D.tickle.n||3);k++) await one(p,async()=>{ u3sfx('giggle'); p.classList.remove('u3wig'); void p.offsetWidth; p.classList.add('u3wig'); await sleep(350) }); if(D.tickle.then) await u3anim(sc,D.tickle.then) }
    const x=sc.ids[D.extra]; x.classList.remove('hide'); x.classList.add('u3pop'); eggs=[x]; rings.forEach(r=>r.classList.remove('hint')); g=gate(); arm(); hh=u3hint(()=>live()[0],{kind:'tap'}); auto(); try{ await g.p }finally{ hh() } x.removeEventListener('click',onEgg); await sleep(300); for(const l of (D.L&&D.L.same2)||[]) await u3T.line(l) }
  SFX.chime() },'gõ trứng vào chảo');

/* ---------------------------------------------------------------- 5 · squish: ấn thử đồ ăn
   {k:'squish',foods:[[id,'crunchy'|'soft'|'juicy']…],words:{crunchy:[…],soft:[…],juicy:[…]},cup:[x,b,w],
    rounds:[{want,need,ask,pr,no:{crunchy:[…],soft:[…],juicy:[…]},to:[x,b]}] | explore:1}
   Ấn (và giữ) lên một món: giòn thì gãy rắc, mềm thì lún xuống, mọng nước thì phun một tia nước vào ly. */
function u3cupSVG(k,n){ const h=n?Math.round(30*k/n):0; return `<svg viewBox="0 0 40 52"><path d="M6 6 H34 L30 48 H10Z" fill="#EAF6FF" stroke="#3A1B49" stroke-width="2.4" stroke-linejoin="round"/><clipPath id="u3cupc"><path d="M8.6 8 H31.4 L28.2 46 H11.8Z"/></clipPath><rect x="6" y="${46-h}" width="28" height="${h+2}" fill="#FF9F1C" clip-path="url(#u3cupc)"/><path d="M8.8 14 H31.2" stroke="#3A1B49" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M12 12 V38" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/></svg>` }
U3.PRE.squish=function(sc,D){ if(D.cup&&!sc.ids.ly){ u3T.mk(sc,u3cupSVG(0,3),D.cup[0],D.cup[1],D.cup[2]||9,'ly','u3cup') } };
u3toy('squish',async(sc,D)=>{ U3.PRE.squish(sc,D); const F=D.foods.map(([id,tex])=>({id,tex,e:sc.ids[id]})), cup=sc.ids.ly, fresh=u3burstGate(); let cur=null; const said={};
  const react=async f=>{ const p=u3pos(f.e), col={crunchy:'#F2B56B',soft:'#FFE9A8',juicy:'#FF9F1C'}[f.tex];
    if(f.tex==='crunchy'){ u3sfx('bigcrunch'); f.e.classList.remove('u3snap'); void f.e.offsetWidth; f.e.classList.add('u3snap'); u3T.spray(sc,p.x,p.b+5,col,8,8) }
    else if(f.tex==='soft'){ u3sfx('softbite'); f.e.classList.remove('u3squash'); void f.e.offsetWidth; f.e.classList.add('u3squash') }
    else { u3sfx('slurp'); f.e.classList.remove('u3squirt'); void f.e.offsetWidth; f.e.classList.add('u3squirt'); const c=cup?u3pos(cup):{x:p.x,b:p.b+26}; for(let i=0;i<6;i++) u3T.bit(sc,p.x,p.b+6,c.x+(Math.random()-.5)*2,c.b+(cup?10:0)+Math.random()*4,col,420+i*45,1) }
    await sleep(520) };
  const press=async f=>{ if(!cur||cur.busy||f.e.dataset.used) return; cur.busy=true; const C=cur; await react(f); const W1=D.words&&D.words[f.tex];
    if(C.R.explore){ if(!C.seen.has(f.id)){ C.seen.add(f.id); f.e.classList.add('counted'); if(W1) await u3T.line(W1[f.id]||W1) } if(C.seen.size>=F.length){ C.done(); return } C.busy=false; return }
    if(f.tex===C.R.want){ f.e.dataset.used='1'; delete f.e.dataset.live; C.n++; SFX.ding(); u3goal(sc,C.n,C.R.need);
      if(f.tex==='juicy'&&cup){ cup.innerHTML=u3cupSVG(C.n,C.R.need); cup.classList.add('u3pop'); setTimeout(()=>cup.classList.remove('u3pop'),400); f.e.classList.add('u3flat') } else if(C.R.to){ f.e.style.zIndex=6; await u3mv(f.e,C.R.to[0]+(C.n-1)*5,C.R.to[1],420,{arc:10}) } else f.e.classList.add('counted');
      if(!said[f.tex]&&W1){ said[f.tex]=1; await u3T.line(W1[f.id]||W1) } if(C.n>=C.R.need){ C.done(); return } C.busy=false; return }
    if(fresh()){ C.wrong++; if(C.wrong===1) u3rec(D.sk||'L2.W.FOOD.03',C.R.want,false); const L=C.R.no&&C.R.no[f.tex]; if(L) await u3T.line(L); if(C.wrong>=2){ const ok=F.find(x=>x.tex===C.R.want&&!x.e.dataset.used); if(ok) ok.e.classList.add('hint') } } C.busy=false };
  F.forEach(f=>{ const e=f.e; e.style.touchAction='none'; let tm=null, held=false; e.addEventListener('pointerdown',ev=>{ held=false; e.classList.add('u3press'); clearTimeout(tm); tm=setTimeout(()=>{ held=true; e.classList.remove('u3press'); press(f) },260) }); const up=()=>{ clearTimeout(tm); e.classList.remove('u3press') }; e.addEventListener('pointerup',up); e.addEventListener('pointercancel',up); e.addEventListener('pointerleave',up);
    e.addEventListener('click',ev=>{ ev.stopPropagation(); if(held){ held=false; return } press(f) }) });
  const hh=u3hint(()=>{ const f=F.find(x=>x.e.dataset.live&&(!cur||cur.R.explore?!cur||!cur.seen.has(x.id):true)); return f&&f.e },{kind:'hold',think:!!(cur&&!cur.R.explore),area:()=>F.filter(x=>x.e.dataset.live).map(x=>x.e)});
  for(const R of D.rounds||[{explore:1}]){ chk(); if(R.pre) await u3anim(sc,R.pre); F.forEach(f=>{ if(R.fresh!==0){ delete f.e.dataset.used; f.e.classList.remove('counted','hint','u3flat') } if(!f.e.dataset.used) f.e.dataset.live='1' });
    if(!R.explore){ u3goal(sc,0,R.need); if(R.want==='juicy'&&cup) cup.innerHTML=u3cupSVG(0,R.need) } const g=gate(); cur={R,n:0,wrong:0,busy:false,seen:new Set(),done:g.done}; const C=cur, A=u3T.ask(R);
    u3T.auto(async()=>{ await A; for(let k=0;k<60&&cur===C;k++){ await u3wait(u3kidMs()+60); if(!u3T.alive()||cur!==C) return; if(C.busy) continue; const ok=R.explore?F.find(f=>!C.seen.has(f.id)):F.find(f=>f.tex===R.want&&!f.e.dataset.used), bad=F.find(f=>f.tex!==R.want&&!f.e.dataset.used); const f=(!R.explore&&k===0&&u3wrongNow()&&bad)?bad:ok; if(f) f.e.click() } });
    await g.p; try{ await A }catch(e){ if(e===ABORT) throw e } if(!R.explore&&C.wrong===0) u3rec(D.sk||'L2.W.FOOD.03',R.want,true); RUN.u3.first=RUN.u3.first!==false&&C.wrong===0; cur=null; SFX.chime(); if(R.then) await u3anim(sc,R.then); if(R.pr) await u3praise(R.pr,C.wrong===0); await sleep(250); u3goal(sc,null) }
  hh(); F.forEach(f=>delete f.e.dataset.live) },'ấn thử đồ ăn');

/* ---------------------------------------------------------------- 6 · spin: mâm xoay
   {k:'spin',dishes:[[id,[en,vi]]…] (bốn món),seats:{lam:3,na:0,ben:1,pip:2} (0 sau · 1 phải · 2 trước · 3 trái),likes:{lam:id,…},
    re:{lam:{<id món thích>:[ops],<id món khác>:[ops],'*':[ops],yes:[ops],no:[ops]},…},
    rounds:[{explore:1,ask,pr} | {who:'lam',ask,pr} | {all:1,ask,pr}]}
   Vuốt sang trái hay phải (hoặc chạm một món): mâm quay đúng một nấc theo tay. Món dừng trước mặt bạn: bạn nói thích hay không.
   Câu đố (all): chỉ một vị trí của mâm làm cả bốn bạn cùng nói "I like". */
const U3TABLE=`<svg viewBox="0 0 200 70"><ellipse cx="100" cy="38" rx="97" ry="30" fill="#C98A4B" stroke="#3A1B49" stroke-width="2.4"/><ellipse cx="100" cy="33" rx="97" ry="30" fill="#E9B872" stroke="#3A1B49" stroke-width="2.4"/><ellipse cx="100" cy="31" rx="66" ry="20" fill="#FFF6E0" stroke="#3A1B49" stroke-width="2.2"/><ellipse cx="100" cy="31" rx="9" ry="3" fill="#C98A4B" stroke="#3A1B49" stroke-width="1.6"/></svg>`;
function u3spinLay(T,rot){ const N=T.E.length; T.E.forEach((e,i)=>{ const a=(i-rot)*2*Math.PI/N, c=Math.cos(a); e.style.left=(T.C[0]+T.RX*Math.sin(a))+'%'; e.style.bottom=(T.C[1]+T.RY*(1+c))+'%'; e.style.zIndex=String(8-Math.round(c*3)); e.style.scale=String(1-.1*(1+c)/2) }) }
U3.PRE.spin=function(sc,D){ if(sc.toySp) return; const C=D.at||[50,13], T=sc.toySp={C,RX:D.rx||17,RY:D.ry||5.2,E:D.dishes.map(([id])=>sc.ids[id]),rot:0}; const tb=u3T.mk(sc,U3TABLE,C[0],C[1]-7,(D.rx||17)*3.1,'mam','u3table'); tb.style.zIndex=1; T.zone=tb; u3spinLay(T,0) };
u3toy('spin',async(sc,D)=>{ U3.PRE.spin(sc,D); const T=sc.toySp, N=T.E.length, ID=D.dishes.map(d=>d[0]), SE=D.seats||{}, LK=D.likes||{}; let busy=false, cur=null;
  const atSeat=s=>ID[(((Math.round(T.rot)+s)%N)+N)%N], rotFor=(id,s)=>ID.indexOf(id)-s, run=(w,k)=>{ const r=D.re&&D.re[w]; return r&&r[k]?u3anim(sc,r[k]):Promise.resolve() };
  const turn=async dir=>{ if(busy||!cur) return; busy=true; const r0=T.rot, r1=r0+dir, t0=performance.now(), ms=u3ms(480); u3sfx('creak'); await new Promise(res=>{ const st=()=>{ const k=Math.min(1,(performance.now()-t0)/ms), q=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; u3spinLay(T,r0+(r1-r0)*q); if(k<1&&u3T.alive()) requestAnimationFrame(st); else res() }; requestAnimationFrame(st) }); T.rot=r1; u3spinLay(T,r1); tone(520,.06,'triangle',.08); try{ await stop() }finally{ busy=false } };
  const stop=async()=>{ const C=cur; if(!C) return; C.turns++;
    if(C.R.explore){ const id=atSeat(2), e=sc.ids[id]; e.classList.remove('u3hop'); void e.offsetWidth; e.classList.add('u3hop'); if(!C.seen.has(id)){ C.seen.add(id); e.classList.add('counted'); await u3T.line(D.dishes[ID.indexOf(id)][1]) } if(C.seen.size>=N) C.done(); return }
    if(C.R.who){ const w=C.R.who, id=atSeat(SE[w]), r=D.re[w]||{}; if(id===LK[w]){ await run(w,'yes'); await run(w,id); SFX.chime(); burst(center(sc.ids[w]),{n:9}); C.done() } else { await run(w,'no'); await (r[id]?run(w,id):run(w,'*')) } return }
    const ws=Object.keys(SE), sad=ws.filter(w=>atSeat(SE[w])!==LK[w]); await Promise.all(ws.map(w=>run(w,sad.includes(w)?'no':'yes')));
    if(!sad.length){ SFX.chime(); for(const w of ws){ await run(w,LK[w]); burst(center(sc.ids[w]),{n:6}) } C.done(); return }
    const w=sad[C.k++%sad.length], id=atSeat(SE[w]), r=D.re[w]||{}; await (r[id]?run(w,id):run(w,'*')) };
  let x0=null, sw=false; const z=T.zone; z.style.touchAction='none'; z.dataset.live='1';
  const dn=e=>{ x0=e.clientX; sw=false; try{ z.setPointerCapture(e.pointerId) }catch(_){} }, up=e=>{ if(x0==null) return; const d=e.clientX-x0; x0=null; if(Math.abs(d)>sc.box.getBoundingClientRect().width*.04){ sw=true; turn(d>0?-1:1) } }, ck=e=>{ e.stopPropagation(); if(sw){ sw=false; return } const q=u3T.bp(sc,e); turn(q.x>T.C[0]?-1:1) };
  z.addEventListener('pointerdown',dn); z.addEventListener('pointerup',up); z.addEventListener('click',ck);
  const hh=u3hint(()=>z,{kind:'tap'});
  for(const R of D.rounds){ chk(); if(R.pre) await u3anim(sc,R.pre); T.E.forEach(e=>e.classList.remove('counted'));
    if(R.who){ T.rot=rotFor(LK[R.who],SE[R.who])+2; u3spinLay(T,T.rot) } else if(R.all){ T.rot=rotFor(LK[Object.keys(SE)[0]],SE[Object.keys(SE)[0]])+2; u3spinLay(T,T.rot) }
    const g=gate(); cur={R,seen:new Set(),turns:-1,k:0,done:g.done}; const C=cur, A=u3T.ask(R); A.then(()=>{ if(cur===C&&!busy){ busy=true; stop().then(()=>{ busy=false },()=>{ busy=false }) } }).catch(()=>{});
    u3T.auto(async()=>{ await A; for(let k=0;k<40&&cur===C;k++){ await u3wait(u3kidMs()+80); if(!u3T.alive()||cur!==C) return; if(!busy) turn(1) } });
    await g.p; try{ await A }catch(e){ if(e===ABORT) throw e } cur=null; if(!R.explore){ const ok=C.turns<=(R.all?3:N); u3rec(D.sk||'L2.W.FOOD.04',R.all?'all':'like',ok); RUN.u3.first=RUN.u3.first!==false&&ok } if(R.pr) await u3praise(R.pr,true); if(R.then) await u3anim(sc,R.then); await sleep(250) }
  hh(); z.removeEventListener('pointerdown',dn); z.removeEventListener('pointerup',up); z.removeEventListener('click',ck); delete z.dataset.live },'quay mâm xoay');

/* ---------------------------------------------------------------- 7 · scan: quầy tính tiền; keys: bàn phím mười phím
   {k:'scan',mode:'belt',rounds:[{n,packs:[a,b,c],art,ask,pr}]}: băng chuyền tự chạy, từng khay dừng hai giây dưới đèn đỏ; màn hình hiện một
     con số: bé chạm khay có đúng ngần ấy món lúc nó nằm dưới đèn: "bíp".
   {k:'scan',mode:'key',rounds:[{n,art,sneak:[ops],ask,ask2,pr}]}: máy quét một khay; có sneak thì Pip lén thêm một món, máy kêu "È": bé bấm số mới.
   {k:'keys',n,ask,pr}: bàn phím mười phím ở bất cứ đâu (cân điện tử, máy in nhãn, cân bếp): bấm đúng số. */
const U3TILL=`<svg viewBox="0 0 70 80"><rect x="4" y="34" width="62" height="42" rx="6" fill="#6B6380" stroke="#3A1B49" stroke-width="2.4"/><rect x="10" y="4" width="50" height="34" rx="6" fill="#3A1B49"/><rect x="14" y="8" width="42" height="26" rx="4" fill="#CFF5D6"/><rect x="10" y="46" width="50" height="22" rx="4" fill="#2A2233" stroke="#3A1B49" stroke-width="2"/><path d="M14 57 H56" stroke="#8A84A0" stroke-width="3" stroke-linecap="round"/></svg>`;
const U3LAMP=`<svg viewBox="0 0 40 70"><rect x="16" y="0" width="8" height="12" fill="#6B6380" stroke="#3A1B49" stroke-width="2"/><path d="M8 12 H32 L36 22 H4Z" fill="#E8484F" stroke="#3A1B49" stroke-width="2.2" stroke-linejoin="round"/><path class="beam" d="M6 22 H34 L40 70 H0Z" fill="#FF3B4E" opacity=".22"/></svg>`;
function u3keypad(sc,cls){ const pad=el(`<div class="u3keys ${cls||''}"></div>`); for(let n=1;n<=10;n++) pad.append(el(`<button class="u3key" data-n="${n}">${n}</button>`)); sc.box.append(pad); return pad }
const u3beep=ok=>{ if(ok){ tone(1320,.12,'square',.07); tone(1760,.16,'square',.05,.1) } else tone(160,.3,'sawtooth',.09) };
/** one numeral asked on a keypad: resolves when the right key is pressed; returns the number of counted wrong presses */
async function u3askKeys(sc,pad,n,A,{sk,c,onRight}={}){ const ks=[...pad.children], g=gate(), fresh=u3burstGate(); let wrong=0, done=false;
  ks.forEach(b=>{ b.dataset.live='1'; b.classList.remove('hint','right'); b.onclick=async e=>{ e.stopPropagation(); if(done) return; const k=+b.dataset.n; if(k===n){ done=true; b.classList.add('right'); u3beep(true); burst(center(b),{n:8}); if(wrong===0) u3rec(sk,c,true); else if(wrong>=2) u3rec(sk,c,false,true); if(onRight) onRight(); g.done(); return }
      u3T.nope(b); u3beep(false); if(!fresh()) return; wrong++; if(wrong===1) u3rec(sk,c,false); const L=u3T.num(k); await say(L[0],L[1],{gap:120}); if(wrong>=2) ks[n-1].classList.add('hint'); else if(RUN.qfn) RUN.qfn().catch(()=>{}) } });
  const hh=u3hint(()=>null,{think:true,area:()=>ks});
  u3T.auto(async()=>{ try{ await A }catch(e){} for(let k=0;k<30&&!done;k++){ await u3wait(u3kidMs()+80); if(!u3T.alive()||done) return; (k===0&&u3wrongNow()?ks[n%10]:ks[n-1]).click(); await u3wait(500*SPEED+150) } });
  try{ await g.p }finally{ hh(); ks.forEach(b=>{ delete b.dataset.live; b.onclick=null }) } try{ await A }catch(e){ if(e===ABORT) throw e } return wrong }
u3toy('keys',async(sc,D)=>{ const pad=u3keypad(sc,D.cls||''); pad.classList.add('u3pop'); const A=u3T.ask(D.ask?D:{ask:D.cmd2}); const w=await u3askKeys(sc,pad,D.n,A,{sk:D.sk||'L2.M.NUM.07',c:D.c||('numeral:'+D.n)}); RUN.u3.first=w===0; if(D.show){ const s=sc.ids[D.show]; if(s){ s.classList.remove('hide'); s.classList.add('u3pop') } } await sleep(300); pad.remove() },'bấm phím số');
U3.PRE.scan=function(sc,D){ if(sc.toySc) return; const T=sc.toySc={}; T.till=u3T.mk(sc,U3TILL,87,6,20,'may','u3till'); T.scr=el('<b class="u3scr"></b>'); T.till.append(T.scr); T.belt=u3T.mk(sc,'<svg viewBox="0 0 150 12"><rect x="1" y="1" width="148" height="10" rx="5" fill="#4A4458" stroke="#3A1B49" stroke-width="2"/><path d="M8 6 H142" stroke="#8A84A0" stroke-width="2" stroke-dasharray="6 6"/></svg>',37,4,74,'bang','u3belt'); T.belt.style.zIndex=1;
  if(D.mode!=='key'){ T.lamp=u3T.mk(sc,U3LAMP,50,6,13,'den','u3lamp'); T.lamp.style.zIndex=3;
    T.go=u3T.mk(sc,'<svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="22" fill="#FFD21F" stroke="#3A1B49" stroke-width="3"/><path d="M14 25 H34 M26 16 L35 25 L26 34" fill="none" stroke="#3A1B49" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',12,34,12,'nut-chay','u3btnr'); T.go.style.zIndex=9;
    T.beep=u3T.mk(sc,'<svg viewBox="0 0 50 50"><circle cx="25" cy="27" r="22" fill="#B02A3A" stroke="#3A1B49" stroke-width="3"/><circle cx="25" cy="23" r="22" fill="#F2475A" stroke="#3A1B49" stroke-width="3"/><path d="M15 23 h6 l5 -5 v10 l-5 -5 M30 18 q4 5 0 10 M34 14 q8 9 0 18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',72,34,12,'nut-bip','u3btnr'); T.beep.style.zIndex=9 } };
u3toy('scan',async(sc,D)=>{ U3.PRE.scan(sc,D); const T=sc.toySc, key=D.mode==='key', fresh=u3burstGate(), LX=50;
  let pad=null; if(key) pad=u3keypad(sc,'low');
  for(const R of D.rounds){ chk(); if(R.pre) await u3anim(sc,R.pre); T.scr.classList.remove('ok'); T.till.classList.add('u3pop'); setTimeout(()=>T.till.classList.remove('u3pop'),400); let wrong=0, packs=[];
    if(!key){ T.scr.textContent=R.n; const g=gate(), GAP=34, N=R.packs.length; let done=false, idx=-1, moving=false;
      packs=R.packs.map((n,i)=>{ const p=u3T.mk(sc,u3art(`nhom:${n}:${R.art}`),LX-(i+1)*GAP,7,19,'khay'+i,'u3pack'); p._n=n; p.style.zIndex=4; return p });
      const X=k=>k===0?LX:k===N-1?LX-GAP:LX+k*GAP;   // k: how many steps past the lamp this tray is (the last one waits on the left for its turn)
      const step=async()=>{ if(done||moving) return; moving=true; T.lamp.classList.remove('on'); u3sfx('creak'); idx++;
        await Promise.all(packs.map((p,i)=>{ const k=(((idx-i)%N)+N)%N; if(idx<N&&i>idx) return u3mv(p,LX-(i-idx)*GAP,7,420); if(k===N-1){ p.style.left=(LX-2*GAP)+'%' } return u3mv(p,X(k),7,420) }));
        T.lamp.classList.add('on'); tone(660,.05,'sine',.04); moving=false };
      const under=()=>idx<0?null:packs[idx%N];
      const beep=async()=>{ if(done||moving) return; const p=under(); if(!p){ u3T.nope(T.beep); return }
        if(p._n===R.n){ done=true; u3beep(true); T.scr.classList.add('ok'); p.classList.add('right'); burst(center(p),{n:9}); if(wrong===0) u3rec(D.sk||'L2.M.NUM.08','match:'+R.n,true); else if(wrong>=2) u3rec(D.sk||'L2.M.NUM.08','match:'+R.n,false,true); g.done(); return }
        u3T.nope(p); u3beep(false); if(!fresh()) return; wrong++; if(wrong===1) u3rec(D.sk||'L2.M.NUM.08','match:'+R.n,false); const L=u3T.num(p._n); say(L[0],L[1],{gap:0,q:false,react:true}).catch(()=>{}); if(wrong>=2) packs.find(q=>q._n===R.n).classList.add('hint') };
      const os=e=>{ e.stopPropagation(); step() }, ob=e=>{ e.stopPropagation(); beep() }; T.go.addEventListener('click',os); T.beep.addEventListener('click',ob); T.go.dataset.live='1'; T.beep.dataset.live='1';
      const A=u3T.ask(R), hh=u3hint(()=>under()&&under()._n===R.n?T.beep:T.go,{kind:'tap'});
      u3T.auto(async()=>{ await A; let bad=u3wrongNow(); for(let k=0;k<80&&!done;k++){ await u3wait(u3kidMs()+60); if(!u3T.alive()||done) return; if(moving) continue; const p=under(); if(p&&p._n===R.n) T.beep.click(); else if(p&&bad){ bad=false; T.beep.click(); await u3wait(900*SPEED+200) } else T.go.click() } });
      try{ await g.p }finally{ hh(); done=true; T.go.removeEventListener('click',os); T.beep.removeEventListener('click',ob); delete T.go.dataset.live; delete T.beep.dataset.live } try{ await A }catch(e){ if(e===ABORT) throw e } T.lamp.classList.remove('on') }
    else { const p=u3T.mk(sc,u3art(`nhom:${R.n}:${R.art}`),30,7,19,'khay0','u3pack'); packs=[p]; T.scr.textContent=''; await u3mv(p,62,7,520,{arc:0,ease:'linear'}); let n=R.n;
      if(R.sneak){ u3beep(true); T.scr.textContent=R.n; await sleep(500); await u3anim(sc,R.sneak); n=R.n+1; p.innerHTML=u3art(`nhom:${n}:${R.art}`); p.classList.add('u3pop'); u3beep(false); T.scr.textContent='?'; T.till.classList.add('u3shake'); setTimeout(()=>T.till.classList.remove('u3shake'),700) } else { tone(880,.08,'square',.05); T.scr.textContent='?' }
      const Q=R.sneak&&R.ask2?{ask:R.ask2}:R, A=u3T.ask(Q); wrong=await u3askKeys(sc,pad,n,A,{sk:D.sk||'L2.M.NUM.08',c:'match:'+n,onRight:()=>{ T.scr.textContent=n; T.scr.classList.add('ok') }}) }
    RUN.u3.first=RUN.u3.first!==false&&wrong===0; if(R.pr) await u3praise(R.pr,wrong===0); if(R.then) await u3anim(sc,R.then); await sleep(350); packs.forEach(p=>p.remove()) }
  if(pad) pad.remove() },'chạm khay dưới đèn hoặc bấm phím số');

/* ---------------------------------------------------------------- 8 · serve: bé đứng quầy bánh, có cái chuông
   {k:'serve',shelf:[id…],plate:id,bell:id,mum:[who,en,vi],said:[who?,en,vi],rounds:[{who:id,want:id,ask:[en,vi],askWho:'Lam',rude:1,fix:[en,vi],thanks:[who,en,vi],pre:[ops],post:[ops]}]}
   Bạn hỏi đủ câu "Can I have ___, please?": bé kéo đúng món vào đĩa. Bạn hỏi cộc lốc: bé gõ chuông, mẹ Na hỏi "What do we say?", bạn hỏi lại cho
   đủ câu. Đưa món cho bạn hỏi cộc thì cái đĩa rụt lại; gõ chuông với bạn đã hỏi đủ câu thì bạn nói "I said please!". */
u3toy('serve',async(sc,D)=>{ const items=D.shelf.map(i=>sc.ids[i]), plate=sc.ids[D.plate], bell=sc.ids[D.bell], home=new Map(items.map(t=>[t,u3pos(t)])), fresh=u3burstGate(); let cur=null;
  const miss=C=>{ if(!fresh()) return false; C.wrong++; if(C.wrong===1) u3rec(D.sk||'L2.W.FOOD.05',C.R.rude?'noplease':C.R.want,false); return true };
  const onBell=async e=>{ e.stopPropagation(); const C=cur; if(!C||C.busy) return; u3sfx('bell'); bell.classList.remove('u3shake'); void bell.offsetWidth; bell.classList.add('u3shake');
    if(C.R.rude&&!C.fixed){ C.busy=true; bell.classList.remove('hint'); if(C.wrong===0) u3rec(D.sk||'L2.W.FOOD.05','noplease',true); if(D.mum) await u3T.line(D.mum); RUN.qfn=()=>say(C.R.fix[0],C.R.fix[1],{replay:true,who:C.R.askWho||'C'}); await say(C.R.fix[0],C.R.fix[1],{who:C.R.askWho||'C',q:true}); C.fixed=true; C.busy=false; return }
    if(miss(C)&&D.said){ C.busy=true; await say(D.said[0],D.said[1],{who:C.R.askWho||'C',gap:100}); C.busy=false } };
  const put=async(t,z)=>{ const C=cur; if(!C||C.busy) return false; if(C.R.rude&&!C.fixed){ u3T.nope(plate); boing(); if(miss(C)&&C.wrong>=2) bell.classList.add('hint'); if(RUN.qfn) RUN.qfn().catch(()=>{}); return false }
    if(t.dataset.id!==C.R.want){ boing(); if(miss(C)){ await say('Listen!','Con nghe nhé!',{gap:120}); if(RUN.qfn) RUN.qfn().catch(()=>{}); if(C.wrong>=2) sc.ids[C.R.want].classList.add('hint') } return false }
    C.busy=true; const pp=u3pos(plate); setOff(t,0,0); t.classList.remove('hint'); await u3mv(t,pp.x,pp.b+3,300,{arc:5}); SFX.chime(); burst(center(plate),{n:8}); if(C.wrong===0&&!C.R.rude) u3rec(D.sk||'L2.W.FOOD.05',C.R.want,true);
    if(C.R.post) await u3anim(sc,C.R.post); if(C.R.thanks) await u3T.line(C.R.thanks); t.classList.add('hide'); const h=home.get(t); t.style.left=h.x+'%'; t.style.bottom=h.b+'%'; await sleep(200); t.classList.remove('hide'); t.classList.add('u3pop'); setTimeout(()=>t.classList.remove('u3pop'),500); C.done(); return true };
  holdPlace(sc.box,items,()=>[plate],{put,want:()=>plate}); items.forEach(t=>t.dataset.live='1'); bell.dataset.live='1'; bell.addEventListener('click',onBell);
  const hh=u3hint(()=>cur&&!cur.busy?(cur.R.rude&&!cur.fixed?bell:null):null,{kind:'tap',think:true,area:()=>cur&&cur.R.rude&&!cur.fixed?[bell]:items});
  for(const R of D.rounds){ chk(); if(R.pre) await u3anim(sc,R.pre); u3sfx('tap'); const g=gate(); cur={R,wrong:0,busy:false,fixed:false,done:g.done}; const C=cur, A=u3T.ask(R);
    u3T.auto(async()=>{ await A; for(let k=0;k<40&&cur===C;k++){ await u3wait(u3kidMs()+100); if(!u3T.alive()||cur!==C) return; if(C.busy) continue; const ok=sc.ids[R.want], bad=items.find(t=>t!==ok);
        if(R.rude&&!C.fixed){ if(k===0&&u3wrongNow()){ ok.click(); await u3wait(150); plate.click(); await u3wait(900*SPEED+200); continue } bell.click(); await u3wait(300*SPEED+100); continue }
        (k===0&&!R.rude&&u3wrongNow()?bad:ok).click(); await u3wait(150); plate.click(); await u3wait(500*SPEED+150) } });
    await g.p; try{ await A }catch(e){ if(e===ABORT) throw e } RUN.u3.first=RUN.u3.first!==false&&C.wrong===0; cur=null; bell.classList.remove('hint'); if(R.pr) await u3praise(R.pr,C.wrong===0); if(R.then) await u3anim(sc,R.then); await sleep(250) }
  hh(); bell.removeEventListener('click',onBell); delete bell.dataset.live; items.forEach(t=>{ delete t.dataset.live; delete t.dataset.hold }); delete plate.dataset.zone },'nghe bạn hỏi: gõ chuông hoặc đưa món');

/* ---------------------------------------------------------------- 9 · seat: dắt khách dọc hàng đệm số
   {k:'seat',seats:[id × 10],rounds:[{who:id,rel:'after'|'before',n,ask,pr}]}
   Vé của khách vẽ một con số và một ô trống kế bên. Kéo bạn đi dọc hàng đệm: đệm nào bạn bước qua cũng nhún và kêu một nốt cao dần theo số.
   Thả đúng đệm: máy đếm "six, seven!", thẻ số hiện trên đệm, bạn ngồi xuống. Sai: "boing", rồi "After six comes seven." */
const u3seatLine=R=>R.rel==='after'?[`After ${W[R.n]} comes ${W[R.n+1]}.`,`Liền sau số ${VI_N[R.n]} là số ${VI_N[R.n+1]}.`]:[`Before ${W[R.n]} comes ${W[R.n-1]}.`,`Liền trước số ${VI_N[R.n]} là số ${VI_N[R.n-1]}.`];
const u3seatOk=R=>{ const a=R.rel==='after'?R.n:R.n-1; return [`${cap(W[a])}, ${W[a+1]}!`,`${cap(VI_N[a])}, ${VI_N[a+1]}!`] };
const u3ticket=R=>{ const c=(k,on)=>`<span class="${on?'on':''}">${k}</span>`; return c('',R.rel==='before')+c(R.n,0)+c('',R.rel==='after') };   // a strip of three little cushions: the middle one has the number, the one to sit on blinks
u3toy('seat',async(sc,D)=>{ const seats=D.seats.map(i=>sc.ids[i]), fresh=u3burstGate(); seats.forEach(s=>{ if(s.dataset.taken==null) s.dataset.taken='' });
  let over=-1, readNums=!!D.read; const hover=e=>{ if(!HELD||!HELD.item||!HELD.item.classList.contains('skid')&&!HELD.item.dataset.guest) return; const q=u3T.bp(sc,e); let k=-1, bd=6; seats.forEach((s,i)=>{ const d=Math.abs(u3pos(s).x-q.x); if(d<bd&&q.b<u3pos(s).b+26){ bd=d; k=i } }); if(k!==over){ over=k; if(k>=0){ if(readNums&&seats[k].dataset.art&&seats[k].dataset.art!=='dem:') say(cap(W[k+1])+'.',cap(VI_N[k+1])+'.',{gap:0,q:false,queue:true,react:true}).catch(()=>{}); else tone(262*Math.pow(2,k/12*1.7),.09,'triangle',.09); const s=seats[k]; s.classList.remove('u3dip'); void s.offsetWidth; s.classList.add('u3dip') } } };
  sc.box.addEventListener('pointermove',hover);
  for(const R of D.rounds){ chk(); if(R.pre) await u3anim(sc,R.pre); const who=sc.ids[R.who], target=R.rel==='after'?R.n+1:R.n-1, home=u3pos(who), g=gate(); let wrong=0, busy=false; who.dataset.guest='1'; seats[R.n-1].classList.add('counted');
    const tk=el(`<div class="u3ticket" style="left:${home.x}%;bottom:${home.b+(R.up||34)}%">${u3ticket(R)}</div>`); sc.box.append(tk); who.classList.add('zoomme');
    const free=()=>seats.filter(s=>!s.dataset.taken);
    const put=async(t,z)=>{ if(busy) return false; const idx=seats.indexOf(z)+1; if(idx!==target){ boing(); u3T.nope(z); if(fresh()){ wrong++; if(wrong===1) u3rec(D.sk||'L2.M.NUM.09',R.rel+':'+R.n,false); const L=u3seatLine(R); await say(L[0],L[1],{gap:120}); if(wrong>=2) seats[target-1].classList.add('hint') } return false }
      busy=true; const zp=u3pos(z); setOff(t,0,0); who.classList.remove('zoomme'); await u3mv(t,zp.x,zp.b+2.5,340,{arc:6}); t.style.zIndex=4; z.dataset.taken='1'; z.classList.remove('hint'); if(!D.keepBlank){ z.innerHTML=u3art('dem:'+target); z.dataset.art='dem:'+target } SFX.chime(); burst(center(z),{n:9}); tk.remove();
      if(wrong===0) u3rec(D.sk||'L2.M.NUM.09',R.rel+':'+R.n,true); else if(wrong>=2) u3rec(D.sk||'L2.M.NUM.09',R.rel+':'+R.n,false,true); const L=u3seatOk(R); await say(L[0],L[1],{gap:100}); g.done(); return true };
    holdPlace(sc.box,[who],free,{put,want:()=>seats[target-1]}); who.dataset.live='1'; free().forEach(s=>s.dataset.zone='1');
    const hh=u3hint(()=>who,{kind:'place',think:true,area:free,zones:null,to:()=>null}), A=u3T.ask(R);
    u3T.auto(async()=>{ await A; for(let k=0;k<30&&!busy;k++){ await u3wait(u3kidMs()+100); if(!u3T.alive()||busy) return; const ok=seats[target-1], bad=free().find(s=>s!==ok); who.click(); await u3wait(150); (k===0&&u3wrongNow()&&bad?bad:ok).click(); await u3wait(900*SPEED+200) } });
    try{ await g.p }finally{ hh(); delete who.dataset.live; delete who.dataset.hold; delete who.dataset.guest; seats.forEach(s=>delete s.dataset.zone); tk.remove(); seats[R.n-1].classList.remove('counted') } try{ await A }catch(e){ if(e===ABORT) throw e } RUN.u3.first=RUN.u3.first!==false&&wrong===0;
    readNums=false; if(R.pr) await u3praise(R.pr,wrong===0); if(R.then) await u3anim(sc,R.then); await sleep(250) }
  sc.box.removeEventListener('pointermove',hover) },'kéo bạn đi dọc hàng đệm');

/* ---------------------------------------------------------------- 10 · clap: vỗ tay theo vè
   {k:'clap',who:'pip',lines:[[en,vi]…],per:4,lights:[id…] (mỗi nhịp vỗ thắp lại một cái đèn)}
   Chồi đọc một câu vè, rồi hai bàn tay to lần lượt sáng lên: bé vỗ (chạm) bàn tay đang sáng, Pip vỗ theo. Không tính giờ: tay sáng chờ bé. */
const U3HAND=`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#FFF6E0" stroke="#3A1B49" stroke-width="3"/><path d="M19 34 V20 a3 3 0 0 1 6 0 V14 a3 3 0 0 1 6 0 V16 a3 3 0 0 1 6 0 V22 a3 3 0 0 1 6 0 V36 a12 12 0 0 1 -12 12 h-2 a11 11 0 0 1 -9 -5 l-6 -9 a3 3 0 0 1 5 -3z" fill="#FFD9A8" stroke="#3A1B49" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
U3.PRE.clap=function(sc,D){ if(sc.toyCl) return; const T=sc.toyCl={}; T.L=u3T.mk(sc,U3HAND,13,5,17,'tayL','u3clap'); T.R=u3T.mk(sc,U3HAND,87,5,17,'tayR','u3clap'); T.R.style.scale='-1 1' };
u3toy('clap',async(sc,D)=>{ U3.PRE.clap(sc,D); const T=sc.toyCl, H=[T.L,T.R], who=sc.ids[D.who||'pip'], per=D.per||4, LT=(D.lights||[]).map(i=>sc.ids[i]).filter(Boolean); let want=null, res=null, n=0; const total=D.lines.length*per; u3goal(sc,0,D.lines.length);
  H.forEach(h=>{ h.dataset.live='1'; h.addEventListener('click',e=>{ e.stopPropagation(); if(h!==want){ u3T.nope(h); return } want=null; h.classList.remove('lit'); u3sfx('drum'); tone(880,.06,'triangle',.08); h.classList.remove('u3pop'); void h.offsetWidth; h.classList.add('u3pop'); if(who){ who.classList.remove('u3clapping'); void who.offsetWidth; who.classList.add('u3clapping') }
      const lt=LT[Math.floor(n*LT.length/total)]; if(lt&&lt.classList.contains('hide')){ lt.classList.remove('hide'); lt.classList.add('u3pop') } n++; if(n===total) LT.forEach(x=>x.classList.remove('hide')); if(res){ const r=res; res=null; r() } }) });
  const hh=u3hint(()=>want,{kind:'tap'});
  u3T.auto(async()=>{ for(let k=0;k<total*30&&n<total;k++){ await u3wait(Math.max(3,u3kidMs()*.5)); if(!u3T.alive()) return; if(want) want.click() } });
  for(const [i,L] of D.lines.entries()){ chk(); await say(L[0],L[1],{q:false,gap:100}); for(let k=0;k<per;k++){ chk(); const g=gate(); want=H[k%2]; want.classList.add('lit'); res=g.done; await g.p; await sleep(140) } u3goal(sc,i+1,D.lines.length) }
  hh(); H.forEach(h=>{ delete h.dataset.live; h.classList.remove('lit') }); SFX.chime(); u3rec(D.sk,D.c||'clap',true); await sleep(300); u3goal(sc,null); H.forEach(h=>h.remove()); sc.toyCl=null },'vỗ tay theo bàn tay sáng');

/* ---------------------------------------------------------------- cảnh sống: đồ chạm cho vui (luật 5)
   Một đồ vật của trang có {fun:'meo'} thì chạm vào là nó kêu và cử động; không tính đúng sai, không lời. */
U3.FUN={ meo:['meow','u3wig'], ting:['bell','u3shake'], ket:['creak','u3swing'], chim:['tweet','u3hop'], ga:['cluck','u3hop'], den:['tick','u3swing'], da:['clack','u3shake'], quay:['whoosh','u3spin'],
  ruoi:['buzz','u3hop'], khoi:['puff','u3pop'], bip:['honk','u3shake'], nuoc:['splash','u3pop'], la:['whoosh','u3wig'], vay:['magic','u3wig'], cua:['ding','u3pop'], loa:['dingdong','u3shake'], giot:['drip','u3pop'], am:['whistle','u3shake'], xo:['thump','u3flip'], bay:['whoosh','u3flyup'] };
Object.assign(SFX,{ meow(){ tone(700,.18,'sawtooth',.05,0,1100); tone(1000,.3,'sawtooth',.05,.16,520) }, cluck(){ [0,.12,.24].forEach(t=>tone(620,.06,'square',.05,t,420)); tone(900,.14,'square',.05,.38,500) }, clack(){ noise(.05,.2,0,1800); noise(.05,.16,.09,1500) },
  buzz(){ tone(190,.4,'sawtooth',.04,0,230) }, puff(){ noise(.3,.08,0,500) }, honk(){ tone(392,.16,'square',.07); tone(392,.22,'square',.07,.2) }, dingdong(){ tone(880,.35,'sine',.09); tone(660,.5,'sine',.09,.32) }, whistle(){ tone(1800,.7,'sine',.05,0,2400) },
  sizzle(){ noise(.6,.07,0,5200) }, bigcrunch:SFX.bigcrunch||function(){ noise(.12,.3,0,2400); noise(.1,.22,.1,1800) }, softbite:SFX.softbite||function(){ tone(240,.18,'sine',.1,0,150) } });
document.addEventListener('click',e=>{ const t=e.target.closest&&e.target.closest('[data-fun]'); if(!t||!RUN||RUN.aborted||t.dataset.live) return; const F=U3.FUN[t.dataset.fun]; if(!F) return; u3sfx(F[0]); t.classList.remove(F[1]); void t.offsetWidth; t.classList.add(F[1]); setTimeout(()=>t.classList.remove(F[1]),1300); u3log({ev:'fun',k:t.dataset.fun}) },true);
/* the words of Unit 3's own listening cards (a tap on the card says its word) */
Object.assign(U3.WORD,{'do/tao':['Apple.','“Apple”.'],'do/am-tra':['Tea.','“Tea”.'],'do/ban-go':['Table.','“Table”.'],'do/banh-kem':['Cake.','“Cake”.'],'do/kien':['Ant.','“Ant”.'],'do/xa-bong':['Soap.','“Soap”.']});
