const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
function novo(store){ return load({historia:true, store}); }
// caminho natural pela interface do jogo: Dani aprendiz com pratos e lavar (padrão), curso de confeitaria, contrata o Joca, marca cafezinho e doce, recarrega; e muda para a Avenida
const base={cardV:1,histV:1,capV:6,cap:6,dia:30,maxDay:30,bank:90000,v10:1,tonDeg:1,torneira:true,conversa:null,daniXp:1,daniTar:9999,equipe:{tonhao:4,dani:3},salao:{ponto:'industrial'},libera:{confeitaria:2,joca:2,cami:2,anselmo:2}};
const {g,L,store}=novo({lcc2_save:JSON.stringify(Object.assign({},base,{equipe:{tonhao:4,dani:3,daniTasks:['pratos','lavar']}}))});
g.goShop(30);
const st=t=>console.log(t.padEnd(48),'guardadas',JSON.stringify(g.save.equipe.daniTasks),' faz',JSON.stringify(g.dani.tasks));
st('início (Dani nível 2, padrão)');
console.log('curso confCaseira', g.buyDaniCurso('confCaseira')); console.log('contrata o Joca', g.setStaff('joca',2)); st('com o Joca');
console.log('marca cafe', g.toggleDaniTask('cafe'),'marca doce', g.toggleDaniTask('doce')); st('marcou cafezinho e doce');
const raw=store.lcc2_save;
// A) recarregar a página
const B=novo({lcc2_save:raw}); console.log('A) recarregou a página:'.padEnd(48),'guardadas',JSON.stringify(B.g.save.equipe.daniTasks),' faz',JSON.stringify(B.g.dani.tasks));
// B) mudar de ponto sem recarregar
g.save.aval=L.normAval?L.normAval(Array.from({length:200},()=>[4.4,4.4,4.4,4.4,4.4])):g.save.aval;
console.log('falta para mudar',g.mudancaFalta,'visível',g.mudancaVisivel);
console.log('mudarPonto', g.mudarPonto(), g.save.salao.ponto); st('B) mudou para a Avenida');
