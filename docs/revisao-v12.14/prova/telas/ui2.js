const {chromium}=require('playwright'), srv=require('./srv.js');
(async()=>{
  const S=await srv(__dirname+'/repo/app/site'); const b=await chromium.launch();
  const url='http://127.0.0.1:'+S.porta+'/';
  const c=await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:3}); await c.addInitScript(()=>{ if(!localStorage.getItem('lcc2_abertura')) localStorage.setItem('lcc2_abertura','1'); });
  const p=await c.newPage(); p.on('pageerror',e=>console.log('ERRO',e.message)); await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(400);
  const cdp=await c.newCDPSession(p);
  const tela=(x,y)=>p.evaluate(([x,y])=>{ const r=document.getElementById('c').getBoundingClientRect(); return {x:r.left+x*r.width/__lcc.TW, y:r.top+y*r.height/600}; },[x,y]);
  await p.evaluate(()=>{ __game.startDay(2); __game.begin(); });
  // espera um grupo na fila
  const alvo=await p.evaluate(async()=>{ const g=__game; while(!g.groups.some(q=>q.state==='queue')) { g.update(0.05); } for(let i=0;i<60;i++) g.update(0.05); const q=g.groups.find(q=>q.state==='queue'), r=__lcc.queueRect(q); const t=g.tables.find(t=>t.free&&t.seats>=q.size); return { gx:r.x+r.w/2+g.cam, gy:r.y+r.h/2, tx:t.cx+g.cam, ty:t.cy, id:q.id, r }; });
  const G=await tela(alvo.gx,alvo.gy), M=await tela(alvo.tx,alvo.ty), meio={x:(G.x+M.x)/2,y:(G.y+M.y)/2}, cof=await tela(700,300);
  const toque=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts});
  const est=()=>p.evaluate(id=>({drag:!!__game.drag, grupo:__game.groups.find(g=>g.id===id).state, sel:!!__game.sel}),alvo.id);
  // so um dedo (controle)
  if (process.argv[2]!=='dois'){
    await toque('touchStart',[{x:G.x,y:G.y,id:1}]); await toque('touchMove',[{x:meio.x,y:meio.y,id:1}]); console.log('1 dedo arrastando', await est());
    await toque('touchMove',[{x:M.x,y:M.y,id:1}]); await toque('touchEnd',[]); console.log('soltou na mesa', await est());
  } else {
    await toque('touchStart',[{x:G.x,y:G.y,id:1}]); await toque('touchMove',[{x:meio.x,y:meio.y,id:1}]); console.log('dedo 1 arrastando', await est());
    await toque('touchStart',[{x:meio.x,y:meio.y,id:1},{x:cof.x,y:cof.y,id:2}]); await toque('touchEnd',[{x:meio.x,y:meio.y,id:1}]); console.log('dedo 2 tocou e soltou noutro lugar', await est());
    await toque('touchMove',[{x:M.x,y:M.y,id:1}]); await toque('touchEnd',[]); console.log('dedo 1 soltou na mesa', await est());
  }
  // som: toque no icone da barra
  const HX=await p.evaluate(()=>__lcc.HUDX.dir); const so=await tela(HX+921,571);
  await p.touchscreen.tap(so.x,so.y); await p.waitForTimeout(100); console.log('som desligado:', await p.evaluate(()=>__lcc.Sfx.muted));
  await p.reload({waitUntil:'load'}); await p.waitForTimeout(300); console.log('reabriu; som desligado:', await p.evaluate(()=>__lcc.Sfx.muted), Object.keys(await p.evaluate(()=>Object.assign({},localStorage))).join(','));
  await b.close(); process.exit(0);
})();
