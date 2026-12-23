"""Hình Màn 6–10 (đồi hoa · thác và hang · chòi ngắm · đỉnh đồi gặp Pip · đêm hội). Chạy qua tools/u2/ve.py."""
from ve import *
import math
WATER, WATER2 = '#6CC7F2', '#A9E0F8'
ROCK, ROCK2, ROCK3 = '#B9B4C6', '#9D97AF', '#E4E0EC'

# ================================================================== MÀN 6 · Đồi hoa
b = sky() + cloud(10, 8, .8) + cloud(150, 16, .7) + cloud(-120, 12, .8) + cloud(250, 8, .8)
b += far_hills('#CFEFD6', '#B5E3C4', -6)
# the big flower hill behind: pale, with tiny dots of flowers
b += f'<g class="bg-far"><path d="M-80 86 Q40 26 150 52 Q230 66 300 86Z" fill="#A9E2B4" {FAR}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="1.5" fill="{c}"/>' for x, y, c in [(20, 62, '#FF9FBC'), (38, 54, '#FFE066'), (58, 48, '#FF9FBC'), (76, 56, '#fff'), (92, 46, '#FFE066'), (110, 52, '#FF9FBC'), (128, 60, '#fff'), (146, 56, '#FFE066'), (168, 66, '#FF9FBC'), (190, 70, '#FFE066'), (60, 68, '#fff'), (104, 68, '#FF9FBC'), (140, 72, '#fff'), (210, 76, '#FF9FBC'), (2, 74, '#FFE066'), (240, 80, '#fff')]) + '</g>'
b += lawn(86, '#96E3A8', '#84DB9A')
b += f'<path d="M84 86 Q96 100 70 116 Q50 128 60 142 L138 142 Q122 126 126 112 Q130 98 108 86Z" fill="#F1DFB4" opacity=".9"/>'
b += ''.join(flower(x, y, c, s) for x, y, c, s in [(-70, 104, '#FF8FB1', 1.2), (-44, 118, '#FFD21F', 1.3), (-18, 100, '#fff', 1.1), (-6, 126, '#FF8FB1', 1.4), (206, 102, '#FFD21F', 1.2), (224, 120, '#FF8FB1', 1.3), (248, 104, '#fff', 1.2), (196, 130, '#C58BE0', 1.4), (-90, 132, '#C58BE0', 1.4), (270, 128, '#FFD21F', 1.4), (14, 136, '#FFD21F', 1.3), (184, 114, '#fff', 1.1)])
nen('doi-hoa', b)
def rose(c='#E8484F', c2='#B92F3D', stem=True):
    s = ''
    if stem: s += f'<path d="M15 44 V20" stroke="{PL}" stroke-width="4.4" stroke-linecap="round"/><path d="M15 44 V20" stroke="#35B27F" stroke-width="2.2" stroke-linecap="round"/><path d="M15 35 q-9 -1 -11 -8 q9 -1 11 8z" fill="#35B27F" {S(1.4)}/><path d="M15 31 q9 -1 11 -8 q-9 -1 -11 8z" fill="#35B27F" {S(1.4)}/>'
    return s + f'<circle cx="15" cy="12" r="10.5" fill="{c}" {S(1.8)}/><path d="M15 12 q-1 -4 3 -4 q5 1 4 6 q-2 6 -8 5 q-7 -2 -5 -9 q2 -6 9 -6" fill="none" stroke="{c2}" stroke-width="1.7" stroke-linecap="round"/>'
do('hoa-hong', 30, 46, rose())
do('hoa-hong-vang', 30, 46, rose('#FFD21F', '#D99A00'))
put('do/bong-hong', '2 -1 26 26', rose(stem=False))
do('bui-hong', 90, 70, f'<path d="M8 70 Q-6 40 14 26 Q18 6 40 12 Q56 -2 70 14 Q92 22 84 46 Q94 62 80 70Z" fill="#35B27F" {S(2.2)}/><path d="M22 28 q6 -8 16 -8" stroke="#8FE9BD" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + ''.join(f'<g transform="translate({x} {y}) scale({s})">{rose(stem=False)}</g>' for x, y, s in [(10, 20, .8), (36, 6, .9), (58, 22, .8), (26, 40, .8), (52, 44, .9)]))
# the rose someone pushed a nose into: a round dent, yellow dust around
do('hoa-mui', 60, 60, f'<path d="M30 60 V40" stroke="{PL}" stroke-width="5" stroke-linecap="round"/><path d="M30 60 V40" stroke="#35B27F" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="30" cy="26" rx="25" ry="21" fill="#E8484F" {S(2.2)}/><path d="M12 22 q4 -12 18 -12 q14 0 18 12" fill="none" stroke="#B92F3D" stroke-width="2" stroke-linecap="round"/><ellipse cx="30" cy="29" rx="9.5" ry="8" fill="#B92F3D" {S(1.8)}/><ellipse cx="26.6" cy="30" rx="1.9" ry="2.6" fill="{PL}"/><ellipse cx="33.4" cy="30" rx="1.9" ry="2.6" fill="{PL}"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="1.5" fill="#FFD21F" stroke="{PL}" stroke-width=".5"/>' for x, y in [(18, 30), (42, 30), (22, 38), (38, 39), (30, 42), (16, 22), (44, 21), (30, 17)]))
def vase(c):
    return f'<path d="M12 6 H28 L26 16 Q38 26 34 40 Q32 48 20 48 Q8 48 6 40 Q2 26 14 16Z" fill="#EAF6FF" {S(2)}/><path d="M6.4 30 Q20 37 33.6 30 L34.4 37 Q20 44 5.6 37Z" fill="{c}" {S(1.4)}/><ellipse cx="20" cy="6" rx="8.4" ry="2.6" fill="#CFE6F5" {S(1.6)}/>'
