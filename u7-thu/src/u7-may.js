/* =========================================================
   UNIT 2 (bản thử u7-thu) · khung "sách truyện" đặt trên engine Unit 1 (phiếu việc #6, 24/12)
   Không viết engine mới: bàn tay gợi ý (hintHand), kéo–thả tự hút (holdPlace), micro (micTurn), nhân vật (poseSVG), tạm dừng,
   màn hình ngang… đều là của Unit 1. Phần thêm ở đây: trang sách (Đọc / Xem / Làm), lật trang, chữ sáng theo giọng, giọng máy
   (Web Speech) cho cả tiếng Anh và tiếng Việt, và bộ đọc dữ liệu trang (u7-thu/src/man-*.js).
   ========================================================= */
const U7={L:[],ART:window.U7ART||{},q:new URLSearchParams(location.search),TRIAL:true};
const u7S=()=>{ if(!S.u7) S.u7={done:{},att:[],names:0}; return S.u7 };
const u7RM=()=>{ try{ return matchMedia('(prefers-reduced-motion: reduce)').matches }catch(e){ return false } };
const u7log=o=>{ if(o.t==null) o.t=Math.round(performance.now()); else o.ts=Math.round(performance.now()); o.li=RUN&&RUN.u7?RUN.u7.li:null; o.pg=RUN&&RUN.u7?RUN.u7.pg:null; (window.__u7log=window.__u7log||[]).push(o) };   // the same object: what is known later (how a line was said, when it ended) shows in the log
const u7ms=ms=>Math.max(1,ms*SPEED);
const u7clean=s=>String(s).replace(/\*/g,'');
/* sound effects of Unit 7: made from the app's own tone() and noise() */
Object.assign(SFX,{
  thump(){ tone(90,.22,'sine',.5,0,45); noise(.08,.2,0,300) }, ribbit(){ tone(180,.09,'square',.06,0,320); tone(180,.12,'square',.06,.13,360) },
  quack(){ tone(520,.1,'sawtooth',.05,0,380); tone(480,.12,'sawtooth',.05,.14,340) }, achoo(){ noise(.12,.25,0,2500); noise(.3,.4,.16,1200); tone(700,.2,'triangle',.06,.16,200) },
  growl(){ tone(70,.7,'sawtooth',.12,0,50); tone(95,.5,'sawtooth',.08,.15,60) }, pip(){ tone(1500,.07,'sine',.09,0,1900); tone(1700,.09,'sine',.09,.13,2100) },
  splash(){ noise(.35,.28,0,1400); tone(300,.25,'sine',.05,.02,120) }, whoosh(){ noise(.5,.16,0,600) }, creak(){ tone(240,.5,'sawtooth',.035,0,170) },
  drum(){ tone(120,.3,'sine',.5,0,60); noise(.05,.25,0,500) }, bell(){ tone(1568,.5,'sine',.07); tone(2093,.6,'sine',.04,.02) }, snore(){ tone(110,.6,'sawtooth',.04,0,80); noise(.5,.05,.1,500) },
  waterfall(){ for(let i=0;i<5;i++) noise(.5,.2,i*.4,900) }, tick(){ tone(900,.04,'square',.03) }, crunch(){ noise(.07,.3,0,3000); noise(.07,.25,.11,2600) },
  sniff(){ noise(.1,.1,0,3200); noise(.1,.1,.2,3200) }, magic(){ [784,988,1175,1568].forEach((f,i)=>tone(f,.3,'sine',.06,i*.08)) }, slide(){ tone(900,.5,'sine',.05,0,300) },
  roar(){ tone(60,1,'sawtooth',.2,0,40); noise(.9,.3,0,400) }, giggle(){ [900,1100,900,1100].forEach((f,i)=>tone(f,.07,'triangle',.05,i*.09)) }, tap(){ tone(700,.05,'sine',.05) },
  tweet(){ tone(2300,.05,'sine',.022,0,2700); tone(2500,.06,'sine',.022,.11,2900) }, drip(){ tone(1250,.05,'sine',.03,0,700) }, firework(){ noise(.25,.2,0,900); [988,1319,1568,2093].forEach((f,i)=>tone(f,.25,'sine',.04,.2+i*.05)) } });
Object.assign(SFX,{
  moo(){ tone(150,.7,'sawtooth',.09,0,110); tone(152,.5,'sine',.1,.05,105) }, oink(){ tone(260,.09,'square',.06,0,200); noise(.08,.12,.02,700); tone(240,.1,'square',.06,.16,190); noise(.08,.12,.18,700) },
  neigh(){ [900,820,760,700,640,600].forEach((f,i)=>tone(f,.08,'sawtooth',.05,i*.07,f-90)) }, woof(){ tone(300,.09,'sawtooth',.1,0,170); noise(.07,.2,0,500); tone(280,.1,'sawtooth',.1,.2,160); noise(.07,.2,.2,500) },
  meow(){ tone(700,.22,'triangle',.08,0,950); tone(950,.3,'triangle',.08,.2,520) }, honk(){ tone(420,.16,'sawtooth',.07,0,470); tone(430,.2,'sawtooth',.07,.22,380) },
  baa(){ for(let i=0;i<6;i++) tone(480+(i%2)*40,.07,'sawtooth',.06,i*.07) }, ooh(){ [500,760,500,760,900].forEach((f,i)=>tone(f,.09,'triangle',.07,i*.1,f+120)) },
  hiss(){ noise(.7,.09,0,5200) }, trumpet(){ tone(330,.18,'sawtooth',.08,0,520); tone(520,.5,'sawtooth',.08,.16,470) }, wave(){ noise(1.1,.16,0,700); noise(.8,.1,.5,1400) }, hop(){ tone(420,.08,'sine',.07,0,760) } });
const u7sfx=k=>{ u7log({ev:'sfx',k}); try{ (SFX[k]||SFX.pop)() }catch(e){} };

/* ---------------- the voice: the device's own (Web Speech), English and Vietnamese ----------------
   Every friend sounds different by pitch and speed. The words on the page light up as they are said: by the voice's word-boundary
   events; a device that has none: by the syllables. A line is found by the same key as in Unit 1 (the words themselves; "@Lam:" + the
   words for a friend), so when the recorded voice is made (voice/tools/tao_giong.py reads voice/pending-unit7.json), a chapter whose
   lines are all recorded plays the recordings, with nothing to change here. */
const U7V={C:{p:1.1,r:.86},Lam:{p:1.42,r:.98},Na:{p:1.72,r:.98},Ben:{p:1.26,r:.92},P:{p:2,r:1.14},Bac:{p:.7,r:.86},Pip:{p:2,r:1.2},Mum:{p:.55,r:.8},Dog:{p:.9,r:1.1},Cat:{p:1.9,r:.9},Bird:{p:2,r:1.3},Cow:{p:.5,r:.7},Pig:{p:.8,r:1.1},Horse:{p:.7,r:1},Duck:{p:1.6,r:1.2},Frog:{p:.6,r:1.1},Goose:{p:1.3,r:1.1},Goat:{p:1.5,r:.9},Monkey:{p:1.9,r:1.3},Snake:{p:1,r:.7},Ele:{p:.5,r:.75},Lion:{p:.5,r:.8}};
const U7WHO={C:'Chồi',P:'Polly',Bac:'Bác Tư',Mum:'Mẹ Pip',Ele:'Voi',Dog:'🐾',Cat:'🐾',Bird:'🐾',Cow:'🐾',Pig:'🐾',Horse:'🐾',Duck:'🐾',Frog:'🐾',Goose:'🐾',Goat:'🐾',Monkey:'🐾',Snake:'🐾',Lion:'🐾'};
const u7sylEn=w=>{ w=w.toLowerCase().replace(/[^a-z]/g,''); if(!w) return 0; const m=w.replace(/e$/,'').match(/[aeiouy]+/g); return Math.max(1,m?m.length:1) };
const u7syl=(w,lang)=>lang==='vi'?(/[\p{L}\d]/u.test(w)?1:0):u7sylEn(w);
/** a Vietnamese line may hold English words in “…”: those are read by the English voice */
function u7segs(text,lang){ if(lang!=='vi') return [{lang:'en',t:text}]; const out=[]; String(text).split(/(“[^”]+”)/).forEach(s=>{ if(!s) return; if(s[0]==='“') out.push({lang:'en',t:s.slice(1,-1)}); else if(/[\p{L}\d]/u.test(s)) out.push({lang:'vi',t:s.trim()}); else if(out.length) out[out.length-1].tail=s.trim() }); return out.length?out:[{lang:'vi',t:text}] }
const u7estMs=(t,lang,rate)=>Math.round((t.split(/\s+/).reduce((a,w)=>a+u7syl(w,lang),0)*(lang==='vi'?265:300)+((t.match(/[,.!?;:…]/g)||[]).length)*190+120)/rate);
function u7caption(text,sub,who,lang){ const c=$('#caption'); const segs=u7segs(u7clean(text),lang), spans=[]; if(!c) return {segs,spans};
  // the words, with the new words of the chapter (*word*) marked
  const raw=lang==='vi'?String(text).replace(/[“”]/g,''):String(text); let html='', key=false, n=0;
  raw.split(/(\s+)/).forEach(tok=>{ if(!tok.trim()){ html+=tok; return } let w=tok, k=key; if(w.includes('*')){ const parts=w.split('*'); k=key||parts.length>1; if((parts.length-1)%2===1) key=!key; w=parts.join('') } if(!w) return; html+=`<span data-i="${n++}"${k?' class="key"':''}>${esc(w)}</span>` });
  const chip=who&&who!=='C'?`<i class="u7who" style="--c:${(CAST_INFO[who]||{}).col||(who==='P'?'#3FA35B':'#7A5EA8')}">${esc(U7WHO[who]||who)}</i>`:'';
  c.innerHTML=`<div class="en u7line">${chip}${html}</div>${sub?`<div class="vi">${esc(u7clean(sub).replace(/[“”]/g,''))}</div>`:''}`;
  c.querySelectorAll('.u7line span').forEach(s=>spans.push(s)); return {segs,spans} }
const U7Q={chain:Promise.resolve(),cur:null,react:null};
function u7stop(why){ const c=U7Q.cur; if(c&&c.stop&&(why==='turn'||c.q)) c.stop(why||'answer') }   // an early answer stops the question itself, never another line
/** say one line. opt.who: C (Chồi), Lam, Na, Ben, P (Polly), Bac. Lines never overlap; a line that answers a tap never cuts one that
 *  Chồi is telling (it waits, or is left out when it only names the thing tapped). Resolves after the line and a short pause. */
function say(en,vi,opt={}){
  const run=RUN; if(run&&run.aborted) return Promise.reject(ABORT);
  const tapped=!opt.free&&(opt._tap||TAPNOW), react=!!(opt.react||opt.tapName||(tapped&&opt.gap===0&&opt.q===false));
  if(react&&!opt.queue&&U7Q.cur&&!U7Q.cur.react){ if(opt.tapName) return Promise.resolve(); const me={}; if(U7Q.react) U7Q.react.skip=true; U7Q.react=me;
    return U7Q.cur.done.then(()=>{ if(me.skip||(run&&run.aborted)) return; if(U7Q.react===me) U7Q.react=null; return say(en,vi,{...opt,_tap:0,react:false,tapName:false,free:true,_r:1}) }) }
  const job=()=>u7line(en,vi,opt,run,react||!!opt._r);
  const p=U7Q.chain.then(job,job); U7Q.chain=p.catch(()=>{}); return p }
