#!/usr/bin/env python3
"""Vẽ hình Unit 5 (Hướng A · Hạt to bí ẩn) ra art/u5/: nen/ (nền 200×140) và do/ (cây, chậu, đồ vật, trang nhật ký).
Cùng nét với Unit 1–4: viền #3A1B49, màu phẳng, lớp xa nhạt nét mảnh. Nền chia ba dải theo docs/u2/luat-hinh-va-bo-cuc.md:
trên (y < 40) để trống cho thẻ và ô số · giữa (y 40–88) cảnh xa · dưới (y 88–140) chỗ chơi, nền không vẽ đồ vật.
Hình dùng lại (Pip, mẹ Pip, chim sẻ, chó, dì Sáu, trái cây…) được CHÉP từ art/u4, art/u3 sang art/u5 (danh sách CHEP); các thư mục đó không bị sửa.
Chạy lại: python3 tools/u5/ve.py  (rồi python3 tools/u5/build.py)."""
import os, sys, math, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(ROOT, 'art', 'u5')
from ve_chung import S, PL, FAR, sky, cloud, sun, tree, far_hills, far_city, lawn, ground, fence, limb
ART = {}; BODY = {}
def put(name, vb, body, bg=False):
    extra = ' preserveAspectRatio="xMidYMax meet" overflow="visible"' if bg else ' overflow="visible"'
    ART[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{extra}>{body}</svg>'
def nen(name, body): put('nen/' + name, '0 0 200 140', body, True)
def do(name, w, h, body): put('do/' + name, f'0 0 {w} {h}', body); BODY[name] = (w, h, body)
CHEP = {'u4/nen': ['san-choi', 'san-choi-tron', 'co-tron', 'bang-go', 'trang-so', 'chieu-tron'],
        'u4/do': ['pip', 'pip-vui', 'pip-o', 'pip-ngoi', 'pip-ngu', 'pip-chao', 'pip-so', 'pip-nup', 'pip-tiec', 'me-pip', 'me-pip-vui', 'chim', 'cho', 'chuong', 'but-chi', 'so-manh-moi', 'to', 'dia',
                  'tao', 'chuoi', 'ca', 'banh', 'tat', 'bong', 'mu', 'ca-rot', 'buom', 'xe-day', 'ro', 'la-duong-xi', 'la-roi', 'phao-hoa', 'bong-bong', 'tim', 'not-nhac', 'da-to', 'bui', 'mu-tiec', 'hat', 'hop', 'tham'],
        'u3/do': ['di-sau', 'di-sau-dua', 'di-sau-o', 'di-sau-vay', 'cam']}
TERRA, TERRA2, SOIL, SOIL2, GR, GR2, PALE = '#E58A5B', '#F2A277', '#7A4E2D', '#5E3A20', '#4CB86B', '#2F9E57', '#D9D36A'
def eye(x, y, r=2.3): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{PL}"/><circle cx="{x+r*.35:.1f}" cy="{y-r*.4:.1f}" r="{r*.38:.1f}" fill="#fff"/>'
def cloud_tl(c='#fff'): return cloud(-16, 6, .8, c) + cloud(-130, 14, .8, c) + cloud(262, 10, .8, c)
def pot(cx, top, w=28, h=22, c=TERRA, c2=TERRA2, soil=True, crack=False):
    s = f'<path d="M{cx-w/2+1} {top+h*.24:.1f} H{cx+w/2-1} L{cx+w/2-w*.13:.1f} {top+h} H{cx-w/2+w*.13:.1f}Z" fill="{c}" {S(1.8)}/>'
    if soil: s += f'<ellipse cx="{cx}" cy="{top+2.2:.1f}" rx="{w/2-.5:.1f}" ry="3" fill="{SOIL}" {S(1.4)}/>'
    if crack: s += f'<path d="M{cx-4} {top+1.4:.1f} l3 1.6 l2 -1.4 l3 1.8" stroke="{SOIL2}" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M{cx-w/2-1.5} {top+2.2:.1f} v{h*.2:.1f} q{w/2+1.5} 4 {w+3} 0 v-{h*.2:.1f}" fill="{c2}" {S(1.8)}/>'
    return s
def leaf(x, y, dx, dy, c=GR, w=.34, sw=1.4):
    mx, my = x + dx * .5, y + dy * .5
    return f'<path d="M{x} {y} Q{mx-dy*w:.1f} {my+dx*w:.1f} {x+dx} {y+dy} Q{mx+dy*w:.1f} {my-dx*w:.1f} {x} {y}Z" fill="{c}" {S(sw)}/><path d="M{x} {y} L{x+dx*.8:.1f} {y+dy*.8:.1f}" stroke="{PL}" stroke-width=".7" opacity=".55"/>'
def stem(d, w=2.6, c=GR): return limb(d, w, c)
def drop(x, y, s=1): return f'<path transform="translate({x} {y}) scale({s})" d="M0 -6 Q5 1 3.4 4 A3.8 3.8 0 0 1 -3.4 4 Q-5 1 0 -6Z" fill="#6EC3F0" {S(1.2)}/>'
def seed_small(cx, cy, r=0): return f'<g transform="rotate({r} {cx} {cy})"><ellipse cx="{cx}" cy="{cy}" rx="5" ry="3.6" fill="#8CC56A" {S(1.3)}/><path d="M{cx-1.6} {cy-1} h3.2" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></g>'
def seed_big(cx, cy, k=1, r=0):
    return (f'<g transform="translate({cx} {cy}) rotate({r}) scale({k})"><path d="M0 -13 Q9 -4 7.4 5 Q5.5 13 0 13 Q-5.5 13 -7.4 5 Q-9 -4 0 -13Z" fill="#F3EBD8" {S(1.8 if k >= 1 else 2.0)}/>'
            f'<path d="M-3 -6 Q-4.6 2 -2.6 10 M0 -9 V11 M3 -6 Q4.6 2 2.6 10" stroke="{PL}" stroke-width="{1.5 if k >= 1 else 1.7:.2f}" fill="none" stroke-linecap="round"/></g>')
# ================================================================== nền
def city_far(): return far_city()
def goc_vuon(plain=False, evening=False):
    s = sky('#FFC98A' if evening else '#7FD0F5') + (f'<circle cx="16" cy="58" r="10" fill="#FF9F5A" {S()}/>' if evening else sun(14, 18, 9)) + cloud(262, 10, .8) + cloud(-130, 14, .8)
    if not plain: s += city_far() + tree(-150, 90, 1.2) + fence(88)
    return s + (lawn(88, '#7CCB8E', '#6EBF82') if evening else lawn(88))
def cho_hoa(plain=False):
    s = sky('#FFF1D6')
    if not plain:
        s += ''.join(f'<rect x="{x}" y="40" width="20" height="14" fill="{"#F46B6B" if i % 2 else "#fff"}" {FAR}/>' for i, x in enumerate(range(-400, 600, 20)))
        s += ''.join(f'<path d="M{x} 54 q10 7 20 0" fill="{"#F46B6B" if i % 2 else "#fff"}" {FAR}/>' for i, x in enumerate(range(-400, 600, 20)))
        s += f'<rect x="-400" y="74" width="1000" height="4" fill="#D9B48A" {FAR}/>'
        for i, x in enumerate(range(-390, 600, 17)):
            c = ['#FFD86B', '#FFB3C7', '#FF9F6B', '#C9A7F0'][i % 4]
            s += f'<g class="bg-far"><path d="M{x} 74 v-5 h8 v5z" fill="#E9B48F" {FAR}/><circle cx="{x+4}" cy="64" r="4.4" fill="{c}" {FAR}/></g>'
        s += f'<rect x="-400" y="78" width="1000" height="10" fill="#F3E2C6"/>'
    return s + ground(88, '#EADCC6', '#E2D2B8')
def cong_vien(plain=False):
    s = sky() + (cloud(262, 10, .8) + cloud(-130, 14, .8) + cloud(84, 4, .7) if not plain else cloud_tl())
    if not plain:
        s += far_hills('#C9EBD3', '#B2E2C2')
        for x in (30, 58, 142, 170):
            s += f'<g class="bg-far"><rect x="{x-2}" y="66" width="4" height="22" fill="#C7A98C" {FAR}/><path d="M{x} 44 q11 0 12 9 q5 5 -1 11 q-5 4 -11 1 q-6 3 -11 -1 q-6 -6 -1 -11 q1 -9 12 -9z" fill="#9BD6B0" {FAR}/></g>'
        for x in (-34, -8, 208, 236):
            s += f'<g class="bg-far"><rect x="{x-3.5}" y="50" width="7" height="38" fill="#C7A98C" {FAR}/><path d="M{x} 14 q20 0 21 16 q8 9 -2 18 q-9 6 -19 2 q-10 4 -19 -2 q-10 -9 -2 -18 q1 -16 21 -16z" fill="#8CCFA6" {FAR}/></g>'
        s += f'<g class="bg-far"><rect x="88" y="78" width="30" height="3" fill="#D9B48A" {FAR}/><path d="M91 81 v7 M115 81 v7 M88 72 h30" {FAR} fill="none"/></g>'
    return s + lawn(88)
nen('goc-vuon', goc_vuon()); nen('goc-vuon-tron', goc_vuon(True)); nen('goc-vuon-chieu', goc_vuon(evening=True)); nen('goc-vuon-chieu-tron', goc_vuon(True, True))
nen('cho-hoa', cho_hoa()); nen('cho-hoa-tron', cho_hoa(True)); nen('cong-vien', cong_vien()); nen('cong-vien-tron', cong_vien(True))
nen('giay-tron', f'<rect x="-400" y="-300" width="1000" height="700" fill="#FBF3E2"/>' + ''.join(f'<path d="M-400 {y} H600" stroke="#EFE2C8" stroke-width="1"/>' for y in range(10, 140, 14)))
# ================================================================== hạt, đất, chậu, nước
do('hat-dau', 12, 9, seed_small(6, 4.5))
do('hat-to', 20, 28, seed_big(10, 14))
do('chau', 34, 26, pot(17, 2, 28, 22, soil=False) + f'<ellipse cx="17" cy="4.2" rx="13" ry="2.6" fill="#B9623A" {S(1.2)}/>')
do('chau-dat', 34, 26, pot(17, 2))
do('chau-to', 50, 36, pot(25, 3, 42, 31))
do('chau-to-nut', 50, 36, pot(25, 3, 42, 31, crack=True))
do('chau-xanh', 34, 26, pot(17, 2, 28, 22, '#5BA7E0', '#86C2EE'))
do('chau-dai', 70, 24, f'<path d="M4 8 H66 L62 23 H8Z" fill="{TERRA}" {S(1.8)}/><ellipse cx="35" cy="6.4" rx="31" ry="3" fill="{SOIL}" {S(1.4)}/><path d="M2 6.4 v4 q33 5 66 0 v-4" fill="{TERRA2}" {S(1.8)}/>')
do('bao-dat', 40, 44, f'<path d="M5 12 Q2 30 6 42 H34 Q38 30 35 12Z" fill="#C9A27A" {S(1.9)}/><path d="M5 12 Q20 4 35 12 Q20 18 5 12Z" fill="{SOIL}" {S(1.6)}/><rect x="12" y="22" width="16" height="13" rx="3" fill="#F6E7C8" {S(1.2)}/>' + stem('M20 33 V27', 1.2) + leaf(20, 28, -4, -3, GR, .4, .9) + leaf(20, 28, 4, -3, GR, .4, .9))
do('dat', 40, 16, f'<path d="M2 15 Q6 4 16 5 Q22 0 28 5 Q37 5 38 15Z" fill="{SOIL}" {S(1.6)}/><path d="M12 9 q3 -2 6 0 M24 9 q3 -2 6 0" stroke="{SOIL2}" stroke-width="1.2" fill="none" stroke-linecap="round"/>')
do('binh-tuoi', 54, 36, f'<path d="M30 14 L48 5" stroke="{PL}" stroke-width="6.4" stroke-linecap="round"/><path d="M30 14 L48 5" stroke="#5BA7E0" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="49" cy="4.6" rx="3" ry="4.4" fill="#86C2EE" {S(1.4)} transform="rotate(28 49 4.6)"/>'
   f'<path d="M10 14 Q-2 20 9 28" fill="none" stroke="{PL}" stroke-width="5.6" stroke-linecap="round"/><path d="M10 14 Q-2 20 9 28" fill="none" stroke="#5BA7E0" stroke-width="2.6" stroke-linecap="round"/><path d="M8 10 H32 L30 34 H10Z" fill="#5BA7E0" {S(1.9)}/><ellipse cx="20" cy="10" rx="12" ry="2.8" fill="#86C2EE" {S(1.5)}/>')
do('nuoc', 22, 20, drop(5, 8) + drop(12, 14, .9) + drop(17, 7, .8))
do('xo', 36, 34, f'<path d="M5 10 H31 L28 32 H8Z" fill="#B9C4D6" {S(1.9)}/><ellipse cx="18" cy="10" rx="13" ry="3.4" fill="#6EC3F0" {S(1.5)}/><path d="M5 10 Q18 -8 31 10" fill="none" {S(1.6)}/>')
do('da-cuoi', 14, 10, f'<path d="M2 8 Q1 3 6 2 Q12 1 13 6 Q12 9.4 7 9.4 Q3 9.6 2 8Z" fill="#B9C4D6" {S(1.3)}/><path d="M5 4.4 q2.4 -1.4 4.6 -.4" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round"/>')
do('mat-troi', 40, 40, sun(20, 20, 10))
# ================================================================== cây trong chậu (đậu)
def sprout(cx, base, h=9, c=GR, k=1):
    return stem(f'M{cx} {base} V{base-h}', 1.8 * k, c) + leaf(cx, base - h + 1, -6 * k, -4 * k, c, .45, 1.2) + leaf(cx, base - h + 1, 6 * k, -4 * k, c, .45, 1.2)
def plant(cx, base, h=26, c=GR, k=1):
    s = stem(f'M{cx} {base} V{base-h}', 2.2 * k, c)
    for i, (t, d) in enumerate([(.35, -1), (.55, 1), (.78, -1), (.95, 1)]):
        s += leaf(cx, base - h * t, d * 9 * k, -5 * k, c, .42, 1.3)
    return s
do('mam', 16, 16, sprout(8, 15, 9))
do('cay-con', 24, 32, plant(12, 31, 26))
do('chau-hat', 34, 34, pot(17, 10) + seed_small(17, 7))
do('chau-mam', 34, 38, sprout(17, 15, 10) + pot(17, 14))
do('chau-cay', 34, 54, plant(17, 31, 27) + pot(17, 30))
do('chau-cay-ru', 34, 54, stem('M17 31 V20 Q17 9 26 12', 2.2, '#7FB56A') + leaf(18, 20, -7, 5, '#7FB56A', .4, 1.3) + leaf(22, 11, 3, 9, '#7FB56A', .4, 1.3) + leaf(26, 12, 5, 8, '#7FB56A', .4, 1.3) + pot(17, 30, crack=True))
do('chau-cay-vang', 34, 54, stem('M17 31 Q13 20 18 6', 1.5, PALE) + leaf(17.5, 8, -4, -2.5, PALE, .4, 1.1) + leaf(17.5, 8, 4, -2.5, PALE, .4, 1.1) + pot(17, 30))
do('chau-dau-2', 70, 50, plant(24, 34, 24) + plant(46, 34, 24) + BODY['chau-dai'][2].replace('<path d="M4 8', '<path transform="translate(0 26)" d="M4 8').replace('<ellipse cx="35" cy="6.4"', '<ellipse transform="translate(0 26)" cx="35" cy="6.4"').replace('<path d="M2 6.4', '<path transform="translate(0 26)" d="M2 6.4'))
# ly nhựa trong: nhìn thấy hạt, rễ, mầm
def cup(inner, above=''):
    return (above + f'<path d="M5 14 H27 L24 40 H8Z" fill="#EAF6FB" {S(1.6)}/><path d="M6.6 22 H25.4 L24 39 H8Z" fill="{SOIL}"/>' + inner
            + f'<path d="M5 14 H27 L24 40 H8Z" fill="none" {S(1.6)}/><path d="M9 17 v6" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>')
ROOT_ = '<path d="M16 28 Q15 33 17 37 M16 31 q-3 2 -4 5 M16.4 32 q3 2 3.6 4" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>'
do('ly-hat', 32, 42, cup(seed_small(16, 27)))
do('ly-re', 32, 42, cup(seed_small(16, 26) + ROOT_))
do('ly-mam', 32, 42, cup(seed_small(16, 26) + ROOT_, sprout(16, 23, 12)))
do('ly-vang', 32, 42, cup(seed_small(16, 26) + ROOT_, stem('M16 23 Q12 12 17 2', 1.4, PALE) + leaf(16.8, 3.4, -3.4, -2, PALE, .4, 1) + leaf(16.8, 3.4, 3.4, -2, PALE, .4, 1)))
do('ly-cay', 32, 60, cup(seed_small(16, 44) + ROOT_.replace('M16 28', 'M16 46').replace('37 M16 31', '55 M16 49').replace('5 M16.4 32', '5 M16.4 50'), plant(16, 41, 24)).replace('M5 14 H27 L24 40 H8Z', 'M5 32 H27 L24 58 H8Z').replace('M6.6 22 H25.4 L24 39 H8Z', 'M6.6 40 H25.4 L24 57 H8Z').replace('M9 17 v6', 'M9 35 v6'))
# ================================================================== cây của hạt to (hướng dương), từng bậc lớn
def head(cx, cy, r=15, seeds=False):
    pet = ''.join(f'<ellipse cx="{cx}" cy="{cy-r*1.25:.1f}" rx="{r*.36:.1f}" ry="{r*.66:.1f}" fill="#FFD21F" {S(1.4)} transform="rotate({i*25.7:.1f} {cx} {cy})"/>' for i in range(14))
    mid = f'<circle cx="{cx}" cy="{cy}" r="{r*.78:.1f}" fill="#8A5A3C" {S(1.8)}/>'
    dots = ''.join(f'<circle cx="{cx+math.cos(a)*d*r:.1f}" cy="{cy+math.sin(a)*d*r:.1f}" r="{1.1 if not seeds else 1.6}" fill="{"#5E3A20" if not seeds else "#F3EBD8"}"/>' for d, n, o in [(.2, 4, 0), (.42, 8, .3), (.62, 12, .1)] for a in [o + k * 2 * math.pi / n for k in range(n)])
    return pet + mid + dots
def big(name, H, lean=0, stick=False, top=None, pairs=2, W=60):
    """cây của hạt to: chậu to ở đáy, thân cao H, nghiêng lean, có que chống, ngọn là nụ / nụ to / hoa / hoa đầy hạt"""
    T = {'flower': 22, 'seeds': 22, 'bud': 9, 'budbig': 13}.get(top, 6); Hh = H + 36 + T + 4; cx = W / 2; base = Hh - 33; tx, ty = cx + lean, base - H
    s = ''
    if stick: s += f'<rect x="{cx+5}" y="{base-min(H*.8,70)}" width="3" height="{min(H*.8,70)+2}" rx="1" fill="#C98A52" {S(1.2)}/>'
    s += stem(f'M{cx} {base} Q{cx} {base-H*.5:.1f} {tx} {ty}', 3.4)
    for i in range(pairs * 2):
        t = (i + 1) / (pairs * 2 + 1.2); d = -1 if i % 2 else 1; px = cx + lean * t * t; py = base - H * t
        s += leaf(px, py, d * 15, -6, GR, .42, 1.5)
    if stick: s += f'<path d="M{cx+lean*.36-1:.1f} {base-H*.6:.1f} h9" stroke="#C2315A" stroke-width="2" stroke-linecap="round"/>'
    if top == 'bud': s += f'<path d="M{tx} {ty-12} Q{tx+8} {ty-5} {tx+6} {ty+1} H{tx-6} Q{tx-8} {ty-5} {tx} {ty-12}Z" fill="#6CCB7F" {S(1.6)}/>'
    elif top == 'budbig': s += f'<path d="M{tx} {ty-19} Q{tx+13} {ty-9} {tx+10} {ty+1} H{tx-10} Q{tx-13} {ty-9} {tx} {ty-19}Z" fill="#6CCB7F" {S(1.8)}/><path d="M{tx-3} {ty-14} q3 -4 6 0" stroke="#FFD21F" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
    elif top in ('flower', 'seeds'): s += head(tx, ty - 16, 15, top == 'seeds')
    else: s += leaf(tx, ty + 1, -9, -6, GR, .45, 1.5) + leaf(tx, ty + 1, 9, -6, GR, .45, 1.5)
    s += f'<g transform="translate({cx-25} {base-3})">' + pot(25, 3, 42, 31) + '</g>'
    do(name, W, Hh, s)
big('to-mam', 14, pairs=0); big('to-nghieng', 52, lean=17, pairs=2, W=70); big('to-que', 54, stick=True, pairs=2); big('to-nu', 64, stick=True, top='bud', pairs=3)
big('to-nu-to', 70, stick=True, top='budbig', pairs=3); big('huong-duong', 78, stick=True, top='flower', pairs=3, W=64); big('huong-duong-hat', 78, stick=True, top='seeds', pairs=3, W=64)
do('dau-hoa', 60, 60, head(30, 30, 15)); do('dau-hoa-hat', 60, 60, head(30, 30, 15, True))
do('hat-hd', 10, 14, seed_big(5, 7, .5))
# ================================================================== cây hoa có đủ bốn bộ phận (mỗi bộ phận là một hình riêng để bé chạm)
do('bp-hoa', 44, 44, ''.join(f'<ellipse cx="22" cy="9" rx="6" ry="9" fill="#FF8FB1" {S(1.5)} transform="rotate({i*45} 22 22)"/>' for i in range(8)) + f'<circle cx="22" cy="22" r="7" fill="#FFD21F" {S(1.6)}/>')
do('bp-than', 10, 60, stem('M5 70 V1', 3.2))   # the stem goes on below its box, into the soil: the box (touch area) of the stem and the box of the root do not overlap
do('bp-la', 30, 18, f'<path d="M2 16 L-7 17.6" stroke="{PL}" stroke-width="3.4" stroke-linecap="round"/><path d="M2 16 L-7 17.6" stroke="{GR}" stroke-width="1.7" stroke-linecap="round"/>' + leaf(1, 16, 27, -13, GR, .36, 1.6))   # the stalk reaches out of the box to the stem
do('bp-re', 60, 34, f'<rect x="1" y="1" width="58" height="32" rx="7" fill="{SOIL}" {S(1.8)}/><path d="M30 1 V14 M30 6 Q20 10 14 22 M30 8 Q40 12 46 24 M30 14 Q26 22 28 30 M30 14 Q35 20 36 28 M20 13 q-5 1 -8 4 M41 15 q5 1 7 5" stroke="#F6E7C8" stroke-width="2.2" fill="none" stroke-linecap="round"/>')
# ================================================================== chợ hoa
def blossom_pot(c, c2):
    s = f'<path d="M17 24 V8 M17 18 L9 9 M17 15 L26 6 M17 11 L12 3" stroke="#8A5A3C" stroke-width="2" stroke-linecap="round" fill="none"/>'
    for x, y in [(9, 9), (26, 6), (12, 3), (17, 8), (21, 12), (13, 14)]:
        s += ''.join(f'<circle cx="{x+math.cos(a)*2.1:.1f}" cy="{y+math.sin(a)*2.1:.1f}" r="1.9" fill="{c}" stroke="{PL}" stroke-width=".7"/>' for a in [k * 1.2566 for k in range(5)]) + f'<circle cx="{x}" cy="{y}" r="1.2" fill="{c2}"/>'
    return s + f'<g transform="translate(0 22)">' + pot(17, 2, 26, 20) + '</g>'
do('hoa-vang', 34, 46, blossom_pot('#FFD21F', '#F08A24')); do('hoa-hong', 34, 46, blossom_pot('#FF9DB5', '#E8607E'))
do('cay-cam', 50, 72, f'<rect x="22.4" y="30" width="5.2" height="22" rx="2" fill="#9B6A45" {S(1.5)}/><path d="M25 3 q17 0 19 14 q6 8 -2 16 q-8 6 -17 2 q-9 4 -17 -2 q-8 -8 -2 -16 q2 -14 19 -14z" fill="#2FA877" {S(1.8)}/>'
   + ''.join(f'<circle cx="{x}" cy="{y}" r="3.6" fill="#FF9F1C" {S(1.2)}/>' for x, y in [(14, 16), (25, 11), (35, 18), (19, 27), (31, 28)]) + f'<g transform="translate(4 48)">' + pot(21, 2, 30, 22, '#5BA7E0', '#86C2EE') + '</g>')
do('qua-cam', 24, 24, f'<circle cx="12" cy="13" r="10" fill="#FF9F1C" {S(1.7)}/><path d="M12 3 q4 -3 7 -1" stroke="{GR2}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M7 9 q2 -3 5 -3" stroke="#FFD08A" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
do('bach-tuoc', 44, 38, ''.join(f'<path d="M{10+i*6} 20 q{-3 if i%2 else 3} 8 {0} 14" stroke="{PL}" stroke-width="6.2" fill="none" stroke-linecap="round"/><path d="M{10+i*6} 20 q{-3 if i%2 else 3} 8 {0} 14" stroke="#B48CE8" stroke-width="3.2" fill="none" stroke-linecap="round"/>' for i in range(5))
   + f'<path d="M6 20 Q4 3 22 3 Q40 3 38 20 Q22 26 6 20Z" fill="#B48CE8" {S(1.8)}/>' + eye(16, 14) + eye(28, 14) + '<path d="M19 19 q3 2.4 6 0" stroke="#3A1B49" stroke-width="1.3" fill="none" stroke-linecap="round"/>')
do('ke-hoa', 160, 56, f'<rect x="12" y="9" width="5" height="47" fill="#B5823E" {S(1.5)}/><rect x="143" y="9" width="5" height="47" fill="#B5823E" {S(1.5)}/><rect x="8" y="4" width="144" height="6" rx="2" fill="#E2B978" {S(1.8)}/><rect x="2" y="30" width="156" height="6" rx="2" fill="#E2B978" {S(1.8)}/>')
# ================================================================== thẻ hình cho bài chữ
do('to-chim', 44, 26, f'<path d="M3 10 Q22 30 41 10 Q22 16 3 10Z" fill="#B5823E" {S(1.8)}/><path d="M8 13 q8 6 14 6 M20 20 q10 -1 16 -7 M12 18 q10 3 20 -2" stroke="#8A5A3C" stroke-width="1.3" fill="none" stroke-linecap="round"/>' + ''.join(f'<ellipse cx="{x}" cy="9" rx="4.4" ry="5.6" fill="#EAF6FB" {S(1.4)}/>' for x in (15, 22, 29)) + f'<path d="M3 10 Q22 17 41 10" fill="none" {S(1.6)}/>')
do('mui', 30, 30, f'<circle cx="15" cy="15" r="13" fill="#FFD9B8" {S(1.7)}/><path d="M15 7 Q12 16 9.5 19 Q11 23 15 22 Q19 23 20.5 19 Q18 16 15 7" fill="#F5B98C" {S(1.4)}/><circle cx="12.6" cy="20" r="1" fill="{PL}"/><circle cx="17.4" cy="20" r="1" fill="{PL}"/>')
do('la', 30, 22, leaf(2, 19, 26, -15, GR, .4, 1.7))
do('dieu', 44, 60, f'<path d="M22 2 L40 22 L22 44 L4 22Z" fill="#F46B6B" {S(1.9)}/><path d="M22 2 V44 M4 22 H40" {S(1.3)}/><path d="M22 2 L40 22 L22 22Z" fill="#FFD21F" {S(1.4)}/><path d="M22 44 q-6 6 0 10 q5 3 0 6" fill="none" {S(1.4)}/><path d="M19 50 l6 2 M20 56 l5 -2" stroke="#5BA7E0" stroke-width="2.4" stroke-linecap="round"/>')
do('chia-khoa', 44, 20, f'<circle cx="10" cy="10" r="8" fill="#FFD21F" {S(1.9)}/><circle cx="10" cy="10" r="3" fill="#fff" {S(1.3)}/><path d="M18 8 H40 V13 H36 V16 H32 V13 H28 V16 H24 V12 H18Z" fill="#FFD21F" {S(1.7)}/>')
do('bo-rua', 26, 22, f'<circle cx="7" cy="12" r="4.4" fill="{PL}"/><ellipse cx="15" cy="12" rx="9.5" ry="8.6" fill="#E8484F" {S(1.7)}/><path d="M15 3.4 V20.6" {S(1.2)}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="1.7" fill="{PL}"/>' for x, y in [(11, 8), (19, 8), (12, 15), (19, 15)]) + '<path d="M5 8 q-2 -3 -4 -3 M6 16 q-2 3 -4 3" stroke="#3A1B49" stroke-width="1.1" fill="none" stroke-linecap="round"/>')
do('ong', 28, 22, f'<ellipse cx="11" cy="6" rx="5" ry="4" fill="#EAF6FB" {S(1.1)}/><ellipse cx="18" cy="5.4" rx="5" ry="4" fill="#EAF6FB" {S(1.1)}/><ellipse cx="14" cy="13" rx="10" ry="7" fill="#FFD21F" {S(1.7)}/><path d="M11 6.6 V19.4 M16 6.2 V19.8" stroke="{PL}" stroke-width="2.4"/>' + eye(21, 11.6, 1.6))
do('lo-muc', 34, 36, f'<path d="M22 3 L18 20" stroke="{PL}" stroke-width="5" stroke-linecap="round"/><path d="M22 3 L18 20" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><rect x="9" y="13" width="14" height="6" rx="1.5" fill="#B9C4D6" {S(1.4)}/><path d="M5 22 Q5 18 9 18 H23 Q27 18 27 22 V31 Q27 34 24 34 H8 Q5 34 5 31Z" fill="#3D4A8F" {S(1.8)}/><rect x="9" y="23" width="14" height="7" rx="1.5" fill="#fff" {S(1.1)}/>')
do('vet-muc', 14, 10, '<path d="M2 8 L7 2 L12 8 M7 2 V9" stroke="#3D4A8F" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
# ================================================================== công viên, que, cầu trượt
do('que-dai', 46, 8, f'<path d="M2 5 Q20 1 44 4" stroke="{PL}" stroke-width="5.6" fill="none" stroke-linecap="round"/><path d="M2 5 Q20 1 44 4" stroke="#B5823E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M28 3 l4 -2.6" stroke="{PL}" stroke-width="1.4" stroke-linecap="round"/>')
do('que-ngan', 24, 8, f'<path d="M2 5 Q10 2 22 4" stroke="{PL}" stroke-width="5.6" fill="none" stroke-linecap="round"/><path d="M2 5 Q10 2 22 4" stroke="#B5823E" stroke-width="3" fill="none" stroke-linecap="round"/>')
do('que', 10, 36, f'<path d="M5 34 Q3 18 5 2" stroke="{PL}" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="M5 34 Q3 18 5 2" stroke="#B5823E" stroke-width="2.8" fill="none" stroke-linecap="round"/>')
do('cay-cao', 50, 110, f'<rect x="20" y="40" width="10" height="68" rx="3" fill="#B5733E" {S(1.9)}/><path d="M25 2 q22 0 23 18 q8 10 -2 20 q-10 7 -21 2 q-11 5 -21 -2 q-10 -10 -2 -20 q1 -18 23 -18z" fill="#2FA877" {S(2)}/><path d="M12 16 q3 -8 11 -9" stroke="#7FE6B4" stroke-width="2.4" fill="none" stroke-linecap="round"/>')
do('cau-truot', 80, 56, f'<path d="M30 12 H46 V54 H30Z" fill="#5A4B6B" opacity=".5"/><rect x="26" y="10" width="4" height="44" fill="#C98A52" {S(1.4)}/><rect x="46" y="10" width="4" height="44" fill="#C98A52" {S(1.4)}/><path d="M22 10 H52 V15 H22Z" fill="#F46B6B" {S(1.7)}/><path d="M50 12 Q62 16 76 50 L70 54 Q58 24 50 18Z" fill="#FFD21F" {S(1.8)}/><path d="M26 10 L10 54 M22 24 h6 M18 36 h8 M14 48 h9" {S(1.6)} fill="none"/>')
# ================================================================== bù nhìn ghép từ bốn hình; bông hoa ghép từ hình
do('h-tam-giac', 40, 30, f'<path d="M20 2 L38 28 H2Z" fill="#F4C95D" {S(2)}/><path d="M8.5 20 H31.5" stroke="#C2315A" stroke-width="3"/>')
do('h-tron', 34, 34, f'<circle cx="17" cy="17" r="15" fill="#FFE8C9" {S(2)}/>' + eye(11.5, 14, 2.2) + eye(22.5, 14, 2.2) + f'<path d="M10 21 q7 6 14 0" stroke="{PL}" stroke-width="1.7" fill="none" stroke-linecap="round"/><circle cx="8" cy="20" r="2.4" fill="#FF9DB5" opacity=".7"/><circle cx="26" cy="20" r="2.4" fill="#FF9DB5" opacity=".7"/>')
do('h-vuong', 36, 36, f'<rect x="2" y="2" width="32" height="32" fill="#5BA7E0" {S(2)}/><rect x="19" y="18" width="10" height="10" fill="#FFD21F" {S(1.3)}/><circle cx="18" cy="9" r="1.7" fill="#fff" {S(.9)}/>')
do('h-chu-nhat', 70, 34, f'<rect x="2" y="2" width="66" height="30" fill="#E58A5B" {S(2)}/><path d="M12 2 v30 M58 2 v30" {S(1.1)}/>')   # 64 px high on an iPad mini: its place on the scarecrow is a full touch area
do('coc', 8, 60, f'<rect x="1.6" y="1" width="4.8" height="58" rx="1.6" fill="#C98A52" {S(1.6)}/>')
do('bu-nhin', 72, 146, f'<rect x="33.6" y="100" width="4.8" height="45" rx="1.6" fill="#C98A52" {S(1.6)}/><g transform="translate(1 64)">{BODY["h-chu-nhat"][2]}</g><g transform="translate(18 98)">{BODY["h-vuong"][2]}</g><g transform="translate(19 30)">{BODY["h-tron"][2]}</g><g transform="translate(16 0)">{BODY["h-tam-giac"][2]}</g>')
do('h-tron-nau', 30, 30, f'<circle cx="15" cy="15" r="13" fill="#8A5A3C" {S(2)}/>')
do('h-tg-vang', 22, 24, f'<path d="M11 2 L20 22 H2Z" fill="#FFD21F" {S(1.9)}/>')
do('h-cn-xanh', 10, 46, f'<rect x="2" y="2" width="6" height="42" fill="{GR}" {S(1.9)}/>')
do('tam-go', 60, 60, f'<rect x="2" y="2" width="56" height="56" rx="6" fill="#F6E7C8" {S(1.9)}/>')
# ================================================================== cờ, nhật ký, các trang nhật ký
def flag(c): return f'<path d="M0 3 H18" {S(1.4)}/><path d="M2 3 H16 L9 19Z" fill="{c}" {S(1.6)}/>'
do('co-vang', 18, 20, flag('#FFD21F')); do('co-xanh', 18, 20, flag('#4CB86B'))
do('sao-co', 160, 60, f'<rect x="6" y="6" width="4.4" height="54" rx="1.5" fill="#C98A52" {S(1.5)}/><rect x="149.6" y="6" width="4.4" height="54" rx="1.5" fill="#C98A52" {S(1.5)}/><rect x="2" y="8" width="156" height="3.4" rx="1.6" fill="#E2B978" {S(1.4)}/>')
do('nhat-ky', 40, 50, f'<rect x="4" y="3" width="33" height="45" rx="4" fill="#3FA35B" {S(2)}/><rect x="4" y="3" width="7" height="45" rx="3" fill="#2F7F47" {S(1.6)}/><rect x="15" y="10" width="18" height="15" rx="3" fill="#F6E7C8" {S(1.3)}/>' + stem('M24 22 V16', 1.3) + leaf(24, 17, -4, -3, GR, .4, .9) + leaf(24, 17, 4, -3, GR, .4, .9) + f'<path d="M15 32 h18 M15 38 h12" stroke="#BFE8CF" stroke-width="2" stroke-linecap="round"/>')
def page(name, inner, k=1, dy=0, extra='', no=None):
    """một trang nhật ký: tờ giấy có lỗ gáy, bên trong là hình thu nhỏ của thứ vừa xảy ra"""
    w, h, body = BODY[inner] if inner else (0, 0, ''); sc = min(36 / w, 40 / h) * k if inner else 1
    s = f'<rect x="2" y="2" width="56" height="70" rx="5" fill="#FFFBEF" {S(2)}/>' + ''.join(f'<circle cx="7.5" cy="{y}" r="1.7" fill="#fff" {S(1)}/>' for y in (14, 37, 60))
    s += f'<rect x="13" y="10" width="40" height="46" rx="4" fill="#E4F4FB"/><path d="M13 48 h40 v4 q0 4 -4 4 h-32 q-4 0 -4 -4z" fill="#BFE8CF"/>'
    if inner: s += f'<g transform="translate({33-w*sc/2:.1f} {54-h*sc+dy:.1f}) scale({sc:.3f})">{body}</g>'
    s += extra + f'<path d="M15 63 h26" stroke="#D9C9A8" stroke-width="1.6" stroke-linecap="round"/>'
    if no is not None: s += f'<text x="50" y="67" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="7" fill="#B9A98C">{no}</text>'
    do(name, 60, 74, s)
do('tui-hat', 34, 34, open(os.path.join(ROOT, 'art', 'u4', 'do', 'hat.svg'), encoding='utf-8').read().split('>', 1)[1].rsplit('</svg>', 1)[0])
page('tr-hat', 'hat-to', .62, extra=seed_small(24, 50) + seed_small(42, 51, 20)); page('tr-chau', 'chau-dat', .9); page('tr-gieo', 'chau-hat', .9, extra=drop(46, 18) + drop(50, 26, .8))
page('tr-mam', 'chau-mam'); page('tr-re', 'ly-re'); page('tr-cay', 'chau-cay'); page('tr-ru', 'chau-cay-ru'); page('tr-que', 'to-que'); page('tr-nu', 'to-nu-to'); page('tr-hoa', 'huong-duong')
page('tr-bu-nhin', 'bu-nhin'); page('tr-dieu', 'dieu', .8)
for i, inn in enumerate(['tui-hat', 'hoa-vang', 'chau-hat', 'chau-mam', 'chau-cay', 'to-que', 'cay-con', 'bu-nhin', 'huong-duong']):
    page(f'nk-{i}', inn, 1, 0, (drop(46, 18) + drop(50, 26, .8)) if i == 2 else '', i + 1)
do('nk-9', 60, 74, f'<rect x="2" y="2" width="56" height="70" rx="5" fill="#3FA35B" {S(2)}/><rect x="2" y="2" width="9" height="70" rx="4" fill="#2F7F47" {S(1.6)}/><rect x="16" y="12" width="36" height="30" rx="4" fill="#FFFBEF" {S(1.4)}/><g transform="translate(17.5 10.5) scale(.55)">{BODY["dau-hoa"][2]}</g><rect x="16" y="50" width="36" height="12" rx="3" fill="#FFFBEF" {S(1.4)}/><path d="M20 58 h28" stroke="#C2315A" stroke-width="1.8" stroke-linecap="round"/>')
do('bia', 60, 74, ART['do/nk-9'].split('>', 1)[1].rsplit('</svg>', 1)[0])
def write():
    for sub in ('nen', 'do'): os.makedirs(os.path.join(OUT, sub), exist_ok=True)
    for k, v in ART.items(): open(os.path.join(OUT, k + '.svg'), 'w', encoding='utf-8').write(v)
    n = 0
    for src, names in CHEP.items():
        u, sub = src.split('/')
        for nm in names:
            a = os.path.join(ROOT, 'art', u, sub, nm + '.svg'); b = os.path.join(OUT, sub, nm + '.svg')
            if not os.path.exists(a): sys.exit('thiếu hình để chép: ' + a)
            if (sub + '/' + nm) in ART: continue
            shutil.copyfile(a, b); n += 1
    print(f'art/u5: vẽ {len(ART)} hình, chép {n} hình')
if __name__ == '__main__': write()
