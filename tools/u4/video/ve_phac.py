#!/usr/bin/env python3
"""Hình phác cho hai video truyện tranh động của Hướng B (Đêm hội đèn lồng) và Hướng C (Tí hon trong vườn): art/u4/phac/*.svg.
Chỉ dùng trong video B và C (tools/u4/video/phim_bc.py), không nằm trong bản thử. Chạy: python3 tools/u4/video/ve_phac.py"""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import ve
from ve import S, FAR, PL, sky, cloud, sun, tree, bush, rock, flower, lawn, ground, limb, WOOD, WOOD2, WOOD3
OUT = os.path.join(ve.ROOT, 'art', 'u4', 'phac'); A = {}
def put(name, vb, body, bg=False): A[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"' + (' preserveAspectRatio="xMidYMax meet"' if bg else '') + f' overflow="visible">{body}</svg>'
def nen(name, body): put(name, '0 0 200 140', body, True)
def do(name, w, h, body): put(name, f'0 0 {w} {h}', body)
# ================================================================== HƯỚNG B · hội chợ buổi tối
def wheel(cx, cy, r, far=False):
    st = FAR if far else S(2)
    b = f'<path d="M{cx-r*.55} {cy+r*1.35} L{cx} {cy} L{cx+r*.55} {cy+r*1.35}" fill="none" {st}/><circle cx="{cx}" cy="{cy}" r="{r}" fill="none" {st}/><circle cx="{cx}" cy="{cy}" r="{r*.12:.1f}" fill="#FFD21F" {st}/>'
    for k in range(8):
        a = k * math.pi / 4; x, y = cx + math.cos(a) * r, cy + math.sin(a) * r
        b += f'<path d="M{cx} {cy} L{x:.1f} {y:.1f}" {st}/><rect x="{x-r*.13:.1f}" y="{y:.1f}" width="{r*.26:.1f}" height="{r*.2:.1f}" rx="{r*.05:.1f}" fill="{["#FF7FA5","#FFD21F","#7FC8F8","#7FE6B4"][k%4]}" {st}/>'
    return b
def hoi(lit=0):
    b = sky('#3B3F7A') + f'<rect x="-400" y="30" width="1000" height="70" fill="#5B4E8C" opacity=".6"/>'
    b += ''.join(f'<circle cx="{x}" cy="{y}" r=".9" fill="#FFF3B0"/>' for x, y in [(-120, 14), (-60, 30), (16, 10), (60, 24), (104, 8), (150, 26), (190, 12), (250, 22), (300, 10)]) + f'<circle cx="24" cy="20" r="8" fill="#FFF3B0" {S()}/>'
    b += '<g class="bg-far" opacity=".85">' + wheel(160, 52, 30, True) + '</g>'
    b += ground(92, '#5E8F7A', '#55836F')
    b += f'<path d="M-400 30 Q-300 46 -200 32 Q-100 48 0 32 Q100 48 200 32 Q300 48 400 30 Q500 46 600 32" fill="none" stroke="{PL}" stroke-width="1"/>'
    for i in range(10):   # the ten lanterns of the fair: one lights up for each booth that is ready
        x = 10 + i * 20; y = 36 + (4 if i % 2 else 9); on = i < lit
        b += f'<path d="M{x} {y-6} V{y-3}" stroke="{PL}" stroke-width="1"/><ellipse cx="{x}" cy="{y}" rx="4.4" ry="5.4" fill="{"#FFB33B" if on else "#8D86A6"}" {S(1.2)}/>' + (f'<ellipse cx="{x}" cy="{y}" rx="8" ry="9" fill="#FFE27A" opacity=".28"/>' if on else '')
    return b
for n in range(11): nen(f'hoi-{n}', hoi(n))
def booth(c1, c2):
    b = f'<rect x="6" y="34" width="6" height="62" fill="{WOOD2}" {S(1.8)}/><rect x="108" y="34" width="6" height="62" fill="{WOOD2}" {S(1.8)}/>'
    b += f'<path d="M0 34 L10 8 H110 L120 34Z" fill="{c1}" {S(2)}/>' + ''.join(f'<path d="M{10+i*20} 8 L{i*20+ (0 if i==0 else 0)} 34 H{i*20+20} L{30+i*20-10} 8Z" fill="{c2}" opacity=".9"/>' for i in (1, 3, 5) if False)
    b += ''.join(f'<path d="M{16+i*20:.0f} 9 L{12+i*24:.0f} 33" stroke="{c2}" stroke-width="7"/>' for i in range(5))
    b += f'<path d="M0 34 q10 9 20 0 q10 9 20 0 q10 9 20 0 q10 9 20 0 q10 9 20 0 q10 9 20 0" fill="{c1}" {S(1.8)}/>'
    b += f'<rect x="2" y="66" width="116" height="30" rx="3" fill="{WOOD3}" {S(2)}/><path d="M2 76 H118" stroke="{WOOD}" stroke-width="1.6"/>'
    return b
do('gian-hong', 120, 98, booth('#FF7FA5', '#fff')); do('gian-vang', 120, 98, booth('#FFD21F', '#fff')); do('gian-xanh', 120, 98, booth('#7FC8F8', '#fff')); do('gian-la', 120, 98, booth('#7FE6B4', '#fff'))
put('vong-quay', '-40 -40 80 96', wheel(0, 0, 34))
do('roi-go', 50, 80, limb('M25 34 V56', 10, '#E2B27C') + limb('M25 38 L10 50', 6, '#E2B27C') + limb('M25 38 L40 50', 6, '#E2B27C') + limb('M21 56 L18 74', 7, '#C98F56') + limb('M29 56 L32 74', 7, '#C98F56') + f'<circle cx="25" cy="20" r="14" fill="#F2D9B0" {S(2)}/><circle cx="20" cy="18" r="1.8" fill="{PL}"/><circle cx="30" cy="18" r="1.8" fill="{PL}"/><path d="M19 25 q6 5 12 0" fill="none" {S(1.6)}/><circle cx="25" cy="22" r="2" fill="#E8607E"/><path d="M25 6 V-2 M10 50 V40 M40 50 V40" stroke="{PL}" stroke-width="1"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="2" fill="#B5733E" {S(1)}/>' for x, y in [(25, 34), (25, 56), (10, 50), (40, 50), (19, 66), (31, 66)]))
do('vong', 30, 12, f'<ellipse cx="15" cy="6" rx="13" ry="4.4" fill="none" stroke="{PL}" stroke-width="5"/><ellipse cx="15" cy="6" rx="13" ry="4.4" fill="none" stroke="#FF8A3D" stroke-width="2.6"/>')
do('coc', 20, 44, f'<rect x="7" y="4" width="6" height="34" rx="3" fill="{WOOD3}" {S(1.8)}/><ellipse cx="10" cy="39" rx="9" ry="3.6" fill="{WOOD2}" {S(1.8)}/>')
do('bi-ngo', 50, 40, f'<path d="M25 8 q2 -6 6 -6" fill="none" stroke="#2A8060" stroke-width="3" stroke-linecap="round"/><ellipse cx="25" cy="24" rx="22" ry="15" fill="#FF8A3D" {S(2)}/><path d="M25 9 V39 M15 11 Q8 24 15 37 M35 11 Q42 24 35 37" fill="none" stroke="#D9691F" stroke-width="1.6"/>')
do('khung-anh', 70, 50, f'<rect x="3" y="3" width="64" height="44" fill="#FFD21F" {S(2.2)}/><rect x="11" y="11" width="48" height="28" fill="#EAF6FF" {S(1.8)}/>')
do('ve', 30, 18, f'<path d="M2 2 H28 V7 q-3 2 0 4 V16 H2 V11 q3 -2 0 -4Z" fill="#FFE27A" {S(1.5)}/><path d="M9 6 H21 M9 11 H17" stroke="{PL}" stroke-width="1.2"/>')
do('ban-tay-roi', 50, 60, f'<path d="M12 60 V30 Q12 24 17 24 V12 Q17 7 21 7 Q25 7 25 12 V10 Q25 5 29 5 Q33 5 33 10 V14 Q33 9 37 9 Q41 9 41 14 V34 Q41 52 36 60Z" fill="#F0B48A" {S(2)}/><circle cx="21" cy="9" r="5.4" fill="#FF7FA5" {S(1.4)}/><circle cx="29" cy="7" r="5.4" fill="#7FC8F8" {S(1.4)}/><circle cx="37" cy="11" r="5.4" fill="#FFD21F" {S(1.4)}/>' + ''.join(f'<circle cx="{x-1.6}" cy="{y-.6}" r=".8" fill="{PL}"/><circle cx="{x+1.6}" cy="{y-.6}" r=".8" fill="{PL}"/><path d="M{x-1.6} {y+1.6} q1.6 1.4 3.2 0" fill="none" stroke="{PL}" stroke-width=".7"/>' for x, y in [(21, 9), (29, 7), (37, 11)]))
do('can-gat', 110, 46, f'<rect x="2" y="16" width="106" height="28" rx="5" fill="#6A6382" {S(2)}/>' + ''.join(f'<path d="M{14+i*20} 24 V4" stroke="{PL}" stroke-width="5" stroke-linecap="round"/><path d="M{14+i*20} 24 V4" stroke="#DDD" stroke-width="2.4" stroke-linecap="round"/><circle cx="{14+i*20}" cy="4" r="4.6" fill="{c}" {S(1.4)}/><circle cx="{14+i*20}" cy="34" r="5" fill="#fff" {S(1.2)}/>' for i, c in enumerate(['#FF7FA5', '#FFD21F', '#7FC8F8', '#7FE6B4', '#FF8A3D'])))
do('bang-hoi', 70, 60, f'<rect x="31" y="34" width="8" height="26" fill="{WOOD2}" {S(1.8)}/><rect x="3" y="3" width="64" height="36" rx="4" fill="#FFF6E0" {S(2.2)}/><g transform="translate(34 22) scale(.36)">{wheel(0, 0, 30)}</g>' + ''.join(f'<circle cx="{10+i*6}" cy="9" r="2" fill="#FFB33B" stroke="{PL}" stroke-width=".7"/>' for i in range(9)))
do('den-chieu', 40, 40, f'<rect x="6" y="14" width="22" height="16" rx="3" fill="#4B4560" {S(1.8)}/><path d="M28 16 L38 10 V34 L28 28Z" fill="#FFE27A" {S(1.6)}/><path d="M12 30 L8 40 M22 30 L26 40" stroke="{PL}" stroke-width="2.4" stroke-linecap="round"/>')
do('bong-tho', 50, 44, f'<path d="M14 40 Q6 30 14 22 Q8 6 16 4 Q22 6 20 20 Q24 6 30 6 Q36 10 28 24 Q40 28 36 40Z" fill="#3A1B49" opacity=".75"/>')
# ================================================================== HƯỚNG C · khu vườn khổng lồ
def blade(x, h, lean, c='#4DBF6F', w=10): return f'<path d="M{x-w/2} 142 Q{x-w/2+lean*.3} {142-h*.6} {x+lean} {142-h} Q{x+w/2+lean*.5} {142-h*.5} {x+w/2} 142Z" fill="{c}" {S(1.6)}/><path d="M{x} 138 Q{x+lean*.4} {142-h*.6} {x+lean*.9} {142-h*.92}" fill="none" stroke="#2A8060" stroke-width="1"/>'
def vuon(sand=False, dusk=False):
    b = sky('#BFE9FB' if not dusk else '#FFCB94') + f'<circle cx="168" cy="22" r="20" fill="#FFE27A" {S()}/>'
    b += '<g class="bg-far">' + ''.join(blade(x, h, l, '#A9E2B4', 26).replace(S(1.6), FAR) for x, h, l in [(-60, 120, 8), (-20, 140, -6), (30, 110, 10), (80, 150, -8), (130, 120, 6), (180, 140, -10), (230, 115, 8), (270, 135, -6)]) + '</g>'
    b += ground(108, '#E9CF8E' if sand else '#B98B5E', '#DDBF78' if sand else '#A67A4E')
    b += ''.join(blade(x, h, l, '#4DBF6F', 16) for x, h, l in [(-40, 70, 6), (-22, 96, -8), (2, 84, 5), (198, 92, -5), (224, 90, 8), (242, 64, -6), (-80, 84, 4), (270, 80, -4)])
    b += ''.join(f'<ellipse cx="{x}" cy="{y}" rx="7" ry="2" fill="{"#DDBF78" if sand else "#96693F"}"/>' for x, y in [(30, 120), (120, 130), (170, 116), (70, 136)])
    return b
