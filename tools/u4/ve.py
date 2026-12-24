#!/usr/bin/env python3
"""Vẽ hình Unit 4 (Hướng A · Theo dòng nước về nhà) ra art/u4/: nen/ (nền 200×140) và do/ (con vật, đồ vật).
Cùng nét với Unit 1 và Unit 2: viền #3A1B49, màu phẳng, lớp xa nhạt nét mảnh. Nền chia ba dải theo docs/u2/luat-hinh-va-bo-cuc.md:
trên (y < 40) để trống cho thẻ và ô số · giữa (y 40–88) cảnh xa · dưới (y 88–140) chỗ chơi, nền không vẽ đồ vật.
Hình dùng lại của Unit 2 (Pip, ếch, chim, thỏ, vịt, cá, lợn, cà rốt…) được CHÉP từ art/u2 sang art/u4 (danh sách CHEP bên dưới); art/u2 không bị sửa.
Chạy lại: python3 tools/u4/ve.py  (rồi python3 tools/u4/build.py)."""
import os, sys, math, shutil, re
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(ROOT, 'art', 'u4'); U2 = os.path.join(ROOT, 'art', 'u2')
import ve_chung as V
from ve_chung import S, PL, FAR, sky, cloud, sun, tree, bush, rock, flower, far_hills, lawn, ground, fence
ART = {}
def put(name, vb, body, bg=False):
    extra = ' preserveAspectRatio="xMidYMax meet" overflow="visible"' if bg else ' overflow="visible"'
    ART[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{extra}>{body}</svg>'
def nen(name, body): put('nen/' + name, '0 0 200 140', body, True)
def do(name, w, h, body): put('do/' + name, f'0 0 {w} {h}', body)
CHEP = {'nen': ['san-choi', 'san-choi-tron', 'ho-cat', 'ho-cat-tron', 'bo-suoi', 'trang-so'],
        'do': ['pip', 'pip-vui', 'pip-o', 'pip-ngoi', 'pip-ngu', 'pip-chao', 'pip-so', 'pip-nup', 'pip-tiec', 'ech', 'chim', 'tho', 'vit-me', 'vit-con', 'ca', 'heo', 'chuong', 'gio', 'so-manh-moi',
               'ca-rot', 'tao', 'bui', 'khuc-cay', 'da-to', 'vo-trung', 'la-roi', 'mat-troi', 'bong-bong', 'tham', 'but-chi', 'phao-hoa', 'dau-chan-to', 'dau-chan', 'buom', 'tim', 'not-nhac', 'mu-tiec', 'tat', 'mu', 'banh', 'xoai', 'dia', 'ao-nho']}
def eye(x, y, r=2.3): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{PL}"/><circle cx="{x+r*.35:.1f}" cy="{y-r*.4:.1f}" r="{r*.38:.1f}" fill="#fff"/>'
def blush(x, y, r=2.2): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FF9DB5" opacity=".7"/>'
def leg(x, y, h, c, w=5): return f'<rect x="{x-w/2}" y="{y}" width="{w}" height="{h}" rx="{w/2.2:.1f}" fill="{c}" {S(1.8)}/>'
def cloud_tl(c='#fff'): return cloud(-16, 6, .8, c) + cloud(-130, 14, .8, c) + cloud(262, 10, .8, c)
def ripple(x, y, op=.85): return f'<path d="M{x} {y} q5 -3 10 0 q5 3 10 0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="{op}"/>'
def far_trees(y=88, c='#9BD6B0', xs=(-90, -52, -14, 24, 60, 98, 136, 172, 210, 250, 290)):
    return '<g class="bg-far">' + ''.join(f'<path d="M{x} {y} v-12 q-10 -2 -9 -13 q1 -11 11 -11 q11 1 11 12 q0 10 -9 12 v12z" fill="{c}" {FAR}/>' for x in xs) + '</g>'
# ================================================================== nền
GR = '#8FE0A6'
def plain(skyc='#7FD0F5', g=None, cl=True): return sky(skyc) + (cloud_tl() if cl else '') + (g or lawn(88))
def nong_trai(gate=True, mud=False):
    barn = f'<g class="bg-far"><path d="M128 88 V58 L150 44 L172 58 V88Z" fill="#F3B4A6" {FAR}/><path d="M124 60 L150 42 L176 60" fill="none" stroke="#C98C80" stroke-width="2.4" stroke-linejoin="round"/><rect x="143" y="68" width="14" height="20" fill="#E9D3C2" {FAR}/><path d="M143 68 L157 88 M157 68 L143 88" {FAR} fill="none"/><rect x="182" y="52" width="13" height="36" rx="5" fill="#E4E0EC" {FAR}/><path d="M182 56 q6.5 -9 13 0" fill="#D2CCE0" {FAR}/></g>'
    s = sky() + cloud_tl() + far_hills() + barn
    if gate: s += lawn(88) + fence(88, gap=(86, 108)) + f'<rect x="82" y="68" width="6" height="22" rx="2" fill="#C98A52" {S(1.4)}/><rect x="112" y="68" width="6" height="22" rx="2" fill="#C98A52" {S(1.4)}/>'
    else: s += lawn(88) + fence(88)
    return s
def chuong_trong():
    wall = f'<rect x="-400" y="-300" width="1000" height="388" fill="#E7B98B"/>' + ''.join(f'<path d="M{x} -300 V88" stroke="#CF9B6B" stroke-width="1.2"/>' for x in range(-400, 600, 22))
    wall += f'<rect x="-400" y="36" width="1000" height="6" fill="#B9814F" {S(1.2)}/>'
    win = f'<rect x="-8" y="6" width="30" height="24" rx="3" fill="#BFE8F7" {S(1.6)}/><path d="M7 6 V30 M-8 18 H22" {S(1.4)}/>'
    return wall + win + ground(88, '#F3DFA2', '#EBD38E')
def san_kho():
    wall = f'<g class="bg-far"><path d="M-60 88 V54 L-20 38 L20 54 V88Z" fill="#F3B4A6" {FAR}/><rect x="-30" y="64" width="20" height="24" fill="#E9D3C2" {FAR}/><path d="M150 88 q4 -22 26 -22 q24 0 28 22z" fill="#F4E3A3" {FAR}/><path d="M160 76 h30 M156 82 h40" {FAR} fill="none"/></g>'
    return sky() + cloud_tl() + far_hills() + wall + ground(88, '#EAD2A8', '#E2C594')
def ao(close=False):
    far = far_hills('#C9EBD3', '#B2E2C2') + far_trees(84)
    if close:
        return sky() + cloud_tl() + far + f'<rect x="-400" y="84" width="1000" height="240" fill="#7CCBEA"/><path d="M-400 84 H600" {S()}/>' + ''.join(ripple(x, y) for x, y in [(-60, 96), (30, 132), (150, 94), (240, 120), (96, 136)])
    w = f'<path d="M112 88 Q106 104 118 118 Q126 132 118 150 H600 V88Z" fill="#7CCBEA" {S()}/>' + ''.join(ripple(x, y) for x, y in [(130, 98), (160, 114), (140, 130), (178, 96)])
    return sky() + cloud_tl() + far + lawn(88) + w
def bo_lau(plain_=False):
    river = f'<rect x="-400" y="68" width="1000" height="20" fill="#7CCBEA"/><path d="M-400 68 H600" {FAR}/>' + ripple(20, 76, .7) + ripple(120, 80, .7) + ripple(-70, 79, .7) + ripple(230, 75, .7)
    def reed(x, y, s=1): return f'<g transform="translate({x} {y}) scale({s})"><path d="M0 0 V-24 M4 0 V-18 M-4 0 V-20" stroke="#5E9B57" stroke-width="1.6" stroke-linecap="round"/><rect x="-1.6" y="-30" width="3.2" height="8" rx="1.6" fill="#9B6A45" stroke="{PL}" stroke-width=".8"/><rect x="2.6" y="-23" width="3" height="7" rx="1.5" fill="#9B6A45" stroke="{PL}" stroke-width=".8"/></g>'
    reeds = '' if plain_ else ''.join(reed(x, 88, s) for x, s in [(-30, 1), (-18, .8), (2, .9), (196, .9), (212, 1), (228, .8)])
    return sky() + cloud_tl() + far_hills('#C9EBD3', '#B2E2C2', -8) + river + lawn(88) + reeds
def rung_gia(plain_=False, path=False):
    s = f'<rect x="-400" y="-300" width="1000" height="700" fill="#BFE8CF"/>'
    s += '<path d="M-400 -300 H600 V20 ' + ' '.join(f'q-12 14 -25 0' for _ in range(40)) + f'Z" fill="#2E9C74" {S(1.4)}/>'
    if not plain_:
        s += '<g class="bg-far">' + ''.join(f'<rect x="{x}" y="14" width="{w}" height="76" fill="#A9C9A4" {FAR}/>' for x, w in [(-70, 9), (-24, 7), (46, 8), (96, 6), (140, 9), (200, 7), (246, 9)]) + '</g>'
        s += ''.join(f'<path d="M{x} 20 q6 22 -2 40" stroke="#4FAE7F" stroke-width="1.6" fill="none" stroke-linecap="round"/>' for x in (-40, 70, 170, 226))
        s += f'<path d="M-56 88 V10 H-34 V88Z" fill="#9B6A45" {S()}/><path d="M236 88 V10 H258 V88Z" fill="#9B6A45" {S()}/>'
    s += ground(88, '#7BCB8E', '#6CBF82')
    if path: s += '<path d="M70 140 Q90 112 60 90 H84 Q110 110 104 140Z M104 140 Q112 112 150 90 H172 Q140 112 136 140Z" fill="#E7D3A6" opacity=".9"/>'
    return s
def bai_bien(plain_=False, pool=False, dusk=False):
    sk = '#FFC9A3' if dusk else '#7FD0F5'
    s = sky(sk) + (cloud_tl('#FFE9DA' if dusk else '#fff')) + f'<rect x="-400" y="58" width="1000" height="32" fill="{"#5AA6D6" if dusk else "#4DB7E8"}"/><path d="M-400 58 H600" {FAR}/>' + ''.join(ripple(x, y, .8) for x, y in [(-60, 66), (10, 74), (90, 64), (150, 76), (220, 68), (60, 82), (180, 84)])
    s += ground(88, '#F6E3B4', '#F0D79C')
    if pool: s += f'<path d="M-400 100 Q-100 94 100 100 T600 100 V124 Q300 130 100 124 T-400 124Z" fill="#9AD9F0" {S(1.4)}/>' + ripple(-20, 112, .9) + ripple(100, 118, .9) + ripple(190, 108, .9)
    return s
def vinh(plain_=False, dusk=False):
    sk = '#FFC9A3' if dusk else '#7FD0F5'
    s = sky(sk) + cloud_tl('#FFE9DA' if dusk else '#fff') + f'<rect x="-400" y="62" width="1000" height="28" fill="{"#5AA6D6" if dusk else "#4DB7E8"}"/>' + ripple(70, 70, .8) + ripple(110, 80, .8) + ripple(20, 78, .8)
    if not plain_:
        s += f'<g class="bg-far"><path d="M-400 88 V34 Q-60 30 -30 50 Q-8 62 -14 88Z" fill="#D9D2C2" {FAR}/><path d="M600 88 V30 Q250 28 226 52 Q208 66 214 88Z" fill="#D9D2C2" {FAR}/>'
        for x, f in [(-28, 1), (-52, -1), (226, -1), (250, 1)]:
            s += f'<g transform="translate({x} 88) scale({f} 1)">' + ''.join(f'<path d="M0 0 q{6+k*3} -{16+k*5} {14+k*4} -{20+k*4}" stroke="#6DBB86" stroke-width="2.4" fill="none" stroke-linecap="round"/>' for k in range(3)) + '</g>'
        s += '</g>'
    return s + ground(88, '#CDE8A8', '#BFDD96')
nen('nong-trai-cong', nong_trai(True)); nen('nong-trai', nong_trai(False)); nen('nong-trai-tron', plain())
nen('co-tron', plain(cl=False)); nen('chuong', chuong_trong()); nen('san-kho', san_kho()); nen('san-kho-tron', plain(g=ground(88, '#EAD2A8', '#E2C594')))
nen('ao', ao()); nen('ao-gan', ao(True)); nen('ao-tron', plain())
nen('bo-lau', bo_lau()); nen('bo-lau-tron', bo_lau(True))
nen('rung-gia', rung_gia()); nen('rung-gia-tron', rung_gia(True)); nen('nga-ba', rung_gia(True, True))
nen('bai-bien', bai_bien()); nen('vung-da', bai_bien(pool=True)); nen('vinh', vinh()); nen('vinh-tron', vinh(True)); nen('vinh-chieu', vinh(dusk=True)); nen('vinh-chieu-tron', vinh(True, True))
nen('cat-tron', sky() + ground(88, '#F6E3B4', '#F0D79C')); nen('rung-tron-0', rung_gia(True)); nen('chieu-tron', sky('#FFC9A3') + ground(88, '#CDE8A8', '#BFDD96'))
nen('bang-go', f'<rect x="-400" y="-300" width="1000" height="700" fill="#F6D9A6"/>' + ''.join(f'<path d="M-400 {y} H600" stroke="#E2B978" stroke-width="1.4"/>' for y in (30, 64, 98, 132)) + ''.join(f'<path d="M{x} {y} h14" stroke="#E2B978" stroke-width="2" stroke-linecap="round"/>' for x, y in [(12, 16), (150, 50), (40, 82), (120, 116)]) + f'<circle cx="8" cy="8" r="2.4" fill="#9B6A45" {S(1)}/><circle cx="192" cy="8" r="2.4" fill="#9B6A45" {S(1)}/><circle cx="8" cy="132" r="2.4" fill="#9B6A45" {S(1)}/><circle cx="192" cy="132" r="2.4" fill="#9B6A45" {S(1)}/>')
# ================================================================== con vật (nhìn ngang, mặt quay sang phải)
def cho():
    c, d = '#E2B07A', '#9B6A45'
    return leg(16, 34, 12, c) + leg(40, 34, 12, c) + f'<path d="M8 22 Q2 12 6 6" fill="none" stroke="{PL}" stroke-width="6.4" stroke-linecap="round"/><path d="M8 22 Q2 12 6 6" fill="none" stroke="{c}" stroke-width="3.4" stroke-linecap="round"/>' + f'<ellipse cx="27" cy="29" rx="20" ry="11.5" fill="{c}" {S(2)}/><ellipse cx="22" cy="26" rx="7" ry="5" fill="{d}" opacity=".75"/>' + leg(22, 36, 11, c) + leg(46, 36, 11, c) + f'<circle cx="49" cy="18" r="11" fill="{c}" {S(2)}/><ellipse cx="57" cy="22" rx="6.4" ry="5" fill="#F5DDBD" {S(1.8)}/><ellipse cx="61" cy="20" rx="2.4" ry="1.9" fill="{PL}"/><path d="M43 8 Q36 10 38 24 Q44 24 46 12Z" fill="{d}" {S(1.8)}/>' + eye(51, 15) + f'<path d="M54 25 q3 2.6 6 0" stroke="{PL}" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
def meo():
    c, d = '#B8B3C9', '#8E88A6'
    return f'<path d="M12 44 Q-2 40 4 26 Q7 20 11 24" fill="none" stroke="{PL}" stroke-width="7" stroke-linecap="round"/><path d="M12 44 Q-2 40 4 26 Q7 20 11 24" fill="none" stroke="{c}" stroke-width="4" stroke-linecap="round"/><path d="M10 46 Q8 22 24 20 Q40 20 40 46Z" fill="{c}" {S(2)}/><path d="M16 30 h7 M15 36 h8" stroke="{d}" stroke-width="2" stroke-linecap="round"/>' + f'<path d="M24 8 L22 -2 L32 3Z M48 8 L50 -2 L40 3Z" fill="{c}" {S(1.8)}/><ellipse cx="36" cy="14" rx="13.5" ry="11.5" fill="{c}" {S(2)}/>' + eye(31, 13) + eye(42, 13) + f'<path d="M35 18 l1.6 1.6 l1.6 -1.6z" fill="#FF8FB1" stroke="{PL}" stroke-width=".8"/><path d="M36.6 19.6 q-2 2.6 -4.2 1 M36.6 19.6 q2 2.6 4.2 1 M26 18 h-7 M26 20.6 l-6 2 M47 18 h7 M47 20.6 l6 2" stroke="{PL}" stroke-width="1.1" fill="none" stroke-linecap="round"/><rect x="28" y="40" width="7" height="7" rx="3" fill="#fff" {S(1.6)}/><rect x="37" y="40" width="7" height="7" rx="3" fill="#fff" {S(1.6)}/>'
def bo():
    w, k, p = '#FFFFFF', '#4B3B5A', '#FFB8CC'
    return leg(14, 34, 14, w) + leg(42, 34, 14, w) + f'<path d="M7 20 Q0 26 3 36" fill="none" stroke="{PL}" stroke-width="2.2" stroke-linecap="round"/><circle cx="3" cy="37" r="2.4" fill="{k}"/>' + f'<rect x="6" y="14" width="46" height="24" rx="11" fill="{w}" {S(2)}/><path d="M14 14.6 q10 0 9 9 q-8 4 -13 -3z M34 38 q-2 -9 8 -9 q8 1 8 6 q-2 3 -4 3z" fill="{k}"/><path d="M26 37 q5 7 10 0z" fill="{p}" {S(1.6)}/>' + leg(20, 36, 13, w) + leg(48, 36, 13, w) + f'<path d="M51 4 q-4 -6 1 -8 M67 4 q4 -6 -1 -8" stroke="{PL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M51 4 q-4 -6 1 -8 M67 4 q4 -6 -1 -8" stroke="#F4E3A3" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="9" rx="5" ry="3" fill="{k}" {S(1.6)} transform="rotate(-20 46 9)"/><ellipse cx="72" cy="9" rx="5" ry="3" fill="{w}" {S(1.6)} transform="rotate(20 72 9)"/><rect x="48" y="2" width="22" height="24" rx="10" fill="{w}" {S(2)}/><path d="M49 8 q5 -6 10 -1 q0 6 -9 6z" fill="{k}"/><ellipse cx="59" cy="23" rx="11" ry="7" fill="{p}" {S(2)}/><circle cx="55" cy="23" r="1.4" fill="{PL}"/><circle cx="63" cy="23" r="1.4" fill="{PL}"/>' + eye(54, 12) + eye(65, 12)
def ngua():
    c, d = '#C98A52', '#6B4630'
    return leg(16, 38, 18, c) + leg(42, 38, 18, c) + f'<path d="M9 24 Q-2 30 2 48 Q8 44 10 30Z" fill="{d}" {S(1.8)}/><ellipse cx="29" cy="32" rx="21" ry="11" fill="{c}" {S(2)}/>' + leg(23, 40, 17, c) + leg(48, 40, 17, c) + ''.join(f'<rect x="{x-3}" y="{y}" width="6" height="4" rx="1.5" fill="{d}" {S(1.2)}/>' for x, y in [(16, 53), (42, 53), (23, 54), (48, 54)]) + f'<path d="M40 30 L50 6 L62 8 L54 34Z" fill="{c}" {S(2)}/><path d="M48 4 Q40 12 40 28 L46 22 L44 14 L50 12Z" fill="{d}" {S(1.6)}/><path d="M52 2 L50 -5 L57 0Z" fill="{c}" {S(1.6)}/><path d="M50 4 Q62 0 70 14 Q73 20 67 22 Q60 22 54 16Z" fill="{c}" {S(2)}/><ellipse cx="68" cy="17" rx="4.6" ry="4.4" fill="#E9C9A6" {S(1.6)}/><circle cx="69.5" cy="16" r="1" fill="{PL}"/>' + eye(58, 9)
def ngong(c='#FFFFFF'):
    o = '#FF9F3D'
    return f'<path d="M24 50 v6 M34 50 v6" stroke="{PL}" stroke-width="4.4" stroke-linecap="round"/><path d="M24 50 v6 M34 50 v6" stroke="{o}" stroke-width="2.2" stroke-linecap="round"/><path d="M20 57 h8 M30 57 h8" stroke="{PL}" stroke-width="3.4" stroke-linecap="round"/>' + f'<path d="M4 34 Q2 50 24 51 Q46 52 46 38 Q46 30 40 28 L40 12 Q40 4 47 4 Q54 5 53 12 Q52 16 48 17 L48 30 Q30 22 14 32 L4 28Z" fill="{c}" {S(2)}/><path d="M16 38 q10 6 20 0" stroke="#D9D4E6" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M52 8 L61 11 L52 14Z" fill="{o}" {S(1.6)}/>' + eye(47.5, 9, 1.8)
def de():
    c, d = '#F1ECE2', '#B9B0A0'
    return leg(16, 34, 14, c, 4.4) + leg(40, 34, 14, c, 4.4) + f'<path d="M8 20 L3 14" stroke="{PL}" stroke-width="5" stroke-linecap="round"/><path d="M8 20 L3 14" stroke="{c}" stroke-width="2.4" stroke-linecap="round"/><rect x="6" y="16" width="42" height="21" rx="10" fill="{c}" {S(2)}/>' + leg(22, 36, 13, c, 4.4) + leg(45, 36, 13, c, 4.4) + f'<path d="M48 6 Q42 -4 34 0 M54 6 Q52 -6 44 -6" stroke="{PL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M48 6 Q42 -4 34 0 M54 6 Q52 -6 44 -6" stroke="{d}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M44 10 Q38 12 37 18 Q42 18 46 14Z" fill="{c}" {S(1.6)}/><path d="M44 8 Q44 2 52 2 Q62 3 64 14 Q64 20 58 20 Q46 22 44 14Z" fill="{c}" {S(2)}/><path d="M56 20 q1 8 -2 11 q-3 -4 -2 -10z" fill="{c}" {S(1.6)}/><ellipse cx="62" cy="15" rx="2" ry="1.4" fill="#FF9DB5"/>' + eye(54, 10)
def khi():
    c, f = '#A9744B', '#F5DDBD'
    return f'<path d="M14 44 Q-2 46 2 30 Q4 22 10 26 Q14 30 9 33" fill="none" stroke="{PL}" stroke-width="6.4" stroke-linecap="round"/><path d="M14 44 Q-2 46 2 30 Q4 22 10 26 Q14 30 9 33" fill="none" stroke="{c}" stroke-width="3.4" stroke-linecap="round"/><path d="M14 50 Q10 26 28 26 Q46 26 42 50Z" fill="{c}" {S(2)}/><ellipse cx="28" cy="41" rx="8" ry="8.6" fill="{f}"/><path d="M16 34 Q8 38 12 46" fill="none" stroke="{PL}" stroke-width="6.4" stroke-linecap="round"/><path d="M16 34 Q8 38 12 46" fill="none" stroke="{c}" stroke-width="3.6" stroke-linecap="round"/><path d="M40 34 Q48 38 44 46" fill="none" stroke="{PL}" stroke-width="6.4" stroke-linecap="round"/><path d="M40 34 Q48 38 44 46" fill="none" stroke="{c}" stroke-width="3.6" stroke-linecap="round"/><ellipse cx="18" cy="51" rx="6" ry="3.4" fill="{f}" {S(1.6)}/><ellipse cx="38" cy="51" rx="6" ry="3.4" fill="{f}" {S(1.6)}/>' + f'<circle cx="13" cy="14" r="5.4" fill="{c}" {S(1.8)}/><circle cx="43" cy="14" r="5.4" fill="{c}" {S(1.8)}/><circle cx="13" cy="14" r="2.4" fill="{f}"/><circle cx="43" cy="14" r="2.4" fill="{f}"/><circle cx="28" cy="15" r="13" fill="{c}" {S(2)}/><path d="M18 14 Q18 7 24 8 Q28 10 32 8 Q38 7 38 14 Q40 24 28 25 Q16 24 18 14Z" fill="{f}"/>' + eye(23.5, 14) + eye(32.5, 14) + f'<path d="M24 20 q4 3 8 0" stroke="{PL}" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="27" cy="18" r=".7" fill="{PL}"/><circle cx="29" cy="18" r=".7" fill="{PL}"/>'
def ran():
    c, d = '#6CCB5F', '#3F9E4D'
    p = 'M4 30 Q4 20 14 20 Q24 20 26 28 Q28 36 38 36 Q48 36 50 26 Q52 14 62 14'
    return f'<path d="{p}" fill="none" stroke="{PL}" stroke-width="11" stroke-linecap="round"/><path d="{p}" fill="none" stroke="{c}" stroke-width="7.4" stroke-linecap="round"/><path d="{p}" fill="none" stroke="{d}" stroke-width="7.4" stroke-linecap="butt" stroke-dasharray="3 9"/><path d="M72 13 h6 l3 -2.4 M78 13 l3 2.4" stroke="#E8484F" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="65" cy="13" rx="8.4" ry="6.6" fill="{c}" {S(2)}/>' + eye(67, 11) + f'<path d="M66 16 q3 1.6 5 0" stroke="{PL}" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
def voi():
    c, d = '#B7BCD6', '#9197B8'
    return leg(18, 40, 18, c, 9) + leg(46, 40, 18, c, 9) + f'<path d="M6 26 Q0 32 2 42" fill="none" stroke="{PL}" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="34" cy="30" rx="28" ry="18" fill="{c}" {S(2.2)}/>' + leg(28, 42, 17, c, 9) + leg(55, 42, 17, c, 9) + f'<path d="M66 28 Q84 30 84 46 Q84 56 77 56 Q72 56 73 50" fill="none" stroke="{PL}" stroke-width="10.4" stroke-linecap="round"/><path d="M66 28 Q84 30 84 46 Q84 56 77 56 Q72 56 73 50" fill="none" stroke="{c}" stroke-width="7" stroke-linecap="round"/><circle cx="62" cy="20" r="15" fill="{c}" {S(2.2)}/><path d="M52 8 Q38 4 38 20 Q40 34 54 30Z" fill="{d}" {S(2)}/><path d="M70 32 q2 8 9 8" fill="none" stroke="{PL}" stroke-width="5" stroke-linecap="round"/><path d="M70 32 q2 8 9 8" fill="none" stroke="#FFF6E0" stroke-width="2.6" stroke-linecap="round"/>' + eye(66, 17, 2.5) + blush(60, 25, 2.6)
def su_tu():
    c, m = '#F2C063', '#B5733E'
    return leg(14, 34, 13, c) + leg(38, 34, 13, c) + f'<path d="M6 24 Q-4 22 -2 10" fill="none" stroke="{PL}" stroke-width="5.4" stroke-linecap="round"/><path d="M6 24 Q-4 22 -2 10" fill="none" stroke="{c}" stroke-width="2.8" stroke-linecap="round"/><circle cx="-2" cy="8" r="3.6" fill="{m}" {S(1.4)}/><rect x="4" y="16" width="42" height="22" rx="11" fill="{c}" {S(2)}/>' + leg(20, 36, 12, c) + leg(44, 36, 12, c) + '<g>' + ''.join(f'<circle cx="{52+17*math.cos(a):.1f}" cy="{18+17*math.sin(a):.1f}" r="6.4" fill="{m}" {S(1.8)}/>' for a in [k*math.pi/5 for k in range(10)]) + f'<circle cx="52" cy="18" r="17" fill="{m}"/></g><circle cx="52" cy="18" r="12.4" fill="{c}" {S(2)}/><ellipse cx="52" cy="23" rx="6" ry="4.6" fill="#FBE6BE"/><path d="M50 20 h4 l-2 2.4z" fill="{PL}"/><path d="M52 22.4 q-2.4 3 -5 1.4 M52 22.4 q2.4 3 5 1.4" stroke="{PL}" stroke-width="1.3" fill="none" stroke-linecap="round"/>' + eye(47, 15) + eye(57, 15)
def cua():
    c, d = '#F2664B', '#C9432F'
    legs = ''.join(f'<path d="M{16 if s<0 else 40} {26+k*3} q{s*8} {2+k} {s*11} {8+k*2}" stroke="{PL}" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M{16 if s<0 else 40} {26+k*3} q{s*8} {2+k} {s*11} {8+k*2}" stroke="{c}" stroke-width="2.2" fill="none" stroke-linecap="round"/>' for s in (-1, 1) for k in range(3))
    claw = lambda x, f: f'<g transform="translate({x} 12) scale({f} 1)"><path d="M0 8 Q-8 6 -8 -2 Q-8 -10 0 -10 L-3 -3 L4 -7 Q6 2 0 8Z" fill="{c}" {S(1.8)}/></g>'
    return legs + f'<path d="M14 22 L8 16 M42 22 L48 16" stroke="{PL}" stroke-width="5" stroke-linecap="round"/><path d="M14 22 L8 16 M42 22 L48 16" stroke="{c}" stroke-width="2.6" stroke-linecap="round"/>' + claw(8, 1) + claw(48, -1) + f'<path d="M22 16 V8 M34 16 V8" stroke="{PL}" stroke-width="2" stroke-linecap="round"/><ellipse cx="28" cy="25" rx="17" ry="11.5" fill="{c}" {S(2)}/><path d="M16 22 q12 -8 24 0" stroke="{d}" stroke-width="2" fill="none" stroke-linecap="round"/>' + eye(22, 7, 2.6) + eye(34, 7, 2.6) + f'<path d="M24 29 q4 3 8 0" stroke="{PL}" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
def rua():
    c, sh, d = '#9BD67A', '#4FAE7F', '#2F8B63'
    return f'<path d="M6 30 L0 28" stroke="{PL}" stroke-width="5" stroke-linecap="round"/><path d="M6 30 L0 28" stroke="{c}" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="16" cy="36" rx="7" ry="4" fill="{c}" {S(1.8)}/><ellipse cx="42" cy="36" rx="7" ry="4" fill="{c}" {S(1.8)}/><path d="M48 26 Q52 16 60 16 Q68 17 67 25 Q66 31 58 31 L48 32Z" fill="{c}" {S(2)}/><path d="M4 32 Q4 8 28 8 Q52 8 52 32Z" fill="{sh}" {S(2)}/><path d="M16 14 L22 30 M40 14 L34 30 M22 30 H34 M16 14 q12 -5 24 0 M6 30 l16 0 M50 30 l-16 0" stroke="{d}" stroke-width="1.6" fill="none" stroke-linecap="round"/>' + eye(60, 22) + blush(56, 27, 1.8) + f'<path d="M61 27 q2.4 1.6 4.4 0" stroke="{PL}" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
for n, w, h, f in [('cho', 66, 50, cho), ('meo', 56, 50, meo), ('bo', 80, 52, bo), ('ngua', 74, 60, ngua), ('ngong', 62, 60, ngong), ('de', 68, 52, de), ('khi', 50, 56, khi), ('ran', 84, 40, ran), ('voi', 90, 62, voi), ('su-tu', 72, 50, su_tu), ('cua', 56, 40, cua), ('rua', 70, 42, rua)]:
    do(n, w, h, f())
put('do/bo', '0 -10 80 62', bo()); put('do/meo', '-2 -4 60 54', meo()); put('do/ngua', '-2 -6 78 66', ngua()); put('do/de', '0 -8 68 60', de()); put('do/su-tu', '-8 -6 82 58', su_tu()); put('do/cho', '0 2 66 48', cho())
# ================================================================== đồ vật
WOOD, WOOD2 = '#C98A52', '#9B6A45'
do('mang', 80, 30, f'<path d="M4 6 H76 L68 28 H12Z" fill="{WOOD}" {S(2)}/><path d="M8 12 H72" stroke="{WOOD2}" stroke-width="1.6"/><path d="M2 6 H78" {S(3)}/>')
def cua_chuong(open_=False):
    fr = f'<rect x="2" y="2" width="56" height="70" rx="3" fill="#6B4630" {S(2)}/><rect x="8" y="8" width="44" height="64" fill="#3F2A22"/>'
    if open_: return fr + f'<path d="M52 8 L74 2 V78 L52 72Z" fill="{WOOD}" {S(2)}/><path d="M56 12 L70 70 M70 10 L56 68" stroke="{WOOD2}" stroke-width="1.8"/>'
    return fr + f'<rect x="8" y="34" width="44" height="38" fill="{WOOD}" {S(2)}/><path d="M8 34 L52 72 M52 34 L8 72" stroke="{WOOD2}" stroke-width="2"/><rect x="44" y="48" width="6" height="4" rx="1" fill="#E4E0EC" {S(1)}/>'
do('cua-chuong', 60, 74, cua_chuong()); do('cua-chuong-mo', 76, 80, cua_chuong(True))
do('co-kho', 50, 34, f'<path d="M4 32 Q2 14 16 12 Q20 2 30 6 Q42 2 44 14 Q52 18 46 32Z" fill="#F4E3A3" {S(2)}/><path d="M14 20 l6 6 M26 12 l-2 10 M34 18 l4 8 M22 26 h10" stroke="#D9BE6B" stroke-width="1.6" stroke-linecap="round"/>')
do('rau', 40, 32, f'<path d="M20 30 Q2 30 4 16 Q6 4 16 8 Q20 0 26 8 Q36 4 36 16 Q38 30 20 30Z" fill="#8FD66B" {S(2)}/><path d="M20 28 V12 M20 22 l-8 -6 M20 20 l8 -6" stroke="#4FAE4D" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
do('chuoi', 44, 30, f'<path d="M4 8 Q10 28 30 26 Q40 24 42 16 Q30 20 18 14 Q10 10 8 4Z" fill="#FFD84D" {S(2)}/><path d="M8 4 l-3 -2" stroke="{PL}" stroke-width="3" stroke-linecap="round"/><path d="M12 14 q10 8 24 6" stroke="#E9B92E" stroke-width="1.4" fill="none"/>')
do('co', 40, 26, ''.join(f'<path d="M{20+dx} 26 Q{20+dx*1.6} 10 {20+dx*2.4} {4+abs(dx)*.5}" stroke="{PL}" stroke-width="6" fill="none" stroke-linecap="round"/>' for dx in (-6, -2, 2, 6)) + ''.join(f'<path d="M{20+dx} 26 Q{20+dx*1.6} 10 {20+dx*2.4} {4+abs(dx)*.5}" stroke="#58B95B" stroke-width="3.2" fill="none" stroke-linecap="round"/>' for dx in (-6, -2, 2, 6)))
do('la-duong-xi', 44, 40, f'<path d="M6 38 Q20 30 38 4" stroke="{PL}" stroke-width="4" fill="none" stroke-linecap="round"/>' + ''.join(f'<ellipse cx="{10+k*5.4:.1f}" cy="{34-k*5.6:.1f}" rx="6.5" ry="2.8" fill="#4FBF7A" stroke="{PL}" stroke-width="1.2" transform="rotate({s*50-30} {10+k*5.4:.1f} {34-k*5.6:.1f})"/>' for k in range(6) for s in (-1, 1)) + '<path d="M6 38 Q20 30 38 4" stroke="#2F8B63" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
do('hat', 34, 34, f'<path d="M6 32 Q2 14 12 10 H22 Q32 14 28 32Z" fill="#E9C9A6" {S(2)}/><path d="M10 10 Q17 2 24 10" fill="#E9C9A6" {S(2)}/><path d="M9 10 H25" stroke="#C2315A" stroke-width="2.4" stroke-linecap="round"/><path d="M17 26 V18 M17 21 q-4 -1 -4 -5 M17 20 q4 -1 4 -5" stroke="#4FAE4D" stroke-width="1.8" fill="none" stroke-linecap="round"/>')
do('bong', 40, 40, f'<circle cx="20" cy="20" r="17.6" fill="#FF6B6B" {S(2.2)}/><path d="M4 14 Q20 24 36 14 M5 27 Q20 16 35 27" stroke="#fff" stroke-width="3" fill="none"/><path d="M11 9 q4 -4 9 -4" stroke="#FFC2C2" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="20" cy="20" r="17.6" fill="none" {S(2.2)}/>')
do('bong-xanh', 40, 40, f'<circle cx="20" cy="20" r="17.6" fill="#4A9BDB" {S(2.2)}/><path d="M4 14 Q20 24 36 14" stroke="#FFD21F" stroke-width="3.4" fill="none"/><path d="M11 9 q4 -4 9 -4" stroke="#BFE0FA" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="20" cy="20" r="17.6" fill="none" {S(2.2)}/>')
do('hop', 44, 42, f'<path d="M4 14 L14 4 H40 V30 L30 40 H4Z" fill="#E2A860" {S(2.2)}/><path d="M4 14 H30 V40 M30 14 L40 4" {S(2)} fill="none"/><path d="M4 14 L14 4 H40 L30 14Z" fill="#F0C489" {S(2)}/><path d="M12 22 h10 M12 28 h10" stroke="{WOOD2}" stroke-width="1.6" stroke-linecap="round"/>')
do('hop-xanh', 44, 42, f'<path d="M4 14 L14 4 H40 V30 L30 40 H4Z" fill="#58B592" {S(2.2)}/><path d="M4 14 H30 V40 M30 14 L40 4" {S(2)} fill="none"/><path d="M4 14 L14 4 H40 L30 14Z" fill="#8FE0C0" {S(2)}/>')
do('lon', 34, 46, f'<path d="M4 10 V38 Q17 46 30 38 V10Z" fill="#D9DCE8" {S(2.2)}/><ellipse cx="17" cy="10" rx="13" ry="5.4" fill="#F1F2F7" {S(2.2)}/><path d="M4 22 Q17 30 30 22 V30 Q17 38 4 30Z" fill="#E8484F"/><path d="M4 10 V38 Q17 46 30 38 V10" fill="none" {S(2.2)}/>')
do('lon-xanh', 34, 46, f'<path d="M4 10 V38 Q17 46 30 38 V10Z" fill="#D9DCE8" {S(2.2)}/><ellipse cx="17" cy="10" rx="13" ry="5.4" fill="#F1F2F7" {S(2.2)}/><path d="M4 22 Q17 30 30 22 V30 Q17 38 4 30Z" fill="#4A9BDB"/><path d="M4 10 V38 Q17 46 30 38 V10" fill="none" {S(2.2)}/>')
do('ke', 60, 40, f'<rect x="2" y="2" width="56" height="36" rx="3" fill="#F0C489" {S(2.2)}/><rect x="7" y="7" width="46" height="26" fill="#C98A52" {S(1.6)}/><path d="M2 38 H58" {S(3)}/>')
do('xe-day', 70, 40, f'<path d="M6 8 H56 L52 26 H10Z" fill="{WOOD}" {S(2.2)}/><path d="M56 10 L68 4" {S(3)}/><circle cx="18" cy="31" r="7" fill="#6B4630" {S(2)}/><circle cx="44" cy="31" r="7" fill="#6B4630" {S(2)}/><circle cx="18" cy="31" r="2" fill="#E4E0EC"/><circle cx="44" cy="31" r="2" fill="#E4E0EC"/>')
do('ro', 60, 36, f'<path d="M4 8 H56 L50 34 H10Z" fill="#E9C27A" {S(2.2)}/><path d="M8 16 H52 M10 24 H50 M20 8 L22 34 M40 8 L38 34 M30 8 V34" stroke="{WOOD2}" stroke-width="1.5"/><path d="M2 8 H58" {S(3.4)}/>')
do('la-sung', 44, 18, f'<path d="M22 2 Q42 2 42 9 Q42 16 22 16 Q2 16 2 9 Q2 2 22 2Z M22 9 L36 3" fill="#58B95B" {S(2)}/><path d="M22 9 L8 5 M22 9 L10 13 M22 9 L30 14" stroke="#3F9E4D" stroke-width="1.3" stroke-linecap="round"/>')
do('khuc-go', 150, 20, f'<rect x="3" y="3" width="140" height="14" rx="7" fill="#B5733E" {S(2.2)}/><ellipse cx="143" cy="10" rx="5" ry="7" fill="#E9C9A6" {S(2)}/><path d="M20 8 h18 M60 12 h22 M100 7 h16" stroke="#8A5630" stroke-width="1.6" stroke-linecap="round"/>')
do('lau', 40, 56, ''.join(f'<path d="M{x} 56 Q{x+d} 30 {x+d*2} {y}" stroke="{PL}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M{x} 56 Q{x+d} 30 {x+d*2} {y}" stroke="#6DBB6A" stroke-width="2" fill="none" stroke-linecap="round"/>' for x, d, y in [(12, -3, 14), (20, 0, 4), (28, 3, 12)]) + ''.join(f'<rect x="{x-2.6}" y="{y-10}" width="5.2" height="13" rx="2.6" fill="#9B6A45" {S(1.4)}/>' for x, y in [(6, 14), (20, 6), (34, 12)]) + f'<path d="M4 56 Q10 38 2 30 M36 56 Q32 40 40 34" stroke="{PL}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M4 56 Q10 38 2 30 M36 56 Q32 40 40 34" stroke="#58B95B" stroke-width="2" fill="none" stroke-linecap="round"/>')
do('to', 60, 26, f'<path d="M2 8 Q30 16 58 8 Q56 26 30 26 Q4 26 2 8Z" fill="#C99A5B" {S(2.2)}/><path d="M8 14 l10 6 M20 12 l-4 10 M30 14 l8 8 M44 12 l-6 10 M50 14 l-4 6" stroke="#8A5630" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="30" cy="8" rx="28" ry="5" fill="#8A5630" {S(2)}/>')
do('trung', 30, 38, f'<path d="M15 2 Q28 4 28 22 Q28 36 15 36 Q2 36 2 22 Q2 4 15 2Z" fill="#FFF6E0" {S(2.2)}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="2.4" fill="#58B592"/>' for x, y in [(10, 14), (19, 9), (21, 22), (11, 26)]) + '<path d="M8 10 q2 -4 6 -5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>')
do('nha-kho', 60, 50, f'<path d="M6 48 V22 L30 4 L54 22 V48Z" fill="#E8605A" {S(2.2)}/><path d="M2 24 L30 2 L58 24" fill="none" stroke="{PL}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M2 24 L30 2 L58 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><rect x="21" y="26" width="18" height="22" fill="#F6D9A6" {S(2)}/><path d="M21 26 L39 48 M39 26 L21 48" {S(1.6)} fill="none"/>')
do('the-rung', 60, 50, f'<rect x="2" y="40" width="56" height="8" rx="3" fill="#7BCB8E" {S(1.8)}/>' + ''.join(f'<rect x="{x-3}" y="26" width="6" height="18" rx="2" fill="#9B6A45" {S(1.8)}/><path d="M{x} 2 q13 0 13 13 q0 13 -13 13 q-13 0 -13 -13 q0 -13 13 -13z" fill="{c}" {S(2)}/>' for x, c in [(17, '#2E9C74'), (42, '#4FBF7A')]))
do('the-bien', 60, 50, f'<rect x="2" y="4" width="56" height="44" rx="8" fill="#BFE8F7" {S(2)}/><path d="M2 26 q7 -7 14 0 q7 7 14 0 q7 -7 14 0 q7 7 14 0 V40 q0 8 -8 8 H10 q-8 0 -8 -8Z" fill="#4DB7E8" {S(2)}/><path d="M8 36 q6 -4 12 0 M30 40 q6 -4 12 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="44" cy="14" r="6" fill="#FFD21F" {S(1.6)}/>')
do('than-cay', 40, 120, f'<path d="M6 120 V-40 H34 V120Z" fill="#9B6A45" {S(2.2)}/><path d="M14 10 v24 M24 50 v30 M16 90 v16 M26 -10 v20" stroke="#7A4F32" stroke-width="2" stroke-linecap="round"/><path d="M6 120 q-6 0 -8 4 H42 q-2 -4 -8 -4z" fill="#9B6A45" {S(2)}/>')
do('song', 120, 44, f'<path d="M0 44 V26 Q16 0 44 10 Q60 16 54 28 Q50 34 44 30 Q52 20 40 18 Q26 18 26 30 Q40 44 70 36 Q96 28 120 40 V44Z" fill="#4DB7E8" {S(2.2)}/><path d="M12 30 q6 -14 22 -14 M64 40 q20 -6 44 2" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>')
do('rong', 30, 40, f'<path d="M15 40 Q4 30 14 22 Q24 14 12 4 M15 40 Q26 28 20 18" stroke="{PL}" stroke-width="6.4" fill="none" stroke-linecap="round"/><path d="M15 40 Q4 30 14 22 Q24 14 12 4 M15 40 Q26 28 20 18" stroke="#3FAE8F" stroke-width="3.6" fill="none" stroke-linecap="round"/>')
do('vo-so', 34, 30, f'<path d="M17 28 Q2 26 3 14 Q6 2 17 2 Q28 2 31 14 Q32 26 17 28Z" fill="#FFD3DF" {S(2)}/><path d="M17 27 V4 M17 27 L7 8 M17 27 L27 8 M17 27 L4 16 M17 27 L30 16" stroke="#E88BA6" stroke-width="1.4" stroke-linecap="round"/>')
do('vung-bun', 70, 16, f'<ellipse cx="35" cy="8" rx="33" ry="6.6" fill="#9B6A45" {S(2)}/><path d="M16 7 q8 -3 16 0 M40 10 q8 -2 14 0" stroke="#C99A6B" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
do('mui-ten-nuoc', 40, 20, f'<path d="M2 10 H28 M22 3 L32 10 L22 17" stroke="{PL}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 10 H28 M22 3 L32 10 L22 17" stroke="#7CCBEA" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
do('ve-cat', 90, 50, f'<g stroke="#B08A54" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 34 q6 -22 22 -20 q12 2 12 20 M36 16 q6 -8 12 -2 M14 34 v8 M40 34 v8"/><circle cx="62" cy="34" r="5"/><circle cx="78" cy="36" r="4"/><path d="M4 48 q8 -5 16 0 q8 5 16 0 q8 -5 16 0 q8 5 16 0 q8 -5 16 0"/></g>')
do('ba-lo', 30, 36, f'<rect x="4" y="8" width="22" height="26" rx="7" fill="#4A9BDB" {S(2)}/><path d="M10 8 Q15 0 20 8" fill="none" {S(2)}/><rect x="9" y="18" width="12" height="9" rx="3" fill="#BFE0FA" {S(1.6)}/>')
# Pip's family: the mother (no shell on her head, eyelashes, a fern leaf) and the little ones (pink or blue spots on the shell)
_M = V.pip_parts(mouth='smile', arms='down', shell=False)
do('me-pip', 120, 118, ''.join(_M[k] for k in V.ORDER if k != 'shell') + f'<path d="M58 30 l-5 -4 M62 27 l-3 -5 M80 27 l3 -5 M84 30 l5 -4" stroke="{PL}" stroke-width="1.8" stroke-linecap="round"/>')
_MV = V.pip_parts(mouth='open', arms='up', shell=False)
do('me-pip-vui', 120, 118, ''.join(_MV[k] for k in V.ORDER if k != 'shell') + f'<path d="M58 30 l-5 -4 M62 27 l-3 -5 M80 27 l3 -5 M84 30 l5 -4" stroke="{PL}" stroke-width="1.8" stroke-linecap="round"/>')
do('trung-nut', 30, 38, f'<path d="M15 2 Q28 4 28 22 Q28 36 15 36 Q2 36 2 22 Q2 4 15 2Z" fill="#FFF6E0" {S(2.2)}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="2.4" fill="#58B592"/>' for x, y in [(10, 26), (21, 24)]) + f'<path d="M6 14 l5 4 l4 -5 l4 5 l5 -4" fill="none" {S(1.8)}/>')
def write():
    n = 0
    for kind, names in CHEP.items():
        for k in names:
            src = os.path.join(U2, kind, k + '.svg'); dst = os.path.join(OUT, kind, k + '.svg'); os.makedirs(os.path.dirname(dst), exist_ok=True)
            if not os.path.exists(src): sys.exit(f've: không thấy {src}')
            if not os.path.exists(dst) or open(src, encoding='utf-8').read() != open(dst, encoding='utf-8').read(): shutil.copyfile(src, dst); n += 1
    for k, v in ART.items():
        p = os.path.join(OUT, k + '.svg'); os.makedirs(os.path.dirname(p), exist_ok=True)
        old = open(p, encoding='utf-8').read() if os.path.exists(p) else None
        if old != v: open(p, 'w', encoding='utf-8').write(v); n += 1
    print(f'art/u4: {len(ART)} hình vẽ mới, {sum(len(v) for v in CHEP.values())} hình chép từ art/u2, {n} file mới hoặc đổi')
if __name__ == '__main__':
    # the little ones of Pip's family: Pip's own picture with other spots on the shell
    write()
    for name, col in [('pip-em', '#FF8FB1'), ('pip-anh', '#4A9BDB')]:
        s = open(os.path.join(OUT, 'do', 'pip-vui.svg'), encoding='utf-8').read(); t = s.replace(V.PT, col)
        open(os.path.join(OUT, 'do', name + '.svg'), 'w', encoding='utf-8').write(t)
