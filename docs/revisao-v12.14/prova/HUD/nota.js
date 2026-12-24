const {createRequire}=require('module'); const rq=createRequire('/home/user/Lanchonete-corre-corre/tests/x.js'); const {chromium}=rq('playwright');
const D='/tmp/claude-0/s/621181760904/scratchpad/prova/HUD/',fs=require('fs');
(async()=>{ const b=await chromium.launch(); for(const [j,o] of [['jogo_h.html','cap'],['jogo_v2.html','dep']]){ const pg=await b.newPage({viewport:{width:1220,height:600}}); await pg.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}"); await pg.goto('file://'+D+j); await pg.waitForTimeout(400);
 const u=await pg.evaluate(()=>{ const c=window.__ev('ctx'),g=window.__ev('game'),d=window.__ev('drawConversa'); const f={q:'tonhao',nota:'enxugando o olho no avental',s:'Igualzinho ao dela.'}; d(c,g,{fala:f,falas:[f],entra:1,evita:null}); return c.canvas.toDataURL(); });
 fs.writeFileSync(D+o+'/nota.png',Buffer.from(u.split(',')[1],'base64')); await pg.close(); } await b.close(); })();