function u7line(en,vi,opt,run,react){
  if(run&&(run.aborted||RUN!==run)) return Promise.reject(ABORT);
  const V=isVi()&&!!vi, lang=V?'vi':'en', text=V?vi:en, sub=V?en:vi;
  const who=opt.who||(opt.polly?'P':typeof opt.kid==='string'?opt.kid:opt.kid?'Na':'C'), cfg=U7V[who]||U7V.C;
  try{ noteQ(en,vi,opt) }catch(e){}
  const {segs,spans}=u7caption(text,sub===text?'':sub,who,lang);
  const clean=u7clean(text), wordsOf=segs.map(g=>g.t.split(/\s+/).filter(Boolean)); let base=0; const offs=wordsOf.map(w=>{ const b=base; base+=w.length; return b });
  const rate=(lang==='vi'?1:.9)*cfg.r*(window.__vrate||1)*(inDev()&&DEV.fast?1.6:1);
  const L={ev:'say',who,lang,text:clean,en:u7clean(en),vi:u7clean(vi||''),segs:segs.map(g=>[g.lang,g.t]),mode:'',react:!!react,q:!!opt.q,replay:!!opt.replay,tap:!!(opt._tap||TAPNOW)}; u7log(L);
  return new Promise((res,rej)=>{
    let done=false, timers=[], utter=null; const T=(f,ms)=>{ const id=setTimeout(f,ms); timers.push(id); return id };
    const light=i=>{ spans.forEach((s,k)=>{ s.classList.toggle('on',k<=i); s.classList.toggle('now',k===i) }) };
    let endDone; const doneP=new Promise(r=>endDone=r); const me={react,q:!!opt.q,done:doneP,stop:w=>{ L.why=w||''; fin(true) }}; U7Q.cur=me; SAYN++;
    if(who==='C') mood('talk'); else document.querySelectorAll(`.u7c[data-who="${who==='P'?'Polly':who}"]`).forEach(x=>x.classList.add('talk')); try{ Music.level(.3) }catch(e){}
    function fin(cut){ if(done) return; done=true; timers.forEach(clearTimeout); if(cut){ try{ speechSynthesis.cancel() }catch(e){} try{ voiceStop() }catch(e){} }
      spans.forEach(s=>{ s.classList.add('on'); s.classList.remove('now') }); SAYN=Math.max(0,SAYN-1); if(U7Q.cur===me) U7Q.cur=null; endDone(); L.end=Math.round(performance.now()); L.cut=!!cut;
      if(!opt.keepMood) mood('idle'); document.querySelectorAll('.u7c.talk').forEach(x=>x.classList.remove('talk')); try{ Music.level(1) }catch(e){}
      setTimeout(()=>{ abortFns.delete(ab); if(run&&run.aborted) rej(ABORT); else res(cut) },FAST?4:cut?60:(opt.gap??420)*SPEED) }
    const ab=()=>{ if(done){ rej(ABORT); return } done=true; timers.forEach(clearTimeout); try{ speechSynthesis.cancel() }catch(e){} try{ voiceStop() }catch(e){} SAYN=Math.max(0,SAYN-1); if(U7Q.cur===me) U7Q.cur=null; endDone(); rej(ABORT) }; abortFns.add(ab);
    if(FAST){ L.mode='fast'; T(()=>fin(),6); return }
    /* the words light up over `total` ms, each for as long as its syllables */
    const timed=(si,total,then)=>{ const ws=wordsOf[si], g=segs[si], syl=ws.map(w=>Math.max(.6,u7syl(w,g.lang))), sum=syl.reduce((a,b)=>a+b,0)||1; let t=0; ws.forEach((w,k)=>{ T(()=>light(offs[si]+k),t); t+=total*.94*syl[k]/sum }); if(then) T(then,total) };
    const D=window.__u7dur;   // filming: every line lasts exactly as long as its sound track made beforehand (no device voice)
    if(D||(HASH==='time'&&!window.__u7tts)||(inDev()&&DEV.mute)||window.__u7mute){ const tot=D&&D[lang+'|'+who+'|'+clean]||segs.reduce((a,g)=>a+u7estMs(g.t,g.lang,rate),0); L.mode='timed'; L.dur=tot;
      const each=segs.map(g=>u7estMs(g.t,g.lang,rate)), sum=each.reduce((a,b)=>a+b,0)||1; let t=0; segs.forEach((g,si)=>{ const d=tot*each[si]/sum; T(()=>timed(si,d),t); t+=d }); T(()=>fin(),tot*SPEED<1?1:tot); return }
    /* recorded voice, once the whole chapter has it */
    if(run&&run.u7&&run.u7.rec){ L.mode='rec'; const set=vSet(lang);
      vClip(set,clean,false,who==='C'||who==='P'?false:who).then(buf=>{ if(done) return; const a=ac(); if(!buf||buf==='fail'||!a){ L.mode='rec-miss'; timed(0,u7estMs(clean,lang,rate),()=>fin()); return }
        const src=a.createBufferSource(); src.buffer=buf; const pr=(who==='P'?1.32:1)*(window.__vrate||1); src.playbackRate.value=pr; src.connect(a.destination); VOICE.cur={src,fin:()=>fin()}; src.onended=()=>fin(); src.start();
        const tot=buf.duration*1000/pr, each=segs.map(g=>u7estMs(g.t,g.lang,rate)), sum=each.reduce((x,y)=>x+y,0)||1; let t=0; segs.forEach((g,si)=>{ const d=tot*each[si]/sum; T(()=>timed(si,d),t); t+=d }); T(()=>fin(),tot+1200) }).catch(()=>fin());
      return }
    /* the device voice, segment after segment (a Vietnamese line with English words: two voices) */
    const synth=window.speechSynthesis; let si=0; L.mode='tts'; L.spoke=[];
    const next=()=>{ if(done) return; if(si>=segs.length){ fin(); return } const g=segs[si], my=si++, v=g.lang==='vi'?viVoice():enVoice(), est=u7estMs(g.t,g.lang,rate);
      if(!synth||!v){ L.spoke.push([g.lang,'no-voice']); timed(my,est,next); return }   // never read Vietnamese with an English voice: the words light up in silence
      let started=false, bound=false, ended=false; const u=new SpeechSynthesisUtterance(g.t+(g.tail||'')); utter=u; u.voice=v; u.lang=v.lang||(g.lang==='vi'?'vi-VN':'en-US'); u.rate=Math.min(2,rate); u.pitch=cfg.p; u.volume=1;
      const ws=wordsOf[my]; let pos=0; const starts=ws.map(w=>{ const i=g.t.indexOf(w,pos); pos=i<0?pos:i+w.length; return i<0?pos:i });
      const end=()=>{ if(ended) return; ended=true; next() };
      u.onstart=()=>{ started=true; if(!bound) timed(my,est) };
      u.onboundary=e=>{ if(e.name&&e.name!=='word') return; if(!bound){ bound=true; timers.forEach(clearTimeout); timers=[] } let k=0; for(let i=0;i<starts.length;i++) if(starts[i]<=e.charIndex) k=i; light(offs[my]+k) };
      u.onend=end; u.onerror=end;
      try{ if(synth.speaking||synth.pending) synth.cancel(); synth.speak(u); L.spoke.push([g.lang,g.t]) }catch(e){ timed(my,est,next); return }
      setTimeout(()=>{ if(!started&&!ended&&!done){ L.mode='tts-silent'; ended=true; try{ synth.cancel() }catch(e){} timed(my,est,next) } },1500);   // the device does not read: go on after a reading time
      setTimeout(()=>{ if(!ended&&!done) end() },est*2.2+4000) };
    next() }) }
async function praise(line){ if(!line) return; mood('happy'); await say(line[0],line[1],{keepMood:true,gap:350}); mood('idle') }
const u7praise=(pr,first)=>praise(first||!pr[0].startsWith('You ')?pr:again(pr));
function u7rec(sk,c,ok){ if(!RUN||RUN.dev||!sk) return; const a=u7S().att; a.push({s:sk,c:c||'',ok:ok?1:0,d:today(),l:S.lang}); if(a.length>900) a.splice(0,a.length-900); save(); u7log({ev:'rec',sk,c,ok:!!ok}) }

/* ---------------- art ---------------- */
const u7arc=(cx,cy,r,a0,a1,n=10)=>[...Array(n+1).keys()].map(i=>{ const a=(a0+(a1-a0)*i/n)*Math.PI/180; return [+(cx+r*Math.cos(a)).toFixed(1),+(cy+r*Math.sin(a)).toFixed(1)] });
U7.GLY={ c:[u7arc(31,34,10,-45,-315,12)], d:[[...u7arc(28,34,10,-35,-325,12),[38,10],[38,44]]], g:[[...u7arc(28,32,10,-35,-325,12),[38,22],[38,50],[35,56],[29,58],[22,55]]],
  m:[[[12,24],[12,44],[12,30],...u7arc(21,32,9,-170,-10,6),[30,44],[30,30],...u7arc(39,32,9,-170,-10,6),[48,44]]], s:[[[39,27],[34,24],[28,24],[23,27],[24,32],[30,34],[36,37],[38,42],[33,45],[27,45],[21,42]]],
  a:[[...u7arc(28,34,10,-35,-325,12),[38,24],[38,44]]], t:[[[30,10],[30,40],[33,44],[38,43]],[[22,24],[39,24]]], p:[[[22,24],[22,58]],[[22,30],...u7arc(31,34,10,-155,155,12),[22,38]]] };