do('binh-do', 40, 50, vase('#E8484F')); do('binh-vang', 40, 50, vase('#FFD21F'))
do('buom', 34, 26, f'<path d="M17 13 Q4 -4 2 9 Q1 17 17 13Z" fill="#FF8FB1" {S(1.5)}/><path d="M17 13 Q30 -4 32 9 Q33 17 17 13Z" fill="#FF8FB1" {S(1.5)}/><path d="M17 13 Q6 24 9 16Z M17 13 Q28 24 25 16Z" fill="#FFD21F" {S(1.4)}/><path d="M17 8 V19" stroke="{PL}" stroke-width="2.6" stroke-linecap="round"/><circle cx="8" cy="8" r="1.6" fill="#fff"/><circle cx="26" cy="8" r="1.6" fill="#fff"/><path d="M17 8 q-3 -5 -6 -5 M17 8 q3 -5 6 -5" fill="none" stroke="{PL}" stroke-width="1"/>')
do('canh-hoa', 70, 30, ''.join(f'<path transform="translate({x} {y}) rotate({r})" d="M0 0 q4 -7 9 0 q-5 6 -9 0z" fill="{c}" stroke="{PL}" stroke-width=".9"/>' for x, y, r, c in [(6, 10, 20, '#FF8FB1'), (20, 22, -30, '#E8484F'), (30, 8, 60, '#FFB8CC'), (42, 20, 10, '#FF8FB1'), (54, 9, -40, '#E8484F'), (60, 24, 30, '#FFB8CC'), (12, 26, 70, '#FFB8CC'), (36, 27, -10, '#E8484F')]))
do('mui', 16, 13, f'<path d="M3.4 9.6 Q1 2 8 2 Q15 2 12.6 9.6 Q8 13.4 3.4 9.6Z" fill="#F0A980" {S(1.3)}/><ellipse cx="6" cy="8.6" rx="1" ry="1.2" fill="{PL}"/><ellipse cx="10" cy="8.6" rx="1" ry="1.2" fill="{PL}"/>')
do('mu', 60, 40, f'<ellipse cx="30" cy="30" rx="28" ry="7" fill="#F2D38A" {S(2)}/><path d="M12 29 Q10 6 30 6 Q50 6 48 29Z" fill="#F2D38A" {S(2)}/><path d="M12.4 24 Q30 30 47.6 24 L48 29 Q30 35 12 29Z" fill="#3FA66B" {S(1.4)}/>')
do('mat-troi', 50, 50, f'<svg x="0" y="0" width="50" height="50" viewBox="0 0 50 50" overflow="visible">{sun(25, 25, 11)}</svg><path d="M20 26 q5 4 10 0" fill="none" {S(1.4)}/><circle cx="21" cy="22" r="1.3" fill="{PL}"/><circle cx="29" cy="22" r="1.3" fill="{PL}"/>')
do('tat', 44, 50, f'<path d="M14 4 H32 V28 Q40 32 40 40 Q40 47 30 47 H16 Q6 46 8 36 Q10 30 14 28Z" fill="#7FC8F8" {S(2.2)}/><path d="M14 4 H32 V12 H14Z" fill="#fff" {S(2)}/><path d="M14 19 H32 M13 25 H32" stroke="#fff" stroke-width="2.6"/><path d="M10 40 q4 6 10 7" fill="none" stroke="#4A9BDB" stroke-width="2" stroke-linecap="round"/>')
do('chao', 60, 34, f'<path d="M38 18 L58 12" stroke="{PL}" stroke-width="8" stroke-linecap="round"/><path d="M38 18 L58 12" stroke="#8A5A3A" stroke-width="4.4" stroke-linecap="round"/><path d="M4 12 H40 Q40 30 22 30 Q4 30 4 12Z" fill="#5B556E" {S(2.2)}/><ellipse cx="22" cy="12" rx="18" ry="5" fill="#8D86A6" {S(2)}/><ellipse cx="22" cy="12.6" rx="12" ry="2.6" fill="#FFE066" stroke="{PL}" stroke-width="1"/>')
do('ong', 30, 24, f'<ellipse cx="10" cy="7" rx="6" ry="4.4" fill="#EAF6FF" {S(1.2)}/><ellipse cx="18" cy="6" rx="6" ry="4.4" fill="#EAF6FF" {S(1.2)}/><ellipse cx="15" cy="14" rx="10" ry="7" fill="#FFD21F" {S(1.6)}/><path d="M11 8 V20 M17 7.4 V20.6" stroke="{PL}" stroke-width="2.4"/><circle cx="22" cy="12.6" r="1.2" fill="{PL}"/>')

