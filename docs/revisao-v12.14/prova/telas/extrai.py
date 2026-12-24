import re,sys
html=open(sys.argv[1],encoding='utf8').read()
b=re.findall(r'<script>(.*?)</script>',html,re.S)
open(sys.argv[2],'w',encoding='utf8').write(max(b,key=len))
