// Terraço, molho da Rosa comprado, Cami no modo "Minhas mesas": o prato da casa do exigente da mesa dela
const {jogo,dia,roda}=require('./base.js');
const run=(rosa)=>{
const H=jogo('terraco',{dia:60,rosa,equipe:{tonhao:5,cami:3,camiModo:'mesas'},camiCursos:{agil:1,mesa:1}}); const {g,L}=H;
g.save.salao.mesas.forEach((m,i)=>{ if(i<2) m.cami=1; }); g.tablesKey=''; g.buildTables(); dia(H);
const t=g.tables.find(q=>q.cami&&q.seats>=2);
const grp=g.spawn({type:'casal',color:0,vip:true,exig:true,av:true}); 
console.log('rosa',rosa,'| modo mesas:',L.camiModoMesas?L.camiModoMesas(g.save):'?','mesa',t.id,'da Cami:',t.cami,'exigente:',grp.exigente);
g.seatGroup(grp,t);
let last=''; const hist=[];
for(let i=0;i<200/0.05;i++){
  g.update(0.05);
  grp.juiceWant=grp.juiceGot; grp.drinks=[]; // tira as bebidas do caminho
  const p=g.kitchen.plates.find(p=>p&&p.group===grp);
  const st=grp.state+' t'+grp.tempo+' cami='+grp.cami+' balcão='+(p?(p.casa?'PRATO DA CASA':'entrada'):'-')+' corações='+grp.hearts;
  if(st!==last){ last=st; hist.push((i*0.05).toFixed(1)+'s '+st); }
  if(p&&p.casa&&grp.state==='ordered'&&!g._tent){ g._tent=1; 
     console.log('   toque da Bia na janela de pratos aceito?', g.tapStation('plates'));
     g.bia.enqueue({type:'plate',pid:p.id}); }
  if(g.bia.hands.some(h=>h.kind==='dish'&&h.group===grp)&&!g.bia.acts.length) g.tapTable(t); if(grp.state==='leaving'||grp.done) break;
}
hist.slice(-9).forEach(x=>console.log('   ',x)); console.log('   saiu bravo:',grp.angry,'pagou:',grp.paid);
console.log('   textos:',g.fx.filter(f=>f.k==='text').map(f=>f.text).join(' / '));
};
run(1); run(0);
