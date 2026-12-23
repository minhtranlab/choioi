#!/usr/bin/env python3
"""Vẽ hình Unit 2 (Hướng A · Dấu chân trên đồi) ra art/u2/: nen/ (nền 200×140, cùng luật với art/places) và do/ (đồ vật, nhân vật Pip).
Cùng nét với Unit 1: viền #3A1B49, màu phẳng, lớp xa nhạt nét mảnh. Chạy lại: python3 tools/u2/ve.py  (rồi python3 tools/u2/build.py)."""
import os, math, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'art', 'u2')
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
PB, PB2, PBL, PT = '#FF9F5A', '#F08A40', '#FFE7C2', '#2BB6A3'   # body, darker body, belly, teal
def pip_parts(eyes='open', mouth='smile', arms='down', shell=True, blush=True):
    P = {}
    P['tail'] = f'<path d="M36 80 Q12 86 6 66 Q20 76 40 68Z" fill="{PB}" {S(2.2)}/>' + ''.join(f'<path d="M{x} {y} l-7 -7 l9 1z" fill="{PT}" {S(1.8)}/>' for x, y in [(30, 62), (22, 70)]) + f'<path d="M40 56 l-6 -9 l10 3z" fill="{PT}" {S(1.8)}/>'
    P['legs'] = limb('M48 94 V106', 11, PB2) + limb('M68 94 V106', 11, PB)
    P['feet'] = ''.join(f'<path d="M{x} 113 q-1 -9 10 -9 q11 0 10 9z" fill="{c}" {S(2.2)}/>' + ''.join(f'<ellipse cx="{x+12+i*3.6}" cy="{112.2-abs(i-1)*.2}" rx="1.9" ry="1.5" fill="#fff" stroke="{PL}" stroke-width=".9"/>' for i in range(3)) for x, c in [(38, PB2), (58, PB)])
    P['body'] = f'<ellipse cx="56" cy="78" rx="25" ry="23" fill="{PB}" {S(2.2)}/><ellipse cx="62" cy="84" rx="14" ry="14" fill="{PBL}"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{PT}"/>' for x, y, r in [(41, 72, 3), (38, 82, 2.2), (46, 63, 2.4)])
    if arms == 'up': P['arms'] = limb('M72 72 Q84 64 86 54', 5.5, PB) + ''.join(f'<circle cx="{86+dx}" cy="{52+dy}" r="1.7" fill="{PB}" stroke="{PL}" stroke-width="1.1"/>' for dx, dy in [(-2.6, -1), (0, -2.4), (2.6, -1)]) + limb('M46 70 Q36 60 36 50', 5.5, PB2)
    elif arms == 'wave': P['arms'] = limb('M72 72 Q86 66 92 54', 5.5, PB) + ''.join(f'<circle cx="{92+dx}" cy="{52+dy}" r="1.7" fill="{PB}" stroke="{PL}" stroke-width="1.1"/>' for dx, dy in [(-2.6, -1), (0, -2.4), (2.6, -1)])
    else: P['arms'] = limb('M72 74 Q80 78 82 86', 5.5, PB) + ''.join(f'<circle cx="{82+dx}" cy="{88+dy}" r="1.7" fill="{PB}" stroke="{PL}" stroke-width="1.1"/>' for dx, dy in [(-2.4, .4), (0, 1.8), (2.4, .4)])
    P['head'] = f'<circle cx="72" cy="44" r="24" fill="{PB}" {S(2.2)}/>' + (f'<ellipse cx="57" cy="54" rx="5" ry="3.2" fill="#FF7E8E" opacity=".55"/>' if blush else '')
    P['nose'] = f'<ellipse cx="93" cy="52" rx="12" ry="9.5" fill="{PB}" {S(2.2)}/><path d="M82 44 Q86 50 82 60" fill="none" stroke="{PB}" stroke-width="3.4"/><ellipse cx="99" cy="48" rx="1.4" ry="2" fill="{PL}"/><ellipse cx="94" cy="47" rx="1.2" ry="1.7" fill="{PL}"/>'
    if mouth == 'open': P['mouth'] = f'<path d="M86 56 Q94 68 102 55 Q94 58 86 56Z" fill="#C2315A" {S(1.8)}/>'
    elif mouth == 'o': P['mouth'] = f'<ellipse cx="94" cy="58" rx="3" ry="3.6" fill="#C2315A" {S(1.6)}/>'
    elif mouth == 'sad': P['mouth'] = f'<path d="M87 59 q7 -4 14 0" fill="none" {S(2)}/>'
    else: P['mouth'] = f'<path d="M86 56 q8 6 16 -1" fill="none" {S(2)}/>'
    if eyes == 'closed': e = f'<path d="M62 42 q5 4 10 0 M78 41 q5 4 10 0" fill="none" {S(2.2)}/>'
    elif eyes == 'wide': e = ''.join(f'<circle cx="{x}" cy="40" r="{r}" fill="#fff" {S(1.8)}/><circle cx="{x+1}" cy="41" r="{r*.42:.1f}" fill="{PL}"/>' for x, r in [(67, 7.4), (84, 8.2)])
    else: e = ''.join(f'<circle cx="{x}" cy="40" r="{r}" fill="#fff" {S(1.8)}/><circle cx="{x+1.4}" cy="41" r="{r*.6:.1f}" fill="{PL}"/><circle cx="{x+2.8}" cy="39" r="1.5" fill="#fff"/>' for x, r in [(67, 6.6), (84, 7.4)])
    P['eyes'] = e
    P['shell'] = (f'<path d="M51 33 Q56 13 73 12 Q91 13 95 31 L89 27 L84 33 L78 26 L72 33 L66 27 L60 34 L56 29Z" fill="#FFF6E0" {S(2.2)}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="1.9" fill="{PT}"/>' for x, y in [(64, 20), (76, 18), (85, 23)])) if shell else ''
    return P
