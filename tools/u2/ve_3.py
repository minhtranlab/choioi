"""Lượt sửa 24/12 theo góp ý của Minh: nền và đồ vật vẽ lại cho đúng vật lý, không thứ gì đè lên thứ khác.
File này chạy sau ve_1.py và ve_2.py nên hình ở đây thay hình cùng tên ở hai file kia. Chạy qua tools/u2/ve.py.

LUẬT NỀN (mọi nền của Unit 2):
  · dải trên (y < 40): chỉ có trời (hoặc tán lá, vòm hang) và một đám mây ở góc trái. Để dành cho thẻ chọn, nhãn từ, ô số.
  · dải giữa (y 40–88): cảnh xa, nhạt. Hàng rào, lan can nằm sát đường chân trời (y 74–90).
  · dải dưới (y 88–140): chỗ chơi. Nền không vẽ đồ vật nào ở đây; các bạn và đồ vật của trang đứng ở đây.
  · không vẽ thứ gì đè lên thứ khác; thứ gì cũng tì lên một thứ đỡ nó (đất, nước, cành cây, cọc).
  · cảnh cận (một bạn thật to, một đồ vật thật to) dùng nền '-tron': chỉ trời và đất."""
from ve import *
import math
WATER, WATER2, WATER3 = '#6CC7F2', '#A9E0F8', '#8FD6F6'
def cloud_tl(c='#fff'): return cloud(-16, 6, .8, c) + cloud(-130, 14, .8, c) + cloud(262, 10, .8, c)
def far_band(c='#BFE8CF', pc='#8ACFA8', y=88, pines=((-60, 70, .4), (26, 72, .36), (58, 68, .4), (150, 70, .36), (182, 67, .4), (250, 72, .36)), extra=''):
    return f'<g class="bg-far"><path d="M-400 {y} V{y-16} Q-300 {y-30} -200 {y-18} Q-100 {y-30} 0 {y-18} Q60 {y-28} 110 {y-18} Q170 {y-30} 230 {y-18} Q320 {y-30} 600 {y-16} V{y}Z" fill="{c}" {FAR}/>' + ''.join(pine(x, yy, sc, pc, True) for x, yy, sc in pines) + extra + '</g>'
def ripple(x, y, op=.85): return f'<path d="M{x} {y} q5 -3 10 0 q5 3 10 0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="{op}"/>'

# ================================================================== MÀN 1 · Bờ suối
def bo_suoi(mirror=False):
    riv = f'<path d="M116 88 Q104 110 94 140 L60 340 H240 L192 140 Q176 110 160 88Z" fill="{WATER}" {S()}/>' + ''.join(ripple(x, y) for x, y in [(128, 94), (112, 106), (150, 104), (104, 134), (160, 135)])
    if mirror: riv = f'<g transform="translate(200 0) scale(-1 1)">{riv}</g>'
    return sky() + cloud_tl() + far_band() + lawn(88) + riv
nen('bo-suoi', bo_suoi()); nen('bo-suoi-kia', bo_suoi(True))
# cảnh cận: nhìn ngang qua suối, nước rộng gần hết khung, hai mép bờ ở hai bên, bờ xa là một dải cỏ
nen('bo-suoi-gan', sky() + cloud_tl() + far_band(y=80) + lawn(80) + f'<path d="M14 106 L-8 160 H208 L186 106Z" fill="{WATER}" {S()}/>' + ''.join(ripple(x, y) for x, y in [(30, 110), (90, 109), (150, 111), (20, 135), (80, 136), (140, 135)]))
# viên đá nằm trong nước: nửa dưới chìm, quanh đá có vòng sóng
do('da-buoc', 34, 18, f'<ellipse cx="17" cy="12.6" rx="16.4" ry="4.8" fill="{WATER2}"/><path d="M2.6 13.6 q3.4 2.6 7 1.4 M24.4 15 q3.6 1.2 7 -1.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
   f'<path d="M4 11 Q4 15.6 17 15.6 Q30 15.6 30 11Z" fill="#8E889F" {S(1.5)}/><ellipse cx="17" cy="8.4" rx="13" ry="5" fill="#C9C4D6" {S(1.5)}/><path d="M9 6.6 q4 -2 9 -1.6" stroke="#EEEAF5" stroke-width="1.5" fill="none" stroke-linecap="round"/>')
