"""Unit 3 · nền các nơi mới (art/u3/nen), khung 200 × 140, vẽ tràn ra ngoài khung như nền Unit 1 và Unit 2.
Luật ba dải (docs/u2/luat-hinh-va-bo-cuc.md): dải trên (y < 40) để dành cho thẻ chọn và ô số; dải giữa (y 40–88) là cảnh xa, nhạt;
dải dưới (y 88–140) là chỗ chơi, nền không vẽ đồ vật. Bản -tron: chỉ trời (hoặc tường) và đất. Bản -ban: mặt bàn nhìn gần, đồ vật đặt lên."""
import math, os
from ve import *
PAVE, PAVE2 = '#EADFCB', '#DDCFB6'
def pavement(y=88, c=PAVE, c2=PAVE2):   # sidewalk tiles, wider when near
    s = f'<rect x="-400" y="{y}" width="1000" height="{320-y}" fill="{c}"/>'
    ys = [y + 9, y + 21, y + 37, y + 58]
    for yy in ys: s += f'<path d="M-400 {yy} H600" stroke="{c2}" stroke-width="1.4"/>'
    for k in range(-12, 22):
        x0 = 100 + (k * 22 - 100) * .82; x1 = 100 + (k * 22 - 100) * 1.9
        s += f'<path d="M{x0:.1f} {y} L{x1:.1f} 200" stroke="{c2}" stroke-width="1.2"/>'
    return s + f'<path d="M-400 {y} H600" {S()}/>'
