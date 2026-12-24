const load=require('./harness.js');
const H=load({historia:true,store:{lcc2_dev:'1',lcc2_dev_real:'1',lcc2_save_dev:JSON.stringify({dia:12,bank:5000,cap:3,histV:1,capV:6,cardV:1,tonDeg:1,salao:{ponto:'garagem'}})}}); const {g,L}=H;
for(const n of [6,9,14]){ g.devCapitulo(n); const a=[L.luxoNivel(g), L.luxoPontos?L.luxoPontos(g):'']; g.save.decor={}; console.log('cap',n,'luxo com a espada',a,'sem',[L.luxoNivel(g), L.luxoPontos?L.luxoPontos(g):'']); }
