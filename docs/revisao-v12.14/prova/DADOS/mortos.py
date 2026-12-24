import re,glob
S='/home/user/Lanchonete-corre-corre/src/'
files=sorted(glob.glob(S+'*.js'))+[S+'02-telas.html']
def strip(t):
    # tira comentarios sem quebrar strings simples
    out=[];i=0;n=len(t);q=None
    while i<n:
        c=t[i]
        if q:
            out.append(c)
            if c=='\\': out.append(t[i+1]); i+=2; continue
            if c==q: q=None
            i+=1; continue
        if c in '\'"`': q=c; out.append(c); i+=1; continue
        if t.startswith('//',i):
            j=t.find('\n',i); j=n if j<0 else j; i=j; continue
        if t.startswith('/*',i):
            j=t.find('*/',i); 
            seg=t[i:j+2]; out.append('\n'*seg.count('\n')); i=j+2; continue
        out.append(c); i+=1
    return ''.join(out)
src={f:strip(open(f,encoding='utf8').read()) if f.endswith('.js') else open(f,encoding='utf8').read() for f in files}
# tira a lista do __lcc
k=S+'43-telas.js'; t=src[k]; i=t.index('window.__lcc = {'); j=t.index('};',i); lcc=t[i:j]; src[k]=t[:i]+t[j:]
allt='\n'.join(src.values())
for f in files:
    if not f.endswith('.js'): continue
    for m in re.finditer(r'^\s{0,2}(?:const|let|function|class)\s+([A-Za-z_$][\w$]*)',src[f],re.M):
        nm=m.group(1)
        # so topo: linha comecando na coluna 0
        ls=src[f].rfind('\n',0,m.start(1))+1
        if src[f][ls] in ' \t': continue
        c=len(re.findall(r'(?<![\w$.])'+re.escape(nm)+r'(?![\w$])',allt))
        if c<=1:
            print(f[len(S):], src[f][:m.start()].count('\n')+1, nm, 'usos',c-1,'(no __lcc)' if re.search(r'\b'+re.escape(nm)+r'\b',lcc) else '')
open('allt.txt','w').write(allt)
