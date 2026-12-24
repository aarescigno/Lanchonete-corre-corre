// "anota e entrega": tocar na mesa que pede e já na janela dos pedidos, na cabeça do Tonhão
const {jogo}=require('./base.js');
const casa=(rot,x,y)=>{ const H=jogo('garagem',{equipe:{dani:0,tonhao:0}}); const {g,L}=H;
  g.startDay(g.shopNext); g.begin(); g.schedule=[{t:9999,type:'estudante'}]; g.nextIdx=0;
  g.spawn({type:'estudante',color:1,vip:false}); for(let i=0;i<100;i++) g.update(0.05);
  const a=g.queue[0], t=g.tables.find(t=>t.free&&t.seats>=a.size); g.seatGroup(a,t); for(let i=0;i<4000&&a.state!=='wantOrder';i++) g.update(0.05);
  g.onDown(t.cx+g.cam,t.cy,14); g.onUp(t.cx+g.cam,t.cy); const n1=g.bia.acts.map(a=>a.type).join('+');
  g.onDown(x+g.cam,y,14); g.onUp(x+g.cam,y); const n2=g.bia.acts.map(a=>a.type).join('+');
  for(let i=0;i<400;i++) g.update(0.05);
  console.log(rot,[x,y],'| fila depois da mesa:',n1,'| depois da janela:',n2,'| 20 s depois: comandas na mão',g.bia.hands.filter(h=>h.kind==='ticket').length,'grupo',a.state,'eggs',JSON.stringify(g.eggs)); };
const {L}=jogo('garagem'); console.log('janela',JSON.stringify(L.STATIONS.order.rect));
casa('beira da janela',905,190); casa('cabeça do Tonhão ',930,150);
