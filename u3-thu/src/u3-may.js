/* =========================================================
   UNIT 3 (bản thử u3-thu) · khung "sách truyện" của Unit 3, chép từ u2-thu/src/u2-may.js (phiếu việc #7, 24/12)
   Không viết engine mới: bàn tay gợi ý (hintHand), kéo–thả tự hút (holdPlace), micro (micTurn), nhân vật (poseSVG), tạm dừng,
   màn hình ngang… đều là của Unit 1. Phần thêm ở đây: trang sách (Đọc / Xem / Làm), lật trang, chữ sáng theo giọng, giọng máy
   (Web Speech) cho cả tiếng Anh và tiếng Việt, và bộ đọc dữ liệu trang (u3-thu/src/man-*.js).
   ========================================================= */
const U3={L:[],ART:window.U3ART||{},q:new URLSearchParams(location.search),TRIAL:true};
U3.OWN={}; U3.toyLines=()=>{}; U3.toyWalk=()=>{};   // phiếu #29: the toys of u3-do-choi.js say and praise by themselves
const u3S=()=>{ if(!S.u3) S.u3={done:{},att:[],names:0,signs:0,pic:''}; return S.u3 };
const u3RM=()=>{ try{ return matchMedia('(prefers-reduced-motion: reduce)').matches }catch(e){ return false } };
const u3log=o=>{ if(o.t==null) o.t=Math.round(performance.now()); else o.ts=Math.round(performance.now()); o.li=RUN&&RUN.u3?RUN.u3.li:null; o.pg=RUN&&RUN.u3?RUN.u3.pg:null; (window.__u3log=window.__u3log||[]).push(o) };   // the same object: what is known later (how a line was said, when it ended) shows in the log
const u3ms=ms=>Math.max(1,ms*SPEED);
const u3clean=s=>String(s).replace(/\*/g,'');
/* sound effects of Unit 3: made from the app's own tone() and noise() */
Object.assign(SFX,{
  thump(){ tone(90,.22,'sine',.5,0,45); noise(.08,.2,0,300) }, ribbit(){ tone(180,.09,'square',.06,0,320); tone(180,.12,'square',.06,.13,360) },
  quack(){ tone(520,.1,'sawtooth',.05,0,380); tone(480,.12,'sawtooth',.05,.14,340) }, achoo(){ noise(.12,.25,0,2500); noise(.3,.4,.16,1200); tone(700,.2,'triangle',.06,.16,200) },
  growl(){ tone(70,.7,'sawtooth',.12,0,50); tone(95,.5,'sawtooth',.08,.15,60) }, pip(){ tone(1500,.07,'sine',.09,0,1900); tone(1700,.09,'sine',.09,.13,2100) },
  splash(){ noise(.35,.28,0,1400); tone(300,.25,'sine',.05,.02,120) }, whoosh(){ noise(.5,.16,0,600) }, creak(){ tone(240,.5,'sawtooth',.035,0,170) },
  drum(){ tone(120,.3,'sine',.5,0,60); noise(.05,.25,0,500) }, bell(){ tone(1568,.5,'sine',.07); tone(2093,.6,'sine',.04,.02) }, snore(){ tone(110,.6,'sawtooth',.04,0,80); noise(.5,.05,.1,500) },
  waterfall(){ for(let i=0;i<5;i++) noise(.5,.2,i*.4,900) }, tick(){ tone(900,.04,'square',.03) }, crunch(){ noise(.07,.3,0,3000); noise(.07,.25,.11,2600) },
  sniff(){ noise(.1,.1,0,3200); noise(.1,.1,.2,3200) }, magic(){ [784,988,1175,1568].forEach((f,i)=>tone(f,.3,'sine',.06,i*.08)) }, slide(){ tone(900,.5,'sine',.05,0,300) },
  roar(){ tone(60,1,'sawtooth',.2,0,40); noise(.9,.3,0,400) }, giggle(){ [900,1100,900,1100].forEach((f,i)=>tone(f,.07,'triangle',.05,i*.09)) }, tap(){ tone(700,.05,'sine',.05) },
  rumble(){ tone(62,.55,'sawtooth',.16,0,44); tone(80,.4,'sawtooth',.1,.3,52); noise(.5,.08,.05,220) }, slurp(){ tone(300,.5,'sine',.07,0,900); noise(.45,.06,0,1800) }, munch(){ noise(.06,.26,0,1500); noise(.06,.22,.14,1300); noise(.06,.2,.28,1500) },
  bleh(){ tone(420,.35,'sawtooth',.06,0,180) }, cart(){ tone(1760,.25,'sine',.06); tone(2217,.3,'sine',.05,.16); tone(1760,.3,'sine',.05,.34) }, sizzle(){ for(let i=0;i<4;i++) noise(.3,.07,i*.22,5200) }, ovend(){ tone(1319,.5,'sine',.09); tone(1976,.7,'sine',.05,.02) },
  pour(){ tone(500,.5,'sine',.04,0,900); noise(.45,.05,0,2600) }, whisk(){ for(let i=0;i<5;i++) noise(.07,.12,i*.11,3600) }, wind(){ noise(.9,.12,0,500); noise(.7,.08,.2,800) }, burp(){ tone(130,.28,'sawtooth',.12,0,70) }, clap(){ noise(.05,.32,0,1900); noise(.04,.2,.02,2600) }, softbite(){ noise(.1,.05,0,420); noise(.1,.04,.2,380) }, bigcrunch(){ noise(.09,.5,0,3200); noise(.09,.45,.13,2800); noise(.09,.42,.27,3000) }, squeak(){ tone(1300,.16,'sine',.09,0,2300) }, bite(){ noise(.09,.32,0,2200) },
  tweet(){ tone(2300,.05,'sine',.022,0,2700); tone(2500,.06,'sine',.022,.11,2900) }, drip(){ tone(1250,.05,'sine',.03,0,700) }, firework(){ noise(.25,.2,0,900); [988,1319,1568,2093].forEach((f,i)=>tone(f,.25,'sine',.04,.2+i*.05)) } });
const u3sfx=k=>{ u3log({ev:'sfx',k}); try{ (SFX[k]||SFX.pop)() }catch(e){} };

/* ---------------- the voice: the device's own (Web Speech), English and Vietnamese ----------------
   Every friend sounds different by pitch and speed. The words on the page light up as they are said: by the voice's word-boundary
   events; a device that has none: by the syllables. A line is found by the same key as in Unit 1 (the words themselves; "@Lam:" + the
   words for a friend), so when the recorded voice is made (voice/tools/tao_giong.py reads voice/pending-unit3.json), a chapter whose
   lines are all recorded plays the recordings, with nothing to change here. */
const U3V={C:{p:1.1,r:.86},Lam:{p:1.42,r:.98},Na:{p:1.72,r:.98},Ben:{p:1.26,r:.92},P:{p:2,r:1.14},Bac:{p:.7,r:.86},BacTu:{p:.66,r:.86},CoBa:{p:.96,r:.9},DiSau:{p:.86,r:.88},CoNam:{p:1.02,r:.94},Me:{p:1.16,r:.9}};
const U3WHO={C:'Chồi',P:'Polly',Bac:'Bác',BacTu:'Bác Tư',CoBa:'Cô Ba',DiSau:'Dì Sáu',CoNam:'Cô Năm',Me:'Mẹ Na'};
const U3ADULT=['Bac','BacTu','CoBa','DiSau','CoNam','Me'];
const u3sylEn=w=>{ w=w.toLowerCase().replace(/[^a-z]/g,''); if(!w) return 0; const m=w.replace(/e$/,'').match(/[aeiouy]+/g); return Math.max(1,m?m.length:1) };
const u3syl=(w,lang)=>lang==='vi'?(/[\p{L}\d]/u.test(w)?1:0):u3sylEn(w);
/** a Vietnamese line may hold English words in “…”: those are read by the English voice */
function u3segs(text,lang){ if(lang!=='vi') return [{lang:'en',t:text}]; const out=[]; String(text).split(/(“[^”]+”)/).forEach(s=>{ if(!s) return; if(s[0]==='“') out.push({lang:'en',t:s.slice(1,-1)}); else if(/[\p{L}\d]/u.test(s)) out.push({lang:'vi',t:s.trim()}); else if(out.length) out[out.length-1].tail=s.trim() }); return out.length?out:[{lang:'vi',t:text}] }
const u3estMs=(t,lang,rate)=>Math.round((t.split(/\s+/).reduce((a,w)=>a+u3syl(w,lang),0)*(lang==='vi'?265:300)+((t.match(/[,.!?;:…]/g)||[]).length)*190+120)/rate);
function u3caption(text,sub,who,lang){ const c=$('#caption'); const segs=u3segs(u3clean(text),lang), spans=[]; if(!c) return {segs,spans};
  // the words, with the new words of the chapter (*word*) marked
  const raw=lang==='vi'?String(text).replace(/[“”]/g,''):String(text); let html='', key=false, n=0;
  raw.split(/(\s+)/).forEach(tok=>{ if(!tok.trim()){ html+=tok; return } let w=tok, k=key; if(w.includes('*')){ const parts=w.split('*'); k=key||parts.length>1; if((parts.length-1)%2===1) key=!key; w=parts.join('') } if(!w) return; html+=`<span data-i="${n++}"${k?' class="key"':''}>${esc(w)}</span>` });
  const chip=who&&who!=='C'?`<i class="u3who" style="--c:${(CAST_INFO[who]||{}).col||(who==='P'?'#3FA35B':'#7A5EA8')}">${esc(U3WHO[who]||who)}</i>`:'';
  c.innerHTML=`<div class="en u3line">${chip}${html}</div>${sub?`<div class="vi">${esc(u3clean(sub).replace(/[“”]/g,''))}</div>`:''}`;
  c.querySelectorAll('.u3line span').forEach(s=>spans.push(s)); return {segs,spans} }
const U3Q={chain:Promise.resolve(),cur:null,react:null};
function u3stop(why){ const c=U3Q.cur; if(c&&c.stop&&(why==='turn'||c.q)) c.stop(why||'answer') }   // an early answer stops the question itself, never another line
/** say one line. opt.who: C (Chồi), Lam, Na, Ben, P (Polly), Bac. Lines never overlap; a line that answers a tap never cuts one that
 *  Chồi is telling (it waits, or is left out when it only names the thing tapped). Resolves after the line and a short pause. */
function say(en,vi,opt={}){
  const run=RUN; if(run&&run.aborted) return Promise.reject(ABORT);
  const tapped=!opt.free&&(opt._tap||TAPNOW), react=!!(opt.react||opt.tapName||(tapped&&opt.gap===0&&opt.q===false));
  if(react&&!opt.queue&&U3Q.cur&&!U3Q.cur.react){ if(opt.tapName) return Promise.resolve(); const me={}; if(U3Q.react) U3Q.react.skip=true; U3Q.react=me;
    return U3Q.cur.done.then(()=>{ if(me.skip||(run&&run.aborted)) return; if(U3Q.react===me) U3Q.react=null; return say(en,vi,{...opt,_tap:0,react:false,tapName:false,free:true,_r:1}) }) }
  const job=()=>u3line(en,vi,opt,run,react||!!opt._r);
  const p=U3Q.chain.then(job,job); U3Q.chain=p.catch(()=>{}); return p }