# ================================================================== MÀN 7 · Thác nước và hang
b = sky() + cloud(-90, 4, .7) + cloud(230, 6, .7)
b += f'<path d="M-400 90 V22 Q-300 10 -200 20 Q-110 6 -30 18 Q30 4 76 12 H124 Q170 2 226 16 Q300 6 380 20 Q500 10 600 22 V90Z" fill="{ROCK}" {S()}/>'
b += ''.join(f'<path d="M{x} {y} q{w/2} -5 {w} 0" fill="none" stroke="{ROCK2}" stroke-width="1.6" stroke-linecap="round"/>' for x, y, w in [(-160, 40, 50), (-80, 62, 60), (-30, 34, 40), (140, 44, 54), (190, 70, 60), (250, 36, 50), (20, 72, 36), (-230, 66, 44), (320, 58, 50)])
b += ''.join(pine(x, y, s, '#58B592') for x, y, s in [(-60, 16, .5), (-20, 18, .4), (160, 10, .5), (206, 16, .4), (-150, 20, .5), (300, 14, .5)])
b += f'<path d="M78 10 H122 V96 H78Z" fill="{WATER2}" {S()}/>' + ''.join(f'<path d="M{x} {y} V{y+h}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>' for x, y, h in [(84, 16, 30), (92, 30, 44), (100, 14, 36), (108, 34, 40), (116, 18, 30), (88, 62, 24), (104, 60, 26), (114, 58, 28)])
b += ground(90, '#A9DB93', '#97D184')
b += f'<ellipse cx="100" cy="100" rx="66" ry="13" fill="{WATER}" {S()}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" stroke="{PL}" stroke-width=".8"/>' for x, y, r in [(82, 94, 4), (92, 96, 5), (104, 95, 5.4), (116, 94, 4.2), (98, 91, 3.6), (110, 91, 3.4)])
b += ''.join(f'<path d="M{x} {y} q5 -3 10 0 q5 3 10 0" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".9"/>' for x, y in [(50, 102), (128, 104), (84, 107)])
b += rock(24, 104, .7) + rock(176, 104, .7) + bush(-30, 98, .9) + bush(232, 98, .9)
nen('thac', b)
# inside the cave, behind the waterfall
b = f'<rect x="-400" y="-300" width="1000" height="700" fill="#4A4063"/>'
b += f'<path d="M-400 -300 H600 V40 Q520 60 470 30 Q430 70 380 34 Q330 66 290 30 Q250 58 214 26 Q180 54 150 22 Q110 50 80 20 Q50 46 20 22 Q-10 52 -40 28 Q-90 60 -130 30 Q-180 66 -240 34 Q-300 60 -400 36Z" fill="#332B47" {S()}/>'
b += f'<g class="bg-far">' + ''.join(f'<path d="M{x} 96 Q{x+w*.2} {96-h} {x+w*.5} {96-h*1.05} Q{x+w*.8} {96-h} {x+w} 96Z" fill="#5C5078" stroke="#3C3352" stroke-width="1"/>' for x, w, h in [(-200, 90, 40), (-90, 60, 28), (84, 70, 36), (160, 60, 28), (260, 100, 44)]) + '</g>'
# the way in: daylight and the back of the falling water
b += f'<path d="M6 96 V42 Q6 10 36 10 Q66 10 66 42 V96Z" fill="#BFEAFB" {S()}/>' + ''.join(f'<path d="M{x+70} {y+4} V{y+4+h}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".95"/>' for x, y, h in [(-54, 20, 30), (-44, 12, 44), (-32, 22, 36), (-20, 12, 40), (-10, 24, 30), (-48, 62, 22), (-26, 64, 20), (-12, 60, 24)])
b += ground(96, '#B8A58E', '#A8947C')
b += ''.join(f'<path d="M{x} {y} l{s} {-s*2.4} l{s} {s*2.4}z" fill="{c}" {S(1.3)}/><path d="M{x+s*.9} {y-s*.4} l{s*.4} {-s*1.2}" stroke="#E6FFFA" stroke-width="1" stroke-linecap="round"/>' for x, y, s, c in [(150, 96, 5, '#57D6C2'), (160, 96, 3.4, '#8BE8DA'), (228, 96, 4.4, '#57D6C2'), (60, 96, 3.6, '#8BE8DA')])
b += ''.join(f'<ellipse cx="{x}" cy="{y}" rx="7" ry="1.6" fill="#9C8870"/>' for x, y in [(40, 112), (120, 124), (200, 110), (-20, 128), (260, 130)])
nen('hang', b)
do('la-giot', 40, 44, f'<path d="M4 14 Q20 -6 38 12 Q24 26 4 14Z" fill="#35B27F" {S(1.8)}/><path d="M8 14 Q20 9 34 12" stroke="{PL}" stroke-width="1" fill="none"/><path d="M20 26 Q14 35 20 39 Q26 35 20 26Z" fill="{WATER2}" {S(1.5)}/><circle cx="20" cy="42.4" r="1.2" fill="{WATER2}"/>')
do('chim', 40, 34, f'<path d="M6 20 Q4 8 16 8 Q22 0 30 6 Q36 10 33 18 Q32 28 20 29 Q8 29 6 20Z" fill="#7FC8F8" {S(1.8)}/><path d="M10 20 Q16 14 22 20 Q16 26 10 20Z" fill="#4A9BDB" {S(1.3)}/><path d="M33 12 L40 14 L33 17Z" fill="#FFB33B" {S(1.3)}/><circle cx="27" cy="11" r="1.7" fill="{PL}"/><path d="M16 29 V33 M22 29 V33" stroke="#FFB33B" stroke-width="1.8" stroke-linecap="round"/><path d="M6 20 L0 24 L7 25Z" fill="#4A9BDB" {S(1.3)}/>')
do('vet-duoi', 90, 30, f'<path d="M4 22 q10 -12 20 0 q10 12 20 0 q10 -12 20 0 q8 9 18 2" fill="none" stroke="#8A735C" stroke-width="5" stroke-linecap="round"/><path d="M4 22 q10 -12 20 0 q10 12 20 0 q10 -12 20 0 q8 9 18 2" fill="none" stroke="#9C8870" stroke-width="2" stroke-linecap="round"/>' + toes3(20, 6, .22, '#8A735C') + toes3(52, 5, .22, '#8A735C') + toes3(78, 8, .22, '#8A735C'))
do('da-hang', 60, 40, f'<path d="M4 40 Q0 20 14 12 Q26 0 40 8 Q56 12 56 40Z" fill="#6A5E86" {S(2)}/><path d="M14 16 q8 -6 18 -3" stroke="#8D82A8" stroke-width="2" fill="none" stroke-linecap="round"/>')
do('bung-reo', 30, 30, f'<path d="M4 15 q4 -8 8 0 q4 8 8 0 q3 -6 6 -2" fill="none" stroke="#FF8A3D" stroke-width="2.8" stroke-linecap="round"/><path d="M6 24 q3 -5 6 0 q3 5 6 0" fill="none" stroke="#FFB33B" stroke-width="2.2" stroke-linecap="round"/><path d="M8 7 q3 -4 6 0 q3 4 6 0" fill="none" stroke="#FFB33B" stroke-width="2.2" stroke-linecap="round"/>')

