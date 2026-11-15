#!/usr/bin/env python3
"""Vùng chạm trên iPad (15/11, phiếu #1 mục 8): mọi thứ bé phải chạm trong một màn có vùng chạm ít nhất 64×64 px CSS, và không bị
lớp nào (kể cả lớp trong suốt) đè lên.

Chạy màn trong WebKit (nhân của Safari) giả iPad: chạm cảm ứng, màn 2x, user agent iPad, khung Safari ngang:
  ipad10  1180×740 (iPad 10,9" ngang, thanh địa chỉ)      ipadmini 1133×660 (iPad mini ngang)      ipadpro 1366×950
Màn tự chơi (chế độ dev, tự trả lời, tốc độ thật, chỉ phụ đề). Mỗi thứ bé phải chạm (đang chờ chạm: data-live, đồ để cầm, chỗ đặt,
mũi tên vàng, micro), sau khi hiện 0,55 giây và đã thôi lớn dần (mũi tên vàng phóng từ nhỏ ra), hoặc ngay trước lượt app tự chạm, được đo:
  - vùng chạm: từ tâm đi ra bốn phía tới chỗ elementFromPoint không còn là nó (tính cả vùng chạm vô hình ::before);
  - bị đè: 9 điểm trong hình của nó, điểm nào mà thứ trên cùng (elementFromPoint, bỏ qua lớp pointer-events:none) không phải nó.
Màn 7 có trạm chọn theo bé: chạy đủ ba bộ trạm (biển: cá heo / âm thanh, chèo thuyền; bãi biển: sao biển, cua / vỏ sò, dừa /
lâu đài cát, vỏ sò) để gặp mọi trò.
    python3 tools/test/vung_cham_ipad.py                       # Màn 6, 7 · ipad10, ipadmini (~25 phút, 2 trình duyệt song song)
    python3 tools/test/vung_cham_ipad.py --levels 6 --sizes ipad10
Thoát mã 1 khi có vùng chạm nhỏ hơn 64×64 hoặc bị đè."""
import argparse, json, os, socket, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SIZES = {'ipad10': (1180, 740), 'ipadmini': (1133, 660), 'ipadpro': (1366, 950)}
UA = 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
M7 = [{"sea": ["dolphin", "row"], "pier": "lock", "beach": ["star", "crab"]},
      {"sea": ["seasound", "row"], "pier": "lock", "beach": ["shells", "coco"]},
      {"sea": ["dolphin", "row"], "pier": "lock", "beach": ["castle", "shells"]}]
ap = argparse.ArgumentParser(description='Vùng chạm ≥ 64×64 trên iPad, không bị đè')
ap.add_argument('--levels', default='6,7'); ap.add_argument('--sizes', default='ipad10,ipadmini'); ap.add_argument('--min', type=int, default=64)
ap.add_argument('--jobs', type=int, default=2); ap.add_argument('--url', default=''); ap.add_argument('--out', default='/tmp/vung-cham-ipad.json')
A = ap.parse_args()
HOOK = r"""()=>{ window.__T=[]; const oc=HTMLElement.prototype.click;
  const name=e=>e.tagName.toLowerCase()+'.'+String(e.className&&e.className.baseVal!=null?e.className.baseVal:e.className).trim().replace(/\s+/g,'.').slice(0,60);
  window.__measure=e=>{ try{ const r=e.getBoundingClientRect(); if(!r.width) return; const P=[.5,.15,.85]; let cov=0; const by={};
      for(const a of P) for(const b of P){ const t=document.elementFromPoint(r.left+r.width*a,r.top+r.height*b); if(!t||!(t===e||e.contains(t))){ cov++; const k=t?name(t):'(ngoài màn hình)'; by[k]=(by[k]||0)+1 } }
      const cx=r.left+r.width/2, cy=r.top+r.height/2, on=(x,y)=>{ const t=document.elementFromPoint(x,y); return !!t&&(t===e||e.contains(t)) };
      const ext=(dx,dy)=>{ let k=0; while(k<160&&on(cx+dx*(k+1),cy+dy*(k+1))) k++; return k };
      const ew=on(cx,cy)?ext(-1,0)+ext(1,0)+1:0, eh=on(cx,cy)?ext(0,-1)+ext(0,1)+1:0;
      window.__T.push({step:RUN&&RUN.step, el:name(e), w:Math.round(r.width), h:Math.round(r.height), ew, eh, cov, by}) }catch(err){} };
  const seen=new WeakSet(), first=new WeakMap();
  const moving=e=>{ try{ return e.getAnimations().some(a=>(typeof CSSTransition!=='undefined'&&a instanceof CSSTransition)&&a.playState==='running') }catch(err){ return false } };   // still growing in (the arrow): measure it once it is still
  setInterval(()=>{ if(!RUN) return; const now=performance.now();
    for(const e of document.querySelectorAll('[data-live],[data-hold],[data-zone],.nextbtn.show,.mic,[data-mkitem],[data-drag]')){
      if(seen.has(e)||e.dataset.used||!e.getClientRects().length||getComputedStyle(e).visibility==='hidden'||e.closest('.travelold,.devbar')) continue;
      if(!first.has(e)){ first.set(e,now); continue } if(now-first.get(e)<550||moving(e)) continue; seen.add(e); window.__measure(e) } },100);
  HTMLElement.prototype.click=function(){ if(RUN&&this.isConnected&&!this.closest('.devbar')&&!seen.has(this)&&!moving(this)){ seen.add(this); window.__measure(this) } return oc.call(this) } }"""