function u3line(en,vi,opt,run,react){
  if(run&&(run.aborted||RUN!==run)) return Promise.reject(ABORT);
  const V=isVi()&&!!vi, lang=V?'vi':'en', text=V?vi:en, sub=V?en:vi;
  const who=opt.who||(opt.polly?'P':typeof opt.kid==='string'?opt.kid:opt.kid?'Na':'C'), cfg=U3V[who]||U3V.C;
  try{ noteQ(en,vi,opt) }catch(e){}
  const {segs,spans}=u3caption(text,sub===text?'':sub,who,lang);
  const clean=u3clean(text), wordsOf=segs.map(g=>g.t.split(/\s+/).filter(Boolean)); let base=0; const offs=wordsOf.map(w=>{ const b=base; base+=w.length; return b });
  const rate=(lang==='vi'?1:.9)*cfg.r*(window.__vrate||1)*(inDev()&&DEV.fast?1.6:1);
  const L={ev:'say',who,lang,text:clean,en:u3clean(en),vi:u3clean(vi||''),segs:segs.map(g=>[g.lang,g.t]),mode:'',react:!!react,q:!!opt.q,replay:!!opt.replay,tap:!!(opt._tap||TAPNOW)}; u3log(L);
  return new Promise((res,rej)=>{
    let done=false, timers=[], utter=null; const T=(f,ms)=>{ const id=setTimeout(f,ms); timers.push(id); return id };
    const light=i=>{ spans.forEach((s,k)=>{ s.classList.toggle('on',k<=i); s.classList.toggle('now',k===i) }) };
    let endDone; const doneP=new Promise(r=>endDone=r); const me={react,q:!!opt.q,done:doneP,stop:w=>{ L.why=w||''; fin(true) }}; U3Q.cur=me; SAYN++;
    if(who==='C') mood('talk'); else document.querySelectorAll(`.u3c[data-who="${who==='P'?'Polly':who}"]`).forEach(x=>x.classList.add('talk')); try{ Music.level(.3) }catch(e){}
    function fin(cut){ if(done) return; done=true; timers.forEach(clearTimeout); if(cut){ try{ speechSynthesis.cancel() }catch(e){} try{ voiceStop() }catch(e){} }
      spans.forEach(s=>{ s.classList.add('on'); s.classList.remove('now') }); SAYN=Math.max(0,SAYN-1); if(U3Q.cur===me) U3Q.cur=null; endDone(); L.end=Math.round(performance.now()); L.cut=!!cut;
      if(!opt.keepMood) mood('idle'); document.querySelectorAll('.u3c.talk').forEach(x=>x.classList.remove('talk')); try{ Music.level(1) }catch(e){}
      setTimeout(()=>{ abortFns.delete(ab); if(run&&run.aborted) rej(ABORT); else res(cut) },FAST?4:cut?60:(opt.gap??420)*SPEED) }
    const ab=()=>{ if(done){ rej(ABORT); return } done=true; timers.forEach(clearTimeout); try{ speechSynthesis.cancel() }catch(e){} try{ voiceStop() }catch(e){} SAYN=Math.max(0,SAYN-1); if(U3Q.cur===me) U3Q.cur=null; endDone(); rej(ABORT) }; abortFns.add(ab);
    if(FAST){ L.mode='fast'; T(()=>fin(),6); return }
    /* the words light up over `total` ms, each for as long as its syllables */
    const timed=(si,total,then)=>{ const ws=wordsOf[si], g=segs[si], syl=ws.map(w=>Math.max(.6,u3syl(w,g.lang))), sum=syl.reduce((a,b)=>a+b,0)||1; let t=0; ws.forEach((w,k)=>{ T(()=>light(offs[si]+k),t); t+=total*.94*syl[k]/sum }); if(then) T(then,total) };
    const D=window.__u3dur;   // filming: every line lasts exactly as long as its sound track made beforehand (no device voice)
    if(D||(HASH==='time'&&!window.__u3tts)||(inDev()&&DEV.mute)||window.__u3mute){ const tot=D&&D[lang+'|'+who+'|'+clean]||segs.reduce((a,g)=>a+u3estMs(g.t,g.lang,rate),0); L.mode='timed'; L.dur=tot;
      const each=segs.map(g=>u3estMs(g.t,g.lang,rate)), sum=each.reduce((a,b)=>a+b,0)||1; let t=0; segs.forEach((g,si)=>{ const d=tot*each[si]/sum; T(()=>timed(si,d),t); t+=d }); T(()=>fin(),tot*SPEED<1?1:tot); return }
    /* recorded voice, once the whole chapter has it */
    if(run&&run.u3&&run.u3.rec){ L.mode='rec'; const set=vSet(lang);
      vClip(set,clean,false,who==='C'||who==='P'?false:who).then(buf=>{ if(done) return; const a=ac(); if(!buf||buf==='fail'||!a){ L.mode='rec-miss'; timed(0,u3estMs(clean,lang,rate),()=>fin()); return }
        const src=a.createBufferSource(); src.buffer=buf; const pr=(who==='P'?1.32:1)*(window.__vrate||1); src.playbackRate.value=pr; src.connect(a.destination); VOICE.cur={src,fin:()=>fin()}; src.onended=()=>fin(); src.start();
        const tot=buf.duration*1000/pr, each=segs.map(g=>u3estMs(g.t,g.lang,rate)), sum=each.reduce((x,y)=>x+y,0)||1; let t=0; segs.forEach((g,si)=>{ const d=tot*each[si]/sum; T(()=>timed(si,d),t); t+=d }); T(()=>fin(),tot+1200) }).catch(()=>fin());
      return }
    /* the device voice, segment after segment (a Vietnamese line with English words: two voices) */
    const synth=window.speechSynthesis; let si=0; L.mode='tts'; L.spoke=[];
    const next=()=>{ if(done) return; if(si>=segs.length){ fin(); return } const g=segs[si], my=si++, v=g.lang==='vi'?viVoice():enVoice(), est=u3estMs(g.t,g.lang,rate);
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
const u3praise=(pr,first)=>praise(first||!pr[0].startsWith('You ')?pr:again(pr));
function u3rec(sk,c,ok,guess){ if(!RUN||RUN.dev||!sk) return; const a=u3S().att; a.push({s:sk,c:c||'',ok:ok?1:0,d:today(),l:S.lang,...(guess?{g:1}:{})}); /* g: right only after several wrong tries (a guess): never counted as known, and the review chapter asks it again */ if(a.length>900) a.splice(0,a.length-900); save(); u3log({ev:'rec',sk,c,ok:!!ok}) }

/* ---------------- art ---------------- */
function u3art(k){ if(!k) return '';
  if(k[0]==='<') return k;
  if(k.startsWith('face:')) return faceSVG(k.slice(5));
  if(k.startsWith('head:')){ const [,n,f]=k.split(':'); return kidHead(n,f||'happy') }
  if(k.startsWith('num:')) return `<svg viewBox="0 0 60 60"><text x="30" y="46" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="46" fill="#3A1B49">${esc(k.slice(4))}</text></svg>`;
  if(k.startsWith('bang:')) return `<svg viewBox="0 0 44 56"><rect x="19.6" y="30" width="4.8" height="26" rx="2" fill="#B5733E" stroke="#3A1B49" stroke-width="1.6"/><rect x="3" y="3" width="38" height="32" rx="7" fill="#FFF6E0" stroke="#3A1B49" stroke-width="2.2"/><text x="22" y="28.6" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${k.length>6?22:26}" fill="#3A1B49">${esc(k.slice(5))}</text></svg>`;
  if(k.startsWith('chu:')) return u3chuSVG(k.slice(4));
  if(k.startsWith('dem:')){ const n=k.slice(4), c=['#F7A9B8','#9ED8F0','#FFE066','#B9E6C9','#D9C2F0'][(+n||0)%5]; return `<svg viewBox="0 0 60 44"><ellipse cx="30" cy="32" rx="27" ry="10" fill="${n?c:'#E9E4EE'}" stroke="#3A1B49" stroke-width="2.4"/><ellipse cx="30" cy="28" rx="27" ry="10" fill="${n?c:'#F4F0F7'}" stroke="#3A1B49" stroke-width="2.4"/>${n?`<rect x="19" y="2" width="22" height="22" rx="5" fill="#FFF6E0" stroke="#3A1B49" stroke-width="2"/><text x="30" y="19.6" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${n.length>1?15:18}" fill="#3A1B49">${esc(n)}</text>`:''}</svg>` }
  if(k.startsWith('ban:')){ const n=+k.slice(4)||2, names=['Lam','Na','Ben'].slice(0,Math.min(3,n)), w=60, pip=n>3?(U3.ART['do/pip-dau']||''):'';   // a few friends' heads: the card of "the friends" when two groups are compared; the fourth friend is Pip
    return `<svg viewBox="0 0 ${(names.length+(pip?1:0))*w} 64">${names.map((nm,i)=>kidHead(nm,'happy').replace(/^<svg/,`<svg x="${i*w+2}" y="2" width="${w-4}" height="60"`)).join('')}${pip?pip.replace(/^<svg/,`<svg x="${names.length*w+2}" y="2" width="${w-4}" height="60"`):''}</svg>` }
  if(k.startsWith('nhom:')){ const m=k.split(':'), n=+m[1]||1, a=U3.ART[m.slice(2).join(':')]||'', cols=5, rows=2, c=40, W=cols*c+16, H=rows*c+16;   // one tray of ten places (two rows of five) with N of the same thing: a group to match with a numeral
    return `<svg viewBox="0 0 ${W} ${H}"><rect x="2" y="2" width="${W-4}" height="${H-4}" rx="10" fill="#FFF6E0" stroke="#3A1B49" stroke-width="2.4"/>${[...Array(n).keys()].map(i=>a.replace(/^<svg/,`<svg x="${8+(i%cols)*c+3}" y="${8+Math.floor(i/cols)*c+3}" width="${c-6}" height="${c-6}"`)).join('')}</svg>` }
  if(k==='ve:pic') return u3S().pic||`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="24" fill="#fff" stroke="#3A1B49" stroke-width="2.2"/><circle cx="30" cy="30" r="15" fill="none" stroke="#D8CDE0" stroke-width="1.6"/></svg>`;
  if(k.startsWith('dots:')){ const n=+k.slice(5), P=[[30,30]],Q={1:[[30,30]],2:[[18,30],[42,30]],3:[[16,40],[30,18],[44,40]],4:[[18,18],[42,18],[18,42],[42,42]],5:[[16,16],[44,16],[30,30],[16,44],[44,44]]}[n]||P; return `<svg viewBox="0 0 60 60">${Q.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#3A1B49"/>`).join('')}</svg>` }
  return U3.ART[k]||U3.ART['do/'+k]||U3.ART['nen/'+k]||(typeof PROP!=='undefined'&&(PROP[k]||PROP[k+'-phai']))||(typeof PLACE!=='undefined'&&(PLACE[k]||PLACE[k.replace(/^nen\//,'')]))||`<svg viewBox="0 0 40 40"><rect x="4" y="4" width="32" height="32" rx="6" fill="#F5C6D2" stroke="#3A1B49" stroke-width="2"/><text x="20" y="25" font-size="7" text-anchor="middle">${esc(k)}</text></svg>` }
const U3KID={Lam:1,Na:1,Ben:1};
/** one page's picture: the background, the friends, the things. Places in % of the 200 × 140 box: x = middle, b = from the bottom, w = width */
function u3scene(P){
  const pg=el(`<div class="u3pg t-${P.t}"><div class="u3box"></div><i class="u3no"></i></div>`), box=$('.u3box',pg), ids={};
  if(P.bg){ const s=u3art('nen/'+P.bg); box.insertAdjacentHTML('afterbegin',s.replace(/^<svg/,'<svg class="u3bg"')) }
  if(P.rain) box.append(el('<div class="u3rain" data-on="*"></div>'));
  if(P.dark) box.classList.add('u3dark'); if(P.guide) box.classList.add('u3guide'); if(P.de||P.funny) box.dataset.de=P.de||'cảnh hài';
  for(const c of P.cast||[]){ const [who,x,b,o={}]=c, id=o.id||who.toLowerCase(); let e;
    if(U3KID[who]) e=el(`<div class="skid stk u3c u3p" data-who="${who}" style="left:${x}%;bottom:${b}%;width:${o.w||13}%">${kidSVG(who,o.f||'happy',4.5,o.pose||'dung',o.dir||'phai')}${o.name===1?`<b>${who}</b>`:''}<span class="u3zs"></span></div>`);
    else if(who==='Polly') e=el(`<div class="sthing stk tpolly u3c u3p" data-who="Polly" style="left:${x}%;bottom:${b}%;width:${o.w||8}%">${pollySVG(false,{dir:o.dir||'trai',pose:o.pose})}</div>`);
    else if(who==='Choi') e=el(`<div class="sthing stk u3c u3p" data-who="Chồi" style="left:${x}%;bottom:${b}%;width:${o.w||10}%">${choiSVG(o.pose||'dung',o.dir||'phai')}</div>`);
    else e=el(`<div class="sthing stk u3c u3p" data-who="${who}" style="left:${x}%;bottom:${b}%;width:${o.w||14}%">${u3art(o.art||who.toLowerCase())}</div>`);
    if(o.z!=null) e.style.zIndex=o.z; if(o.hide) e.classList.add('hide'); if(o.cls) e.className+=' '+o.cls; if(o.flip) e.style.scale='-1 1'; if(o.on) e.dataset.on=o.on; e.dataset.id=id; box.append(e); ids[id]=e }
  for(const p of P.props||[]){ const [id,art,x,b,w,o={}]=p; let e;
    if(art[0]==='@'&&art.length>1){ const host=ids[art.slice(1)]; e=el(`<button class="u3z" style="left:${x/2}%;top:${b/2.6}%;width:${(w||26)/2}%;aspect-ratio:1"></button>`); if(host) $('.u3zs',host).append(e); else box.append(e) }   // a spot on a friend: (x, y) and size in the friend's 200 × 260 frame
    else if(art==='@') { e=el(`<button class="u3z" style="left:${x}%;bottom:${b}%;width:${w}%;aspect-ratio:${o.ar||1};translate:-50% 0;border-radius:14px"></button>`); box.append(e) }
    else if(art==='zone') { e=el(`<div class="u3zone dash" style="left:${x}%;bottom:${b}%;width:${w}%;aspect-ratio:${o.ar||1}"></div>`); box.append(e) }
    else if(art.startsWith('txt:')){ e=el(`<div class="u3tag" style="left:${x}%;bottom:${b}%">${esc(art.slice(4))}</div>`); box.append(e) }
    else { e=el(`<div class="u3p ${o.stk?'stk':''}" style="left:${x}%;bottom:${b}%;width:${w}%">${u3art(art)}</div>`); box.append(e) }
    if(o.z!=null) e.style.zIndex=o.z; if(o.hide) e.classList.add('hide'); if(o.cls) e.className+=' '+o.cls; if(o.rot) e.style.rotate=o.rot+'deg'; if(o.flip) e.style.scale='-1 1'; if(o.op!=null) e.style.opacity=o.op;
    if(o.on) e.dataset.on=o.on; if(o.fun) e.dataset.fun=o.fun; e.dataset.id=id; e.dataset.art=art; ids[id]=e }
  // every friend and thing answers a tap (a little hop and a sound); never a wrong answer
  box.addEventListener('click',e=>{ if(!RUN||RUN.aborted||e.target.closest('[data-live],.u3opt,.u3turn,.mic,[data-hold],[data-zone]')) return; const t=e.target.closest('.u3c,.u3p'); if(!t||t.classList.contains('hide')||t.dataset.fun) return;
    t.classList.remove('u3hop'); void t.offsetWidth; t.classList.add('u3hop'); setTimeout(()=>t.classList.remove('u3hop'),1100); const w=t.dataset.who;
    if(w==='Polly'){ tone(900,.1,'square',.05,0,1300); say('Hello! Hello!','Xin chào! Xin chào!',{who:'P',tapName:true}).catch(()=>{}) } else if(w==='Pip'){ u3sfx('pip') } else if(U3KID[w]){ SFX.pop(); say(`Hi! I’m ${w}!`,`Chào bạn! Mình là ${w}!`,{who:w,tapName:true}).catch(()=>{}) } else SFX.pop() });
  return {pg,box,ids,P,$:id=>ids[id]} }

/* ---------------- little moves (the Xem pages, the comedy scenes, what happens after a task) ----------------
   ops: ['mv',id,x,b,ms,{arc}] · ['walk',id,x,ms] · ['fly',id,x,b,ms] · ['pose',id,pose,ms?] · ['face',id,f] · ['dir',id,'trai'] ·
   ['show',id] · ['hide',id] · ['cls',id,cls,ms?] · ['uncls',id,cls] · ['sfx',key] · ['say',who,en,vi] · ['wait',ms] · ['par',[ops…]] ·
   ['art',id,art] · ['sc',id,scale,ms] · ['rot',id,deg,ms] · ['op',id,opacity,ms] · ['tag',id,x,b,text,ms] · ['burst',id] · ['num',n] */
async function u3anim(sc,ops){ for(const op of ops||[]){ chk(); await u3op(sc,op) } }
const u3pos=e=>({x:parseFloat(e.style.left)||0,b:parseFloat(e.style.bottom)||0});
async function u3mv(e,x,b,ms,{arc=0,ease='ease-in-out'}={}){ if(!e) return; const p=u3pos(e); if(x==null) x=p.x; if(b==null) b=p.b; const K=[{left:p.x+'%',bottom:p.b+'%'}]; if(arc) K.push({left:(p.x+x)/2+'%',bottom:Math.max(p.b,b)+arc+'%'}); K.push({left:x+'%',bottom:b+'%'});
  await e.animate(K,{duration:u3ms(ms),easing:ease,fill:'forwards'}).finished.catch(()=>{}); e.style.left=x+'%'; e.style.bottom=b+'%'; e.getAnimations().forEach(a=>{ try{ a.cancel() }catch(_){} }) }
async function u3op(sc,op){ const [k,a,b,c,d,f]=op, e=typeof a==='string'?sc.ids[a]:null;
  switch(k){
    case 'wait': await sleep(a); break;
    case 'sfx': u3sfx(a); break;
    case 'say': await say(b,c,{who:a,q:false,...(d||{})}); break;
    case 'par': await Promise.all(a.map(o=>u3op(sc,o))); break;
    case 'seq': await u3anim(sc,a); break;
    case 'mv': await u3mv(e,b,c,d==null?600:d,f||{}); break;
    case 'walk': if(e){ const p=u3pos(e), dir=b<p.x?'trai':'phai', stop=stepsOn(e,dir); try{ await u3mv(e,b,c==null?p.b:c,d==null?Math.abs(b-p.x)*45+300:d,{ease:'linear'}) }finally{ stop() } } break;
    case 'hop': if(e){ const p=u3pos(e), n=Math.max(1,f||Math.round(Math.abs(b-p.x)/9)), tx=b, tb=c==null?p.b:c; for(let i=1;i<=n;i++){ await u3mv(e,p.x+(tx-p.x)*i/n,p.b+(tb-p.b)*i/n,(d==null?260:d),{arc:5}); if(i%2) u3sfx('tap') } } break;
    case 'fly': if(e){ const p=u3pos(e); setKidPose(e,'dung',{dir:b<p.x?'trai':'phai'}); e.classList.add('u3flap'); try{ await u3mv(e,b,c,d==null?800:d,{arc:f==null?6:f}) }finally{ e.classList.remove('u3flap') } } break;
    case 'pose': if(e){ if(c) poseFor(e,b,c); else setKidPose(e,b) } break;
    case 'face': if(e) setKidFace(e,e.dataset.who,b); break;
    case 'dir': if(e){ if(e.dataset.who&&(U3KID[e.dataset.who]||e.dataset.who==='Polly')) setKidPose(e,(e.querySelector('svg[data-who]')||{dataset:{}}).dataset.pose||'dung',{dir:b}); else e.style.scale=b==='trai'?'-1 1':'1 1' } break;
    case 'show': if(e){ e.classList.remove('hide','gone'); e.classList.add('u3pop'); setTimeout(()=>e.classList.remove('u3pop'),500) } break;
    case 'hide': if(e) e.classList.add('hide'); break;
    case 'cls': if(e){ const cs=String(b).split(' '); e.classList.remove(...cs); void e.offsetWidth; e.classList.add(...cs); if(c) setTimeout(()=>e.classList.remove(...cs),c*Math.max(.05,SPEED)) } break;
    case 'uncls': if(e) e.classList.remove(...String(b).split(' ')); break;
    case 'art': if(e){ e.innerHTML=u3art(b); e.dataset.art=b } break;
    case 'sc': if(e){ const s0=e.style.scale||'1'; await e.animate([{scale:s0},{scale:String(b)}],{duration:u3ms(c==null?400:c),easing:'ease-in-out',fill:'forwards'}).finished.catch(()=>{}); e.style.scale=String(b); e.getAnimations().forEach(x=>{ try{ x.cancel() }catch(_){} }) } break;
    case 'rot': if(e){ const r0=e.style.rotate||'0deg'; await e.animate([{rotate:r0},{rotate:b+'deg'}],{duration:u3ms(c==null?400:c),easing:'ease-in-out',fill:'forwards'}).finished.catch(()=>{}); e.style.rotate=b+'deg'; e.getAnimations().forEach(x=>{ try{ x.cancel() }catch(_){} }) } break;
    case 'op': if(e){ await e.animate([{opacity:getComputedStyle(e).opacity},{opacity:b}],{duration:u3ms(c==null?400:c),fill:'forwards'}).finished.catch(()=>{}); e.style.opacity=b; e.getAnimations().forEach(x=>{ try{ x.cancel() }catch(_){} }) } break;
    case 'tag': { const t=el(`<div class="u3tag ${op[7]||''}" style="left:${b}%;bottom:${c}%">${esc(isVi()&&op[6]?op[6]:d)}</div>`); sc.box.append(t); if(a) sc.ids[a]=t; if(f) setTimeout(()=>t.remove(),f*Math.max(.05,SPEED)); break }
    case 'untag': if(e) e.remove(); break;
    case 'burst': if(e){ burst(center(e)); SFX.chime() } break;
    case 'confetti': confetti(); break;
    case 'num': u3num(sc,a); break;
    case 'bg': { const s=u3art('nen/'+a); const old=$('.u3bg',sc.box); if(old) old.outerHTML=s.replace(/^<svg/,'<svg class="u3bg"'); break }
    case 'dark': sc.box.classList.toggle('u3dark',!!a); break;
    /* 28/12: a song or a dance has its music (music/<file>.mp3, our own recordings). ['music',file,{max,gain}] starts it and goes on at once;
       ['musicend'] waits for its end; ['musicstop'] stops it. The quiet music box in the background steps aside while it plays. */
    case 'music': { if(sc.music){ try{ sc.music.stop() }catch(_){} } u3log({ev:'music',k:a}); sc.music=await playMusic(a,{gain:(b&&b.gain)||.9,maxSec:(b&&b.max)||60}); break }
    case 'musicend': if(sc.music){ await sc.music.done.catch(()=>{}); sc.music=null } break;
    case 'musicstop': if(sc.music){ try{ sc.music.stop() }catch(_){} sc.music=null } break;
    case 'unguide': sc.box.classList.remove('u3guide'); break;   // the guided rounds are over: the outlines of the places go away
  } }
function u3num(sc,n){ let b=$('.u3num',sc.box); if(n==null){ if(b) b.remove(); return } if(!b){ b=el('<div class="u3num"></div>'); sc.box.append(b) } b.textContent=n; b.classList.remove('beat'); void b.offsetWidth; b.classList.add('beat') }

/** the goal of a game, for all to see: one dot for each thing to do, filled as the child goes, and the number */
function u3goal(sc,n,goal){ let g=$('.u3goal',sc.box); if(n==null){ if(g) g.remove(); return } if(!g){ g=el('<div class="u3goal"></div>'); sc.box.append(g) } g.innerHTML=[...Array(goal).keys()].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')+`<b>${n}</b>`; if(n){ g.classList.remove('beat'); void g.offsetWidth; g.classList.add('beat') } }
/* ---------------- turning the page ---------------- */
const U3CORNER=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M100 100 L100 22 Q62 40 24 100Z" fill="#FFD21F" stroke="#3A1B49" stroke-width="5" stroke-linejoin="round"/><path d="M100 22 Q70 30 48 62 Q36 80 24 100 Q54 86 70 70 Q88 52 100 22Z" fill="#FFF3A8" stroke="#3A1B49" stroke-width="5" stroke-linejoin="round"/><path d="M62 82 L78 82 M71 74 L80 82 L71 90" fill="none" stroke="#3A1B49" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path class="tw" d="M40 50 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5z" fill="#fff" stroke="#3A1B49" stroke-width="1.6"/><path class="tw tw2" d="M84 12 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z" fill="#fff" stroke="#3A1B49" stroke-width="1.6"/></svg>`;
/** the corner shows when the page's words are read (Đọc, Xem) or its task is done (Làm). Tap it, or swipe left on a Đọc / Xem page. */
async function u3turn(sc){ const nx=el(`<button class="u3turn nextbtn" aria-label="Lật trang">${U3CORNER}</button>`); sc.pg.append(nx); requestAnimationFrame(()=>nx.classList.add('show')); nx.dataset.ok='1'; nx.dataset.live='1';
  const g=gate(); let n=0, t=null; const live=()=>nx.isConnected&&RUN&&!RUN.aborted;
  const nudge=async()=>{ if(!live()) return; n++; try{ await Hand.moveTo(center(nx),500); await Hand.tap(); if(n%2===0) await say('Turn the page!','Con lật trang nhé!',{replay:true,gap:100}) }catch(e){} Hand.hide(); if(live()&&n<6) t=setTimeout(nudge,(n%2?8000:10000)*Math.max(.3,SPEED)) };
  if(!AUTO) t=setTimeout(nudge,5500);
  const go=()=>{ if(!nx.dataset.live) return; delete nx.dataset.live; g.done() };
  nx.addEventListener('click',e=>{ e.stopPropagation(); go() });
  let sw=null; const dn=e=>{ sw={x:e.clientX,y:e.clientY} }, up=e=>{ if(sw&&sc.P.t!=='lam'&&sw.x-e.clientX>70&&Math.abs(e.clientY-sw.y)<80) go(); sw=null };
  sc.pg.addEventListener('pointerdown',dn); sc.pg.addEventListener('pointerup',up);
  if(AUTO) setTimeout(go,HASH==='auto'?12:Math.max(200,(U3.q.get('lat')?+U3.q.get('lat'):900)*SPEED));
  try{ await g.p }finally{ clearTimeout(t); Hand.hide(); sc.pg.removeEventListener('pointerdown',dn); sc.pg.removeEventListener('pointerup',up) }
  SFX.soft(); u3stop('turn'); nx.remove() }
/** the new page comes: the old one turns over like paper (a fade when the device asks for less motion) */
async function u3show(sc,old){ const c=$('#card'); if(old&&old.pg.isConnected){ c.insertBefore(sc.pg,old.pg); old.pg.classList.add('out');
    const K=u3RM()?[{opacity:1},{opacity:0}]:[{transform:'rotateY(0deg)',filter:'brightness(1)'},{transform:'rotateY(-62deg)',filter:'brightness(.86)',offset:.55},{transform:'rotateY(-108deg)',filter:'brightness(.7)'}];
    if(!FAST){ if(!u3RM()) noise(.22,.07,0,2400); await old.pg.animate(K,{duration:u3ms(u3RM()?400:620),easing:'cubic-bezier(.45,0,.4,1)',fill:'forwards'}).finished.catch(()=>{}) } old.pg.remove() }
  else c.append(sc.pg) }

/* ---------------- a child who is waited for ---------------- */
const u3kidMs=()=>HASH==='auto'?3:(U3.q.get('be')?+U3.q.get('be'):HASH==='time'?1500:650)*Math.max(.05,SPEED);
const u3wait=ms=>new Promise(r=>setTimeout(r,ms));
/** tapOnce of Unit 1 (the helping hand by the clock), without its own self-play: Unit 3 plays by itself in its own way */
function u3tapOnce(els,opt){ const a=AUTO; AUTO=false; try{ return tapOnce(els,opt) }finally{ AUTO=a } }
const u3hint=(fn,o)=>{ const a=AUTO; AUTO=false; try{ return hintHand(fn,o) }finally{ AUTO=a } };
const u3TS=()=>Math.max(.02,SPEED);   // the clock of the 1.5 s rule runs with the speed of the play (tests play faster)
function u3burstGate(){ let last=-1e9; return ()=>{ const t=performance.now(); if(t-last<1500*u3TS()) return false; last=t; return true } }   // true: this wrong move is counted and answered; false: it belongs to the flurry just counted
const u3wrongNow=()=>AUTO&&window.__autoWrong&&Math.random()<window.__autoWrong;
/** a question with choices (the rule of phiếu #6): the choices can be tapped at once. Right before the question ends: the question
 *  stops, praise. Wrong before the question ends: not a wrong answer: "Listen!", and the question again. Wrong twice: the hand goes
 *  to the answer and stays. Returns true when right at the first counted try. */
async function u3pick(sc,opts,ok,ask,{lab=null,sk=null,c='',pr=null,again=null,retry=['Try again!','Con thử lại nhé!'],oks=null}={}){
  const OK=oks&&oks.length?oks:[ok]; ok=OK[0];
  opts.forEach((o,i)=>{ delete o.dataset.ok; o.classList.remove('hint','nope','right'); if(OK.includes(i)) o.dataset.ok='1' });
  let wrong=0, early=0, phase='ask', gen=0, lastBad=-1e9, lastCount=-1e9, busyEnd=0; const asking=()=>{ const my=++gen; phase='ask'; return say(ask[0],ask[1],{q:true}).then(()=>{ if(my===gen) phase='wait' }) };
  const stamp=p=>p.then(i=>({i,t:performance.now()}));   // when the finger came down, not when the app gets to it (Chồi may be talking in between)
  RUN.qfn=()=>say(ask[0],ask[1],{replay:true}); let tapP=stamp(u3tapOnce(opts)), askP=asking().catch(e=>{ if(e===ABORT) throw e });
  let over=false; const auto=async()=>{ if(!AUTO) return; try{ await askP }catch(e){} for(let k=0;k<90&&!over;k++){ await u3wait(u3kidMs()); if(!RUN||RUN.aborted||over) return; if(k<2&&u3wrongNow()){ const w=opts.findIndex((o,i)=>!OK.includes(i)); if(w>=0){ opts[w].click(); await u3wait(u3kidMs()*2+400*SPEED); continue } } opts[ok].click(); await u3wait(600*SPEED+60) } }; auto();
  for(;;){ const {i,t}=await tapP; unpinHand(); const TS=u3TS();
    if(OK.includes(i)){
      if(wrong<2&&t-lastBad<700*TS){ tapP=stamp(u3tapOnce(opts)); u3log({ev:'flurry'}); continue }   // a right tap in the middle of a flurry of wrong ones: the child is not answering yet (no passing by drumming on everything)
      over=true; const soon=phase==='ask'; if(soon) u3stop(); SFX.chime(); burst(center(opts[i])); opts[i].classList.add('right'); sc.box.classList.remove('u3guide'); if(wrong===0) u3rec(sk,c,true); try{ await askP }catch(e){ if(e===ABORT) throw e } if(pr) await u3praise(pr,wrong===0); return wrong===0 }
    opts[i].classList.remove('nope'); void opts[i].offsetWidth; opts[i].classList.add('nope'); tapP=stamp(u3tapOnce(opts));
    const quick=t<busyEnd||t-lastCount<1500*TS; lastBad=t;
    if(quick){ u3log({ev:'burst'}); continue }   // wrong taps within about 1.5 s of the last counted one, or while Chồi was answering it: one wrong answer, one reply
    lastCount=t;
    if(phase==='ask'){ if(early>=2){ continue } early++; u3stop(); try{ await askP }catch(e){ if(e===ABORT) throw e } tone(520,.12,'triangle',.08,0,700); await say('Listen!','Con nghe nhé!',{gap:120}); busyEnd=performance.now(); askP=asking().catch(e=>{ if(e===ABORT) throw e }); continue }   // before the question ends: not a wrong answer (at most twice; then the question is simply read to the end)
    boing(); wrong++; if(wrong===1) u3rec(sk,c,false); phase='fb';
    const L=lab&&lab[i]; if(L) await say(L[0],L[1],{gap:200}); if(again) await again();
    if(wrong===1){ if(retry) await say(retry[0],retry[1],{gap:150}) } else { opts[ok].classList.add('hint'); await pinHand(opts[ok]) }
    busyEnd=performance.now(); phase='wait' } }
/** tap every one of these (any order, or in order). onTap(el, n) may be async; it is awaited before the last one ends the task */
async function u3tapAll(els,onTap,{inOrder=false,kind='tap',think=false}={}){ const g=gate(); let n=0, busy=Promise.resolve(); const left=()=>els.filter(e=>!e.dataset.used);
  els.forEach(e=>{ e.dataset.live='1'; e.dataset.ok='1' }); RUN.gate=true;
  const stop=u3hint(()=>inOrder?left()[0]:left()[0],{kind,think,area:left});
  const h=e=>{ const t=e.currentTarget; if(t.dataset.used) return; e.stopPropagation(); if(inOrder&&t!==left()[0]){ t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); boing(); return }
    t.dataset.used='1'; delete t.dataset.live; n++; const k=n; busy=busy.then(()=>onTap&&onTap(t,k)).catch(()=>{}); if(!left().length) busy.then(()=>g.done()) };
  els.forEach(e=>e.addEventListener('click',h));
  if(AUTO) (async()=>{ for(;;){ await u3wait(u3kidMs()); const t=left()[0]; if(!t||!RUN||RUN.aborted) return; t.click() } })();
  try{ await g.p }finally{ stop(); els.forEach(e=>{ e.removeEventListener('click',h); delete e.dataset.live }) } }
U3.lastW=-1e9; const u3burstW=()=>{ const now=performance.now(); if(now-U3.lastW<1500*Math.max(.05,SPEED)) return true; U3.lastW=now; return false };   // wrong moves less than 1.5 s apart count once (drag, seq)
const u3lab=(m,id)=>m?(Array.isArray(m)?m:m[id]):null;
/* lines the frame itself says (for voice/pending-unit3.json) */
const U3SIGN0=[['C','This is the first letter of your name. Trace it, from the green dot!','Đây là chữ đầu của tên con. Con tô theo chữ nhé, bắt đầu từ chấm xanh!'],['C','Sign the menu card: trace your letter!','Con ký tên lên thẻ nhé: tô chữ của con!'],['C','You wrote the first letter of your name!','Con viết được chữ đầu của tên mình rồi!']];
U3.COMMON=[['C','Listen!','Con nghe nhé!'],['C','Try again!','Con thử lại nhé!'],['C','Turn the page!','Con lật trang nhé!'],['C','Tap the microphone, and say it!','Con chạm vào micro rồi nói nhé!'],['C','Let’s say it together!','Mình cùng nói nhé!'],['C','Listen! That’s you!','Nghe này, giọng của con đấy!'],
  ['C','This is your name! Tap your name.','Đây là tên của con! Con chạm vào tên mình nhé.'],['C','Now tap your name!','Giờ con chạm vào tên mình nhé!'],['C','That is a friend’s name.','Đó là tên của một bạn khác.'],['C','You found your name!','Con tìm ra tên mình rồi!'],['C','You looked again, and found your name!','Con nhìn lại và tìm ra tên mình rồi!'],
  ['P','Hello! Hello!','Xin chào! Xin chào!'],['Lam','Hi! I’m Lam!','Chào bạn! Mình là Lam!'],['Na','Hi! I’m Na!','Chào bạn! Mình là Na!'],['Ben','Hi! I’m Ben!','Chào bạn! Mình là Ben!'],['C','Keep your finger on it. Hold, hold, hold!','Con giữ ngón tay thật lâu nhé. Giữ, giữ, giữ!'],
  ...U3SIGN0,
  ...[1,2,3,4,5,6,7,8,9,10].map(n=>['C',cap(W[n])+'.',cap(VI_N[n])+'.'])];

/** the last page of a chapter: the menu card, and the child signs it with the first letter of the name */
U3.signPage=(cast,o={})=>({t:'lam',n:'Bé ký tên lên thẻ món ăn: tô chữ đầu của tên mình',...(o.bg?{bg:o.bg}:{}),cast,props:[['the','do/the-trong',50,6,36,{z:1}],...(o.props||[])],do:{k:'sign'}});
U3.NAMEASK=['Now tap your name!','Giờ con chạm vào tên mình nhé!'];
U3.SIGN=[['This is the first letter of your name. Trace it, from the green dot!','Đây là chữ đầu của tên con. Con tô theo chữ nhé, bắt đầu từ chấm xanh!'],['Sign the menu card: trace your letter!','Con ký tên lên thẻ nhé: tô chữ của con!'],['You wrote the first letter of your name!','Con viết được chữ đầu của tên mình rồi!']];
/* ---------------- the tasks of a Làm page ---------------- */
/** phiếu #27 (Brain saw an empty board): the pale letter and the green dot of its first stroke are on the page while Chồi is still saying what to do;
    before, they only came when the words had ended ("Start at the green dot!" with no dot to see) */
U3.writePre=function(sc,D){ try{ const G=u3chu(D.ch); if(!G||(sc.ids.__ghost&&sc.ids.__ghost.dataset.pre)) return; const k=D.size||.85, [cx,cy]=D.at||[50,52], M=p=>[cx+(p[0]-50)*k/2,cy+(p[1]-70)*k/1.4], S2=q=>`${(q[0]*2).toFixed(1)},${(q[1]*1.4).toFixed(1)}`;
    const ghost=el(`<svg class="u3trace u3ghost" viewBox="0 0 200 140">${G.map(st=>{ const P=u3path(st.p.map(M),!!st.s).map(S2).join(' '); return `<polyline class="g0" points="${P}"/>` }).join('')}${G.map(st=>{ const P=u3path(st.p.map(M),!!st.s).map(S2).join(' '); return `<polyline class="g1" points="${P}"/>` }).join('')}</svg>`); ghost.dataset.pre='1'; sc.box.append(ghost); sc.ids.__ghost=ghost;
    const p0=u3path(G[0].p.map(M),!!G[0].s)[0], dot=el(`<div class="u3start" style="left:${p0[0]}%;top:${p0[1]}%"></div>`); sc.box.append(dot); sc.ids.__dot=dot }catch(e){} };
const U3DO={
  /* tap one thing (or each of a few): {ids, each:{id:[en,vi]}, then:{id:[ops]}} */
  async tap(sc,D){ const els=D.ids.map(i=>sc.ids[i]).filter(Boolean); els.forEach(e=>e.classList.add('zoomme'));
    await u3tapAll(els,async t=>{ t.classList.remove('zoomme'); SFX.pop(); burst(center(t),{n:6}); const id=t.dataset.id; if(D.then&&D.then[id]) await u3anim(sc,D.then[id]); const L=D.each&&D.each[id]; if(L) await say(L[0],L[1],{who:L[2]||'C',q:false,gap:150}) },{inOrder:!!D.order}) },
  /* count: tap each one; the app counts aloud and the number shows. {ids, end:[en,vi]} */
  async count(sc,D){ const els=D.ids.map(i=>sc.ids[i]).filter(Boolean), t0=performance.now(); u3num(sc,0);
    await u3tapAll(els,async(t,n)=>{ t.classList.add('counted','u3pop'); tone(520+n*40,.1,'triangle',.1); u3num(sc,n); await say(cap(W[n])+'.',cap(VI_N[n])+'.',{gap:0,q:false,queue:true,react:true}) },{think:true});
    u3rec(D.sk,D.c||('count:'+els.length),true); await sleep(250) },
  /* pick: one right answer. {opts:[ids] | cards:[[art,label]…], ok, ask, lab, rounds:[{ok,ask,lab,pr,then}]} */
  async pick(sc,D){ let opts; if(D.cards){ const row=el(`<div class="u3row ${D.rowAt||''}"></div>`); opts=D.cards.map(([art,lb],i)=>{ const b=el(`<button class="u3opt ${D.optCls||''}" data-id="k${i}">${u3art(art)}</button>`); row.append(b); sc.ids['k'+i]=b; return b }); sc.pg.append(row) } else opts=D.opts.map(i=>sc.ids[i]);
    const rounds=D.rounds||[{...D,pre:null}];   // the step's own `pre` has already run once (u3page); do not run it again as the round's
    opts.forEach(o=>{ delete o.dataset.used; o.classList.remove('counted','used','zoomme') }); if(D.ring) opts.forEach(o=>{ if(!/^zm/.test(o.dataset.id||'')) o.classList.add('ring') });
    for(const R of rounds){ if(R.pre) await u3anim(sc,R.pre);
      const ok=typeof R.ok==='number'?R.ok:(D.opts||[]).indexOf(R.ok); const first=await u3pick(sc,opts,ok,R.ask,{lab:R.lab||D.lab,sk:R.sk||D.sk,c:R.c||D.c,pr:R.pr,again:R.replay&&R.pre?()=>u3anim(sc,R.pre):null,oks:R.oks?R.oks.map(x=>(D.opts||[]).indexOf(x)):null});
      if(R.then) await u3anim(sc,R.then); if(rounds.length>1){ await sleep(350); opts.forEach(o=>o.classList.remove('right','hint')) } }
    if(D.cards&&!D.keep) sc.pg.querySelector('.u3row').remove() },
  /* drag: each thing to its place. {items:[[id,zoneId]…], bad:[en,vi] | {id:[en,vi]}, snapTo:{zoneId:[x,b]}} */
  async drag(sc,D){ const items=D.items.map(([i])=>sc.ids[i]), want=t=>sc.ids[D.items.find(([i])=>i===t.dataset.id)[1]], zones=[...new Set(D.items.map(([,z])=>z).concat(D.zones||[]))].map(z=>sc.ids[z]);
    let wrong=0, left=items.length; const g=gate(), cnt={}, fresh=u3burstGate(); items.forEach(t=>{ delete t.dataset.used; t.classList.remove('counted','used') });   // phiếu #29: a thing that was counted on this page can be moved next
    const put=async(t,z)=>{ if(z!==want(t)){ t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); if(!fresh()) return false; wrong++; if(wrong===1) u3rec(D.sk,D.c,false); if(wrong>=2) want(t).classList.add('hint'); t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); boing(); const L=u3lab(D.bad,t.dataset.id); if(L) say(L[0],L[1],{gap:0,q:false,react:true}).catch(()=>{}); return false }
      t.dataset.used='1'; sc.box.classList.remove('u3guide'); z.classList.remove('hint'); const zi=z.dataset.id, k=cnt[zi]=(cnt[zi]||0)+1, sp=D.spread==null?4:D.spread, zp=u3pos(z), zw=parseFloat(z.style.width)||10, tw=parseFloat(t.style.width)||6;
      const at=D.at&&D.at[t.dataset.id]; setOff(t,0,0); await u3mv(t,at?at[0]:zp.x+(D.stack?0:((k-1)%3-1)*sp),at?at[1]:zp.b+(D.lift==null?zw*.18:D.lift)+(D.stack?(k-1)*D.stack:Math.floor((k-1)/3)*sp*.9),320,{arc:4}); t.style.zIndex=D.zIn==null?3:D.zIn; SFX.pop(); if(D.onPut&&D.onPut[t.dataset.id]) await u3anim(sc,D.onPut[t.dataset.id]); left--; if(!left) g.done(); return true };
    holdPlace(sc.box,items,()=>zones,{put,want}); items.forEach(t=>{ t.dataset.live='1' });
    const hh=u3hint(()=>items.find(x=>!x.dataset.used),{kind:'place',zones:D.think?()=>zones:null,to:t=>want(t)});
    if(AUTO) (async()=>{ for(const t of items){ await u3wait(u3kidMs()); if(!RUN||RUN.aborted) return; if(u3wrongNow()){ const wz=zones.find(z=>z!==want(t)); if(wz){ t.click(); await u3wait(160); wz.click(); await u3wait(700*SPEED+200) } } t.click(); await u3wait(160); want(t).click(); await u3wait(520*SPEED+120) }
      let over=false; g.p.then(()=>{ over=true },()=>{ over=true });   // keep at it while a real finger may be moving things too (the tapping test)
      for(let n=0;n<300&&!over;n++){ await u3wait(u3kidMs()+300*SPEED); if(!RUN||RUN.aborted||over) return; const t=items.find(x=>!x.dataset.used); if(t){ t.click(); await u3wait(160); want(t).click() } } })();
    try{ await g.p }finally{ hh(); items.forEach(t=>{ delete t.dataset.live; delete t.dataset.hold; delete t.dataset.used }); zones.forEach(z=>delete z.dataset.zone) } if(wrong===0) u3rec(D.sk,D.c,true); RUN.u3.first=wrong===0 },
  /* share fairly between two plates: {items:[ids], plates:[idA,idB], names:[[en,vi],[en,vi]]} */
  async share(sc,D){ const items=D.items.map(i=>sc.ids[i]), plates=D.plates.map(i=>sc.ids[i]), where=new Map(), half=items.length/2; let tries=0; const g=gate();
    const tags=plates.map((p,i)=>{ const t=el(`<div class="u3num" style="position:absolute;right:auto;top:auto;left:${u3pos(p).x}%;bottom:${u3pos(p).b+(D.numUp||24)}%;translate:-50% 0;min-width:9cqh;height:9cqh;font-size:6cqh">0</div>`); sc.box.append(t); return t });
    const count=i=>[...where.values()].filter(v=>v===i).length, upd=()=>tags.forEach((t,i)=>{ t.textContent=count(i) });
    const put=async(t,z)=>{ const i=plates.indexOf(z); if(i<0) return false; where.set(t,i); const k=count(i)-1, zp=u3pos(z), sp=D.spread||3.6; setOff(t,0,0); await u3mv(t,zp.x+((k%3)-1)*sp,zp.b+(D.lift||5)+Math.floor(k/3)*sp*.8,280,{arc:4}); SFX.pop(); upd();
      if(where.size===items.length){ const a=count(0), b=count(1); if(a===b) g.done(); else { tries++; boing(); const more=a>b?0:1, N=D.names; say(...u3shareLine(N,more),{gap:0,q:true,react:true}).catch(()=>{}) } } return true };
    holdPlace(sc.box,items,()=>plates,{put}); items.forEach(t=>{ t.dataset.live='1' });
    const hh=u3hint(()=>items.find(x=>!where.has(x)),{kind:'place',zones:()=>plates});
    if(AUTO) (async()=>{ const bad=u3wrongNow(); for(const [k,t] of items.entries()){ await u3wait(u3kidMs()); if(!RUN||RUN.aborted) return; t.click(); await u3wait(160); plates[bad&&k===items.length-1?(k+1)%2:k%2].click(); await u3wait(420*SPEED+120) }
      if(bad){ await u3wait(u3kidMs()+2500*SPEED); const more=count(0)>count(1)?0:1, t=items.find(x=>where.get(x)===more); if(t){ t.click(); await u3wait(160); plates[1-more].click() } }
      // keep at it until the two sides are the same (a real finger may be moving things at the same time: the tapping test)
      let over=false; g.p.then(()=>{ over=true },()=>{ over=true });
      for(let n=0;n<300&&!over;n++){ await u3wait(u3kidMs()+300*SPEED); if(!RUN||RUN.aborted||over) return; const un=items.find(x=>!where.has(x));
        if(un){ un.click(); await u3wait(160); plates[count(0)<=count(1)?0:1].click(); continue }
        const a=count(0), b=count(1); if(a!==b){ const more=a>b?0:1, t=items.find(x=>where.get(x)===more); if(t){ t.click(); await u3wait(160); plates[1-more].click() } } } })();
    try{ await g.p }finally{ hh(); items.forEach(t=>{ delete t.dataset.live; delete t.dataset.hold }); plates.forEach(z=>delete z.dataset.zone) } u3rec(D.sk,D.c||'share',tries===0); RUN.u3.first=tries===0 },
  /* trace: move a finger along a line, a curve, a zigzag, a circle. {path:[[x,y]…] in % of the box (y from the top), mover:id, col} */
  async trace(sc,D){ return u3traceCore(sc,D) },
  /* write: a letter, stroke after stroke, each from its green dot and in the right direction. {ch:'s' | 'A', at:[x%,y% of the middle], size, guide:2 (dotted line on a pale letter) | 1 (pale letter only)} */
  async write(sc,D){ const G=u3chu(D.ch); if(!G) return; const k=D.size||.85, [cx,cy]=D.at||[50,52], M=p=>[cx+(p[0]-50)*k/2,cy+(p[1]-70)*k/1.4], S2=q=>`${(q[0]*2).toFixed(1)},${(q[1]*1.4).toFixed(1)}`;
    if(sc.ids.__dot){ sc.ids.__dot.remove(); sc.ids.__dot=null }
    let ghost=sc.ids.__ghost&&sc.ids.__ghost.dataset.pre&&sc.ids.__ghost.isConnected?sc.ids.__ghost:null;   // phiếu #27: already on the page since the words began (U3.writePre)
    if(ghost) delete ghost.dataset.pre; else { ghost=el(`<svg class="u3trace u3ghost" viewBox="0 0 200 140">${G.map(st=>{ const P=u3path(st.p.map(M),!!st.s).map(S2).join(' '); return `<polyline class="g0" points="${P}"/>` }).join('')}${G.map(st=>{ const P=u3path(st.p.map(M),!!st.s).map(S2).join(' '); return `<polyline class="g1" points="${P}"/>` }).join('')}</svg>`); sc.box.append(ghost); sc.ids.__ghost=ghost }
    for(const st of G){ chk(); await u3traceCore(sc,{path:st.p.map(M),smooth:!!st.s,col:D.col||'#E8607E',keepLine:true,noRec:true,noGuide:D.guide===1,wide:1}); await sleep(160) }
    ghost.classList.add('done'); u3rec(D.sk||'L2.E.WR.06',D.c||('write:'+D.ch),true) },
  /* sign: the first letter of the child's own name (WR.05), on the thing just collected. Chồi never reads the name. {at, size} */
  async sign(sc,D){ const me=(S.child&&S.child.name||'Bin').trim(), ch=u3initial(me), n=u3S().signs||0;
    const nm=el(`<div class="u3words u3sign" style="left:${D.nx||50}%;bottom:${D.nb||80}%"><span class="on first">${esc(me.slice(0,1))}</span><span class="on">${esc(me.slice(1))}</span></div>`); sc.box.append(nm);
    const ask=n===0?U3.SIGN[0]:U3.SIGN[1], W={ch,at:D.at||[50,67],size:D.size||.62,guide:n<3?2:1,col:'#C2315A',sk:'L2.E.WR.05',c:'sign'}; U3.writePre(sc,W);
    RUN.qfn=()=>say(ask[0],ask[1],{replay:true}); await say(ask[0],ask[1],{q:true});
    await U3DO.write(sc,W); u3S().signs=n+1; save();
    await u3praise(U3.SIGN[2],true) },
  /* draw: a free picture with crayons on a sheet of paper; nothing is wrong. The green tick ends it. {area:[x,b,w,h] in %, save:1} */
  async draw(sc,D){ const [x,b,w,h]=D.area||[52,9,58,64], X0=(x-w/2)*2, X1=(x+w/2)*2, Y1=(100-b)*1.4, Y0=(100-b-h)*1.4, cols=D.cols||['#E8484F','#FF9F1C','#FFD21F','#3FA35B','#4A9BDB'];
    const paper=el(`<div class="u3paper" style="left:${x}%;bottom:${b}%;width:${w}%;height:${h}%"></div>`); paper.dataset.live='1'; paper.dataset.id='paper'; sc.box.append(paper); sc.ids.paper=paper;
    const ink=el('<svg class="u3ink" viewBox="0 0 200 140"></svg>'); sc.box.append(ink); let col=cols[0], cur=null, n=0, last=null; const g=gate();
    const bar=el('<div class="u3crayons"></div>'); cols.forEach((c,i)=>{ const q=el(`<button class="u3cr${i?'':' on'}" style="--c:${c}" aria-label="Màu"></button>`); q.dataset.live='1'; q.addEventListener('click',e=>{ e.stopPropagation(); col=c; bar.querySelectorAll('.u3cr').forEach(z=>z.classList.toggle('on',z===q)); SFX.pop() }); bar.append(q) }); sc.box.append(bar);
    const ok=el('<button class="u3done hide" aria-label="Xong"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#3FBE7D" stroke="#3A1B49" stroke-width="3"/><path d="M11 21 L18 27 L29 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'); ok.dataset.live='1'; ok.dataset.id='xong'; sc.box.append(ok);
    const at=e=>{ const r=sc.box.getBoundingClientRect(); return [Math.min(X1-2,Math.max(X0+2,(e.clientX-r.left)/r.width*200)),Math.min(Y1-2,Math.max(Y0+2,(e.clientY-r.top)/r.height*140))] };
    const more=()=>{ if(n>=(D.min||14)&&ok.classList.contains('hide')){ ok.classList.remove('hide'); SFX.ding() } };
    const dn=e=>{ e.stopPropagation(); const q=at(e); cur=document.createElementNS('http://www.w3.org/2000/svg','polyline'); cur.setAttribute('stroke',col); cur.setAttribute('points',`${q[0].toFixed(1)},${q[1].toFixed(1)} ${(q[0]+.1).toFixed(1)},${q[1].toFixed(1)}`); ink.append(cur); last=q; n++; try{ paper.setPointerCapture(e.pointerId) }catch(_){} },
      mv=e=>{ if(!cur) return; const q=at(e); if(Math.hypot(q[0]-last[0],q[1]-last[1])<1.2) return; cur.setAttribute('points',cur.getAttribute('points')+` ${q[0].toFixed(1)},${q[1].toFixed(1)}`); last=q; n++; if(n%6===0) tone(420+((n*7)%300),.03,'sine',.02); more() }, up=()=>{ cur=null; more() };
    paper.addEventListener('pointerdown',dn); paper.addEventListener('pointermove',mv); paper.addEventListener('pointerup',up); paper.addEventListener('pointercancel',up);
    ok.addEventListener('click',e=>{ e.stopPropagation(); if(n>=(D.min||14)) g.done() });
    const hh=u3hint(()=>ok.classList.contains('hide')?paper:ok,{kind:'tap'});
    if(AUTO) (async()=>{ await u3wait(u3kidMs()); const mk=(c,P)=>{ const q=document.createElementNS('http://www.w3.org/2000/svg','polyline'); q.setAttribute('stroke',c); q.setAttribute('points',P.map(z=>z.map(v=>v.toFixed(1)).join(',')).join(' ')); ink.append(q); n+=P.length }, mx=(X0+X1)/2, my=(Y0+Y1)/2, R=Math.min(X1-X0,Y1-Y0)*.3;
      mk(cols[1],[...Array(25).keys()].map(i=>[mx+Math.cos(i/24*6.283)*R,my+Math.sin(i/24*6.283)*R])); await u3wait(u3kidMs()); mk(cols[0],[...Array(9).keys()].map(i=>[mx-R*.5+i*R/8,my-R*.2+Math.sin(i)*R*.2])); mk(cols[3],[[mx-R*.3,my+R*.3],[mx,my+R*.5],[mx+R*.3,my+R*.3]]); more(); await u3wait(u3kidMs()+300*SPEED); if(RUN&&!RUN.aborted) ok.click() })();
    try{ await g.p }finally{ hh(); paper.removeEventListener('pointerdown',dn); paper.removeEventListener('pointermove',mv); paper.removeEventListener('pointerup',up); paper.removeEventListener('pointercancel',up); delete paper.dataset.live }
    bar.remove(); ok.remove(); SFX.chime(); burst(center(paper),{n:10});
    if(D.save&&!(RUN&&RUN.dev)){ let h=ink.innerHTML; if(h.length>60000) h=h.slice(0,h.lastIndexOf('<polyline',60000)); u3S().pic=`<svg viewBox="${X0.toFixed(0)} ${Y0.toFixed(0)} ${(X1-X0).toFixed(0)} ${(Y1-Y0).toFixed(0)}"><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}" rx="6" fill="#fff"/><g fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${h}</g></svg>`; save() }
    u3rec(D.sk||'L2.E.WR.04',D.c||'draw',true) },
  /* like: the child chooses any one (nothing is wrong), hears the whole sentence with it, then says it. {items:[[id,en,vi]…], frame:[en,vi] with {x}, who, kw} */
  async like(sc,D){ const els=D.items.map(it=>sc.ids[it[0]]); els.forEach(e=>{ e.dataset.ok='1'; e.classList.add('zoomme') }); if(AUTO) setTimeout(()=>{ const e=els[(D.auto||0)%els.length]; if(e&&e.dataset.live) e.click() },u3kidMs()+60);
    const i=await u3tapOnce(els); els.forEach(e=>e.classList.remove('zoomme')); const it=D.items[i], e=els[i]; SFX.chime(); burst(center(e),{n:8}); e.classList.add('right'); if(D.onPick) await u3anim(sc,D.onPick.map(o=>o.map(v=>v==='$'?it[0]:v)));
    const en=D.frame[0].replace('{x}',it[1]), vi=D.frame[1].replace('{x}',it[2]);
    await say(en,vi,{who:D.who||'C',q:false}); await U3DO.mic(sc,{who:D.who&&D.who!=='C'?D.who:null,model:[en,vi],kws:[...(D.kw||[]),it[1].split(' ').pop()],x:D.x,b:D.b,sk:D.sk||'L2.W.FOOD.04'}); e.classList.remove('right') },
  /* hold: press and hold one thing. {id, ms} */
  async hold(sc,D){ const t=sc.ids[D.id]; t.classList.add('zoomme'); t.style.touchAction='none';
    const dn=e=>{ t.classList.remove('zoomme'); try{ t.setPointerCapture(e.pointerId) }catch(_){} }, up=()=>{ if(t.dataset.live) t.classList.add('zoomme') }; t.addEventListener('pointerdown',dn); t.addEventListener('pointerup',up); t.addEventListener('pointercancel',up);
    try{ await holdOn(t,D.ms||1500) }finally{ t.removeEventListener('pointerdown',dn); t.removeEventListener('pointerup',up); t.removeEventListener('pointercancel',up); t.classList.remove('zoomme'); t.style.touchAction='' } },
  /* mic: say it like a friend; the app plays the child's voice back. {who, model:[en,vi], kws, x, b, ask:[en,vi] in place of 'Tap the microphone, and say it!'} */
  async mic(sc,D){ const spoken=u3clean(isVi()?D.model[1]:D.model[0]).replace(/[“”]/g,''), x=D.x||50, b=D.b||56;
    const words=el(`<div class="u3words" style="left:${x}%;bottom:${b}%">${spoken.split(' ').map(w=>`<span>${esc(w)}</span>`).join(' ')}</div>`); sc.box.append(words);
    const lightUp=()=>{ const sp=[...words.children]; sp.forEach(s=>s.classList.remove('on')); const per=u3estMs(spoken,isVi()?'vi':'en',1)/sp.length; sp.forEach((s,i)=>setTimeout(()=>s.classList.add('on'),(150+i*per)*SPEED)) };
    const mic=el(`<button class="mic u3mic tp-mic" style="left:${x}%;bottom:${Math.max(3,b-26)}%" aria-label="Micro">${ICON.mic}</button>`); sc.box.append(mic);
    if(D.ask) await say(D.ask[0],D.ask[1],{q:true}); else await say('Tap the microphone, and say it!','Con chạm vào micro rồi nói nhé!',{q:true}); const a=AUTO; if(a) setTimeout(()=>{ if(mic.dataset.live) mic.click() },u3kidMs()+200);
    AUTO=false; let T={}; try{ T=await micTurn(mic,D.ms||3600) }finally{ AUTO=a } mic.classList.add('idle');
    const r=T.r||null, heard=T.heard||null;
    if(!(r&&r.voiced)){ await say('Let’s say it together!','Mình cùng nói nhé!',{gap:150}); lightUp(); await say(D.model[0],D.model[1],{q:false,who:D.who||'C'}) }
    else { const matched=heardMatch(heard,D.kws||[]), id='u3s'+Date.now(); S.speaks.push({s:D.sk||'L2.E.LS.03',d:today(),lang:S.lang,text:spoken,voiced:true,heard:heard?heard[0]:null,matched:matched?true:(heard?false:null),clip:id}); save(); putClip(id,r.blob);
      SFX.chime(); await say(matched&&D.who?`You said it, just like ${D.who}!`:'Listen! That’s you!',matched&&D.who?`Con nói giống hệt ${D.who}!`:'Nghe này, giọng của con đấy!',{gap:150}); try{ Music.level(.15) }catch(e){} await playBlob(r.blob); try{ Music.level(1) }catch(e){} }
    mic.remove(); words.remove() },
  /* body: something the child does away from the screen (clap, jump, touch your toes): no tap; the app waits a few seconds. {ms, anim} */
  async body(sc,D){ const ms=D.ms||4500, w=el(`<div class="u3body"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#fff" stroke="#3A1B49" stroke-width="3"/><circle class="pr" cx="24" cy="24" r="21"/><circle cx="24" cy="15" r="5" fill="#3A1B49"/><path d="M24 20 V32 M14 24 L24 22 L34 24 M24 32 L18 40 M24 32 L30 40" fill="none" stroke="#3A1B49" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`); sc.box.append(w);
    $('.pr',w).animate([{strokeDashoffset:132},{strokeDashoffset:0}],{duration:u3ms(ms),fill:'forwards'}); const A=D.anim?u3anim(sc,D.anim):null; await sleep(ms); if(A) await A; w.remove(); SFX.ding() },
  /* seq: a two-step instruction: tap the first thing, then the second. {steps:[id,id], first:[en,vi]} */
  async seq(sc,D){ const els=D.steps.map(i=>sc.ids[i]), all=(D.all||D.steps).map(i=>sc.ids[i]); let wrong=0, k=0; const g=gate(), fresh=u3burstGate(); all.forEach(e=>{ e.dataset.live='1' }); els.forEach(e=>e.dataset.ok='1'); RUN.gate=true;
    const hh=u3hint(()=>null,{think:true,area:()=>all});
    const h=async e=>{ const t=e.currentTarget; e.stopPropagation(); if(t===els[k]){ t.classList.add('right'); SFX.ding(); burst(center(t),{n:6}); k++; if(D.thenStep&&D.thenStep[k-1]) await u3anim(sc,D.thenStep[k-1]); if(k>=els.length) g.done(); return }
      t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); if(SAYN||!fresh()) return; boing(); wrong++; if(wrong===1) u3rec(D.sk,D.c||'twostep',false); const F=k===0?D.first:D.second; if(F) say(F[0],F[1],{gap:0,q:true,react:true}).catch(()=>{}); if(wrong>=2){ els[k].classList.add('hint'); pinHand(els[k]) } };
    all.forEach(e=>e.addEventListener('click',h));
    if(AUTO) (async()=>{ await u3wait(u3kidMs()); if(u3wrongNow()&&els[1]){ els[1].click(); await u3wait(u3kidMs()+1800*SPEED) } for(const t of els){ if(!RUN||RUN.aborted) return; t.click(); await u3wait(u3kidMs()) } })();
    try{ await g.p }finally{ hh(); unpinHand(); all.forEach(e=>{ e.removeEventListener('click',h); delete e.dataset.live }) } if(wrong===0) u3rec(D.sk,D.c||'twostep',true); RUN.u3.first=wrong===0 },
  /* name: find your own name in print (PH.04). Chồi never reads the name. {others:[names], as:'the'|'bong'|'thu'|'toa'|'co'|'qua'|'den'}
     28/12 (quyết định 16): the same question, shown a new way each time: name cards · balloons · letter boxes · a train · flags · presents · lanterns */
  async name(sc,D){ const me=(S.child&&S.child.name||'Bin').trim(), first=!u3S().names&&!D.all, pool=(D.others||['Lam','Polly','Ben','Na']).filter(n=>n.toLowerCase()!==me.toLowerCase()), names=first?[me]:shuffle([me,...shuffle(pool).slice(0,2)]), V=U3NAME[D.as]?D.as:'the';
    const row=el(`<div class="u3row top u3nm-${V}"></div>`); const opts=names.map((n,i)=>{ const b=el(V==='the'?`<button class="u3opt wide u3name">${esc(n)}</button>`:`<button class="u3opt u3name u3nmb">${U3NAME[V].art(n,i)}</button>`); row.append(b); return b }); sc.pg.append(row);
    const ok=names.indexOf(me); if(first) opts[ok].classList.add('zoomme');
    const ask=first?['This is your name! Tap your name.','Đây là tên của con! Con chạm vào tên mình nhé.']:(U3NAME[V].ask||U3.NAMEASK);
    await u3pick(sc,opts,ok,ask,{sk:'L2.E.PH.04',c:'name',lab:names.map(()=>['That is a friend’s name.','Đó là tên của một bạn khác.']),pr:['You found your name!','Con tìm ra tên mình rồi!']});
    if(U3NAME[V].sfx) u3sfx(U3NAME[V].sfx); opts[ok].classList.add('u3nm-won'); await sleep(V==='the'?0:650);
    u3S().names=(u3S().names||0)+1; save(); row.remove() },
  /* nghe: a listening question that cannot be answered by tapping about (quyết định 17, 28/12). Rhymes, first sounds, whose sound.
     {model:art (the word to listen for, shown on the box), cards:[art…] (three or more), ok:index, kind:'start'|'rhyme'|'sound', box:art, ask, pr, sk, c, snd:{art:sfx}}
     A tap on a card says its word (or plays its sound) and picks it up; the answer is given by putting the card in the box. Wrong: the card goes back,
     the cards change places, and the question is read again. Right only after two or more wrong tries: a guess, kept in the review data (g), not as known. */
  async nghe(sc,D){ const box=sc.box, n=D.cards.length, X=n===3?[24,50,76]:[14,38,62,86].slice(0,n), order=shuffle([...Array(n).keys()]), W=n===3?17:15;
    const zone=el(`<div class="u3p u3hear" data-on="*" style="left:50%;bottom:3%;width:${D.bw||25}%">${u3art(D.box||'do/gio')}${D.model?`<i class="md">${u3art(D.model)}</i>`:'<i class="md snd"><svg viewBox="0 0 40 40"><path d="M8 15 h7 l9 -8 v26 l-9 -8 h-7z" fill="#3A1B49"/><path d="M28 13 q6 7 0 14 M32 9 q10 11 0 22" fill="none" stroke="#3A1B49" stroke-width="3" stroke-linecap="round"/></svg></i>'}</div>`); box.append(zone); zone.dataset.id='hop';
    const cards=D.cards.map((art,i)=>{ const e=el(`<button class="u3p u3hcard" data-on="*" style="left:${X[order[i]]}%;bottom:52%;width:${W}%">${u3art(art)}</button>`); e.dataset.id='hc'+i; e.dataset.art=art; box.append(e); return e });
    const word=art=>U3.WORD[art]||['',''], M=D.model?word(D.model):null, snd=i=>D.snd&&D.snd[D.cards[i]];
    const hear=i=>{ if(snd(i)){ u3sfx(snd(i)); cards[i].classList.remove('u3hop'); void cards[i].offsetWidth; cards[i].classList.add('u3hop') } else { const w=word(D.cards[i]); if(w[0]) say(w[0],w[1],{gap:0,q:false,react:true}).catch(()=>{}) } };
    let wrong=0, phase='ask', gen=0; const g=gate(); const playQ=async()=>{ if(D.q) await u3anim(sc,D.q) }, asking=()=>{ const my=++gen; phase='ask'; return playQ().then(()=>say(D.ask[0],D.ask[1],{q:true})).then(()=>{ if(my===gen) phase='wait' }) };
    RUN.qfn=()=>playQ().then(()=>say(D.ask[0],D.ask[1],{replay:true})); zone.addEventListener('click',()=>{ if(!HELD&&phase==='wait'&&RUN.qfn) RUN.qfn().catch(()=>{}) });
    const mix=async()=>{ let o2; do{ o2=shuffle(order.slice()) }while(n>1&&o2.every((v,i)=>v===order[i])); order.splice(0,n,...o2); await Promise.all(cards.map((e,i)=>u3mv(e,X[order[i]],52,420,{arc:5}))) };
    const put=async(t,z)=>{ const i=cards.indexOf(t); if(phase!=='wait') return false;   // the question is still being read: the card just goes back
      if(i===D.ok){ phase='done'; t.dataset.used='1'; const zp=u3pos(zone); setOff(t,0,0); await u3mv(t,zp.x,zp.b+(D.lift||7),320,{arc:5}); t.style.zIndex=1; SFX.chime(); burst(center(zone),{n:9}); zone.classList.add('u3pop');
        if(wrong===0) u3rec(D.sk,D.c,true); else if(wrong>=2) u3rec(D.sk,D.c,false,true); g.done(); return true }
      if(u3burstW()){ t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); return false }
      wrong++; if(wrong===1) u3rec(D.sk,D.c,false); boing(); t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope'); phase='fb';
      (async()=>{ try{ await sleep(450); const L=u3hearNo(D.kind,M,word(D.cards[i]),D.no&&D.no[i]); if(L) await say(L[0],L[1],{gap:150}); await mix(); if(wrong>=3){ cards[D.ok].classList.add('hint'); pinHand(cards[D.ok]) } await asking() }catch(e){} })(); return false };
    holdPlace(box,cards,()=>[zone],{put,onLift:t=>hear(cards.indexOf(t))}); cards.forEach(t=>{ t.dataset.live='1' });
    const hh=u3hint(()=>cards.find(x=>!x.dataset.used),{kind:'place',zones:()=>[zone]});
    const first=asking().catch(()=>{});
    if(AUTO) (async()=>{ await first; for(let k=0;k<80&&phase!=='done';k++){ await u3wait(u3kidMs()+120); if(!RUN||RUN.aborted||phase==='done') return; if(phase!=='wait') continue; const w=k<2&&u3wrongNow()?cards.findIndex((c,i)=>i!==D.ok):D.ok; cards[w].click(); await u3wait(170); zone.click(); await u3wait(700*SPEED+200) } })();
    try{ await g.p }finally{ hh(); unpinHand(); cards.forEach(t=>{ delete t.dataset.live; delete t.dataset.hold }); delete zone.dataset.zone }
    try{ await first }catch(e){} RUN.u3.first=wrong===0; if(D.then) await u3anim(sc,D.then); if(D.pr) await u3praise(D.pr,wrong===0); await sleep(350); cards.forEach(e=>e.remove()); zone.remove() },
};
/* the words of the listening cards: what a tap on the card says (English; in a Vietnamese line the English word is read by the English voice) */
U3.WORD={'do/tat':['Sock.','“Sock”.'],'do/mu':['Hat.','“Hat”.'],'do/la-roi':['Leaf.','“Leaf”.'],'do/the-tay':['Hand.','“Hand”.'],'do/the-tai':['Ear.','“Ear”.'],'do/the-mui':['Nose.','“Nose”.'],'do/mat-troi':['Sun.','“Sun”.'],
  'do/chim':['Bird.','“Bird”.'],'do/chuong':['Bell.','“Bell”.'],'do/hoa-hong':['Rose.','“Rose”.'],'do/ban-chan':['Toes.','“Toes”.'],'do/chao':['Pan.','“Pan”.'],'do/heo':['Pig.','“Pig”.'],'do/ca':['Fish.','“Fish”.'],'do/ech':['Frog.','“Frog”.'],
  'do/pip':['Pip.','“Pip”.'],'do/trong':['Drum.','“Drum”.'],'do/banh':['Cake.','“Cake”.']};
