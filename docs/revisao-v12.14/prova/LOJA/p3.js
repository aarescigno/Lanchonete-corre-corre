const run=require('./pw.js');
run(async (pg,vp)=>{ if(vp[0]!==844) return; const c=await pg.context().newCDPSession(pg); await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval',{interval:200});
 for(const [g,s] of [['lanchonete','cardapio'],['lanchonete','salao'],['lanchonete','luxo']]){ await pg.evaluate(([g,s])=>{ __pon('terraco'); __lcc.setShopGrupo(g); __lcc.setShopTab(s); },[g,s]); await c.send('Profiler.start'); await pg.evaluate(s=>{ for(let i=0;i<30;i++) __lcc.setShopTab(s); },s); const {profile:p}=await c.send('Profiler.stop');
  const self={},tot={}; const by={}; p.nodes.forEach(n=>by[n.id]=n); const par={}; p.nodes.forEach(n=>(n.children||[]).forEach(k=>par[k]=n.id)); const d=p.timeDeltas; p.samples.forEach((id,i)=>{ const nm=x=>by[x].callFrame.functionName||'(anon)'; self[nm(id)]=(self[nm(id)]||0)+d[i]; const v=new Set(); for(let x=id;x;x=par[x]) if(!v.has(nm(x))){ v.add(nm(x)); tot[nm(x)]=(tot[nm(x)]||0)+d[i]; } });
  const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,16).map(x=>x[0]+' '+(x[1]/30000).toFixed(1)).join(', '); console.log(s,'\n self ms/toque:',top(self),'\n total:',top(tot)); }
}).catch(e=>console.log(e));
