"""Unit 3 · hình thêm của phiếu #29 (đồ chơi chính, trò đùa "Not food!", đồ chạm cho vui, thời tiết). Cùng nét với ve_do.py."""
import math
from ve import *
W = '#fff'
def R(x, y, w, h, c, r=3, sw=2): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}" {S(sw)}/>'
def C(x, y, r, c, sw=2): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" {S(sw)}/>'
def E(x, y, rx, ry, c, sw=2): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" {S(sw)}/>'
def P(d, c, sw=2): return f'<path d="{d}" fill="{c}" {S(sw)}/>'
def L(d, c=PL, sw=2): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>'
def T(x, y, t, fs=20, c=PL): return f'<text x="{x}" y="{y}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="{fs}" fill="{c}">{t}</text>'
# ---- Màn 0: bong bóng dấu hỏi, xẻng, xô có số, mũ rơm
do('bong-hoi', 50, 54, P('M6 4 H44 Q48 4 48 8 V32 Q48 36 44 36 H26 L16 50 L18 36 H6 Q2 36 2 32 V8 Q2 4 6 4Z', W, 2.6) + T(25, 30, '?', 28, '#E8607E'))
do('xeng', 30, 56, R(12, 2, 6, 30, '#E8607E', 3) + P('M5 30 H25 V44 Q25 54 15 54 Q5 54 5 44Z', '#FFD21F', 2.2) + L('M10 36 V46', '#FFF3A8', 2.4))
for n in range(1, 6):
    do(f'xo-{n}', 44, 46, P('M5 12 H39 L35 43 Q22 47 9 43Z', ['#9ED8F0', '#F7A9B8', '#FFE066', '#B9E6C9', '#D9C2F0'][n - 1], 2.4) + L('M7 12 Q22 -6 37 12', PL, 2.4) + R(13, 18, 18, 18, '#FFF6E0', 4) + T(22, 33, n, 16))
HAT = E(30, 30, 28, 8, '#F2D089', 2.2) + P('M12 30 Q12 8 30 8 Q48 8 48 30Z', '#F6DC9E', 2.2) + P('M13 25 Q30 31 47 25 V29 Q30 35 13 29Z', '#E8607E', 1.8)
do('mu-rom', 60, 40, HAT)
do('mu-rom-can', 60, 40, '<mask id="mkhat"><rect width="60" height="40" fill="#fff"/><path d="M38 6 q4 3 2 7 q5 1 4 6 q5 0 5 5 q5 0 6 4 L62 30 L62 0 Z" fill="#000"/></mask><g mask="url(#mkhat)">' + HAT + '</g>' + L('M38 9 q4 3 2 6 q5 1 4 6 q5 0 5 5 q4 0 6 3', PL, 2))
# ---- Màn 1: bảng số bị cắn và hai mảnh
def sign(n, bitten=False, piece=False):
    full = R(3, 3, 38, 32, '#FFF6E0', 7, 2.2) + T(22, 28.6, n, 26)
    # each sign has its own bite: round teeth on the six, a zigzag on the seven (the child can match the piece by its edge)
    edge = 'M41 14 q-5 0 -6 5 q-5 0 -5 5 q-5 1 -4 6 q-3 2 -2 5' if n == 6 else 'M41 13 L33 17 L37 22 L29 25 L33 30 L26 35'
    bite = edge + ' L41 35Z'
    if piece: return f'<clipPath id="pc{n}"><path d="{bite}"/></clipPath><g clip-path="url(#pc{n})">{full}</g>' + L(edge, PL, 2)
    if bitten: return R(19.6, 30, 4.8, 26, '#B5733E', 2, 1.6) + f'<mask id="mk{n}"><rect width="44" height="56" fill="#fff"/><path d="{bite}" fill="#000"/></mask><g mask="url(#mk{n})">{full}</g>' + L(edge, PL, 2)
    return R(19.6, 30, 4.8, 26, '#B5733E', 2, 1.6) + full
