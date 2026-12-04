// v8, manutenção e imprevistos (fogão, geladeira e cafeteira se gastam; do dia 4 podem quebrar; chuva e feriado a partir do dia 3):
//   MANUT=sem    (padrão) imprevistos desligados (MANUT.on=false): os números de sempre
//   MANUT=com    liga os imprevistos e o jogador nunca revisa: cada rodada joga os dias 1 a 7 em sequência (o desgaste passa de um dia
//                para o outro, como na carreira) e mostra os dias de DIAS. Cada dia continua isolado nas demais coisas (melhorias, equipe, salão)
//   MANUT=cuida  liga os imprevistos e revisa tudo (revisarTudo) em toda lojinha, antes de cada dia; mostra o gasto com revisão
//   CONSERTO=1   o bot chama o técnico na hora quando o fogão quebra (CONSERTO=todos: também a geladeira e a cafeteira)
//   Mostra também, por dia: quebras (média por dia, por equipamento), chuva/feriado (% dos dias), revisão e conserto (R$ por dia)
//   e "revisão/lucro" (o que cuidar de tudo custa em relação ao lucro do dia). L.MANUT e L.CLIMA podem ser trocados em runtime:
//   MANUT_CFG='{"dia":4,"equip":{"fogao":{"base":3,"uso":0.3}}}'  CLIMA_CFG='{"chuva":{"chance":0.1}}'  (veja ajustaManut abaixo)
const NOITE=process.env.NOITE==='1';   // v10.10: NOITE=1 joga cada dia como a noite da estrela (cap. 14, Terraço): grupos × 1,3, metas × 1,2, o crítico e o Bráulio; o 'passou' vale para a meta da noite
const H=require('./harness.js')(NOITE||process.env.DESAFIO?{historia:true}:undefined); const {g,L}=H;
const MODO=process.env.MANUT||'sem';
if(!['sem','com','cuida'].includes(MODO)) throw new Error('MANUT=sem|com|cuida');
const bot=require('./bot.js')(g,L,{afiado:process.env.BOT==='afiado',conserto:process.env.CONSERTO==='todos'?'todos':!!process.env.CONSERTO});   // BOT=afiado: o jogador perfeito
L.MANUT.on=MODO!=='sem';
if(process.env.MANUT_CFG){ const c=JSON.parse(process.env.MANUT_CFG); const eq=c.equip; delete c.equip; Object.assign(L.MANUT,c); if(eq) for(const id in eq) Object.assign(L.manutOf(id),eq[id]); }
if(process.env.PONTO_CFG){ const c=JSON.parse(process.env.PONTO_CFG), P=L.PONTOS.find(p=>p.id===(process.env.PONTO_ALVO||process.env.PONTO||'industrial'))||L.PONTOS[1]; for(const k in c){ if(c[k]&&typeof c[k]==='object'&&!Array.isArray(c[k])) Object.assign(P[k],c[k]); else P[k]=c[k]; } }   // v9: PONTO_CFG='{"cardapio":1.3,"aluguel":100}' troca números do ponto em runtime (v9.1: o ponto de PONTO; padrão: a área industrial)
if(process.env.CURSO_AV_CFG) Object.assign(L.CURSO_AV,JSON.parse(process.env.CURSO_AV_CFG));   // v12.10.3: CURSO_AV_CFG='{"preco":1.25}' troca o preço e o caprichado do prato de curso avançado em runtime
if(process.env.TONHAO_CFG){ const c=JSON.parse(process.env.TONHAO_CFG); for(const k in c) Object.assign(L.STAFF.tonhao.levels[+k],c[k]); }   // v12.10.3: TONHAO_CFG='{"2":{"cook":0.8}}' troca números dos níveis do Tonhão em runtime (índice do nível)
if(process.env.MUSICA_CFG){ const c=JSON.parse(process.env.MUSICA_CFG); for(const k in c) Object.assign(L.TERRACO.musica[k],c[k]); }   // v10.5: MUSICA_CFG='{"1":{"effect":0.4}}' troca números da música em runtime (1 trio, 2 pianista)
if(process.env.COUVERT_CFG){ Object.assign(L.STAFF.couvert,JSON.parse(process.env.COUVERT_CFG)); }   // v10.5: COUVERT_CFG='{"effect":0.25}' troca números do couvert em runtime
if(process.env.EVENTOS_CFG){ const c=JSON.parse(process.env.EVENTOS_CFG), mescla=(a,b)=>{ for(const k in b){ if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]==='object') mescla(a[k],b[k]); else a[k]=b[k]; } }; mescla(L.EVENTOS,c); }   // v10.6: EVENTOS_CFG='{"jogo":{"groups":{"garagem":1.05}}}' troca números dos eventos em runtime
if(process.env.CLIMA_CFG){ const c=JSON.parse(process.env.CLIMA_CFG); for(const k in c) Object.assign(L.CLIMA[k],c[k]); }
if(process.env.NOITE_CFG) Object.assign(L.NOITE,JSON.parse(process.env.NOITE_CFG));   // v10.10: NOITE_CFG='{"cortes":[48,70,88]}' troca números da noite da estrela em runtime
const N=+process.argv[2]||20;
// v12: DESAFIO=soBia|semBravo|efood joga o desafio N vezes (startDesafio + o dia inteiro com o bot; BOT=afiado: o jogador perfeito) e mostra as medalhas.
//   Alvos (CA7 da spec-v12): com o bot comum, bronze ou mais em 40% a 70% das rodadas; com o afiado, a cond valendo em 30% ou mais. DESAFIO_CFG='{"meta":0.9}' troca o mod do desafio em runtime
if(process.env.DESAFIO){
  const D=L.DESAFIOS.find(x=>x.id===process.env.DESAFIO); if(!D) throw new Error('DESAFIO='+L.DESAFIOS.map(x=>x.id).join('|'));
  if(process.env.DESAFIO_CFG){ const c=JSON.parse(process.env.DESAFIO_CFG); if('semente' in c){ D.semente=c.semente; delete c.semente; } Object.assign(D.mod,c); }   // v12.3: 'semente' vai no item, não no mod (DESAFIO_CFG='{"semente":8102}')
  const res=[]; let lucro=0, lost=0, ret=0, meta=0, ent=0, tot=0;
  for(let k=0;k<N;k++){
    g.startDesafio(D.id); g.begin(); meta=g.day.meta;
    let st=0; while(g.state==='playing'&&st<30000){ bot(); g.update(0.05); st++; }
    if(g.state!=='desafiofim') throw new Error('o desafio não acabou em '+st+' passos');
    const r=g.desafioRes; res.push(r); lucro+=r.lucro; lost+=g.stats.lost; ret+=g.stats.lostBy.retirada;
    g.sairDesafio();
  }
  const pc=f=>Math.round(100*res.filter(f).length/N)+'%';
  console.log('DESAFIO',D.id,'| semente',D.semente,'| mod',JSON.stringify(D.mod),'| meta',meta,'| lucro médio',(lucro/N).toFixed(0),'| perdidos',(lost/N).toFixed(1),'(na retirada',(ret/N).toFixed(1)+')');
  console.log('DESAFIO',D.id,(process.env.BOT==='afiado'?'[afiado]':'[comum]'),'| bronze ou mais',pc(r=>r.medalha>=1),'| prata ou mais',pc(r=>r.medalha>=2),'| ouro',pc(r=>r.medalha>=3),'| meta batida',pc(r=>r.stars>=1),'| cond vale',pc(r=>!r.falhou),'| rodadas',N);
  process.exit(0);
}
// v12.2: TESTE=garagem|industrial|avenida|terraco joga a fase padrão do Teste de habilidade N vezes (startTeste + o dia inteiro com o bot; BOT=afiado: o jogador perfeito) e mostra, de cada número do relatório, a média e a faixa
//   (p10 a p90): % da meta, estrelas, perdidos, as 5 reações (a média de cada rodada; só das rodadas com caso), ações/min, toques perdidos, fila média e Bia parada. REL=1 imprime o relatório de cada rodada.
//   É o ponto de partida da 14b (o bot humano): os relatórios de gente colados no chat se comparam com estes (ferramentas/relatorios.py --bot)
if(process.env.TESTE){
  const T=L.TESTES.find(x=>x.id===process.env.TESTE); if(!T) throw new Error('TESTE='+L.TESTES.map(x=>x.id).join('|'));
  const num={ pct:[], est:[], perd:[], sentar:[], pedido:[], prato:[], conta:[], suja:[], acoes:[], toques:[], fila:[], parada:[] }, casos={ sentar:0, pedido:0, prato:0, conta:0, suja:0 };
  const med=a=>a.reduce((x,y)=>x+y,0)/a.length;
  for(let k=0;k<N;k++){
    g.startTeste(T.id,process.env.TESTE_EQ?JSON.parse(process.env.TESTE_EQ):undefined); g.begin();   // v12.4: TESTE_EQ='<json no formato da equipe guardada>' troca a equipe do bot (padrão: a da fase)
    let st=0; while(g.state==='playing'&&st<30000){ bot(); g.update(0.05); st++; }
    if(g.state!=='testefim') throw new Error('o teste não acabou em '+st+' passos');
    const m=g.tm, lucro=Math.round(g.lucro), min=m.t/60;
    num.pct.push(100*lucro/g.day.meta); num.est.push(g.estrelasDe(lucro)); num.perd.push(g.stats.lost);
    ['sentar','pedido','prato','conta','suja'].forEach(q=>{ if(m[q].length){ num[q].push(med(m[q])); casos[q]+=m[q].length; } });
    num.acoes.push(m.ac/min); num.toques.push(m.perd); num.fila.push(m.filaS/m.t); num.parada.push(100*m.par/m.t);
    if(process.env.REL) console.log(g.testeRel+'\n');
    g.sairDesafio();
  }
  const f=(a,c)=>{ if(!a.length) return '—'; const o=a.slice().sort((x,y)=>x-y), q=p=>o[Math.min(o.length-1,Math.floor(p*o.length))]; return med(a).toFixed(c)+' ('+q(0.1).toFixed(c)+' a '+q(0.9).toFixed(c)+')'; };
  console.log('TESTE',T.id,(process.env.BOT==='afiado'?'[afiado]':'[comum]'),'| rodadas',N);
  console.log('TESTE',T.id,'| % da meta',f(num.pct,0),'| estrelas',f(num.est,1),'| perdidos',f(num.perd,1));
  console.log('TESTE',T.id,'| reação em s (média, p10 a p90; rodadas com caso/'+N+'): sentar',f(num.sentar,1),'['+num.sentar.length+']','| pedido',f(num.pedido,1),'['+num.pedido.length+']','| prato',f(num.prato,1),'['+num.prato.length+']','| conta',f(num.conta,1),'['+num.conta.length+']','| mesa suja',f(num.suja,1),'['+num.suja.length+']');
  console.log('TESTE',T.id,'| ações/min',f(num.acoes,1),'| toques perdidos',f(num.toques,1),'| fila média',f(num.fila,2),'| Bia parada %',f(num.parada,0));
  process.exit(0);
}
// v9: PONTO=industrial joga os dias no ponto da área industrial (salão de 20 lugares, fogão industrial, TVs com anúncios, cadeirinhas; DIAS padrão 8,9,10)
const PONTO=process.env.PONTO||'garagem', IND=PONTO==='industrial', TE=PONTO==='terraco', AV=PONTO==='avenida'||TE;   /* v10: PONTO=terraco joga os dias 8 a 10 no Terraço Suíça (5 mesas de 4, fogão industrial, poltronas, couvert com taxa, o curso de restaurante, Tonhão nível 4; JOCA, ESPRESSO, CAMI, ANSELMO e GOURMET como na Avenida; AV vale para os dois pontos de cima) */ //   // v9.1: PONTO=avenida joga os dias no Restaurante na Avenida Brasil (24 lugares, fogão industrial, sofás, águas saborizadas, couvert com taxa e o curso de restaurante; DIAS padrão 8,9,10)
// EQUIPE='{"tonhao":1,"dani":1,"daniTasks":["pratos","lavar"]}' node balance.js 40
// EQUIPE=auto: a equipe que um jogador consegue pagar em cada dia (contratando aos poucos)
const COUVERT=process.env.COUVERT!=null?+process.env.COUVERT:1;   // v10.5 (PONTO=avenida): COUVERT=0|1 sem o couvert (com taxa) ou com (padrão 1, como sempre)
const FULL=TE?{tonhao:4,dani:4,daniTasks:['pratos','lavar','lixo']}:AV?(COUVERT?{tonhao:2,dani:4,daniTasks:['pratos','lavar','lixo'],couvert:true,taxa:true}:{tonhao:2,dani:4,daniTasks:['pratos','lavar','lixo']}):IND?{tonhao:2,dani:4,daniTasks:['pratos','lavar','lixo'],tvs:1}:{tonhao:2,dani:4,daniTasks:['pratos','lavar','lixo'],tv:true,som:true};   // na Garagem, TV e som no lugar do couvert (v7.4.3)
const AUTO={2:{},3:FULL,4:FULL,5:FULL,6:FULL,7:FULL};   // do dia 3 em diante o dinheiro acumulado já paga a equipe completa
const EQ0=process.env.EQUIPE==='auto'?null:(process.env.EQUIPE?JSON.parse(process.env.EQUIPE):{});
const eqFor0=n=>EQ0||AUTO[n]||(n>7?FULL:{});   // v8.3: do dia 8 em diante, a equipe completa
// v9.2: CONFEITARIA=1 liga o curso da Dani (os doces e a marmita "+ doce"; a Dani serve os doces); JOCA=2|3|4 contrata o Joca nesse nível (com ele, a Dani fica com cafezinho, doces e marmitas)
const CONF=process.env.CONFEITARIA==='1'||!!process.env.JOCA, JOCAN=+process.env.JOCA||0;
// v9.3 (PONTO=avenida) (v9.6: CAMI=3 liga o modo "Minhas mesas" com CAMI_MESAS=2 mesas (v9.6.1; antes 3); CAMI_MESAS=3 testa com 3): GOURMET=1 liga a Confeitaria gourmet (vitrine, R$ 16); ESPRESSO=1 liga o espresso do Joca (ele fica com o café fixo, o resto do básico nas vagas que sobram); CAMI=1|2 contrata a Cami nesse nível (ela fica com o básico)
const ALTA=process.env.ALTA==='1', LIAN=+process.env.LIA||0, LIA=LIAN>0;   // v10.2 (PONTO=terraco): ALTA=1 liga as Entradas finas e a Alta gastronomia (avançados) e a Alta confeitaria; LIA=1 contrata a Lia; v12.5: LIA=2|3 a põe no nível 2 (praça das entradas) ou 3 (com o risoto)
const GOURMET=process.env.GOURMET==='1', ESPRESSO=process.env.ESPRESSO==='1', CAMIN=+process.env.CAMI||0, ANSELMO=process.env.ANSELMO==='1', CAFESESP=process.env.CAFESESP==='1', AUTOR=process.env.AUTOR==='1';   // v10.3 (PONTO=terraco): CAMI=4 liga o curso de salão e o modo "Ajuda em tudo"; CAFESESP=1 os cafés especiais do Joca (com o espresso); AUTOR=1 a coquetelaria clássica e de autor do Anselmo (nível 3) e o carrinho
   // v9.5: ANSELMO=1 contrata o Anselmo (nível 2, drinks)
