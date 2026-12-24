const {chromium}=require('playwright'), srv=require('./srv.js');
(async()=>{
  const S=await srv(__dirname+'/repoF/app/site'); S.idade='max-age=1', b=await chromium.launch(), c=await b.newContext({viewport:{width:844,height:390}}), p=await c.newPage();
  const url='http://127.0.0.1:'+S.porta+'/';
  await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(1500);
  await p.reload({waitUntil:'load'}); await p.waitForTimeout(800);
  console.log('controlada pelo SW:', await p.evaluate(()=>!!navigator.serviceWorker.controller), 'caches', await p.evaluate(()=>caches.keys()));
  // 1) servidor aceita e nao responde (sinal ruim)
  await p.waitForTimeout(1500); S.modo='trava'; let t=Date.now();
  let r=await p.goto(url,{waitUntil:'commit',timeout:15000}).then(()=>'abriu',e=>'NAO abriu: '+e.message.split('\n')[0]); console.log('sinal ruim (servidor mudo):', r, ((Date.now()-t)/1000).toFixed(1)+' s');
  await p.close();
  // 2) resposta 503 uma vez e depois sem internet
  const q=await c.newPage(); S.modo='ok'; await q.goto(url,{waitUntil:'load'}); await q.waitForTimeout(500);
  await q.waitForTimeout(1500); S.modo='500'; await q.goto(url).catch(()=>{}); console.log('com 503:', (await q.evaluate(()=>document.body.innerText)).slice(0,60)); await q.waitForTimeout(500);
  await c.setOffline(true); S.fecha();
  await q.goto(url).catch(e=>console.log('erro',e.message.split('\n')[0])); console.log('depois, sem internet:', JSON.stringify((await q.evaluate(()=>document.body.innerText)).slice(0,60)), '| tem o jogo?', await q.evaluate(()=>!!window.__game));
  await b.close();
})();
