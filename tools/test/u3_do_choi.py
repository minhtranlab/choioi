#!/usr/bin/env python3
"""Thử máy 12 đồ chơi của Unit 3 (u3-thu/src/u3-do-choi.js), mỗi đồ chơi một trang, không cần màn nào dùng tới nó.
Bơm một màn thử vào app đang chạy rồi cho máy tự chơi (#auto), có và không cố ý làm sai. In từng trang: xong hay kẹt, lỗi trang.
  python3 tools/test/u3_do_choi.py [--sai 0.5] [--anh THƯ_MỤC] [--chi dig,spin]"""
import argparse, os, socket, subprocess, sys, time
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser(); ap.add_argument('--sai',type=float,default=0); ap.add_argument('--anh',default=''); ap.add_argument('--chi',default=''); ap.add_argument('--browser',default='chromium'); ap.add_argument('--cham',action='store_true',help='chạy chậm (#time) và chụp hai ảnh mỗi trang vào --anh'); A=ap.parse_args()
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LEVEL=r"""(()=>{ const PIP=(x,w)=>['Pip',x,4,{w:w||10,art:'do/pip'}], Q=['Ben','What is this?','“What is this?”'];
 const FOOD=[['f1','do/cam',20,8,8],['f2','do/ca-rot',34,8,7],['f3','do/nuoc-cam',48,8,6],['f4','do/tao',62,8,8],['f5','do/sua',76,8,6],['f6','do/dua-leo',88,8,9]];
 const SEATS=[...Array(10).keys()].map(i=>['c'+(i+1),'dem:'+([3,7,10].includes(i+1)?'':(i+1)),7+i*9.5,4,8.6,{on:'nen'}]);
 return {key:'thu',en:'Toy test',vi:'Thử đồ chơi',bg0:'ho-cat',pages:[
 {t:'lam',n:'dig',bg:'ho-cat-tron',cast:[PIP(10,8)],props:[['hoi','do/bong-hoi',14,24,9,{hide:1,z:9,on:'*'}],['cam','do/cam',34,5,8.6,{hide:1}],['tao','do/tao',58,5,8.6,{hide:1}]],
  do:{k:'dig',spots:[{id:'cam',ask:Q,ans:['Na','It is an orange!','Quả cam!'],again:[['say','C','Again!','Lại nào!']]},{id:'tao',ask:Q,ans:['Na','It is an apple!','Quả táo!']}],pr:['You found two!','Con tìm ra hai quả!']}},
 {t:'lam',n:'chute',bg:'ho-cat-tron',cast:[],props:[['gio','do/gio-may',50,3,22]],
  do:{k:'chute',mix:1,levers:[[3,'do/chanh'],[4,'do/xoai'],[5,'do/chuoi'],[6,'do/tao'],[7,'do/cam']],rounds:[{pull:3,ask:['Pull this one!','Con kéo cần này!']},{ok:6,ask:['Six apples!','Sáu quả táo!'],pr:['You found six!','Con tìm ra sáu!']},{ok:7,ask:['Seven oranges!','Bảy quả cam!']}]}},
 {t:'lam',n:'toss',bg:'ho-cat-tron',cast:[],props:[['b1','do/sot-qua',14,22,16],['b2','do/sot-rau',50,24,16],['b3','do/sot-nuoc',86,22,16],...FOOD],
  do:{k:'toss',bins:['b1','b2','b3'],items:[['f1','b1',['An orange is a fruit.','Cam là quả.']],['f2','b2',['A carrot is a vegetable.','Cà rốt là rau.']],['f3','b3',['Juice is a drink.','Nước cam là đồ uống.']],['f4','b1'],['f5','b3'],['f6','b2']],sk:'L2.W.FOOD.02',c:'sort'}},
 {t:'lam',n:'shake',bg:'ho-cat-tron',cast:[['Lam',86,4,{w:15,dir:'trai'}]],props:[['j1','do/lo-duong',14,6,7],['j2','do/lo-muoi-to',28,6,7],['j3','do/lo-chanh',42,6,7],['dia','do/dia-tron',62,5,14],['mon','do/xoai-lat',62,8,9,{z:4}]],
  do:{k:'shake',jars:[['j1','sweet'],['j2','salty'],['j3','sour']],plate:'dia',food:'mon',re:{sweet:[['say','$Who','Sweet!','Ngọt!']],sour:[['say','$Who','Sour!','Chua!']],salty:[['say','$Who','Salty!','Mặn!']]},
   rounds:[{who:'lam',want:'salty',ask:['Lam wants a salty mango!','Lam muốn xoài mặn!']},{who:'lam',want:['sweet','sour'],ask:['Sweet and sour!','Ngọt và chua!'],pr:['You made it sweet and sour!','Con làm vừa ngọt vừa chua!']}]}},
 {t:'lam',n:'crack',bg:'ho-cat-tron',cast:[['Polly',90,4,{w:8}]],props:[['chao','do/chao-dai',44,20,56],...[0,1,2,3].map(i=>['r'+i,'do/khuon',24+i*12,24,10,{z:3}]),['ro','do/gio-may',40,3,30],...[0,1,2].map(i=>['e'+i,'do/trung',30+i*10,7,7,{z:4}]),['ex','do/trung',80,7,7,{z:4,hide:1}],['bell','do/chuong-ban',70,4,9,{hide:1}]],
  do:{k:'crack',rings:['r0','r1','r2','r3'],eggs:['e0','e1','e2'],guess:{eggs:'ro',pan:'chao',ask:['Which has more?','Bên nào nhiều hơn?'],yes:['You were right!','Con đoán đúng!'],no:['Look again.','Con nhìn lại nhé.']},bell:'bell',extra:'ex',tickle:{id:'polly',n:3},L:{fewer:[['Fewer eggs!','Ít trứng hơn!']],same2:[['The same!','Bằng nhau!']]}}},
 {t:'lam',n:'crack-more',bg:'ho-cat-tron',cast:[],props:[['chao','do/chao-dai',44,20,56],...[0,1].map(i=>['r'+i,'do/khuon',30+i*12,24,10,{z:3}]),['ro','do/gio-may',40,3,30],...[0,1,2].map(i=>['e'+i,'do/trung',30+i*10,7,7,{z:4}])],
  do:{k:'crack',rings:['r0','r1'],eggs:['e0','e1','e2'],back:'ro',L:{more:[['More eggs!','Nhiều trứng hơn!']],moreDone:[['Back it goes.','Về rổ nào.']]}}},
 {t:'lam',n:'squish',bg:'ho-cat-tron',cast:[PIP(92,9)],props:[['f1','do/cam',14,8,8],['f2','do/ca-rot',27,8,7],['f3','do/chuoi',40,8,10],['f4','do/dua-hau-tam-giac',53,8,8],['f5','do/banh-quy',64,8,7],['f6','do/nho',74,8,7]],
  do:{k:'squish',cup:[84,6,8],foods:[['f1','juicy'],['f2','crunchy'],['f3','soft'],['f4','juicy'],['f5','crunchy'],['f6','juicy']],words:{crunchy:['P','Crunchy!','Giòn!'],soft:['P','Soft!','Mềm!'],juicy:['P','Juicy!','Mọng nước!']},
   rounds:[{explore:1,ask:['Press each one!','Con ấn từng món!']},{want:'juicy',need:3,ask:['Fill the cup!','Đổ đầy ly!'],no:{crunchy:['No juice!','Không có nước!'],soft:['No juice!','Không có nước!']}},{want:'crunchy',need:2,to:[88,16],ask:['The loud ones!','Món kêu to!']}]}},
 {t:'lam',n:'spin',bg:'ho-cat-tron',cast:[['Lam',22,10,{w:13}],['Na',50,26,{w:13}],['Ben',78,10,{w:13,dir:'trai'}]],props:[['d1','do/com',50,8,9],['d2','do/ca',50,8,9],['d3','do/ga',50,8,9],['d4','do/dia-chanh',50,8,9]],
  do:{k:'spin',at:[50,12],dishes:[['d1',['Rice.','Cơm.']],['d4',['Lemon.','Chanh.']],['d2',['Fish.','Cá.']],['d3',['Chicken.','Gà.']]],seats:{na:0,ben:1,lam:3},likes:{na:'d1',ben:'d4',lam:'d3'},
   re:{lam:{d3:[['say','Lam','I like chicken!','Mình thích gà!']],'*':[['say','Lam','No, thank you.','Không, cảm ơn.']],yes:[['face','lam','happy']],no:[['face','lam','sad']]},na:{d1:[['say','Na','I like rice!','Mình thích cơm!']],'*':[['say','Na','No, thank you.','Không, cảm ơn.']]},ben:{d4:[['say','Ben','I like lemon!','Mình thích chanh!']],'*':[['say','Ben','No, thank you.','Không, cảm ơn.']]}},
   rounds:[{explore:1,ask:['Spin!','Con quay nhé!']},{who:'lam',ask:['What does Lam like?','Lam thích gì?']},{all:1,ask:['Everyone!','Cả bàn!'],pr:['Everyone is happy!','Cả bàn đều vui!']}]}},
 {t:'lam',n:'scan-belt',bg:'ho-cat-tron',cast:[],props:[],do:{k:'scan',mode:'belt',rounds:[{n:8,packs:[5,8,10],art:'do/trung',ask:['Find eight eggs!','Con tìm tám quả trứng!']},{n:10,packs:[9,10,8],art:'do/hop-sua-cn',ask:['Find ten!','Con tìm mười!']}]}},
 {t:'lam',n:'scan-key',bg:'ho-cat-tron',cast:[PIP(94,8)],props:[],do:{k:'scan',mode:'key',rounds:[{n:6,art:'do/banh-quy',sneak:[['sfx','pip']],ask:['How many?','Có mấy cái?'],ask2:['Pip put one more. How many now?','Pip bỏ thêm một cái. Giờ có mấy cái?']},{n:9,art:'do/tao',ask:['How many apples?','Có mấy quả táo?']}]}},
 {t:'lam',n:'keys',bg:'ho-cat-tron',cast:[],props:[['can','do/can-dia',84,6,14]],do:{k:'keys',n:8,ask:['Press eight!','Con bấm số tám!'],pr:['You found eight!','Con tìm ra số tám!']}},
 {t:'lam',n:'serve',bg:'ho-cat-tron',cast:[['Lam',22,22,{w:13}],['Polly',30,26,{w:8,hide:1}]],props:[['quay','do/quay-bep',50,0,104,{on:'nen'}],['s1','do/mieng-banh',52,24,9],['s2','do/ly-sua',68,24,6],['s3','do/trung',82,24,6],['dia','do/dia-tron',24,10,13,{z:4}],['bell','do/chuong-ban',90,6,10,{z:5}]],
  do:{k:'serve',shelf:['s1','s2','s3'],plate:'dia',bell:'bell',mum:['Me','What do we say?','Mình nói thế nào nhỉ?'],said:['I said please!','Mình nói “please” rồi mà!'],
   rounds:[{who:'lam',want:'s1',askWho:'Lam',ask:['Can I have a cake, please?','“Can I have a cake, please?”'],thanks:['Lam','Thank you!','Cảm ơn!']},{who:'polly',pre:[['hide','lam'],['show','polly']],want:'s1',askWho:'P',rude:1,ask:['Cake! Cake!','“Cake! Cake!”'],fix:['Can I have a cake, please?','“Can I have a cake, please?”']}]}},
 {t:'lam',n:'seat',bg:'ho-cat-tron',cast:[['Lam',20,34,{w:12}],['Na',50,34,{w:12}]],props:SEATS,
  do:{k:'seat',seats:SEATS.map(s=>s[0]),rounds:[{who:'lam',rel:'after',n:6,ask:['Lam sits after six.','Lam ngồi liền sau số sáu.']},{who:'na',rel:'before',n:4,ask:['Na sits before four.','Na ngồi liền trước số bốn.'],pr:['Everyone has a seat!','Ai cũng có chỗ rồi!']}]}},
 {t:'lam',n:'clap',bg:'ho-cat-tron',cast:[PIP(50,16)],props:[['l1','do/den-long',30,60,7,{hide:1}],['l2','do/den-long',50,60,7,{hide:1}],['l3','do/den-long',70,60,7,{hide:1}]],
  do:{k:'clap',who:'pip',per:4,lights:['l1','l2','l3'],lines:[['Pat-a-cake, pat-a-cake, baker’s man.','Vỗ tay nào, vỗ tay nào, bác thợ bánh ơi.'],['Bake me a cake as fast as you can.','Nướng cho con cái bánh thật nhanh nhé.']],pr:['You clapped with Pip!','Con vỗ tay cùng Pip!']}},
 ]} })()"""
