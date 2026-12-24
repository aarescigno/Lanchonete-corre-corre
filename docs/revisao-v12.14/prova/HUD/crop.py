import sys
from PIL import Image
# crop.py saida.png esc  pasta/arq:x0,y0,x1,y1 ...  (px logicos da tela 1220x600)
out=sys.argv[1]; esc=float(sys.argv[2]); ims=[]
for s in sys.argv[3:]:
    a,b=s.rsplit(':',1); x0,y0,x1,y1=[int(float(v)*2) for v in b.split(',')]
    i=Image.open(a).convert('RGB').crop((x0,y0,x1,y1)); ims.append(i.resize((int(i.width*esc/2),int(i.height*esc/2)),Image.LANCZOS))
W=max(i.width for i in ims); H=sum(i.height+8 for i in ims); c=Image.new('RGB',(W,H),(255,0,255)); y=0
for i in ims: c.paste(i,(0,y)); y+=i.height+8
c.save(out); print(c.size)
