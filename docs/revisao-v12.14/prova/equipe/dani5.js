const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js'); const {g,L}=load({historia:true}); const av=L.PONTOS.find(p=>p.id==='avenida');
for(const lista of [['cafe','doce'],['pratos','lavar','cafe','doce']]) for(const dn of [2,4]) for(const passo of ['cafeteira','contratar a Cami']){
 g.mode='carreira'; g.save=L.normSave({histV:1,capV:6,cap:9,dia:40,maxDay:40,bank:90000,v10:1,tonDeg:1,conversa:null,camiXp:999,equipe:{tonhao:4,dani:dn,joca:2},salao:{ponto:'avenida'},daniCursos:{confCaseira:1},libera:{confeitaria:2,joca:2,cami:2,anselmo:2}}); g.save.equipe.daniTasks=lista.slice(); g.up=g.save.up; g.up.confCaseira=true; g.tablesKey=''; g.buildTables(); g.goShop(40);
 const a=g.dani.tasks.join(); const r=passo==='cafeteira'?g.buy('cafeteira'):g.setStaff('cami',1);
 console.log('Dani',dn,'|',passo,'| retorno',r,'| cafeteira',!!g.up.cafeteira,'cami',g.save.equipe.cami,'|',a,'→',g.dani.tasks.join(),'| guardadas',g.save.equipe.daniTasks.join()); }
