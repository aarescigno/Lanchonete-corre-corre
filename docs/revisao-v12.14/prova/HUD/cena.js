// dentro da pagina: monta a cena cheia. window.cena({ponto, clima, evento, noite, assento, bot, seg, fila})
window.process=window.process||{env:{}};
window.cena=function(o){
  try{
    document.querySelectorAll('.ov').forEach(e=>e.classList.remove('show'));
    const g=window.__game,L=window.__lcc;
    if(!g.__up0) g.__up0=g.update; g.update=g.__up0;
    let s0=o.sem||7; Math.random=function(){ s0=(s0*1103515245+12345)&0x7fffffff; return s0/0x7fffffff; };
    const cap={garagem:3,industrial:5,avenida:8,terraco:o.noite?14:15}[o.ponto];
    const sv=g.montaCap(cap,{maximo:!o.vazio,conversa:false,equipe:o.equipe||null});
    sv.vipVisto=1; sv.exigVisto=1; sv.efoodNota=1; sv.histV=1; sv.conversa=null;
    g.mode='carreira'; g.save=sv; g.up=sv.up; g.tablesKey='';
    L.DEV.on=true; g.devLuxoTudo(); L.DEV.on=false;
    if(o.semDecor) o.semDecor.forEach(i=>delete g.save.decor[i]);
    if(o.assento) g.up.assento=o.assento; else if(o.assento===null) delete g.up.assento;
    if(o.up) Object.assign(g.up,o.up);
    if(o.eq) Object.assign(g.save.equipe,o.eq);
    if(o.mesas) g.save.salao=L.normSalao({ponto:o.ponto,mesas:o.mesas,estoque:[]});
    g.tablesKey=''; g.buildTables();
    const n=g.save.dia; g.save.manut.sorteio={d:n,clima:o.clima||'',ev:o.evento||'',quebra:[]};
    if(o.noite&&g.save.guia){ g.save.guia.noite=n; }
    g.day=null; g.startDay(n); g.begin();
    if(o.noite) g.noite=true;
    if(o.bot){ window.run(o.bot,true); }
    // fila e retirada cheias
    const tipos={garagem:['estudante','familia','vovos','executiva'],industrial:['turma','estudante','motorista','familia','vovos'],avenida:['negocios','familia','estudante','vovos','executiva','familia'],terraco:['casal','negocios','executiva','casal','familia','vovos']}[o.ponto];
    const L2=window.__lcc;
    if(!o.semGente){
      g.tables.forEach((t,i)=>{ if(t.group||t.dirty) return; const tp=tipos[i%tipos.length]; const a=g.spawn({type:tp,color:i%4,vip:i===2}); g.queue.sort((x,y)=>x===a?-1:y===a?1:0);
        const ok=g.seatGroup(a,t); if(!ok){ const k=g.queue.indexOf(a); if(k>=0)g.queue.splice(k,1); g.groups.splice(g.groups.indexOf(a),1); const b=g.spawn({type:tipos.find(q=>['executiva','estudante','motorista','casal'].includes(q)),color:i%4}); g.queue.sort((x,y)=>x===b?-1:y===b?1:0); g.seatGroup(b,t);} });
      while(g.queue.length<g.ponto.espera){ const i=g.queue.length; g.spawn({type:tipos[(i+1)%tipos.length],color:i%4,vip:i===0||i===1}); }
      if(g.ponto.id!=='terraco') while(g.retirada.length<3) g.spawn({type:'entregador',color:0});
      g.schedule=g.schedule||[]; g.nextIdx=g.schedule.length;
      for(let k=0;k<(o.seg||8)*20;k++) g.__up0(0.05);
      while(g.queue.length<g.ponto.espera){ const i=g.queue.length; const q=g.spawn({type:tipos[(i+1)%tipos.length],color:i%4,vip:i===1}); }
      g.queue.forEach((q,i)=>{ q.x=q.path&&q.path.length?q.path[q.path.length-1].x:q.x; q.y=q.path&&q.path.length?q.path[q.path.length-1].y:q.y; q.path=[]; q.hearts=5; });
      for(let k=0;k<4;k++) g.__up0(0.05);
      g.retirada.forEach(r=>{r.hearts=5;});
    }
    if(o.js) (new Function('g','L',o.js))(g,L);
    if(!o.fx) g.fx=[];
    if(!o.vivo) g.update=function(dt){};
    return '';
  }catch(e){ return String(e.stack).slice(0,600); }
};
