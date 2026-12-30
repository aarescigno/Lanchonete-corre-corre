/* ---------- troca de telas ---------- */
game.hooks.state = function(s){
  if (s === 'menu'){ game.resetDay(game.proxDia); game.menuEgg(); buildMenu(); devSync(); showOnly(['ov-menu']); }   // (v12.12.1: menuEgg, a pirueta pedida no modo dev)
  else if (s === 'desafios'){ game.sairDesafio(); game.resetDay(game.proxDia); buildDesafios(); showOnly(['ov-desafios']); }   // v12: a tela de Desafios (o save de verdade volta, se estava no de mentira)
  else if (s === 'teste'){ game.sairDesafio(); game.resetDay(game.proxDia); buildTeste(); showOnly(['ov-teste']); }   // v12.3.1: a tela do Teste de habilidade (modo dev); como nos Desafios, o save de verdade volta
  else if (s === 'testefase'){ game.sairDesafio(); game.resetDay(game.proxDia); testeFaseAbre(); showOnly(['ov-teste-fase']); }   // v12.4: a tela da fase do Teste (a equipe)
  else if (s === 'desafiofim'){ buildDesafioFim(); showOnly(['ov-desafio-fim']); }
  else if (s === 'testefim'){ buildTesteFim(); showOnly(['ov-teste-fim']); }   // v12.2: o fim do Teste de habilidade (o relatório)
  else if (s === 'intro'){
    const d = game.day;
    if (game.desafio){   // v12: o nome do Desafio no título e o aviso dele no lugar do aviso do dia
      $('intro-title').textContent = game.desafio.nome;
      $('intro-goal').textContent = 'Meta: ' + fmt(d.meta) + ' · ★★ ' + fmt(bomGoal(d)) + ' · ★★★ ' + fmt(d.expert);
      $('intro-note').textContent = game.desafio.aviso; $('intro-manut').textContent = '';
      showOnly(['ov-intro']); return;
    }
    if (game.mode === 'semfim'){
      $('intro-title').textContent = 'Turno sem fim';
      $('intro-goal').textContent = 'Todas as mesas abertas e freguesia cada vez mais rápida.';
      $('intro-note').textContent = 'Grupo bravo tira uma estrela. Sem estrelas, acabou.';
    } else {
      $('intro-title').textContent = 'Dia ' + d.n + (d.semana ? ' · ' + d.semana : '');
      $('intro-goal').textContent = 'Meta: ' + fmt(d.meta) + ' · ★★ ' + fmt(bomGoal(d)) + ' · ★★★ ' + fmt(d.expert);
      // v8.2.3: reiniciou no meio com gente na espera ou nas mesas: a multa de quem foi embora bravo
      const en = game.encerrado; game.encerrado = null;
      // v9.6.4: sem a Efood aberta (conversa dos entregadores pendente), o dia 4 não fala do entregador; o texto vem uma vez, no 1º dia com a Efood aberta
      let nota = d.note;
      if (game.mode === 'carreira'){
        const sv = game.save;
        if (d.nu === 'entregador' && !efoodAberto(sv)) nota = 'Dia de movimento!';
        else if (d.n >= HIST_ENTREGA.dia && efoodAberto(sv) && !sv.efoodNota){ nota = DAYS[3].note; sv.efoodNota = 1; writeSave(sv); }
      }
      // v12.15.5: com um acontecimento no dia, a frase do dia da semana não desmente o aviso dele
      if (d.semana && nota === d.note && (game.noite || (game.visita && game.visita.boato) || (MANUT.on && (EVENTOS[game.evento] || CLIMA[game.clima])))) nota = '';
      $('intro-note').textContent = (en ? 'Você largou o dia no meio: multa de ' + fmt(en.multa) + '. ' : '') + (nota || '') + (d.n === 1 && !game.save.treino ? ' Primeira vez? Faça a Missão zero, no menu.' : '');
    }
    $('intro-manut').textContent = [game.mode === 'carreira' ? game.capLinha() : '', introEncomenda(), introExigente(), introBanco(), introManut()].filter(Boolean).join(' ');
    showOnly(['ov-intro']);
  }
  else if (s === 'playing'){ pausaReset(); showOnly([]); }   // v9.6.13
  else if (s === 'treinoend'){ $('btn-treino-dia1').textContent = game.proxDia > 1 ? 'Continuar: dia ' + game.proxDia : 'Começar o dia 1'; showOnly(['ov-treino']); }
  else if (s === 'paused'){
    pausaReset();   // v9.6.13
    manualBolinha();
    // v8.2.2: só o dia completo rende; interrompido, não paga nem ganha nada
    const nb = game.bravosSeSair.length, mb = game.multaSeSair;
    $('pause-note').textContent = game.mode !== 'carreira' ? '' : game.teste ? 'Se sair agora, não sai relatório.' : game.desafio ? 'Se sair agora, não vale medalha.' : 'Se sair agora, o dia não conta.'
      + (nb ? ' Quem está aqui vai embora bravo: multa de ' + fmt(mb) + '.' : '');
    showOnly(['ov-pause']);
  }
  else if (s === 'dayend'){ buildEnd(); if (game.result && game.result.noite) showOnly(['ov-end']);   // v10.10: na noite da estrela os resultados vêm primeiro; a conversa e o boletim, ao seguir
    else if (game.mode === 'carreira' && game.save.histV === 1 && histLiga()) fluxoHistoria(() => showOnly(['ov-end'])); else showOnly(['ov-end']); }   // v9.6.10: as conversas vêm antes dos resultados (a tela já está montada, porque a conversa reinicia o dia)
  else if (s === 'shop'){ shopGrupo = shopEntra ? shopGrupoDe(shopEntra) : shopEntraG || 'lanchonete'; shopTab = shopEntra; shopEntra = null; shopEntraG = null; shopTopo = true; buildShop(); showOnly(['ov-shop']); }
  else if (s === 'falencia'){ buildFalencia(); showOnly(['ov-falencia']); }
  else if (s === 'endlessend'){ buildEndless(); showOnly(['ov-endless']); }
};