const u3w1=w=>u3clean(w[0]).replace(/[.!]$/,''), u3w2=w=>u3clean(w[1]).replace(/[.!]$/,'');
/** what Chồi says after a wrong card: the two words side by side ("Sun, hat: they do not start the same."); for a sound: the name of the one chosen */
function u3hearNo(kind,M,w,own){ if(own) return own; if(kind==='sound'||!M||!w[0]) return null; const a=u3w1(M), b=u3w1(w).toLowerCase(), a2=u3w2(M), b2=u3w2(w).replace(/^“(.)/,(m,c)=>'“'+c.toLowerCase());
  return kind==='rhyme'?[`${a}, ${b}: they do not sound the same.`,`${a2}, ${b2}: hai từ này nghe không giống nhau.`]:[`${a}, ${b}: they do not start the same.`,`${a2}, ${b2}: hai từ này bắt đầu khác nhau.`] }
/* where the cards of a listening task go: a new one in each chapter (basket, bag, bucket, plate) */
const U3BOX={'do/gio':['in the basket','vào giỏ'],'do/tui':['in the bag','vào túi'],'do/xo-xeng':['in the bucket','vào xô'],'do/dia':['on the plate','lên đĩa'],'do/khay':['on the tray','lên khay']};
/** the question of a listening task: "Tap the cards, and listen. Put the one that starts like sun in the bag!" (again: the second question of a page) */
function u3hearAsk(kind,model,box,again){ const B=U3BOX[box||'do/gio'], w=model?u3w1(U3.WORD[model]):'', m=model==='do/pip'?w:w.toLowerCase();
  if(kind==='sound') return again?[`And who makes this sound? Put it ${B[0]}!`,`Còn tiếng này của ai? Con bỏ ${B[1]} nhé!`]:[`Tap the cards, and listen. Put the one who makes this sound ${B[0]}!`,`Con chạm vào các thẻ để nghe. Con bỏ ${B[1]} bạn nào kêu như thế này nhé!`];
  const v=kind==='rhyme'?['sounds like','nghe giống']:['starts like','bắt đầu giống'];
  return again?[`Listen again. Put the one that ${v[0]} *${m}* ${B[0]}!`,`Con nghe lại nhé. Con bỏ ${B[1]} thẻ nào ${v[1]} “${m}”!`]:[`Tap the cards, and listen. Put the one that ${v[0]} *${m}* ${B[0]}!`,`Con chạm vào các thẻ để nghe. Con bỏ ${B[1]} thẻ nào ${v[1]} “${m}” nhé!`] }
