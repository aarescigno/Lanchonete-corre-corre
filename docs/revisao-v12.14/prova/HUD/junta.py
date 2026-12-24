# junta.py saida escala x0,y0,x1,y1 nome... : antes (cap) e depois (dep) lado a lado, uma linha por nome
import sys
from PIL import Image
o,k,bx=sys.argv[1],float(sys.argv[2]),[int(v) for v in sys.argv[3].split(',')]
rows=[]
for n in sys.argv[4:]:
    r=[]
    for d in ('cap','dep'):
        im=Image.open(f'{d}/{n}.png'); s=im.width/1220; c=im.crop([int(v*s) for v in bx]); r.append(c.resize((int((bx[2]-bx[0])*k),int((bx[3]-bx[1])*k))))
    rows.append(r)
w,h=rows[0][0].size; c=Image.new('RGB',(2*w+8,len(rows)*(h+8)),(255,0,255))
for i,r in enumerate(rows): c.paste(r[0],(0,i*(h+8))); c.paste(r[1],(w+8,i*(h+8)))
c.save(o); print(c.size)