RUNJS = """([li,m7])=>{ if(m7) window.__m7=m7; S.child={name:'Na'}; S.lang='en'; S.consentMic=false; S.done={0:1,1:1,2:1,3:1,4:1,5:1,6:1}; S.lesson=7; save(); document.body.classList.remove('tcpage');
  Object.assign(DEV,{auto:true,mute:true,fast:false,sandbox:true}); window.__d=false; window.__err=null;
  devRun(async()=>{ RUN.lesson=li; FS_PLACE=LEVEL_PLACE[li]||''; RUN.mamFresh={}; RUN.plan={lesson:li,items:[],mission:null};
    for(let i=0;i<EP[li].length;i++){ RUN.step=i; RUN.mode=null; card(); await EP[li][i]() } }).then(()=>window.__d=true,e=>{ window.__err=String(e); window.__d=true }) }"""
srv = None
if A.url: APP = A.url
else:
    s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1); APP = f'http://127.0.0.1:{port}/index.html'
def one(job):
    li, size, m7 = job
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        w, h = SIZES[size]; br = p.webkit.launch()
        ctx = br.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA)
        pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(APP); pg.wait_for_timeout(800); pg.evaluate(HOOK); pg.evaluate(RUNJS, [li, m7])
        pg.wait_for_function("()=>window.__d", timeout=1500000, polling=1000)
        T = pg.evaluate("()=>window.__T"); err = pg.evaluate("()=>window.__err"); br.close()
    return {'level': li, 'size': size, 'm7': m7, 'targets': T, 'err': err, 'pageerrors': errs}
jobs = [(li, size, m7) for li in [int(x) for x in A.levels.split(',')] for size in A.sizes.split(',') for m7 in (M7 if li == 7 else [None])]
try:
    with ThreadPoolExecutor(max_workers=A.jobs) as ex: res = list(ex.map(one, jobs))
finally:
    if srv: srv.terminate()
json.dump(res, open(A.out, 'w'), ensure_ascii=False, indent=0); bad = 0
for r in res:
    T = r['targets']; small = [t for t in T if min(t['ew'], t['eh']) < A.min]; cov = [t for t in T if t['cov']]
    tag = f"Màn {r['level']} {r['size']}" + (f" (biển {'/'.join(r['m7']['sea'])}, bãi {'/'.join(r['m7']['beach'])})" if r['m7'] else '')
    print(f"{tag}: đo {len(T)} chỗ chạm; vùng chạm dưới {A.min}×{A.min}: {len(small)}; bị đè: {len(cov)}; lỗi: {r['err'] or 'không'} {r['pageerrors'][:1] or ''}")
    for t in small + [c for c in cov if c not in small]:
        print(f"   trang {t['step']} {t['el'][:48]:48s} hình {t['w']}×{t['h']}, vùng chạm {t['ew']}×{t['eh']}, bị đè {t['cov']}/9 {t['by'] or ''}")
    bad += len(small) + len(cov) + (1 if r['err'] or r['pageerrors'] else 0)
print(f"(chi tiết: {A.out})"); sys.exit(1 if bad else 0)
