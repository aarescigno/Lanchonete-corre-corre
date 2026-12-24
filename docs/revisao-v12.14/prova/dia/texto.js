const load=require('./harness.js'); const H=load({historia:true}); const {g,L}=H; g.mode='carreira';
g.save=L.normSave({histV:1,capV:6,v10:1,cap:8,dia:50,maxDay:50,pontoDia:35,bank:20000,estrelas:200,salao:{ponto:'avenida'},conversa:null,equipe:{tonhao:6,dani:4,joca:4}}); g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.startDay(50); g.begin();
const c={}; for(let i=0;i<600;i++){ const grp=new L.Group(g,'executiva',1,0,true,{exig:true,av:true}); grp.avalia=true; grp.perdMesa=4; grp.perdFila=4; grp.pratoQ=1; grp.state='leaving'; g.avaliar(grp,0,0); const a=g.avals.pop(); if(i===0) console.log('ponto',g.ponto.id,'exigente',grp.exigente,'nota',JSON.stringify(a.r)); c[a.txt]=(c[a.txt]||0)+1; }
console.log(Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,6));
