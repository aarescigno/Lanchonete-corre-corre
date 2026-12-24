const {chromium}=require('playwright'), srv=require('./srv.js');
(async()=>{
  const S=await srv(__dirname+'/repo/app/site'); const b=await chromium.launch(); const url='http://127.0.0.1:'+S.porta+'/';
  for (const vp of [{width:844,height:390},{width:915,height:412},{width:667,height:375},{width:1280,height:720},{width:1920,height:1080}]){
    const c=await b.newContext({viewport:vp}); await c.addInitScript(()=>{ if(!localStorage.getItem('lcc2_abertura')) localStorage.setItem('lcc2_abertura','1'); });
    const p=await c.newPage(); p.on('pageerror',e=>console.log('ERRO',e.message)); await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(200);
    const est=()=>p.evaluate(()=>({st:__game.state,mode:__game.mode,dia:__game.save.dia,bank:__game.save.bank,telas:[...document.querySelectorAll('.ov.show')].map(e=>e.id).join(',')}));
    const poe=()=>p.evaluate(()=>{ const s=__game.montaCap(5,{marca:{},conversa:false,maximo:true}); delete s._desafio; s.dia=17; s.bank=5000; s.treino=true; __game.save=__lcc.normSave(s); __game.up=__game.save.up; __game.setState('menu'); });
    const out=[];
    await poe(); await p.dblclick('#btn-play'); out.push(['Continuar 2x',await est()]);
    await poe(); await p.evaluate(()=>{ __lcc.HISTORIA; const g=__game; g.save.conversa=null; g.startDay(17); g.begin(); let i=0; while(g.state==='playing'&&i++<20000) g.update(0.05); let k=0; while(g.conversa&&k++<30) g.conversa.pular(); }); await p.waitForTimeout(100);
    const t0=await est(); await p.dblclick('#btn-next'); out.push(['fim do dia ('+t0.telas+') Lojinha 2x',await est()]);
    await poe(); await p.evaluate(()=>{ __game.goShop(17); }); await p.dblclick('#btn-shop-go'); out.push(['Comecar o dia 2x',await est()]);
    await poe(); await p.dblclick('#btn-reset'); out.push(['Recomecar 2x',await est()]);
    console.log(vp.width+'x'+vp.height); out.forEach(o=>console.log('  ',o[0],JSON.stringify(o[1])));
    await c.close();
  }
  await b.close(); process.exit(0);
})();
