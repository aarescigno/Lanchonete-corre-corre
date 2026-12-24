/* ============================================================
   INTERFACE (HTML + canvas) E INICIALIZAÇÃO
   ============================================================ */
const $ = id => document.getElementById(id);
const canvas = $('c');
const ctx = canvas.getContext('2d');
const stage = $('stage');
const game = new Game(canvas, ctx);
/* quem nunca fez a Missão zero (e ainda está no dia 1) encontra o botão dela em destaque */
function treinoPrimeiro(){ return !game.save.treino && game.proxDia <= 1 && !DEV.on; }

const SCREENS = ['ov-menu','ov-manual','ov-intro','ov-treino','ov-pause','ov-end','ov-shop','ov-falencia','ov-endless','ov-rank','ov-ver','ov-app','ov-atu','ov-abertura','ov-escolha','ov-conversa','ov-continua','ov-guia','ov-desafios','ov-desafio-fim','ov-teste','ov-teste-fase','ov-teste-fim'];
function showOnly(ids){
  SCREENS.forEach(id => { const el = $(id); if (!el) return; if (ids.indexOf(id) >= 0) el.classList.add('show'); else el.classList.remove('show'); });
}
function clearEl(el){ while (el.firstChild) el.removeChild(el.firstChild); }
function el(tag, cls, text){
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function starsHtml(box, n, total){
  clearEl(box);
  for (let i=0;i<total;i++){ box.appendChild(el('span', i < n ? 'on' : 'off', '★')); }
}

/* ---------- v12.14.6: só deitado (celular e tablet). Com o aparelho em pé, o #girar cobre tudo e o jogo para: o dia pausa, o som para,
   o laço não anda nem desenha, o teclado não age e o #stage fica inerte. No modo dev, o botão "Ver o aviso de virar" o mostra em qualquer aparelho ---------- */
let girado = false, girarDev = false, semTrava = false;
function emPe(){ try { return !!(window.matchMedia && window.matchMedia('(orientation:portrait) and (pointer:coarse)').matches); } catch(e) { return false; } }
function podeTravar(){ try { const el = document.documentElement, so = window.screen && window.screen.orientation; return !!(document.fullscreenEnabled && el && el.requestFullscreen && so && so.lock); } catch(e) { return false; } }
function girarBotao(){
  const tem = podeTravar() && !semTrava;
  $('btn-girar').style.display = tem ? '' : 'none';
  $('girar-dica').style.display = tem ? 'none' : '';
  return tem;
}
function girarAplica(){
  const quer = girarDev || emPe();
  if (quer === girado) return;
  girado = quer;
  $('girar').classList[quer ? 'add' : 'remove']('show');
  stage.inert = quer;
  if (quer){
    game.pause(); Sfx.suspend();
    if (girarBotao() && $('btn-girar').focus) $('btn-girar').focus();
  } else if (!document.hidden) Sfx.resume();
}
/* tela cheia e trava deitado, tudo dentro do clique; se um dos dois falhar, sai da tela cheia e fica só a dica */
function jogarDeitado(){
  const falhou = () => {
    semTrava = true; girarBotao();
    try { const p = document.exitFullscreen && document.exitFullscreen(); if (p && p.catch) p.catch(() => {}); } catch(e) {}
  };
  try { Promise.resolve(document.documentElement.requestFullscreen()).then(() => window.screen.orientation.lock('landscape')).catch(falhou); } catch(e) { falhou(); }
}
$('btn-girar').addEventListener('click', jogarDeitado);
$('girar').addEventListener('click', e => { if (girarDev && e.target !== $('btn-girar')){ girarDev = false; girarAplica(); } });

/* ---------- escala / DPR ---------- */
function fit(){
  const vw = window.innerWidth || 960, vh = window.innerHeight || 600;
  const s = Math.max(0.2, Math.min(vw / TW, vh / H));   // tela larga (v7.6)
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  // numa tela mais estreita que a do jogo (~2:1), o jogo encolhe; o palco ganha a altura que teria com a tela de antes
  // (960 de largura), para os painéis (menu, lojinha) não ficarem apertados, e o jogo fica no meio dele
  const sh = vh > vw ? vh : Math.max(H*s, Math.min(vh, H * Math.min(vw / W, vh / H)));   // v12.14.1: em pé, a altura toda, para a lojinha caber
  stage.style.width = Math.floor(TW*s) + 'px';
  stage.style.height = Math.floor(sh) + 'px';
  stage.style.setProperty('--u', s + 'px');
  canvas.style.height = Math.floor(H*s) + 'px';
  canvas.style.marginTop = Math.floor((sh - H*s) / 2) + 'px';
  canvas.width = Math.round(TW*s*dpr);
  canvas.height = Math.round(H*s*dpr);
  girarAplica();   // v12.14.6: o fit já roda no resize e no orientationchange
}

/* ---------- menu (v8.3): a carreira é uma campanha; "Continuar" abre o próximo dia ---------- */
let resetPede = false;   // "Recomeçar do zero": o 1º toque pede confirmação
function buildMenu(){
  const dv = game.desafiosVisivel;   // v12: o botão Desafios, a partir do Fim da história (ou do modo dev); as três fichas do Manual abrem junto
  $('btn-desafios').style.display = dv ? '' : 'none';
  $('btn-teste').style.display = DEV.on ? '' : 'none';   // v12.3.1: o Teste de habilidade, só com o modo dev ligado
  $('btn-endless').style.display = DEV.on ? '' : 'none';   // v12.10: o Turno sem fim só com o modo dev ligado (o código fica, para voltar como extra)
  $('btn-rank').style.display = DEV.on ? '' : 'none';   // v12.10.4: o Ranking só com o modo dev ligado (o código fica, para voltar se o ranking compartilhado voltar)
  const nbt = 1 + (dv ? 1 : 0) + (DEV.on ? 3 : 0);   // o Manual, mais o Desafios e, com o modo dev, o Turno sem fim, o Teste e o Ranking
  $('menu-btns').classList[nbt >= 4 ? 'add' : 'remove']('quatro');   // v12: com 4 botões na 2ª fileira, o espaço dentro de cada um encolhe um pouco para caberem
  $('menu-btns').classList[nbt >= 5 ? 'add' : 'remove']('cinco');   // v12.3.1: com 5 (Desafios e Teste juntos), encolhe mais
  if (dv) DESAFIOS.forEach(d => game.manualVer('d-' + d.id));
  manualBolinha();
  const sv = game.save, n = game.proxDia, novo = n <= 1 && !sv.caixa.length;
  // v8.7: a carreira é a História ("História · cap. 2, A Dani chega · dia 5"; fim dos capítulos: "Garagem completa")
  const capC = HISTORIA[sv.cap - 1];
  $('menu-dia').textContent = sv.fechou ? 'História: o banco fechou no dia ' + sv.fechou : novo ? 'História' : 'História · ' + (capC && capC.ponto === sv.salao.ponto ? 'cap. ' + capC.cap + ', ' + capC.titulo : ({ industrial:'área industrial completa', avenida:'Avenida Brasil completa', terraco:'Terraço Suíça completo' })[(HISTORIA[Math.min(sv.cap, HISTORIA.length + 1) - 2] || {}).ponto] || 'Garagem completa') + ' · dia ' + n;   // v9.1: o ponto do último capítulo feito
  const info = [];
  if (sv.fechou) info.push('O banco tomou a lanchonete por falta de pagamento.', sv.estrelas + ' ★', 'lucro acumulado ' + fmt(sv.lucroTot));   // v8.3.1
  else if (novo) info.push('A Bia vai abrir a lanchonete na garagem da mãe.' + (treinoPrimeiro() ? ' Primeira vez? Comece pela Missão zero, um treino passo a passo.' : ''));
  else {
    info.push((sv.bank < 0 ? 'Caixa no negativo: ' : 'Caixa: ') + fmt(sv.bank), sv.estrelas + ' ★', 'lucro acumulado ' + fmt(sv.lucroTot));
    if (sv.emp.resto) info.push('banco: faltam ' + fmt(sv.emp.resto));
  }
  $('menu-info').textContent = info.join(' · ');
  { const sb = $('btn-selo'), g = sv.guia, tx = g && (g.est || g.rec) ? NOITE.selo[g.est] : '';   // v10.10: o selo do Michelzão (só depois da 1ª noite); o toque abre o último boletim
    sb.textContent = tx; sb.style.display = tx ? '' : 'none'; sb.setAttribute('aria-label', tx ? tx + ': ver o último boletim' : ''); }
  // v8.6.9: o aviso de uma vez só para quem tinha campanha antes do cardápio que cresce (save.avisoCard, apagado ao fechar)
  $('menu-aviso').style.display = sv.avisoCard || sv.avisoHist ? '' : 'none';
  $('menu-aviso-txt').textContent = sv.avisoHist ? 'Novidade: a campanha virou o Modo História, com a dívida da reforma da garagem. Por isso, recomeçou do dia 1.' : 'Novidade: o cardápio agora cresce com os cursos do Tonhão. Por isso, a campanha recomeçou do dia 1.';
  $('btn-play').textContent = sv.fechou ? 'Recomeçar do zero' : novo ? 'Começar o dia 1' : 'Continuar: dia ' + n;
  $('btn-play').className = 'btn ' + (treinoPrimeiro() ? 'alt' : 'go');
  { const bt = $('btn-treino'), fim = game.save.cap > HISTORIA.length;   // v12: depois do Fim da história, a Missão zero vira link nos .links (para os botões caberem em duas fileiras); antes, nada muda
    if (fim){ if (bt.className !== 'link') $('menu-links').insertBefore(bt, $('btn-reset')); bt.className = 'link'; }
    else { if (bt.className === 'link') $('menu-fila1').insertBefore(bt, $('btn-historia')); bt.className = 'btn ' + (treinoPrimeiro() ? 'go' : 'alt'); } }
  resetPede = false; $('btn-reset').textContent = 'Recomeçar do zero';
  $('btn-reset').style.display = novo || sv.fechou ? 'none' : '';   // nada a apagar ainda (ou o botão principal já recomeça)
  buildChips();
}
/* v12, a tela de Desafios: um cartão por desafio, com a medalha (círculo cheio de bronze, prata ou ouro; só o contorno tracejado, sem medalha), o nome e o "?" da ficha no Manual; tocar no cartão começa o desafio */
function medalhaEl(m, grande){
  const e = el('span', 'medalha m' + m + (grande ? ' grande' : '')); e.setAttribute('data-medalha', String(m)); e.setAttribute('aria-hidden', 'true');
  return e;
}
function buildDesafios(){
  const box = $('desafios-grid'), sv = game.save;
  clearEl(box);
  DESAFIOS.forEach(D => {
    const m = (sv.desafios && sv.desafios[D.id]) || 0, rot = D.nome + ', ' + (m ? 'medalha de ' + MEDALHAS[m] : 'sem medalha');
    const card = el('div', 'dcard'); card.setAttribute('data-desafio', D.id); card.setAttribute('role', 'listitem');
    const b = el('button', 'dbtn'); b.type = 'button'; b.setAttribute('aria-label', rot);
    b.appendChild(medalhaEl(m, false)); b.appendChild(el('b', null, D.nome));
    b.addEventListener('click', () => { Sfx.init(); Sfx.resume(); Sfx.tap(); game.startDesafio(D.id); });
    card.appendChild(b);
    const q = el('button', 'qm', '?'); q.type = 'button'; q.setAttribute('aria-label', 'No Manual: ' + D.nome); q.setAttribute('data-ficha', 'd-' + D.id);
    q.addEventListener('click', () => { Sfx.init(); Sfx.tap(); abrirManual('d-' + D.id, 'desafios'); });
    card.appendChild(q);
    box.appendChild(card);
  });
}
/* modo dev: os dias à escolha (o save dev pula para o dia tocado) */
function buildChips(){
  const box = $('daychips');
  clearEl(box);
  box.style.display = DEV.on ? '' : 'none';
  if (!DEV.on) return;
  for (let i=1;i<=10;i++){
    const b = el('button', 'chip', String(i));
    b.type = 'button';
    b.setAttribute('aria-label', 'Dia ' + i);
    b.setAttribute('aria-pressed', i === game.proxDia ? 'true' : 'false');
    b.addEventListener('click', () => { game.save.dia = i; writeSave(game.save); Sfx.init(); Sfx.tap(); buildMenu(); });
    box.appendChild(b);
  }
}

/* ---------- modo dev: "Modo dev" no selo da versão e no alto da tela, e o link de sair ---------- */
function devSync(){
  const t = $('vtag'), b = $('devbadge'), o = $('btn-dev-off'), a = $('btn-atu');
  if (t){ t.textContent = VERSAO + (DEV.on ? ' · dev' : ''); t.classList[DEV.on ? 'add' : 'remove']('dev'); }
  if (b) b.style.display = DEV.on ? '' : 'none';
  if (o) o.style.display = DEV.on ? '' : 'none';
  if (a) a.style.display = (window.LCC_APP || DEV.on) ? '' : 'none';   // v11.16.1: verificar atualização, só no app e no site (e no modo dev)
}

/* ---------- v9.2.1: painel do modo dev (#ov-dev; liga e desliga só ele, por cima das outras telas) ---------- */
function abrirDev(){
  if (!DEV.on) return;
  if (game.state === 'playing') game.pause();
  buildDev(); $('ov-dev').classList.add('show');
}
function fecharDev(){
  $('ov-dev').classList.remove('show');
  if (game.state === 'menu') buildMenu(); else if (game.state === 'shop') buildShop();
}
/* v10.2.1: o painel em abas. Os dois jeitos (Livre: tudo de graça e sem História; De verdade: preços, travas e o Modo História) ficam no alto,
   depois a linha "Agora" e as abas (DEV.aba, só na memória) */
const DEV_ABAS = [['pular', 'Pular'], ['historia', 'História'], ['hoje', 'Hoje'], ['dinheiro', 'Dinheiro'], ['equipe', 'Equipe e lojinha']];
function buildDev(){
  const body = $('dev-body'); clearEl(body);
  const sv = game.save, nota = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
  const botao = (r, txt, fn, premido) => {
    const b = el('button', 'btn alt', txt); b.type = 'button';
    if (premido != null) b.setAttribute('aria-pressed', premido ? 'true' : 'false');
    b.addEventListener('click', () => { Sfx.init(); Sfx.tap(); fn(); buildDev(); });
    r.appendChild(b); return b;
  };
  const secao = (titulo, agora) => {
    body.appendChild(el('div', 'lbl', titulo));
    if (agora) body.appendChild(el('div', 'dev-now', agora));
    const r = el('div', 'row'); body.appendChild(r); return r;
  };
  const dia = game.state === 'shop' ? game.shopNext : game.proxDia;
  // os dois jeitos
  let r = el('div', 'row'); r.id = 'dev-jeitos'; body.appendChild(r);
  botao(r, 'Livre', () => game.devReal(false), !DEV.real);
  botao(r, 'De verdade', () => game.devReal(true), DEV.real);
  const cap = sv.cap > HISTORIA.length ? 'Fim' : sv.cap;
  body.appendChild(el('div', 'dev-now', 'Dia ' + dia + ' · ' + game.ponto.nome + (DEV.real ? ' · Capítulo ' + cap + ' · ' + fmt(sv.bank) : '')));
  // as abas
  const abas = el('div', 'seg'); abas.id = 'dev-abas'; abas.setAttribute('role', 'group'); abas.setAttribute('aria-label', 'Painel do dev'); body.appendChild(abas);
  DEV_ABAS.forEach(a => {
    const b = el('button', null, a[1]); b.type = 'button'; b.setAttribute('data-v', a[0]);
    b.setAttribute('aria-pressed', a[0] === DEV.aba ? 'true' : 'false');
    b.addEventListener('click', () => { Sfx.init(); Sfx.tap(); DEV.aba = a[0]; buildDev(); });
    abas.appendChild(b);
  });
  if (DEV.aba === 'dinheiro') devAbaDinheiro(body, secao, botao);
  else if (DEV.aba === 'historia') devAbaHistoria(body, secao, botao);
  else if (DEV.aba === 'hoje') devAbaHoje(body, secao, botao);
  else if (DEV.aba === 'equipe') devAbaEquipe(body, secao, botao, nota);
  else devAbaPular(body, secao, botao, dia);
}
function devAbaPular(body, secao, botao, dia){
  const sv = game.save, emDia = (game.state === 'paused' || game.state === 'playing') && game.mode === 'carreira';
  let r = secao('Capítulo', 'Pula para o começo do capítulo (liga o De verdade)');
  for (let n = 1; n <= HISTORIA.length + 1; n++){
    const b = botao(r, n > HISTORIA.length ? 'Fim' : String(n), () => {
      if (!game.devCapitulo(n)) return;
      if (game.state !== 'menu') game.setState('menu');
      fecharDev(); fluxoHistoria(() => game.goShop(game.proxDia));
    }, sv.cap === n && DEV.real);
    b.setAttribute('aria-label', n > HISTORIA.length ? 'Capítulo: o Fim' : 'Capítulo ' + n);
  }
  if (lsGet(LS.devBak)) botao(r, 'Desfazer o pulo', () => { game.devDesfaz(); });
  r = secao('Dia', 'Dia ' + dia + ' · dia no ponto: ' + diaNoPonto(sv, dia));
  [[-10, '−10'], [-1, '−1'], [1, '+1'], [10, '+10']].forEach(([d, t]) => botao(r, t, () => game.devDia(dia + d)));
  r = secao('Ponto');
  PONTOS.forEach(p => botao(r, p.nome, () => game.devPonto(p.id), p.id === game.ponto.id));
  r = secao('Desafios', 'Liberar mostra o botão no menu, sem o Fim');   // v12
  botao(r, 'Liberar', () => game.devDesafios('liberar')); botao(r, 'Ouro em todos', () => game.devDesafios('ouro')); botao(r, 'Zerar', () => game.devDesafios('zerar'));
  devTeste(secao, botao);
  if (emDia){
    r = secao('No dia', 'Velocidade ' + DEV.vel + '×');
    [1, 2, 4, 8].forEach(v => botao(r, 'Velocidade ' + v + '×', () => { DEV.vel = v; }, DEV.vel === v));
    const b = botao(r, 'Encerrar o dia agora', () => {}, null);
    b.addEventListener('click', () => { if (game.devFimDia()) fecharDev(); });
  }
}
/* v12.2: a seção "Teste de habilidade": o nome (o mesmo do Ranking) e as quatro fases, cada uma com as tentativas já jogadas; o botão fecha o painel e vai à introdução do dia */
function testeNome(id){   // v12.3.1: o campo do nome do Teste (o do painel do dev e o da tela do menu): grava no LS.name ao digitar
  const inp = el('input'); inp.type = 'text'; inp.id = id; inp.maxLength = 16; inp.placeholder = 'Seu nome'; inp.value = lastName(); inp.setAttribute('aria-label', 'Seu nome');
  const grava = () => { const n = cleanName(inp.value); if (n) lsSet(LS.name, n); };
  inp.addEventListener('input', grava); inp.addEventListener('change', grava);
  return { inp, grava };
}
/* v12.3.1: a tela do Teste no menu (modo dev): o nome e as quatro fases, cada uma com as tentativas; o toque começa a fase */
function buildTeste(){
  const box = $('teste-lista'), tent = testeTent();
  clearEl(box);
  const { inp, grava } = testeNome('teste-nome');
  const campo = el('div', 'row'); campo.appendChild(inp); box.appendChild(campo);
  const fases = el('div', 'teste-fases'); box.appendChild(fases);
  TESTES.forEach(t => {
    const b = el('button', 'btn alt', t.nome + ' (' + tent[t.id] + ')'); b.type = 'button'; b.setAttribute('data-teste', t.id);
    b.addEventListener('click', () => { Sfx.init(); Sfx.resume(); Sfx.tap(); grava(); game.testeFase = t.id; game.setState('testefase'); });   // v12.4: o toque abre a tela da fase (a equipe); quem começa o dia é o "Jogar"
    fases.appendChild(b);
  });
  box.appendChild(relsCaixa('teste-rels'));   // v12.10.5
}
/* v12.10.5: a caixa dos relatórios guardados (na tela do Teste e no painel do dev): "Copiar todos (N)" e "Apagar relatórios" (pede um 2º toque) */
function relsCaixa(id){
  const cx = el('div', 'rels'); cx.id = id;
  const row = el('div', 'row'), aviso = el('p'), caixa = el('div');
  aviso.setAttribute('role', 'status');
  const bc = el('button', 'btn alt'), ba = el('button', 'btn alt');
  bc.type = 'button'; ba.type = 'button'; bc.setAttribute('data-rels', 'copia'); ba.setAttribute('data-rels', 'apaga');
  let pede = false;
  const rot = () => { const n = relsLe().length; bc.textContent = 'Copiar todos (' + n + ')'; ba.textContent = pede ? 'Toque de novo para apagar' : 'Apagar relatórios'; bc.disabled = ba.disabled = n === 0; };
  bc.addEventListener('click', () => {
    pede = false; rot();
    const n = relsLe().length, t = relsTexto();
    copyText(t).then(ok => {
      clearEl(caixa);
      if (ok){ Sfx.ok(); aviso.textContent = n === 1 ? 'Copiado 1 relatório! Cole na conversa.' : 'Copiados ' + n + ' relatórios! Cole na conversa.'; return; }
      aviso.textContent = 'Não deu para copiar sozinho: selecione o texto abaixo.';
      const ta = el('textarea', 'cx-txt'); ta.readOnly = true; ta.value = t; ta.setAttribute('readonly', ''); ta.setAttribute('aria-label', 'Relatórios'); caixa.appendChild(ta);
      try { ta.focus(); ta.select(); } catch(e) {}
    });
  });
  ba.addEventListener('click', () => {
    if (!pede){ pede = true; rot(); return; }
    pede = false; relsApaga(); Sfx.tap(); clearEl(caixa); rot(); aviso.textContent = 'Relatórios apagados.';
  });
  row.appendChild(bc); row.appendChild(ba); cx.appendChild(row); cx.appendChild(aviso); cx.appendChild(caixa); rot();
  return cx;
}
/* v12.4: a tela da fase do Teste: uma linha por ajudante do ponto (o Tonhão sempre vem e não aparece), com "Vem"/"Não vem" e, para quem vem, as tarefas (e o modo da Cami); tudo no nível máximo do ponto.
   A equipe em edição (testeFaseEq, no formato guardado) vai para o lcc-teste a cada mudança; "Padrão" volta à da fase; "Jogar" começa o dia com ela */
let testeFaseEq = null;
function testeFaseT(){ return TESTES.find(x => x.id === game.testeFase) || TESTES[0]; }
function testeFaseAbre(){ const T = testeFaseT(); testeFaseEq = testeEqNorm(T, testeEqLe(T.id)); buildTesteFase(); }
function testeFaseMuda(){ const T = testeFaseT(); testeFaseEq = testeEqNorm(T, testeFaseEq); testeEqGrava(T.id, testeFaseEq); buildTesteFase(); }
function testeFasePadrao(){ const T = testeFaseT(); testeEqGrava(T.id, null); testeFaseEq = testeEqNorm(T, null); buildTesteFase(); }
function buildTesteFase(){
  const T = testeFaseT(), nv = testeNivel(T), ponto = PONTOS[nv - 1], eq = testeFaseEq || testeEqNorm(T, null), box = $('teste-fase-lista'), dono = testeDono(eq);
  clearEl(box);
  $('teste-fase-titulo').textContent = 'Teste: ' + T.nome;
  const bt = (pai, txt, on, fn, attr) => { const b = el('button', null, txt); b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); if (attr) Object.keys(attr).forEach(k => b.setAttribute(k, attr[k])); b.addEventListener('click', () => { Sfx.tap(); fn(); }); pai.appendChild(b); return b; };
  TESTE_PESSOAS.filter(q => testeTem(q, nv)).forEach(q => {
    const x = eq[q], lin = el('div', 'tf-linha'), cab = el('div', 'tf-cab');
    lin.setAttribute('data-quem', q);
    cab.appendChild(el('b', 'tf-nome', TESTE_NOMES[q]));
    bt(cab, x.vem ? 'Vem' : 'Não vem', x.vem, () => { x.vem = x.vem ? 0 : 1; testeFaseMuda(); }, { 'data-vem':q });
    lin.appendChild(cab);
    if (x.vem && q === 'cami'){
      const modos = el('div', 'tf-tasks');
      [['tarefas', 'Tarefas'], ['mesas', 'Minhas mesas']].concat(nv >= 4 ? [['tudo', 'Ajuda em tudo']] : []).forEach(m => bt(modos, m[1], x.modo === m[0], () => { x.modo = m[0]; testeFaseMuda(); }, { 'data-modo':m[0] }));
      lin.appendChild(modos);
    }
    if (x.vem && (q === 'dani' || q === 'joca' || (q === 'cami' && x.modo === 'tarefas'))){
      const tasks = el('div', 'tf-tasks'), vagas = testeVagas(q, nv, T.cap), ef = testeEfetivas(q, eq);
      testeTarefas(q, nv).forEach(id => {
        const t = daniTaskDe(DANI_TASKS.find(d => d.id === id), ponto), on = x.tasks.indexOf(id) >= 0;
        const com = q === 'cami' ? null : q === 'joca' ? (dono !== 'joca' ? dono : null) : (BASICAS.indexOf(id) >= 0 && dono !== 'dani' ? dono : null);   // a tarefa básica que, pela regra do donoBasico, fica com outro
        const b = bt(tasks, t.short, on && !com, () => { const i = x.tasks.indexOf(id); if (i >= 0) x.tasks.splice(i, 1); else x.tasks.push(id); testeFaseMuda(); }, { 'data-tarefa':id });
        b.title = t.name;
        if (com){ b.disabled = true; b.title = t.name + ' (com ' + (com === 'cami' ? 'a Cami' : 'o Joca') + ')'; b.appendChild(el('small', null, 'com ' + (com === 'cami' ? 'a Cami' : 'o Joca'))); }
        else if (!on && ef.length >= vagas) b.disabled = true;
      });
      lin.appendChild(tasks);
    }
    box.appendChild(lin);
  });
}
function devTeste(secao, botao){
  const tent = testeTent();
  let r = secao('Teste de habilidade', 'Quatro fases padrão, sempre com os mesmos clientes. No fim, copie o relatório e mande.');
  const { inp, grava } = testeNome('dev-teste-nome');
  r.appendChild(inp);
  r = secao('Fases');
  TESTES.forEach(t => {
    const b = botao(r, t.nome + ' (' + tent[t.id] + ')', () => {
      grava();
      if (game.state !== 'menu') game.setState('menu');
      game.testeFase = t.id; game.setState('testefase'); fecharDev();   // v12.4: abre a tela da fase (a equipe)
    });
    b.setAttribute('data-teste', t.id);
  });
  r = secao('Relatórios guardados', 'Os relatórios do Teste e dos Desafios, neste aparelho.');   // v12.10.5
  r.appendChild(relsCaixa('dev-rels'));
}
/* v10.2.2: a aba História (só no De verdade): cumprir o objetivo, assistir a qualquer cena, revelar o Manual e a lojinha, soltar as conversas */
function devAbaHistoria(body, secao, botao){
  const sv = game.save;
  let r;
  if (!DEV.real){
    r = secao('História', 'A História só corre no jeito De verdade.');
    botao(r, 'Passar para De verdade', () => game.devReal(true));
    return;
  }
  r = secao('Objetivo', sv.cap > HISTORIA.length ? 'Os capítulos acabaram.' : game.capLinha());
  if (sv.cap <= HISTORIA.length) botao(r, 'Cumprir o objetivo agora', () => {
    if (!game.devCumpre()) return;
    if (game.state === 'playing' || game.state === 'paused'){ fecharDev(); return; }   // o fim do dia traz a conversa
    if (game.state !== 'menu') game.setState('menu');
    fecharDev(); fluxoHistoria(() => game.goShop(game.proxDia));
  });
  r = secao('Assistir', 'Toca a cena sem mudar o jogo');
  const sel = el('select'); sel.id = 'dev-cenas'; sel.setAttribute('aria-label', 'Cena para assistir');
  devCenas().forEach((c, i) => { const o = el('option', null, c.rot); o.value = String(i); sel.appendChild(o); });
  sel.value = String(DEV.cena || 0); sel.addEventListener('change', () => { DEV.cena = +sel.value; });
  r.appendChild(sel);
  const b = botao(r, 'Assistir', () => {}, null); b.id = 'dev-assistir';
  b.addEventListener('click', () => { devAssistir(+sel.value || 0); });
  r = secao('Retratos', 'Os personagens nas cinco expressões, de uma vez');
  botao(r, 'Retratos', () => devRetratos());
  r = secao('O final', 'Toca as cenas finais e os créditos, sem mudar o jogo');
  botao(r, 'Assistir o final: ★', () => devFinal(1)); botao(r, 'Assistir o final: ★★', () => devFinal(2)); botao(r, 'Assistir o final: ★★★', () => devFinal(3));
  r = secao('Aviso de virar', 'O aviso do celular em pé; um toque fora do botão fecha');
  botao(r, 'Ver o aviso de virar', () => { girarDev = true; girarAplica(); });
  r = secao('Manual');
  botao(r, 'Manual: todas as fichas', () => game.devManual(true)); botao(r, 'Manual: só o básico', () => game.devManual(false));
  r = secao('Lojinha');
  botao(r, 'Lojinha: todos os cartões', () => game.devLojinha(true)); botao(r, 'Lojinha: como no começo do capítulo', () => game.devLojinha(false));
  r = secao('Conversas soltas');
  botao(r, 'Marcar todas como vistas', () => game.devConversas('vistas')); botao(r, 'Deixar pendentes as do dia', () => game.devConversas('pend'));
}
/* v10.2.2: a aba Hoje: força o imprevisto do próximo dia que começar (DEV.forca, só na memória) */
const DEV_HOJE = [
  ['clima', 'Clima', [['', 'Sorteio'], ['sem', 'Sem clima'], ['chuva', 'Chuva'], ['feriado', 'Feriado']]],
  ['evento', 'Evento de bairro', [['', 'Sorteio'], ['nada', 'Nenhum'], ['junina', 'Festa junina'], ['jogo', 'Jogo do Brasil']]],   // v10.6
  ['quebra', 'Quebra', [['', 'Sorteio'], ['nada', 'Nada quebra'], ['fogao', 'Fogão'], ['geladeira', 'Geladeira'], ['cafeteira', 'Cafeteira']]],
  ['fiscal', 'Fiscal (Avenida em diante)', [['', 'Sorteio'], ['vem', 'Vem'], ['nao', 'Não vem']]],
  ['gripe', 'Tonhão gripado', [['', 'Sorteio'], ['gripado', 'Gripado'], ['bem', 'Bem']]],
  ['vip', 'VIP', [['', 'Sorteio'], ['vem', 'Vem um VIP']]],
  ['apito', 'Apito da fábrica (área industrial)', [['', 'Sorteio'], ['apita', 'Apita'], ['nao', 'Não apita']]],
  ['vontade', 'Vontade de doce e de espresso (sem o curso)', [['', 'Normal'], ['todos', 'Todos pedem']]],   // v10.5.3
  ['rosa', 'Pétala (molho da Rosa)', [['', 'Normal'], ['sempre', 'Sempre']]],   // v10.8
  ['critico', 'Crítico (em qualquer ponto)', [['', 'Sorteio'], ['hoje', 'Hoje'], ['boato', 'Hoje com boato']]],   // v10.9: no próximo dia que começar; a ficha aparece no fim do dia e não é guardada: o prato da casa da Bia sempre sai com pétala, em qualquer ponto
  ['noite', 'Noite da estrela (Terraço)', [['', 'Normal'], ['hoje', 'Marcar hoje']]],   // v10.10: o próximo dia que começar no Terraço vira a noite, em qualquer capítulo
  ['guia', 'Veredito (fim da noite)', [['', 'Normal'], ['rec', 'Recomendado'], ['1', '★'], ['2', '★★'], ['3', '★★★']]]   // v10.10: troca as estrelas dadas no fim da noite, sem mexer nas barras
];
const DEV_MUSICA = ['sem música', 'trio de cordas', 'pianista'];
function devAbaHoje(body, secao, botao){
  DEV_HOJE.forEach(([k, titulo, ops]) => {
    const r = secao(titulo);
    ops.forEach(([v, t]) => botao(r, t, () => game.devForca(k, v), (DEV.forca[k] || '') === v));
  });
  if (game.clima === 'chuva') botao(secao('Relâmpago (Avenida e Terraço)', 'Dá o clarão agora, nas janelas do fundo'), 'Relâmpago agora', () => game.devRelampago());   // v12.11.1
  { const f = luxoForca(), r = secao('Luxo (VIPs, exigentes na Avenida e Ambiente)', 'Agora: ' + (f >= 0 ? 'forçado no nível ' + f : 'normal, nível ' + luxoNivel(game)));   // v10.7
    botao(r, 'normal', () => game.devLuxo(null), f < 0);
    [0, 1, 2, 3, 4, 5].forEach(n => botao(r, String(n), () => game.devLuxo(n), f === n)); }
  { const f = DEV.forca.roupa, r = secao('Roupa da Bia', 'Agora: ' + (typeof f === 'number' ? 'forçada a roupa ' + f : 'a do ponto (' + roupaBia(game) + ')'));   // v11.7
    botao(r, 'Normal', () => game.devRoupa(null), typeof f !== 'number');
    [1, 2, 3, 4].forEach(n => botao(r, String(n), () => game.devRoupa(n), f === n)); }
  { const f = DEV.forca.atu, r = secao('Atualização (app)', 'Agora: ' + (f === 'nova' ? 'simulando versão nova' : f === 'erro' ? 'simulando sem internet' : 'normal'));   // v11.16.1
    botao(r, 'Normal', () => game.devAtu(null), !f);
    botao(r, 'Simular nova', () => game.devAtu('nova'), f === 'nova');
    botao(r, 'Simular sem internet', () => game.devAtu('erro'), f === 'erro'); }
  { const r = secao('Reação da Bia', 'O gesto do ponto de agora, na hora');   // v11.8
    [['mesa', 'Mesa feliz'], ['bravo', 'Grupo bravo'], ['meta', 'Meta']].forEach(([k, t]) => botao(r, t, () => game.devReacao(k))); }
  if (game.state === 'paused' || game.state === 'playing'){   // v12.12: a dancinha dos 5 toques de cada um que está no dia, na hora
    const r = secao('Dancinhas', 'A dancinha escondida (5 toques seguidos) de quem está no dia. "Bia do menu": a pirueta vista ao voltar ao menu');
    [['bia', 'Bia'], ['tonhao', 'Tonhão'], ['dani', 'Dani'], ['joca', 'Joca'], ['cami', 'Cami'], ['anselmo', 'Anselmo'], ['lia', 'Lia'], ['fiscal', 'Fiscal'], ['musico', 'Músico'], ['trio', 'Trio'], ['pianista', 'Pianista']].forEach(([q, nome]) => { if (game.eggOn(q)) botao(r, nome, () => game.danca(q)); });
    botao(r, 'Campainha', () => { Sfx.plim(); game.campainhaResposta(); });   // v12.12.1: o "Já vai, já vai!" na hora
    botao(r, 'Bia do menu', () => game.devBiaMenu());
    botao(r, 'Todos dançam', () => game.festaIni(true));
    botao(secao('Aviso de chegada', 'Alterna e mostra na hora; fecha o painel para ver'), 'Chegada: Bráulio / crítico', () => game.devChegada());   // v12.13.4
  }
  { const r = secao('Entregador do eFood', 'Chega um agora na fila de retirada (com o dia aberto, onde há retirada)');   // v11.16.1
    botao(r, 'Chegar entregador', () => game.devEntregador()); }
  if (musicaOk(game.ponto)) botao(secao('Música (Terraço)', 'Agora: ' + DEV_MUSICA[game.save.equipe.musica || 0]), 'Música: trocar', () => game.devMusica());   // v10.4: sem música → trioo → pianista
  if ((game.state === 'paused' || game.state === 'playing') && game.mode === 'carreira'){
    let r = secao('No dia', 'Velocidade ' + DEV.vel + '×');
    [1, 2, 4, 8].forEach(v => botao(r, 'Velocidade ' + v + '×', () => { DEV.vel = v; }, DEV.vel === v));
    const b = botao(r, 'Encerrar o dia agora', () => {}, null);
    b.addEventListener('click', () => { if (game.devFimDia()) fecharDev(); });
    r = secao('Quebrar agora');
    [['fogao', 'Fogão'], ['geladeira', 'Geladeira'], ['cafeteira', 'Cafeteira']].forEach(([id, t]) => botao(r, t, () => game.devQuebraAgora(id)));
  }
}
function devAbaDinheiro(body, secao, botao){
  const sv = game.save;
  let r;
  if (!DEV.real){
    r = secao('Dinheiro', 'No jeito Livre, o dinheiro não acaba.');
    botao(r, 'Passar para De verdade', () => game.devReal(true));
    return;
  }
  r = secao('Caixa', 'Caixa: ' + fmt(sv.bank));
  [[100, '+100'], [1000, '+1.000'], [10000, '+10.000'], [-1000, '−1.000']].forEach(([v, t]) => botao(r, t, () => game.devDinheiro(v)));
  botao(r, 'Zerar', () => game.devDinheiro(-sv.bank));
  const e = sv.emp;
  r = secao('Banco', e.resto ? 'Falta ' + fmt(e.resto) + ' · parcela ' + fmt(parcelaDe(e, sv.dia)) + (e.atr ? ' (atrasada)' : '') : 'Sem empréstimo');
  botao(r, 'Quitar', () => game.devBanco('quitar'));
  botao(r, 'Pegar ' + fmt(1000), () => game.devBanco('pegar'));
  botao(r, 'Atrasar a parcela', () => game.devBanco('atrasar'));
}
function devAbaEquipe(body, secao, botao, nota){
  const sv = game.save, eq = sv.equipe;
  let r = secao('Equipe, cursos e melhorias');
  botao(r, 'Tudo no máximo', () => { game.devEquipe('max'); game.devMelhorias(true); });
  botao(r, 'Do começo', () => { game.devEquipe('zero'); game.devMelhorias(false); });
  r = secao('Pessoas');
  [['tonhao', 'Tonhão', 1], ['dani', 'Dani', 0], ['joca', 'Joca', 0], ['cami', 'Cami', 0], ['anselmo', 'Anselmo', 0], ['lia', 'Lia', 0]].forEach(([q, nome, mais]) => {
    const l = el('div', 'dev-pessoa'); body.appendChild(l);
    l.appendChild(el('span', 'dev-nome', nome + ': nível ' + (eq[q] + mais)));
    const b1 = botao(l, '−', () => game.devNivel(q, -1)); b1.setAttribute('aria-label', nome + ': baixar um nível');
    const b2 = botao(l, '+', () => game.devNivel(q, 1)); b2.setAttribute('aria-label', nome + ': subir um nível');
  });
  r = secao('Cursos');
  botao(r, 'Todos', () => game.devCursos(true)); botao(r, 'Nenhum', () => game.devCursos(false));
  // v12.10: o degrau de cada técnica em cada ponto, girando 0 → básico (B) → avançado (A) → 0, sem cobrar e sem o "incluir o antigo"
  const TEC = { pastel:'Pastel', chapa:'Chapa', fritos:'Fritos', assados:'Assados', veg:'Vegetariano', pf:'PF', restaurante:'Restaurante', entradas:'Entradas', alta:'Alta gastr.' }, GP = [['garagem', 'Gar'], ['industrial', 'Ind'], ['avenida', 'Av'], ['terraco', 'Ter']];
  CURSOS.forEach(c => {
    const l = el('div', 'dev-pessoa'); body.appendChild(l); l.appendChild(el('span', 'dev-nome', TEC[c.id] || c.id));
    GP.forEach(([d, nm]) => { const g = c.degraus[d]; if (!g || !(g.preco > 0 || g.av)) return; const n = cursoNivel(sv.cursos, c.id, d); const b = botao(l, nm + ' ' + ['—', 'B', 'A'][n], () => game.devDegrau(c.id, d), n > 0); b.setAttribute('aria-label', (TEC[c.id] || c.id) + ' ' + nm + ': ' + ['nada', 'básico', 'avançado'][n]); });
  });
  r = secao('Forçar nível do Tonhão', 'Teto aqui: ' + 2 * (pontoIdx(game.ponto) + 1) + ' · ao alcance: ' + tonhaoNivelAlc(sv.cursos, game.ponto));
  for (let i = 0; i < STAFF.tonhao.levels.length; i++){ const n = i; botao(r, String(n), () => game.devNivelTonhao(n), eq.tonhao === n); }
  // v12.7: o cardápio do ponto (só leitura: cada prato com o preço do ponto) e "Saber tudo do ponto" (liga todos os pratos que o ponto vende, sem comprar curso; só na memória)
  secao('Cardápio do ponto');
  // v12.8: cada prato com o desenhinho ao lado do nome (com o detalhe do avançado quando os cursos o dão)
  const cd = el('div', 'dev-cardapio'); cd.id = 'dev-cardapio'; body.appendChild(cd);
  pratosDoPonto(game.ponto).forEach(k => {
    const it = el('span', 'dev-prato');
    it.appendChild(tipCanvas(x => { x.translate(32,32); drawDish(x, k, 0, 3, 1.7, false, 'frango', pratoAv(k, game.cursos, game.ponto) && !CARDAPIO[k].semAv); }));
    it.appendChild(el('span', '', CARDAPIO[k].nome + ' R$ ' + precoPrato(k, game.ponto, game.cursos)));
    cd.appendChild(it);
  });
  r = el('div', 'row'); body.appendChild(r);
  botao(r, 'Saber tudo do ponto', () => game.devForca('saberTudo', DEV.forca.saberTudo ? '' : '1'), !!DEV.forca.saberTudo);
  botao(r, 'Prato estranho', () => game.devForca('estranho', DEV.forca.estranho ? '' : '1'), !!DEV.forca.estranho);   // v12.10.1
  botao(r, 'Forçar suor', () => game.devForca('suor', DEV.forca.suor ? '' : '1'), !!DEV.forca.suor);
  r = secao('Melhorias');
  botao(r, 'Todas', () => game.devMelhorias(true)); botao(r, 'Nenhuma', () => game.devMelhorias(false));
  r = secao('Decoração');
  botao(r, 'Toda', () => game.devDecor(true)); botao(r, 'Nenhuma', () => game.devDecor(false));
  r = secao('Luxo');   // v10.7
  botao(r, 'Tudo do luxo', () => game.devLuxoTudo());
  r = secao('Manutenção');
  botao(r, 'Tudo novo', () => game.devManut(1)); botao(r, 'Tudo gasto', () => game.devManut(0.2));
  const ng = game.notaGurugol;
  r = secao('Nota do Gúgou', 'Agora: ' + (ng != null ? nota(ng) + ' ★' : 'sem nota'));
  [2, 2.7, 3.4, 4].forEach(v => botao(r, nota(v), () => game.devNota(v)));
  botao(r, 'Teto', () => game.devNota(avalTeto(game.ponto)));
  botao(r, 'Limpar', () => game.devNota(0));
}

