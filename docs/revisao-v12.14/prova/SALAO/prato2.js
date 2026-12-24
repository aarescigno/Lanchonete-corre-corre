const {jogo,dia,roda}=require('./base.js');
const H=jogo('terraco',{dia:60,equipe:{tonhao:5}}); const {g,L}=H; dia(H);
const tot=()=>g.kitchen.clean+g.kitchen.sinkN;
console.log('Terraço, limpos',g.kitchen.clean);
for(let k=1;k<=3;k++){
  let grp; do { grp=g.spawn({type:'casal',color:0,vip:false}); if(!grp.extras.some(Boolean)) g.timeUpLeave(grp); } while(!grp.extras.some(Boolean));
  const t=g.tables.find(q=>q.free&&q.seats>=grp.size); g.seatGroup(grp,t); grp.path=[]; roda(g,0.1); grp.setState('ordered'); g.kitchen.submit({group:grp,table:t.id});
  roda(g,40,()=>{grp.patLeft=9; return g.kitchen.plates.some(p=>p&&p.group===grp);});
  const p=g.kitchen.plates.find(p=>p&&p.group===grp);
  grp.hearts=1; grp.patLeft=0.01; roda(g,0.1);
  console.log('grupo',k,'entrada pronta (tempo',p.tempo+'), saiu bravo',grp.angry,'| limpos+pia =',tot());
}
