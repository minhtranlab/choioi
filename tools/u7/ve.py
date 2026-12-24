#!/usr/bin/env python3
"""Vẽ hình Unit 7 (Hướng A · Cuốn sách trên đường về) ra art/u7/: nen/ (nền 200×140) và do/ (xe, đồ vật, thẻ).
Cùng nét với Unit 1–4: viền #3A1B49, màu phẳng, lớp xa nhạt nét mảnh. Nền chia ba dải theo docs/u2/luat-hinh-va-bo-cuc.md:
trên (y < 40) để trống cho thẻ và ô số · giữa (y 40–88) cảnh xa · dưới (y 88–140) chỗ chơi, nền không vẽ đồ vật.
Hình của các unit trước KHÔNG chép sang đây: tools/u7/dung-lai.txt liệt kê từng hình, build.py đọc thẳng từ art/u2, art/u3, art/u4.
Unit 5 và Unit 6 chưa có hình trên main lúc vẽ (24/12): xe, cây, chậu ở đây là hình riêng của Unit 7; khi hai unit đó xong thì đổi sang trỏ hình của họ.
Chạy lại: python3 tools/u7/ve.py  (rồi python3 tools/u7/build.py)."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(ROOT, 'art', 'u7')
from ve_chung import S, PL, FAR, sky, cloud, sun, tree, bush, far_hills, far_city, lawn, ground
ART = {}
def put(name, vb, body, bg=False):
    extra = ' preserveAspectRatio="xMidYMax meet" overflow="visible"' if bg else ' overflow="visible"'
    ART[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{extra}>{body}</svg>'
def nen(name, body): put('nen/' + name, '0 0 200 140', body, True)
def do(name, w, h, body): put('do/' + name, f'0 0 {w} {h}', body)
def cloud_tl(c='#fff'): return cloud(-16, 6, .8, c) + cloud(-130, 14, .8, c) + cloud(262, 10, .8, c)
def ripple(x, y, op=.85): return f'<path d="M{x} {y} q5 -3 10 0 q5 3 10 0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="{op}"/>'
def wheel(x, y, r=8): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#4A3A57" {S(2)}/><circle cx="{x}" cy="{y}" r="{r*.42:.1f}" fill="#D9D2E2" {S(1.4)}/>'
def card(body, c='#fff'): return f'<rect x="3" y="3" width="54" height="54" rx="9" fill="{c}" {S(2.4)}/>' + body
def planks(y0, c='#E0B07A', l='#C9955C'):
    return f'<rect x="-400" y="{y0}" width="1000" height="{320-y0}" fill="{c}"/>' + ''.join(f'<path d="M-400 {y} H600" stroke="{l}" stroke-width="1.2"/>' for y in (y0 + 13, y0 + 28, y0 + 45)) + ''.join(f'<path d="M{x} {y} v{h}" stroke="{l}" stroke-width="1.2"/>' for x, y, h in [(-60, y0, 13), (30, y0 + 13, 15), (120, y0, 13), (200, y0 + 13, 15), (70, y0 + 28, 17), (160, y0 + 28, 17), (-10, y0 + 28, 17), (260, y0, 13)]) + f'<path d="M-400 {y0} H600" {S()}/>'
# ================================================================== nền
SEA = f'<rect x="-400" y="58" width="1000" height="32" fill="#4DB7E8"/><path d="M-400 58 H600" {FAR}/>' + ''.join(ripple(x, y, .8) for x, y in [(-60, 66), (10, 74), (90, 64), (150, 76), (220, 68), (60, 82)])
ROAD = ground(88, '#E7DCC8', '#DCCFB6') + '<path d="M-400 121 H600" stroke="#fff" stroke-width="2.2" stroke-dasharray="12 10" opacity=".85"/>'
nen('duong-bien', sky() + cloud_tl() + SEA + f'<g class="bg-far"><path d="M-400 88 V40 Q-40 30 -8 52 Q8 66 4 88Z" fill="#D9D2C2" {FAR}/>' + ''.join(f'<path d="M-6 88 q{6+k*3} -{16+k*5} {14+k*4} -{20+k*4}" stroke="#6DBB86" stroke-width="2.4" fill="none" stroke-linecap="round"/>' for k in range(3)) + '</g>' + ROAD)
def river(far=True):
    s = sky() + (cloud_tl() if far else '')
    if far: s += far_hills() + f'<g class="bg-far"><path d="M150 66 v-10 q-8 -2 -7 -11 q1 -9 9 -9 q9 1 9 10 q0 8 -7 10 v10z" fill="#9BD6B0" {FAR}/></g>'
    s += f'<rect x="-400" y="{72 if far else 62}" width="1000" height="30" fill="#5DB7E8"/>' + ''.join(ripple(x, y, .8) for x, y in [(-40, 78), (40, 82), (110, 76), (170, 82), (240, 78)])
    rail = ''.join(f'<rect x="{x}" y="74" width="4" height="15" rx="1.5" fill="#9B6A45" {S(1.3)}/>' for x in range(-396, 600, 33)) + f'<path d="M-400 77 H600" stroke="#F4E3C3" stroke-width="2.6"/><path d="M-400 77 H600" {S(.9)} fill="none" stroke-dasharray="5 3"/>'
    return s + planks(88) + rail
nen('vinh-phang', sky() + '<rect x="-400" y="62" width="1000" height="28" fill="#4DB7E8"/>' + ripple(70, 70, .8) + ripple(110, 80, .8) + ripple(20, 78, .8) + ground(88, '#CDE8A8', '#BFDD96'))
nen('san-thuyen', river()); nen('san-thuyen-tron', river(False))
def san_ga(plain_=False):
    s = sky() + ('' if plain_ else cloud_tl())
    if not plain_:
        s += f'<g class="bg-far"><rect x="-400" y="46" width="1000" height="7" fill="#E9D3C2" {FAR}/><path d="M-400 46 H600" stroke="#C98C80" stroke-width="2.2"/>' + ''.join(f'<rect x="{x}" y="53" width="5" height="35" fill="#E4E0EC" {FAR}/>' for x in range(-380, 600, 62)) + f'<rect x="60" y="58" width="24" height="12" rx="2" fill="#CDE3F2" {FAR}/><circle cx="130" cy="64" r="7" fill="#fff" {FAR}/><path d="M130 64 V59.5 M130 64 H133.5" stroke="#A79BBB" stroke-width="1.2" stroke-linecap="round"/></g>'
    s += ground(88, '#E6E1EA', '#DCD5E3') + '<path d="M-400 94 H600" stroke="#FFD21F" stroke-width="3"/>'
    return s
nen('san-ga', san_ga()); nen('san-ga-tron', san_ga(True))
def toa_tau(win=True):
    s = '<rect x="-400" y="-300" width="1000" height="700" fill="#F4E3C3"/>'
    if win:
        for x in (-150, -64, 22, 108, 194, 280):
            s += f'<g class="bg-far"><rect x="{x}" y="44" width="70" height="36" rx="9" fill="#BFE8F7" {FAR}/><path d="M{x} 70 q18 -12 36 -3 q16 -9 34 2 v2 q0 9 -9 9 h-52 q-9 0 -9 -9z" fill="#A5DDBB"/><rect x="{x}" y="44" width="70" height="36" rx="9" fill="none" stroke="#C9A27A" stroke-width="3"/></g>'
    s += '<rect x="-400" y="84" width="1000" height="5" fill="#C9A27A"/>' + ground(88, '#BFD3E6', '#AFC6DC')
    return s
nen('toa-tau', toa_tau()); nen('toa-tau-tron', toa_tau(False))
nen('vuon-cat', sky() + cloud_tl() + f'<rect x="-400" y="92" width="1000" height="230" fill="#B98A5E"/><path d="M-400 92 H600" stroke="#6DBB86" stroke-width="7"/><path d="M-400 95.5 H600" {S(1.2)}/>' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="3.4" ry="2.2" fill="#A07449"/>' for x, y in [(10, 108), (44, 128), (150, 112), (182, 130), (-30, 122), (236, 118), (16, 134), (178, 104)]))
def pho(plain_=False, dusk=False):
    s = sky('#FFC9A3' if dusk else '#7FD0F5') + ('' if plain_ else cloud_tl('#FFE9DA' if dusk else '#fff'))
    if not plain_:
        s += '<g class="bg-far">'
        for x, w, h, c in [(-150, 30, 40, '#F1ECE2'), (-112, 24, 28, '#E9EDF4'), (-80, 34, 46, '#F4EEDF'), (-30, 26, 30, '#EEF1F6'), (8, 30, 42, '#F1ECE2'), (48, 22, 26, '#E9EDF4'), (80, 36, 48, '#F4EEDF'), (126, 26, 32, '#EEF1F6'), (160, 30, 44, '#F1ECE2'), (198, 24, 28, '#E9EDF4'), (230, 34, 40, '#F4EEDF'), (272, 28, 34, '#EEF1F6'), (308, 30, 44, '#F1ECE2')]:
            s += f'<rect x="{x}" y="{88-h}" width="{w}" height="{h}" fill="{c}" {FAR}/>' + ''.join(f'<rect x="{x+4+i*7}" y="{88-h+5+j*8}" width="3.6" height="4" fill="#C9D9EC"/>' for i in range(int((w-5)//7)) for j in range(int((h-8)//8)))
        s += '</g>'
    s += ground(88, '#E6E1EA', None) + '<rect x="-400" y="100" width="1000" height="220" fill="#B9B4C6"/><path d="M-400 100 H600" stroke="#8E88A0" stroke-width="1.4"/><path d="M-400 123 H600" stroke="#fff" stroke-width="2.4" stroke-dasharray="13 11" opacity=".9"/>'
    return s
nen('pho', pho()); nen('pho-tron', pho(True)); nen('pho-chieu', pho(dusk=True))
def nha_hat(night=False):
    s = (sky('#2E2A5E') + ''.join(f'<circle cx="{x}" cy="{y}" r="1.3" fill="#FFE98A"/>' for x, y in [(-60, 20), (-10, 34), (20, 14), (70, 22), (150, 16), (186, 30), (230, 18), (262, 36)]) + '<path d="M14 12 a9 9 0 1 0 9 12 a7.4 7.4 0 0 1 -9 -12z" fill="#FFE98A"/>' if night else sky('#FFC9A3') + cloud_tl('#FFE9DA')) + '<g class="bg-far">'
    for x, w, h in [(-140, 34, 30), (-98, 26, 22), (238, 30, 28), (276, 34, 22)]: s += f'<rect x="{x}" y="{88-h}" width="{w}" height="{h}" fill="#F4E6D8" {FAR}/>'
    s += '</g>'
    s += f'<rect x="36" y="50" width="128" height="38" fill="#FBF1DF" {S(1.6)}/><path d="M30 50 H170 L100 30Z" fill="#F6D9A6" {S(1.6)}/><circle cx="100" cy="43" r="4.2" fill="#FFD21F" {S(1.2)}/><rect x="32" y="47" width="136" height="5" rx="1.5" fill="#F2676B" {S(1.4)}/>'
    for x in (46, 68, 90, 110, 132, 154): s += f'<rect x="{x-3}" y="54" width="6" height="30" rx="2" fill="#fff" {S(1.2)}/>'
    for x in (57, 121): s += f'<path d="M{x-7} 86 V70 q7 -9 14 0 V86Z" fill="#8E6BBE" {S(1.2)}/>'
    s += f'<path d="M92 86 V66 q8 -10 16 0 V86Z" fill="#C2315A" {S(1.4)}/><rect x="28" y="84" width="144" height="5" rx="1.5" fill="#E9D3C2" {S(1.3)}/>'
    return s + (ground(88, '#B9AFCB', '#A99EBE') if night else ground(88, '#EADFD0', '#E0D3C0') + ''.join(f'<path d="M{x} 88 l{(x-100)*.5:.0f} 60" stroke="#D6C7B0" stroke-width="1"/>' for x in range(-40, 260, 28)))
nen('nha-hat', nha_hat()); nen('nha-hat-toi', nha_hat(True)); nen('nha-hat-tron', sky('#FFC9A3') + ground(88, '#EADFD0', '#E0D3C0'))
def san_khau(curtain=True, night=False):
    wall = '#3D2F66' if night else '#6A58A6'
    s = f'<rect x="-400" y="-300" width="1000" height="700" fill="{wall}"/>'
    if night:
        s += '<path d="M-10 -10 L70 88 H130 L210 -10Z" fill="#fff" opacity=".10"/>' + ''.join(f'<path d="M{x} {y} l1.2 2.8 l2.8 1.2 l-2.8 1.2 l-1.2 2.8 l-1.2 -2.8 l-2.8 -1.2 l2.8 -1.2z" fill="#FFE98A"/>' for x, y in [(22, 52), (60, 44), (140, 46), (178, 54), (100, 48), (-40, 50), (240, 46)])
    if curtain:
        s += ''.join(f'<path d="M{x0} -300 H{x1} V88 H{x0}Z" fill="#D9434E" {S(1.6)}/>' + ''.join(f'<path d="M{x} -300 V88" stroke="#B83340" stroke-width="1.6"/>' for x in rng) for x0, x1, rng in [(-400, 7, range(-390, 7, 12)), (193, 600, range(197, 600, 12))])
        s += f'<path d="M-400 -300 H600 V6 ' + ' '.join(f'q-11 9 -22 0' for _ in range(46)) + f' Z" fill="#E8565F" {S(1.6)}/><path d="M-400 -4 H600" stroke="#FFD21F" stroke-width="2.4"/>'
    return s + planks(88, '#E8BE8A', '#CFA06A')
nen('san-khau', san_khau()); nen('san-khau-tron', san_khau(False)); nen('san-khau-toi', san_khau(True, True))
# ================================================================== xe (mặt quay sang phải)
def xe_tai():
    return (f'<rect x="6" y="34" width="86" height="34" rx="3" fill="#E8A657" {S(2.2)}/>' + ''.join(f'<path d="M{x} 34 V68" stroke="#C98A3C" stroke-width="1.6"/>' for x in (27, 49, 71)) + f'<path d="M6 46 H92" stroke="#C98A3C" stroke-width="1.6"/>'
            + f'<path d="M94 68 V30 Q94 22 102 22 H122 Q130 22 134 30 L144 50 Q146 54 146 58 V68Z" fill="#5DB7E8" {S(2.2)}/><path d="M104 28 H122 Q126 28 128 32 L134 46 H104Z" fill="#DDF3FC" {S(1.6)}/><rect x="2" y="66" width="146" height="7" rx="3" fill="#6B5A7A" {S(1.8)}/><circle cx="143" cy="60" r="3" fill="#FFD21F" {S(1.2)}/>'
            + wheel(32, 74, 9) + wheel(60, 74, 9) + wheel(122, 74, 9))
do('xe-tai', 150, 84, xe_tai())
def thuyen():
    return (f'<ellipse cx="65" cy="64" rx="64" ry="5" fill="#fff" opacity=".55"/><path d="M6 40 H124 Q122 62 104 62 H26 Q10 62 6 40Z" fill="#C98A52" {S(2.2)}/><path d="M10 47 H120" stroke="#A56C38" stroke-width="1.6"/>'
            + f'<rect x="56" y="18" width="36" height="22" rx="3" fill="#fff" {S(2)}/><rect x="61" y="23" width="10" height="9" rx="2" fill="#BFE8F7" {S(1.4)}/><rect x="77" y="23" width="10" height="9" rx="2" fill="#BFE8F7" {S(1.4)}/><path d="M52 18 H96" stroke="#F2676B" stroke-width="4" stroke-linecap="round"/><path d="M52 18 H96" {S(1.2)} fill="none"/>'
            + f'<rect x="30" y="8" width="5" height="32" fill="#9B6A45" {S(1.4)}/><path d="M35 9 L52 15 L35 21Z" fill="#FFD21F" {S(1.4)}/>')
do('thuyen', 130, 70, thuyen())
def dau_tau():
    return (f'<rect x="8" y="32" width="64" height="30" rx="4" fill="#F2676B" {S(2.2)}/><rect x="62" y="12" width="36" height="50" rx="4" fill="#C2315A" {S(2.2)}/><rect x="70" y="20" width="20" height="16" rx="3" fill="#DDF3FC" {S(1.6)}/><rect x="18" y="16" width="11" height="17" rx="2" fill="#4A3A57" {S(1.8)}/><path d="M14 16 H33" {S(2.6)}/>'
            + f'<circle cx="24" cy="8" r="5" fill="#fff" opacity=".9" {S(1)}/><path d="M72 62 H104 L98 72 H78Z" fill="#6B5A7A" {S(1.6)}/><path d="M2 60 H8 M72 46 H8" stroke="#FFD21F" stroke-width="3" stroke-linecap="round"/><rect x="4" y="58" width="98" height="6" rx="3" fill="#6B5A7A" {S(1.8)}/>' + wheel(24, 68, 8) + wheel(48, 68, 8) + wheel(82, 66, 10))
do('dau-tau', 110, 80, dau_tau())
def toa(c, c2):
    return f'<rect x="4" y="12" width="82" height="38" rx="5" fill="{c}" {S(2.2)}/><path d="M4 22 H86" stroke="{c2}" stroke-width="3"/>' + ''.join(f'<rect x="{x}" y="26" width="14" height="13" rx="3" fill="#DDF3FC" {S(1.5)}/>' for x in (12, 30, 48, 66)) + f'<rect x="0" y="47" width="90" height="6" rx="3" fill="#6B5A7A" {S(1.8)}/>' + wheel(22, 56, 7) + wheel(68, 56, 7)
do('toa-do', 90, 64, toa('#F2676B', '#C2315A')); do('toa-xanh', 90, 64, toa('#5DB7E8', '#3E90C0'))
def xe_buyt():
    return (f'<rect x="4" y="10" width="140" height="52" rx="9" fill="#58B592" {S(2.2)}/><path d="M4 40 H144" stroke="#fff" stroke-width="4"/>' + ''.join(f'<rect x="{x}" y="17" width="18" height="17" rx="3" fill="#DDF3FC" {S(1.5)}/>' for x in (12, 34, 56, 78)) + f'<rect x="100" y="17" width="16" height="38" rx="3" fill="#DDF3FC" {S(1.6)}/><path d="M108 17 V55" {S(1.3)}/><path d="M122 17 H136 Q140 17 140 22 V34 H122Z" fill="#DDF3FC" {S(1.5)}/>'
            + f'<circle cx="141" cy="50" r="3" fill="#FFD21F" {S(1.2)}/><rect x="2" y="58" width="144" height="6" rx="3" fill="#3F8E72" {S(1.6)}/>' + wheel(34, 66, 9) + wheel(112, 66, 9))
do('xe-buyt', 150, 80, xe_buyt())
do('o-to', 90, 50, f'<path d="M6 38 V30 Q6 24 14 23 L24 22 L32 10 Q34 7 39 7 H60 Q65 7 68 11 L76 22 Q86 24 86 32 V38Z" fill="#FFB02E" {S(2.2)}/><path d="M34 12 H47 V22 H28Z" fill="#DDF3FC" {S(1.5)}/><path d="M51 12 H61 L69 22 H51Z" fill="#DDF3FC" {S(1.5)}/><circle cx="83" cy="29" r="2.6" fill="#fff" {S(1.1)}/>' + wheel(24, 40, 8) + wheel(68, 40, 8))
do('xe-dap', 70, 50, f'<path d="M16 36 L28 16 H46 L54 36 M28 16 L36 36 H16 M46 16 L36 36" fill="none" {S(2.6)}/><path d="M24 12 H33 M44 12 L48 8 H54" fill="none" {S(2.6)}/>' + ''.join(f'<circle cx="{x}" cy="36" r="11" fill="none" {S(2.6)}/><circle cx="{x}" cy="36" r="2" fill="{PL}"/>' for x in (16, 54)) + f'<path d="M28 16 L46 16" stroke="#F2676B" stroke-width="3.4" stroke-linecap="round"/>')
do('xe-may', 76, 52, f'<path d="M14 38 Q16 24 30 24 H46 L54 14 H62" fill="none" {S(2.6)}/><path d="M20 30 Q22 20 34 20 H44 Q48 20 48 24 V34 H24Z" fill="#5DB7E8" {S(2)}/><path d="M26 18 H42 Q44 14 40 13 H28 Q24 14 26 18Z" fill="#4A3A57" {S(1.6)}/><path d="M48 34 L58 18" {S(2.6)}/><circle cx="63" cy="14" r="2.6" fill="#FFD21F" {S(1.2)}/>' + wheel(16, 40, 9) + wheel(60, 40, 9))
do('may-bay', 110, 60, f'<path d="M8 32 Q10 24 24 24 H82 Q100 24 104 32 Q100 40 82 40 H24 Q10 40 8 32Z" fill="#fff" {S(2.2)}/><path d="M12 26 L4 8 H16 L28 24Z" fill="#F2676B" {S(2)}/><path d="M44 34 L30 54 H44 L64 36Z" fill="#5DB7E8" {S(2)}/><path d="M48 24 L40 10 H50 L64 24Z" fill="#5DB7E8" {S(2)}/>' + ''.join(f'<circle cx="{x}" cy="30" r="2.6" fill="#BFE8F7" {S(1.1)}/>' for x in (56, 66, 76)) + f'<path d="M88 27 Q96 27 99 31 H88Z" fill="#BFE8F7" {S(1.2)}/>')
do('truc-thang', 100, 64, f'<path d="M6 8 H74" {S(3)}/><path d="M40 8 V18" {S(2.6)}/><path d="M22 34 Q22 18 42 18 H52 Q68 18 70 36 Q70 46 58 46 H34 Q22 46 22 34Z" fill="#FFD21F" {S(2.2)}/><path d="M46 22 H52 Q62 23 64 34 H46Z" fill="#DDF3FC" {S(1.5)}/><path d="M70 34 L94 28 V36 L70 40Z" fill="#FFD21F" {S(2)}/><path d="M94 22 V42" {S(2.6)}/><path d="M28 54 H64 M36 46 V54 M56 46 V54" {S(2.4)} fill="none"/>')
# ================================================================== sách, thư, đồ vật
def book_back(): return f'<path d="M8 96 H124 V10 H118 V90 H8Z" fill="#fff" {S(1.6)}/><rect x="1" y="1" width="118" height="88" rx="6" fill="#5DB7E8" {S(1.8)}/><rect x="106" y="1" width="13" height="88" rx="5" fill="#fff" opacity=".35"/><path d="M106 2 V88" stroke="{PL}" stroke-width="1.2" stroke-dasharray="3 3" opacity=".5"/>'
do('sach-lung', 126, 98, book_back())
do('sach-mo', 120, 70, f'<path d="M4 62 Q32 54 60 62 Q88 54 116 62 V66 Q88 58 60 67 Q32 58 4 66Z" fill="#5DB7E8" {S(1.8)}/><path d="M6 10 Q34 2 60 12 V62 Q34 54 6 62Z" fill="#fff" {S(2)}/><path d="M114 10 Q86 2 60 12 V62 Q86 54 114 62Z" fill="#fff" {S(2)}/>' + ''.join(f'<path d="M{x} {y} q12 -3 24 0" stroke="#D9CFE2" stroke-width="1.6" fill="none" stroke-linecap="round"/>' for x, y in [(72, 24), (72, 33), (72, 42)]))
LEAF = 'M20 44 Q2 30 6 14 Q10 2 20 2 Q30 2 34 14 Q38 30 20 44Z'
do('la-thu', 40, 46, f'<path d="{LEAF}" fill="#7FD79A" {S(2)}/><path d="M20 44 V10" stroke="#3FA35B" stroke-width="1.6"/><path d="M12 18 h7 M22 22 h8 M11 27 h8 M22 31 h7" stroke="{PL}" stroke-width="1.5" stroke-linecap="round"/>')
do('la-to', 80, 30, f'<path d="M4 18 Q18 2 44 4 Q70 6 77 18 Q62 28 40 27 Q16 28 4 18Z" fill="#7FD79A" {S(2)}/><path d="M6 18 Q40 12 76 18" stroke="#3FA35B" stroke-width="1.6" fill="none"/>')
do('o-hoi', 40, 40, f'<rect x="4" y="4" width="32" height="32" rx="7" fill="#fff" opacity=".7" stroke="{PL}" stroke-width="2" stroke-dasharray="4 3"/><text x="20" y="29" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="24" fill="#C2315A">?</text>')
do('ban-do', 44, 36, f'<path d="M4 8 L16 4 L28 8 L40 4 V28 L28 32 L16 28 L4 32Z" fill="#F6E3B4" {S(2)}/><path d="M16 4 V28 M28 8 V32" stroke="#D9BE84" stroke-width="1.4"/><path d="M9 20 q5 -6 10 -1 q4 4 8 -3" stroke="#5DB7E8" stroke-width="1.8" fill="none" stroke-dasharray="3 2.4"/><path d="M30 13 l5 5 M35 13 l-5 5" stroke="#E8484F" stroke-width="2.4" stroke-linecap="round"/>')
do('hop-mo', 60, 44, f'<path d="M6 14 H54 V40 H6Z" fill="#E8B77A" {S(2.2)}/><path d="M6 14 L0 4 H14 L20 14Z M54 14 L60 4 H46 L40 14Z" fill="#F3CF9B" {S(2)}/><path d="M6 14 H54" {S(2.6)}/><rect x="8" y="15" width="44" height="7" fill="#8A5A36" opacity=".55"/>')
def mat(c, c2): return f'<path d="M6 4 H64 L70 14 H0Z" fill="{c}" {S(2)}/><path d="M12 9 H58" stroke="{c2}" stroke-width="2" stroke-linecap="round"/>'
def cube(c, c2, c3): return f'<path d="M4 14 H32 V40 H4Z" fill="{c}" {S(2.2)}/><path d="M4 14 L12 4 H40 L32 14Z" fill="{c2}" {S(2)}/><path d="M32 14 L40 4 V30 L32 40Z" fill="{c3}" {S(2)}/>'
do('hop-do', 44, 42, cube('#F2676B', '#F79A9C', '#C2315A')); do('hop-lam', 44, 42, cube('#5DB7E8', '#9AD4F2', '#3E90C0'))
do('hop-mo-truoc', 60, 44, f'<path d="M6 22 H54 V40 H6Z" fill="#E8B77A" {S(2.2)}/>')
do('o-do', 70, 16, mat('#F2676B', '#C2315A')); do('o-xanh', 70, 16, mat('#5DB7E8', '#3E90C0')); do('o-vang', 70, 16, mat('#FFD21F', '#E0A800'))
def face(x, y, r, mouth='smile', tear=False):
    m = {'smile': f'<path d="M{x-r*.4} {y+r*.25} q{r*.4} {r*.4} {r*.8} 0" {S(1.5)} fill="none"/>', 'sad': f'<path d="M{x-r*.4} {y+r*.5} q{r*.4} -{r*.4} {r*.8} 0" {S(1.5)} fill="none"/>'}[mouth]
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFD45E" {S(1.6)}/><circle cx="{x-r*.35}" cy="{y-r*.2}" r="1.3" fill="{PL}"/><circle cx="{x+r*.35}" cy="{y-r*.2}" r="1.3" fill="{PL}"/>' + m + (f'<path d="M{x+r*.5} {y+r*.1} q2 4 0 5 q-2 -1 0 -5z" fill="#5DB7E8"/>' if tear else '')
do('the-om', 60, 60, card(face(22, 24, 9) + face(38, 24, 9) + f'<path d="M12 50 Q12 36 22 36 H38 Q48 36 48 50Z" fill="#FF9DB5" {S(1.8)}/><path d="M16 44 Q30 36 44 44" {S(1.6)} fill="none"/><path d="M30 8 q-4 -5 -7 -1 q-2 4 7 9 q9 -5 7 -9 q-3 -4 -7 1z" fill="#E8484F" {S(1.2)}/>'))
do('the-chia', 60, 60, card(f'<path d="M6 40 Q10 30 22 32 L34 34 Q38 36 34 40 L22 42 L34 46 L48 40 Q54 38 54 44 L38 54 H8Z" fill="#FFD9B0" {S(1.8)}/><circle cx="30" cy="20" r="11" fill="#F2676B" {S(1.8)}/><path d="M23 15 q4 -4 9 -2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'))
do('the-bo-di', 60, 60, card(face(16, 22, 8, 'sad', True) + ''.join(f'<path transform="translate({x} {y}) rotate(-20)" d="M0 0 q-3 -7 1 -9 q4 0 3 9 q0 4 -2 4 q-2 0 -2 -4z" fill="#6B5A7A"/>' for x, y in [(30, 44), (38, 36), (44, 46), (52, 38)]) + f'<path d="M30 20 H50 M44 14 L51 20 L44 26" {S(2.4)} fill="none"/>'))
do('the-to', 80, 80, f'<rect x="4" y="4" width="72" height="72" rx="12" fill="#fff" {S(2.6)}/>')
def place(body, c): return f'<rect x="3" y="3" width="64" height="44" rx="8" fill="{c}" {S(2.2)}/>' + body
do('the-duong', 70, 50, place(f'<rect x="3.5" y="24" width="63" height="16" fill="#8E88A0"/><path d="M8 32 H62" stroke="#fff" stroke-width="2.2" stroke-dasharray="7 6"/><rect x="3" y="3" width="64" height="44" rx="8" fill="none" {S(2.2)}/>', '#CDEFC9'))
do('the-nuoc', 70, 50, place(''.join(f'<path d="M8 {y} q7 -5 14 0 q7 5 14 0 q7 -5 14 0 q6 4 12 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>' for y in (17, 27, 37)), '#4DB7E8'))
do('the-troi', 70, 50, place(f'<path d="M20 32 h26 a7 7 0 0 0 -2 -13 a9 9 0 0 0 -17 -1 a6 6 0 0 0 -7 14z" fill="#fff" {S(1.6)}/>', '#BFE8F7'))
do('hinh-tron', 50, 50, f'<circle cx="25" cy="25" r="22" fill="#F2676B" {S(2.4)}/>'); do('hinh-vuong', 50, 50, f'<rect x="4" y="4" width="42" height="42" fill="#5DB7E8" {S(2.4)}/>')
do('hinh-cn', 76, 46, f'<rect x="4" y="4" width="68" height="38" fill="#FFD21F" {S(2.4)}/>'); do('hinh-tg', 56, 50, f'<path d="M28 4 L52 46 H4Z" fill="#58B592" {S(2.4)}/>')
do('dia-to', 120, 24, f'<ellipse cx="60" cy="12" rx="58" ry="10" fill="#fff" {S(2)}/><ellipse cx="60" cy="11" rx="46" ry="6" fill="#EEF1F6"/>')
do('tham-la', 100, 22, f'<path d="M4 12 Q20 1 50 2 Q82 2 96 12 Q80 21 50 20 Q18 21 4 12Z" fill="#6DBB86" {S(2)}/><path d="M50 3 L50 12 L78 16" stroke="#3FA35B" stroke-width="1.6" fill="none"/>')
do('day-dai', 200, 12, f'<path d="M2 4 Q50 11 100 5 Q150 0 198 6" stroke="{PL}" stroke-width="1.8" fill="none"/>')
do('dieu', 50, 60, f'<path d="M25 2 L44 22 L25 44 L6 22Z" fill="#FF9F1C" {S(2.2)}/><path d="M25 2 V44 M6 22 H44" stroke="#E07B00" stroke-width="1.6"/><path d="M25 44 q-6 6 0 9 q6 3 0 6" {S(1.6)} fill="none"/><path d="M20 49 l-5 -2 l1 5z M30 55 l5 -2 l-1 5z" fill="#F2676B" {S(1)}/>')
do('bong-do', 40, 40, f'<circle cx="20" cy="20" r="17" fill="#F2676B" {S(2.2)}/><path d="M11 13 q5 -5 11 -4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>')
# ================================================================== cây (Unit 5)
POT = f'<path d="M10 0 H40 L36 26 H14Z" fill="#E08A5A" {S(2.2)}/><rect x="7" y="-5" width="36" height="8" rx="3" fill="#EFA277" {S(2)}/>'
def pot(y): return f'<g transform="translate(0 {y})">{POT}<ellipse cx="25" cy="-4" rx="14" ry="2.2" fill="#8A5A36"/></g>'
do('chau', 50, 40, pot(12))
do('hat-to', 20, 24, f'<path d="M10 2 Q19 10 16 18 Q13 23 10 23 Q7 23 4 18 Q1 10 10 2Z" fill="#B5733E" {S(1.8)}/><path d="M8 8 q-2 5 0 9" stroke="#E0A66E" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
def leafp(x, y, d=1, c='#58B592'): return f'<path d="M{x} {y} q{12*d} -10 {20*d} -2 q{-6*d} 10 {-20*d} 2z" fill="{c}" {S(1.6)}/>'
do('hat-giong', 50, 46, pot(18) + f'<path d="M25 8 Q30 12 28.5 16 Q27 18.5 25 18.5 Q23 18.5 21.5 16 Q20 12 25 8Z" fill="#B5733E" {S(1.4)}/>')
do('mam', 50, 58, pot(30) + f'<path d="M25 26 V16" stroke="#3FA35B" stroke-width="3" stroke-linecap="round"/>' + leafp(25, 17, 1, '#7FD79A') + leafp(25, 19, -1, '#7FD79A'))
do('cay-con', 50, 76, pot(48) + f'<path d="M25 44 V14" stroke="#3FA35B" stroke-width="3.4" stroke-linecap="round"/>' + leafp(25, 34, 1) + leafp(25, 28, -1) + leafp(25, 20, 1) + leafp(25, 16, -1))
def bloom(x, y, r=7, c='#FFD21F'):   # a sunflower (Unit 5: the big seeds of Pip's mum grow into sunflowers)
    return ''.join(f'<ellipse transform="rotate({k*36} {x} {y})" cx="{x}" cy="{y-r*1.05:.1f}" rx="{r*.36:.1f}" ry="{r*.62:.1f}" fill="{c}" {S(1.2)}/>' for k in range(10)) + f'<circle cx="{x}" cy="{y}" r="{r*.66:.1f}" fill="#8A5A36" {S(1.4)}/>'
do('cay-hoa', 50, 90, pot(62) + f'<path d="M25 58 V20" stroke="#3FA35B" stroke-width="3.4" stroke-linecap="round"/>' + leafp(25, 48, 1) + leafp(25, 40, -1) + leafp(25, 32, 1) + bloom(25, 15))
do('cay-heo', 50, 76, pot(48) + f'<path d="M25 44 V26 Q25 14 38 18" stroke="#9BB86A" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M25 36 q-12 2 -14 12 q10 0 14 -12z" fill="#C9C77A" {S(1.6)}/><path d="M25 30 q12 4 12 13 q-9 -2 -12 -13z" fill="#C9C77A" {S(1.6)}/>' + ''.join(f'<circle cx="{38+math.cos(a)*5:.1f}" cy="{21+math.sin(a)*5:.1f}" r="3.4" fill="#E9B7C4" {S(1.2)}/>' for a in [k*math.pi*2/5 for k in range(5)]) + f'<circle cx="38" cy="21" r="2.8" fill="#E8C95A" {S(1.2)}/>')
do('cay-toi', 70, 80, f'<path d="M6 12 H64 V76 H6Z" fill="#6B5A7A" {S(2.2)}/><path d="M6 12 L0 2 H16 L22 12Z M64 12 L70 2 H54 L48 12Z" fill="#8E7BA0" {S(2)}/><g transform="translate(10 0)">' + pot(50) + f'<path d="M25 46 V22" stroke="#D9DFAE" stroke-width="3" stroke-linecap="round"/>' + leafp(25, 38, 1, '#E7EBC4') + leafp(25, 30, -1, '#E7EBC4') + '</g>')
do('binh-tuoi', 60, 48, f'<path d="M14 18 H42 V44 H14Z" fill="#5DB7E8" {S(2.2)}/><path d="M42 24 L54 12" {S(4.6)}/><path d="M42 24 L54 12" stroke="#5DB7E8" stroke-width="2.4" stroke-linecap="round"/><path d="M50 6 L59 15 L56 18 L47 9Z" fill="#3E90C0" {S(1.6)}/><path d="M14 22 Q2 22 2 32 Q2 42 14 40" fill="none" {S(2.4)}/><path d="M18 18 Q28 6 38 18" fill="none" {S(2.4)}/>')
# a big plant in four parts that fit together on the cut ground of nen/vuon-cat (the ground line is at y = 92 of the scene)
do('bp-hoa', 44, 44, bloom(22, 22, 11)); do('bp-la', 60, 30, f'<path d="M4 22 Q22 -2 56 8 Q40 32 4 22Z" fill="#58B592" {S(2.2)}/><path d="M6 21 Q30 12 54 9" stroke="#3FA35B" stroke-width="1.6" fill="none"/>')
do('bp-than', 14, 80, f'<rect x="3.5" y="2" width="7" height="76" rx="3.5" fill="#3FA35B" {S(2)}/>')
do('bp-re', 60, 40, f'<path d="M30 2 V22 M30 8 Q18 12 12 26 M30 8 Q42 12 48 26 M30 16 Q24 24 22 36 M30 16 Q36 24 38 36 M30 22 V38" stroke="#F4E3C3" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M30 2 V22 M30 8 Q18 12 12 26 M30 8 Q42 12 48 26 M30 16 Q24 24 22 36 M30 16 Q36 24 38 36 M30 22 V38" stroke="{PL}" stroke-width=".9" fill="none" stroke-linecap="round" opacity=".55"/>')
CLOUD = 'M14 34 h34 a9 9 0 0 0 -3 -17 a12 12 0 0 0 -22 -1 a8 8 0 0 0 -9 18z'
do('the-nang', 60, 60, card(f'<g transform="translate(30 30)">' + ''.join(f'<path d="M{math.cos(k*math.pi/4)*14:.1f} {math.sin(k*math.pi/4)*14:.1f} L{math.cos(k*math.pi/4)*20:.1f} {math.sin(k*math.pi/4)*20:.1f}" stroke="#FFB02E" stroke-width="3" stroke-linecap="round"/>' for k in range(8)) + f'<circle r="10.5" fill="#FFD21F" {S(1.8)}/></g>', '#DDF3FC'))
do('the-mua', 60, 60, card(f'<path d="{CLOUD}" fill="#B9B4C6" {S(1.8)}/>' + ''.join(f'<path d="M{x} 40 l-3 8" stroke="#3E90C0" stroke-width="3" stroke-linecap="round"/>' for x in (22, 31, 40)), '#DDF3FC'))
do('the-gio', 60, 60, card(f'<path d="M10 22 H34 q8 0 8 -6 q0 -6 -6 -6 M10 32 H44 q8 0 8 6 q0 6 -6 6 M10 42 H28" {S(2.8)} fill="none"/><path d="M18 50 q-6 -2 -4 -7 q6 1 4 7z" fill="#7FD79A" {S(1.2)}/>', '#DDF3FC'))
do('the-may', 60, 60, card(f'<path d="{CLOUD}" fill="#fff" {S(1.8)}/><path transform="translate(6 12) scale(.8)" d="{CLOUD}" fill="#EEF1F6" {S(2)}/>', '#DDF3FC'))
do('may-mua', 70, 60, f'<path transform="translate(2 -6) scale(1.1)" d="{CLOUD}" fill="#B9B4C6" {S(1.8)}/>' + ''.join(f'<path d="M{x} {y} l-3 8" stroke="#3E90C0" stroke-width="3" stroke-linecap="round"/>' for x, y in [(20, 36), (32, 36), (44, 36), (26, 48), (38, 48)]))
do('bien-cay', 60, 60, card(f'<rect x="27" y="34" width="6" height="16" rx="2" fill="#B5733E" {S(1.4)}/><path d="M30 8 q13 -1 15 11 q6 6 0 13 q-6 4 -13 2 q-7 3 -13 -3 q-5 -7 1 -13 q1 -10 10 -10z" fill="#2FA877" {S(1.8)}/><circle cx="24" cy="22" r="2.6" fill="#F2676B"/><circle cx="36" cy="27" r="2.6" fill="#F2676B"/>', '#E8F8E4'))
do('bien-con-vat', 60, 60, card(f'<path d="M16 46 V32 Q14 20 24 18 Q24 10 30 10 Q36 10 36 18 Q46 20 44 32 V46Z" fill="#fff" {S(1.8)}/><path d="M26 10 q4 -6 8 0" fill="#F2676B" {S(1.2)}/><circle cx="26" cy="24" r="1.6" fill="{PL}"/><circle cx="34" cy="24" r="1.6" fill="{PL}"/><path d="M27 29 L30 33 L33 29Z" fill="#FFB02E" {S(1)}/><path d="M22 46 v6 M38 46 v6" stroke="#FFB02E" stroke-width="2.4" stroke-linecap="round"/>', '#FFF1DC'))
# ================================================================== nhà hát
do('ghe', 40, 50, f'<rect x="6" y="4" width="28" height="26" rx="7" fill="#D9434E" {S(2)}/><rect x="3" y="26" width="34" height="11" rx="5" fill="#F2676B" {S(2)}/><path d="M9 37 V47 M31 37 V47" {S(2.6)}/>')
def cake(cut):
    b = f'<ellipse cx="40" cy="38" rx="38" ry="5" fill="#fff" {S(1.6)}/><path d="M8 20 H72 V36 Q40 42 8 36Z" fill="#FFE3B8" {S(2)}/><path d="M8 20 Q40 12 72 20 Q40 28 8 20Z" fill="#FF9DB5" {S(2)}/><path d="M8 27 Q40 33 72 27" stroke="#F2676B" stroke-width="2.4" fill="none"/>'
    return b + f'<path d="M{cut} 15 V39" stroke="{PL}" stroke-width="2.4" stroke-dasharray="4 3"/><path d="M{cut-3} 8 h6 l-3 6z" fill="#B9B4C6" {S(1.2)}/>'
do('banh-doi', 80, 44, cake(40)); do('banh-lech', 80, 44, cake(60))
def hand(c): return f'<path d="M14 30 Q8 22 12 16 Q15 13 18 18 L20 22 V8 Q20 4 23 4 Q26 4 26 8 V18 V5 Q26 1 29 1 Q32 1 32 5 V18 V7 Q32 3 35 3 Q38 3 38 7 V20 V12 Q38 8 41 8 Q44 8 44 12 V30 Q44 42 32 42 H26 Q18 42 14 30Z" fill="{c}"/>'
do('ban-tay-do', 54, 46, hand('#F2676B')); do('ban-tay-xanh', 54, 46, hand('#5DB7E8'))
do('pip-sach', 60, 50, f'<path d="M4 44 Q16 30 30 40 Q44 30 56 44 V12 Q44 2 30 10 Q16 2 4 12Z" fill="#7FD79A" {S(2)}/><path d="M30 10 V40" stroke="#3FA35B" stroke-width="1.8"/>' + ''.join(f'<g transform="translate({x} {y}) scale(.5)"><ellipse cx="0" cy="6" rx="6" ry="7" fill="#8A6A3E"/><circle cx="-6" cy="-4" r="2.6" fill="#8A6A3E"/><circle cx="0" cy="-7" r="2.6" fill="#8A6A3E"/><circle cx="6" cy="-4" r="2.6" fill="#8A6A3E"/></g>' for x, y in [(14, 20), (20, 32), (42, 18), (46, 32)]))
do('ve', 50, 28, f'<path d="M3 3 H47 V10 a4 4 0 0 0 0 8 V25 H3 V18 a4 4 0 0 0 0 -8Z" fill="#FFE98A" {S(1.8)}/><path d="M14 4 V24" stroke="{PL}" stroke-width="1.2" stroke-dasharray="2.4 2.4"/><path d="M20 10 H40 M20 17 H34" stroke="#C9955C" stroke-width="2" stroke-linecap="round"/>')
do('ve-to', 100, 60, f'<path d="M4 4 H96 V22 a8 8 0 0 0 0 16 V56 H4 V38 a8 8 0 0 0 0 -16Z" fill="#FFF6D6" {S(2.2)}/><path d="M24 6 V54" stroke="{PL}" stroke-width="1.4" stroke-dasharray="3 3"/>' + wheel(14, 30, 5))
def tcard(body, skyc): return f'<rect x="3" y="3" width="64" height="44" rx="8" fill="{skyc}" {S(2.2)}/>' + body + f'<rect x="3" y="3" width="64" height="44" rx="8" fill="none" {S(2.2)}/>'
do('the-sang', 70, 50, tcard(f'<circle cx="35" cy="32" r="11" fill="#FFD21F" {S(1.6)}/>' + ''.join(f'<path d="M{35+math.cos(a)*14:.1f} {32+math.sin(a)*14:.1f} L{35+math.cos(a)*19:.1f} {32+math.sin(a)*19:.1f}" stroke="#FFB02E" stroke-width="2.4" stroke-linecap="round"/>' for a in [math.pi + k*math.pi/6 for k in range(7)]) + '<rect x="3.5" y="32" width="63" height="14" fill="#4DB7E8"/><path d="M12 39 q5 -3 10 0 q5 3 10 0 M40 41 q5 -3 10 0 q5 3 10 0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>', '#FFE9C9'))
do('the-chieu', 70, 50, tcard(f'<circle cx="52" cy="14" r="6.5" fill="#FFD21F" {S(1.4)}/><rect x="3.5" y="36" width="63" height="10" fill="#8FE0A6"/><rect x="10" y="22" width="26" height="13" rx="3" fill="#F2676B" {S(1.4)}/><rect x="14" y="25" width="6" height="5" rx="1" fill="#DDF3FC"/><rect x="24" y="25" width="6" height="5" rx="1" fill="#DDF3FC"/><rect x="38" y="18" width="14" height="17" rx="3" fill="#C2315A" {S(1.4)}/><rect x="41" y="21" width="7" height="6" rx="1" fill="#DDF3FC"/><circle cx="17" cy="37" r="3.2" fill="#4A3A57"/><circle cx="29" cy="37" r="3.2" fill="#4A3A57"/><circle cx="45" cy="37" r="3.6" fill="#4A3A57"/>', '#7FD0F5'))
do('the-toi', 70, 50, tcard(f'<path d="M50 9 a8 8 0 1 0 8 11 a6.5 6.5 0 0 1 -8 -11z" fill="#FFE98A" {S(1.2)}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="1.2" fill="#FFE98A"/>' for x, y in [(12, 10), (24, 16), (36, 8), (62, 30), (10, 26)]) + f'<rect x="3.5" y="38" width="63" height="8" fill="#6A58A6"/><rect x="16" y="24" width="38" height="14" fill="#FBF1DF" {S(1.4)}/><path d="M13 24 H57 L35 14Z" fill="#F6D9A6" {S(1.4)}/><path d="M31 38 V30 q4 -5 8 0 V38Z" fill="#C2315A" {S(1.2)}/>', '#3D2F66'))
do('the-tho', 60, 60, card(face(22, 28, 12) + f'<path d="M38 24 H50 q5 0 5 -4 M38 31 H54 M38 38 H48 q5 0 5 4" {S(2.4)} fill="none"/>'))
do('man-do', 120, 90, f'<path d="M2 2 H118 V84 q-9.7 6 -19.3 0 q-9.7 -6 -19.3 0 q-9.7 6 -19.3 0 q-9.7 -6 -19.3 0 q-9.7 6 -19.3 0 q-9.7 -6 -19.3 0Z" fill="#D9434E" {S(2.2)}/>' + ''.join(f'<path d="M{x} 4 V82" stroke="#B83340" stroke-width="1.8"/>' for x in range(14, 118, 13)) + f'<path d="M2 8 H118" stroke="#FFD21F" stroke-width="3"/>')
do('quay', 90, 70, f'<rect x="6" y="30" width="78" height="38" rx="3" fill="#F6D9A6" {S(2.2)}/><path d="M2 30 H88 L80 10 H10Z" fill="#F2676B" {S(2.2)}/>' + ''.join(f'<path d="M{x} 10 L{x-4+ (x-45)*.09:.0f} 30" stroke="#fff" stroke-width="5"/>' for x in (24, 45, 66)) + f'<path d="M2 30 H88 L80 10 H10Z" fill="none" {S(2.2)}/><rect x="14" y="38" width="62" height="8" rx="2" fill="#E2B978"/>')
do('bang-ten', 80, 34, f'<rect x="3" y="3" width="74" height="28" rx="6" fill="#fff" {S(2)}/>')
# Unit 6 có hình của các thứ này từ tối 24/12: Unit 7 dùng đúng hình của Unit 6 (tools/u7/dung-lai.txt), không ghi bản vẽ riêng ra art/u7 nữa
CUA_U6 = ['xe-tai', 'thuyen', 'dau-tau', 'toa-do', 'toa-xanh', 'xe-buyt', 'o-to', 'xe-dap', 'xe-may', 'may-bay', 'truc-thang', 've', 'dieu', 'binh-tuoi', 'la-thu']
def write():
    n = 0
    for k in CUA_U6:
        ART.pop('do/' + k, None); p = os.path.join(OUT, 'do', k + '.svg')
        if os.path.exists(p) and os.path.exists(os.path.join(ROOT, 'art', 'u6', 'do', ('thu-la' if k == 'la-thu' else k) + '.svg')): os.remove(p)
    for k, v in ART.items():
        p = os.path.join(OUT, k + '.svg'); os.makedirs(os.path.dirname(p), exist_ok=True)
        old = open(p, encoding='utf-8').read() if os.path.exists(p) else None
        if old != v: open(p, 'w', encoding='utf-8').write(v); n += 1
    print(f'art/u7: {len(ART)} hình vẽ ({sum(1 for k in ART if k.startswith("nen/"))} nền, {sum(1 for k in ART if k.startswith("do/"))} đồ vật), {n} file mới hoặc đổi')
if __name__ == '__main__': write()