/* the ways to show the names (each draws one name on a thing; i: which of the three) */
const U3NMC=['#F7A9B8','#9ED8F0','#FFE066','#B9E6C9'];
const u3nmTxt=(n,x,y,max,fs=22,fill='#3A1B49')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${fs}" fill="${fill}"${n.length*fs*.6>max?` textLength="${max}" lengthAdjust="spacingAndGlyphs"`:''}>${esc(n)}</text>`;
const U3NAME={ the:{},
  bong:{ask:['Tap the balloon with your name!','Con chạm vào quả bóng bay có tên con nhé!'],sfx:'pop',art:(n,i)=>`<svg viewBox="0 0 120 150"><path d="M60 116 q-7 16 3 32" fill="none" stroke="#3A1B49" stroke-width="3" stroke-linecap="round"/><path d="M52 118 l8 -9 l8 9z" fill="${U3NMC[i%4]}" stroke="#3A1B49" stroke-width="4" stroke-linejoin="round"/><ellipse cx="60" cy="58" rx="54" ry="54" fill="${U3NMC[i%4]}" stroke="#3A1B49" stroke-width="5"/><ellipse cx="38" cy="34" rx="9" ry="13" fill="#fff" opacity=".5"/>${u3nmTxt(n,60,67,92)}</svg>`},
  thu:{ask:['Tap the letter box with your name!','Con chạm vào hộp thư có tên con nhé!'],sfx:'tap',art:(n,i)=>`<svg viewBox="0 0 120 150"><rect x="54" y="78" width="12" height="68" fill="#B07A45" stroke="#3A1B49" stroke-width="4"/><path d="M8 86 V44 a30 30 0 0 1 30 -30 h44 a30 30 0 0 1 30 30 V86Z" fill="${U3NMC[i%4]}" stroke="#3A1B49" stroke-width="5" stroke-linejoin="round"/><path d="M96 40 v-26 h16 v12 h-12" fill="#E8607E" stroke="#3A1B49" stroke-width="4" stroke-linejoin="round"/><rect x="16" y="40" width="88" height="34" rx="8" fill="#fff" stroke="#3A1B49" stroke-width="3"/>${u3nmTxt(n,60,65,80)}</svg>`},
  toa:{ask:['Tap the train car with your name!','Con chạm vào toa tàu có tên con nhé!'],sfx:'bell',art:(n,i)=>`<svg viewBox="0 0 130 110"><path d="M0 70 h130" stroke="#3A1B49" stroke-width="5" stroke-linecap="round"/><rect x="8" y="18" width="114" height="60" rx="10" fill="${U3NMC[i%4]}" stroke="#3A1B49" stroke-width="5"/><rect x="2" y="10" width="126" height="14" rx="7" fill="#E8607E" stroke="#3A1B49" stroke-width="4"/><rect x="18" y="32" width="94" height="34" rx="7" fill="#fff" stroke="#3A1B49" stroke-width="3"/>${u3nmTxt(n,65,57,86)}<circle cx="34" cy="88" r="13" fill="#fff" stroke="#3A1B49" stroke-width="5"/><circle cx="96" cy="88" r="13" fill="#fff" stroke="#3A1B49" stroke-width="5"/><circle cx="34" cy="88" r="3" fill="#3A1B49"/><circle cx="96" cy="88" r="3" fill="#3A1B49"/></svg>`},
  co:{ask:['Tap the flag with your name!','Con chạm vào lá cờ có tên con nhé!'],sfx:'whoosh',art:(n,i)=>`<svg viewBox="0 0 130 140"><rect x="10" y="6" width="9" height="130" rx="4" fill="#B07A45" stroke="#3A1B49" stroke-width="4"/><circle cx="14.5" cy="8" r="8" fill="#FFD21F" stroke="#3A1B49" stroke-width="4"/><path d="M19 20 H124 l-14 26 l14 26 H19Z" fill="${U3NMC[i%4]}" stroke="#3A1B49" stroke-width="5" stroke-linejoin="round"/>${u3nmTxt(n,64,55,80)}</svg>`},
  qua:{ask:['Tap the present with your name!','Con chạm vào hộp quà có tên con nhé!'],sfx:'magic',art:(n,i)=>`<svg viewBox="0 0 120 140"><path d="M60 34 q-30 -34 -34 -6 q0 12 34 6 q30 -34 34 -6 q0 12 -34 6" fill="#E8607E" stroke="#3A1B49" stroke-width="4" stroke-linejoin="round"/><rect x="6" y="34" width="108" height="22" rx="6" fill="${U3NMC[i%4]}" stroke="#3A1B49" stroke-width="5"/><rect x="14" y="56" width="92" height="78" rx="6" fill="${U3NMC[i%4]}" stroke="#3A1B49" stroke-width="5"/><rect x="20" y="76" width="80" height="36" rx="8" fill="#fff" stroke="#3A1B49" stroke-width="3"/>${u3nmTxt(n,60,102,72)}</svg>`},
  den:{ask:['Tap the lantern with your name!','Con chạm vào chiếc đèn lồng có tên con nhé!'],sfx:'bell',art:(n,i)=>`<svg viewBox="0 0 120 150"><path d="M60 2 v14" stroke="#3A1B49" stroke-width="4" stroke-linecap="round"/><rect x="38" y="14" width="44" height="12" rx="4" fill="#B07A45" stroke="#3A1B49" stroke-width="4"/><path d="M38 26 Q4 70 38 114 H82 Q116 70 82 26Z" fill="${['#FF8A3D','#F7A9B8','#FFE066','#9ED8F0'][i%4]}" stroke="#3A1B49" stroke-width="5" stroke-linejoin="round"/><rect x="38" y="114" width="44" height="12" rx="4" fill="#B07A45" stroke="#3A1B49" stroke-width="4"/><path d="M52 126 v18 M60 126 v22 M68 126 v18" stroke="#E8607E" stroke-width="4" stroke-linecap="round"/><rect x="22" y="52" width="76" height="34" rx="8" fill="#fff" stroke="#3A1B49" stroke-width="3"/>${u3nmTxt(n,60,77,68)}</svg>`},
};
U3.COMMON.push(...Object.values(U3NAME).filter(v=>v.ask).map(v=>['C',v.ask[0],v.ask[1]]));
/** move a finger along one line: the shared core of trace (a path of the story) and write (the strokes of a letter) */
async function u3traceCore(sc,D){ const pts=u3path(D.path,D.smooth!==false), N=pts.length-1, box=sc.box, mover=D.mover&&sc.ids[D.mover], S2=p=>`${(p[0]*2).toFixed(1)},${(p[1]*1.4).toFixed(1)}`;
    const svg=el(`<svg class="u3trace${D.wide?' wide':''}" viewBox="0 0 200 140"><polyline class="gd0" points="${D.noGuide?'':pts.map(S2).join(' ')}"/><polyline class="gd" points="${D.noGuide?'':pts.map(S2).join(' ')}"/><polyline class="ln0" points=""/><polyline class="ln" style="--tc:${D.col||'#E8607E'}" points=""/></svg>`); box.append(svg);
    const st=el(`<div class="u3start" style="left:${pts[0][0]}%;top:${pts[0][1]}%"></div>`); box.append(st); const l0=$('.ln0',svg), l1=$('.ln',svg); let k=0, drawing=false, strays=0; const g=gate();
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
    if(AUTO) (async()=>{ await u3wait(u3kidMs()); const T=HASH==='auto'?5:Math.max(30,1700*SPEED/N); for(;k<N;){ if(!RUN||RUN.aborted) return; k++; place(); await u3wait(T) } g.done() })();
    try{ await g.p }finally{ hstop=true; clearTimeout(ht); removeEventListener('pointerdown',onD,true); Hand.hide(); box.removeEventListener('pointerdown',dn); box.removeEventListener('pointermove',move); box.removeEventListener('pointerup',up); box.removeEventListener('pointercancel',up) }
    touchLearned('trace'); st.remove(); $('.gd',svg).remove(); $('.gd0',svg).remove(); if(!D.keepLine){ svg.animate([{opacity:1},{opacity:0}],{duration:u3ms(600),delay:u3ms(500),fill:'forwards'}) } SFX.chime(); if(!D.noRec) u3rec(D.sk,D.c||'trace',strays<3) }
