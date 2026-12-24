const {jogo,dia,roda}=require('./base.js');
const H=jogo('garagem',{dia:20},{imprevistos:true}); const {g,L}=H;
for (let k=0;k<3;k++){
  L.DEV.on=false;
  const n=g.save.dia; g.save.manut.sorteio={ d:n, clima:'', ev:'jogo', quebra:[] };
  g.resetDay(n); g.setState('intro'); g.begin();
  const ini=g.golFeito; g.schedule=[{t:99999,type:'vovos',color:0,vip:false}]; g.nextIdx=0;
  let saiu=null; const t0=g.gol; roda(g, g.day.time-1, ()=>{ if(g.golT>0 && saiu===null) saiu=g.elapsed; });
  console.log('dia',n,'evento',g.evento,'gol marcado para',t0.toFixed(1)+'s','golFeito no comeco:',ini,'| gol saiu em:',saiu&&saiu.toFixed(1),'stats.gol',g.stats.gol);
  g.save.dia=n+1;
}
