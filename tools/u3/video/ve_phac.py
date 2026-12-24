#!/usr/bin/env python3
"""Hình phác cho Video B (Quán Sân Chơi) và Video C (Chuyến ghe chợ nổi) của Unit 3 → art/u3/phac/*.svg.
Chỉ dùng khi quay video (tools/u3/video/phim_bc.py nạp vào bản thử lúc quay); KHÔNG nằm trong u3-thu/index.html.
Cùng dòng nét với art/u3 (viền #3A1B49, màu phẳng) nhưng đơn giản hơn; trong phim có thêm lớp gạch chéo để ai xem cũng biết đây là hình phác.
Tên bắt đầu bằng 'nen-' là nền 200×140; còn lại là đồ vật.
    python3 tools/u3/video/ve_phac.py"""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); OUT = os.path.join(ROOT, 'art', 'u3', 'phac'); os.makedirs(OUT, exist_ok=True)
L = '#3A1B49'
def svg(vb, body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" fill="none" stroke="{L}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">{body}</svg>'
def save(name, s): open(os.path.join(OUT, name + '.svg'), 'w', encoding='utf-8').write(s)
A = {}
# ---------- Hướng B: khách là thú trong sở thú của bé (chỉ vẽ đầu và vai, nhìn thẳng)
def eyes(x1, x2, y, r=2.6): return ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{L}" stroke="none"/><circle cx="{x+.9}" cy="{y-.9}" r=".9" fill="#fff" stroke="none"/>' for x in (x1, x2))
A['voi'] = svg('0 0 70 64', f'<ellipse cx="13" cy="26" rx="12" ry="16" fill="#B9C3D6"/><ellipse cx="57" cy="26" rx="12" ry="16" fill="#B9C3D6"/><ellipse cx="13" cy="26" rx="6.6" ry="10" fill="#F5C6D2" stroke="none"/><ellipse cx="57" cy="26" rx="6.6" ry="10" fill="#F5C6D2" stroke="none"/>'
    f'<ellipse cx="35" cy="28" rx="19" ry="20" fill="#CBD3E3"/><path d="M30 38 C29 50 31 57 38 58 C44 58 45 52 41 51" fill="#CBD3E3"/><path d="M40 38 C40 46 39 50 41 51" />{eyes(28, 42, 26)}<path d="M24 19 q4 -3 8 0 M38 19 q4 -3 8 0" stroke-width="1.6"/>')
A['khi'] = svg('0 0 64 60', f'<circle cx="10" cy="28" r="8" fill="#B5733E"/><circle cx="54" cy="28" r="8" fill="#B5733E"/><circle cx="10" cy="28" r="4" fill="#F1CFA6" stroke="none"/><circle cx="54" cy="28" r="4" fill="#F1CFA6" stroke="none"/>'
    f'<ellipse cx="32" cy="29" rx="21" ry="22" fill="#B5733E"/><path d="M32 16 C22 14 15 22 18 31 C16 42 24 49 32 49 C40 49 48 42 46 31 C49 22 42 14 32 16Z" fill="#F1CFA6" stroke-width="1.8"/>{eyes(25, 39, 28)}<path d="M26 39 q6 5 12 0" /><ellipse cx="32" cy="34" rx="1.8" ry="1.1" fill="{L}" stroke="none"/>')
A['ha-ma'] = svg('0 0 72 60', f'<ellipse cx="18" cy="10" rx="5" ry="5.4" fill="#B79BC9"/><ellipse cx="54" cy="10" rx="5" ry="5.4" fill="#B79BC9"/><ellipse cx="36" cy="24" rx="22" ry="17" fill="#C3ABD6"/><ellipse cx="36" cy="40" rx="27" ry="16" fill="#D3C0E2"/>'
    f'{eyes(27, 45, 20)}<ellipse cx="27" cy="34" rx="2.2" ry="1.6" fill="{L}" stroke="none"/><ellipse cx="45" cy="34" rx="2.2" ry="1.6" fill="{L}" stroke="none"/><path d="M20 44 q16 8 32 0"/><rect x="28" y="46.4" width="4.4" height="4.6" rx="1" fill="#fff" stroke-width="1.4"/><rect x="39.6" y="46.4" width="4.4" height="4.6" rx="1" fill="#fff" stroke-width="1.4"/>')
A['canh-cut'] = svg('0 0 56 66', f'<ellipse cx="28" cy="36" rx="20" ry="27" fill="#3D4A66"/><ellipse cx="28" cy="42" rx="13.4" ry="20" fill="#fff" stroke-width="1.6"/><path d="M8 36 q-6 8 -3 16" stroke-width="5" stroke="#3D4A66"/><path d="M48 36 q6 8 3 16" stroke-width="5" stroke="#3D4A66"/>'
    f'{eyes(22, 34, 22)}<path d="M24 28 L32 28 L28 34Z" fill="#FF9F1C"/><path d="M19 62 h7 M30 62 h7" stroke="#FF9F1C" stroke-width="3.4"/>')
A['su-tu'] = svg('0 0 68 64', f'<path d="M34 3 l6 6 8 -3 2 8 8 1 -3 8 7 5 -6 6 4 8 -8 2 0 8 -8 -2 -4 7 -6 -6 -6 6 -4 -7 -8 2 0 -8 -8 -2 4 -8 -6 -6 7 -5 -3 -8 8 -1 2 -8 8 3Z" fill="#E08A2E"/><circle cx="34" cy="33" r="18" fill="#F7C873"/>'
    f'{eyes(27, 41, 29)}<path d="M31 36 h6 l-3 4Z" fill="{L}" stroke="none"/><path d="M34 40 v3 M28 45 q6 4 12 0"/>')
# ---------- Hướng B: đồ của quán
A['quan'] = svg('0 0 120 84', f'<rect x="12" y="30" width="6" height="52" rx="2" fill="#B5733E"/><rect x="102" y="30" width="6" height="52" rx="2" fill="#B5733E"/><path d="M6 30 L114 30 L106 10 L14 10Z" fill="#FF8FA3"/><path d="M6 30 q9 9 18 0 q9 9 18 0 q9 9 18 0 q9 9 18 0 q9 9 18 0 q9 9 18 0" fill="#FFF6E0"/>'
    f'<rect x="24" y="36" width="72" height="16" rx="5" fill="#FFF6E0"/><text x="60" y="48" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="9.4" fill="{L}" stroke="none">Quán Sân Chơi</text><rect x="18" y="62" width="84" height="20" rx="3" fill="#F1CFA6"/><path d="M18 68 h84" stroke-width="1.4"/>')
A['mu-bep'] = svg('0 0 44 40', '<path d="M10 22 C2 20 2 8 12 9 C14 1 30 1 32 9 C42 8 42 20 34 22 L34 32 L10 32Z" fill="#fff"/><rect x="10" y="30" width="24" height="7" rx="2" fill="#fff"/><path d="M17 22 v8 M27 22 v8" stroke-width="1.4"/>')
A['thu'] = svg('0 0 60 42', f'<rect x="3" y="5" width="54" height="34" rx="4" fill="#FFF6E0"/><path d="M3 9 L30 26 L57 9"/>' + ''.join(f'<g fill="{L}" stroke="none" transform="translate({x} {y}) scale(.8)"><ellipse cx="0" cy="3" rx="3.2" ry="2.6"/><circle cx="-3.4" cy="-1.4" r="1.3"/><circle cx="-1.1" cy="-3" r="1.3"/><circle cx="1.4" cy="-3" r="1.3"/><circle cx="3.6" cy="-1.4" r="1.3"/></g>' for x, y in [(12, 31), (22, 33), (38, 33), (48, 31)]))
A['chuong-bac'] = svg('0 0 60 40', '<path d="M6 32 C6 8 54 8 54 32Z" fill="#E3E8F2"/><rect x="2" y="32" width="56" height="5" rx="2.4" fill="#C9D1E0"/><circle cx="30" cy="9" r="3.6" fill="#C9D1E0"/><path d="M14 26 C16 17 22 14 26 13" stroke="#fff" stroke-width="2.6"/>')
# ---------- Hướng C: sông nước miền Tây
def song(sky, far, water, wave):
    palms = ''.join(f'<g transform="translate({x} {y})"><path d="M0 0 q1.5 -9 0 -17" stroke="#8C5A2B" stroke-width="2.2"/><path d="M0 -17 q-9 -4 -13 2 M0 -17 q9 -4 13 2 M0 -17 q-6 -9 -12 -8 M0 -17 q6 -9 12 -8 M0 -17 q0 -9 1 -11" stroke="#3FA35B" stroke-width="2.6"/></g>' for x, y in [(16, 56), (44, 53), (150, 55), (186, 53)])
    nha = ''.join(f'<g transform="translate({x} 40)"><path d="M0 12 L13 2 L26 12Z" fill="#C97B4A" stroke-width="1.6"/><rect x="3" y="12" width="20" height="8.6" fill="#F1CFA6" stroke-width="1.6"/><path d="M5 20.6 v5 M21 20.6 v5 M13 20.6 v5" stroke-width="1.6"/></g>' for x in (66, 104))
    waves = ''.join(f'<path d="M{x} {y} q5 -3.4 10 0 q5 3.4 10 0" stroke="{wave}" stroke-width="1.8"/>' for x, y in [(10, 78), (64, 86), (126, 76), (170, 92), (30, 108), (96, 118), (150, 112), (8, 128), (70, 132), (176, 130)])
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" preserveAspectRatio="xMidYMax meet" overflow="visible" stroke="{L}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"><rect x="-400" y="-300" width="1000" height="700" fill="{sky}" stroke="none"/><path d="M-400 57 H0 q50 -7 100 -2 q50 -6 100 2 H600 V66 H-400Z" fill="{far}" stroke-width="1.8"/>{palms}{nha}<rect x="-400" y="64" width="1000" height="400" fill="{water}" stroke="none"/><path d="M-400 64 H600" />{waves}</svg>'
A['nen-song'] = song('#BFE8F7', '#8FD3A0', '#8ED0E3', '#fff')
A['nen-song-chieu'] = song('#FDD09A', '#9CC98C', '#F2B98C', '#FFE9CC')
HULL = '<path d="M4 14 C14 12 126 12 136 8 C134 26 118 36 100 36 L34 36 C18 36 8 28 4 14Z" fill="#B5733E"/><path d="M10 20 C30 19 110 19 130 16" stroke-width="1.4"/><circle cx="121" cy="21" r="4.2" fill="#fff" stroke-width="1.6"/><circle cx="122" cy="21" r="1.8" fill="#E8484F" stroke="none"/>'
A['ghe'] = svg('0 0 140 40', HULL)
def qua(x, y, c, r=5.4): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke-width="1.6"/>'
A['ghe-hang'] = svg('0 -62 140 102', f'<path d="M70 14 V-58" stroke="#8C5A2B" stroke-width="2.6"/><path d="M70 -52 q-10 4 -9 13 M70 -40 q9 3 8 12 M70 -28 q-8 3 -7 10" stroke-width="1.4"/>{qua(61, -35, "#FFD21F", 5)}{qua(78, -24, "#FF9F1C", 5)}<ellipse cx="63" cy="-13" rx="6.4" ry="5" fill="#3FA35B" stroke-width="1.6"/>'
    + ''.join(qua(x, y, c) for x, y, c in [(40, 9, '#FF9F1C'), (51, 8, '#E8484F'), (62, 9, '#FFD21F'), (84, 9, '#3FA35B'), (95, 8, '#FF9F1C'), (46, 1, '#FFD21F'), (57, 0, '#3FA35B'), (90, 1, '#E8484F')]) + HULL)
A['nha-ba'] = svg('0 0 110 86', f'<path d="M14 62 v22 M96 62 v22 M55 62 v22" stroke="#8C5A2B" stroke-width="3"/><rect x="6" y="56" width="98" height="7" rx="2" fill="#B5733E"/><rect x="18" y="28" width="74" height="28" fill="#F1CFA6"/><path d="M8 30 L55 4 L102 30Z" fill="#C97B4A"/><rect x="46" y="36" width="18" height="20" rx="2" fill="#8C5A2B"/><rect x="24" y="35" width="14" height="11" rx="2" fill="#BFE8F7" stroke-width="1.6"/><rect x="72" y="35" width="14" height="11" rx="2" fill="#BFE8F7" stroke-width="1.6"/>'
    f'<path d="M30 30 v5 M80 30 v5" stroke-width="1.2"/><ellipse cx="30" cy="38" rx="0" ry="0"/>')
A['mam'] = svg('0 0 70 34', '<ellipse cx="35" cy="20" rx="32" ry="12" fill="#F7C873"/><ellipse cx="35" cy="18.6" rx="27" ry="9" fill="#FFE9B0" stroke-width="1.4"/>' + ''.join(f'<path d="M{x-6} {y} q6 7 12 0Z" fill="#fff" stroke-width="1.5"/><ellipse cx="{x}" cy="{y}" rx="6" ry="2" fill="{c}" stroke-width="1.3"/>' for x, y, c in [(20, 17, '#FF9F1C'), (35, 14, '#E8484F'), (50, 17, '#3FA35B'), (28, 23, '#FFD21F'), (43, 23, '#B5733E')]))
A['mai-cheo'] = svg('0 0 16 64', '<path d="M8 2 V40" stroke="#8C5A2B" stroke-width="3"/><path d="M3 40 C2 52 5 61 8 62 C11 61 14 52 13 40Z" fill="#C97B4A"/>')
for k, v in A.items(): save(k, v)
print(f'art/u3/phac: {len(A)} hình phác')
