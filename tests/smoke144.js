// v12.15, etapa 26: a Bia no centro do salão (a Cami cresce um passo por curso). Spec: docs/spec-v12.15.md. CA1 a CA12 (CA13 a CA15: papeis.js e balance.js; CA16: shot_v12_15.js).
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=(nome,fn)=>{ try{ fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const txt=n=>(n.textContent||'')+(n.children||[]).map(txt).join(' ');
const todos=n=>[n].concat(...(n.children||[]).map(todos));
const nova=o=>{ const H=load(Object.assign({historia:true},o||{})); H.doc.createTextNode=t=>({textContent:String(t),children:[]}); return H; };
const jogo=(cap,ponto,sv,o)=>{ const H=nova(o), {g,L}=H;
  g.save=L.normSave(Object.assign({ histV:1, cap, dia:10, maxDay:10, bank:9000, v10:1, up:{ tenis:true }, equipe:{ tonhao:2, dani:1 }, salao:{ ponto:ponto||'terraco' }, convCard:1, convDiv:1 }, sv||{}));
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(10); return H; };
const CURSOS_DE={ 1:{}, 2:{agil:1}, 3:{agil:1,mesa:1}, 4:{agil:1,mesa:1,salao:1}, 5:{agil:1,mesa:1,salao:1,gerente:1} };
const EQ=(nv,extra)=>Object.assign({ tonhao:2, dani:1, daniTasks:[], cami:nv, camiTasks:['lixo','lavar','pratos'], anselmo:2 },extra||{});
// dia aberto no Terraço, sem chegadas, com a Cami no nível nv e as `marca` primeiras mesas dela
const aberto=(nv,marca,extra,sv)=>{ const H=jogo(12,'terraco',Object.assign({ pontoDia:5, equipe:EQ(nv,extra), camiCursos:CURSOS_DE[nv], libera:{ cami:2, anselmo:2 } },sv||{})), {g}=H;
  g.save.salao.mesas.forEach((m,i)=>{ if(i<marca) m.cami=1; else delete m.cami; }); g.tablesKey=''; g.buildTables(); g.begin(); g.tables.forEach(t=>{ t.open=true; }); g.mode='carreira'; g.schedule.forEach(s=>{ s.t=9999; }); return H; };
const grupo=(H,t,estado)=>{ const {g,L}=H; const m=new L.Group(g,'executiva',++g.gid,0,false); m.juiceWant=0; m.cafePede=false; m.drinks=[]; m.drinksDados=0; m.tempos=null; m.size=Math.min(m.size,t.seats); m.people=m.people.slice(0,m.size); m.dishes=m.dishes.slice(0,m.size);
  t.group=m; m.table=t; m.setState(estado||'wantOrder'); m.hearts=4; g.groups.push(m); return m; };
const prato=(g,grp,extra)=>{ const i=g.kitchen.plates.findIndex(p=>!p); const p=Object.assign({ id:++g.kitchen.pid, table:grp.table.id, group:grp, dish:grp.dish, slot:i, age:0, crit:false, q:3, tempo:0, casa:false },extra||{}); g.kitchen.plates[i]=p; return p; };
const drinks=(g,grp,n)=>{ grp.drinks=Array(n).fill('por'); grp.drinksPedidos=true; grp.drinksDados=0; const l=[]; for(let i=0;i<n;i++){ const o={ grp, id:'por' }; g.drinkPronto.push(o); l.push(o); } return l; };
// roda o dia em passos de 0,05 s; `calmo` mantém a paciência dos grupos (para não irem embora)
const roda=(H,seg,fn,calmo)=>{ const {g}=H; for(let i=0;i<seg*20;i++){ if(calmo!==false) g.groups.forEach(x=>{ x.hearts=4; x.patLeft=x.patPer(); }); g.update(0.05); if(fn) fn(); } };
const tem=(g,s)=>g.fx.some(f=>f.text===s);
const chega=(g,q,seg)=>{ const {H,cond}=q; for(let i=0;i<seg*20;i++){ H.g.groups.forEach(x=>{ x.hearts=4; x.patLeft=x.patPer(); }); H.g.update(0.05); if(cond()) return true; } return false; };

bloco('CA1',()=>{ const {L}=nova(), C=L.STAFF.cami.levels;
  ok(C.length===6 && [1,2].every(i=>!C[i].mesas&&!C[i].drinks&&!C[i].gerente),'CA1 níveis 1 e 2: só a casa');
  ok([3,4,5].every(i=>C[i].mesas===true) && !C[3].drinks && C[4].drinks===true && C[5].drinks===true,'CA1 pratos do 3 ao 5, drinks no 4 e no 5');
  ok(!C[3].gerente && !C[4].gerente && C[5].gerente===true && C.every(c=>!c||!('tudo' in c)),'CA1 a porta só no 5 e nenhum nível com `tudo`');
  ok(C.slice(1).map(c=>c.speed).join()==='0.9,1.1,1.25,1.35,1.35' && C.slice(1).map(c=>c.tasks).join()==='3,4,4,4,4' && C.slice(1).map(c=>c.pay).join()==='95,115,135,160,200','CA1 rapidez, tarefas e diárias iguais');
  ok(L.GERENTE.espera===2 && typeof L.CAMI_TUDO==='undefined' && typeof L.camiModoMesas==='undefined' && typeof L.camiModoTudo==='undefined' && typeof L.camiComMesas==='function','CA1 GERENTE espera 2 s; CAMI_TUDO e os modos saíram');
  const H=aberto(3,2); ok(!H.g.setCamiModo && !H.g.gerenteUpdate && !H.g.cami.thinkMesas,'CA1 saíram setCamiModo, gerenteUpdate e thinkMesas');
  ok(H.L.donoBasico(H.g)==='cami' && H.g.cami.tasks.join()==='lixo,lavar,pratos','CA1 a casa é sempre dela, com mesas marcadas também'); });

bloco('CA2',()=>{ const H=aberto(5,2), {g}=H, [t0,t1]=g.tables; const a=grupo(H,t0,'wantOrder'), b=grupo(H,t1,'wantBill'); const d0=g.money;
  const mexeu={}; roda(H,150,()=>{ if(g.cami.plan) mexeu[g.cami.plan.type]=1; });
  ok(a.state==='wantOrder','CA2 em 150 s, o pedido da mesa dela segue esperando a Bia ('+a.state+')');
  ok(b.state==='wantBill' && g.money===d0,'CA2 a conta da mesa dela não é cobrada ('+b.state+')');
  ok(!mexeu.anota && !mexeu.pedidos && !mexeu.conta && !g.cami.hands.some(h=>h.kind==='ticket'),'CA2 ela nunca anota, leva comanda nem cobra ('+Object.keys(mexeu)+')'); });

bloco('CA3',()=>{ const H=aberto(3,2), {g,L}=H, [t0,t1,t2,t3]=g.tables; const a=grupo(H,t0,'ordered'), b=grupo(H,t2,'ordered'), c=grupo(H,t1,'ordered');
  const pb=prato(g,b), pa=prato(g,a); drinks(g,c,1);
  t3.dirty=true; t3.dirtyN=2; g.trash=L.trashCap(g.up);
  roda(H,40);
  ok(a.state!=='ordered' && g.kitchen.plates.indexOf(pa)<0,'CA3 nível 3: serve o prato pronto da mesa marcada ('+a.state+')');
  ok(b.state==='ordered' && g.kitchen.plates.indexOf(pb)>=0 && !pb.camiVai,'CA3 não toca no prato da mesa comum');
  ok(g.drinkPronto.length===1 && !g.cami.hands.some(h=>h.kind==='drink'),'CA3 não toca nos drinks');
  ok(!t3.dirty && g.trash===0,'CA3 no mesmo dia faz a casa: louça e lixo'); });

bloco('CA4',()=>{ const H=aberto(4,2), {g}=H, [t0,t1,t2]=g.tables; const a=grupo(H,t0,'ordered'), b=grupo(H,t1,'ordered'), c=grupo(H,t2,'ordered');
  drinks(g,a,2); const pb=prato(g,b); const extra=drinks(g,c,1)[0];
  const ordem=[]; let max=0, maxD=0; const orig=g.cami.perform.bind(g.cami); g.cami.perform=st=>{ ordem.push(st.type); return orig(st); };
  roda(H,40,()=>{ max=Math.max(max,g.cami.hands.length); maxD=Math.max(maxD,g.cami.hands.filter(h=>h.kind==='drink').length); });
  ok(maxD===2 && max<=2,'CA4 pega até 2 copos de mesa marcada ('+maxD+')');
  ok(a.drinksDados===2,'CA4 entrega os drinks ('+a.drinksDados+')');
  ok(ordem.indexOf('pegaDrink')>=0 && ordem.indexOf('pegaDrink')<ordem.indexOf('pegaPrato') && ordem.indexOf('servedrink')<ordem.indexOf('pegaPrato'),'CA4 drink e prato prontos juntos: o drink vai antes ('+ordem.join(' ')+')');
  ok(b.state!=='ordered' && g.kitchen.plates.indexOf(pb)<0,'CA4 e depois o prato');
  ok(g.drinkPronto.indexOf(extra)>=0 && !extra.camiVai,'CA4 o copo de mesa comum fica'); });

const fila=(g)=>{ const grp=g.spawn({ type:'casal', color:0, vip:false, av:true }); return grp; };
bloco('CA5',()=>{ const H=aberto(5,2,{ camiTasks:[] }), {g,L}=H; const grp=fila(g); let t0=null;
  roda(H,1.4,null,false); ok(!(g.cami.plan&&g.cami.plan.type==='leva') && grp.state==='queue','CA5 com menos de 2 s parado, nada');
  const foi=chega(g,{ H, cond:()=>g.cami.plan&&g.cami.plan.type==='leva' },3); ok(foi && grp.stateT>=2 && grp.state==='queue','CA5 com 2 s parado ela vai até ele, e o grupo segue na fila');
  let longe=false; const sentou=chega(g,{ H, cond:()=>{ const ap=L.esperaAp(grp.slot); if(grp.state==='queue'&&Math.hypot(g.cami.x-ap.x,g.cami.y-ap.y)>20) longe=true; return grp.state!=='queue'; } },20);
  const ap=L.esperaAp(0); ok(sentou && longe && Math.hypot(g.cami.x-ap.x,g.cami.y-ap.y)<8,'CA5 só senta quando ela chega junto do grupo');
  ok(sentou && !!grp.table && tem(g,'Mesa '+grp.table.id+'!'),'CA5 sobe o texto "Mesa N!"');
  t0=grp.table; const junto=g.cami.plan&&g.cami.plan.type==='junto'; const foiMesa=chega(g,{ H, cond:()=>!g.cami.plan||g.cami.plan.type!=='junto' },20);
  const pts=L.tableApproach(t0); ok(junto && foiMesa && pts.some(p=>Math.hypot(g.cami.x-p.x,g.cami.y-p.y)<8),'CA5 e vai junto até a mesa');
  // arrastado, sem mesa e com "Não"
  { const H2=aberto(5,2,{ camiTasks:[] }), g2=H2.g; const gr=fila(g2); g2.drag={ g:gr, sx:0, sy:0, x:0, y:0, moved:true, pad:0 }; roda(H2,8); ok(gr.state==='queue' && !(g2.cami.plan&&g2.cami.plan.type==='leva'),'CA5 o grupo arrastado fica'); g2.drag=null; }
  { const H2=aberto(5,2,{ camiTasks:[] }), g2=H2.g; g2.tables.forEach(t=>{ t.dirty=true; t.dirtyN=1; }); const gr=fila(g2); roda(H2,8); ok(gr.state==='queue','CA5 sem mesa, ninguém é sentado'); }
  { const H2=aberto(5,2,{ camiTasks:[], camiFila:false }), g2=H2.g; const gr=fila(g2); roda(H2,8); ok(gr.state==='queue','CA5 com "Não", ninguém é sentado'); }
  { const H2=aberto(4,2,{ camiTasks:[] }), g2=H2.g; const gr=fila(g2); roda(H2,8); ok(gr.state==='queue','CA5 no nível 4 ela não organiza a fila'); } });

bloco('CA6',()=>{ const H=aberto(5,2,{ camiTasks:[] }), {g,L}=H; const grp=fila(g);
  ok(chega(g,{ H, cond:()=>g.cami.plan&&g.cami.plan.type==='leva' },10),'CA6 ela a caminho');
  const c0=g.chainN, t=g.tables.find(x=>!x.group&&!x.dirty&&x.seats>=grp.size); ok(g.seatGroup(grp,t),'CA6 a Bia senta o grupo enquanto ela anda');
  let seats=0; const orig=g.seatGroup.bind(g); g.seatGroup=(a,b,c)=>{ seats++; return orig(a,b,c); };
  roda(H,20); ok(seats===0 && grp.table===t && !g.fx.some(f=>/^Mesa \d+!$/.test(f.text||'')) && (!g.cami.plan || g.cami.plan.type!=='leva'),'CA6 nada quebra e ela volta a decidir');
  const b=fila(g); ok(chega(g,{ H, cond:()=>b.state!=='queue' },20),'CA6 e leva o próximo'); });

bloco('CA7',()=>{ const H=aberto(4,2), {g}=H, [t0,t1,t2]=g.tables; const a=grupo(H,t0,'ordered'), c=grupo(H,t2,'ordered');
  const velho=prato(g,a,{ age:30 }), novo=prato(g,c,{ age:2 });
  ok(g.tapStation('plates',806,270) && g.bia.acts[0].pid===novo.id,'CA7 o toque na janela pega primeiro o das outras mesas');
  ok(g.tapStation('plates',806,270) && g.bia.acts[1].pid===velho.id,'CA7 depois o da mesa da Cami');
  g.bia.acts=[]; velho.camiVai=true; g.kitchen.plates[g.kitchen.plates.indexOf(novo)]=null; g.fx.length=0;
  ok(!g.tapStation('plates',806,270) && !g.bia.acts.length && tem(g,'É da Cami!'),'CA7 o prato com camiVai responde "É da Cami!" no toque');
  g.fx.length=0; g.bia.hands=[]; g.bia.perform({ type:'plate', pid:velho.id }); ok(!g.bia.hands.length && tem(g,'É da Cami!'),'CA7 e a Bia não leva o prato reservado');
  velho.camiVai=false; g.bia.perform({ type:'plate', pid:velho.id }); ok(g.bia.hands.some(h=>h.kind==='dish'&&h.group===a),'CA7 sem reserva, a Bia leva o de mesa da Cami');
  g.bia.hands=[]; g.drinkPronto=[]; const [dA]=drinks(g,a,1), [dC]=drinks(g,c,1);
  g.bia.perform({ type:'drinks' }); ok(g.bia.hands.length===1 && g.bia.hands[0].group===c && g.drinkPronto.indexOf(dA)>=0,'CA7 no balcão, primeiro o das outras mesas (o da Cami fica)');
  g.bia.perform({ type:'drinks' }); ok(g.bia.hands.length===2 && g.bia.hands[1].group===a,'CA7 depois, sem outro pronto, o da mesa da Cami');
  g.bia.hands=[]; g.drinkPronto=[]; const [dR]=drinks(g,a,1); dR.camiVai=true; g.fx.length=0;
  ok(!g.tapStation('drinks',650,120) && !g.bia.acts.length && tem(g,'É da Cami!'),'CA7 só copo reservado: "É da Cami!" no toque');
  g.fx.length=0; g.bia.perform({ type:'drinks' }); ok(!g.bia.hands.length && tem(g,'É da Cami!'),'CA7 e a Bia não leva o copo reservado');
  // o Uniforme de gala vale em toda mesa (é a Bia que anota)
  g.up.gala=true; g.bia.hands=[]; const t3=g.tables[1], v=grupo(H,t3,'wantOrder'); v.vip=true; ok(t3.cami,'(mesa da Cami)'); g.bia.doTable(t3); ok(v.gala===true,'CA7 o Uniforme de gala vale na mesa da Cami');
  ok(!('cami' in v) || !v.cami,'CA7 o grupo não leva mais a marca da Cami'); });

bloco('CA8',()=>{ const H=load(), {g,L}=H, bot=require('./bot.js')(g,L,{});
  const T=L.TESTES.find(x=>x.id==='terraco'), eq=L.testeEqPadrao(T); let pior=0, presa=0, sobra=0, levou=0, serviu=0;
  for(let r=0;r<20;r++){ g.startTeste('terraco',eq); g.save.equipe.cami=5; g.begin(); let s=0, prox=0;
    const orig=g.cami.perform; g.cami.perform=function(st){ if(st.type==='leva') levou++; if(st.type==='servedrink'||st.type==='entrega') serviu++; return orig.call(this,st); };
    while(g.state==='playing'&&s<30000){ if(s*0.05>=prox){ prox=s*0.05+1.5; const q=g.queue; if(r%2) g.queue=[]; bot(); if(r%2) g.queue=q; }
      g.update(0.05); s++; const c=g.cami, pl=c.plan;
      pior=Math.max(pior,c.hands.length);
      if(g.kitchen.plates.some(p=>p&&p.camiVai&&!(pl&&pl.type==='pegaPrato'&&pl.p===p))) presa++;
      if(g.drinkPronto.some(o=>o.camiVai&&!(pl&&pl.type==='pegaDrink'&&pl.copos.indexOf(o)>=0))) presa++; }
    delete g.cami.perform;
    if(g.state!=='testefim') sobra+=1000;
    sobra+=g.cami.hands.filter(h=>h.kind==='dish'||h.kind==='drink').length+g.kitchen.plates.filter(p=>p&&p.camiVai).length+g.drinkPronto.filter(o=>o.camiVai).length;
    g.sairDesafio(); }
  ok(pior<=2,'CA8 a Cami nunca passa de 2 itens ('+pior+')');
  ok(presa===0 && sobra===0,'CA8 em 20 dias, nenhuma reserva presa nem prato ou copo sobrando na mão ('+presa+', '+sobra+')');
  ok(levou>0 && serviu>0,'CA8 (ela trabalhou nos 20 dias: porta '+levou+', entregas '+serviu+')'); });

bloco('CA9',()=>{ const marcas=g=>g.save.salao.mesas.map((m,i)=>m.cami?i:-1).filter(i=>i>=0).join();
  { const H=jogo(12,'terraco',{ pontoDia:5, equipe:EQ(2), camiCursos:{ agil:1 }, libera:{ cami:2 } }), g=H.g; ok(g.buyCamiCurso('mesa') && marcas(g)==='0,1','CA9 comprar o de mesa sem mesa marcada marca as duas primeiras');
    g.tablesKey=''; g.buildTables(); ok(g.tables[0].cami&&g.tables[1].cami,'(as mesas do salão acompanham)'); }
  { const H=jogo(12,'terraco',{ pontoDia:5, equipe:EQ(2), camiCursos:{ agil:1 }, libera:{ cami:2 } }), g=H.g; g.save.salao.mesas[3].cami=1; ok(g.buyCamiCurso('mesa') && marcas(g)==='3','CA9 com 1 marcada, não muda'); }
  { const H=jogo(12,'terraco',{ pontoDia:5, equipe:EQ(3), camiCursos:CURSOS_DE[3], libera:{ cami:2 } }), g=H.g; ok(g.buyCamiCurso('salao') && marcas(g)==='0,1','CA9 o de salão também marca'); }
  { const H=nova({ store:{ lcc2_dev:'1' } }), {g}=H; g.setDev(true); g.devReal(true); g.setState('menu'); g.devCapitulo(10); g.save.equipe.cami=2; g.save.salao.mesas.forEach(m=>{ delete m.cami; });
    g.devNivel('cami',1); ok(g.save.equipe.cami===3 && marcas(g)==='0,1','CA9 (modo dev) subir ao nível 3 sem mesa marca as duas primeiras'); } });

bloco('CA10',()=>{ const {L}=nova();
  const base=(modo,cami,marca)=>({ histV:1, cap:12, dia:60, bank:4000, salao:{ ponto:'terraco', mesas:[0,1,2,3].map(i=>Object.assign({ x:300+i*130, y:300, seats:4, c:i }, marca&&i<marca?{ cami:1 }:{})) }, equipe:{ tonhao:3, dani:2, cami, camiModo:modo, camiTasks:['lixo'] } });
  const n=s=>s.salao.mesas.filter(m=>m.cami).length;
  const a=L.normSave(base('tudo',4,0)); ok(n(a)===2 && !('camiModo' in a.equipe),'CA10 save em "tudo" sem mesas ganha 2 ('+n(a)+')');
  const quais=s=>s.salao.mesas.map(m=>m.cami?1:0).join('');
  const b0=base('mesas',3,2), b=L.normSave(b0); ok(n(b)===2 && !('camiModo' in b.equipe) && b.equipe.camiTasks.join()==='lixo','CA10 save em "mesas" com 2 fica igual ('+quais(b)+')');
  const c=L.normSave(base('tarefas',3,0)); ok(n(c)===0 && !('camiModo' in c.equipe),'CA10 save em "tarefas" sem mesas segue sem');
  const d=L.normSave(base('tarefas',3,1)); ok(n(d)===1,'CA10 as mesas marcadas seguem');
  const e=L.normSave(JSON.parse(JSON.stringify(a))); ok(JSON.stringify(e)===JSON.stringify(a),'CA10 normalizar de novo não muda nada'); });

bloco('CA11',()=>{ const grid=H=>H.els['shop-grid']||H.doc.getElementById('shop-grid');
  const cartao=H=>{ H.L.setShopGrupo('equipe'); H.L.setShopTab('cami'); return txt(grid(H)); };
  const fora=t=>!/Modo:|Minhas mesas|Ajuda em tudo/.test(t);
  [3,4,5].forEach(nv=>{ const H=jogo(12,'terraco',{ pontoDia:5, equipe:EQ(nv), camiCursos:CURSOS_DE[nv], libera:{ cami:2 } }), g=H.g;
    g.save.salao.mesas.forEach((m,i)=>{ if(i<2) m.cami=1; else delete m.cami; }); let t=cartao(H);
    ok(fora(t) && /Tarefas \(3 de 4\):/.test(t) && /Mesas da Cami: 2 de 2/.test(t),'CA11 nível '+nv+': sem modo, com as tarefas e as mesas');
    ok(t.indexOf('Tarefas (')<t.indexOf('Mesas da Cami') && (nv<5 || /Organiza a fila:/.test(t)),'CA11 nível '+nv+': as mesas embaixo das tarefas'+(nv===5?' e "Organiza a fila"':''));
    g.save.salao.mesas.forEach(m=>{ delete m.cami; }); t=cartao(H); ok(/Marque as mesas dela no Salão\./.test(t),'CA11 nível '+nv+' sem mesa: "Marque as mesas dela no Salão."'); });
  { const H=jogo(12,'terraco',{ pontoDia:5, equipe:EQ(2), camiCursos:CURSOS_DE[2], libera:{ cami:2 } }), t=cartao(H); ok(fora(t) && /Tarefas \(/.test(t) && !/Mesas da Cami|Marque as mesas/.test(t),'CA11 nível 2: só as tarefas'); }
  { const H=nova({ store:{ lcc2_dev:'1' } }), {g,L,els}=H; g.setDev(true); g.testeFase='terraco'; g.setState('menu');
    L.buildTesteFase(); const lista=H.els['teste-fase-lista'], t=txt(lista), nos=todos(lista);
    ok(fora(t) && !nos.some(n=>n.getAttribute&&n.getAttribute('data-modo')),'CA11 a tela do Teste não tem modo');
    const lin=nos.find(n=>n.getAttribute&&n.getAttribute('data-quem')==='cami'); ok(!!lin && todos(lin).some(n=>n.getAttribute&&n.getAttribute('data-tarefa')==='lixo'),'CA11 e a Cami mostra as tarefas');
    ['avenida','terraco'].forEach(id=>{ g.startTeste(id,L.testeEqPadrao(L.TESTES.find(x=>x.id===id))); ok(/Cami \(lixo, lavar, recolher, (água|coquetel); 2 mesas\)/.test(g.eqLinha) && g.tables[0].cami && g.tables[1].cami && !g.tables[2].cami,'CA11 '+id+': a linha Equipe traz "2 mesas" ('+g.eqLinha+')'); ok(L.donoBasico(g)==='cami','CA11 '+id+': a casa é dela'); g.sairDesafio(); });
    g.startTeste('terraco',{ cami:{ vem:0 } }); ok(/Cami não vem/.test(g.eqLinha) && !g.tables.some(x=>x.cami),'CA11 sem ela, nenhuma mesa marcada'); g.sairDesafio();
    ok(L.testeDono(L.testeEqPadrao(L.TESTES.find(x=>x.id==='terraco')))==='cami','CA11 testeDono é ela'); } });

bloco('CA12',()=>{ const {L}=nova(), f=id=>(L.MANUAL.find(x=>x.id===id)||{}).linha;
  ok(f('e-cami')==='Garçonete de rodízio: cuida da casa e, com cursos, das mesas dela e da porta.','CA12 e-cami');
  ok(f('k-cami-mesa')==='A Cami também leva os pratos das mesas que você marcar no Salão.','CA12 k-cami-mesa');
  ok(f('k-cami-salao')==='A Cami também leva os drinks das mesas dela.','CA12 k-cami-salao');
  ok(f('l-gerente')==='A Cami recebe quem chega e leva até a melhor mesa. Dá para desligar no cartão dela.','CA12 l-gerente'); });

console.log('total = '+total+'  fails = '+fails);
