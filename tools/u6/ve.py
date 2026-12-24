#!/usr/bin/env python3
"""Vẽ hình Unit 6 (Hướng A · Kịp hoàng hôn ở Vịnh Dương Xỉ) ra art/u6/: nen/ (nền 200×140) và do/ (xe, đồ vật).
Cùng nét với Unit 1, 2, 4: viền #3A1B49, màu phẳng, lớp xa nhạt nét mảnh. Nền chia ba dải theo docs/u2/luat-hinh-va-bo-cuc.md:
trên (y < 40) để trống cho thẻ và ô số · giữa (y 40–88) cảnh xa · dưới (y 88–140) chỗ chơi, nền không vẽ đồ vật (mặt đường, mặt nước,
vạch kẻ đường là mặt đất, không phải đồ vật).
Hình dùng lại được CHÉP sang art/u6 (không sửa bản gốc): Pip và đồ vật từ art/u2, mẹ Pip và vịnh từ art/u4, bốn xe quen của Unit 1 từ art/props/xe.
Chạy lại: python3 tools/u6/ve.py  (rồi python3 tools/u6/build.py)."""
import os, sys, math, shutil, re
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(ROOT, 'art', 'u6')
import ve_chung as V
from ve_chung import S, PL, FAR, sky, cloud, sun, tree, bush, rock, far_hills, far_city, lawn, ground, fence
ART = {}
def put(name, vb, body, bg=False):
    extra = ' preserveAspectRatio="xMidYMax meet" overflow="visible"' if bg else ' overflow="visible"'
    ART[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{extra}>{body}</svg>'
def nen(name, body): put('nen/' + name, '0 0 200 140', body, True)
def do(name, w, h, body): put('do/' + name, f'0 0 {w} {h}', body)
# hình chép: {thư mục nguồn: {loại: [tên]}}; xe của Unit 1: tên file nguồn -> tên ở art/u6/do
CHEP = {'u2': {'nen': ['san-choi', 'san-choi-tron', 'trang-so'],
               'do': ['pip', 'pip-vui', 'pip-o', 'pip-ngoi', 'pip-ngu', 'pip-chao', 'pip-so', 'pip-nup', 'pip-tiec', 'pip-duoi', 'gio', 'so-manh-moi', 'mat-troi', 'bong-bong', 'but-chi', 'phao-hoa', 'chim', 'ech', 'tim', 'not-nhac', 'mu', 'loa', 'chuong', 'mui-ten', 'buom', 'bui', 'da-to']},
        'u4': {'nen': ['vinh', 'vinh-tron', 'vinh-chieu', 'vinh-chieu-tron', 'bang-go'],
               'do': ['me-pip', 'me-pip-vui', 'pip-em', 'cho', 'meo', 'chuoi', 'ba-lo', 'hop', 'hop-xanh', 'lon', 'lon-xanh', 'bong', 'bong-xanh', 'la-duong-xi', 'ca', 'ro', 'to']}}
XE = {'o-to-nho-cam-phai': 'o-to', 'o-to-nho-cam-trai': 'o-to-trai', 'o-to-con-trang-phai': 'o-to-trang', 'xe-buyt-xanh-duong-phai': 'xe-buyt', 'xe-buyt-xanh-duong-trai': 'xe-buyt-trai', 'xe-buyt-dien-xanh-la-phai': 'xe-buyt-la',
      'xe-dap-phai': 'xe-dap', 'xe-dap-trai': 'xe-dap-trai', 'xe-may-thuong-phai': 'xe-may', 'xe-may-thuong-trai': 'xe-may-trai', 'taxi-xanh-ngoc-phai': 'taxi', 'xe-om-xanh-thung-phai': 'xe-giao-hang'}
def eye(x, y, r=2.3): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{PL}"/><circle cx="{x+r*.35:.1f}" cy="{y-r*.4:.1f}" r="{r*.38:.1f}" fill="#fff"/>'
def cloud_tl(c='#fff'): return cloud(-21, 7, .62, c) + cloud(-130, 14, .8, c) + cloud(262, 10, .8, c)   # the corner cloud stays left of a row of four cards
def ripple(x, y, op=.85): return f'<path d="M{x} {y} q5 -3 10 0 q5 3 10 0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="{op}"/>'
def wheel(x, y, r=5.6, hub='#C9CCD6'): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#2B2238" {S(1.3)}/><circle cx="{x}" cy="{y}" r="{r*.52:.1f}" fill="{hub}"/><circle cx="{x}" cy="{y}" r="{r*.18:.1f}" fill="#8E93A3"/>'
# ================================================================== nền
ROAD, ROAD2, WALK = '#A7A4BA', '#9896AE', '#EADFCB'
SKY_AM, SKY_PM, SKY_EVE = '#7FD0F5', '#9ED9F3', '#FFC98F'
def road(y=94, dash=True, zebra=False):
    s = f'<rect x="-400" y="{y}" width="1000" height="{330-y}" fill="{ROAD}"/><path d="M-400 {y} H600" {S()}/>'
    if zebra: s += ''.join(f'<path d="M{x} {y+2} h7 l-5 {44} h-7z" fill="#fff" opacity=".95"/>' for x in range(74, 136, 12))
    if dash: s += ''.join(f'<rect x="{x}" y="{y+17}" width="16" height="3.2" rx="1.4" fill="#fff" opacity=".9"/>' for x in range(-396, 600, 34) if not (zebra and 52 < x < 140))
    return s
def walk(y=88, h=6): return f'<rect x="-400" y="{y}" width="1000" height="{h}" fill="{WALK}"/><path d="M-400 {y} H600" {FAR}/>'
def houses(y=88):
    """a row of narrow town houses (nhà phố), pale, far: no words on any sign"""
    b = '<g class="bg-far">'
    cols = [('#F6E3C8', '#E9A28E'), ('#E4EEF6', '#8FC3E0'), ('#F3EED8', '#9BD6B0'), ('#F8E1E4', '#F2A3B5'), ('#E4EEF6', '#F4C36A')]; hs = [34, 26, 40, 28, 36, 24, 38, 30]
    spec = [(-124 + i * 26, 24, hs[i % 8], *cols[i % 5]) for i in range(17)]
    for x, w, h, c, aw in spec:
        b += f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" fill="{c}" {FAR}/>'
        b += ''.join(f'<rect x="{x+4+i*((w-8)/2)}" y="{y-h+5+j*10}" width="{(w-12)/2:.1f}" height="6" rx="1" fill="#C9D9EC"/>' for i in range(2) for j in range(int((h-18)//10)))
        b += f'<path d="M{x-1} {y-11} h{w+2} l-2 5 h-{w-2}z" fill="{aw}" {FAR}/><rect x="{x+w/2-4}" y="{y-9}" width="8" height="9" fill="#D8CFC2" {FAR}/>'
    return b + '</g>'
def pho(plain=False, zebra=False, stop=False, skyc=SKY_AM):
    s = sky(skyc) + cloud_tl()
    if not plain:
        s += far_city() + houses(88) + tree(-140, 90, 1.0) + tree(330, 90, 1.0)
        if stop: s += f'<g><rect x="60" y="52" width="3" height="36" fill="#8E93A3" {S(1.2)}/><rect x="124" y="52" width="3" height="36" fill="#8E93A3" {S(1.2)}/><path d="M54 52 Q94 42 134 52 V56 H54Z" fill="#58B592" {S(1.6)}/><rect x="70" y="76" width="46" height="4" rx="1.5" fill="#F4C36A" {S(1.2)}/><path d="M74 80 V88 M112 80 V88" {S(1.4)}/></g>'
    return s + walk(88, 6) + road(94, True, zebra)
def nha_ga(plain=False):
    s = sky() + cloud_tl()
    if not plain:
        s += f'<g class="bg-far"><path d="M30 84 V52 Q100 14 170 52 V84Z" fill="#F6E3C8" {FAR}/><path d="M24 54 Q100 12 176 54" fill="none" stroke="#E9A28E" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="42" r="7" fill="#fff" {FAR}/><path d="M100 42 V38 M100 42 h3" stroke="#A79BBB" stroke-width="1.2" stroke-linecap="round"/>'
        s += ''.join(f'<path d="M{x} 84 V64 q7 -9 14 0 V84Z" fill="#C9D9EC" {FAR}/>' for x in (44, 66, 120, 142)) + f'<path d="M90 84 V60 q10 -10 20 0 V84Z" fill="#D8CFC2" {FAR}/></g>' + far_hills('#C9EBD3', '#B2E2C2', 0).replace('<g class="bg-far">', '<g class="bg-far" opacity="0">')
    else: s += far_hills('#C9EBD3', '#B2E2C2', -6)
    # the track bed and the two rails, then the platform with its yellow line
    s += f'<rect x="-400" y="84" width="1000" height="10" fill="#B9A58C"/><path d="M-400 84 H600" {FAR}/>' + ''.join(f'<rect x="{x}" y="86" width="4" height="7" fill="#8C6F52"/>' for x in range(-396, 600, 12)) + f'<path d="M-400 87 H600 M-400 91.5 H600" stroke="#6E6A80" stroke-width="1.4"/>'
    s += f'<rect x="-400" y="94" width="1000" height="240" fill="#E7E1D6"/><path d="M-400 94 H600" {S()}/><rect x="-400" y="97" width="1000" height="3" fill="#FFD21F"/>'
    return s
def duong_ray(tunnel=False):
    """the open country, the track in the play band (the little train stands on it)"""
    s = sky() + cloud_tl() + far_hills('#C9EBD3', '#B2E2C2', 0) + lawn(88)
    s += f'<rect x="-400" y="121" width="1000" height="9" fill="#C9B79C"/>' + ''.join(f'<rect x="{x}" y="122" width="4" height="7" fill="#8C6F52"/>' for x in range(-396, 600, 12)) + f'<path d="M-400 123.5 H600 M-400 127.5 H600" stroke="#6E6A80" stroke-width="1.5"/>'
    return s
def toa(dark=False):
    wall, win, floor, trim = ('#2B2545', '#131027', '#221D3A', '#3A3260') if dark else ('#F7EBD3', '#BFE8F7', '#CDB99B', '#E2CFA8')
    s = f'<rect x="-400" y="-300" width="1000" height="392" fill="{wall}"/>'
    for x in (-58, 14, 86, 158, 230):
        s += f'<rect x="{x}" y="44" width="56" height="34" rx="7" fill="{win}" {S(1.8)}/>'
        if not dark: s += f'<path d="M{x+2} 70 q14 -12 27 -3 q12 -9 25 2 v7 h-52z" fill="#A5DDBB"/><path d="M{x+8} 54 h10 M{x+30} 50 h12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'
        else: s += f'<circle cx="{x+40}" cy="54" r="2.4" fill="#FFE9A6" opacity=".9"/>'
    s += f'<rect x="-400" y="84" width="1000" height="8" fill="{trim}"/>' + f'<rect x="-400" y="92" width="1000" height="240" fill="{floor}"/><path d="M-400 92 H600" {S()}/>'
    return s
def xe_buyt_trong():
    """inside the bus: a row of windows with the town going by, a hand rail; the seats are things of the page"""
    s = f'<rect x="-400" y="-300" width="1000" height="392" fill="#DDEFF8"/><rect x="-400" y="-300" width="1000" height="336" fill="#EAF5FB"/><path d="M-400 38 H600" stroke="#F4C36A" stroke-width="2.4"/>'
    for x in (-66, 2, 70, 138, 206):
        s += f'<rect x="{x}" y="46" width="60" height="30" rx="6" fill="#BFE8F7" {S(1.8)}/><path d="M{x+3} 70 h10 v-10 h8 v6 h9 v-12 h9 v9 h10 v7z" fill="#E4EEF6"/>'
    s += f'<rect x="-400" y="82" width="1000" height="10" fill="#4A7FC0"/><rect x="-400" y="92" width="1000" height="240" fill="#C9CCD6"/><path d="M-400 92 H600" {S()}/>' + ''.join(f'<path d="M{x} 100 h26" stroke="#B4B8C6" stroke-width="1.4"/>' for x in range(-390, 600, 44))
    return s
def song(close=True, skyc=SKY_PM, warm=False):
    far = far_hills('#C9EBD3' if not warm else '#E8D9B0', '#B2E2C2' if not warm else '#D9C9A0', -6)
    water = '#7CCBEA' if not warm else '#8CC4E0'
    s = sky(skyc) + (cloud_tl() if not warm else cloud_tl('#FFF3E0')) + far
    if warm: s += f'<circle cx="-9" cy="30" r="8" fill="#FFB347" {S()}/>'
    if close:
        return s + f'<rect x="-400" y="84" width="1000" height="240" fill="{water}"/><path d="M-400 84 H600" {S()}/>' + ''.join(ripple(x, y) for x, y in [(-60, 96), (30, 132), (150, 94), (240, 120), (96, 136)])
    # the bank on the left, the wooden landing, the river on the right
    w = f'<path d="M96 88 Q90 104 100 118 Q108 132 100 150 H600 V88Z" fill="{water}" {S()}/>' + ''.join(ripple(x, y) for x, y in [(130, 98), (160, 114), (140, 130), (178, 96)])
    return s + ground(88, '#EAD9A8', '#E2CC92') + w
def ben_cang(plain=False):
    s = sky(SKY_PM) + cloud_tl() + f'<rect x="-400" y="70" width="1000" height="18" fill="#6FBFE4"/><path d="M-400 70 H600" {FAR}/>' + ripple(40, 78, .7) + ripple(150, 80, .7) + ripple(-60, 79, .7)
    if not plain:
        s += f'<g class="bg-far"><path d="M150 70 V40 h4 V70 M152 42 L176 50 M152 42 L140 48" fill="none" stroke="#C7B9D6" stroke-width="2.2" stroke-linecap="round"/><rect x="-20" y="56" width="34" height="14" fill="#F1ECE2" {FAR}/><path d="M-22 56 L-3 48 L16 56Z" fill="#E9A28E" {FAR}/><path d="M60 70 h30 l-4 -6 h-22z" fill="#E9EDF4" {FAR}/><rect x="70" y="58" width="10" height="6" fill="#F1ECE2" {FAR}/></g>'
    return s + ground(88, '#DAD5CD', '#CFC9BF')
def duong_bien(plain=False):
    s = sky('#FFC98F', '#FFE0B5') + cloud(-21, 8, .62, '#FFF3E0') + cloud(262, 12, .8, '#FFF3E0') + f'<circle cx="170" cy="56" r="10" fill="#FF9E5A" {S()}/>'
    s += f'<rect x="-400" y="64" width="1000" height="26" fill="#6FA9DC"/><path d="M-400 64 H600" {FAR}/>' + ripple(20, 74, .6) + ripple(110, 80, .6) + ripple(-70, 78, .6) + ripple(220, 72, .6)
    if not plain: s += ''.join(f'<rect x="{x}" y="80" width="3" height="10" fill="#fff" {S(1)}/>' for x in range(-398, 600, 26)) + f'<path d="M-400 83 H600" stroke="#fff" stroke-width="2.2"/><path d="M-400 82 H600 M-400 84.2 H600" stroke="{PL}" stroke-width=".7"/>'
    return s + road(90, True)
def night(inner):
    """a place at night: the same picture under a dark blue veil, with stars and a moon (the corner cloud is taken out)"""
    body = re.sub(r'^<svg[^>]*>|</svg>$', '', inner)
    body = re.sub(r'<path transform="translate\(-16 6\) scale\(0\.8\)"[^>]*/>', '', body, count=1)   # no cloud next to the moon: rows of four cards need the room
    stars = ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFF3B0"/>' for x, y, r in [(-120, 20, 1), (-60, 34, .8), (58, 12, 1), (96, 30, .8), (128, 10, 1), (150, 26, .8), (240, 30, 1), (300, 12, .8), (-200, 34, 1), (40, 28, .7), (184, 8, .8)])
    return body + f'<rect x="-400" y="-300" width="1000" height="700" fill="#0E1640" opacity=".7"/>' + stars + f'<circle cx="-8" cy="17" r="8" fill="#FFF3B0" {S()}/><circle cx="-11" cy="14.6" r="1.8" fill="#EBD98A"/><circle cx="-5.4" cy="19.6" r="1.3" fill="#EBD98A"/>'
nen('pho', pho()); nen('pho-tron', pho(plain=True)); nen('nga-tu', pho(zebra=True)); nen('nga-tu-tron', pho(plain=True, zebra=True)); nen('tram-xe', pho(stop=True))
nen('xe-buyt-trong', xe_buyt_trong())
nen('nha-ga', nha_ga()); nen('san-ga-tron', nha_ga(plain=True)); nen('duong-ray', duong_ray())
nen('toa-trong', toa()); nen('toa-toi', toa(dark=True))
nen('ben-song', song(close=False)); nen('song', song()); nen('song-chieu', song(skyc='#FFE2B0', warm=True))
nen('ben-cang', ben_cang()); nen('ben-cang-tron', ben_cang(plain=True))
nen('duong-bien', duong_bien()); nen('duong-bien-tron', duong_bien(plain=True))
# inside the tunnel: dark, with the arches of the wall going by (the lamps are things of the page)
nen('ham-trong', f'<rect x="-400" y="-300" width="1000" height="700" fill="#241E3D"/>' + ''.join(f'<path d="M{x} 104 V40 Q{x+30} 4 {x+60} 40 V104" fill="none" stroke="#3A3260" stroke-width="5"/>' for x in range(-400, 600, 66)) + f'<rect x="-400" y="104" width="1000" height="240" fill="#1B1630"/><path d="M-400 104 H600" stroke="#3A3260" stroke-width="2"/>' + ''.join(f'<rect x="{x}" y="118" width="5" height="9" fill="#3A3260"/>' for x in range(-396, 600, 14)) + f'<path d="M-400 120 H600 M-400 125 H600" stroke="#5B5670" stroke-width="1.5"/>')
# three places in one picture: the sky above, a road on the left bank, the river on the right
nen('ba-noi', sky(SKY_PM) + cloud(-21, 7, .62) + far_hills('#C9EBD3', '#B2E2C2', -6) + f'<rect x="-400" y="88" width="496" height="240" fill="{ROAD}"/>' + ''.join(f'<rect x="{x}" y="111" width="16" height="3.2" rx="1.4" fill="#fff" opacity=".9"/>' for x in range(-396, 80, 34))
    + f'<rect x="96" y="88" width="504" height="240" fill="#7CCBEA"/>' + ''.join(ripple(x, y) for x, y in [(120, 98), (160, 116), (132, 130), (176, 100)]) + f'<path d="M-400 88 H600" {S()}/><path d="M96 88 V140" {S()}/><rect x="92" y="88" width="8" height="60" fill="#EADFCB" {S(1.2)}/>')
# the map on the table: a big sheet of paper, a dotted way from the playground gate to the bay
nen('ban-do', f'<rect x="-400" y="-300" width="1000" height="700" fill="#E9C58E"/>' + ''.join(f'<path d="M-400 {y} H600" stroke="#D9AE72" stroke-width="1.4"/>' for y in (24, 58, 92, 126))
    + f'<path d="M12 50 L188 46 L190 132 L10 134Z" fill="#FFF8E4" {S(2)}/><path d="M70 49 L72 133 M130 47.5 L131 133" stroke="#EADFC2" stroke-width="1.4"/>'
    + f'<path d="M30 122 Q60 104 100 120 T172 112" fill="none" stroke="#E8607E" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/><path d="M20 126 v-8 q6 -6 12 0 v8z" fill="#FF7FA5" {S(1.2)}/><path d="M168 108 q5 -4 10 0 q5 4 10 0 M170 114 q5 -4 10 0" fill="none" stroke="#4A9BDB" stroke-width="2" stroke-linecap="round"/><path d="M164 122 q4 -10 12 -12" fill="none" stroke="#3FA35B" stroke-width="2.2" stroke-linecap="round"/>')
# a big ticket on the table: where numerals are written
nen('ve-to', f'<rect x="-400" y="-300" width="1000" height="700" fill="#8FD3C8"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="2" fill="#7CC5B9"/>' for x in range(-390, 600, 22) for y in range(-6, 150, 22))
    + f'<path d="M22 22 H178 V62 a8 8 0 0 0 0 16 V118 H22 V78 a8 8 0 0 0 0 -16Z" fill="#FFF8E4" {S(2.4)}/><path d="M52 26 V114" stroke="#D9CBA6" stroke-width="1.6" stroke-dasharray="4 4"/><circle cx="37" cy="40" r="6" fill="#FFD21F" {S(1.4)}/><path d="M30 98 h14 M30 104 h10" stroke="#D9CBA6" stroke-width="2" stroke-linecap="round"/>')
# ================================================================== xe mới (cùng nét và cùng cỡ nét với art/props/xe của Unit 1)
def truck(load=''):
    s = f'<rect x="3" y="13" width="57" height="20" rx="2" fill="#F2C063" {S(1.3)}/>' + ''.join(f'<path d="M{x} 13 V33" stroke="#D49B3D" stroke-width="1"/>' for x in (14, 25, 36, 47)) + f'<path d="M3 20 H60 M3 27 H60" stroke="#D49B3D" stroke-width=".9"/>'
    s += f'<rect x="1" y="33" width="92" height="4" rx="1.5" fill="#5B5670" {S(1.1)}/>'
    s += f'<path d="M62 35 V11 Q62 7 66 7 H77 Q81 7 83 10.5 L89 21 Q93 22 93 27 V35Z" fill="#4FA3E0" {S(1.3)}/><path d="M66.5 11 H76.5 Q78 11 79 12.6 L83.6 21 H66.5Z" fill="#BFE8F7" {S(1.1)}/><path d="M68.5 13.5 l3 -1.4" stroke="#fff" stroke-width=".9" stroke-linecap="round"/>'
    s += f'<path d="M62 28 H93" stroke="#2F7EBD" stroke-width=".9"/><path d="M70 24 h3" stroke="#2F7EBD" stroke-width="1.2" stroke-linecap="round"/><path d="M90.5 25.5 H93" stroke="#FFE9A6" stroke-width="1.8" stroke-linecap="round"/><rect x="88" y="32" width="6.5" height="3.4" rx="1.2" fill="#C9CCD6" {S(.9)}/>'
    s += wheel(15, 38.2, 5.6) + wheel(29, 38.2, 5.6) + wheel(76, 38.2, 5.6)
    return s + load
do('xe-tai', 96, 44, truck())
def loco():
    s = f'<path d="M3 36 V14 Q3 10 7 10 H50 Q54 10 57 13 L69 24 Q73 26 73 30 V36Z" fill="#E8584F" {S(1.3)}/><path d="M3 22 H66" stroke="#FFF3D6" stroke-width="3"/><path d="M3 29.5 H73" stroke="#B93B3F" stroke-width=".9"/>'
    s += f'<path d="M44 13 H50 Q52 13 53.4 14.4 L61 21 H44Z" fill="#BFE8F7" {S(1.1)}/>' + ''.join(f'<rect x="{x}" y="13" width="9" height="6.5" rx="1.5" fill="#BFE8F7" {S(1)}/>' for x in (8, 20, 32))
    s += f'<rect x="20" y="5.5" width="14" height="4.5" rx="1.5" fill="#5B5670" {S(1)}/><path d="M69.5 27 H73" stroke="#FFE9A6" stroke-width="2" stroke-linecap="round"/><rect x="1" y="35" width="73" height="3.4" rx="1.2" fill="#5B5670" {S(1)}/><path d="M73 38 l4 3 h-6z" fill="#8E93A3" {S(.9)}/>'
    return s + ''.join(wheel(x, 40, 3.8, '#E4E0EC') for x in (10, 20, 46, 56))
do('dau-tau', 78, 44, loco())
def carriage(c, c2):
    s = f'<rect x="3" y="10" width="56" height="26" rx="4" fill="{c}" {S(1.3)}/><path d="M3 22 H59" stroke="#FFF3D6" stroke-width="3"/><path d="M3 29.5 H59" stroke="{c2}" stroke-width=".9"/>' + ''.join(f'<rect x="{x}" y="13" width="10" height="6.5" rx="1.5" fill="#BFE8F7" {S(1)}/>' for x in (8, 21, 34, 47))
    s += f'<rect x="1" y="35" width="60" height="3.4" rx="1.2" fill="#5B5670" {S(1)}/><path d="M-1 33 h4 M59 33 h4" {S(1.4)}/>'
    return s + ''.join(wheel(x, 40, 3.8, '#E4E0EC') for x in (11, 21, 41, 51))
do('toa-do', 62, 44, carriage('#E8584F', '#B93B3F')); do('toa-xanh', 62, 44, carriage('#4A9BDB', '#2F7EBD'))
# the little train of the counting pages: one short wagon with one window, red or blue
def wagon(c, c2): return f'<rect x="2" y="6" width="26" height="18" rx="3.5" fill="{c}" {S(1.3)}/><rect x="8" y="9.5" width="14" height="7" rx="1.6" fill="#BFE8F7" {S(1)}/><path d="M2 19.5 H28" stroke="{c2}" stroke-width=".9"/><path d="M-1 21 h3 M28 21 h3" {S(1.3)}/>' + wheel(8.5, 25, 3.2, '#E4E0EC') + wheel(21.5, 25, 3.2, '#E4E0EC')
do('toa-nho-do', 30, 29, wagon('#E8584F', '#B93B3F')); do('toa-nho-xanh', 30, 29, wagon('#4A9BDB', '#2F7EBD')); do('toa-nho-vang', 30, 29, wagon('#F4C36A', '#D49B3D'))
do('dau-nho', 34, 29, f'<path d="M2 24 V9 Q2 6 5 6 H20 Q23 6 25 8 L31 15 Q33 16 33 19 V24Z" fill="#58B592" {S(1.3)}/><path d="M17 9 H21 L26 15 H17Z" fill="#BFE8F7" {S(1)}/><rect x="6" y="9.5" width="7" height="6" rx="1.4" fill="#BFE8F7" {S(1)}/><path d="M2 19.5 H33" stroke="#3F8F74" stroke-width=".9"/><rect x="7" y="2" width="6" height="4" rx="1" fill="#5B5670" {S(.9)}/>' + wheel(9, 25, 3.2, '#E4E0EC') + wheel(24, 25, 3.2, '#E4E0EC'))
# the hill of the tunnel: the mouth is on the left, the rest of the hill hides the wagons that went in
do('ham', 120, 70, f'<path d="M0 70 V40 Q4 14 34 10 Q74 2 100 22 Q118 34 120 70Z" fill="#7BD897" {S(1.8)}/><path d="M22 26 q10 -8 22 -8 M70 20 q12 2 20 10" fill="none" stroke="#A9EBBE" stroke-width="2.2" stroke-linecap="round"/><path d="M0 70 V46 Q0 34 13 34 Q26 34 26 46 V70Z" fill="#2B2238" {S(1.6)}/><path d="M-3 70 V45 Q-3 30 13 30 Q29 30 29 45 V70 h-3 V46 Q26 34 13 34 Q0 34 0 46 V70Z" fill="#C9C4D6" {S(1.2)}/>')
do('thuyen', 100, 46, f'<path d="M30 20 V8 M58 20 V8" {S(1.6)}/><path d="M22 8 H66 Q70 8 70 11 H18 Q18 8 22 8Z" fill="#E8607E" {S(1.3)}/><path d="M2 20 H92 Q90 36 76 40 H18 Q6 36 2 20Z" fill="#B5733E" {S(1.4)}/><path d="M3.5 25 H90.5" stroke="#8C5528" stroke-width="1"/><path d="M6 30.5 H88" stroke="#F4C36A" stroke-width="2.2"/><path d="M92 20 l6 -3" {S(1.6)}/><rect x="-3" y="14" width="7" height="9" rx="2" fill="#5B5670" {S(1.1)}/><path d="M0 23 V34" {S(1.6)}/><path d="M-3 33 h6 l-1 4 h-4z" fill="#8E93A3" {S(.9)}/>'
   + f'<path d="M-4 41 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 V46 H-4Z" fill="#7CCBEA"/><path d="M-4 41 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>')
do('thuyen-mo', 100, 34, f'<path d="M2 8 H92 Q90 24 76 28 H18 Q6 24 2 8Z" fill="#B5733E" {S(1.4)}/><path d="M3.5 13 H90.5" stroke="#8C5528" stroke-width="1"/><path d="M6 18.5 H88" stroke="#F4C36A" stroke-width="2.2"/><path d="M92 8 l6 -3" {S(1.6)}/><rect x="-3" y="2" width="7" height="9" rx="2" fill="#5B5670" {S(1.1)}/><path d="M0 11 V22" {S(1.6)}/><path d="M-3 21 h6 l-1 4 h-4z" fill="#8E93A3" {S(.9)}/>'
   + f'<path d="M-4 29 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 V34 H-4Z" fill="#7CCBEA"/><path d="M-4 29 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>')
# the boat seen from behind: two sides to load (equal or not)
do('thuyen-sau', 96, 40, f'<path d="M2 12 H94 Q90 32 70 36 H26 Q6 32 2 12Z" fill="#B5733E" {S(1.6)}/><path d="M4 12 H92" stroke="#8C5528" stroke-width="3"/><path d="M48 12 V35" stroke="#8C5528" stroke-width="2"/><path d="M8 20 H88" stroke="#F4C36A" stroke-width="2.2"/>')
def plane():
    s = f'<path d="M70 21 L52 36 H42 L52 21Z" fill="#C9CCD6" {S(1.3)}/>'                                    # the far wing
    s += f'<path d="M4 20 Q4 12 16 12 H78 Q92 12 97 19 Q92 26 78 26 H16 Q4 26 4 20Z" fill="#fff" {S(1.3)}/><path d="M6 22.5 H95 Q91 26 78 26 H16 Q7 26 6 22.5Z" fill="#4A9BDB"/>'
    s += f'<path d="M4 20 Q4 12 16 12 H78 Q92 12 97 19 Q92 26 78 26 H16 Q4 26 4 20Z" fill="none" {S(1.3)}/><path d="M8 13 L2 1 H12 L24 12Z" fill="#E8584F" {S(1.3)}/><path d="M10 20 L2 24 H14Z" fill="#E8584F" {S(1.1)}/>'
    s += f'<path d="M84 14.5 Q90 15 93 18 H84Z" fill="#BFE8F7" {S(1)}/>' + ''.join(f'<rect x="{x}" y="15.5" width="4.4" height="4" rx="1.4" fill="#BFE8F7" {S(.8)}/>' for x in range(24, 80, 8))
    s += f'<path d="M62 22 L40 38 H28 L44 22Z" fill="#E4E0EC" {S(1.3)}/><rect x="41" y="27" width="12" height="6" rx="3" fill="#5B5670" {S(1)}/>'
    return s
do('may-bay', 100, 40, plane())
do('truc-thang', 84, 46, f'<path d="M6 7 H78" {S(2)}/><path d="M42 7 V13" {S(2)}/><circle cx="42" cy="7" r="2" fill="#5B5670" {S(1)}/><path d="M24 13 H52 Q66 13 66 26 Q66 37 52 37 H30 Q20 37 20 26 Q20 16 24 13Z" fill="#FFB02E" {S(1.4)}/><path d="M44 16 H52 Q62 17 63 26 H44Z" fill="#BFE8F7" {S(1.1)}/><path d="M47 18.5 l4 -1" stroke="#fff" stroke-width="1" stroke-linecap="round"/><path d="M21 24 L4 20 V16 l3 -2 l4 6 l11 -1Z" fill="#FFB02E" {S(1.3)}/><circle cx="4.5" cy="16.5" r="4" fill="none" {S(1.2)}/><path d="M20 30 H66" stroke="#E8584F" stroke-width="2.4"/><rect x="28" y="18" width="9" height="7" rx="1.6" fill="#BFE8F7" {S(1)}/><path d="M30 37 V42 M54 37 V42" {S(1.4)}/><path d="M22 43 H64 q4 0 5 -3" fill="none" {S(1.8)}/>')
# ================================================================== đồ vật
def light(on): return f'<rect x="6.5" y="38" width="3" height="20" fill="#8E93A3" {S(1.2)}/><rect x="1" y="2" width="14" height="37" rx="4" fill="#3A3550" {S(1.4)}/>' + ''.join(f'<circle cx="8" cy="{y}" r="4.2" fill="{c if on == k else d}" {S(1)}/>' for y, k, c, d in ((9.5, 'do', '#FF5A5F', '#6A3A45'), (20.5, 'vang', '#FFD21F', '#6A6038'), (31.5, 'xanh', '#4FD08A', '#2F5A48')))
do('den-do', 16, 58, light('do')); do('den-xanh', 16, 58, light('xanh'))
def cone(c): return f'<path d="M3 20 L8 2 Q10 0 12 2 L17 20Z" fill="{c}" {S(1.4)}/><path d="M5.8 10 H14.2 L15.3 14 H4.7Z" fill="#fff"/><rect x="1" y="19" width="18" height="4" rx="1.6" fill="{c}" {S(1.3)}/>'
do('coc-cam', 20, 24, cone('#FF8A3D')); do('coc-xanh', 20, 24, cone('#4A9BDB'))
do('ve', 60, 34, f'<path d="M2 2 H58 V12 a5 5 0 0 0 0 10 V32 H2 V22 a5 5 0 0 0 0 -10Z" fill="#FFF8E4" {S(1.8)}/><path d="M14 4 V30" stroke="#D9CBA6" stroke-width="1.2" stroke-dasharray="2.4 2.4"/><circle cx="8" cy="9" r="2.4" fill="#FFD21F" {S(.9)}/>')
do('ban-do-cuon', 40, 30, f'<path d="M3 6 L14 3 L26 7 L37 4 V25 L26 28 L14 24 L3 27Z" fill="#FFF8E4" {S(1.6)}/><path d="M14 3 V24 M26 7 V28" stroke="#D9CBA6" stroke-width="1.2"/><path d="M7 20 q5 -8 11 -4 q6 4 9 -3 q3 -5 7 -3" fill="none" stroke="#E8607E" stroke-width="1.6" stroke-dasharray="2.4 2" stroke-linecap="round"/><path d="M32 8 l3 3 m0 -3 l-3 3" stroke="#E8607E" stroke-width="1.4" stroke-linecap="round"/>')
# the leaf letter from Pip's mum: a setting sun on the sea, and little lights
do('thu-la', 54, 44, f'<path d="M4 34 Q-2 10 22 4 Q44 -2 52 10 Q54 30 34 38 Q16 46 4 34Z" fill="#7BD897" {S(1.8)}/><path d="M6 33 Q26 24 50 11" fill="none" stroke="#3F8F74" stroke-width="1.2"/><path d="M17 26 a8 8 0 0 1 16 0Z" fill="#FF9E5A" {S(1.2)}/><path d="M12 26 H38" {S(1.4)}/><path d="M14 30 q3 -2 6 0 q3 2 6 0 q3 -2 6 0" fill="none" stroke="#2F7EBD" stroke-width="1.2" stroke-linecap="round"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="1.7" fill="#FFF3B0" stroke="{PL}" stroke-width=".7"/>' for x, y in [(36, 12), (42, 18), (30, 9), (44, 9)]))
do('chau-cay', 30, 46, f'<path d="M15 30 V14" stroke="#3F8F74" stroke-width="2.2" stroke-linecap="round"/><path d="M15 22 q-9 -1 -10 -9 q9 0 10 9z M15 18 q9 -1 10 -9 q-9 0 -10 9z" fill="#58B592" {S(1.3)}/>' + ''.join(f'<circle cx="{15+math.cos(a)*4:.1f}" cy="{9+math.sin(a)*4:.1f}" r="3" fill="#FFD21F" stroke="{PL}" stroke-width=".9"/>' for a in [k*math.pi*2/6 for k in range(6)]) + f'<circle cx="15" cy="9" r="2.6" fill="#B5733E" stroke="{PL}" stroke-width=".9"/><path d="M5 30 H25 L22.5 44 H7.5Z" fill="#E9825A" {S(1.6)}/><rect x="3.5" y="27" width="23" height="5" rx="1.8" fill="#F2A07E" {S(1.4)}/>')
def sprout(x, y): return f'<path d="M{x} {y} V{y-6}" stroke="#3F8F74" stroke-width="1.6" stroke-linecap="round"/><path d="M{x} {y-5} q-5 -1 -5.6 -5.4 q5 0 5.6 5.4z M{x} {y-5} q5 -1 5.6 -5.4 q-5 0 -5.6 5.4z" fill="#58B592" {S(1)}/>'
def potlet(x, y): return f'<path d="M{x-5} {y} H{x+5} L{x+3.8} {y+8} H{x-3.8}Z" fill="#E9825A" {S(1.2)}/><rect x="{x-5.8}" y="{y-1.6}" width="11.6" height="3" rx="1.2" fill="#F2A07E" {S(1.1)}/>'
# the gift for Pip's mum (the end of Unit 5): six little sunflower pots in a wooden tray
do('khay-chau', 64, 40, ''.join(sprout(x, 15) + potlet(x, 16) for x in (11, 32, 53)) + ''.join(sprout(x, 23) + potlet(x, 24) for x in (11, 32, 53)) + f'<path d="M2 28 H62 L59 39 H5Z" fill="#C98A52" {S(1.6)}/><path d="M4 32.5 H60" stroke="#A86B38" stroke-width="1.1"/>')
do('chau-mam', 16, 26, sprout(8, 15) + potlet(8, 16))
do('binh-tuoi', 40, 30, f'<path d="M10 10 H26 V27 Q26 29 24 29 H12 Q10 29 10 27Z" fill="#4A9BDB" {S(1.6)}/><path d="M26 16 L36 8 L38 10 L27 22Z" fill="#4A9BDB" {S(1.4)}/><path d="M35 5 l5 4 l-2 2.6 l-5 -4z" fill="#8FC3E0" {S(1.1)}/><path d="M10 13 Q2 13 2 19 Q2 25 10 24" fill="none" {S(1.8)}/><path d="M13 10 Q18 3 23 10" fill="none" {S(1.6)}/>')
do('giot-nuoc', 10, 14, f'<path d="M5 1 Q9 7 9 9.5 A4 4 0 0 1 1 9.5 Q1 7 5 1Z" fill="#7CCBEA" {S(1.1)}/>')
do('mu-bh', 26, 17, f'<path d="M2 14 Q2 2 13 2 Q24 2 24 14Z" fill="#E8584F" {S(1.6)}/><path d="M0 14 H26" {S(2)}/><path d="M6 8 q7 -5 14 0" fill="none" stroke="#FFB3B0" stroke-width="1.6" stroke-linecap="round"/>')
do('xo', 26, 24, f'<path d="M3 5 L6 22 H20 L23 5Z" fill="#4A9BDB" {S(1.6)}/><ellipse cx="13" cy="5" rx="10" ry="2.6" fill="#8FC3E0" {S(1.4)}/>')
do('oc-sen', 30, 18, f'<path d="M4 14.6 H23 Q26.6 14.6 26.6 10 V6" fill="none" stroke="{PL}" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 14.6 H23 Q26.6 14.6 26.6 10 V6" fill="none" stroke="#F2C063" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="13" cy="8" r="7" fill="#E9825A" {S(1.4)}/><path d="M13 8 m-3.4 0 a3.4 3.4 0 1 0 3.4 -3.4" fill="none" {S(1.1)}/><path d="M25.6 3.4 l-1.8 -2.8 M27.8 3.6 l1.6 -2.8" {S(1)}/><circle cx="27.2" cy="8" r=".8" fill="{PL}"/>')
def khach(skin, hair, shirt, kind):
    s = f'<path d="M4 32 Q4 21 15 21 Q26 21 26 32Z" fill="{shirt}" {S(1.5)}/><circle cx="15" cy="13" r="8.6" fill="{skin}" {S(1.5)}/>'
    if kind == 'bun': s += f'<path d="M6.6 12 Q6 4 15 4 Q24 4 23.4 12 Q19 7 15 8 Q11 7 6.6 12Z" fill="{hair}" {S(1.2)}/><circle cx="15" cy="2.6" r="3" fill="{hair}" {S(1.2)}/>'
    elif kind == 'cap': s += f'<path d="M6.4 11 Q7 3.6 15 3.6 Q23 3.6 23.6 11Z" fill="{hair}" {S(1.3)}/><path d="M22 10.2 h7" {S(2.2)}/>'
    elif kind == 'non': s += f'<path d="M1 11 L15 0 L29 11Z" fill="#F6E3B0" {S(1.4)}/><path d="M8 7 h14" stroke="#E2C27A" stroke-width="1"/>'
    elif kind == 'tails': s += f'<path d="M6.6 12 Q6 4 15 4 Q24 4 23.4 12 Q19 8 15 8 Q11 8 6.6 12Z" fill="{hair}" {S(1.2)}/><circle cx="4.6" cy="13" r="3" fill="{hair}" {S(1.2)}/><circle cx="25.4" cy="13" r="3" fill="{hair}" {S(1.2)}/>'
    elif kind == 'glasses': s += f'<path d="M6.6 11 Q7 4 15 4 Q23 4 23.4 11 Q15 7 6.6 11Z" fill="{hair}" {S(1.2)}/><circle cx="11.6" cy="14" r="2.8" fill="#fff" {S(1)}/><circle cx="18.4" cy="14" r="2.8" fill="#fff" {S(1)}/><path d="M14.4 14 h1.2" {S(1)}/>'
    else: s += f'<path d="M6.4 13 Q5 3.6 15 3.6 Q25 3.6 23.6 13 Q22 8 15 8 Q8 8 6.4 13Z" fill="{hair}" {S(1.2)}/><path d="M7 7.6 H23" stroke="#E8607E" stroke-width="2"/>'
    s += f'<circle cx="11.6" cy="14" r="1.1" fill="{PL}"/><circle cx="18.4" cy="14" r="1.1" fill="{PL}"/><path d="M12.4 17.6 q2.6 2 5.2 0" fill="none" {S(1.1)}/><circle cx="9.6" cy="16.6" r="1.5" fill="#FF9DB5" opacity=".7"/><circle cx="20.4" cy="16.6" r="1.5" fill="#FF9DB5" opacity=".7"/>'
    return s
for k, a in {'a': ('#F2C9A0', '#C9C4D6', '#9BD6B0', 'bun'), 'b': ('#E0A878', '#4A9BDB', '#F4C36A', 'cap'), 'c': ('#F2C9A0', '#3A2A3A', '#F2A3B5', 'non'), 'd': ('#C98F62', '#3A2A3A', '#FFD21F', 'tails'), 'e': ('#F2C9A0', '#5B4636', '#8FC3E0', 'glasses'), 'f': ('#E0A878', '#7A4A2A', '#C9A0E8', 'band'), 'g': ('#C98F62', '#E8584F', '#58B592', 'cap')}.items(): do('khach-' + k, 30, 33, khach(*a))
do('ghe', 30, 30, f'<rect x="5" y="2" width="20" height="18" rx="5" fill="#4A7FC0" {S(1.6)}/><rect x="2" y="18" width="26" height="8" rx="3" fill="#5B93D6" {S(1.6)}/><path d="M6 26 V30 M24 26 V30" {S(1.8)}/><path d="M9 6 h12" stroke="#8FB7E8" stroke-width="1.6" stroke-linecap="round"/>')
do('quay-ve', 60, 66, f'<rect x="4" y="12" width="52" height="54" rx="3" fill="#F6E3C8" {S(1.8)}/><path d="M0 14 L30 2 L60 14 V18 H0Z" fill="#E8607E" {S(1.6)}/><rect x="14" y="24" width="32" height="20" rx="3" fill="#3A3550" {S(1.6)}/><path d="M22 44 q8 -8 16 0z" fill="#FFF8E4" {S(1.2)}/><rect x="10" y="44" width="40" height="4" rx="1.5" fill="#C98A52" {S(1.3)}/><circle cx="30" cy="9" r="2.6" fill="#FFD21F" {S(1)}/>')
do('den-ham', 12, 14, f'<circle cx="6" cy="7" r="6" fill="#FFF3B0" opacity=".45"/><path d="M6 0 V3" {S(1.2)}/><circle cx="6" cy="7" r="3.6" fill="#FFE45C" {S(1.1)}/>')
do('mat', 24, 12, f'<ellipse cx="6.5" cy="6" rx="5.4" ry="5.6" fill="#fff" {S(1.2)}/><ellipse cx="17.5" cy="6" rx="5.4" ry="5.6" fill="#fff" {S(1.2)}/><circle cx="7.6" cy="6.6" r="2.4" fill="{PL}"/><circle cx="18.6" cy="6.6" r="2.4" fill="{PL}"/>')
do('bao', 24, 26, f'<path d="M5 8 Q1 16 3 22 Q4 25 8 25 H16 Q20 25 21 22 Q23 16 19 8Z" fill="#E9D3A6" {S(1.6)}/><path d="M6 8 Q12 4 18 8 Q12 10.5 6 8Z" fill="#D9BC86" {S(1.3)}/><path d="M8 5 q4 -4 8 0" fill="none" {S(1.4)}/><path d="M8 15 h8 M9 19 h6" stroke="#C9A566" stroke-width="1.3" stroke-linecap="round"/>')
do('banh-xe', 30, 30, wheel(15, 15, 13.4) + ''.join(f'<path d="M15 15 L{15+math.cos(a)*6.4:.1f} {15+math.sin(a)*6.4:.1f}" stroke="#8E93A3" stroke-width="1.4"/>' for a in [k*math.pi/3 for k in range(6)]))
do('canh', 46, 26, f'<path d="M2 22 L30 2 H44 L26 22Z" fill="#E4E0EC" {S(1.6)}/><path d="M12 19 L33 5" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M36 2 l8 0 l-3 4z" fill="#E8584F" {S(1.1)}/>')
do('dong-co', 36, 30, f'<rect x="5" y="9" width="24" height="17" rx="3" fill="#8E93A3" {S(1.6)}/><rect x="9" y="4" width="16" height="6" rx="2" fill="#5B5670" {S(1.4)}/><path d="M11 13 V22 M16 13 V22 M21 13 V22" stroke="#5B5670" stroke-width="1.6" stroke-linecap="round"/><path d="M29 14 h4 v8 h-4" fill="none" {S(1.6)}/><circle cx="4" cy="17" r="3.4" fill="#C9CCD6" {S(1.2)}/><path d="M12 1 q3 -2 3 1 q3 -3 4 1" fill="none" stroke="#C9C4D6" stroke-width="1.4" stroke-linecap="round"/>')
do('dua-hau', 28, 26, f'<ellipse cx="14" cy="14" rx="12.4" ry="11.4" fill="#3FA35B" {S(1.6)}/><path d="M8 4.5 Q4.5 14 8 23.5 M14 2.6 V25.4 M20 4.5 Q23.5 14 20 23.5" fill="none" stroke="#1F6B3A" stroke-width="1.8" stroke-linecap="round"/><path d="M14 2.6 q1 -3 4 -2" fill="none" {S(1.2)}/><path d="M7 9 q2 -3 5 -4" fill="none" stroke="#8FE0A6" stroke-width="1.4" stroke-linecap="round"/>')
do('doc', 90, 34, f'<path d="M2 32 L78 4 H88 V32Z" fill="#E7B98B" {S(1.8)}/><path d="M12 32 L80 7 M30 32 L84 12" stroke="#CF9B6B" stroke-width="1.1"/>')
# flat shapes to make a picture from (the truck): a long rectangle, a square, two circles
do('m-cn', 50, 24, f'<rect x="1.5" y="1.5" width="47" height="21" rx="1.5" fill="#F2C063" {S(2)}/>')
do('m-vuong', 24, 24, f'<rect x="1.5" y="1.5" width="21" height="21" rx="1.5" fill="#4FA3E0" {S(2)}/>')
do('m-tron', 18, 18, f'<circle cx="9" cy="9" r="7.6" fill="#3A3550" {S(2)}/>')
do('m-tg', 26, 22, f'<path d="M13 2 L24 20 H2Z" fill="#E8607E" {S(2)}/>')
do('so-ve', 30, 34, f'<rect x="3" y="3" width="24" height="29" rx="3" fill="#58B592" {S(1.8)}/><rect x="3" y="3" width="5" height="29" fill="#3F8F74" {S(1.2)}/><path d="M12 10 H23 V14 a1.6 1.6 0 0 0 0 3.2 V21 H12 V17.2 a1.6 1.6 0 0 0 0 -3.2Z" fill="#FFF8E4" {S(1.1)}/><path d="M15 12 V19" stroke="#D9CBA6" stroke-width=".8" stroke-dasharray="1.4 1.4"/>')
do('dom-dom', 18, 16, f'<circle cx="9" cy="9" r="8" fill="#FFF3B0" opacity=".4"/><circle cx="9" cy="9" r="4.6" fill="#FFF07A" opacity=".8"/><ellipse cx="9" cy="8" rx="2.2" ry="3" fill="#5B4636" {S(.8)}/><path d="M7 6 q-4 -3 -5 1 q2 2 5 1z M11 6 q4 -3 5 1 q-2 2 -5 1z" fill="#fff" opacity=".9" stroke="{PL}" stroke-width=".6"/><circle cx="9" cy="11.4" r="2" fill="#FFE45C"/>')
do('lo', 22, 28, f'<rect x="6" y="1.5" width="10" height="4" rx="1.4" fill="#C98A52" {S(1.2)}/><path d="M4 7 H18 Q20 9 20 12 V24 Q20 26.5 17 26.5 H5 Q2 26.5 2 24 V12 Q2 9 4 7Z" fill="#DDF3FB" opacity=".75" {S(1.5)}/><path d="M5.5 12 V21" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>')
do('cay-co', 22, 30, f'<path d="M3 28 V3" {S(1.8)}/><path d="M3 4 H19 L15 9 L19 14 H3Z" fill="#E8607E" {S(1.4)}/>')
do('bang-ten', 36, 20, f'<rect x="2" y="2" width="32" height="16" rx="3" fill="#FFF8E4" {S(1.6)}/>')
do('tui', 26, 26, f'<path d="M4 9 H22 L24 24 H2Z" fill="#F2A3B5" {S(1.6)}/><path d="M8 9 Q8 2 13 2 Q18 2 18 9" fill="none" {S(1.6)}/>')
do('bac', 40, 14, f'<rect x="1.5" y="2" width="37" height="10" rx="2.5" fill="#C98A52" {S(1.6)}/><path d="M6 5 h12 M22 9 h10" stroke="#A86B38" stroke-width="1.2" stroke-linecap="round"/>')
do('luoi-ca', 34, 30, f'<path d="M4 4 H30 Q28 22 17 28 Q6 22 4 4Z" fill="#FFF8E4" {S(1.6)}/><path d="M9 4 Q10 18 17 27 M17 4 V27 M25 4 Q24 18 17 27 M5 10 H29 M7 16 H27 M10.5 22 H23.5" fill="none" stroke="#8C7A5A" stroke-width=".9"/><rect x="2" y="2" width="30" height="3.4" rx="1.6" fill="#C98A52" {S(1.1)}/>')
do('dieu', 30, 44, f'<path d="M15 2 L27 16 L15 30 L3 16Z" fill="#E8607E" {S(1.6)}/><path d="M15 2 V30 M3 16 H27" stroke="{PL}" stroke-width="1"/><path d="M15 30 q-6 5 0 8 q5 3 -2 5" fill="none" {S(1.2)}/><path d="M11 35 l5 -1 M13 41 l5 0" stroke="#FFD21F" stroke-width="2.4" stroke-linecap="round"/>')
do('ghe-da', 44, 16, f'<rect x="2" y="2" width="40" height="6" rx="2" fill="#C98A52" {S(1.5)}/><path d="M8 8 V15 M36 8 V15" {S(2)}/>')

def write():
    n = 0
    for src_dir, kinds in CHEP.items():
        for kind, names in kinds.items():
            for k in names:
                src = os.path.join(ROOT, 'art', src_dir, kind, k + '.svg'); dst = os.path.join(OUT, kind, k + '.svg'); os.makedirs(os.path.dirname(dst), exist_ok=True)
                if not os.path.exists(src): sys.exit(f've: không thấy {src}')
                if not os.path.exists(dst) or open(src, encoding='utf-8').read() != open(dst, encoding='utf-8').read(): shutil.copyfile(src, dst); n += 1
    for src, dst in XE.items():
        a = os.path.join(ROOT, 'art', 'props', 'xe', src + '.svg'); b = os.path.join(OUT, 'do', dst + '.svg')
        if not os.path.exists(a): sys.exit(f've: không thấy {a}')
        if not os.path.exists(b) or open(a, encoding='utf-8').read() != open(b, encoding='utf-8').read(): shutil.copyfile(a, b); n += 1
    # the bay at night (the firefly night): the afternoon bay of Unit 4 under a dark veil
    for k in ('vinh-chieu', 'vinh-chieu-tron'):
        inner = open(os.path.join(OUT, 'nen', k + '.svg'), encoding='utf-8').read().strip()
        nen(k.replace('chieu', 'dem'), night(inner))
    for k, v in ART.items():
        p = os.path.join(OUT, k + '.svg'); os.makedirs(os.path.dirname(p), exist_ok=True)
        old = open(p, encoding='utf-8').read() if os.path.exists(p) else None
        if old != v: open(p, 'w', encoding='utf-8').write(v); n += 1
    print(f'art/u6: {len(ART)} hình vẽ mới, {sum(len(v) for ks in CHEP.values() for v in ks.values()) + len(XE)} hình chép, {n} file mới hoặc đổi')
if __name__ == '__main__':
    write()
