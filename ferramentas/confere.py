#!/usr/bin/env python3
"""Acha em src/*.js dois defeitos que a sintaxe não pega (o run_all.sh chama):
função declarada duas vezes (`function nome(` no começo da linha, todas as partes juntas)
e código engolido por um comentário // na mesma linha. Sai com 1 se achar.
"""
import glob
import os
import re
import sys

# Exceções conhecidas: a etapa que consertar cada uma tira a linha daqui.
REPETIDAS_OK = {'drawCampainha'}   # 24e
ENGOLIDOS_OK = [('16-jogo.js', 'this.golFeito = false; this.golT = 0;')]   # 24c: o gol do jogo

CODIGO = [
    r"(?:^|[\s;)])(?:this|g|game|sv|s|eq|c|ctx|p|o|d)\.[\w.]+(?:\[[^\]]*\])?\s*(?:=|\+=|-=)\s*[^=\s>][^;]*;",
    r"\b(?:const|let|return)\s[^;]{0,160};",
    r"\bif\s*\([^)]*\)[^;]{0,120};",
    r"(?:^|\s)[a-zA-Z_][\w.]*\([^)]*\);",
    r"\belse\b[^;]{0,80};",
]
TEXTOS = r"'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\"|`(?:\\.|[^`\\])*`"

raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
onde = {}   # nome da função -> ['parte.js:linha', ...]
achados = []
for caminho in sorted(glob.glob(os.path.join(raiz, 'src', '*.js'))):
    parte = os.path.basename(caminho)
    with open(caminho, encoding='utf8') as arq:
        for i, linha in enumerate(arq, 1):
            f = re.match(r"function\s+([\w$]+)\s*\(", linha)
            if f:
                onde.setdefault(f.group(1), []).append(f'{parte}:{i}')
            limpa = re.sub(TEXTOS, lambda m: '\0' * len(m.group()), linha)
            k = re.search(r'(?<!:)//', limpa)
            if not k or not any(re.search(p, limpa[k.end():]) for p in CODIGO):
                continue
            if any(parte == a and trecho in linha for a, trecho in ENGOLIDOS_OK):
                continue
            achados.append(f'CONFERE: código engolido por // em {parte}:{i}: {linha[k.start():].strip()[:160]}')
for nome, lugares in sorted(onde.items()):
    if len(lugares) > 1 and not (nome in REPETIDAS_OK and len(lugares) == 2):
        achados.append(f"CONFERE: função {nome} declarada {len(lugares)} vezes: {', '.join(lugares)}")

for a in achados:
    print(a)
sys.exit(1 if achados else 0)
