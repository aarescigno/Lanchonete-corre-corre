const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
function cena(quando, comJoca){
  const H=load({historia:false}); const {g,L}=H;
  g.save=L.normSave({histV:1,capV:6,cap:4,dia:20,bank:9000,tonDeg:1,equipe:{tonhao:0,dani:4,daniTasks:['cafe','lavar','lixo'],joca:0},salao:{ponto:'garagem'}}); g.up=g.save.up; g.tablesKey='';
  g.resetDay(20); g.setState('intro'); g.begin(); g.schedule=[{t:99999,type:'estudante',color:0}]; g.nextIdx=0; g.day=Object.assign({},g.day,{time:400}); g.clock=400;
  // um grupo sentado com 4 corações, sem café
  const s=g.spawn({type:'estudante',color:0,vip:false}); g.seatGroup(s,g.tables.find(t=>t.seats>=s.size)); s.hearts=4; s.juiceWant=0;
  const passo=(n)=>{ for(let i=0;i<n;i++) g.update(0.05); };
  let i=0; while(!(g.dani.plan&&g.dani.plan.type==='coffee') && i++<400) { s.hearts=Math.min(s.hearts,4); g.update(0.05); }
  if(quando==='na mão') while(!g.dani.hands.some(h=>h.kind==='coffee') && i++<800) g.update(0.05);
  // a cafeteira quebra agora
  g.quebras.push({id:'cafeteira',t:0,on:true,fixed:false});
  s.setState('wantBill'); g.collectBill(s,s.table); // e o grupo do café paga e vai embora
  g.tables.forEach(t=>{ t.dirty=false; }); g.kitchen.sinkN=4; g.trash=6;
  const pega=()=>g.dani.hands.map(h=>h.kind).join()||'vazia', t0=g.elapsed;
  passo(20*120);
  console.log(quando.padEnd(9),'| depois de',Math.round(g.elapsed-t0),'s: mão da Dani:',pega(),'| pilhas na pia',g.kitchen.sinkN,'| lixo',g.trash,'de',L.trashCap?L.trashCap(g.up):6,'| tarefas feitas',g.dani.feitas,'| fase',g.dani.phase,'plano',g.dani.plan&&g.dani.plan.type);
}
cena('a caminho'); cena('na mão');
// controle: mesma cena sem café na mão
(function(){ const H=load({historia:false}); const {g,L}=H; g.save=L.normSave({histV:1,capV:6,cap:4,dia:20,bank:9000,tonDeg:1,equipe:{tonhao:0,dani:4,daniTasks:['cafe','lavar','lixo']},salao:{ponto:'garagem'}}); g.up=g.save.up; g.tablesKey=''; g.resetDay(20); g.setState('intro'); g.begin(); g.schedule=[{t:99999,type:'estudante',color:0}]; g.day=Object.assign({},g.day,{time:400}); g.clock=400; g.kitchen.sinkN=4; g.trash=6; for(let i=0;i<2400;i++) g.update(0.05); console.log('controle  | sem café na mão: pilhas na pia',g.kitchen.sinkN,'| lixo',g.trash,'| tarefas feitas',g.dani.feitas); })();