let shopEntraG = null;   // v9.0.4: o grupo que a lojinha abre (nos cartões) depois da conversa de um cartão novo
let shopEntra = null;   // v9.0.1: a seção que a lojinha abre direto (depois da conversa do cardápio)
/* v9: a encomenda do setor do dia (área industrial) vem avisada, para dar tempo de adiantar marmitas no "+ marmita" */
function introEncomenda(){
  const e = game.mode === 'carreira' ? game.encomendaDia : null;
  return e ? 'Encomenda do setor de montagem: ' + e.lote + ' marmitas, lá pelo começo da tarde.' : '';
}
/* v10.1: o exigente que saiu bravo ontem tirou gente de hoje */
function introExigente(){ return game.mode === 'carreira' && game.exigBravoF(game.day) < 1 ? EXIGENTE.aviso : ''; }
/* introdução do dia (v8.3): o caixa no negativo (e quantos dias faltam para o banco cobrir à força) e a parcela do dia */
function introBanco(){
  if (game.mode !== 'carreira') return '';
  const sv = game.save, out = [];
  if (sv.bank < 0){
    const falta = BANCO.neg - sv.neg;
    out.push(falta > 0 ? 'Caixa no negativo! Mais ' + (falta + 1) + ' dias assim e o banco cobre à força, com juros.' : 'Caixa no negativo! Se fechar hoje assim, o banco cobre à força, com juros.');
  }
  if (sv.emp.atr) out.push('Parcela atrasada! Feche o dia com ' + fmt(game.devido) + ' no caixa, ou o banco toma a lanchonete.');
  else if (sv.emp.resto && carencia(sv.emp, game.day.n)) out.push('Reforma da garagem: a 1ª parcela vence no fim do dia ' + sv.emp.ini + '.');
  else if (sv.emp.resto) out.push('Parcela do banco hoje: ' + fmt(game.parcela) + '.');
  return out.join(' ');
}
/* introdução do dia (v8): o clima do dia e o estado do fogão, da geladeira e da cafeteira (com o risco de quebrar) */
function introManut(){
  if (game.mode !== 'carreira') return '';
  const out = [];
  if (game.noite) out.push(NOITE.aviso);   // v10.10: a noite da estrela vem em primeiro lugar
  if (game.visita && game.visita.boato) out.push(CRITICO.boato);   // v10.9: o boato do Bráulio
  if (!MANUT.on) return out.join(' ');
  const m = game.manut, cl = CLIMA[game.clima], ev = EVENTOS[game.evento];
  if (ev) out.push(ev.aviso); else if (cl) out.push(cl.aviso);   // v10.6: o evento de bairro vem primeiro (e no lugar do clima)
  if (game.fiscal) out.push(FISCAL.aviso);   // v9.4
  const lista = c => game.day.n >= MANUT.dia ? MANUT.equip.filter(q => manutChance(m[q.id]) === c).map(q => q.name.toLowerCase()) : [];
  const frase = (l, txt) => l.length ? ' ' + l.join(' e ').replace(/^./, x => x.toUpperCase()) + ': ' + txt + '.' : '';
  const vai = lista(1), pode = lista(MANUT.chanceVermelho);
  if (vai.length || pode.length) out.push((frase(vai, 'alto risco de quebra') + frase(pode, 'risco de quebra durante o expediente')).trim());
  return out.join(' ');
}
/* carreira (v8.3, campanha): sempre o próximo dia; do dia 2 em diante (no modo dev, desde o dia 1), a lojinha abre antes
   da introdução do dia. n = 0: a Missão zero (v8.2) */
/* v11.11: recomeçar do zero refaz tudo: a abertura (que segue para a Missão zero); no modo dev, só o menu */
function recomeca(){ game.resetProgress(); if (DEV.on) game.setState('menu'); else abrirAbertura('auto'); }
function playCareer(n){
  if (n === 0) return game.startTreino();
  if (game.save.fechou) return recomeca();   // v8.3.1: o banco tomou a lanchonete; só resta recomeçar
  fluxoHistoria(() => { const p = game.proxDia; if (p >= 2 || DEV.on) game.goShop(p); else game.startDay(p); });
}
/* conversas do Modo História (v8.7): balões sobre o salão do dia que vem, parado e escurecido; um toque passa, Pular fecha */
function convLive(){ const e = $('conv-live'); if (e) e.textContent = game.conversa ? game.conversa.texto() : ''; }
const CAMPOS_DIA = ['result', 'manualDia', 'money', 'custo', 'contas', 'paid', 'paidDiv', 'conserto', 'pontos', 'stats', 'avals', 'multaVig'];
/* v12.15.5: `b` diz se toca a versão B; sem ele, o capítulo decide pelo save (antesB, depoisB) */
function falar(tipo, depois, b){
  const c = HISTORIA[game.save.cap - 1], lista0 = Array.isArray(tipo) ? tipo : c && c[tipo];   // v9.0.1: ou a lista de falas direto
  if (!lista0 || !lista0.length) return depois();
  if (b === undefined && c && !Array.isArray(tipo) && c[tipo + 'B']) b = c[tipo + 'B'](game.save);
  const falas = falasDoEstado(lista0, !!b, game.save);
  const fimDia = game.state === 'dayend' ? CAMPOS_DIA.map(k => [k, game[k]]) : null;   // v9.6.10: no fim do dia, o resultado e as contas do dia seguem valendo para a tela de resultados
  game.resetDay(game.proxDia);
  if (fimDia) fimDia.forEach(([k, v]) => { game[k] = v; });
  game.conversa = new Conversa(falas, () => { game.conversa = null; convLive(); depois(); }, RM);
  game.conversa.onFala = convLive; convLive();
  showOnly(['ov-conversa']);
}
/* toca a conversa pendente (a de depois fecha o capítulo e abre o seguinte, com a de antes) e só então chama fim();
   ao fechar o último capítulo, o cartão "Continua na próxima versão" vem antes */
let contFim = null;
/* o cartão de fim de capítulos (v9): o do último capítulo de cada ponto manda para a mudança na lojinha ou para a próxima versão (v9.1: HISTORIA.fim) */
function contTexto(){
  const ind = game.save.cap > HISTORIA.length;
  const c = HISTORIA[Math.min(game.save.cap, HISTORIA.length + 1) - 2], fim = (c && c.fim) || { h:'Fim dos capítulos', p:'' };   // v9.1: o texto vem do último capítulo de cada ponto (HISTORIA.fim)
  const g = game.save.guia;
  $('cont-h').textContent = fim.h;
  $('cont-p').textContent = (g && g.est >= 3 && fim.p3) || fim.p;   // v11: com 3 estrelas na 1ª noite, o cartão fala da nota mais alta na parede
  $('cont-s').textContent = fim.p3 ? 'Os dias continuam, sem objetivo.' : ind ? 'Enquanto isso, a lanchonete segue aberta: os dias continuam, sem objetivo, e a história espera por você.' : 'Enquanto isso, a lanchonete segue aberta: os dias continuam, sem objetivo.';
}
/* v9.6.10: as conversas vêm no fim do turno, antes dos resultados. A de capítulo (depois e antes) toca sempre e não conta;
   das de cartão e presente tocam até 2 por fim de dia (n), na ordem fixa abaixo; as outras esperam, pendentes, para o dia seguinte */
