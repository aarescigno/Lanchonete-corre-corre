const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const H=load({historia:true, store:{lcc2_save:JSON.stringify({cardV:1,histV:1,capV:6,cap:9,dia:40,maxDay:40,bank:100,v10:1,tonDeg:1,torneira:true,conversa:null,daniXp:1,corta:true,divulga:'redes',equipe:{tonhao:4,dani:4,joca:4,cami:1},daniCursos:{confCaseira:1},salao:{ponto:'avenida'},libera:{confeitaria:2,joca:2,cami:2,anselmo:2}})}});
const {g,L,store}=H; const limpa=s=>{ const o=JSON.parse(s); delete o.treino; return JSON.stringify(o); };
g.setState('menu'); const m0=JSON.stringify(g.save), d0=store.lcc2_save;
g.startTreino(); if(g.state==='intro') g.begin(); for(let i=0;i<1200&&g.state==='playing';i++){ if(g.treino&&g.treino.para) g.treino.seguir(); g.update(0.05); }
console.log('estado',g.state,'modo',g.mode,'cortes',g.unpaid); g.pularTreino&&g.pularTreino(); g.setState('menu');
console.log('Missão zero no meio da carreira: save igual?',JSON.stringify(g.save)===m0,'disco igual?',store.lcc2_save===d0,'modo',g.mode,'dia',g.day.n);
const a=JSON.parse(m0),b=JSON.parse(JSON.stringify(g.save)); console.log(Object.keys(Object.assign({},a,b)).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])));