nen('vuon', vuon()); nen('vuon-cat', vuon(True)); nen('vuon-chieu', vuon(dusk=True))
do('giay-to', 120, 60, f'<path d="M4 56 Q0 30 24 28 Q40 26 52 12 Q62 2 80 6 Q96 8 100 28 Q118 34 116 50 Q116 56 108 56Z" fill="#E8484F" {S(2.4)}/><path d="M4 56 H108 Q116 56 116 50 H4Z" fill="#fff" {S(2)}/><path d="M52 14 L70 30 M60 8 L78 24 M70 6 L86 20" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>')
def ladybird(dots):
    P = [(22, 22), (38, 22), (16, 34), (30, 32), (44, 34), (24, 44), (38, 44)]
    return f'<ellipse cx="30" cy="34" rx="24" ry="20" fill="#E8484F" {S(2.2)}/><path d="M30 14 V54" {S(1.8)}/><path d="M14 20 Q30 4 46 20 Q30 14 14 20Z" fill="{PL}"/><circle cx="23" cy="12" r="2" fill="#fff"/><circle cx="37" cy="12" r="2" fill="#fff"/><path d="M22 8 q-4 -6 -8 -5 M38 8 q4 -6 8 -5" fill="none" stroke="{PL}" stroke-width="1.6" stroke-linecap="round"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="3.6" fill="{PL}"/>' for x, y in P[:dots])
