import re,glob
P=[r"(?:^|[\s;)])(?:this|g|game|sv|s|eq|c|ctx|p|o|d)\.[\w.]+(?:\[[^\]]*\])?\s*(?:=|\+=|-=)\s*[^=\s>][^;]*;", r"\b(?:const|let|return)\s[^;]{0,160};", r"\bif\s*\([^)]*\)[^;]{0,120};", r"(?:^|\s)[a-zA-Z_][\w.]*\([^)]*\);", r"\belse\b[^;]{0,80};"]
n=0
for f in sorted(glob.glob('src/*.js')):
    for i,l in enumerate(open(f,encoding='utf8'),1):
        t=re.sub(r"'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\"|`(?:\\.|[^`\\])*`",lambda m:'\0'*len(m.group()),l)
        k=re.search(r'(?<!:)//',t)
        if not k: continue
        c=t[k.end():]
        if any(re.search(p,c) for p in P):
            n+=1; print(f.split('/')[-1],i,'|',l[k.start():].strip()[:260])
print(n)
