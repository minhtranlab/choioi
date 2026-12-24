#!/usr/bin/env python3
"""Hình phác cho hai video truyện tranh động của Hướng B (Bưu tá nhí) và Hướng C (Xưởng xe thùng giấy): art/u6/phac/*.svg.
Chỉ dùng trong video B và C (tools/u6/video/phim_bc.py), không nằm trong bản thử. File tên nen-* là nền, còn lại là đồ vật.
Xe và đồ vật khác dùng lại hình của bản thử (art/u6), lúc quay được phủ lớp "phác" (nhạt màu, có nét gạch). Chạy: python3 tools/u6/video/ve_phac.py"""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import ve
from ve import S, FAR, PL, sky, ground
OUT = os.path.join(ve.ROOT, 'art', 'u6', 'phac'); A = {}
def put(name, vb, body, bg=False): A[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"' + (' preserveAspectRatio="xMidYMax meet"' if bg else '') + f' overflow="visible">{body}</svg>'
def nen(name, body): put('nen-' + name, '0 0 200 140', body, True)
def do(name, w, h, body): put(name, f'0 0 {w} {h}', body)
# Hướng B: bên trong bưu điện (tường vàng, kệ gói hàng ở xa, sàn gạch)
shelf = '<g class="bg-far">' + ''.join(f'<rect x="{x}" y="{y}" width="60" height="3" fill="#C9A27A" {FAR}/>' for x in (-70, 210) for y in (52, 70)) + ''.join(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}" {FAR}/>' for x, y, w, h, c in [(-64, 42, 12, 10, '#EAD2A8'), (-48, 44, 9, 8, '#F2C9B0'), (-30, 40, 14, 12, '#EAD2A8'), (216, 43, 11, 9, '#F2C9B0'), (232, 41, 14, 11, '#EAD2A8'), (252, 45, 9, 7, '#D9E6F2'), (-60, 60, 13, 10, '#D9E6F2'), (-40, 62, 10, 8, '#EAD2A8'), (220, 59, 14, 11, '#EAD2A8'), (240, 62, 10, 8, '#F2C9B0')]) + '</g>'
nen('buu-dien', f'<rect x="-400" y="-300" width="1000" height="392" fill="#FFE9A8"/><rect x="-400" y="34" width="1000" height="4" fill="#F4C36A"/>{shelf}' + f'<rect x="-400" y="80" width="1000" height="12" fill="#E8607E" {S(1.4)}/>' + ground(92, '#E7DCCB', '#DDD0BC') + ''.join(f'<path d="M{x} 92 L{x-24+(x-100)*.5:.0f} 140" stroke="#CFC2AE" stroke-width="1"/>' for x in range(-80, 300, 36)))
do('goi', 40, 34, f'<rect x="3" y="6" width="34" height="26" rx="3" fill="#D9A86B" {S(2)}/><path d="M20 6 V32 M3 19 H37" stroke="#B5462F" stroke-width="2.4"/><path d="M20 6 q-7 -7 -9 0 M20 6 q7 -7 9 0" fill="none" stroke="#B5462F" stroke-width="2.2" stroke-linecap="round"/>')
do('tem', 26, 30, f'<path d="M3 3 H23 V27 H3Z" fill="#FFF8E4" {S(1.8)} stroke-dasharray="2.4 2"/><rect x="6.5" y="6.5" width="13" height="13" rx="2" fill="#7FD0F5" {S(1.2)}/><path d="M7 23.5 h12" stroke="{PL}" stroke-width="1.6" stroke-linecap="round"/>')
do('so-tem', 60, 46, f'<rect x="3" y="3" width="54" height="40" rx="4" fill="#58B592" {S(2.2)}/><rect x="8" y="8" width="44" height="30" rx="2" fill="#FFF8E4" {S(1.4)}/>' + ''.join(f'<rect x="{11+(k%5)*8.2:.1f}" y="{11+(k//5)*13}" width="6" height="9" fill="none" stroke="#C9B58A" stroke-width="1" stroke-dasharray="1.6 1.6"/>' for k in range(10)))
# Hướng C: nhà chòi ngày mưa (cửa sổ có mưa), xe thùng giấy, máy bay giấy, thuyền giấy, huy hiệu
rain = ''.join(f'<path d="M{x} {y} l-2 6" stroke="#8FC3E0" stroke-width="1.4" stroke-linecap="round"/>' for x, y in [(40, 22), (52, 34), (64, 20), (76, 38), (90, 24), (104, 36), (118, 20), (132, 32), (146, 22), (158, 38), (70, 50), (110, 52), (140, 48), (50, 54)])
nen('nha-choi', f'<rect x="-400" y="-300" width="1000" height="392" fill="#F3E2C0"/>' + ''.join(f'<path d="M{x} -300 V92" stroke="#E2CC9E" stroke-width="1.2"/>' for x in range(-400, 600, 26)) + f'<rect x="30" y="14" width="140" height="50" rx="5" fill="#BFD9E8" {S(2)}/><path d="M100 14 V64 M30 39 H170" {S(1.6)}/>{rain}' + ground(92, '#D9A76B', '#C99558') + ''.join(f'<path d="M-400 {y} H600" stroke="#B5804A" stroke-width="1"/>' for y in (106, 122)))
def boxcar(extra=''): return f'<path d="M6 12 L10 34 H62 L66 12Z" fill="#D9A86B" {S(2.2)}/><path d="M6 12 H66" {S(2.2)}/><path d="M14 12 L18 4 H34 L36 12" fill="#EBCB96" {S(1.8)}/><path d="M12 22 H60" stroke="#B5804A" stroke-width="1.2" stroke-dasharray="3 3"/>' + ''.join(f'<circle cx="{x}" cy="35" r="6.4" fill="#3A3550" {S(1.8)}/><circle cx="{x}" cy="35" r="2.6" fill="#FFF8E4"/>' for x in (20, 52)) + extra
do('xe-thung', 72, 44, boxcar())
do('xe-thung-canh', 72, 44, boxcar(f'<path d="M26 20 L-6 26 V30 L28 27Z M46 20 L78 26 V30 L44 27Z" fill="#FFF8E4" {S(1.6)}/>'))
do('may-bay-giay', 50, 26, f'<path d="M2 12 L48 2 L30 24 L24 15Z" fill="#fff" {S(1.8)}/><path d="M48 2 L24 15 L22 24 L30 24" fill="#E4E0EC" {S(1.6)}/>')
do('thuyen-giay', 50, 30, f'<path d="M4 16 H46 L38 28 H12Z" fill="#fff" {S(1.8)}/><path d="M25 2 L36 16 H14Z" fill="#E4E0EC" {S(1.8)}/>')
do('huy-hieu', 30, 34, f'<path d="M9 20 L5 33 L15 28 L25 33 L21 20Z" fill="#E8607E" {S(1.6)}/><circle cx="15" cy="13" r="11" fill="#FFD21F" {S(2)}/><circle cx="15" cy="13" r="6" fill="#FFF3B0" {S(1.2)}/>')
do('chan', 100, 40, f'<path d="M4 38 Q4 6 50 6 Q96 6 96 38 H80 Q80 18 50 18 Q20 18 20 38Z" fill="#8FB7E8" {S(2.2)}/><path d="M12 30 q4 -14 20 -18 M88 30 q-4 -14 -20 -18" stroke="#BFD9F2" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M20 38 Q20 18 50 18 Q80 18 80 38Z" fill="#2B2238" {S(1.6)}/>')
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.endswith('.svg'): os.remove(os.path.join(OUT, f))
for k, v in A.items(): open(os.path.join(OUT, k + '.svg'), 'w', encoding='utf-8').write(v)
print(f'art/u6/phac: {len(A)} hình phác')
