#!/usr/bin/env python3
""""My Book" của bản thử Unit 7 (u7-thu/): làm đủ sách, đóng mở lại, trình bày, và làm được khi không có micro.

1. CÓ MICRO (Chromium với micro giả phát tiếng bíp): máy tự chơi Màn 0 → Màn 7. Phải có: bìa (màu, hình, chữ đầu), 6 trang unit, mỗi trang có
   tranh, có câu và có một đoạn ghi âm nằm trong IndexedDB; trang 7 của các bạn.
2. ĐÓNG APP MỞ LẠI: mở một tab mới trên cùng chỗ lưu; cuốn sách và 6 đoạn ghi âm phải còn nguyên.
3. SHOW MY FAMILY (Màn 9, không tự chơi, bộ kiểm bấm mũi tên): trang 1–6 phải phát đúng đoạn ghi âm của chính trang đó, theo đúng thứ tự;
   bìa và trang 7 do giọng của app đọc.
4. KHÔNG CÓ MICRO (trình duyệt từ chối micro): chơi Màn 1; trang 1 vẫn phải có tranh và có câu; khi trình bày, giọng của app đọc câu đó.
5. LƯU THÀNH ẢNH: tờ SVG gộp cả cuốn vẽ được lên canvas (PNG lớn hơn 20 kB).
    python3 tools/test/u7_my_book.py          (khoảng 3 phút; thoát mã 1 khi có mục chưa đạt)"""
import json, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = f'http://127.0.0.1:{port}/u7-thu/index.html'; res = {}; bad = []
def ok(name, cond, note=''):
    res[name] = {'dat': bool(cond), 'ghi_chu': note}; print(('ĐẠT      ' if cond else 'CHƯA ĐẠT ') + name + (': ' + note if note else ''), flush=True)
    if not cond: bad.append(name)
CLIPS = "async()=>{ const B=window.__u7book.get(), out={}; for(const n of [1,2,3,4,5,6]){ const p=B.p[n]||{}; const b=p.clip?await getClip(p.clip):null; out[n]={clip:p.clip||null,size:b?b.size:0,en:p.en||'',pic:(p.st||[]).length+((p.ink||'').length>20?1:0)} } return {cover:B.cover,p7:!!B.p[7],pages:out,badges:Object.keys(B.badge||{}).length} }"
SHOW = """async()=>{ window.__played=[]; window.__ids=[]; const pb=playBlob; playBlob=async b=>{ window.__played.push(b.size) }; const gc=getClip; getClip=async id=>{ window.__ids.push(id); return gc(id) }; window.__u7done=0; window.__u7.level(9,0);
  for(let k=0;k<400&&!window.__u7done;k++){ await new Promise(r=>setTimeout(r,120)); const nx=document.querySelector('.u7next.show'); if(nx) nx.click(); const t=document.querySelector('.u7turn.show'); if(t) t.click() }
  return {played:window.__played,ids:window.__ids,shown:(window.__u7log||[]).filter(e=>e.ev==='show').map(e=>[e.n,e.clip]),said:(window.__u7log||[]).filter(e=>e.ev==='say').map(e=>e.en||e.text)} }"""
