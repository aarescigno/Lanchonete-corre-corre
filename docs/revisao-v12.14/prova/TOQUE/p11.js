const load=require('./harness.js');
const mk=(ponto,extra)=>load({historia:true,store:{lcc2_dev:'1',lcc2_dev_real:'0',lcc2_save_dev:JSON.stringify(Object.assign({dia:30,maxDay:30,bank:9999,cap:5,capV:6,histV:1,cardV:1,tonDeg:1,balcaoV:1,avalEsc:2,torneira:true,equipe:{dani:2,tonhao:2},salao:{ponto}},extra||{}))}});
const testa=(rot,fn)=>{ const {g,L}=mk('industrial'); g.startDay(30); g.begin(); for(let i=0;i<600;i++){ g.update(0.05); const q=g.queue[0], t=g.tables.find(t=>t.free&&q&&t.seats>=q.size); if(q&&t) g.seatGroup(q,t); }
  const s0=g.groups.filter(x=>x.seated||x.table).length; g.pause(); fn(g); g.resume();
  const abertas=g.tables.filter(t=>t.open).length, orf=g.groups.filter(x=>x.table&&g.tables.indexOf(x.table)<0).length;
  const lost0=g.stats.lost, serv0=g.stats.served; let erro=''; try{ for(let i=0;i<20000&&g.state==='playing';i++) g.update(0.05); }catch(e){ erro=String(e.stack).split('\n').slice(0,3).join('|'); }
  console.log(rot,'| mesas abertas',abertas,'de',g.tables.length,'| grupos em mesas que não existem mais:',orf,'de',s0,'| fim do dia:',g.state,'perdidos',g.stats.lost-lost0,erro); };
testa('sem mexer            ',g=>0);
testa('Dani + (devNivel)    ',g=>g.devNivel('dani',1));
testa('Tudo do luxo         ',g=>g.devLuxoTudo());
testa('Tudo no máximo       ',g=>{g.devEquipe('max');g.devMelhorias(true);});
testa('Ponto: Avenida       ',g=>g.devPonto('avenida'));
testa('Dia +1               ',g=>g.devDia(31));
testa('Capítulo 9 desfeito  ',g=>{g.devCapitulo(9);g.devDesfaz();});
