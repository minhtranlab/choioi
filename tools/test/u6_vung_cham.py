#!/usr/bin/env python3
"""Vùng chạm trên iPad cho bản thử Unit 6 (u6-thu/): mọi thứ bé phải chạm có vùng chạm ít nhất 64×64 px CSS và không bị lớp nào đè
(bản của vung_cham_ipad.py cho khung sách truyện Unit 6; cùng cách đo).

Chạy từng màn trong WebKit (nhân của Safari) giả iPad nằm ngang: chạm cảm ứng, màn 2x, user agent iPad.
  ipad10 1180×740 · ipadmini 1133×660 · ipadpro 1366×950
Màn tự chơi ở nhịp thật rút ngắn. Mỗi thứ bé phải chạm (đang chờ chạm: data-live, đồ để cầm, chỗ đặt, góc lật trang, micro), sau khi
hiện 0,55 giây và đã đứng yên, hoặc ngay trước lượt app tự chạm, được đo:
  - vùng chạm: từ tâm đi ra bốn phía tới chỗ elementFromPoint không còn là nó;
  - bị đè: 9 điểm trong hình của nó, điểm nào mà thứ trên cùng không phải nó.
Màn 10 mở đủ mọi trạm ôn (tram=all).
Từ 24/12: thứ đang bay trong trò thưởng (.u6fly) được đo lúc nó đã vào hẳn trong trang, kể cả khi đang bay; thứ đã bay ra khỏi trang thì không đo.
Không tính là bị đè: chỗ hứng cú chạm trượt (zm) nằm dưới các chỗ chạm thật (cố ý); góc khung của một hình tròn hoặc hình nghiêng mà bên dưới chỉ có trang;
hai thứ đang bay đi ngang qua nhau.
    python3 tools/test/u6_vung_cham.py                              # 11 màn · ipad10, ipadmini (~25 phút)
    python3 tools/test/u6_vung_cham.py --levels 0,5 --sizes ipad10
Thoát mã 1 khi có vùng chạm nhỏ hơn 64×64 hoặc bị đè."""
import argparse, json, os, socket, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SIZES = {'ipad10': (1180, 740), 'ipadmini': (1133, 660), 'ipadpro': (1366, 950)}
UA = 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
ap = argparse.ArgumentParser(); ap.add_argument('--levels', default='0,1,2,3,4,5,6,7,8,9,10'); ap.add_argument('--sizes', default='ipad10,ipadmini'); ap.add_argument('--min', type=int, default=64)
ap.add_argument('--jobs', type=int, default=2); ap.add_argument('--toc', type=float, default=0.35); ap.add_argument('--out', default='/tmp/u6-vung-cham.json'); A = ap.parse_args()
HOOK = r"""()=>{ if(window.__T) return; window.__T=[]; const oc=HTMLElement.prototype.click;
  const name=e=>(e.dataset&&e.dataset.id?'#'+e.dataset.id+' ':'')+e.tagName.toLowerCase()+'.'+String(e.className&&e.className.baseVal!=null?e.className.baseVal:e.className).trim().replace(/\s+/g,'.').slice(0,50);
  window.__measure=e=>{ try{ const r=e.getBoundingClientRect(); if(!r.width) return; const P=[.5,.15,.85]; let cov=0; const by={};
      const box=e.closest('.u6box'), fly=e.classList.contains('u6fly'), miss=/^zm/.test(e.dataset.id||'');
      if(box){ const q=box.getBoundingClientRect(), m=fly?40:0, cx0=r.left+r.width/2, cy0=r.top+r.height/2;   // a thing that has left the page is not waiting for a touch; a flying thing is measured once it is well inside the page
        if(fly?(cx0<q.left+m||cx0>q.right-m||cy0<q.top+m||cy0>q.bottom-m):(r.right<q.left||r.left>q.right||r.bottom<q.top||r.top>q.bottom)) return false }
      for(const a of P) for(const b of P){ const t=document.elementFromPoint(r.left+r.width*a,r.top+r.height*b); if(!t||!(t===e||e.contains(t))){
          if(t&&t===box) continue;                              // the page itself: this corner of the frame is not on the shape (a round or tilted thing), nothing lies over it
          if(t&&miss&&t.closest('.u6z')) continue;              // the catch-all spot zm lies under the real spots on purpose
          if(t&&fly&&t.closest('.u6fly')) continue;             // two flying things crossing
          cov++; const k=t?name(t):'(ngoài màn hình)'; by[k]=(by[k]||0)+1 } }
      const cx=r.left+r.width/2, cy=r.top+r.height/2, on=(x,y)=>{ const t=document.elementFromPoint(x,y); return !!t&&(t===e||e.contains(t)||(fly&&!!t.closest('.u6fly'))) };   // two flying things overlapping: a touch there pops one of them, either is right
      const ext=(dx,dy)=>{ let k=0; while(k<160&&on(cx+dx*(k+1),cy+dy*(k+1))) k++; return k };
      const ew=on(cx,cy)?ext(-1,0)+ext(1,0)+1:0, eh=on(cx,cy)?ext(0,-1)+ext(0,1)+1:0;
      window.__T.push({pg:RUN&&RUN.u6?RUN.u6.pg+1:null, el:name(e), w:Math.round(r.width), h:Math.round(r.height), ew, eh, cov, by}) }catch(err){} };
  const seen=new WeakSet(), first=new WeakMap();
  const moving=e=>{ try{ return e.getAnimations().some(a=>a.playState==='running'&&!(a.effect&&a.effect.getTiming&&a.effect.getTiming().iterations===Infinity)) }catch(err){ return false } };
  setInterval(()=>{ if(!RUN) return; const now=performance.now();
    for(const e of document.querySelectorAll('[data-live],[data-hold],[data-zone],.nextbtn.show,.mic')){
      if(seen.has(e)||e.dataset.used||!e.getClientRects().length||getComputedStyle(e).visibility==='hidden') continue;
      if(!first.has(e)){ first.set(e,now); continue } if(now-first.get(e)<(e.classList.contains('u6fly')?250:550)||(moving(e)&&!e.classList.contains('u6fly'))) continue; if(window.__measure(e)!==false) seen.add(e) } },100);
  HTMLElement.prototype.click=function(){ if(RUN&&this.isConnected&&!seen.has(this)&&!moving(this)){ if(window.__measure(this)!==false) seen.add(this) } return oc.call(this) } }"""
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
def one(job):
    li, size = job
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        w, h = SIZES[size]; br = p.webkit.launch()
        ctx = br.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA)
        pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(f'http://127.0.0.1:{port}/u6-thu/index.html?man={li}&ten=Na&moi=1&be=1900&lat=2400&tram=all#time'); pg.evaluate(f"()=>{{ SPEED={A.toc}; window.__vrate={1/A.toc} }}"); pg.evaluate(HOOK)
        try: pg.wait_for_function("()=>window.__u6done", timeout=900000, polling=1000); done = True
        except Exception: done = False
        T = pg.evaluate("()=>window.__T"); br.close()
    return {'level': li, 'size': size, 'targets': T, 'done': done, 'pageerrors': errs}