U7.glyPath=(ch,cx,cy,size)=>U7.GLY[ch][0].map(([x,y])=>[+(cx+(x-30)/60*size).toFixed(1),+(cy+(y-32)/60*size*200/140).toFixed(1)]);
function u7art(k){ if(!k) return ''; if(k.startsWith('sach:')) return u7bookArt(k.slice(5));   // a page of the child's own book (u7-sach.js)
  if(k.startsWith('ltr:')){ const g=U7.GLY[k.slice(4)]||[]; return `<svg viewBox="0 0 60 64">${g.map(st=>`<polyline points="${st.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#3A1B49" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>` }
  if(k.startsWith('bien:')){ const g=U7.GLY[k.slice(5)]||[]; return `<svg viewBox="0 0 60 78" overflow="visible"><rect x="26" y="50" width="8" height="28" rx="2" fill="#9B6A45" stroke="#3A1B49" stroke-width="2"/><rect x="3" y="3" width="54" height="52" rx="8" fill="#F6D9A6" stroke="#3A1B49" stroke-width="2.4"/><path d="M9 14 h12 M40 47 h10" stroke="#E2B978" stroke-width="2" stroke-linecap="round"/><g transform="translate(6 2) scale(.8)">${g.map(st=>`<polyline points="${st.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#3A1B49" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g></svg>` }
  if(k.startsWith('da:')){ return `<svg viewBox="0 0 60 44" overflow="visible"><ellipse cx="30" cy="36" rx="29" ry="7" fill="#fff" opacity=".55"/><path d="M4 34 Q2 14 20 8 Q40 0 54 14 Q62 26 55 34 Q30 42 4 34Z" fill="#C9C4D6" stroke="#3A1B49" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 16 q8 -6 18 -5" stroke="#EDEAF3" stroke-width="2.4" fill="none" stroke-linecap="round"/><text x="30" y="31" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${k.slice(3).length>1?19:22}" fill="#3A1B49">${esc(k.slice(3))}</text></svg>` }
  if(k[0]==='<') return k;
  if(k.startsWith('face:')) return faceSVG(k.slice(5));
  if(k.startsWith('head:')){ const [,n,f]=k.split(':'); return kidHead(n,f||'happy') }
  if(k.startsWith('num:')) return `<svg viewBox="0 0 60 60"><text x="30" y="46" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="46" fill="#3A1B49">${esc(k.slice(4))}</text></svg>`;
  if(k.startsWith('dots:')){ const n=+k.slice(5), P=[[30,30]],Q={1:[[30,30]],2:[[18,30],[42,30]],3:[[16,40],[30,18],[44,40]],4:[[18,18],[42,18],[18,42],[42,42]],5:[[16,16],[44,16],[30,30],[16,44],[44,44]]}[n]||P; return `<svg viewBox="0 0 60 60">${Q.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#3A1B49"/>`).join('')}</svg>` }
  return U7.ART[k]||U7.ART['do/'+k]||U7.ART['nen/'+k]||(typeof PROP!=='undefined'&&(PROP[k]||PROP[k+'-phai']))||(typeof PLACE!=='undefined'&&PLACE[k])||`<svg viewBox="0 0 40 40"><rect x="4" y="4" width="32" height="32" rx="6" fill="#F5C6D2" stroke="#3A1B49" stroke-width="2"/><text x="20" y="25" font-size="7" text-anchor="middle">${esc(k)}</text></svg>` }
const U7KID={Lam:1,Na:1,Ben:1};
/** one page's picture: the background, the friends, the things. Places in % of the 200 × 140 box: x = middle, b = from the bottom, w = width */
function u7scene(P){
  const pg=el(`<div class="u7pg t-${P.t}"><div class="u7box"></div><i class="u7no"></i></div>`), box=$('.u7box',pg), ids={};
  if(P.bg){ const s=u7art('nen/'+P.bg); box.insertAdjacentHTML('afterbegin',s.replace(/^<svg/,'<svg class="u7bg"')) }
  if(P.dark) box.classList.add('u7dark'); if(P.guide) box.classList.add('u7guide'); if(P.de||P.funny) box.dataset.de=P.de||'cảnh hài';
  for(const c of P.cast||[]){ const [who,x,b,o={}]=c, id=o.id||who.toLowerCase(); let e;
    if(U7KID[who]) e=el(`<div class="skid stk u7c u7p" data-who="${who}" style="left:${x}%;bottom:${b}%;width:${o.w||13}%">${kidSVG(who,o.f||'happy',4.5,o.pose||'dung',o.dir||'phai')}${o.name===1?`<b>${who}</b>`:''}<span class="u7zs"></span></div>`);
    else if(who==='Polly') e=el(`<div class="sthing stk tpolly u7c u7p" data-who="Polly" style="left:${x}%;bottom:${b}%;width:${o.w||8}%">${pollySVG(false,{dir:o.dir||'trai',pose:o.pose})}</div>`);
    else if(who==='Choi') e=el(`<div class="sthing stk u7c u7p" data-who="Chồi" style="left:${x}%;bottom:${b}%;width:${o.w||10}%">${choiSVG(o.pose||'dung',o.dir||'phai')}</div>`);
    else e=el(`<div class="sthing stk u7c u7p" data-who="${who}" style="left:${x}%;bottom:${b}%;width:${o.w||14}%">${u7art(o.art||who.toLowerCase())}</div>`);
    if(o.z!=null) e.style.zIndex=o.z; if(o.hide) e.classList.add('hide'); if(o.cls) e.className+=' '+o.cls; if(o.flip) e.style.scale='-1 1'; if(o.on) e.dataset.on=o.on; e.dataset.id=id; box.append(e); ids[id]=e }
  for(const p of P.props||[]){ const [id,art,x,b,w,o={}]=p; let e;
    if(art[0]==='@'&&art.length>1){ const host=ids[art.slice(1)]; e=el(`<button class="u7z" style="left:${x/2}%;top:${b/2.6}%;width:${(w||26)/2}%;aspect-ratio:1"></button>`); if(host) $('.u7zs',host).append(e); else box.append(e) }   // a spot on a friend: (x, y) and size in the friend's 200 × 260 frame
    else if(art==='@') { e=el(`<button class="u7z" style="left:${x}%;bottom:${b}%;width:${w}%;aspect-ratio:${o.ar||1};translate:-50% 0;border-radius:14px"></button>`); box.append(e) }
    else if(art==='zone') { e=el(`<div class="u7zone dash" style="left:${x}%;bottom:${b}%;width:${w}%;aspect-ratio:${o.ar||1}"></div>`); box.append(e) }
    else if(art.startsWith('txt:')){ e=el(`<div class="u7tag" style="left:${x}%;bottom:${b}%">${esc(art.slice(4))}</div>`); box.append(e) }
    else { e=el(`<div class="u7p ${o.stk?'stk':''}" style="left:${x}%;bottom:${b}%;width:${w}%">${u7art(art)}</div>`); box.append(e) }
    if(o.z!=null) e.style.zIndex=o.z; if(o.hide) e.classList.add('hide'); if(o.cls) e.className+=' '+o.cls; if(o.rot) e.style.rotate=o.rot+'deg'; if(o.flip) e.style.scale='-1 1'; if(o.op!=null) e.style.opacity=o.op;
    if(o.on) e.dataset.on=o.on; e.dataset.id=id; e.dataset.art=art; ids[id]=e }
  // every friend and thing answers a tap (a little hop and a sound); never a wrong answer
  box.addEventListener('click',e=>{ if(!RUN||RUN.aborted||e.target.closest('[data-live],.u7opt,.u7turn,.mic,[data-hold],[data-zone]')) return; const t=e.target.closest('.u7c,.u7p'); if(!t||t.classList.contains('hide')) return;
    t.classList.remove('u7hop'); void t.offsetWidth; t.classList.add('u7hop'); setTimeout(()=>t.classList.remove('u7hop'),1100); const w=t.dataset.who;
    if(w==='Polly'){ tone(900,.1,'square',.05,0,1300); say('Hello! Hello!','Xin chào! Xin chào!',{who:'P',tapName:true}).catch(()=>{}) } else if(U7KID[w]){ SFX.pop(); say(`Hi! I’m ${w}!`,`Chào bạn! Mình là ${w}!`,{who:w,tapName:true}).catch(()=>{}) } else SFX.pop() });
  return {pg,box,ids,P,$:id=>ids[id]} }

/* ---------------- little moves (the Xem pages, the comedy scenes, what happens after a task) ----------------
   ops: ['mv',id,x,b,ms,{arc}] · ['walk',id,x,ms] · ['fly',id,x,b,ms] · ['pose',id,pose,ms?] · ['face',id,f] · ['dir',id,'trai'] ·
   ['show',id] · ['hide',id] · ['cls',id,cls,ms?] · ['uncls',id,cls] · ['sfx',key] · ['say',who,en,vi] · ['wait',ms] · ['par',[ops…]] ·
   ['art',id,art] · ['sc',id,scale,ms] · ['rot',id,deg,ms] · ['op',id,opacity,ms] · ['tag',id,x,b,text,ms] · ['burst',id] · ['num',n] */
async function u7anim(sc,ops){ for(const op of ops||[]){ chk(); await u7op(sc,op) } }
const u7pos=e=>({x:parseFloat(e.style.left)||0,b:parseFloat(e.style.bottom)||0});
async function u7mv(e,x,b,ms,{arc=0,ease='ease-in-out'}={}){ if(!e) return; const p=u7pos(e); if(x==null) x=p.x; if(b==null) b=p.b; const K=[{left:p.x+'%',bottom:p.b+'%'}]; if(arc) K.push({left:(p.x+x)/2+'%',bottom:Math.max(p.b,b)+arc+'%'}); K.push({left:x+'%',bottom:b+'%'});
  await e.animate(K,{duration:u7ms(ms),easing:ease,fill:'forwards'}).finished.catch(()=>{}); e.style.left=x+'%'; e.style.bottom=b+'%'; e.getAnimations().forEach(a=>{ try{ a.cancel() }catch(_){} }) }
async function u7op(sc,op){ const [k,a,b,c,d,f]=op, e=typeof a==='string'?sc.ids[a]:null;
  switch(k){
    case 'wait': await sleep(a); break;
    case 'do': await a(sc); break;   // Unit 7: a step written in the chapter file itself (a print on the last page of the book…)
    case 'sfx': u7sfx(a); break;
    case 'say': await say(b,c,{who:a,q:false,...(d||{})}); break;
    case 'par': await Promise.all(a.map(o=>u7op(sc,o))); break;
    case 'seq': await u7anim(sc,a); break;
    case 'mv': await u7mv(e,b,c,d==null?600:d,f||{}); break;
    case 'walk': if(e){ const p=u7pos(e), dir=b<p.x?'trai':'phai', stop=stepsOn(e,dir); try{ await u7mv(e,b,c==null?p.b:c,d==null?Math.abs(b-p.x)*45+300:d,{ease:'linear'}) }finally{ stop() } } break;
    case 'fly': if(e){ const p=u7pos(e); setKidPose(e,'dung',{dir:b<p.x?'trai':'phai'}); e.classList.add('u7flap'); try{ await u7mv(e,b,c,d==null?800:d,{arc:f==null?6:f}) }finally{ e.classList.remove('u7flap') } } break;
    case 'pose': if(e){ if(c) poseFor(e,b,c); else setKidPose(e,b) } break;
    case 'face': if(e) setKidFace(e,e.dataset.who,b); break;
    case 'dir': if(e){ if(e.dataset.who&&(U7KID[e.dataset.who]||e.dataset.who==='Polly')) setKidPose(e,(e.querySelector('svg[data-who]')||{dataset:{}}).dataset.pose||'dung',{dir:b}); else e.style.scale=b==='trai'?'-1 1':'1 1' } break;
    case 'show': if(e){ e.classList.remove('hide','gone'); e.classList.add('u7pop'); setTimeout(()=>e.classList.remove('u7pop'),500) } break;
    case 'hide': if(e) e.classList.add('hide'); break;
    case 'cls': if(e){ e.classList.remove(b); void e.offsetWidth; e.classList.add(b); if(c) setTimeout(()=>e.classList.remove(b),c*Math.max(.05,SPEED)) } break;
    case 'uncls': if(e) e.classList.remove(b); break;
    case 'art': if(e){ e.innerHTML=u7art(b); e.dataset.art=b } break;
    case 'sc': if(e){ const s0=e.style.scale||'1'; await e.animate([{scale:s0},{scale:String(b)}],{duration:u7ms(c==null?400:c),easing:'ease-in-out',fill:'forwards'}).finished.catch(()=>{}); e.style.scale=String(b); e.getAnimations().forEach(x=>{ try{ x.cancel() }catch(_){} }) } break;
    case 'rot': if(e){ const r0=e.style.rotate||'0deg'; await e.animate([{rotate:r0},{rotate:b+'deg'}],{duration:u7ms(c==null?400:c),easing:'ease-in-out',fill:'forwards'}).finished.catch(()=>{}); e.style.rotate=b+'deg'; e.getAnimations().forEach(x=>{ try{ x.cancel() }catch(_){} }) } break;
    case 'op': if(e){ await e.animate([{opacity:getComputedStyle(e).opacity},{opacity:b}],{duration:u7ms(c==null?400:c),fill:'forwards'}).finished.catch(()=>{}); e.style.opacity=b; e.getAnimations().forEach(x=>{ try{ x.cancel() }catch(_){} }) } break;
    case 'tag': { const t=el(`<div class="u7tag" style="left:${b}%;bottom:${c}%">${esc(isVi()&&op[6]?op[6]:d)}</div>`); sc.box.append(t); if(a) sc.ids[a]=t; if(f) setTimeout(()=>t.remove(),f*Math.max(.05,SPEED)); break }
    case 'untag': if(e) e.remove(); break;
    case 'burst': if(e){ burst(center(e)); SFX.chime() } break;
    case 'confetti': confetti(); break;
    case 'num': u7num(sc,a); break;
    case 'bg': { const s=u7art('nen/'+a); const old=$('.u7bg',sc.box); if(old) old.outerHTML=s.replace(/^<svg/,'<svg class="u7bg"'); break }
    case 'dark': sc.box.classList.toggle('u7dark',!!a); break;
    case 'unguide': sc.box.classList.remove('u7guide'); break;   // the guided rounds are over: the outlines of the places go away
  } }
function u7num(sc,n){ let b=$('.u7num',sc.box); if(n==null){ if(b) b.remove(); return } if(!b){ b=el('<div class="u7num"></div>'); sc.box.append(b) } b.textContent=n; b.classList.remove('beat'); void b.offsetWidth; b.classList.add('beat') }

/* ---------------- turning the page ---------------- */
const U7CORNER=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M100 100 L100 22 Q62 40 24 100Z" fill="#FFD21F" stroke="#3A1B49" stroke-width="5" stroke-linejoin="round"/><path d="M100 22 Q70 30 48 62 Q36 80 24 100 Q54 86 70 70 Q88 52 100 22Z" fill="#FFF3A8" stroke="#3A1B49" stroke-width="5" stroke-linejoin="round"/><path d="M62 82 L78 82 M71 74 L80 82 L71 90" fill="none" stroke="#3A1B49" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path class="tw" d="M40 50 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5z" fill="#fff" stroke="#3A1B49" stroke-width="1.6"/><path class="tw tw2" d="M84 12 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z" fill="#fff" stroke="#3A1B49" stroke-width="1.6"/></svg>`;
/** the corner shows when the page's words are read (Đọc, Xem) or its task is done (Làm). Tap it, or swipe left on a Đọc / Xem page. */
async function u7turn(sc){ const nx=el(`<button class="u7turn nextbtn" aria-label="Lật trang">${U7CORNER}</button>`); sc.pg.append(nx); requestAnimationFrame(()=>nx.classList.add('show')); nx.dataset.ok='1'; nx.dataset.live='1';
  const g=gate(); let n=0, t=null; const live=()=>nx.isConnected&&RUN&&!RUN.aborted;
  const nudge=async()=>{ if(!live()) return; n++; try{ await Hand.moveTo(center(nx),500); await Hand.tap(); if(n%2===0) await say('Turn the page!','Con lật trang nhé!',{replay:true,gap:100}) }catch(e){} Hand.hide(); if(live()&&n<6) t=setTimeout(nudge,(n%2?8000:10000)*Math.max(.3,SPEED)) };
  if(!AUTO) t=setTimeout(nudge,5500);
  const go=()=>{ if(!nx.dataset.live) return; delete nx.dataset.live; g.done() };
  nx.addEventListener('click',e=>{ e.stopPropagation(); go() });
  let sw=null; const dn=e=>{ sw={x:e.clientX,y:e.clientY} }, up=e=>{ if(sw&&sc.P.t!=='lam'&&sw.x-e.clientX>70&&Math.abs(e.clientY-sw.y)<80) go(); sw=null };
  sc.pg.addEventListener('pointerdown',dn); sc.pg.addEventListener('pointerup',up);
  if(AUTO) setTimeout(go,HASH==='auto'?12:Math.max(200,(U7.q.get('lat')?+U7.q.get('lat'):900)*SPEED));
  try{ await g.p }finally{ clearTimeout(t); Hand.hide(); sc.pg.removeEventListener('pointerdown',dn); sc.pg.removeEventListener('pointerup',up) }
  SFX.soft(); u7stop('turn'); nx.remove() }
/** the new page comes: the old one turns over like paper (a fade when the device asks for less motion) */
async function u7show(sc,old){ const c=$('#card'); if(old&&old.pg.isConnected){ c.insertBefore(sc.pg,old.pg); old.pg.classList.add('out');
    const K=u7RM()?[{opacity:1},{opacity:0}]:[{transform:'rotateY(0deg)',filter:'brightness(1)'},{transform:'rotateY(-62deg)',filter:'brightness(.86)',offset:.55},{transform:'rotateY(-108deg)',filter:'brightness(.7)'}];
    if(!FAST){ if(!u7RM()) noise(.22,.07,0,2400); await old.pg.animate(K,{duration:u7ms(u7RM()?400:620),easing:'cubic-bezier(.45,0,.4,1)',fill:'forwards'}).finished.catch(()=>{}) } old.pg.remove() }
  else c.append(sc.pg) }

/* ---------------- a child who is waited for ---------------- */
const u7kidMs=()=>HASH==='auto'?3:(U7.q.get('be')?+U7.q.get('be'):HASH==='time'?1500:650)*Math.max(.05,SPEED);
const u7wait=ms=>new Promise(r=>setTimeout(r,ms));
/** tapOnce of Unit 1 (the helping hand by the clock), without its own self-play: Unit 7 plays by itself in its own way */
function u7tapOnce(els,opt){ const a=AUTO; AUTO=false; try{ return tapOnce(els,opt) }finally{ AUTO=a } }
const u7hint=(fn,o)=>{ const a=AUTO; AUTO=false; try{ return hintHand(fn,o) }finally{ AUTO=a } };
const u7wrongNow=()=>AUTO&&window.__autoWrong&&Math.random()<window.__autoWrong;
/** a question with choices (the rule of phiếu #6): the choices can be tapped at once. Right before the question ends: the question
 *  stops, praise. Wrong before the question ends: not a wrong answer: "Listen!", and the question again. Wrong twice: the hand goes
 *  to the answer and stays. Returns true when right at the first counted try. */
async function u7pick(sc,opts,ok,ask,{lab=null,sk=null,c='',pr=null,again=null,retry=['Try again!','Con thử lại nhé!'],oks=null}={}){
  const OK=oks&&oks.length?oks:[ok]; ok=OK[0];
  opts.forEach((o,i)=>{ delete o.dataset.ok; o.classList.remove('hint','nope','right'); if(OK.includes(i)) o.dataset.ok='1' });
  let wrong=0, phase='ask', gen=0; const asking=()=>{ const my=++gen; phase='ask'; return say(ask[0],ask[1],{q:true}).then(()=>{ if(my===gen) phase='wait' }) };
  RUN.qfn=()=>say(ask[0],ask[1],{replay:true}); const stamp=q=>q.then(i=>({i,t:performance.now()})); let fbEnd=-1e9, lastW=-1e9;   /* when each tap came: a tap made while Chồi was answering, or within 1.5 s of the last counted wrong one, is not a new wrong answer */
  let tapP=stamp(u7tapOnce(opts)), askP=asking().catch(e=>{ if(e===ABORT) throw e });
  let over=false; const auto=async()=>{ if(!AUTO) return; try{ await askP }catch(e){} for(let k=0;k<60&&!over;k++){ await u7wait(u7kidMs()); if(!RUN||RUN.aborted||over) return; if(k<2&&u7wrongNow()){ const w=opts.findIndex((o,i)=>!OK.includes(i)); if(w>=0){ opts[w].click(); await u7wait(u7kidMs()*2+400*SPEED); continue } } opts[ok].click(); await u7wait(600*SPEED+60) } }; auto();
  for(;;){ const {i,t}=await tapP; unpinHand();
    if(OK.includes(i)){ over=true; const early=phase==='ask'; if(early) u7stop(); SFX.chime(); burst(center(opts[i])); opts[i].classList.add('right'); sc.box.classList.remove('u7guide'); if(wrong===0) u7rec(sk,c,true); try{ await askP }catch(e){ if(e===ABORT) throw e } if(pr) await u7praise(pr,wrong===0); return wrong===0 }
    opts[i].classList.remove('nope'); void opts[i].offsetWidth; opts[i].classList.add('nope'); tapP=stamp(u7tapOnce(opts)); if(t<fbEnd||t-lastW<1500*Math.max(.05,SPEED)) continue; lastW=t;
    if(phase==='ask'){ u7stop(); try{ await askP }catch(e){ if(e===ABORT) throw e } tone(520,.12,'triangle',.08,0,700); await say('Listen!','Con nghe nhé!',{gap:120}); fbEnd=performance.now(); askP=asking().catch(e=>{ if(e===ABORT) throw e }); continue }
    if(phase==='fb') continue;   // a tap while Chồi is answering the last one: not counted
    boing(); wrong++; if(wrong===1) u7rec(sk,c,false); phase='fb';
    const L=lab&&lab[i]; if(L) await say(L[0],L[1],{gap:200}); if(again) await again();
    if(wrong===1){ if(retry) await say(retry[0],retry[1],{gap:150}) } else { opts[ok].classList.add('hint'); await pinHand(opts[ok]) }
    fbEnd=performance.now(); phase='wait' } }
/** tap every one of these (any order, or in order). onTap(el, n) may be async; it is awaited before the last one ends the task */
async function u7tapAll(els,onTap,{inOrder=false,kind='tap',think=false}={}){ const g=gate(); let n=0, busy=Promise.resolve(); const left=()=>els.filter(e=>!e.dataset.used);
  els.forEach(e=>{ delete e.dataset.used; e.dataset.live='1'; e.dataset.ok='1' }); RUN.gate=true;
  const stop=u7hint(()=>inOrder?left()[0]:left()[0],{kind,think,area:left});
  const h=e=>{ const t=e.currentTarget; if(t.dataset.used) return; e.stopPropagation(); if(inOrder&&t!==left()[0]){ t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); boing(); return }
    t.dataset.used='1'; delete t.dataset.live; n++; const k=n; busy=busy.then(()=>onTap&&onTap(t,k)).catch(()=>{}); if(!left().length) busy.then(()=>g.done()) };
  els.forEach(e=>e.addEventListener('click',h));
  if(AUTO) (async()=>{ for(;;){ await u7wait(u7kidMs()); const t=left()[0]; if(!t||!RUN||RUN.aborted) return; t.click() } })();
  try{ await g.p }finally{ stop(); els.forEach(e=>{ e.removeEventListener('click',h); delete e.dataset.live }) } }
U7.lastW=-1e9; const u7burstW=()=>{ const now=performance.now(); if(now-U7.lastW<1500*Math.max(.05,SPEED)) return true; U7.lastW=now; return false };
const u7lab=(m,id)=>m?(Array.isArray(m)?m:m[id]):null;
/* lines the frame itself says (for voice/pending-unit7.json) */
U7.SIGN_T=[['Sign your book: trace your name, from the green dot!','Con ký tên lên cuốn sách nhé: tô tên mình, bắt đầu từ chấm xanh!'],['Sign your book: trace your name!','Con ký tên lên cuốn sách nhé: tô tên của con!'],['You wrote your name!','Con viết được tên mình rồi!']];
U7.COMMON=[['C','Listen!','Con nghe nhé!'],['C','Try again!','Con thử lại nhé!'],['C','Turn the page!','Con lật trang nhé!'],['C','Tap the microphone, and say it!','Con chạm vào micro rồi nói nhé!'],['C','Let’s say it together!','Mình cùng nói nhé!'],['C','Listen! That’s you!','Nghe này, giọng của con đấy!'],
  ['C','This is your name! Tap your name.','Đây là tên của con! Con chạm vào tên mình nhé.'],['C','Now tap your name!','Giờ con chạm vào tên mình nhé!'],['C','That is a friend’s name.','Đó là tên của một bạn khác.'],['C','You found your name!','Con tìm ra tên mình rồi!'],['C','You looked again, and found your name!','Con nhìn lại và tìm ra tên mình rồi!'],
  ['P','Hello! Hello!','Xin chào! Xin chào!'],['Lam','Hi! I’m Lam!','Chào bạn! Mình là Lam!'],['Na','Hi! I’m Na!','Chào bạn! Mình là Na!'],['Ben','Hi! I’m Ben!','Chào bạn! Mình là Ben!'],['C','Keep your finger on it. Hold, hold, hold!','Con giữ ngón tay thật lâu nhé. Giữ, giữ, giữ!'],
  ...[1,2,3,4,5,6,7,8,9,10].map(n=>['C',cap(W[n])+'.',cap(VI_N[n])+'.'])];
U7.COMMON.push(...[0,1,2].map(i=>['C',U7.SIGN_T[i][0],U7.SIGN_T[i][1]]));

U7.NAMEASK=['Now tap your name!','Giờ con chạm vào tên mình nhé!'];
U7.SIGN=U7.SIGN_T;
/* ---------------- the tasks of a Làm page ---------------- */
const U7X={};   // the task kinds of Unit 7 (u7-sach.js): how each one lists its lines and its steps
const U7W=[...W,'eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'], U7VN=[...VI_N,'mười một','mười hai','mười ba','mười bốn','mười lăm','mười sáu','mười bảy','mười tám','mười chín','hai mươi'];
const U7DO={
  /* tap one thing (or each of a few): {ids, each:{id:[en,vi]}, then:{id:[ops]}} */
  async tap(sc,D){ const els=D.ids.map(i=>sc.ids[i]).filter(Boolean); els.forEach(e=>e.classList.add('zoomme'));
    await u7tapAll(els,async t=>{ t.classList.remove('zoomme'); SFX.pop(); burst(center(t),{n:6}); const id=t.dataset.id; if(D.then&&D.then[id]) await u7anim(sc,D.then[id]); const L=D.each&&D.each[id]; if(L) await say(L[0],L[1],{who:L[2]||'C',q:false,gap:150}) },{inOrder:!!D.order}) },
  /* count: tap each one; the app counts aloud and the number shows. {ids, end:[en,vi]} */
  async count(sc,D){ const els=D.ids.map(i=>sc.ids[i]).filter(Boolean), t0=performance.now(); u7num(sc,0);
    await u7tapAll(els,async(t,n)=>{ t.classList.add('counted','u7pop'); tone(520+n*40,.1,'triangle',.1); u7num(sc,n); await say(cap(U7W[n])+'.',cap(U7VN[n])+'.',{gap:0,q:false,queue:true,react:true}) },{think:true});
    u7rec(D.sk,D.c||('count:'+els.length),true); await sleep(250) },
  /* pick: one right answer. {opts:[ids] | cards:[[art,label]…], ok, ask, lab, rounds:[{ok,ask,lab,pr,then}]} */
  async pick(sc,D){ let opts; if(D.cards){ const row=el(`<div class="u7row ${D.rowAt||''}"></div>`); opts=D.cards.map(([art,lb],i)=>{ const b=el(`<button class="u7opt ${D.optCls||''}" data-id="k${i}">${u7art(art)}</button>`); row.append(b); sc.ids['k'+i]=b; return b }); sc.pg.append(row) } else opts=D.opts.map(i=>sc.ids[i]);
    const rounds=D.rounds||[{...D,pre:null}];   // a single question: its 'pre' was already played by the page (Unit 3 found it played twice)
    opts.forEach(o=>{ delete o.dataset.used; o.classList.remove('counted','used','zoomme') }); if(D.ring) opts.forEach(o=>{ if(!/^zm/.test(o.dataset.id||'')) o.classList.add('ring') });
    for(const R of rounds){ if(R.pre) await u7anim(sc,R.pre);
      const ok=typeof R.ok==='number'?R.ok:(D.opts||[]).indexOf(R.ok); const first=await u7pick(sc,opts,ok,R.ask,{lab:R.lab||D.lab,sk:R.sk||D.sk,c:R.c||D.c,pr:R.pr,again:R.replay&&R.pre?()=>u7anim(sc,R.pre):null,oks:R.oks?R.oks.map(x=>typeof x==='number'?x:(D.opts||[]).indexOf(x)):null});
      if(R.then) await u7anim(sc,R.then); if(rounds.length>1){ await sleep(350); opts.forEach(o=>o.classList.remove('right','hint')) } }
    if(D.cards&&!D.keep) sc.pg.querySelector('.u7row').remove() },
  /* drag: each thing to its place. {items:[[id,zoneId]…], bad:[en,vi] | {id:[en,vi]}, snapTo:{zoneId:[x,b]}} */
  async drag(sc,D){ const items=D.items.map(([i])=>sc.ids[i]), want=t=>sc.ids[D.items.find(([i])=>i===t.dataset.id)[1]], zones=[...new Set(D.items.map(([,z])=>z).concat(D.zones||[]))].map(z=>sc.ids[z]);
    let wrong=0, left=items.length; const g=gate(), cnt={};
    const put=async(t,z)=>{ if(z!==want(t)){ if(u7burstW()){ t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); return false } wrong++; if(wrong===1) u7rec(D.sk,D.c,false); if(wrong>=2) want(t).classList.add('hint'); t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); boing(); const L=u7lab(D.bad,t.dataset.id); if(L) say(L[0],L[1],{gap:0,q:false,react:true}).catch(()=>{}); return false }
      t.dataset.used='1'; sc.box.classList.remove('u7guide'); z.classList.remove('hint'); const zi=z.dataset.id, k=cnt[zi]=(cnt[zi]||0)+1, sp=D.spread==null?4:D.spread, zp=u7pos(z), zw=parseFloat(z.style.width)||10, tw=parseFloat(t.style.width)||6;
      const at=D.at&&D.at[t.dataset.id]; setOff(t,0,0); await u7mv(t,at?at[0]:zp.x+(D.stack?0:((k-1)%3-1)*sp),at?at[1]:zp.b+(D.lift==null?zw*.18:D.lift)+(D.stack?(k-1)*D.stack:Math.floor((k-1)/3)*sp*.9),320,{arc:4}); t.style.zIndex=3; SFX.pop(); if(D.onPut&&D.onPut[t.dataset.id]) await u7anim(sc,D.onPut[t.dataset.id]); left--; if(!left) g.done(); return true };
    holdPlace(sc.box,items,()=>zones,{put,want}); items.forEach(t=>{ t.dataset.live='1' });
    const hh=u7hint(()=>items.find(x=>!x.dataset.used),{kind:'place',zones:D.think?()=>zones:null,to:t=>want(t)});
    if(AUTO) (async()=>{ for(const t of items){ await u7wait(u7kidMs()); if(!RUN||RUN.aborted) return; if(u7wrongNow()){ const wz=zones.find(z=>z!==want(t)); if(wz){ t.click(); await u7wait(160); wz.click(); await u7wait(700*SPEED+200) } } t.click(); await u7wait(160); want(t).click(); await u7wait(520*SPEED+120) }
      let over=false; g.p.then(()=>{ over=true },()=>{ over=true });   // keep at it while a real finger may be moving things too (the tapping test)
      for(let n=0;n<300&&!over;n++){ await u7wait(u7kidMs()+300*SPEED); if(!RUN||RUN.aborted||over) return; const t=items.find(x=>!x.dataset.used); if(t){ t.click(); await u7wait(160); want(t).click() } } })();
    try{ await g.p }finally{ hh(); items.forEach(t=>{ delete t.dataset.live; delete t.dataset.hold; delete t.dataset.used }); zones.forEach(z=>delete z.dataset.zone) } if(wrong===0) u7rec(D.sk,D.c,true); RUN.u7.first=wrong===0 },
  /* share fairly between two plates: {items:[ids], plates:[idA,idB], names:[[en,vi],[en,vi]]} */
  async share(sc,D){ const items=D.items.map(i=>sc.ids[i]), plates=D.plates.map(i=>sc.ids[i]), where=new Map(), half=items.length/2; let tries=0; const g=gate();
    const tags=plates.map((p,i)=>{ const t=el(`<div class="u7num" style="position:absolute;right:auto;top:auto;left:${u7pos(p).x}%;bottom:${u7pos(p).b+(D.numUp||24)}%;translate:-50% 0;min-width:9cqh;height:9cqh;font-size:6cqh">0</div>`); sc.box.append(t); return t });
    const count=i=>[...where.values()].filter(v=>v===i).length, upd=()=>tags.forEach((t,i)=>{ t.textContent=count(i) });
    const put=async(t,z)=>{ const i=plates.indexOf(z); if(i<0) return false; where.set(t,i); const k=count(i)-1, zp=u7pos(z), sp=D.spread||3.6; setOff(t,0,0); await u7mv(t,zp.x+((k%3)-1)*sp,zp.b+(D.lift||5)+Math.floor(k/3)*sp*.8,280,{arc:4}); SFX.pop(); upd();
      if(where.size===items.length){ const a=count(0), b=count(1); if(a===b) g.done(); else { tries++; boing(); const more=a>b?0:1, N=D.names; say(...u7shareLine(N,more),{gap:0,q:true,react:true}).catch(()=>{}) } } return true };
    holdPlace(sc.box,items,()=>plates,{put}); items.forEach(t=>{ t.dataset.live='1' });
    const hh=u7hint(()=>items.find(x=>!where.has(x)),{kind:'place',zones:()=>plates});
    if(AUTO) (async()=>{ const bad=u7wrongNow(); for(const [k,t] of items.entries()){ await u7wait(u7kidMs()); if(!RUN||RUN.aborted) return; t.click(); await u7wait(160); plates[bad&&k===items.length-1?(k+1)%2:k%2].click(); await u7wait(420*SPEED+120) }
      if(bad){ await u7wait(u7kidMs()+2500*SPEED); const more=count(0)>count(1)?0:1, t=items.find(x=>where.get(x)===more); if(t){ t.click(); await u7wait(160); plates[1-more].click() } }
      // keep at it until the two sides are the same (a real finger may be moving things at the same time: the tapping test)
      let over=false; g.p.then(()=>{ over=true },()=>{ over=true });
      for(let n=0;n<300&&!over;n++){ await u7wait(u7kidMs()+300*SPEED); if(!RUN||RUN.aborted||over) return; const un=items.find(x=>!where.has(x));
        if(un){ un.click(); await u7wait(160); plates[count(0)<=count(1)?0:1].click(); continue }
        const a=count(0), b=count(1); if(a!==b){ const more=a>b?0:1, t=items.find(x=>where.get(x)===more); if(t){ t.click(); await u7wait(160); plates[1-more].click() } } } })();
    try{ await g.p }finally{ hh(); items.forEach(t=>{ delete t.dataset.live; delete t.dataset.hold }); plates.forEach(z=>delete z.dataset.zone) } u7rec(D.sk,D.c||'share',tries===0); RUN.u7.first=tries===0 },
  /* trace: move a finger along a line, a curve, a zigzag, a circle. {path:[[x,y]…] in % of the box (y from the top), mover:id, col} */
  async trace(sc,D){ const pts=u7path(D.path,D.smooth!==false), N=pts.length-1, box=sc.box, mover=D.mover&&sc.ids[D.mover], S2=p=>`${(p[0]*2).toFixed(1)},${(p[1]*1.4).toFixed(1)}`;
    const svg=el(`<svg class="u7trace" viewBox="0 0 200 140"><polyline class="gd0" points="${pts.map(S2).join(' ')}"/><polyline class="gd" points="${pts.map(S2).join(' ')}"/><polyline class="ln0" points=""/><polyline class="ln" style="--tc:${D.col||'#E8607E'}" points=""/></svg>`); box.append(svg);
    const st=el(`<div class="u7start" style="left:${pts[0][0]}%;top:${pts[0][1]}%"></div>`); box.append(st); const l0=$('.ln0',svg), l1=$('.ln',svg); let k=0, drawing=false, strays=0; const g=gate();
    const place=()=>{ const s=pts.slice(0,k+1).map(S2).join(' '); l0.setAttribute('points',s); l1.setAttribute('points',s); st.style.left=pts[k][0]+'%'; st.style.top=pts[k][1]+'%'; if(mover){ mover.style.left=pts[k][0]+(D.dx||0)+'%'; mover.style.bottom=(100-pts[k][1])+(D.dy||0)+'%' } };
    const at=e=>{ const r=box.getBoundingClientRect(); return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100] };
    const near=(p,q,tol)=>Math.hypot((p[0]-q[0])*2,(p[1]-q[1])*1.4)<tol;
    const move=e=>{ if(!drawing||k>=N) return; const p=at(e); let adv=false; for(let j=Math.min(N,k+6);j>k;j--){ if(near(p,pts[j],15)){ k=j; adv=true; break } } if(adv){ place(); if(k%4===0) tone(500+k*6,.04,'sine',.03); if(k>=N) g.done() } };
    const dn=e=>{ const p=at(e); if(near(p,pts[k],26)){ drawing=true; try{ box.setPointerCapture(e.pointerId) }catch(_){} move(e) } else { strays++; hh.wrong&&hh.wrong() } };
    const up=()=>{ drawing=false }; box.addEventListener('pointerdown',dn); box.addEventListener('pointermove',move); box.addEventListener('pointerup',up); box.addEventListener('pointercancel',up); st.dataset.live='1';
    // the helping hand: it draws along the line (from the fourth time on: with the child, to the end)
    let hn=0, ht=null, hstop=false; const fresh=!touchKnown('trace'); const plan=fresh?HELP_MS.new:HELP_MS.known;
    const showH=async()=>{ if(hstop||AUTO) return; const step=hn++; const r=box.getBoundingClientRect(), P=j=>({x:r.left+pts[j][0]/100*r.width,y:r.top+pts[j][1]/100*r.height}); try{ await Hand.moveTo(P(k),450); for(let j=k;j<=N&&!hstop&&!drawing;j+=2){ await Hand.moveTo(P(j),70*(step?1.6:1)); if(fresh&&step>=3){ k=j; place() } } if(fresh&&step>=3&&!hstop&&!drawing){ k=N; place(); g.done() } }catch(e){} Hand.hide(); arm() };
    const arm=()=>{ clearTimeout(ht); if(!hstop) ht=setTimeout(showH,plan[Math.min(hn,plan.length-1)]*SPEED) }; const hh={wrong:()=>{ clearTimeout(ht); showH() }}; const onD=()=>{ arm() }; addEventListener('pointerdown',onD,true); arm();
    if(AUTO) (async()=>{ await u7wait(u7kidMs()); const T=HASH==='auto'?5:Math.max(30,1700*SPEED/N); for(;k<N;){ if(!RUN||RUN.aborted) return; k++; place(); await u7wait(T) } g.done() })();
    try{ await g.p }finally{ hstop=true; clearTimeout(ht); removeEventListener('pointerdown',onD,true); Hand.hide(); box.removeEventListener('pointerdown',dn); box.removeEventListener('pointermove',move); box.removeEventListener('pointerup',up); box.removeEventListener('pointercancel',up) }
    touchLearned('trace'); st.remove(); $('.gd',svg).remove(); $('.gd0',svg).remove(); if(!D.keepLine){ svg.animate([{opacity:1},{opacity:0}],{duration:u7ms(600),delay:u7ms(500),fill:'forwards'}) } SFX.chime(); u7rec(D.sk,D.c||'trace',strays<3) },
  /* hold: press and hold one thing. {id, ms} */
  async hold(sc,D){ const t=sc.ids[D.id]; t.classList.add('zoomme'); const a=AUTO; if(a) setTimeout(()=>{},0); await holdOn(t,D.ms||1500); t.classList.remove('zoomme') },
  /* mic: say it like a friend; the app plays the child's voice back. {who, model:[en,vi], kws, x, b} */
  async mic(sc,D){ const spoken=u7clean(isVi()?D.model[1]:D.model[0]).replace(/[“”]/g,''), x=D.x||50, b=D.b||56;
    const words=el(`<div class="u7words" style="left:${x}%;bottom:${b}%">${spoken.split(' ').map(w=>`<span>${esc(w)}</span>`).join(' ')}</div>`); sc.box.append(words);
    const lightUp=()=>{ const sp=[...words.children]; sp.forEach(s=>s.classList.remove('on')); const per=u7estMs(spoken,isVi()?'vi':'en',1)/sp.length; sp.forEach((s,i)=>setTimeout(()=>s.classList.add('on'),(150+i*per)*SPEED)) };
    const mic=el(`<button class="mic u7mic tp-mic" style="left:${x}%;bottom:${Math.max(3,b-26)}%" aria-label="Micro">${ICON.mic}</button>`); sc.box.append(mic);
    if(!D.quiet) await say('Tap the microphone, and say it!','Con chạm vào micro rồi nói nhé!',{q:true}); const a=AUTO; if(a) setTimeout(()=>{ if(mic.dataset.live) mic.click() },u7kidMs()+200);
    AUTO=false; let T={}; try{ T=await micTurn(mic,D.ms||3600) }finally{ AUTO=a } mic.classList.add('idle');
    const r=T.r||null, heard=T.heard||null;
    if(!(r&&r.voiced)){ await say('Let’s say it together!','Mình cùng nói nhé!',{gap:150}); lightUp(); await say(D.model[0],D.model[1],{q:false,who:D.who||'C'}) }
    else { const matched=heardMatch(heard,D.kws||[]), id=D.clip||('u7s'+Date.now()); D.got=id; S.speaks.push({s:D.sk||'L2.E.LS.03',d:today(),lang:S.lang,text:spoken,voiced:true,heard:heard?heard[0]:null,matched:matched?true:(heard?false:null),clip:id}); save(); putClip(id,r.blob);
      SFX.chime(); await say(matched&&D.who?`You said it, just like ${D.who}!`:'Listen! That’s you!',matched&&D.who?`Con nói giống hệt ${D.who}!`:'Nghe này, giọng của con đấy!',{gap:150}); try{ Music.level(.15) }catch(e){} await playBlob(r.blob); try{ Music.level(1) }catch(e){} }
    mic.remove(); words.remove() },
  /* body: something the child does away from the screen (clap, jump, touch your toes): no tap; the app waits a few seconds. {ms, anim} */
  async body(sc,D){ const ms=D.ms||4500, w=el(`<div class="u7body"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#fff" stroke="#3A1B49" stroke-width="3"/><circle class="pr" cx="24" cy="24" r="21"/><circle cx="24" cy="15" r="5" fill="#3A1B49"/><path d="M24 20 V32 M14 24 L24 22 L34 24 M24 32 L18 40 M24 32 L30 40" fill="none" stroke="#3A1B49" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`); sc.box.append(w);
    $('.pr',w).animate([{strokeDashoffset:132},{strokeDashoffset:0}],{duration:u7ms(ms),fill:'forwards'}); const A=D.anim?u7anim(sc,D.anim):null; await sleep(ms); if(A) await A; w.remove(); SFX.ding() },
  /* seq: a two-step instruction: tap the first thing, then the second. {steps:[id,id], first:[en,vi]} */
  async seq(sc,D){ const els=D.steps.map(i=>sc.ids[i]), all=(D.all||D.steps).map(i=>sc.ids[i]); let wrong=0, k=0; const g=gate(); all.forEach(e=>{ e.dataset.live='1' }); els.forEach(e=>e.dataset.ok='1'); RUN.gate=true;
    const hh=u7hint(()=>null,{think:true,area:()=>all});
    const h=async e=>{ const t=e.currentTarget; e.stopPropagation(); if(t===els[k]){ t.classList.add('right'); SFX.ding(); burst(center(t),{n:6}); k++; if(D.thenStep&&D.thenStep[k-1]) await u7anim(sc,D.thenStep[k-1]); if(k>=els.length) g.done(); return }
      t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); if(SAYN) return; if(u7burstW()) return; boing(); wrong++; if(wrong===1) u7rec(D.sk,D.c||'twostep',false); const F=k===0?D.first:(k===1?D.second:(D.third||D.second)); if(F) say(F[0],F[1],{gap:0,q:true,react:true}).catch(()=>{}); if(wrong>=2){ els[k].classList.add('hint'); pinHand(els[k]) } };
    all.forEach(e=>e.addEventListener('click',h));
    if(AUTO) (async()=>{ await u7wait(u7kidMs()); if(u7wrongNow()&&els[1]){ els[1].click(); await u7wait(u7kidMs()+1800*SPEED) } for(const t of els){ if(!RUN||RUN.aborted) return; t.click(); await u7wait(u7kidMs()) } })();
    try{ await g.p }finally{ hh(); unpinHand(); all.forEach(e=>{ e.removeEventListener('click',h); delete e.dataset.live }) } if(wrong===0) u7rec(D.sk,D.c||'twostep',true); RUN.u7.first=wrong===0 },
  /* give: count out so many (NUM.10). The child moves things to one place and rings the bell at the right number. {items, zone, n, bell, few:[en,vi], many:[en,vi]} */
  async give(sc,D){ const items=D.items.map(i=>sc.ids[i]), zone=sc.ids[D.zone], bell=sc.ids[D.bell], n=D.n, g=gate(); let cnt=0, wrong=0, over=false; u7num(sc,0);
    const bad=L=>{ if(u7burstW()) return; wrong++; if(wrong===1) u7rec(D.sk,D.c||('give:'+n),false); boing(); if(L) say(L[0],L[1],{gap:0,q:true,react:true}).catch(()=>{}) };
    const put=async(t,z)=>{ if(z!==zone||t.dataset.used||over) return false; if(cnt>=n){ t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); bad(D.many); if(wrong>=2){ bell.classList.add('hint'); pinHand(bell) } return false }
      t.dataset.used='1'; delete t.dataset.live; cnt++; const k=cnt-1, zp=u7pos(z), sp=D.spread||5.2, per=D.per||5; setOff(t,0,0); await u7mv(t,zp.x+((k%per)-(per-1)/2)*sp,zp.b+(D.lift==null?3:D.lift)+Math.floor(k/per)*(D.rowUp||5),300,{arc:4}); t.style.zIndex=3; SFX.pop(); tone(520+cnt*40,.1,'triangle',.1); u7num(sc,cnt); say(cap(W[cnt])+'.',cap(VI_N[cnt])+'.',{gap:0,q:false,queue:true,react:true}).catch(()=>{}); if(cnt>=n) arm(); return true };
    holdPlace(sc.box,items,()=>[zone],{put}); items.forEach(t=>{ t.dataset.live='1' }); bell.dataset.live='1'; bell.dataset.ok='1';
    let hh=u7hint(()=>items.find(x=>!x.dataset.used),{kind:'place',to:()=>zone}); const arm=()=>{ hh(); hh=u7hint(()=>bell,{kind:'tap'}) };
    const ring=e=>{ e.stopPropagation(); if(over) return; bell.classList.remove('u7hop'); void bell.offsetWidth; bell.classList.add('u7hop'); if(cnt===n){ over=true; SFX.bell(); burst(center(bell)); bell.classList.remove('hint'); unpinHand(); g.done(); return } SFX.tick(); bad(D.few); if(wrong>=2){ const t=items.find(x=>!x.dataset.used); if(t){ t.classList.add('hint'); setTimeout(()=>t.classList.remove('hint'),2500) } } };
    bell.addEventListener('click',ring);
    if(AUTO) (async()=>{ await u7wait(u7kidMs()); if(u7wrongNow()){ bell.click(); await u7wait(u7kidMs()+1700*SPEED) }
      for(let q=0;q<400&&!over;q++){ if(!RUN||RUN.aborted) return; if(cnt<n){ const t=items.find(x=>!x.dataset.used); if(t){ t.click(); await u7wait(160); zone.click(); await u7wait(420*SPEED+140) } } else { bell.click(); await u7wait(u7kidMs()+200) } } })();
    try{ await g.p }finally{ hh(); unpinHand(); bell.removeEventListener('click',ring); delete bell.dataset.live; items.forEach(t=>{ delete t.dataset.live; delete t.dataset.hold; delete t.dataset.used }); delete zone.dataset.zone } if(wrong===0) u7rec(D.sk,D.c||('give:'+n),true); RUN.u7.first=wrong===0; u7num(sc,null) },
  /* order: tap the things in this order (count backwards, numerals in order, first-then-last). {ids (in the right order), each:{id:[en,vi,who]}, then:{id:[ops]}, bad:[en,vi]} */
  async order(sc,D){ const els=D.ids.map(i=>sc.ids[i]), g=gate(); let k=0, wrong=0, busy=Promise.resolve(); els.forEach(e=>{ e.dataset.live='1'; e.dataset.ok='1' }); RUN.gate=true;
    const stop=u7hint(()=>els[k],{kind:'tap',think:true,area:()=>els.slice(k)});
    const h=e=>{ const t=e.currentTarget; if(t.dataset.used) return; e.stopPropagation();
      if(t!==els[k]){ t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); if(u7burstW()) return; boing(); wrong++; if(wrong===1) u7rec(D.sk,D.c||'order',false); if(D.bad) say(D.bad[0],D.bad[1],{gap:0,q:true,react:true}).catch(()=>{}); if(wrong>=2){ els[k].classList.add('hint'); pinHand(els[k]) } return }
      t.dataset.used='1'; delete t.dataset.live; t.classList.remove('hint'); unpinHand(); t.classList.add('counted'); SFX.pop(); burst(center(t),{n:6}); const id=t.dataset.id, my=k; k++;
      busy=busy.then(async()=>{ const L=D.each&&D.each[id]; if(L) await say(L[0],L[1],{who:L[2]||'C',gap:0,q:false,queue:true,react:true}); if(D.then&&D.then[id]) await u7anim(sc,D.then[id]) }).catch(()=>{}); if(k>=els.length) busy.then(()=>g.done()) };
    els.forEach(e=>e.addEventListener('click',h));
    if(AUTO) (async()=>{ await u7wait(u7kidMs()); if(u7wrongNow()&&els.length>1){ els[els.length-1].click(); await u7wait(u7kidMs()+1700*SPEED) } for(let q=0;q<400&&k<els.length;q++){ if(!RUN||RUN.aborted) return; els[k].click(); await u7wait(u7kidMs()) } })();
    try{ await g.p }finally{ stop(); unpinHand(); els.forEach(e=>{ e.removeEventListener('click',h); delete e.dataset.live; if(!D.keepMark) e.classList.remove('counted') }) } if(wrong===0) u7rec(D.sk,D.c||'order',true); RUN.u7.first=wrong===0 },
  /* sign: the child's whole name, letter by letter (WR.07: Unit 5 grew the signature from the first letter to the whole name, Unit 6 kept it whole; phiếu #27: Unit 7 too),
     on a card. The first letter a capital, the others small, no marks (Ánh → Anh), at most 6 letters. Chồi never reads the name. {at, size} */
  async sign(sc,D){ const me=(S.child&&S.child.name||'Bin').trim(), LT=u7nameLetters(me).slice(0,6), N=LT.length, n=u7S().signs||0;
    const k=Math.min(D.size||.56,150/(62*N)), adv=62*k/2, [cx,cy]=D.at||[50,34], x0=cx-adv*(N-1)/2, cut=LT[N-1].i+1;
    const card=el(`<div class="u7signcard" style="left:${cx}%;top:${cy}%;width:${Math.max(34,adv*N+14).toFixed(1)}%"><b><span>${esc(me.slice(0,cut))}</span>${esc(me.slice(cut))}</b></div>`); card.dataset.on='*'; sc.box.append(card);
    const ask=n===0?U7.SIGN[0]:U7.SIGN[1]; RUN.qfn=()=>say(ask[0],ask[1],{replay:true}); await say(ask[0],ask[1],{q:true});
    for(const [j,L] of LT.entries()){ const G=u7chu(L.ch)||u7chu('B'), M=p=>[x0+adv*j+(p[0]-50)*k/2,cy+(p[1]-58)*k/1.4];
      for(const st of G){ chk(); await U7DO.trace(sc,{path:st.p.map(M),smooth:!!st.s,col:'#C2315A',keepLine:1}); await sleep(160) } }
    u7rec('L2.E.WR.07','name:all',true); u7S().signs=n+1; save() ; await u7praise(U7.SIGN[2],true) },
  /* name: find your own name in print (PH.04). Chồi never reads the name. {others:[names]} */
  async name(sc,D){ const me=(S.child&&S.child.name||'Bin').trim(), first=!u7S().names, pool=(D.others||['Lam','Polly','Ben','Na']).filter(n=>n.toLowerCase()!==me.toLowerCase()), names=first?[me]:shuffle([me,...shuffle(pool).slice(0,2)]);
    const row=el('<div class="u7row top"></div>'); const opts=names.map(n=>{ const b=el(`<button class="u7opt wide u7name">${esc(n)}</button>`); row.append(b); return b }); sc.pg.append(row);
    const ok=names.indexOf(me); if(first) opts[ok].classList.add('zoomme');
    const ask=first?['This is your name! Tap your name.','Đây là tên của con! Con chạm vào tên mình nhé.']:U7.NAMEASK;
    await u7pick(sc,opts,ok,ask,{sk:'L2.E.PH.04',c:'name',lab:names.map(()=>['That is a friend’s name.','Đó là tên của một bạn khác.']),pr:['You found your name!','Con tìm ra tên mình rồi!']});
    u7S().names=(u7S().names||0)+1; save(); row.remove() },
};
/** points of a path: a few given points, made round (smooth) and cut into small steps */
function u7path(P,smooth){ let pts=P.map(p=>p.slice());
  if(smooth) for(let r=0;r<3;r++){ const q=[pts[0]]; for(let i=0;i<pts.length-1;i++){ const a=pts[i], b=pts[i+1]; q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]) } q.push(pts[pts.length-1]); pts=q }
  const out=[pts[0]]; for(let i=1;i<pts.length;i++){ const a=out[out.length-1], b=pts[i], d=Math.hypot((b[0]-a[0])*2,(b[1]-a[1])*1.4), n=Math.max(1,Math.round(d/3.2)); for(let j=1;j<=n;j++) out.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]) } return out }

