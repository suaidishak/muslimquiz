# Three cover concept mockups for Kuiz Muslim #1 (discussion only)
import os, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
os.chdir(os.path.dirname(__file__) + '/..')
OUT = '../cover-concepts'
F = lambda s, f='Inter-Black.otf': ImageFont.truetype(f'fonts/{f}', s)
W, H = 1080, 1920
def fr(t): return Image.open(f'review/mock/t{t}.jpg').convert('RGB')
def fit(txt, size, maxw, f='Inter-Black.otf'):
    while F(size, f).getlength(txt) > maxw: size -= 4
    return F(size, f)
def shadow_box(im, box, r, fill, sh=18, off=(0, 12), outline=None, ow=0):
    x0, y0, x1, y1 = box
    s = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(s)
    d.rounded_rectangle((x0+off[0], y0+off[1], x1+off[0], y1+off[1]), r, fill=(0, 0, 0, 120))
    im.alpha_composite(s.filter(ImageFilter.GaussianBlur(sh)))
    ImageDraw.Draw(im).rounded_rectangle(box, r, fill=fill, outline=outline, width=ow)
def rot_sticker(im, txt, cx, cy, ang, bg, fg, size=64, pad=(34, 20), border='#141824'):
    f = F(size); tw = int(f.getlength(txt)); th = size
    w, h = tw + pad[0]*2 + 12, th + pad[1]*2 + 12
    st = Image.new('RGBA', (w + 60, h + 60), (0, 0, 0, 0)); d = ImageDraw.Draw(st)
    d.rounded_rectangle((36, 40, 36+w-12, 40+h-12), 22, fill=(0, 0, 0, 110))
    st = st.filter(ImageFilter.GaussianBlur(8)); d = ImageDraw.Draw(st)
    d.rounded_rectangle((30, 30, 30+w-12, 30+h-12), 22, fill=bg, outline=border, width=6)
    d.text((30+(w-12)/2, 30+(h-12)/2), txt, font=f, fill=fg, anchor='mm')
    st = st.rotate(ang, resample=Image.BICUBIC, expand=True)
    im.alpha_composite(st, (int(cx - st.width/2), int(cy - st.height/2)))
def badge(g, n, y=300, col='#2E8A5A'):
    g.rounded_rectangle((330, y-42, 750, y+42), 42, fill=col)
    g.text((540, y), f'KUIZ MUSLIM #{n}', font=F(44), fill='white', anchor='mm')
def guide(im):  # 3:4 grid crop preview lines (for review only)
    v = im.copy(); d = ImageDraw.Draw(v)
    for y in (240, 1680): d.line((0, y, W, y), fill='#FF3B30', width=4)
    return v

# ---------- A: the cover IS the question ----------
im = Image.new('RGBA', (W, H), '#0E3B2A'); g = ImageDraw.Draw(im)
for i in range(-20, 40):  # subtle diagonal stripes
    g.line((i*80, 0, i*80 + 1100, H), fill='#11452F', width=26)
