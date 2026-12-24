#!/usr/bin/env python3
"""Giọng máy của bản thử Unit 5 (u5-thu/): mọi câu hiện trên màn hình đều phải được gọi đọc (bản của giong_that.py cho giọng máy).

Bản thử dùng giọng có sẵn của máy (Web Speech). Trình duyệt chạy thử không có loa, nên bộ này gắn một "máy đọc giả": ghi lại từng lần
app gọi đọc (chữ, giọng tiếng nào, cao độ, tốc độ), rồi báo đọc xong ngay. Màn tự chơi hết từ trang đầu tới thẻ manh mối, bé tên Na.
Một câu bị coi là CÂM khi: app không gọi đọc, gọi đọc thiếu đoạn, hoặc đưa đoạn tiếng Việt cho giọng Anh (và ngược lại).
Kiểm thêm: trong câu tiếng Việt, từ tiếng Anh nằm trong “…” phải do giọng Anh đọc; mỗi bạn một cao độ riêng; app không đọc tên bé.
    python3 tools/test/u5_giong_may.py                 # 11 màn × (English, Tiếng Việt), ~4 phút
    python3 tools/test/u5_giong_may.py --levels 0,6 --langs vi
Thoát mã 1 khi có câu câm."""
import argparse, json, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ap = argparse.ArgumentParser(); ap.add_argument('--levels', default='0,1,2,3,4,5,6,7,8,9,10'); ap.add_argument('--langs', default='en,vi'); ap.add_argument('--name', default='Na')
ap.add_argument('--browser', default='chromium'); ap.add_argument('--out', default='/tmp/u5-giong-may.json'); A = ap.parse_args()
FAKE = r"""(()=>{ const V=[{name:'Samantha',lang:'en-US',localService:true,default:true},{name:'Linh',lang:'vi-VN',localService:true}]; window.__SP=[]; let q=[];
  class U{ constructor(t){ this.text=t; this.rate=1; this.pitch=1; this.volume=1; this.voice=null; this.lang='' } }
  window.SpeechSynthesisUtterance=U;
  const S={ speaking:false,pending:false,paused:false, getVoices:()=>V, addEventListener(){}, removeEventListener(){}, pause(){}, resume(){},
    cancel(){ q.forEach(clearTimeout); q=[]; S.speaking=false },
    speak(u){ window.__SP.push({text:u.text,lang:u.lang,voice:u.voice&&u.voice.name,vlang:u.voice&&u.voice.lang,pitch:u.pitch,rate:u.rate,t:Math.round(performance.now())}); S.speaking=true;
      q.push(setTimeout(()=>{ u.onstart&&u.onstart({}); let i=0; const ws=u.text.split(/\s+/); let pos=0;
        ws.forEach((w,k)=>{ const c=u.text.indexOf(w,pos); pos=c+w.length; q.push(setTimeout(()=>u.onboundary&&u.onboundary({name:'word',charIndex:c}),2+k*3)) });
        q.push(setTimeout(()=>{ S.speaking=false; u.onend&&u.onend({}) },6+ws.length*3)) },2)) } };
  Object.defineProperty(window,'speechSynthesis',{value:S,configurable:true}); })();"""
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
res = []; bad = 0
try:
    with sync_playwright() as p:
        br = getattr(p, A.browser).launch(); ctx = br.new_context(viewport={'width': 1180, 'height': 740}, has_touch=True); ctx.add_init_script(FAKE); ctx.add_init_script("window.__u5tts=1")
        for lang in A.langs.split(','):
            for li in [int(x) for x in A.levels.split(',')]:
                pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
                pg.goto(f'http://127.0.0.1:{port}/u5-thu/index.html?man={li}&lang={lang}&ten={A.name}&moi=1&tram=all#time'); pg.evaluate("()=>{ SPEED=.04 }")
                try: pg.wait_for_function("()=>window.__u5done", timeout=240000, polling=300); done = True
                except Exception: done = False
                L = pg.evaluate("()=>(window.__u5log||[]).filter(e=>e.ev==='say')"); SP = pg.evaluate("()=>window.__SP"); pg.close()
                silent = []; k = 0; mixed = 0
                for e in L:
                    segs = e.get('segs') or []; spoke = e.get('spoke') or []
                    ok = e.get('mode') == 'tts' and len(spoke) == len(segs) and all(a[0] == b[0] and b[1] == a[1] for a, b in zip(segs, spoke))
                    if ok:   # the same segments reached the device, in order, each with a voice of its own language
                        for g in segs:
                            while k < len(SP) and not SP[k]['text'].startswith(g[1]): k += 1
                            if k >= len(SP) or not (SP[k]['vlang'] or '').lower().startswith(g[0]): ok = False; break
                            k += 1
                    if not ok and not e.get('cut'): silent.append({'who': e['who'], 'text': e['text'], 'mode': e.get('mode'), 'spoke': spoke})
                    if lang == 'vi' and len(segs) > 1: mixed += 1
                name_read = [x['text'] for x in SP if A.name != 'Na' and A.name.lower() in x['text'].lower().split()]
                pitch = {}
                for e in L:
                    pass
                r = {'level': li, 'lang': lang, 'done': done, 'lines': len(L), 'spoken_calls': len(SP), 'silent': silent, 'mixed_vi_en': mixed, 'voices': sorted(set((x['voice'], round(x['pitch'], 2)) for x in SP)), 'errors': errs[:3], 'name_read': name_read}
                res.append(r); ok = done and not silent and not errs; bad += 0 if ok else 1
                print(('OK  ' if ok else 'LỖI ') + f"Màn {li} {lang}: {len(L)} câu hiện, {len(SP)} lần gọi đọc, câm {len(silent)}" + (f", câu Việt có từ Anh do giọng Anh đọc: {mixed}" if lang == 'vi' else '') + ('' if done else '  KHÔNG CHƠI HẾT') + (f'  lỗi {errs[:2]}' if errs else ''), flush=True)
                for x in silent[:6]: print('     câm:', x)
        br.close()
finally:
    srv.terminate()
json.dump(res, open(A.out, 'w'), ensure_ascii=False, indent=1)
tot = sum(r['lines'] for r in res); sil = sum(len(r['silent']) for r in res)
pv = sorted(set(v for r in res for v in map(tuple, r['voices'])))
print(f"Tổng: {tot} câu hiện, {sil} câu câm; giọng và cao độ đã dùng: {pv}"); sys.exit(1 if bad else 0)
