import re,subprocess,base64
css=open('fonts/css.css').read()
out=[];seen={}
blocks=re.findall(r'(?:/\* ([\w\-\[\]0-9]+) \*/\s*)?(@font-face \{.*?\})',css,re.S)
for name,b in blocks:
    ur=re.search(r'unicode-range: ([^;]+);',b).group(1)
    if not ('U+0000-00FF' in ur or 'U+0000-00ff' in ur or 'U+2190' in ur or 'U+0100' in ur): continue
    u=re.search(r'url\((.*?)\)',b).group(1)
    if u not in seen:
        d=subprocess.run(['curl','-sS',u],capture_output=True).stdout; seen[u]=base64.b64encode(d).decode()
    out.append(b.replace(u,'data:font/woff2;base64,'+seen[u]))
print(len(blocks),len(out)); open('fonts/inline.css','w').write('\n'.join(out))