s=socket.socket(); s.bind(('127.0.0.1',0)); port=s.getsockname()[1]; s.close()
srv=subprocess.Popen([sys.executable,'-m','http.server',str(port),'--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1); bad=0
try:
    with sync_playwright() as p:
        br=getattr(p,A.browser).launch(); pg=br.new_page(viewport={'width':1180,'height':740}); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'favicon' not in m.text and 'Failed to load' not in m.text else None)
        pg.add_init_script("window.__u3nomusic=1;")
        pg.goto(f'http://127.0.0.1:{port}/u3-thu/index.html?lang=en&ten=Na&moi=1&sai={A.sai}#'+('time' if A.cham else 'auto')); pg.wait_for_function('()=>!!(window.__u3&&window.__u3.L)')
        if A.cham: pg.evaluate('()=>{ SPEED=.3; window.__vrate=3.3 }')
        names=pg.evaluate(f"()=>{{ const L={LEVEL}; window.__u3.L[99]=L; return L.pages.map(P=>P.n) }}")
        for i,n in enumerate(names):
            if A.chi and n.split('-')[0] not in A.chi.split(','): continue
            errs.clear(); t0=time.time(); pg.evaluate(f"()=>{{ window.__u3done=0; window.__autoWrong={A.sai}; window.__u3.level(99,{i},{i}) }}")
            if A.cham and A.anh:
                os.makedirs(A.anh,exist_ok=True)
                for k,ms in enumerate((2600,3800)): pg.wait_for_timeout(ms); pg.screenshot(path=os.path.join(A.anh,f'{i:02d}-{n}-{k}.png'))
            try: pg.wait_for_function('()=>window.__u3done>0',timeout=120000,polling=100); ok=True
            except Exception: ok=False
            if A.anh: os.makedirs(A.anh,exist_ok=True)
            lines=pg.evaluate("()=>(window.__u3log||[]).filter(e=>e.ev==='say').length")
            if not ok and A.anh: pg.screenshot(path=os.path.join(A.anh,f'ket-{n}.png'))
            if not ok or errs: bad+=1
            print(f"{'OK ' if ok and not errs else 'LỖI'} {n:11s} {time.time()-t0:5.1f} s  {'KẸT ' if not ok else ''}{errs[:2] if errs else ''}",flush=True)
            if not ok: pg.reload(); pg.wait_for_function('()=>!!(window.__u3&&window.__u3.L)'); pg.evaluate(f"()=>{{ window.__u3.L[99]={LEVEL} }}")
        br.close()
finally: srv.terminate()
print('Đồ chơi: đạt hết' if not bad else f'Đồ chơi: {bad} trang chưa đạt'); sys.exit(1 if bad else 0)
