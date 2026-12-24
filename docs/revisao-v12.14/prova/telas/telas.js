const {chromium}=require('playwright'), srv=require('./srv.js'), fs=require('fs');
(async()=>{
  const S=await srv(__dirname+'/repo/app/site'); const b=await chromium.launch(); const url='http://127.0.0.1:'+S.porta+'/';
  const css=fs.readFileSync('/home/user/Lanchonete-corre-corre/src/01-estilo.css','utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g,'');
  const sels=new Set(); css.replace(/([^{}]+)\{/g,(_,s)=>{ s=s.trim(); if(s.startsWith('@')||!s) return; s.split(',').forEach(x=>sels.add(x.trim())); });
  const casou=new Set(), peq={};
  for (const vp of [{width:844,height:390},{width:667,height:375},{width:390,height:844},{width:1280,height:720}]){
    const c=await b.newContext({viewport:vp,hasTouch:true}); await c.addInitScript(()=>{ if(!localStorage.getItem('lcc2_abertura')) localStorage.setItem('lcc2_abertura','1'); });
    const p=await c.newPage(); p.on('pageerror',e=>console.log('ERRO',vp.width,e.message)); await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(300);
    const ver=async nome=>{ await p.waitForTimeout(30); const r=await p.evaluate(sels=>{ const ok=[]; for(const s of sels){ const q=s.replace(/::?(before|after|hover|focus-visible|active)/g,''); try{ if(q===''||document.querySelector(q)) ok.push(s); }catch(e){} }
        const vis=e=>{ const r=e.getBoundingClientRect(); return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'; };
        const pq=[...document.querySelectorAll('.ov.show button, .ov.show a, .devbadge, .ov.show input, .ov.show select')].filter(vis).map(e=>{ const r=e.getBoundingClientRect(); return {n:(e.id||e.className||e.tagName)+' "'+(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,24)+'"',w:Math.round(r.width),h:Math.round(r.height),nome:!!((e.textContent||'').trim()||e.getAttribute('aria-label')||e.labels&&e.labels.length)}; });
        const fora=[...document.querySelectorAll('.ov.show .panel')].filter(vis).map(e=>({sw:e.scrollWidth-e.clientWidth, sh:e.scrollHeight-e.clientHeight, of:getComputedStyle(e).overflowY}));
        return {ok,pq,fora}; },[...sels]);
      r.ok.forEach(s=>casou.add(s)); r.pq.forEach(x=>{ if(x.h<30||x.w<30||!x.nome){ const k=vp.width+'x'+vp.height+' '+nome; (peq[k]=peq[k]||[]).push(x.n+' '+x.w+'x'+x.h+(x.nome?'':' SEM NOME')); } });
      r.fora.forEach(f=>{ if(f.sw>1||f.sh>1) (peq[vp.width+'x'+vp.height+' '+nome]=peq[vp.width+'x'+vp.height+' '+nome]||[]).push('PAINEL passa: x '+f.sw+' y '+f.sh+' '+f.of); }); };
    const ev=f=>p.evaluate(f);
    await ver('menu novo');
    for (const [cap,dia] of [[1,1],[3,7],[5,17],[8,38],[12,60]]){
      await p.evaluate(([cap,dia])=>{ const s=__game.montaCap(cap,{marca:{},conversa:false,maximo:true}); delete s._desafio; s.dia=dia; s.bank=5000; s.treino=true; __game.save=__lcc.normSave(s); __game.up=__game.save.up; __game.setState('menu'); },[cap,dia]);
      await ver('menu cap '+cap);
      await ev(()=>__game.goShop(__game.proxDia)); await ver('lojinha '+cap);
      const gs=await ev(()=>__lcc.shopSecoes().map(x=>x.map(s=>s.id||s)));
      for (let g=0; g<4; g++){ const gid=['lanchonete','equipe','dinheiro','gurugol'][g]; await p.evaluate(g=>__lcc.setShopGrupo(g),gid); await ver('lojinha '+cap+' '+gid); for (const s of (gs[g]||[])){ await p.evaluate(s=>__lcc.setShopTab(s), typeof s==='string'?s:s.id).catch(()=>{}); await ver('lojinha '+cap+' '+(typeof s==='string'?s:s.id)); } }
      await ev(()=>__lcc.abrirManual(null,'shop')); 
      const n=await ev(()=>document.querySelectorAll('#manual-abas button').length); for(let i=0;i<n;i++){ await p.evaluate(i=>document.querySelectorAll('#manual-abas button')[i].click(),i); await ver('manual '+cap+' aba '+i); }
      await ev(()=>{ __lcc.fecharManual(); const g=__game; g.startDay(g.proxDia); }); await ver('intro '+cap);
      await ev(()=>{ const g=__game; g.begin(); for(let i=0;i<900&&g.state==='playing';i++) g.update(0.05); g.pause(); }); await ver('pausa '+cap);
      await ev(()=>{ const g=__game; g.resume(); let i=0; while(g.state==='playing'&&i++<20000) g.update(0.05); }); await p.waitForTimeout(80); await ver('fim '+cap+' (1)');
      await ev(()=>{ let i=0; while(!document.getElementById('ov-end').classList.contains('show')&&i++<20){ if(__game.conversa) __game.conversa.pular(); else if(__lcc.aberturaAtual()) __lcc.aberturaAtual().pular(); else { const b=document.querySelector('#btn-continua'); if(document.getElementById('ov-continua').classList.contains('show')) b.click(); const u=document.getElementById('ov-guia'); if(u.classList.contains('show')) document.getElementById('btn-guia').click(); } } }); await p.waitForTimeout(2200); await ver('fim '+cap);
    }
    await ev(()=>{ __game.setState('desafios'); }); await ver('desafios'); await ev(()=>{ __game.setState('menu'); });
    for (const x of ['ov-ver','ov-app','ov-escolha','ov-treino','ov-continua','ov-guia','ov-atu']){ await p.evaluate(x=>{ document.querySelectorAll('.ov.show').forEach(e=>e.classList.remove('show')); document.getElementById(x).classList.add('show'); },x); await ver(x); }
    await ev(()=>{ __game.setDev(true); __game.setState('menu'); }); await ver('menu dev'); await ev(()=>{ document.getElementById('devbadge').click(); }); await ver('dev');
    for (let i=0;i<5;i++){ await p.evaluate(i=>document.querySelectorAll('#dev-abas button')[i].click(),i); await ver('dev '+i); } await ev(()=>{ document.getElementById('btn-dev-close').click(); document.getElementById('btn-rank').click(); }); await p.waitForTimeout(100); await ver('rank');
    await ev(()=>{ __game.setState('teste'); }); await ver('teste'); await ev(()=>{ __game.testeFase='avenida'; __game.setState('testefase'); }); await ver('testefase'); await ev(()=>{ __game.setState('menu'); __game.setDev(false); __game.setState('menu'); });
    await c.close();
  }
  console.log('SELETORES QUE NUNCA CASARAM:'); console.log([...sels].filter(s=>!casou.has(s)).join('\n'));
  fs.writeFileSync('peq.json',JSON.stringify(peq,null,1)); 
  await b.close(); process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