ORDER = ['tail', 'legs', 'feet', 'body', 'arms', 'head', 'nose', 'mouth', 'eyes', 'shell']
def pip(**kw):
    P = pip_parts(**kw); return ''.join(P[k] for k in ORDER)
do('pip', 120, 118, pip())
do('pip-vui', 120, 118, pip(mouth='open', arms='up'))
do('pip-chao', 120, 118, pip(mouth='open', arms='wave'))
do('pip-so', 120, 118, pip(eyes='wide', mouth='sad', blush=False))
do('pip-o', 120, 118, pip(eyes='wide', mouth='o'))
do('pip-ngu', 120, 118, pip(eyes='closed') + f'<text x="100" y="24" font-family="Nunito,sans-serif" font-weight="900" font-size="12" fill="{PL}">z</text><text x="108" y="14" font-family="Nunito,sans-serif" font-weight="900" font-size="9" fill="{PL}">z</text>')
# only the top of the head and the eyes, peeping over something
put('do/pip-nup', '44 8 60 40', ''.join(pip_parts()[k] for k in ['head', 'eyes', 'shell']))
# the mystery picture: each part belongs to one clue (data-k = the chapter that finds it); parts not found yet are shown as a dark shape
_P = pip_parts(mouth='open', arms='wave')
KMAP = {'feet': 0, 'legs': 1, 'body': 2, 'shell': 3, 'arms': 4, 'mouth': 5, 'nose': 6, 'tail': 7, 'head': 8, 'eyes': 8}
do('pip-ghep', 120, 118, ''.join(f'<g data-k="{KMAP[k]}">{_P[k]}</g>' for k in ORDER) + f'<g data-k="9"><path d="M104 20 c-4 -6 -12 -1 -8 5 l8 8 l8 -8 c4 -6 -4 -11 -8 -5z" fill="#E8484F" {S(1.8)}/></g>')
do('vo-trung', 60, 44, f'<path d="M6 40 Q4 8 30 6 Q56 8 54 40 L46 32 L40 40 L33 31 L26 40 L19 32 L12 40Z" fill="#FFF6E0" {S(2.2)}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="2.6" fill="{PT}"/>' for x, y in [(20, 18), (34, 14), (44, 22), (28, 26)]) + '<path d="M14 14 q6 -6 14 -6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>')