const CONV_MAX = 2;
function fluxoHistoria(fim, n){
  const sv = game.save, gs = sv.guia; n = n || 0;
  const cont = () => { contFim = () => fluxoHistoria(fim, n); contTexto(); showOnly(['ov-continua']); };
  const fimFinal = () => { gs.visto = gs.est; writeSave(sv); gs.ver === 1 ? abreBoletim(() => { gs.ver = 0; writeSave(sv); cont(); }) : cont(); };   // v12.14.5: quem fechou o jogo no meio do final também vê o cartão do fim
  // v11: save da v10.10 já com estrela e sem a cena final vista: toca antes de qualquer conversa, com os créditos
  if (gs && gs.est >= 1 && !gs.visto && sv.cap > HISTORIA.length && sv.conversa !== 'depois' && histLiga())
    return tocaFinal(gs.est, 0, true, gs.ver === 1 ? fimFinal : () => { gs.visto = gs.est; writeSave(sv); fluxoHistoria(fim, n); });
  if (sv.conversa === 'depois') return falar('depois', () => {
    const ultimo = sv.cap === HISTORIA.length;   // o capítulo 14 acaba: a cena final, os créditos e o boletim vêm antes do cartão do fim
    if (game.avancaCap()){
      if (!ultimo || !gs || gs.est < 1) return cont();
      return tocaFinal(gs.est, 0, true, fimFinal);
    } else fluxoHistoria(fim, n);
  });
  if (sv.conversa === 'antes') return falar('antes', () => {
    game.save.conversa = null; writeSave(game.save);
    const R = ARCO.find(A => A.id === 'roda');   // v12.15.5: a roda da equipe vem logo depois do antes do cap. 14, sem contar no limite
    if (sv.cap === 14 && sv.arco.roda !== 1 && !(sv.guia && sv.guia.est)) return falar(R.falas, () => { sv.arco.roda = 1; writeSave(sv); fluxoHistoria(fim, n); }, R.qualB(sv));
    fluxoHistoria(fim, n);
  });
  if (sv.guia && sv.guia.ver === 1){   // v10.10: o veredito da noite da estrela: a conversa do "recomendado" (a 1ª vez sem nenhuma estrela) e o boletim
    const bol = () => abreBoletim(() => { sv.guia.ver = 0; writeSave(sv); fluxoHistoria(fim, n); });
    const veredito = () => sv.guia.est === 0 && !sv.guia.convRec ? falar(HIST_RECOMENDA.falas, () => { sv.guia.convRec = 1; writeSave(sv); bol(); }) : bol();
    // v11: estrela nova depois da 1ª: a placa e as cenas ainda não vistas, sem créditos, antes do boletim
    return sv.guia.visto >= 1 && sv.guia.est > sv.guia.visto ? tocaFinal(sv.guia.est, sv.guia.visto, false, () => { sv.guia.visto = sv.guia.est; writeSave(sv); veredito(); }) : veredito();
  }
  if (n >= CONV_MAX) return fim();
  const prox = () => fluxoHistoria(fim, n + 1);
  const libera = id => { const L = liberaOf(id); return falar(L.falas, () => { sv.libera[id] = 1; writeSave(sv); shopEntraG = shopGrupoDe(id); prox(); }, !!(L.qualB && L.qualB(sv))); };   // v9.0.4
  const lib = id => sv.libera[id] === 'pend' ? () => libera(id) : null;
  const passos = [
    () => sv.convSocorro === 'pend' ? () => falar(socorroFalas(sv), () => { sv.convSocorro = 1; writeSave(sv); prox(); }) : null,   // v9.6.13: a 2ª chance do banco
    () => sv.convNota === 'pend' ? () => falar(HIST_NOTA.falas, () => { sv.convNota = 1; writeSave(sv); prox(); }, HIST_NOTA.qualB(sv)) : null,   // v11.11.1: a 1ª nota baixa do dia
    () => sv.convExig === 'pend' ? () => falar(HIST_EXIGENTE.falas, () => { sv.convExig = 1; writeSave(sv); prox(); }) : null,   // v10.1: o cliente exigente
    () => sv.convCrit === 'pend' ? () => falar(HIST_CRITICO.falas, () => { sv.convCrit = 1; writeSave(sv); prox(); }, HIST_CRITICO.qualB(sv)) : null,   // v10.9: o crítico era o freguês do caderninho
    () => sv.convEnt === 'pend' ? () => falar(HIST_ENTREGA.falas, () => { sv.convEnt = 1; writeSave(sv); prox(); }) : null,   // v9.6.2; v9.6.4
    () => lib('salao'), () => lib('bia'), () => lib('manut'),
    () => sv.convDiv === 'pend' ? () => falar(HIST_DIVULGA.falas, () => { sv.convDiv = 1; writeSave(sv); shopEntra = 'divulga'; prox(); }) : null,   // v9.0.2
    () => sv.convPlanta === 'pend' ? () => falar(HIST_PLANTA.falas, () => { sv.convPlanta = 1; sv.decor.espada = 1; writeSave(sv); prox(); }) : null,   // v9.6.10
    () => sv.convQuit === 'pend' ? () => falar(HIST_QUITOU.falas, () => { sv.convQuit = 1; writeSave(sv); prox(); }) : null,   // v10.5.2: a reforma quitada
    () => sv.convTeto === 'pend' ? () => falar(HIST_TETO.falas, () => { sv.convTeto = 1; writeSave(sv); prox(); }) : null,   // v10.5.2: o teto da Garagem
    () => sv.convCard === 'pend' ? () => falar(cursoFeito(sv.cursos) ? HIST_CARDAPIO.fez : HIST_CARDAPIO.falas, () => { sv.convCard = 1; writeSave(sv); shopEntra = 'cardapio'; prox(); }) : null,
    () => lib('melhorias'), () => lib('luxo'),
    () => { const o = LIBERA.find(L => sv.libera[L.id] === 'pend'); return o ? () => libera(o.id) : null; },
    () => sv.vontDoce === 'pend' && !sv.up.confCaseira ? () => falar(vontadeFalas('doce', sv, sv.vontDoceV), () => { sv.vontDoce = Math.max(1, sv.dia - 1); sv.vontDoceV = 1; writeSave(sv); prox(); }) : null,   // v10.5.3: a vontade de doce (a curta, da 2ª vez em diante); por último, para não tomar a vaga dos cartões da lojinha
    () => sv.vontCafe === 'pend' && !sv.up.espresso ? () => falar(vontadeFalas('cafe', sv, sv.vontCafeV), () => { sv.vontCafe = Math.max(1, sv.dia - 1); sv.vontCafeV = 1; writeSave(sv); prox(); }) : null,   // v10.5.3: a vontade de espresso
    () => { const o = ARCO.find(A => sv.arco[A.id] === 'pend' && (A.id !== 'roda' || (sv.cap === 14 && !(sv.guia && sv.guia.est)))); if (!o) return null; const b = !!(o.qualB && o.qualB(sv)); return () => falar(o.falasB && b ? o.falasB : o.falas, () => { sv.arco[o.id] = 1; if (o.id === 'braulio1') game.manualVer('c-braulio'); writeSave(sv); prox(); }, !o.falasB && b); },   // v11.3: as conversas do arco, por último; v11.6: falasB (sem o Anselmo) e a ficha do Bráulio no Manual
  ];
  for (const p of passos){ const f = p(); if (f) return f(); }
  fim();
}
/* v10.2.2 (modo dev): todas as cenas do Modo História, montadas das constantes (capítulos e conversas novos entram sozinhos) */
function devCenas(){
  const o = [{ rot:'Abertura', ab:true }];
  HISTORIA.forEach(c => { o.push({ rot:'Cap. ' + c.cap + ', antes', falas:c.antes }); o.push({ rot:'Cap. ' + c.cap + ', depois', falas:c.depois }); });
  o.push({ rot:'A plantinha da dona Cida', falas:HIST_PLANTA.falas }, { rot:'O cardápio', falas:HIST_CARDAPIO.falas }, { rot:'O cardápio, depois do curso', falas:HIST_CARDAPIO.fez },
    { rot:'A divulgação', falas:HIST_DIVULGA.falas }, { rot:'Os entregadores', falas:HIST_ENTREGA.falas }, { rot:'A 2ª chance do banco', falas:HIST_SOCORRO.falas }, { rot:'A 2ª chance do banco, na Avenida', falas:HIST_SOCORRO.firme }, { rot:'O cliente exigente', falas:HIST_EXIGENTE.falas }, { rot:'O crítico, 1ª visita', falas:HIST_CRITICO.falas }, { rot:'Noite da estrela sem estrela', falas:HIST_RECOMENDA.falas },
    { rot:'Nota baixa, 1ª vez', falas:HIST_NOTA.falas }, { rot:'A reforma quitada', falas:HIST_QUITOU.falas }, { rot:'O teto da Garagem', falas:HIST_TETO.falas },
    { rot:'A vontade de doce', falas:HIST_VONTADE_DOCE.falas }, { rot:'A vontade de espresso', falas:HIST_VONTADE_CAFE.falas });   // v10.5.3
  LIBERA.forEach(L => o.push({ rot:'Cartão: ' + L.id, falas:L.falas }));
  ARCO.forEach(A => { o.push({ rot:'Arco: ' + A.id, falas:A.falas }); if (A.falasB) o.push({ rot:'Arco: ' + A.id + ' (sem o Anselmo)', falas:A.falasB }); });   // v11.3; v11.6: a versão B
  return o.reduce((l, x) => { l.push(x); if (x.falas && x.falas.some(f => f.b)) l.push({ rot:x.rot + ' (outra versão)', falas:x.falas, b:true }); return l; }, []);   // v12.15.5
}
/* v11 (modo dev): toca o final com as estrelas pedidas e os créditos, sem mexer no save; ao acabar, volta ao menu */
function devFinal(est, roteiro){
  $('ov-dev').classList.remove('show');
  if (game.state !== 'menu' && game.state !== 'shop') game.setState('menu');
  const st = game.state;
  tocaFinal(est, 0, true, () => game.setState(st), roteiro);
  return true;
}
/* v11.5 (modo dev): a tela dos retratos, os personagens nas cinco expressões; um toque, Enter ou Esc volta */
let retratosTela = false;
function devRetratos(){
  $('ov-dev').classList.remove('show');
  if (game.state !== 'menu' && game.state !== 'shop') game.setState('menu');
  retratosTela = true; showOnly([]);
  return true;
}
function fechaRetratos(){ if (!retratosTela) return; retratosTela = false; game.setState(game.state); }
/* toca uma cena sem mexer no save; ao acabar, volta ao menu ou à lojinha (de dentro de um dia, vai ao menu) */
function devAssistir(i){
  const c = devCenas()[i]; if (!c) return false;
  $('ov-dev').classList.remove('show');
  if (game.state !== 'menu' && game.state !== 'shop') game.setState('menu');
  if (c.ab){ abrirAbertura('menu'); return true; }
  const st = game.state;
  falar(c.falas, () => game.setState(st), !!c.b);
  return true;
}
/* Missão zero: o texto do pop-up também vai para quem usa leitor de tela */
game.hooks.treino = tr => { const e = $('treino-live'), p = tr.passo; if (e) e.textContent = p ? p.tit + '. ' + tr.texto() : ''; };
function on(id, fn){ const e = $(id); if (e) e.addEventListener('click', fn); }
/* abertura do Modo História (v8.5): pelo botão Ver abertura, volta ao menu; sozinha (a 1ª vez, com a história ainda por começar),
   segue para a Missão zero (se ainda não fez) ou para a conversa do cap. 1 (v8.7) */
