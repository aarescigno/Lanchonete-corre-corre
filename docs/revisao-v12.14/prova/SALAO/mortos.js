// identificadores definidos nas 5 partes e quantas vezes aparecem no código (fora de comentário) e nos testes
const fs=require('fs'),d='/home/user/Lanchonete-corre-corre/'; const src=fs.readdirSync(d+'src').map(f=>[f,fs.readFileSync(d+'src/'+f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:'"])\/\/.*$/gm,'$1')]);
const tst=fs.readdirSync(d+'tests').filter(f=>/\.(js|py)$/.test(f)&&!/^(game|botpage)/.test(f)).map(f=>fs.readFileSync(d+'tests/'+f,'utf8')).join('\n');
for(const a of ['11-base.js','12-clientes.js','13-cozinha.js','15-fiscal.js','17-treino.js']){ const t=src.find(x=>x[0]===a)[1]; const ids=new Set(); let m;
 for(const re of [/\b(?:function|class|const|let)\s+([A-Za-z_]\w*)/g,/^  (?:get |set )?([a-zA-Z_]\w*)\([^)]*\)\s*\{/gm,/\bthis\.([A-Za-z_]\w*)\s*=/g,/,\s*([A-Z][A-Z_]{2,})\s*=/g]) while(m=re.exec(t)) ids.add(m[1]);
 const pobres=[...ids].map(i=>{ const re=new RegExp('(?<![\\w$])'+i+'(?![\\w$])','g'); const n=src.reduce((s,[f,x])=>s+((x.match(re)||[]).length),0), nt=(tst.match(re)||[]).length; return [i,n,nt]; }).sort((a,b)=>a[1]-b[1]).slice(0,16);
 console.log(a,ids.size,'nomes |',pobres.map(x=>x.join(':')).join('  ')); }
