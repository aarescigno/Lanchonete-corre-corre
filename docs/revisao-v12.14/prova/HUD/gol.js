// o gol do jogo do Brasil no 2o dia de jogo da mesma sessao (16-jogo.js:136)
const T='/home/user/Lanchonete-corre-corre/tests/'; const h=require(T+'harness.js');
const {g,L}=h({imprevistos:true});
function dia(n){ g.save=L.normSave({dia:n,maxDay:40,bank:9999,up:{},cap:12,v10:1,pontoDia:8}); g.up=g.save.up; g.startDay(n); g.save.manut.sorteio={d:n,clima:'',ev:'jogo',quebra:[]}; g.resetDay(n); g.setState('intro'); g.begin();
  let gols=0,t=0; const o=g.golDoBrasil.bind(g); g.golDoBrasil=function(){gols++;return o();};
  while(g.state==='playing'&&t<400){ g.update(0.05); t+=0.05; } g.golDoBrasil=o;
  console.log('dia',n,'evento',g.evento,'gol marcado para',g.gol.toFixed(1),'s; gols:',gols,'golFeito no fim:',g.golFeito); }
dia(15); dia(22);
