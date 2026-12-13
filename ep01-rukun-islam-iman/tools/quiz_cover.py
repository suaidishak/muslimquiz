# usage: python3 quiz_cover.py <ep dir> <ep num> "<WHITE TITLE>" "<YELLOW TITLE>" <frame t> "<sub1>" "<sub2>" [crop_y]
import sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
d, n, t1, t2, ft, s1, s2 = sys.argv[1:8]; cy = int(sys.argv[8]) if len(sys.argv) > 8 else 300
os.chdir(d); os.makedirs('review/cov', exist_ok=True)
subprocess.run(['node', 'tools/capture.mjs', 'frames', 'review/cov', ft], check=True, capture_output=True, env={**os.environ, 'QS': '&clean'})
fr = Image.open(f'review/cov/t{float(ft):.2f}.jpg').convert('RGB')
F = lambda f, s: ImageFont.truetype(f'fonts/{f}', s)
im = Image.new('RGB', (1080, 1920), '#141824'); g = ImageDraw.Draw(im)
crop = fr.crop((0, cy, 1080, cy + 1060)); im.paste(crop, (0, 540))
g.rounded_rectangle((270, 80, 810, 160), 40, fill='#2E8A5A')
g.text((540, 122), f'KUIZ MUSLIM #{n}', font=F('Inter-Black.otf', 46), fill='white', anchor='mm')
def fit(txt, size, maxw):
    while F('Inter-Black.otf', size).getlength(txt) > maxw: size -= 4
    return F('Inter-Black.otf', size)
g.text((540, 265), t1, font=fit(t1, 124, 1000), fill='white', anchor='mm', stroke_width=10, stroke_fill='#141824')
g.text((540, 430), t2, font=fit(t2, 150, 1010), fill='#FFD23F', anchor='mm', stroke_width=10, stroke_fill='#141824')
g.rectangle((0, 1600, 1080, 1920), fill='#141824')
g.text((540, 1680), s1, font=F('Inter-ExtraBold.otf', 62), fill='white', anchor='mm')
g.text((540, 1765), s2, font=F('Inter-ExtraBold.otf', 36), fill='#B9C0CF', anchor='mm')
im.save(f'renders/Kuiz Muslim {n} - Cover.jpg', quality=92); print('ok')
