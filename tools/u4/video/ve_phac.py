#!/usr/bin/env python3
"""Hình phác cho hai video truyện tranh động của Hướng B (Hội diễn Thú Tài Năng) và Hướng C (Đêm cắm trại): art/u4/phac/*.svg.
Chỉ dùng trong video B và C (tools/u4/video/phim_bc.py), không nằm trong bản thử. File tên nen-* là nền, còn lại là đồ vật.
Con vật và đồ vật khác dùng lại hình của bản thử (art/u4), lúc quay được phủ lớp "phác" (nhạt màu, có nét gạch). Chạy: python3 tools/u4/video/ve_phac.py"""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import ve
from ve import S, FAR, PL, sky, ground
OUT = os.path.join(ve.ROOT, 'art', 'u4', 'phac'); A = {}
def put(name, vb, body, bg=False): A[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"' + (' preserveAspectRatio="xMidYMax meet"' if bg else '') + f' overflow="visible">{body}</svg>'
def nen(name, body): put('nen-' + name, '0 0 200 140', body, True)
def do(name, w, h, body): put(name, f'0 0 {w} {h}', body)
def star(x, y, r, c='#FFD21F', w=1.6):
    pts = ' '.join(f'{x+math.cos(-math.pi/2+k*math.pi/5)*(r if k%2==0 else r*.45):.1f},{y+math.sin(-math.pi/2+k*math.pi/5)*(r if k%2==0 else r*.45):.1f}' for k in range(10))
    return f'<polygon points="{pts}" fill="{c}" {S(w)}/>'
# Hướng B: sân khấu trong kho (rèm đỏ, sàn gỗ, dây đèn)
cur = lambda x, f: f'<g transform="translate({x} 0) scale({f} 1)"><path d="M0 -300 H46 Q40 40 30 88 H0Z" fill="#E8484F" {S()}/><path d="M12 -300 Q16 30 10 88 M28 -300 Q30 30 22 88" stroke="#B92F3D" stroke-width="1.4" fill="none"/><path d="M22 58 q10 4 12 -6" stroke="#FFD21F" stroke-width="3" fill="none" stroke-linecap="round"/></g>'
nen('san-khau', f'<rect x="-400" y="-300" width="1000" height="700" fill="#F7E3B8"/><path d="M-400 14 Q100 30 600 14" stroke="{PL}" stroke-width="1.2" fill="none"/>' + ''.join(f'<circle cx="{x}" cy="{19+ (1-((x-100)/300)**2)*6:.1f}" r="3" fill="{c}" {S(1)}/>' for x, c in zip(range(-80, 300, 26), ['#FFD21F', '#FF8FB1', '#7FD0F5', '#8FE0A6'] * 4)) + cur(-40, 1) + cur(240, -1) + ground(88, '#D9A76B', '#C99558') + ''.join(f'<path d="M{x} 88 L{x-30+ (x-100)*.4:.0f} 140" stroke="#B5804A" stroke-width="1"/>' for x in range(-60, 280, 34)))
# Hướng C: bãi cắm trại ban đêm
stars = ''.join(star(x, y, 2.2, '#FFF3B0', .6) for x, y in [(-60, 20), (-10, 38), (30, 12), (72, 30), (118, 10), (150, 36), (190, 18), (236, 30), (260, 8)])
nen('dem', f'<rect x="-400" y="-300" width="1000" height="700" fill="#2B2F6B"/>{stars}<circle cx="16" cy="18" r="11" fill="#FFF3B0" {S()}/><circle cx="21" cy="15" r="9" fill="#2B2F6B"/><g class="bg-far"><path d="M-400 88 Q-200 60 -60 80 Q40 56 140 78 Q240 58 600 84 V300 H-400Z" fill="#3B4A8A" stroke="#5560A0" stroke-width="1"/></g>' + ground(88, '#3F7E63', '#377258'))
do('leu', 80, 60, f'<path d="M6 58 L40 6 L74 58Z" fill="#FF9F3D" {S(2.2)}/><path d="M40 6 L30 58 H50Z" fill="#5A3A28" {S(2)}/><path d="M40 6 V0" {S(2.2)}/><path d="M40 0 l8 3 l-8 3z" fill="#E8484F" {S(1.4)}/>')
do('lo-den', 40, 54, f'<rect x="10" y="2" width="20" height="8" rx="2" fill="#B9B4C6" {S(2)}/><path d="M6 12 H34 Q38 30 34 50 H6 Q2 30 6 12Z" fill="#DDF1F8" opacity=".85" {S(2.2)}/><path d="M11 18 q-2 12 0 24" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>')
do('dom-dom', 24, 24, f'<circle cx="12" cy="12" r="11" fill="#FFF3B0" opacity=".45"/><circle cx="12" cy="12" r="5.4" fill="#FFE45C" {S(1.4)}/>')
do('sao', 30, 30, star(15, 16, 13, '#FFD21F', 2))
do('ap-phich', 70, 90, f'<rect x="3" y="3" width="64" height="84" rx="5" fill="#FFF6E0" {S(2.4)}/><path d="M14 16 H56 M20 24 H50" stroke="{PL}" stroke-width="3" stroke-linecap="round"/>' + ''.join(f'<circle cx="{14+ (k%5)*10.5:.1f}" cy="{48+(k//5)*18}" r="4" fill="none" stroke="#C9B58A" stroke-width="1.4" stroke-dasharray="2 2"/>' for k in range(10)))
do('ve', 34, 20, f'<path d="M2 2 H32 V7 a3 3 0 0 0 0 6 V18 H2 V13 a3 3 0 0 0 0 -6Z" fill="#FF8FB1" {S(1.8)}/><path d="M12 4 V16" stroke="{PL}" stroke-width="1.2" stroke-dasharray="2 2"/>' + star(22, 10.5, 4.4, '#FFD21F', 1))
do('den-pin', 60, 30, f'<path d="M22 12 L58 2 V28 L22 18Z" fill="#FFF3B0" opacity=".6"/><rect x="2" y="10" width="16" height="10" rx="3" fill="#4A9BDB" {S(2)}/><path d="M18 8 h6 v14 h-6z" fill="#B9B4C6" {S(2)}/>')
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.endswith('.svg'): os.remove(os.path.join(OUT, f))
for k, v in A.items(): open(os.path.join(OUT, k + '.svg'), 'w', encoding='utf-8').write(v)
print(f'art/u4/phac: {len(A)} hình phác')
