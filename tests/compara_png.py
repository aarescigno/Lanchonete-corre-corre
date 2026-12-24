# compara as capturas de duas pastas, pixel a pixel: python3 compara_png.py antes depois
import os, sys
from PIL import Image, ImageChops
a, b = sys.argv[1], sys.argv[2]; dif = 0; n = 0
for f in sorted(os.listdir(a)):
    if not f.endswith('.png'): continue
    n += 1; x = Image.open(os.path.join(a, f)).convert('RGBA'); y = Image.open(os.path.join(b, f)).convert('RGBA')
    d = ImageChops.difference(x, y); bb = d.getbbox(alpha_only=False) if x.size == y.size else (0, 0, 0, 0)
    if x.size != y.size or bb:
        dif += 1; q = sum(1 for p in d.getdata() if p != (0, 0, 0, 0)) if x.size == y.size else -1
        print('DIFERE', f, q, 'pixels, caixa', bb, 'máximo', [e[1] for e in d.getextrema()])
print('%d imagens, %d diferentes' % (n, dif))
