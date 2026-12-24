const {chromium}=require('playwright'), srv=require('./srv.js');
(async()=>{ const S=await srv(__dirname+'/repo/app/site'); const b=await chromium.launch(); const url='http://127.0.0.1:'+S.porta+'/';
  const c=await b.newContext({viewport:{width:844,height:390}}); const p=await c.newPage();
  await p.addInitScript(()=>{ const o=AudioScheduledSourceNode.prototype.start; window.__ag=[]; AudioScheduledSourceNode.prototype.start=function(t){ __ag.push([this.context.currentTime,t||0]); return o.apply(this,arguments); }; });
  await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(300);
  const bs=await p.evaluate(()=>[...document.querySelectorAll('.ov.show button')].filter(e=>e.offsetParent).map(e=>e.id)); console.log('botoes', bs.join(' '));
  await p.mouse.click(300,200); await p.waitForTimeout(2500);
  const r=await p.evaluate(async()=>{ Object.defineProperty(document,'hidden',{configurable:true,get:()=>true}); document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('blur')); await new Promise(r=>setTimeout(r,300));
    return {st:__game.state, sfx:typeof __lcc.Sfx, agendados:__ag.length, estado:(__lcc.Sfx&&__lcc.Sfx.ctx||{}).state, agora:(__lcc.Sfx&&__lcc.Sfx.ctx||{}).currentTime, ultimo:Math.max(0,...__ag.map(a=>a[1]))}; });
  console.log('escondido na abertura', JSON.stringify(r));
  await c.setOffline(false); await b.close();
  // versao antiga sem internet
  const b2=await chromium.launch(); const c2=await b2.newContext(); const q=await c2.newPage(); await q.goto(url,{waitUntil:'load'}); await q.evaluate(()=>navigator.serviceWorker.ready); await q.reload({waitUntil:'load'}); await c2.setOffline(true);
  await q.goto(url+'versoes/v11.html',{waitUntil:'load'}).catch(e=>console.log(e.message.split('\n')[0])); await q.waitForTimeout(300); console.log('versoes/v11.html sem internet ->', q.url().replace(/.*\d\//,''), await q.evaluate(()=>window.__lcc?__lcc.VERSAO:document.body.innerText.slice(0,60)));
  await b2.close(); process.exit(0); })().catch(e=>{console.error(e);process.exit(1)});