# viên đá còn nằm trên bờ (chưa đặt xuống nước)
do('da-kho', 30, 14, f'<ellipse cx="15" cy="12.4" rx="13" ry="1.6" fill="#3A1B49" opacity=".14"/><path d="M2 8 Q2 12.4 15 12.4 Q28 12.4 28 8Z" fill="#8E889F" {S(1.5)}/><ellipse cx="15" cy="6.4" rx="13" ry="5" fill="#C9C4D6" {S(1.5)}/><path d="M7 4.6 q4 -2 9 -1.6" stroke="#EEEAF5" stroke-width="1.5" fill="none" stroke-linecap="round"/>')
# nước ngập tới đầu gối (cảnh cận Lam lội suối): một dải nước che phần chân ở dưới mặt nước
do('nuoc-suoi', 200, 16, f'<rect x="-200" y="3" width="600" height="80" fill="{WATER}" opacity=".86"/><path d="M-200 3 H400" stroke="#fff" stroke-width="2" opacity=".9"/>' + ''.join(ripple(x, 9) for x in (20, 150)))
do('da-buoc-to', 34, 23, f'<ellipse cx="17" cy="17.4" rx="16.6" ry="5.2" fill="{WATER2}"/><path d="M2.4 18.6 q3.4 2.6 7 1.4 M24.6 20 q3.6 1.2 7 -1.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
   f'<path d="M3.4 13 Q3.4 20.4 17 20.4 Q30.6 20.4 30.6 13Z" fill="#8E889F" {S(1.5)}/><ellipse cx="17" cy="10" rx="13.6" ry="7.6" fill="#C9C4D6" {S(1.5)}/><path d="M8 6.4 q4 -2.4 9 -2" stroke="#EEEAF5" stroke-width="1.5" fill="none" stroke-linecap="round"/>')

# ================================================================== MÀN 2 · Rừng (bỏ hai bụi cây đè lên gốc cây; lối mòn là màu đất, không có đồ vật)
def rung():
    b = sky('#DDF5E4')
    b += '<g class="bg-far">' + ''.join(f'<rect x="{x}" y="-40" width="{w}" height="130" fill="#C4E3CC" stroke="#A9CDB6" stroke-width="1"/>' for x, w in [(-180, 12), (-120, 9), (-70, 12), (40, 8), (74, 10), (118, 8), (150, 11), (236, 10), (290, 12), (350, 9)]) + '<path d="M-400 -300 H600 V30 Q500 44 400 30 Q300 46 200 30 Q100 48 0 30 Q-100 46 -200 30 Q-300 44 -400 30Z" fill="#B5DEC2"/></g>'
    b += ground(86, '#A9DB93', '#97D184') + '<path d="M-400 108 Q-100 96 100 106 T600 102 V340 H-400Z" fill="#E3C99A"/>'
    for x, w in [(-30, 24), (206, 24), (-150, 22), (320, 24)]:
        b += f'<rect x="{x}" y="-60" width="{w}" height="150" fill="#9B6A45" {S()}/><path d="M{x+6} -40 V80 M{x+w-8} -20 V60" stroke="#B5845C" stroke-width="2" stroke-linecap="round"/>'
    b += f'<path d="M-400 -300 H600 V8 Q520 22 440 8 Q360 24 280 8 Q240 20 196 6 H4 Q-40 20 -80 8 Q-160 24 -240 8 Q-320 22 -400 8Z" fill="#2FA877" {S()}/>'
    return b
nen('rung', rung())