# ================================================================== MÀN 8 · Chòi ngắm
def choi_ngam(sunset=False):
    b = sky('#FFC98A' if sunset else '#7FD0F5')
    if sunset: b += f'<rect x="-400" y="-300" width="1000" height="330" fill="#FF9F7A" opacity=".55"/><circle cx="150" cy="78" r="13" fill="#FFE27A" {S()}/>' + cloud(20, 14, .8, '#FFE3D0') + cloud(-110, 26, .7, '#FFE3D0') + cloud(236, 20, .8, '#FFE3D0')
    else: b += cloud(14, 10, .9) + cloud(138, 22, .7) + cloud(-120, 20, .8) + cloud(246, 12, .8) + sun(172, 20, 8)
    c1, c2, c3 = ('#C9B99A', '#B5A98E', '#9FB08A') if sunset else ('#BFE8CF', '#A5DDBB', '#8FD3A6')
    b += f'<g class="bg-far"><path d="M-400 96 Q-280 70 -180 88 Q-90 64 0 84 Q80 62 160 86 Q250 66 340 88 Q460 72 600 94 V300 H-400Z" fill="{c1}" {FAR}/><path d="M-400 104 Q-250 86 -120 100 Q-20 84 80 100 Q180 86 280 100 Q400 88 600 102 V300 H-400Z" fill="{c2}" {FAR}/>'
    b += ''.join(pine(x, y, s, c3, True) for x, y, s in [(-150, 98, .35), (-120, 100, .3), (-40, 96, .35), (40, 100, .3), (120, 98, .35), (230, 100, .3), (290, 98, .35)])
    # the playground far below, very small
    b += f'<path d="M64 99 h10 v-5 h-10z" fill="#F3C2CF" {FAR}/><path d="M78 99 l3 -7 l3 7" fill="none" stroke="#C9A6B8" stroke-width="1"/><path d="M52 100 q6 -4 12 0" fill="none" stroke="#fff" stroke-width="1.4"/></g>'
    # the deck: rail and floor
    b += f'<rect x="-400" y="108" width="1000" height="240" fill="{WOOD3}"/>' + ''.join(f'<path d="M-400 {y} H600" stroke="{WOOD}" stroke-width="1.4"/>' for y in (118, 130)) + ''.join(f'<path d="M{x} 108 V118 M{x+50} 118 V130 M{x+20} 130 V142" stroke="{WOOD}" stroke-width="1.4"/>' for x in range(-380, 600, 100))
    b += ''.join(f'<rect x="{x}" y="76" width="6" height="33" rx="2" fill="{WOOD2}" {S(1.5)}/>' for x in range(-394, 600, 44))
    b += f'<rect x="-400" y="72" width="1000" height="6" rx="2" fill="{WOOD}" {S(1.5)}/><rect x="-400" y="90" width="1000" height="3.6" fill="{WOOD}" {S(1.2)}/><path d="M-400 108 H600" {S()}/>'
    return b