const MUSICA=process.env.MUSICA!=null?+process.env.MUSICA:2;   // v10.4 (PONTO=terraco): MUSICA=0|1|2 sem música, quarteto de cordas ou pianista (padrão 2) na equipe toda
const eqFor=n=>{ const e=Object.assign({},eqFor0(n)); if(TE&&LIA&&n>=3) e.lia=LIAN; if(TE&&MUSICA&&e.tonhao) e.musica=MUSICA; if(!(IND||AV)||!CONF||n<3) return e;
  if(JOCAN){ e.joca=JOCAN; e.jocaTasks=['lixo','pratos','lavar']; e.daniTasks=['cafe','doce','marmita']; } else e.daniTasks=['pratos','lavar','doce'];
  if(AV&&(ANSELMO||AUTOR)) e.anselmo=AUTOR&&TE?3:2;
  if(AV&&CAMIN){ e.cami=CAMIN; e.camiTasks=['lixo','pratos','lavar']; if(CAMIN===3) e.camiModo='mesas'; if(CAMIN>=4) e.camiModo='tudo'; } if(process.env.DANIT) e.daniTasks=process.env.DANIT.split(','); return e; };   // DANIT=pratos,lavar,lixo: as tarefas da Dani nesse teste
// ajuste rápido sem mexer em src/: INGRED='{"prato":0.7}' CONTAS='{"mesa":40}' node balance.js
if(process.env.MOVIMENTO) Object.assign(L.MOVIMENTO,JSON.parse(process.env.MOVIMENTO));   // MOVIMENTO='{"porLugar":0.04}'
if(process.env.CONTAS) Object.assign(L.CONTAS,JSON.parse(process.env.CONTAS));
if(process.env.INGRED) Object.assign(L.INGRED,JSON.parse(process.env.INGRED));
if(process.env.CARDAPIO){ const c=JSON.parse(process.env.CARDAPIO); for(const k in c){ const q=L.CARDAPIO[k].preco; if(c[k]&&typeof c[k]==='object') Object.assign(q,c[k]); else Object.keys(q).forEach(i=>{ q[i]=c[k]; }); } }   // v12.7: preco é por ponto; um número vale para todos os pontos, um objeto troca só os que ele diz   // v8.3.8: CARDAPIO='{"pf":25}' testa os preços dos pratos
if(process.env.MAIS) Object.assign(L.MAIS,JSON.parse(process.env.MAIS));   // v8.3.8: MAIS='{"cada":0.6}' testa o 2º pedido
if(process.env.GRUPOS){ const gr=JSON.parse(process.env.GRUPOS); for(const k in gr) L.DAYS[k-1].groups=gr[k]; }   // GRUPOS='{"1":5}': testa o movimento do dia
if(process.env.METAS){ const mt=JSON.parse(process.env.METAS); for(const k in mt) L.DAYS[k-1].meta=mt[k]; }   // METAS='{"3":420}': testa metas sem mexer em src/
// salão (v7.4): por padrão, o de quem compra móveis como o bot da carreira.js (kit de 10 lugares, +1 mesa de 2 por
// lojinha até 16); MOVEIS=kit fica no kit; MOVEIS='[2,2,4,4]' usa essas mesas todo dia (arrumação automática)
const MOV={1:[2,2,2,4],2:[2,2,2,4,2],3:[2,2,2,4,2,2],4:[2,2,2,2,2,2,4]};   // ([2,2,2,4,2,2,2] não cabia na arrumação automática e voltava ao kit)
const movFor=n=>TE&&!process.env.MOVEIS?[4,4,4,4,4]:AV&&!process.env.MOVEIS?[4,4,4,4,4,4]:IND&&!process.env.MOVEIS?[4,4,4,4,2,2]:process.env.MOVEIS==='kit'?MOV[1]:(process.env.MOVEIS?JSON.parse(process.env.MOVEIS):MOV[Math.min(n,4)]);
const order=process.env.ORDEM?process.env.ORDEM.split(','):['tenis','maquina','cafeteira','bandeja','ventilador','pratos'];   // ORDEM=pratos,tenis,...: ordem de compra das melhorias
const DIAS=process.env.DIAS?process.env.DIAS.split(',').map(Number):IND||AV?[8,9,10]:[1,2,3,4,5,6,7];   // DIAS=1,2: só esses dias (v8.3: DIAS=8,9,14 testa os dias da campanha)
const NMAX=Math.max(...DIAS);
// v8.6.9, cursos do Tonhão: CURSOS=bot (padrão) o dia d começa com as d−1 primeiras compras da ordem do bot (1 curso por lojinha);
// CURSOS=todos (os 4 básicos e todos os avançados); CURSOS=0 (nenhum: só PF e coxinha); CURSOS=chapa,pastel,... troca a ordem do bot
const CUR=process.env.CURSOS||'bot', BOTM=require('./bot.js'), ORD_CUR=!['bot','todos','0'].includes(CUR)?CUR.split(','):null;
// v12.10: os cursos são degraus por ponto: 'bot' começa o dia d com as d−1 primeiras compras do ponto jogado (os pontos de antes completos); 'todos' é todos os degraus até o ponto jogado
const cursosFor=n=>CUR==='0'?{}:CUR==='todos'?L.cursosAte(PONTO):BOTM.cursosApos(L,n-1,ORD_CUR||undefined,PONTO);
// v10.6: EVENTO=junina|jogo força o evento de bairro em todos os dias jogados (BARRACA=0: a festa junina sem a barraca; padrão: com); sem EVENTO, nada muda
const EVENTO=process.env.EVENTO||'', BARRACA=process.env.BARRACA!=='0'; if(EVENTO&&!['junina','jogo'].includes(EVENTO)) throw new Error('EVENTO=junina|jogo');
BOTM.eventos(g,L,{ off:!EVENTO, force:EVENTO });
const R={}; DIAS.forEach(n=>R[n]=[]);
// um dia de uma rodada; man: o estado de equipamentos que vem do dia anterior (null: tudo novo)
function jogaDia(n,man){
  g.up={}; g.save.up=g.up; order.slice(0,IND||AV?order.length:n-1).filter(id=>!(TE&&id==='maquina')).forEach(id=>g.up[id]=true);   // v10: no Terraço não há a água da espera
  if(process.env.BIA_NOVAS!=='0'){ if(IND||AV) g.up.luvas=true; if(AV){ g.up.bandejaG=g.up.pochete=g.up.amortece=true; g.up.corrida=g.up.tenis=true; } if(TE) g.up.gala=true; }   // v12.13: o bot compra as melhorias novas da Bia (BIA_NOVAS=0: sem elas, o antes da etapa 21a)
  if(process.env.LOJA_NOVAS!=='0'&&(IND||AV||TE)){ g.up.cardMesa=g.up.compactador=g.up.triturador=true; if(AV||TE) g.up.campainha=g.up.arcond=g.up.ventilador=true; if(TE) g.up.lavaLoucas=g.up.luzJantar=g.up.clima=true; }   // v12.13.1: o bot compra as melhorias novas da lanchonete (LOJA_NOVAS=0: sem elas, o antes da etapa 21b)
  if(IND){ g.up.fogaoInd=true; g.up.tvs=true; g.up.assento='cadeira'; }
  if(AV){ g.up.fogaoInd=true; g.up.assento=TE?'poltrona':'sofa'; }
  g.save.cursos=cursosFor(n);
  if(CONF&&(IND||AV)){ g.save.daniCursos.confCaseira=1; g.up.confCaseira=true; }   // v9.2
  if(AV&&GOURMET){ g.save.daniCursos.confCaseira=1; g.up.confCaseira=true; g.save.daniCursos.confGourmet=1; g.up.confGourmet=true; }   // v9.3
  if(AV&&(ESPRESSO||CAMIN||CAFESESP)){ g.save.jocaCursos.espresso=1; g.up.espresso=true; }
  if(TE&&CAFESESP){ g.save.jocaCursos.cafesEsp=1; g.up.cafesEsp=true; }   // v10.3
  if(TE&&AUTOR){ g.save.anselmoCursos.classica=1; g.save.anselmoCursos.autor=1; g.up.coqClassica=true; g.up.coqAutor=true; g.up.maquina=true; g.up.balcaoDrinks=true; }   // v10.3 (v12.13.3: o Terraço calibrado tinha 4 copos com a clássica: balcaoDrinks)
  if(AV&&process.env.FESTA==='1'){ g.save.anselmoCursos.festa=1; g.up.coqFesta=true; }   // v12.13.3: FESTA=1 liga a Coquetelaria de festa (Avenida e Terraço)
  if(AV&&process.env.BALCAO==='1') g.up.balcaoDrinks=true;   // v12.13.3: BALCAO=1 liga o Balcão de drinks maior
  if(TE&&LIAN>=2) g.save.liaCursos.praca=1; if(TE&&LIAN>=3) g.save.liaCursos.autor=1;   // v12.5: os cursos da Lia (os níveis 2 e 3)
  if(AV&&CAMIN>=2) g.save.camiCursos.agil=1;
  if(AV&&CAMIN>=3) g.save.camiCursos.mesa=1;
  if(TE&&CAMIN>=4) g.save.camiCursos.salao=1;   // v10.3
  if(TE&&CAMIN>=5) g.save.camiCursos.gerente=1;   // v10.8: CAMI=5 é a gerente de salão (organiza a fila)
  if(TE&&process.env.ROSA==='1') g.save.rosa=1;   // v10.8: ROSA=1 aprende o molho da Rosa (a Bia pega pétalas no vaso e põe nos pratos da casa; o bot.js faz a viagem)   // v9.6: CAMI=3 liga o modo "Minhas mesas"
  if(TE&&ALTA){ g.save.cursos.entradas={ terraco:2 }; g.save.cursos.alta={ terraco:2 }; g.save.daniCursos.confCaseira=1; g.save.daniCursos.confGourmet=1; g.save.daniCursos.confAlta=1; g.up.confCaseira=true; g.up.confGourmet=true; g.up.confAlta=true; }   // v10.2
  // v12.10: o curso de restaurante entra pela ordem do bot (7º cartão da Avenida)
  if(L.normSave){ g.save.equipe=L.normSave({equipe:eqFor(n),salao:{ponto:PONTO},up:IND?{tvs:true}:{}}).equipe; g.save.bank=1e6; if(!(EQ0&&EQ0.tonhao!=null)&&g.save.equipe.tonhao>0) g.save.equipe.tonhao=L.tonhaoNivelAlc(g.save.cursos,PONTO); }   // v12.10: a equipe cheia traz o Tonhão no nível que os cursos do ponto deixam (os 9 níveis; EQUIPE com tonhao fixa o nível)
  const LUXO_T=process.env.LUXO==='tudo', PN={garagem:1,industrial:2,avenida:3,terraco:4}[PONTO];   // v10.7: LUXO=tudo põe à mostra os enfeites do ponto (os 5 novos também), toalha em todas as mesas e os degraus de mesa do ponto (sem o assento nem a louça)
  const dec=process.env.DECOR==='tudo'||LUXO_T;   // v8.6.6: DECOR=tudo põe todos os enfeites à mostra e toalha em todas as mesas (o bot não compra decoração)
  g.save.decor=L.normDecor?L.normDecor(dec?Object.fromEntries(L.DECOR.filter(d=>!LUXO_T||L.decorCombina(d,PN)).map(d=>[d.id,1])):{}):{};
  g.save.moveis=L.normMoveis(LUXO_T?Object.fromEntries(L.MOVEIS.filter(m=>m.nivel<=PN).map(m=>[m.id,1])):{});
  g.save.salao=L.normSalao({ponto:PONTO,mesas:movFor(n).map((seats,c)=>({x:0,y:0,seats,c:c%4,t:dec?1:0}))});
  if(AV&&CAMIN===3){ const NM=+process.env.CAMI_MESAS||2, W=L.LAYOUT.STATIONS.order.ap; g.save.salao.mesas.map((m,i)=>[Math.hypot(m.x-W.x,m.y-W.y),i]).sort((a,b)=>a[0]-b[0]).slice(0,NM).forEach(q=>{ g.save.salao.mesas[q[1]].cami=1; }); }   // v9.6: CAMI_MESAS=2: quantas mesas (as mais perto da janela)
  if(L.salaoLugares(g.save.salao.mesas)!==movFor(n).reduce((x,y)=>x+y,0)) throw new Error('salão '+JSON.stringify(movFor(n))+' não cabe na arrumação automática (voltou ao kit)');
  g.save.divulga=process.env.DIV||'panfleto';   // DIV=boca|panfleto|redes (v9.0.2: o padrão do jogo é boca a boca; o bot escolhe panfletos)
  if(process.env.MULT){ const d=L.divulgaOf(g.save.divulga); d.groups=[+process.env.MULT,+process.env.MULT]; }   // MULT=0.7: fração fixa dos grupos do dia
  g.save.aval=[];   // v8.4: cada dia sem avaliações de antes (a nota não mexe no movimento; AVAL_MOV=1 liga, com a nota do dia anterior)
  if(process.env.AVAL_MOV&&jogaDia.av) g.save.aval=jogaDia.av.slice();
  g.save.manut=L.normManut(man); g.save.caixaPend={mel:0,sal:0,man:0}; delete g.save.manut.sorteio;
  g.save.barraca=EVENTO==='junina'&&BARRACA?n:0;   // v10.6: a barraca montada no dia da festa
  if(NOITE){ if(!TE) throw new Error('NOITE=1 pede PONTO=terraco'); g.save.histV=1; g.save.cap=14; g.save.guia=L.normGuia({ n:2, prox:0, v:[{ d:1, it:[2,2,2,1,1] },{ d:2, it:[2,2,2,1,1] }], noite:n }); }   // v10.10
  let rev=0;
  if(MODO==='cuida'&&n>=2){ const b0=g.save.bank; g.goShop(n); g.revisarTudo(); rev=b0-g.save.bank; }   // revisa na lojinha, antes do dia
  const b1=g.save.bank;
  g.startDay(n); g.begin();
  let st=0, oc=0, oc0=0; while(g.state==='playing'&&st<30000){ bot(); g.update(0.05); st++; if(g.clock>0&&g.aberto!==false){ oc0++; oc+=g.tables.filter(t=>t.open&&t.group).length/Math.max(1,g.tables.filter(t=>t.open).length); } }   // v10: ocup = fração média das mesas com grupo enquanto o relógio corre
  const r=g.result; r.brauFeliz=g.brauFeliz===true; r.rev=rev; r.ocup=oc0?oc/oc0:0; r.bankFim=g.save.bank; r.rodadas=g.stats.rodadas;
  jogaDia.av=g.save.aval.slice();
  if(process.env.DUMP) console.log('DUMP',n,r.money,r.lost,r.fat,r.aval&&r.aval.dia?r.aval.dia.nota.toFixed(2):'-',r.aval&&r.aval.geral?r.aval.geral.nota.toFixed(2):'-');   // v8.3.9: DUMP=1 lista lucro, perdidos e faturamento de cada dia jogado (v8.6.4: e a nota do Gúgou no dia e a geral)
  return r;
}
for(let k=0;k<N;k++){
  if(MODO==='sem'){ for(const n of DIAS) R[n].push(jogaDia(n,null)); }
  else { let man=null; for(let n=1;n<=NMAX;n++){ const r=jogaDia(n,man); man=Object.assign({},g.save.manut); if(R[n]) R[n].push(r); } }   // desgaste de um dia para o outro
}
const tot={rev:0,lucro:0,quebras:0,dias:0};
for(const n of DIAS){
  const res=R[n];
  const m=res.map(r=>r.money), mean=m.reduce((a,b)=>a+b,0)/N, d=NOITE?g.diaNoite(g.diaPonto(L.diaOf(n))):g.diaPonto(L.diaOf(n));   // v9: com as metas do ponto
  const avg=k=>(res.reduce((a,r)=>a+(r[k]||0),0)/N).toFixed(0);
  const pass=res.filter(r=>r.passed).length, exp=res.filter(r=>r.money>=d.expert).length;
  const so=m.slice().sort((a,b)=>a-b), q=f=>so[Math.min(so.length-1,Math.floor(f*so.length))];
  console.log('Dia',n+(d.semana?' ('+d.semana+')':''),'meta',d.meta,'exp',d.expert,'| media',mean.toFixed(0),'p10',q(0.1),'p90',q(0.9),'min',Math.min(...m),'max',Math.max(...m),'| passou',pass+'/'+N,'expert',exp+'/'+N,'3★',res.filter(r=>r.stars===3).length+'/'+N,'| perdidos',(res.reduce((a,r)=>a+r.lost,0)/N).toFixed(1),'lotado',(res.reduce((a,r)=>a+r.full,0)/N).toFixed(1),'| causas',['semMesa','comMesa','pedido','prato','conta','retirada'].map(k=>k+' '+(res.reduce((a,r)=>a+r.lostBy[k],0)/N).toFixed(1)).join(' '),'vip',(res.reduce((a,r)=>a+r.vipLost,0)/N).toFixed(1),'lotadoT',avg('lotadoT'),'ocup',(res.reduce((a,r)=>a+(r.ocup||0),0)/N*100).toFixed(0)+'%','grupos',avg('served'),'atraso',avg('atraso'),'zero',res.filter(r=>r.lost===0&&!r.full).length+'/'+N,'| fat',avg('fat'),'ingr',avg('custo'),'contas',avg('contas'),'folha',avg('paid'),'div',avg('div'),'suco da espera',avg('sucoEsp'),'| marmitas',(res.reduce((a,r)=>a+(r.marmitas||0),0)/N).toFixed(1),'efood',avg('efood'),'esfriou',(res.reduce((a,r)=>a+(r.esfriou||0),0)/N).toFixed(1),'sobra',(res.reduce((a,r)=>a+(r.sobra||0),0)/N).toFixed(1),...(TE?['rodadas',avg('rodadas')]:[]));   // v10.5.1
  if(NOITE){ const pt=res.map(r=>r.noite?r.noite.pts:0), es=k=>res.filter(r=>r.noite&&r.noite.est>=k).length; console.log('      NOITE | pontos do guia (média)',(pt.reduce((a,b)=>a+b,0)/N).toFixed(1),'| estrelas ≥1',es(1)+'/'+N,'≥2',es(2)+'/'+N,'3',es(3)+'/'+N,'| Bráulio feliz',res.filter(r=>r.brauFeliz).length+'/'+N); }
  { const av=res.filter(r=>r.aval&&r.aval.dia), cr=k=>(av.reduce((a,r)=>a+r.aval.dia.crit[k],0)/av.length).toFixed(2), nt=av.map(r=>r.aval.dia.nota).sort((a,b)=>a-b);   // v8.4: a nota do Gúgou no dia
    if(av.length) console.log('      Gúgou | nota do dia',(nt.reduce((a,b)=>a+b,0)/nt.length).toFixed(2),'p10',nt[Math.floor(nt.length*0.1)].toFixed(2),'p90',nt[Math.floor(nt.length*0.9)].toFixed(2),'|',L.AVAL_CRIT.map((c,k)=>c.id+' '+cr(k)).join(' '),'| avaliações',(av.reduce((a,r)=>a+r.aval.dia.n,0)/av.length).toFixed(1)); }
  if(MODO!=='sem'){
    const qb=id=>(res.reduce((a,r)=>a+r.quebras.filter(x=>x.id===id).length,0)/N).toFixed(2);
    const qt=res.reduce((a,r)=>a+r.quebras.length,0)/N, rev=res.reduce((a,r)=>a+r.rev,0)/N, con=res.reduce((a,r)=>a+r.conserto,0)/N;
    console.log('      imprevistos | quebras/dia',qt.toFixed(2),'(fogão',qb('fogao'),'geladeira',qb('geladeira'),'cafeteira',qb('cafeteira')+')','dias com quebra',res.filter(r=>r.quebras.length).length+'/'+N,'| chuva',res.filter(r=>r.clima==='chuva').length+'/'+N,'feriado',res.filter(r=>r.clima==='feriado').length+'/'+N,'| revisão R$',rev.toFixed(0),'('+(mean>0?(rev/mean*100).toFixed(0):'-')+'% do lucro)','conserto R$',con.toFixed(0),'| estado médio no fim: fogão',(100*res.reduce((a,r)=>a+r.manut.fogao,0)/N).toFixed(0)+'% geladeira',(100*res.reduce((a,r)=>a+r.manut.geladeira,0)/N).toFixed(0)+'% cafeteira',(100*res.reduce((a,r)=>a+r.manut.cafeteira,0)/N).toFixed(0)+'%');
    if(n>=3){ tot.rev+=rev; tot.lucro+=mean; tot.quebras+=n>=L.MANUT.dia?qt:0; tot.dias+=n>=L.MANUT.dia?1:0; }
  }
}
if(MODO!=='sem'&&tot.dias) console.log('RESUMO',MODO,'| dias 3 a '+NMAX+': revisão =',(tot.rev/tot.lucro*100).toFixed(1)+'% do lucro médio | quebras/dia (dias '+L.MANUT.dia+' a '+NMAX+') =',(tot.quebras/tot.dias).toFixed(2),'(1 a cada',(tot.dias/tot.quebras).toFixed(1),'dias)');
