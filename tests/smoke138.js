// v12.14.2: o dia sem tropeços (etapa 24c). Spec: docs/spec-v12.14.2.md. CA1 a CA16.
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=(nome,fn)=>{ try{ fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const R=Math.random;
const HIST={ histV:1, capV:5, v10:1, tonDeg:1, conversa:null, convCard:1, convDiv:1, convEnt:1, convPlanta:1, convExig:1, convQuit:1, convTeto:1, convSocorro:1, convCrit:1 };
const LIBERA={ confeitaria:2, joca:2, cami:2, anselmo:2, lia:2 };
const nova=o=>{ const H=load(o); H.doc.createTextNode=t=>({textContent:String(t),children:[]}); return H; };
/* um jogo num ponto, no dia `dia`, já aberto (sem a agenda) */
const jogo=(ponto,sv,dia,opt,abre)=>{ const H=nova(opt), {g,L}=H; dia=dia||30;
  g.save=L.normSave(Object.assign({}, HIST, { cap:12, dia, maxDay:dia, pontoDia:1, bank:20000, equipe:{ tonhao:2 }, salao:{ ponto }, libera:Object.assign({},LIBERA) }, sv||{}));
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); if(abre!==false){ g.startDay(dia); H.els['btn-start'].fire('click'); g.schedule=[{t:1e9,type:'estudante'}]; g.nextIdx=0; } return H; };
const roda=(g,s)=>{ for(let i=0;i<Math.round(s/0.05);i++) g.update(0.05); };
const sentar=(g,type,vip,t)=>{ const grp=g.spawn({ type:type||'casal', color:0, vip:!!vip, av:true }); t=t||g.tables.find(q=>q.open&&q.free&&q.seats>=grp.size); g.seatGroup(grp,t); grp.setState('wantOrder'); return { grp, t }; };
const pratos=k=>k.clean+k.sinkN+k.plates.filter(Boolean).filter(p=>p.tempo!==0).length;

// ---------- CA1: o gol em todo dia de jogo ----------
bloco('CA1',()=>{ const H=jogo('garagem',{},30,null,false), {g,els}=H;
  const gols=[];
  for(let d=30;d<32;d++){ g.startDay(d); els['btn-start'].fire('click'); g.schedule=[{t:1e9,type:'estudante'}]; g.nextIdx=0; g.evento='jogo'; g.gol=g.elapsed+0.3; roda(g,0.6); gols.push(g.stats.gol||0); }
  ok(gols[0]===1 && gols[1]===1,'CA1 (1): o gol sai nos dois dias seguidos (stats.gol '+gols.join()+')'); });

// ---------- CA2: quem comeu e sai bravo deixa a mesa suja ----------
bloco('CA2',()=>{ const H=jogo('garagem',{},30), {g}=H, k=g.kitchen;
  const c0=k.clean, a=sentar(g,'casal'); k.clean--; a.grp.setState('wantBill'); g.angryLeave(a.grp);
  ok(a.t.dirty===true && a.t.dirtyN===a.grp.size,'CA2 (2): saiu bravo na hora da conta: a mesa fica suja');
  g.bia.hands=[]; g.bia.doTable(a.t); ok(!a.t.dirty && g.bia.hands.some(h=>h.kind==='dirty'),'CA2 (2): a Bia recolhe');
  g.bia.perform({ type:'sink' }); ok(g.washPiles(1) && k.clean===c0,'CA2 (2): depois de lavar, os pratos limpos voltam ao começo ('+k.clean+' de '+c0+')');
  const b=sentar(g,'casal'); g.angryLeave(b.grp); ok(!b.t.dirty,'CA2 (2): saiu esperando o pedido: a mesa fica limpa'); });

// ---------- CA3: a entrada não vira louça ----------
bloco('CA3',()=>{ for(const onde of ['balcao','bia','cami']){
  const H=jogo('terraco',{ equipe:{ tonhao:3, anselmo:2, cami:2 }, camiCursos:{ agil:1 } },40), {g}=H, k=g.kitchen;
  const x=sentar(g,'casal'); x.grp.tempos=true; x.grp.tempo=0; x.grp.setState('ordered');
  const prato={ id:++k.pid, table:x.t, group:x.grp, dish:x.grp.dish, slot:0, age:0, crit:false, q:3, vip:false, tempo:0 };
  if(onde==='balcao') k.plates[0]=prato;
  else (onde==='bia'?g.bia:g.cami).hands=[Object.assign({ kind:'dish' },prato)];
  const t0=pratos(k), s0=k.sinkN; g.angryLeave(x.grp);
  const sujos=g.bia.hands.concat(g.cami.hands).filter(h=>h.kind==='dirty').length;
  ok(pratos(k)===t0 && k.sinkN===s0 && !sujos,'CA3 (3): entrada '+onde+': o total de pratos não muda ('+pratos(k)+' de '+t0+', sujos '+sujos+')'); } });

// ---------- CA4: o prato da casa com o molho da Rosa ----------
bloco('CA4',()=>{ for(const rosa of [1,0]){
  const H=jogo('terraco',{ rosa, equipe:{ tonhao:3, cami:2 }, camiCursos:{ agil:1, gerente:1 } },40), {g}=H, k=g.kitchen;
  const x=sentar(g,'casal'); x.grp.cami=true; x.grp.setState('ordered');
  const prato=casa=>{ k.plates=k.plates.map(()=>null); k.plates[0]={ id:++k.pid, table:x.t, group:x.grp, dish:x.grp.dish, slot:0, age:0, crit:false, q:3, vip:false, casa }; g.bia.acts=[]; g.bia.hands=[]; return k.plates[0]; };
  const p=prato(true), r=g.tapStation('plates',800,270);
  if(rosa){ ok(r===true,'CA4 (4): com o molho, o toque pega o prato da casa da mesa da Cami');
    g.bia.acts=[]; g.bia.perform({ type:'plate', pid:p.id }); ok(g.bia.hands.some(h=>h.kind==='dish'),'CA4 (4): a Bia sai com o prato'); }
  else { ok(r===false,'CA4 (4): sem o molho, o toque é recusado'); g.bia.perform({ type:'plate', pid:p.id }); ok(!g.bia.hands.length,'CA4 (4): e a Bia não pega'); }
  const q=prato(false), r2=g.tapStation('plates',800,270); g.bia.acts=[]; g.bia.perform({ type:'plate', pid:q.id });
  ok(r2===false && !g.bia.hands.length,'CA4 (4): rosa '+rosa+': o prato comum da mesa da Cami é recusado'); } });

// ---------- CA5: o drink no lixo volta para a fila ----------
bloco('CA5',()=>{ const H=jogo('avenida',{ equipe:{ tonhao:3, anselmo:2 } },40), {g}=H;
  const x=sentar(g,'casal'); x.grp.drinks=[x.grp.drinks[0]||'x','x']; x.grp.drinksPedidos=true; x.grp.setState('eating'); x.grp.drinksDados=0; g.drinkQ=[];
  ok(x.grp.drinksFalta===2,'CA5 (5): o grupo espera 2 drinks ('+x.grp.drinksFalta+')');
  g.bia.hands=[{ kind:'drink', id:'a', group:x.grp },{ kind:'drink', id:'b', group:x.grp }]; g.trash=0; g.bia.perform({ type:'trash' });
  ok(g.drinkQ.length===2 && g.drinkQ.every(o=>o.grp===x.grp),'CA5 (5): 2 drinks no lixo: a fila do Anselmo tem 2 pedidos do grupo ('+g.drinkQ.length+')');
  g.drinkQ=[]; const y=sentar(g,'casal'); y.grp.drinks=['a','a']; y.grp.setState('eating'); g.angryLeave(y.grp);
  g.bia.hands=[{ kind:'drink', id:'a', group:y.grp },{ kind:'drink', id:'b', group:y.grp }]; g.trash=0; g.bia.perform({ type:'trash' });
  ok(g.drinkQ.length===0,'CA5 (5): de um grupo que já foi embora, nada volta ('+g.drinkQ.length+')'); });

// ---------- CA6: "Já vou!" ----------
bloco('CA6',()=>{ const casos=[
  ['doce', x=>{ x.grp.esperaSuco=true; x.grp.doces=['a']; x.grp.docesDados=0; }, { kind:'doce' }],
  ['espresso', x=>{ x.grp.esperaSuco=true; x.grp.cafes=['espresso']; x.grp.cafesDados=0; }, { kind:'cafeesp', id:'espresso' }],
  ['cafezinho do motorista', x=>{ Object.defineProperty(x.grp,'cafeBalao',{ get:()=>true, configurable:true }); }, { kind:'coffee' }]];
  const solta=(prep,mao,pedido)=>{ const H=jogo('avenida',{},40), {g}=H, x=sentar(g,'casal'); x.grp.setState('eating'); x.grp.timer=1e9; prep(x);
    if(pedido===false){ x.grp.doces=[]; x.grp.cafes=[]; }
    g.bia.hands=[mao]; g.bia.acts=[{ type:'table', id:x.t.id }]; x.grp.hearts=1; x.grp.patLeft=0.01; x.grp.esperaSuco=true; const s=x.grp.tick(0.05); return x.grp.hearts; };
  for(const [nome,prep,mao] of casos) ok(solta(prep,mao)===1,'CA6 (6): 1 coração com '+nome+' na mão: o coração não cai');
  ok(solta(x=>{ x.grp.doces=[]; x.grp.cafes=[]; },{ kind:'doce' },false)<1,'CA6 (6): doce na mão e grupo que não pediu: cai'); });

// ---------- CA7: a vontade de espresso no Terraço e a nota da sobremesa ----------
bloco('CA7',()=>{ const H=jogo('terraco',{ equipe:{ tonhao:3, anselmo:2 }, daniCursos:{ confCaseira:1 } },40), {g}=H;
  const nota=vontade=>{ g.avals=[]; const x=sentar(g,'casal'); x.grp.tempos=true; x.grp.notaT=[5,5,5,5]; x.grp.notaComida=4; x.grp.avalia=true; x.grp.setState('wantBill'); x.grp.hearts=5; x.grp.perdFila=0; x.grp.perdMesa=0; x.grp.semVeg=false; x.grp.vontade=vontade; Math.random=()=>0.5; g.avaliar(x.grp,0,0); Math.random=R; const s=g.avals[0].s[3]; x.t.group=null; return s; };
  const a=nota({}), b=nota({ cafe:true });
  ok(Math.abs((a-b)-0.3)<1e-9,'CA7 (7): a vontade de espresso tira 0,3 da nota do Cardápio ('+a+' → '+b+')');
  const x=sentar(g,'casal'); x.grp.setState('eating'); x.grp.esperaSuco=true; x.grp.cafes=['espresso']; x.grp.cafesDados=0; x.grp.doces=[]; x.grp.patLeft=0.01; const h=x.grp.hearts, pd=x.grp.perdDoce; x.grp.tick(0.05);
  ok(x.grp.hearts===h-1 && x.grp.perdDoce===pd && pd===0,'CA7 (7): coração perdido só pelo café deixa perdDoce em 0 ('+x.grp.perdDoce+')');
  x.grp.doces=['a']; x.grp.patLeft=0.01; x.grp.tick(0.05); ok(x.grp.perdDoce===1,'CA7 (7): esperando o doce, conta ('+x.grp.perdDoce+')'); });

// ---------- CA8: a cafeteira quebrada ----------
bloco('CA8',()=>{ const H=jogo('garagem',{ equipe:{ tonhao:2, dani:3, daniTasks:['lavar','cafe'] } },30), {g}=H;
  g.quebras=[{ id:'cafeteira', t:0, on:true, fixed:false }];
  g.dani.hands=[{ kind:'coffee' }]; g.kitchen.sinkN=2; const c0=g.kitchen.clean; roda(g,30);
  ok(g.quebrado('cafeteira') && !g.dani.hands.length && g.kitchen.sinkN===0,'CA8 (8): em 30 s, mãos vazias e pia limpa (mãos '+g.dani.hands.map(h=>h.kind).join()+', pia '+g.kitchen.sinkN+')'); });

// ---------- CA9: "não veio" vale só no dia ----------
bloco('CA9',()=>{ const H=jogo('terraco',{ equipe:{ tonhao:3, joca:3, cami:2, anselmo:2, lia:1 } },40), {g,L}=H;
  const cheia=L.payroll(g.save.equipe,{ dani:g.save.daniCursos, joca:g.save.jocaCursos });
  g.save.equipe.camiFora=true; g.save.equipe.jocaFora=true; g.save.equipe.anselmoFora=true; g.save.equipe.liaFora=true; g.money=1000; g.finishDay(); g.goShop(41);
  ok(L.payroll(g.save.equipe,{ dani:g.save.daniCursos, joca:g.save.jocaCursos })===cheia,'CA9 (9): na lojinha, a folha é a da equipe completa ('+L.payroll(g.save.equipe,{ dani:g.save.daniCursos, joca:g.save.jocaCursos })+' de '+cheia+')'); });

// ---------- CA10: o grupo que sentou deixa de ser o escolhido ----------
bloco('CA10',()=>{ const H=jogo('garagem',{},30), {g}=H;
  const grp=g.spawn({ type:'casal', color:0, av:true }), t=g.tables.find(q=>q.open&&q.free&&q.seats>=grp.size);
  g.sel=grp; g.drag={ g:grp, sx:0, sy:0, x:0, y:0, moved:false, pad:0 }; ok(g.seatGroup(grp,t,true)===true,'CA10 (10): a Cami senta o grupo');
  ok(g.sel===null && g.drag===null,'CA10 (10): g.sel e o arrasto ficam vazios'); });

// ---------- CA11: a barraca na noite da estrela e no boato ----------
bloco('CA11',()=>{ const sv={ cap:14, pontoDia:1, guia:{ n:2, prox:0, v:[{ d:52, it:[2,2,2,2,2] },{ d:56, it:[2,2,2,2,2] }] }, rosa:1, evento:{ sem:7, d:60, ev:'junina' }, equipe:{ tonhao:3, anselmo:2 } };
  const H=jogo('terraco',sv,60,{ imprevistos:true, historia:true },false), {g}=H; g.goShop(60);
  ok(g.eventoDe(60)==='junina' && g.barracaVisivel,'CA11 (11): semana de festa junina: a barraca aparece');
  const b0=g.save.bank; ok(g.buyBarraca()===true,'CA11 (11): compra a barraca'); ok(g.marcaNoite()===true,'CA11 (11): marca a noite depois');
  ok(g.save.bank===b0 && g.save.barraca!==60,'CA11 (11): o dinheiro volta ('+g.save.bank+' de '+b0+')');
  ok(g.barracaVisivel===false && g.buyBarraca()===false,'CA11 (11): com a noite marcada, não há barraca');
  g.save.guia.noite=0; g.save.guia.prox=60; const H2=jogo('terraco',{ cap:13, evento:{ sem:7, d:60, ev:'junina' }, guia:{ n:1, prox:60, v:[{ d:56, it:[2,2,2,2,2] }] } },60,{ imprevistos:true, historia:true },false); H2.g.goShop(60);
  const v=H2.g.criticoDia(60); ok(v && v.boato===true && H2.g.barracaVisivel===false,'CA11 (11): no dia do boato não há barraca'); });

// ---------- CA12: o exigente bravo ----------
bloco('CA12',()=>{ const H=jogo('terraco',{ equipe:{ tonhao:3 } },40), {g}=H;
  const bravo=()=>{ const x=sentar(g,'casal',true); g.angryLeave(x.grp); };
  bravo(); g.startDay(40); H.els['btn-start'].fire('click'); g.schedule=[]; g.nextIdx=0; g.startDay(41);
  ok(g.exigBravoF(g.day)===1,'CA12 (12): dia largado: o dia seguinte vem inteiro (fator '+g.exigBravoF(g.day)+')');
  g.startDay(40); H.els['btn-start'].fire('click'); g.schedule=[]; g.nextIdx=0; bravo(); g.money=1000; g.finishDay(); g.startDay(41);
  ok(g.exigBravoF(g.day)===0.9,'CA12 (12): dia terminado: 0,9 ('+g.exigBravoF(g.day)+')'); });

// ---------- CA13: a noite da estrela sem chuva, quebra nem fiscal ----------
bloco('CA13',()=>{ const base={ cap:14, pontoDia:1, rosa:1, equipe:{ tonhao:3, anselmo:2 }, guia:{ n:2, prox:0, noite:60, v:[{ d:52, it:[2,2,2,2,2] },{ d:56, it:[2,2,2,2,2] }] } };
  const H=jogo('terraco',Object.assign({ manut:{ sorteio:{ d:60, clima:'chuva', ev:'', quebra:[{ id:'fogao', f:0.3 }], fiscal:{ f:0.4 } } } },base),60,{ imprevistos:true, historia:true }), {g}=H;
  ok(g.noite && g.clima==='' && !g.quebras.length && !g.fiscal,'CA13 (13): sorteio guardado: sem chuva, quebra nem fiscal na noite ('+g.clima+', '+g.quebras.length+', '+!!g.fiscal+')');
  const H2=jogo('terraco',base,60,{ imprevistos:true, historia:true },false); let n=0; for(let i=0;i<300;i++){ delete H2.g.save.manut.sorteio; H2.g.sortear(60); if(H2.g.save.manut.sorteio.fiscal) n++; }
  ok(n===0,'CA13 (13): em 300 sorteios da noite, nenhum fiscal ('+n+')');
  const H3=jogo('terraco',base,60,{ imprevistos:true, historia:true },false), L3=H3.L; L3.DEV.on=true; L3.DEV.forca.fiscal='vem'; L3.DEV.forca.noite=true; H3.g.startDay(60);   // no modo dev livre a História (e a noite marcada) fica desligada
  ok(H3.g.noite && !H3.g.fiscal,'CA13 (13): forçado no modo dev, não vem'); L3.DEV.on=false; L3.DEV.forca={};
  const H4=jogo('terraco',base,59,{ imprevistos:true, historia:true },false); let m=0; for(let i=0;i<300;i++){ delete H4.g.save.manut.sorteio; H4.g.sortear(59); if(H4.g.save.manut.sorteio.fiscal) m++; }
  ok(m>0,'CA13 (13): num dia comum o fiscal segue vindo ('+m+' em 300)'); });

// ---------- CA14: os dois dedos e a mesa antes do Tonhão ----------
bloco('CA14',()=>{ const H=jogo('garagem',{},30), {g,els}=H, cv=els['c'];
  const ev=(tipo,id,x,y)=>cv.fire(tipo,{ preventDefault(){}, pointerId:id, pointerType:'touch', clientX:x, clientY:y });
  const tela=(x,y)=>[(x+g.cam)*960/1220,y];
  const grp=g.spawn({ type:'casal', color:0, av:true }); roda(g,6);
  const [gx,gy]=tela(grp.x,grp.y-20); ev('pointerdown',1,gx,gy); ev('pointermove',1,gx+40,gy-30);
  ok(g.drag && g.drag.g===grp && g.drag.moved,'CA14 (14): o dedo 1 arrasta o grupo');
  const d0=g.drag, t=g.tables.find(q=>q.open&&q.free&&q.seats>=grp.size);
  const [px,py]=tela(820,480); ev('pointerdown',2,px,py); ev('pointerup',2,px,py);
  ok(g.drag===d0 && grp.state==='queue','CA14 (14): o dedo 2 não solta o arrasto');
  const [tx,ty]=tela(t.cx,t.cy); ev('pointermove',1,tx,ty); ev('pointerup',1,tx,ty);
  ok(grp.table===t,'CA14 (14): o dedo 1 solta na mesa e o grupo senta');
  grp.setState('wantOrder'); g.bia.acts=[]; g.bia.hands=[]; g.sel=null;
  const [mx,my]=tela(t.cx,t.cy); ev('pointerdown',1,mx,my); ev('pointerup',1,mx,my);
  const [ox,oy]=tela(930,150); ev('pointerdown',1,ox,oy); ev('pointerup',1,ox,oy);
  ok(g.bia.acts.map(a=>a.type).join()==='table,order' && !(g.eggs.tonhao&&g.eggs.tonhao.n),'CA14 (14): mesa e logo o Tonhão: a Bia leva a comanda ('+g.bia.acts.map(a=>a.type).join()+')'); });

// ---------- CA15: o Turno sem fim não corta a equipe ----------
bloco('CA15',()=>{ const H=jogo('garagem',{ bank:100, corta:true, equipe:{ tonhao:4, joca:4, dani:3 } },30,null,false), {g}=H;
  Object.assign(g.save.equipe,{ jocaFora:false, camiFora:false, anselmoFora:false, liaFora:false }); const antes=JSON.stringify(g.save.equipe); g.startEndless(); g.begin();
  ok(g.mode==='semfim' && JSON.stringify(g.save.equipe)===antes,'CA15 (15): a equipe da campanha fica igual'); });

// ---------- CA16: o modo dev ----------
bloco('CA16',()=>{ const H=jogo('garagem',{},30), {g,L}=H; L.DEV.on=true;
  const aberto=()=>g.tables.length>0 && g.tables.every(t=>t.open) && g.groups.every(x=>!x.table||g.tables.includes(x.table));
  const passo=(nome,fn)=>{ g.startDay(30); H.els['btn-start'].fire('click'); g.schedule=[]; g.nextIdx=0; sentar(g,'casal'); g.pause(); fn(); ok(aberto(),'CA16 (16): pausado, '+nome+': toda mesa aberta e nenhum grupo em mesa que sumiu'); };
  passo('devNivel',()=>g.devNivel('dani',1)); passo('devLuxoTudo',()=>g.devLuxoTudo()); passo('devPonto',()=>g.devPonto('avenida'));
  g.devPonto('industrial'); g.up.tvs=true; g.up.fogaoInd=true; g.up.assento='banco'; g.save.equipe.tvs=2; g.devMelhorias(true);
  ok(g.up.tvs && g.up.fogaoInd && g.up.assento==='banco','CA16 (16): "Melhorias: Todas" mantém as TVs, o fogão industrial e o assento');
  g.devEquipe('max'); ok(g.save.equipe.anselmo===3,'CA16 (16): "Equipe: máximo" põe o Anselmo no nível 3 ('+g.save.equipe.anselmo+')');
  g.devEquipe('zero'); ok(g.save.equipe.anselmo===0,'CA16 (16): "zero" tira o Anselmo ('+g.save.equipe.anselmo+')');
  for(const n of [9,10,11]){ const sv=g.montaCap(n); ok(sv.equipe.cami===L.camiNivelCursos(sv) && sv.camiCursos.agil && sv.equipe.anselmo===2,'CA16 (16): capítulo '+n+': a Cami com o curso do nível 2 e o Anselmo no 2 (cami '+sv.equipe.cami+', anselmo '+sv.equipe.anselmo+')'); }
  const DC=L.DEV_CAPS; ok(DC.every(D=>{ const sv=g.montaCap(D.n); return !sv.equipe.cami || sv.equipe.cami===L.camiNivelCursos(sv); }),'CA16 (16): em todo DEV_CAPS, a Cami é o nível dos cursos');
  ok(g.devCapitulo(6)===true,'CA16 (16): pula para o capítulo 6'); g.devPonto('terraco'); g.devRecarrega();
  g.devDesfaz(); g.goShop(g.save.dia); g.devCapitulo(5); g.devDesfaz(); ok(g.shopNext===g.proxDia,'CA16 (16): "Desfazer o pulo" acerta o dia da lojinha ('+g.shopNext+' e '+g.proxDia+')');
  g.devPonto('garagem'); ok(JSON.parse(H.store.lcc2_save_dev).salao.ponto==='garagem','CA16 (16): devPonto grava o ponto');
  g.startDesafio('soBia'); g.begin(); g.pause(); g.devCapitulo(5); g.setState('menu'); ok(g.save.cap===5 && !g.desafio,'CA16 (16): pulo num Desafio volta antes ao save dev'); });

console.log('total='+total+' fails='+fails);
process.exit(fails?1:0);
