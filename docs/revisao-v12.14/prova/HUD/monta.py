#!/usr/bin/env python3
# monta uma copia do jogo a partir de src/ (ou de src/ com remendos em patches/*.py) em <saida>, com as fontes embutidas
import os,sys,re
SRC='/home/user/Lanchonete-corre-corre/src'
saida=sys.argv[1]; patch=sys.argv[2] if len(sys.argv)>2 else None
partes=sorted(f for f in os.listdir(SRC) if f.endswith(('.html','.css','.js')))
P={f:open(os.path.join(SRC,f),encoding='utf8').read() for f in partes}
if patch:
    def troca(arq,a,b,n=1):
        assert P[arq].count(a)==n,(arq,a[:80],P[arq].count(a)); P[arq]=P[arq].replace(a,b)
    exec(open(patch,encoding='utf8').read())
html=''.join(P[f] for f in partes)
html=re.sub(r'<link[^>]*(googleapis|gstatic)[^>]*>\n','',html)
html='<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+open('fonts/inline.css').read()+'</style></head><body>'+html+'</body></html>'
open(saida,'w',encoding='utf8').write(html); print(saida,len(html)//1024,'KB')
