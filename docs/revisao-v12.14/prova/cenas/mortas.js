const fs=require('fs');
for (const f of ['18-abertura.js','25-abertura.js','27-abertura-nova.js','28-final.js']){
  const s=fs.readFileSync('/home/user/Lanchonete-corre-corre/src/'+f,'utf8'), ls=s.split('\n');
  // corta por função / cena (cabeçalho em coluna 0 ou 2)
  let ini=0; const blocos=[];
  ls.forEach((l,i)=>{ if(/^(function |class |const |let |  [a-z]\w*\(.*\)\{)/.test(l)){ blocos.push([ini,i]); ini=i; } }); blocos.push([ini,ls.length]);
  for(const [a,b] of blocos){ const t=ls.slice(a,b).join('\n').replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' ')).replace(/\/\/.*$/gm,'');
    const nomes=new Set(); for(const m of t.matchAll(/\b(?:const|let|var)\s+([^;]*)/g)){ // separa declarações no nível 0
      let d=0,cur='',parts=[]; for(const ch of m[1]){ if('([{'.includes(ch)) d++; if(')]}'.includes(ch)) d--; if(d<0) break; if(ch===','&&d===0){ parts.push(cur); cur=''; } else cur+=ch; } parts.push(cur);
      parts.forEach(p=>{ const n=/^\s*([A-Za-z_$][\w$]*)\s*(=|$|\bof\b|\bin\b)/.exec(p); if(n) nomes.add(n[1]); }); }
    if(/^(const|let) /.test(ls[a])) { const n=/^(?:const|let) (\w+)/.exec(ls[a])[1]; nomes.delete(n); }
    for(const n of nomes){ const c=(t.match(new RegExp('(?<![\\w$.])'+n.replace('$','\\$')+'(?![\\w$])','g'))||[]).length; if(c<=1) console.log(f+':'+(a+1),(ls[a].trim().slice(0,40)),'→',n); }
    // parâmetros
    const ph=/^(?:function |  )(\w+)\(([^)]*)\)\{/.exec(ls[a]); if(ph) ph[2].split(',').forEach(p=>{ p=p.trim().split('=')[0].trim(); if(!p) return; const c=(t.match(new RegExp('(?<![\\w$.])'+p+'(?![\\w$])','g'))||[]).length; if(c<=1) console.log(f+':'+(a+1),ph[1],'parâmetro sem uso:',p); });
  } }
