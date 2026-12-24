const load=require('./harness.js'); const H=load({historia:true}); const {g,L}=H; g.mode='carreira';
const av=L.PONTOS[2], ms=L.salaoAuto([2,2,2,2,4,2,2,2,2].map((s,i)=>({x:100+i,y:200,seats:s,c:i%4,t:1})),av); console.log('na Avenida:',ms.map(m=>m.seats).join(''),'problema:',L.salaoProblema(ms,av));
g.save=L.normSave({histV:1,capV:6,v10:1,cap:9,dia:55,maxDay:55,pontoDia:35,bank:20000,estrelas:200,salao:{ponto:'avenida',mesas:ms},conversa:null,equipe:{tonhao:6,dani:4,joca:4},aval:Array(12).fill([5,5,5,5,5])});
g.save.aval=Array(12).fill([5,5,5,5,5]); g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(55);
console.log('antes: mesas',g.save.salao.mesas.map(m=>m.seats).join(''),'lugares',L.salaoLugares(g.save.salao.mesas),'caixa',g.save.bank);
console.log('muda para o Terraço',g.mudarPonto(),'falta',JSON.stringify(g.mudancaFalta));
console.log('depois: mesas',g.save.salao.mesas.map(m=>m.seats).join(''),'lugares',L.salaoLugares(g.save.salao.mesas),'estoque',JSON.stringify(g.save.salao.estoque),'caixa',g.save.bank,'toalhas',g.save.salao.mesas.filter(m=>m.t).length);
