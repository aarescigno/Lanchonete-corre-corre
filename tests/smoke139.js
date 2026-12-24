// v12.14.3: a lojinha e os textos certos (etapa 24d). Spec: docs/spec-v12.14.3.md. CA1 a CA11.
const load=require('./harness.js'), fs=require('fs');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=(nome,fn)=>{ try{ fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const txt=n=>(n.textContent||'')+(n.children||[]).map(txt).join(' ');
const todos=(e,f,o)=>{ o=o||[]; if(f(e)) o.push(e); (e.children||[]).forEach(c=>todos(c,f,o)); return o; };
const ehItem=e=>(e.className||'').split(' ').indexOf('item')>=0;
const DIA={ garagem:20, industrial:35, avenida:50, terraco:65 };
const HIST={ histV:1, capV:5, v10:1, tonDeg:1, conversa:null, convCard:1, convDiv:1, convEnt:1, convPlanta:1, convExig:1, convQuit:1, convTeto:1, convSocorro:1, convCrit:1 };
const LIB={ confeitaria:2, joca:2, cami:2, anselmo:2, lia:2 };
const EQ={ tonhao:2, dani:2, joca:2, cami:1, anselmo:2, lia:1 };
const jogo=(ponto,extra)=>{ const H=load(), {g,L}=H; H.doc.createTextNode=t=>({textContent:String(t),children:[]});
  g.mode='carreira'; g.save=L.normSave(Object.assign({}, HIST, { cap:14, dia:DIA[ponto], maxDay:DIA[ponto], bank:99999, up:{ tenis:true }, equipe:Object.assign({},EQ), salao:{ ponto }, libera:Object.assign({},LIB), manual:[] }, extra||{}));
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(g.save.dia); return H; };
const GRUPO={ cardapio:'lanchonete', melhorias:'lanchonete', salao:'lanchonete', luxo:'lanchonete', manut:'lanchonete', divulga:'lanchonete', bia:'equipe', tonhao:'equipe', dani:'equipe', joca:'equipe', cami:'equipe', anselmo:'equipe', lia:'equipe', banco:'dinheiro', mudanca:'dinheiro', caixa:'dinheiro' };
const abre=(H,sec)=>{ H.L.setShopGrupo(GRUPO[sec]); H.L.setShopTab(sec); return H.els['shop-grid']; };
const cartoes=(H,sec)=>todos(abre(H,sec),ehItem);
const titulo=c=>(c.children.find(x=>x.tagName==='B')||{}).textContent||'';
const botoes=c=>todos(c,e=>e.tagName==='BUTTON' && !/(^| )qm/.test(e.className||''));
const fmtR=v=>'R$ '+v;

bloco('CA1',()=>{ const {L}=load(); const q=[];
  [L.DANI_CURSOS,L.JOCA_CURSOS].forEach(l=>l.filter(c=>c.nome==='Atendimento ao cliente'||c.nome==='Organização da cozinha').forEach(c=>q.push(c.preco)));
  ok(q.length===4 && q.every(p=>p===120),'CA1 (1): os quatro cursos custam 120 ('+q.join()+')'); });

bloco('CA2',()=>{ const H=jogo('industrial',{ cursos:{} }), card=cartoes(H,'cardapio').find(c=>/Vegetariano/.test(titulo(c)));
  ok(card && txt(card).indexOf('Empada de palmito pede o curso de Salgados assados.')>=0,'CA2 (2): o Vegetariano travado diz o prato e o curso: '+(card?txt(card):'sem cartão'));
  Object.keys(DIA).forEach(p=>{ const H=jogo(p,{ cursos:{} }), ruins=[];
    Object.keys(GRUPO).forEach(sec=>{ const grid=abre(H,sec);
      todos(grid,()=>true).forEach(e=>{ const s=[e.textContent,e.title,e.getAttribute&&e.getAttribute('aria-label')].join(' '); if(/undefined(?!\s*undefined\s*$)|NaN/.test([e.textContent||'',e.title||'',(e.getAttribute&&e.getAttribute('aria-label'))||''].join(' '))) ruins.push(sec+': '+s.slice(0,60)); }); });
    ['shop-folha','shop-limit','shop-livre','shop-ponto','shop-bank'].forEach(id=>{ if(/undefined|NaN/.test(H.els[id].textContent||'')) ruins.push(id); });
    ok(!ruins.length,'CA2 (2): '+p+': sem undefined nem NaN'+(ruins.length?' → '+ruins.slice(0,4).join(' | '):'')); }); });

bloco('CA3',()=>{ Object.keys(DIA).forEach(p=>{ const H=jogo(p), {g,L}=H; cartoes(H,'melhorias');
    const c=L.contasDia(g.tables,g.ponto), alug=g.ponto.aluguel||0, f=H.els['shop-folha'].textContent;
    ok(f.indexOf('contas '+fmtR(c))>=0,'CA3 (3): '+p+': rodapé "contas '+fmtR(c)+'" ('+f+')');
    const sal=txt(abre(H,'salao'));
    ok(sal.indexOf('Luz e gás: '+fmtR(c-alug)+' por dia (')>=0,'CA3 (3): '+p+': Salão "Luz e gás" sem o aluguel ('+fmtR(c-alug)+')');
    const contas=cartoes(H,'divulga').find(x=>/Contas do dia/.test(titulo(x)));
    const quer=alug?'Aluguel '+fmtR(alug)+' · luz e gás '+fmtR(c-alug)+' por dia':'Luz e gás: '+fmtR(c)+' por dia';
    ok(contas && txt(contas).indexOf(quer)>=0,'CA3 (3): '+p+': Contas do dia "'+quer+'"'); });
  const H=jogo('terraco',{ salao:{ ponto:'terraco' } }); const c=cartoes(H,'divulga').find(x=>/Contas do dia/.test(titulo(x)));
  ok(/Aluguel R\$ 1200 · luz e gás R\$ 42 por dia/.test(txt(c)),'CA3 (3): Terraço com o kit: '+txt(c)); });

bloco('CA4',()=>{ const q={ garagem:1, industrial:1, avenida:2, terraco:2 };
  Object.keys(q).forEach(p=>{ const H=jogo(p); ok(H.els['shop-limit'].textContent.indexOf('Cursos: '+q[p]+' por dia.')>=0,'CA4 (4): '+p+': '+H.els['shop-limit'].textContent); }); });

bloco('CA5',()=>{ const botao=(H,fn)=>{ const grid=H.doc.createElement('div'); H.L[fn](grid); return botoes(grid)[0]; };
  const H=jogo('terraco',{ equipe:{ tonhao:2 }, rosa:0 }), {g,L}=H;
  const p=L.ROSA.preco; g.save.bank=p-1; ok(botao(H,'buildRosa').disabled===true,'CA5 (5): molho com o caixa em preço − 1: apagado');
  g.save.bank=p; const b=botao(H,'buildRosa'); ok(!b.disabled,'CA5 (5): molho com o preço exato: aceso'); b.click(); b.click(); ok(!!g.save.rosa,'CA5 (5): e compra');
  const pb=g.barracaPreco(); g.save.bank=pb-1; ok(botao(H,'buildBarraca').disabled===true,'CA5 (5): barraca com preço − 1: apagada');
  g.save.bank=pb; ok(!botao(H,'buildBarraca').disabled,'CA5 (5): barraca com o preço exato: acesa');
  Object.defineProperty(g,'barracaVisivel',{ get:()=>true, configurable:true }); const bb=botao(H,'buildBarraca'); bb.click(); bb.click(); ok(g.save.barraca===g.shopNext,'CA5 (5): e monta'); });

bloco('CA6',()=>{ const msgs=H=>{ const com={}; Object.keys(GRUPO).forEach(sec=>{ const m=todos(abre(H,sec),e=>(e.className||'')==='cursomsg'); if(m.length) com[sec]=m.map(e=>e.textContent).join('|'); }); return Object.keys(com).sort().join(); };
  const H=jogo('avenida',{ cursos:{}, equipe:Object.assign({},EQ) }), {g,L}=H;
  const c=L.CURSOS.find(c=>L.cursoOk(c,g.ponto) && g.cursoProx(c.id));
  ok(g.buyCurso(c.id) && msgs(H)==='cardapio','CA6 (6): curso do Tonhão: aviso só no Cardápio ('+msgs(H)+')');
  const T=jogo('terraco',{ equipe:Object.assign({},EQ,{ lia:1 }) }); const lc=T.L.LIA_CURSOS.find(x=>x.item);
  T.g.save.liaCursos={}; lc.dep && (T.g.save.liaCursos[lc.dep]=1);
  ok(T.g.buyLiaCurso(lc.id) && msgs(T)==='cardapio,lia','CA6 (6): curso da Lia: na seção dela e no Cardápio ('+msgs(T)+')'); });

bloco('CA7',()=>{ const H=jogo('terraco',{ equipe:Object.assign({},EQ) }), {g,L}=H;
  const linha={ d:60, ok:true, fat:100, ingr:20, contas:50, folha:30, lucro:0, meta:10, saldo:1000, mel:0, sal:0 };
  g.save.caixa=[{ dev:120, devK:'cursos', saldo:1020 }, Object.assign({}, linha, { sal:-60 }), Object.assign({}, linha, { d:61, sal:0 })];
  const r=L.caixaResumo(g.save);
  ok(/Devolução dos cursos do Tonhão: \+120/.test(r),'CA7 (7): "dos cursos do Tonhão"');
  const para=r.split('\n').find(l=>/^Para onde foi/.test(l))||''; ok(para && !/ -\d/.test(para),'CA7 (7): nenhum valor negativo em Para onde foi: '+para);
  const nivel=sec=>{ const m=cartoes(H,sec).map(titulo).join(' ').match(/nível (\d+)/); return m&&m[1]; };
  [['dani','Dani'],['joca','Joca'],['cami','Cami'],['anselmo','Anselmo'],['lia','Lia']].forEach(([sec,nome])=>{ const n=nivel(sec); ok(n && r.indexOf(nome+' nível '+n)>=0,'CA7 (7): '+nome+' nível '+n+' igual ao cartão'); });
  g.save.equipe.dani=1; const r2=L.caixaResumo(g.save); ok(r2.indexOf('Dani aprendiz')>=0,'CA7 (7): Dani aprendiz'); });

bloco('CA8',()=>{ for(const lv of [2,3]){ const H=jogo('avenida',{ equipe:{ tonhao:2, joca:lv }, up:{ tenis:true, espresso:true }, jocaCursos:{ espresso:1 } }), {g}=H;
    g.save.equipe.jocaTasks=['lixo','recolher','lavar','suco']; g.up.espresso=true;
    const card=cartoes(H,'joca').find(c=>/^Joca/.test(titulo(c))), t=txt(card), m=t.match(/Tarefas \((\d+) de (\d+)\)/);
    const acesos=botoes(card).filter(b=>b.getAttribute('aria-pressed')==='true').length;
    ok(m && acesos===+m[1] && acesos===+m[2],'CA8 (8): Joca '+lv+' com espresso: '+acesos+' acesos, vagas '+(m&&m[2])); }
  const T=jogo('terraco',{ equipe:{ tonhao:3, dani:2, joca:2, cami:1 }, up:{ tenis:true, maquina:true } });
  const nomes=[]; ['dani','joca','cami'].forEach(sec=>cartoes(T,sec).forEach(c=>botoes(c).forEach(b=>nomes.push(b.textContent+'|'+(b.title||'')))));
  ok(!nomes.some(n=>/Marmita/i.test(n)),'CA8 (8): Terraço: nenhum botão de Marmita');
  const s=T.L.DANI_TASKS.find(d=>d.id==='suco'), dt=T.L.daniTaskDe(s,T.g.ponto);
  ok(dt.short==='Coquetel' && dt.name==='Levar o coquetel' && nomes.some(n=>/^Coquetel\|/.test(n)),'CA8 (8): a tarefa suco diz Coquetel');
  const E=T.L.testeTarefas?T.L.testeTarefas('terraco'):null;
  ok(!T.L.daniTaskOk('marmita',{},T.g.ponto),'CA8 (8): a marmita não vale no Terraço'+(E?' (teste: '+JSON.stringify(E).slice(0,80)+')':'')); });

bloco('CA9',()=>{ const src=fs.readFileSync(__dirname+'/game.js','utf8'), semCom=src.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|\s)\/\/[^\n]*/g,'$1');
  const ruins=semCom.split('\n').filter(l=>/\bEfood\b/.test(l)); ok(!ruins.length,'CA9 (9): nenhum "Efood" no texto do jogo'+(ruins.length?' → '+ruins[0].trim().slice(0,80):''));
  ['Na garagem você','Foi você que me ensinou','quem escreve é você'].forEach(s=>ok(semCom.indexOf(s)<0,'CA9 (9): sem "'+s+'"'));
  ['Pus a gente no eFood, o aplicativo de entrega.','O eFood fica com um pedaço, mas','Pedido no eFood!',"'eFood −'"," (eFood −",
   'Na garagem o senhor também não sabia pastel, tio, e aprendeu.','Foi o senhor que me ensinou.','Então quem escreve é o senhor, tio.',
   'O Bráulio veio jantar aqui ontem. Pediu o executivo.','Com alguém que faça o curso de barista, sai espresso daqui também.','Falta alguém aqui que faça o curso de confeitaria.','Pediram sobremesa de novo hoje, Bia...',
   'O drink demorou demais.','Esperava mais deste lugar.','Que tulipas lindas na entrada!','Vermelho vivo na entrada.','Fiquei um tempão na entrada.','A fila da entrada não andava.'].forEach(s=>ok(src.indexOf(s)>=0,'CA9 (9): está no jogo: '+s)); });