/* ---------- Manual (v9.6.7): o bestiário do jogo; as fichas se revelam com a história ---------- */
function tipCanvas(draw){
  const cv = document.createElement('canvas');
  cv.width = 128; cv.height = 128;
  const c = cv.getContext('2d');
  c.scale(2,2);
  c.lineJoin = 'round'; c.lineCap = 'round';
  draw(c);
  return cv;
}
/* os desenhos das fichas do Básico (eram as dicas do antigo Como jogar) */
const DES_BASICO = {
  'b-sentar': c => {
    drawPerson(c,{skin:3,hair:3,hairC:'#1B1512',pants:'#2F3E5C'},12,52,{shirt:CHAIRS[1].c,mood:0,s:0.8});
    c.strokeStyle = PAL.alerta; c.lineWidth = 3; c.setLineDash([4,4]); c.beginPath(); c.moveTo(22,40); c.lineTo(40,30); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(42,28); c.lineTo(35,28); c.lineTo(40,35); c.closePath(); c.fillStyle = PAL.alerta; c.fill();
    c.save(); c.translate(51,44); c.scale(0.5,0.5); drawChair(c,0,0,1,false,true); c.restore();
    rr(c,38,32,26,13,2); fs(c,'#F7F4EB',2);
  },
  'b-mesa': c => {
    drawIcon(c,'ticket',12,16,0.7); drawIcon(c,'hat',30,16,0.7); drawIcon(c,'dish',48,16,0.7,'coxinha');
    drawIcon(c,'coin',16,46,0.7); drawIcon(c,'dirty',34,46,0.7); drawIcon(c,'drop',52,46,0.7);
  },
  'b-coracoes': c => {
    for (let i=0;i<5;i++) heart(c,10+i*11,20,5,i<3?'#E5384A':'rgba(255,255,255,.55)', i<3?PAL.tinta:'rgba(34,32,28,.45)');
    drawPerson(c,{skin:1,hair:1,hairC:'#5B3A21',pants:'#4A4036'},20,58,{shirt:CHAIRS[3].c,mood:0,s:0.6});
    drawPerson(c,{skin:4,hair:0,hairC:'#1B1512',pants:'#4A4036'},44,58,{shirt:CHAIRS[0].c,mood:2,s:0.6});
  },
  'b-cores': c => {
    drawChair(c,18,34,1,false,true);
    drawPerson(c,{skin:2,hair:5,hairC:'#2F1D12',pants:'#2F3E5C'},18,54,{shirt:CHAIRS[1].c,mood:0,s:0.7,sit:true});
    txt(c,'×3!',46,22,18,PAL.alerta,'center',FD,3);
    star(c,46,46,9,PAL.mostarda);
  },
  'b-meta': c => {
    rr(c,8,12,30,40,3); fs(c,'#fff',2);
    for (let i=0;i<4;i++){ c.fillStyle = PAL.cromoEsc; c.fillRect(13,19+i*7,14,2.4); c.fillRect(30,19+i*7,4,2.4); }
    c.strokeStyle = PAL.perigo; c.lineWidth = 2.4; c.beginPath(); c.moveTo(13,47); c.lineTo(34,47); c.stroke();
    drawIcon(c,'coin',48,40,0.8);
  },
  'b-lojinha': c => {
    rr(c,10,12,44,28,6); fs(c,PAL.cromo,1.8); txt(c,'!',32,35,22,PAL.perigo,'center',FD);
    rr(c,16,44,32,10,3); fs(c,PAL.ok,1.4);
  },
  'b-historia': c => { c.translate(32,34); c.scale(1.4,1.4); drawBanco(c); },
  'b-louca': c => { drawIcon(c,'dirty',18,24,0.8); drawIcon(c,'drop',46,22,0.7); drawIcon(c,'trash',32,48,0.8); },
  'b-suco': c => {
    ell(c,32,50,22,6); fs(c,PAL.inox,2);
    drawIcon(c,'juice',20,38,0.8); drawIcon(c,'juice',32,36,0.8); drawIcon(c,'juice',44,38,0.8);
    drawIcon(c,'coffee',32,16,0.7);
  },
  'b-marmita': c => {
    drawMarmita(c,'pf',22,22,1.2);
    rr(c,30,38,30,18,3); fs(c,PAL.madeira,1.8); rr(c,34,42,16,8,2); fs(c,EFOOD_COR,1.2);
    drawPerson(c,{skin:2,hair:0,hairC:'#1B1512',pants:'#2F3E5C',acc:'helmet'},16,60,{shirt:CHAIRS[0].c,mood:0,s:0.55});
  },
  'b-gurugol': c => {
    for (let i=0;i<5;i++) star(c,8 + i*12,22,5.5,i < 3 ? PAL.mostarda : '#d8cfb8');
    txt(c,'★',32,48,18,PAL.tinta,'center',FD);
  },
  /* os lugares e os imprevistos que não têm ícone na lojinha */
  'p-garagem': c => {   // uma casinha simples, com o portão da garagem
    c.beginPath(); c.moveTo(10,30); c.lineTo(32,12); c.lineTo(54,30); c.closePath(); fs(c,PAL.formica,2);
    rr(c,14,30,36,26,2); fs(c,'#F1E6C8',2);
    rr(c,20,38,24,18,1.5); fs(c,PAL.cromo,1.6);
    c.strokeStyle = PAL.cromoEsc; c.lineWidth = 1.2; for (let y=42;y<=54;y+=4){ c.beginPath(); c.moveTo(20,y); c.lineTo(44,y); c.stroke(); }
  },
  'i-quebra': c => {
    circ(c,32,32,20); fs(c,PAL.mostarda,2.4);
    c.save(); c.translate(32,32); c.rotate(-0.7);
    rr(c,-3,-4,6,22,2); fs(c,PAL.cromo,1.8);
    c.beginPath(); c.arc(0,-10,8,0.6,Math.PI*2-0.6+Math.PI,false); c.closePath(); fs(c,PAL.cromo,1.8);
    rr(c,-3,-19,6,8,1); c.fillStyle = PAL.mostarda; c.fill();
    c.restore();
  },
  'i-chuva': c => {
    [[22,30,9],[33,24,11],[44,31,9]].forEach(a => { circ(c,a[0],a[1],a[2]); c.strokeStyle = PAL.tinta; c.lineWidth = 5; c.stroke(); });
    [[22,30,9],[33,24,11],[44,31,9]].forEach(a => { circ(c,a[0],a[1],a[2]); c.fillStyle = '#CFD8E3'; c.fill(); });
    c.fillStyle = '#CFD8E3'; c.fillRect(22,30,22,9);
    c.strokeStyle = '#2F6FB5'; c.lineWidth = 2.6; c.lineCap = 'round';
    [[20,46,17,54],[32,46,29,54],[44,46,41,54]].forEach(l => { c.beginPath(); c.moveTo(l[0],l[1]); c.lineTo(l[2],l[3]); c.stroke(); });
  },
  'i-feriado': c => {
    c.strokeStyle = PAL.tinta; c.lineWidth = 1.8; c.beginPath(); c.moveTo(6,16); c.quadraticCurveTo(32,34,58,16); c.stroke();
    ['#E0523C','#F2C23D','#3C7BD9','#3E9B5A','#E0523C'].forEach((col,i) => {
      const x = 12 + i*10, y = 16 + Math.sin((x - 6) / 52 * Math.PI) * 11;
      c.beginPath(); c.moveTo(x-4,y); c.lineTo(x+4,y); c.lineTo(x,y+12); c.closePath(); fs(c,col,1.4);
    });
    star(c,32,50,7,PAL.mostarda);
  },
  'i-junina': c => {   // o fio de bandeirinhas juninas e uma espiga de milho
    c.strokeStyle = PAL.tinta; c.lineWidth = 1.8; c.beginPath(); c.moveTo(6,12); c.quadraticCurveTo(32,30,58,12); c.stroke();
    BAND_JUNINA.forEach((col,i) => {
      const x = 12 + i*10, y = 12 + Math.sin((x - 6) / 52 * Math.PI) * 9;
      c.beginPath(); c.moveTo(x-4,y); c.lineTo(x+4,y); c.lineTo(x,y+11); c.closePath(); fs(c,col,1.4);
    });
    c.save(); c.translate(32,46); c.scale(1.1,1.1); drawJunino(c,'milho'); c.restore();
  },
  'i-jogo': c => {   // a bola no campo
    rr(c,6,38,52,18,4); fs(c,'#3E9B4F',2); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(32,38); c.lineTo(32,56); c.stroke();
    circ(c,32,26,15); fs(c,'#fff',2.2);
    c.fillStyle = PAL.tinta; c.beginPath(); for (let i=0;i<5;i++){ const a = -Math.PI/2 + i*Math.PI*2/5; i ? c.lineTo(32 + Math.cos(a)*6,26 + Math.sin(a)*6) : c.moveTo(32 + Math.cos(a)*6,26 + Math.sin(a)*6); } c.closePath(); c.fill();
    c.strokeStyle = PAL.tinta; c.lineWidth = 1.2; for (let i=0;i<5;i++){ const a = -Math.PI/2 + i*Math.PI*2/5; c.beginPath(); c.moveTo(32 + Math.cos(a)*6,26 + Math.sin(a)*6); c.lineTo(32 + Math.cos(a)*14.4,26 + Math.sin(a)*14.4); c.stroke(); }
  },
  'i-critico': c => {   // o caderninho e a caneta
    rr(c,14,6,30,44,4); fs(c,'#FFF8E3',2.2); c.fillStyle = PAL.faixa; c.fillRect(14,6,8,44);
    c.strokeStyle = 'rgba(34,32,28,.45)'; c.lineWidth = 1.6; c.beginPath(); [18,26,34,42].forEach(y => { c.moveTo(28,y); c.lineTo(40,y); }); c.stroke();
    c.lineCap = 'round'; c.strokeStyle = PAL.tinta; c.lineWidth = 6; c.beginPath(); c.moveTo(38,40); c.lineTo(54,12); c.stroke(); c.strokeStyle = PAL.mostarda; c.lineWidth = 3; c.beginPath(); c.moveTo(38,40); c.lineTo(54,12); c.stroke();
  },
  'b-michelzao': c => {   // v10.10: as três estrelas do guia
    star(c,16,34,10,PAL.mostarda); star(c,32,24,12,PAL.mostarda); star(c,48,34,10,PAL.mostarda);
    txt(c,'Michelzão',32,54,11,PAL.tinta,'center',FD);
  },
  'i-boato': c => {   // o megafone
    c.beginPath(); c.moveTo(10,24); c.lineTo(26,24); c.lineTo(48,10); c.lineTo(48,46); c.lineTo(26,34); c.lineTo(10,34); c.closePath(); fs(c,PAL.mostarda,2.2);
    rr(c,24,34,9,14,2); fs(c,PAL.tinta,1.6);
    c.strokeStyle = PAL.tinta; c.lineWidth = 2; c.lineCap = 'round'; [[52,20,58,16],[53,28,60,28],[52,36,58,40]].forEach(l => { c.beginPath(); c.moveTo(l[0],l[1]); c.lineTo(l[2],l[3]); c.stroke(); });
  },
  'i-gripe': c => {   // termômetro
    rr(c,28,8,8,34,4); fs(c,'#fff',2); circ(c,32,48,9); fs(c,PAL.perigo,2);
    c.fillStyle = PAL.perigo; c.fillRect(30.5,20,3,26);
    c.strokeStyle = PAL.tinta; c.lineWidth = 1.2; for (let y=14;y<=34;y+=5){ c.beginPath(); c.moveTo(36,y); c.lineTo(40,y); c.stroke(); }
  },
  'i-apito': c => {   // apito com as ondinhas de som
    circ(c,28,36,13); fs(c,PAL.inox,2); circ(c,28,36,4.5); fs(c,PAL.tinta,1.4);
    rr(c,34,24,22,9,3); fs(c,PAL.inox,2);
    c.strokeStyle = PAL.alerta; c.lineWidth = 2.4; c.lineCap = 'round';
    [8,13].forEach(r => { c.beginPath(); c.arc(20,18,r,Math.PI*1.1,Math.PI*1.6); c.stroke(); });
  },
  'i-fiscal': c => {   // prancheta com o visto
    rr(c,14,10,36,46,4); fs(c,PAL.madeira,2); rr(c,19,16,26,36,2); fs(c,'#fff',1.6); rr(c,25,7,14,8,3); fs(c,PAL.cromo,1.6);
    c.strokeStyle = PAL.cromoEsc; c.lineWidth = 1.4; [26,33].forEach(y => { c.beginPath(); c.moveTo(23,y); c.lineTo(41,y); c.stroke(); });
    c.strokeStyle = PAL.ok; c.lineWidth = 3.2; c.beginPath(); c.moveTo(23,43); c.lineTo(28,48); c.lineTo(38,37); c.stroke();
  }
};
/* o ícone da lojinha de cada ficha `l-` (o da Água da torneira e do assento segue o ponto) */
const MANUAL_ICO = { 'l-tenis':'tenis', 'l-corrida':'corrida', 'l-cafeteira':'cafeteira', 'l-bandeja':'bandeja', 'l-sudoku':'sudoku', 'l-ventilador':'ventilador', 'l-triturador':'triturador', 'l-pratos':'pratos', 'l-louca':'louca', 'l-luvas':'luvas', 'l-bandejaG':'bandejaG', 'l-amortece':'amortece', 'l-pochete':'pochete', 'l-gala':'gala', 'l-cardMesa':'cardMesa', 'l-compactador':'compactador', 'l-campainha':'campainha', 'l-arcond':'arcond', 'l-lavaLoucas':'lavaLoucas', 'l-luzJantar':'luzJantar', 'l-clima':'clima',
  'l-tvsom':'ambiente', 'l-tvs':'tvs', 'l-couvert':'couvert', 'l-musica':'musica', 'l-fogao':'fogao-ind', 'l-cardapio':'cardapio', 'l-barraca':'barraca', 'l-salao':'g-salao', 'l-luxo':'luxo', 'l-manut':'m-fogao', 'l-divulga':'div-redes', 'l-banco':'banco', 'l-mudanca':'mudanca', 'l-caixa':'contas',
  'l-noite':'noite', 'p-industrial':'mudanca', 'p-avenida':'mudanca-av', 'p-terraco':'mudanca-te' };
