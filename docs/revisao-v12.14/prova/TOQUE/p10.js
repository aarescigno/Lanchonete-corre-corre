const load=require('./harness.js');
const mk=(ponto,extra,real)=>{ const H=load({historia:true,store:{lcc2_dev:'1',lcc2_dev_real:real?'1':'0',lcc2_save_dev:JSON.stringify(Object.assign({dia:30,maxDay:30,bank:9999,cap:5,capV:6,histV:1,cardV:1,tonDeg:1,balcaoV:1,avalEsc:2,torneira:true,salao:{ponto}},extra||{}))}}); return H; };
{ const {g,L}=mk('industrial',{up:{tvs:true,fogaoInd:true,assento:'banco',tenis:true},equipe:{tvs:2,anselmo:3,dani:3}}); g.goShop(30);
  console.log('antes',JSON.stringify(g.up),'tvs',g.save.equipe.tvs,'anselmo',g.save.equipe.anselmo); g.devMelhorias(true); console.log('Melhorias: Todas →',JSON.stringify(g.up),'tvs',g.save.equipe.tvs);
  g.devEquipe('max'); console.log('Tudo no máximo: anselmo',g.save.equipe.anselmo); }
{ const {g}=mk('avenida',{equipe:{anselmo:2}}); g.goShop(30); g.devEquipe('max'); console.log('Avenida, máximo: anselmo',g.save.equipe.anselmo); g.save.equipe.anselmo=3; g.devEquipe('zero'); console.log('Avenida, Do começo: anselmo',g.save.equipe.anselmo,JSON.stringify(g.save.anselmoCursos), 'musica',g.save.equipe.musica); }
{ // Desfazer o pulo na lojinha
  const {g,store}=mk('garagem',{dia:12,cap:3},false); g.goShop(12); console.log('jeito livre?',!H_real(g)); g.devCapitulo(9); g.setState('menu'); g.goShop(g.proxDia); console.log('pulou: dia',g.save.dia,'shopNext',g.shopNext,g.ponto.id); g.devDesfaz(); console.log('desfez: save.dia',g.save.dia,'mas a lojinha abre o dia',g.shopNext,'ponto',g.ponto.id,'| De verdade continua:',store.lcc2_dev_real); g.startDay(g.shopNext); g.begin(); console.log('começou o dia',g.day.n); }
function H_real(g){ return false; }
