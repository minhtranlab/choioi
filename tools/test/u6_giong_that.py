#!/usr/bin/env python3
"""Kiểm giọng thật cho bản thử Unit 6 (u6-thu/), bản của giong_that.py (25/12, phiếu #16: bản cũ trỏ nhầm u3-thu, chép lại từ u3_giong_that.py).

Mở mỗi màn như máy phụ huynh: không có gì trong bộ nhớ, bé tên Na, một cú chạm thật mở âm thanh và vào màn; sau đó app tự chạm (AUTO).
Mỗi câu đi đúng đường thật: tìm bản ghi (vEntry) → tải file (vBundle) → giải mã → phát (AudioBufferSourceNode.start).
Báo mỗi màn:
  - màn có ở chế độ giọng ghi âm không (u6allRecorded: mọi câu của màn đều có bản ghi; nếu thiếu một câu, cả màn dùng giọng máy);
  - câu IM: hiện chữ mà không có tiếng ghi âm nào bắt đầu phát (kèm lý do);
  - câu VỀ GIỌNG MÁY: L.mode là 'tts' (giọng của máy) hoặc 'rec-miss' (file chưa tải kịp: chỉ hiện chữ).
Các câu thiếu bản ghi được liệt kê theo khoá (giúp tìm câu nào làm cả màn về giọng máy).
    python3 tools/test/u6_giong_that.py                      # 11 màn, tiếng Anh, Chromium, bé tên Na
    python3 tools/test/u6_giong_that.py --lang vi --levels 3,4
    python3 tools/test/u6_giong_that.py --may-that           # không nạp chỉ mục giọng hộ app: đúng như trên máy phụ huynh
Thoát mã 1 khi có câu im hoặc câu về giọng máy (để chặn việc đẩy).

CHỈ MỤC GIỌNG (kiểm chéo 24/12): bản thử dựng ngày 24/12 không bao giờ tự tải voice/<lang>.json (tools/u6/build.py bỏ dòng voiceWant,
u6level không gọi voiceInit), nên trên máy thật u6allRecorded() luôn sai và MỌI màn đọc bằng giọng máy. Mặc định bộ này gọi voiceWant() hộ
app trước khi vào màn, để kiểm được gói giọng, và in "app tự tải chỉ mục: KHÔNG" ở từng màn. --may-that: không gọi hộ; đây là phép kiểm
đúng với máy phụ huynh, và phải qua được (0 câu về giọng máy) trước khi nói Unit 6 đã chạy giọng thật."""
import argparse, json, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ap = argparse.ArgumentParser(description='Kiểm giọng thật Unit 6: báo mọi câu chỉ hiện chữ hoặc về giọng máy')
ap.add_argument('--name', default='Na'); ap.add_argument('--browser', default='chromium', choices=['chromium', 'webkit'])
ap.add_argument('--levels', default='0,1,2,3,4,5,6,7,8,9,10'); ap.add_argument('--lang', default='en', choices=['en', 'vi'])
ap.add_argument('--speed', type=float, default=0.3, help='hệ số chờ của app (1 = thật)'); ap.add_argument('--vrate', type=float, default=2.5, help='tốc độ phát tiếng (1 = thật)')
ap.add_argument('--url', default='', help='địa chỉ u6-thu/ có sẵn; bỏ trống thì tự mở một máy chủ ở thư mục repo')
ap.add_argument('--out', default=''); ap.add_argument('--net', type=int, default=0, help='thêm độ trễ (ms) cho mỗi file giọng: mạng chậm')
ap.add_argument('--may-that', action='store_true', help='không nạp chỉ mục giọng hộ app (đúng như trên máy phụ huynh)')
A = ap.parse_args()
LEVELS = [int(x) for x in A.levels.split(',')]
OUT = A.out or os.path.join('/tmp', f'u6-giong-that-{A.browser}-{A.lang}-{A.name}.json')

srv = None
if A.url: APP = A.url.rstrip('/') + '/'
else:
    s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1); APP = f'http://127.0.0.1:{port}/u6-thu/'

HOOK = r"""()=>{ if(window.__A) return; window.__A=[]; window.__T0=performance.now(); const now=()=>Math.round(performance.now()-window.__T0);
  const LOG=o=>{ o.t=now(); window.__A.push(o); return o };
  const oclip=vClip; vClip=async(set,text,slow,kid)=>{ const t1=now(); let r; try{ r=await oclip(set,text,slow,kid) }catch(e){ r='throw' }
    LOG({ev:'clip',text,kid,res:r===null?'null':typeof r==='string'?r:'buffer',ms:now()-t1,ctx:AC?AC.state:'none'}); if(r&&typeof r==='object') r.__text=text; return r };
  const P=AudioBufferSourceNode.prototype, ost=P.start;
  P.start=function(...a){ if(this.buffer&&this.buffer.__text) LOG({ev:'start',text:this.buffer.__text,ctx:this.context.state}); return ost.apply(this,a) };
}"""
MISSING = r"""(li)=>{ const L=U6.L[li]; const set=vSet(isVi()?'vi':'en'); if(!VOICE.idx[set]) return ['(chưa tải được '+set+'.json)'];
  return u6lines(L).filter(l=>!vEntry(set,u6clean(isVi()?l.vi:l.en),false,l.who&&l.who!=='C'&&l.who!=='P'?l.who:false)).map(l=>l.who+': '+u6clean(isVi()?l.vi:l.en)) }"""
