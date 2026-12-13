# usage: python3 ai_cover.py <raw.png> <out.jpg> <n> "<WHITE>" "<YELLOW>" ["<sticker>"] [title_y] [sticker_y]
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
here = os.path.dirname(os.path.abspath(__file__))
F = lambda s, f='Inter-Black.otf': ImageFont.truetype(f'{here}/../fonts/{f}', s)
raw, out, n, t1, t2 = sys.argv[1:6]
stk = sys.argv[6] if len(sys.argv) > 6 else ''
ty = int(sys.argv[7]) if len(sys.argv) > 7 else 470
sy = int(sys.argv[8]) if len(sys.argv) > 8 else 1500
W, H = 1080, 1920
im = Image.open(raw).convert('RGB').resize((W, H), Image.LANCZOS).convert('RGBA')
ov = Image.new('RGBA', (W, H)); od = ImageDraw.Draw(ov)
for y in range(H):  # darken behind the title for legibility
    a = 200 * max(0, 1 - abs(y - ty) / 420)
    od.line((0, y, W, y), fill=(8, 10, 18, int(a)))
im.alpha_composite(ov); g = ImageDraw.Draw(im)
def fit(txt, size, maxw):
    while F(size).getlength(txt) > maxw: size -= 4
    return F(size)
g.rounded_rectangle((330, ty - 215, 750, ty - 131), 42, fill='#2E8A5A', outline='white', width=4)
g.text((540, ty - 173), f'KUIZ MUSLIM #{n}', font=F(44), fill='white', anchor='mm')
g.text((540, ty - 20), t1, font=fit(t1, 130, 990), fill='white', anchor='mm', stroke_width=10, stroke_fill='#0A0E18')
g.text((540, ty + 120), t2, font=fit(t2, 150, 1010), fill='#FFD23F', anchor='mm', stroke_width=12, stroke_fill='#0A0E18')
if stk:
    f = F(62); w = int(f.getlength(stk)) + 90; h = 120
    st = Image.new('RGBA', (w + 80, h + 80)); d = ImageDraw.Draw(st)
    d.rounded_rectangle((46, 52, 46 + w, 52 + h), 26, fill=(0, 0, 0, 140)); st = st.filter(ImageFilter.GaussianBlur(10))
    d = ImageDraw.Draw(st); d.rounded_rectangle((40, 40, 40 + w, 40 + h), 26, fill='#E8453C', outline='white', width=6)
    d.text((40 + w / 2, 40 + h / 2), stk, font=f, fill='white', anchor='mm')
    st = st.rotate(-4, resample=Image.BICUBIC, expand=True)
    im.alpha_composite(st, (540 - st.width // 2, sy - st.height // 2))
im.convert('RGB').save(out, quality=93); print(out)