# ================================================================== MÀN 3 · Cổng gỗ cũ (bỏ hàng thông đứng sau hàng rào; chỗ hở của hàng rào vừa đúng cái cổng)
def hang_rao(plain=False):
    b = sky('#CFEFFB') + cloud_tl()
    if not plain: b += far_band('#B5DEC2', '#9FD3B0')
    b += ground(88, '#A9DB93', '#97D184') + '<path d="M70 88 Q60 110 30 140 L-10 340 H210 L170 140 Q140 110 130 88Z" fill="#E3C99A"/>'
    if plain: return b
    for x in list(range(-400, 60, 12)) + list(range(134, 600, 12)):
        b += f'<path d="M{x} 92 V52 L{x+5} 45 L{x+10} 52 V92Z" fill="{WOOD}" {S(1.3)}/>'
    b += f'<path d="M-400 64 H66 M-400 82 H66 M132 64 H600 M132 82 H600" stroke="{WOOD2}" stroke-width="3"/><path d="M-400 62.5 H66 M132 62.5 H600 M-400 83.5 H66 M132 83.5 H600" {S(1)}/>'
    return b
nen('hang-rao', hang_rao()); nen('hang-rao-tron', hang_rao(True))
# cái khay gỗ sâu lòng (xếp đồ sần, đồ trơn)
do('khay', 68, 22, f'<ellipse cx="34" cy="19.6" rx="31" ry="2" fill="#3A1B49" opacity=".14"/><path d="M3 6 H65 L59 19 H9Z" fill="#E2B27C" {S(1.8)}/><path d="M7 9.4 H61" stroke="#B5733E" stroke-width="1.4"/><path d="M3 6 H65" stroke="#F6DDB8" stroke-width="1.6" stroke-linecap="round"/>')

# ================================================================== MÀN 4 · Cầu dây (hai bờ rộng cho cả đội đứng; mặt cầu ngang bằng mặt bờ; cọc cắm vào bờ)
CLIFF = '#C9B79A'
def cau_day(x0=66, x1=134, kind='rong'):
    m = (x0 + x1) / 2; hw = (x1 - x0) / 2; G = 96
    b = sky() + cloud_tl() + far_band(y=88)
    if kind == 'tron':     # cảnh cận: trời, nước ở xa, mặt cầu chạy ngang dưới chân (y = 129.4)
        b += f'<rect x="-400" y="88" width="1000" height="260" fill="{WATER}"/><path d="M-400 88 H600" {S()}/>' + ''.join(ripple(x, y) for x, y in [(20, 98), (150, 102), (84, 110)])
        b += f'<path d="M-400 129.4 H600" stroke="{PL}" stroke-width="3" stroke-linecap="round"/>' + ''.join(f'<rect x="{x}" y="126" width="19" height="7" rx="1.8" fill="{WOOD3}" {S(1.5)}/>' for x in range(-394, 600, 21))
        return b
    b += f'<rect x="-400" y="88" width="1000" height="260" fill="{WATER}"/><path d="M-400 88 H600" {S()}/>' + ''.join(ripple(x, y) for x, y in [(m - 24, 118), (m + 4, 130), (m - 6, 108)])
    if kind == 'rong':
        b += f'<path d="M-400 {G} H{x0} V340 H-400Z" fill="{CLIFF}" {S()}/><path d="M{x1} {G} H600 V340 H{x1}Z" fill="{CLIFF}" {S()}/>'
        b += f'<path d="M-400 {G-5} H{x0-3} Q{x0+3} {G-4} {x0} {G+3} H-400Z" fill="#8FE0A6" {S()}/><path d="M600 {G-5} H{x1+3} Q{x1-3} {G-4} {x1} {G+3} H600Z" fill="#8FE0A6" {S()}/>'
        b += ''.join(f'<path d="M{x} {G+10} l-3 9 M{x+9} {G+16} l-3 10" stroke="#A8957A" stroke-width="1.6" stroke-linecap="round"/>' for x in (x0 - 52, x0 - 24, x1 + 14, x1 + 42))
        b += f'<g transform="translate({m} 132) scale(.62)">{rock(0, 0, 1)}</g>'      # hòn đá giữa suối, dưới gầm cầu (chỗ Polly trốn)
    b += f'<path d="M{x0-2} 70 Q{m} 92 {x1+2} 70" fill="none" stroke="{PL}" stroke-width="3.4" stroke-linecap="round"/><path d="M{x0-2} 70 Q{m} 92 {x1+2} 70" fill="none" stroke="#D9B98A" stroke-width="1.8" stroke-linecap="round"/>'
    step = 16 if kind == 'gan' else 9
    b += ''.join(f'<path d="M{x} {70 + (1 - ((x - m) / (hw + 2)) ** 2) * 11:.1f} V{G}" stroke="#B5845C" stroke-width="1.2"/>' for x in range(int(x0) + 8, int(x1) - 4, step))
    b += f'<path d="M{x0} {G} H{x1}" stroke="{PL}" stroke-width="3" stroke-linecap="round"/>'
    b += ''.join(f'<rect x="{x}" y="66" width="8" height="{G-66+5}" rx="2.5" fill="{WOOD2}" {S()}/>' for x in (x0 - 6, x1 - 2))
    return b