# ================================================================== things shared by many chapters
def toes3(x, y, s=1, c='#8A6A3E', op=1):   # the mystery footprint: three big toes
    return f'<g transform="translate({x} {y}) scale({s})" opacity="{op}"><path d="M0 4 q-11 0 -10 12 q1 12 10 12 q9 0 10 -12 q1 -12 -10 -12z" fill="{c}"/><ellipse cx="-11" cy="-5" rx="5" ry="8" transform="rotate(-24 -11 -5)" fill="{c}"/><ellipse cx="0" cy="-10" rx="5.4" ry="9" fill="{c}"/><ellipse cx="11" cy="-5" rx="5" ry="8" transform="rotate(24 11 -5)" fill="{c}"/></g>'
do('dau-chan', 40, 46, toes3(20, 18, 1, '#B48A4E'))
do('dau-chan-bun', 40, 46, toes3(20, 18, 1, '#7A5636'))
do('dau-chan-to', 120, 130, toes3(60, 62, 3, '#B48A4E'))
# Lam's bare foot in the sand, five toes (a close look)
do('ban-chan', 120, 110, f'<path d="M30 110 Q20 80 28 56 Q34 40 60 38 Q88 40 92 58 Q100 84 88 110Z" fill="#D49E72" {S(2.6)}/>' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*1.2:.1f}" fill="#D49E72" {S(2.4)}/><path d="M{x-r*.45:.1f} {y-r*.5:.1f} q{r*.45:.1f} -{r*.5:.1f} {r*.9:.1f} 0" stroke="#F3D2B4" stroke-width="1.8" fill="none" stroke-linecap="round"/>' for x, y, r in [(22, 34, 9.5), (42, 24, 8.8), (61, 21, 8.2), (79, 25, 7.6), (96, 34, 7)]))
# the Clue Book (Ben keeps it) and a clue card
do('so-manh-moi', 60, 50, f'<path d="M4 8 Q18 2 30 8 Q42 2 56 8 V44 Q42 38 30 44 Q18 38 4 44Z" fill="#fff" {S(2.2)}/><path d="M30 8 V44" {S(1.8)}/><path d="M9 16 q8 -3 16 0 M9 23 q8 -3 16 0 M9 30 q8 -3 16 0" stroke="#C9BBD2" stroke-width="1.6" fill="none" stroke-linecap="round"/><text x="43" y="33" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="20" fill="#E8607E">?</text><path d="M2 10 Q2 46 4 46 Q18 40 30 46 Q42 40 56 46 Q58 46 58 10" fill="none" stroke="#4A9BDB" stroke-width="3.4" stroke-linejoin="round"/>')
do('kinh-lup', 40, 40, f'<path d="M24 24 L36 36" stroke="{PL}" stroke-width="7" stroke-linecap="round"/><path d="M24 24 L36 36" stroke="#B5733E" stroke-width="3.6" stroke-linecap="round"/><circle cx="16" cy="16" r="12" fill="#DDF4FF" fill-opacity=".8" {S(2.6)}/><path d="M9 13 q3 -5 8 -5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>')
do('ong-nhom', 44, 30, f'<rect x="3" y="6" width="16" height="20" rx="6" fill="#4B4560" {S(2.2)}/><rect x="25" y="6" width="16" height="20" rx="6" fill="#4B4560" {S(2.2)}/><rect x="17" y="11" width="10" height="8" rx="2" fill="#6A6382" {S(2)}/><circle cx="11" cy="20" r="4.6" fill="#BFE8FA" {S(1.6)}/><circle cx="33" cy="20" r="4.6" fill="#BFE8FA" {S(1.6)}/>')
do('mui-ten', 30, 20, f'<path d="M2 7 H18 V2 L28 10 L18 18 V13 H2Z" fill="#FFD21F" {S(2)}/>')
do('la-roi', 20, 14, f'<path d="M2 10 Q8 0 18 4 Q14 13 2 10Z" fill="#35B27F" {S(1.4)}/><path d="M4 9 Q10 6 16 5" stroke="{PL}" stroke-width=".9" fill="none"/>')
do('tim', 24, 22, f'<path d="M12 20 C4 14 1 9 4 5 C6.5 2 10 3 12 6 C14 3 17.5 2 20 5 C23 9 20 14 12 20Z" fill="#E8484F" {S(1.8)}/>')
do('not-nhac', 20, 24, f'<path d="M7 18 V4 L17 2 V15" fill="none" {S(2)}/><ellipse cx="5" cy="19" rx="3.6" ry="2.8" fill="{PL}"/><ellipse cx="15" cy="16" rx="3.6" ry="2.8" fill="{PL}"/>')
do('song-am', 30, 30, f'<path d="M6 9 q6 6 0 12 M13 5 q10 10 0 20 M20 1 q14 14 0 28" fill="none" stroke="#E8607E" stroke-width="2.6" stroke-linecap="round"/>')
do('huong', 26, 40, f'<path d="M6 38 q-6 -8 2 -14 q8 -6 0 -14 M16 38 q-6 -8 2 -14 q8 -6 0 -14" fill="none" stroke="#C58BE0" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>')
do('hoi-nong', 26, 40, f'<path d="M6 38 q-6 -8 2 -14 q8 -6 0 -14 M16 38 q-6 -8 2 -14 q8 -6 0 -14" fill="none" stroke="#FF8A3D" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>')
do('bong-tuyet', 24, 24, ''.join(f'<path d="M12 12 L{12+math.cos(a)*10:.1f} {12+math.sin(a)*10:.1f}" stroke="#4A9BDB" stroke-width="2.4" stroke-linecap="round"/>' for a in [k*math.pi/3 for k in range(6)]) + '<circle cx="12" cy="12" r="2.4" fill="#fff" stroke="#4A9BDB" stroke-width="1.6"/>')

