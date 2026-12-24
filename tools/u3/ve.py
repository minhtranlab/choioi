#!/usr/bin/env python3
"""Vẽ hình Unit 3 (Hướng A · Thực đơn của Pip) ra art/u3/: nen/ (nền 200×140) và do/ (đồ ăn, đồ vật, người bán hàng, các bộ mặt của Pip).
Cùng nét với Unit 1 và Unit 2: viền #3A1B49, màu phẳng, lớp xa nhạt nét mảnh. Phần dùng chung (trời, mây, cây, Pip) chép từ tools/u2/ve.py
ngày 24/12; bản gốc của Unit 2 không bị đụng tới. Hình từng nhóm nằm ở ve_nen.py (nền), ve_do.py (đồ ăn, đồ vật), ve_nguoi.py (người).
Chạy lại: python3 tools/u3/ve.py  (rồi python3 tools/u3/build.py)."""
import os, math, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'art', 'u3')
PL = '#3A1B49'
def S(w=1.6): return f'stroke="{PL}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"'
FAR = 'stroke="#A79BBB" stroke-width="1" stroke-linejoin="round"'
ART = {}
def put(name, vb, body, bg=False):
    extra = ' preserveAspectRatio="xMidYMax meet" overflow="visible"' if bg else ' overflow="visible"'
    ART[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{extra}>{body}</svg>'
def nen(name, body): put('nen/' + name, '0 0 200 140', body, True)
def do(name, w, h, body): put('do/' + name, f'0 0 {w} {h}', body)
# ------------------------------------------------------------------ shared pieces
def sky(c='#7FD0F5', c2=None):
    s = f'<rect x="-400" y="-300" width="1000" height="700" fill="{c}"/>'
    if c2: s += f'<rect x="-400" y="40" width="1000" height="80" fill="{c2}"/>'
    return s
def cloud(x, y, s=1, c='#fff'): return f'<path transform="translate({x} {y}) scale({s})" d="M10 22 h40 a9 9 0 0 0 -3 -17 a12 12 0 0 0 -22 -1 a8 8 0 0 0 -15 18z" fill="{c}" stroke="{PL}" stroke-width="{1.6/s:.2f}" stroke-linejoin="round"/>'
def sun(x, y, r=9, c='#FFD21F'):
    rays = ''.join(f'M{x+math.cos(k*math.pi/4)*(r+4):.1f} {y+math.sin(k*math.pi/4)*(r+4):.1f} L{x+math.cos(k*math.pi/4)*(r+8):.1f} {y+math.sin(k*math.pi/4)*(r+8):.1f} ' for k in range(8))
    return f'<path d="{rays}" stroke="#FFE45C" stroke-width="2.4" stroke-linecap="round"/><circle cx="{x}" cy="{y}" r="{r}" fill="{c}" {S()}/>'
def tree(x, y, s=1, c='#2FA877', hi='#7FE6B4'):
    return f'<g transform="translate({x} {y}) scale({s})"><rect x="-3.2" y="-16" width="6.4" height="18" rx="2" fill="#B5733E" {S()}/><path d="M0 -44 q15 -1 17 13 q7 7 0 15 q-7 5 -15 2 q-8 4 -15 -3 q-6 -8 1 -15 q1 -12 12 -12z" fill="{c}" {S()}/><path d="M-9 -30 q2 -6 8 -7" stroke="{hi}" stroke-width="2" fill="none" stroke-linecap="round"/></g>'
def pine(x, y, s=1, c='#2E9C74', far=False):
    st = FAR if far else S()
    return f'<g transform="translate({x} {y}) scale({s})"><rect x="-2.4" y="-8" width="4.8" height="10" rx="1.5" fill="{"#C7A98C" if far else "#9B6A45"}" {st}/><path d="M0 -46 L11 -30 H6 L14 -17 H7 L16 -4 H-16 L-7 -17 H-14 L-6 -30 H-11Z" fill="{c}" {st}/></g>'
def bush(x, y, s=1, c='#35B27F'):
    return f'<g transform="translate({x} {y}) scale({s})"><path d="M-20 0 q-6 -12 6 -15 q3 -10 14 -7 q9 -6 15 3 q10 2 6 19z" fill="{c}" {S()}/><path d="M-8 -12 q3 -5 9 -5" stroke="#8FE9BD" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>'
def rock(x, y, s=1, c='#B9B4C6'):
    return f'<g transform="translate({x} {y}) scale({s})"><path d="M-16 0 q-4 -12 6 -17 q10 -6 18 1 q9 5 7 16z" fill="{c}" {S()}/><path d="M-6 -12 q5 -4 10 -2" stroke="#E4E0EC" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>'
def flower(x, y, c='#FF8FB1', s=1):
    return f'<g transform="translate({x} {y}) scale({s})"><path d="M0 0 V-7" stroke="#2A8060" stroke-width="1.2"/>' + ''.join(f'<circle cx="{math.cos(a)*2.6:.1f}" cy="{-9+math.sin(a)*2.6:.1f}" r="2.1" fill="{c}" stroke="{PL}" stroke-width=".7"/>' for a in [k*math.pi*2/5 for k in range(5)]) + f'<circle cx="0" cy="-9" r="1.5" fill="#FFD21F" stroke="{PL}" stroke-width=".6"/></g>'
def far_hills(c1='#BFE8CF', c2='#A5DDBB', y=0):
    return f'<g class="bg-far"><path d="M-400 {84+y} Q-300 {52+y} -200 {76+y} Q-120 {50+y} -40 {70+y} Q40 {40+y} 110 {68+y} Q170 {48+y} 250 {72+y} Q340 {50+y} 600 {80+y} V300 H-400Z" fill="{c1}" {FAR}/><path d="M-400 {90+y} Q-260 {70+y} -150 {86+y} Q-60 {68+y} 30 {84+y} Q120 {66+y} 220 {84+y} Q320 {70+y} 600 {88+y} V300 H-400Z" fill="{c2}" {FAR}/></g>'
def far_city():
    b = '<g class="bg-far">'
    for x, w, h, c in [(-150, 26, 44, '#F1ECE2'), (-118, 20, 30, '#E9EDF4'), (226, 24, 40, '#F1ECE2'), (256, 22, 28, '#E9EDF4'), (-60, 18, 22, '#F4EEDF'), (286, 30, 34, '#EEF1F6')]:
        b += f'<rect x="{x}" y="{88-h}" width="{w}" height="{h}" fill="{c}" {FAR}/>' + ''.join(f'<rect x="{x+3+i*6}" y="{88-h+4+j*7}" width="3.2" height="3.4" fill="#C9D9EC"/>' for i in range(int((w-4)//6)) for j in range(int((h-6)//7)))
    return b + '</g>'
def lawn(y=88, a='#8FE0A6', b='#7BD897', line=True):
    s = f'<rect x="-400" y="{y}" width="1000" height="{320-y}" fill="{a}"/>'
    for k in range(9):  # mown stripes, wider when near
        y0 = y + (k * k) * 1.1 + k * 3; h = 3 + k * 1.3
        if k % 2: s += f'<rect x="-400" y="{y0:.1f}" width="1000" height="{h:.1f}" fill="{b}"/>'
    if line: s += f'<path d="M-400 {y} H600" {S()}/>'
    return s
def ground(y, c, c2=None, line=True):
    s = f'<rect x="-400" y="{y}" width="1000" height="{320-y}" fill="{c}"/>'
    if c2: s += f'<path d="M-400 {y+26} Q-100 {y+18} 100 {y+26} T600 {y+24} V320 H-400Z" fill="{c2}"/>'
    if line: s += f'<path d="M-400 {y} H600" {S()}/>'
    return s
def fence(y=88, x0=-400, x1=600, c='#fff', gap=None):
    s = ''
    x = x0
    while x < x1:
        if not (gap and gap[0] <= x <= gap[1]): s += f'<rect x="{x}" y="{y-14}" width="5" height="16" rx="2" fill="{c}" {S(1.3)}/>'
        x += 11
    segs = [(x0, gap[0] - 2), (gap[1] + 7, x1)] if gap else [(x0, x1)]
    for a, b in segs: s += f'<path d="M{a} {y-8} H{b}" {S(1.3)}/>'
    return s
def limb(d, w, fill): return f'<path d="{d}" fill="none" stroke="{PL}" stroke-width="{w+3.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="{fill}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
SAND, SAND2 = '#F3DFA8', '#E9CF8E'
WOOD, WOOD2, WOOD3 = '#C98F56', '#B5733E', '#E2B27C'

# ================================================================== PIP, the baby dinosaur (the unit's own character; not a known one)
PB, PB2, PBL, PT, PT2 = '#FFA35C', '#F28A42', '#FFEBCB', '#2BB6A3', '#8DE3D3'   # body, shaded side, belly, teal plates, pale teal spots
def _plate(x, y, s=1, r=0):   # a soft round back plate
    return f'<path transform="translate({x} {y}) rotate({r}) scale({s})" d="M-5 2 Q-5 -8 1 -10 Q7 -7 6 2Z" fill="{PT}" {S(1.9)}/><path transform="translate({x} {y}) rotate({r}) scale({s})" d="M-1.6 -1 Q-1.6 -5 .6 -6.4" stroke="{PT2}" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
def _hand(x, y, c):           # three little fingers
    return ''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="2" fill="{c}" stroke="{PL}" stroke-width="1.2"/>' for dx, dy in [(-2.9, .2), (0, 1.5), (2.9, .2)])
def pip_parts(eyes='open', mouth='smile', arms='down', shell=True, blush=True):
    """Pip, bản vẽ lại 24/12: đầu to, mắt to có ánh sáng, má hồng, bụng kem có vân, gai lưng tròn, đuôi mập cong lên, ba ngón ở mỗi bàn chân và bàn tay."""
    P = {}
    P['tail'] = f'<path d="M44 70 Q26 80 13 66 Q8 59 4.6 64 Q3 88 27 99 Q37 103 47 101Z" fill="{PB}" {S(2.2)}/><path d="M9 70 Q13 86 28 94" stroke="{PB2}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>' + _plate(24, 73, .82, -38) + _plate(13.5, 64.5, .62, -62)
    P['legs'] = limb('M49 95 V106', 12.5, PB2) + limb('M68 95 V106', 12.5, PB)
    P['feet'] = ''.join(f'<path d="M{x} 114 Q{x-2} 103.6 {x+11} 103.6 Q{x+24.5} 103.6 {x+22.5} 114Z" fill="{c}" {S(2.2)}/>' + ''.join(f'<ellipse cx="{x+12.6+i*4.3}" cy="{112.2-(1-abs(i-1))*.7:.1f}" rx="2.3" ry="1.9" fill="#fff" stroke="{PL}" stroke-width="1"/>' for i in range(3)) for x, c in [(37.5, PB2), (56.5, PB)])
    P['body'] = (f'<path d="M36 81 Q34 58 56 57 Q79 57 81 82 Q82 104 59 105 Q37 105 36 81Z" fill="{PB}" {S(2.2)}/>'
                 f'<path d="M52 75 Q66 68 75 81 Q78 98 63 101 Q50 100 49.6 87 Q49.6 80 52 75Z" fill="{PBL}"/><path d="M55 83 q8.5 -3.4 16 0 M54.6 90.5 q9 -3.4 17 0" stroke="#F2CFA0" stroke-width="1.7" fill="none" stroke-linecap="round"/>'
                 + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{PT2}"/>' for x, y, r in [(43, 70, 2.5), (40.6, 80, 1.9), (44.6, 90, 2.2)]) + _plate(36.5, 66, 1, -24))
    up = limb('M45 70 Q35 61 34.6 51', 6.2, PB2) + ''.join(f'<circle cx="{34.6+dx}" cy="{48.6+dy}" r="2" fill="{PB2}" stroke="{PL}" stroke-width="1.2"/>' for dx, dy in [(-2.9, 1), (0, -.6), (2.9, 1)])
    if arms == 'up': P['arms'] = limb('M73 75 Q84 76 90.6 71', 6.2, PB) + ''.join(f'<circle cx="{92.6+dx}" cy="{69.6+dy}" r="2" fill="{PB}" stroke="{PL}" stroke-width="1.2"/>' for dx, dy in [(-1, -2.6), (1.5, -.4), (.4, 2.4)]) + up
    elif arms == 'wave': P['arms'] = limb('M73 74 Q82 78 84.4 86', 6.2, PB) + _hand(84.6, 88, PB) + up
    else: P['arms'] = limb('M73 74 Q82 78 84.4 86', 6.2, PB) + _hand(84.6, 88, PB)
    P['head'] = (f'<path d="M43 42 Q43 15 70 15 Q96 15 98.6 40 Q99 53 92 59 Q82 67 67 67 Q43 67 43 42Z" fill="{PB}" {S(2.2)}/>'
                 + (f'<ellipse cx="56.4" cy="55.6" rx="5.6" ry="3.6" fill="#FF7E8E" opacity=".6"/>' if blush else ''))
    P['nose'] = f'<path d="M96.4 41.6 Q109 40.6 108.8 51.4 Q108.4 62.6 91.6 60.2" fill="{PB}" {S(2.2)}/><ellipse cx="102.6" cy="46.8" rx="1.5" ry="2.1" fill="{PL}"/><ellipse cx="97.6" cy="45.8" rx="1.3" ry="1.8" fill="{PL}"/>'
    if mouth == 'open': P['mouth'] = f'<path d="M88 56 Q96 68.6 105 54.6 Q96 58.2 88 56Z" fill="#B92B55" {S(1.8)}/><ellipse cx="96.6" cy="61" rx="3.3" ry="2" fill="#FF8FA8"/>'
    elif mouth == 'o': P['mouth'] = f'<ellipse cx="98" cy="57" rx="3" ry="3.6" fill="#B92B55" {S(1.6)}/>'
    elif mouth == 'sad': P['mouth'] = f'<path d="M91 58.6 q7 -4.4 13.6 0" fill="none" {S(2)}/>'
    else: P['mouth'] = f'<path d="M89 55.6 q8 6.4 16 -1" fill="none" {S(2)}/>'
    if eyes == 'closed': e = f'<path d="M56 43 q6 4.6 12.4 0 M73.6 42 q6.4 4.6 13 0" fill="none" {S(2.2)}/>'
    else:
        k = .44 if eyes == 'wide' else .68
        e = ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" {S(1.9)}/><circle cx="{x+1.3}" cy="{y+.9}" r="{r*k:.1f}" fill="{PL}"/>' + (f'<circle cx="{x+3.2}" cy="{y-1.4}" r="{r*.27:.1f}" fill="#fff"/><circle cx="{x-.6}" cy="{y+3.2}" r="{r*.13:.1f}" fill="#fff"/>' if eyes != 'wide' else f'<circle cx="{x+2}" cy="{y}" r="1.1" fill="#fff"/>') for x, y, r in [(62, 42.6, 7.4), (80.4, 41.6, 8.2)])
    P['eyes'] = e
    P['shell'] = (f'<path d="M48.4 31.6 Q51 11.4 71 9.6 Q92 10.6 95.8 29.6 L89.6 25 L84.4 30.6 L78 24.4 L72 30.8 L66 25 L60 31.4 L54.6 26.6Z" fill="#FFF6E0" {S(2.2)}/><path d="M56.4 22 q4 -7.4 11.6 -8.4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="2" fill="{PT}"/>' for x, y in [(64, 19.4), (76, 16.4), (86, 21)])) if shell else ''
    return P
ORDER = ['tail', 'legs', 'feet', 'body', 'arms', 'head', 'nose', 'mouth', 'eyes', 'shell']
def pip(**kw):
    P = pip_parts(**kw); return ''.join(P[k] for k in ORDER)

# ================================================================== PIP in Unit 3: the same Pip as Unit 2, with the faces of a hungry little eater
def pip3(eyes='open', mouth='smile', arms='down', shell=True, blush=True, extra='', belly=0, tum=False):
    base_eyes = eyes if eyes in ('open', 'wide', 'closed') else 'open'
    base_mouth = mouth if mouth in ('smile', 'open', 'o', 'sad') else 'smile'
    P = pip_parts(eyes=base_eyes, mouth=base_mouth, arms=arms if arms in ('down', 'up', 'wave') else 'down', shell=shell, blush=blush)
    E = [(62, 42.6, 7.4), (80.4, 41.6, 8.2)]
    if eyes == 'happy':      # ^ ^
        P['eyes'] = f'<path d="M55.4 45 q6.4 -7.4 13 0 M73 44 q7 -8 14.4 0" fill="none" {S(2.4)}/>'
    elif eyes == 'squeeze':  # > <
        P['eyes'] = f'<path d="M56 38.4 l9.4 4.4 l-9.4 4.4 M88.6 37 l-10 4.8 l10 4.8" fill="none" {S(2.5)}/>'
    elif eyes == 'sad':      # heavy lids
        P['eyes'] = P['eyes'] + ''.join(f'<path d="M{x-r-1} {y-1.2} A{r+1} {r+1} 0 0 1 {x+r+1} {y-1.2} L{x+r+1} {y-.2} Q{x} {y-4.2+k} {x-r-1} {y+1.4}Z" fill="{PB}" stroke="none"/><path d="M{x-r} {y+1} Q{x} {y-4.6+k} {x+r} {y-.6}" fill="none" {S(2)}/>' for (x, y, r), k in zip(E, (0, .6))) + f'<path d="M54 31.6 q6 -1 11.6 -4.4 M73 27 q7.4 1 13.6 4" fill="none" {S(1.9)}/>'
    elif eyes == 'tears':
        P['eyes'] = f'<path d="M56 43 q6 4.6 12.4 0 M73.6 42 q6.4 4.6 13 0" fill="none" {S(2.2)}/>' + ''.join(f'<path d="M{x} {y} q-2.6 5.6 0 7.6 q2.6 -2 0 -7.6z" fill="#7FD0F5" stroke="{PL}" stroke-width="1"/>' for x, y in [(60, 48), (63.6, 58), (82, 47.4), (85, 57)])
    if mouth == 'chew':      # a full cheek, a wavy closed mouth
        P['mouth'] = f'<ellipse cx="86.6" cy="55.4" rx="7.4" ry="6" fill="{PB}" {S(1.9)}/><path d="M92.6 57.4 q3 -2.4 6 0 q3 2.4 6 0" fill="none" {S(2)}/>'
    elif mouth == 'yum':     # a smile, the tongue out at the corner
        P['mouth'] = f'<path d="M89 55.6 q8 6.4 16 -1" fill="none" {S(2)}/><path d="M97.4 58.6 q1.4 6.2 6 3.6 q2.4 -2.2 -.6 -5.6z" fill="#FF8FA8" {S(1.6)}/>'
    elif mouth == 'pucker':  # sour
        P['mouth'] = f'<path d="M95 54.6 l5.6 5 M100.6 54.6 l-5.6 5" fill="none" {S(2.2)}/><path d="M88 62 l-3.4 3 M108.6 38 l3.6 -2.6 M110.6 44.6 l4.2 -.4" fill="none" stroke="{PL}" stroke-width="1.5" stroke-linecap="round"/>'
    elif mouth == 'bleh':    # salty: the tongue hangs out
        P['mouth'] = f'<path d="M89 55 Q97 60.6 105 54.4" fill="none" {S(2)}/><path d="M93.6 57.2 Q92.6 69 98 69.4 Q103.4 69 102 57Z" fill="#FF8FA8" {S(1.7)}/><path d="M97.8 59.6 V65" stroke="#E0607E" stroke-width="1.1" stroke-linecap="round"/>'
    elif mouth == 'milk':    # a white moustache
        P['mouth'] = f'<path d="M89 56.6 q8 6.4 16 -1" fill="none" {S(2)}/><path d="M87.6 53.4 q4.6 -4 9.4 -.6 q5 -3.6 9.6 .4 q-.4 4.6 -5 4.2 q-4.4 2.4 -9 .2 q-4.8 .2 -5 -4.2z" fill="#fff" {S(1.5)}/>'
    if arms == 'tummy':
        P['arms'] = limb('M73 74 Q78 82 70 88', 6.2, PB) + _hand(68.6, 89, PB)
    if belly:               # a full tummy
        P['body'] = P['body'].replace('M36 81 Q34 58 56 57 Q79 57 81 82 Q82 104 59 105 Q37 105 36 81Z', f'M36 81 Q34 58 56 57 Q{79+belly} 57 {81+belly*1.6:.1f} 82 Q{82+belly*1.4:.1f} 104 59 105 Q37 105 36 81Z').replace('M52 75 Q66 68 75 81 Q78 98 63 101', f'M52 75 Q{66+belly} 68 {75+belly*1.4:.1f} 81 Q{78+belly*1.3:.1f} 98 63 101')
    if tum:                 # the tummy rumbles
        extra += f'<path d="M86 80 l4.6 -2.6 l-2.4 5.6 l5.6 -2.6 M87.6 92 l4.4 -1 l-1.6 4.6 l5 -1.6" fill="none" stroke="{PL}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'
    return ''.join(P[k] for k in ORDER) + extra
do('pip', 120, 118, pip3())
do('pip-vui', 120, 118, pip3(mouth='open', arms='up'))
do('pip-chao', 120, 118, pip3(mouth='open', arms='wave'))
do('pip-so', 120, 118, pip3(eyes='wide', mouth='sad', blush=False))
do('pip-o', 120, 118, pip3(eyes='wide', mouth='o'))
do('pip-ngu', 120, 118, pip3(eyes='closed') + f'<text x="100" y="24" font-family="Nunito,sans-serif" font-weight="900" font-size="12" fill="{PL}">z</text><text x="108" y="14" font-family="Nunito,sans-serif" font-weight="900" font-size="9" fill="{PL}">z</text>')
do('pip-doi', 120, 118, pip3(eyes='sad', mouth='sad', arms='tummy', blush=False, tum=True))      # hungry
do('pip-an', 120, 118, pip3(eyes='happy', mouth='chew'))                                       # chewing
do('pip-yum', 120, 118, pip3(eyes='happy', mouth='yum', arms='up'))                            # yummy!
do('pip-chua', 120, 118, pip3(eyes='squeeze', mouth='pucker', blush=False))                    # sour
do('pip-man', 120, 118, pip3(eyes='wide', mouth='bleh', blush=False))                          # salty
do('pip-khoc', 120, 118, pip3(eyes='tears', mouth='sad'))                                      # onion tears
do('pip-sua', 120, 118, pip3(eyes='happy', mouth='milk'))                                      # a milk moustache
do('pip-no', 120, 118, pip3(eyes='happy', mouth='smile', arms='tummy', belly=5))               # full
do('pip-ha', 120, 118, pip3(mouth='open'))                                                     # mouth open: "aah"
put('do/pip-nup', '44 8 60 40', ''.join(pip_parts()[k] for k in ['head', 'eyes', 'shell']))
put('do/pip-dau', '38 4 76 70', ''.join(pip_parts(mouth='open')[k] for k in ['head', 'nose', 'mouth', 'eyes', 'shell']))   # the head only (a card, a thumbnail)

def write():
    n = 0
    for k, v in ART.items():
        p = os.path.join(OUT, k + '.svg'); os.makedirs(os.path.dirname(p), exist_ok=True)
        old = open(p, encoding='utf-8').read() if os.path.exists(p) else None
        if old != v: open(p, 'w', encoding='utf-8').write(v); n += 1
    print(f'art/u3: {len(ART)} hình, {n} hình mới hoặc đổi')
if __name__ == '__main__':
    sys.modules['ve'] = sys.modules['__main__']   # the other files (ve_*.py) do "from ve import *"
    for m in sorted(f[:-3] for f in os.listdir(os.path.dirname(os.path.abspath(__file__))) if f.startswith('ve_') and f.endswith('.py')):
        __import__(m)
    write()
