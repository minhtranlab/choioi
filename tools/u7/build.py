#!/usr/bin/env python3
"""Dựng bản thử Unit 7: u7-thu/index.html = index.html của Unit 1 (đường dẫn ../, bộ nhớ riêng, không đồng bộ) + hình art/u7 và hình dùng lại (tools/u7/dung-lai.txt) + khung sách
truyện và các màn ở u7-thu/src/. Unit 1 ở trang chính không bị đụng tới. Chạy: python3 tools/u7/build.py
Unit 1 đổi index.html thì chỉ cần chạy lại lệnh này (xung đột ở u7-thu/index.html: lấy bản mới nhất rồi build lại)."""
import os, re, json, sys, glob
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'u7-thu', 'src')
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
sub('<title>', '<title>[U7 thử] ')
# its own storage (the same site as Unit 1: the trial must never touch a child's Unit 1 progress), and no sync to the Google Sheet
sub("const KEY='choi-oi.v2';", "const KEY='choi-oi.u7thu';")
sub("'choi-oi.dev'", "'choi-oi.u7thu.dev'", 2)
sub("indexedDB.open('choi-oi-audio',1)", "indexedDB.open('choi-oi-u7thu-audio',1)")
sub(r"const SYNC_URL_DEFAULT='[^']*';", "const SYNC_URL_DEFAULT='';", rx=True)
# boot: the Unit 7 trial opens its own home
m = re.search(r"\nif\(HASH==='new'\)\{[^\n]*\n</script>", s)
if not m: sys.exit('build: không thấy dòng khởi động')
s = s[:m.start()] + "\n/* u7-thu: khởi động nằm ở phần Unit 7 bên dưới */\n</script>" + s[m.end():]
sub("if(!FAST&&HASH!=='dev'&&HASH!=='time') setTimeout(voiceWant,200);", "/* u7-thu: giọng máy; gói giọng Unit 1 không tải trước */")
# a quick tap on a thing to press and hold while the app plays by itself: there is no helping hand then (only met in the tests)
sub('stopH.wrong();', 'stopH.wrong&&stopH.wrong();')
# phiếu #27: the grown-ups, Pip's mum and Pip have voices of their own (keys "@CoBa:" + the line …, recorded by phiếu #16)
sub("const VOICE_WHO=['Lam','Na','Ben','Bac'];", "const VOICE_WHO=['Lam','Na','Ben','Bac','CoBa','DiSau','BacTu','CoNam','Me','Mum','Pip'];")
art = {}
# pictures of the earlier units that Unit 7 uses again: read straight from art/u2, art/u3, art/u4 (tools/u7/dung-lai.txt), never copied or changed
for line in open(os.path.join(ROOT, 'tools', 'u7', 'dung-lai.txt'), encoding='utf-8'):
    line = line.split('#')[0].strip()
    if not line: continue
    src, _, new = line.partition('->'); unit, key = src.strip().split(':'); new = new.strip() or key
    p = os.path.join(ROOT, 'art', unit, key + '.svg')
    if not os.path.exists(p): sys.exit(f'build: dung-lai.txt: không thấy {p}')
    if new in art: sys.exit(f'build: dung-lai.txt: trùng tên {new}')
    art[new] = open(p, encoding='utf-8').read().strip().replace(' xmlns="http://www.w3.org/2000/svg"', '')
reused = len(art)
for p in sorted(glob.glob(os.path.join(ROOT, 'art', 'u7', '**', '*.svg'), recursive=True)):
    if os.sep + 'phac' + os.sep in p: continue   # sketches for the two comparison videos (tools/u7/video): not part of the trial
    k = os.path.relpath(p, os.path.join(ROOT, 'art', 'u7'))[:-4].replace(os.sep, '/')
    v = open(p, encoding='utf-8').read().strip().replace(' xmlns="http://www.w3.org/2000/svg"', '')
    if k in art: sys.exit(f'build: {k} có cả ở art/u7 và trong dung-lai.txt')
    art[k] = v
for k, v in art.items():
    if '`' in v or '${' in v or '</script' in v.lower(): sys.exit(f'build: ký tự lạ trong hình {k}')
css = open(os.path.join(SRC, 'u7.css'), encoding='utf-8').read()
js = [open(os.path.join(SRC, f), encoding='utf-8').read() for f in ('u7-may.js', 'chu.js', 'u7-sach.js', 'chung.js', 'tram.js')]   # the storybook engine (a copy of Unit 4's), the letters, My Book, shared things, the 25 review stations
nfix = len(js)
for p in sorted(glob.glob(os.path.join(SRC, 'man-*.js'))): js.append(open(p, encoding='utf-8').read())
js.append(open(os.path.join(SRC, 'tro-thuong.js'), encoding='utf-8').read())   # the reward game of each chapter
# every picture a chapter names must be there (a missing one would show as a pink box)
import itertools
named = set(re.findall(r"'((?:do|nen)/[a-z0-9-]+)'", '\n'.join(js))) | {'nen/' + m for m in re.findall(r"\bbg0?:'([a-z0-9-]+)'", '\n'.join(js))}
missing = sorted(k for k in named if k not in art)
if missing: sys.exit('build: thiếu hình: ' + ', '.join(missing))
js.append('u7boot();')
for j in js:
    if '</script' in j.lower(): sys.exit('build: </script trong mã')
add = f"\n<!-- ===== UNIT 4 · bản thử (tools/u7/build.py dựng; sửa ở u7-thu/src và art/u7) ===== -->\n<style>\n{css}\n</style>\n<script>\nwindow.U7ART={json.dumps(art, ensure_ascii=False)};\n</script>\n<script>\n" + '\n'.join(js) + "\n</script>\n"
i = s.rindex('</body>')
s = s[:i] + add + s[i:]
out = os.path.join(ROOT, 'u7-thu', 'index.html')
open(out, 'w', encoding='utf-8').write(s)
print(f'u7-thu/index.html: {len(s)/1e6:.2f} MB, {len(art)} hình ({reused} dùng lại từ Unit 2–6), {len(js)-nfix-2} file màn')