nen('choi-ngam', choi_ngam()); nen('choi-ngam-chieu', choi_ngam(True))
def dinh_doi(sunset=False):
    b = sky('#FFC98A' if sunset else '#8ED6F7')
    if sunset: b += f'<rect x="-400" y="-300" width="1000" height="340" fill="#FF9F7A" opacity=".55"/><circle cx="170" cy="62" r="15" fill="#FFE27A" {S()}/>' + cloud(6, 10, .8, '#FFE3D0') + cloud(-120, 22, .7, '#FFE3D0') + cloud(236, 14, .8, '#FFE3D0')
    else: b += cloud(-10, 6, .8) + cloud(150, 14, .7) + cloud(-130, 16, .8) + cloud(250, 8, .8)
    b += f'<g class="bg-far"><path d="M-400 78 Q-260 54 -150 70 Q-60 50 30 68 Q130 48 230 68 Q340 52 600 76 V300 H-400Z" fill="{"#E3B98F" if sunset else "#C7EBD4"}" {FAR}/></g>'
    g1, g2 = ('#86C98F', '#79BD83') if sunset else ('#93E0A6', '#80D896')
    b += f'<path d="M-400 96 Q100 52 600 96 V340 H-400Z" fill="{g1}" {S()}/><path d="M-400 120 Q100 84 600 120 V340 H-400Z" fill="{g2}" opacity=".7"/>'
    b += ''.join(flower(x, y, c, s) for x, y, c, s in [(-60, 116, '#FF8FB1', 1.1), (-24, 130, '#FFD21F', 1.2), (228, 118, '#fff', 1.1), (252, 132, '#FF8FB1', 1.2), (-100, 134, '#fff', 1.2)])
    return b
nen('dinh-doi', dinh_doi()); nen('dinh-doi-chieu', dinh_doi(True))
do('cay-to', 100, 120, f'<path d="M40 120 Q44 92 40 70 H60 Q56 92 60 120Z" fill="#9B6A45" {S(2.2)}/><path d="M46 112 V84 M54 100 V78" stroke="#B5845C" stroke-width="2" stroke-linecap="round"/><path d="M50 4 Q74 0 80 20 Q98 28 92 48 Q96 68 74 72 Q60 82 46 74 Q24 80 14 62 Q-2 50 10 32 Q8 10 30 10 Q38 2 50 4Z" fill="#2FA877" {S(2.4)}/><path d="M24 26 q6 -10 18 -10" stroke="#7FE6B4" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M60 40 q8 2 10 10 M30 50 q6 0 9 6" stroke="#23875F" stroke-width="2" fill="none" stroke-linecap="round"/>')
do('da-to', 60, 44, f'<path d="M4 44 Q-2 22 12 12 Q26 -2 42 8 Q60 14 56 44Z" fill="{ROCK}" {S(2.2)}/><path d="M14 16 q9 -7 20 -3" stroke="{ROCK3}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M36 30 q6 2 8 8" stroke="{ROCK2}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M6 40 q4 -6 10 -2 q4 -5 9 0" fill="#58B592" {S(1.2)}/>')
do('chuong', 50, 60, f'<rect x="22" y="2" width="6" height="12" rx="2" fill="{WOOD2}" {S(1.8)}/><path d="M8 44 Q10 14 25 14 Q40 14 42 44 L46 50 H4Z" fill="#FFD21F" {S(2.2)}/><path d="M15 38 q1 -14 8 -18" stroke="#FFF1A8" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="25" cy="54" r="4.4" fill="#D99A00" {S(1.8)}/>')
# looking through the binoculars: the dark round frame (covers the whole page)
do('kinh-nhin', 200, 140, f'<path fill-rule="evenodd" d="M-400 -300 H600 V440 H-400Z M34 70 A46 46 0 0 1 100 37.9 A46 46 0 0 1 166 70 A46 46 0 0 1 100 102.1 A46 46 0 0 1 34 70Z" fill="#231A33"/><path d="M34 70 A46 46 0 0 1 100 37.9 A46 46 0 0 1 166 70 A46 46 0 0 1 100 102.1 A46 46 0 0 1 34 70Z" fill="none" stroke="{PL}" stroke-width="3"/>')
do('mat-to', 100, 100, f'<circle cx="50" cy="50" r="48" fill="#58C06B" {S(2.4)}/>' + ''.join(f'<path d="M{50+math.cos(a)*30:.1f} {50+math.sin(a)*30:.1f} L{50+math.cos(a)*44:.1f} {50+math.sin(a)*44:.1f}" stroke="#3E9E52" stroke-width="3" stroke-linecap="round"/>' for a in [k*math.pi/8 for k in range(16)]) + f'<circle cx="50" cy="50" r="30" fill="#fff" {S(2.4)}/><circle cx="50" cy="50" r="17" fill="{PL}"/><circle cx="57" cy="43" r="6" fill="#fff"/><circle cx="44" cy="57" r="2.6" fill="#fff"/>')
do('ke-ong-nhom', 44, 60, f'<path d="M22 22 L8 58 M22 22 L36 58 M22 22 V58" stroke="{PL}" stroke-width="4.6" stroke-linecap="round"/><path d="M22 22 L8 58 M22 22 L36 58 M22 22 V58" stroke="{WOOD}" stroke-width="2.4" stroke-linecap="round"/><rect x="4" y="8" width="36" height="14" rx="6" fill="#4B4560" {S(2)}/><circle cx="40" cy="15" r="6.6" fill="#DDF4FF" {S(2)}/><rect x="0" y="11" width="6" height="8" rx="2" fill="#6A6382" {S(1.6)}/>')
do('cau-thang', 60, 60, ''.join(f'<rect x="{6+i*9}" y="{48-i*9}" width="{48-i*9}" height="9" fill="{WOOD3}" {S(1.8)}/>' for i in range(5)))