let abertura = null;
function abLive(){ const e = $('ab-live'); if (e) e.textContent = abertura ? abertura.texto() : ''; }
/* v11: cfg = { roteiro, est, desde, creditos, depois }: o final (FINAL) toca no mesmo painel; `depois` roda no fim (inclusive no Pular), no lugar de ir ao menu */
function abrirAbertura(origem, cfg){
  Sfx.init(); Sfx.resume();
  cfg = cfg || {};
  if (!cfg.roteiro) lsSet(LS.abertura, '1');
  abertura = new Abertura(origem, RM, cfg.roteiro, cfg);
  abertura.onCena = ab => { aberturaSom(ab.cena); abLive(); };
  abertura.onFim = ab => {
    abertura = null; abLive(); aberturaSom(null);   // v11.12: fechar corta a faixa da cena
    const sv = game.save;
    if (cfg.depois) cfg.depois();
    else if (ab.origem === 'auto' && sv.cap === 1 && sv.conversa === 'antes' && sv.dia === 1 && !sv.fechou) playCareer(sv.treino ? undefined : 0);
    else game.setState('menu');
  };
  aberturaSom(abertura.cena); abLive();
  showOnly(['ov-abertura']);
}
/* v11: a cena final (o FINAL, com as estrelas ganhas); `depois` roda no fim */
function tocaFinal(est, desde, creditos, depois, roteiro){ abrirAbertura('menu', { roteiro:roteiro || FINAL, est, desde, creditos, depois }); }
/* v11: o botão História abre a abertura; depois da cena final vista, antes oferece "A abertura" ou "O final" */
function finalVisto(){ return game.save.guia ? game.save.guia.visto : 0; }
on('btn-historia',   () => { Sfx.tap(); if (finalVisto() >= 1) showOnly(['ov-escolha']); else abrirAbertura('menu'); });
on('btn-esc-ab',    () => { Sfx.tap(); abrirAbertura('menu'); });
on('btn-esc-final', () => { Sfx.tap(); const v = finalVisto(); tocaFinal(v, 0, true, () => game.setState('menu')); });
on('btn-esc-voltar', () => { Sfx.tap(); showOnly(['ov-menu']); });
on('btn-ab-voltar',  () => { Sfx.tap(); if (abertura) abertura.voltar(); });
on('btn-ab-pular',   () => { Sfx.tap(); if (abertura) abertura.pular(); });
on('btn-conv-pular', () => { Sfx.tap(); if (game.conversa) game.conversa.pular(); });
on('btn-selo',       () => { Sfx.tap(); abreBoletim(() => showOnly(['ov-menu'])); });   // v10.10: o último boletim, pelo selo do menu
on('btn-guia',       () => { Sfx.tap(); const f = guiaFim; guiaFim = null; if (f) f(); });
on('btn-continua',   () => { Sfx.tap(); const f = contFim; contFim = null; if (f) f(); });
on('btn-play',       () => { Sfx.init(); Sfx.resume(); Sfx.tap(); playCareer(); });
on('btn-treino',     () => { Sfx.init(); Sfx.resume(); Sfx.tap(); playCareer(0); });
on('btn-manual',      () => { Sfx.init(); Sfx.resume(); Sfx.tap(); abrirManual(null, 'menu'); });   // v9.6.7: o Manual no lugar do Como jogar
on('btn-pause-manual', () => { Sfx.init(); Sfx.tap(); abrirManual(null, 'pause'); });
on('btn-shop-manual', () => { Sfx.init(); Sfx.tap(); abrirManual(null, 'shop'); });
on('btn-manual-voltar', () => { Sfx.tap(); fecharManual(); });
on('btn-endless',    () => { Sfx.init(); Sfx.resume(); Sfx.tap(); game.startEndless(); });
on('btn-rank',       () => { Sfx.init(); Sfx.resume(); Sfx.tap(); openRank('ov-menu'); });
on('btn-desafios',   () => { Sfx.init(); Sfx.resume(); Sfx.tap(); game.setState('desafios'); });   // v12
on('btn-teste',   () => { Sfx.init(); Sfx.resume(); Sfx.tap(); game.setState('teste'); });   // v12.3.1
on('btn-teste-menu-volta', () => { Sfx.tap(); game.setState('menu'); });
on('btn-desafios-voltar', () => { Sfx.tap(); game.setState('menu'); });
on('btn-desafio-de-novo', () => { Sfx.init(); Sfx.resume(); Sfx.tap(); if (game.desafio) game.startDesafio(game.desafio.id); });
on('btn-desafio-copia',  () => { Sfx.init(); testeCopia('desafio'); });   // v12.3: só aparece no modo dev
on('btn-desafio-lista',   () => { Sfx.tap(); game.setState('desafios'); });
/* v12.2: o fim do Teste de habilidade: copiar o relatório (sem ele na tela, a não ser que a cópia falhe), jogar de novo (a mesma fase, tentativa + 1) e voltar ao menu (com o save de verdade) */
on('btn-teste-fase-jogar',  () => { Sfx.init(); Sfx.resume(); Sfx.tap(); game.startTeste(game.testeFase, testeFaseEq); });   // v12.4
on('btn-teste-fase-padrao', () => { Sfx.tap(); testeFasePadrao(); });
on('btn-teste-fase-volta',  () => { Sfx.tap(); game.setState('teste'); });
on('btn-teste-copia',   () => { Sfx.init(); testeCopia(); });
on('btn-teste-de-novo', () => { Sfx.init(); Sfx.resume(); Sfx.tap(); if (game.teste) game.startTeste(game.teste.id); });
on('btn-teste-volta',   () => { Sfx.tap(); game.setState(DEV.on ? 'teste' : 'menu'); });   // v12.3.1: no modo dev, volta à tela do Teste
/* v12.14.1: o som (menu, pausa e barra do dia): a escolha fica guardada no aparelho */
function somMostra(){ ['btn-som-menu','btn-som-pausa'].forEach(id => { const b = $(id); if (!b) return; b.classList[Sfx.muted ? 'add' : 'remove']('mudo'); const t = Sfx.muted ? 'Ligar o som' : 'Desligar o som'; b.title = t; b.setAttribute('aria-label', t); }); }
function somTroca(){ Sfx.muted = !Sfx.muted; lsSet(LS.mudo, Sfx.muted ? '1' : ''); if (!Sfx.muted){ Sfx.init(); Sfx.tap(); } somMostra(); }
Sfx.muted = lsGet(LS.mudo) === '1'; somMostra();
on('btn-som-menu',  somTroca); on('btn-som-pausa', somTroca);
on('btn-ver',        () => { Sfx.tap(); showOnly(['ov-ver']); });
on('btn-ver-close',  () => { Sfx.tap(); showOnly(['ov-menu']); });
/* modo dev: 10 toques seguidos no selo da versão (no máximo 1,5 s entre um e outro) ligam e desligam */
function devSet(on){ game.setDev(on); game.setState('menu'); }
(function(){
  const t = $('vtag'); if (!t) return;
  let n = 0, prev = 0;
  t.addEventListener('click', () => {
    const now = Date.now();
    n = (now - prev < 1500) ? n + 1 : 1; prev = now;
    if (n < DEV.toques) return;
    n = 0; Sfx.init(); if (DEV.on) Sfx.tap(); else Sfx.ok();
    devSet(!DEV.on);
  });
})();
on('btn-dev-off',    () => { Sfx.tap(); devSet(false); });
on('devbadge',       () => { Sfx.init(); Sfx.tap(); abrirDev(); });
on('btn-dev-close',  () => { Sfx.tap(); fecharDev(); });
/* instalar no celular: passo a passo; já instalado (tela cheia ou standalone), o ícone some */
on('btn-app',        () => { Sfx.init(); Sfx.tap(); $('app-msg').textContent = ''; showOnly(['ov-app']); });
on('btn-app-close',  () => { Sfx.tap(); showOnly(['ov-menu']); });
/* v11.16.1: verificar atualização (app e site): pede o versao.json do site, sem cache, e compara com a VERSAO; "Atualizar agora" limpa o service worker e os caches (o save não é tocado) e recarrega */
function atuMostra(est, v){
  $('atu-txt').textContent = (ATU_TXT[est] || '').replace('{v}', est === 'igual' ? VERSAO : v || '');
  $('btn-atu-ir').style.display = est === 'nova' ? '' : 'none'; $('btn-atu-ir').disabled = false;
  return est;
}
function atuVerifica(){
  atuMostra('procurando'); $('btn-atu-ir').style.display = 'none';
  const f = DEV.forca.atu;
  if (f === 'nova') return Promise.resolve(atuMostra('nova', 'v99'));
  if (f === 'erro') return Promise.resolve(atuMostra('erro'));
  try {
    if (typeof window.fetch !== 'function') return Promise.resolve(atuMostra('erro'));
    return window.fetch('versao.json?t=' + Date.now(), { cache:'no-store' })
      .then(r => r.json()).then(j => { const v = j && j.versao; return atuMostra(atuEstado(v, VERSAO), v); })
      .catch(() => atuMostra('erro'));
  } catch(e) { return Promise.resolve(atuMostra('erro')); }
}
function atuAplica(){
  if (DEV.forca.atu){ showOnly(['ov-menu']); return Promise.resolve(false); }   // simulando: só volta ao menu
  atuMostra('atualizando'); $('btn-atu-ir').disabled = true;
  const passo = fn => { try { return Promise.resolve(fn()).catch(() => {}); } catch(e) { return Promise.resolve(); } };
  let nova; try { nova = Promise.resolve(window.fetch(location.href.split(/[?#]/)[0] + '?atu=' + Date.now(), { cache:'no-store' })); } catch(e) { nova = Promise.reject(e); }   // v12.14.1: só com a versão nova na mão apaga a antiga
  return nova.then(r => { if (!r || !r.ok) throw 0; return r.text(); }).then(() =>
    passo(() => navigator.serviceWorker && navigator.serviceWorker.getRegistrations().then(rs => Promise.all(rs.map(r => r.unregister()))))
    .then(() => passo(() => window.caches && window.caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('lcc-') === 0).map(k => window.caches.delete(k))))))
    .then(() => { try { location.reload(); } catch(e) {} return true; }), () => { atuMostra('erro'); return false; });
}
on('btn-atu',        () => { Sfx.init(); Sfx.tap(); showOnly(['ov-atu']); atuVerifica(); });
on('btn-atu-ir',     () => { Sfx.tap(); atuAplica(); });
on('btn-atu-close',  () => { Sfx.tap(); showOnly(['ov-menu']); });
on('btn-app-copy',   () => {
  Sfx.tap();
  const url = $('app-link').href, msg = $('app-msg');
  const ok = () => { msg.textContent = 'Endereço copiado! Cole no navegador do celular.'; };
  const no = () => { msg.textContent = 'Não deu para copiar aqui. O endereço é ' + url; };
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, no); else no(); } catch(e) { no(); }
});
try { if (window.matchMedia && window.matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || window.navigator.standalone) $('btn-app').style.display = 'none'; } catch(e) {}
on('btn-rank-back',  () => { Sfx.tap(); closeRank(); });
on('btn-end-rank',   () => { Sfx.tap(); openRank('ov-end'); });
on('btn-falencia-zero', () => { Sfx.init(); Sfx.tap(); playCareer(); });
on('btn-falencia-rank', () => { Sfx.tap(); openRank('ov-falencia'); });
on('btn-falencia-menu', () => game.setState('menu'));
on('btn-endless-rank',  () => { Sfx.tap(); openRank('ov-endless'); });
on('btn-endless-again', () => { Sfx.init(); Sfx.resume(); Sfx.tap(); game.startEndless(); });
on('btn-endless-menu',  () => { game.setState('menu'); });
on('btn-aviso',      () => { Sfx.tap(); game.save.avisoCard = false; game.save.avisoHist = false; writeSave(game.save); buildMenu(); });   // fecha o aviso de novidade (v8.6.9: cardápio que cresce; v8.7: Modo História)
/* Recomeçar do zero (v8.3): o 1º toque pede confirmação; o 2º apaga a carreira */
on('btn-reset',      () => {
  Sfx.init();
  if (!resetPede){ resetPede = true; seguraToque('btn-reset'); $('btn-reset').textContent = 'Confirmar: apagar a carreira e voltar ao dia 1?'; Sfx.tap(); return; }
  recomeca();
});
on('btn-start',      () => { Sfx.init(); Sfx.resume(); Sfx.ok(); game.begin(); });
on('btn-intro-menu', () => game.setState(game.teste && DEV.on ? 'teste' : game.desafio && !game.teste ? 'desafios' : 'menu'));   // v12.2: o teste volta ao menu; v12.3.1: no modo dev, à tela do Teste
on('btn-resume',     () => { Sfx.tap(); game.resume(); });
/* v9.6.13: na carreira com o dia aberto, Reiniciar e Menu da pausa pedem um 2º toque (o 1º só troca o texto do botão) */
let pausaPede = null;
function pausaReset(){ pausaPede = null; const r = $('btn-restart'), m = $('btn-pause-menu'); if (r) r.textContent = 'Reiniciar'; if (m) m.textContent = 'Menu'; }
function seguraToque(id){ const b = $(id); if (!b) return; b.style.pointerEvents = 'none'; setTimeout(() => { b.style.pointerEvents = ''; }, 700); }   // v12.14.1: o 2º toque de um toque duplo não confirma
function pausaConfirma(id, normal){
  if (!(game.mode === 'carreira' && game.aberto)) return true;
  if (pausaPede === id) return true;
  pausaReset(); pausaPede = id;
  const mb = game.multaSeSair;
  $(id).textContent = mb > 0 ? 'Confirmar: multa de ' + fmt(mb) : normal;
  Sfx.tap();
  seguraToque(id); return false;
}
on('btn-restart',    () => { if (!pausaConfirma('btn-restart', 'Confirmar: recomeçar o dia')) return; pausaReset(); if (game.mode === 'semfim') game.startEndless(); else if (game.mode === 'treino') game.startTreino(); else if (game.teste) game.startTeste(game.teste.id); else if (game.desafio) game.startDesafio(game.desafio.id); else { game.encerrar(); game.startDay(game.day.n); } });
on('btn-treino-dia1', () => { Sfx.tap(); playCareer(); });
on('btn-treino-menu', () => game.setState('menu'));
on('btn-pause-menu', () => { if (!pausaConfirma('btn-pause-menu', 'Confirmar: sair do dia')) return; pausaReset(); game.encerrar(); game.encerrado = null; game.setState(game.teste && DEV.on ? 'teste' : game.desafio && !game.teste ? 'desafios' : 'menu'); });
on('btn-end-menu',   () => game.setState('menu'));
on('btn-next',       () => { if (game.result && game.result.noite) fluxoHistoria(() => game.goShop(game.proxDia)); else game.goShop(game.proxDia); });   // v9.6.10: as conversas já tocaram antes dos resultados (v10.10: menos na noite da estrela, que toca depois)
on('btn-shop-go',    () => { Sfx.tap(); game.startDay(game.shopNext); });
on('btn-shop-menu',  () => game.setState('menu'));