/** points of a path: a few given points, made round (smooth) and cut into small steps */
function u3path(P,smooth){ let pts=P.map(p=>p.slice());
  if(smooth) for(let r=0;r<3;r++){ const q=[pts[0]]; for(let i=0;i<pts.length-1;i++){ const a=pts[i], b=pts[i+1]; q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]) } q.push(pts[pts.length-1]); pts=q }
  const out=[pts[0]]; for(let i=1;i<pts.length;i++){ const a=out[out.length-1], b=pts[i], d=Math.hypot((b[0]-a[0])*2,(b[1]-a[1])*1.4), n=Math.max(1,Math.round(d/3.2)); for(let j=1;j<=n;j++) out.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]) } return out }

/* ---------------- pages and chapters ---------------- */
/** a page keeps the place, the friends and the things of the page before, unless it says otherwise (cast / props replace; cast2 / props2 add or change by id; rm takes away) */
function u3resolve(L,i){ let bg=null, cast=[], props=[], dark=false;
  for(let k=0;k<=i;k++){ const P=L.pages[k]; if(P.bg){ if(P.bg!==bg&&!P.keep){ props=[] } bg=P.bg } if(P.cast) cast=P.cast.slice(); if(P.props) props=P.props.slice(); if('dark' in P) dark=P.dark;
    const idOf=c=>(c[3]&&c[3].id)||String(c[0]).toLowerCase();
    for(const c of P.cast2||[]){ const j=cast.findIndex(x=>idOf(x)===idOf(c)); if(j>=0) cast[j]=c; else cast.push(c) }
    for(const p of P.props2||[]){ const j=props.findIndex(x=>x[0]===p[0]); if(j>=0) props[j]=p; else props.push(p) }
    if(P.rm){ cast=cast.filter(c=>!P.rm.includes(idOf(c))); props=props.filter(p=>!P.rm.includes(p[0])) }
    if(k<i&&P.end){ for(const [id,x,b,o] of P.end){ const j=cast.findIndex(c=>idOf(c)===id); if(j>=0){ const c=cast[j].slice(); if(x!=null) c[1]=x; if(b!=null) c[2]=b; c[3]={...(c[3]||{}),...(o||{})}; cast[j]=c } else { const q=props.findIndex(p=>p[0]===id); if(q>=0){ const p=props[q].slice(); if(x!=null) p[2]=x; if(b!=null) p[3]=b; p[5]={...(p[5]||{}),...(o||{})}; if(o&&o.art) p[1]=o.art; if(o&&o.hide===false) delete p[5].hide; props[q]=p } } } } }
  return {...L.pages[i],bg,cast,props,dark} }