nen('cau-day', cau_day()); nen('cau-day-gan', cau_day(2, 198, 'gan')); nen('cau-day-tron', cau_day(kind='tron'))

# ================================================================== MÀN 5 · Bãi cỏ picnic (bỏ hoa và cây ở chỗ chơi)
def bai_co(plain=False):
    b = sky() + cloud_tl()
    if not plain: b += far_band('#C6ECD3', '#9FD9B6')
    return b + lawn(88, '#9BE5AE', '#86DC9E') + ('' if plain else tree(-40, 90, 1.25) + tree(242, 90, 1.2))
nen('bai-co', bai_co()); nen('bai-co-tron', bai_co(True))

# ================================================================== MÀN 6 · Đồi hoa (hoa chỉ còn là những chấm nhỏ trên ngọn đồi xa; chỗ chơi chỉ có cỏ và lối đi)
def doi_hoa(plain=False):
    b = sky() + cloud_tl()
    if not plain:
        b += '<g class="bg-far"><path d="M-80 88 Q40 40 150 58 Q230 70 300 88Z" fill="#A9E2B4" ' + FAR + '/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="1.5" fill="{c}"/>' for x, y, c in [(20, 70, '#FF9FBC'), (38, 62, '#FFE066'), (58, 56, '#FF9FBC'), (76, 62, '#fff'), (92, 54, '#FFE066'), (110, 60, '#FF9FBC'), (128, 66, '#fff'), (146, 62, '#FFE066'), (168, 72, '#FF9FBC'), (190, 76, '#FFE066'), (60, 74, '#fff'), (104, 74, '#FF9FBC'), (140, 78, '#fff'), (210, 80, '#FF9FBC'), (2, 80, '#FFE066'), (240, 84, '#fff')]) + '</g>'
    b += lawn(88, '#96E3A8', '#84DB9A')
    return b + '<path d="M84 88 Q96 102 72 117 Q50 129 60 143 L140 143 Q124 127 128 113 Q132 100 110 88Z" fill="#F1DFB4" opacity=".9"/>'
nen('doi-hoa', doi_hoa()); nen('doi-hoa-tron', doi_hoa(True))

# ================================================================== MÀN 7 · Thác nước và hang
ROCK_, ROCK2_ = '#B9B4C6', '#9D97AF'
def thac(plain=False):
    b = sky() + cloud(-130, 2, .7) + cloud(262, 4, .7)
    b += f'<path d="M-400 90 V22 Q-300 10 -200 20 Q-110 6 -30 18 Q30 4 76 12 H124 Q170 2 226 16 Q300 6 380 20 Q500 10 600 22 V90Z" fill="{ROCK_}" {S()}/>'
    b += ''.join(f'<path d="M{x} {y} q{w/2} -5 {w} 0" fill="none" stroke="{ROCK2_}" stroke-width="1.6" stroke-linecap="round"/>' for x, y, w in [(-160, 40, 50), (-80, 62, 60), (-30, 34, 40), (140, 44, 54), (190, 70, 60), (250, 36, 50), (20, 72, 36), (-230, 66, 44), (320, 58, 50)])
    if not plain:
        b += f'<path d="M78 10 H122 V92 H78Z" fill="{WATER2}" {S()}/>' + ''.join(f'<path d="M{x} {y} V{y+h}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>' for x, y, h in [(84, 16, 30), (92, 30, 44), (100, 14, 36), (108, 34, 40), (116, 18, 30), (88, 62, 22), (104, 60, 24), (114, 58, 26)])
    b += ground(90, '#A9DB93', '#97D184')
    if not plain:   # vũng nước nhỏ dưới chân thác, bọt trắng chỗ nước rơi
        b += f'<ellipse cx="100" cy="95.5" rx="42" ry="7" fill="{WATER}" {S()}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" stroke="{PL}" stroke-width=".8"/>' for x, y, r in [(84, 92.6, 3.2), (92, 93.6, 3.8), (102, 93.2, 4), (112, 92.8, 3.4)]) + ripple(64, 97.5) + ripple(118, 98)
    return b