/* ---------- entrada ---------- */
/* v9.0.1: o retângulo do botão Pular em coordenadas do canvas (8 de folga), para o balão desviar; null sem tamanho ou fora do canvas */
function convEvita(){
  const b = $('btn-conv-pular'); if (!b) return null;
  const r = b.getBoundingClientRect(), cr = canvas.getBoundingClientRect();
  if (!(r.width > 0) || !(cr.width > 0) || !(cr.height > 0)) return null;
  const kx = TW / cr.width, ky = H / cr.height, e = { x:(r.left - cr.left) * kx - 8, y:(r.top - cr.top) * ky - 8, w:r.width * kx + 16, h:r.height * ky + 16 };
  return e.y + e.h < 0 || e.y > H || e.x + e.w < 0 || e.x > TW ? null : e;
}
function toLogical(e){
  const r = canvas.getBoundingClientRect();
  const w = r.width || TW, h = r.height || H;
  return { x:(e.clientX - r.left) * TW / w, y:(e.clientY - r.top) * H / h };
}
function touchPad(e){
  if (e.pointerType === 'mouse') return 0;
  const w = canvas.getBoundingClientRect().width || TW;
  return clamp(14 * TW / w, 8, 32);
}
canvas.addEventListener('pointerdown', e => {
  Sfx.init(); Sfx.resume();
  e.preventDefault();
  if (game.tm) game.tm.aparelho = e.pointerType === 'mouse' ? 'mouse' : 'toque';   // v12.2: o aparelho do relatório do teste (dedo e caneta: toque)
  if (retratosTela){ fechaRetratos(); return; }
  if (abertura){ Sfx.tap(); abertura.seguir(); return; }   // abertura: o toque passa para a próxima cena
  if (game.conversa){ Sfx.tap(); game.conversa.seguir(); return; }   // conversa (v8.7): o toque passa para a próxima fala
  try { canvas.setPointerCapture(e.pointerId); } catch(err) {}
  const p = toLogical(e), a0 = game.drag; game.onDown(p.x, p.y, touchPad(e)); if (game.drag !== a0) dedoArrasto = e.pointerId;
});
/* v12.12.1: no menu a Bia grande responde aos 5 toques; o #ov-menu cobre o canvas, então o toque chega nele (só quando o alvo é ele mesmo, não um botão nem um cartão) */
$('ov-menu').addEventListener('pointerdown', e => {
  if (e.target !== $('ov-menu') || game.state !== 'menu') return;
  Sfx.init(); Sfx.resume();
  const p = toLogical(e); game.menuToque(p.x, p.y);
});
let dedoArrasto = null;   // v12.14.2: o arrasto é só do dedo que o começou; o outro segue tocando
const outroDedo = e => !!game.drag && e.pointerId !== dedoArrasto;
canvas.addEventListener('pointermove', e => { if (outroDedo(e)) return; const p = toLogical(e); game.onMove(p.x, p.y); });
canvas.addEventListener('pointerup', e => { if (outroDedo(e)) return; const p = toLogical(e); game.onUp(p.x, p.y); });
canvas.addEventListener('pointercancel', e => { if (outroDedo(e)) return; game.drag = null; game.hover = null; });
canvas.addEventListener('contextmenu', e => e.preventDefault());
window.addEventListener('keydown', e => {
  const k = e.key;
  if (e.repeat) return;   // v12.14.1
  if (girado) return;   // v12.14.6
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  if (retratosTela){ if (k === 'Escape' || k === 'Enter' || k === ' ' || k === 'Spacebar'){ fechaRetratos(); e.preventDefault(); } return; }
  if (k === 'Escape' && $('ov-manual').classList.contains('show')){ fecharManual(); e.preventDefault(); return; }   // v12.14.3: Esc no Manual é o mesmo que Voltar
  // abertura: Esc pula; a seta para a esquerda volta; Enter, espaço e a seta para a direita seguem
  if (abertura){
    if (k === 'Escape'){ abertura.pular(); e.preventDefault(); }
    else if (k === 'ArrowLeft'){ abertura.voltar(); e.preventDefault(); }
    else if (k === 'ArrowRight' || ((k === 'Enter' || k === ' ' || k === 'Spacebar') && !(e.target && e.target.tagName === 'BUTTON'))){ abertura.seguir(); e.preventDefault(); }
    return;
  }
  // conversa (v8.7): Esc pula; Enter, espaço e a seta para a direita seguem
  if (game.conversa){
    if (k === 'Escape'){ game.conversa.pular(); e.preventDefault(); }
    else if (k === 'ArrowRight' || ((k === 'Enter' || k === ' ' || k === 'Spacebar') && !(e.target && e.target.tagName === 'BUTTON'))){ game.conversa.seguir(); e.preventDefault(); }
    return;
  }
  // Missão zero: Enter segue o pop-up de explicação
  if (k === 'Enter' && game.state === 'playing' && game.treino && game.treino.para && !(e.target && e.target.tagName === 'BUTTON')){ game.treino.seguir(); e.preventDefault(); return; }
  if (k === 'p' || k === 'P' || k === 'Escape' || ((k === ' ' || k === 'Spacebar') && !(e.target && e.target.tagName === 'BUTTON'))){
    if (game.state === 'playing'){ game.pause(); e.preventDefault(); }
    else if (game.state === 'paused' && k !== 'Escape' && $('ov-pause').classList.contains('show')){ game.resume(); e.preventDefault(); }
  }
});
/* v12.14.1: o voltar do aparelho: no dia, pausa; num painel, o mesmo que o botão de fechar dele; no menu, sai; na abertura e nas conversas, nada */
const VOLTA = { 'ov-pause':'btn-resume', 'ov-manual':'btn-manual-voltar', 'ov-desafios':'btn-desafios-voltar', 'ov-teste':'btn-teste-menu-volta', 'ov-teste-fase':'btn-teste-fase-volta', 'ov-intro':'btn-intro-menu', 'ov-escolha':'btn-esc-voltar', 'ov-rank':'btn-rank-back', 'ov-app':'btn-app-close', 'ov-atu':'btn-atu-close', 'ov-ver':'btn-ver-close', 'ov-dev':'btn-dev-close' };
let voltaPreso = false;
function voltaArma(){ if (voltaPreso) return; try { history.pushState({ lcc:1 }, ''); voltaPreso = true; } catch(e) {} }
function voltaAparelho(){
  voltaPreso = false;
  const a = id => { const e = $(id); return !!e && e.classList.contains('show'); }, k = Object.keys(VOLTA).find(a);
  if (girado){ if (a('ov-menu') && !k){ try { history.back(); } catch(e) {} return; } }   // v12.14.6: com o aviso, só o menu sai
  else if (retratosTela) fechaRetratos();
  else if (k) $(VOLTA[k]).click();
  else if (a('ov-shop') && $('btn-shop-voltar').offsetParent) $('btn-shop-voltar').click();
  else if (a('ov-menu')){ try { history.back(); } catch(e) {} return; }
  else if (game.state === 'playing' && !game.conversa && !abertura) game.pause();
  voltaArma();
}
window.addEventListener('popstate', voltaAparelho);
document.addEventListener('pointerdown', voltaArma, true);   // o 1º toque arma (o Android ignora entradas criadas sem toque)
document.addEventListener('visibilitychange', () => { if (document.hidden){ game.pause(); Sfx.suspend(); } else if (!girado) Sfx.resume(); });
window.addEventListener('blur', () => game.pause());
window.addEventListener('resize', fit);
window.addEventListener('orientationchange', fit);