const U3KIND={doc:['Read','Đọc'],xem:['Watch','Xem'],lam:['Do','Làm']};
async function u3page(L,i,old){ const P=u3resolve(L,i), sc=u3scene(P); RUN.u3.pg=i; RUN.u3.sc=sc; RUN.step=i; RUN.gate=false; RUN.qs=[]; RUN.qfn=null; unpinHand(); Hand.hide();
  $('.u3no',sc.pg).textContent=(i+1)+' / '+L.pages.length; if(U3.TRIAL&&U3.q.get('nhan')!=='0') sc.pg.append(el(`<i class="u3kind">${U3KIND[P.t][1]}</i>`));
  u3log({ev:'page',t:P.t,n:i,title:P.n||''}); setCaption('',''); const c=$('#caption'); if(c) c.innerHTML='';
  { const D0=P.do?(Array.isArray(P.do)?P.do:[P.do]):[]; const d0=D0.find(d=>U3.PRE&&U3.PRE[d.k]); if(d0){ try{ U3.PRE[d0.k](sc,d0) }catch(e){ console.error(e) } } }
  await u3show(sc,old);
  let un=null; if(u3RM()&&(P.t==='xem'||P.funny)) un=calmScene(sc.box);
  try{
    if(P.go&&!FAST){ const kids=Object.values(sc.ids).filter(e=>e.classList.contains('skid')&&!e.classList.contains('hide')); await Promise.all(kids.map((e,j)=>{ const p=u3pos(e); e.style.left=(-12-j*9)+'%'; const stop=stepsOn(e,'phai'); return u3mv(e,p.x,p.b,900+j*120,{ease:'linear'}).then(()=>stop()) })) }
    if(P.pre) await u3anim(sc,P.pre);
    for(const l of P.say||[]) await say(l[1],l[2],{who:l[0],q:false});
    if(P.anim) await u3anim(sc,P.anim);
    if(P.do){ const D=P.do, steps=Array.isArray(D)?D:[D];
      for(const d of steps){ RUN.u3.first=true; if(d.pre) await u3anim(sc,d.pre); if(d.k==='write') U3.writePre(sc,d); if(U3.PRE&&U3.PRE[d.k]) U3.PRE[d.k](sc,d); if(d.cmd){ RUN.qfn=()=>say(d.cmd[0],d.cmd[1],{replay:true}); await say(d.cmd[0],d.cmd[1],{q:true}) } RUN.gate=true; turn('kid'); sc.box.classList.add('u3busy');
        try{ await U3DO[d.k](sc,d,P) }finally{ sc.box.classList.remove('u3busy') } turn(null);
        if(d.then&&!(d.k==='tap'||d.k==='pick'||d.k==='nghe'||U3.OWN[d.k])) await u3anim(sc,d.then);
        if(d.done) await u3anim(sc,d.done); if(d.pr&&d.k!=='nghe'&&!U3.OWN[d.k]) await u3praise(d.pr,RUN.u3.first!==false); if(d.end) for(const l of d.end) await say(l[1],l[2],{who:l[0],q:false}) } }
    if(P.after) await u3anim(sc,P.after);
  }finally{ if(un) un() }
  await u3turn(sc); return sc }
