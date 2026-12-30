"""Unit 3 · nền cận cảnh có chi tiết (phiếu #30, quyết định 26: cảnh đầy). Đường chân trời cao hơn nền cũ (y = 76, không phải 88),
dải xa có cây, hàng rào, nhà; mặt đất có vân, dấu chân, đồ vật nhỏ ở mép sau. Trang nào của một nơi cũng dùng nền của nơi đó."""
from ve import *
from ve_nen import awning, shophouses, fruit_pile, pavement
SAND, SAND2, WOODC, WOODD = '#F4E1A6', '#EBD08A', '#C98F56', '#B5733E'
def _foot(x, y, r=0): return f'<g transform="translate({x} {y}) rotate({r})" opacity=".55"><ellipse cx="0" cy="0" rx="2.6" ry="1.5" fill="{SAND2}"/><circle cx="-2" cy="-2.2" r=".7" fill="{SAND2}"/><circle cx="0" cy="-2.7" r=".7" fill="{SAND2}"/><circle cx="2" cy="-2.2" r=".7" fill="{SAND2}"/></g>'
def ho_cat_can(evening=False):
    b = sky('#FFB36B' if evening else '#7FD0F5') + cloud(14, 30, .6) + cloud(128, 33, .46)
    b += f'<g class="bg-far"><path d="M-400 78 Q-180 44 -20 66 Q70 38 150 60 Q230 42 330 62 Q460 46 600 78Z" fill="#BFE8CF" {FAR}/>' + pine(52, 66, .5, '#7CC9A4', True) + pine(66, 62, .62, '#7CC9A4', True) + pine(118, 60, .56, '#7CC9A4', True) + pine(236, 64, .5, '#7CC9A4', True) + '</g>'
    b += tree(-6, 78, 1.12) + tree(204, 78, 1.16) + tree(-120, 80, 1.3) + tree(330, 80, 1.3)
    b += fence(76) + bush(30, 78, .62) + bush(176, 78, .58) + bush(-60, 79, .8) + bush(262, 79, .8)
    b += flower(44, 78, '#FF8FB1', .8) + flower(160, 78, '#FFD21F', .8) + flower(96, 78, '#fff', .7)
    b += f'<rect x="-400" y="78" width="1000" height="250" fill="{SAND}"/>'
    b += f'<path d="M-400 100 Q-200 93 0 100 T400 98 T600 100 V330 H-400Z" fill="{SAND2}" opacity=".55"/><path d="M-400 124 Q-150 116 60 124 T600 122 V330 H-400Z" fill="{SAND2}" opacity=".5"/>'
    b += f'<rect x="-400" y="76" width="1000" height="5.4" fill="{WOODC}" {S(1.5)}/>' + ''.join(f'<path d="M{x} 76 v5.4" stroke="{WOODD}" stroke-width="1"/>' for x in range(-390, 600, 34))
    b += ''.join(f'<path d="M{x} {y} q5 -2.4 10 0" fill="none" stroke="{SAND2}" stroke-width="1.3" stroke-linecap="round"/>' for x, y in [(12, 90), (64, 86), (112, 92), (158, 87), (186, 96), (34, 108), (92, 112), (146, 106), (8, 128), (70, 132), (176, 126), (124, 134)])
    b += _foot(84, 96, -20) + _foot(90, 101, 15) + _foot(97, 96, -14) + _foot(103, 102, 18) + _foot(150, 118, 30) + _foot(157, 122, 60)
    # a little sand castle at the back edge
    b += f'<g><path d="M176 92 V84 h3 v-3 h3 v3 h3 v-3 h3 v3 h3 V92Z" fill="{SAND2}" {S(1.2)}/><path d="M183.5 81 V74 l5 2.2 l-5 2.2" fill="#E8607E" {S(1)}/></g>'
    return b
