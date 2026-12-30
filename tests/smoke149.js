// v12.15.5: as falas seguem a situação do jogo (etapa 30). Spec: docs/spec-v12.15.5.md. CA1 a CA11.
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=(nome,fn)=>{ try{ fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const jogo=(o)=>{ const H=load(Object.assign({ historia:true },o||{})); H.doc.createTextNode=t=>({textContent:String(t),children:[]}); return H; };
const avals=(v,n)=>Array.from({length:n||10},()=>[v,v,v,v,v]);
const save=(H,o)=>{ const {g,L}=H; g.save=L.normSave(Object.assign({ histV:1, capV:6, cap:1, dia:5, maxDay:5, bank:3000, convCard:1, convDiv:1, convEnt:1, convPlanta:1, conversa:null },o||{})); if(o&&o.aval) g.save.aval=o.aval.map(r=>r.slice()); g.up=g.save.up; g.salvo=null; g.tablesKey=''; g.buildTables(); return g.save; };
const textos=H=>H.g.conversa?H.g.conversa.falas.map(f=>f.s):[];
const acha=(H,L,cap,quando)=>{ H.g.conversa=null; L.falar(quando,()=>{}); return H.g.conversa.falas; };
// passa todas as conversas de um fluxoHistoria, devolvendo a lista de falas de cada uma
const fluxo=H=>{ const {g,L}=H, vistas=[]; let fim=0; L.fluxoHistoria(()=>{ fim++; }); for(let i=0;i<30&&g.conversa;i++){ vistas.push(g.conversa.falas.map(f=>f.s)); g.conversa.pular(); } return { vistas, fim }; };
const tem=(falas,s)=>falas.some(f=>(f.s||f)===s);

bloco('CA1',()=>{ const H=jogo(), {g,L}=H;
  const casos=[[2,'depois',i=>'O Gúgou subiu, tio! Já tá em '+i+'.'],[8,'depois',i=>'Nota '+i+', e o dinheiro da mudança guardado!'],[11,'depois',i=>'Nota '+i+', tio! No Terraço Suíça!']];
  [[4.8,'4,8'],[4.5,'4,5']].forEach(([v,t])=>{
    casos.forEach(([cap,q,fr])=>{ save(H,{ cap, aval:avals(v), salao:{ ponto:cap>8?'terraco':cap>5?'avenida':'garagem' } }); const falas=acha(H,L,cap,q);
      const i=falas.findIndex(f=>f.s===fr(t)); ok(i>=0,'CA1 cap. '+cap+' com '+t+': "'+fr(t)+'" ('+falas.map(f=>f.s).join(' / ')+')');
      if(i>=0){ g.conversa.i=i; ok(g.conversa.texto().includes(fr(t)),'CA1 cap. '+cap+': o leitor de tela diz a nota');
        const txt=[]; H.ctx.fillText=s=>txt.push(String(s)); H.ctx.measureText=s=>({width:String(s).length*9}); g.conversa.t=1; L.drawConversa(H.ctx,g,g.conversa); ok(txt.join(' ').includes(t),'CA1 cap. '+cap+': o balão diz '+t); } });
    save(H,{ cap:3, aval:avals(v) }); g.conversa=null; L.falar(L.HIST_TETO.falas,()=>{}); ok(tem(g.conversa.falas,'Bi, olha o Gúgou! Nota '+t+'!'),'CA1 HIST_TETO com '+t); });
});

// todas as versões (A e B) de todas as conversas, como o modo dev as lista
const versoes=L=>L.devCenas().filter(c=>!c.ab).map(c=>({ rot:c.rot, falas:c.falas, b:!!c.b }));
bloco('CA2',()=>{ const H=jogo(), {g,L}=H; let n=0; const ruins=[];
  [avals(4.2), []].forEach(a=>{ const sv=save(H,{ aval:a }); versoes(L).concat([{rot:'vontade', falas:L.vontadeFalas('doce',sv,false), b:false}]).forEach(c=>{ L.falasDoEstado(c.falas,c.b,sv).forEach(f=>{ n++; if(/[{}]/.test(f.s+(f.nota||''))) ruins.push(c.rot+': '+f.s); }); }); });
  ok(n>300 && !ruins.length,'CA2: '+n+' falas sem "{" '+ruins.slice(0,3).join(' | ')); });

const todasFalas=L=>{ const out=[], visto=new Set(); const anda=o=>{ if(!o||typeof o!=='object'||visto.has(o)) return; visto.add(o); if(typeof o.q==='string'&&typeof o.s==='string') out.push(o); Object.keys(o).forEach(k=>{ if(k!=='reclama') anda(o[k]); }); };
  Object.keys(L).filter(k=>/^HIST/.test(k)||k==='LIBERA'||k==='ARCO').forEach(k=>anda(L[k])); return out; };
bloco('CA3',()=>{ const {L}=jogo(); const fs=todasFalas(L), ruins=[];
  fs.forEach(f=>[f.s,f.s2,f.nota,f.b&&f.b.s,f.b&&f.b.nota].forEach(t=>{ if(t&&(/R\$/.test(t)||/\d,\d/.test(t))) ruins.push(t); }));
  ok(fs.length>300 && !ruins.length,'CA3: '+fs.length+' falas sem R$ nem nota escrita '+ruins.slice(0,3).join(' | ')); });

bloco('CA4',()=>{ const {L}=jogo();
  const H=L.HISTORIA, F=(n,q,i)=>H[n-1][q][i], A=id=>L.ARCO.find(a=>a.id===id), Lb=id=>L.liberaOf(id);
  const t=(f,s,m)=>ok(f&&f.s===s,'CA4 '+m+': '+(f&&f.s));
  t(F(2,'depois',1),'O Gúgou subiu, tio! Já tá em {nota}.','cap. 2');
  t(F(3,'depois',0),'Reforma quitada e o dinheiro da mudança guardado. Fui eu que juntei, tio!','cap. 3');
  t(F(5,'depois',0),'Juntei o dinheiro da mudança, tio! Agora é a Avenida Brasil.','cap. 5');
  t(F(8,'depois',0),'Nota {nota}, e o dinheiro da mudança guardado!','cap. 8');
  t(F(11,'depois',0),'Nota {nota}, tio! No Terraço Suíça!','cap. 11');
  ok([F(2,'depois',1).n0,F(8,'depois',0).n0,F(11,'depois',0).n0,L.HIST_TETO.falas[0].n0].join()==='2.4,3.9,4.5,2.7','CA4 os n0');
  t(L.HIST_TETO.falas[0],'Bi, olha o Gúgou! Nota {nota}!','teto');
  t(F(4,'antes',0),'Olha só, mãe: aqui cabem vinte lugares!','cap. 4'); ok(F(4,'antes',0).nota==='segurando a foto da mãe','CA4 cap. 4 rubrica');
  t(F(5,'antes',2),'E eu tô de olho na nota. Com ela boa, a gente vai pra Avenida Brasil.','cap. 5 antes');
  t(F(6,'antes',4),'E as nossas coisinhas da garagem?','cap. 6'); ok(F(6,'antes',4).nota==='olhando as caixas da mudança','CA4 cap. 6 rubrica');
  t(F(7,'depois',3),'Agora é cuidar da nota.','cap. 7 depois');
  ok(F(9,'antes',4).nota==='olhando a foto da mãe' && F(9,'antes',4).s==='Obrigada por me trazer até aqui, mãe. Daqui eu levo.','CA4 cap. 9 rubrica');
  t(L.HIST_QUITOU.falas[0],'A reforma tá paga, tio! Não devo mais nada ao banco.','quitou');
  t(L.HIST_ENTREGA.falas[0],'Tio, que história é essa de motoqueiro vindo buscar marmita?','entrega 1');
  t(L.HIST_ENTREGA.falas[2],'E o moço vai esperar em pé no balcão? Se a gente demorar, ele vai embora bravo...','entrega 3');
  t(Lb('bia').falas[0],'Tio, eu corro pra lá e pra cá e não dou conta.','cartão bia');
  t(Lb('melhorias').falas[0],'Tio, quem espera lá fora não tem nem um copo d\'água.','cartão melhorias');
  t(Lb('salao').falas[0],'Tio, família grande só cabe numa mesa: a de quatro.','cartão salão');
  t(A('cozinhaNova2').falas[4],'Na garagem o senhor também começou do zero, tio. Tem curso no Cardápio da lojinha.','cozinhaNova2');
  t(A('cozinhaNova3').falas[0],'Coifa, forno de restaurante... Panqueca, Bia? Eu sou de PF.','cozinhaNova3 1');
  t(A('cozinhaNova3').falas[1],'Então faz panqueca do jeito que faz PF: no capricho. Deixa comigo.','cozinhaNova3 2');
  t(A('camiPressa').falas[0],'Cami, a mesa dos vovós reclamou que o prato chegou antes de eles tirarem o casaco.','camiPressa');
  const B=(f,s,q,m)=>ok(f&&f.b&&f.b.s===s&&(!q||Object.keys(q).every(k=>f.b[k]===q[k])),'CA4 B '+m+': '+(f&&f.b&&f.b.s));
  B(F(3,'antes',2),'Lugar maior? A gente acabou de pagar a reforma...',null,'cap. 3 Bia'); B(F(3,'antes',3),'E pagou. Agora junta pra mudança.',null,'cap. 3 Tonhão');
  t(F(7,'antes',0),'Olha o tamanho desse salão. Preciso de mais gente, tio.','cap. 7 A1'); B(F(7,'antes',0),'Olha o tamanho desse salão. Com a Cami, dá pra cuidar de todo mundo.',null,'cap. 7 B1');
  t(F(7,'antes',1),'Dizem que tem uma garçonete de rodízio procurando serviço por aqui.','cap. 7 A2'); B(F(7,'antes',1),'Garçonete de rodízio. Essa não cansa.',null,'cap. 7 B2');
  t(F(7,'antes',2),'Então eu chamo. E VIP nenhum sai daqui de cara feia.','cap. 7 A3'); B(F(7,'antes',2),'E VIP nenhum sai daqui de cara feia.',null,'cap. 7 B3');
  ok(!F(7,'antes',3).b,'CA4 cap. 7: a Dani igual nas duas');
  B(F(9,'depois',2),'Hoje uma mesa bateu palma pra gente!',null,'cap. 9');
  B(F(13,'depois',1),'E nem todo mundo saiu feliz.',{e:'insegura'},'cap. 13 Cami'); B(F(13,'depois',2),'Mas ninguém largou o seu canto. Obrigada, gente.',{e:'firme'},'cap. 13 Bia');
  B(F(14,'depois',0),'Eu saí sem me despedir. Mas esse cheiro... é o molho da Rosa.',{e:'insegura',nota:'voltando até a porta'},'cap. 14');
  B(L.HIST_NOTA.falas[0],'Eu me esforcei tanto hoje, tio... e não saiu como eu queria. Por quê?',{nota:'olhando as estrelas do dia'},'nota Bia'); B(L.HIST_NOTA.falas[1],'É a vida, Bia. Nem todo dia sai redondo.',null,'nota Tonhão');
  B(L.HIST_CRITICO.falas[0],'Bi! Aquele freguês que saiu de cara fechada... ele tinha um caderninho!',null,'crítico Dani'); B(L.HIST_CRITICO.falas[1],'Logo ele! Da próxima vez, ele sai sorrindo.',{e:'firme'},'crítico Bia');
  B(A('desanimo').falas[0],'Hoje foi bom, tio... Mas e se eu não for como a mãe?',null,'desânimo 1'); B(A('desanimo').falas[1],'Peguei dívida, e todo mundo conta comigo. E se amanhã der tudo errado?',null,'desânimo 2');
  B(Lb('luxo').falas[0],'Tio, a plantinha da dona Cida alegrou a entrada!',null,'luxo');
  B(A('roda').falas[0],'Antes da próxima noite da estrela, eu quero dizer uma coisa a vocês.',null,'roda'); });

const dia=(o)=>Object.assign({d:1,fat:0,ingr:0,contas:0,folha:0,div:0,lucro:0,meta:0,ok:false,perd:0,mel:0,sal:0,man:0,saldo:0},o||{});
bloco('CA5',()=>{ const H=jogo(), {L}=H, C=L.HISTORIA, A=id=>L.ARCO.find(a=>a.id===id);
  const it=n=>({ d:1, it:n }), G=(v,extra)=>Object.assign({ v, ult:0, bol:null },extra||{});
  const casos=[
    ['cap. 3', C[2].antesB, { emp:{resto:0} }, { emp:{resto:100} }],
    ['cap. 7 (libera)', C[6].antesB, { libera:{cami:'pend'}, equipe:{cami:0} }, { libera:{cami:0}, equipe:{cami:0} }],
    ['cap. 7 (equipe)', C[6].antesB, { libera:{cami:0}, equipe:{cami:1} }, {}],
    ['cap. 9', C[8].depoisB, { daniCursos:{} }, { daniCursos:{confCaseira:1} }],
    ['cap. 13 (ficha)', C[12].depoisB, { guia:G([it([1,1,1,1,1]),it([0,0,0,0,0])]), caixa:[dia({st:3})] }, { guia:G([it([1,1,1,1,1]),it([1,0,0,0,0])]), caixa:[dia({st:3})] }],
    ['cap. 13 (estrelas)', C[12].depoisB, { caixa:[dia({st:0}),dia({dev:50})] }, { caixa:[dia({st:1})] }],
    ['cap. 14', C[13].depoisB, { guia:G([],{bol:[1,1,1,1,1,0]}) }, { guia:G([],{bol:[0,0,0,0,0,1]}) }],
    ['nota (perd)', L.HIST_NOTA.qualB, { caixa:[dia({perd:0})] }, { caixa:[dia({perd:1})] }],
    ['nota (av)', L.HIST_NOTA.qualB, { caixa:[dia({av:21})] }, { caixa:[dia({av:20})] }],
    ['crítico', L.HIST_CRITICO.qualB, { guia:G([it([0,0,0,0,0])]) }, { guia:G([it([0,1,0,0,0])]) }],
    ['desânimo 2', A('desanimo').qualB, { caixa:[dia({st:2})] }, { caixa:[dia({st:1})] }],
    ['desânimo 3', A('desanimo').qualB, { caixa:[dia({st:3}),dia({dev:9})] }, { caixa:[dia({st:0})] }],
    ['luxo', L.liberaOf('luxo').qualB, { avalCom:[{t:'Que calor!'}] }, { avalCom:[{t:'Que plantinha bonita!'}] }],
    ['roda', A('roda').qualB, { guia:G([],{ult:5}) }, { guia:G([],{ult:0}) }]];
  const base=()=>({ emp:{resto:100}, libera:{cami:0}, equipe:{}, daniCursos:{}, guia:null, caixa:[], avalCom:[] });
  casos.forEach(([nome,f,sim,nao])=>{ ok(!!f,'CA5 '+nome+': tem condição'); if(!f) return; ok(!!f(Object.assign(base(),sim)),'CA5 '+nome+': B'); ok(!f(Object.assign(base(),nao)),'CA5 '+nome+': A'); });
  const vazio={ emp:{resto:100}, libera:{cami:0}, equipe:{}, daniCursos:{confCaseira:1}, avalCom:[{t:'plantinha'}] };
  [C[12].depoisB,C[13].depoisB,L.HIST_NOTA.qualB,L.HIST_CRITICO.qualB,A('desanimo').qualB,A('roda').qualB].forEach((f,i)=>ok(!f(vazio),'CA5 save sem caixa, guia e bol cai na A ('+i+')'));
  ok(!C[13].depoisB({ guia:{ v:[], bol:null } }),'CA5 guia sem bol cai na A'); });

// joga o dia com o faturamento pedido
const joga=(H,n,fat)=>{ const {g,els}=H; g.startDay(n); els['btn-start'].fire('click'); g.schedule=[]; g.nextIdx=0; g.money=fat||0; g.custo=0; g.finishDay(); };
bloco('CA6',()=>{ const H=jogo({ notaBaixa:true }), {g}=H; save(H,{ cap:2, dia:4, maxDay:4, aval:avals(4), bank:500 });
  joga(H,4,0); ok(g.result.stars<=2 && g.save.conversa==='depois' && g.save.convNota===0,'CA6 o dia do capítulo não deixa a nota pendente ('+g.result.stars+' estrelas, convNota '+g.save.convNota+')');
  g.avancaCap(); g.save.conversa=null; g.save.bank=500; joga(H,5,0); ok(g.save.convNota==='pend','CA6 no dia fraco seguinte fica pendente ('+g.save.convNota+')'); });

bloco('CA7',()=>{ const H=jogo(), {g,L}=H; save(H,{ cap:2, dia:8, maxDay:8, aval:avals(3), emp:{ resto:0 } });
  g.avancaCap(); ok(g.save.cap===3 && g.save.convQuit===1,'CA7 cap. 3 começa quitado: convQuit 1 ('+g.save.convQuit+')');
  const r=fluxo(H); ok(r.vistas.length && r.vistas[0].includes('Lugar maior? A gente acabou de pagar a reforma...') && r.vistas[0].includes('E pagou. Agora junta pra mudança.'),'CA7 toca a versão B do cap. 3');
  g.save.conversa=null; joga(H,9,0); ok(g.save.convQuit===1,'CA7 HIST_QUITOU não fica pendente');
  save(H,{ cap:2, dia:8, maxDay:8, emp:{ resto:500, amort:100, j:0.01, ini:2, ref:true } }); g.avancaCap(); ok(g.save.convQuit===0,'CA7 com dívida, convQuit segue 0'); });

const R0='Antes da noite da estrela, eu quero dizer uma coisa a vocês.', RB='Antes da próxima noite da estrela, eu quero dizer uma coisa a vocês.';
const guia=o=>Object.assign({ n:2, prox:0, v:[{d:1,it:[1,1,1,1,1]},{d:2,it:[1,1,1,1,1]}], noite:0, ult:0, est:0, rec:0, bol:null, convRec:1, ver:0, visto:0 },o||{});
const T={ salao:{ ponto:'terraco' }, dia:70, maxDay:70 };
bloco('CA8',()=>{ const H=jogo(), {g,L}=H; save(H,Object.assign({ cap:13, conversa:'depois', guia:guia() },T));
  const r=fluxo(H), i=r.vistas.findIndex(v=>v.includes(R0)); ok(i===2 && r.vistas[1].includes('O crítico vem de cara limpa. E o Bráulio reservou uma mesa.'),'CA8 a roda logo depois do antes do cap. 14 ('+i+')');
  ok(g.save.arco.roda===1 && fluxo(H).vistas.every(v=>!v.includes(R0)),'CA8 uma vez só');
  save(H,Object.assign({ cap:14, conversa:'antes', guia:guia(), convNota:'pend', convExig:'pend' },T)); const r2=fluxo(H); ok(r2.vistas.length===4 && r2.fim===1,'CA8 a roda não conta no limite de 2 ('+r2.vistas.length+')');
  save(H,Object.assign({ cap:14, conversa:'depois', guia:guia({ est:1, ult:69, visto:1 }) },T)); const r3=fluxo(H); ok(g.save.arco.roda===1 && r3.vistas.every(v=>!v.includes(R0)&&!v.includes(RB)),'CA8 com estrela, fechar o cap. 14 marca a roda como vista');
  const q=L.ARCO.find(a=>a.id==='roda').quando; ok(q({ cap:14, guia:null }) && q({ cap:14, guia:guia({ult:5}) }) && !q({ cap:14, guia:guia({est:1}) }) && !q({ cap:15, guia:null }),'CA8 no fim do dia, só no cap. 14 sem estrela');
  save(H,Object.assign({ cap:15, guia:guia({ est:1, visto:1 }), arco:{ roda:'pend' } },T)); Object.keys(g.save.arco).forEach(k=>{ g.save.arco[k]=k==='roda'?'pend':1; }); ok(fluxo(H).vistas.length===0,'CA8 pendente depois do final não toca');
  save(H,Object.assign({ cap:14, guia:guia({ ult:69 }) },T)); Object.keys(g.save.arco).forEach(k=>{ g.save.arco[k]=k==='roda'?'pend':1; }); const r4=fluxo(H); ok(r4.vistas.length===1 && r4.vistas[0].includes(RB),'CA8 noite sem estrela: toca a versão B'); });

bloco('CA9',()=>{ const H=jogo(), {g,L}=H; save(H,{ cap:3 }); g.setState('menu'); const cenas=L.devCenas();
  const comB=[]; L.HISTORIA.forEach(c=>['antes','depois'].forEach(q=>{ if(c[q].some(f=>f.b)) comB.push('Cap. '+c.cap+', '+q); }));
  const rot=cenas.filter(c=>/\(outra versão\)/.test(c.rot)).map(c=>c.rot);
  ok(comB.length===5 && comB.every(r=>rot.includes(r+' (outra versão)')),'CA9 os capítulos com B ('+comB.length+')');
  ['Nota baixa','crítico','Cartão: luxo','Arco: desanimo','Arco: roda'].forEach(n=>ok(rot.some(r=>r.includes(n)),'CA9 lista a outra versão: '+n));
  const antes=JSON.stringify(g.save);
  const toca=nome=>{ const i=cenas.findIndex(c=>c.rot===nome); g.conversa=null; L.devAssistir(i); const t=textos(H); g.conversa&&g.conversa.pular(); return t; };
  ok(toca('Cap. 3, antes').includes('Lugar maior? A gente mal paga a reforma...'),'CA9 a versão A, sem olhar o save');
  ok(toca('Cap. 3, antes (outra versão)').includes('Lugar maior? A gente acabou de pagar a reforma...'),'CA9 a versão B');
  ok(toca('Cap. 11, depois').includes('Nota 4,5, tio! No Terraço Suíça!'),'CA9 sem nota no save, vale o n0');
  ok(JSON.stringify(g.save)===antes,'CA9 o save não muda'); });

bloco('CA10',()=>{ const nota=(so)=>{ const H=jogo({ imprevistos:true }), {g,els}=H; save(H,{ cap:4, dia:14, maxDay:14, salao:{ ponto:'garagem' } }); g.save.efoodNota=1; g.save.manut.sorteio=Object.assign({ d:14, clima:'', ev:'', quebra:[] },so); g.startDay(14); return { n:els['intro-note'].textContent, m:els['intro-manut'].textContent, t:els['intro-title'].textContent }; };
  const chuva=nota({ clima:'chuva' }); ok(!/casa cheia/.test(chuva.n) && /Dia de chuva/.test(chuva.m) && /Sábado/.test(chuva.t),'CA10 sábado com chuva: só o aviso da chuva ("'+chuva.n+'")');
  const festa=nota({ ev:'junina' }); ok(!/casa cheia/.test(festa.n) && /Festa junina/.test(festa.m),'CA10 sábado com festa junina');
  const comum=nota({}); ok(comum.n.includes('Sábado: casa cheia!'),'CA10 sábado comum ("'+comum.n+'")'); });

bloco('CA11',()=>{ const H=jogo({ rm:true }), {g,L}=H; const sv=save(H,{ aval:avals(4.8) });
  H.ctx.measureText=function(s){ const m=/(\d+)px/.exec(this.font||''); return { width:String(s).length*(m?+m[1]:16)*0.52 }; };
  const ruins=[]; let n=0;
  versoes(L).forEach(c=>L.falasDoEstado(c.falas,c.b,sv).forEach(f=>{ n++; const conv={ fala:f, falas:[f], entra:1 }; L.drawConversa(H.ctx,g,conv); const cx=conv.caixa;
    H.ctx.font='italic '+L.CONV_UI.nota+'px x'; const nw=f.nota?H.ctx.measureText('('+f.nota+')').width+40+L.RETRATO.larg:0;
    if(cx.w<nw-0.01 || cx.x<0 || cx.x+cx.w>L.TW+0.01 || cx.y<0 || cx.y+cx.h>600) ruins.push(c.rot+': '+f.s); }));
  ok(n>300 && !ruins.length,'CA11: '+n+' falas cabem no balão'+(ruins.length?' → '+ruins.slice(0,3).join(' | '):'')); });

console.log('smoke149: '+total+' checagens, fails = '+fails);
process.exit(fails?1:0);
