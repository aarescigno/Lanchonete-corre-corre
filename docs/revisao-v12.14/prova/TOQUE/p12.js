const load=require('./harness.js');
const H=load({historia:true,store:{lcc2_dev:'1',lcc2_dev_real:'1',lcc2_save_dev:JSON.stringify({dia:12,bank:5000,cap:3,histV:1,capV:6,cardV:1,tonDeg:1,salao:{ponto:'garagem'}})}}); const {g,L,store}=H;
for(let n=4;n<=15;n++){ g.devCapitulo(n); const l1=L.luxoNivel(g), d=JSON.stringify(g.save.decor); const rec=L.normSave(JSON.parse(store.lcc2_save_dev)); console.log('cap',n,g.ponto.id,'decor',d,'luxo',l1,'| depois de recarregar a página:',JSON.stringify(rec.decor),'bank',g.save.bank,'→',rec.bank); }
g.devPonto('garagem'); console.log('devPonto: memória',g.save.salao.ponto,'gravado',JSON.parse(store.lcc2_save_dev).salao.ponto);
