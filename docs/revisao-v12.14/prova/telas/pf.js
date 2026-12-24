const {chromium}=require('playwright'), srv=require('./srv.js');
(async()=>{
  const S=await srv(__dirname+'/repo/app/site'); const b=await chromium.launch(); const url='http://127.0.0.1:'+S.porta+'/';
  const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:2}); await c.addInitScript(()=>{ if(!localStorage.getItem('lcc2_abertura')) localStorage.setItem('lcc2_abertura','1'); });
  const p=await c.newPage(); await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(300);
  const alto=()=>p.evaluate(()=>{ const s=document.getElementById('stage'),c=document.getElementById('c'); s.style.height=innerHeight+'px'; c.style.marginTop=Math.floor((innerHeight-parseFloat(c.style.height))/2)+'px'; }); await alto(); await p.screenshot({path:'pf_menu.png'});
  await p.evaluate(()=>{ const s=__game.montaCap(5,{marca:{},conversa:false,maximo:true}); delete s._desafio; s.dia=17; s.bank=5000; s.treino=true; __game.save=__lcc.normSave(s); __game.up=__game.save.up; __game.goShop(17); }); await p.waitForTimeout(100); await p.screenshot({path:'pf_shop.png'});
  await p.evaluate(()=>__lcc.setShopTab('melhorias')); await p.waitForTimeout(100); await p.screenshot({path:'pf_shop2.png'});
  const r=await p.evaluate(()=>{ const q=s=>{ const r=document.querySelector(s).getBoundingClientRect(); return [Math.round(r.top),Math.round(r.bottom),Math.round(r.height)]; }; return {palco:q('#stage'),painel:q('#ov-shop .panel'),grade:q('#shop-grid'),ir:q('#btn-shop-go'),innerH:innerHeight}; }); console.log(JSON.stringify(r));
  await b.close(); process.exit(0);
})();
