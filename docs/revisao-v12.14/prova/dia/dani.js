const load=require('./harness.js'); const H=load({historia:true}); const {g,L,store}=H;
g.mode='carreira';
// save do fim da área industrial: a Dani com as tarefas padrão (Recolher e Lavar), o Joca já contratado e o curso de confeitaria feito
g.save=L.normSave({histV:1,capV:6,v10:1,cap:6,dia:30,maxDay:30,pontoDia:15,bank:20000,estrelas:200,salao:{ponto:'industrial'},conversa:null,equipe:{tonhao:4,dani:3,joca:2},daniCursos:{confCaseira:1},libera:{confeitaria:2,joca:2}});
g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(30);
const mostra=t=>console.log(t.padEnd(46),'| guardada',JSON.stringify(g.save.equipe.daniTasks),'| faz',JSON.stringify(g.dani.tasks));
mostra('início (padrão, com o Joca nas básicas)');
console.log('marca Cafezinho:',g.toggleDaniTask('cafe')); mostra('');
console.log('marca Doce:',g.toggleDaniTask('doce')); mostra('');
const copia=JSON.parse(JSON.stringify(store.lcc2_save));
console.log('mudancaVisivel',g.mudancaVisivel,'falta',JSON.stringify(g.mudancaFalta));
g.save.aval=Array(12).fill([5,5,5,5,5]); console.log('falta',JSON.stringify(g.mudancaFalta));
console.log('mudarPonto:',g.mudarPonto(),g.ponto.id); mostra('na chegada à Avenida');
const s2=L.normSave(JSON.parse(copia)); console.log('só recarregando a página (sem mudar):',JSON.stringify(s2.equipe.daniTasks));