/* ---------------- pages and chapters ---------------- */
/** a page keeps the place, the friends and the things of the page before, unless it says otherwise (cast / props replace; cast2 / props2 add or change by id; rm takes away) */
function u7resolve(L,i){ let bg=null, cast=[], props=[], dark=false;
  for(let k=0;k<=i;k++){ const P=L.pages[k]; if(P.bg){ if(P.bg!==bg&&!P.keep){ props=[] } bg=P.bg } if(P.cast) cast=P.cast.slice(); if(P.props) props=P.props.slice(); if('dark' in P) dark=P.dark;
    const idOf=c=>(c[3]&&c[3].id)||String(c[0]).toLowerCase();
    for(const c of P.cast2||[]){ const j=cast.findIndex(x=>idOf(x)===idOf(c)); if(j>=0) cast[j]=c; else cast.push(c) }
    for(const p of P.props2||[]){ const j=props.findIndex(x=>x[0]===p[0]); if(j>=0) props[j]=p; else props.push(p) }
    if(P.rm){ cast=cast.filter(c=>!P.rm.includes(idOf(c))); props=props.filter(p=>!P.rm.includes(p[0])) }
    if(k<i&&P.end){ for(const [id,x,b,o] of P.end){ const j=cast.findIndex(c=>idOf(c)===id); if(j>=0){ const c=cast[j].slice(); if(x!=null) c[1]=x; if(b!=null) c[2]=b; c[3]={...(c[3]||{}),...(o||{})}; cast[j]=c } else { const q=props.findIndex(p=>p[0]===id); if(q>=0){ const p=props[q].slice(); if(x!=null) p[2]=x; if(b!=null) p[3]=b; p[5]={...(p[5]||{}),...(o||{})}; if(o&&o.art) p[1]=o.art; if(o&&o.hide===false) delete p[5].hide; props[q]=p } } } } }
  return {...L.pages[i],bg,cast,props,dark} }