for n in (6, 7):
    do(f'bang-can-{n}', 44, 56, sign(n, bitten=True)); put(f'do/manh-{n}', '25 12 18 24', sign(n, piece=True))   # the piece alone: a small picture, so its touch area does not lie over the sign
do('gio-may', 60, 34, P('M4 8 H56 L50 30 Q30 35 10 30Z', '#E0A95F', 2.4) + L('M8 14 H52 M10 20 H50 M13 26 H47', '#B5733E', 1.6) + L('M16 8 V30 M30 8 V32 M44 8 V30', '#B5733E', 1.4))
# ---- Màn 2: chổi lông gà, lông
do('choi-long-ga', 30, 60, R(13, 30, 4, 28, '#B5733E', 2) + ''.join(P(f'M15 32 Q{x} 22 {x2} 4 Q{x3} 20 15 32Z', c, 1.6) for x, x2, x3, c in [(2, 4, 12, '#C96A3A'), (8, 12, 18, '#E08A4A'), (16, 20, 24, '#F2B56B'), (24, 27, 28, '#C96A3A')]))
do('long', 14, 22, P('M7 21 Q0 10 7 1 Q14 10 7 21Z', '#F2B56B', 1.6) + L('M7 20 V4', '#C96A3A', 1.2))
# ---- Màn 3: lọ nước chanh, cái dù
do('lo-chanh', 26, 46, R(9, 1, 8, 8, '#3FA35B', 2) + P('M5 12 Q5 8 9 8 H17 Q21 8 21 12 V40 Q21 44 17 44 H9 Q5 44 5 40Z', '#D9F2A8', 2.2) + C(13, 27, 6.4, '#7CC242', 1.8) + C(13, 27, 3.6, '#E9F7B5', 0))
do('lo-duong', 26, 46, R(7, 1, 12, 8, '#E8607E', 3) + ''.join(f'<circle cx="{x}" cy="5" r="1" fill="{PL}"/>' for x in (10, 13, 16)) + P('M5 12 Q5 8 9 8 H17 Q21 8 21 12 V40 Q21 44 17 44 H9 Q5 44 5 40Z', '#FFF', 2.2) + R(8, 20, 5, 5, '#FFF6E0', 1, 1.4) + R(13, 26, 5, 5, '#FFF6E0', 1, 1.4) + R(9, 31, 5, 5, '#FFF6E0', 1, 1.4))
do('lo-muoi-to', 26, 46, R(7, 1, 12, 8, '#4A9BDB', 3) + ''.join(f'<circle cx="{x}" cy="5" r="1" fill="{PL}"/>' for x in (10, 13, 16)) + P('M5 12 Q5 8 9 8 H17 Q21 8 21 12 V40 Q21 44 17 44 H9 Q5 44 5 40Z', '#EAF6FF', 2.2) + ''.join(f'<path d="M{x} {y} l2 2 l-2 2 l-2 -2z" fill="#9CC3E6" stroke="{PL}" stroke-width=".8"/>' for x, y in [(10, 20), (16, 24), (11, 30), (16, 35), (9, 37)]))
UMB = P('M4 34 Q8 6 50 4 Q92 6 96 34 Q84 28 73 34 Q62 28 50 34 Q38 28 27 34 Q16 28 4 34Z', '#E8607E', 2.4) + L('M27 34 Q34 12 50 4 Q66 12 73 34', '#C2315A', 1.8) + R(48, 34, 4, 50, '#B9B4C6', 2, 1.6)
do('du', 100, 86, UMB)
do('du-thung', 100, 86, UMB + P('M60 16 q4 2 3 6 q5 0 5 5 q-6 3 -11 0 q-3 -6 3 -11z', '#FFF8E6', 2))
do('giot', 10, 14, P('M5 1 Q10 8 5 13 Q0 8 5 1Z', '#7FD0F5', 1.6))
# ---- Màn 4: chảo dài, khuôn, trứng nứt, chuông bàn, cây cán bột
do('chao-dai', 150, 30, P('M4 6 H126 Q130 6 129 12 L126 24 Q125 28 120 28 H10 Q5 28 4 24 L1 12 Q0 6 4 6Z', '#4A4458', 2.6) + R(128, 12, 20, 6, '#8A5A2B', 3, 2) + L('M10 10 H120', '#6B6380', 2))
do('khuon', 30, 22, E(15, 12, 13, 8, '#5C566B', 2.2) + E(15, 12, 9, 5, '#3A3445', 0))
do('khuon-trung', 30, 22, E(15, 12, 13, 8, '#5C566B', 2.2) + P('M4 12 Q5 5 12 6 Q16 3 20 6 Q26 6 26 12 Q27 18 19 18 Q14 20 9 18 Q3 18 4 12Z', '#FFFDF5', 1.8) + C(15, 11.6, 4.4, '#FFC233', 1.6) + '<circle cx="13.6" cy="10.2" r="1.2" fill="#FFE59A"/>')
EGG = P('M15 3 Q26 6 26 20 Q26 33 15 33 Q4 33 4 20 Q4 6 15 3Z', '#FFF3DC', 2.2) + L('M9 14 Q10 8 14 7', W, 2.4)
do('trung-nut', 30, 36, EGG + L('M6 19 L11 16 L14 21 L18 16 L22 20 L25 17', PL, 1.8))
do('chuong-ban', 40, 36, R(4, 28, 32, 6, '#6B6380', 3) + P('M7 28 Q7 10 20 10 Q33 10 33 28Z', '#FFD21F', 2.4) + C(20, 7, 4, '#E8484F', 2) + L('M12 22 Q13 15 18 14', '#FFF3A8', 2.4))
do('cay-can-bot', 70, 18, R(2, 6, 12, 6, '#B5733E', 3, 1.8) + R(56, 6, 12, 6, '#B5733E', 3, 1.8) + R(12, 2, 46, 14, '#F2D089', 7, 2.2) + L('M18 6 H50', '#FFF3C8', 2.4))
do('mai-hien', 120, 30, P('M4 4 H116 L112 22 Q104 28 96 22 Q88 28 80 22 Q72 28 64 22 Q56 28 48 22 Q40 28 32 22 Q24 28 16 22 Q8 28 8 22Z', '#E8607E', 2.4) + ''.join(P(f'M{x} 4 H{x+14} L{x+12} 22 Q{x+7} 27 {x+2} 22Z', W, 0) for x in (22, 50, 78)))
do('vung-nuoc', 50, 14, E(25, 8, 23, 5, '#9ED8F0', 1.8) + L('M12 7 q6 -3 12 0', W, 1.6))
# ---- Màn 5: quả bóng, cầu vồng
do('bong-da', 40, 40, C(20, 20, 18, W, 2.4) + P('M20 12 L27 17 L24 25 H16 L13 17Z', PL, 0) + L('M20 12 V3 M27 17 L36 14 M24 25 L30 33 M16 25 L10 33 M13 17 L4 14', PL, 1.8))
do('cau-vong', 200, 70, ''.join(f'<path d="M{10+i*6} 70 A{90-i*6} {62-i*6} 0 0 1 {190-i*6} 70" fill="none" stroke="{c}" stroke-width="6" opacity=".8"/>' for i, c in enumerate(['#F2475A', '#FF9F1C', '#FFD21F', '#58B592', '#4A9BDB', '#8E5BD0'])))
do('may', 60, 30, cloud(0, 0, 1))
do('may-xam', 60, 30, cloud(0, 0, 1, '#C9CEDA'))
# ---- Màn 6: đĩa chanh, dây rèm, rèm, quạt, mèo thần tài
do('dia-chanh', 46, 30, E(23, 22, 21, 7, W, 2) + C(15, 14, 9, '#7CC242', 2) + '<circle cx="15" cy="14" r="6" fill="#E9F7B5"/>' + C(30, 14, 9, '#7CC242', 2) + '<circle cx="30" cy="14" r="6" fill="#E9F7B5"/>' + L('M15 8 V20 M9 14 H21 M30 8 V20 M24 14 H36', '#A8D85A', 1.2))
do('day-rem', 16, 60, L('M8 2 V44', '#F2D089', 4.4) + L('M8 2 V44', '#C98A4B', 1.4) + P('M4 44 H12 L14 58 H2Z', '#E8607E', 1.8))
do('rem', 70, 80, P('M4 4 H66 V70 Q58 78 50 70 Q42 78 35 70 Q28 78 20 70 Q12 78 4 70Z', '#F7A9B8', 2.4) + L('M18 6 V68 M35 6 V68 M52 6 V68', '#E8607E', 1.6))
do('quat-tran', 70, 20, R(33, 0, 4, 8, '#6B6380', 1, 1.6) + E(18, 13, 16, 4.4, '#F2D089', 1.8) + E(52, 13, 16, 4.4, '#F2D089', 1.8) + C(35, 12, 5, '#B5733E', 1.8))
do('meo-than-tai', 36, 46, E(18, 32, 14, 12, W, 2.2) + C(18, 16, 11, W, 2.2) + P('M9 8 L8 1 L14 6Z', W, 1.8) + P('M27 8 L28 1 L22 6Z', W, 1.8) + L('M13 15 q2 -2 4 0 M19 15 q2 -2 4 0', PL, 1.6) + C(18, 19, 1.2, '#E8607E', 0) + R(11, 24, 14, 4, '#E8484F', 2, 1.4) + C(18, 28, 2.6, '#FFD21F', 1.2) + P('M28 22 Q36 18 33 8 Q29 6 28 12Z', W, 1.8))
# ---- Màn 7: cuộn giấy, dải giấy, hộp cơm bốn ô, các hình đồ ăn
do('cuon-giay', 34, 30, E(17, 15, 15, 13, W, 2.2) + E(17, 15, 5, 4.4, '#E9E4EE', 1.8) + L('M6 8 Q10 4 16 3', '#E9E4EE', 2))
do('dai-giay', 120, 10, P('M2 2 H118 V8 H2Z', W, 1.6) + ''.join(L(f'M{x} 2 V8', '#E4DDEA', 1) for x in range(14, 118, 12)))
do('hop-4-o', 120, 70, R(2, 2, 116, 66, '#9ED8F0', 8, 2.6) + C(28, 22, 15, '#EAF6FF', 2) + R(54, 8, 28, 28, '#EAF6FF', 3) + R(88, 12, 26, 44, '#EAF6FF', 3) + P('M10 62 L28 40 L46 62Z', '#EAF6FF', 2) + R(54, 42, 28, 20, '#EAF6FF', 3))
do('pizza', 40, 40, P('M20 4 L37 36 Q20 42 3 36Z', '#F6C667', 2.2) + P('M20 9 L33 34 Q20 38 7 34Z', '#F2475A', 0) + C(20, 22, 3, '#FFE9B8', 1) + C(15, 30, 2.6, '#FFE9B8', 1) + C(25, 31, 2.6, '#FFE9B8', 1))
do('banh-lat', 34, 34, R(3, 3, 28, 28, '#F2D089', 3, 2.2) + ''.join(f'<circle cx="{x}" cy="{y}" r="1.4" fill="#C98A4B"/>' for x in (10, 17, 24) for y in (10, 17, 24)))
do('thanh-so-co-la', 30, 50, R(3, 3, 24, 44, '#7A4A2A', 3, 2.2) + L('M15 4 V46 M4 14 H26 M4 25 H26 M4 36 H26', '#5A3418', 1.6))
do('xa-bong', 40, 28, R(3, 5, 34, 20, '#B9E6C9', 7, 2.2) + L('M10 10 H24', W, 2.6) + C(31, 6, 3, '#EAF6FF', 1.2) + C(35, 11, 2, '#EAF6FF', 1.2))
do('hop-tra', 34, 40, R(3, 6, 28, 31, '#58B592', 4, 2.2) + R(3, 2, 28, 8, '#2E8B6A', 3, 2) + P('M17 16 q7 5 0 14 q-7 -9 0 -14z', '#D8F7E6', 1.4))
for ch, col in (('s', '#F7A9B8'), ('a', '#9ED8F0'), ('t', '#FFE066'), ('p', '#D9C2F0')):
    do(f'ke-{ch}', 60, 44, R(2, 30, 56, 8, '#C98A4B', 3, 2.2) + R(18, 2, 24, 24, col, 6, 2.2) + T(30, 21, ch, 20) + L('M8 38 V43 M52 38 V43', PL, 2.2))
    do(f'co-{ch}', 26, 44, R(3, 2, 3, 40, '#B5733E', 1, 1.4) + P('M6 3 H24 L20 11 L24 19 H6Z', col, 1.8) + T(14, 16, ch, 13))
    do(f'banh-{ch}', 40, 42, P('M8 20 H32 L29 40 H11Z', '#F2B56B', 2.2) + L('M14 22 V38 M20 22 V39 M26 22 V38', '#C98A4B', 1.4) + P('M5 20 Q4 8 20 8 Q36 8 35 20Z', col, 2.2) + T(20, 19, ch, 12))
