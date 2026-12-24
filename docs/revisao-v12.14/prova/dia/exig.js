const load=require('./harness.js');
const novo=(x)=>{ const H=load({historia:true}), {g,L}=H; g.mode='carreira'; g.save=L.normSave(Object.assign({histV:1,capV:6,v10:1,cap:14,dia:92,maxDay:92,pontoDia:60,bank:20000,estrelas:300,salao:{ponto:'terraco'},conversa:null,exigVisto:1,convExig:1,equipe:{tonhao:6,dani:4,joca:3,cami:3,anselmo:3,lia:2}},x)); g.up=g.save.up; g.tablesKey=''; g.buildTables(); return H; };
const {g,L,store}=novo({exigBravo:91});
g.startDay(92); console.log('dia 92, com o exigente bravo de ontem (91): fator',g.exigBravoF(g.day)); g.begin();
// um VIP exigente chega e zera os corações
g.update(0.05); const grp=new L.Group(g,'executiva',1); grp.vip=true; grp.exigente=true; g.groups.push(grp); console.log('exigente?',grp.exigente); grp.state='queue'; g.queue.push&&0; g.angryLeave(grp);
console.log('save.exigBravo =',g.save.exigBravo);
g.pause(); const e=g.encerrar(); console.log('reinicia o dia: multa',e&&e.multa); g.startDay(92);
console.log('dia 92 de novo: o fator de ontem virou',g.exigBravoF(g.day),'(era 0.9)'); g.begin();
for(let k=0;k<20000&&g.state==='playing';k++){ g.groups.forEach(x=>{ if(x.hearts<5) x.hearts=5; }); g.update(0.05); }
console.log('fim do dia 92 refeito: vipLost',g.stats.vipLost,'| dia',g.save.dia,'| exigBravo',g.save.exigBravo);
g.goShop(93); g.startDay(93); console.log('dia 93: fator',g.exigBravoF(g.day),'-> aviso "saiu bravo ontem" sem ter saído ninguém');