const U7KIND={doc:['Read','Đọc'],xem:['Watch','Xem'],lam:['Do','Làm']};
async function u7page(L,i,old){ const P=u7resolve(L,i), sc=u7scene(P); RUN.u7.pg=i; RUN.u7.sc=sc; RUN.step=i; RUN.gate=false; RUN.qs=[]; RUN.qfn=null; unpinHand(); Hand.hide();
  $('.u7no',sc.pg).textContent=(i+1)+' / '+L.pages.length; if(U7.TRIAL&&U7.q.get('nhan')!=='0') sc.pg.append(el(`<i class="u7kind">${U7KIND[P.t][1]}</i>`));
  u7log({ev:'page',t:P.t,n:i,title:P.n||''}); setCaption('',''); const c=$('#caption'); if(c) c.innerHTML='';
  await u7show(sc,old);
  let un=null; if(u7RM()&&(P.t==='xem'||P.funny)) un=calmScene(sc.box);
  try{
    if(P.go&&!FAST){ const kids=Object.values(sc.ids).filter(e=>e.classList.contains('skid')&&!e.classList.contains('hide')); await Promise.all(kids.map((e,j)=>{ const p=u7pos(e); e.style.left=(-12-j*9)+'%'; const stop=stepsOn(e,'phai'); return u7mv(e,p.x,p.b,900+j*120,{ease:'linear'}).then(()=>stop()) })) }
    if(P.pre) await u7anim(sc,P.pre);
    for(const l of P.say||[]) await say(l[1],l[2],{who:l[0],q:false});
    if(P.anim) await u7anim(sc,P.anim);
    if(P.station){ const st=u7S(); (st.seen=st.seen||{})[P.station]=1 }
    if(P.do&&P.opt&&!(await u7star(sc,P))){ if(un) un(); un=null; return sc }   // a challenge page: the child turned the page instead
    if(P.do){ const D=P.do, steps=Array.isArray(D)?D:[D];
      for(const d of steps){ RUN.u7.first=true; if(d.pre) await u7anim(sc,d.pre); if(d.cmd){ RUN.qfn=()=>say(d.cmd[0],d.cmd[1],{replay:true}); await say(d.cmd[0],d.cmd[1],{q:true}) } RUN.gate=true; turn('kid'); sc.box.classList.add('u7busy');
        try{ await U7DO[d.k](sc,d,P) }finally{ sc.box.classList.remove('u7busy') } turn(null);
        if(d.then&&Array.isArray(d.then)&&!(d.k==='tap'||d.k==='pick'||d.k==='order')) await u7anim(sc,d.then);
        if(d.done) await u7anim(sc,d.done); if(d.pr) await u7praise(d.pr,RUN.u7.first!==false); if(d.end) for(const l of d.end) await say(l[1],l[2],{who:l[0],q:false}) } }
    if(P.do&&P.opt) await u7badge(sc,P);
    if(P.after) await u7anim(sc,P.after);
  }finally{ if(un) un() }
  await u7turn(sc); return sc }
