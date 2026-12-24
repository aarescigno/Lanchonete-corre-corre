const {chromium}=require('playwright'), srv=require('./srv.js');
(async()=>{ for (const r of ['repo','repoF']){
  const S=await srv(__dirname+'/'+r+'/app/site'); const b=await chromium.launch(); const url='http://127.0.0.1:'+S.porta+'/';
  const c=await b.newContext({viewport:{width:844,height:390}}); await c.addInitScript(()=>{ if(!localStorage.getItem('lcc2_abertura')) localStorage.setItem('lcc2_abertura','1'); });
  const p=await c.newPage(); p.on('pageerror',e=>console.log('ERRO',e.message)); await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(200);
  const lido=()=>p.evaluate(()=>{ const s=JSON.parse(localStorage.getItem('lcc2_save')); return {dia:s.dia,bank:s.bank,cursosDoTonhao:Object.keys(s.cursos||{}).length,nivelTonhao:s.equipe.tonhao+1,espelho:s.decor.espelho,versao:__lcc.VERSAO}; });
  await p.evaluate(()=>{ const s=__game.montaCap(12,{marca:{},conversa:false,maximo:true}); delete s._desafio; s.dia=70; s.bank=4321; s.treino=true; __game.save=__lcc.normSave(s); localStorage.setItem('lcc2_save',JSON.stringify(__game.save)); });
  console.log(r,'antes ', await lido());
  await p.click('#btn-ver'); const [q]=await Promise.all([c.waitForEvent('page'), p.click('a[href="versoes/v11.html"]')]); await q.waitForLoadState('load'); await q.waitForTimeout(300);
  console.log('  aberta', q.url().replace(/.*\d\//,''), await q.evaluate(()=>[__lcc.VERSAO,'dia '+__game.save.dia].join(' ')));
  await q.click('#btn-play'); await q.waitForTimeout(100); await q.evaluate(()=>{ let k=0; while(__game.conversa&&k++<20) __game.conversa.pular(); if(__game.state!=='shop'&&__game.state!=='intro') __game.startDay(__game.proxDia); if(__game.state==='shop') document.getElementById('btn-shop-go').click(); document.getElementById('btn-start').click(); }); await q.close();
  await p.reload({waitUntil:'load'}); await p.waitForTimeout(200); console.log('  de volta', await lido(), 'nivel na tela', await p.evaluate(()=>__game.save.equipe.tonhao+1), '| cursos', await p.evaluate(()=>Object.keys(__game.save.cursos).length)); console.log('  chaves', await p.evaluate(()=>Object.keys(localStorage).join(' ')));
  await b.close(); } process.exit(0); })();
