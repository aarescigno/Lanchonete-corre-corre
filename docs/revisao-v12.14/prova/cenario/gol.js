const load=require('./harness.js');
const H=load({imprevistos:true}); const {g,L}=H; console.log('versao',L.VERSAO);
g.save=L.normSave({cap:4,dia:9,maxDay:20,bank:500,salao:{ponto:'garagem'}}); g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.mode='carreira';
function dia(n){
  g.save.manut.sorteio={d:n,clima:'',ev:'jogo',quebra:[],fiscal:null};
  g.startDay(n); if(H.els['btn-start']) H.els['btn-start'].fire('click');
  const antes={golFeito:g.golFeito,golT:g.golT};
  const ini=g.gol; let gols=0, orig=g.golDoBrasil; g.golDoBrasil=function(){ gols++; return orig.call(this); };
  while(g.elapsed<ini+0.2 && g.state==='playing') { g.update(0.05); }
  delete g.golDoBrasil;
  console.log('dia',n,'evento',g.evento,'gol marcado para',ini.toFixed(1)+'s','| no começo do dia: golFeito',antes.golFeito,'golT',antes.golT,'| passou de',g.elapsed.toFixed(1)+'s | gols:',gols,'| letreiro golT',g.golT, '| stats.gol',g.stats.gol);
}
dia(9); dia(9); dia(16);