/* ---------- laço principal ---------- */
/* v9.2.1: o modo dev acelera o dia (DEV.vel: 1, 2 ou 4 passos por quadro); fora dele é um passo só */
function passoJogo(dt){ const k = DEV.on && game.state === 'playing' && !game.teste ? DEV.vel : 1;   // v12.2: no teste, a velocidade fica em 1
  for (let i = 0; i < k; i++) game.update(dt); }
let last = 0;
function frame(ts){
  window.requestAnimationFrame(frame);
  if (girado){ last = 0; return; }   // v12.14.6: nada anda nem é desenhado; na volta, o 1º quadro não pula tempo
  if (!last) last = ts;
  let dt = (ts - last) / 1000; last = ts;
  if (!(dt > 0)) dt = 0.016;
  dt = Math.min(dt, 0.05);
  const ab = abertura;
  if (ab){ ab.update(dt); if (!ab.fim){ ctx.setTransform(canvas.width / TW, 0, 0, canvas.height / H, 0, 0); drawAbertura(ctx, ab); return; } }
  if (retratosTela){ ctx.setTransform(canvas.width / TW, 0, 0, canvas.height / H, 0, 0); drawRetratosTela(ctx, game); return; }
  passoJogo(dt);
  ctx.setTransform(canvas.width / TW, 0, 0, canvas.height / H, 0, 0);
  render(game, ctx);
  if (game.conversa){ game.conversa.evita = convEvita(); game.conversa.update(dt); drawConversa(ctx, game, game.conversa); }
}

