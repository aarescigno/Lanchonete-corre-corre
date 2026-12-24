const load=require('./harness.js');
const H=load({historia:true, store:{lcc2_dev:'1', lcc2_dev_real:'0', lcc2_save_dev:JSON.stringify({dia:12,bank:5000,cap:3,histV:1,capV:6,salao:{ponto:'garagem'}}), lcc2_save:JSON.stringify({dia:7,bank:321,cap:2,histV:1,capV:6,cardV:1,tonDeg:1,torneira:true,daniXp:1})}});
const {g,L,store}=H;
const real0=store.lcc2_save;
const d=()=>{const o=JSON.parse(store.lcc2_save_dev); return 'dev save: dia '+o.dia+' cap '+o.cap+' ponto '+o.salao.ponto+' bank '+o.bank;};
console.log(d());
// desafio, pausa, painel dev -> capítulo 5
g.startDesafio(L.DESAFIOS[0].id); g.begin(); for(let i=0;i<100;i++) g.update(0.05); g.pause();
console.log('estado',g.state,'desafio',!!g.desafio);
console.log('cap 5:', g.devCapitulo(5)); console.log(' apos devCapitulo: mem dia',g.save.dia,'cap',g.save.cap,'|',d());
g.setState('menu');  // o painel faz isso
console.log(' apos menu: mem dia',g.save.dia,'cap',g.save.cap,'|',d());
const bak=JSON.parse(store.lcc2_save_dev_bak); console.log(' bak: dia',bak.dia,'cap',bak.cap,'ponto',bak.salao.ponto,'_desafio',bak._desafio);
console.log('desfaz', g.devDesfaz(), 'mem dia',g.save.dia,'cap',g.save.cap,g.ponto.id,'|',d());
console.log('real intacto', real0===store.lcc2_save);
