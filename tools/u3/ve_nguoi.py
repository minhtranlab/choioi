"""Unit 3 · người lớn trong truyện (art/u3/do): cô Ba (sạp trái cây), dì Sáu (hàng rau), bác Tư (xe trái cây), cô Năm (xe bánh mì), mẹ Na.
Cùng kiểu với các bạn nhỏ của Unit 1 (đầu to, viền đậm), cao hơn các bạn. Khung 200 × 330; đặt rộng khoảng 17% trang thì đầu to bằng đầu các bạn."""
from ve import *
def adult(skin='#F2C9A0', hair='#2B1A26', shirt='#58B592', pants='#4A3F5E', apron=None, hat=None, style='bun', arm='down', mouth='smile', extra=''):
    L = lambda d, w, c: limb(d, w, c)
    s = L('M88 252 V300', 16, pants) + L('M112 252 V300', 16, pants)
    s += f'<path d="M72 312 q0 -12 15 -12 q14 0 14 12z" fill="#7A5A4A" {S(4)}/><path d="M99 312 q0 -12 14 -12 q15 0 15 12z" fill="#7A5A4A" {S(4)}/>'
    s += f'<path d="M64 156 Q100 138 136 156 L140 262 H60Z" fill="{shirt}" {S(4.5)}/>'
    if apron: s += f'<path d="M76 170 H124 L130 262 H70Z" fill="{apron}" {S(4)}/><path d="M76 170 L88 150 M124 170 L112 150" fill="none" {S(3.4)}/><rect x="86" y="208" width="28" height="22" rx="5" fill="none" stroke="{PL}" stroke-width="2.6"/>'
    else: s += f'<path d="M100 150 V200" stroke="{PL}" stroke-width="2.4" opacity=".5"/>' + ''.join(f'<circle cx="100" cy="{y}" r="2.6" fill="#fff" stroke="{PL}" stroke-width="1.6"/>' for y in (168, 186))
    if arm == 'wave': s += L('M68 162 Q52 190 54 230', 14, shirt) + f'<circle cx="54" cy="236" r="10" fill="{skin}" {S(4)}/>' + L('M132 162 Q156 150 162 118', 14, shirt) + f'<circle cx="163" cy="110" r="10" fill="{skin}" {S(4)}/>'
    elif arm == 'give': s += L('M68 162 Q52 190 54 230', 14, shirt) + f'<circle cx="54" cy="236" r="10" fill="{skin}" {S(4)}/>' + L('M132 164 Q150 186 168 190', 14, shirt) + f'<circle cx="176" cy="190" r="10" fill="{skin}" {S(4)}/>'
    else: s += L('M68 162 Q52 190 54 230', 14, shirt) + f'<circle cx="54" cy="236" r="10" fill="{skin}" {S(4)}/>' + L('M132 162 Q148 190 146 230', 14, shirt) + f'<circle cx="146" cy="236" r="10" fill="{skin}" {S(4)}/>'
    # head
    if style == 'bun': s += f'<circle cx="100" cy="30" r="17" fill="{hair}" {S(4)}/>'
    if style == 'long': s += f'<path d="M50 84 Q44 150 64 160 H136 Q156 150 150 84Z" fill="{hair}" {S(4.5)}/>'
    s += f'<circle cx="49" cy="96" r="9" fill="{skin}" {S(4)}/><circle cx="151" cy="96" r="9" fill="{skin}" {S(4)}/><circle cx="100" cy="90" r="52" fill="{skin}" {S(4.5)}/>'
    if style == 'short': s += f'<path d="M48 88 Q46 36 100 36 Q154 36 152 88 Q140 62 100 60 Q60 62 48 88Z" fill="{hair}" {S(4.5)}/>'
    else: s += f'<path d="M48 92 Q44 36 100 36 Q156 36 152 92 Q142 66 118 60 Q96 74 62 70 Q52 78 48 92Z" fill="{hair}" {S(4.5)}/>'
    s += f'<ellipse cx="80" cy="98" rx="5.6" ry="7.4" fill="{PL}"/><ellipse cx="120" cy="98" rx="5.6" ry="7.4" fill="{PL}"/><circle cx="82" cy="95" r="2" fill="#fff"/><circle cx="122" cy="95" r="2" fill="#fff"/>'
    s += f'<ellipse cx="68" cy="112" rx="8" ry="5" fill="#FF8FA0" opacity=".55"/><ellipse cx="132" cy="112" rx="8" ry="5" fill="#FF8FA0" opacity=".55"/>'
    s += f'<path d="M72 84 q8 -5 16 -1 M112 83 q8 -4 16 1" fill="none" {S(3)}/>'
    if mouth == 'open': s += f'<path d="M86 116 Q100 132 114 116 Q100 120 86 116Z" fill="#B92B55" {S(3)}/>'
    elif mouth == 'oh': s += f'<ellipse cx="100" cy="120" rx="6" ry="7" fill="#B92B55" {S(3)}/>'
    else: s += f'<path d="M86 116 Q100 128 114 116" fill="none" {S(3.6)}/>'
    if hat == 'non-la': s += f'<path d="M22 70 L100 6 L178 70 Q100 86 22 70Z" fill="#F2DFAE" {S(4.5)}/><path d="M58 44 Q100 54 142 44 M78 26 Q100 32 122 26" fill="none" stroke="#D9BE84" stroke-width="2.4"/>'
    if hat == 'mu-luoi-trai': s += f'<path d="M50 70 Q50 30 100 30 Q150 30 150 70Z" fill="#4A9BDB" {S(4.5)}/><path d="M46 70 H170 Q168 82 150 80 H46Z" fill="#3A7FC0" {S(4)}/>'
    if hat == 'khan': s += f'<path d="M50 76 Q46 32 100 32 Q154 32 150 76 Q100 58 50 76Z" fill="#FFB81C" {S(4.5)}/><path d="M146 70 l16 10 l-12 6z" fill="#FFB81C" {S(3.4)}/>'
    if hat == 'rau': s += f'<path d="M84 110 q8 -6 16 0 q8 -6 16 0 q-4 6 -16 4 q-12 2 -16 -4z" fill="{hair}" {S(2.4)}/>'
    return s + extra
def per(name, **kw):
    for suf, a, m in [('', 'down', 'smile'), ('-vay', 'wave', 'open'), ('-dua', 'give', 'smile'), ('-o', 'down', 'oh')]:
        do(name + suf, 200, 330, adult(arm=a, mouth=m, **kw))
per('co-ba', shirt='#58B592', apron='#FFF6E0', hat='non-la', style='bun0')                              # the fruit lady, in her cone hat
per('di-sau', shirt='#B48AD8', apron='#FFE29A', style='bun', skin='#EDBE94')                           # the vegetable lady, hair in a bun
per('bac-tu', shirt='#F2A83C', pants='#5A6A8A', hat='mu-luoi-trai', style='short', skin='#E3B088')     # the fruit-cart man, in a cap
per('co-nam', shirt='#F27A8A', apron='#fff', hat='khan', style='bun0', skin='#F2C9A0')                 # the bánh mì lady, a yellow scarf on her hair
per('me-na', shirt='#6FB6F2', apron='#FF8FB1', style='long', hair='#40203A', skin='#FBD4B5')           # Na's mother