/** the recorded voice of Unit 3 (voice/<lang>.json, groups u3-chung and u3-man<li>): the index first (the trial never asks for it
    otherwise), then the shared lines and the first file of the chapter; the rest of the chapter loads while the child plays (phiếu #27, as Unit 5) */
async function u3voice(li){ if(FAST||HASH==='time'||(inDev()&&DEV.mute)) return; try{ const set=vSet(isVi()?'vi':'en'); VOICE.active=set;
    await Promise.race([voiceInit(set),rawWait(6000)]); const P=(VOICE.idx[set]||{}).p; if(!P||!P['u3-man'+li]) return;
    const need=[...new Set([...(P['u3-chung']||[]),...P['u3-man'+li].slice(0,1)])], rest=[...P['u3-man'+li].slice(1),...(P['u3-man'+(li+1)]||[]).slice(0,1)];
    await Promise.race([vFetchList(set,need),rawWait(8000)]); vFetchList(set,rest) }catch(e){} }
/** is the whole chapter recorded? (then it plays the recordings; else the device voice reads all of it: never a mix) */
function u3allRecorded(L){ try{ const set=vSet(isVi()?'vi':'en'); if(!VOICE.idx[set]) return false; const lines=u3lines(L); return lines.length>0&&lines.every(l=>!!vEntry(set,u3clean(isVi()?l.vi:l.en),false,l.who&&l.who!=='C'&&l.who!=='P'?l.who:false)) }catch(e){ return false } }
/** every line of a chapter: [{who,en,vi}] (also used to write voice/pending-unit3.json and the pages in docs/) */
/* lines put together while playing (also listed by u3lines, for the recorded voice; voice/tools/cau_ghep.py looks for these two patterns) */
const u3shareLine=(N,more)=>[`${N[more][0]} has more. That is not fair! Move one to ${N[1-more][0]}.`,`${N[more][1]} có nhiều hơn. Chưa đều! Con chuyển một cái sang cho ${N[1-more][1]} nhé.`];
const u3likeLine=who=>[`You said it, just like ${who}!`,`Con nói giống hệt ${who}!`];   // the app says: `You said it, just like ${D.who}!`
function u3lines(L){ if(L.build) L.build(L,true); const out=[], add=(who,en,vi)=>{ if(en) out.push({who:who||'C',en:u3clean(en),vi:u3clean(vi||'')}) }, ops=a=>{ for(const o of a||[]){ if(o[0]==='say') add(o[1],o[2],o[3]); if(o[0]==='par'||o[0]==='seq') ops(o[1]) } };
  const pair=(p,who)=>{ if(p) add(who,p[0],p[1]) };
  for(const P of L.pages){ (P.say||[]).forEach(l=>add(l[0],l[1],l[2])); ops(P.pre); ops(P.anim); ops(P.after);
    for(const d of P.do?(Array.isArray(P.do)?P.do:[P.do]):[]){ pair(d.cmd); ops(d.pre); ops(Array.isArray(d.then)?d.then:null); ops(d.done); pair(d.pr); if(d.pr&&d.pr[0].startsWith('You ')) pair(again(d.pr)); (d.end||[]).forEach(l=>add(l[0],l[1],l[2])); pair(d.ask); pair(d.first); pair(d.second);
      if(d.k==='nghe'){ ops(d.q); const M=d.model?U3.WORD[d.model]:null; d.cards.forEach((a,i)=>{ const w=U3.WORD[a]; if(w&&!(d.snd&&d.snd[a])) add('C',w[0],w[1]); if(i!==d.ok){ const L=u3hearNo(d.kind,M,w||['',''],d.no&&d.no[i]); if(L) add('C',L[0],L[1]) } }) }
      U3.toyLines(d,add,ops,pair);
      for(const R of d.rounds||[]){ pair(R.ask); pair(R.pr); if(R.pr&&R.pr[0].startsWith('You ')) pair(again(R.pr)); ops(R.pre); ops(R.then); (R.lab||[]).forEach(x=>pair(x)) }
      (d.lab||[]).forEach(x=>pair(x)); if(d.bad) (Array.isArray(d.bad)?[d.bad]:Object.values(d.bad)).forEach(x=>pair(x));
      Object.values(d.each||{}).forEach(x=>add(x[2],x[0],x[1])); Object.values(d.then&&!Array.isArray(d.then)?d.then:{}).forEach(ops); Object.values(d.onPut||{}).forEach(ops); (d.thenStep||[]).forEach(ops); if(d.model) add(d.who,d.model[0],d.model[1]); if(d.k==='share'&&d.names) for(const m of [0,1]){ const J=u3shareLine(d.names,m); add('C',J[0],J[1]) } if(d.k==='mic'&&d.who&&d.model){ const J=u3likeLine(d.who); add('C',J[0],J[1]) } if(d.anim) ops(d.anim); if(d.k==='like') for(const it of d.items) add(d.who,d.frame[0].replace('{x}',it[1]),d.frame[1].replace('{x}',it[2])); if(d.onPick) ops(d.onPick) } }
  if(L.clue) add('C',L.clue[1],L.clue[2]); const R=U3.RW&&U3.RW[U3.L.indexOf(L)]; if(R){ pair(R.cmd); pair(R.pr) } if(L.bye) L.bye.forEach(l=>add(l[0],l[1],l[2])); if(L.build) L.build(L);
  return out }
/** the lines of a chapter in the order they are said, with every thing the child does in between: [{t,n,ev:[{k:'say',role,who,en,vi}|{k:'act',what}]}]
    (roles: story · cmd · praise · echo (Polly repeats a word) · react (said only after a wrong answer)). Used by tools/u3/kiem_cau.py and tools/u3/xuat.py */
function u3walk(L,all){ if(L.build) L.build(L,all); const pages=[];
  L.pages.forEach((P0,i)=>{ const P=u3resolve(L,i), ev=[]; const echo=(who,en)=>who==='P'&&u3clean(en).split(/\s+/).length<=4;
    const add=(role,who,en,vi)=>{ if(en) ev.push({k:'say',role:role==='story'&&echo(who,en)?'echo':role,who:who||'C',en:u3clean(en),vi:u3clean(vi||'')}) }, act=what=>ev.push({k:'act',what});
    const ops=(a,role='story')=>{ for(const o of a||[]){ if(o[0]==='say') add(role,o[1],o[2],o[3]); if(o[0]==='par'||o[0]==='seq') ops(o[1],role) } }, pair=(role,p,who)=>{ if(p) add(role,who,p[0],p[1]) };
    ops(P.pre); (P.say||[]).forEach(l=>add('story',l[0],l[1],l[2])); ops(P.anim);
    for(const d of P.do?(Array.isArray(P.do)?P.do:[P.do]):[]){ ops(d.pre); pair('cmd',d.cmd);
      if(d.k==='tap'){ for(const id of d.ids){ act('chạm'); if(d.then&&d.then[id]) ops(d.then[id]); const e=d.each&&d.each[id]; if(e) add('story',e[2],e[0],e[1]) } }
      else if(d.k==='pick'){ for(const R of d.rounds||[{...d,pre:null}]){ ops(R.pre); pair('cmd',R.ask||d.ask); (R.lab||d.lab||[]).forEach(x=>pair('react',x)); act('chọn'); pair('praise',R.pr); ops(R.then) } }
      else if(d.k==='mic'){ pair('cmd',d.ask||U3.COMMON[3].slice(1)); act('nói vào micro'); pair('praise',U3.COMMON[5].slice(1)) }
      else if(d.k==='sign'){ pair('cmd',U3.SIGN[1]); act('tô chữ đầu của tên mình'); pair('praise',U3.SIGN[2]) }
      else if(d.k==='like'){ act('chọn một món (món nào cũng đúng)'); const it=d.items[0]; add('story',d.who,d.frame[0].replace('{x}',it[1]),d.frame[1].replace('{x}',it[2])); pair('cmd',U3.COMMON[3].slice(1)); act('nói vào micro'); pair('praise',U3.COMMON[5].slice(1)) }
      else if(d.k==='nghe'){ ops(d.q); pair('cmd',d.ask); const M=d.model?U3.WORD[d.model]:null; d.cards.forEach((a,i)=>{ if(i!==d.ok) pair('react',u3hearNo(d.kind,M,U3.WORD[a]||['',''],d.no&&d.no[i])) }); act('nghe rồi kéo thẻ vào hộp'); ops(Array.isArray(d.then)?d.then:null); pair('praise',d.pr) }
      else if(U3.OWN[d.k]){ U3.toyWalk(d,{add,ops,pair,act}) }
      else if(d.k==='name'){ pair('cmd',(U3NAME[d.as]&&U3NAME[d.as].ask)||U3.NAMEASK); act('chọn tên'); pair('praise',['You found your name!','Con tìm ra tên mình rồi!']) }
      else { if(d.bad) (Array.isArray(d.bad)?[d.bad]:Object.values(d.bad)).forEach(x=>pair('react',x)); pair('react',d.first); pair('react',d.second);
        act({count:'chạm và đếm',drag:'kéo thả',share:'chia',trace:'di ngón tay',hold:'nhấn giữ',seq:'chạm hai bước',body:'làm ngoài màn hình',write:'tô chữ',draw:'vẽ rồi chạm dấu tích xanh'}[d.k]||d.k); Object.values(d.onPut||{}).forEach(o=>ops(o)); (d.thenStep||[]).forEach(o=>ops(o)); if(d.anim) ops(d.anim) }
      if(Array.isArray(d.then)&&d.k!=='pick'&&d.k!=='nghe'&&!U3.OWN[d.k]) ops(d.then); ops(d.done); if(d.k!=='pick'&&d.k!=='nghe'&&!U3.OWN[d.k]) pair('praise',d.pr); (d.end||[]).forEach(l=>add('story',l[0],l[1],l[2])) }
    ops(P.after); act('lật trang'); pages.push({t:P.t,n:P.n||'',funny:!!P.funny,ev,kinds:(P.do?(Array.isArray(P.do)?P.do:[P.do]):[]).map(d=>d.k),sk:[...new Set((P.do?(Array.isArray(P.do)?P.do:[P.do]):[]).flatMap(d=>[d.sk,...(d.rounds||[]).map(R=>R.sk)]).filter(Boolean))]}) });
  const ev=[], R=U3.RW&&U3.RW[U3.L.indexOf(L)], bye=e=>(L.bye||[]).forEach(l=>e.push({k:'say',role:l[0]==='P'&&u3clean(l[1]).split(/\s+/).length<=4?'echo':'story',who:l[0],en:u3clean(l[1]),vi:u3clean(l[2])}));
  if(L.build&&all) L.build(L); if(L.clue) ev.push({k:'say',role:'story',who:'C',en:u3clean(L.clue[1]),vi:u3clean(L.clue[2])}); if(!R) bye(ev); ev.push({k:'act',what:'lật trang'});
  pages.push({t:'the',n:'Thẻ món ăn vào thực đơn',ev,kinds:[],sk:[]});
  if(R){ const e2=[{k:'say',role:'cmd',who:'C',en:u3clean(R.cmd[0]),vi:u3clean(R.cmd[1])},{k:'act',what:'chơi trò thưởng'},{k:'say',role:'praise',who:'C',en:u3clean(R.pr[0]),vi:u3clean(R.pr[1])}]; bye(e2); e2.push({k:'act',what:'lật trang'}); pages.push({t:'thuong',n:'Trò thưởng: '+R.n,ev:e2,kinds:[R.k],sk:[]}) }
  return pages }
/** play a chapter. from…to: only those pages (no clue card). list: only these pages, in this order (for filming; to==='end': then the clue card) */
async function u3level(li,from=0,to=null,list=null){ const L=U3.L[li]; ac(); try{ if(!window.__u3nomusic) Music.start() }catch(e){}
  RUN={aborted:false,start:Date.now(),lesson:100+li,u3:{li,pg:0,rec:false},replay:!!(u3S().done[li])}; abortFns.clear(); document.body.classList.add('u3'); renderPlay();
  try{ if(TALL.matches) onTurn() }catch(e){}
  try{ const s=window.speechSynthesis; if(s&&!AUTO){ const u=new SpeechSynthesisUtterance(' '); u.volume=0; s.speak(u) } }catch(e){}   // Safari: the first words must come from a touch
  if(L.build) L.build(L);   // the review chapter chooses its stations from what this child needs
  await u3voice(li); if(RUN.aborted) return;   // the recorded voice, when the whole chapter has it
  RUN.u3.rec=u3allRecorded(L); u3log({ev:'level',li,rec:RUN.u3.rec,lang:S.lang,name:S.child&&S.child.name});
  let ended=false, sc=null;
  try{ $('#card').innerHTML=''; const last=to==null||to==='end'?L.pages.length-1:Math.min(to,L.pages.length-1);
    const seq=list||[...Array(Math.max(0,last-from+1)).keys()].map(k=>k+from);
    for(const i of seq){ if(window.__u3sai) window.__autoWrong=window.__u3sai[li+':'+i]||0; sc=await u3page(L,i,sc); if(!list){ u3S().at={li,pg:i+1}; saveLocal() } }
    if(list?to==='end':to==null){ sc=await u3clue(li,sc); if(u3hasRW(li)&&(!list||U3.q.get('thuong')==='1')) sc=await u3reward(li,sc); ended=!list } }
  catch(e){ if(e!==ABORT) console.error(e) }
  const silent=RUN.silent; RUN.aborted=true; [...abortFns].forEach(f=>{ try{ f() }catch(e){} }); abortFns.clear(); Hand.hide(); unpinHand(); try{ speechSynthesis.cancel() }catch(e){} try{ Music.stop() }catch(e){}
  if(ended){ u3S().done[li]=(u3S().done[li]||0)+1; u3S().at=null; save() }
  u3log({ev:'end',li,ended}); RUN=null; window.__u3done=(window.__u3done||0)+1; u3home() }
/** the end of a chapter: the clue card goes into the Clue Book (one kind of thing to collect, like the map pieces of Unit 1) */
async function u3clue(li,old){ const L=U3.L[li]; const pg=el(`<div class="u3pg"><div class="u3end"><div class="u3card">${L.clue?u3art(L.clue[0]):''}<b></b>${S.child&&S.child.name?`<i>${esc(S.child.name)}</i>`:''}</div><div class="u3who2" style="width:min(56cqh,36cqw)">${u3whoSVG(li+1)}</div></div></div>`); const sc={pg,box:pg,ids:{},P:{t:'doc'}};
  await u3show(sc,old); SFX.magic(); confetti(); if(L.clue){ $('.u3card b',pg).textContent=isVi()?L.clue[2]:L.clue[1]; await say(L.clue[1],L.clue[2],{q:false}) }
  if(!u3hasRW(li)) for(const l of L.bye||[]) await say(l[1],l[2],{who:l[0],q:false}); await u3turn(sc); return sc }

/* ---------------- the reward game after each chapter (24/12): free play, nothing can go wrong, it ends by itself ----------------
   pop: things fly by, tap them · music: tap the keys, each one sings · peek: tap the hiding places · fire: tap the sky */
