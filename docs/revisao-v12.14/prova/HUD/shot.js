// uso: node shot.js <pasta> <jogo.html> <cenas.json|inline js>
const {createRequire}=require('module'); const rq=createRequire('/home/user/Lanchonete-corre-corre/tests/x.js'); const {chromium}=rq('playwright');
const fs=require('fs'),path=require('path'); const [,,out,jogo,cenas,...so]=process.argv;
const D='/tmp/claude-0/s/621181760904/scratchpad/prova/HUD/'; fs.mkdirSync(D+out,{recursive:true});
(async()=>{ const C=require(D+cenas); const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1220,height:600},deviceScaleFactor:2}); await ctx.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}");
 const errs=[]; for(const [n,o] of Object.entries(C)){ if(so.length&&!so.some(s=>n.includes(s))) continue; const pg=await ctx.newPage(); pg.on('pageerror',e=>errs.push(n+': '+String(e.stack).split('\n').slice(0,3).join(' <- ')));
  await pg.goto('file://'+D+jogo); await pg.addScriptTag({path:'/home/user/Lanchonete-corre-corre/tests/botpage.js'}); await pg.addScriptTag({path:D+'cena.js'}); await pg.waitForTimeout(300);
  const r=await pg.evaluate(o=>window.cena(o),o); if(r) console.log(n,'PREP',r); await pg.waitForTimeout(250); await pg.screenshot({path:D+out+'/'+n+'.png'});
  const inf=await pg.evaluate(()=>{const g=window.__game;return [g.ponto.id,g.clima,g.evento,g.noite,'fila',g.queue.length,'ret',g.retirada.length,'mesas',g.tables.length,g.state,(document.querySelector('canvas').getBoundingClientRect().width)].join(' ')}); console.log(n,inf); await pg.close(); }
 console.log(errs.length?'ERROS '+errs.join('\n'):'sem erros de pagina'); await b.close(); })();
