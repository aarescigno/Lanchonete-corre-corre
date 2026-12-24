const {chromium}=require('playwright'), srv=require('./srv.js');
(async()=>{
  global.dbg=1; const S=await srv(__dirname+'/repoF/app/site'); S.idade='max-age=600';
  const b=await chromium.launch(), c=await b.newContext({viewport:{width:844,height:390}}), p=await c.newPage();
  await c.addInitScript(()=>{ if(!localStorage.getItem('lcc2_abertura')) localStorage.setItem('lcc2_abertura','1'); });
  const url='http://127.0.0.1:'+S.porta+'/';
  await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(1200); await p.reload({waitUntil:'load'}); await p.waitForTimeout(500);
  S.raiz=__dirname+'/repoFB/app/site';   // publica a versao nova
  await p.goto(url); await p.waitForTimeout(3000); await p.evaluate(async()=>{ const r=await navigator.serviceWorker.getRegistration(); await r.update(); }); await p.waitForTimeout(4000);
  console.log('jogo na tela:', await p.evaluate(()=>__lcc.VERSAO));
  console.log(await p.evaluate(async()=>{ const o={}; for (const k of await caches.keys()){ const h=await caches.open(k); for (const u of ['./','index.html']){ const r=await h.match(u); o[k+' '+u]=r?((await r.text()).match(/const VERSAO = '([^']+)'/)||[])[1]:null; } } return o; }));
  await c.setOffline(true); S.fecha();
  await p.goto(url); await p.waitForTimeout(500); console.log('sem internet:', await p.evaluate(()=>__lcc.VERSAO));
  await b.close(); process.exit(0);
})();
