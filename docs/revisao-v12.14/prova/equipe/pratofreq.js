const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js'); const {g,L}=load({historia:false}); const bot=require('/home/user/Lanchonete-corre-corre/tests/bot.js')(g,L,{});
for(const [nome,passo] of [['bot a cada 0,05 s',1],['bot lento (uma decisão a cada 1,5 s)',30],['bot bem lento (3 s)',60]]) for(const dia of [5,8]){
  let some=0,dias=0,zero=0; const N=40;
  for(let r=0;r<N;r++){ g.mode='carreira'; g.save=L.normSave({histV:1,capV:6,cap:4,dia,bank:9000,v10:1,tonDeg:1,equipe:{tonhao:1},salao:{ponto:'garagem'}}); g.up=g.save.up; g.tablesKey=''; g.resetDay(dia); g.setState('intro'); g.begin(); const ini=g.kitchen.clean; let n=0,i=0; const o=g.angryLeave; g.angryLeave=function(x){ if(x.table&&(x.state==='eating'||x.state==='wantBill')&&!this.ending) n++; return o.call(this,x); };
    while(g.state==='playing'&&i++<40000){ if(i%passo===0) bot(); g.update(0.05); } delete g.angryLeave; some+=n; if(n) dias++; if(n>=ini-1) zero++; }
  console.log(nome,'| dia',dia,'| pratos que sumiram por dia',(some/N).toFixed(2),'| dias com pelo menos 1',dias+'/'+N,'| dias que sobrou 1 prato ou nenhum',zero+'/'+N);
}
