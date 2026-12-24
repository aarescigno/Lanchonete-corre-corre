const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const H=load({historia:false,imprevistos:true}); const {g,L}=H;
const bots=[require('/home/user/Lanchonete-corre-corre/tests/bot.js')(g,L,{}),require('/home/user/Lanchonete-corre-corre/tests/bot.js')(g,L,{afiado:true}),require('/home/user/Lanchonete-corre-corre/tests/bot.js')(g,L,{conserto:'todos'})];
const T=L.DANI_TASKS.map(t=>t.id), esc=a=>a[Math.floor(Math.random()*a.length)], mix=()=>T.slice().sort(()=>Math.random()-0.5);
const N=+process.argv[2]||60, res={}, ex={}; const nota=(k,x)=>{ res[k]=(res[k]||0)+1; if(!ex[k]) ex[k]=x; };
const P=['garagem','industrial','avenida','terraco'];
for(let r=0;r<N;r++){
  const pi=r%4, ponto=P[pi], bot=bots[r%3];
  const eq={tonhao:Math.min(6,2+pi),dani:1+Math.floor(Math.random()*4),daniTasks:mix().slice(0,4)};
  if(pi>=1){ eq.joca=esc([0,2,3,4]); eq.jocaTasks=mix().slice(0,3); } if(pi>=2){ eq.cami=esc([0,1,2,3]); eq.camiTasks=mix().slice(0,4); eq.anselmo=esc([0,2]); } if(pi===3){ eq.lia=esc([0,1]); eq.cami=esc([0,3,5]); }
  g.mode='carreira'; g.save=L.normSave({histV:1,capV:6,cap:pi===3?14:12,dia:50,bank:900000,v10:1,tonDeg:1,equipe:eq,salao:{ponto},daniCursos:pi?{confCaseira:1}:{},jocaCursos:pi>=2&&eq.joca&&Math.random()<0.5?{espresso:1}:{},up:{maquina:pi<3,bandeja:true},libera:{confeitaria:2,joca:2,cami:2,anselmo:2,lia:2}});
  g.up=g.save.up; if(pi) g.up.confCaseira=true; if(g.save.jocaCursos&&g.save.jocaCursos.espresso) g.up.espresso=true; g.tablesKey='';
  g.resetDay(50); g.setState('intro'); try { g.begin(); } catch(e){ nota('ERRO begin '+e.message,ponto); continue; }
  const par=new Map(); let i=0; const ini=g.kitchen.clean; let marcou={};
  while(g.state==='playing'&&i++<40000){ try { if(i%4===0||r%3) bot(); g.update(0.05); } catch(e){ nota('ERRO '+e.message,e.stack.split('\n').slice(0,3).join(' | ')); break; }
    for(const a of g.ajud){ if(!a.active) continue; const st=a.hands.length&&a.phase==='idle'&&!a.plan; const p=st?(par.get(a)||0)+0.05:0; par.set(a,p); if(p>30&&!marcou[a.quem]){ marcou[a.quem]=1; nota('ajudante parado >30 s com '+a.hands.map(h=>h.kind).join('+')+' | cafeteira quebrada '+!!g.quebrado('cafeteira'),ponto+' '+a.quem+' tarefas '+a.tasks.join()); } }
    if(g.bia.hands.length&&!g.bia.layout()) nota('mãos da Bia sem lugar',g.bia.hands.map(h=>h.kind).join());
    if(g.kitchen.sinkN<0||g.kitchen.clean<0||g.trash<0) nota('contagem negativa',ponto);
    for(const x of g.groups){ if(x.juicePending<0||x.docesFalta<0||x.cafesFalta<0||x.drinksFalta<0) nota('falta negativa',ponto); }
  }
  const fim=g.kitchen.clean+g.kitchen.sinkN+g.kitchen.plates.filter(p=>p&&p.tempo!==0).length+g.bia.hands.filter(h=>h.kind==='dish'&&h.tempo!==0||h.kind==='dirty').length+g.ajud.reduce((n,a)=>n+a.hands.filter(h=>h.kind==='dish'&&h.tempo!==0||h.kind==='dirty').length,0)+g.tables.filter(t=>t.dirty).length;
  if(g.state!=='playing'||true){ const d=fim-ini; if(d<0) nota('dia acabou com menos pratos ('+ponto+')',d+' perdidos '+JSON.stringify(g.stats.lostBy)); if(d>0) nota('dia acabou com mais pratos ('+ponto+')','+'+d); }
  if(g.state==='playing') nota('dia não acabou',ponto);
}
for(const k of Object.keys(res).sort()) console.log(String(res[k]).padStart(4),k,'| ex.:',ex[k]);
