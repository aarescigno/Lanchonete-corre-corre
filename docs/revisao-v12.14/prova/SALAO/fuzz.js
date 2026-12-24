// joga dias inteiros com o bot + toques aleatórios e confere invariantes
const {jogo}=require('./base.js'); const mkbot=require('./bot.js');
const cfgs={
 garagem:{dia:20,equipe:{tonhao:2,dani:2,daniTasks:['pratos','lavar']}},
 garagemS:{p:'garagem',dia:5,equipe:{tonhao:0}},
 industrial:{dia:35,equipe:{tonhao:4,dani:4,daniTasks:['cafe','doce','marmita'],joca:3,jocaTasks:['pratos','lavar'],tvs:1},daniCursos:{confCaseira:1},up:{tenis:true,bandeja:true,maquina:true,fogaoInd:true,tvs:true}},
 avenida:{dia:50,equipe:{tonhao:5,dani:4,daniTasks:['doce','marmita'],joca:4,jocaTasks:['pratos','lavar'],cami:3,camiModo:'mesas',anselmo:2,couvert:true,taxa:true},camiCursos:{agil:1,mesa:1},daniCursos:{confCaseira:1,confGourmet:1},jocaCursos:{espresso:1},up:{tenis:true,bandeja:true,maquina:true,fogaoInd:true}},
 terraco:{dia:65,rosa:1,equipe:{tonhao:7,dani:4,daniTasks:['doce'],joca:4,jocaTasks:['pratos','lavar'],cami:4,camiModo:'tudo',anselmo:3,lia:3,musica:1},camiCursos:{agil:1,mesa:1,salao:1},daniCursos:{confCaseira:1,confGourmet:1,confAlta:1},jocaCursos:{espresso:1,cafesEsp:1},anselmoCursos:{classica:1,autor:1},liaCursos:{praca:1,autor:1},up:{tenis:true,bandejaG:true,maquina:true,fogaoInd:true,pochete:true}},
 terracoM:{p:'terraco',dia:65,rosa:0,equipe:{tonhao:7,dani:4,daniTasks:['doce'],joca:4,jocaTasks:['pratos','lavar'],cami:3,camiModo:'mesas',anselmo:3,lia:1},camiCursos:{agil:1,mesa:1},daniCursos:{confCaseira:1},jocaCursos:{espresso:1},up:{tenis:true,bandeja:true}},
};
const N=+process.argv[2]||10, CAOS=+process.argv[3]||0, so=process.argv[4];
const prob={}; const nota=(k,ex)=>{ (prob[k]=prob[k]||{n:0,ex}).n++; };
for(const nome in cfgs){ if(so&&so!==nome) continue; const c=cfgs[nome]; let perd=0,tot=0,conta=0,perdeuPrato=0,sobrou=0,fim=0;
 for(let r=0;r<N;r++){
  const H=jogo(c.p||nome,Object.assign({},c),{imprevistos:true}); const {g,L}=H; const bot=mkbot(g,L,{afiado:r%2===0,conserto:'todos'});
  if((c.p||nome)!=='garagem') { g.save.salao.mesas.forEach((m,i)=>{ if(i<2&&c.equipe.camiModo==='mesas') m.cami=1; }); g.tablesKey=''; g.buildTables(); }
  g.startDay(g.save.dia); g.begin();
  const P0=g.kitchen.clean; let st=0; const jaOrf=new Set();
  const semPrato=x=>false;
  try{
  while(g.state==='playing'&&st<20000){
    if(!CAOS||st%(+process.env.LENTO||2)===0) bot();
    if(CAOS&&Math.random()<CAOS*0.05) { const x=Math.random()*1220,y=Math.random()*600; g.onDown(x,y,20); if(Math.random()<.5) g.onMove(x+Math.random()*400,y+Math.random()*200-100); g.onUp(x+Math.random()*400-200,y+Math.random()*200-100); if(g.state==='paused') g.resume(); }
    g.update(0.05); st++;
    // invariantes
    if(!isFinite(g.money)||!isFinite(g.custo)||!isFinite(g.pontos)) { nota('NaN dinheiro/pontos',nome); break; }
    g.groups.forEach(q=>{ if(!isFinite(q.patLeft)&&q.state!=='toTable'&&q.state!=='reading'&&q.state!=='leaving'&&!(q.state==='eating')) nota('patLeft inválido '+q.state,nome); if(!isFinite(q.x+q.y)) nota('posição NaN',nome); if(q.hearts<0||q.hearts>5) nota('corações fora',nome);
      if(q.table&&q.table.group!==q) nota('mesa e grupo divergem',nome);
      if(q.state==='queue'&&g.queue.indexOf(q)<0) nota('na fila fora da queue',nome);
      if(q.state==='ordered'&&!jaOrf.has(q)){ const k=g.kitchen, tem=[].concat(k.queue,k.cooking,k.plates.filter(Boolean)).some(t=>t.group===q)||[g.bia].concat(g.ajud).some(w=>w.hands.some(h=>(h.kind==='ticket'||h.kind==='dish')&&h.group===q)); if(!tem){ jaOrf.add(q); nota('grupo ordered sem pedido em lugar nenhum',nome+' tempo '+q.tempo+' cami '+q.cami); } }
      if(q.drinksFalta>0&&q.seated&&!q._o){ const n=g.drinkQ.filter(o=>o.grp===q).length+(g.drinkJob&&g.drinkJob.grp===q?1:0)+g.drinkPronto.filter(o=>o.grp===q).length+[g.bia].concat(g.ajud).reduce((a,w)=>a+w.hands.filter(h=>h.kind==='drink'&&h.group===q).length,0); if(n<q.drinksFalta){ q._o=1; nota('drink pedido que não existe mais',nome); } }
      if(q.state==='retirada'&&!q._m){ const n=g.marmitas().filter(o=>o.m.dono===q).length; if(n<(q.lote?q.lote-q.entregues:1)){ q._m=1; nota('entregador sem marmita em lugar nenhum',nome+(q.lote?' lote':'')); } }
    });
    const k=g.kitchen; k.queue.concat(k.cooking).forEach(t=>{ if(t.group&&(t.group.state==='leaving')) nota('pedido de quem já foi',nome); });
    k.plates.forEach((p,i)=>{ if(p&&p.group&&p.group.state==='leaving') nota('prato no balcão de quem já foi',nome); });
    if(isFinite(P0)&&g.state==='playing'&&!g.ending){ const t=k.clean+k.sinkN+g.tables.filter(t=>t.dirty).length+[g.bia].concat(g.ajud).reduce((a,w)=>a+w.hands.filter(h=>h.kind==='dirty'||(h.kind==='dish'&&h.tempo!==0)).length,0)+k.plates.filter(p=>p&&p.tempo!==0).length+g.tables.filter(t=>t.group&&(t.group.state==='wantBill'||(t.group.state==='eating'&&!(t.group.tempos&&t.group.tempo===0)))).length; g._t=t; if(t<P0-(g._l||0)){ g._l=P0-t; } if(t>P0+(g._s||0)) g._s=t-P0; if(k.clean<=0&&k.sinkN<=0&&t<=0) g._zero=1; }
    try{ if(st%40===0) L.render?L.render(g,H.ctx):0; }catch(e){ nota('render: '+e.message,nome); }
  }}catch(e){ nota('exceção: '+String(e.stack).split('\n').slice(0,3).join('|'),nome); }
  if(g.state==='playing'||g.state==='paused') nota('dia não acabou',nome+' '+g.state); else fim++;
  tot+=g.stats.spawned; perd+=g.stats.lost; conta+=g.stats.lostBy.conta; if(g._l) perdeuPrato++; if(g._s) sobrou++; if(g._zero) nota('sem NENHUM prato no jogo',nome);
  if(g.fiscal) { nota('fiscal '+g.fiscal.st+' '+(g.fiscal.res||'sem resultado'),nome); }
 }
 console.log(nome.padEnd(11),'dias',N,'acabaram',fim,'| grupos/dia',(tot/N).toFixed(1),'bravos/dia',(perd/N).toFixed(1),'na conta',(conta/N).toFixed(2),'| dias em que faltou prato',perdeuPrato,'sobrou',sobrou);
}
Object.keys(prob).forEach(k=>console.log('  ',prob[k].n,'x',k,'| ex.:',prob[k].ex));
