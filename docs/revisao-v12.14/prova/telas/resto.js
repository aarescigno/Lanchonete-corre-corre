const {chromium}=require('playwright'), srv=require('./srv.js');
(async()=>{
  const S=await srv(__dirname+'/repo/app/site'); const b=await chromium.launch(); const url='http://127.0.0.1:'+S.porta+'/';
  const c=await b.newContext({viewport:{width:844,height:390}}); await c.addInitScript(()=>{ if(!localStorage.getItem('lcc2_abertura')) localStorage.setItem('lcc2_abertura','1'); });
  const p=await c.newPage(); p.on('pageerror',e=>console.log('ERRO',e.message)); await p.goto('about:blank'); await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(200);
  const est=()=>p.evaluate(()=>({st:__game.state,dia:__game.save.dia,bank:__game.save.bank,telas:[...document.querySelectorAll('.ov.show')].map(e=>e.id).join(','),fala:__game.conversa?__game.conversa.i:null}));
  // pausa -> Menu com toque duplo, com gente no salao
  await p.evaluate(()=>{ const s=__game.montaCap(5,{marca:{},conversa:false,maximo:true}); delete s._desafio; s.dia=17; s.bank=5000; s.treino=true; __game.save=__lcc.normSave(s); __game.up=__game.save.up; __game.startDay(17); __game.begin(); let i=0; while(__game.groups.length<3&&i++<4000) __game.update(0.05); __game.pause(); });
  console.log('pausa', await est(), await p.evaluate(()=>__game.multaSeSair)); await p.dblclick('#btn-pause-menu'); console.log('Menu com toque duplo', await est());
  // tecla presa: conversa
  await p.evaluate(()=>{ __game.save.cap=1; __game.save.conversa='antes'; __lcc.fluxoHistoria(()=>__game.setState('menu')); }); console.log('conversa', await est(), 'falas', await p.evaluate(()=>__game.conversa.falas.length));
  await p.keyboard.down('Enter'); for(let i=0;i<20;i++) await p.keyboard.down('Enter'); await p.keyboard.up('Enter'); console.log('Enter segurado', await est());
  // tecla presa: P
  await p.evaluate(()=>{ __game.startDay(17); __game.begin(); }); const tr=[]; for(let i=0;i<6;i++){ await p.keyboard.down('p'); tr.push((await est()).st); } await p.keyboard.up('p'); console.log('P segurado:', tr.join(' '));
  // botao voltar do navegador/Android no meio do dia
  await p.evaluate(()=>{ if(__game.state==='paused') __game.resume(); }); console.log('jogando', await est(), 'history', await p.evaluate(()=>history.length)); await p.goBack(); console.log('voltar ->', p.url());
  await b.close(); process.exit(0);
})();
