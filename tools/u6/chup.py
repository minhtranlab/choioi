#!/usr/bin/env python3
"""Chụp mọi trang của bản thử Unit 6 và dò hình đè nhau.
Mỗi trang chụp lúc bé bắt đầu làm (a, b… cho từng việc) và lúc trang xong (z). Ảnh ghép thành tờ 3×3 để xem bằng mắt;
file de.json ghi từng cặp hình đè nhau (phần giao / hình nhỏ hơn) theo khung vừa khít nét vẽ.
  python3 tools/u6/chup.py --out /tmp/chup                # mọi màn
  python3 tools/u6/chup.py --man 1 --out /tmp/chup --to   # chỉ Màn 1, giữ cả ảnh to từng trang
  --size 1180x740 · --browser webkit · --them tram=all"""
import urllib.parse, argparse, json, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ap = argparse.ArgumentParser(); ap.add_argument('--man', default='0-10'); ap.add_argument('--out', default='/tmp/chup'); ap.add_argument('--size', default='1180x740')
ap.add_argument('--browser', default='chromium'); ap.add_argument('--them', default=''); ap.add_argument('--to', action='store_true', help='giữ ảnh to từng trang'); ap.add_argument('--nguong', type=float, default=.04)
ap.add_argument('--ten', default='Na'); ap.add_argument('--trang', default='', help='vd. 15-15: chỉ chụp các trang này'); ap.add_argument('--cot', type=int, default=4); ap.add_argument('--rong', type=int, default=404)
A = ap.parse_args()
a, b = (A.man.split('-') + [None])[:2]; LV = list(range(int(a), int(b or a) + 1)); TR = (',' + ','.join(str(int(x) - 1) for x in A.trang.split('-'))) if A.trang else ''; W, H = map(int, A.size.split('x')); os.makedirs(A.out, exist_ok=True)
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
HOOK = r"""()=>{
  window.__u6nomusic=1; window.__u6mute=1; window.__want=null;
  window.__snap=kind=>new Promise(r=>{ window.__want={kind,pg:RUN&&RUN.u6?RUN.u6.pg:-1}; window.__go=()=>{ window.__want=null; r() } });
  const tight=e=>{ const sv=e.querySelector('svg'); let r=null; const add=q=>{ if(!q||q.width<1||q.height<1) return; r=r?{l:Math.min(r.l,q.left),t:Math.min(r.t,q.top),r:Math.max(r.r,q.right),b:Math.max(r.b,q.bottom)}:{l:q.left,t:q.top,r:q.right,b:q.bottom} };
    if(sv){ sv.querySelectorAll('path,circle,ellipse,rect,polygon,polyline,line,text').forEach(c=>{ const cs=getComputedStyle(c); if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0) return; if(c.closest('defs,clipPath,mask')) return; add(c.getBoundingClientRect()) }) }
    if(!r) add(e.getBoundingClientRect()); return r };
  window.__boxes=()=>{ const pg=[...document.querySelectorAll('.u6pg')].pop(); if(!pg) return null; const box=pg.querySelector('.u6box')||pg, B=box.getBoundingClientRect(), out=[];
    pg.querySelectorAll('.u6c,.u6p,.u6zone,.u6z,.u6tag,.u6opt,.u6num,.mic,.u6words,.u6body').forEach(e=>{ const cs=getComputedStyle(e); if(e.classList.contains('hide')||cs.display==='none'||+cs.opacity<.05) return; const t=(e.classList.contains('u6c')||e.classList.contains('u6p'))&&!e.classList.contains('u6z')?tight(e):(q=>({l:q.left,t:q.top,r:q.right,b:q.bottom}))(e.getBoundingClientRect()); if(!t) return;
      out.push({id:e.dataset.id||e.className.split(' ')[0],art:e.dataset.art||e.dataset.who||'',on:e.dataset.on||'',k:e.classList.contains('u6c')?'ban':e.classList.contains('u6zone')?'cho-dat':e.classList.contains('u6z')?'cho-cham':e.classList.contains('u6p')?'do':'khac',z:+cs.zIndex||0,l:+((t.l-B.left)/B.width*100).toFixed(1),t:+((t.t-B.top)/B.height*100).toFixed(1),r:+((t.r-B.left)/B.width*100).toFixed(1),b:+((t.b-B.top)/B.height*100).toFixed(1)}) });
    return {de:box.dataset?box.dataset.de||'':'',clip:(q=>({x:q.left,y:q.top,width:q.width,height:q.height}))(pg.getBoundingClientRect()),items:out} };
  for(const k of Object.keys(U6DO)){ const f=U6DO[k]; U6DO[k]=async function(sc,D,P){ const p=f.call(U6DO,sc,D,P); p.catch(()=>{}); await new Promise(r=>setTimeout(r,170)); await window.__snap('do'); return p } }
  const t0=u6turn; u6turn=async function(sc){ if(sc.P&&sc.P.t&&sc.ids&&Object.keys(sc.ids).length){ await new Promise(r=>setTimeout(r,60)); await window.__snap('end') } return t0(sc) };
}"""
allrec = []
try:
    with sync_playwright() as p:
        br = getattr(p, A.browser).launch(); ctx = br.new_context(viewport={'width': W, 'height': H}, has_touch=True, device_scale_factor=1)
        for li in LV:
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); cnt = {}
            pg.goto(f'http://127.0.0.1:{port}/u6-thu/index.html?lang=en&ten={urllib.parse.quote(A.ten)}&moi=1&nhan=0' + (('&' + A.them) if A.them else '') + '&be=9000#time'); pg.wait_for_function('()=>typeof U6DO!=="undefined"&&window.__u6')
            pg.evaluate(HOOK); pg.evaluate(f'()=>{{ SPEED=.05; window.__vrate=20; window.__u6done=0; __u6.level({li}{TR}) }}')
            t0 = time.time()
            while time.time() - t0 < 400:
                st = pg.evaluate("()=>({done:window.__u6done||0,want:window.__want,b:window.__want?window.__boxes():null})")
                if st['want'] and st['b']:
                    i = st['want']['pg']; kind = st['want']['kind']; k = cnt.get(i, 0); cnt[i] = k + 1; tag = 'z' if kind == 'end' else 'abcdefgh'[min(k, 7)]
                    pg.wait_for_timeout(30); f = os.path.join(A.out, f'm{li:02d}-p{i+1:02d}{tag}.jpg'); pg.screenshot(path=f, type='jpeg', quality=88, clip=st['b']['clip'])
                    allrec.append({'li': li, 'pg': i + 1, 'tag': tag, 'file': f, 'de': st['b'].get('de', ''), 'items': st['b']['items']}); pg.evaluate('()=>window.__go&&window.__go()'); continue
                if st['want']: pg.evaluate('()=>window.__go&&window.__go()'); continue
                if st['done']: break
                pg.wait_for_timeout(40)
            print(f'Màn {li}: {sum(cnt.values())} ảnh, {round(time.time()-t0,1)} s' + (f'  lỗi: {errs[:2]}' if errs else ''), flush=True); pg.close()
        br.close()
