#!/usr/bin/env python3
"""Dung lượng tải lần đầu và thời gian mở trên 4G chậm (1,6 Mbit/s xuống, 750 kbit/s lên, trễ 150 ms), máy chưa có gì trong bộ nhớ.
  python3 tai_4g.py https://minhtranlab.github.io/choioi 2 [man]"""
import sys, time, json
from playwright.sync_api import sync_playwright
base=sys.argv[1].rstrip('/'); n=int(sys.argv[2]); man=int(sys.argv[3]) if len(sys.argv)>3 else 0
with sync_playwright() as p:
    br=p.chromium.launch(); ctx=br.new_context(viewport={'width':1180,'height':740}); pg=ctx.new_page(); cdp=ctx.new_cdp_session(pg)
    cdp.send('Network.enable'); cdp.send('Network.emulateNetworkConditions',{'offline':False,'latency':150,'downloadThroughput':1.6e6/8,'uploadThroughput':750e3/8})
    got={}; urls={}
    cdp.on('Network.responseReceived',lambda e: urls.__setitem__(e['requestId'],e['response']['url']))
    cdp.on('Network.loadingFinished',lambda e: got.__setitem__(e['requestId'],e['encodedDataLength']))
    tot=lambda f=lambda u:True: sum(v for k,v in got.items() if f(urls.get(k,'')))
    t0=time.time(); pg.goto(f'{base}/u{n}-thu/?lang=en&ten=Na&moi=1',wait_until='commit')
    pg.wait_for_function(f"()=>!!document.querySelector('.u{n}home')",timeout=180000,polling=100); t_home=time.time()-t0; b_home=tot()
    pg.wait_for_timeout(1500)
    # tap the chapter: the voice index, the shared lines and the first file of the chapter load, then the first page shows and the first line plays
    t1=time.time(); xy=pg.evaluate(f"()=>{{ const r=document.querySelector('.u{n}ch[data-i=\"{man}\"]').getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2] }}"); pg.mouse.click(*xy)
    pg.wait_for_function(f"()=>(window.__u{n}log||[]).some(e=>e.ev==='level')",timeout=180000,polling=100); t_level=time.time()-t1
    lv=pg.evaluate(f"()=>(window.__u{n}log||[]).find(e=>e.ev==='level')")
    pg.wait_for_function(f"()=>(window.__u{n}log||[]).some(e=>e.ev==='say'&&e.end)",timeout=180000,polling=100); t_say=time.time()-t1
    first=pg.evaluate(f"()=>(window.__u{n}log||[]).find(e=>e.ev==='say')")
    pg.wait_for_timeout(20000); b_all=tot(); b_voice=tot(lambda u:'/voice/' in u); b_html=tot(lambda u:u.endswith(f'/u{n}-thu/') or 'index.html' in u)
    print(json.dumps({'unit':n,'man':man,'mo_trang_chu_giay':round(t_home,1),'tai_trang_chu_MB':round(b_home/1e6,2),'html_MB':round(b_html/1e6,2),'cham_man_toi_trang_dau_giay':round(t_level,1),'cham_man_toi_het_cau_dau_giay':round(t_say,1),'giong_ghi_am':lv.get('rec'),'cau_dau':first.get('mode'),'giong_MB_sau_20s':round(b_voice/1e6,2),'tong_MB_sau_20s':round(b_all/1e6,2),'so_file':len(got)},ensure_ascii=False))
    br.close()
