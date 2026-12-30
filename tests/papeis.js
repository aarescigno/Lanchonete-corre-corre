// Quem faz o quê no salão: quantas vezes por dia a Bia e a Cami fazem cada serviço, o tempo ocupado de cada uma e o resultado do dia (etapa 26, docs/spec-v12.15.md).
//   node papeis.js [N]          joga N vezes (padrão 40) a fase do Teste de habilidade com a equipe padrão
//   PONTO=avenida|terraco       a fase (padrão terraco)
//   HUM=1.5                     o bot só decide um toque a cada HUM segundos, perto do ritmo de gente (0: o bot de sempre; 2: quem joga devagar)
//   CAMI=n                      põe a Cami no nível n (padrão: o da fase); PORTA=1: o jogador não senta ninguém (deixa a porta com a Cami)
//   MODO=tarefas|mesas|tudo     o modo da Cami, só até a v12.14.x (na v12.15 os modos saem e isto não faz nada)
const {g,L}=require('./harness.js')(), bot=require('./bot.js')(g,L,{});
const N=+process.argv[2]||40, PONTO=process.env.PONTO||'terraco', HUM=process.env.HUM!=null?+process.env.HUM:1.5, NV=+process.env.CAMI||0, PORTA=process.env.PORTA==='1', MODO=process.env.MODO;
const T=L.TESTES.find(x=>x.id===PONTO); if(!T) throw new Error('PONTO='+L.TESTES.map(x=>x.id).join('|'));
const eq=L.testeEqPadrao(T); if(MODO&&eq.cami) eq.cami.modo=MODO;
const B={},C={}, soma=(o,k)=>{ o[k]=(o[k]||0)+1; };
const DELA={ anota:'pedido', pedidos:'janela', entrega:'prato', servedrink:'drink', conta:'conta', clear:'louça' }, DA_BIA={ take:'pedido', deliver:'prato', bill:'conta', clear:'louça' };
let passos=0, ocB=0, ocC=0, pct=0, est=0, perd=0;
for(let r=0;r<N;r++){
  g.startTeste(PONTO,eq); if(NV) g.save.equipe.cami=NV; g.begin();
  const b=g.bia, c=g.cami, doTable=b.doTable, serveDrink=b.serveDrink, janela=b.submitTickets, perform=c.perform, seat=g.seatGroup;
  b.doTable=function(t){ const v=DA_BIA[this.verbFor(t)]; if(v) soma(B,v); return doTable.call(this,t); };
  b.serveDrink=function(t){ const n=serveDrink.call(this,t); if(n) soma(B,'drink'); return n; };
  b.submitTickets=function(){ const n=janela.call(this); if(n) soma(B,'janela'); return n; };
  c.perform=function(p){ if(DELA[p.type]) soma(C,DELA[p.type]); return perform.call(this,p); };
  g.seatGroup=function(q,t,cami){ const ok=seat.apply(this,arguments); if(ok) soma(cami===true?C:B,'porta'); return ok; };
  let s=0, prox=0;
  while(g.state==='playing'&&s<30000){
    if(s*0.05>=prox){ prox=s*0.05+HUM; const q=g.queue; if(PORTA) g.queue=[]; bot(); if(PORTA) g.queue=q; }
    g.update(0.05); s++; passos++; if(b.doing||b.acts.length) ocB++; if(c.plan) ocC++;
  }
  if(g.state!=='testefim') throw new Error('o dia não acabou em '+s+' passos');
  delete b.doTable; delete b.serveDrink; delete b.submitTickets; delete c.perform; delete g.seatGroup;
  const l=Math.round(g.lucro); pct+=100*l/g.day.meta; est+=g.estrelasDe(l); perd+=g.stats.lost; g.sairDesafio();
}
const m=(o,k)=>((o[k]||0)/N).toFixed(1);
console.log('PAPEIS',PONTO,'| Cami nível',NV||'da fase',MODO?'('+MODO+')':'','| HUM',HUM,PORTA?'| porta só da Cami':'','| dias',N);
console.log('PAPEIS',PONTO,'| por dia, Bia/Cami:',['porta','pedido','janela','prato','drink','conta','louça'].map(k=>k+' '+m(B,k)+'/'+m(C,k)).join(' · '));
console.log('PAPEIS',PONTO,'| ocupada: Bia',Math.round(100*ocB/passos)+'%, Cami',Math.round(100*ocC/passos)+'%','| % da meta',Math.round(pct/N),'| estrelas',(est/N).toFixed(1),'| perdidos',(perd/N).toFixed(1));
