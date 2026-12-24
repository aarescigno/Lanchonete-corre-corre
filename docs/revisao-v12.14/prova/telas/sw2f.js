const {chromium}=require('playwright'), srv=require('./srv.js');
(async()=>{
  const S=await srv(__dirname+'/repoF/app/site'); S.idade='max-age=600';
  const b=await chromium.launch(), c=await b.newContext({viewport:{width:844,height:390}}), p=await c.newPage();
  await c.addInitScript(()=>{ if(!localStorage.getItem('lcc2_abertura')) localStorage.setItem('lcc2_abertura','1'); });
  const url='http://127.0.0.1:'+S.porta+'/';
  const est=async m=>{ console.log(m, await p.evaluate(async()=>({v:window.__lcc&&__lcc.VERSAO, sw:!!navigator.serviceWorker.controller, caches:await caches.keys(), save:(JSON.parse(localStorage.lcc2_save||'{}').bank)})).catch(e=>e.message.slice(0,80))); };
  await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(1200); await p.reload({waitUntil:'load'}); await p.waitForTimeout(500);
  await p.evaluate(()=>{ __game.save.bank=777; localStorage.lcc2_save=JSON.stringify(__game.save); }); await p.reload(); await p.waitForTimeout(500); await est('A');
  // publica a B: recarregar normal dentro dos 10 min
  S.raiz=__dirname+'/repoFB/app/site';
  await p.goto(url); await p.waitForTimeout(1500); await est('abrir de novo (<10 min, sem o botao)');
  // Verificar atualizacao
  await p.click('#btn-atu'); await p.waitForTimeout(500); console.log('texto:', await p.textContent('#atu-txt'));
  const vis=await p.isVisible('#btn-atu-ir'); console.log('botao atualizar:', vis);
  if (vis){ if (process.argv[2]==='cai'){ await c.setOffline(true); S.modo='trava'; S.fecha(); }
    await p.click('#btn-atu-ir'); await p.waitForTimeout(3000); await est('depois de Atualizar agora'); console.log('texto atu', await p.textContent('#atu-txt').catch(()=>'-')); console.log('url', p.url(), '| texto:', JSON.stringify((await p.evaluate(()=>document.body?document.body.innerText:'')).slice(0,80)));
    if (process.argv[2]==='cai'){ await p.goto(url).catch(e=>console.log('abrir de novo sem internet:', e.message.split('\n')[0])); } }
  await b.close(); process.exit(0);
})();