do('bo-rua', 60, 58, ladybird(0)); do('bo-rua-6', 60, 58, ladybird(6)); do('bo-rua-7', 60, 58, ladybird(7))
do('cham', 12, 12, f'<circle cx="6" cy="6" r="5" fill="{PL}"/>')
do('kien', 50, 34, f'<path d="M14 22 L8 32 M22 24 L20 33 M30 24 L34 33 M12 10 q-4 -8 -9 -7 M16 9 q0 -8 5 -8" fill="none" stroke="{PL}" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="38" cy="18" rx="10" ry="8" fill="#8A5A3A" {S(1.8)}/><ellipse cx="25" cy="19" rx="6" ry="5" fill="#8A5A3A" {S(1.8)}/><circle cx="14" cy="15" r="7" fill="#8A5A3A" {S(1.8)}/><circle cx="11.6" cy="13.6" r="1.4" fill="#fff"/><path d="M11 18 q3 2 6 0" fill="none" stroke="#fff" stroke-width="1"/>')
do('vun-banh', 50, 34, f'<path d="M4 30 Q0 14 14 10 Q22 0 36 6 Q50 10 46 30Z" fill="#F2C078" {S(2)}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="1.8" fill="#C98F56"/>' for x, y in [(14, 18), (26, 12), (34, 22), (20, 26), (40, 16)]))
do('giot-suong', 30, 36, f'<path d="M15 2 Q28 18 26 24 Q24 34 15 34 Q6 34 4 24 Q2 18 15 2Z" fill="#BFEAFB" {S(1.8)}/><path d="M9 22 q1 -7 5 -11" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>')
do('hop-diem', 90, 44, f'<path d="M4 14 L20 2 H86 L70 14Z" fill="#FFE27A" {S(2)}/><rect x="4" y="14" width="66" height="26" fill="#FFD21F" {S(2)}/><path d="M70 14 L86 2 V28 L70 40Z" fill="#D99A00" {S(2)}/><rect x="14" y="20" width="46" height="14" rx="2" fill="#E8484F" {S(1.4)}/>')
do('to-nhen', 200, 20, f'<path d="M-20 4 Q100 26 220 4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M-20 4 Q100 26 220 4" fill="none" stroke="#A79BBB" stroke-width="1" stroke-linecap="round"/>')
do('dau-to', 80, 84, f'<path d="M40 14 Q76 10 74 46 Q70 78 40 82 Q10 78 6 46 Q4 10 40 14Z" fill="#E8484F" {S(2.4)}/><path d="M22 16 L30 4 L40 12 L50 4 L58 16 Q40 24 22 16Z" fill="#35B27F" {S(2)}/>' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="1.6" ry="2.4" fill="#FFE27A"/>' for x, y in [(24, 34), (40, 30), (56, 34), (18, 50), (32, 48), (48, 48), (62, 50), (26, 64), (40, 62), (54, 64), (40, 74)]))
do('mieng-dau', 24, 22, f'<path d="M4 6 Q12 0 20 6 Q22 16 12 20 Q2 16 4 6Z" fill="#E8484F" {S(1.5)}/><ellipse cx="9" cy="10" rx="1" ry="1.6" fill="#FFE27A"/><ellipse cx="15" cy="10" rx="1" ry="1.6" fill="#FFE27A"/><ellipse cx="12" cy="15" rx="1" ry="1.6" fill="#FFE27A"/>')
do('de', 60, 40, f'<path d="M18 28 L8 38 M28 30 L26 39 M40 26 L52 12 L56 36" fill="none" stroke="{PL}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="30" cy="24" rx="18" ry="8" fill="#7BAF5A" {S(1.8)}/><circle cx="12" cy="20" r="7" fill="#7BAF5A" {S(1.8)}/><circle cx="9.6" cy="18.6" r="1.5" fill="{PL}"/><path d="M10 14 q-4 -10 -9 -10 M14 13 q0 -9 6 -11" fill="none" stroke="{PL}" stroke-width="1.4" stroke-linecap="round"/><path d="M22 18 Q34 10 46 20" fill="#A9D68A" {S(1.4)}/>')
do('huong-duong', 80, 120, f'<path d="M40 120 V56" stroke="{PL}" stroke-width="7" stroke-linecap="round"/><path d="M40 120 V56" stroke="#35B27F" stroke-width="4" stroke-linecap="round"/><path d="M40 96 q-18 -2 -22 -14 q16 -2 22 14z M40 86 q18 -2 22 -14 q-16 -2 -22 14z" fill="#35B27F" {S(1.6)}/>' + ''.join(f'<ellipse cx="{40+math.cos(a)*24:.1f}" cy="{34+math.sin(a)*24:.1f}" rx="10" ry="6" transform="rotate({math.degrees(a):.0f} {40+math.cos(a)*24:.1f} {34+math.sin(a)*24:.1f})" fill="#FFD21F" {S(1.6)}/>' for a in [k*math.pi/6 for k in range(12)]) + f'<circle cx="40" cy="34" r="17" fill="#8A5A3A" {S(2)}/>')
do('cay-suong', 90, 110, f'<path d="M45 110 Q43 70 45 40" stroke="{PL}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M45 110 Q43 70 45 40" stroke="#58C06B" stroke-width="4" stroke-linecap="round" fill="none"/>' + ''.join(f'<path transform="translate(45 {y}) rotate({r})" d="M0 0 Q18 -16 38 -6 Q22 10 0 0Z" fill="#7FE6B4" {S(1.6)}/>' for y, r in [(88, 10), (88, 170), (66, -10), (66, 190), (44, -80)]) + ''.join(f'<g transform="translate({x} {y}) scale(.34)"><path d="M15 2 Q28 18 26 24 Q24 34 15 34 Q6 34 4 24 Q2 18 15 2Z" fill="#BFEAFB" stroke="{PL}" stroke-width="4"/></g>' for x, y in [(72, 78), (8, 76), (74, 54), (6, 52), (42, 2)]))
do('dom-dom', 40, 34, f'<ellipse cx="14" cy="10" rx="9" ry="5" fill="#EAF6FF" {S(1.2)}/><ellipse cx="24" cy="9" rx="9" ry="5" fill="#EAF6FF" {S(1.2)}/><ellipse cx="18" cy="18" rx="10" ry="6" fill="#4B4560" {S(1.6)}/><circle cx="29" cy="24" r="8" fill="#FFE27A" opacity=".5"/><circle cx="28" cy="22" r="5" fill="#FFE27A" {S(1.4)}/><circle cx="10" cy="16" r="1.4" fill="#fff"/>')
do('hat-dau', 30, 30, ''.join(f'<path d="M15 15 L{15+math.cos(a)*14:.1f} {15+math.sin(a)*14:.1f}" stroke="#FFE27A" stroke-width="2" stroke-linecap="round"/>' for a in [k*math.pi/4 for k in range(8)]) + f'<ellipse cx="15" cy="15" rx="8" ry="6" fill="#7FE6B4" {S(1.6)}/><path d="M11 13 q3 -3 7 -2" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
do('la-coc', 60, 30, f'<path d="M4 8 Q30 34 56 8 Q30 16 4 8Z" fill="#58C06B" {S(2)}/><path d="M4 8 Q30 -4 56 8 Q30 16 4 8Z" fill="#BFEAFB" {S(1.6)}/>')
do('chau-hoa', 40, 50, f'<path d="M8 28 H32 L28 48 H12Z" fill="#D9691F" {S(2)}/><rect x="5" y="24" width="30" height="6" rx="2" fill="#FF8A3D" {S(1.8)}/><path d="M20 24 V12" stroke="#2A8060" stroke-width="2.4"/><circle cx="20" cy="9" r="6" fill="#FF7FA5" {S(1.6)}/><circle cx="20" cy="9" r="2.2" fill="#FFD21F"/>')
do('hang-rao-nho', 80, 40, ''.join(f'<path d="M{6+i*14} 40 V10 L{11+i*14} 4 L{16+i*14} 10 V40Z" fill="#fff" {S(1.6)}/>' for i in range(5)) + f'<path d="M2 20 H78 M2 32 H78" {S(1.6)}/>')
n = 0; os.makedirs(OUT, exist_ok=True)
for k, v in A.items():
    p = os.path.join(OUT, k + '.svg'); old = open(p, encoding='utf-8').read() if os.path.exists(p) else None
    if old != v: open(p, 'w', encoding='utf-8').write(v); n += 1
print(f'art/u4/phac: {len(A)} hình, {n} hình mới hoặc đổi')
