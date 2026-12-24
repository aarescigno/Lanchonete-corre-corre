import re,glob
from collections import Counter
src={f:open(f,encoding='utf8').read() for f in sorted(glob.glob('src/*'))}
def semcom(s):
    s=re.sub(r'/\*.*?\*/',' ',s,flags=re.S); return re.sub(r'(?<![:"\'\\])//[^\n]*','',s)
W=re.compile(r'(?<![\w.$])[A-Za-z_$][\w$]*')
tudo='\n'.join(semcom(s) for s in src.values()); i=tudo.index('window.__lcc = {'); j=tudo.index('\n',i); j=tudo.index('};',i)
lcc=Counter(W.findall(tudo[i:j])); C=Counter(W.findall(tudo))
A=re.compile(r'[A-Za-z_$][\w$]*')
T=Counter(A.findall('\n'.join(open(f,encoding='utf8').read() for f in glob.glob('tests/*.js') if not f.endswith(('game.js','botpage.js')))))
F=Counter(A.findall('\n'.join(open(f,encoding='utf8').read() for f in glob.glob('ferramentas/*.py'))))
for f,s in src.items():
    for m in re.finditer(r'^(?:function ([A-Za-z0-9_]+)|const ([A-Za-z0-9_]+) *=|let ([A-Za-z0-9_]+)\b)',s,flags=re.M):
        n=m.group(1) or m.group(2) or m.group(3)
        if C[n]-lcc[n]<=1: print(f+':'+str(s[:m.start()].count('\n')+1),n,'usos',C[n],'exposta' if lcc[n] else '-','testes',T[n],'ferram',F[n])
