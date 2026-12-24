const load=require('./harness.js'); 
{ const H=load({historia:true}); const {g,L,store}=H; g.mode='carreira';
g.save=L.normSave({histV:1,capV:6,v10:1,cap:6,dia:31,maxDay:31,pontoDia:30,bank:20000,estrelas:200,salao:{ponto:'avenida'},conversa:null,equipe:{tonhao:4,dani:3,joca:4,jocaTasks:['lixo','suco','pratos']},daniCursos:{confCaseira:1},libera:{confeitaria:2,joca:2}});
g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(31); console.log('maquina',!!g.up.maquina,'Joca guardada',JSON.stringify(g.save.equipe.jocaTasks),'faz',JSON.stringify(g.joca.tasks));
console.log('marca lavar:',g.toggleJocaTask('lavar'),JSON.stringify(g.save.equipe.jocaTasks),'faz',JSON.stringify(g.joca.tasks));
const s=L.normSave(JSON.parse(store.lcc2_save)); console.log('recarregado',JSON.stringify(s.equipe.jocaTasks)); }
