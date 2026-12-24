const {chromium}=require('playwright'), srv=require('./srv.js');
(async()=>{
  const S=await srv(__dirname+'/repo/app/site'); const b=await chromium.launch();
  const url='http://127.0.0.1:'+S.porta+'/';
  const novo=async(o,vista=true)=>{ const c=await b.newContext(Object.assign({viewport:{width:844,height:390},deviceScaleFactor:3},o)); if(vista) await c.addInitScript(()=>{ if(!localStorage.getItem('lcc2_abertura')) localStorage.setItem('lcc2_abertura','1'); }); const p=await c.newPage(); p.on('pageerror',e=>console.log('ERRO',e.message)); await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(400); return p; };
  const est=p=>p.evaluate(()=>({st:__game.state, telas:[...document.querySelectorAll('.ov.show')].map(e=>e.id).join(',')}));
  // 1) Manual aberto pela pausa + espaco/P
  let p=await novo({});
  await p.evaluate(()=>{ __game.startDay(1); __game.begin(); });
  await p.keyboard.press('p'); console.log('pausa', await est(p));
  await p.click('#btn-pause-manual'); console.log('manual na pausa', await est(p));
  await p.mouse.click(422,200);   // clica dentro da lista, como quem vai rolar
  await p.keyboard.press('Space'); console.log('espaco com o Manual aberto ->', await est(p));
  await p.evaluate(()=>__game.pause()); await p.click('#btn-pause-manual'); await p.keyboard.press('Escape'); console.log('Esc com o Manual aberto ->', await est(p));
  await p.keyboard.press('p'); console.log('P com o Manual aberto ->', await est(p));
  // Esc na pausa
  await p.evaluate(()=>__game.pause()); await p.keyboard.press('Escape'); console.log('Esc na pausa ->', await est(p));
  // 6) som desligado nao fica guardado
  await p.evaluate(()=>{ __game.resume(); __lcc.Sfx.muted=false; });
  await p.evaluate(()=>{ __game.onDown(924,571,0); }); console.log('desligou o som:', await p.evaluate(()=>__lcc.Sfx.muted));
  await p.reload({waitUntil:'load'}); await p.waitForTimeout(300); console.log('reabriu, som desligado?', await p.evaluate(()=>__lcc.Sfx.muted), '| chaves', await p.evaluate(()=>Object.keys(localStorage).join(',')));
  await p.context().close();
  // 3) primeiro toque, abertura sozinha, no celular
  p=await novo({hasTouch:true,isMobile:true,userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36'},false);
  const som=()=>p.evaluate(()=>({ctx:__lcc.Sfx.ctx&&__lcc.Sfx.ctx.state, cena:__lcc.aberturaAtual()&&__lcc.aberturaAtual().cena.id}));
  console.log('abriu', await est(p), await som());
  await p.touchscreen.tap(400,200); await p.waitForTimeout(300); console.log('1o toque no canvas', await som());
  await p.touchscreen.tap(400,200); await p.waitForTimeout(300); console.log('2o toque', await som());
  await b.close(); process.exit(0);
})();
