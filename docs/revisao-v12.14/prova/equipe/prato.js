const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const H=load({historia:false}); const {g,L}=H;
g.save=L.normSave({histV:1,capV:6,cap:4,dia:10,bank:9000,tonDeg:1,equipe:{tonhao:0},salao:{ponto:'garagem'}}); g.up=g.save.up; g.tablesKey='';
g.resetDay(10); g.setState('intro'); g.begin(); g.schedule=[{t:99999,type:'estudante',color:0}]; g.nextIdx=0; g.day=Object.assign({},g.day,{time:4000}); g.clock=4000;
const passo=n=>{ for(let i=0;i<n;i++) g.update(0.05); };
const total=()=>g.kitchen.clean+g.kitchen.sinkN+g.kitchen.plates.filter(p=>p).length+g.bia.hands.filter(h=>h.kind==='dish'||h.kind==='dirty').length+g.tables.filter(t=>t.dirty).length+g.groups.filter(x=>x.state==='eating'||x.state==='wantBill').length;
console.log('pratos no começo:',g.kitchen.clean,'| total',total());
for(let v=1;v<=4;v++){
  const s=g.spawn({type:'estudante',color:0,vip:false}); s.juiceWant=0; const t=g.tables.find(t=>t.free&&t.seats>=s.size); g.seatGroup(s,t);
  let i=0; while(s.state!=='wantOrder'&&i++<2000) g.update(0.05); g.tapTable(t);
  while(s.state!=='ordered'&&i++<4000) g.update(0.05); g.tapStation('order');
  while(!g.kitchen.plates.some(p=>p)&&i++<8000){ s.hearts=5; g.update(0.05); } if(!g.kitchen.plates.some(p=>p)){ console.log('grupo',v,': a cozinha não consegue mais fazer prato (noPlate',g.kitchen.noPlate+')'); break; }
  g.tapStation('plates'); while(!g.bia.hands.some(h=>h.kind==='dish')&&i++<9000){ s.hearts=5; g.update(0.05); } g.tapTable(t);
  while(s.state!=='wantBill'&&i++<12000) g.update(0.05);
  s.hearts=1; s.patLeft=0.01; passo(5);   // ninguém cobra: zera os corações
  passo(200);
  console.log('grupo',v,'saiu bravo na hora da conta (perdidos',g.stats.lost+'): mesa suja?',t.dirty,'| limpos',g.kitchen.clean,'| na pia',g.kitchen.sinkN,'| total',total());
}