jobs = [(li, size) for size in A.sizes.split(',') for li in [int(x) for x in A.levels.split(',')]]
bad = 0; tot = 0; res = []
def show(r):   # Unit 6: each level is reported as soon as it ends (22 runs take about 45 minutes)
    global bad, tot
    T = r['targets']; tot += len(T); small = [t for t in T if min(t['ew'], t['eh']) < A.min]; cov = [t for t in T if t['cov']]
    print(f"Màn {r['level']} {r['size']}: đo {len(T)} chỗ chạm; vùng chạm dưới {A.min}×{A.min}: {len(small)}; bị đè: {len(cov)}" + ('' if r['done'] else '; KHÔNG CHƠI HẾT') + (f"; lỗi {r['pageerrors'][:1]}" if r['pageerrors'] else ''), flush=True)
    for t in small + [c for c in cov if c not in small]:
        print(f"   trang {t['pg']} {t['el'][:52]:52s} hình {t['w']}×{t['h']}, vùng chạm {t['ew']}×{t['eh']}, bị đè {t['cov']}/9 {t['by'] or ''}", flush=True)
    bad += len(small) + len(cov) + (0 if r['done'] and not r['pageerrors'] else 1)
try:
    with ThreadPoolExecutor(max_workers=A.jobs) as ex:
        for r in ex.map(one, jobs): res.append(r); show(r)
finally:
    srv.terminate()
json.dump(res, open(A.out, 'w'), ensure_ascii=False, indent=0)
print(f"Tổng: đo {tot} chỗ chạm, {bad} chỗ chưa đạt (chi tiết: {A.out})"); sys.exit(1 if bad else 0)
