// gol do Brasil: 2º dia de jogo na mesma sessão
const load=require('./harness.js');
const H=load({imprevistos:true}); const {g,L}=H; L.DEV; 
g.save=L.normSave({histV:1,capV:6,cap:4,dia:12,bank:50000,up:{},equipe:{tonhao:1},salao:{ponto:'garagem'},conversa:null}); g.up=g.save.up; g.tablesKey=''; g.buildTables();
for(const n of [12,13,14]){
  g.save.manut.sorteio={d:n,clima:'',ev:'jogo',quebra:[]}; g.startDay(n); g.begin();
  let t=0; while(g.state==='playing'&&t<20000){ g.update(0.05); t++; }
  console.log('dia',n,'evento',g.evento,'gol marcado para',Math.round(g.gol),'s; gol saiu:',g.stats.gol,' estado',g.state);
}
