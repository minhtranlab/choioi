#!/usr/bin/env python3
"""Hình phác cho hai video truyện tranh động của Hướng B (Bảo tàng tí hon ở Sân chơi) và Hướng C (Vở kịch sáu màn): art/u7/phac/*.svg.
Chỉ dùng trong video B và C (tools/u7/video/phim_bc.py), không nằm trong bản thử. Các hình khác dùng lại hình của bản thử, lúc quay được
phủ lớp "phác" (nhạt màu, có nét gạch). Chạy: python3 tools/u7/video/ve_phac.py"""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import ve
from ve import S, PL
OUT = os.path.join(ve.ROOT, 'art', 'u7', 'phac'); A = {}
def do(name, w, h, body): A[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" overflow="visible">{body}</svg>'
def star(x, y, r, c='#FFD21F', w=1.6):
    pts = ' '.join(f'{x+math.cos(-math.pi/2+k*math.pi/5)*(r if k%2==0 else r*.45):.1f},{y+math.sin(-math.pi/2+k*math.pi/5)*(r if k%2==0 else r*.45):.1f}' for k in range(10))
    return f'<polygon points="{pts}" fill="{c}" {S(w)}/>'
for name, c in [('ruy-bang-do', '#F2676B'), ('ruy-bang-vang', '#FFD21F'), ('ruy-bang-xanh', '#58B592'), ('ruy-bang-lam', '#5DB7E8'), ('ruy-bang-tim', '#B58BE0'), ('ruy-bang-cam', '#FF9F1C')]:
    do(name, 30, 46, f'<path d="M8 20 L4 44 L15 36 L26 44 L22 20Z" fill="{c}" {S(1.8)}/><circle cx="15" cy="14" r="12" fill="{c}" {S(2)}/><circle cx="15" cy="14" r="6.5" fill="#fff" opacity=".65"/>')
do('vali', 90, 64, f'<path d="M32 12 V6 Q32 2 36 2 H54 Q58 2 58 6 V12" fill="none" {S(3)}/><rect x="4" y="12" width="82" height="48" rx="8" fill="#C98A52" {S(2.4)}/><path d="M4 30 H86" stroke="#A56C38" stroke-width="2"/><rect x="18" y="12" width="8" height="48" fill="#8A5A36" {S(1.4)}/><rect x="64" y="12" width="8" height="48" fill="#8A5A36" {S(1.4)}/><rect x="39" y="25" width="12" height="10" rx="2" fill="#FFD21F" {S(1.6)}/>')
do('ban-trung-bay', 100, 46, f'<path d="M4 8 H96 V30 q-7.7 6 -15.3 0 q-7.7 -6 -15.3 0 q-7.7 6 -15.3 0 q-7.7 -6 -15.3 0 q-7.7 6 -15.3 0 q-7.7 -6 -15.3 0Z" fill="#F2676B" {S(2.2)}/><rect x="2" y="2" width="96" height="8" rx="3" fill="#fff" {S(2)}/><path d="M12 34 V44 M88 34 V44" {S(3)}/>')
do('ve-kich', 50, 28, f'<path d="M3 3 H47 V10 a4 4 0 0 0 0 8 V25 H3 V18 a4 4 0 0 0 0 -8Z" fill="#FF8FB1" {S(1.8)}/><path d="M16 4 V24" stroke="{PL}" stroke-width="1.2" stroke-dasharray="2.4 2.4"/>' + star(32, 14.5, 7, '#FFD21F', 1.2))
do('mu-bo', 60, 40, f'<path d="M8 36 Q8 12 30 12 Q52 12 52 36" fill="none" {S(4)}/><path d="M12 18 Q2 10 6 2 Q14 6 18 14Z" fill="#fff" {S(2)}/><path d="M48 18 Q58 10 54 2 Q46 6 42 14Z" fill="#fff" {S(2)}/><ellipse cx="17" cy="22" rx="7" ry="4.6" fill="#F7A9B8" {S(1.6)}/><ellipse cx="43" cy="22" rx="7" ry="4.6" fill="#F7A9B8" {S(1.6)}/>')
do('keo', 50, 40, f'<path d="M22 20 L46 6 M22 20 L46 34" {S(3.4)}/><circle cx="12" cy="12" r="8" fill="none" stroke="#F2676B" stroke-width="4"/><circle cx="12" cy="28" r="8" fill="none" stroke="#F2676B" stroke-width="4"/><circle cx="12" cy="12" r="8" fill="none" {S(1.4)}/><circle cx="12" cy="28" r="8" fill="none" {S(1.4)}/>')
do('day-ruy-bang', 200, 16, f'<path d="M2 6 Q100 16 198 6" stroke="#F2676B" stroke-width="5" fill="none"/><path d="M2 6 Q100 16 198 6" {S(1)} fill="none" opacity=".4"/>')
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.endswith('.svg') and f[:-4] not in A: os.remove(os.path.join(OUT, f))
for k, v in A.items(): open(os.path.join(OUT, k + '.svg'), 'w', encoding='utf-8').write(v)
print(f'art/u7/phac: {len(A)} hình phác')