const u3hasRW=li=>!!(U3.RW&&U3.RW[li])&&U3.q.get('thuong')!=='0';
function u3rwNudge(pick,click){ let n=0,t=null,off=false; const arm=()=>{ clearTimeout(t); if(!off&&!AUTO) t=setTimeout(go,[5000,7000,9000][Math.min(n,2)]*Math.max(.3,SPEED)) };
  const go=async()=>{ if(off) return; const e=pick(); n++; if(e&&e.isConnected){ try{ await Hand.moveTo(center(e),500); await Hand.tap(); if(n>=3&&click&&!off) click(e) }catch(_){} Hand.hide() } arm() };
  arm(); return {hit(){ n=0; arm() },stop(){ off=true; clearTimeout(t); Hand.hide() }} }
const U3RW={
  async pop(sc,R){ const g=gate(); let n=0, alive=true, id=0, tm=null; u3num(sc,0); const quick=AUTO&&HASH==='auto';
    const hit=e=>{ if(!alive||e.dataset.hit) return; e.dataset.hit='1'; delete e.dataset.live; n++; nd.hit(); if(R.sfx) u3sfx(R.sfx); else SFX.pop(); tone(520+n*40,.1,'triangle',.1); burst(center(e),{n:8}); u3num(sc,n); e.getAnimations().forEach(a=>a.pause()); e.classList.add('u3pop'); setTimeout(()=>e.remove(),220); if(n>=R.goal){ alive=false; setTimeout(()=>g.done(),quick?5:u3ms(500)) } };
    const spawn=()=>{ if(!alive||sc.box.querySelectorAll('.u3fly').length>=(R.max||5)) return; const k=id++, art=R.art[k%R.art.length], w=R.w||10, x=(R.x0||18)+((k*37)%((R.x1||82)-(R.x0||18)));
      const e=el(`<button class="u3p u3fly" style="width:${w}%">${u3art(art)}</button>`); e.dataset.live='1'; e.dataset.id='rw'+k; e.dataset.art=art; e.dataset.on='*'; sc.box.append(e);
      const dur=quick?900:u3ms(R.ms||6200)*(0.85+((k*13)%7)/20); let K;
      if(R.dir==='across'){ const b=(R.b0||52)+((k*29)%((R.b1||84)-(R.b0||52))); e.style.bottom=b+'%'; K=[{left:'-10%'},{left:'110%'}] }
      else if(R.from){ e.style.left=x+'%'; K=[{left:R.from[0]+'%',bottom:R.from[1]+'%'},{left:(R.from[0]+x)/2+'%',bottom:'70%',offset:.45},{left:x+'%',bottom:'112%'}] }
      else { e.style.left=x+'%'; K=[{bottom:'-20%',translate:'-50% 0'},{bottom:'46%',translate:'calc(-50% + 4cqw) 0',offset:.5},{bottom:'112%',translate:'-50% 0'}] }
      const a=e.animate(K,{duration:dur,easing:'linear'}); a.onfinish=()=>e.remove(); e.addEventListener('click',ev=>{ ev.stopPropagation(); hit(e) }) };
    const nd=u3rwNudge(()=>sc.box.querySelector('.u3fly:not([data-hit])'),hit);
    tm=setInterval(spawn,quick?120:u3ms(R.every||1100)); spawn(); abortFns.add(()=>{ alive=false; clearInterval(tm) });
    if(AUTO) (async()=>{ while(alive&&RUN&&!RUN.aborted){ await u3wait(u3kidMs()+70); const e=sc.box.querySelector('.u3fly:not([data-hit])'); if(e) e.click() } })();
    try{ await g.p }finally{ alive=false; clearInterval(tm); nd.stop(); sc.box.querySelectorAll('.u3fly').forEach(e=>e.remove()) } },
  async music(sc,R){ const els=R.keys.map(i=>sc.ids[i]), g=gate(), F=R.notes||[523,587,659,784,880,1047,1175,1319,1568], mv=R.mover&&sc.ids[R.mover]; let n=0, over=false; u3num(sc,0);
    const hit=e=>{ if(over) return; const i=els.indexOf(e); n++; nd.hit(); tone(F[i%F.length],.42,'triangle',.13); tone(F[i%F.length]*2,.2,'sine',.04); e.classList.remove('u3pop'); void e.offsetWidth; e.classList.add('u3pop'); e.classList.add(R.stay?'lit2':'lit'); if(!R.stay) setTimeout(()=>e.classList.remove('lit'),450); burst(center(e),{n:4}); u3num(sc,n);
      if(mv){ const p=u3pos(e); u3mv(mv,p.x+(R.dx||0),p.b+(R.dy||0),200,{arc:8}).catch(()=>{}) } if(n>=R.goal){ over=true; setTimeout(()=>g.done(),AUTO&&HASH==='auto'?5:u3ms(600)) } };
    els.forEach(e=>{ e.dataset.live='1'; e.addEventListener('click',ev=>{ ev.stopPropagation(); hit(e) }) });
    const nd=u3rwNudge(()=>els[n%els.length],hit);
    if(AUTO) (async()=>{ while(!over&&RUN&&!RUN.aborted){ await u3wait(u3kidMs()+70); els[n%els.length].click() } })();
    try{ await g.p }finally{ nd.stop(); els.forEach(e=>{ delete e.dataset.live }) } },
  async peek(sc,R){ const g=gate(), places=R.hides.map(h=>sc.ids[h[0]]); let n=0;
    const hit=p=>{ if(p.dataset.hit) return; const h=R.hides[places.indexOf(p)], c=sc.ids[h[1]]; p.dataset.hit='1'; delete p.dataset.live; nd.hit(); p.classList.add('u3shake'); setTimeout(()=>p.classList.remove('u3shake'),900); u3sfx(h[2]||'pop'); c.classList.remove('hide'); const q=u3pos(c); u3mv(c,q.x+(h[4]||0),q.b+(h[3]==null?12:h[3]),320,{arc:3}).catch(()=>{}); burst(center(p),{n:6}); n++; u3num(sc,n); if(n>=places.length) setTimeout(()=>g.done(),AUTO&&HASH==='auto'?5:u3ms(900)) };
    places.forEach(p=>{ p.dataset.live='1'; p.addEventListener('click',ev=>{ ev.stopPropagation(); hit(p) }) }); u3num(sc,0);
    const nd=u3rwNudge(()=>places.find(p=>!p.dataset.hit),hit);
    if(AUTO) (async()=>{ for(const p of places){ await u3wait(u3kidMs()+70); if(!RUN||RUN.aborted) return; p.click() } })();
    try{ await g.p }finally{ nd.stop() } },
  async fire(sc,R){ const g=gate(); let n=0, over=false; const z=el('<button class="u3z u3sky" style="left:50%;top:31%;width:100%;aspect-ratio:200/86;border-radius:0"></button>'); z.dataset.live='1'; z.dataset.id='sky'; sc.box.append(z); u3num(sc,0);
    const at=(x,b)=>{ if(over) return; n++; nd.hit(); const f=el(`<div class="u3p u3pop" data-on="*" style="left:${x}%;bottom:${b-8}%;width:${13+(n%3)*4}%;pointer-events:none;z-index:2">${u3art('do/phao-hoa')}</div>`); sc.box.append(f); u3sfx('firework'); u3num(sc,n);
      setTimeout(()=>{ f.animate([{opacity:1},{opacity:0}],{duration:u3ms(700),fill:'forwards'}).finished.then(()=>f.remove(),()=>f.remove()) },u3ms(650)); if(n>=R.goal){ over=true; setTimeout(()=>g.done(),AUTO&&HASH==='auto'?5:u3ms(1100)) } };
    z.addEventListener('click',ev=>{ ev.stopPropagation(); const r=sc.box.getBoundingClientRect(); if(ev.clientX||ev.clientY) at((ev.clientX-r.left)/r.width*100,100-(ev.clientY-r.top)/r.height*100); else at(20+(n*23)%60,56+(n*11)%30) });
    const nd=u3rwNudge(()=>z,()=>at(20+(n*23)%60,56+(n*11)%30));
    if(AUTO) (async()=>{ while(!over&&RUN&&!RUN.aborted){ await u3wait(u3kidMs()+70); z.click() } })();
    try{ await g.p }finally{ nd.stop(); z.remove() } },
};
async function u3reward(li,old){ const R=U3.RW[li], L=U3.L[li], P={t:'lam',n:R.n,bg:R.bg,cast:R.cast||[],props:R.props||[],de:'trò thưởng'}, sc=u3scene(P); RUN.u3.pg=L.pages.length; RUN.u3.sc=sc; RUN.gate=false; RUN.qfn=null; unpinHand(); Hand.hide();
  if(U3.TRIAL&&U3.q.get('nhan')!=='0') sc.pg.append(el(`<i class="u3kind">Chơi</i>`)); u3log({ev:'page',t:'thuong',n:L.pages.length,title:R.n}); setCaption('',''); const c=$('#caption'); if(c) c.innerHTML='';
  await u3show(sc,old); RUN.qfn=()=>say(R.cmd[0],R.cmd[1],{replay:true}); await say(R.cmd[0],R.cmd[1],{q:true}); RUN.gate=true; turn('kid'); sc.box.classList.add('u3busy');
  try{ await U3RW[R.k](sc,R) }finally{ sc.box.classList.remove('u3busy') } turn(null); u3num(sc,null);
  SFX.magic(); confetti(); await say(R.pr[0],R.pr[1],{q:false}); for(const l of L.bye||[]) await say(l[1],l[2],{who:l[0],q:false}); await u3turn(sc); return sc }
/** Pip on the menu: hungry at first, fuller with every card */
function u3whoSVG(n){ return u3art(n<=0?'do/pip-doi':n<4?'do/pip':n<8?'do/pip-yum':n<10?'do/pip-vui':'do/pip-no') }

/* ---------------- home: the Clue Book and the chapters ---------------- */
const U3LOCK=`<b class="lk"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 19 v-6 a7 7 0 0 1 14 0 v6" fill="none" stroke="#3A1B49" stroke-width="4" stroke-linecap="round"/><rect x="8" y="18" width="24" height="18" rx="5" fill="#FFD21F" stroke="#3A1B49" stroke-width="3.5"/><circle cx="20" cy="27" r="3" fill="#3A1B49"/></svg></b>`;
function u3homeMusic(){ const go=()=>{ try{ if(!RUN&&!AUTO){ ac(); Music.start(); Music.level(1) } }catch(e){} }; go(); root.addEventListener('pointerdown',go,{once:true}) }
/* phiếu #29: ten plates on the picnic blanket fill up, one for each food Pip likes; the chapters open one after the other (as Unit 2, 28/12).
   ?duyet=1: all open, with the reviewer's tools; ?mo=1: all open. */
const U3PLATE=(art,i)=>`<svg viewBox="0 0 60 60"><ellipse cx="30" cy="33" rx="27" ry="24" fill="#fff" stroke="#3A1B49" stroke-width="2.6"/><ellipse cx="30" cy="33" rx="18" ry="16" fill="none" stroke="#E4DDEA" stroke-width="2"/>${art?art.replace(/^<svg/,'<svg x="13" y="14" width="34" height="34"'):`<text x="30" y="41" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="20" fill="#CFC6D8">${i+1}</text>`}</svg>`;
function u3home(){ document.body.classList.remove('dimbg','tcpage'); document.body.classList.add('u3'); const st=u3S(), n=U3.L.length, doneN=Object.keys(st.done).length, next=Math.min(n-1,[...Array(n).keys()].find(i=>!st.done[i])??n-1), DUYET=U3.q.get('duyet')==='1', open=DUYET||U3.q.get('mo')==='1';
  root.className='kid'; const name=S.child&&S.child.name||'', locked=i=>!open&&i>next&&!st.done[i];
  root.innerHTML=SCENE+`<div class="u3home"><div class="u3top"><div class="u3title">${isVi()?'Bữa tiệc mười món của Pip':'Pip’s Ten-Dish Feast'}</div><span class="u3badge">Unit 3</span><div class="u3sp"></div>
    <button class="u3btn ${isVi()?'':'on'}" id="u3en">English</button><button class="u3btn ${isVi()?'on':''}" id="u3vi">Tiếng Việt</button><a class="u3btn" href="../hoc/" aria-label="Về trang các Unit">← Các Unit</a>${DUYET?'<a class="u3btn" href="duyet.html">Trang duyệt</a>':''}</div>
   <div class="u3book"><div class="u3left"><h3>${isVi()?'Pip thích ăn gì?':'What does Pip like?'}</h3><div class="u3who2">${u3whoSVG(Math.min(10,Math.max(...Object.keys(st.done).map(Number).map(x=>x+1),0)))}</div>
     <div class="u3clues u3plates">${U3.L.slice(0,10).map((L,i)=>`<div class="u3clue ${st.done[i]?'got':''}">${U3PLATE(st.done[i]&&L.clue?u3art(L.clue[0]):'',i)}</div>`).join('')}</div></div>
   <div class="u3right">${U3.L.map((L,i)=>`<button class="u3ch ${locked(i)?'lock':''} ${i===next?'next':''}" data-i="${i}" aria-label="${esc(L.en)}"><b class="n">${i}</b>${st.done[i]?'<b class="ok"></b>':''}${locked(i)?U3LOCK:''}<span class="pic">${u3art('nen/'+L.bg0).replace(/^<svg/,'<svg preserveAspectRatio="xMidYMid slice"')}</span><span class="lb">${esc(isVi()?L.vi:L.en)}</span></button>`).join('')}</div></div>
   <div class="u3foot"><label>Tên bé <input id="u3name" value="${esc(S.u3ask?'':name)}" maxlength="12" ${S.u3ask?'class="need" placeholder="Gõ tên bé"':''}></label><label${DUYET?'':' hidden'}>Mở từ trang <select id="u3from"><option value="0">1</option></select></label><span id="u3note">${open?'Chạm một màn để chơi. Mọi màn đều mở.':'Chơi xong một màn thì màn sau mở.'}</span></div></div><div id="fx"></div>`;
  const sel=$('#u3from'); sel.innerHTML=[...Array(20).keys()].map(i=>`<option value="${i}">${i+1}</option>`).join('');
  $('#u3en').onclick=()=>{ S.lang='en'; save(); u3home() }; $('#u3vi').onclick=()=>{ S.lang='vi'; save(); u3home() };
  $('#u3name').onchange=e=>{ const v=e.target.value.trim(); if(v){ S.child={...(S.child||{}),name:v}; S.u3ask=0; e.target.classList.remove('need'); save() } };
  u3homeMusic();
  root.querySelectorAll('.u3ch').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; if(b.classList.contains('lock')){ b.classList.add('nope'); setTimeout(()=>b.classList.remove('nope'),400); SFX.soft(); const nx=root.querySelector('.u3ch.next'); if(nx){ nx.classList.remove('u3hop'); void nx.offsetWidth; nx.classList.add('u3hop'); try{ Hand.moveTo(center(nx),450).then(()=>Hand.tap()).then(()=>Hand.hide()).catch(()=>{}) }catch(e){} } return } SFX.pop(); const f=Math.min(+sel.value||0,U3.L[i].pages.length-1); u3level(i,f) }) }
function u3boot(){ if(!S.child){ S.child={name:U3.q.get('ten')||'Bin'}; S.consentMic=false; if(!U3.q.get('ten')) S.u3ask=1 } if(U3.q.get('ten')){ S.child.name=U3.q.get('ten'); S.u3ask=0 } if(U3.q.get('lang')) S.lang=U3.q.get('lang')==='vi'?'vi':'en'; S.limitMin=0; if(U3.q.get('sai')) window.__autoWrong=+U3.q.get('sai'); if(U3.q.get('moi')==='1'){ S.u3=null; S.seenTouch={} } saveLocal();
  window.__u3={L:U3.L,lines:u3lines,walk:u3walk,level:u3level,home:u3home,resolve:u3resolve}; onTurn();
  const m=U3.q.get('man'); if(m!=null&&U3.L[+m]){ const tr=(U3.q.get('trang')||'').split('-').map(x=>+x-1), go=()=>u3level(+m,isFinite(tr[0])&&tr[0]>=0?tr[0]:0,tr.length>1&&isFinite(tr[1])?tr[1]:(U3.q.get('trang')&&tr.length===1&&U3.q.get('mot')==='1'?tr[0]:null));
    if(AUTO||U3.q.get('ngay')==='1') go(); else { u3home(); const n=$('#u3note'); if(n) n.textContent='Chạm bất kỳ đâu để mở Màn '+m+'.'; addEventListener('pointerup',function f(){ removeEventListener('pointerup',f,true); go() },true) } }
  else u3home() }
