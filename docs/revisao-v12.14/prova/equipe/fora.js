const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const H=load({historia:true, store:{lcc2_save:JSON.stringify({cardV:1,histV:1,capV:6,cap:9,dia:40,maxDay:40,bank:180,v10:1,tonDeg:1,torneira:true,conversa:null,daniXp:1,equipe:{tonhao:0,dani:1,joca:2,cami:1,anselmo:2,daniTasks:['doce','pratos','lavar'],jocaTasks:['lixo','lavar'],camiTasks:['lixo','pratos','lavar']},daniCursos:{confCaseira:1},salao:{ponto:'avenida'},libera:{confeitaria:2,joca:2,cami:2,anselmo:2}})}});
const {g,L}=H; const cp=()=>({dani:g.save.daniCursos,joca:g.save.jocaCursos});
g.goShop(40); const cheia=g.payroll(); console.log('lojinha do dia 40: caixa',g.save.bank,'folha',cheia,'cortes avisados',g.cortesSe(0));
g.startDay(40); g.begin(); console.log('dia 40: não vieram:',g.unpaid,' folha do dia',g.paid);
g.money=2000; g.schedule=[]; g.nextIdx=0; g.groups=[]; for(let i=0;i<20000&&g.state==='playing';i++) g.update(0.05);
console.log('fim do dia, estado',g.state,'caixa',g.save.bank);
g.save.bank=500; g.goShop(g.proxDia);
const eq=g.save.equipe; console.log('\nlojinha do dia',g.shopNext,': caixa',g.save.bank,' marcas',{joca:eq.jocaFora,cami:eq.camiFora,anselmo:eq.anselmoFora});
console.log('folha mostrada',g.payroll(),' livre mostrado',g.livre,' (a folha de verdade é',cheia+', livre de verdade',500-cheia-(g.div?g.div.cost:0)+')');
console.log('aviso se gastar 100:',g.cortesSe(100),' básico na tela é de:',L.donoBasico(g),' tarefas da Dani na tela:',g.dani.tasks.join());
// gasta o que a tela diz que sobra
const gasta=g.livre; g.save.bank-=gasta; console.log('gastou o "livre"',gasta,'→ caixa',g.save.bank,' cortes avisados:',g.cortesSe(0));
g.startDay(g.shopNext); g.begin(); console.log('abriu o dia',g.day.n,': não vieram:',g.unpaid);