# ================================================================== MÀN 9 · Gặp Pip
do('la-dia', 50, 20, f'<path d="M2 10 Q14 -2 30 2 Q44 4 48 10 Q40 18 24 18 Q8 18 2 10Z" fill="#58C06B" {S(1.8)}/><path d="M6 10 Q24 6 44 10" stroke="{PL}" stroke-width="1" fill="none"/>')
do('pip-ngoi', 120, 118, pip(mouth='open', arms='up') + f'<path d="M20 112 q40 8 80 0" fill="none" stroke="#2A8060" stroke-width="2" stroke-linecap="round" opacity=".5"/>')
do('trang-so-pip', 120, 90, f'<path d="M4 10 Q32 0 60 10 Q88 0 116 10 V84 Q88 74 60 84 Q32 74 4 84Z" fill="#fff" {S(2.4)}/><path d="M60 10 V84" {S(2)}/>' + toes3(22, 28, .55, '#B48A4E') + toes3(42, 52, .4, '#4A9BDB') + f'<g transform="translate(14 54) scale(.4)"><path d="M20 4 q-11 0 -10 12 q1 12 10 12 q9 0 10 -12 q1 -12 -10 -12z" fill="#7A5636"/></g>' + f'<g transform="translate(66 12) scale(.42)">{pip(mouth="open", arms="wave")}</g>' + f'<path d="M12 74 h34 M72 70 h34 M72 76 h22" stroke="#C9BBD2" stroke-width="2" stroke-linecap="round"/>')

# ================================================================== MÀN 10 · Đêm hội ở Sân chơi
def lantern(c, c2):
    return f'<path d="M15 0 V6" stroke="{PL}" stroke-width="1.6"/><rect x="9" y="5" width="12" height="4" rx="1.4" fill="{PL}"/><path d="M6 9 H24 Q30 22 24 35 H6 Q0 22 6 9Z" fill="{c}" {S(1.8)}/><path d="M11 10 Q7 22 11 34 M19 10 Q23 22 19 34 M15 9 V35" stroke="{c2}" stroke-width="1.3" fill="none"/><rect x="9" y="35" width="12" height="3.6" rx="1.2" fill="{PL}"/><path d="M15 39 V46" stroke="#FFD21F" stroke-width="2" stroke-linecap="round"/>'