WHY = {'null': 'chưa có bản ghi', 'fail': 'file giọng chưa tải kịp / không giải mã được', 'throw': 'lỗi khi tìm bản ghi', 'no-clip': 'không phát (âm thanh bị chặn hoặc bị bỏ)'}
res = {'app': APP, 'browser': A.browser, 'name': A.name, 'lang': A.lang, 'speed': A.speed, 'vrate': A.vrate, 'levels': [], 'errors': []}
try:
    with sync_playwright() as p:
        br = (p.webkit if A.browser == 'webkit' else p.chromium).launch()
        for li in LEVELS:
            ctx = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=False)   # a fresh device for each level
            if A.net:
                def slow(route, request): time.sleep(A.net / 1000); route.continue_()
                ctx.route('**/voice/*.mp3*', slow)
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'{APP}index.html?man={li}&lang={A.lang}&ten={A.name}&moi=1&tram=all'); pg.wait_for_timeout(1500)
            own = pg.evaluate("()=>!!VOICE.idx[vSet(isVi()?'vi':'en')]")   # did the app load the voice index by itself? (24/12: it never does)
            if not A.may_that:
                # the test asks for the voice index in the app's place, so that the voice files can be checked; --may-that leaves this out
                try: pg.wait_for_function("()=>{ const s=vSet(isVi()?'vi':'en'); voiceWant(); return !!VOICE.idx[s] }", timeout=30000, polling=500)
                except Exception: errs.append('không tải được chỉ mục giọng')
            missing = pg.evaluate(MISSING, li)
            pg.evaluate(HOOK); pg.evaluate(f"()=>{{ AUTO=true; SPEED={A.speed}; window.__vrate={A.vrate} }}")
            t0 = time.time(); pg.mouse.click(590, 410)   # a real tap: opens the sound, then the level
            try: pg.wait_for_function("()=>window.__u6done", timeout=3600000, polling=1000)
            except Exception: errs.append(f'Màn {li}: không chơi hết trong 60 phút')
            A_ = pg.evaluate("()=>window.__A"); U = pg.evaluate("()=>window.__u6log||[]")
            lvl = next((e for e in U if e['ev'] == 'level'), {})
            says = [e for e in U if e['ev'] == 'say']; starts = [e for e in A_ if e['ev'] == 'start']; clips = [e for e in A_ if e['ev'] == 'clip']
            T0 = pg.evaluate("()=>Math.round(window.__T0)")
            silent, device = [], []
            for s in says:
                t = s['t'] - T0; mode = s.get('mode')
                if mode in ('tts', 'rec-miss', 'timed') or not mode:
                    device.append({'who': s['who'], 'text': s['text'], 'mode': mode})
                st = [x for x in starts if x['text'] == s['text'] and t - 50 <= x['t'] <= t + 60000]
                if st: continue
                if s.get('cut') and mode == 'rec': continue   # the level stopped right then (a tap moved on): not a silent line
                cl = [x for x in clips if x['text'] == s['text'] and t - 50 <= x['t'] <= t + 60000]
                why = 'file giọng chưa tải kịp (rec-miss: chỉ hiện chữ)' if mode == 'rec-miss' else f'màn không ở chế độ giọng ghi âm ({mode})' if mode != 'rec' else (WHY.get(cl[0]['res'], cl[0]['res']) if cl and cl[0]['res'] != 'buffer' else WHY['no-clip'])
                silent.append({'who': s['who'], 'text': s['text'], 'why': why})
            own = own or (A.may_that and bool(lvl.get('rec')))
            lv = {'level': li, 'rec': lvl.get('rec'), 'ownIndex': own, 'secs': round(time.time() - t0), 'lines': len(says), 'played': len(says) - len(silent),
                  'silent': silent, 'device': device, 'missing': missing, 'errors': errs[:3]}
            res['levels'].append(lv); res['errors'] += errs[:3]
            print(f"Màn {li} {A.lang}: giọng ghi âm {'CÓ' if lvl.get('rec') else 'KHÔNG'} · app tự tải chỉ mục: {'CÓ' if own else 'KHÔNG'} · {len(says)} câu, {len(silent)} câu im, {len(device)} câu về giọng máy ({lv['secs']} s)"
                  + (f" · lỗi {errs[:2]}" if errs else ''), flush=True)
            for m in missing[:12]: print('   THIẾU BẢN GHI', m, flush=True)
            for s in silent[:12]: print(f"   IM  [{s['why']}] {s['who']}: {s['text']}", flush=True)
            ctx.close()
        br.close()
finally:
    if srv: srv.terminate()
tot_sil = sum(len(l['silent']) for l in res['levels']); tot_dev = sum(len(l['device']) for l in res['levels'])
res['silentTotal'] = tot_sil; res['deviceTotal'] = tot_dev
json.dump(res, open(OUT, 'w'), ensure_ascii=False, indent=1)
print(f"\nTổng: {sum(l['lines'] for l in res['levels'])} câu, {tot_sil} câu im, {tot_dev} câu về giọng máy. Lỗi trang: {res['errors'][:3]}. Chi tiết: {OUT}")
if any(not l['ownIndex'] for l in res['levels']):
    print("LƯU Ý: app KHÔNG tự tải chỉ mục giọng (voice/<lang>.json)" + (": vì vậy mọi câu về giọng máy." if A.may_that else "; bộ kiểm đã gọi voiceWant() hộ. Trên máy thật các màn này vẫn đọc bằng giọng máy. Kiểm đúng như máy thật: --may-that."))
sys.exit(1 if tot_sil or tot_dev or res['errors'] else 0)