function manualIcone(f){
  const nv = game.ponto.nivel;
  if (f.id === 'l-maquina') return nv >= 3 ? 'aguas' : nv === 2 ? 'jarra' : 'maquina';
  if (f.id === 'l-assento') return nv === 4 ? 'poltronas' : nv === 3 ? 'sofas' : 'assento';
  if (f.id.indexOf('e-') === 0) return f.quem;
  if (f.ico) return f.ico;
  return MANUAL_ICO[f.id] || null;
}
function manualNome(f){ return f.id === 'l-maquina' ? upgradeDe(UPGRADES.find(u => u.id === 'maquina'), game.ponto).name : f.nome; }
/* o retrato de um cliente: as pessoas do tipo (makePeople) com o sorteio trocado por uma semente, para ser sempre o mesmo */
function manualSementeDe(id){ let h = 7; for (let i = 0; i < id.length; i++) h = (Math.imul(h, 31) + id.charCodeAt(i)) | 0; return h; }
function manualCliente(c, f){
  const t = f.tipo, antes = Math.random;
  Math.random = semente(manualSementeDe(f.id));
  try {
    if (t === 'vip'){
      drawPerson(c,{skin:4,hair:3,hairC:'#1B1512',pants:'#2F3E5C',shades:true},28,60,{shirt:CHAIRS[2].c,mood:0,s:0.85});
      drawVipBadge(c,40,14,0);
    } else if (t === 'exigente'){   // v10.1
      drawPerson(c,{skin:3,hair:2,hairC:'#2A1D17',pants:'#2F3E5C',chapeu:true,accC:'#2F5F8A'},28,60,{shirt:CHAIRS[1].c,mood:0,s:0.85});
      drawVipBadge(c,42,14,0,true);
    } else if (t === 'braulio'){   // v10.10: bigode grande e paletó bordô
      drawPerson(c,{skin:2,hair:3,hairC:'#1B1512',pants:'#2F3E5C',bigode:true,paleto:AB_COR.aurora},28,60,{shirt:AB_COR.aurora,mood:0,s:0.85});
      drawVipBadge(c,42,14,0,true);
    } else if (t === 'veg'){
      drawPerson(c,makePeople('estudante',1)[0],22,60,{shirt:CHAIRS[3].c,mood:0,s:0.72});
      drawDish(c,'pfVeg',46,42,0.8);
    } else {
      const T = CUSTOMER_TYPES[t], n = T.retira ? 1 : T.size[0], ps = makePeople(t, n);
      const s = n === 1 ? 0.84 : n === 2 ? 0.66 : 0.52, sp = n === 2 ? 22 : 17;
      ps.forEach((p, i) => drawPerson(c,p,32 + (i - (ps.length - 1) / 2) * sp,n === 1 ? 61 : n === 2 ? 58 : 55,{shirt:CHAIRS[(i + 1) % 4].c,mood:0,s}));
    }
  } finally { Math.random = antes; }
}
/* v12.14: o desenho das fichas de curso: o mesmo do cartão (com a cabecinha de quem aprende, quando o cartão tem) */
function manualDesenhoCurso(f){
  if (f.curso) return cursoCabeca(cursoIcon(cursoOf(f.curso.id), f.curso.av, f.curso.ponto), 'tonhao');
  if (!f.eq) return null;
  const { quem, id } = f.eq;
  if (!f.eq.item) return tipCanvas(c => c.drawImage(upgradeIcon(quem), 0, 0, 64, 64));
  if (quem === 'dani') return cursoCabeca(cursoItemIcon('doce', id === 'confAlta' ? 8 : id === 'confGourmet' ? 5 : 1), 'dani');
  if (quem === 'joca') return cursoCabeca(cursoItemIcon('cafeesp', id === 'espresso' ? 0 : 2), 'joca');
  if (quem === 'anselmo') return cursoCabeca(cursoItemIcon('drink', drinkIdx(DRINKS.autor[0].id)), 'anselmo');
  return cursoCabeca(cursoItemIcon('dish'), 'lia');
}
function manualCanvas(f, aberta){
  const cv = manualDesenhoCurso(f) || tipCanvas(c => {
    if (DES_BASICO[f.id]) return DES_BASICO[f.id](c);
    if (f.id.indexOf('c-') === 0) return manualCliente(c, f);
    const ico = manualIcone(f);
    if (ico) c.drawImage(upgradeIcon(ico), 0, 0, 64, 64);
  });
  cv.setAttribute('aria-hidden', 'true');
  if (!aberta){   // ficha trancada: só a silhueta
    const g = cv.getContext('2d');
    g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#3A3630'; g.fillRect(0,0,cv.width,cv.height); g.globalCompositeOperation = 'source-over';
  }
  return cv;
}
function manualAberta(id){ return game.manualAberta(id); }
/* a bolinha "novo" nos 3 botões do Manual (menu, pausa e lojinha) enquanto houver ficha por ver */
function manualBolinha(){
  const sv = game.manualReal, n = !devLivre() && !!sv && (sv.manualNovo || []).length > 0;
  ['btn-manual', 'btn-pause-manual', 'btn-shop-manual'].forEach(id => { const b = $(id); if (b) b.classList[n ? 'add' : 'remove']('novo'); });
}
let manualAba = 'basico', manualVolta = 'menu', manualEls = {};
function manualTracosDe(f){
  if (f.tipo) return manualTracos(f.tipo, { aberta:manualAberta });
  if (f.quem) return manualTracos(f.quem, { save:game.manualReal });
  return manualTracosItem(f, manualAberta);
}
function buildManual(){
  const sv = game.manualReal, box = $('manual-grid'), abas = $('manual-abas');
  iconeVez++; clearEl(box); clearEl(abas); manualEls = {};
  const temNovo = aba => !devLivre() && (sv.manualNovo || []).some(id => { const f = manualFicha(id); return (f && f.aba === aba) || (aba === 'caderno' && id.indexOf('cad:') === 0); });
  const cadVis = devLivre() || pontoOf(sv.salao && sv.salao.ponto).nivel >= 2;   // v12.10.2: o Caderno da Rosa, da área industrial em diante
  if (!cadVis && manualAba === 'caderno') manualAba = 'basico';
  const soAbertas = aba => aba === 'cursos' || aba === 'luxo';   // v12.14: sem "???" nessas abas, e elas somem enquanto não tiverem nenhuma ficha aberta
  const temFicha = aba => !soAbertas(aba) || MANUAL.some(f => f.aba === aba && manualAberta(f.id));
  if (!temFicha(manualAba)) manualAba = 'basico';
  MANUAL_ABAS.filter(a => (a[0] !== 'caderno' || cadVis) && temFicha(a[0])).forEach(a => {
    const b = el('button', null, a[1]); b.type = 'button'; b.setAttribute('data-v', a[0]);
    b.setAttribute('aria-pressed', a[0] === manualAba ? 'true' : 'false');
    if (a[0] !== manualAba && temNovo(a[0])) b.classList.add('novo');
    b.addEventListener('click', () => { Sfx.init(); Sfx.tap(); manualAba = a[0]; buildManual(); box.scrollTop = 0; });
    abas.appendChild(b);
  });
  if (manualAba === 'caderno'){
    const paginas = devLivre() ? Object.keys(CADERNO) : cadernoPaginas(sv.cursos), novasC = devLivre() ? [] : (sv.manualNovo || []).filter(id => id.indexOf('cad:') === 0);
    box.classList.add('caderno');
    paginas.forEach(k => {
      const t = cadernoTexto(k), card = el('div', 'pagina' + (novasC.indexOf('cad:' + k) >= 0 ? ' nova' : '') + (k.split('.')[1] === 'terraco' ? ' tonhao' : ''));
      card.setAttribute('data-id', k); card.setAttribute('role', 'listitem');
      card.appendChild(el('b', null, t.titulo)); card.appendChild(el('i', 'frase', '\u201C' + t.frase + '\u201D')); card.appendChild(el('span', 'receita', t.receita));
      box.appendChild(card);
    });
    game.manualVista(paginas.map(k => 'cad:' + k)); manualBolinha(); return;
  }
  box.classList.remove('caderno');
  const fichas = MANUAL.filter(f => f.aba === manualAba && (!soAbertas(manualAba) || manualAberta(f.id))), novas = devLivre() ? [] : (sv.manualNovo || []).filter(id => fichas.some(f => f.id === id));
  fichas.forEach(f => {
    const ab = manualAberta(f.id), card = el('div', 'ficha' + (ab ? '' : ' trancada') + (novas.indexOf(f.id) >= 0 ? ' nova' : ''));
    card.setAttribute('data-id', f.id); card.setAttribute('role', 'listitem');
    card.appendChild(manualCanvas(f, ab));
    card.appendChild(el('b', null, ab ? manualNome(f) : '???'));
    card.appendChild(el('span', 'linha', ab ? f.linha : 'Aparece mais adiante na história.'));
    const tr = ab ? manualTracosDe(f) : [];
    if (tr.length){ const t = el('div', 'tracos'); tr.forEach(x => t.appendChild(el('i', 'tr', x))); card.appendChild(t); }
    box.appendChild(card); manualEls[f.id] = card;
  });
  game.manualVista(fichas.map(f => f.id));   // abrir a aba tira o "novo" das fichas dela
  manualBolinha();
}
let manualOrigem = null;
/* abre o Manual na aba da ficha (rolando até ela e destacando por um instante); sem ficha, no Básico (ou na 1ª aba com ficha nova, fora da lojinha).
   volta: de onde veio ('menu', 'pause' ou 'shop'; o Voltar leva para lá) */
