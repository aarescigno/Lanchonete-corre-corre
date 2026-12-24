import re,glob
R='/home/user/Lanchonete-corre-corre/src/'
html=open(R+'02-telas.html',encoding='utf8').read(); css=open(R+'01-estilo.css',encoding='utf8').read()
js=''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(R+'*.js')))
ids=set(re.findall(r'\bid="([^"]+)"',html))
used=set(re.findall(r"\$\('([^']+)'\)",js))|set(re.findall(r"\bon\('([^']+)'",js))|set(re.findall(r"getElementById\('([^']+)'",js))|set(re.findall(r"(?:segSync|bindSeg)\('([^']+)'",js))
dyn=set(re.findall(r"\.id = '([^']+)'",js))
print('usados no JS e fora do HTML:', sorted(u for u in used if u not in ids and u not in dyn))
print('no HTML e nunca citados no JS nem CSS:', sorted(i for i in ids if i not in used and not re.search(r"['\"#]"+re.escape(i)+r"\b",js) and '#'+i not in css and 'aria-labelledby="'+i not in html and 'for="'+i not in html))
nc=re.sub(r'/\*.*?\*/','',css,flags=re.S)
sel=' '.join(re.findall(r'([^{}]+)\{',nc))
cls=set(re.findall(r'\.([a-zA-Z][\w-]*)',sel)); cid=set(re.findall(r'#([a-zA-Z][\w-]*)',sel))
src=html+js
print('ids no CSS sem elemento:', sorted(i for i in cid if i not in ids and i not in dyn and not re.search(r"['\"]"+re.escape(i)+r"['\"]",src)))
def tem(c): return re.search(r"(?<![\w-])"+re.escape(c)+r"(?![\w-])", src)
print('classes no CSS nunca citadas:', sorted(c for c in cls if not tem(c)))
# classes citadas so fora de string de classe: lista para conferir a mao
