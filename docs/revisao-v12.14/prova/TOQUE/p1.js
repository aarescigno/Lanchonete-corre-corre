const {jogo}=require('./base.js');
const s=m=>JSON.stringify(m);
{ // desfazer depois da toalha
  const {g,L}=jogo('garagem'); const mesas=()=>g.save.salao.mesas;
  console.log('mesas',s(mesas()));
  const m0=mesas()[0]; const b0=g.save.bank;
  // mudar cor da mesa 0
  g.pintarMesa(0,(m0.c+1)%4); console.log('undo',g.salaoUndo.length);
  console.log('toalha', g.buyToalha(0), 'gasto', b0-g.save.bank, 't', mesas()[0].t);
  console.log('desfaz', g.desfazerSalao(), 'gasto', b0-g.save.bank, 't', mesas()[0].t);
}
{ // todas as toalhas
  const {g,L}=jogo('garagem'); const mesas=()=>g.save.salao.mesas; const b0=g.save.bank;
  console.log('arruma', g.moverMesa(0, mesas()[0].x+10, mesas()[0].y), g.salaoMsg, g.salaoUndo.length);
  console.log('toalhas', g.buyToalhas(), 'gasto', b0-g.save.bank, mesas().map(m=>m.t));
  g.desfazerSalao(); console.log('depois do desfazer', 'gasto', b0-g.save.bank, mesas().map(m=>m.t||0));
}
{ // arrumar tudo e comprar todas
  const {g,L}=jogo('avenida',{salao:{ponto:'avenida',mesas:[{x:100,y:250,seats:2,c:0},{x:250,y:250,seats:2,c:1},{x:400,y:250,seats:2,c:2},{x:550,y:250,seats:2,c:3}]}}); const mesas=()=>g.save.salao.mesas; const b0=g.save.bank;
  console.log('arrumar', g.arrumarSalao(), g.salaoUndo.length);
  console.log('toalhas', g.buyToalhas(), 'gasto', b0-g.save.bank, mesas().map(m=>m.t));
  g.desfazerSalao(); console.log('depois do desfazer', 'gasto', b0-g.save.bank, mesas().map(m=>m.t||0));
}
{ // mudança de ponto com desfazer
  const kit=[]; const H=jogo('avenida',{aval:Array(20).fill([5,5,5,5,5])}); const {g,L}=H; const mesas=()=>g.save.salao.mesas;
  while(g.buyMesa(4)||g.buyMesa(2)){}
  console.log('lugares av', L.salaoLugares(mesas()), g.lugaresTot);
  g.arrumarSalao(); g.pintarMesa(0,(mesas()[0].c+1)%4); console.log('undo',g.salaoUndo.length);
  const b0=g.save.bank;
  console.log('falta',g.mudancaFalta,'vis',g.mudancaVisivel); 
  console.log('mudou',g.mudarPonto(), g.ponto.id, 'lug',g.lugaresTot,'pagou', b0-g.save.bank, 'mesas', mesas().length, 'undo', g.salaoUndo.length, g.state);
  const b1=g.save.bank;
  console.log('desfaz',g.desfazerSalao(),'lug',g.lugaresTot,'de',g.ponto.lugares,'mesas',mesas().length,'problema:',L.salaoProblema(mesas(),g.ponto), 'dinheiro mudou', g.save.bank-b1);
  // vender de volta
  const n=JSON.parse(H.store.lcc2_save||'{}'); console.log('save gravado: lugares', n.salao&&L.salaoLugares(n.salao.mesas));
  const re=L.normSave(n); console.log('ao recarregar', re.salao.mesas.length, L.salaoLugares(re.salao.mesas));
}