function abrirManual(fichaId, volta){
  manualVolta = volta || 'menu'; manualOrigem = fichaId || null;
  const f = fichaId ? manualFicha(fichaId) : null, sv = game.manualReal;
  if (f) manualAba = f.aba;
  else {
    const nova = manualVolta === 'shop' || devLivre() ? null : (sv.manualNovo || []).map(manualFicha).find(x => x), cn = manualVolta !== 'shop' && !devLivre() && (sv.manualNovo || []).some(id => id.indexOf('cad:') === 0);
    manualAba = nova ? nova.aba : cn ? 'caderno' : 'basico';
  }
  buildManual(); showOnly(['ov-manual']);
  { const v = $('btn-manual-voltar'); if (v && v.focus) v.focus({ preventScroll:true }); }   // v12.14.3: o foco vai para o Voltar
  const box = $('manual-grid'), card = f ? manualEls[f.id] : null;
  if (box && !card) box.scrollTop = 0;
  if (card){
    if (card.scrollIntoView) card.scrollIntoView({ block:'nearest' });
    // v12.14: o "?" de um cartão com opções destaca a ficha dele e as opções (as do ponto de agora)
    const juntas = [card].concat(MANUAL.filter(x => x.grupo === f.id && (!x.ponto || x.ponto === game.ponto.nivel) && manualAberta(x.id)).map(x => manualEls[x.id]).filter(Boolean));
    juntas.forEach(c => c.classList.add('foco')); setTimeout(() => juntas.forEach(c => c.classList.remove('foco')), 1500);
  }
}
function fecharManual(){
  if (manualVolta === 'pause') showOnly(['ov-pause']);
  else if (manualVolta === 'desafios'){ buildDesafios(); showOnly(['ov-desafios']); }   // v12
  else if (manualVolta === 'shop'){
    buildShop(); showOnly(['ov-shop']);
    const g = $('shop-grid'), q = manualOrigem && g && g.querySelector ? g.querySelector('.qm[data-ficha="' + manualOrigem + '"]') : null;   // v12.14.3: e volta ao "?" de onde veio
    if (q) q.focus({ preventScroll:true });
  }
  else { buildMenu(); showOnly(['ov-menu']); }
}