nen('thac', thac()); nen('thac-tron', thac(True))
def hang():
    b = '<rect x="-400" y="-300" width="1000" height="700" fill="#4A4063"/>'
    b += f'<path d="M-400 -300 H600 V40 Q520 60 470 30 Q430 70 380 34 Q330 66 290 30 Q250 58 214 26 Q180 54 150 22 Q110 50 80 20 Q50 46 20 22 Q-10 52 -40 28 Q-90 60 -130 30 Q-180 66 -240 34 Q-300 60 -400 36Z" fill="#332B47" {S()}/>'
    b += '<g class="bg-far">' + ''.join(f'<path d="M{x} 96 Q{x+w*.2} {96-h} {x+w*.5} {96-h*1.05} Q{x+w*.8} {96-h} {x+w} 96Z" fill="#5C5078" stroke="#3C3352" stroke-width="1"/>' for x, w, h in [(-200, 90, 40), (-90, 60, 28), (84, 60, 34), (260, 100, 44)]) + '</g>'
    b += f'<path d="M-18 96 V48 Q-18 18 10 18 Q38 18 38 48 V96Z" fill="#BFEAFB" {S()}/>' + ''.join(f'<path d="M{x+46} {y+10} V{y+10+h}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".95"/>' for x, y, h in [(-54, 22, 26), (-44, 14, 40), (-32, 22, 34), (-20, 14, 36), (-48, 60, 20), (-26, 62, 18), (-14, 56, 22)])
    b += ground(96, '#B8A58E', '#A8947C')
    b += ''.join(f'<path d="M{x} {y} l{s} {-s*2.4} l{s} {s*2.4}z" fill="{c}" {S(1.3)}/><path d="M{x+s*.9} {y-s*.4} l{s*.4} {-s*1.2}" stroke="#E6FFFA" stroke-width="1" stroke-linecap="round"/>' for x, y, s, c in [(150, 96, 5, '#57D6C2'), (162, 96, 3.4, '#8BE8DA'), (228, 96, 4.4, '#57D6C2'), (-14, 96, 3.6, '#8BE8DA')])
    return b
nen('hang', hang())
# chiếc lá to mọc từ dưới đất, đầu lá nhỏ giọt (tiếng khẽ)
do('la-giot', 40, 64, f'<path d="M9 64 Q5 40 10 17" fill="none" stroke="{PL}" stroke-width="4.2" stroke-linecap="round"/><path d="M9 64 Q5 40 10 17" fill="none" stroke="#2A8060" stroke-width="2.2" stroke-linecap="round"/><path d="M6 18 Q20 -4 38 14 Q24 28 6 18Z" fill="#35B27F" {S(1.8)}/><path d="M10 17 Q22 12 34 14" stroke="{PL}" stroke-width="1" fill="none"/><path d="M33 22 Q28.6 29 33 32 Q37.4 29 33 22Z" fill="{WATER2}" {S(1.4)}/><circle cx="33" cy="38" r="1.3" fill="{WATER2}" stroke="{PL}" stroke-width=".7"/><ellipse cx="33" cy="62.4" rx="4.6" ry="1.3" fill="{WATER2}"/>')

