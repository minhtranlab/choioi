"""Hình Màn 1–5 (suối · rừng · cổng gỗ · cầu dây · bãi cỏ). Chạy qua tools/u2/ve.py."""
from ve import *
import math
WATER, WATER2 = '#6CC7F2', '#A9E0F8'
def hill_far(y=82, c='#9FD9B6', c2='#8ACFA8'):
    return f'<g class="bg-far"><path d="M-400 {y} Q-200 {y-60} -40 {y-18} Q60 {y-66} 170 {y-30} Q280 {y-70} 600 {y} Z" fill="{c}" {FAR}/>' + ''.join(pine(x, yy, sc, c2, True) for x, yy, sc in [(-150, y-30, .6), (-90, y-24, .5), (20, y-34, .6), (70, y-44, .5), (128, y-38, .6), (190, y-30, .5), (250, y-40, .6), (330, y-30, .5)]) + '</g>'
# ================================================================== MÀN 1 · Bờ suối
b = sky() + cloud(24, 6, .8) + cloud(150, 12, .7) + cloud(-100, 14, .8) + cloud(246, 6, .8) + hill_far(82)
b += ''.join(pine(x, 84, s) for x, s in [(-60, .7), (-30, .6), (8, .7), (192, .7), (226, .6), (260, .7), (-110, .7), (310, .7)])
b += lawn(82, '#8FE0A6', '#7BD897')
b += f'<path d="M86 82 Q70 100 28 140 L-30 340 H230 L172 140 Q130 100 114 82Z" fill="{WATER}" {S()}/>'
b += ''.join(f'<path d="M{x} {y} q5 -3 10 0 q5 3 10 0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".85"/>' for x, y in [(88, 92), (70, 106), (112, 104), (52, 130), (128, 132), (92, 136)])
nen('bo-suoi', b)
do('da-buoc', 30, 14, f'<ellipse cx="15" cy="9" rx="13.5" ry="4.6" fill="#8E889F" {S(1.6)}/><ellipse cx="15" cy="6.4" rx="13" ry="4.8" fill="#C9C4D6" {S(1.6)}/><path d="M7 5 q4 -2 9 -1.6" stroke="#EEEAF5" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
do('ca', 30, 22, f'<path d="M4 12 Q14 0 26 10 Q16 22 4 12Z" fill="#FF9F5A" {S(1.6)}/><path d="M4 12 L-3 6 L-2 18Z" fill="#F08A40" {S(1.6)}/><circle cx="20" cy="9.6" r="1.5" fill="{PL}"/><path d="M12 6 q3 5 0 11" stroke="#fff" stroke-width="1.4" fill="none"/>')
do('ech', 34, 26, f'<ellipse cx="17" cy="17" rx="13" ry="8" fill="#4DBF6F" {S(1.8)}/><circle cx="10" cy="8" r="5" fill="#4DBF6F" {S(1.8)}/><circle cx="24" cy="8" r="5" fill="#4DBF6F" {S(1.8)}/><circle cx="10" cy="7.5" r="2.2" fill="{PL}"/><circle cx="24" cy="7.5" r="2.2" fill="{PL}"/><path d="M11 18 q6 4 12 0" fill="none" {S(1.6)}/><path d="M3 22 q-2 3 4 3 M31 22 q2 3 -4 3" fill="none" stroke="#2E8F4F" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="17" cy="21" rx="6" ry="2.6" fill="#D8F5C6"/>')
do('dau-chan-uot', 40, 46, toes3(20, 18, 1, '#4A9BDB', .85))
do('but-chi', 14, 44, f'<path d="M3 8 H11 V34 L7 43 L3 34Z" fill="#FFD21F" {S(1.6)}/><path d="M3 34 H11 L7 43Z" fill="#F3D2B4" {S(1.4)}/><path d="M6 40 L7 43 L8 40Z" fill="{PL}"/><rect x="3" y="2" width="8" height="6" rx="2" fill="#FF8FB1" {S(1.6)}/>')
# a page of the Clue Book, seen close (the lines to draw are the game's)
pg = f'<rect x="-400" y="-300" width="1000" height="700" fill="#E9DDF0"/><rect x="6" y="4" width="188" height="132" rx="6" fill="#FFFDF4" {S(2)}/>' + ''.join(f'<circle cx="12" cy="{y}" r="2.2" fill="#E9DDF0" {S(1)}/>' for y in range(16, 132, 14)) + ''.join(f'<path d="M22 {y} H188" stroke="#E6EEF7" stroke-width="1"/>' for y in range(20, 132, 12))
nen('trang-so', pg)
do('nuoc-suoi', 200, 16, f'<rect x="-200" y="3" width="600" height="60" fill="{WATER}" opacity=".82"/><path d="M-200 3 H400" stroke="#fff" stroke-width="2" opacity=".9"/>' + ''.join(f'<path d="M{x} 9 q5 -3 10 0 q5 3 10 0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>' for x in (20, 90, 150)))
do('ao-nho', 40, 28, f'<ellipse cx="20" cy="14" rx="17" ry="11" fill="{WATER2}"/><path d="M12 13 q4 -3 8 0 q4 3 8 0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
do('doi-nho', 44, 34, f'<path d="M2 32 Q22 -8 42 32Z" fill="#BFE8CF"/>' + pine(22, 16, .28) + pine(14, 22, .22) + pine(30, 23, .22))
# ================================================================== MÀN 2 · Rừng
def rung(dusk=False):
    b = sky('#DDF5E4' if not dusk else '#F7C98A')
    b += '<g class="bg-far">' + ''.join(f'<rect x="{x}" y="-40" width="{w}" height="130" fill="#C4E3CC" stroke="#A9CDB6" stroke-width="1"/>' for x, w in [(-180, 12), (-120, 9), (-70, 12), (40, 8), (74, 10), (118, 8), (150, 11), (236, 10), (290, 12), (350, 9)]) + f'<path d="M-400 -300 H600 V30 Q500 44 400 30 Q300 46 200 30 Q100 48 0 30 Q-100 46 -200 30 Q-300 44 -400 30Z" fill="#B5DEC2"/></g>'
    b += ground(86, '#A9DB93', '#97D184')
    b += f'<path d="M-400 108 Q-100 96 100 106 T600 102 V340 H-400Z" fill="#E3C99A"/>'
    for x, w in [(-30, 24), (206, 24), (-150, 22), (320, 24)]:
        b += f'<rect x="{x}" y="-60" width="{w}" height="160" fill="#9B6A45" {S()}/><path d="M{x+6} -40 V90 M{x+w-8} -20 V60" stroke="#B5845C" stroke-width="2" stroke-linecap="round"/><path d="M{x-6} 100 q{w/2+6} -10 {w+12} 0" fill="#9B6A45" {S()}/>'
    b += f'<path d="M-400 -300 H600 V8 Q520 22 440 8 Q360 24 280 8 Q240 20 196 6 H4 Q-40 20 -80 8 Q-160 24 -240 8 Q-320 22 -400 8Z" fill="#2FA877" {S()}/>'
    b += bush(-20, 100, .9) + bush(222, 100, .9)
    return b
nen('rung', rung())
do('khuc-cay', 110, 40, f'<rect x="4" y="8" width="96" height="28" rx="13" fill="{WOOD}" {S(2)}/><ellipse cx="100" cy="22" rx="8" ry="14" fill="{WOOD3}" {S(2)}/><ellipse cx="100" cy="22" rx="4" ry="8" fill="none" stroke="{WOOD2}" stroke-width="1.4"/><path d="M14 14 h22 M50 30 h20 M24 28 h10" stroke="{WOOD2}" stroke-width="1.8" stroke-linecap="round"/><path d="M52 8 l4 7 l-5 5 l5 6 l-4 5 l3 5" fill="none" stroke="{PL}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M22 8 q2 -6 8 -6 q0 5 -8 6z" fill="#35B27F" {S(1.4)}/>')
do('van-bap', 110, 10, f'<rect x="2" y="2" width="106" height="6" rx="3" fill="{WOOD3}" {S(1.8)}/>')
do('tru-bap', 26, 18, f'<path d="M2 18 L13 2 L24 18Z" fill="#B9B4C6" {S(1.8)}/>')
ART['do/hon-da'] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 44 22" overflow="visible">{rock(0, 0, 1)}</svg>'
do('long-vu', 34, 16, f'<path d="M2 12 Q12 -2 32 4 Q24 16 2 12Z" fill="#fff" {S(1.5)}/><path d="M3 12 Q16 8 30 5" stroke="{PL}" stroke-width="1" fill="none"/><path d="M12 9 l-2 -4 M18 8 l-1 -5 M24 7 l0 -4" stroke="#C9D9EC" stroke-width="1"/>')
do('qua-thong', 22, 28, f'<path d="M11 2 Q21 12 17 22 Q11 30 5 22 Q1 12 11 2Z" fill="#9B6A45" {S(1.6)}/><path d="M5 12 q6 4 12 0 M4 18 q7 4 14 0 M7 7 q4 3 8 0" fill="none" stroke="{PL}" stroke-width="1.1"/>')
do('o-la', 80, 36, f'<ellipse cx="40" cy="28" rx="37" ry="7" fill="#7A9B4E" opacity=".5"/><path d="M6 26 Q8 8 40 8 Q72 8 74 26 Q60 36 40 34 Q20 36 6 26Z" fill="#C9A36A" {S(1.8)}/><ellipse cx="40" cy="20" rx="22" ry="7" fill="#A9814C"/>' + ''.join(f'<path d="M{x} {y} q6 -8 14 -3 q-5 8 -14 3z" fill="{c}" {S(1.2)}/>' for x, y, c in [(6, 20, '#6FBF73'), (22, 12, '#9BD05C'), (46, 10, '#6FBF73'), (60, 18, '#E0A94A'), (34, 26, '#9BD05C'), (12, 28, '#E0A94A'), (54, 28, '#6FBF73')]))
do('binh-nuoc', 18, 36, f'<rect x="3" y="10" width="12" height="24" rx="4" fill="{WATER2}" {S(1.7)}/><rect x="5.5" y="3" width="7" height="8" rx="2" fill="#4A9BDB" {S(1.6)}/><path d="M6 17 v10" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>')
do('hat-de', 16, 18, f'<path d="M3 8 Q8 20 13 8Z" fill="#C98F56" {S(1.4)}/><path d="M2 8 Q8 0 14 8 Q8 10 2 8Z" fill="#8A5A36" {S(1.4)}/><path d="M8 3 V1" {S(1.4)}/>')
do('tho', 36, 40, f'<ellipse cx="18" cy="30" rx="12" ry="9" fill="#fff" {S(1.7)}/><path d="M11 16 Q7 0 12 2 Q16 4 15 15Z M21 15 Q22 0 26 2 Q30 5 24 16Z" fill="#fff" {S(1.7)}/><circle cx="18" cy="19" r="8" fill="#fff" {S(1.7)}/><circle cx="15" cy="18" r="1.4" fill="{PL}"/><circle cx="21" cy="18" r="1.4" fill="{PL}"/><path d="M17 22 h2" stroke="#E8607E" stroke-width="2" stroke-linecap="round"/><ellipse cx="13" cy="21" rx="2" ry="1.2" fill="#FFB7C5"/><ellipse cx="23" cy="21" rx="2" ry="1.2" fill="#FFB7C5"/>')
ART['do/bui'] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -24 52 26" overflow="visible">{bush(0, 0, 1)}</svg>'
do('dau-chan-nho', 16, 18, f'<path d="M8 16 V8 M8 8 L2 2 M8 8 V1 M8 8 L14 2" fill="none" stroke="#7A5636" stroke-width="2.2" stroke-linecap="round"/>')
do('mo-hoi', 20, 16, ''.join(f'<path d="M{x} {y} q-3 5 0 7 q3 -2 0 -7z" fill="#6CC7F2" stroke="{PL}" stroke-width=".9"/>' for x, y in [(4, 2), (11, 6), (17, 1)]))
# ================================================================== MÀN 3 · Cổng gỗ cũ
b = sky('#CFEFFB') + hill_far(70, '#B5DEC2', '#9FD3B0') + ''.join(pine(x, 74, s) for x, s in [(-80, .9), (-30, .8), (18, .9), (182, .9), (232, .8), (282, .9), (-140, .9), (340, .9)])
b += ground(88, '#A9DB93', '#97D184') + f'<path d="M70 88 Q60 110 30 140 L-10 340 H210 L170 140 Q140 110 130 88Z" fill="#E3C99A"/>'
for x in list(range(-400, 66, 12)) + list(range(136, 600, 12)):
    b += f'<path d="M{x} 92 V52 L{x+5} 45 L{x+10} 52 V92Z" fill="{WOOD}" {S(1.3)}/>'
b += f'<path d="M-400 64 H66 M-400 82 H66 M136 64 H600 M136 82 H600" stroke="{WOOD2}" stroke-width="3"/><path d="M-400 62.5 H66 M136 62.5 H600 M-400 83.5 H66 M136 83.5 H600" {S(1)}/>'
nen('hang-rao', b)
def cong_go(fixed=False, open_=False):
    g = f'<rect x="2" y="6" width="8" height="78" rx="2.5" fill="{WOOD2}" {S(2)}/><rect x="90" y="6" width="8" height="78" rx="2.5" fill="{WOOD2}" {S(2)}/><path d="M0 10 L50 -6 L100 10 L96 16 L50 2 L4 16Z" fill="#8A5A36" {S(2)}/>'
    if open_: return g + f'<path d="M90 20 L110 28 V82 L90 80Z" fill="{WOOD}" {S(2)}/><path d="M96 30 V78 M103 32 V80" stroke="{WOOD2}" stroke-width="1.6"/>'
    g += f'<rect x="10" y="20" width="80" height="62" rx="2" fill="{WOOD}" {S(2)}/>' + ''.join(f'<path d="M{x} 20 V82" stroke="{WOOD2}" stroke-width="1.6"/>' for x in (26, 42, 58, 74))
    g += ''.join(f'<path d="M{x} {y} l3 4 l-3 4" fill="none" stroke="{WOOD2}" stroke-width="1.2"/>' for x, y in [(14, 30), (32, 62), (48, 26), (64, 70), (80, 34), (18, 70), (66, 30)])
    g += f'<circle cx="26" cy="38" r="7" fill="#7FD0F5" {S(1.8)}/><rect x="68" y="44" width="13" height="13" rx="1.5" fill="#8E889F" {S(1.8)}/><circle cx="74.5" cy="50.5" r="2" fill="{PL}"/>'
    if fixed: g += f'<rect x="34" y="56" width="42" height="14" rx="1.5" fill="{WOOD3}" {S(1.8)}/><circle cx="38" cy="63" r="1.1" fill="{PL}"/><circle cx="72" cy="63" r="1.1" fill="{PL}"/>'
    else: g += f'<path d="M34 56 H76 V70 H34Z" fill="#3A2A22" {S(1.8)}/><path d="M34 56 l5 4 l4 -3 l5 5 M76 70 l-6 -4 l-4 3" fill="none" stroke="{WOOD3}" stroke-width="1.6"/>'
    return g
do('cong-go', 112, 86, cong_go()); do('cong-go-xong', 112, 86, cong_go(True)); do('cong-go-mo', 112, 86, cong_go(open_=True))
def van(w, h, c=WOOD3, rough=False):
    s = f'<rect x="2" y="2" width="{w}" height="{h}" rx="1.5" fill="{c}" {S(1.8)}/>'
    if rough: s += ''.join(f'<path d="M{6+i*7} {4+(i%3)*((h-6)/3):.1f} l3 3 l-3 3" fill="none" stroke="{WOOD2}" stroke-width="1.2"/>' for i in range(int((w-6)//7)))
    else: s += f'<path d="M6 {h*.3+2:.1f} H{w*.6:.0f}" stroke="#F6DDB8" stroke-width="2" stroke-linecap="round"/>'
    return s
do('van-dai', 74, 18, van(70, 14)); do('van-ngan', 38, 18, van(34, 14)); do('van-vuong', 22, 22, van(18, 18)); do('van-to', 124, 64, van(120, 60))
do('van-cu', 74, 18, van(70, 14, WOOD, True))
do('vo-cay', 44, 32, f'<path d="M4 6 Q22 0 40 6 V28 Q22 32 4 28Z" fill="#8A5A36" {S(1.8)}/>' + ''.join(f'<path d="M{x} {y} l3 4 l-3 4 l3 4" fill="none" stroke="#5E3B22" stroke-width="1.5" stroke-linejoin="round"/>' for x, y in [(9, 7), (17, 12), (25, 6), (33, 11), (13, 17), (29, 17)]))
do('soi', 34, 24, f'<ellipse cx="17" cy="13" rx="14" ry="9" fill="#C9C4D6" {S(1.8)}/><path d="M8 10 q5 -5 12 -4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="25" cy="9" r="1.2" fill="#fff"/>')
do('then-sat', 40, 20, f'<rect x="2" y="5" width="36" height="10" rx="3" fill="#8E889F" {S(1.8)}/><circle cx="8" cy="10" r="2" fill="{PL}"/><rect x="24" y="2" width="8" height="16" rx="2" fill="#6A6382" {S(1.6)}/>')
do('bua', 28, 32, f'<rect x="12" y="10" width="5" height="20" rx="2" fill="{WOOD}" {S(1.6)}/><rect x="3" y="3" width="22" height="9" rx="2.5" fill="#8E889F" {S(1.8)}/>')
do('nang', 40, 40, sun(20, 20, 8))
do('bong-ram', 40, 22, f'<ellipse cx="20" cy="12" rx="19" ry="9" fill="#5B6E9C" opacity=".35"/>')
# ================================================================== MÀN 4 · Cầu dây
def cau_day(x0=22, x1=178):   # the rope bridge between two cliffs; x0, x1: where its deck starts and ends (a close view: 6 and 194)
    m = (x0 + x1) / 2; hw = (x1 - x0) / 2
    b = sky() + cloud(30, 6, .8) + cloud(130, 14, .7) + cloud(-110, 10, .8) + cloud(250, 12, .8) + hill_far(72)
    b += f'<path d="M-400 96 H{x0+2} V340 H-400Z" fill="#C9B79A" {S()}/><path d="M{x1-2} 96 H600 V340 H{x1-2}Z" fill="#C9B79A" {S()}/>'
    b += f'<path d="M-400 84 H{x0-4} Q{x0+4} 86 {x0+2} 96 H-400Z" fill="#8FE0A6" {S()}/><path d="M600 84 H{x1+4} Q{x1-4} 86 {x1-2} 96 H600Z" fill="#8FE0A6" {S()}/>'
    b += f'<path d="M{x0+2} 118 Q{m} 110 {x1-2} 118 V340 H{x0+2}Z" fill="{WATER}"/><path d="M40 126 q8 -4 16 0 q8 4 16 0 M110 132 q8 -4 16 0 q8 4 16 0 M70 140 q8 -4 16 0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
    b += ''.join(f'<path d="M{x} 100 l-4 10 M{x+8} 104 l-3 12" stroke="#A8957A" stroke-width="1.6" stroke-linecap="round"/>' for x in (x0 - 42, x0 - 20, x1 + 12, x1 + 32, x1 + 54))
    b += f'<path d="M{x0} 74 Q{m} 92 {x1} 74" fill="none" stroke="{PL}" stroke-width="3.4" stroke-linecap="round"/><path d="M{x0} 74 Q{m} 92 {x1} 74" fill="none" stroke="#D9B98A" stroke-width="1.8" stroke-linecap="round"/>'
    b += ''.join(f'<path d="M{x} {74 + (1 - ((x - m) / hw) ** 2) * 9:.1f} V100" stroke="#B5845C" stroke-width="1.2"/>' for x in range(int(x0) + 12, int(x1) - 8, 16))
    b += f'<path d="M{x0} 100 H{x1}" stroke="{PL}" stroke-width="3" stroke-linecap="round"/>'
    b += ''.join(f'<rect x="{x}" y="66" width="8" height="36" rx="2.5" fill="{WOOD2}" {S()}/>' for x in (x0 - 6, x1 - 2))
    return b + tree(x0 - 52, 88, 1.1) + tree(x1 + 58, 88, 1.1) + bush(x0 - 86, 96, .8) + bush(x1 + 92, 96, .8)
nen('cau-day', cau_day()); nen('cau-day-gan', cau_day(6, 194))
do('van-cau', 20, 8, f'<rect x="1.5" y="1.5" width="17" height="5" rx="1.5" fill="{WOOD3}" {S(1.5)}/>')
do('nap-tron', 22, 22, f'<circle cx="11" cy="11" r="9" fill="{WOOD3}" {S(1.8)}/>')
do('mieng-tg', 24, 22, f'<path d="M12 2 L22 20 H2Z" fill="{WOOD3}" {S(1.8)}/>')
do('mieng-cn', 34, 18, van(30, 14))
SKIN = '#D49E72'
do('ban-tay', 120, 130, f'<path d="M34 128 Q24 100 30 78 L26 40 Q26 30 34 30 Q41 30 42 40 L44 62 L46 22 Q47 12 55 12 Q63 12 63 22 L63 60 L66 16 Q67 6 75 7 Q83 8 82 18 L80 62 L86 30 Q88 21 95 22 Q103 24 101 34 L94 78 Q104 66 110 62 Q118 60 119 68 Q112 84 100 100 Q96 116 92 128Z" fill="{SKIN}" {S(2.6)}/><path d="M48 92 q14 8 30 0" stroke="#B9835A" stroke-width="2" fill="none" stroke-linecap="round"/>')
do('dau-tay', 100, 100, f'<g fill="#7A5636"><path d="M30 92 Q22 70 32 56 Q50 46 68 56 Q78 70 70 92Z"/><ellipse cx="26" cy="36" rx="8" ry="15" transform="rotate(-18 26 36)"/><ellipse cx="50" cy="26" rx="8.5" ry="16"/><ellipse cx="74" cy="36" rx="8" ry="15" transform="rotate(18 74 36)"/></g>')
do('day-thung', 50, 34, f'<path d="M6 26 Q4 8 25 8 Q46 8 44 26 Q36 34 25 32 Q14 34 6 26Z" fill="#D9B98A" {S(1.8)}/><ellipse cx="25" cy="18" rx="9" ry="4" fill="#fff8e6" {S(1.4)}/>' + ''.join(f'<path d="M{x} {y} l4 -4" stroke="#9B7A4C" stroke-width="1.4" stroke-linecap="round"/>' for x, y in [(9, 22), (15, 27), (22, 29), (29, 29), (36, 26), (40, 20), (10, 15), (38, 14), (16, 11), (32, 11)]))
do('tay-vin', 56, 18, f'<rect x="2" y="4" width="52" height="10" rx="5" fill="#F3C96B" {S(1.8)}/><path d="M8 7.5 H34" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>')
do('tui', 32, 36, f'<rect x="4" y="8" width="24" height="26" rx="6" fill="#E8607E" {S(1.8)}/><path d="M10 8 Q16 -2 22 8" fill="none" {S(1.8)}/><rect x="9" y="18" width="14" height="10" rx="2.5" fill="#FF9FB6" {S(1.5)}/>')
do('vit-me', 34, 28, f'<ellipse cx="15" cy="18" rx="12" ry="8" fill="#fff" {S(1.7)}/><circle cx="25" cy="9" r="6" fill="#fff" {S(1.7)}/><path d="M30 9 l5 1.5 l-5 2.5z" fill="#FF9F5A" {S(1.3)}/><circle cx="26" cy="8" r="1.2" fill="{PL}"/><path d="M8 18 q6 4 12 -1" fill="none" stroke="#C9D9EC" stroke-width="1.4"/><path d="M12 26 v2 M18 26 v2" stroke="#FF9F5A" stroke-width="2.2" stroke-linecap="round"/>')
do('vit-con', 20, 18, f'<ellipse cx="9" cy="11" rx="7" ry="5" fill="#FFE066" {S(1.5)}/><circle cx="14" cy="6" r="4" fill="#FFE066" {S(1.5)}/><path d="M17.5 6 l3 1 l-3 1.6z" fill="#FF9F5A" {S(1)}/><circle cx="14.6" cy="5.4" r=".9" fill="{PL}"/><path d="M7 16 v1.6 M11 16 v1.6" stroke="#FF9F5A" stroke-width="1.8" stroke-linecap="round"/>')
# ================================================================== MÀN 5 · Bãi cỏ picnic
b = sky() + cloud(20, 8, .8) + cloud(140, 6, .7) + cloud(-100, 12, .8) + cloud(240, 10, .8) + far_hills() + lawn(84, '#9BE5AE', '#86DC9E')
b += tree(-14, 90, 1.3) + tree(216, 90, 1.2) + ''.join(flower(x, y, c) for x, y, c in [(-20, 110, '#FF8FB1'), (-8, 126, '#FFD21F'), (212, 112, '#FF8FB1'), (224, 128, '#fff'), (-60, 118, '#fff'), (260, 120, '#FFD21F')])
nen('bai-co', b)
do('tham', 130, 44, f'<path d="M12 4 H118 L128 40 H2Z" fill="#FF7FA5" {S(1.8)}/>' + ''.join(f'<path d="M{12+i*17.6:.1f} 4 L{2+i*21:.1f} 40" stroke="#fff" stroke-width="2.4" opacity=".8"/>' for i in range(1, 6)) + '<path d="M8 16 H122 M5 28 H125" stroke="#fff" stroke-width="2.4" opacity=".8"/>')
do('gio', 46, 40, f'<path d="M8 16 Q23 -6 38 16" fill="none" stroke="{PL}" stroke-width="4.4" stroke-linecap="round"/><path d="M8 16 Q23 -6 38 16" fill="none" stroke="{WOOD}" stroke-width="2.2" stroke-linecap="round"/><path d="M3 16 H43 L38 38 H8Z" fill="#E2B27C" {S(1.8)}/><path d="M6 23 H40 M7.5 30 H38.5 M14 16 L17 38 M23 16 V38 M32 16 L29 38" stroke="{WOOD2}" stroke-width="1.3"/>')
do('dau', 16, 18, f'<path d="M8 17 Q0 10 3 5 Q8 1 13 5 Q16 10 8 17Z" fill="#E8484F" {S(1.4)}/><path d="M4 5 l4 -3 l4 3 l-4 1.5z" fill="#35B27F" {S(1.1)}/><circle cx="6" cy="9" r=".8" fill="#FFE9A6"/><circle cx="10" cy="8.4" r=".8" fill="#FFE9A6"/><circle cx="8" cy="12" r=".8" fill="#FFE9A6"/>')
do('dia', 44, 14, f'<ellipse cx="22" cy="7" rx="20" ry="5.6" fill="#fff" {S(1.7)}/><ellipse cx="22" cy="6.4" rx="13" ry="3" fill="#EEF1F6"/>')
def mango(bitten=False):
    s = f'<path d="M4 14 Q4 2 16 3 Q28 5 26 15 Q22 24 12 22 Q4 21 4 14Z" fill="#FFC23D" {S(1.7)}/><path d="M17 3 q4 -4 8 -2 q-2 4 -8 2z" fill="#35B27F" {S(1.3)}/><path d="M8 10 q3 -4 8 -4" stroke="#FFE9A6" stroke-width="2" fill="none" stroke-linecap="round"/>'
    if bitten: s += f'<path d="M26 15 Q22 24 12 22 L14 18 L17 20 L19 16 L22 17 L23 13Z" fill="#FFF3C4" {S(1.5)}/>'
    return s
do('xoai', 30, 26, mango()); do('xoai-can', 30, 26, mango(True))
do('tao', 22, 24, f'<path d="M11 7 Q3 3 3 13 Q4 22 11 21 Q18 22 19 13 Q19 3 11 7Z" fill="#E8484F" {S(1.6)}/><path d="M11 7 Q11 3 14 2" fill="none" {S(1.5)}/><path d="M6 11 q1 -3 4 -3.4" stroke="#FF9FA6" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
do('luoi', 16, 14, f'<path d="M2 2 H14 Q15 13 8 13 Q1 13 2 2Z" fill="#FF7E8E" {S(1.5)}/><path d="M8 3 V9" stroke="#D94F66" stroke-width="1.2" stroke-linecap="round"/>')
def sandwich(bitten=False):
    s = f'<path d="M3 20 L18 3 L33 20Z" fill="#F3D9A8" {S(1.7)}/><path d="M5 20 L18 6 L31 20Z" fill="#FFF3D6"/><path d="M4 20 H32" stroke="#6FBF73" stroke-width="3.2" stroke-linecap="round"/><path d="M6 23 H30" stroke="#E8607E" stroke-width="2.6" stroke-linecap="round"/><path d="M3 25 H33" stroke="#F3D9A8" stroke-width="3.4" stroke-linecap="round"/>'
    return s
def sandwich_bitten():
    return f'<path d="M3 20 L18 3 L22 8 Q19 12 23 14 Q25 11 28 15 L33 20Z" fill="#F3D9A8" {S(1.7)}/><path d="M6 20 L18 7 L20 10 Q18 14 23 16 L27 17 L30 20Z" fill="#FFF3D6"/><path d="M4 20 H32" stroke="#6FBF73" stroke-width="3.2" stroke-linecap="round"/><path d="M6 23 H30" stroke="#E8607E" stroke-width="2.6" stroke-linecap="round"/><path d="M3 25 H33" stroke="#F3D9A8" stroke-width="3.4" stroke-linecap="round"/>'
do('banh-mi', 36, 28, sandwich()); do('banh-mi-can', 36, 28, sandwich_bitten())
# the five cards: what we see, hear, smell, taste and touch with
def card(body): return f'<rect x="2" y="2" width="56" height="56" rx="10" fill="#FFF8E6"/>' + body
do('the-luoi', 60, 60, card(f'<path d="M12 22 Q30 12 48 22 Q44 44 30 44 Q16 44 12 22Z" fill="#C2315A" {S(2)}/><path d="M20 30 H40 Q42 52 30 52 Q18 52 20 30Z" fill="#FF7E8E" {S(2)}/><path d="M30 32 V44" stroke="#D94F66" stroke-width="1.8" stroke-linecap="round"/><path d="M17 22 h26 v4 h-26z" fill="#fff"/>'))
do('the-tai', 60, 60, card(f'<path d="M22 46 Q10 30 18 16 Q28 6 40 14 Q50 24 42 36 Q38 42 36 48 Q30 54 22 46Z" fill="{SKIN}" {S(2.2)}/><path d="M24 30 Q22 20 30 18 Q38 20 36 28 Q32 32 32 38" fill="none" {S(2)}/>'))
do('the-mui', 60, 60, card(f'<path d="M30 10 Q26 30 16 38 Q14 48 24 48 Q30 52 36 48 Q46 48 44 38 Q34 30 30 10Z" fill="{SKIN}" {S(2.2)}/><ellipse cx="23" cy="43" rx="2.6" ry="1.8" fill="{PL}"/><ellipse cx="37" cy="43" rx="2.6" ry="1.8" fill="{PL}"/>'))
do('the-mat', 60, 60, card(f'<path d="M6 30 Q30 8 54 30 Q30 52 6 30Z" fill="#fff" {S(2.2)}/><circle cx="30" cy="30" r="10" fill="#8A5A36" {S(1.8)}/><circle cx="30" cy="30" r="4.6" fill="{PL}"/><circle cx="34" cy="26" r="2.2" fill="#fff"/><path d="M12 18 l3 5 M22 12 l2 6 M38 12 l-2 6 M48 18 l-3 5" {S(1.8)}/>'))
do('the-tay', 60, 60, card(f'<g transform="translate(8 6) scale(.37)">' + ART['do/ban-tay'].split('>', 1)[1].rsplit('</svg>', 1)[0] + '</g>'))
# close looks for Màn 4
do('day-ngang', 220, 8, f'<path d="M-40 4 H260" stroke="{PL}" stroke-width="6" stroke-linecap="round"/><path d="M-40 4 H260" stroke="#D9B98A" stroke-width="3.4" stroke-linecap="round"/>' + ''.join(f'<path d="M{x} 2.6 l3 3" stroke="#9B7A4C" stroke-width="1.1"/>' for x in range(-36, 258, 7)))
nen('go-can', f'<rect x="-400" y="-300" width="1000" height="700" fill="{WOOD}"/>' + ''.join(f'<path d="M{x} -300 V400" stroke="{WOOD2}" stroke-width="2.2"/>' for x in range(-380, 600, 46)) + ''.join(f'<path d="M{x} {y} q6 8 0 18" stroke="{WOOD2}" stroke-width="1.4" fill="none" stroke-linecap="round"/>' for x, y in [(-60, 20), (16, 96), (70, 30), (118, 104), (164, 18), (220, 84), (-110, 110)]))
