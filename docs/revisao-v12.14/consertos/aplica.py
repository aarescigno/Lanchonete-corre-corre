#!/usr/bin/env python3
"""Aplica em src/ os consertos já testados na revisão da v12.14. Uso, na raiz do repositório:
   python3 docs/revisao-v12.14/consertos/aplica.py perda|dia|lojinha|lugar|cenas [--ver]
Cada troca é exata: se o texto não estiver lá uma vez só, para sem gravar nada. --ver só confere."""
import os, sys, runpy
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.environ.get('RAIZ', os.getcwd()); P = {}; n = [0]
def ler(f):
    if f not in P: P[f] = open(os.path.join(RAIZ, f), encoding='utf8').read()
    return P[f]
def T(f, a, b, v=1):
    c = ler(f).count(a)
    if c != v: sys.exit('PAROU (nada gravado): %s tem %d vez(es), e não %d: %s' % (f, c, v, a[:110]))
    P[f] = P[f].replace(a, b); n[0] += 1
runpy.run_path(os.path.join(AQUI, sys.argv[1] + '.py'), {'T':T, 'ler':ler, 'P':P})
if '--ver' not in sys.argv:
    for f in P: open(os.path.join(RAIZ, f), 'w', encoding='utf8').write(P[f])
print('%d trocas em %s' % (n[0], ', '.join(sorted(P))))