/** the recorded voice of Unit 7 (voice/<lang>.json, groups u7-chung and u7-man<li>): the index first (the trial never asks for it
    otherwise), then the shared lines and the first file of the chapter; the rest of the chapter loads while the child plays (phiếu #8b) */
async function u7voice(li){ if(FAST||HASH==='time'||(inDev()&&DEV.mute)) return; try{ const set=vSet(isVi()?'vi':'en'); VOICE.active=set;
    await Promise.race([voiceInit(set),rawWait(6000)]); const P=(VOICE.idx[set]||{}).p; if(!P||!P['u7-man'+li]) return;
    const need=[...new Set([...(P['u7-chung']||[]),...P['u7-man'+li].slice(0,1)])], rest=[...P['u7-man'+li].slice(1),...(P['u7-man'+(li+1)]||[]).slice(0,1)];
    await Promise.race([vFetchList(set,need),rawWait(8000)]); vFetchList(set,rest) }catch(e){} }
/** is the whole chapter recorded? (then it plays the recordings; else the device voice reads all of it: never a mix) */
function u7allRecorded(L){ try{ const set=vSet(isVi()?'vi':'en'); if(!VOICE.idx[set]) return false; const lines=u7lines(L); return lines.length>0&&lines.every(l=>!!vEntry(set,u7clean(isVi()?l.vi:l.en),false,l.who&&l.who!=='C'&&l.who!=='P'?l.who:false)) }catch(e){ return false } }
/** every line of a chapter: [{who,en,vi}] (also used to write voice/pending-unit7.json and the pages in docs/) */
/* lines put together while playing (also listed by u7lines, for the recorded voice; voice/tools/cau_ghep.py looks for these two patterns) */
const u7shareLine=(N,more)=>[`${N[more][0]} has more. That is not fair! Move one to ${N[1-more][0]}.`,`${N[more][1]} có nhiều hơn. Chưa đều! Con chuyển một cái sang cho ${N[1-more][1]} nhé.`];
const u7likeLine=who=>[`You said it, just like ${who}!`,`Con nói giống hệt ${who}!`];   // the app says: `You said it, just like ${D.who}!`
function u7lines(L){ if(L.build) L.build(L,true); const out=[], add=(who,en,vi)=>{ if(en) out.push({who:who||'C',en:u7clean(en),vi:u7clean(vi||'')}) }, ops=a=>{ for(const o of a||[]){ if(o[0]==='say') add(o[1],o[2],o[3]); if(o[0]==='par'||o[0]==='seq') ops(o[1]) } };
  const pair=(p,who)=>{ if(p) add(who,p[0],p[1]) };
  for(const P of L.pages){ (P.say||[]).forEach(l=>add(l[0],l[1],l[2])); ops(P.pre); ops(P.anim); ops(P.after);
    for(const d of P.do?(Array.isArray(P.do)?P.do:[P.do]):[]){ pair(d.cmd); ops(d.pre); ops(Array.isArray(d.then)?d.then:null); ops(d.done); pair(d.pr); if(d.pr&&d.pr[0].startsWith('You ')) pair(again(d.pr)); (d.end||[]).forEach(l=>add(l[0],l[1],l[2])); pair(d.ask); pair(d.first); pair(d.second); pair(d.third); pair(d.few); pair(d.many);
      for(const R of d.rounds||[]){ pair(R.ask); pair(R.pr); if(R.pr&&R.pr[0].startsWith('You ')) pair(again(R.pr)); ops(R.pre); ops(R.then); (R.lab||[]).forEach(x=>pair(x)) }
      (d.lab||[]).forEach(x=>pair(x)); if(d.bad) (Array.isArray(d.bad)?[d.bad]:Object.values(d.bad)).forEach(x=>pair(x));
      Object.values(d.each||{}).forEach(x=>add(x[2],x[0],x[1])); Object.values(d.then&&!Array.isArray(d.then)?d.then:{}).forEach(ops); Object.values(d.onPut||{}).forEach(ops); (d.thenStep||[]).forEach(ops); if(d.model) add(d.who,d.model[0],d.model[1]); if(d.k==='share'&&d.names) for(const m of [0,1]){ const J=u7shareLine(d.names,m); add('C',J[0],J[1]) } if(d.k==='mic'&&d.who&&d.model){ const J=u7likeLine(d.who); add('C',J[0],J[1]) } if(d.anim) ops(d.anim); if(U7X[d.k]&&U7X[d.k].lines) U7X[d.k].lines(d,add) }
    if(P.opt){ pair(U7.STAR[0]); pair(U7.STAR[1]) } }
  if(L.clue) add('C',L.clue[1],L.clue[2]); const R=U7.RW&&U7.RW[U7.L.indexOf(L)]; if(R){ pair(R.cmd); pair(R.pr) } if(L.bye) L.bye.forEach(l=>add(l[0],l[1],l[2])); if(L.build) L.build(L);
  return out }
