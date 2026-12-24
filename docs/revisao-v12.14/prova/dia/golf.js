const load=require('./harness.js');
const H=load({historia:true,imprevistos:true}); const {g,L}=H;
g.mode='carreira'; g.save=L.normSave({histV:1,cap:5,dia:20,maxDay:20,bank:5000,v10:1,capV:6,salao:{ponto:'industrial'},conversa:null,manut:{sorteio:{d:20,clima:'',ev:'jogo',quebra:[]}}}); g.up=g.save.up;
function dia(n){ g.save.dia=n; g.save.manut.sorteio={d:n,clima:'',ev:'jogo',quebra:[]}; g.save.evento={sem:Math.floor((n-8)/7),d:n,ev:'jogo'}; g.startDay(n); g.begin();
  const gol=g.gol; let k=0; while(g.state==='playing'&&k++<20000) g.update(0.05); console.log('dia',n,'evento',g.evento,'gol sorteado aos',gol.toFixed(1),'s; stats.gol =',g.stats.gol,'golFeito',g.golFeito); }
dia(20); dia(27); dia(34);
