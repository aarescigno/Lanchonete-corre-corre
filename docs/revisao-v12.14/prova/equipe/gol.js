const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const H=load({historia:false}); const {g,L}=H;
const dia=(n)=>{ g.mode='carreira'; g.save.manut.sorteio={d:n,clima:'',ev:'jogo',quebra:[]}; g.resetDay(n); g.setState('intro'); g.begin();
  let letreiro=0; for(let i=0;i<60*20*20 && g.state==='playing';i++){ g.update(0.05); if(g.golT>0) letreiro+=0.05; if(g.elapsed>g.gol+5) break; }
  console.log('dia',n,'evento',g.evento,'gol marcado para',g.gol.toFixed(1)+' s','elapsed',g.elapsed.toFixed(1),'stats.gol',g.stats.gol,'letreiro',letreiro.toFixed(1)+' s'); };
g.save.dia=12; dia(12); g.save.dia=19; dia(19); g.save.dia=26; dia(26);