# ================================================================== MÀN 0 · Sân chơi
def san_choi(sand=False, evening=False):
    skyc = '#2E3A73' if evening else '#7FD0F5'
    b = sky(skyc)
    if evening: b += ''.join(f'<circle cx="{x}" cy="{y}" r=".9" fill="#FFF3B0"/>' for x, y in [(-120, 20), (-60, 40), (10, 14), (52, 30), (96, 10), (140, 34), (188, 16), (240, 30), (300, 12), (-200, 34)]) + f'<circle cx="168" cy="22" r="9" fill="#FFF3B0" {S()}/>'
    else: b += cloud(18, 8, .8) + cloud(140, 14, .7) + cloud(-110, 16, .8) + cloud(240, 8, .8)
    b += far_city() if not evening else '<g class="bg-far" opacity=".5">' + far_city()[18:]
    hc = ('#3F6F78', '#356470') if evening else ('#BFE8CF', '#A5DDBB')
    b += f'<g class="bg-far"><path d="M60 88 Q110 34 168 52 Q214 62 250 88Z" fill="{hc[0]}" {FAR}/><path d="M-30 88 Q20 60 78 88Z" fill="{hc[1]}" {FAR}/>' + ''.join(pine(x, y, sc, '#7CC9A4' if not evening else '#2F5A60', True) for x, y, sc in [(120, 52, .5), (136, 50, .42), (152, 54, .5), (174, 60, .4), (100, 62, .4), (196, 68, .42)]) + '</g>'
    b += tree(-46, 90, 1.25) + tree(246, 90, 1.2) + tree(-140, 92, 1.1) + tree(330, 92, 1.1)
    b += fence(88, gap=(92, 104))
    # far playthings on the horizon, small and pale
    b += f'<g class="bg-far"><path d="M150 88 V66 H166 V88 M166 70 Q180 76 188 88" fill="none" stroke="#C9A6B8" stroke-width="2.2" stroke-linecap="round"/><rect x="150" y="62" width="16" height="5" rx="2" fill="#F3C2CF" {FAR}/><path d="M20 88 L28 62 L36 88 M24 66 H52 M48 88 L52 62 M30 66 V80 M44 66 V80" fill="none" stroke="#B7C7DC" stroke-width="2" stroke-linecap="round"/><rect x="27" y="80" width="6" height="2.4" fill="#F6D58A"/><rect x="41" y="80" width="6" height="2.4" fill="#F6D58A"/></g>'
    if sand:
        b += f'<rect x="-400" y="88" width="1000" height="240" fill="{"#C9B98A" if evening else SAND}"/><path d="M-400 112 Q-200 104 0 112 T400 110 T600 112 V330 H-400Z" fill="{SAND2}" opacity=".7"/>'
        b += f'<path d="M-400 88 H600" {S()}/><rect x="-400" y="88" width="1000" height="5" fill="{WOOD}" {S(1.3)}/>'
        b += ''.join(f'<ellipse cx="{x}" cy="{y}" rx="5" ry="1.4" fill="#E0C27C"/>' for x, y in [(-30, 104), (228, 110), (10, 132), (196, 136), (-80, 124)])
    else:
        b += lawn(88, '#4A7F6B', '#447462') if evening else lawn(88)
    if evening:  # string lights for the party
        b += f'<path d="M-200 40 Q-100 62 0 44 Q100 62 200 44 Q300 62 400 40" fill="none" stroke="{PL}" stroke-width="1"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="{c}" {S(1)}/>' for x, y, c in [(-150, 51, '#FFD21F'), (-100, 55, '#FF8FB1'), (-50, 51, '#7FE6B4'), (0, 45, '#FFD21F'), (50, 52, '#6CC7F2'), (100, 56, '#FF8FB1'), (150, 51, '#FFD21F'), (200, 45, '#7FE6B4'), (250, 51, '#6CC7F2'), (300, 55, '#FFD21F'), (350, 50, '#FF8FB1')])
    return b
