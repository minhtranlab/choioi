#!/usr/bin/env python3
"""Viết tools/u7/dung-lai.txt: những hình của Unit 2, 3, 4 mà các màn Unit 7 gọi tên (build.py đọc thẳng từ art/u2..u4, không chép, không sửa).
Tìm theo tên hình trong u7-thu/src/*.js; hình có ở art/u7 thì không cần; còn lại lấy bản mới nhất: Unit 6, Unit 5, Unit 4, rồi Unit 3, rồi Unit 2.
Chạy trước build:  python3 tools/u7/dung_lai.py && python3 tools/u7/build.py"""
import re, glob, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
EXTRA = ['nen/co-tron', 'do/but-chi']   # named only inside the engine (the default background of a review station, the pencil)
js = '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(ROOT, 'u7-thu', 'src', '*.js'))))
names = set(re.findall(r"'((?:do|nen)/[a-z0-9-]+)'", js)) | set(EXTRA)
names |= {'do/' + m for m in re.findall(r"A\('[a-z0-9]+'(?:\+[^,]+)?,'([a-z0-9-]+)'", js)} | {'do/' + m for m in re.findall(r"pip\(\d+,'([a-z0-9-]+)'", js)}
names |= {'nen/' + m for m in re.findall(r"\b[A-Z][A-Z0-9]?='([a-z0-9-]+)'", js)} | {'nen/' + m for m in re.findall(r"bg0?:'([a-z0-9-]+)'", js)}
out, miss = [], []
for n in sorted(names):
    src = [u for u in ('u7', 'u6', 'u5', 'u4', 'u3', 'u2') if os.path.exists(os.path.join(ROOT, 'art', u, n + '.svg'))]
    if not src: miss.append(n)
    elif src[0] != 'u7': out.append(f'{src[0]}:{n}')
if miss: sys.exit('dung_lai: thiếu hình (chưa vẽ ở art/u7, không có ở Unit 2–6): ' + ', '.join(miss))
open(os.path.join(ROOT, 'tools', 'u7', 'dung-lai.txt'), 'w', encoding='utf-8').write('# Hình của Unit 2–6 mà bản thử Unit 7 dùng lại (trỏ tới art/u2..u6, không chép, không sửa). Do tools/u7/dung_lai.py viết.\n' + '\n'.join(out) + '\n')
print(f'dung-lai.txt: {len(out)} hình dùng lại, {len(names) - len(out)} hình của art/u7')
