// quanto tempo de serviço a pessoa com cafezinho + lavar/lixo perde com o café na mão e sem mesa para ele (Garagem, dia 20, bot comum)
const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
for(const imp of [false,true]){
  const H=load({historia:false,imprevistos:imp}); const {g,L}=H; const bot=require('/home/user/Lanchonete-corre-corre/tests/bot.js')(g,L,{});
  const N=60; let tot=0, dias=0, maior=0, dur=0, quebr=0, piorQ=0;
  for(let r=0;r<N;r++){
    g.mode='carreira'; g.save=L.normSave({histV:1,capV:6,cap:4,dia:20,bank:9000,v10:1,tonDeg:1,equipe:{tonhao:2,dani:4,daniTasks:['cafe','lavar','lixo']},salao:{ponto:'garagem'}}); g.up=g.save.up; g.tablesKey='';
    g.resetDay(20); g.setState('intro'); g.begin(); let s=0,i=0,q=false,sq=0;
    while(g.state==='playing'&&i++<40000){ bot(); g.update(0.05); const d=g.dani, c=d.hands.some(h=>h.kind==='coffee'); dur+=0.05;
      if(g.quebrado('cafeteira')) q=true;
      if(c&&d.phase==='idle'&&!d.plan&&(g.kitchen.sinkN>0||g.trash>=4)){ s+=0.05; if(g.quebrado('cafeteira')) sq+=0.05; } }
    tot+=s; if(s>5) dias++; maior=Math.max(maior,s); if(q) quebr++; piorQ=Math.max(piorQ,sq);
  }
  console.log('imprevistos',imp,'| dias',N,'| parada com café na mão e serviço esperando: média',(tot/N).toFixed(1)+' s por dia de',Math.round(dur/N)+' s','| dias com mais de 5 s',dias,'| pior dia',maior.toFixed(0)+' s','| dias em que a cafeteira quebrou',quebr,'pior com ela quebrada',piorQ.toFixed(0)+' s');
}
