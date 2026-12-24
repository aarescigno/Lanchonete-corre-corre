const {jogo}=require('./base.js'); const mkbot=require('./bot.js');
let achou=0;
for(let r=0;r<60&&achou<3;r++){
 const H=jogo('terraco',{dia:65,rosa:0,equipe:{tonhao:7,dani:4,daniTasks:['doce'],joca:4,jocaTasks:['pratos','lavar'],cami:3,camiModo:'mesas',anselmo:3,lia:1},camiCursos:{agil:1,mesa:1},daniCursos:{confCaseira:1},jocaCursos:{espresso:1},up:{tenis:true,bandeja:true}},{imprevistos:true}); const {g,L}=H; const bot=mkbot(g,L,{afiado:r%2===0,conserto:'todos'});
 g.save.salao.mesas.forEach((m,i)=>{ if(i<2) m.cami=1; }); g.tablesKey=''; g.buildTables(); g.startDay(65); g.begin();
 const log=[]; const op=g.bia.perform.bind(g.bia); g.bia.perform=a=>{ const antes=g.bia.hands.map(h=>h.kind+(h.group?h.group.id:'')).join(); op(a); log.push(g.elapsed.toFixed(1)+' '+a.type+(a.id||'')+' ['+antes+'] → ['+g.bia.hands.map(h=>h.kind+(h.group?h.group.id:'')).join()+']'); };
 let st=0;
 while(g.state==='playing'&&st<20000){ bot(); g.update(0.05); st++;
  const q=g.groups.find(q=>{ if(!(q.drinksFalta>0&&q.seated)) return false; const n=g.drinkQ.filter(o=>o.grp===q).length+(g.drinkJob&&g.drinkJob.grp===q?1:0)+g.drinkPronto.filter(o=>o.grp===q).length+[g.bia].concat(g.ajud).reduce((a,w)=>a+w.hands.filter(h=>h.kind==='drink'&&h.group===q).length,0); return n<q.drinksFalta; });
  if(q){ achou++; console.log('rodada',r,'bot',r%2===0?'afiado':'comum','grupo',q.id,'falta',q.drinksFalta,'pedidos',q.drinks.length,'dados',q.drinksDados,'\n   '+log.slice(-6).join('\n   ')); break; }
 }
}
console.log('achou',achou);