bloco('CA10',()=>{ const {L}=load(); const n=L.AVAL_CRIT.length, ruins=[];
  for(let i=0;i<4000;i++){ const r=[]; for(let k=0;k<n;k++) r.push(1+Math.floor(Math.random()*5));
    const c=L.avalComentario(r, false, i%3===0, 4, ['toalha','tulipa','anturio'], i%5===0, i%7===0, null, false); if(/calçada|lá fora/i.test(c)) ruins.push(c); }
  ok(!ruins.length,'CA10 (10): nível 4 sem "calçada" nem "lá fora"'+(ruins.length?' → '+ruins[0]:''));
  const H=jogo('avenida'), {g}=H; H.els['btn-shop-go']; g.startDay(g.save.dia); H.els['btn-start'].fire('click'); g.schedule=[{t:1e9,type:'estudante'}]; g.nextIdx=0;
  const com=[];
  for(let i=0;i<600;i++){ g.avals=[]; const grp=g.spawn({ type:'casal', color:0, vip:true, av:true }); grp.exigente=true; grp.hearts=1; grp.notaComida=1; grp.perdMesa=3; grp.perdFila=3; grp.avalia=true; grp.setState('wantBill'); g.avaliar(grp,0,0); if(g.avals[0]) com.push(g.avals[0].t); }
  const terr=com.filter(c=>/terraço/i.test(c)); ok(com.length>100 && !terr.length,'CA10 (10): na Avenida nenhum comentário com "terraço" ('+com.length+' avaliações, '+terr.length+')'); });

bloco('CA11',()=>{ const {L}=load(), sv={ equipe:{} }, ruins=[];
  for(const q of ['doce','cafe']) for(const curta of [false,true]) L.vontadeFalas(q,sv,curta).forEach(f=>{ if(f.q==='tonhao' && (/eu fizer o curso|eu resolvo|\bBi\b(?!a)/.test(f.s))) ruins.push(f.s); });
  ok(!ruins.length,'CA11 (11): sem o Joca e a Dani, o Tonhão não fala por eles'+(ruins.length?' → '+ruins.join(' | '):'')); });

console.log('smoke139: total = '+total+'  fails = '+fails);