/** the lines of a chapter in the order they are said, with every thing the child does in between: [{t,n,ev:[{k:'say',role,who,en,vi}|{k:'act',what}]}]
    (roles: story · cmd · praise · echo (Polly repeats a word) · react (said only after a wrong answer)). Used by tools/u7/kiem_cau.py and tools/u7/xuat.py */
function u7walk(L,all){ if(L.build) L.build(L,all); const pages=[];
  L.pages.forEach((P0,i)=>{ const P=u7resolve(L,i), ev=[]; const echo=(who,en)=>who==='P'&&u7clean(en).split(/\s+/).length<=4;
    const add=(role,who,en,vi)=>{ if(en) ev.push({k:'say',role:role==='story'&&echo(who,en)?'echo':role,who:who||'C',en:u7clean(en),vi:u7clean(vi||'')}) }, act=what=>ev.push({k:'act',what});
    const ops=(a,role='story')=>{ for(const o of a||[]){ if(o[0]==='say') add(role,o[1],o[2],o[3]); if(o[0]==='par'||o[0]==='seq') ops(o[1],role) } }, pair=(role,p,who)=>{ if(p) add(role,who,p[0],p[1]) };
    ops(P.pre); (P.say||[]).forEach(l=>add('story',l[0],l[1],l[2])); ops(P.anim); if(P.opt&&P.do){ pair('cmd',U7.STAR[0]); act('chạm ngôi sao thử thách (hoặc lật trang để bỏ qua)') }
    for(const d of P.do?(Array.isArray(P.do)?P.do:[P.do]):[]){ ops(d.pre); pair('cmd',d.cmd);
      if(d.k==='tap'||d.k==='order'){ if(d.bad) pair('react',d.bad); for(const id of d.ids){ act(d.k==='order'?'chạm theo thứ tự':'chạm'); if(d.then&&d.then[id]) ops(d.then[id]); const e=d.each&&d.each[id]; if(e) add('story',e[2],e[0],e[1]) } }
      else if(d.k==='pick'){ for(const R of d.rounds||[d]){ ops(R.pre); pair('cmd',R.ask||d.ask); (R.lab||d.lab||[]).forEach(x=>pair('react',x)); act('chọn'); pair('praise',R.pr); ops(R.then) } }
      else if(d.k==='mic'){ if(!d.quiet) pair('cmd',U7.COMMON[3].slice(1)); act('nói vào micro'); pair('praise',U7.COMMON[5].slice(1)) }
      else if(d.k==='sign'){ pair('cmd',U7.SIGN[1]); act('tô chữ đầu của tên mình'); pair('praise',U7.SIGN[2]) }
      else if(U7X[d.k]&&U7X[d.k].walk){ U7X[d.k].walk(d,{pair,act,add,ops}) }
      else if(d.k==='name'){ pair('cmd',U7.NAMEASK); act('chọn tên'); pair('praise',['You found your name!','Con tìm ra tên mình rồi!']) }
      else { if(d.bad) (Array.isArray(d.bad)?[d.bad]:Object.values(d.bad)).forEach(x=>pair('react',x)); pair('react',d.first); pair('react',d.second); pair('react',d.third); pair('react',d.few); pair('react',d.many);
        act({count:'chạm và đếm',drag:'kéo thả',share:'chia',trace:'di ngón tay',hold:'nhấn giữ',seq:'chạm theo các bước',body:'làm ngoài màn hình',give:'đếm ra rồi rung chuông'}[d.k]||d.k); Object.values(d.onPut||{}).forEach(o=>ops(o)); (d.thenStep||[]).forEach(o=>ops(o)); if(d.anim) ops(d.anim) }
      if(Array.isArray(d.then)&&d.k!=='pick') ops(d.then); ops(d.done); if(d.k!=='pick') pair('praise',d.pr); (d.end||[]).forEach(l=>add('story',l[0],l[1],l[2])) }
    if(P.opt&&P.do) pair('praise',U7.STAR[1]); ops(P.after); act('lật trang'); pages.push({t:P.t,n:P.n||'',funny:!!P.funny,opt:P.opt||null,station:P.station||null,ev,kinds:(P.do?(Array.isArray(P.do)?P.do:[P.do]):[]).map(d=>d.k),sk:[...new Set((P.do?(Array.isArray(P.do)?P.do:[P.do]):[]).flatMap(d=>[d.sk||{name:'L2.E.PH.04',sign:'L2.E.WR.05'}[d.k],...(d.sks||[]),...(d.rounds||[]).map(R=>R.sk)]).filter(Boolean))]}) });
  const ev=[], R=U7.RW&&U7.RW[U7.L.indexOf(L)], bye=e=>(L.bye||[]).forEach(l=>e.push({k:'say',role:l[0]==='P'&&u7clean(l[1]).split(/\s+/).length<=4?'echo':'story',who:l[0],en:u7clean(l[1]),vi:u7clean(l[2])}));
  if(L.build&&all) L.build(L); if(L.clue) ev.push({k:'say',role:'story',who:'C',en:u7clean(L.clue[1]),vi:u7clean(L.clue[2])}); if(!R) bye(ev); ev.push({k:'act',what:'lật trang'});
  pages.push({t:'the',n:'Thẻ bạn thú vào sổ',ev,kinds:[],sk:[]});
  if(R){ const e2=[{k:'say',role:'cmd',who:'C',en:u7clean(R.cmd[0]),vi:u7clean(R.cmd[1])},{k:'act',what:'chơi trò thưởng'},{k:'say',role:'praise',who:'C',en:u7clean(R.pr[0]),vi:u7clean(R.pr[1])}]; bye(e2); e2.push({k:'act',what:'lật trang'}); pages.push({t:'thuong',n:'Trò thưởng: '+R.n,ev:e2,kinds:[R.k],sk:[]}) }
  return pages }
/** play a chapter. from…to: only those pages (no clue card). list: only these pages, in this order (for filming; to==='end': then the clue card) */
async function u7level(li,from=0,to=null,list=null){ const L=U7.L[li]; ac(); try{ if(!window.__u7nomusic) Music.start() }catch(e){}
  RUN={aborted:false,start:Date.now(),lesson:100+li,u7:{li,pg:0,rec:false},replay:!!(u7S().done[li])}; abortFns.clear(); document.body.classList.add('u7'); renderPlay();
  try{ if(TALL.matches) onTurn() }catch(e){}
  try{ const s=window.speechSynthesis; if(s&&!AUTO){ const u=new SpeechSynthesisUtterance(' '); u.volume=0; s.speak(u) } }catch(e){}   // Safari: the first words must come from a touch
  if(L.build) L.build(L);   // the review chapter chooses its stations from what this child needs
  await u7voice(li); if(RUN.aborted) return;   // phiếu #8b: the recorded voice, when the whole chapter has it
  RUN.u7.rec=u7allRecorded(L); u7log({ev:'level',li,rec:RUN.u7.rec,lang:S.lang,name:S.child&&S.child.name});
  let ended=false, sc=null;
  try{ $('#card').innerHTML=''; const last=to==null||to==='end'?L.pages.length-1:Math.min(to,L.pages.length-1);
    const seq=list||[...Array(Math.max(0,last-from+1)).keys()].map(k=>k+from);
    for(const i of seq){ if(window.__u7sai) window.__autoWrong=window.__u7sai[li+':'+i]||0; sc=await u7page(L,i,sc); if(!list){ u7S().at={li,pg:i+1}; saveLocal() } }
    if(!L.extra&&(list?to==='end':to==null)){ sc=await u7clue(li,sc); if(u7hasRW(li)&&(!list||U7.q.get('thuong')==='1')) sc=await u7reward(li,sc); ended=!list } }
  catch(e){ if(e!==ABORT) console.error(e) }
  const silent=RUN.silent; RUN.aborted=true; [...abortFns].forEach(f=>{ try{ f() }catch(e){} }); abortFns.clear(); Hand.hide(); unpinHand(); try{ speechSynthesis.cancel() }catch(e){} try{ Music.stop() }catch(e){}
  if(ended){ u7S().done[li]=(u7S().done[li]||0)+1; u7S().at=null; save() }
  u7log({ev:'end',li,ended}); RUN=null; window.__u7done=(window.__u7done||0)+1; u7home() }
/** the end of a chapter: the clue card goes into the Clue Book (one kind of thing to collect, like the map pieces of Unit 1) */
async function u7clue(li,old){ const L=U7.L[li]; const pg=el(`<div class="u7pg"><div class="u7end"><div class="u7card">${L.clue?u7art(L.clue[0]):''}<b></b>${S.child&&S.child.name?`<i>${esc(S.child.name)}</i>`:''}</div><div class="u7who2" style="width:min(56cqh,36cqw)">${u7whoSVG(li+1)}</div></div></div>`); const sc={pg,box:pg,ids:{},P:{t:'doc'}};
  await u7show(sc,old); SFX.magic(); confetti(); if(L.clue){ $('.u7card b',pg).textContent=isVi()?L.clue[2]:L.clue[1]; await say(L.clue[1],L.clue[2],{q:false}) }
  if(!u7hasRW(li)) for(const l of L.bye||[]) await say(l[1],l[2],{who:l[0],q:false}); await u7turn(sc); return sc }

/* ---------------- the reward game after each chapter (24/12): free play, nothing can go wrong, it ends by itself ----------------
   pop: things fly by, tap them · music: tap the keys, each one sings · peek: tap the hiding places · fire: tap the sky */
const u7hasRW=li=>!!(U7.RW&&U7.RW[li])&&U7.q.get('thuong')!=='0';
function u7rwNudge(pick,click){ let n=0,t=null,off=false; const arm=()=>{ clearTimeout(t); if(!off&&!AUTO) t=setTimeout(go,[5000,7000,9000][Math.min(n,2)]*Math.max(.3,SPEED)) };
  const go=async()=>{ if(off) return; const e=pick(); n++; if(e&&e.isConnected){ try{ await Hand.moveTo(center(e),500); await Hand.tap(); if(n>=3&&click&&!off) click(e) }catch(_){} Hand.hide() } arm() };
  arm(); return {hit(){ n=0; arm() },stop(){ off=true; clearTimeout(t); Hand.hide() }} }
