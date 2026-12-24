const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const H=load({historia:true, store:{lcc2_save:JSON.stringify({cardV:1,histV:1,capV:6,cap:9,dia:40,maxDay:40,bank:5000,v10:1,tonDeg:1,torneira:true,conversa:null,daniXp:1,equipe:{tonhao:4,dani:2,joca:2,cami:1,daniTasks:['doce','pratos']},daniCursos:{confCaseira:1},salao:{ponto:'avenida'},libera:{confeitaria:2,joca:2,cami:2,anselmo:2}})}});
const {g,L,store}=H; const bot=require('/home/user/Lanchonete-corre-corre/tests/bot.js')(g,L,{});
g.setState('menu'); const limpa=o=>JSON.stringify(o,(k,v)=>v===undefined?undefined:v);
const foto=()=>({mem:limpa(g.save),disco:store.lcc2_save,mode:g.mode,pt:g.ponto.id,mesas:g.tables.length,up:limpa(g.up),dia:g.day.n});
const dif=(a,b)=>Object.keys(a).filter(k=>a[k]!==b[k]);
const difJ=(a,b)=>{ const x=JSON.parse(a),y=JSON.parse(b); return Object.keys(Object.assign({},x,y)).filter(k=>JSON.stringify(x[k])!==JSON.stringify(y[k])); };
const todos=L.DESAFIOS.map(d=>['desafio',d.id]).concat(L.TESTES.map(t=>['teste',t.id]));
for(const [tipo,id] of todos) for(const corte of ['inteiro','sai no meio']){
  g.setState('menu'); const a=foto();
  tipo==='desafio'?g.startDesafio(id):g.startTeste(id); g.begin(); const cortes=(g.unpaid||[]).slice();
  let i=0; while(g.state==='playing'&&i++<(corte==='inteiro'?40000:1500)){ bot(); g.update(0.05); }
  const est=g.state; if(est==='playing'){ g.pause(); g.encerrar(); g.encerrado=null; }
  g.setState(tipo==='desafio'?'desafios':'teste'); g.setState('menu'); const b=foto(); const d=dif(a,b);
  console.log((tipo+' '+id).padEnd(20),corte.padEnd(12),'fim',est.padEnd(10),'cortes de folha',JSON.stringify(cortes),'| vazou:',d.length?d.map(k=>k==='mem'||k==='disco'?k+':'+difJ(a[k],b[k]):k+' '+a[k]+'→'+b[k]).join(' '):'nada','| DEV.forca',JSON.stringify(L.DEV&&L.DEV.forca),'vel',L.DEV&&L.DEV.vel);
}