try { if (document.fonts && document.fonts.load) { document.fonts.load('20px "Bagel Fat One"'); document.fonts.load('14px Rubik'); } } catch(e) {}
fit();
try { Rank.init(); } catch(e) {}
game.setState('menu');
if (!aberturaVista() && !DEV.on) abrirAbertura('auto');   // v8.5: a abertura toca sozinha uma vez
window.__game = game;
window.__lcc = { ultimoDia, falasDoEstado, manualLinha, manualTracosItem, chuvaNaRua, CHEGADA, drawVipBadge, maisAjuda, buildRosa, buildBarraca, manualFicha, relampago, RELS_LS, RELS_MAX, relsLe, relsGuarda, relsApaga, relsTexto, relsCaixa, CADERNO, cadernoPaginas, cadernoTexto, upgradeIcon, cursoCabeca, DESENHO_BASE, tipoAparelho, TESTES, TESTE_LS, TESTE_EQ_PADRAO, TESTE_PESSOAS, testeEqNorm, testeEqPadrao, testeTarefas, testeVagas, testeNivelMax, testeNivel, testeDono, testeEfetivas, testeEqLe, testeEqGrava, buildTesteFase, testeRelatorio, buildTesteFim, DESAFIOS, MEDALHAS, normDesafios, MANUAL_ABAS, buildDesafios, DESAFIO_EST, ATU_TXT, atuEstado, atuVerifica, atuAplica, ENFEITE_MESA, enfeiteMesa, enfeiteDe, ENTREGA_CHEGA, drawEfoodFlash, drawMesinha, drawKitchen, TE_OURO, MARMJ_SLOTS, efoodFlashA, ab2Cam, ab2Cabe, ab2Tela, ab2Notas, AB_FX, AB2, AB2_CENAS, AB2_TE, ab2Terraco, ab2RuaAurora, ab2CozinhaAurora, ab2Gala, ab2Quarto, ab2Cozinha, ab2Banco, ab2RuaCasa, TRIO, drawTrio, rankAuto, rankNome, RANK_VOCE, drawBia, roupaBia, BIA_REACAO, BIA_ROUPA_COR, abBia, BRAULIO_LOOK, convCabeca, drawRetrato, drawRetratosTela, RETRATO, RETRATO_QUEM, RETRATO_POSE, EXPRESSOES, exprDe, exprAtual: () => EXPR, devRetratos, CONV_UI, socorroFalas, NOITE, HIST_RECOMENDA, HIST_NOTA, guiaPontos, guiaEstrelas, abreBoletim, drawVela, drawFala, CRITICO, HIST_CRITICO, normGuia, plantaBoato, drawCaderno, drawGarfo, ROSA, GERENTE, drawPetala, musicaPay, musicaDe, musicaOk, cafesLista, cafeIdx, cafeIngred, ANSELMO_CURSOS, LIA_CURSOS, liaCfg, normLiaCursos, normAnselmoCursos, anselmoCursoPreco, anselmoCursoVis, drinksLista, drinksTodos, drinkPreco, drinkIngred, drinkVagas, drinkPrep, MAQUINA_LUGAR, drawCafesEsp, drawCarrinhoBoasVindas, espressoTrabalho, bebExtra, devCenas, devAssistir, devFinal, tocaFinal, drawPlacaGuia, FINAL, finalCenas, histLiga, DEV_CAPS, drawIcon, liaOn, drawLia, LIA_HOME, LIA_LOOK, doceIcone, drawFino, TEMPOS, tempoMarcas, pedePrincipal, drawTempoTrilha, HIST_SOCORRO, HIST_EXIGENTE, EXIGENTE, LOUCA, vipDish, vipCook, casaBoa, exigRep, HIST_PLANTA, HIST_QUITOU, HIST_TETO, VONTADE, vontadeChance, vontadeDia, vontadeFalas, HIST_VONTADE_DOCE, HIST_VONTADE_CAFE, filaPos, queueRect, STATIONS, MANUAL, manualTracos, manualAberta, abrirManual, buildManual, fecharManual, semente, manualSemente, FECHA, efoodAberto, drawTable, camiMesasN, camiComMesas, CAMI_MESAS_MAX, drawAventalCami, FISCAL, Fiscal, FISCAL_PONTOS, abrirDev, fecharDev, buildDev, passoJogo, devLivre, diaNoPonto, manutEmerg, manutFator, daniTaskDe, plateSlotsFor, queueYsFor, assentoSlow, AVENIDA, SABORES, cursoOk, INDUSTRIAL, PLATE_SLOTS, cozinhaSlots, upgradeDe, DECOR, DECOR_GRUPOS, TOALHA, LUXO, MOVEIS, movelNivel, normMoveis, luxoPts, luxoTot, luxoNivel, luxoForca, decorOf, normDecor, decorOn, decorCombina, decorPreco, decorSimplesVenda, DECOR_PRECO, FILA_ACOES, filaMax, MARMITA, RETIRADA, marmitaMao, drawMarmita, prateleiraPos, EFOOD_COR, AVAL_BRAVO, QUEUE, setShopTab: v => shopAbrir(v), setShopGrupo: g => shopGrupoAbrir(g), shopSecoes: () => SHOP_GRUPOS.map(g => shopSecoesVis(g)), TREINO, TREINO_PASSOS, TREINO_COR, Treino, treinoLugar, DICAS, dicaDe, dicaLigada, drawDica, HUD_LUCRO, hudEstrelas, drawHud, daniNaLoja, treinoPrimeiro, playCareer, buildMenu, introBanco, buildFalencia, BANCO, normEmprestimo, parcelaDe, devidoDe, jurosDe, tabelaDe, simulaEmprestimo, SEMANA, semanaOf, diaOf, FILA_JUSTA, PORTA, CHAIRS, PAT, CONTAS, INGRED, CARDAPIO, precoPrato, pratosDoPonto, precoCarta, vendeNoPonto, pratoBase, fritoBase, tecnicaDe, pratosCurso, PRATO_BASE, PRECO_BEB, cafePreco, sucoPreco, sucoIngred, cafePrecoDe, ROTULO_BASE, CURSOS, CURSO_AV, CURSO_DIA, CURSOS_ANTIGOS, degrauDe, degrausDe, tecFeita, tonhaoNivelAlc, tonhaoProgresso, tonhaoDegrausPonto, cursosAte, pontoIdx, daniXp, daniNivelXp, DANI_XP, DANI_CURSOS, CURSOS_SEMFIM, cursoOf, cursoNivel, normCursos, pratoAv, CARNES, drawDish, pratoSabido, pratoEstranho, ESTRANHO, EMPRATA, pratosSabidos, GOSTOS, GOSTOS_CAT, pedePrato, VEG, vegMov, MAIS, PONTOS_ACAO, GORJETA, DRINK_PRICE, MOVIMENTO, movimentoSalao, DIVULGA, DIVULGA_DIA, divulgaOf, contasDia, bomGoal, SALAO, PONTOS, pontoOf, MESA, mesaBox, mesaPreco, salaoLugares, mesaProblema, salaoCaminho, salaoProblema, salaoOrdena, salaoAuto, salaoVaga, salaoPerto, salaoTroca, EST, naEst, estSlots, salaoKit, salaoDevolucao, SALAO_SEMFIM, normSalao, setObst, OBST, pathOk, MAQUINA, BEBIDA_ESPERA, bebidaOf, MANUT, manutOf, manutChance, manutPreco, normManut, CLIMA, CLIMA_DIA, EVENTOS, eventoSemana, introManut, normPend, CALCADA, TW, HUDX, esperaAp, tableApproach, CRIT, STAFF, diariaDani, diariaJoca, cursosPay, DANI_TASKS, DANI_HANDS, daniTaskOk, TRASH, WASH, payroll, FOLHA_CORTE, folhaCorta, folhaCortes, folhaItens, listaE, pratosDe, couvertEffect, couvertOk, ambienteEffect, dishStock, normSave, Helper, JUICE, KITCHEN_SLOTS, handLayout, trayOk, upPreco, upSai, LUVAS, GALA, BIA_IDS, Game, Group, Table, Kitchen, Waitress, BIA_SPEED, DAYS, UPGRADES, CUSTOMER_TYPES, LAYOUT, PAL, Sfx, findPath, render, Rank, sortRows, cleanName, normName, CMD, ENDLESS, VIP, MULTA, rk, renderRank, openRank, closeRank, LS, lsGet, lsSet, loadSave, DEV, saveKey, devSync, divulgaAberta, CAIXA_MAX, VERSAO, normCaixa, caixaResumo, caixaTotais, copyText, PRATO, pratoPerde, pratoVapor, CARD_MESA, COMPACTA, CAMPAINHA, AR, trashCap, AVAL, AVAL_CRIT, avalMenu, cursosItem, DOCES, CAFES, cafeDe, DRINKS, drinkDe, drinkIdx, anselmoOn, ANSELMO_HOME, ANSELMO_LOOK, drawAnselmo, docesLista, docePreco, doceIngred, doceIdx, CAMI_CURSOS, CAMI_HOME, CAMI_LOOK, camiNivelCursos, normCamiCursos, drawCami, drawEspresso, JOCA_XP, JOCA_CURSOS, JOCA_HOME, jocaXp, jocaNivelXp, BASICAS, donoBasico, cursoDaniVis, JOCA_LOOK, drawJoca, avalTeto, avalEscala, TERRACO, fixosDe, vipTipos, doorFor, DOOR, terraco, drawPiano, drawPoltrona, drawFoyerTe, drawParedeTe, drawElevadorTe, drawLugarTe, drawPerson, makePeople, drawChair, iconeMudanca, avalFrac, AVAL_SIMPLES, AVAL_DECOR, normAval, avalNota, avalMedias, avalGeral, avalMovimento, avalMinimo, avalComentario, fmtNota, notaFaixa, gurugolCaixa, AVAL_COM, normAvalCom, buildGurugol, ABERTURA, Abertura, AB_ALT, AB_BASE, abEsc, AB_VIVO, aberturaVista, aberturaSom, drawAbertura, abrirAbertura, HISTORIA, HIST_CARDAPIO, HIST_DIVULGA, HIST_ENTREGA, LIBERA, liberaOf, ARCO, HIST_NOMES, normEquipe, upgradeCartao, cursoFeito, AVAL_POUCO, REFORMA, HIST, carencia, Conversa, drawConversa, falar, fluxoHistoria, aberturaAtual: () => abertura };
window.requestAnimationFrame(frame);

})();
</script>