do('den-long', 30, 48, lantern('#FF8A3D', '#D9691F')); do('den-long-hong', 30, 48, lantern('#FF7FA5', '#D9547D')); do('den-long-vang', 30, 48, lantern('#FFD21F', '#D99A00'))
do('trong', 50, 44, f'<path d="M6 12 V32 Q25 42 44 32 V12Z" fill="#E8484F" {S(2.2)}/><path d="M6 14 L16 34 L25 16 L34 34 L44 14" fill="none" stroke="#FFD21F" stroke-width="2"/><ellipse cx="25" cy="12" rx="19" ry="6" fill="#FFF3D6" {S(2.2)}/><path d="M34 2 L26 11" stroke="{PL}" stroke-width="4.6" stroke-linecap="round"/><path d="M34 2 L26 11" stroke="{WOOD}" stroke-width="2.2" stroke-linecap="round"/>')
do('banh', 30, 34, f'<path d="M5 18 H25 L22 32 H8Z" fill="#7FC8F8" {S(1.8)}/><path d="M9 19 L11 31 M15 19 V31 M21 19 L19 31" stroke="#4A9BDB" stroke-width="1.4"/><path d="M3 18 Q2 8 10 8 Q13 1 20 7 Q28 8 27 18Z" fill="#FFB8CC" {S(1.8)}/><circle cx="15" cy="4.4" r="3.2" fill="#E8484F" {S(1.3)}/>')
do('ban-tiec', 110, 44, f'<rect x="10" y="12" width="8" height="32" rx="2" fill="{WOOD2}" {S(1.8)}/><rect x="92" y="12" width="8" height="32" rx="2" fill="{WOOD2}" {S(1.8)}/><rect x="2" y="2" width="106" height="11" rx="4" fill="{WOOD3}" {S(2)}/><path d="M6 13 Q14 22 22 13 Q30 22 38 13 Q46 22 54 13 Q62 22 70 13 Q78 22 86 13 Q94 22 104 13" fill="#FF7FA5" {S(1.4)}/>')
do('mu-tiec', 30, 36, f'<path d="M15 2 L27 33 H3Z" fill="#7FC8F8" {S(1.8)}/><path d="M11 13 L20 16 M8 22 L23 25" stroke="#FFD21F" stroke-width="2.4"/><circle cx="15" cy="3" r="3.2" fill="#FF7FA5" {S(1.3)}/>')
_hat = f'<g transform="translate(64 -14) rotate(8 15 30) scale(.9)"><path d="M15 2 L27 33 H3Z" fill="#7FC8F8" {S(2)}/><path d="M11 13 L20 16 M8 22 L23 25" stroke="#FFD21F" stroke-width="2.4"/><circle cx="15" cy="3" r="3.2" fill="#FF7FA5" {S(1.4)}/></g>'
put('do/pip-tiec', '0 -16 120 134', pip(mouth='open', arms='up') + _hat)
put('do/pip-tiec-ngu', '0 -16 120 134', pip(eyes='closed') + _hat + f'<text x="102" y="20" font-family="Nunito,sans-serif" font-weight="900" font-size="12" fill="#fff" stroke="{PL}" stroke-width=".6">z</text><text x="110" y="9" font-family="Nunito,sans-serif" font-weight="900" font-size="9" fill="#fff" stroke="{PL}" stroke-width=".6">z</text>')
do('anh-hoi', 80, 80, f'<rect x="4" y="4" width="72" height="72" rx="4" fill="#fff" {S(2.2)}/><rect x="10" y="10" width="60" height="46" fill="#2E3A73" {S(1.6)}/><g transform="translate(22 14) scale(.34)">{pip(mouth="open", arms="wave")}</g>' + ''.join(f'<circle cx="{x}" cy="{y}" r="2.2" fill="{c}" stroke="{PL}" stroke-width=".7"/>' for x, y, c in [(16, 16, '#FFD21F'), (28, 14, '#FF7FA5'), (52, 14, '#7FC8F8'), (64, 17, '#FFD21F')]) + f'<path d="M34 62 c-3 -4 -9 -1 -6 4 l6 6 l6 -6 c3 -5 -3 -8 -6 -4z" fill="#E8484F" {S(1.4)}/><path d="M46 66 h20" stroke="#C9BBD2" stroke-width="2.4" stroke-linecap="round"/>')
do('phao-hoa', 60, 60, ''.join(f'<path d="M{30+math.cos(a)*8:.1f} {30+math.sin(a)*8:.1f} L{30+math.cos(a)*26:.1f} {30+math.sin(a)*26:.1f}" stroke="{c}" stroke-width="3" stroke-linecap="round"/><circle cx="{30+math.cos(a)*28:.1f}" cy="{30+math.sin(a)*28:.1f}" r="2" fill="{c}"/>' for a, c in [(k*math.pi/6, ['#FFD21F', '#FF7FA5', '#7FE6B4', '#7FC8F8'][k % 4]) for k in range(12)]))
do('coc-nong', 40, 50, f'<path d="M12 18 q-5 -5 0 -9 q5 -4 0 -8 M22 18 q-5 -5 0 -9 q5 -4 0 -8" fill="none" stroke="#FF8A3D" stroke-width="2.4" stroke-linecap="round" opacity=".9"/><path d="M4 22 H30 V40 Q30 48 22 48 H12 Q4 48 4 40Z" fill="#fff" {S(2)}/><path d="M30 28 Q39 28 38 35 Q37 41 30 40" fill="none" {S(2)}/><ellipse cx="17" cy="22" rx="13" ry="3.4" fill="#8A5A3A" {S(1.8)}/>')
do('kem', 34, 52, f'<path d="M8 26 H26 L17 50Z" fill="#F2C078" {S(2)}/><path d="M11 30 L22 38 M23 30 L13 38" stroke="#C98F56" stroke-width="1.3"/><circle cx="17" cy="16" r="12" fill="#BEE7FA" {S(2)}/><path d="M6 20 q3 6 7 3 q4 5 8 0 q4 4 7 -3" fill="#BEE7FA" {S(1.8)}/><path d="M11 11 q3 -5 8 -5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>')
do('bong-bay', 34, 56, f'<path d="M17 36 q-4 8 2 12 q-5 3 -1 8" fill="none" stroke="{PL}" stroke-width="1.3"/><path d="M17 2 Q32 2 32 18 Q32 32 17 36 Q2 32 2 18 Q2 2 17 2Z" fill="#FF7FA5" {S(2)}/><path d="M14 36 h6 l-3 4z" fill="#FF7FA5" {S(1.3)}/><path d="M9 12 q3 -6 9 -6" stroke="#FFD0DF" stroke-width="2.6" fill="none" stroke-linecap="round"/>')
do('co-vuong', 30, 30, f'<rect x="3" y="3" width="24" height="24" fill="#7FC8F8" {S(2)}/>')
do('co-tam-giac', 30, 30, f'<path d="M3 4 H27 L15 27Z" fill="#FFD21F" {S(2)}/>')
do('co-tron', 30, 30, f'<circle cx="15" cy="15" r="12" fill="#FF7FA5" {S(2)}/>')
do('heo', 50, 40, f'<ellipse cx="24" cy="24" rx="19" ry="13" fill="#FFB8CC" {S(2)}/><path d="M12 13 L9 5 L18 10Z" fill="#FF8FB1" {S(1.6)}/><path d="M30 12 L34 4 L38 13Z" fill="#FF8FB1" {S(1.6)}/><ellipse cx="38" cy="24" rx="7" ry="5.4" fill="#FF8FB1" {S(1.8)}/><circle cx="36" cy="24" r="1.3" fill="{PL}"/><circle cx="40.4" cy="24" r="1.3" fill="{PL}"/><circle cx="29" cy="18" r="1.7" fill="{PL}"/><path d="M14 36 V39 M22 37 V40 M30 36 V39" stroke="{PL}" stroke-width="3" stroke-linecap="round"/><path d="M5 22 q-5 -3 -2 -7 q3 -2 3 2" fill="none" {S(1.6)}/>')

