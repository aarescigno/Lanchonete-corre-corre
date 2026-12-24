const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js'); const {g}=load(); let f=0,n=400, tipos={};
for(let r=0;r<n;r++){ g.startEndless(); g.begin(); g.elapsed=0; let i=0; while(g.queue.length<1&&i++<400) g.update(0.05); if(g.queue.length<1){ f++; const k='na retirada '+g.retirada.length+', grupos '+g.groups.map(x=>x.type).join('+'); tipos[k]=(tipos[k]||0)+1; } }
console.log((process.env.GAMEJS?'conserto':'base').padEnd(9),'sem ninguém na fila em 20 s:',f,'de',n,tipos);