nen('san-choi', san_choi())
nen('ho-cat', san_choi(sand=True))
nen('san-choi-toi', san_choi(evening=True))
nen('cat-can', f'<rect x="-400" y="-300" width="1000" height="700" fill="{SAND}"/><path d="M-400 60 Q-100 40 100 62 T600 56 V400 H-400Z" fill="{SAND2}" opacity=".6"/>' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="6" ry="1.6" fill="#E0C27C"/>' for x, y in [(-60, 30), (30, 18), (150, 26), (240, 44), (10, 120), (188, 112), (96, 132), (-90, 96), (270, 100)]))
# the gate of the playground (the yellow key opens it) and the little back gate to the hill
def gate(open_=False):
    post = lambda x: f'<rect x="{x}" y="10" width="10" height="70" rx="3" fill="{WOOD2}" {S(2.2)}/><circle cx="{x+5}" cy="9" r="6.5" fill="#58B592" {S(2.2)}/>'
    arch = f'<path d="M6 22 Q60 -14 114 22 L114 34 Q60 0 6 34Z" fill="#FF7FA5" {S(2.2)}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="2.4" fill="#FFD21F" {S(1)}/>' for x, y in [(30, 13), (60, 7), (90, 13)])
    if open_: doors = f'<path d="M16 34 L4 40 V80 L16 78Z" fill="#7FD0F5" {S(2)}/><path d="M104 34 L116 40 V80 L104 78Z" fill="#7FD0F5" {S(2)}/>'
    else: doors = f'<rect x="16" y="34" width="44" height="46" rx="2" fill="#7FD0F5" {S(2.2)}/><rect x="60" y="34" width="44" height="46" rx="2" fill="#7FD0F5" {S(2.2)}/>' + ''.join(f'<path d="M{x} 38 V76" stroke="#BEE7FA" stroke-width="3"/>' for x in (27, 38, 49, 71, 82, 93)) + f'<rect x="52" y="50" width="16" height="14" rx="3" fill="#FFD21F" {S(2)}/><circle cx="60" cy="56" r="2.2" fill="{PL}"/><path d="M60 57 V61" stroke="{PL}" stroke-width="1.8"/>'
    return doors + post(6) + post(104) + arch