finally:
    srv.terminate()
# hình đè nhau
def inter(p, q):
    w = min(p['r'], q['r']) - max(p['l'], q['l']); h = min(p['b'], q['b']) - max(p['t'], q['t'])
    return max(0, w) * max(0, h)
rep = []
def area(p): return max(0, p['r'] - p['l']) * max(0, p['b'] - p['t'])
for R in allrec:
    if R.get('de'): continue          # trang mà hình đè nhau chính là bài học (phía trước, phía sau) hay là trò đùa của cảnh hài
    it = [x for x in R['items'] if x['k'] in ('ban', 'do', 'khac')]
    for i in range(len(it)):
        for j in range(i + 1, len(it)):
            p, q = it[i], it[j]
            if p['k'] == 'khac' and q['k'] == 'khac': continue
            if p['on'] in (q['id'], '*') or q['on'] in (p['id'], '*'): continue      # cầm trên tay, đậu lên, nằm trong: có khai báo
            if p['on'] and p['on'] == q['on']: continue                              # cùng nằm trên một thứ (dâu trên tấm thảm)
            if min(area(p), area(q)) < .5: continue
            f = inter(p, q) / min(area(p), area(q))
            if f >= A.nguong: rep.append({'li': R['li'], 'pg': R['pg'], 'tag': R['tag'], 'a': p['id'] + ':' + p['art'], 'b': q['id'] + ':' + q['art'], 'f': round(f, 2)})
json.dump({'shots': allrec, 'de': rep}, open(os.path.join(A.out, 'de.json'), 'w'), ensure_ascii=False)
print(f'{len(allrec)} ảnh, {len(rep)} cặp hình đè nhau từ {int(A.nguong*100)}% (de.json)')
for r in rep[:60]: print(f"  M{r['li']} trang {r['pg']}{r['tag']}: {r['a']} × {r['b']} ({int(r['f']*100)}%)")
# tờ ghép
try:
    from PIL import Image, ImageDraw
    C = A.cot; tw = A.rong; files = [R for R in allrec]; ROWS = 4 if C >= 4 else 3; per = C * ROWS
    for n in range(0, len(files), per):
        part = files[n:n + per]; im0 = Image.open(part[0]['file']); th = round(tw * im0.height / im0.width); sheet = Image.new('RGB', (C * tw + (C + 1) * 6, ROWS * (th + 22) + 6), '#222'); d = ImageDraw.Draw(sheet)
        for k, R in enumerate(part):
            im = Image.open(R['file']).resize((tw, th)); x = 6 + (k % C) * (tw + 6); y = 6 + (k // C) * (th + 22); sheet.paste(im, (x, y + 16)); d.text((x + 2, y + 2), f"M{R['li']} trang {R['pg']}{R['tag']}", fill='#fff')
        sheet.save(os.path.join(A.out, f'to-{n//per+1:02d}.jpg'), quality=86)
    print('tờ ghép:', (len(files) + per - 1) // per)
    if not A.to:
        for R in allrec: os.remove(R['file'])
except Exception as e:
    print('không ghép được tờ:', e)