try:
    with sync_playwright() as p:
        # ---- 1 · with a (fake) microphone
        br = p.chromium.launch(args=['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'])
        ctx = br.new_context(viewport={'width': 1180, 'height': 740}, has_touch=True, permissions=['microphone'])
        errs = []
        for li in range(8):
            pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'{U}?man={li}&ten=Na&lang=en&thuong=0' + ('&moi=1' if li == 0 else '') + '#auto'); pg.wait_for_function('()=>window.__u7done', timeout=180000); pg.close()
        pg = ctx.new_page(); pg.goto(f'{U}?lang=en'); pg.wait_for_function('()=>!!window.__u7book'); A = pg.evaluate(CLIPS); pg.close()
        ok('1a · bìa có màu, hình và chữ đầu của tên', A['cover'].get('col') and A['cover'].get('st') and A['cover'].get('sign'), json.dumps(A['cover'], ensure_ascii=False))
        ok('1b · đủ 6 trang, trang nào cũng có tranh và có câu', all(A['pages'][str(n)]['pic'] and A['pages'][str(n)]['en'] for n in range(1, 7)), ' · '.join(A['pages'][str(n)]['en'] for n in range(1, 7)))
        ok('1c · 6 trang đều có đoạn ghi âm giọng bé (micro giả)', all(A['pages'][str(n)]['size'] > 500 for n in range(1, 7)), 'cỡ từng đoạn (byte): ' + ', '.join(str(A['pages'][str(n)]['size']) for n in range(1, 7)))
        ok('1d · có trang 7 của các bạn', A['p7']); ok('1e · không lỗi trang khi làm sách', not errs, '; '.join(errs[:2]))
        # ---- 2 · the app is closed and opened again
        pg = ctx.new_page(); pg.goto(f'{U}?lang=en'); pg.wait_for_function('()=>!!window.__u7book'); B = pg.evaluate(CLIPS)
        ok('2 · đóng app mở lại: sách và 6 đoạn ghi âm còn nguyên', json.dumps(A, sort_keys=True) == json.dumps(B, sort_keys=True))
        # ---- 5 · one picture of the whole book
        png = pg.evaluate("async()=>{ const svg=window.__u7book.sheet(), url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})); const im=new Image(); await new Promise((res,rej)=>{ im.onload=res; im.onerror=()=>rej(new Error('svg')); im.src=url }); const c=document.createElement('canvas'); c.width=im.naturalWidth; c.height=im.naturalHeight; c.getContext('2d').drawImage(im,0,0); const b=await new Promise(r=>c.toBlob(r,'image/png')); return {w:c.width,h:c.height,size:b.size} }")
        ok('5 · lưu thành ảnh: cả cuốn vẽ được ra PNG', png['size'] > 20000, f"{png['w']}×{png['h']} px, {png['size'] // 1000} kB")
        # ---- 3 · Show my family
        R = pg.evaluate(SHOW); want = [A['pages'][str(n)]['size'] for n in range(1, 7)]; ids = [A['pages'][str(n)]['clip'] for n in range(1, 7)]
        ok('3a · trình bày: lật đủ bìa và 7 trang', [x[0] for x in R['shown']] == ['bia', 1, 2, 3, 4, 5, 6, 7], str([x[0] for x in R['shown']]))
        ok('3b · trình bày: trang 1–6 phát đúng giọng bé của từng trang, đúng thứ tự', R['played'] == want and R['ids'] == ids, f"6 đoạn đúng mã của từng trang ({', '.join(i.split('-')[1] for i in R['ids'])}); cỡ phát ra {R['played']}")
        ok('3c · trình bày: câu của trang 7 do giọng app đọc', any('My friends and me' in (t or '') for t in R['said']))
        pg.close(); ctx.close(); br.close()
        # ---- 4 · no microphone at all
        br = p.chromium.launch(); ctx = br.new_context(viewport={'width': 1180, 'height': 740}, has_touch=True)   # no permission: the browser refuses the microphone
        pg = ctx.new_page(); pg.goto(f'{U}?man=1&ten=Na&lang=en&thuong=0&moi=1#auto'); pg.wait_for_function('()=>window.__u7done', timeout=180000); pg.close()
        pg = ctx.new_page(); pg.goto(f'{U}?lang=en'); pg.wait_for_function('()=>!!window.__u7book'); C = pg.evaluate(CLIPS); p1 = C['pages']['1']
        ok('4a · không có micro: Màn 1 vẫn chơi hết, trang 1 có tranh và có câu, không có ghi âm', p1['pic'] and p1['en'] and not p1['clip'], p1['en'])
        R = pg.evaluate(SHOW)
        ok('4b · không có micro: khi trình bày, giọng của app đọc câu của trang 1', p1['en'] in R['said'] and not R['played'], f"đọc: {p1['en']}")
        br.close()
finally:
    srv.terminate()
json.dump(res, open('/tmp/u7-my-book.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"{len(res) - len(bad)} / {len(res)} mục đạt"); sys.exit(1 if bad else 0)
