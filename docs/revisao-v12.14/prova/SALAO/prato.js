// prato limpo some quando o grupo sai bravo depois de comer; e sobra quando sai com a entrada pronta
const {jogo,dia,roda}=require('./base.js');
const H=jogo('garagem',{dia:20}); const {g,L}=H; dia(H);
console.log('dia 20 na Garagem, pratos limpos no começo:',g.kitchen.clean,'pia:',g.kitchen.sinkN);
const total=()=>g.kitchen.clean+g.kitchen.sinkN+g.tables.filter(t=>t.dirty).length+g.bia.hands.filter(h=>h.kind==='dirty'||h.kind==='dish').length+g.kitchen.plates.filter(Boolean).length+g.groups.filter(q=>q.table&&(q.state==='eating'||q.state==='wantBill')).length;
for (let k=1;k<=5;k++){
  const grp=g.spawn({type:'vovos',color:0,vip:false}); const t=g.tables.find(q=>q.free&&q.seats>=grp.size);
  if(!t){console.log('sem mesa');break;}
  g.seatGroup(grp,t); grp.path=[]; roda(g,0.1);
  grp.setState('ordered'); g.kitchen.submit({group:grp,table:t.id});
  const s=roda(g,60,()=>g.kitchen.plates.some(p=>p&&p.group===grp)||grp.state==='leaving');
  const p=g.kitchen.plates.find(p=>p&&p.group===grp);
  if(!p){ console.log('grupo',k,': o prato NUNCA saiu. noPlate=',g.kitchen.noPlate,'limpos',g.kitchen.clean,'pia',g.kitchen.sinkN,'grupo',grp.state,'corações',grp.hearts); break; }
  g.kitchen.plates[p.slot]=null; g.entregaPrato(grp,p,t); grp.juiceWant=0; grp.timer=0; grp.extras=[];
  roda(g,0.2); // vai a wantBill
  const st=grp.state; grp.hearts=1; grp.patLeft=0.01; roda(g,0.1);
  console.log('grupo',k,'comeu, estava em',st,'e saiu bravo:',grp.angry,'| mesa suja:',t.dirty,'| limpos',g.kitchen.clean,'pia',g.kitchen.sinkN,'| pratos no jogo:',total());
}
