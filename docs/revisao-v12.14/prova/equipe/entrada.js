const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const H=load({historia:false}); const {g,L}=H;
g.mode='carreira'; g.save=L.normSave({histV:1,capV:6,cap:14,dia:50,bank:90000,v10:1,tonDeg:1,equipe:{tonhao:6},salao:{ponto:'terraco'},libera:{confeitaria:2}}); g.up=g.save.up; g.tablesKey='';
g.resetDay(50); g.setState('intro'); g.begin(); g.schedule=[{t:99999,type:'casal',color:0}]; g.nextIdx=0; g.day=Object.assign({},g.day,{time:4000}); g.clock=4000;
const tot=()=>g.kitchen.clean+g.kitchen.sinkN;
console.log('pratos (limpos + pia) no começo:',tot());
for(let v=1;v<=3;v++){ const s=g.spawn({type:'casal',color:0,vip:false}); const t=g.tables.find(t=>t.free&&t.seats>=s.size); g.seatGroup(s,t); let i=0;
  while(s.state!=='wantOrder'&&i++<3000){ s.hearts=5; g.update(0.05);} g.tapTable(t); while(s.state!=='ordered'&&i++<5000){ s.hearts=5; g.update(0.05);} g.tapStation('order');
  while(!g.kitchen.plates.some(p=>p)&&i++<9000){ s.hearts=5; g.update(0.05);} const p=g.kitchen.plates.find(p=>p); if(!p) { console.log('sem prato'); break; }
  s.hearts=1; s.patLeft=0.01; g.bia.acts=[]; for(let k=0;k<20;k++) g.update(0.05);
  console.log('grupo',v,'desistiu com a entrada pronta no balcão (tempo',p.tempo+'): limpos',g.kitchen.clean,'pia',g.kitchen.sinkN,'total',tot()); }
