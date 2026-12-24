const H=require('/home/user/Lanchonete-corre-corre/tests/harness.js')({historia:true}); const {g,L}=H;
const D=L.DESAFIOS.find(d=>d.mod.evento==='jogo'); console.log(D.id,D.nome);
for(let k=1;k<=3;k++){ g.startDesafio(D.id); g.begin(); let n=0; while(g.state==='playing'&&n++<40000){ g.update(0.05); if(g.stats.gol) break; } console.log('tentativa',k,'| gol marcado p/ o segundo',g.gol&&g.gol.toFixed(0),'| saiu o gol?',!!g.stats.gol,'| golFeito',g.golFeito,'| parou em',g.elapsed.toFixed(0),g.state); g.setState('desafios'); }