badge(g, 1, 300, '#F2C230'); g.text((540, 300), 'KUIZ MUSLIM #1', font=F(44), fill='#141824', anchor='mm')
shadow_box(im, (70, 380, 1010, 700), 40, '#FFF8E7')
g = ImageDraw.Draw(im)
g.text((540, 470), 'BERAPAKAH BILANGAN', font=fit('BERAPAKAH BILANGAN', 70, 860), fill='#1B5E3F', anchor='mm')
g.text((540, 590), 'RUKUN ISLAM?', font=fit('RUKUN ISLAM?', 120, 880), fill='#141824', anchor='mm')
opts = [('A', '4'), ('B', '5'), ('C', '6'), ('D', '7')]
for k, (L, v) in enumerate(opts):
    x0 = 70 + (k % 2) * 480; y0 = 760 + (k // 2) * 200
    shadow_box(im, (x0, y0, x0+460, y0+170), 34, 'white', outline='#141824', ow=6)
    g = ImageDraw.Draw(im)
    g.ellipse((x0+30, y0+35, x0+130, y0+135), fill='#2E8A5A')
    g.text((x0+80, y0+85), L, font=F(60), fill='white', anchor='mm')
    g.text((x0+300, y0+88), v, font=F(110), fill='#141824', anchor='mm')
# Adam reaction bubble
ad = fr('16.50').crop((180, 650, 820, 1290)).resize((420, 420))
m = Image.new('L', ad.size, 0); ImageDraw.Draw(m).ellipse((0, 0, 420, 420), fill=255)
g.ellipse((84, 1194, 516, 1626), fill='#F2C230'); im.paste(ad, (90, 1200), m)
rot_sticker(im, 'SENANG KE?', 760, 1270, 6, '#FFFFFF', '#141824', 64)
rot_sticker(im, 'JAWAB DI KOMEN', 770, 1480, -4, '#E8453C', '#FFFFFF', 56)
g = ImageDraw.Draw(im)
g.text((540, 1760), '5 soalan · 5 saat setiap satu', font=F(44, 'Inter-ExtraBold.otf'), fill='#CFE3D6', anchor='mm')
A = im.convert('RGB'); A.save(f'{OUT}/A - Soalan di cover.jpg', quality=92)

# ---------- B: score challenge, big reaction face ----------
bg = fr('14.00').crop((90, 470, 650, 1466)).resize((W, H), Image.LANCZOS)
im = bg.convert('RGBA'); g = ImageDraw.Draw(im)
ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
for y in range(H):  # dark top & bottom gradient
    a = max(0, 1 - y/700) * 230 if y < 700 else max(0, (y-1100)/820) * 240
    od.line((0, y, W, y), fill=(10, 14, 24, int(a)))
im.alpha_composite(ov); g = ImageDraw.Draw(im)
badge(g, 1, 300)
g.text((540, 430), 'RUKUN ISLAM & IMAN', font=fit('RUKUN ISLAM & IMAN', 74, 960), fill='white', anchor='mm', stroke_width=8, stroke_fill='#0A0E18')
rot_sticker(im, 'BOLEH DAPAT', 540, 1210, -3, '#FFFFFF', '#141824', 70)
g = ImageDraw.Draw(im)
g.text((540, 1400), '5/5?', font=F(300), fill='#FFD23F', anchor='mm', stroke_width=16, stroke_fill='#0A0E18')
def star(cx, cy, r, fill, out):
    pts = [(cx + (r if i % 2 == 0 else r*0.45) * math.sin(i*math.pi/5), cy - (r if i % 2 == 0 else r*0.45) * math.cos(i*math.pi/5)) for i in range(10)]
    g.polygon(pts, fill=fill, outline=out, width=6)
for i in range(5): star(300 + i*120, 1590, 46, None, '#FFD23F')
B = im.convert('RGB'); B.save(f'{OUT}/B - Cabaran 5 per 5.jpg', quality=92)

# ---------- C: odd-one-out puzzle on the set ----------
bg = fr('36.80').crop((60, 300, 1020, 1007)).resize((W, int(707*W/960)), Image.LANCZOS)
im = Image.new('RGBA', (W, H), '#F6EBD3'); im.paste(bg, (0, 560)); g = ImageDraw.Draw(im)
g.rectangle((0, 0, W, 560), fill='#1F4E9C')
badge(g, 1, 300, '#F2C230'); g.text((540, 300), 'KUIZ MUSLIM #1', font=F(44), fill='#141824', anchor='mm')
g.text((540, 410), 'MANA SATU', font=fit('MANA SATU', 110, 900), fill='white', anchor='mm')
g.text((540, 520), 'BUKAN RUKUN IMAN?', font=fit('BUKAN RUKUN IMAN?', 96, 980), fill='#FFD23F', anchor='mm', stroke_width=8, stroke_fill='#1F4E9C')
for txt, x, y, a, c in [('MALAIKAT', 300, 1250, 7, '#FFFFFF'), ('HAJI', 790, 1230, -8, '#FFFFFF'),
                        ('KITAB', 260, 1450, -5, '#FFFFFF'), ('HARI AKHIRAT', 740, 1460, 5, '#FFFFFF')]:
    rot_sticker(im, txt, x, y, a, c, '#1F4E9C', 66)
g = ImageDraw.Draw(im)
g.ellipse((470, 1270, 610, 1410), fill='#E8453C', outline='#141824', width=6)
g.text((540, 1342), '?', font=F(100), fill='white', anchor='mm')
g.text((540, 1640), 'Ada 1 yang salah. Anda nampak?', font=F(50, 'Inter-ExtraBold.otf'), fill='#141824', anchor='mm')
C = im.convert('RGB'); C.save(f'{OUT}/C - Cari yang salah.jpg', quality=92)

# review sheet: full covers + 3:4 grid crop
sheet = Image.new('RGB', (3*360 + 3*360, 640 + 40), '#222')
for i, c in enumerate([A, B, C]):
    sheet.paste(guide(c).resize((360, 640)), (i*720, 20))
    sheet.paste(c.crop((0, 240, W, 1680)).resize((360, 480)), (i*720 + 360, 100))
sheet.save('review/cover_concepts.jpg', quality=88); print('ok')
