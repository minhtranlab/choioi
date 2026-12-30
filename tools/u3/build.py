#!/usr/bin/env python3
"""Dựng bản thử Unit 3: u3-thu/index.html = index.html của Unit 1 (đường dẫn ../, bộ nhớ riêng, không đồng bộ) + hình art/u3 + khung sách
truyện và các màn ở u3-thu/src/. Trang chính Unit 1 và bản thử Unit 2 (u2-thu/, art/u2/) không bị đụng tới: build chỉ ĐỌC chúng.
Hình dùng lại của Unit 2 (Sân chơi, hố cát, đồ picnic, đèn lồng…) được trỏ tới bằng danh sách tools/u3/dung-lai-u2.txt; hình cùng tên
trong art/u3 thì thắng. Chạy: python3 tools/u3/build.py
Unit 1 đổi index.html thì chỉ cần chạy lại lệnh này (xung đột ở u3-thu/index.html: lấy bản mới nhất rồi build lại)."""
import os, re, json, sys, glob
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'u3-thu', 'src')
s = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
def sub(a, b, n=1, rx=False):
    global s
    c = len(re.findall(a, s)) if rx else s.count(a)
    if c < n: sys.exit(f'build: không thấy đoạn cần thay ({c}/{n}): {a[:70]}')
    s = re.sub(a, b, s) if rx else s.replace(a, b)
# paths: the trial lives one folder down
sub('<link rel="manifest" href="manifest.json">', '<meta name="robots" content="noindex">')
sub('href="icon.png"', 'href="../icon.png"', 2)
sub('`voice/${', '`../voice/${', 3)
sub('`music/', '`../music/', 2)
sub('<title>', '<title>[U3 thử] ')
# its own storage (the same site as Unit 1: the trial must never touch a child's Unit 1 progress), and no sync to the Google Sheet
sub("const KEY='choi-oi.v2';", "const KEY='choi-oi.u3thu';")
sub("'choi-oi.dev'", "'choi-oi.u3thu.dev'", 2)
sub("indexedDB.open('choi-oi-audio',1)", "indexedDB.open('choi-oi-u3thu-audio',1)")
sub(r"const SYNC_URL_DEFAULT='[^']*';", "const SYNC_URL_DEFAULT='';", rx=True)
# boot: the Unit 3 trial opens its own home
m = re.search(r"\nif\(HASH==='new'\)\{[^\n]*\n</script>", s)
if not m: sys.exit('build: không thấy dòng khởi động')
s = s[:m.start()] + "\n/* u3-thu: khởi động nằm ở phần Unit 3 bên dưới */\n</script>" + s[m.end():]
sub("if(!FAST&&HASH!=='dev'&&HASH!=='time') setTimeout(voiceWant,200);", "/* u3-thu: giọng máy; gói giọng Unit 1 không tải trước */")
# a quick tap on a thing to press and hold while the app plays by itself: there is no helping hand then (only met in the tests)
sub('stopH.wrong();', 'stopH.wrong&&stopH.wrong();')
# phiếu #27: the grown-ups, Pip's mum and Pip have voices of their own (keys "@CoBa:" + the line …, recorded by phiếu #16)
sub("const VOICE_WHO=['Lam','Na','Ben','Bac'];", "const VOICE_WHO=['Lam','Na','Ben','Bac','CoBa','DiSau','BacTu','CoNam','Me','Mum','Pip'];")
art = {}
def load(p, base):
    k = os.path.relpath(p, base)[:-4].replace(os.sep, '/')
    v = open(p, encoding='utf-8').read().strip().replace(' xmlns="http://www.w3.org/2000/svg"', '')
    if '`' in v or '${' in v or '</script' in v.lower(): sys.exit(f'build: ký tự lạ trong {p}')
    art[k] = v
# art of Unit 2 that Unit 3 uses again: read where it is (art/u2), never changed
U2 = os.path.join(ROOT, 'art', 'u2'); n2 = 0
for line in open(os.path.join(ROOT, 'tools', 'u3', 'dung-lai-u2.txt'), encoding='utf-8'):
    k = line.split('#')[0].strip()
    if not k: continue
    hits = sorted(glob.glob(os.path.join(U2, k + '.svg')))
    if not hits: sys.exit(f'build: không thấy hình Unit 2: {k}')
    for p in hits: load(p, U2); n2 += 1
for p in sorted(glob.glob(os.path.join(ROOT, 'art', 'u3', '**', '*.svg'), recursive=True)):
    if os.sep + 'phac' + os.sep in p: continue   # sketches for the two comparison videos (tools/u3/video): not part of the trial
    load(p, os.path.join(ROOT, 'art', 'u3'))
css = open(os.path.join(SRC, 'u3.css'), encoding='utf-8').read()
js = [open(os.path.join(SRC, 'u3-may.js'), encoding='utf-8').read()]
js.append(open(os.path.join(SRC, 'chu.js'), encoding='utf-8').read())   # the letters to trace
js.append(open(os.path.join(SRC, 'u3-do-choi.js'), encoding='utf-8').read())   # phiếu #29: the main toy of each chapter
for p in sorted(glob.glob(os.path.join(SRC, 'man-*.js'))): js.append(open(p, encoding='utf-8').read())
js.append(open(os.path.join(SRC, 'tro-thuong.js'), encoding='utf-8').read())   # the reward game of each chapter
js.append('u3boot();')
for j in js:
    if '</script' in j.lower(): sys.exit('build: </script trong mã')
add = f"\n<!-- ===== UNIT 3 · bản thử (tools/u3/build.py dựng; sửa ở u3-thu/src và art/u3) ===== -->\n<style>\n{css}\n</style>\n<script>\nwindow.U3ART={json.dumps(art, ensure_ascii=False)};\n</script>\n<script>\n" + '\n'.join(js) + "\n</script>\n"
i = s.rindex('</body>')
s = s[:i] + add + s[i:]
out = os.path.join(ROOT, 'u3-thu', 'index.html')
open(out, 'w', encoding='utf-8').write(s)
print(f'u3-thu/index.html: {len(s)/1e6:.2f} MB, {len(art)} hình ({n2} hình dùng lại của Unit 2), {len(js)-4} file màn')