def shophouses(y=88, pale=True):        # a row of narrow town houses, far away
    cols = ['#F6E7C8', '#E6EEF6', '#F5DCD0', '#E2F0DE', '#F3E3EE', '#EAE6F5']; s = '<g class="bg-far">'; x = -404; k = 0
    while x < 600:
        w = [26, 22, 30, 24, 28][k % 5]; h = [40, 46, 36, 44, 38, 42][k % 6]; c = cols[k % 6]; top = y - h
        s += f'<rect x="{x}" y="{top}" width="{w}" height="{h}" fill="{c}" {FAR}/>'
        if k % 3 == 0: s += f'<path d="M{x-1} {top} L{x+w/2} {top-6} L{x+w+1} {top}Z" fill="#E9B9A0" {FAR}/>'
        else: s += f'<rect x="{x-1}" y="{top-3}" width="{w+2}" height="3.6" fill="#D9D3E6" {FAR}/>'
        for j in range(int((h - 16) // 11)):   # windows with shutters
            s += f'<rect x="{x+w/2-5}" y="{top+5+j*11}" width="10" height="6.4" rx="1" fill="#CFE2F2" {FAR}/><path d="M{x+w/2} {top+5+j*11} v6.4" stroke="#A79BBB" stroke-width=".7"/>'
        s += f'<path d="M{x+2} {y-11} H{x+w-2} L{x+w} {y-7} H{x}Z" fill="{["#F2A9A0", "#A9D6C0", "#F2D08A", "#B9C9F0"][k % 4]}" {FAR}/>'   # an awning over the shop
        x += w + 1; k += 1
    return s + '</g>'
def street(extra='', sunny=True):
    return sky() + cloud(8, 7, .66) + shophouses() + extra + pavement()
nen('via-he', street())
nen('via-he-tron', sky() + cloud(8, 7, .66) + '<g class="bg-far"><path d="M-400 88 V76 Q-200 66 0 76 Q200 64 400 76 Q500 70 600 76 V88Z" fill="#E6EEF0" ' + FAR + '/></g>' + pavement())

# ---- the fruit stall: a striped awning on two poles and the back shelves, all in the middle band (the baskets to count are things of the page)
def awning(x0, x1, y, c1='#F2475A', c2='#fff', n=8, drop=9):
    w = (x1 - x0) / n; s = ''
    for i in range(n): s += f'<path d="M{x0+i*w+2.4:.1f} {y} H{x0+(i+1)*w+2.4:.1f} L{x0+(i+1)*w:.1f} {y+drop} H{x0+i*w:.1f}Z" fill="{c1 if i % 2 == 0 else c2}"/>'
    s += f'<path d="M{x0+2.4} {y} H{x1+2.4} L{x1} {y+drop} H{x0}Z" fill="none" {S(1.8)}/>'
    s += f'<path d="M{x0} {y+drop} ' + ''.join(f'q{w/2:.2f} 5 {w:.2f} 0 ' for _ in range(n)) + f'" fill="{c1}" {S(1.6)}/>'
    return s
def fruit_pile(x, y, c, n=5, r=3.4):
    s = ''
    for row in range(2):
        for i in range(n - row): s += f'<circle cx="{x+(i+row*.5)*r*1.9:.1f}" cy="{y-row*r*1.6:.1f}" r="{r}" fill="{c}" stroke="{PL}" stroke-width="1.1"/>'
    return s
def stall():
    s = f'<path d="M62 44 V88 M178 44 V88" stroke="{PL}" stroke-width="3.6"/><path d="M62 44 V88 M178 44 V88" stroke="#C98F56" stroke-width="1.8"/>'
    s += f'<rect x="66" y="56" width="108" height="32" fill="#FFF3DC" {S(1.6)}/>'
    s += f'<path d="M66 68 H174" {S(1.4)}/><rect x="64" y="76" width="112" height="12" fill="#C98F56" {S(1.8)}/><path d="M64 82 H176" stroke="#B5733E" stroke-width="1.2"/>'
    s += fruit_pile(72, 65, '#FF9F1C') + fruit_pile(106, 65, '#E8404A') + fruit_pile(140, 65, '#FFC233')
    s += fruit_pile(74, 75, '#8E5BD0', 4, 3) + fruit_pile(104, 75, '#9FD356', 5, 3) + fruit_pile(142, 75, '#F0468A', 4, 3.6)
    return s + awning(58, 180, 41)
nen('sap-trai-cay', street(stall()))
def tabletop(y=86, c=WOOD3, c2=WOOD, lines=True):
    s = f'<rect x="-400" y="{y}" width="1000" height="{320-y}" fill="{c}"/><path d="M-400 {y} H600" {S(2)}/>'
    if lines: s += ''.join(f'<path d="M-400 {yy} H600" stroke="{c2}" stroke-width="1.4"/>' for yy in (y + 14, y + 31)) + ''.join(f'<path d="M{x} {yy} q8 -2.4 16 0" fill="none" stroke="{c2}" stroke-width="1.2" stroke-linecap="round"/>' for x, yy in [(20, y + 7), (120, y + 22), (64, y + 40), (160, y + 44), (-40, y + 24), (230, y + 9)])
    return s
# close to the stall's counter: the awning above, the wooden top below; fruit and baskets stand on the wood
nen('sap-ban', sky() + shophouses(86) + awning(-20, 220, -9, n=14, drop=9) + tabletop())
# close to the bánh mì cart: its yellow awning above, the steel counter below
nen('xe-ban', sky() + shophouses(86) + awning(-20, 220, -9, '#FFB81C', '#fff', n=14, drop=9) + tabletop(86, '#DDE5EE', '#C9D3E0'))
# ---- inside the market hall
WALL, WALL2 = '#FFF1D8', '#F3E2C2'
def hall(tron=False):
    s = f'<rect x="-400" y="-300" width="1000" height="388" fill="{WALL}"/>'
    s += '<g class="bg-far">' + ''.join(f'<path d="M{x} -10 L{x+60} 30 L{x+120} -10" fill="none" stroke="#D9C5A0" stroke-width="2"/>' for x in range(-380, 600, 120)) + f'<path d="M-400 30 H600" stroke="#D9C5A0" stroke-width="2.4"/></g>'
    if not tron:
        s += '<g class="bg-far">'
        for i, x in enumerate(range(-390, 600, 66)):   # rows of stalls far away: a cloth roof, a counter, piles
            c = ['#F5C9BE', '#C9E3CF', '#F7E0A6', '#CFD9F5'][i % 4]
            s += f'<path d="M{x} 52 H{x+58} L{x+54} 44 H{x+4}Z" fill="{c}" {FAR}/><path d="M{x+4} 52 V88 M{x+54} 52 V88" stroke="#A79BBB" stroke-width="1"/><rect x="{x+2}" y="70" width="54" height="18" fill="#EBDDC3" {FAR}/>'
            s += ''.join(f'<circle cx="{x+10+j*8}" cy="{67 - (j % 2) * 2}" r="3.4" fill="{["#F7C9A0", "#C9E7B0", "#F2B6C0", "#F7DFA0"][(i + j) % 4]}" {FAR}/>' for j in range(6))
        s += '</g>'
        for x in (16, 184): s += f'<path d="M{x} -10 V10" stroke="{PL}" stroke-width="1.4"/><path d="M{x-8} 18 Q{x-8} 9 {x} 9 Q{x+8} 9 {x+8} 18Z" fill="#FFD21F" {S(1.6)}/><circle cx="{x}" cy="19" r="2.6" fill="#FFF6C0" {S(1.2)}/>'
    else: s += f'<rect x="-400" y="62" width="1000" height="26" fill="{WALL2}"/><path d="M-400 62 H600" stroke="#D9C5A0" stroke-width="1.6"/>'
    s += f'<rect x="-400" y="88" width="1000" height="240" fill="#E7E0D4"/>'
    for k in range(-12, 22):
        x0 = 100 + (k * 24 - 100) * .82; x1 = 100 + (k * 24 - 100) * 1.9
        s += f'<path d="M{x0:.1f} 88 L{x1:.1f} 200" stroke="#D6CEC0" stroke-width="1.2"/>'
    s += ''.join(f'<path d="M-400 {yy} H600" stroke="#D6CEC0" stroke-width="1.3"/>' for yy in (98, 111, 128)) + f'<path d="M-400 88 H600" {S()}/>'
    return s
nen('cho', hall()); nen('cho-tron', hall(True))
nen('cho-ban', f'<rect x="-400" y="-300" width="1000" height="388" fill="{WALL}"/><rect x="-400" y="58" width="1000" height="30" fill="{WALL2}"/><path d="M-400 58 H600" stroke="#D9C5A0" stroke-width="1.6"/>' + tabletop(86, '#EBDDC3', '#D9C7A6'))
# ---- the market gate: a long tiled roof and a clock tower (a market hall as in Sài Gòn; no words on it)
def gate():
    s = '<g>'
    s += f'<rect x="-30" y="64" width="260" height="24" fill="#F7EBD3" {S(1.5)}/>' + ''.join(f'<path d="M{x} 88 V74 Q{x+9} 64 {x+18} 74 V88Z" fill="#C9B8A0" {S(1.2)}/>' for x in list(range(-22, 70, 26)) + list(range(126, 220, 26)))
    s += f'<path d="M-36 64 H236 L226 54 H-26Z" fill="#D9805A" {S(1.6)}/>' + ''.join(f'<path d="M{x} 54 L{x-3} 64" stroke="#B9623E" stroke-width="1"/>' for x in range(-20, 230, 10))
    s += f'<rect x="82" y="52" width="36" height="36" fill="#FBF1DC" {S(1.8)}/><path d="M78 52 H122 L114 43 H86Z" fill="#D9805A" {S(1.6)}/>'
    s += f'<circle cx="100" cy="62" r="6.6" fill="#fff" {S(1.8)}/><path d="M100 58 V62 L103.2 63.8" fill="none" {S(1.4)}/><path d="M92 88 V77 Q100 69 108 77 V88Z" fill="#8A6A5A" {S(1.6)}/>'
    return s + '</g>'
nen('cong-cho', sky() + cloud(8, 7, .66) + gate() + pavement())
nen('cong-cho-tron', sky() + cloud(8, 7, .66) + '<g class="bg-far"><rect x="-400" y="70" width="1000" height="18" fill="#F3E8D2" ' + FAR + '/><path d="M-400 70 H600 V64 H-400Z" fill="#E9B9A0" ' + FAR + '/></g>' + pavement())
# ---- the noodle shop: a tiled wall, a picture menu (no words), a glass counter; tables are things of the page
def shop(tron=False):
    s = f'<rect x="-400" y="-300" width="1000" height="388" fill="#FFF3DC"/><rect x="-400" y="58" width="1000" height="30" fill="#CFE8DC"/>' + ''.join(f'<path d="M{x} 58 V88" stroke="#B5D6C6" stroke-width="1"/>' for x in range(-400, 600, 12)) + '<path d="M-400 73 H600" stroke="#B5D6C6" stroke-width="1"/>' + f'<path d="M-400 58 H600" stroke="#9CC4B2" stroke-width="1.6"/>'
    if not tron:
        s += f'<rect x="14" y="42" width="50" height="14" rx="2" fill="#fff" {S(1.4)}/>' + ''.join(f'<path d="M{x} 53 h9 q-.6 -5 -4.5 -5 q-3.9 0 -4.5 5z" fill="{c}" stroke="{PL}" stroke-width=".9"/><path d="M{x+1.4} 47 q1 -2 0 -3.4 M{x+5} 46.6 q1 -2 0 -3.4" fill="none" stroke="#C9BBD2" stroke-width=".8"/>' for x, c in [(19, '#F2C879'), (34, '#fff'), (49, '#F2A83C')])
        s += f'<rect x="124" y="62" width="66" height="26" fill="#E6D2B0" {S(1.6)}/><rect x="128" y="46" width="58" height="18" rx="2" fill="#EAF7FD" fill-opacity=".8" {S(1.5)}/>' + ''.join(f'<rect x="{x}" y="57" width="15" height="5" rx="1" fill="{c}" stroke="{PL}" stroke-width=".9"/>' for x, c in [(131, '#F2A83C'), (149, '#fff'), (167, '#6CBF4B')]) + f'<path d="M124 74 H190" stroke="#C9A97A" stroke-width="1.2"/>'
        for x in (92,): s += f'<path d="M{x} -10 V14" stroke="{PL}" stroke-width="1.4"/><path d="M{x-10} 24 Q{x-10} 13 {x} 13 Q{x+10} 13 {x+10} 24Z" fill="#F2575F" {S(1.6)}/>'
    s += f'<rect x="-400" y="88" width="1000" height="240" fill="#E9C9A4"/>'
    for k in range(-12, 22):
        x0 = 100 + (k * 24 - 100) * .82; x1 = 100 + (k * 24 - 100) * 1.9
        s += f'<path d="M{x0:.1f} 88 L{x1:.1f} 200" stroke="#D9B58C" stroke-width="1.2"/>'
    s += ''.join(f'<path d="M-400 {yy} H600" stroke="#D9B58C" stroke-width="1.3"/>' for yy in (98, 111, 128)) + f'<path d="M-400 88 H600" {S()}/>'
    return s
nen('quan-pho', shop()); nen('quan-pho-tron', shop(True))
nen('quan-ban', f'<rect x="-400" y="-300" width="1000" height="388" fill="#FFF3DC"/><rect x="-400" y="56" width="1000" height="32" fill="#CFE8DC"/><path d="M-400 56 H600" stroke="#9CC4B2" stroke-width="1.6"/>' + tabletop(86, '#DDE5EE', '#C9D3E0'))
# a kitchen worktop and a picnic cloth seen from close by
nen('bep-ban', f'<rect x="-400" y="-300" width="1000" height="388" fill="#FFF6E6"/><rect x="-400" y="50" width="1000" height="38" fill="#DDEFF7"/>' + ''.join(f'<path d="M{x} 50 V88" stroke="#C5E0EC" stroke-width="1"/>' for x in range(-400, 600, 14)) + '<path d="M-400 69 H600" stroke="#C5E0EC" stroke-width="1"/>' + tabletop(86, '#FFF8EC', '#EADFCB'))
# ---- the playground in the late afternoon: the playground of Unit 2, with a low sun (read from art/u2, not changed)
def recolor(name, out, pairs, extra=''):
    p = os.path.join(ROOT, 'art', 'u2', 'nen', name + '.svg'); src = open(p, encoding='utf-8').read()
    for a, b in pairs: src = src.replace(a, b)
    body = src[src.index('>') + 1: src.rindex('</svg>')]
    nen(out, body + extra)
SUNSET = [('#7FD0F5', '#FFD3A0'), ('#8FE0A6', '#9AD49A'), ('#7BD897', '#86C98C'), ('#BFE8CF', '#F2D9B0'), ('#A5DDBB', '#E6CFA0')]
recolor('san-choi', 'san-choi-chieu', SUNSET, f'<g opacity=".95"><circle cx="30" cy="54" r="10" fill="#FF9F4A" stroke="{PL}" stroke-width="1.4"/></g>')
recolor('san-choi-tron', 'san-choi-chieu-tron', SUNSET)
