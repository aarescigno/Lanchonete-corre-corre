const {jogo}=require('./base.js');
const s=m=>JSON.stringify(m);
for (const [de] of [['avenida'],['garagem'],['industrial']]){
  const H=jogo(de,{avalEsc:2,cap:15,aval:Array(20).fill([4.6,4.6,4.6,4.6,4.6])}); const {g,L}=H; const mesas=()=>g.save.salao.mesas;
  while(g.lugaresTot<g.ponto.lugares && (g.buyMesa(4)||g.buyMesa(2))){}
  console.log('---',de,'lugares', L.salaoLugares(mesas()), g.lugaresTot);
  g.pintarMesa(0,(mesas()[0].c+1)%4);
  const b0=g.save.bank;
  console.log('falta',g.mudancaFalta,'vis',g.mudancaVisivel,'nota',g.notaGurugol); 
  console.log('mudou',g.mudarPonto(), g.ponto.id, 'lug',g.lugaresTot,'pagou', b0-g.save.bank, 'mesas', mesas().length, 'undo', g.salaoUndo.length, g.state);
  const b1=g.save.bank;
  console.log('desfaz',g.desfazerSalao(),'lug',g.lugaresTot,'de',g.ponto.lugares,'mesas',mesas().length,'problema:',L.salaoProblema(mesas(),g.ponto), 'dinheiro mudou', g.save.bank-b1);
  const n=JSON.parse(H.store.lcc2_save||'{}');
  const re=L.normSave(n); console.log('ao recarregar', re.salao.mesas.length, L.salaoLugares(re.salao.mesas));
  g.startDay(g.shopNext); g.begin(); console.log('tables no dia', g.tables.length, g.tables.reduce((a,t)=>a+t.seats,0), g.tables.map(t=>t.cx+','+t.cy).join(' '));
}