# ================================================================== MÀN 8 · Chòi ngắm (sàn gỗ rộng, vách gỗ thấp ở mép sàn; cảnh xa chỉ ở phía trên vách) và đỉnh đồi
def choi_ngam(sunset=False, plain=False):
    b = sky('#FFC98A' if sunset else '#7FD0F5')
    if sunset: b += f'<rect x="-400" y="-300" width="1000" height="330" fill="#FF9F7A" opacity=".55"/><circle cx="150" cy="54" r="12" fill="#FFE27A" {S()}/>' + cloud_tl('#FFE3D0')
    else: b += cloud(-130, 14, .8, '#fff') + cloud(262, 10, .8, '#fff') + sun(20, 21, 7)   # the sun takes the cloud's corner: cards and the words to say sit in the middle of the sky
    if not plain: b += far_band('#C9B99A' if sunset else '#BFE8CF', '#9FB08A' if sunset else '#8FD3A6', 76, ((-60, 60, .34), (30, 62, .3), (64, 58, .34), (118, 62, .3), (186, 58, .34), (250, 62, .3)))
    b += f'<rect x="-400" y="92" width="1000" height="260" fill="{WOOD3}"/>' + ''.join(f'<path d="M-400 {y} H600" stroke="{WOOD}" stroke-width="1.4"/>' for y in (104, 120)) + ''.join(f'<path d="M{x} 92 V104 M{x+50} 104 V120 M{x+20} 120 V142" stroke="{WOOD}" stroke-width="1.4"/>' for x in range(-380, 600, 100))
    if not plain:
        b += f'<rect x="-400" y="76" width="1000" height="16" fill="{WOOD}" {S(1.5)}/>' + ''.join(f'<path d="M{x} 78 V92" stroke="{WOOD2}" stroke-width="1.3"/>' for x in range(-392, 600, 14))
        b += f'<rect x="-400" y="72" width="1000" height="6" rx="2" fill="{WOOD2}" {S(1.5)}/>'
    return b + f'<path d="M-400 92 H600" {S()}/>'
nen('choi-ngam', choi_ngam()); nen('choi-ngam-chieu', choi_ngam(True)); nen('choi-ngam-tron', choi_ngam(plain=True))
def dinh_doi(sunset=False):
    b = sky('#FFC98A' if sunset else '#8ED6F7')
    if sunset: b += '<rect x="-400" y="-300" width="1000" height="340" fill="#FF9F7A" opacity=".55"/>' + cloud_tl('#FFE3D0')
    else: b += cloud_tl()
    g1, g2 = ('#86C98F', '#79BD83') if sunset else ('#93E0A6', '#80D896')
    return b + f'<path d="M-400 96 Q100 52 600 96 V340 H-400Z" fill="{g1}" {S()}/><path d="M-400 122 Q100 88 600 122 V340 H-400Z" fill="{g2}" opacity=".7"/>'
nen('dinh-doi', dinh_doi()); nen('dinh-doi-chieu', dinh_doi(True))

# ================================================================== PIP (bản vẽ lại ở ve.py): cái lưng và cái đuôi lúc Pip còn nấp, cùng nét với Pip mới
import ve as _ve
do('pip-lung', 60, 38, f'<path d="M4 38 Q4 12 30 12 Q56 12 56 38Z" fill="{_ve.PB}" {S(2.2)}/>' + _ve._plate(16, 17, 1.1, -22) + _ve._plate(30, 12.6, 1.2, 0) + _ve._plate(44, 17, 1.1, 22) + ''.join(f'<circle cx="{x}" cy="{y}" r="2.6" fill="{_ve.PT2}"/>' for x, y in [(18, 29), (31, 25), (43, 31)]))
do('pip-duoi', 50, 30, f'<path d="M50 28 Q22 32 5 9 Q3 5 8 6 Q28 19 50 13Z" fill="{_ve.PB}" {S(2.2)}/>' + _ve._plate(24, 15.6, 1, 10) + _ve._plate(37, 15.4, 1.1, 4))