do('moc', 20, 20, L('M10 2 V8 Q10 16 4 14', PL, 3) + C(10, 3, 2.6, '#B9B4C6', 1.6))
# ---- Màn 8: găng tay lò nướng, cái đánh trứng, khay chữ nhật, khay tròn, ô cửa quầy
do('gang-tay', 34, 42, P('M8 40 V18 Q8 4 18 4 Q26 4 26 16 V22 Q32 18 32 26 Q32 30 26 32 V40Z', '#E8607E', 2.4) + R(6, 34, 22, 7, W, 3, 2) + ''.join(f'<circle cx="{x}" cy="{y}" r="1.6" fill="#FFB3C4"/>' for x, y in [(14, 14), (20, 20), (13, 24), (20, 28)]))
do('danh-trung', 22, 56, R(8, 2, 6, 22, '#E8607E', 3, 2) + ''.join(L(f'M11 24 Q{x} 40 11 54', '#8A84A0', 1.8) for x in (-2, 4, 18, 24)))
do('khay-cn', 70, 20, R(2, 6, 66, 12, '#B9B4C6', 3, 2.2) + L('M8 10 H62', W, 2))
do('khay-tron', 44, 22, E(22, 12, 20, 8, '#B9B4C6', 2.2) + E(22, 11, 14, 5, '#D8D4E2', 0))
do('quay-bep', 200, 40, R(-2, 6, 204, 36, '#E9B872', 0, 2.4) + R(-2, 2, 204, 8, '#C98A4B', 2, 2.2))
do('tim-please', 30, 28, P('M15 26 Q1 16 3 8 Q5 1 11 3 Q14 4 15 8 Q16 4 19 3 Q25 1 27 8 Q29 16 15 26Z', '#E8607E', 2.2) + L('M8 9 q1 -3 4 -3', '#FFB3C4', 2))
# ---- Màn 9, 10: biển tiệc, thẻ chỗ ngồi, đèn tối
do('the-cho', 40, 30, P('M4 26 L10 4 H30 L36 26Z', '#FFF6E0', 2.2))
do('den-toi', 30, 44, L('M15 0 V6', PL, 1.6) + R(9, 5, 12, 4, '#B07A45', 1, 1.6) + P('M9 9 Q-1 22 9 35 H21 Q31 22 21 9Z', '#9A93A8', 2) + R(9, 35, 12, 4, '#B07A45', 1, 1.6))
# ---- đồ chạm cho vui
do('meo', 40, 34, E(20, 24, 15, 9, '#F2B56B', 2.2) + C(11, 14, 8, '#F2B56B', 2.2) + P('M5 8 L4 2 L10 7Z', '#F2B56B', 1.8) + P('M17 8 L18 2 L12 7Z', '#F2B56B', 1.8) + L('M8 14 q1.5 -1.5 3 0 M13 14 q1.5 -1.5 3 0', PL, 1.4) + L('M34 22 Q40 14 36 8', '#F2B56B', 4) + L('M34 22 Q40 14 36 8', PL, 0.01))
do('can-dia', 40, 40, R(6, 30, 28, 7, '#6B6380', 3) + C(20, 20, 12, W, 2.2) + L('M20 20 L26 13', '#E8484F', 2.2) + R(8, 2, 24, 5, '#B9B4C6', 2, 1.8))
do('chuong-gio', 24, 44, L('M12 0 V8', PL, 1.6) + P('M4 8 H20 L18 14 H6Z', '#58B592', 1.8) + ''.join(R(x, 16, 3, h, '#B9B4C6', 1, 1.2) for x, h in ((5, 18), (10.5, 24), (16, 14))))
do('long-ga', 44, 40, R(3, 14, 38, 24, '#F2D089', 3, 2.2) + L('M10 14 V38 M17 14 V38 M24 14 V38 M31 14 V38', '#B5733E', 1.6) + P('M3 14 Q22 -2 41 14Z', '#E0A95F', 2) + C(22, 26, 6, W, 1.6) + P('M26 25 l4 1.5 l-4 1.5z', '#FF9F1C', 1) + P('M20 20 q2 -4 4 0z', '#E8484F', 1))
do('bong-den', 20, 40, L('M10 0 V16', PL, 1.6) + R(7, 15, 6, 5, '#6B6380', 1, 1.4) + C(10, 28, 8, '#FFE066', 2) + '<circle cx="10" cy="28" r="14" fill="#FFE066" opacity=".25"/>')
do('xich-du', 40, 60, L('M8 2 V44 M32 2 V44', '#B5733E', 2.4) + R(4, 44, 32, 6, '#E8607E', 3, 2.2) + R(2, 0, 36, 5, '#8A5A2B', 2, 2))
do('bo-cau', 30, 24, E(14, 15, 11, 7, '#C9CEDA', 2) + C(23, 9, 5, '#C9CEDA', 2) + P('M27 9 l4 1 l-4 1.6z', '#FF9F1C', 1) + '<circle cx="24" cy="8" r="1" fill="#3A1B49"/>' + P('M6 12 Q12 6 18 13Z', '#A9AFC0', 1.4))
do('voi-phun', 40, 46, P('M4 40 H36 L32 46 H8Z', '#B9B4C6', 2) + R(17, 22, 6, 18, '#B9B4C6', 2, 1.8) + L('M20 22 Q20 6 10 10 M20 22 Q20 6 30 10 M20 22 V4', '#7FD0F5', 2.4))
do('voi-nuoc', 30, 30, P('M4 6 H20 Q26 6 26 12 V18 H20 V12 H4Z', '#B9B4C6', 2.2) + R(9, 1, 6, 6, '#E8484F', 2, 1.6))
do('tu-lanh', 40, 70, R(3, 3, 34, 64, '#EAF6FF', 5, 2.4) + L('M3 26 H37', PL, 2) + R(30, 10, 3, 10, '#8A84A0', 1, 1.2) + R(30, 32, 3, 14, '#8A84A0', 1, 1.2))
do('loa', 30, 24, P('M4 9 H10 L22 3 V21 L10 15 H4Z', '#6B6380', 2) + L('M25 8 q3 4 0 8', PL, 1.8))