const U7RW={
  async pop(sc,R){ const g=gate(); let n=0, alive=true, id=0, tm=null; u7num(sc,0); const quick=AUTO&&HASH==='auto';
    const hit=e=>{ if(!alive||e.dataset.hit) return; e.dataset.hit='1'; delete e.dataset.live; n++; nd.hit(); if(R.sfx) u7sfx(R.sfx); else SFX.pop(); tone(520+n*40,.1,'triangle',.1); burst(center(e),{n:8}); u7num(sc,n); e.getAnimations().forEach(a=>a.pause()); e.classList.add('u7pop'); setTimeout(()=>e.remove(),220); if(n>=R.goal){ alive=false; setTimeout(()=>g.done(),quick?5:u7ms(500)) } };
    const spawn=()=>{ if(!alive||sc.box.querySelectorAll('.u7fly').length>=(R.max||5)) return; const k=id++, art=R.art[k%R.art.length], w=R.w||10, x=(R.x0||18)+((k*37)%((R.x1||82)-(R.x0||18)));
      const e=el(`<button class="u7p u7fly" style="width:${w}%">${u7art(art)}</button>`); e.dataset.live='1'; e.dataset.id='rw'+k; e.dataset.art=art; e.dataset.on='*'; sc.box.append(e);
      const dur=quick?900:u7ms(R.ms||6200)*(0.85+((k*13)%7)/20); let K;
      if(R.dir==='across'){ const b=(R.b0||52)+((k*29)%((R.b1||84)-(R.b0||52))); e.style.bottom=b+'%'; K=[{left:'-10%'},{left:'110%'}] }
      else if(R.from){ e.style.left=x+'%'; K=[{left:R.from[0]+'%',bottom:R.from[1]+'%'},{left:(R.from[0]+x)/2+'%',bottom:'70%',offset:.45},{left:x+'%',bottom:'112%'}] }
      else { e.style.left=x+'%'; K=[{bottom:'-20%',translate:'-50% 0'},{bottom:'46%',translate:'calc(-50% + 4cqw) 0',offset:.5},{bottom:'112%',translate:'-50% 0'}] }
      const a=e.animate(K,{duration:dur,easing:'linear'}); a.onfinish=()=>e.remove(); e.addEventListener('click',ev=>{ ev.stopPropagation(); hit(e) }) };
    const nd=u7rwNudge(()=>sc.box.querySelector('.u7fly:not([data-hit])'),hit);
    tm=setInterval(spawn,quick?120:u7ms(R.every||1100)); spawn(); abortFns.add(()=>{ alive=false; clearInterval(tm) });
    if(AUTO) (async()=>{ while(alive&&RUN&&!RUN.aborted){ await u7wait(u7kidMs()+70); const e=sc.box.querySelector('.u7fly:not([data-hit])'); if(e) e.click() } })();
    try{ await g.p }finally{ alive=false; clearInterval(tm); nd.stop(); sc.box.querySelectorAll('.u7fly').forEach(e=>e.remove()) } },
  async music(sc,R){ const els=R.keys.map(i=>sc.ids[i]), g=gate(), F=R.notes||[523,587,659,784,880,1047,1175,1319,1568], mv=R.mover&&sc.ids[R.mover]; let n=0, over=false; u7num(sc,0);
    const hit=e=>{ if(over) return; const i=els.indexOf(e); n++; nd.hit(); tone(F[i%F.length],.42,'triangle',.13); tone(F[i%F.length]*2,.2,'sine',.04); e.classList.remove('u7pop'); void e.offsetWidth; e.classList.add('u7pop'); e.classList.add(R.stay?'lit2':'lit'); if(!R.stay) setTimeout(()=>e.classList.remove('lit'),450); burst(center(e),{n:4}); u7num(sc,n);
      if(mv){ const p=u7pos(e); u7mv(mv,p.x+(R.dx||0),p.b+(R.dy||0),200,{arc:8}).catch(()=>{}) } if(n>=R.goal){ over=true; setTimeout(()=>g.done(),AUTO&&HASH==='auto'?5:u7ms(600)) } };
    els.forEach(e=>{ e.dataset.live='1'; e.addEventListener('click',ev=>{ ev.stopPropagation(); hit(e) }) });
    const nd=u7rwNudge(()=>els[n%els.length],hit);
    if(AUTO) (async()=>{ while(!over&&RUN&&!RUN.aborted){ await u7wait(u7kidMs()+70); els[n%els.length].click() } })();
    try{ await g.p }finally{ nd.stop(); els.forEach(e=>{ delete e.dataset.live }) } },
  async peek(sc,R){ const g=gate(), places=R.hides.map(h=>sc.ids[h[0]]); let n=0;
    const hit=p=>{ if(p.dataset.hit) return; const h=R.hides[places.indexOf(p)], c=sc.ids[h[1]]; p.dataset.hit='1'; delete p.dataset.live; nd.hit(); p.classList.add('u7shake'); setTimeout(()=>p.classList.remove('u7shake'),900); u7sfx(h[2]||'pop'); c.classList.remove('hide'); const q=u7pos(c); u7mv(c,q.x+(h[4]||0),q.b+(h[3]==null?12:h[3]),320,{arc:3}).catch(()=>{}); burst(center(p),{n:6}); n++; u7num(sc,n); if(n>=places.length) setTimeout(()=>g.done(),AUTO&&HASH==='auto'?5:u7ms(900)) };
    places.forEach(p=>{ p.dataset.live='1'; p.addEventListener('click',ev=>{ ev.stopPropagation(); hit(p) }) }); u7num(sc,0);
    const nd=u7rwNudge(()=>places.find(p=>!p.dataset.hit),hit);
    if(AUTO) (async()=>{ for(const p of places){ await u7wait(u7kidMs()+70); if(!RUN||RUN.aborted) return; p.click() } })();
    try{ await g.p }finally{ nd.stop() } },
  async fire(sc,R){ const g=gate(); let n=0, over=false; const z=el('<button class="u7z u7sky" style="left:50%;top:31%;width:100%;aspect-ratio:200/86;border-radius:0"></button>'); z.dataset.live='1'; z.dataset.id='sky'; sc.box.append(z); u7num(sc,0);
    const at=(x,b)=>{ if(over) return; n++; nd.hit(); const f=el(`<div class="u7p u7pop" data-on="*" style="left:${x}%;bottom:${b-8}%;width:${13+(n%3)*4}%;pointer-events:none;z-index:2">${u7art('do/phao-hoa')}</div>`); sc.box.append(f); u7sfx('firework'); u7num(sc,n);
      setTimeout(()=>{ f.animate([{opacity:1},{opacity:0}],{duration:u7ms(700),fill:'forwards'}).finished.then(()=>f.remove(),()=>f.remove()) },u7ms(650)); if(n>=R.goal){ over=true; setTimeout(()=>g.done(),AUTO&&HASH==='auto'?5:u7ms(1100)) } };
    z.addEventListener('click',ev=>{ ev.stopPropagation(); const r=sc.box.getBoundingClientRect(); if(ev.clientX||ev.clientY) at((ev.clientX-r.left)/r.width*100,100-(ev.clientY-r.top)/r.height*100); else at(20+(n*23)%60,56+(n*11)%30) });
    const nd=u7rwNudge(()=>z,()=>at(20+(n*23)%60,56+(n*11)%30));
    if(AUTO) (async()=>{ while(!over&&RUN&&!RUN.aborted){ await u7wait(u7kidMs()+70); z.click() } })();
    try{ await g.p }finally{ nd.stop(); z.remove() } },
};
async function u7reward(li,old){ const R=U7.RW[li], L=U7.L[li], P={t:'lam',n:R.n,bg:R.bg,cast:R.cast||[],props:R.props||[],de:'trò thưởng'}, sc=u7scene(P); RUN.u7.pg=L.pages.length; RUN.u7.sc=sc; RUN.gate=false; RUN.qfn=null; unpinHand(); Hand.hide();
  if(U7.TRIAL&&U7.q.get('nhan')!=='0') sc.pg.append(el(`<i class="u7kind">Chơi</i>`)); u7log({ev:'page',t:'thuong',n:L.pages.length,title:R.n}); setCaption('',''); const c=$('#caption'); if(c) c.innerHTML='';
  await u7show(sc,old); RUN.qfn=()=>say(R.cmd[0],R.cmd[1],{replay:true}); await say(R.cmd[0],R.cmd[1],{q:true}); RUN.gate=true; turn('kid'); sc.box.classList.add('u7busy');
  try{ await U7RW[R.k](sc,R) }finally{ sc.box.classList.remove('u7busy') } turn(null); u7num(sc,null);
  SFX.magic(); confetti(); await say(R.pr[0],R.pr[1],{q:false}); for(const l of L.bye||[]) await say(l[1],l[2],{who:l[0],q:false}); await u7turn(sc); return sc }
/** the mystery picture: the parts of Pip found so far are in colour, the rest is a dark shape */
function u7whoSVG(n){ const P=[[14,16],[30,22],[20,38],[38,44],[56,40],[70,52],[58,68],[76,76],[94,70],[104,92]], d='M6 8 Q22 10 '+P.map((p,i)=>i?`${p[0]} ${p[1]}`:`${p[0]} ${p[1]} T`).join(' ').replace('T ','T')+' T116 110';
  return `<svg viewBox="0 0 120 120"><rect x="-10" y="-10" width="140" height="140" fill="#CDEFC9"/><path d="M-10 -10 H60 L30 30 L-10 40Z" fill="#A9DDB5"/><path d="M70 130 Q90 84 130 80 V130Z" fill="#7FD0F5"/><path d="M6 8 L${P.map(p=>p.join(' ')).join(' L')} L116 108" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 8 L${P.map(p=>p.join(' ')).join(' L')} L116 108" fill="none" stroke="#5DB7E8" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>${P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i===n-1?6.4:4.6}" fill="${i<n?'#FFD21F':'#fff'}" stroke="#3A1B49" stroke-width="1.8"/><text x="${p[0]}" y="${p[1]+2.4}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="6" fill="#3A1B49">${i}</text>`).join('')}${n<10?'<text class="qm" x="100" y="112" text-anchor="middle" style="font-size:20px">?</text>':'<text x="100" y="114" text-anchor="middle" font-size="16">🏠</text>'}</svg>` }

/* ---------------- home: the Clue Book and the chapters ---------------- */
function u7home(){ document.body.classList.remove('dimbg','tcpage'); document.body.classList.add('u7'); const st=u7S(), n=U7.L.length, doneN=Object.keys(st.done).length, next=Math.min(n-1,[...Array(n).keys()].find(i=>!st.done[i])??n-1), open=U7.q.get('khoa')!=='1';
  root.className='kid'; const name=S.child&&S.child.name||'';
  root.innerHTML=SCENE+`<div class="u7home"><div class="u7top"><div class="u7title">${isVi()?'Theo dòng nước về nhà':'Follow the Water Home'}</div><span class="u7badge">Unit 7 · bản thử</span><div class="u7sp"></div>
    <button class="u7btn ${isVi()?'':'on'}" id="u7en">English</button><button class="u7btn ${isVi()?'on':''}" id="u7vi">Tiếng Việt</button><a class="u7btn" href="duyet.html">Trang duyệt</a></div>
   <div class="u7book"><div class="u7left"><h3>${isVi()?'Nhà của Pip ở đâu?':'Where is Pip’s home?'}</h3><div class="u7who2">${u7whoSVG(Math.min(10,Math.max(...Object.keys(st.done).map(Number).map(x=>x+1),0)))}</div>
     <div class="u7clues">${U7.L.slice(0,10).map((L,i)=>`<div class="u7clue ${st.done[i]?'got':''}">${st.done[i]&&L.clue?u7art(L.clue[0]):''}</div>`).join('')}</div></div>
   <div class="u7right">${U7.L.map((L,i)=>`<button class="u7ch ${!open&&i>next?'lock':''} ${i===next?'next':''}" data-i="${i}" aria-label="${esc(L.en)}"><b class="n">${i}</b>${st.done[i]?'<b class="ok"></b>':''}<span class="pic">${u7art('nen/'+L.bg0).replace(/^<svg/,'<svg preserveAspectRatio="xMidYMid slice"')}</span><span class="lb">${esc(isVi()?L.vi:L.en)}</span></button>`).join('')}</div></div>
   <div class="u7foot"><span>Bản thử để duyệt:</span><label>Tên bé <input id="u7name" value="${esc(name)}" maxlength="12"></label><label>Mở từ trang <select id="u7from"><option value="0">1</option></select></label><span id="u7note">Chạm một màn để chơi. Mọi màn đều mở.</span></div></div><div id="fx"></div>`;
  const sel=$('#u7from'); sel.innerHTML=[...Array(20).keys()].map(i=>`<option value="${i}">${i+1}</option>`).join('');
  $('#u7en').onclick=()=>{ S.lang='en'; save(); u7home() }; $('#u7vi').onclick=()=>{ S.lang='vi'; save(); u7home() };
  $('#u7name').onchange=e=>{ const v=e.target.value.trim(); if(v){ S.child={...(S.child||{}),name:v}; save() } };
  root.querySelectorAll('.u7ch').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; if(b.classList.contains('lock')){ b.classList.add('nope'); setTimeout(()=>b.classList.remove('nope'),400); SFX.soft(); return } SFX.pop(); const f=Math.min(+sel.value||0,U7.L[i].pages.length-1); u7level(i,f) }) }
function u7boot(){ if(!S.child){ S.child={name:U7.q.get('ten')||'Bin'}; S.consentMic=false } if(U7.q.get('ten')) S.child.name=U7.q.get('ten'); if(U7.q.get('lang')) S.lang=U7.q.get('lang')==='vi'?'vi':'en'; S.limitMin=0; if(U7.q.get('sai')) window.__autoWrong=+U7.q.get('sai'); if(U7.q.get('moi')==='1'){ S.u7=null; S.seenTouch={} } saveLocal();
  window.__u7={L:U7.L,lines:u7lines,walk:u7walk,level:u7level,home:u7home,resolve:u7resolve}; onTurn();
  const m=U7.q.get('man'); if(m!=null&&U7.L[+m]){ const tr=(U7.q.get('trang')||'').split('-').map(x=>+x-1), go=()=>u7level(+m,isFinite(tr[0])&&tr[0]>=0?tr[0]:0,tr.length>1&&isFinite(tr[1])?tr[1]:(U7.q.get('trang')&&tr.length===1&&U7.q.get('mot')==='1'?tr[0]:null));
    if(AUTO||U7.q.get('ngay')==='1') go(); else { u7home(); const n=$('#u7note'); if(n) n.textContent='Chạm bất kỳ đâu để mở Màn '+m+'.'; addEventListener('pointerup',function f(){ removeEventListener('pointerup',f,true); go() },true) } }
  else u7home() }
