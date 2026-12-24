// matriz: listas que se alcançam pela interface (toques aleatórios nos botões habilitados), antes e depois de mudar de ponto e de recarregar
const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const cont={};
function save(ponto,eq,cs,up){ return {cardV:1,histV:1,capV:6,cap:9,dia:40,maxDay:40,bank:90000,v10:1,tonDeg:1,torneira:true,conversa:null,daniXp:1,equipe:Object.assign({tonhao:4},eq),salao:{ponto},libera:{confeitaria:2,joca:2,cami:2,anselmo:2,lia:2},daniCursos:cs.dani||{},jocaCursos:cs.joca||{},up}; }
let seed=1; const R=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
const LEV={industrial:'avenida',avenida:'terraco',garagem:'industrial'};
const quem={dani:'toggleDaniTask',joca:'toggleJocaTask',cami:'toggleCamiTask'};
const res={};
const H=load({historia:true}); const {g,L}=H;
const IDS=L.DANI_TASKS.map(t=>t.id);
for(const ponto of ['garagem','industrial','avenida']) for(const dn of [1,2,3,4]) for(const jn of ponto==='garagem'?[0]:[0,2,4]) for(const cn of ponto==='avenida'?[0,1,2]:[0]) for(const conf of ponto==='garagem'?[0]:[0,1]) for(const esp of ponto==='avenida'&&jn?[0,1]:[0]) for(const maq of [0,1]) for(let rep=0;rep<12;rep++){
  if(jn&&!conf) continue;
  g.mode='carreira';
  // começa sem Joca/Cami (como na carreira), mexe nas tarefas, depois contrata e mexe de novo
  g.save=L.normSave(save(ponto,{dani:dn,joca:0,cami:0,daniTasks:['pratos','lavar']},{dani:conf?{confCaseira:1}:{},joca:{}},maq?{maquina:true}:{})); g.up=g.save.up; g.tablesKey=''; g.buildTables();
  const mexe=(k)=>{ for(let i=0;i<k;i++){ const q=['dani'].concat(g.save.equipe.joca?['joca']:[],g.save.equipe.cami?['cami']:[])[Math.floor(R()*(1+!!g.save.equipe.joca+!!g.save.equipe.cami))]; g[quem[q]](IDS[Math.floor(R()*IDS.length)]); } };
  mexe(Math.floor(R()*4));
  if(jn){ g.save.equipe.joca=jn; mexe(Math.floor(R()*6)); if(esp){ g.save.jocaCursos.espresso=1; g.up.espresso=true; mexe(Math.floor(R()*4)); } }
  if(cn){ g.save.equipe.cami=cn; mexe(Math.floor(R()*6)); }
  const antes={dani:g.dani.tasks.slice(),joca:g.joca.tasks.slice(),cami:g.cami.tasks.slice()}, txt=JSON.stringify(g.save), eqA=JSON.parse(txt).equipe;
  // recarga
  g.save=L.normSave(JSON.parse(txt)); g.up=g.save.up;
  for(const q in antes){ const perd=antes[q].filter(t=>g[q].tasks.indexOf(t)<0); if(perd.length){ const k='recarga '+q+' '+perd.join('+')+' (guardadas '+eqA[q+'Tasks'].length+')'; res[k]=(res[k]||0)+1; } }
  // mudança
  g.save=L.normSave(JSON.parse(txt)); g.save.equipe=eqA; g.up=g.save.up; g.trocaPonto(L.PONTOS.find(p=>p.id===LEV[ponto]));
  for(const q in antes){ const perd=antes[q].filter(t=>g[q].tasks.indexOf(t)<0); if(perd.length){ const k='mudança '+q+' '+perd.join('+')+' (guardadas '+eqA[q+'Tasks'].length+')'; res[k]=(res[k]||0)+1; } }
  cont.n=(cont.n||0)+1;
}
console.log(cont); Object.keys(res).sort().forEach(k=>console.log(String(res[k]).padStart(4),k));
