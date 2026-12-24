#!/usr/bin/env python3
"""Hình phác cho hai video truyện tranh động của Hướng B (Đường hoa Sân chơi) và Hướng C (Đội bác sĩ cây): art/u5/phac/*.svg.
Chỉ dùng trong video B và C (tools/u5/video/phim_bc.py), không nằm trong bản thử. File tên nen-* là nền, còn lại là đồ vật.
Con vật và đồ vật khác dùng lại hình của bản thử (art/u5), lúc quay được phủ lớp "phác" (nhạt màu, có nét gạch). Chạy: python3 tools/u5/video/ve_phac.py"""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import ve
from ve import S, FAR, PL, sky, ground
OUT = os.path.join(ve.ROOT, 'art', 'u5', 'phac'); A = {}
def put(name, vb, body, bg=False): A[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"' + (' preserveAspectRatio="xMidYMax meet"' if bg else '') + f' overflow="visible">{body}</svg>'
def nen(name, body): put('nen-' + name, '0 0 200 140', body, True)
def do(name, w, h, body): put(name, f'0 0 {w} {h}', body)
def star(x, y, r, c='#FFD21F', w=1.6):
    pts = ' '.join(f'{x+math.cos(-math.pi/2+k*math.pi/5)*(r if k%2==0 else r*.45):.1f},{y+math.sin(-math.pi/2+k*math.pi/5)*(r if k%2==0 else r*.45):.1f}' for k in range(10))
    return f'<polygon points="{pts}" fill="{c}" {S(w)}/>'
# Hướng B · Đường hoa Sân chơi: lối đi buổi tối có dây đèn; cổng chào; đèn lồng
lamps = ''.join(f'<circle cx="{x}" cy="{26+(1-((x-100)/260)**2)*7:.1f}" r="3.4" fill="{c}" {S(1)}/>' for x, c in zip(range(-140, 360, 24), ['#FFD21F', '#FF8FB1', '#FFF3B0', '#FF9F3D'] * 6))
nen('duong-hoa', f'<rect x="-400" y="-300" width="1000" height="700" fill="#3A3F7A"/><path d="M-400 20 Q100 38 600 20" stroke="#FFF3B0" stroke-width="1.2" fill="none"/>{lamps}<g class="bg-far"><path d="M-400 88 Q-200 66 -40 82 Q80 60 200 80 Q320 64 600 84 V300 H-400Z" fill="#4B5596" stroke="#5F69A8" stroke-width="1"/></g>' + ground(88, '#4F8F6D', '#447F60') + f'<path d="M-400 108 H600 V128 H-400Z" fill="#E9D9B4" opacity=".55"/>')
do('cong-chao', 90, 80, f'<rect x="6" y="26" width="9" height="54" fill="#5BA7E0" {S(2)}/><rect x="75" y="26" width="9" height="54" fill="#5BA7E0" {S(2)}/><rect x="2" y="16" width="86" height="12" fill="#E58A5B" {S(2)}/><path d="M45 0 L62 16 H28Z" fill="#F4C95D" {S(2)}/>' + ''.join(f'<circle cx="{x}" cy="22" r="3.2" fill="{c}" {S(1)}/>' for x, c in zip(range(12, 82, 11), ['#FFD21F', '#FF8FB1'] * 4)))
do('den-long', 24, 34, f'<path d="M12 0 V5" {S(1.6)}/><path d="M5 6 H19 Q24 17 19 28 H5 Q0 17 5 6Z" fill="#FF6B5A" {S(1.8)}/><path d="M9 6 V28 M15 6 V28" stroke="#FFD21F" stroke-width="1.4"/><path d="M12 28 v5" stroke="#FFD21F" stroke-width="2" stroke-linecap="round"/>')
# Hướng C · Đội bác sĩ cây: ban công, huy hiệu chiếc lá, ba lô có bình tưới
nen('ban-cong', f'<rect x="-400" y="-300" width="1000" height="700" fill="#F5E6CC"/><rect x="118" y="20" width="46" height="50" rx="3" fill="#BFE8F7" {FAR}/><path d="M141 20 V70 M118 45 H164" {FAR}/><rect x="-400" y="70" width="1000" height="4" fill="#C98A52" {FAR}/>' + ''.join(f'<rect x="{x}" y="74" width="3" height="14" fill="#C98A52" {FAR}/>' for x in range(-396, 600, 12)) + ground(88, '#D9C3A0', '#CFB68F'))
do('huy-hieu', 34, 40, f'<path d="M10 24 L4 38 L13 34 L17 40 L20 26Z M24 24 L30 38 L21 34 L17 40 L14 26Z" fill="#E8484F" {S(1.6)}/><circle cx="17" cy="15" r="13" fill="#FFD21F" {S(2)}/><path d="M9 20 Q10 8 25 8 Q24 21 9 20Z" fill="#4CB86B" {S(1.5)}/><path d="M10 19 L22 10" stroke="{PL}" stroke-width="1"/>')
do('ba-lo', 40, 46, f'<path d="M8 12 Q8 2 20 2 Q32 2 32 12 V40 Q32 44 28 44 H12 Q8 44 8 40Z" fill="#4A9BDB" {S(2.2)}/><rect x="12" y="24" width="16" height="12" rx="3" fill="#86C2EE" {S(1.6)}/><path d="M16 6 Q20 0 24 6" fill="none" {S(1.8)}/><path d="M32 16 l7 -6" stroke="{PL}" stroke-width="5" stroke-linecap="round"/><path d="M32 16 l7 -6" stroke="#5BA7E0" stroke-width="2.4" stroke-linecap="round"/>' + '<path d="M20 34 v-6 m0 0 q-4 -2 -5 1 m5 -1 q4 -2 5 1" stroke="#2F9E57" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.endswith('.svg'): os.remove(os.path.join(OUT, f))
for k, v in A.items(): open(os.path.join(OUT, k + '.svg'), 'w', encoding='utf-8').write(v)
print(f'art/u5/phac: {len(A)} hình phác')
