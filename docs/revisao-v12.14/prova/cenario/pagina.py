import glob,re,subprocess,sys
# monta uma página de prova a partir de src/ (não usa o lanchonete.html) com os ganchos __wrap e __setRM
s=''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob('/home/user/Lanchonete-corre-corre/src/*')))
import os
d=os.path.dirname(os.path.abspath(__file__))
names=[]
for m in re.finditer(r'^function ([A-Za-z0-9_]+)\s*\(([^)]*)\)',s,flags=re.M):
    if (re.match(r'\s*ctx\b',m.group(2)) or m.group(1)=='render') and m.group(1) not in names: names.append(m.group(1))
inj='if(window.__wrap){ '+' '.join(f"{n}=window.__wrap('{n}',{n});" for n in names)+' }\nwindow.__setRM=v=>{RM=v;};\n'
mark='window.__game = game;'; assert s.count(mark)==1; s=s.replace(mark,inj+mark)
for a,b in [x.split('=>') for x in sys.argv[2:]]: assert s.count(a)>=1,a; s=s.replace(a,b)
open(d+'/'+(sys.argv[1] if len(sys.argv)>1 else 'pagina.html'),'w',encoding='utf8').write('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>')
print(len(names),'funções',len(s))