# ================================================================== MÀN 10 · Đêm hội (trời sao, trăng ở góc trái, hàng rào; dây đèn lồng treo ngang trời, phía trên hàng rào, phía dưới hàng thẻ chọn)
import re as _re
def _inner(k): return _re.sub(r'^<svg[^>]*>|</svg>$', '', ART[k])
def dem_hoi(plain=False):
    b = sky('#2E3A73') + ''.join(f'<circle cx="{x}" cy="{y}" r=".9" fill="#FFF3B0"/>' for x, y in [(-120, 20), (-60, 34), (58, 12), (96, 30), (128, 10), (150, 26), (186, 14), (240, 30), (300, 12), (-200, 34), (40, 34), (170, 36)])
    b += f'<circle cx="14" cy="18" r="9" fill="#FFF3B0" {S()}/><circle cx="11" cy="15" r="1.6" fill="#F4E08A"/><circle cx="17" cy="21" r="2.2" fill="#F4E08A"/>'
    if not plain:
        b += f'<path d="M-70 40 Q-20 52 20 46 Q40 50 60 47 Q100 52 140 47 Q160 50 180 46 Q220 52 270 40" fill="none" stroke="{PL}" stroke-width="1.2"/>'
        for x, y, k in [(20, 46, 'do/den-long'), (60, 47, 'do/den-long-hong'), (140, 47, 'do/den-long-vang'), (180, 46, 'do/den-long')]:
            b += f'<circle cx="{x}" cy="{y+10}" r="11" fill="#FFE9A6" opacity=".16"/><svg x="{x-6}" y="{y}" width="12" height="19.2" viewBox="0 0 30 48" overflow="visible">{_inner(k)}</svg>'
        b += fence(88)
    return b + lawn(88, '#4A7F6B', '#447462')
nen('san-choi-toi', dem_hoi()); nen('san-choi-toi-tron', dem_hoi(True))
# sợi dây căng ngang để treo đèn lồng (trang đếm đèn)
do('day-treo', 208, 8, f'<path d="M0 2 Q52 8 104 4 Q156 8 208 2" fill="none" stroke="{PL}" stroke-width="2.6" stroke-linecap="round"/><path d="M0 2 Q52 8 104 4 Q156 8 208 2" fill="none" stroke="#D9B98A" stroke-width="1.2" stroke-linecap="round"/>')

# ================================================================== TRÒ THƯỞNG sau mỗi màn (24/12): bong bóng, pha lê, sáu tấm ván dài ngắn, bướm vàng
do('bong-bong', 40, 40, f'<circle cx="20" cy="20" r="17" fill="#DDF4FF" fill-opacity=".55" stroke="{PL}" stroke-width="1.8"/><path d="M10 15 q3 -7 10 -8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="27" cy="27" r="2.4" fill="#fff" opacity=".8"/>')
def _phale(c, c2): return f'<ellipse cx="20" cy="45" rx="15" ry="3" fill="#000" opacity=".18"/><path d="M8 44 L4 26 L12 8 L20 24 L24 4 L34 22 L36 44Z" fill="{c}" {S(1.9)}/><path d="M12 8 L14 44 M24 4 L24 44 M20 24 L4 26 M34 22 L24 30" stroke="{c2}" stroke-width="1.3" fill="none"/><path d="M26 10 l3 7" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
do('pha-le', 40, 48, _phale('#57D6C2', '#2BA896')); do('pha-le-hong', 40, 48, _phale('#FF9FC2', '#E0679A')); do('pha-le-vang', 40, 48, _phale('#FFE066', '#D9A800'))
for i, h in enumerate([96, 84, 72, 60, 48, 36]):
    do(f'van-nhac-{i+1}', 24, h + 6, f'<ellipse cx="12" cy="{h+3}" rx="11" ry="2.2" fill="#000" opacity=".14"/><rect x="3" y="2" width="18" height="{h}" rx="3" fill="{WOOD3}" {S(1.9)}/><path d="M8 8 V{h*.55:.0f}" stroke="#F6DDB8" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="{h-6}" r="1.6" fill="{PL}"/>')
ART['do/buom-vang'] = ART['do/buom'].replace('#FF8FB1', '#FFD21F').replace('#FF7FA5', '#FFB33B')