# ---- more small things for Màn 6–10
do('khay', 60, 18, f'<path d="M3 3 H57 L52 16 H8Z" fill="#E2B27C" {S(1.8)}/><path d="M6 8 H54 M8 12.4 H52" stroke="#B5733E" stroke-width="1.2"/>' + ''.join(f'<path d="M{x} 4 L{x+(x-30)*-.08:.1f} 15" stroke="#B5733E" stroke-width="1.1"/>' for x in range(12, 54, 8)))
do('pip-lung', 60, 36, f'<path d="M4 36 Q4 10 30 10 Q56 10 56 36Z" fill="{PB}" {S(2.2)}/>' + ''.join(f'<path d="M{x} {y} l5 -10 l5 10z" fill="{PT}" {S(1.8)}/>' for x, y in [(12, 17), (25, 12), (38, 17)]) + ''.join(f'<circle cx="{x}" cy="{y}" r="2.4" fill="{PT}"/>' for x, y in [(18, 26), (34, 24), (44, 30)]))
do('pip-duoi', 50, 30, f'<path d="M50 28 Q22 32 4 8 Q26 18 50 12Z" fill="{PB}" {S(2.2)}/>' + ''.join(f'<path d="M{x} {y} l-3 -9 l9 3z" fill="{PT}" {S(1.6)}/>' for x, y in [(20, 15), (34, 14)]))
def blob(c): return f'<path d="M6 16 Q2 4 14 4 Q22 -2 30 6 Q40 8 36 20 Q38 32 24 32 Q12 36 8 26 Q4 22 6 16Z" fill="{c}" {S(2)}/><path d="M12 12 q4 -5 10 -4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>'
do('mau-cam', 40, 36, blob('#FF8A3D')); do('mau-xanh', 40, 36, blob('#4A9BDB')); do('mau-hong', 40, 36, blob('#FF7FA5'))
do('la-cam', 30, 22, f'<path d="M2 16 Q10 0 28 4 Q24 20 2 16Z" fill="#FF8A3D" {S(1.6)}/><path d="M5 15 Q14 9 25 6" stroke="{PL}" stroke-width="1" fill="none"/>')
do('hoa-cam', 30, 30, ''.join(f'<ellipse cx="{15+math.cos(a)*7.4:.1f}" cy="{15+math.sin(a)*7.4:.1f}" rx="5.4" ry="4.2" transform="rotate({math.degrees(a):.0f} {15+math.cos(a)*7.4:.1f} {15+math.sin(a)*7.4:.1f})" fill="#FF9F4A" {S(1.4)}/>' for a in [k*math.pi/3 for k in range(6)]) + f'<circle cx="15" cy="15" r="4.6" fill="#FFD21F" {S(1.4)}/>')
do('ca-rot', 30, 44, f'<path d="M15 10 q-6 -8 -9 -2 M15 10 q0 -10 4 -8 M15 10 q7 -7 9 -1" fill="none" stroke="{PL}" stroke-width="4.4" stroke-linecap="round"/><path d="M15 10 q-6 -8 -9 -2 M15 10 q0 -10 4 -8 M15 10 q7 -7 9 -1" fill="none" stroke="#35B27F" stroke-width="2.2" stroke-linecap="round"/><path d="M7 12 Q15 6 23 12 Q21 32 15 42 Q9 32 7 12Z" fill="#FF8A3D" {S(1.8)}/><path d="M10 20 h5 M14 28 h5" stroke="#D9691F" stroke-width="1.4" stroke-linecap="round"/>')
