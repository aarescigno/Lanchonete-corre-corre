// grupo escolhido com um toque e depois arrastado (ou sentado pela Cami gerente): a escolha não sai
const {jogo}=require('./base.js');
const cen=(rot,extra,fn)=>{ const {g,L}=jogo('terraco',extra); g.schedule=[]; g.startDay(g.shopNext); g.begin(); g.schedule=[]; g.nextIdx=0; g.dani.tasks=[]; 
  g.save.equipe.dani=0;
  g.spawn({type:'casal',color:1,vip:false}); const a=g.queue[0]; for(let i=0;i<60&&a.state==='queue'&&Math.hypot(a.x-(a.tx||a.x),0)>1;i++) g.update(0.05); for(let i=0;i<60;i++) g.update(0.05);
  const px=a.x+g.cam, py=a.y-20;
  g.onDown(px,py,14); g.onUp(px,py); console.log(rot,'| 1 toque: escolhido =',g.sel===a);
  fn(g,a);
  console.log('   grupo:',a.state,'| ainda escolhido =',g.sel===a);
  // a mesa dele chega a "quero pedir"
  for(let i=0;i<2000&&a.state!=='wantOrder';i++) g.update(0.05);
  const t=a.table; console.log('   mesa',t.id,'pede:',a.state,'fila da Bia antes',g.bia.acts.length);
  g.onDown(t.cx+g.cam,t.cy,14); g.onUp(t.cx+g.cam,t.cy); console.log('   1º toque na mesa: ações da Bia =',g.bia.acts.length);
  g.onDown(t.cx+g.cam,t.cy,14); g.onUp(t.cx+g.cam,t.cy); console.log('   2º toque na mesa: ações da Bia =',g.bia.acts.length);
};
const livre=(g,a)=>g.tables.find(t=>t.free&&t.seats>=a.size);
cen('arrasto',{},(g,a)=>{ const t=livre(g,a), px=a.x+g.cam, py=a.y-20; g.onDown(px,py,14); g.onMove(t.cx+g.cam,t.cy); g.onUp(t.cx+g.cam,t.cy); });
cen('Cami gerente',{ equipe:{tonhao:2,cami:5,camiFila:true}, camiCursos:{agil:1,mesa:1,salao:1,tudo:1,gerente:1} },(g,a)=>{ console.log('   gerente',g.gerenteOn); for(let i=0;i<400&&a.state==='queue';i++) g.update(0.05); });