do('cong', 120, 82, gate()); do('cong-mo', 120, 82, gate(True))
do('cong-sau', 50, 56, f'<rect x="2" y="8" width="7" height="48" rx="2.5" fill="{WOOD2}" {S(2)}/><rect x="41" y="8" width="7" height="48" rx="2.5" fill="{WOOD2}" {S(2)}/><path d="M0 10 L25 0 L50 10 L46 15 L25 7 L4 15Z" fill="#E8607E" {S(2)}/><path d="M41 20 L52 26 V54 L41 52Z" fill="#fff" {S(1.8)}/><path d="M9 54 H41" stroke="#E9D9A6" stroke-width="4"/>')
do('lau-dai-cat', 70, 56, f'<path d="M6 54 V30 H18 V22 H30 V12 H40 V22 H52 V30 H64 V54Z" fill="#EBCB86" {S(2.2)}/><path d="M6 30 h4 v-4 h4 v4 h4 M52 30 h4 v-4 h4 v4 h4 M30 12 h3 v-3 h4 v3 h3" fill="none" {S(1.8)}/><path d="M30 54 V42 q5 -7 10 0 V54Z" fill="#B48A4E" {S(1.8)}/><path d="M35 9 V1 l8 3 l-8 3" fill="#E8484F" {S(1.6)}/>')
do('lau-dai-bep', 70, 30, f'<path d="M2 28 Q8 14 22 18 Q30 8 42 16 Q56 10 68 28Z" fill="#EBCB86" {S(2.2)}/>' + toes3(36, 17, .55, '#B48A4E') + f'<path d="M52 20 l8 -4 l-2 7" fill="#E8484F" {S(1.4)}/>')
do('xo-xeng', 50, 44, f'<path d="M8 16 L12 42 H30 L34 16Z" fill="#4A9BDB" {S(2.2)}/><path d="M8 16 Q21 2 34 16" fill="none" {S(2)}/><ellipse cx="21" cy="16" rx="13" ry="3.4" fill="#F3DFA8" {S(2)}/><path d="M42 6 V30" {S(2.6)}/><path d="M37 30 h10 l-2 12 h-6z" fill="#E8607E" {S(2)}/>')
do('loa', 44, 50, f'<rect x="6" y="4" width="32" height="42" rx="6" fill="#6A5ACD" {S(2.2)}/><circle cx="22" cy="31" r="9.5" fill="#2E2A4F" {S(2)}/><circle cx="22" cy="31" r="3.6" fill="#8D86C9"/><circle cx="22" cy="13" r="4.4" fill="#2E2A4F" {S(1.8)}/>')
# a muddy splash and a broken twig: how tall is the one who made the footprints?
do('vet-bun', 40, 30, f'<path d="M4 20 q-4 -8 6 -9 q2 -9 11 -6 q8 -5 12 3 q8 3 2 11 q-2 8 -12 6 q-10 4 -19 -5z" fill="#7A5636"/><circle cx="6" cy="6" r="2.2" fill="#7A5636"/><circle cx="34" cy="26" r="1.8" fill="#7A5636"/>')

def write():
    n = 0
    for k, v in ART.items():
        p = os.path.join(OUT, k + '.svg'); os.makedirs(os.path.dirname(p), exist_ok=True)
        old = open(p, encoding='utf-8').read() if os.path.exists(p) else None
        if old != v: open(p, 'w', encoding='utf-8').write(v); n += 1
    print(f'art/u2: {len(ART)} hình, {n} hình mới hoặc đổi')
if __name__ == '__main__':
    sys.modules['ve'] = sys.modules['__main__']   # the chapter files (ve_*.py) do "from ve import *"
    for m in sorted(f[:-3] for f in os.listdir(os.path.dirname(os.path.abspath(__file__))) if f.startswith('ve_') and f.endswith('.py')):
        __import__(m)
    write()
