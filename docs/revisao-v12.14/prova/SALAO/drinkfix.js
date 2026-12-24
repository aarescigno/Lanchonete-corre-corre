// a Bia joga na lixeira um drink do Anselmo já pedido: o grupo nunca mais recebe
const {jogo,dia,roda}=require('./base.js');
const H=jogo('terraco',{dia:60,equipe:{tonhao:5,anselmo:2},anselmoCursos:{classica:1}}); const {g,L}=H; dia(H);
const grp=g.spawn({type:'casal',color:0,vip:false}); const t=g.tables.find(q=>q.free&&q.seats>=grp.size); g.seatGroup(grp,t); grp.path=[]; roda(g,.1);
grp.setState('wantOrder'); g.bia.doTable(t);
g.bia.hands=[]; // a comanda não interessa aqui: serve direto
roda(g,40,()=>{grp.patLeft=9; return g.drinkPronto.length>=2;});
console.log('drinks pedidos',grp.drinks.length,'prontos',g.drinkPronto.length,'fila do Anselmo',g.drinkQ.length,!!g.drinkJob);
g.bia.perform({type:'drinks'}); console.log('na mão:',g.bia.hands.map(h=>h.kind).join());
g.bia.perform({type:'trash'}); console.log('depois da lixeira: mão',g.bia.hands.length,'| drinksFalta',grp.drinksFalta,'fila',g.drinkQ.length,'prontos',g.drinkPronto.length,'job',!!g.drinkJob);
// serve a entrada e o principal na hora, e deixa o tempo correr
grp.tempo=1; g.entregaPrato(grp,{dish:'galeto',tempo:1,q:4},t);
let r=roda(g,200,()=>{ if(!g.bia.hands.length&&g.drinkPronto.length) g.bia.perform({type:"drinks"}); if(g.bia.hands.some(h=>h.kind==="drink")&&g.bia.verbFor(t)==="drink") g.bia.doTable(t); return grp.state==="wantBill"||grp.state==="leaving"; });
console.log('estado final',grp.state,'bravo:',grp.angry,'pago:',grp.paid,'depois de',r.toFixed(0)+'s; tentou pegar drink de novo →', (g.bia.perform({type:'drinks'}), g.fx.filter(f=>f.k==='text').map(f=>f.text).slice(-1)[0]));