nen('ho-cat-can', ho_cat_can())
nen('ho-cat-can-chieu', ho_cat_can(True))
def ho_cat_sat(evening=False):
    """Sát mặt cát (trang đào, trang đếm): cùng cảnh ho-cat-can đẩy lên 24, cát chiếm hơn nửa khung; mép sau có vỏ sò, cào cát, dấu chân."""
    b = '<g transform="translate(0 -24)">' + ho_cat_can(evening) + '</g>'
    b += ''.join(f'<path d="M{x} {y} q5 -2.4 10 0" fill="none" stroke="{SAND2}" stroke-width="1.3" stroke-linecap="round"/>' for x, y in [(20, 118), (84, 122), (150, 116), (44, 134), (118, 136), (186, 130), (-10, 126), (210, 120)])
    b += f'<g transform="translate(28 66) rotate(-18)"><path d="M0 0 h16" stroke="{PL}" stroke-width="3.2" stroke-linecap="round"/><path d="M0 0 h16" stroke="#E8607E" stroke-width="1.6" stroke-linecap="round"/><path d="M16 -4 v8 M16 -4 h4 M16 0 h4 M16 4 h4" {S(1.3)} fill="none"/></g>'   # a toy rake
    b += f'<g transform="translate(120 66)"><path d="M-5 2 q0 -8 5 -8 q5 0 5 8z" fill="#FFD9E1" {S(1.1)}/><path d="M0 -6 v8 M-2.6 -5 l1 7 M2.6 -5 l-1 7" stroke="{PL}" stroke-width=".7"/></g>'   # a shell
    return b
nen('ho-cat-sat', ho_cat_sat())
def sap_can():
    """Trong sạp cô Ba: mái hiên sọc sát mép trên, thanh treo máng ngay dưới mái, vách gỗ có kệ trái cây, mặt quầy gỗ ở dưới.
    Khung hình thấy cả chiều cao 0–140 và rộng chừng -25…225; b% = (140 - y) / 1,4."""
    b = sky() + shophouses(40)
    b += f'<rect x="-30" y="16" width="260" height="84" fill="#FFF3DC" {S(1.8)}/>' + ''.join(f'<path d="M{x} 16 V100" stroke="#F0DDB8" stroke-width="1.2"/>' for x in range(-22, 230, 14))
    b += f'<rect x="-30" y="22" width="260" height="3.6" rx="1.4" fill="{WOODD}" {S(1.4)}/>'   # the rail the chutes hang from (b = 83%)
    b += f'<rect x="-30" y="88" width="260" height="3" fill="{WOODC}" {S(1.2)}/>'                 # a low shelf (b = 37%)
    b += fruit_pile(-22, 86, '#FF9F1C', 4, 3) + fruit_pile(204, 86, '#E8404A', 4, 3)
    b += f'<path d="M-14 16 V100 M214 16 V100" stroke="{PL}" stroke-width="4.4"/><path d="M-14 16 V100 M214 16 V100" stroke="{WOODC}" stroke-width="2.4"/>'
    b += awning(-34, 234, 7, n=16, drop=11)
    b += f'<g><path d="M-4 25 v6" {S(1.2)}/><path d="M-10 31 q6 12 14 4 q-4 4 -9 -2 q-1 6 -5 -2z" fill="#FFD21F" {S(1.2)}/></g><g><path d="M206 25 v8" {S(1.2)}/><circle cx="206" cy="39" r="6" fill="#fff" {S(1.3)}/><path d="M206 39 l3 -3.4" stroke="#E8484F" stroke-width="1.4" stroke-linecap="round"/><path d="M199 47 h14 l-2 4 h-10z" fill="#B9B4C6" {S(1.1)}/></g>'
    b += f'<rect x="-400" y="100" width="1000" height="230" fill="#E9B872"/><path d="M-400 100 H600" {S(2)}/>' + ''.join(f'<path d="M-400 {y} H600" stroke="{WOODC}" stroke-width="1.3"/>' for y in (112, 127)) + ''.join(f'<path d="M{x} {y} q8 -2.4 16 0" fill="none" stroke="{WOODC}" stroke-width="1.2" stroke-linecap="round"/>' for x, y in [(16, 106), (120, 119), (60, 134), (170, 108), (-20, 122), (150, 133)])
    return b
nen('sap-can', sap_can())
