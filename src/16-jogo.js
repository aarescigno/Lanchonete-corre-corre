/* ============================================================
   JOGO
   ============================================================ */
/* v10.6, eventos de bairro: garante que a semana do dia `n` está sorteada (save.evento = { sem, d, ev }) e devolve o evento do dia n ('junina', 'jogo' ou '').
   O sorteio tardio (save sem ele, no meio da semana) escolhe o dia entre os que ainda não passaram. Só com MANUT.on e do dia EVENTOS.dia em diante */
function eventoSemana(save, n){
  if (!MANUT.on || !(n >= EVENTOS.dia)) return '';
  const k = Math.floor((n - EVENTOS.dia) / EVENTOS.semana);
  if (!save.evento || save.evento.sem !== k){
    const ini = EVENTOS.dia + k * EVENTOS.semana, p = EVENTOS.peso[pontoOf(save.salao && save.salao.ponto).id];
    save.evento = { sem:k, d:randi(Math.max(ini, n), ini + EVENTOS.semana - 1), ev:Math.random() < p.junina / (p.junina + p.jogo) ? 'junina' : 'jogo' };
  }
  return save.evento.d === n ? save.evento.ev : '';
}
/* v12.2: as medidas do Teste de habilidade (Game.tm; só no teste, no humano e no bot pelas mesmas funções): t (segundos de turno medidos), ac (toques aceitos da Bia), perd (toques perdidos), filaS (soma da fila de ações × segundos),
   par (segundos com a Bia parada e coisa à espera), as cinco listas de reação em segundos (sentar, pedido, conta, suja, prato), o aparelho ('bot' até o 1º pointerdown da página) e dev (o dia foi encerrado pelo modo dev) */
function novoTm(){ return { t:0, ac:0, perd:0, filaS:0, par:0, sentar:[], pedido:[], conta:[], suja:[], prato:[], aparelho:'bot', dev:false }; }
class Game {
  constructor(canvas, ctx){
    this.canvas = canvas; this.ctx = ctx;
    this.anim = 0;
    this.state = 'menu';
    this.hooks = {};
    this.save = loadSave();
    this.up = this.save.up;
    this.tablesKey = ''; this.salaoMsg = ''; this.cursoMsg = ''; this.salaoSel = -1; this.estoqueSel = -1; this.salaoUndo = [];
    this.buildTables();
    this.bia = new Waitress(this);
    this.kitchen = new Kitchen(this);
    this.dani = new Helper(this, 'dani'); this.joca = new Helper(this, 'joca'); this.cami = new Helper(this, 'cami');
    this.fx = [];
    this.sel = null; this.drag = null; this.hover = null; this.hoverOk = false;
    this.cam = CALCADA.w;   // onde o mundo começa na tela larga (v7.6: a calçada inteira à vista, sem rolar)
    this.shopNext = 1;
    this.soundBtnT = 0;
    this.mode = 'carreira';
    this.conversa = null;   // Modo História (v8.7): a conversa em andamento (19-conversa.js)
    this.treino = null; this.salvo = null;   // Missão zero (v8.2): o passo a passo e o save de verdade, guardado enquanto ela dura
    this.teste = null; this.testeRel = ''; this.tm = null; this.dTent = null; this.devForcaSalva = null;   // v12.2: o Teste de habilidade em andamento ({ id, nome, semente, tent }), o texto do relatório depois do fim, as medidas do dia e o DEV.forca guardado enquanto o teste dura
    this.desafio = null; this.desafioRes = null;   // v12: o Desafio em andamento (item da DESAFIOS) e o resultado dele (medalha, nova marca); o save de verdade fica em `salvo`, como na Missão zero
    this.resetDay(1);
  }
  setState(s){ this.state = s; if (this.hooks.state) this.hooks.state(s); }
  get proxDia(){ return this.save.dia; }   // campanha (v8.3): o próximo dia da carreira
  get ponto(){ return this.mode === 'semfim' || this.mode === 'treino' ? PONTOS[0] : pontoOf(this.save.salao.ponto); }   // v9: o Turno sem fim e a Missão zero são sempre na Garagem
  /* espera lá fora sentado: a Garagem em pé; os pontos de cima com a cadeirinha ou o banquinho comprado (v9) */
  get sentado(){ return this.ponto.assento !== 'pe' || (this.mode === 'carreira' && !!this.up.assento); }
  get vagas(){ return this.ponto.prateleira || MARMITA.vagas; }   // as vagas das marmitas adiantadas no balcão de retirada
  /* os cursos do Tonhão que valem no modo (v8.6.9): na Missão zero só o PF e a coxinha; no Turno sem fim, os 4 básicos */
  /* v12.10.1: o dia tem algum prato que o Tonhão estranha no cardápio (o papelzinho da receita); guardado por dia, ponto e cursos */
  get temEstranho(){
    const c = this.cursos, key = this.ponto.id + '|' + (DEV.on && DEV.forca.estranho ? 1 : 0) + '|' + JSON.stringify(c);
    if (this._estKey !== key){ this._estKey = key; this._est = this.mode === 'carreira' && pratosDoPonto(this.ponto).some(k => pratoEstranho(k, c, this.ponto)); }
    return this._est;
  }
  get cursos(){ return this.mode === 'treino' ? {} : this.mode === 'semfim' ? CURSOS_SEMFIM : this.save.cursos; }
  get bebida(){ return bebidaOf(this.ponto); }
  /* v10.3: a estação da bebida da espera está servindo? (no Terraço, o carrinho de coquetéis só nos dias em que o Anselmo vem) */
  /* v10.6: a TV está ligada (a da Garagem; as 3 da área industrial, instaladas e com um modo); no dia de jogo ela puxa a freguesia e acalma a espera */
  get tvLigada(){ const eq = this.save.equipe, n = this.ponto.nivel; return n === 1 ? !!eq.tv : n === 2 ? !!this.up.tvs && (eq.tvs || 0) > 0 : false; }
  get ambienteEv(){ return this.evento === 'jogo' && this.tvLigada ? EVENTOS.jogo.tv.effect : 0; }
  get barracaOn(){ return this.mode === 'carreira' && this.evento === 'junina' && this.save.barraca === this.day.n; }   // a barraca montada vale só no dia da festa
  /* o evento do dia n visto da lojinha (antes de o dia começar): o forçado do modo dev ou o sorteio da semana */
  eventoDe(n){
    if (this.mode !== 'carreira' || !MANUT.on) return '';
    const f = DEV.on && DEV.forca.evento; if (f) return f === 'nada' ? '' : f;
    const v = this.criticoDia(n); if (this.noiteDia(n) || (v && v.boato)) return '';   // v12.14.2: nesses dias não há festa
    return eventoSemana(this.save, n);
  }
  get barracaVisivel(){ return this.eventoDe(this.shopNext) === 'junina'; }   // v12.7: a barraca vale em todo ponto (no Terraço, o Arraiá do Terraço)
  barracaPreco(){ return EVENTOS.junina.barraca.preco[this.ponto.id]; }   // v12.7: o preço da barraca é por ponto
  buyBarraca(){
    const n = this.shopNext, p = this.barracaPreco();
    if (!this.barracaVisivel || this.save.barraca === n || (!devLivre() && this.save.bank < p)) return false;
    if (!devLivre()){ this.save.bank -= p; caixaGasto(this.save, 'mel', p); }
    this.save.barraca = n; this.manualVer('l-barraca'); writeSave(this.save); Sfx.coin();
    return true;
  }
  /* v10.8, a Cami gerente de salão (nível 5, "Organiza a fila" ligado); v12.15: ela vai até o grupo e o leva à mesa (Helper, `leva`): a menor mesa aberta, limpa e livre em que caiba; no empate, a de cadeira
     da cor da camisa do grupo; depois, a mais perto da porta */
  get gerenteOn(){ const eq = this.save.equipe, lv = STAFF.cami.levels[eq.cami]; return this.mode === 'carreira' && eq.cami > 0 && !!lv && !!lv.gerente && eq.camiFila !== false && this.cami.active; }
  gerenteMesa(g){
    const livres = this.tables.filter(t => t.open && !t.group && !t.dirty && t.seats >= g.size);
    livres.sort((a, b) => a.seats - b.seats || (b.color === g.color) - (a.color === g.color) || Math.hypot(a.cx - DOOR.x, a.cy - DOOR.y) - Math.hypot(b.cx - DOOR.x, b.cy - DOOR.y));
    return livres[0] || null;
  }
  /* v12.15: quem ela vai buscar na fila: parado há GERENTE.espera s ou mais, sem ser arrastado e com mesa em que caiba */
  gerentePode(g){ return g.state === 'queue' && g.stateT >= GERENTE.espera && !(this.drag && this.drag.g === g) && !!this.gerenteMesa(g); }

  /* v10.8, o molho da Rosa: o cartão da lojinha só no Terraço e do capítulo 12 em diante (no modo dev livre, sempre no Terraço); compra única */
  get rosaVisivel(){ return this.ponto.id === 'terraco' && (devLivre() || this.save.cap >= ROSA.cap); }
  buyRosa(){
    const sv = this.save;
    if (!this.rosaVisivel || sv.rosa || (!devLivre() && sv.bank < ROSA.preco)) return false;
    if (!devLivre()){ sv.bank -= ROSA.preco; caixaGasto(sv, 'mel', ROSA.preco); }
    sv.rosa = 1; this.manualVer('l-rosa'); writeSave(sv); Sfx.coin();
    return true;
  }
  /* o gol do Brasil: todo grupo sentado (que não está bravo) ganha 1 coração e o letreiro aparece por golT s */
  golDoBrasil(){
    this.golFeito = true; this.golT = EVENTOS.jogo.golT; this.stats.gol = 1;
    this.groups.forEach(g => { if (g.seated && !g.angry) g.gain(1); });
    Sfx.tone(660, 0.12, 'square', 0.05); Sfx.tone(880, 0.12, 'square', 0.05, 0.12); Sfx.tone(1175, 0.3, 'square', 0.05, 0.24);
  }
  get maquinaOn(){ return !!this.up.maquina && (this.ponto.bebida !== 'coquetel' || (!!this.up.coqAutor && this.anselmoAtivo)); }   // o que se serve na espera (v7.7)

  resetDay(n, treino, desafio){
    if (!treino && !desafio) this.sairTreino();   // v12: um dia comum devolve o save de verdade (e acaba o Desafio); o Desafio fica com o de mentira
    this.mode = treino ? 'treino' : n === 0 ? 'semfim' : 'carreira';
    this.day = treino ? TREINO : n === 0 ? ENDLESS : this.desafio ? this.diaDesafio() : this.diaPonto(diaOf(n));
    if (!treino && n && DEV.on && DEV.forca.gripe && !this.desafio) this.day = Object.assign({}, this.day, { gripe:DEV.forca.gripe === 'gripado' });   // v10.2.2
    this.noite = !treino && !!n && this.noiteDia(n); this.brauFeliz = null;   // v10.10: a noite da estrela (o dia marcado, do começo ao fim) e como o Bráulio saiu (null: ainda não saiu)
    if (this.noite) this.day = this.diaNoite(this.day);
    this.money = 0; this.custo = 0; this.contas = 0; this.paidDiv = 0; this.conserto = 0; this.pontos = 0;
    this.chegada = null;   // v12.13.4: o aviso de chegada (Bráulio ou crítico)
    this.visita = treino || !n ? null : this.criticoDia(n); this.ficha = null;   // v10.9: o crítico do dia (null, ou { n:1|2, boato, real }) e a ficha da visita (fechada quando o grupo dele sai)
    this.eggs = {};   // v12.12: as dancinhas dos 5 toques ({ n: toques seguidos, t: s desde o último, p: 0 parado, ou 0..1 dançando })
    this.dancou = new Set(); this.festa = 0; this.festaI = -1;   // v12.12.1: quem dançou no dia e a festa do fim do expediente (2 → 0 s)
    this.manualDia = [];   // v9.6.7: as fichas do Manual reveladas durante o dia (a linha "Novo no Manual" do fim do dia)
    this.semToque = 0; this.dica = null; this.dicaCand = null; this.dicaT = 0; this.dicaDesde = 0;   // v9.6.12: as dicas na hora (17-treino.js)
    this.avals = [];   // avaliações do dia (v8.4): { r: as notas dos critérios, txt: o comentário }; entram no save no fim do dia
    // imprevistos (v8): o sorteio do dia (feito ao começar o dia, e guardado até ele acabar) diz o clima e o que quebra
    const so = n && this.save.manut.sorteio && this.save.manut.sorteio.d === n ? this.save.manut.sorteio : null;
    this.clima = so ? so.clima : '';
    this.evento = so && so.ev ? so.ev : this.desafio && this.desafio.mod.evento ? this.desafio.mod.evento : '';   // v10.6: o evento de bairro do dia ('junina', 'jogo' ou ''); v12.1: o Desafio força o dele (mod.evento), sem sorteio
    this.gol = this.evento === 'jogo' ? rand(EVENTOS.jogo.gol[0], EVENTOS.jogo.gol[1]) * this.day.speed * this.day.time : 0;   // v10.6: a fração é da janela de chegadas (speed × turno), como as fases
    this.golFeito = false; this.golT = 0;   // o gol do jogo: o segundo do turno em que sai
    this.quebras = so ? so.quebra.map(q => ({ id:q.id, t:q.f * this.day.time, on:false, fixed:false })) : [];
    this.usos = { fogao:0, geladeira:0, cafeteira:0 };
    this.fiscal = so && so.fiscal && !treino && (this.ponto.nivel >= FISCAL.nivel || (so.fiscal.dev && devLivre())) ? new Fiscal(this, so.fiscal.f) : null;   // v9.4
    this.multaVig = 0; this.aprovado = false;
    // divulgação (v7, do dia 4 em diante na carreira; v9.0.2): quanto da freguesia do dia aparece
    this.div = divulgaAberta(n, this.save) ? divulgaOf(this.save.divulga) : null;
    const sd = this.desafio && this.desafio.semente || 0;   // v12.2: no teste (v12.3: e no Desafio), o que decide quem chega (a divulgação, a encomenda e a agenda) sai da semente do dia
    this.divF = this.div ? (sd ? comSemente(sd, () => rand(this.div.groups[0], this.div.groups[1])) : rand(this.div.groups[0], this.div.groups[1])) : 1;
    this.clock = this.day.time;
    this.cmdFree = CMD.map((c,i) => i);
    this.stars = 5; this.five = 0; this.starFlash = 0; this.arrT = 2; this.endless = null;
    this.elapsed = 0;
    this.atraso = 0; this.portaT = 0;   // porta que respeita a lotação: atraso total das chegadas e da chegada da vez
    this.gid = 0;
    this.groups = []; this.queue = [];
    this.buildTables();
    doorFor(this.ponto);   // v10: no Terraço a freguesia chega e sai pelo elevador
    queueYsFor(this.ponto.espera || 4);   // v9.1: 4, 5 ou 6 lugares de espera na calçada
    marmJSlotsFor(this.ponto.marmJanela || 2);   // v9.6.5: a fileira das marmitas na janela de prontos
    maquinaLugarFor(this.ponto);   // v10.3: o carrinho do Terraço
    plateSlotsFor(this.ponto.pratos || 4);   // v9: 4 vagas no balcão de pratos na Garagem, 5 na área industrial, 6 na Avenida (v9.1)
    this.tables.forEach(t => { t.open = true; t.group = null; t.dirty = false; t.dirtyN = 0; t.sujaT = 0; });   // v7.4: todas as mesas abrem desde o dia 1
    this.kitchen.reset();
    this.kitchen.clean = dishStock(this.day, this.up);
    this.trash = 0; this.trituraT = 0; this.fumacaT = 0; this.paid = 0; this.unpaid = []; this.aberto = false;
    this.maq = []; this.maqId = 0;   // pedidos do tablet da espera na máquina de suco: { id, group, n, t (preparo que falta) }
    this.drinkQ = []; this.drinkJob = null; this.drinkPronto = []; this.drinkAnim = 0;   // v9.5: a fila do Anselmo, o que ele prepara agora ({ grp, id, t }) e os copos prontos no balcão
    this.retirada = []; this.prateleira = []; this.marmitaId = 0; this.efood = 0; this.potes = 0;   // v8.6: os entregadores no balcão, as marmitas na prateleira e a parte da Efood
    this.bia.reset();
    this.dani.reset(); this.joca.reset(); this.cami.reset();
    this.fx = [];
    this.stats = { served:0, lost:0, chain:0, spawned:0, full:0, vip:0, vipLost:0, juice:0, juiceMiss:0, trash:0, washed:0, emptied:0, sucoEsp:0, doces:0, docesMarm:0, cafesEsp:0, drinks:0, crit:0, consertos:0, quebras:0, lostBy:{ semMesa:0, comMesa:0, pedido:0, prato:0, conta:0, retirada:0 }, criticoH:0, saiMin:5, lotadoT:0, bravoMesa:0, lixoCheio:false, marmitas:0, esfriou:0, jogadas:0, lostGrande:0, completas:0, exigentes:0, rodadas:0, gol:0, rosa:0 };
    this.lastKind = null; this.chainN = 0;
    this.ending = false; this.endTimer = 0; this.reason = '';
    this.fechado = false; this.fechadoT = 0;   // v9.6.4: a porta fecha quando o relógio zera; fechadoT: segundos desde então
    this.sel = null; this.drag = null; this.hover = null;
    this.cam = CALCADA.w;
    // v9, a encomenda do setor (área industrial): sorteada ao começar o dia e avisada na introdução
    const pe = this.ponto.encomenda, te = CUSTOMER_TYPES.encomenda;
    const sorteiaEnc = () => !treino && n > 0 && pe && Math.random() < pe ? { lote:randi(te.lote[0], te.lote[1]) } : null;
    this.encomendaDia = sd ? comSemente(sd, sorteiaEnc) : sorteiaEnc();
    this.apito = null;
    this.schedule = n === 0 || treino ? [] : sd ? comSemente(sd, () => this.buildSchedule(this.day)) : this.buildSchedule(this.day);
    this.nextIdx = 0;
    this.tm = this.desafio ? novoTm() : null;   // v12.2 (v12.3: também no Desafio)
    this.result = null;
    this.bannerT = 0;
  }
  /* v9: as metas do dia valem ×metaF do ponto (arredondadas para 5); v9.6.1: a expert (3ª estrela), ×expertF (sem ele, ×metaF) */
  diaPonto(d){
    const f = this.ponto.metaF; if (!f) return d;
    const r5 = (v, k) => Math.round(v * k / 5) * 5;
    return Object.assign({}, d, { meta:r5(d.meta, f), expert:r5(d.expert, this.ponto.expertF || f) });
  }
  /* v12: o dia do Desafio: o dia `dia` do ponto (diaPonto) com as três metas × mod.meta (arredondadas para 5, como a noite), os grupos × mod.groups e o tipo forçado no lugar do do dia da semana */
  diaDesafio(){
    const D = this.desafio, m = D.mod, d = this.diaPonto(diaOf(D.dia)), r5 = v => Math.round(v * m.meta / 5) * 5;
    const o = Object.assign({}, d, { groups:d.groups * (m.groups || 1), meta:r5(d.meta), expert:r5(d.expert) });
    if (m.tipo){ o.tipo = m.tipo; o.tipoP = m.tipoP; }
    if (m.vip) o.vip = m.vip;   // v12.1: o dia só de VIPs (vipChance devolve mod.vip)
    return o;
  }
  /* v9: o tipo do grupo pelos pesos do ponto; o motorista vem mais nas pontas do turno (f: 0 a 1) e menos no meio */
  sorteiaTipo(w, f){
    const l = Object.keys(w).map(k => ({ k, w:w[k] * (k === 'motorista' ? (f < 0.2 || f > 0.8 ? 2 : 0.3) : 1) }));
    let r = Math.random() * l.reduce((a, x) => a + x.w, 0);
    return (l.find(x => (r -= x.w) < 0) || l[l.length - 1]).k;
  }
  /* v9.6.4: um tipo pequeno (1 ou 2 pessoas, que não retira marmita) do dia, pelos pesos do ponto; vip: só os que podem ser VIP */
  tipoPequeno(vip){
    const w = this.ponto.tipos || null, base = w ? Object.keys(w) : (this.day.types || []);
    let l = base.filter(k => CUSTOMER_TYPES[k] && CUSTOMER_TYPES[k].size[1] <= 2 && !CUSTOMER_TYPES[k].retira && (!vip || VIP.types.includes(k)));
    if (!l.length) l = vip ? ['estudante', 'executiva'] : ['estudante'];
    const wt = k => w ? w[k] : 1;
    let r = Math.random() * l.reduce((a, k) => a + wt(k), 0);
    return l.find(k => (r -= wt(k)) < 0) || l[l.length - 1];
  }
  /* a chance de VIP de cada grupo do dia (v10.7: mais luxo, mais VIPs: × (1 + LUXO.vip × nível)) */
  vipChance(day){ if (this.desafio && this.desafio.mod.vip) return this.desafio.mod.vip; return (day.vip || 0) * (this.div ? this.div.vip : 1) * (this.ponto.vip == null ? 1 : this.ponto.vip) * this.repVip * (1 + LUXO.vip * luxoNivel(this)); }
  /* v10.9, o crítico do Michelzão: a visita do dia n (null, ou { n:1|2, boato:a 2ª, real:vale para o save }). Só na carreira com a História ligada, no capítulo 13, no dia sorteado em save.guia.prox
     (o dia que passou sem visita, por exemplo no modo dev, vale no seguinte); o modo dev força por cima (DEV.forca.critico: 'hoje' = a 1ª, 'boato' = a 2ª, sem mexer no save) */
  criticoDia(n){
    if (this.desafio) return n && this.desafio.mod.critico ? { n:1, boato:false, real:false } : null;   // v12: no Desafio, nunca sorteado (v12.1: a Noite do crítico traz a 1ª visita, sem boato)
    if (!n || this.noiteDia(n)) return null;   // v10.10: na noite da estrela o crítico vem de cara limpa (buildSchedule), nunca de surpresa
    const f = DEV.on && DEV.forca.critico;
    if (f === 'hoje') return { n:1, boato:false, real:false };
    if (f === 'boato') return { n:2, boato:true, real:false };
    const sv = this.save, g = sv.guia, c = HISTORIA[sv.cap - 1];
    if (histLiga() && g && g.ult && sv.cap >= 14 && sv.salao.ponto === 'terraco'){   // v10.10: depois da 1ª noite, o crítico volta de surpresa em ~NOITE.volta dos dias (o sorteio fica guardado na memória: recomeçar o dia não sorteia de novo)
      this.sorteioCrit = this.sorteioCrit || {};
      if (!(n in this.sorteioCrit)) this.sorteioCrit[n] = Math.random() < NOITE.volta;
      return this.sorteioCrit[n] ? { n:3, boato:false, real:true, extra:true } : null;
    }
    if (!histLiga() || !g || sv.cap !== CRITICO.cap || !c || c.ponto !== sv.salao.ponto || g.n >= 2 || !g.prox || g.prox > n) return null;
    return { n:g.n + 1, boato:g.n === 1, real:true };
  }
  /* v10.10, a noite da estrela: o dia n é a noite (marcada na lojinha em save.guia.noite; o modo dev força o próximo dia que começar, DEV.forca.noite), só no Terraço */
  noiteDia(n){
    if (!n || this.desafio || this.save.salao.ponto !== 'terraco') return false;   // v12: no Desafio, nunca
    if (DEV.on && DEV.forca.noite) return true;
    const g = this.save.guia;
    return histLiga() && !!g && g.noite === n && this.save.cap >= 14;
  }
  /* o dia da noite: grupos × NOITE.groups, as três metas × NOITE.meta (arredondadas para 5) */
  diaNoite(d){
    const r5 = v => Math.round(v * NOITE.meta / 5) * 5;
    return Object.assign({}, d, { groups:d.groups * NOITE.groups, meta:r5(d.meta), expert:r5(d.expert) });
  }
  /* o save.guia sempre existe quando a noite acontece (o modo dev pode pular o capítulo 13) */
  guiaSave(){ const sv = this.save; if (!sv.guia) sv.guia = normGuia({ n:0, prox:0, v:[] }); return sv.guia; }
  /* a noite pode ser marcada para o dia `dia` (Terraço, cap. 14 em diante, menos de 3 estrelas, passada a espera); `falta`: quantos dias até o crítico voltar */
  noiteFalta(dia){ const g = this.save.guia; return g && g.ult ? Math.max(0, g.ult + NOITE.espera + 1 - dia) : 0; }
  get noiteVisivel(){ const sv = this.save; return this.mode === 'carreira' && histLiga() && sv.salao.ponto === 'terraco' && sv.cap >= 14 && !(sv.guia && sv.guia.est >= 3); }
  marcaNoite(){
    const sv = this.save;
    if (!this.noiteVisivel || this.noiteFalta(this.shopNext) > 0) return false;
    const g = this.guiaSave(); g.noite = g.noite === this.shopNext ? 0 : this.shopNext;
    if (g.noite && sv.barraca === g.noite){ const p = this.barracaPreco(); if (!devLivre()){ sv.bank += p; caixaGasto(sv, 'mel', -p); } delete sv.barraca; }   // v12.14.2: a barraca do mesmo dia é devolvida
    this.manualVer('l-noite'); writeSave(sv); Sfx.ok(); return true;
  }
  /* a ficha da visita (fechada quando o grupo do crítico sai, pago ou bravo): 5 itens de 0 a 2 garfos, na ordem de CRITICO.itens; bravo (0 corações) zera tudo */
  fechaFicha(g, bravo){
    if (!g.critico || this.ficha) return;
    const pm = g.pratoMain || {}, tempos = g.tempos ? g.notaT.filter(x => x != null).length : 3;
    const it = bravo || g.hearts <= 0 ? [0, 0, 0, 0, 0] : [
      g.perdFila === 0 ? 2 : g.perdFila === 1 ? 1 : 0,
      g.hearts >= 5 ? 2 : g.hearts === 4 ? 1 : 0,
      pm.rosa ? 2 : pm.crit && !pm.fria ? 1 : 0,
      g.salaoSeg <= 0 ? 2 : g.salaoSeg <= CRITICO.salaoT ? 1 : 0,
      tempos >= 4 ? 2 : tempos === 3 ? 1 : 0];
    this.ficha = { d:this.day.n, it };
  }
  buildSchedule(day){
    const out = [], efood = efoodAberto(this.save);
    const lug = this.tables.filter(t => t.open).reduce((a, t) => a + t.seats, 0);
    const cl = CLIMA[this.clima], ev = EVENTOS[this.evento] || null;   // v10.6: o evento de bairro (this.evento só é '', 'junina' ou 'jogo')
    const evG = ev ? ev.groups[this.ponto.id] * (this.evento === 'jogo' && this.tvLigada ? ev.tv.groups : 1) : 1;
    // a nota do Gúgou (v8.4) traz mais ou menos gente
    const N = Math.max(3, Math.round(day.groups * this.divF * movimentoSalao(lug) * (cl ? cl.groups : 1) * evG * avalMovimento(this.save.aval, this.ponto) * vegMov(this.cursos) * (this.ponto.grupos || 1) * this.exigBravoF(day) * (this.visita && this.visita.boato ? CRITICO.lotada : 1))), vipP = this.vipChance(day);
    const gap = day.speed * day.time / N;
    let t = 3;
    const forced = day.nu ? randi(1, Math.min(3, N-1)) : -1;
    const vipDev = this.mode === 'carreira' && DEV.on && DEV.forca.vip === 'vem';   // v10.2.2: o 3º grupo do dia é VIP
    const forcedVip = vipDev ? Math.min(2, N - 1) : day.vip && !day.nu && this.ponto.vip == null ? randi(1, Math.min(3, N-1)) : -1;   // v9: no ponto com `vip`, só o sorteio
    const colors = this.tables.map(x => x.color);
    for (let i=0;i<N;i++){
      let type = (i === forced) ? day.nu : this.ponto.tipos ? this.sorteiaTipo(this.ponto.tipos, i / N) : pick(day.types);
      if (day.tipo && i !== forced && Math.random() < day.tipoP) type = day.tipo;   // o dia da semana (v8.3, do dia 8 em diante)
      if (cl && i !== forced && Math.random() < cl.tipoP) type = cl.tipo;   // chuva: entregadores; feriado: famílias
      if (ev && ev.tipo && i !== forced && Math.random() < ev.tipoP) type = ev.tipo;   // v10.6: a festa junina traz famílias
      if ((!efood || this.ponto.semRetirada) && CUSTOMER_TYPES[type].retira) type = this.tipoPequeno();   // v9.6.4: a Efood ainda não abriu: sem entregador (v10: no Terraço Suíça, nunca: semRetirada, também na chuva e na sexta-feira)
      let vip = false, exig = false;
      if ((day.vip || vipDev) && (i === forcedVip || (day.vip && Math.random() < vipP))){
        if (!VIP.types.includes(type) || (this.ponto.tipos && !this.ponto.tipos[type])) type = pick(vipTipos(this.ponto));   // v10: o VIP é de um tipo do ponto (no Terraço não vem estudante; casal só lá)
        vip = true;
        if (this.mode === 'carreira' && this.ponto.nivel === 3 && luxoNivel(this) >= 3 && Math.random() < LUXO.exigAv) exig = true;   // v10.7: na Avenida, com luxo 3 ou mais, alguns VIPs são exigentes
      }
      out.push(exig ? { t, type, color: pick(colors.concat([0,1,2,3])), vip, exig } : { t, type, color: pick(colors.concat([0,1,2,3])), vip });
      t += gap * (0.7 + Math.random()*0.6);
    }
    // v10.6, o jogo do Brasil: as chegadas se espalham pelas três fases do turno (antes, durante e depois), na ordem em que estavam; a última fatia fica com o resto
    if (this.evento === 'jogo'){
      const M = out.length; let i0 = 0;
      ev.fases.forEach(([de, ate, f], fi, fs) => {
        const c = fi === fs.length - 1 ? M - i0 : Math.round(M * f);
        for (let j = 0; j < c && i0 < M; j++, i0++) out[i0].t = Math.max(3, (de + (ate - de) * (j + 0.5) / c) * day.speed * day.time);   // as fatias valem dentro da janela de chegadas (speed × turno)
      });
    }
    // v9: o apito da fábrica (as primeiras `max` turmas do dia chegam juntas a partir de `quando` do turno) e a encomenda do setor
    this.apito = null;
    const ap = this.evento === 'jogo' || (DEV.on && DEV.forca.apito === 'nao') ? null : this.ponto.apito;   // v10.2.2; v10.6: no dia de jogo a fábrica não apita
    if (ap && DEV.on && DEV.forca.apito === 'apita' && !out.some(s => s.type === 'turma')) out.slice(1, 1 + ap.max).forEach(s => { s.type = 'turma'; s.vip = false; });
    if (ap){
      const ts = out.map((s, i) => s.type === 'turma' ? i : -1).filter(i => i >= 0).slice(0, ap.max);
      if (ts.length){
        let ta = ap.quando * day.time;
        ts.forEach(i => { out[i].t = ta; out[i].apito = true; ta += rand(ap.gap[0], ap.gap[1]); });
        this.apito = { t:out[ts[0]].t, aviso:ap.aviso, avisou:false, tocou:false };
      }
    }
    if (this.encomendaDia) out.push({ t:0.3 * day.time, type:'encomenda', color:pick(colors.concat([0,1,2,3])), vip:false, lote:this.encomendaDia.lote });
    out.sort((a, b) => a.t - b.t);
    // v9.6.5: dois entregadores comuns (não a encomenda) chegam com pelo menos MARMITA.gap s de diferença; o que chegaria antes vira um tipo pequeno
    let tEnt = -1e9;
    out.forEach(s => { if (s.type !== 'entregador') return; if (s.t - tEnt < MARMITA.gap) s.type = this.tipoPequeno(s.vip); else tEnt = s.t; });
    // v10.9, o crítico: entre CRITICO.chega da janela de chegadas, um dos grupos (o mais perto do meio; de preferência não VIP) vira o crítico, sozinho e disfarçado; sem nenhum na faixa, um a mais aos 45%
    if (this.visita){
      const win = day.speed * day.time, [f0, f1] = CRITICO.chega;
      const pode = x => !CUSTOMER_TYPES[x.type].retira && x.type !== 'turma' && x.type !== 'encomenda' && !x.apito && x.t / win >= f0 && x.t / win <= f1;
      const cand = out.filter(pode).sort((a, b) => (a.vip ? 1 : 0) - (b.vip ? 1 : 0) || Math.abs(a.t / win - 0.5) - Math.abs(b.t / win - 0.5));
      const c = cand.length ? cand[0] : (out.push({ t:0.45 * win, type:CRITICO.tipo, color:pick(colors.concat([0,1,2,3])), vip:false }), out[out.length - 1]);
      Object.assign(c, { type:CRITICO.tipo, vip:true, exig:true, critico:true, disfarce:true });
      out.sort((a, b) => a.t - b.t);
    }
    // v10.10, a noite da estrela: o crítico (de cara limpa) e o Bráulio chegam sozinhos, como grupos a mais, cada um na sua faixa da janela de chegadas
    if (this.noite){
      const win = day.speed * day.time, um = (faixa, o) => out.push(Object.assign({ t:rand(faixa[0], faixa[1]) * win, type:CRITICO.tipo, color:pick(colors.concat([0,1,2,3])), vip:true, exig:true }, o));
      um(NOITE.critico, { critico:true }); um(NOITE.braulio, { braulio:true });
      out.sort((a, b) => a.t - b.t);
    }
    // só AVAL.porDia grupos sorteados do dia avaliam no Gúgou (quem fica para o fim do dia não avalia)
    // v10.1: o VIP exigente sempre avalia e não entra no sorteio
    const exg = this.mode === 'carreira' && !!this.ponto.exigente;
    out.forEach(s => { if ((exg && s.vip) || s.exig) s.av = true; });
    const idx = out.map((_, i) => i).filter(i => !((exg && out[i].vip) || out[i].exig));
    const nAv = Math.min(AVAL.porDia, idx.length);   // v12.14.6: antes do laço (a lista encolhe e o limite não pode encolher junto)
    for (let k = 0; k < nAv; k++) out[idx.splice(randi(0, idx.length - 1), 1)[0]].av = true;
    if (this.desafio && this.desafio.semente) out.forEach((x, i) => { x.i = i; });   // v12.2: a posição na agenda (o spawn semeia o grupo com semente × 1000 + i)
    return out;
  }
  /* v10.1: o exigente que saiu bravo ontem tira EXIGENTE.bravoMov do movimento de hoje; a reputação (nota do Gúgou) mexe na chance de VIP no Terraço */
  exigBravoF(day){ return this.mode === 'carreira' && this.ponto.exigente && this.save.exigBravo && this.save.exigBravo === day.n - 1 ? EXIGENTE.bravoMov : 1; }
  get repVip(){ return this.mode === 'carreira' && this.ponto.exigente ? exigRep(this.notaGurugol) : 1; }
  startDay(n){ this.sortear(n); this.resetDay(n); this.setState('intro'); }
  /* imprevistos do dia n (v8, carreira): clima (do dia 3) e quebras (do dia 4), sorteados uma vez e guardados no save
     até o dia acabar (recomeçar o dia não sorteia de novo; a revisão na lojinha tira a quebra do equipamento) */
  sortear(n){
    const m = this.save.manut;
    if (!MANUT.on || !n){ delete m.sorteio; return; }
    if (m.sorteio && m.sorteio.d === n){ if (this.noiteDia(n)) Object.assign(m.sorteio, { clima:'', ev:'', quebra:[], fiscal:null }); if (this.devForcaSorteio(m.sorteio)) writeSave(this.save); return; }
    let clima = '';
    const vis = this.criticoDia(n), boato = !!(vis && vis.boato);   // v10.9: o dia do boato não tem clima nem evento de bairro (e não mexe no save.evento)
    const noite = this.noiteDia(n), evd = boato || noite ? '' : eventoSemana(this.save, n);   // v10.6: no dia do evento de bairro não há chuva nem feriado (v10.10: nem na noite da estrela)
    if (n >= CLIMA_DIA && !evd && !boato && !noite){ const r = Math.random(); if (r < CLIMA.chuva.chance) clima = 'chuva'; else if (r < CLIMA.chuva.chance + CLIMA.feriado.chance) clima = 'feriado'; }
    const quebra = n >= MANUT.dia && !noite ? MANUT.equip.filter(q => Math.random() < manutChance(m[q.id])).map(q => ({ id:q.id, f:rand(MANUT.quando[0], MANUT.quando[1]) })) : [];
    m.sorteio = { d:n, clima, ev:evd, quebra };
    // v9.4: o fiscal da vigilância (só na Avenida, do 2º dia no ponto em diante), sorteado junto e guardado até o dia acabar
    if (!noite && this.ponto.nivel >= FISCAL.nivel && diaNoPonto(this.save, n) >= FISCAL.dia && Math.random() < FISCAL.chance) m.sorteio.fiscal = { f:rand(FISCAL.quando[0], FISCAL.quando[1]) };
    this.devForcaSorteio(m.sorteio);
    writeSave(this.save);
  }
  /* v10.2.2: o modo dev força o clima, a quebra e o fiscal do dia (DEV.forca, só na memória) por cima do sorteio */
  devForcaSorteio(so){
    const f = DEV.on && DEV.forca; if (!f || this.desafio) return false;   // v12: nada sorteado nem forçado no Desafio
    const antes = JSON.stringify(so);
    if (f.clima) so.clima = f.clima === 'sem' ? '' : f.clima;
    if (f.evento){ so.ev = f.evento === 'nada' ? '' : f.evento; if (so.ev && !f.clima) so.clima = ''; }   // v10.6: o evento forçado (sem mexer no save.evento)
    if (f.quebra) so.quebra = f.quebra === 'nada' ? [] : [{ id:f.quebra, f:0.4 }];
    if (f.fiscal === 'vem') so.fiscal = { f:0.4, dev:true }; else if (f.fiscal === 'nao') delete so.fiscal;
    if (f.critico === 'boato'){ so.clima = ''; so.ev = ''; }   // v10.9: o dia do boato (forçado) não tem clima nem evento
    if (this.noiteDia(so.d)){ so.clima = ''; so.ev = ''; so.quebra = []; delete so.fiscal; }   // v10.10: a noite da estrela, nem forçando
    return JSON.stringify(so) !== antes;
  }
  /* equipamento quebrado agora (e sem conserto) */
  quebrado(id){ return this.quebras.some(q => q.id === id && q.on && !q.fixed); }
  get manut(){ return this.save.manut; }
  /* conserto de emergência (v8): um toque na plaquinha chama o técnico. Sai do dinheiro acumulado na hora (só do que
     sobra além da folha do dia, que fica reservada), conta no lucro do dia e no caixa (manutenção); o equipamento volta a 100% e não quebra de novo se o dia recomeçar */
  consertar(id){
    const q = this.quebras.find(x => x.id === id && x.on && !x.fixed), eq = manutOf(id);
    if (!q || !eq) return false;
    const em = manutEmerg(eq, this.up);
    if (!devLivre() && this.save.bank - this.paid - this.paidDiv < em){ this.addText(eq.badge.x, eq.badge.y - 26, 'Falta dinheiro!', PAL.perigo, 14); Sfx.boing(); return false; }
    q.fixed = true; this.manut[id] = 1;
    const so = this.manut.sorteio;
    if (so) so.quebra = so.quebra.filter(x => x.id !== id);
    if (!devLivre()){ this.conserto += em; this.save.bank -= em; caixaGasto(this.save, 'man', em); }
    writeSave(this.save);
    this.stats.consertos++;
    this.addText(eq.badge.x, eq.badge.y - 26, eq.name + ' consertado! -' + em, PAL.ok, 15);
    this.addSparks(eq.badge.x, eq.badge.y, 10, PAL.mostarda);
    Sfx.coin();
    return true;
  }
  /* revisão na lojinha: volta a 100% e tira a quebra já sorteada para o equipamento */
  revisar(id){
    if (!this.cartaoAberto('manut')) return false;
    const e = this.manut[id], v = manutPreco(id, e);
    if (!manutOf(id) || !v || (!devLivre() && this.save.bank < v)) return false;
    if (!devLivre()){ this.save.bank -= v; caixaGasto(this.save, 'man', v); }
    this.manut[id] = 1;
    const so = this.manut.sorteio;
    if (so) so.quebra = so.quebra.filter(q => q.id !== id);
    writeSave(this.save);
    if (this.state === 'shop') this.resetDay(this.shopNext);
    Sfx.coin(); return true;
  }
  revisarTudo(){ let ok = false; MANUT.equip.forEach(q => { if (this.revisar(q.id)) ok = true; }); return ok; }
  /* gasto do dia (v8): base + uso; quebrado e sem conserto, perde mais 10 pontos */
  desgastar(){
    if (!MANUT.on || this.mode !== 'carreira') return;
    const m = this.manut;
    MANUT.equip.forEach(q => {
      if (this.quebras.some(x => x.id === q.id && x.fixed)) return;   // consertado hoje: fica novo
      const broke = this.quebras.some(x => x.id === q.id && x.on);
      m[q.id] = clamp(m[q.id] - ((q.base + q.uso * this.usos[q.id]) * manutFator(q.id, this.up) + (broke ? 10 : 0)) / 100, 0, 1);
    });
  }
  startEndless(){ this.resetDay(0); this.setState('intro'); }
  /* Missão zero (v8.2): o treino joga com o save de um jogador novo (kit da Garagem, sem melhorias nem equipe), que
     nunca se grava; o de verdade fica guardado em `salvo` e volta ao sair. Começa direto, sem a introdução do dia */
  startTreino(){
    if (!this.salvo) this.salvo = this.save;
    this.save = Object.assign(normSave({}), { _treino:true });
    this.up = this.save.up;
    this.resetDay(0, true);
    this.treino = new Treino(this);
    this.setState('playing');
  }
  sairTreino(){
    if (!this.salvo) return;
    this.save = this.salvo; this.salvo = null; this.up = this.save.up; this.treino = null;
    if (this.desafio){ this.desafio = null; this.tm = null; this.dTent = null; DESAFIO_EST.on = false; this.tablesKey = ''; }   // v12: acabar o Desafio também devolve o salão de verdade
    if (this.teste){ this.teste = null; this.tm = null; }   // v12.2: e o Teste de habilidade (o DEV.forca que ele guardou volta)
    if (this.devForcaSalva){ DEV.forca = this.devForcaSalva; this.devForcaSalva = null; }
  }
  /* Desafio (v12): joga com um save de mentira (`_desafio`, nunca gravado), montado pela linha `cap` da DEV_CAPS, sem as pessoas de mod.sem e com as melhorias de mod.up;
     o de verdade fica em `salvo` e volta ao sair. Vai à introdução do dia (o título e o aviso são do Desafio) */
  startDesafio(id){
    const D = DESAFIOS.find(x => x.id === id);
    if (!D) return false;
    if (!this.devForcaSalva) this.devForcaSalva = DEV.forca;
    DEV.forca = {};   // v12.3: no Desafio os forçados do dev também ficam desligados (guardados e devolvidos ao sair, como no Teste)
    this.teste = null; this.dTent = { tent:testeSobe('d-' + D.id), quando:new Date() };   // v12.3: a tentativa de cada desafio, no mesmo lcc-teste (chave d-<id>)
    return this.comecaDesafio(D);
  }
  /* v12.2, o Teste de habilidade: o dia é o de um Desafio (comecaDesafio), com a semente da fase e as medidas (this.tm); a tentativa sobe ao começar. O modo dev não mexe: o DEV.forca fica vazio (e volta ao sair) e a velocidade, em 1 */
  startTeste(id, eq){   // v12.4: eq (opcional) é a equipe do dia, no formato guardado; sem ela vale a escolhida na tela da fase (lcc-teste, eq-<id>) ou, sem escolha, a padrão
    const T = TESTES.find(x => x.id === id);
    if (!T) return false;
    this.teste = { id:T.id, nome:T.nome, semente:T.semente, tent:testeSobe(T.id), quando:new Date() }; this.testeRel = '';
    if (!this.devForcaSalva) this.devForcaSalva = DEV.forca;
    DEV.forca = {}; DEV.vel = 1;
    return this.comecaDesafio(Object.assign({}, T, { nome:'Teste: ' + T.nome, cond:null, aviso:TESTE_AVISO, falhou:'', eq:testeEqNorm(T, eq || testeEqLe(T.id)) }));
  }
  comecaDesafio(D){
    if (!this.salvo) this.salvo = this.save;
    this.mode = 'carreira'; this.treino = null; this.desafio = D; DESAFIO_EST.on = true;
    this.save = this.montaCap(D.cap, { marca:{ _desafio:true }, conversa:false, maximo:true, sem:D.mod.sem, up:D.mod.up, equipe:D.mod.tvs ? { tvs:D.mod.tvs } : null, eq:D.eq });
    if (D.mod.evento === 'junina') this.save.barraca = D.dia;   // v12.1: a barraca junina já vem montada, como se tivesse sido comprada na lojinha do dia
    this.save.dia = D.dia; this.save.pontoDia = Math.min(this.save.pontoDia, D.dia);
    this.up = this.save.up; this.tablesKey = '';
    this.eqLinha = this.equipeLinha();   // v12.4: a equipe do dia, para o relatório
    this.resetDay(D.dia, false, true);
    this.setState('intro');
    return true;
  }
  /* v12.4: a linha "Equipe:" do relatório, da equipe que o dia tem de fato (o save de mentira já montado): Dani, Joca, Cami, Anselmo e Lia, só quem o ponto tem; as tarefas são as que cada um faz (os rótulos curtos, em minúsculas) */
  equipeLinha(){
    const sv = this.save, e = sv.equipe, nv = this.ponto.nivel;
    const r = id => { const t = DANI_TASKS.find(x => x.id === id); return daniTaskDe(t, this.ponto).short.toLowerCase(); };
    const lista = h => h.tasks.length ? '(' + h.tasks.map(r).join(', ') + ')' : '(sem tarefa)';
    return TESTE_PESSOAS.filter(q => testeTem(q, nv)).map(q => {
      const nome = TESTE_NOMES[q];
      if (!(e[q] > 0)) return nome + ' não vem';
      if (q === 'anselmo' || q === 'lia') return nome;
      const n = q === 'cami' && camiComMesas(sv) ? camiMesasN(sv) : 0;   // v12.15: "; 2 mesas"
      return nome + ' ' + (n ? lista(this[q]).slice(0, -1) + '; ' + n + (n > 1 ? ' mesas' : ' mesa') + ')' : lista(this[q]));
    }).join(' · ');
  }
  /* v12.4, a equipe escolhida na tela da fase (o formato guardado, já normalizado por testeEqNorm) aplicada ao save de mentira: quem não vem sai, e cada um fica com as tarefas escolhidas; com a Cami no dia, as duas primeiras mesas do salão são dela (v12.15) */
  testeEquipe(sv, eq){
    const e = sv.equipe, P = pontoOf(sv.salao.ponto);
    TESTE_PESSOAS.forEach(q => {
      const x = eq && eq[q]; if (!x) return;
      if (!x.vem){ e[q] = 0; return; }
      if (q === 'dani') e.daniTasks = x.tasks.slice(); else if (q === 'joca') e.jocaTasks = x.tasks.slice(); else if (q === 'cami') e.camiTasks = x.tasks.slice();
    });
    sv.salao.mesas.forEach((m, i) => { if (i < CAMI_MESAS_MAX && eq && eq.cami && eq.cami.vem) m.cami = 1; else delete m.cami; });
    sv.equipe = normEquipe(e, P);
  }
  sairDesafio(){ this.sairTreino(); }
  /* o botão Desafios do menu: a partir do Fim da história (cap depois do último), no modo dev Livre ou com o "Liberar" do dev */
  get desafiosVisivel(){ return this.save.cap > HISTORIA.length || devLivre() || !!(DEV.on && DEV.forca.desafios); }
  /* v12, modo dev: liberar o botão sem o Fim, ouro em todos ou zerar as medalhas */
  devDesafios(acao){
    if (!DEV.on) return false;
    const sv = this.save, o = {};
    if (acao === 'liberar'){ DEV.forca.desafios = true; return true; }
    if (acao === 'ouro') DESAFIOS.forEach(d => { o[d.id] = 3; }); else if (acao !== 'zerar') return false;
    sv.desafios = normDesafios(o); writeSave(sv); return true;
  }
  /* as estrelas do dia pelo lucro m (1: a meta; 2: o bomGoal; 3: a expert sem perder ninguém), usado pelo fim do dia e pelo do Desafio */
  estrelasDe(m){
    const d = this.day;
    return m >= d.expert && this.stats.lost === 0 ? 3 : m >= bomGoal(d) && m >= d.meta ? 2 : m >= d.meta ? 1 : 0;
  }
  /* o fim do Desafio (v12): só conta as estrelas; a medalha é 0 se a cond não vale; a melhor fica no save de verdade (`salvo`), e é só ela que se grava */
  finishDesafio(){
    if (this.teste) return this.finishTeste();   // v12.2: o teste não tem medalha, nem grava nada: só o relatório
    const D = this.desafio, m = Math.round(this.lucro), real = this.salvo || this.save;
    this.aberto = false;
    const stars = this.estrelasDe(m), condOk = !D.cond || D.cond(this.stats), medalha = condOk ? stars : 0;
    const antes = (real.desafios && real.desafios[D.id]) || 0, nova = medalha > antes;
    if (nova){ real.desafios = normDesafios(Object.assign({}, real.desafios, { [D.id]:medalha })); writeSave(real); }
    this.desafioRes = { id:D.id, medalha, nova, falhou:!condOk, lucro:m, stars };
    this.dTent.quando = new Date(); this.testeRel = testeRelatorio(this); relsGuarda(this.testeRel);   // v12.10.5: guarda no aparelho; v12.3: o relatório (só aparece, no botão, com o modo dev)
    this.setState('desafiofim');
    if (medalha) Sfx.win(); else Sfx.lose();
  }
  /* v12.2, o fim do Teste de habilidade: o relatório (testeRelatorio, em 42-resultados.js) e a tela ov-teste-fim; nada do save de verdade muda */
  finishTeste(){
    const m = Math.round(this.lucro), stars = this.estrelasDe(m);
    this.aberto = false; this.teste.quando = new Date();
    this.testeRel = testeRelatorio(this); relsGuarda(this.testeRel);   // v12.10.5
    this.setState('testefim');
    if (stars) Sfx.win(); else Sfx.lose();
  }
  /* "Pular tutorial": sai da Missão zero, marca como feita (não volta a abrir sozinha) e vai ao menu */
  pularTreino(){
    this.sairTreino();
    this.save.treino = true; writeSave(this.save);
    this.setState('menu');
    Sfx.tap();
  }
  /* último passo: a Missão zero fica marcada como feita no save de verdade */
  acabouTreino(){
    this.sairTreino();
    this.save.treino = true; writeSave(this.save);
    this.setState('treinoend');
    Sfx.win();
  }
  get treinoSegura(){ return !!(this.treino && this.treino.segura); }
  /* ao abrir, a folha e a divulgação do dia ficam reservadas (desde a v8.2.2, só saem do dinheiro acumulado no fim do dia);
     o que não couber no dinheiro sai (a divulgação vira boca a boca, depois couvert, som, TV, Dani e aumento do Tonhão).
     v8.3: com a chave da folha desligada (save.corta), nada sai: paga tudo no fim do dia, e o caixa pode ficar negativo */
  payDay(){
    const eq = this.save.equipe; this.unpaid = []; eq.jocaFora = false; eq.camiFora = false; eq.anselmoFora = false; eq.liaFora = false;   // v9.2: "não vem" vale só no dia em que a folha corta
    const divCost = () => this.div ? this.div.cost : 0;
    while (this.mode === 'carreira' && this.save.corta && payroll(eq, cursosPay(this.save)) + divCost() > this.save.bank){
      if (divCost()){
        this.unpaid.push(this.div.name); this.save.divulga = 'boca';
        this.div = divulgaOf('boca'); this.divF = rand(this.div.groups[0], this.div.groups[1]);
        this.schedule = this.buildSchedule(this.day);
      }
      else { const n = folhaCorta(eq, cursosPay(this.save)); if (!n) break; this.unpaid.push(n); }
    }
    this.paid = payroll(eq, cursosPay(this.save)); this.paidDiv = divCost(); this.aberto = true;
    this.contas = contasDia(this.tables, this.ponto);
    writeSave(this.save);
    this.kitchen.slots = cozinhaSlots(this);
    this.dani.reset(); this.joca.reset(); this.cami.reset();
  }
  begin(){
    this.payDay(); this.setState('playing');
    if (this.unpaid.length) this.addText(TW/2 - this.cam, 300, 'Sem dinheiro para pagar: sem ' + listaE(this.unpaid) + ' hoje', PAL.perigo, 20);
    this.manualInicio();
  }
  /* lucro do dia (a meta): faturamento − ingredientes − contas − folha − divulgação */
  get fixo(){ return this.contas + this.paid + this.paidDiv + this.conserto + (this.multaVig || 0); }
  /* o selo da vigilância vale hoje (v9.4): aprovado hoje, ou o último dia do selo ainda não passou */
  get seloOn(){ return !!this.aprovado || (this.mode === 'carreira' && (this.save.selo || 0) >= (this.day ? this.day.n : 0)); }
  /* o fiscal terminou a visita (v9.4): aprovado (selo, +pontos), advertência ou multa nas contas do dia */
  fiscalFim(f){
    const x = f.x, y = f.y - 118;
    if (f.res === 'aprovado'){
      this.aprovado = true; this.pontos += FISCAL.seloPts;
      this.addText(x, y, 'Aprovado!', PAL.ok, 28); this.addSparks(x, f.y - 60, 12, PAL.ok); Sfx.coin();
    } else if (f.res === 'advertencia'){
      this.addText(x, y, 'Advertência', PAL.alerta, 24);
    } else {
      this.multaVig = FISCAL.multa;
      this.addText(x, y, 'Multa! -' + fmt(FISCAL.multa), PAL.perigo, 26); Sfx.boing();
    }
  }
  get lucro(){ return this.money - this.custo - this.fixo; }
  get trashFull(){ return this.trash >= trashCap(this.up); }
  /* v9.6.11: a seta sobre a mesinha: marmita de entregador esperando, só nos dias 4 e 5 da carreira e na Missão zero */
  get setaMesinha(){
    if (this.state !== 'playing' || !(this.mode === 'treino' || (this.mode === 'carreira' && this.day && (this.day.n === 4 || this.day.n === 5)))) return false;
    return this.kitchen.marmJ.some(p => p && p.dono && p.dono.state === 'retirada');
  }
  /* v9.6.11: a fumaça da lixeira cheia cresce em TRASH.fumaca.cresce segundos até o raio máximo e some em 3 s ao esvaziar */
  get fumacaRaio(){ return Math.min(1, this.fumacaT / TRASH.fumaca.cresce) * TRASH.fumaca.raio; }
  fumacaAlcanca(x, y){ return Math.hypot(x - TRASH.pos.x, y - TRASH.pos.y) <= this.fumacaRaio; }
  /* os ajudantes (v9.2: Dani e Joca) */
  get ajud(){ return [this.dani, this.joca, this.cami]; }   // v9.3: e a Cami
  /* alguém além da Bia lava a louça (Dani ou Joca com a tarefa, ou o Tonhão com aumento) */
  get otherWasher(){ return this.ajud.some(h => h.does('lavar')) || this.kitchen.chef.wash > 0; }
  /* restos no lixo: +n, até encher */
  addTrash(n){ this.trash = Math.min(trashCap(this.up), this.trash + n); if (this.trashFull) this.stats.lixoCheio = true; }
  /* lava até n pilhas da pia: devolve pratos limpos e joga os restos no lixo */
  washPiles(n){
    n = Math.min(n, this.kitchen.sinkN);
    if (n <= 0) return 0;
    this.kitchen.sinkN -= n;
    if (isFinite(this.kitchen.clean)) this.kitchen.clean += n;
    this.addTrash(n);
    this.stats.washed += n;
    return n;
  }
  pause(){ if (this.state === 'playing'){ this.drag = null; this.setState('paused'); } }
  resume(){ if (this.state === 'paused') this.setState('playing'); }

  /* ---------- efeitos ---------- */
  addText(x, y, text, color, size){
    // v9.6.9: textos próximos não se empilham: o novo nasce 24 px abaixo (até 3 vezes)
    y = Math.max(y, 191);   // sobe ~21 px e para em 170, onde a tela o segura
    for (let n=0;n<7 && this.fx.some(f => f.k === 'text' && !f.box && f.life > 0.35 && Math.abs(f.x - x) < 90 && Math.abs(f.y - y) < 20);n++) y += 20;
    this.fx.push({ k:'text', x, y, vy:-38, life:1.3, max:1.3, text, color:color||PAL.tinta, size:size||18 });
  }
  /* brilho de confirmação no desenho do objeto tocado (key: mesa, prato, grupo ou nome da estação/botão) */
  addGlow(key, max){ this.fx = this.fx.filter(f => !(f.k === 'glow' && f.key === key)); this.fx.push({ k:'glow', key, life:0, max:max || 0.4 }); }   // v11.16.1: max opcional (a encomenda brilha mais)
  addLetreiro(){ this.fx = this.fx.filter(f => f.k !== 'efood'); this.fx.push({ k:'efood', life:0, max:ENTREGA_CHEGA.letreiro }); }   // v12.4.2: o letreiro grande do eFood (um de cada vez)
  addCoins(x, y, n){
    n = RM ? Math.min(n,2) : n;
    for (let i=0;i<n;i++){
      this.fx.push({ k:'coin', x:x+rand(-10,10), y:y+rand(-10,10), vx:rand(-90,90), vy:rand(-160,-60), life:0, max:1.1, delay:i*0.05 });
    }
  }
  addPuff(x, y, n){
    n = RM ? 2 : (n||7);
    for (let i=0;i<n;i++){
      this.fx.push({ k:'puff', x:x+rand(-14,14), y:y+rand(-10,10), vx:rand(-30,30), vy:rand(-40,-10), r:rand(8,15), life:0, max:rand(0.8,1.2) });
    }
  }
  addSparks(x, y, n, color){
    n = RM ? 3 : (n||10);
    for (let i=0;i<n;i++){
      const a = rand(0, Math.PI*2), s = rand(40,120);
      this.fx.push({ k:'spark', x, y, vx:Math.cos(a)*s, vy:Math.sin(a)*s, life:0, max:rand(0.5,0.9), color:color||PAL.mostarda });
    }
  }
  updateFx(dt){
    for (const f of this.fx){
      if (f.k === 'text'){ f.life -= dt; f.y += f.vy*dt; f.vy *= Math.pow(0.97, dt * 60); }
      else if (f.k === 'coin'){
        if (f.delay > 0){ f.delay -= dt; continue; }
        f.life += dt; f.vy += 300*dt; f.x += f.vx*dt; f.y += f.vy*dt;
        if (f.life > 0.45){
          const tx = 120 - this.cam, ty = 566, dx = tx - f.x, dy = ty - f.y, d = Math.hypot(dx,dy) || 1;
          f.vx = dx/d*420; f.vy = dy/d*420;
          if (d < 20) f.life = f.max;
        }
      }
      else if (f.k === 'puff'){ f.life += dt; f.x += f.vx*dt; f.y += f.vy*dt; }
      else if (f.k === 'spark'){ f.life += dt; f.x += f.vx*dt; f.y += f.vy*dt; f.vy += 80*dt; }
      else f.life += dt;   // glow, tap
    }
    this.fx = this.fx.filter(f => f.k === 'text' ? f.life > 0 : f.life < f.max);
  }

  /* ---------- pontuação ---------- */
  addMoney(v){ this.money = Math.max(0, this.money + v); }
  /* v8.3.8: cada ação da Bia rende pontos de atendimento (PONTOS_ACAO, mais a corrente), e não dinheiro; din é o que o
     cliente paga por ela (a conta, o cafezinho, o suco), que vai para o dinheiro do dia */
  score(kind, x, y, din, grp, semCorrente){   // v9.6: semCorrente (as ações da Cami): a sequência é só da Bia
    let bonus = 0;
    if (!semCorrente){
    if (kind === this.lastKind) this.chainN++; else { this.chainN = 1; this.lastKind = kind; }
    if (this.chainN >= 2) bonus = Math.min(160, 10 * Math.pow(2, this.chainN - 2));
    if (bonus && grp) grp.corrente = true;   // a mesa atendida em corrente avalia melhor a agilidade (v8.4)
    this.stats.chain = Math.max(this.stats.chain, this.chainN);
    }
    const p = PONTOS_ACAO[kind] || 0;
    this.pontos += p + bonus;
    if (din){ this.addMoney(din); this.addText(x, y, '+R$ ' + din, PAL.ok, 18); }
    else this.addText(x, y, '+' + p + ' pts', PAL.faixa, 15);
    if (bonus){
      this.addText(x, y - 22, 'Corrente ×' + this.chainN + '! +' + bonus + ' pts', PAL.alerta, 16);
      this.addSparks(x, y, 6, PAL.alerta);
    }
  }
  collectBill(g, t, semCorrente){
    // v8.3.8: os corações viram gorjeta (no máximo +10%; com 1 ou 2, desconto), mais a da executiva e a do VIP;
    // v8.5.2: o suco e o cafezinho da mesa entram aqui também, pelo preço (bebConta)
    let amount = Math.round(g.bill * (1 + (GORJETA[g.hearts] + g.T.tip + (g.vip ? (g.exigente ? EXIGENTE.tip + (g.hearts === 5 ? EXIGENTE.generosa : 0) : VIP.tip) : 0) + (g.cafePede && g.coffee ? g.T.cafeTip : 0) + (g.gala ? GALA.gorjeta : 0)) * (g.emprata ? EMPRATA.gorjeta : 1))) + g.bebConta;   // v12.13: o Uniforme de gala soma GALA.gorjeta às outras parcelas   // v12.10.1: o empratamento: gorjeta x EMPRATA.gorjeta
    // v10.5.1: no Terraço, com música ao vivo, a mesa às vezes fica para mais uma rodada (a conta sobe e os ingredientes também)
    const mu = musicaOk(this.ponto) ? musicaDe(this.save.equipe) : null;
    let rodada = false;
    if (mu && mu.rodada && Math.random() < mu.rodada.chance){
      const extra = Math.round(amount * mu.rodada.valor);
      amount += extra; this.custo += Math.round(extra * INGRED.prato); this.stats.rodadas++; rodada = true;
    }
    this.score('bill', t.cx, t.cy - 50, amount, g, semCorrente);
    if (this.treino) this.treino.conta = { v:amount, h:g.hearts, base:g.bill, beb:g.bebConta };   // a gorjeta é só da comida (base)
    if (g.sucoConta){ const v = this.bebida.preco * g.sucoConta; this.addMoney(v); this.addText(t.cx - 34, t.cy - 100, 'Suco da espera +' + v, PAL.alerta, 14); }
    if (rodada) this.addText(t.cx, t.cy + 30, 'Mais uma rodada!', PAL.alerta, 15);
    if (g.T.tip > 0 || g.vip) this.addText(t.cx + 20, t.cy - 76, g.exigente && g.hearts === 5 ? 'Gorjeta generosa!' : 'Gorjeta!', PAL.mostarda, 15);
    const eq = this.save.equipe;
    if (eq.couvert && eq.taxa){
      const fee = STAFF.couvert.fee * g.size;
      this.addMoney(fee); this.stats.couvert = (this.stats.couvert || 0) + fee;
      this.addText(t.cx - 30, t.cy - 76, 'Couvert +' + fee, PAL.faixa, 14);
    }
    if (g.vip){
      if (!g.disfarce) this.stats.vip++;   // v10.9: o crítico disfarçado não conta como VIP
      if (g.hearts === 5){
        this.pontos += VIP.perfect;
        this.addText(t.cx, t.cy - 100, 'VIP satisfeito! +' + VIP.perfect + ' pts', PAL.faixa, 17);
        this.addSparks(t.cx, t.cy - 40, 12, PAL.mostarda);
      }
    }
    this.addCoins(t.cx, t.cy, Math.min(8, 3 + g.hearts));
    Sfx.coin();
    if (g.hearts === 5) this.bia.reage('mesa');   // v11.8
    if (g.completa){   // v10: bebida, entrada, principal e sobremesa servidos: refeição completa
      this.stats.completas++; this.pontos += TEMPOS.pts;
      this.addText(t.cx, t.cy - 124, 'Refeição completa!', PAL.mostarda, 17);
      this.addSparks(t.cx, t.cy - 60, 14, PAL.mostarda); this.addSparks(t.cx, t.cy - 60, 8, PAL.alerta);
    }
    this.stats.served++;
    if (this.mode === 'carreira' && g.dishes) this.save.liaPrato += g.dishes.filter(k => k === 'liaRisoto').length;   // v12.5: cada risoto da Lia vendido (gatilho da liaChef)
    this.cinco(g);
    this.fechaFicha(g, false);   // v10.9
    this.stats.saiMin = Math.min(this.stats.saiMin, g.hearts); if (g.critico) this.stats.criticoH = g.hearts;   // v12.1: os corações com que o grupo (e o crítico) saiu, para a cond dos Desafios
    this.avaliar(g, t.cx, t.cy - 146);
    this.releaseCmd(g);
    g.paid = true;
    t.dirty = true; t.dirtyN = g.size; t.group = null;
    const ap = this.exitPoint(t);
    g.x = ap.x; g.y = ap.y;
    g.table = null;
    g.setState('leaving');
    g.path = findPath({x:g.x, y:g.y}, {x:DOOR.x, y:DOOR.y});
  }
  /* v9.6: o prato chega à mesa (pela Bia ou pela Cami, que não entra na sequência) */
  entregaPrato(grp, dish, t, semCorrente){
    const cx = t.cx, cy = t.cy;
    grp.setState('eating');
    const tp = grp.tempos ? (dish.tempo || 0) : -1;   // v10, a refeição completa: 0 a entrada (come em TEMPOS.entrada.eat do tempo e a cozinha recebe o principal), 1 o principal
    grp.timer = rand(grp.T.eat[0], grp.T.eat[1]) * (this.up.clima ? CLIMA_CENTRAL.eat : this.up.arcond ? AR.eat : this.up.ventilador ? 0.85 : 1) * (tp === 0 ? TEMPOS.entrada.eat : 1);
    grp.eatTotal = grp.timer;
    if (tp >= 0){
      grp.notaPrato(tp, dish.q);
      if (tp === 0){ grp.entradaDada = true; this.kitchen.submitTempo(grp, t.id, 1); grp.tempo = 0; } else grp.principalDado = true;
    }
    if (grp.vip && dish.fria){   // v9.6.4: o VIP não perdoa prato frio: perde 1 coração em vez de ganhar
      const h0 = grp.hearts; grp.hearts = Math.max(1, h0 - 1); grp.patLeft = grp.patPer(); if (grp.hearts < h0) grp.perdMesa++;
      this.addText(cx, cy - 70, 'Isso aqui tá frio!', PAL.perigo, 16);
    } else grp.gain((dish.crit ? 2 : 1) + (dish.rosa ? ROSA.coracao : 0));   // v10.8: o Prato da Rosa dá mais um coração
    if (grp.exigente && !grp.bebCobrou && grp.bebFalta > 0 && (tp === 0 || (tp === 1 && !grp.entradaDada))){   // v10.1: a comida antes da bebida: perde 1 coração (uma vez por grupo)
      grp.bebCobrou = true; const h1 = grp.hearts; grp.hearts = Math.max(1, h1 - 1); grp.patLeft = grp.patPer(); if (grp.hearts < h1) grp.perdMesa++;
      this.addText(cx, cy - 70, 'E a minha bebida?', PAL.perigo, 16);
    }
    if (dish.casa) this.addText(cx, cy - 114, 'Prato da casa!', PAL.mostarda, 16);   // v10.1
    if (dish.rosa){   // v10.8: o Prato da Rosa: a conta sobe, a Bia ganha pontos e o grupo guarda o molho na memória (o comentário no Gúgou)
      if (grp.braulio) grp.diz(NOITE.falas.prova);   // v10.10
      grp.rosa = true; grp.bill += ROSA.mais; this.pontos += ROSA.pts; this.stats.rosa++;
      this.addText(cx, cy - 136, 'Prato da Rosa!', AB_COR.petala, 16); this.addSparks(cx, cy - 70, 8, AB_COR.petala);
    }
    if (dish.crit && grp.vip && this.save.equipe.tonhao >= EMPRATA.nivel){   // v12.10.1: o empratamento: o prato caprichado na mesa VIP
      grp.emprata = true; if (!dish.fria) grp.gain(EMPRATA.coracao); this.addText(cx, cy - 158, 'Empratamento!', PAL.mostarda, 16);
    }
    grp.pratoQ = dish.q || 0; grp.fria = !!dish.fria; if (dish.crit) grp.capricho = true;
    if (tp !== 0) grp.pratoMain = { rosa:!!dish.rosa, crit:!!dish.crit, fria:!!dish.fria };   // v10.9: o prato principal (a ficha do crítico)
    this.score('deliver', cx, cy - 40, 0, grp, semCorrente);
    if (dish.crit){
      const b = grp.vip ? CRIT.vipBonus : CRIT.bonus;
      this.pontos += b; this.stats.crit++;
      this.addText(cx, cy - 92, 'Caprichado! +' + b + ' pts', PAL.mostarda, 16);
    }
    Sfx.ok();
  }
  exitPoint(t){ return tableApproach(t)[0]; }
  /* Turno sem fim: a cada 8 grupos que saem com 5 corações, volta 1 estrela */
  cinco(g){
    if (this.mode !== 'semfim' || g.hearts !== 5) return;
    this.five++;
    if (this.five >= 8){
      this.five = 0;
      if (this.stars < 5){ this.stars++; this.starFlash = 1; this.addText(TW/2 - this.cam, 300, '+1 estrela!', PAL.mostarda, 28); Sfx.win(); }
    }
  }

  /* ---------- marmitas e fila de retirada (v8.6) ---------- */
  /* há entregador no dia (no Turno sem fim, sempre): o balcão de retirada aparece e dá para adiantar marmitas */
  get marmitaOk(){ return this.mode === 'semfim' || (!this.ponto.semRetirada && (this.retirada.length > 0 || this.schedule.some(s => s.type === 'entregador' || s.type === 'encomenda'))); }   // v10: no Terraço Suíça nunca
  reslotRetirada(){ this.retirada.forEach((g,i) => { g.slot = i; g.path = [Object.assign({}, RETIRADA.fila[i])]; }); }
  /* todas as marmitas do dia, onde estiverem: { m (a marmita ou o pedido na cozinha), onde } */
  marmitas(){
    const k = this.kitchen, out = [];
    k.queue.concat(k.cooking).forEach(t => { if (t.marmita) out.push({ m:t, onde:'fogao' }); });
    k.marmJ.forEach(p => { if (p) out.push({ m:p, onde:'pronta' }); });
    [this.bia, this.dani, this.joca, this.cami].forEach(q => q.hands.forEach(h => { if (h.kind === 'marmita') out.push({ m:h, onde:'mao', quem:q }); }));
    this.prateleira.forEach(m => out.push({ m, onde:'prateleira' }));
    return out;
  }
  /* marmitas sem dono (adiantadas ou de quem foi embora), no fogão, prontas, na mão ou na prateleira */
  get marmitasLivres(){ return this.marmitas().filter(o => !o.m.dono).length; }
  /* o entregador chegou: fica com uma marmita sem dono do prato dele (a da prateleira primeiro; depois a que está a
     caminho, pronta ou no fogão); se não houver, a encomenda vai pela Efood ao Tonhão */
  marmitaPara(g){
    const ord = { prateleira:0, mao:1, pronta:2, fogao:3 };
    (g.lote ? g.dishes : [g.dish]).forEach(dish => {   // v9: a encomenda do setor pede um lote
      const l = this.marmitas().filter(o => !o.m.dono && o.m.dish === dish).sort((a,b) => ord[a.onde] - ord[b.onde]);
      if (l.length){ l[0].m.dono = g; l[0].m.jogar = false; }
      else this.kitchen.submitMarmita(dish, g);
    });
  }
  /* o entregador foi embora (ou levou outra): a encomenda que nem começou sai do fogão; o resto fica sem dono */
  soltaMarmitas(g){
    const k = this.kitchen;
    k.queue = k.queue.filter(t => !(t.marmita && t.enc && t.dono === g));
    this.marmitas().forEach(o => { if (o.m.dono === g) o.m.dono = null; });
  }
  /* v9.6.5: o entregador desistiu (leaveCommon): a marmita dele no fogão sai sem custo; na janela e na prateleira vai para o lixo;
     na mão da Dani, do Joca ou da Cami some e vai para o lixo; na mão da Bia fica sem dono, com um X vermelho no selo */
  descartaMarmitas(g){
    const k = this.kitchen, joga = (x, y) => { this.stats.jogadas++; this.addTrash(1); this.addText(x, y, 'Pro lixo!', PAL.perigo, 14); Sfx.tone(220, 0.15, 'triangle', 0.05); };
    k.queue = k.queue.filter(t => !(t.marmita && t.dono === g));
    k.cooking = k.cooking.filter(t => !(t.marmita && t.dono === g));
    k.marmJ.forEach((p, i) => { if (p && p.dono === g){ k.marmJ[i] = null; joga(MARMJ_SLOTS[i].x, MARMJ_SLOTS[i].y - 30); } });
    this.prateleira.filter(m => m.dono === g).forEach(m => { const i = this.prateleira.indexOf(m); this.prateleira.splice(i, 1); joga(RETIRADA.vagas[Math.min(2, i)], RETIRADA.balcao.y - 20); });
    this.ajud.forEach(q => q.hands.filter(h => h.kind === 'marmita' && h.dono === g).forEach(h => { q.hands.splice(q.hands.indexOf(h), 1); joga(q.x, q.y - 82); }));
    this.bia.hands.forEach(h => { if (h.kind === 'marmita' && h.dono === g){ h.dono = null; h.jogar = true; } });
  }
  /* o entregador no balcão pega a marmita dele na prateleira (ou uma sem dono do prato dele, que chegou antes) */
  pegaPrateleira(g){
    let i = this.prateleira.findIndex(m => m.dono === g);
    if (i < 0 && !g.lote){ i = this.prateleira.findIndex(m => !m.dono && m.dish === g.dish); if (i >= 0) this.soltaMarmitas(g); }
    if (i < 0) return false;
    this.entregaMarmita(g, this.prateleira.splice(i, 1)[0]);
    return true;
  }
  /* a Bia (ou a Dani) chega ao balcão com marmitas: a do entregador que já está no balcão vai direto para ele; a
     encomenda de quem ainda está chegando e as sem dono (até as vagas do ponto) ficam na prateleira. Devolve quantas deixou */
  levaMarmitas(p){
    let n = 0, prat = 0, potes = 0;
    p.hands.filter(h => h.kind === 'doce').forEach(h => {   // v9.2: o doce da marmita fica no balcão até o entregador levar (só se ainda falta algum)
      if (this.docesRet() > this.potes){ this.potes++; potes++; p.hands.splice(p.hands.indexOf(h), 1); }
    });
    if (potes){ this.addText(p.x, p.y - 104, 'Doce no balcão!', PAL.faixa, 14); Sfx.blip(); }
    p.hands.filter(h => h.kind === 'marmita').forEach(m => {
      const d = m.dono;
      if (d && d.state === 'retirada' && !d.path.length) this.entregaMarmita(d, m);
      else if (d || this.prateleira.filter(x => !x.dono).length < this.vagas){ this.prateleira.push(m); prat++; }
      else return;
      p.hands.splice(p.hands.indexOf(m), 1); n++;
    });
    if (prat){ this.addText(p.x, p.y - 82, 'Na prateleira!', PAL.faixa, 14); Sfx.blip(); }
    return n + potes;
  }
  /* v9.2, doces: os que os entregadores no balcão ainda querem e não receberam; os que faltam levar (sem pote no balcão nem na mão da Dani/Joca) */
  docesRet(){ return this.retirada.reduce((a, g) => a + Math.max(0, (g.docesMarm || 0) - (g.docesMarmDados || 0)), 0); }
  docesRetFalta(){ return Math.max(0, this.docesRet() - this.potes - this.ajud.reduce((a, q) => a + q.hands.filter(h => h.kind === 'doce' && h.ret).length, 0)); }
  /* a marmita sai com o pote que estiver no balcão (se a marmita pediu "+ doce"): devolve R$ do doce ou 0 */
  usaPote(g){
    if (g.docesMarm > g.docesMarmDados && this.potes > 0){ this.potes--; g.docesMarmDados++; this.stats.docesMarm++; this.addText(g.x, g.y - 120, '+ doce!', PAL.mostarda, 15); return docePreco(this.up); }
    return 0;
  }
  /* entrega n doces à mesa do grupo (a Bia ou a Dani): +1 coração e +R$ 7 na conta cada (R$ 16 os gourmet, v9.3), +5 pontos */
  entregaDoces(grp, n, x, y){
    const pr = docePreco(this.up);
    grp.docesDados += n; this.stats.doces += n;
    grp.gain(n); grp.bebConta += pr * n;
    this.pontos += PONTOS_ACAO.doce * n;
    this.addText(x + 24, y - 52, '+' + pr * n + ' na conta', PAL.ok, 14);
    this.addText(x - 24, y - 30, '+' + PONTOS_ACAO.doce * n + ' pts', PAL.faixa, 14);
    if (!grp.docesFalta){
      this.addText(x, y - 96, n > 1 ? 'Doces entregues!' : 'Doce entregue!', PAL.alerta, 15);
      if (grp.tempos) grp.notaT[3] = clamp(5 - grp.perdDoce, 1, 5);   // v10: a nota da sobremesa: 1 por coração perdido esperando
    }
    Sfx.tone(988, 0.07, 'sine', 0.05); Sfx.tone(1318, 0.12, 'sine', 0.05, 0.07);
  }
  /* v9.5, o Anselmo: trabalha hoje? Os pedidos entram na fila quando a Bia anota; ele faz um drink por vez (DRINKS.prep / speed) e o copo pronto
     espera no balcão (no máximo DRINKS.vagas; com o balcão cheio ele para) */
  get anselmoAtivo(){ return this.mode === 'carreira' && anselmoOn(this.save.equipe, this.ponto); }
  get liaAtiva(){ return this.mode === 'carreira' && liaOn(this.save.equipe, this.ponto); }   // v10.2: a Lia na cozinha
  get liaPraca(){ return this.liaAtiva && !!liaCfg(this.save.equipe).praca; }   // v12.5: a praça das entradas (nível 2 em diante)
  drinkPedir(grp){
    if (!grp.drinks.length || grp.drinksPedidos || !this.anselmoAtivo) return;
    grp.drinksPedidos = true;
    grp.drinks.forEach(id => this.drinkQ.push({ grp, id }));
  }
  drinkCancela(grp){
    this.drinkQ = this.drinkQ.filter(o => o.grp !== grp);
    if (this.drinkJob && this.drinkJob.grp === grp) this.drinkJob = null;
    this.drinkPronto = this.drinkPronto.filter(o => o.grp !== grp);
    [this.bia].concat(this.ajud).forEach(q => { q.hands = q.hands.filter(h => !(h.kind === 'drink' && h.group === grp)); });
  }
  drinkUpdate(dt){
    if (!this.anselmoAtivo){ this.drinkJob = null; return; }
    const sp = STAFF.anselmo.levels[this.save.equipe.anselmo].speed;
    if (!this.drinkJob && this.drinkQ.length && this.drinkPronto.length < drinkVagas(this.up)) this.drinkJob = Object.assign(this.drinkQ.shift(), { t:0 });
    if (!this.drinkJob) return;
    this.drinkAnim += dt;
    this.drinkJob.t += dt * sp;
    if (this.drinkJob.t >= drinkPrep(this.up)){
      this.drinkPronto.push({ grp:this.drinkJob.grp, id:this.drinkJob.id }); this.drinkJob = null;
      Sfx.tone(1318, 0.1, 'sine', 0.05); this.addGlow('drinks');
    }
  }
  /* entrega n drinks à mesa do grupo: +1 coração cada, DRINKS.preco na conta, +5 pontos */
  entregaDrinks(grp, n, x, y){
    const tot = drinkPreco(this.up) * n;
    grp.drinksDados += n; this.stats.drinks += n; this.custo += drinkIngred(this.up) * n;
    grp.gain(n); grp.bebConta += tot;
    this.pontos += PONTOS_ACAO.drink * n;
    this.addText(x + 24, y - 52, '+' + tot + ' na conta', PAL.ok, 14);
    this.addText(x - 24, y - 30, '+' + PONTOS_ACAO.drink * n + ' pts', PAL.faixa, 14);
    if (!grp.drinksFalta) this.addText(x, y - 96, n > 1 ? 'Drinks entregues!' : 'Drink entregue!', PAL.alerta, 15);
    grp.notaBeb();   // v10
    Sfx.tone(1047, 0.07, 'sine', 0.05); Sfx.tone(1397, 0.12, 'sine', 0.05, 0.07);
  }
  /* v9.3, cafés da máquina de espresso: o café que ainda falta levar a alguma mesa (os pedidos menos o que alguém já carrega); sem pedido, qualquer um */
  cafeEspItem(){
    const nas = [this.bia].concat(this.ajud).reduce((a, q) => a.concat(q.hands.filter(h => h.kind === 'cafeesp').map(h => h.id)), []);
    for (const t of this.tables){
      const grp = t.group; if (!grp || !grp.cafes) continue;
      for (const id of grp.cafes.slice(grp.cafesDados)){ const i = nas.indexOf(id); if (i >= 0) nas.splice(i, 1); else return id; }
    }
    return pick(cafesLista(this.up)).id;
  }
  /* entrega n cafés à mesa do grupo (a Bia ou o Joca): +1 coração cada, o preço do pedido (R$ 8 o espresso, R$ 12 o cappuccino) na conta, +5 pontos */
  entregaCafes(grp, n, x, y){
    const ids = grp.cafes.slice(grp.cafesDados, grp.cafesDados + n), tot = ids.reduce((a, id) => a + cafePrecoDe(id, this.ponto), 0);
    grp.cafesDados += n; this.stats.cafesEsp += n;
    grp.gain(n); grp.bebConta += tot;
    this.pontos += PONTOS_ACAO.cafeEsp * n;
    this.addText(x + 24, y - 52, '+' + tot + ' na conta', PAL.ok, 14);
    this.addText(x - 24, y - 30, '+' + PONTOS_ACAO.cafeEsp * n + ' pts', PAL.faixa, 14);
    if (!grp.cafesFalta) this.addText(x, y - 96, n > 1 ? 'Cafés entregues!' : 'Café entregue!', PAL.alerta, 15);
    Sfx.tone(784, 0.07, 'sine', 0.05); Sfx.tone(1047, 0.12, 'sine', 0.05, 0.07);
  }
  /* o entregador leva a marmita e paga: o preço do prato com a gorjeta dos corações; a Efood fica com MARMITA.efood do preço */
  entregaMarmita(g, m){
    if (g.lote) return this.entregaLote(g, m);
    const preco = precoPrato(m.dish, this.ponto, this.cursos), bruto = Math.round(preco * (1 + GORJETA[g.hearts])), taxa = Math.round(preco * MARMITA.efood);
    const x = g.x, y = g.y, doce = this.usaPote(g);   // v9.2
    this.efood += taxa; this.stats.marmitas++; this.stats.served++;
    g.pratoQ = m.q || 0; if (m.crit) g.capricho = true;
    this.score('marmita', x, y - 76, bruto - taxa + doce, g);
    this.addText(x, y - 98, 'eFood −' + taxa, PAL.alerta, 13);
    this.addCoins(x, y - 30, 3);
    Sfx.coin();
    this.cinco(g);
    this.avaliar(g, x, y - 128);
    g.paid = true;
    const i = this.retirada.indexOf(g);
    if (i >= 0){ this.retirada.splice(i, 1); this.reslotRetirada(); }
    g.setState('leaving');
    g.path = [{ x:DOOR.x, y:DOOR.y }];
  }
  /* v9, a encomenda do setor: cada marmita paga o preço do prato, sem Efood nem gorjeta dos corações; o lote completo dá a gorjeta
     de 10% e os pontos do lote, e só então a pessoa vai embora */
  entregaLote(g, m){
    const preco = precoPrato(m.dish, this.ponto, this.cursos), x = g.x, y = g.y;
    g.entregues++; g.pagoLote += preco; this.stats.marmitas++;
    const doce = this.usaPote(g);   // v9.2: a marmita do lote com "+ doce" paga R$ 7 a mais
    const i = g.faltam.indexOf(m.dish); if (i >= 0) g.faltam.splice(i, 1);
    g.pratoQ = ((g.pratoQ || 0) * (g.entregues - 1) + (m.q || 0)) / g.entregues; if (m.crit) g.capricho = true;
    this.score('marmita', x, y - 76, preco + doce, g);
    this.addCoins(x, y - 30, 2);
    Sfx.coin();
    if (g.entregues < g.lote){ this.addText(x, y - 98, g.entregues + ' de ' + g.lote, PAL.faixa, 14); return; }
    const gor = Math.round(g.pagoLote * g.T.tip);
    this.addMoney(gor); this.addText(x, y - 100, 'Lote completo! +' + gor, PAL.mostarda, 17);
    this.pontos += PONTOS_ACAO.lote; this.addSparks(x, y - 40, 10, PAL.mostarda);
    this.stats.served++;
    this.cinco(g);
    this.avaliar(g, x, y - 128);
    g.paid = true;
    const ri = this.retirada.indexOf(g);
    if (ri >= 0){ this.retirada.splice(ri, 1); this.reslotRetirada(); }
    g.setState('leaving');
    g.path = [{ x:DOOR.x, y:DOOR.y }];
  }
  /* a encomenda com parte entregue, sem paciência: paga só as entregues, sem gorjeta, sai insatisfeita (1 coração) e não conta como perdida */
  parcialLeave(g){
    this.addText(g.x, g.y - 50, 'Faltou marmita!', PAL.perigo, 18);
    g.hearts = 1;
    this.avaliar(g, g.x, g.y - 120);
    this.leaveCommon(g);
  }
  /* adiantar (o "+ marmita" da janela de pedidos): uma marmita de MARMITA.prato sem dono, até MARMITA.vagas */
  adiantar(x, y){
    if (!this.marmitaOk || this.marmitasLivres >= this.vagas) return false;
    this.kitchen.submitMarmita(pratoBase(this.ponto), null);
    this.addText(x, y, 'Marmita adiantada!', PAL.faixa, 14); Sfx.ok();
    return true;
  }
  /* a marmita sem dono esfria em MARMITA.validade s (contados desde que ficou pronta): vai para o lixo */
  esfriar(dt){
    this.prateleira.forEach(m => { m.age += dt; });
    [this.bia, this.dani, this.joca, this.cami].forEach(q => q.hands.forEach(h => { if (h.kind === 'marmita') h.age += dt; }));
    const fria = m => m && !m.dono && m.age >= MARMITA.validade, k = this.kitchen;
    const joga = (x, y) => { this.stats.esfriou++; this.addTrash(1); this.addText(x, y, 'Esfriou!', PAL.perigo, 14); Sfx.tone(220, 0.15, 'triangle', 0.05); };
    k.marmJ.forEach((p, i) => { if (p && fria(p)){ k.marmJ[i] = null; joga(MARMJ_SLOTS[i].x, MARMJ_SLOTS[i].y - 30); } });
    this.prateleira.filter(fria).forEach(m => { joga(RETIRADA.vagas[Math.min(2, this.prateleira.indexOf(m))], RETIRADA.balcao.y - 20); this.prateleira.splice(this.prateleira.indexOf(m), 1); });
    [this.bia, this.dani, this.joca, this.cami].forEach(q => q.hands.filter(fria).forEach(h => { q.hands.splice(q.hands.indexOf(h), 1); joga(q.x, q.y - 82); }));
  }

  /* ---------- fluxo de grupos ---------- */
  /* chegada de um grupo: se a fila estiver cheia, o grupo olha, diz "Lotado!" e vai embora */
  arrive(s){
    // v9.6.4: no máximo 2 grupos grandes (3 ou mais) na espera por mesa de 4 lugares aberta; o que passar chega como grupo pequeno
    const T = CUSTOMER_TYPES[s.type];
    if (!T.retira && T.size[0] >= 3 && this.mode !== 'treino'){
      const m4 = this.tables.filter(t => t.open && t.seats >= 4).length;
      if (this.queue.filter(g => g.size >= 3).length >= 2 * m4) s = Object.assign({}, s, { type:this.tipoPequeno(s.vip) });
    }
    // o entregador (v8.6) vai para a fila de retirada, que tem MARMITA.fila lugares
    if (CUSTOMER_TYPES[s.type].retira ? this.retirada.length >= MARMITA.fila : this.queue.length >= this.ponto.espera) return this.bounce(s);
    return this.spawn(s);
  }
  spawn(s){
    s = s || this.schedule[this.nextIdx++];
    const id = ++this.gid, g = this.desafio && this.desafio.semente && s.i != null ? comSemente(this.desafio.semente * 1000 + s.i, () => new Group(this, s.type, id, s.color, s.vip, s)) : new Group(this, s.type, id, s.color, s.vip, s);   // v12.2: no teste, o tamanho, as pessoas e os pedidos de cada grupo saem da semente da fase
    g.avalia = !!s.av; g.doApito = !!s.apito;   // doApito: uma das turmas que chegam com o apito da fábrica
    this.groups.push(g);
    const novoMan = this.manualVer('c-' + s.type) | (g.vipAberto ? this.manualVer('c-vip') : 0) | (g.exigente && !g.disfarce ? this.manualVer('c-exigente') : 0) | (g.braulio ? this.manualVer('c-braulio') : 0);   // v9.6.7: a 1ª vez de cada tipo abre a ficha dele no Manual
    if (novoMan) this.addText(QUEUE.x, DOOR.y + 34, 'Novo no Manual!', PAL.faixa, 14);
    if (g.retira){
      this.retirada.push(g); g.setState('retirada'); this.reslotRetirada();
      this.marmitaPara(g);
      this.addText(RETIRADA.fila[0].x, DOOR.y + 4, g.lote ? 'Encomenda: ' + g.lote + ' marmitas!' : 'Pedido no eFood!', PAL.alerta, 16);
      Sfx.buzina(); if (g.lote) this.addGlow(g, ENTREGA_CHEGA.brilho); else this.addLetreiro();   // v11.16.1: a buzina da moto; v12.4.2: o entregador acende o letreiro do eFood, a encomenda brilha
      this.stats.spawned++;
      return g;
    }
    if (g.exigente && !g.disfarce) this.stats.exigentes++;   // v10.1
    if (g.vip){
      // VIP fura a fila: entra logo depois dos outros VIPs que já estão esperando (v10.9: o crítico disfarçado também fura, mas sem o aviso, a marca nem o toque de VIP)
      let i = 0;
      while (i < this.queue.length && this.queue[i].vip) i++;
      this.queue.splice(i, 0, g);
      if (g.disfarce) Sfx.tone(880, 0.12, 'sine', 0.05);
      else {
      const marcante = g.braulio || g.critico;   // v12.13.4: o Bráulio e o crítico sem disfarce têm o aviso próprio, no lugar do "VIP chegou!"
      if (marcante) this.chegada = { quem:g.braulio ? 'braulio' : 'critico', pessoa:g.people[0], t:CHEGADA.dur };
      else this.addText(QUEUE.x, DOOR.y + 12, 'VIP chegou!', PAL.mostarda, 22);
      if (this.mode === 'carreira' && !this.save.vipVisto){   // v9.6.4: o 1º VIP da carreira vem explicado, num balão branco
        this.save.vipVisto = 1; writeSave(this.save);
        this.fx.push({ k:'text', box:true, x:TW/2 - this.cam, y:250, vy:-6, life:5, max:5, text:'Chegou cliente VIP!\nFura a fila e quer tudo quentinho.', color:PAL.faixa, size:16 });
      }
      if (g.exigente && !marcante && this.mode === 'carreira' && !this.save.exigVisto){   // v10.1: o 1º exigente vem explicado, num balão branco
        this.save.exigVisto = 1; writeSave(this.save);
        this.fx.push({ k:'text', box:true, x:TW/2 - this.cam, y:250, vy:-6, life:5, max:5, text:'Cliente exigente!\nDuas estrelas: quer tudo no lugar.', color:PAL.faixa, size:16 });
      }
      Sfx.tone(988, 0.1, 'sine', 0.06); Sfx.tone(1319, 0.14, 'sine', 0.06, 0.1);
      }
    } else {
      this.queue.push(g);
      Sfx.tone(880, 0.12, 'sine', 0.05);
    }
    this.stats.spawned++;
    this.reslot();
    return g;
  }
  bounce(s){
    const g = new Group(this, s.type, ++this.gid, s.color, s.vip, s);
    g.hearts = 3; g.bounced = true; g.hold = 0.9;
    if (g.critico) this.fechaFicha(g, true);   // v10.9: o crítico que vê a espera cheia e volta para a rua: ficha zerada
    g.x = QUEUE.x - 60;   // chega à calçada, vê a espera cheia e volta para a rua
    g.setState('leaving');
    g.path = [{ x:DOOR.x, y:DOOR.y + 4 }];
    this.groups.push(g);
    this.stats.spawned++; this.stats.full++;
    this.addText(QUEUE.x - 34, 526, 'Lotado!', PAL.perigo, 24);
    Sfx.tone(260, 0.18, 'triangle', 0.07, 0, 170);
    if (this.mode === 'semfim'){ this.stats.lost++; this.loseStar(); }
    return null;
  }
  spawnEndless(){
    let type = pick(ENDLESS.types), vip = false;
    if (this.elapsed > 60 && Math.random() < ENDLESS.vip){ vip = true; if (!VIP.types.includes(type)) type = pick(vipTipos(this.ponto)); }
    this.arrive({ type, color: pick([0,1,2,3]), vip });
  }
  endlessInterval(){ return Math.max(3.5, 9 - this.elapsed / 30); }
  loseStar(){
    if (this.stars <= 0) return;
    this.stars--; this.starFlash = 1;
    this.addText(TW/2 - this.cam, 300, 'Reputação -1 ★', PAL.perigo, 26);
    if (this.stars <= 0) this.endEndlessShift();
  }
  endEndlessShift(){
    if (this.ending) return;
    this.groups.slice().forEach(g => this.timeUpLeave(g));
    this.bia.clearActs();
    this.ending = true; this.endTimer = 2.2; this.reason = 'stars';
    Sfx.lose();
  }
  /* comandas coloridas */
  assignCmd(g){
    if (g.cmd >= 0) return g.cmd;
    if (!this.cmdFree.length) return -1;
    const i = Math.floor(Math.random() * this.cmdFree.length);
    g.cmd = this.cmdFree.splice(i, 1)[0];
    return g.cmd;
  }
  releaseCmd(g){
    if (g.cmd >= 0 && this.cmdFree.indexOf(g.cmd) < 0) this.cmdFree.push(g.cmd);
    g.cmd = -1;
  }
  reslot(){
    this.queue.forEach((g,i) => { g.slot = i; g.path = [{ x:QUEUE.x, y:QUEUE.ys[i] }]; });
  }

  /* ---------- bebida da espera (v7.5; o que se serve vem do ponto desde a v7.7) ---------- */
  maqPedir(g, n){
    const b = this.bebida;
    this.maq.push({ id:++this.maqId, group:g, n, t:b.prep });
    this.addText(g.x, g.y - 96, b.pede(n), PAL.alerta, 14);
    Sfx.tone(1046, 0.06, 'sine', 0.04); Sfx.tone(1318, 0.08, 'sine', 0.04, 0.06);
    if (b.prep <= 0) this.addGlow('maquina');   // água: já dá para encher
  }
  /* quem saiu da espera (sentou ou foi embora) cancela o que a máquina ainda não entregou na mão de ninguém */
  maqCancela(g){ this.maq = this.maq.filter(o => o.group !== g); }
  /* pedidos prontos, do mais antigo para o mais novo */
  maqPronto(){ return this.maq.filter(o => o.t <= 0); }
  /* pronto e ninguém indo buscar: o primeiro que a Bia ainda não vai pegar e a Dani não foi buscar */
  maqLivre(){
    const nBia = this.bia.acts.filter(a => a.type === 'maquina' && a.leg !== 2).length;
    return this.maqPronto().filter(o => !o.dani).slice(nBia)[0] || null;
  }
  /* tira k copos do pedido (que some quando acaba) */
  maqTirar(o, k){ o.n -= k; if (o.n <= 0) this.maq = this.maq.filter(q => q !== o); }
  /* onde entregar o suco de quem pediu (lá fora ou, se já sentou, na mesa); null se o grupo foi embora */
  sucoAp(g, from){
    if (!g || g.done || g.state === 'leaving') return null;
    if (g.state === 'queue') return esperaAp(g.slot);
    if (!g.table) return null;
    const p = tableApproach(g.table);
    return Math.hypot(p[0].x-from.x, p[0].y-from.y) <= Math.hypot(p[1].x-from.x, p[1].y-from.y) ? p[0] : p[1];
  }
  /* n copos entregues: atender devolve 1 coração, quem ainda espera bebe e perde a paciência mais devagar;
     os copos vão para a conta do grupo (a água da Garagem é de graça) e os ingredientes saem agora */
  entregaSuco(g, n, x, y){
    const b = this.bebida;
    g.drink(n); g.gain(1);
    if (b.preco) g.sucoConta += n;
    this.custo += b.ingred * n; this.stats.sucoEsp += n;
    this.addText(x, y - 86, b.entrega(n), PAL.alerta, 15);
    if (b.preco) this.addText(x, y - 108, '+' + b.preco * n + ' na conta', PAL.ok, 14);
    Sfx.tone(880, 0.07, 'sine', 0.05); Sfx.tone(1175, 0.12, 'sine', 0.05, 0.07);
  }
  fail(g, msg){
    g.boing = 0.6;
    this.addText(g.x, g.y - 60, msg, PAL.perigo, 15);
    Sfx.boing();
    return false;
  }
  /* v12.2: o toque da Bia que senta o grupo conta como ação (ou toque perdido, se devolve false) e dá a reação ao sentar (o tempo que o grupo esperou com mesa livre que coubesse); o que a Cami gerente senta (semCorrente) não conta */
  seatGroup(g, t, semCorrente){
    const ok = this.seatGroup0(g, t, semCorrente);
    if (this.tm && !semCorrente){ this.tmAcao(ok); if (ok) this.tm.sentar.push(g.tmQ || 0); }
    return ok;
  }
  seatGroup0(g, t, semCorrente){   // v10.8: semCorrente (a Cami gerente): a corrente é só da Bia
    if (!g || !t || g.state !== 'queue') return false;
    if (!t.open) return this.fail(g, 'Mesa fechada!');
    if (t.group) return this.fail(g, 'Mesa ocupada!');
    if (t.dirty) return this.fail(g, 'Mesa suja!');
    if (t.seats < g.size) return this.fail(g, 'Não cabe!');
    if (this.treino && t !== this.treino.mesa) return this.fail(g, 'Procure as cadeiras ' + TREINO_COR[g.color] + '!');
    this.queue.splice(this.queue.indexOf(g), 1);
    if (this.sel === g) this.sel = null;
    if (this.drag && this.drag.g === g) this.drag = null;
    this.reslot();
    this.maqCancela(g);
    t.group = g; g.table = t;
    if (g.people.some(p => p.veg) && this.manualVer('c-veg')) this.addText(t.cx, t.cy - 70, 'Novo no Manual!', PAL.faixa, 14);   // v9.6.7
    g.setState('toTable');
    g.hearts = Math.min(5, g.hearts);
    if (g.exigente && this.salaoBagunca()){   // v10.1: o exigente repara numa mesa suja há tempo: não ganha o coração de sentar e perde 1
      const h0 = g.hearts; g.hearts = Math.max(1, h0 - 1); g.patLeft = g.patPer(); if (g.hearts < h0) g.perdMesa++;
      this.addText(t.cx, t.cy - 106, 'Que salão bagunçado!', PAL.perigo, 16);
    } else g.gain(1);
    const pts = tableApproach(t);
    const ap = Math.hypot(pts[0].x-g.x, pts[0].y-g.y) <= Math.hypot(pts[1].x-g.x, pts[1].y-g.y) ? pts[0] : pts[1];
    g.path = findPath({x:g.x, y:g.y}, ap);
    g.path.push({ x:t.cx, y:t.cy + 30 });
    this.score('sit', t.cx, t.cy - 40, 0, g, semCorrente);
    if (g.color === t.color){
      g.corCerta = true;
      this.pontos += PONTOS_ACAO.cor;
      this.addText(t.cx, t.cy - 82, 'Combinou! +' + PONTOS_ACAO.cor + ' pts', PAL.faixa, 16);
      this.addSparks(t.cx, t.cy, 14, CHAIRS[t.color].c);
      Sfx.ok();
    } else Sfx.blip();
    return true;
  }
  /* v12.15: o prato (ou copo) que a Cami já está indo buscar */
  daCami(p){ return !!p.camiVai; }
  /* v12.15: a mesa dela, com ela no dia: o toque da Bia na janela e no balcão pega primeiro o das outras */
  mesaCami(t){ return !!(t && t.cami) && this.camiMesasOn && this.cami.active; }
  salaoBagunca(){ return this.tables.some(x => x.open && x.dirty && x.sujaT > EXIGENTE.sujaT); }   // v10.1
  leaveCommon(g){
    if (g.table){
      if (this.mode !== 'treino' && !this.ending && (g.tempos ? g.principalDado : g.state === 'eating' || g.state === 'wantBill')){ g.table.dirty = true; g.table.dirtyN = g.size; g.table.sujaT = 0; }   // v12.14.2: já comeu: a mesa fica suja, e o prato volta depois de lavado
      g.x = tableApproach(g.table)[0].x; g.y = tableApproach(g.table)[0].y;
      g.table.group = null;
      g.table = null;
    }
    const qi = this.queue.indexOf(g);
    if (qi >= 0){ this.queue.splice(qi,1); this.reslot(); }
    const ri = this.retirada.indexOf(g);
    if (ri >= 0){ this.retirada.splice(ri,1); this.reslotRetirada(); }
    if (g.retira){ this.descartaMarmitas(g); this.soltaMarmitas(g); }
    this.kitchen.purge(g);
    this.bia.purgeGroup(g);
    this.ajud.forEach(a => { a.hands.filter(h => h.kind === 'dish' && h.group === g && h.tempo !== 0).forEach(() => { this.kitchen.sinkN++; }); a.hands = a.hands.filter(h => h.group !== g); });   // v9.6: o prato na mão da Cami vai para a pia
    this.maqCancela(g); this.drinkCancela(g);
    this.releaseCmd(g);
    if (this.sel === g) this.sel = null;
    if (this.drag && this.drag.g === g) this.drag = null;
    g.setState('leaving');
    g.path = findPath({x:g.x, y:g.y}, {x:DOOR.x, y:DOOR.y});
  }
  /* salão lotado (v7.1): todas as mesas abertas com grupo e a fila com PORTA.fila grupos ou mais */
  get lotado(){ return this.queue.length >= PORTA.fila && !this.tables.some(t => t.open && !t.group); }
  angryLeave(g){
    if (g.state === 'leaving') return;
    if (g.lote && g.entregues > 0) return this.parcialLeave(g);   // v9
    this.stats.lost++;
    const by = g.state === 'queue' ? (g.semMesa ? 'semMesa' : 'comMesa') : ({ wantOrder:'pedido', ordered:'prato', eating:'prato', wantBill:'conta', retirada:'retirada' })[g.state];
    if (by) this.stats.lostBy[by]++;
    if (g.state === 'queue' && g.size >= 3) this.stats.lostGrande++;   // v9.6.4: a família que desiste na fila abre o Salão
    this.addPuff(g.x, g.y - 20, 9);
    this.addText(g.x, g.y - 50, 'Hmpf!', PAL.perigo, 22);
    const fine = this.multa(g);
    this.addMoney(-fine);
    this.addText(g.x, g.y - 78, '-' + fine, PAL.perigo, 18);
    if (g.vip && !g.disfarce) this.stats.vipLost++;
    if (g.exigente && !g.disfarce) this.stats.exigBravo = 1;   // v10.1: o dia seguinte vem com menos gente (v10.9: não vale para o crítico)
    if (g.critico) this.fechaFicha(g, true);   // v10.9: sai bravo: a ficha inteira é 0
    g.angry = true;
    this.avaliar(g, g.x, g.y - 120);
    Sfx.huff();
    this.bia.reage('bravo');   // v11.8
    this.leaveCommon(g);
    if (this.mode === 'semfim' && !this.ending) this.loseStar();
  }
  /* avaliação no Gúgou (v8.4, só na carreira): o grupo que sai (pago ou bravo) dá a nota de cada critério (AVAL) e deixa
     um comentário curto, num balãozinho sobre ele */
  avaliar(g, x, y){
    if (this.mode !== 'carreira' || !g.avalia) return;
    const A = AVAL, eq = this.save.equipe, bravo = g.angry ? (g.retira ? 'retirada' : g.state === 'queue' ? 'fila' : 'mesa') : '';
    const encanta = A.humor.encanta + (g.corCerta ? A.bonus.cor : 0) + (g.corrente ? A.bonus.corrente : 0) + (g.capricho ? A.bonus.crit : 0);
    // v8.6.6: a decoração à mostra e a toalha da mesa em que o grupo sentou (g.table ainda vale aqui, também para quem sai bravo)
    const decor = DECOR.filter(d => decorOn(this, d.id)).map(d => d.id), toalha = !!(g.table && g.table.toalha);
    if (toalha && !(this.save.moveis && this.save.moveis.linho)) decor.push('toalha');
    // v10.7: o Ambiente vem do nível de luxo (LUXO: enfeites, móveis, TV, som, música, endereço e fama) e só o que acontece na hora soma por fora
    const amb = A.amb.base + LUXO.ambMax * Math.min(1, luxoTot(this) / LUXO.pede[clamp(this.ponto.nivel, 1, 4) - 1]) + (this.seloOn ? A.amb.selo : 0) +
      (g.coffee ? A.amb.cafe : 0) + (this.up.confGourmet && (g.docesDados > 0 || g.docesMarmDados > 0) ? (this.up.confAlta ? A.amb.doceAlta : A.amb.doce) : 0) + (g.drinksDados > 0 ? A.amb.drink : 0) + (this.trashFull ? A.amb.lixo : 0);
    // o entregador (v8.6): a espera no balcão conta na espera e na agilidade
    // v8.6.7: cada um avalia só o que viveu (null: não viu). Bravo: da fila, só a espera; antes do pedido, mais agilidade e ambiente;
    // depois do pedido, sem comer, mais o cardápio; o entregador bravo não levou a marmita. Quem comeu (ou pagou) dá os 5
    const st = g.state, comeu = !bravo || st === 'eating' || st === 'wantBill';
    const ve = g.retira ? [1, 1, !bravo, 0, 0] : !bravo || comeu ? [1, 1, 1, 1, 1] : st === 'queue' || st === 'toTable' ? [1, 0, 0, 0, 0] : st === 'wantOrder' ? [1, 1, 0, 0, 1] : [1, 1, 0, 1, 1];
    // v10, a refeição completa: a comida é a média das notas dos tempos servidos; o cardápio perde TEMPOS.semSobremesa sem a confeitaria e TEMPOS.semBar sem o Anselmo no dia
    const vo = g.vontade || {};
    const comida = g.tempos ? (g.notaComida || 1) : (g.pratoQ || 1), menos = (g.tempos ? (this.up.confCaseira ? 0 : TEMPOS.semSobremesa) + (this.anselmoAtivo ? 0 : TEMPOS.semBar) : 0) + (vo.doce ? VONTADE.menos : 0) + (vo.cafe ? VONTADE.menos : 0);   // v10.5.3: a vontade que ficou sem resposta
    const s = [5 - A.porCoracao * (g.retira ? g.perdMesa : g.perdFila), bravo ? 1 : 5 - A.porCoracao * g.perdMesa, comida, g.semVeg ? 1 : avalMenu(this.cursos, cursosItem(this.save), this.ponto) - menos, amb]
      .map((v, i) => ve[i] ? clamp(Math.round(v * 10) / 10, 1, 5) : null);
    // v8.6.4: a nota no Gúgou fica na escala do ponto (o serviço 5 vale o teto), mais o humor de quem avalia; v8.6.7: o humor
    // e a folga são fração da faixa do ponto (teto − 1), e a cor certa, a corrente e o caprichado aumentam a chance de encantar
    const teto = avalTeto(this.ponto), faixa = teto - 1, lim = Math.min(5, teto + A.humor.folga * faixa);
    const h = bravo ? 0 : (rand(-A.humor.var, A.humor.var) + (Math.random() < encanta ? rand(A.humor.extra[0], A.humor.extra[1]) : 0)) * faixa;
    const r = s.map(v => v == null ? null : clamp(Math.round((avalEscala(v, teto) + h) * 10) / 10, 1, lim));
    let txt = avalComentario(s, bravo, this.trashFull, this.ponto.nivel, decor, g.fria, g.semVeg, g.type, !cursoFeito(this.save.cursos)), nota = avalNota(r), f = avalFrac(nota, teto);
    if (!bravo && g.doces && g.doces.length && Math.random() < 0.4) txt = g.perdDoce > 0 ? 'A sobremesa demorou mais que o almoço.' : g.docesFalta ? txt : this.up.confAlta ? 'O entremet da casa é de outro mundo!' : 'A sobremesa da casa é uma delícia!';   // v9.2; v10.2
    if (!bravo && g.cafes && g.cafes.length && !g.cafesFalta && g.cafes.indexOf('cappuccino') >= 0 && Math.random() < 0.4) txt = 'Que cappuccino caprichado!';   // v9.3
    if (!bravo && g.drinks && g.drinks.length && Math.random() < 0.4) txt = g.perdDrink > 0 ? 'O drink demorou demais.' : !g.drinksFalta ? 'O drink do balcão é uma obra de arte!' : txt;   // v9.5
    if (g.tempos && Math.random() < 0.4){   // v10: os comentários da refeição completa (no lugar do comum)
      if (g.perdTempo[1] > 0) txt = 'Um tempão entre a entrada e o prato.';
      else if (!bravo && g.completa && g.notaComida >= 4) txt = pick(['Do drink à sobremesa, tudo no tempo certo!', 'Refeição completa de verdade!']);
      else if (!bravo && !this.up.confCaseira) txt = 'Faltou a sobremesa para fechar.';
      else if (!bravo && !this.anselmoAtivo) txt = 'Faltou uma carta de drinks.';
    }
    if (!bravo && (vo.doce || vo.cafe) && Math.random() < VONTADE.coment) txt = pick((vo.doce ? ['Pedi sobremesa e não tinha!', 'Queria um docinho depois do almoço...'] : []).concat(vo.cafe ? ['Nem um espresso pra fechar o almoço?', 'Só tem cafezinho de garrafa?'] : []));   // v10.5.3
    if (!bravo && this.aprovado && Math.random() < 0.3) txt = FISCAL.coment;   // v9.4: no dia aprovado
    if (g.exigente && Math.random() < 0.5) txt = bravo ? 'Inaceitável!' : f >= 0.75 ? pick(['Impecável. Voltarei.', 'Serviço à altura do endereço.']) : f < 0.5 ? pick(['Esperava mais deste lugar.', 'Não é para tanto.']) : txt;   // v10.1
    if (!bravo && g.rosa && s[2] >= 4 && Math.random() < 0.5) txt = ROSA.coment;   // v10.8: o molho da Rosa, em metade dos comentários bons de Qualidade da comida
    if (bravo === 'mesa') this.stats.bravoMesa++;   // v9.0.4: gatilho do cartão da Bia
    this.avals.push({ r, s, txt, k:g.type, v:g.vip, x:g.exigente ? EXIGENTE.peso : g.emprata ? EMPRATA.peso : 1 });
    // balãozinho branco (sobe devagar, acima dos textos da conta)
    this.fx.push({ k:'text', box:true, x, y, vy:-12, life:2.8, max:2.8, text:fmtNota(nota) + '★ ' + txt, color:f >= 0.75 ? PAL.ok : f >= 0.5 ? PAL.alerta : PAL.perigo, size:13 });
  }
  /* a nota do Gúgou agora: as do save e as do dia (null antes das AVAL.min primeiras) */
  /* as notas do dia, cada avaliação do exigente repetida EXIGENTE.peso vezes (v10.1) */
  avalsPeso(){ const o = []; this.avals.forEach(a => { for (let i = 0; i < (a.x || 1); i++) o.push(a.r); }); return o; }
  get gurugol(){ return avalGeral(this.save.aval.concat(this.avalsPeso()).slice(-AVAL.max)); }
  get gurugolN(){ return Math.min(AVAL.max, this.save.aval.length + this.avalsPeso().length); }
  multa(g){ return MULTA + (g.vip ? VIP.angry : 0); }   // grupo que vai embora bravo (0 corações)
  /* v8.2.3: encerrar o dia no meio (Reiniciar ou Menu na pausa) não rende nada (v8.2.2), e quem está na espera ou nas
     mesas vai embora bravo, como se tivesse zerado os corações: cada grupo paga a multa, direto do dinheiro acumulado */
  get bravosSeSair(){ return this.mode === 'carreira' && this.aberto && !this.desafio ? this.groups.filter(g => g.state !== 'leaving') : []; }
  get multaSeSair(){ return this.bravosSeSair.reduce((a, g) => a + this.multa(g), 0); }
  encerrar(){
    const gs = this.bravosSeSair, v = this.multaSeSair, d = this.day;
    this.aberto = false;
    if (!gs.length) return (this.encerrado = null);
    const antes = this.save.bank; this.save.bank = antes - v;   // v8.3: pode deixar o caixa no negativo
    this.save.caixa = normCaixa(this.save.caixa.concat([{ d:d.n, int:gs.length, mul:antes - this.save.bank, saldo:this.save.bank }]));
    writeSave(this.save);
    return (this.encerrado = { n:gs.length, vip:gs.filter(g => g.vip).length, multa:antes - this.save.bank, bank:this.save.bank });
  }
  /* v9.6.4: o relógio zerou: nenhum grupo novo chega e quem está na espera lá fora vai embora calmo (sem multa, sem `lost`) */
  fechaPorta(){
    this.clock = 0; this.fechado = true; this.fechadoT = 0;
    this.nextIdx = this.schedule.length;
    this.groups.filter(g => g.state === 'queue').forEach(g => {
      this.fx.push({ k:'text', x:g.x, y:g.y - 70, vy:RM ? 0 : -38, life:1.8, max:1.8, text:'Fechou!', color:PAL.faixa, size:16 });
      this.timeUpLeave(g);
    });
    Sfx.bell();
  }
  timeUpLeave(g){
    if (g.state === 'leaving') return;
    if (g.critico) this.fechaFicha(g, false);   // v10.9
    this.leaveCommon(g);
  }

  /* ---------- atualização principal ---------- */
  /* v11.8: o dia fecha (começa o banner de fim) com a meta batida: a Bia comemora, antes do resumo */
  reageMeta(){ if (this.mode === 'carreira' && Math.round(this.lucro) >= this.day.meta) this.bia.reage('meta'); }
  update(dt){
    this.anim += dt;
    this.eggAnda(Math.min(dt, 0.05));   // v12.12: as dancinhas dos 5 toques (só o tempo; andam até pausado, para o botão do modo dev)
    this.bia.reacaoAnda(Math.min(dt, 0.05));   // v11.8: o relógio do gesto da Bia (só desenho; anda até pausado, com o painel do modo dev aberto)
    if (this.state !== 'playing') {
      if (this.state === 'menu' || this.state === 'intro' || this.state === 'dayend' || this.state === 'shop' || this.state === 'endlessend') this.updateFx(dt);
      return;
    }
    dt = Math.min(dt, 0.05);
    if (this.treino && this.treino.para){ this.updateFx(dt); return; }   // Missão zero: com o pop-up de explicação, o jogo espera
    if (this.starFlash > 0) this.starFlash = Math.max(0, this.starFlash - dt);
    if (this.golT > 0) this.golT = Math.max(0, this.golT - dt);
    if (this.chegada && (this.chegada.t -= dt) <= 0) this.chegada = null;
    if (!this.ending){
      this.elapsed += dt;
      if (this.mode === 'treino'){ if (this.treino) this.treino.update(dt); }
      else if (this.mode === 'semfim'){
        this.arrT -= dt;
        while (this.arrT <= 0 && !this.ending){
          this.spawnEndless();
          this.arrT += this.endlessInterval() * (0.85 + Math.random() * 0.3);
        }
      } else {
        this.clock -= dt;
        // com o salão lotado, a chegada da vez espera um pouco (e as seguintes andam junto)
        const ap = this.apito;   // v9: o aviso 10 s antes e o apito da fábrica
        if (ap && !ap.avisou && this.elapsed >= ap.t - ap.aviso){ ap.avisou = true; this.addText(QUEUE.x, DOOR.y + 36, 'A fábrica vai apitar!', PAL.alerta, 20); this.manualVer('i-apito'); }
        if (ap && !ap.tocou && this.elapsed >= ap.t){ ap.tocou = true; this.addText(QUEUE.x, DOOR.y + 36, 'Apitou!', PAL.perigo, 26); Sfx.tone(880, 0.16, 'square', 0.05); Sfx.tone(1175, 0.28, 'square', 0.05, 0.2); }
        if (this.gol && !this.golFeito && this.elapsed >= this.gol) this.golDoBrasil();   // v10.6
        const s = this.schedule[this.nextIdx];
        if (s && this.elapsed >= s.t + this.atraso && this.lotado && this.portaT < PORTA.max && this.atraso < PORTA.total * this.day.time){
          this.atraso += dt; this.portaT += dt;
        } else while (this.nextIdx < this.schedule.length && this.elapsed >= this.schedule[this.nextIdx].t + this.atraso){
          this.portaT = 0;
          this.arrive(this.schedule[this.nextIdx++]);
        }
      }
    }
    if (!this.ending) this.quebras.forEach(q => {
      if (q.on || this.elapsed < q.t) return;
      const eq = manutOf(q.id); q.on = true; this.stats.quebras++;
      this.addText(eq.badge.x, eq.badge.y - 30, eq.name + ' quebrou!', PAL.perigo, 17); this.manualVer('i-quebra');
      this.addPuff(eq.badge.x, eq.badge.y, 8);
      Sfx.boing(); Sfx.tone(180, 0.25, 'sawtooth', 0.04, 0.12);
    });
    if (this.fiscal) this.fiscal.update(dt);   // v9.4
    this.groups.forEach(g => g.update(dt));
    this.groups = this.groups.filter(g => !g.done);
    this.maq.forEach(o => { if (o.t > 0){ o.t -= dt; if (o.t <= 0){ Sfx.tone(1568, 0.12, 'sine', 0.05); this.addGlow('maquina'); } } });
    if (this.lotado) this.stats.lotadoT += dt;
    // v8.3.10: o Triturador mói 1 do lixo a cada TRASH.tritura segundos (o relógio só anda com lixo na lixeira)
    if (this.up.triturador && this.trash > 0){   // v12.13.1: o Compactador mói a cada COMPACTA.tritura
      this.trituraT += dt;
      if (this.trituraT >= (this.up.compactador ? COMPACTA.tritura : TRASH.tritura)){ this.trituraT = 0; this.trash--; Sfx.noise(0.15, 0.05, 0, 300); }
    } else this.trituraT = 0;
    { const F = TRASH.fumaca; this.fumacaT = this.trashFull ? Math.min(F.cresce, this.fumacaT + dt) : Math.max(0, this.fumacaT - dt * F.cresce / 3); }
    this.drinkUpdate(dt);
    this.bia.update(dt);
    this.dani.update(dt); this.joca.update(dt); this.cami.update(dt);
    this.kitchen.update(dt);
    this.tables.forEach(t => { t.sujaT = t.dirty ? t.sujaT + dt : 0; });   // v10.1
    if (this.tm && !this.ending) this.tmAnda(dt);   // v12.2
    if (this.visita){ const ruim = this.salaoBagunca() || this.trashFull; this.groups.forEach(g => { if (g.critico && g.seated && ruim) g.salaoSeg += dt; }); }   // v10.9: os segundos de salão bagunçado com o crítico sentado
    this.esfriar(dt);
    this.updateFx(dt);
    dicaAnda(this, dt);   // v9.6.12

    if (this.mode === 'semfim'){
      if (this.ending){
        this.endTimer -= dt;
        if (this.endTimer <= 0) this.finishEndless();
      }
    } else if (this.mode === 'treino'){
      // a Missão zero acaba no último passo do pop-up, sem relógio
    } else if (!this.ending){
      if (this.clock <= 0 || this.fechado){
        // v9.6.4: a porta fecha; quem está na espera vai embora calmo, quem está nas mesas e no balcão termina (até FECHA.max s)
        if (!this.fechado) this.fechaPorta();
        this.clock = 0; this.fechadoT += dt;
        const resta = this.groups.filter(g => g.state !== 'leaving');
        if (!resta.length || this.fechadoT >= FECHA.max){
          resta.forEach(g => this.timeUpLeave(g));
          this.bia.clearActs();
          this.ending = true; this.endTimer = 2.0; this.reason = 'time'; this.reageMeta();
          this.festaIni();   // v12.12.1: todos dançaram no dia: a festa, só no desenho
          Sfx.bell();
        }
      } else if (this.nextIdx >= this.schedule.length && this.groups.length === 0){
        this.ending = true; this.endTimer = 1.2; this.reason = 'done'; this.reageMeta();
      }
    } else {
      this.endTimer -= dt;
      if (this.endTimer <= 0) this.finishDay();
    }
  }

  finishDay(){
    this.festaFim();   // v12.12.1
    if (this.desafio) return this.finishDesafio();   // v12: o Desafio só conta as estrelas; nada do caixa, empréstimo, ranking nem save roda
    const d = this.day, m = Math.round(this.lucro), fat = Math.round(this.money), sv = this.save;
    const passed = m >= d.meta;
    this.aberto = false;
    const stars = this.estrelasDe(m);
    // v8.2.2: só o dia completo rende. O faturamento vai para o dinheiro acumulado, menos ingredientes, contas, folha e
    // divulgação, que só são pagas agora (o conserto na hora já saiu); dia interrompido na pausa não paga nem ganha nada.
    // v8.3: tudo sai mesmo sem dinheiro (o caixa pode ficar negativo), junto com a parcela do empréstimo
    const income = fat - Math.round(this.custo) - this.contas - this.paid - this.paidDiv - this.multaVig;
    sv.bank += income;
    if (this.stats.exigBravo) sv.exigBravo = d.n;   // v12.14.2: só com o dia terminado
    if (this.aprovado) sv.selo = d.n + FISCAL.selo - 1;   // v9.4: o selo vale por FISCAL.selo dias, contando hoje
    sv.daniTar += this.dani.feitas;   // v8.9: o trabalho da Dani vira experiência (só o dia completo)
    sv.jocaTar += this.joca.feitas;   // v9.2: e o do Joca
    const atr0 = !!sv.emp.atr, devido = this.devido, par = this.pagaParcela(), atrasou = !atr0 && !!sv.emp.atr, tomaria = atr0 && !!sv.emp.atr;
    // v9.6.13: a 2ª chance do banco (só na História, uma vez): a dívida continua, só o atraso some
    const socorro = tomaria && HIST.on && sv.histV === 1 && BANCO.socorro > 0 && !sv.socorro;
    if (socorro){ sv.socorro = 1; sv.convSocorro = 'pend'; sv.emp = normEmprestimo(Object.assign({}, sv.emp, { atr:false })); }
    const tomou = tomaria && !socorro;
    // v8.3.1: atrasou de novo (não deu para a atrasada e a do dia): o banco toma a lanchonete e a carreira acaba
    if (tomou) sv.fechou = d.n;
    this.desgastar(); delete sv.manut.sorteio;
    // campanha (v8.3): o dia seguinte vem de qualquer jeito; a meta não batida só fica sem estrelas
    sv.dia = d.n + 1; sv.estrelas += stars; sv.lucroTot += m; sv.pontosTot += Math.round(this.pontos);
    // Gúgou (v8.4): as avaliações do dia entram no save; o fim do dia mostra a nota do dia, a geral e 2 ou 3 comentários
    const avDia = avalMedias(this.avalsPeso());
    sv.aval = normAval(sv.aval.concat(this.avalsPeso()));
    sv.avalCom = normAvalCom(sv.avalCom.concat(this.avals.map(a => ({ d:d.n, n:Math.round(avalNota(a.r) * 10), t:a.txt, k:a.k, v:a.v }))));
    const ord = this.avals.slice().sort((a, b) => avalNota(b.r) - avalNota(a.r)), coment = [], comentK = [];   // v9.6.11: comentK = o tipo de cliente de cada comentário (o rostinho do balão)
    if (ord.length) [ord[0], ord[ord.length - 1], pick(ord)].forEach(a => { if (!coment.includes(a.txt)){ coment.push(a.txt); comentK.push(a.k); } });
    if (ord.length) this.manualVer('b-gurugol');   // v9.6.7
    if (this.ficha) this.manualVer('i-critico'); if (this.visita && this.visita.boato) this.manualVer('i-boato');   // v10.9
    const avsDia = this.avals;   // v9.0.4: o gatilho dos cartões da lojinha lê as notas cruas do dia
    this.avals = [];   // já estão no save (a nota do HUD não conta duas vezes)
    // v10.10, a noite da estrela: o guia pesa as visitas do crítico, o Gúgou, o luxo, a noite, o salão e o Bráulio; a melhor marca fica (nunca cai), o último boletim é guardado e o veredito sai depois dos resultados
    let noiteRes = null;
    if (this.noite){
      const gs = this.guiaSave(), vs = gs.v.map(f => f.it.reduce((a, x) => a + x, 0)).sort((a, b) => b - a), fn = this.ficha ? this.ficha.it.reduce((a, x) => a + x, 0) : 0;
      const pg = guiaPontos({ fichas:[vs[0] || 0, vs[1] || 0, fn], nota:this.notaGurugol, luxo:luxoNivel(this), dia:stars, salao:this.stats.lost === 0, braulio:this.brauFeliz === true });
      const fg = DEV.on && DEV.forca.guia, est = fg ? (fg === 'rec' ? 0 : +fg) : guiaEstrelas(pg.tot), antes = gs.est;   // o modo dev troca as estrelas dadas, sem mexer nas barras
      gs.est = Math.max(antes, est); gs.ult = d.n; gs.noite = 0; gs.bol = pg.linhas.map((p, i) => Math.round(p / pg.max[i] * 1000) / 1000); gs.ver = 1;
      if (gs.est === 0) gs.rec = 1;
      noiteRes = { est, melhor:gs.est, nova:gs.est > antes, pts:pg.tot };
      this.manualVer('c-braulio'); this.manualVer('b-michelzao');
      if (DEV.on) delete DEV.forca.noite;   // o "Marcar hoje" vale para uma noite só
    }
    if (this.ficha && this.visita && this.visita.extra && sv.guia){   // v10.10: a visita surpresa de depois da 1ª noite: a ficha entra e o guia fica com as duas melhores (pela soma)
      const som = f => f.it.reduce((a, x) => a + x, 0);
      sv.guia.v = sv.guia.v.concat([this.ficha]).sort((a, b) => som(b) - som(a)).slice(0, 2);
    }
    // caixa no negativo: BANCO.neg dias seguidos podem; no seguinte, o banco cobre o que falta, à força
    let forcado = 0;
    if (sv.bank >= 0 || tomou) sv.neg = 0;
    else if (++sv.neg > BANCO.neg){ forcado = Math.ceil(-sv.bank / 10) * 10; this.emprestar(forcado, true); }
    // Modo História (v8.7): o dia no azul conta no cap. 1; cumpriu o objetivo do capítulo, a conversa de depois fica pendente
    let cap = null;
    sv.capMarm = this.stats.marmitas; sv.capComp = this.stats.completas;
    sv.docesTot = (sv.docesTot || 0) + this.stats.doces;   // v9.6.6: o selo NOVO! da geladeirinha some depois de 5 doces entregues
    if (!tomou && sv.cap <= HISTORIA.length && this.capObj(sv)){
      const co = HISTORIA[sv.cap - 1];
      if (co.obj.azul && m > 0) sv.capAzul++;
      if (co.obj.marmitas && !sv.capFeito){   // v9, cap. 5: as marmitas e a nota no mesmo dia
        const ge = avalGeral(sv.aval);
        if (this.stats.marmitas >= co.obj.marmitas && ge && Math.round(ge.nota * 10) / 10 >= co.obj.nota) sv.capFeito = 1;
      }
      if (co.obj.completas && !sv.capFeito){   // v10, cap. 9: as refeições completas e a nota no mesmo dia
        const ge = avalGeral(sv.aval);
        if (this.stats.completas >= co.obj.completas && ge && Math.round(ge.nota * 10) / 10 >= co.obj.nota) sv.capFeito = 1;
      }
      if (co.obj.vip && this.stats.vip >= co.obj.vip) sv.capVezes++;   // v10.5.2, cap. 7: o dia com VIPs que pagaram a conta (não precisam ser seguidos)
      if (co.obj.drinks && this.stats.drinks >= co.obj.drinks) sv.capVezes++;   // v10.5.2, cap. 10: o dia com coquetéis servidos
      if (co.obj.rosa && this.stats.rosa >= co.obj.rosa) sv.capVezes++;   // v10.8, cap. 12: o dia com Pratos da Rosa servidos
      const vis = this.visita;
      if (co.obj.critico && vis && vis.real && this.ficha && sv.guia){   // v10.9, cap. 13: a visita do dia: a ficha entra no save e a próxima sai sorteada (a conversa da 1ª fica pendente)
        sv.guia.v.push(this.ficha); sv.guia.n++;
        sv.guia.prox = sv.guia.n >= 2 ? 0 : d.n + randi(CRITICO.segunda[0], CRITICO.segunda[1]);
        if (sv.guia.n === 1 && !sv.convCrit) sv.convCrit = 'pend';
      }
      const ob = this.capObj(sv, true);
      cap = { n:sv.cap, titulo:co.titulo, itens:ob.itens, ok:ob.ok };
      if (ob.ok) sv.conversa = 'depois';
    }
    if (!tomou && histLiga() && sv.histV === 1 && sv.cap === 3){   // v10.5.2: as conversas do meio do cap. 3 (Garagem)
      if (sv.conversa === 'depois'){ sv.convQuit = 1; sv.convTeto = 1; }   // o capítulo se cumpre hoje: a conversa de depois já diz o mesmo
      else {
        const ge3 = avalGeral(sv.aval), nota3 = ge3 ? Math.round(ge3.nota * 10) / 10 : null;
        if (!sv.convQuit && !sv.emp.resto) sv.convQuit = 'pend';
        if (!sv.convTeto && nota3 != null && nota3 >= avalMinimo(this.ponto)) sv.convTeto = 'pend';
      }
    }
    if (!tomou && histLiga() && sv.histV === 1 && HIST_NOTA.on && !sv.convNota && sv.conversa !== 'depois' && (stars <= HIST_NOTA.estrelas || (avDia && avDia.n >= HIST_NOTA.n && Math.round(avDia.nota * 10) / 10 <= HIST_NOTA.ate))) sv.convNota = 'pend';   // v11.11.1: a 1ª nota baixa do dia: as estrelas do fim da fase (0 a 3) ou a nota do dia no Gúgou
    if (!tomou && histLiga() && sv.histV === 1 && d.n >= HIST_CARDAPIO.dia && !sv.convCard) sv.convCard = 'pend';   // v9.0.1: saves antigos que já passaram do dia 2 veem a conversa no próximo fim de dia
    if (!tomou && histLiga() && sv.histV === 1 && d.n >= HIST_ENTREGA.dia - 1 && !sv.convEnt) sv.convEnt = 'pend';   // v9.6.2: a conversa dos entregadores; v9.6.4: no fim do dia anterior ao 1º com motoboy (o >= cuida dos saves antigos)
    if (!tomou && histLiga() && sv.histV === 1 && this.stats.exigentes > 0 && !sv.convExig) sv.convExig = 'pend';   // v10.1: o 1º dia em que um exigente veio
    if (!tomou && histLiga() && sv.histV === 1) [['doce', 'vontDoce'], ['cafe', 'vontCafe']].forEach(([q, k]) => {   // v10.5.3: a vontade da freguesia: a conversa no 3º dia de vontade e, enquanto o curso não sai, a curta a cada 3 dias
      if (sv[k] === 'pend' || vontadeDia(sv, this.ponto, q, d.n) < VONTADE.conversa) return;
      if (sv[k] === 0 || d.n - sv[k] >= VONTADE.repete) sv[k] = 'pend';
    });
    if (!tomou && histLiga() && sv.histV === 1 && d.n >= HIST_PLANTA.dia && !sv.convPlanta) sv.convPlanta = 'pend';   // v9.6.10: o presente da vizinha, no fim do dia 1
    if (!tomou && histLiga() && sv.histV === 1 && d.n === DIVULGA_DIA - 1 && !sv.convDiv) sv.convDiv = 'pend';   // v9.0.2: a conversa da divulgação
    if (!tomou && histLiga() && sv.histV === 1){   // v9.0.4: a lojinha abre aos poucos: pelo gatilho do dia ou pela garantia (v9.1.1: com `nivel`, pelo dia no ponto, em qualquer capítulo; sem, só com cap < 4)
      const novas = [];
      LIBERA.forEach(L => {
        if (sv.libera[L.id] !== 0) return;
        if (L.nivel ? this.ponto.nivel < L.nivel : sv.cap >= 4) return;
        const dn = L.nivel ? diaNoPonto(sv, d.n) : d.n;
        if (dn < L.dia) return;
        const g = this.liberaGatilho(L.id, avsDia);
        if (!g && dn < L.ate) return;
        sv.libera[L.id] = 'pend';
        if (g) novas.push(L.id === 'melhorias' && this.stats.lixoCheio ? L.lixo : pick(L.reclama));
      });
      if (novas.length){
        novas.forEach(t => { coment.unshift(t); comentK.unshift('estudante'); sv.avalCom.push({ d:d.n, n:20, t, k:'estudante' }); });
        coment.length = comentK.length = Math.min(coment.length, 3);
        sv.avalCom = normAvalCom(sv.avalCom);
      }
    }
    this.fimDia = { stars, lucro:m };   // v11.3: as estrelas e o lucro do dia que terminou, para o `quando` do ARCO
    if (!tomou && histLiga() && sv.histV === 1 && !ARCO.some(A => sv.arco[A.id] === 'pend')){   // v11.3: as conversas do arco: uma por fim de dia, a 1ª da lista do ponto de agora
      const A = ARCO.find(A => A.nivel === this.ponto.nivel && sv.arco[A.id] === 0 && A.quando(sv, this));
      if (A) sv.arco[A.id] = 'pend';
    }
    const row = { d:d.n, fat, ingr:Math.round(this.custo), contas:this.contas + this.multaVig, folha:this.paid, div:this.paidDiv, lucro:m, meta:d.meta, ok:passed, st:stars, perd:this.stats.lost, saldo:sv.bank };
    if (this.multaVig) row.vig = this.multaVig;
    if (avDia) row.av = Math.round(avDia.nota * 10);
    if (forcado) row.forc = 1;
    if (atrasou) row.atr = 1;
    if (tomou) row.tom = 1;
    const v1 = this.criticoDia(d.n + 1), amanha = MANUT.on && !(v1 && v1.boato) ? eventoSemana(sv, d.n + 1) : '';   // v10.6: o evento de amanhã (sorteado agora, para avisar na véspera)
    caixaAdd(sv, row);
    writeSave(sv);
    this.result = { daniFeitas:this.dani.feitas, jocaFeitas:this.joca.feitas, camiFeitas:this.cami.feitas, cafesEsp:this.stats.cafesEsp, drinks:this.stats.drinks, doces:this.stats.doces, docesMarm:this.stats.docesMarm, day:d.n, money:m, fat, pontos:Math.round(this.pontos), custo:Math.round(this.custo), contas:this.contas, aluguel:this.ponto.aluguel, div:this.paidDiv, divName:this.div ? this.div.name : '', meta:d.meta, bom:bomGoal(d), expert:d.expert, passed, stars, served:this.stats.served, lost:this.stats.lost, lostBy:this.stats.lostBy, lotadoT:Math.round(this.stats.lotadoT), atraso:Math.round(this.atraso), full:this.stats.full, chain:this.stats.chain, vip:this.stats.vip, vipLost:this.stats.vipLost, marmitas:this.stats.marmitas, completas:this.stats.completas, efood:this.efood, esfriou:this.stats.esfriou, jogadas:this.stats.jogadas, sobra:this.marmitas().filter(o => o.onde !== 'fogao').length, juice:this.stats.juice, juiceMiss:this.stats.juiceMiss, sucoEsp:this.stats.sucoEsp, bebida:this.bebida.id, trash:this.stats.trash, washed:this.stats.washed, income, paid:this.paid, reason:this.reason, conserto:this.conserto, consertos:this.stats.consertos, quebras:this.quebras.filter(q => q.on).map(q => ({ id:q.id, fixed:q.fixed })), clima:this.clima, manut:Object.assign({}, this.manut), par, forcado, neg:sv.neg, emp:Object.assign({}, sv.emp), atrasou, tomou, socorro, devido, cap, aval:{ dia:avDia, geral:avalGeral(sv.aval), n:sv.aval.length, coment, comentK, teto:avalTeto(this.ponto) } };
    this.result.evento = this.evento; this.result.amanha = amanha;   // v10.6
    this.result.noite = noiteRes;   // v10.10: a noite da estrela (est: as desta noite, melhor, nova); o boletim e a conversa vêm depois dos resultados
    this.result.critico = this.ficha ? { it:this.ficha.it.slice(), real:!!(this.visita && this.visita.real) } : null; this.result.boato = !!(this.visita && this.visita.boato);   // v10.9: o cartão da ficha no fim do dia
    this.result.multaVig = this.multaVig; this.result.vig = this.fiscal && this.fiscal.res ? { res:this.fiscal.res, falhas:Object.assign({}, this.fiscal.falhas) } : null;   // v9.4
    if (tomou){ this.setState('falencia'); Sfx.lose(); return; }
    this.setState('dayend');
    if (passed) Sfx.win(); else Sfx.lose();
  }
  finishEndless(){
    const pts = Math.round(this.pontos);   // v8.3.8: os pontos de atendimento (antes, o faturamento)
    const income = Math.round(this.money) - Math.round(this.custo) - this.contas - this.paid - this.paidDiv;
    this.save.bank = Math.max(Math.min(0, this.save.bank), this.save.bank + income); writeSave(this.save);   // não deixa o caixa abaixo de zero (nem de onde estava, se já estava no negativo)
    this.endless = { income, paid:this.paid, custo:Math.round(this.custo), contas:this.contas, pontos:pts, fat:Math.round(this.money), tempo:Math.floor(this.elapsed), served:this.stats.served, lost:this.stats.lost, full:this.stats.full, chain:this.stats.chain, vip:this.stats.vip, juice:this.stats.juice };
    this.setState('endlessend');
    Sfx.lose();
  }
  /* lojinha antes do dia n (a partir do dia 2): melhorias à vontade, se o dinheiro der (v8.6.14: sem o limite de 1 por dia; só o curso do Tonhão segue limitado por lojinha, CURSO_DIA) */
  goShop(n){
    this.shopNext = Math.max(1, n || this.day.n + 1);
    if (devLivre() && this.save.bank < DEV.bank){ this.save.bank = DEV.bank; writeSave(this.save); }   // modo dev: o dinheiro não acaba
    { const e = this.save.equipe; e.jocaFora = e.camiFora = e.anselmoFora = e.liaFora = false; }   // v12.14.2: quem não veio hoje já conta na folha de amanhã
    this.salaoSel = -1; this.estoqueSel = -1; this.salaoUndo = []; this.salaoMsg = ''; this.cursoMsg = '';
    if (this.save.cursoAviso > 0){ this.cursoMsg = 'Os cursos do Tonhão mudaram: agora cada ponto tem os seus. ' + fmt(this.save.cursoAviso) + ' dos cursos de outros pontos voltaram para o caixa.'; this.save.cursoAviso = 0; writeSave(this.save); }   // v12.10: o aviso da conversão, uma vez só
    this.resetDay(this.shopNext);   // o salão ao fundo já mostra o dia que vem
    this.setState('shop');
  }
  /* equipe: mudanças à vontade na lojinha, desde que o dinheiro acumulado pague a folha do próximo dia */
  setStaff(key, val){
    const eq = this.save.equipe, old = eq[key];
    if (key === 'tonhao' && !devLivre() && (val > tonhaoNivelAlc(this.save.cursos, this.ponto) || val < old)) return false;   // v8.8 (v12.10: o nível ao alcance, pelos cursos do ponto): e o nível pago é definitivo
    if (key === 'dani' && !devLivre() && (val > daniNivelXp(this.save) || val < old)) return false;   // v8.9: só com a experiência, e o nível pago é definitivo
    if (key === 'joca' && !devLivre() && (val > jocaNivelXp(this.save) || val < old)) return false;   // v9.2: como a Dani (a experiência manda; o nível pago é definitivo)
    if (key === 'joca' && val && !this.cartaoAberto('joca')) return false;
    if (key === 'cami' && val && !this.cartaoAberto('cami')) return false;
    if (key === 'cami' && !devLivre() && (val > camiNivelCursos(this.save) || val < old)) return false;   // v9.3: ela sobe só por curso, e o nível pago é definitivo
    if (key === 'anselmo' && val && (!(this.ponto.nivel >= 3 || devLivre()) || !this.cartaoAberto('anselmo') || (!devLivre() && (val !== 2 || old > 0)))) return false;   // v9.5: contratar põe no nível 2; o 3 vem dos cursos do Terraço
    if (key === 'lia' && !devLivre() && val < old) return false;   // v10.2: a Lia não sai
    if (key === 'lia' && val && (!(this.ponto.nivel >= 4 || devLivre()) || !this.cartaoAberto('lia') || val !== 1 || (!devLivre() && old > 0))) return false;   // v10.2: contratar é definitivo, só no Terraço
    if (key === 'couvert' && val && !couvertOk(this.ponto)) return false;
    if (key === 'musica' && (!musicaOk(this.ponto) || !(val >= 0 && val < TERRACO.musica.length))) return false;   // v10.4: só no Terraço, 0 (sem), 1 (trio) ou 2 (pianista)
    if (key === 'tvs' && val && (!this.up.tvs || this.ponto.nivel !== 2)) return false;   // v9: só com as TVs instaladas
    eq[key] = val;
    const cp = cursosPay(this.save);
    if (payroll(eq, cp) > this.save.bank && payroll(eq, cp) > payroll(Object.assign({}, eq, { [key]:old }), cp)){ eq[key] = old; return false; }
    writeSave(this.save); this.kitchen.slots = cozinhaSlots(this);
    Sfx.ok(); return true;
  }
  payroll(){ return payroll(this.save.equipe, cursosPay(this.save)); }
  /* v8.1: o que já está comprometido com a abertura do próximo dia (folha e divulgação) e o que sobra livre */
  get compromisso(){ return this.payroll() + (this.div ? this.div.cost : 0); }
  get livre(){ return this.save.bank - this.compromisso; }
  /* o que ficaria de fora ao abrir o próximo dia se gastar v agora (com a chave da folha desligada, nada) */
  cortesSe(v){ return this.save.corta ? folhaCortes(this.save.equipe, this.div, this.save.bank - (v || 0), cursosPay(this.save)) : []; }
  setCorta(on){ this.save.corta = !!on; writeSave(this.save); return true; }
  /* banco (v8.3): o empréstimo entra no dinheiro na hora e soma `juros` ao que se deve, em BANCO.parcelas no fim de cada
     dia. Na lojinha, um por vez e até o crédito do ponto; à força (no fim do dia, depois de BANCO.neg dias no negativo),
     soma ao que já se devia, com juros maiores, e as parcelas recomeçam */
  get parcela(){ return parcelaDe(this.save.emp, this.day.n); }
  get devido(){ return devidoDe(this.save.emp, this.day.n); }   // v8.3.1: com a atrasada, se houver
  get jurosHoje(){ return jurosDe(this.save.emp, this.day.n); }
  /* Modo História (v8.7): o objetivo do capítulo de agora, item a item ({ ok, itens:[{ txt, ok }] }); null depois do último capítulo */
  capObj(sv, fim){
    sv = sv || this.save;
    const c = HISTORIA[sv.cap - 1];
    if (!c || c.ponto !== sv.salao.ponto || !histLiga()) return null;   // v9: o cap. 4 só vale depois da mudança (e sem a História, no modo dev, não há objetivo)
    const o = c.obj, itens = [], ge = avalGeral(sv.aval), nota = ge ? Math.round(ge.nota * 10) / 10 : null;
    if (o.equipe){ const nm = o.equipe === 'cami' ? 'Cami' : 'Lia', fem = sv.equipe[o.equipe] > 0; itens.push({ txt:fem ? nm + ' contratada' : 'Contratar a ' + nm, ok:fem }); }   // v10.5.2: contratar a Cami (cap. 7) ou a Lia (cap. 10)
    if (o.compra === 'rosa') itens.push({ txt:sv.rosa ? 'Molho da Rosa aprendido' : 'Aprender o molho da Rosa', ok:!!sv.rosa });   // v10.8, cap. 12
    if (o.critico) itens.push({ txt:'Receber o crítico do Michelzão ' + o.critico + ' vezes (' + Math.min(sv.guia ? sv.guia.n : 0, o.critico) + ' de ' + o.critico + ')', ok:!!sv.guia && sv.guia.n >= o.critico });   // v10.9, cap. 13
    if (o.estrela) itens.push({ txt:'Ganhar a estrela do Michelzão', ok:!!sv.guia && sv.guia.est >= o.estrela });   // v10.10, cap. 14
    if (o.rosa) itens.push({ txt:o.rosa + ' Pratos da Rosa servidos num dia, ' + o.vezes + ' vezes (' + Math.min(sv.capVezes, o.vezes) + ' de ' + o.vezes + ')', ok:sv.capVezes >= o.vezes });
    if (o.vip) itens.push({ txt:o.vip + ' VIPs bem atendidos num dia, ' + o.vezes + ' vezes (' + Math.min(sv.capVezes, o.vezes) + ' de ' + o.vezes + ')', ok:sv.capVezes >= o.vezes });
    if (o.drinks) itens.push({ txt:o.drinks + ' coquetéis servidos num dia, ' + o.vezes + ' vezes (' + Math.min(sv.capVezes, o.vezes) + ' de ' + o.vezes + ')', ok:sv.capVezes >= o.vezes });
    if (o.azul) itens.push({ txt:'Fechar ' + o.azul + ' dias no azul' + (pontoOf(c.ponto).aluguel ? ' pagando o aluguel' : '') + ' (' + Math.min(sv.capAzul, o.azul) + ' de ' + o.azul + ')', ok:sv.capAzul >= o.azul });
    if (o.marmitas) itens.push({ txt:o.marmitas + ' marmitas e nota ' + fmtNota(o.nota) + ' no mesmo dia (' + (fim ? 'hoje' : 'no último dia') + ': ' + (sv.capMarm || 0) + (sv.capMarm === 1 ? ' marmita' : ' marmitas') + ', nota ' + fmtNota(ge ? ge.nota : null) + ')', ok:!!sv.capFeito });
    if (o.completas) itens.push({ txt:o.completas + ' refeições completas e nota ' + fmtNota(o.nota) + ' no mesmo dia (' + (fim ? 'hoje' : 'no último dia') + ': ' + (sv.capComp || 0) + (sv.capComp === 1 ? ' completa' : ' completas') + ', nota ' + fmtNota(ge ? ge.nota : null) + ')', ok:!!sv.capFeito });
    if (o.quitar) itens.push({ txt:sv.emp.resto ? 'Quitar a reforma (faltam ' + fmt(sv.emp.resto) + ')' : 'Reforma quitada', ok:!sv.emp.resto });
    if (o.nota && !o.marmitas && !o.completas) itens.push({ txt:'Nota do Gúgou ' + fmtNota(o.nota) + ' (agora ' + fmtNota(ge ? ge.nota : null) + ')', ok:nota != null && nota >= o.nota });
    if (o.caixa) itens.push({ txt:fmt(o.caixa) + ' no caixa (agora ' + fmt(sv.bank) + ')', ok:sv.bank >= o.caixa });
    itens.forEach((it, i) => { it.txt = i ? it.txt.replace(/^(?!R\$)./, x => x.toLowerCase()) : it.txt; });
    return { ok:itens.every(it => it.ok), itens };
  }
  /* o objetivo numa linha: itens separados por " · ", os cumpridos com ✓ */
  capLinha(sv){
    const ob = this.capObj(sv), c = HISTORIA[(sv || this.save).cap - 1];
    return ob ? 'Capítulo ' + c.cap + ', ' + c.titulo + ': ' + ob.itens.map(it => (it.ok ? '✓ ' : '') + it.txt).join(' · ') : '';
  }
  /* v10.9: o capítulo 13 começa: sorteia a 1ª visita do crítico (de CRITICO.primeira dias à frente) e planta no Gúgou o comentário do boato */
  comecaCritico(){
    const sv = this.save;
    sv.guia = normGuia({ n:0, prox:sv.dia + randi(CRITICO.primeira[0], CRITICO.primeira[1]), v:[] }); sv.convCrit = 0;
    sv.avalCom = plantaBoato(sv.avalCom, sv.dia);
  }
  /* o capítulo termina (a conversa de depois já tocou): o seguinte começa; ao entrar no 2, a Dani chega como aprendiz.
     Devolve true se não há capítulo para começar agora: acabaram (cap passa de HISTORIA.length) ou o seguinte espera a mudança
     de ponto (v9: o cap. 4 começa em mudarPonto) */
  avancaCap(){
    const sv = this.save;
    if (sv.cap === 14) sv.arco.roda = 1;   // v12.15.5: a roda que não tocou não volta depois do final
    sv.cap++; sv.capDia = sv.dia; sv.capAzul = 0; sv.capFeito = 0; sv.capVezes = 0;
    if (sv.cap === 3 && !sv.emp.resto) sv.convQuit = 1;   // v12.15.5: já quitada, a conversa de antes do cap. 3 diz isso
    const c = HISTORIA[sv.cap - 1], ativo = !!c && c.ponto === sv.salao.ponto && histLiga();
    sv.conversa = ativo ? 'antes' : null;
    if (sv.cap === 2){ sv.equipe.dani = Math.max(sv.equipe.dani, 1); this.dani.reset(); this.joca.reset(); this.cami.reset(); }
    if (sv.cap === CRITICO.cap) this.comecaCritico();
    writeSave(sv);
    return !ativo;
  }
  /* mudança de ponto (v9): o próximo ponto da lista, para sempre. Custa o dinheiro da mudança e pede a nota do Gúgou do ponto de agora
     (avalMinimo); no modo dev, sem custo nem nota. Leva as mesas (arrumação automática), os pratos, os cursos, a equipe, as melhorias
     e o empréstimo; saem a TV, o som e a torneira (sem devolver). O cap. 4 começa na mudança */
  get proximoPonto(){ return PONTOS[PONTOS.indexOf(this.ponto) + 1] || null; }
  get notaGurugol(){ const ge = avalGeral(this.save.aval); return ge ? Math.round(ge.nota * 10) / 10 : null; }
  /* o que falta para mudar: { din, nota } (din: quanto dinheiro; nota: a nota mínima, se a de agora não chega) ou null se pode */
  get mudancaFalta(){
    const p = this.proximoPonto;
    if (!p) return { fim:true };
    if (devLivre()) return null;
    const sv = this.save, nm = avalMinimo(this.ponto), din = Math.max(0, p.mudanca - sv.bank), nota = this.notaGurugol != null && this.notaGurugol >= nm ? 0 : nm;
    return din || nota ? { din, nota } : null;
  }
  /* v9.1: o cartão aparece com o capítulo de agora a partir do 1º capítulo do próximo ponto (4 para a área industrial, 6 para a Avenida, 9 para o Terraço) */
  get mudancaVisivel(){
    const p = this.proximoPonto, c1 = p && HISTORIA.find(c => c.ponto === p.id);
    return !!p && this.save.salao.ponto === this.ponto.id && (devLivre() || this.save.cap >= (c1 ? c1.cap : 4));
  }
  /* v9.2.1: o miolo da mudança (a troca de ponto, sem custo, capítulo nem som), usado pelo mudarPonto e pelo modo dev */
  trocaPonto(para){
    const sv = this.save;
    sv.salao.ponto = para.id; sv.pontoDia = sv.dia;   // v9.1.1: o dia em que chegou ao ponto novo
    ARCO.forEach(A => { if (A.nivel < para.nivel && sv.arco[A.id] === 0) sv.arco[A.id] = 1; });   // v11.3: as conversas do ponto anterior que não vieram não tocam mais
    sv.equipe.tv = false; sv.equipe.som = false; delete this.up.maquina;
    delete this.up.tvs; delete this.up.assento; sv.equipe.tvs = 0;   // v9.1: ao sair da área industrial, as TVs, o assento e a jarra saem sem devolver (o fogão industrial e as mesas vão junto)
    // v10: o ponto novo tem menos lugares (Terraço Suíça, 20): as últimas mesas que passam do teto (primeiro as do estoque) são vendidas, por SALAO.venda do preço (linha do caixa como a venda do editor)
    const sal = sv.salao, est = Array.isArray(sal.estoque) ? sal.estoque : (sal.estoque = []);
    while (salaoLugares(sal.mesas) + salaoLugares(est) > para.lugares && (est.length || sal.mesas.length > 1)){
      const m = est.length ? est.pop() : sal.mesas.pop(), v = Math.round(mesaPreco(m.seats) * SALAO.venda);
      sv.bank += v; caixaGasto(sv, 'sal', -v);
    }
    const r = salaoAuto(sv.salao.mesas, para); if (r) sv.salao.mesas = r;
    sv.salao = normSalao(sv.salao); this.salaoUndo = []; this.salaoSel = -1; this.estoqueSel = -1; this.salaoMsg = '';
    sv.equipe = normEquipe(sv.equipe, para);
  }
  mudarPonto(){
    const sv = this.save, para = this.proximoPonto;
    if (!para || !this.mudancaVisivel || this.mudancaFalta) return false;
    if (!devLivre()){ sv.bank -= para.mudanca; caixaGasto(sv, 'sal', para.mudanca); }
    const venda = para.nivel === 3 ? decorSimplesVenda(sv.decor, histLiga() && sv.histV === 1 && sv.convPlanta === 1) : null;   // v12.9.1: os enfeites simples não combinam com a Avenida: saem pela metade (a espada da dona Cida vai para a casa da mãe da Bia)
    this.trocaPonto(para);
    if (venda && venda.ids.length){
      venda.ids.forEach(id => { delete sv.decor[id]; });
      if (venda.v){ sv.bank += venda.v; caixaGasto(sv, 'sal', -venda.v); }
    }
    const chap = HISTORIA[sv.cap - 1];   // v9.1: o capítulo de agora é do ponto novo? Então começa (o 4 na área industrial, o 6 na Avenida, o 9 no Terraço)
    if (chap && chap.ponto === para.id){ sv.capDia = sv.dia; sv.capAzul = 0; sv.capFeito = 0; sv.capVezes = 0; sv.conversa = histLiga() ? 'antes' : null; }
    this.tablesKey = ''; this.buildTables();
    writeSave(sv);
    this.resetDay(this.shopNext);
    Sfx.win();
    return true;
  }
  /* itens da área industrial (v9): TVs (instalar), fogão industrial e o assento da espera ('cadeira' ou 'banco'; v12.8.4: uma escada, das cadeirinhas aos banquinhos pela `troca`, sem voltar, a não ser com a lojinha de graça do modo dev);
     v9.1: o fogão vale de 2 em diante; as TVs e a cadeirinha/banquinho só no nível 2; o sofá só na Avenida; v10: as poltronas só no Terraço */
  comprarInd(id, tipo){
    const nv = this.ponto.nivel;
    if (nv < 2) return false;
    const I = INDUSTRIAL;
    let cost;
    if (id === 'tvs' && nv === 2 && !this.up.tvs) cost = I.tvs.instalar;
    else if (id === 'fogaoInd' && !this.up.fogaoInd) cost = I.fogao.cost;
    else if (id === 'assento' && nv === 2 && (tipo === 'cadeira' || tipo === 'banco') && this.up.assento !== tipo && (tipo === 'banco' || !this.up.assento || devLivre())) cost = assentoPreco(this.up.assento, tipo);
    else if (id === 'assento' && nv === 3 && tipo === 'sofa' && this.up.assento !== 'sofa') cost = AVENIDA.sofa.cost;
    else if (id === 'assento' && nv === 4 && tipo === 'poltrona' && this.up.assento !== 'poltrona') cost = TERRACO.poltrona.cost;   // v10: as poltronas do foyer, só no Terraço
    else return false;
    if (!devLivre() && this.save.bank < cost) return false;
    if (!devLivre()){ this.save.bank -= cost; caixaGasto(this.save, 'mel', cost); }
    if (id === 'assento') this.up.assento = tipo; else this.up[id] = true;
    this.kitchen.slots = cozinhaSlots(this);
    writeSave(this.save); Sfx.coin();
    return true;
  }
  podeEmprestar(v){ return !this.save.emp.resto && v > 0 && v <= this.ponto.credito; }
  emprestar(v, forcado){
    const sv = this.save;
    if (!forcado && !this.podeEmprestar(v)) return false;
    sv.bank += v; caixaGasto(sv, 'emp', v);
    // v8.3.2: o saldo cresce de v e a amortização volta a ser o saldo ÷ BANCO.parcelas; à força, os juros do saldo todo sobem
    const resto = sv.emp.resto + v;
    sv.emp = normEmprestimo({ resto, amort:Math.ceil(resto / BANCO.parcelas), j:forcado ? BANCO.forcado : BANCO.juros, atr:sv.emp.atr });   // a parcela atrasada continua atrasada
    if (forcado) sv.neg = 0;
    writeSave(sv);
    if (!forcado) Sfx.coin();
    return true;
  }
  /* parcela do fim do dia (v8.3.1): sai só se couber no dinheiro, com a atrasada, se houver; senão, fica atrasada
     (emp.atr) e nada sai, e os juros do dia vão para o saldo (v8.3.2). Devolve o que foi pago */
  pagaParcela(){
    const sv = this.save, e = sv.emp, v = this.devido, jur = jurosDe(e, this.day.n);
    if (!v) return 0;
    if (sv.bank < v){ sv.emp = normEmprestimo(Object.assign({}, e, { resto:e.resto + jur, atr:true })); return 0; }
    sv.bank -= v; caixaGasto(sv, 'par', v); caixaGasto(sv, 'jur', jur);
    sv.emp = normEmprestimo(Object.assign({}, e, { resto:e.resto - (v - jur), atr:false }));
    return v;
  }
  /* amortizar na lojinha (v8.3.2): paga x do saldo, sem juros; o prazo encurta e os juros dos próximos dias caem.
     Quitar é amortizar o saldo todo (tira também o atraso) */
  amortizar(x){
    const sv = this.save, e = sv.emp; x = Math.min(Math.round(x) || 0, e.resto);
    if (!(x > 0) || sv.bank < x) return false;
    sv.bank -= x; caixaGasto(sv, 'par', x);
    sv.emp = normEmprestimo(Object.assign({}, e, { resto:e.resto - x, atr:x >= e.resto ? false : e.atr }));
    writeSave(sv); Sfx.coin(); return true;
  }
  quitar(){ return this.amortizar(this.save.emp.resto); }
  /* divulgação (v7): escolhida na lojinha, paga junto com a folha ao abrir o dia */
  setDivulga(id){
    const d = DIVULGA.find(x => x.id === id);
    if (!d || !divulgaAberta(this.shopNext, this.save) || (d.cost && this.payroll() + d.cost > this.save.bank)) return false;
    this.save.divulga = id; writeSave(this.save);
    if (this.state === 'shop') this.resetDay(this.shopNext);
    Sfx.ok(); return true;
  }
  toggleDaniTask(id){
    const eq = this.save.equipe, i = eq.daniTasks.indexOf(id);
    const max = eq.dani ? STAFF.dani.levels[eq.dani].tasks : STAFF.dani.levels[1].tasks;
    if (i >= 0){ if (this.dani.active && this.dani.tasks.indexOf(id) < 0 && daniTaskOk(id, this.up, this.ponto) && (BASICAS.indexOf(id) < 0 || donoBasico(this) === 'dani')) return false; eq.daniTasks.splice(i, 1); }   // v9.6.3: a guardada além das vagas só vale quando uma vaga abre
    else if (!daniTaskOk(id, this.up, this.ponto) || (BASICAS.indexOf(id) >= 0 && donoBasico(this) !== 'dani')) return false;   // v9.2: com o Joca, as básicas são dele
    else if (this.dani.tasks.length < max) eq.daniTasks.push(id);   // v9.6.3: conta as tarefas que ela de fato faz (a lista guardada pode ter mais que as vagas)
    else return false;
    writeSave(this.save); return true;
  }
  toggleJocaTask(id){
    const eq = this.save.equipe, i = eq.jocaTasks.indexOf(id);
    const max = eq.joca ? STAFF.joca.levels[eq.joca].tasks : STAFF.joca.levels[2].tasks;
    if (i >= 0){ if (this.joca.active && donoBasico(this) === 'joca' && this.joca.tasks.indexOf(id) < 0 && daniTaskOk(id, this.up, this.ponto)) return false; eq.jocaTasks.splice(i, 1); }   // v12.14.3: como a Dani na v9.6.3
    else if (BASICAS.indexOf(id) < 0 || !daniTaskOk(id, this.up, this.ponto)) return false;
    else if (eq.jocaTasks.filter(t => daniTaskOk(t, this.up, this.ponto)).length < max - (this.up.espresso ? 1 : 0)) eq.jocaTasks.push(id);
    else return false;
    writeSave(this.save); return true;
  }
  /* v10.8: "Organiza a fila" no cartão da Cami gerente (nível 5): liga ou desliga */
  setCamiFila(v){
    const eq = this.save.equipe;
    if (!(eq.cami > 0 && STAFF.cami.levels[eq.cami].gerente)) return false;
    eq.camiFila = !!v; writeSave(this.save); return true;
  }
  get camiMesasOn(){ return camiComMesas(this.save); }
  /* v12.15: sem nenhuma mesa marcada, as duas primeiras do salão ficam com a Cami (ao comprar o curso de mesa ou o de salão e, no modo dev, ao subir o nível dela) */
  camiMarca(){
    const sal = this.save.salao, eq = this.save.equipe;
    if (!(eq.cami > 0 && STAFF.cami.levels[eq.cami].mesas) || camiMesasN(this.save)) return false;
    sal.mesas = sal.mesas.map((m, i) => i < CAMI_MESAS_MAX ? Object.assign({}, m, { cami:1 }) : m);
    this.buildTables(); return true;
  }
  /* v9.6, editor do salão: marca (ou desmarca) a mesa i como da Cami (até CAMI_MESAS_MAX; precisa do curso de mesa dela) */
  camiMesa(i){
    const mesas = this.save.salao.mesas, m = mesas[i], sv = this.save;
    if (!m) return false;
    if (!m.cami){
      if (!devLivre() && !(sv.equipe.cami > 0 && STAFF.cami.levels[sv.equipe.cami].mesas)) return this.salaoNao('A Cami precisa do curso de Atendimento de mesa.');
      if (camiMesasN(sv) >= CAMI_MESAS_MAX) return this.salaoNao('A Cami fica com até ' + CAMI_MESAS_MAX + ' mesas.');
    }
    const l = mesas.slice(); l[i] = Object.assign({}, m, { sel:1 });
    if (m.cami) delete l[i].cami; else l[i].cami = 1;
    return this.salaoSet(l, true);
  }
  toggleCamiTask(id){   // v9.3
    const eq = this.save.equipe, i = eq.camiTasks.indexOf(id);
    const max = eq.cami ? STAFF.cami.levels[eq.cami].tasks : STAFF.cami.levels[1].tasks;
    if (i >= 0) eq.camiTasks.splice(i, 1);
    else if (BASICAS.indexOf(id) < 0 || !daniTaskOk(id, this.up, this.ponto)) return false;
    else if (eq.camiTasks.filter(t => daniTaskOk(t, this.up, this.ponto)).length < max) eq.camiTasks.push(id);
    else return false;
    writeSave(this.save); return true;
  }
  /* v9.0.4: a lojinha abre aos poucos no Modo História (LIBERA); fora dele, no modo dev e do cap. 4 em diante, tudo aberto */
  cartaoAberto(id){
    const L = liberaOf(id);
    if (!L || devLivre()) return true;
    if (id === 'joca' && !this.save.daniCursos.confCaseira && !(this.save.equipe.joca > 0)) return false;   // v9.2: o Joca vem com o curso de confeitaria da Dani
    if (id === 'cami' && !this.save.jocaCursos.espresso && !(this.save.equipe.cami > 0)) return false;   // v9.3: a Cami vem com o curso de espresso do Joca
    if (L.nivel){   // v9.1.1: o cartão de um ponto: fora da História, abre com o nível; nela, pela conversa
      if (!HIST.on || this.save.histV !== 1) return this.ponto.nivel >= L.nivel;
      return this.save.libera[id] >= 1;
    }
    if (!HIST.on || this.save.histV !== 1 || this.save.cap >= 4) return true;
    return this.save.libera[id] >= 1;
  }
  /* v9.6.7: o Manual. Só a carreira revela fichas (a Missão zero, o Turno sem fim e o modo dev livre não); a nova leva a bolinha até ser vista */
  get manualReal(){ return this.salvo || this.save; }   // na Missão zero, o save de verdade fica guardado em `salvo`
  manualAberta(id){ const sv = this.manualReal; return devLivre() || (sv.manual || []).indexOf(id) >= 0; }
  manualVer(id){
    const sv = this.save;
    if (this.mode !== 'carreira' || sv._treino || sv._desafio || devLivre() || sv.manual.indexOf(id) >= 0 || !manualFicha(id)) return 0;
    sv.manual.push(id); if (!manualFicha(id).item) sv.manualNovo.push(id); writeSave(sv);   // v12.14: as fichas de item abrem sem "novo"
    if (this.state === 'playing') this.manualDia.push(id);
    return 1;
  }
  /* abrir uma aba do Manual (ou rolar até a ficha nova) tira a ficha de manualNovo */
  manualVista(ids){
    const sv = this.manualReal, n = (sv.manualNovo || []).length;
    sv.manualNovo = (sv.manualNovo || []).filter(x => ids.indexOf(x) < 0);
    if (sv.manualNovo.length !== n) writeSave(sv);
  }
  /* o que o começo do dia revela: louça e suco (dia 3), marmitas, o clima, o Tonhão gripado, o fiscal e o risco de quebra (os avisos da introdução) */
  manualInicio(){
    if (this.mode !== 'carreira') return;
    const n = this.day.n;
    if (n >= 3){ this.manualVer('b-louca'); this.manualVer('b-suco'); }
    if (n >= HIST_ENTREGA.dia && efoodAberto(this.save)) this.manualVer('b-marmita');
    if (this.clima === 'chuva') this.manualVer('i-chuva'); else if (this.clima === 'feriado') this.manualVer('i-feriado');
    if (this.evento === 'junina') this.manualVer('i-junina'); else if (this.evento === 'jogo') this.manualVer('i-jogo');   // v10.6
    if (this.day.gripe) this.manualVer('i-gripe');
    if (this.fiscal) this.manualVer('i-fiscal');
    if (MANUT.on && n >= MANUT.dia && MANUT.equip.some(q => manutChance(this.manut[q.id]) > 0)) this.manualVer('i-quebra');
    if (pratosDoPonto(this.ponto).some(k => pratoEstranho(k, this.cursos, this.ponto))) this.manualVer('e-estranho');   // v12.10.1: o 1º dia com um prato estranho no cardápio
    if (this.save.equipe.tonhao >= EMPRATA.nivel) this.manualVer('e-emprata');
    if (this.ponto.tempos) this.manualVer('b-tempos');   // v10: a refeição completa, no 1º dia no Terraço
    this.manualPontos(); this.cadernoSync();
  }
  /* v12.10.2: as páginas do Caderno da Rosa (aba do Manual) que os cursos abriram e ainda não foram avisadas ('cad:' + chave em manual e manualNovo); só da área industrial em diante */
  cadernoSync(){
    const sv = this.save;
    if (this.mode !== 'carreira' || sv._treino || sv._desafio || devLivre() || this.ponto.nivel < 2) return 0;
    let n = 0; cadernoPaginas(sv.cursos).forEach(k => { const id = 'cad:' + k; if (sv.manual.indexOf(id) < 0){ sv.manual.push(id); sv.manualNovo.push(id); n++; } });
    if (n) writeSave(sv);
    return n;
  }
  /* os lugares: o ponto de agora e o de destino da Mudança (quando o cartão já aparece) */
  manualPontos(){
    this.manualVer('p-' + this.ponto.id);
    if (this.state === 'shop' && this.mudancaVisivel && this.proximoPonto) this.manualVer('p-' + this.proximoPonto.id);
  }
  get liberaNovo(){ return LIBERA.filter(L => this.save.libera[L.id] === 1).map(L => L.id); }
  liberaVer(id){ if (this.save.libera[id] === 1){ this.save.libera[id] = 2; writeSave(this.save); } }
  /* gatilho do dia para cada cartão (v9.0.4): a reclamação que faz a Bia ter a ideia */
  liberaGatilho(id, av){
    const L = liberaOf(id);
    return !!(L && L.gatilho && L.gatilho(this.stats, av, this));
  }
  buy(id){
    const u = UPGRADES.find(x => x.id === id);
    if (!u || !this.cartaoAberto(upgradeCartao(id))) return false;
    if (id === 'maquina' && (!this.ponto.bebida || this.ponto.bebida === 'coquetel')) return false;   // v10.3: no Terraço o carrinho vem do curso do Anselmo
    if (u.nivel && this.ponto.nivel < u.nivel) return false;   // v10.1: a Louça fina é do Terraço   // v10: o Terraço Suíça não serve bebida na espera (até a 4a-4)
    if (upSai(u, this.ponto.nivel)) return false;   // v12.13: o degrau acima dele já é vendido neste ponto
    const cost = u.de ? upPreco(u, this.up) : upgradeDe(u, this.ponto).cost;   // v12.13: a escada cobra só a troca
    if ((!u.multi && this.up[id]) || (u.req && !this.up[u.req]) || this.save.bank < cost) return false;
    this.save.bank -= cost;
    if (u.multi) this.up[id] = pratosDe(this.up) + 1;   // Jogo de pratos (v8.3.6): acumula
    else this.up[id] = true;
    (u.de || []).forEach(d => { this.up[d] = true; });   // v12.13: o degrau novo traz os de baixo ligados
    caixaGasto(this.save, 'mel', cost);
    writeSave(this.save);
    Sfx.coin();
    return true;
  }
  /* cursos do Tonhão (v8.6.9; v12.10: por degrau, o do ponto atual): o próximo cartão da técnica (o básico, ou o avançado se o básico já foi feito), ou null se está completo ou se o ponto não tem degrau dela. O básico cobra só a
     troca de quem já tem o de um degrau anterior: o preço dele menos o do mais alto que já tem (preco; cheio fica em cheio); o avançado, sempre cheio */
  cursoProx(id){
    const c = cursoOf(id), d = this.ponto.id, g = c && c.degraus[d];
    if (!g) return null;
    const n = cursoNivel(this.save.cursos, id, d);
    if (n < 1) return { nivel:1, nome:g.nome, preco:Math.max(0, g.preco - this.cursoDesconto(id)), cheio:g.preco };
    if (g.av && n < 2) return { nivel:2, nome:g.av.nome, preco:g.av.preco, cheio:g.av.preco };
    return null;
  }
  /* o preço do básico do degrau mais alto, antes do ponto atual, que o Tonhão já tem na técnica */
  cursoDesconto(id){
    const c = cursoOf(id), pi = pontoIdx(this.ponto); let v = 0;
    degrausDe(id).forEach(d => { if (pontoIdx(d) < pi && c.degraus[d].preco > 0 && cursoNivel(this.save.cursos, id, d) >= 1) v = c.degraus[d].preco; });
    return v;
  }
  /* v9.0.1: as chaves (id + nível) dos cursos ao alcance do caixa que o cartão Cardápio ainda não mostrou; o selo "novo" acende se houver */
  get cardapioNovo(){
    if (this.cursoTrava) return [];
    const vistos = this.save.cardVisto || [];
    return CURSOS.map(c => ({ c, p:this.cursoProx(c.id) })).filter(x => x.p && this.save.bank >= x.p.preco).map(x => x.c.id + '.' + this.ponto.id + '.' + x.p.nivel).filter(k => vistos.indexOf(k) < 0);   // v12.10: as chaves são id.ponto.nivel
  }
  cardVer(){
    const n = this.cardapioNovo; if (!n.length) return;
    this.save.cardVisto = (this.save.cardVisto || []).concat(n); writeSave(this.save);
  }
  /* um curso por lojinha (v12.10.3: dois na Avenida e no Terraço, CURSO_DIA): depois de comprar o último, os outros esperam o próximo dia */
  get cursoTrava(){ return !devLivre() && this.save.cursoDia === this.shopNext && this.save.cursoQt >= (CURSO_DIA[this.ponto.nivel] || 1); }
  buyCurso(id){
    const p = this.cursoProx(id), sv = this.save;
    if (!p || this.cursoTrava || sv.bank < p.preco) return false;
    sv.bank -= p.preco; caixaGasto(sv, 'mel', p.preco);
    const d = this.ponto.id, r = sv.cursos[id] || (sv.cursos[id] = {});
    r[d] = p.nivel;
    // o degrau novo inclui o antigo: o básico dos degraus anteriores da técnica cujos pratos este ponto ainda vende
    if (p.nivel === 1) degrausDe(id).forEach(x => { if (pontoIdx(x) < pontoIdx(d) && cursoNivel(sv.cursos, id, x) < 1 && CURSOS.find(c => c.id === id).degraus[x].preco > 0 && Object.keys(CARDAPIO).some(k => CARDAPIO[k].curso === id && degrauDe(k) === x && vendeNoPonto(k, this.ponto))) r[x] = 1; });
    sv.cursoQt = sv.cursoDia === this.shopNext ? sv.cursoQt + 1 : 1; sv.cursoDia = this.shopNext;
    this.cursoMsg = 'O Tonhão foi fazer o curso de ' + p.nome + '!';
    const nx = tonhaoNivelAlc(sv.cursos, this.ponto);
    if (nx > this.save.equipe.tonhao) this.cursoMsg += ' Ele já pode subir para o nível ' + (nx + 1) + ': pague o aumento no cartão dele.';
    this.cadernoSync(); writeSave(this.save); Sfx.coin();
    return true;
  }
  /* cursos da Dani (v8.9): +DANI_XP.curso de experiência cada; um por lojinha, à parte do curso do Tonhão; só depois que ela chega */
  get daniCursoTrava(){ return !devLivre() && this.save.daniCursoDia === this.shopNext; }
  get daniChegou(){ return devLivre() || this.save.cap >= 2 || this.save.equipe.dani > 0; }
  buyDaniCurso(id){
    const c = DANI_CURSOS.find(x => x.id === id), sv = this.save;
    if (!c || !cursoDaniVis(c, this.ponto) || (c.id === 'confCaseira' && !this.cartaoAberto('confeitaria')) || (c.dep && !sv.daniCursos[c.dep]) || !this.daniChegou || sv.daniCursos[id] || this.daniCursoTrava || sv.bank < c.preco) return false;
    sv.bank -= c.preco; caixaGasto(sv, 'mel', c.preco);
    sv.daniCursos[id] = 1; sv.daniCursoDia = this.shopNext;
    if (id === 'confCaseira') this.up.confCaseira = true;   // v9.2: a geladeirinha de doces e a tarefa "Servir doces" (daniTaskOk)
    if (id === 'confGourmet') this.up.confGourmet = true;   // v9.3: a vitrine refrigerada e os doces gourmet
    if (id === 'confAlta') this.up.confAlta = true;   // v10.2: a alta confeitaria
    this.cursoMsg = 'A Dani foi fazer o curso de ' + c.nome + '!';
    const nx = daniNivelXp(sv);
    if (nx > sv.equipe.dani && sv.equipe.dani > 0) this.cursoMsg += ' Ela já pode subir para o nível ' + (nx - 1) + ': pague o aumento no cartão dela.';
    writeSave(sv); Sfx.coin();
    return true;
  }
  /* cursos do Joca (v9.2): como os da Dani, à parte (jocaCursoDia) */
  get jocaCursoTrava(){ return !devLivre() && this.save.jocaCursoDia === this.shopNext; }
  buyJocaCurso(id){
    const c = JOCA_CURSOS.find(x => x.id === id), sv = this.save;
    if (!c || !cursoDaniVis(c, this.ponto) || !(sv.equipe.joca > 0 || devLivre()) || sv.jocaCursos[id] || (c.dep && !sv.jocaCursos[c.dep]) || this.jocaCursoTrava || sv.bank < c.preco) return false;
    sv.bank -= c.preco; caixaGasto(sv, 'mel', c.preco);
    sv.jocaCursos[id] = 1; sv.jocaCursoDia = this.shopNext;
    if (id === 'espresso') this.up.espresso = true;   // v9.3: a máquina de espresso; o cafezinho passa da Dani para o Joca
    if (id === 'cafesEsp') this.up.cafesEsp = true;   // v10.3
    this.cursoMsg = 'O Joca foi fazer o curso de ' + c.nome + '!';
    const nx = jocaNivelXp(sv);
    if (nx > sv.equipe.joca && sv.equipe.joca > 0) this.cursoMsg += ' Ele já pode subir para o nível ' + (nx - 1) + ': pague o aumento no cartão dele.';
    writeSave(sv); Sfx.coin();
    return true;
  }
  /* cursos do Anselmo (v10.3): um por lojinha; a clássica abre 4 vagas de copo e preparo mais rápido; a de autor sobe o nível dele (3), troca os drinks e liga o carrinho de boas-vindas */
  get anselmoCursoTrava(){ return !devLivre() && this.save.anselmoCursoDia === this.shopNext; }
  buyAnselmoCurso(id){
    const c = ANSELMO_CURSOS.find(x => x.id === id), sv = this.save;
    const preco = c ? anselmoCursoPreco(c, sv) : 0;   // v12.13.3: com o degrau de baixo feito, a clássica sai mais barata
    if (!c || !anselmoCursoVis(c, this.ponto) || !(sv.equipe.anselmo > 0 || devLivre()) || sv.anselmoCursos[id] || (c.dep && !sv.anselmoCursos[c.dep]) || this.anselmoCursoTrava || sv.bank < preco) return false;
    sv.bank -= preco; caixaGasto(sv, 'mel', preco);
    sv.anselmoCursos[id] = 1; sv.anselmoCursoDia = this.shopNext;
    if (id === 'festa') this.up.coqFesta = true;
    if (id === 'classica') this.up.coqClassica = true;
    if (id === 'autor'){
      this.up.coqAutor = true; if (this.ponto.bebida === 'coquetel') this.up.maquina = true;
      if (sv.equipe.anselmo > 0) sv.equipe.anselmo = Math.max(sv.equipe.anselmo, STAFF.anselmo.levels.length - 1);
    }
    this.cursoMsg = 'O Anselmo foi fazer o curso de ' + c.nome + '!';
    writeSave(sv); Sfx.coin();
    return true;
  }
  /* cursos da Lia (v12.5): um por lojinha; cada um sobe o nível dela (a praça das entradas, depois o Risoto de feijão-manteiguinha). No Modo História o `praca` só aparece depois da conversa liaRosa e o `autor`
     depois da liaPetala; sem ele, o `praca` com a Lia contratada e o `autor` com o `praca` feito */
  get liaCursoTrava(){ return !devLivre() && this.save.liaCursoDia === this.shopNext; }
  liaCursoVis(c){
    const sv = this.save;
    if (!c || !cursoDaniVis(c, this.ponto)) return false;
    if (devLivre()) return true;
    if (histLiga()) return sv.arco[c.id === 'praca' ? 'liaRosa' : 'liaPetala'] === 1;
    return c.dep ? !!sv.liaCursos[c.dep] : sv.equipe.lia > 0;
  }
  buyLiaCurso(id){
    const c = LIA_CURSOS.find(x => x.id === id), sv = this.save;
    if (!c || !this.liaCursoVis(c) || !(sv.equipe.lia > 0 || devLivre()) || sv.liaCursos[id] || (c.dep && !sv.liaCursos[c.dep]) || this.liaCursoTrava || sv.bank < c.preco) return false;
    sv.bank -= c.preco; caixaGasto(sv, 'mel', c.preco);
    sv.liaCursos[id] = 1; sv.liaCursoDia = this.shopNext;
    if (sv.equipe.lia > 0) sv.equipe.lia = Math.min(STAFF.lia.levels.length - 1, sv.equipe.lia + 1);   // cada curso sobe 1 nível, e a diária vai junto
    this.kitchen.slots = cozinhaSlots(this);
    this.cursoMsg = 'A Lia foi fazer o curso de ' + c.nome.charAt(0).toLowerCase() + c.nome.slice(1) + '!';
    writeSave(sv); Sfx.coin();
    return true;
  }
  /* cursos da Cami (v9.3): cada um sobe um nível dela (e o salário); um por lojinha; o de mesa dá os pratos das mesas dela e o de salão, os drinks (v12.15) */
  get camiCursoTrava(){ return !devLivre() && this.save.camiCursoDia === this.shopNext; }
  buyCamiCurso(id){
    const c = CAMI_CURSOS.find(x => x.id === id), sv = this.save;
    if (!c || !cursoDaniVis(c, this.ponto) || (c.cap && !devLivre() && sv.cap < c.cap) || !(sv.equipe.cami > 0 || devLivre()) || sv.camiCursos[id] || (c.dep && !sv.camiCursos[c.dep]) || this.camiCursoTrava || sv.bank < c.preco) return false;
    sv.bank -= c.preco; caixaGasto(sv, 'mel', c.preco);
    sv.camiCursos[id] = 1; sv.camiCursoDia = this.shopNext;
    if (sv.equipe.cami > 0) sv.equipe.cami = Math.min(STAFF.cami.levels.length - 1, Math.max(sv.equipe.cami, camiNivelCursos(sv)));
    if (id === 'mesa' || id === 'salao') this.camiMarca();   // v12.15
    this.cursoMsg = 'A Cami foi fazer o curso de ' + c.nome + '!';
    writeSave(sv); Sfx.coin();
    return true;
  }
  /* salão (v7.4): refaz as mesas e os obstáculos dos caminhos quando o salão muda. Os números seguem a ordem no
     salão (tables[id-1]). No Turno sem fim, o salão é sempre o mesmo (SALAO_SEMFIM) */
  buildTables(){
    const sem = this.mode === 'semfim', sal = this.save.salao, key = sem ? 'semfim' : JSON.stringify(sal);
    if (key === this.tablesKey) return;
    const mesas = sem ? (this.semfimMesas || (this.semfimMesas = salaoAuto(SALAO_SEMFIM.map((seats, i) => ({ seats, c:i % 4 })), PONTOS[0]))) : sal.mesas;
    const defs = mesas.map((m, i) => ({ id:i + 1, cx:m.x, cy:m.y, seats:m.seats, color:m.c, toalha:!!m.t, cami:!!m.cami }));
    this.tables = defs.map(d => new Table(d));
    setObst(defs, fixosDe(this.ponto));   // v10: o piano do Terraço
    this.tablesKey = key;
  }
  /* estoque do salão (v8.3.5): mesas guardadas fora do salão, para rearrumar com folga (não abrem no dia) */
  get estoque(){ const sal = this.save.salao; return sal.estoque || (sal.estoque = []); }
  /* lugares de todas as mesas compradas (salão e estoque): o que conta no teto do ponto */
  get lugaresTot(){ return salaoLugares(this.save.salao.mesas) + salaoLugares(this.estoque); }
  /* troca as mesas do salão (já validadas) e, se vier `est`, as do estoque, e salva. A mesa marcada com `sel` (a nova,
     a que virou de 4) fica escolhida no editor. undo: guarda o arranjo de antes (compra e venda zeram o Desfazer) */
  salaoSet(mesas, undo, est){
    const sal = this.save.salao;
    if (undo){ this.salaoUndo.push({ m:sal.mesas, e:this.estoque }); if (this.salaoUndo.length > 20) this.salaoUndo.shift(); }
    else this.salaoUndo = [];
    sal.mesas = salaoOrdena(mesas);
    if (est) sal.estoque = est;
    this.salaoSel = sal.mesas.findIndex(m => m.sel);
    this.estoqueSel = this.estoque.findIndex(m => m.sel);
    sal.mesas.forEach(m => { delete m.sel; }); this.estoque.forEach(m => { delete m.sel; });
    return this.salaoSaved();
  }
  salaoNao(msg){ this.salaoMsg = msg; return false; }
  /* mesa nova com as cadeiras (2 ou 4 lugares), até o teto do ponto (contando o estoque): entra no primeiro lugar
     livre, ou o salão é rearrumado sozinho se não houver; se nem assim couber, vai para o estoque */
  buyMesa(seats){
    if (!this.cartaoAberto('salao')) return false;
    const p = this.ponto, mesas = this.save.salao.mesas, price = mesaPreco(seats);
    if (this.lugaresTot + seats > p.lugares) return this.salaoNao('O salão tem lugar para ' + p.lugares + ' pessoas, no máximo.');
    if (this.save.bank < price) return this.salaoNao('Falta dinheiro.');
    const m = { x:0, y:0, seats, c:salaoCor(mesas.concat(this.estoque)), sel:1 }, vaga = salaoVaga(mesas, seats, p);
    const l = vaga ? mesas.concat([Object.assign(m, vaga)]) : salaoAuto(mesas.concat([m]), p);
    this.save.bank -= price; caixaGasto(this.save, 'sal', price);
    Sfx.coin();
    if (!l){ this.salaoSet(mesas, false, this.estoque.concat([{ seats, c:m.c, sel:1 }])); this.salaoMsg = 'Não coube no salão: a mesa nova foi para o estoque.'; return true; }
    return this.salaoSet(l);
  }
  /* 2 cadeiras a mais: a mesa de 2 vira mesa de 4 (no mesmo lugar, ou no lugar livre mais perto; no estoque, só vira) */
  virarMesa(i, est){
    const p = this.ponto, mesas = this.save.salao.mesas, m = (est ? this.estoque : mesas)[i];
    if (!m || m.seats !== 2) return false;
    if (this.lugaresTot + 2 > p.lugares) return this.salaoNao('Passa de ' + p.lugares + ' lugares.');
    if (this.save.bank < SALAO.virar) return this.salaoNao('Falta dinheiro.');
    let l = mesas.slice(), e = null;
    if (est){ e = this.estoque.slice(); e[i] = Object.assign({}, m, { seats:4, sel:1 }); }
    else {
      l[i] = Object.assign({}, m, { seats:4, sel:1 });
      if (salaoProblema(l, p)) l = salaoPerto(l, i, p) || salaoAuto(l, p);
      if (!l) return this.salaoNao('Não cabe uma mesa de 4 aqui.');
    }
    this.save.bank -= SALAO.virar; caixaGasto(this.save, 'sal', SALAO.virar);
    Sfx.coin();
    return this.salaoSet(l, false, e);
  }
  /* vende a mesa por metade do preço (o salão fica com pelo menos 1; do estoque, sai qualquer uma) */
  venderMesa(i, est){
    const mesas = this.save.salao.mesas, m = (est ? this.estoque : mesas)[i];
    if (!m) return false;
    if (!est && mesas.length <= 1) return this.salaoNao('O salão precisa de pelo menos 1 mesa.');
    const v = Math.round(mesaPreco(m.seats) * SALAO.venda);
    this.save.bank += v; caixaGasto(this.save, 'sal', -v);
    Sfx.coin();
    return est ? this.salaoSet(mesas, false, this.estoque.filter(x => x !== m)) : this.salaoSet(mesas.filter(x => x !== m));
  }
  /* editor: as cadeiras da mesa i (do salão ou do estoque) ganham a cor c (de graça; a mesa continua escolhida e dá para desfazer) */
  pintarMesa(i, c, est){
    const mesas = this.save.salao.mesas, lista = est ? this.estoque : mesas, m = lista[i];
    if (!m || !(c >= 0 && c < CHAIRS.length)) return false;
    if (m.c === c) return true;
    const l = lista.slice(); l[i] = Object.assign({}, m, { c, sel:1 });
    return est ? this.salaoSet(mesas, true, l) : this.salaoSet(l, true);
  }
  /* editor: a mesa i vai para (x, y), se o lugar vale. v12.11: as mesas no caminho se deslocam (ou vão para o estoque, se não há lugar), ver salaoTroca */
  moverMesa(i, x, y){
    const mesas = this.save.salao.mesas, m = mesas[i];
    if (!m) return false;
    if (x === m.x && y === m.y) return !salaoProblema(mesas, this.ponto) || this.salaoNao(salaoProblema(mesas, this.ponto));
    const r = salaoTroca(mesas, i, m, x, y, this.ponto);
    if (r.why) return this.salaoNao(r.why);
    return this.salaoTrocou(this.salaoSet(r.mesas, true, r.est.length ? this.estoque.concat(r.est) : null), r.est.length);
  }
  /* depois da troca: a mensagem só quando alguma mesa foi para o estoque (o salaoSaved a zera) */
  salaoTrocou(ok, n){
    if (ok && n) this.salaoMsg = 'Sem lugar no salão: ' + (n === 1 ? '1 mesa foi' : n + ' mesas foram') + ' para o estoque.';
    return ok;
  }
  /* editor (v8.3.5): a mesa i do salão vai para o estoque (o salão fica com pelo menos 1) */
  guardarMesa(i){
    const mesas = this.save.salao.mesas, m = mesas[i];
    if (!m) return false;
    if (mesas.length <= 1) return this.salaoNao('O salão precisa de pelo menos 1 mesa.');
    return this.salaoSet(mesas.filter(x => x !== m), true, this.estoque.concat([Object.assign({ seats:m.seats, c:m.c }, m.t ? { t:1 } : {})]));
  }
  /* editor (v8.3.5): a mesa k do estoque volta para o salão em (x, y), ou no primeiro lugar livre se não vier lugar */
  tirarMesa(k, x, y){
    const p = this.ponto, mesas = this.save.salao.mesas, m = this.estoque[k];
    if (!m) return false;
    if (x == null){ const v = salaoVaga(mesas, m.seats, p); if (!v) return this.salaoNao('Não há lugar livre no salão: abra espaço ou guarde outra mesa.'); x = v.x; y = v.y; }
    const r = salaoTroca(mesas, -1, Object.assign({ seats:m.seats, c:m.c, sel:1 }, m.t ? { t:1 } : {}), x, y, p);
    if (r.why) return this.salaoNao(r.why);
    return this.salaoTrocou(this.salaoSet(r.mesas, true, this.estoque.filter(e => e !== m).concat(r.est)), r.est.length);
  }
  /* decoração (v8.6.5): enfeite novo (fica à mostra), à vontade */
  buyDecor(id){
    if (!this.cartaoAberto('luxo')) return false;
    const d = decorOf(id), dec = this.save.decor;
    const cost = d ? decorPreco(d, this.ponto) : 0;   // v12.9.1: o preço do ponto de agora; o que não combina com o ponto não se compra, nem no modo dev
    if (!d || id in dec || !decorCombina(d, this.ponto) || this.save.bank < cost) return false;
    this.save.bank -= cost; caixaGasto(this.save, 'sal', cost);
    dec[id] = 1;
    writeSave(this.save); Sfx.coin();
    return true;
  }
  /* v10.7: o próximo degrau do jogo de mesas (MOVEIS): só depois do anterior e no ponto do `nivel` em diante; vai junto na mudança */
  buyMovel(id){
    if (!this.cartaoAberto('luxo')) return false;
    const i = MOVEIS.findIndex(m => m.id === id), m = MOVEIS[i], mv = this.save.moveis;
    if (!m || mv[id] || (i > 0 && !mv[MOVEIS[i - 1].id]) || this.save.bank < m.cost || (this.ponto.nivel < m.nivel && !devLivre())) return false;
    this.save.bank -= m.cost; caixaGasto(this.save, 'sal', m.cost);
    mv[id] = 1;
    if (id === 'linho'){   // v12.8.4: o linho cobre todas as mesas: o enfeite de cada uma sai e volta pela metade
      const com = this.save.salao.mesas.concat(this.estoque).filter(x => x.t), v = Math.round(com.length * TOALHA.cost * TOALHA.devolve);
      com.forEach(x => { delete x.t; }); this.salaoUndo = [];
      if (v){ this.save.bank += v; caixaGasto(this.save, 'sal', -v); }
      if (com.length){ this.tablesKey = ''; this.buildTables(); }
    }
    writeSave(this.save); Sfx.coin();
    return true;
  }
  /* guardar ou pôr de volta um enfeite já comprado (de graça) */
  mostraDecor(id, on){
    const dec = this.save.decor;
    if (!(id in dec)) return false;
    dec[id] = on ? 1 : 0;
    writeSave(this.save);
    return true;
  }
  /* toalha xadrez na mesa i (do salão ou do estoque) */
  buyToalha(i, est){
    if (!this.cartaoAberto('salao')) return false;
    const m = (est ? this.estoque : this.save.salao.mesas)[i];
    if (!m || m.t || this.linho) return false;   // v12.8.4: com o linho, o enfeite não se compra
    if (this.save.bank < TOALHA.cost) return this.salaoNao('Falta dinheiro.');
    this.save.bank -= TOALHA.cost; caixaGasto(this.save, 'sal', TOALHA.cost);
    m.t = 1; this.salaoUndo = []; Sfx.coin();
    return this.salaoSaved();
  }
  /* toalha em todas as mesas que ainda não têm (salão e estoque) */
  get semToalha(){ return this.save.salao.mesas.concat(this.estoque).filter(m => !m.t); }
  get linho(){ return !!(this.save.moveis && this.save.moveis.linho); }   // v12.8.4: as toalhas de linho cobrem todas as mesas
  buyToalhas(){
    if (!this.cartaoAberto('salao')) return false;
    const l = this.semToalha, v = l.length * TOALHA.cost;
    if (!l.length || this.linho || this.save.bank < v) return false;
    this.save.bank -= v; caixaGasto(this.save, 'sal', v);
    l.forEach(m => { m.t = 1; }); this.salaoUndo = []; Sfx.coin();
    return this.salaoSaved();
  }
  arrumarSalao(){
    const l = salaoAuto(this.save.salao.mesas, this.ponto);
    if (!l) return this.salaoNao('Não deu para arrumar sozinho.');
    if (JSON.stringify(l) === JSON.stringify(this.save.salao.mesas)) return true;
    return this.salaoSet(l, true);
  }
  desfazerSalao(){
    const u = this.salaoUndo.pop();
    if (!u) return false;
    this.save.salao.mesas = u.m; this.save.salao.estoque = u.e; this.salaoSel = -1; this.estoqueSel = -1;
    return this.salaoSaved();
  }
  salaoSaved(){
    this.salaoMsg = '';
    writeSave(this.save);
    if (this.state === 'shop') this.resetDay(this.shopNext);   // o salão ao fundo já mostra a mudança
    else this.buildTables();
    return true;
  }
  /* Recomeçar do zero (v8.3, com confirmação no menu): a carreira volta ao dia 1; desde a v11.11, a abertura e a Missão zero também voltam */
  resetProgress(){
    this.save = normSave(DEV.on ? { bank:DEV.bank } : {});   // também depois que o banco tomou a lanchonete (v8.3.1)
    if (!DEV.on) lsSet(LS.abertura, '0');   // no modo dev a abertura nunca toca sozinha
    this.up = this.save.up;
    this.buildTables();
    this.kitchen.reset(); this.dani.reset(); this.joca.reset(); this.cami.reset();
    writeSave(this.save);
  }
  /* modo dev: troca de save (o de verdade fica guardado). Ao entrar, o dinheiro volta a R$ 10.000 */
  setDev(on){
    DEV.on = !!on; lsSet(LS.dev, DEV.on ? '1' : '0');
    this.save = loadSave();
    if (DEV.on){ this.save.bank = DEV.bank; writeSave(this.save); }
    this.up = this.save.up;
    this.buildTables();
    this.kitchen.reset(); this.dani.reset(); this.joca.reset(); this.cami.reset();
    DEV.real = DEV.on && lsGet(LS.devReal) === '1'; DEV.vel = 1; DEV.forca = {};   // v10.2.1: o jeito De verdade fica gravado
  }
  /* ---------- v9.2.1: ações do painel do modo dev (só com DEV.on; gravam no save do dev) ---------- */
  devRecarrega(){ this.tablesKey = ''; this.buildTables(); this.kitchen.reset(); this.dani.reset(); this.joca.reset(); this.cami.reset(); if (this.state === 'shop') this.resetDay(this.shopNext); else if (this.mode === 'carreira' && (this.state === 'playing' || this.state === 'paused')) this.resetDay(this.day.n); }
  devDia(n){
    if (!DEV.on) return false;
    n = clamp(Math.round(+n) || 1, 1, 99);
    const sv = this.save; sv.dia = n; sv.pontoDia = Math.min(sv.pontoDia, n);
    writeSave(sv);
    if (this.state === 'shop'){ this.shopNext = n; this.resetDay(n); }
    return true;
  }
  devPonto(id){
    const para = PONTOS.find(p => p.id === id);
    if (!DEV.on || !para) return false;
    this.trocaPonto(para);
    Object.keys(this.save.decor).forEach(id => { const d = decorOf(id); if (d && !decorCombina(d, para)) delete this.save.decor[id]; });   // v12.9.1: só ficam os enfeites que combinam com o ponto
    writeSave(this.save); this.devRecarrega();
    return true;
  }
  devNota(v){
    if (!DEV.on) return false;
    return this.notaSave(v);
  }
  notaSave(v){   // v12: o miolo (sem a trava do modo dev), usado também pela montaCap
    v = +v || 0;
    if (v <= 0) this.save.aval = [];
    else { const x = Math.min(v, avalTeto(this.ponto)); this.save.aval = normAval(Array.from({ length:AVAL.max }, () => AVAL_CRIT.map(() => x))); }
    writeSave(this.save); return true;
  }
  devEquipe(modo){
    if (!DEV.on) return false;
    const ok = this.equipeModo(modo);
    if (modo === 'max' && this.camiMarca()) writeSave(this.save);   // v12.15
    return ok;
  }
  equipeModo(modo){   // v12: o miolo (sem a trava do modo dev), usado também pela montaCap
    const sv = this.save, e = sv.equipe;
    if (modo === 'max'){
      e.tonhao = STAFF.tonhao.levels.length - 1; e.dani = STAFF.dani.levels.length - 1; e.joca = STAFF.joca.levels.length - 1;
      e.daniTasks = ['pratos', 'lavar', 'suco']; e.jocaTasks = ['lixo', 'lavar', 'pratos']; e.cami = STAFF.cami.levels.length - 1; e.camiTasks = ['lixo', 'lavar', 'pratos', 'suco'];
      e.anselmo = STAFF.anselmo.levels.length - 1; e.lia = STAFF.lia.levels.length - 1;   // v12.5: a Lia no nível 3 (com os dois cursos, em cursosTodos); fora do Terraço o normEquipe a tira
    } else {
      e.tonhao = 0; e.dani = 1; e.joca = 0; e.daniTasks = DANI_PADRAO.slice(); e.jocaTasks = JOCA_PADRAO.slice(); e.cami = 0; e.camiTasks = CAMI_PADRAO.slice(); e.anselmo = 0; e.lia = 0;
    }
    sv.equipe = normEquipe(e, this.ponto);
    sv.rosa = modo === 'max' ? 1 : 0;   // v10.8: o molho da Rosa vem com o "Tudo no máximo"
    this.cursosTodos(modo === 'max');
    return true;
  }
  /* v10.2.1: todos os cursos (do Tonhão, da Dani, do Joca e da Cami) ou nenhum; os itens que vêm dos cursos acompanham */
  devCursos(on){
    if (!DEV.on) return false;
    const ok = this.cursosTodos(on);
    if (on && this.camiMarca()) writeSave(this.save);   // v12.15
    return ok;
  }
  /* v12.10, modo dev: o degrau (técnica `id` no ponto `d`) gira 0 → básico → avançado → 0 sem cobrar e sem o "incluir o antigo" (o degrau sem básico a comprar, o PF, gira 0 → avançado → 0) */
  devDegrau(id, d){
    const c = cursoOf(id), g = c && c.degraus[d], sv = this.save;
    if (!DEV.on || !g || !(g.preco > 0 || g.av)) return false;
    const n = (sv.cursos[id] && sv.cursos[id][d]) || 0, ciclo = g.preco > 0 ? (g.av ? [0, 1, 2] : [0, 1]) : [0, 2], nx = ciclo[(ciclo.indexOf(n) + 1) % ciclo.length];
    const o = {}; Object.keys(sv.cursos).forEach(k => { o[k] = Object.assign({}, sv.cursos[k]); });
    (o[id] || (o[id] = {}))[d] = nx; if (!nx) delete o[id][d];
    sv.cursos = normCursos(o); sv.cursoDia = 0; this.kitchen.reset(); writeSave(sv); return true;
  }
  /* v12.10, modo dev: força o nível do Tonhão (0 a 8), sem olhar o ao alcance nem o teto */
  devNivelTonhao(n){
    if (!DEV.on) return false;
    this.save.equipe.tonhao = clamp(Math.round(+n) || 0, 0, STAFF.tonhao.levels.length - 1); this.kitchen.slots = cozinhaSlots(this); writeSave(this.save); return true;
  }
  cursosTodos(on){   // v12: o miolo (sem a trava do modo dev), usado também pela montaCap
    const sv = this.save, tudo = (lista, v) => { const o = {}; if (on) lista.forEach(x => { o[x.id] = v; }); return o; };
    sv.cursos = on ? cursosAte() : {}; sv.daniCursos = normDaniCursos(tudo(DANI_CURSOS, true)); sv.jocaCursos = normJocaCursos(tudo(JOCA_CURSOS, true)); sv.camiCursos = normCamiCursos(tudo(CAMI_CURSOS, true)); sv.anselmoCursos = normAnselmoCursos(tudo(ANSELMO_CURSOS, true));
    sv.liaCursos = normLiaCursos(tudo(LIA_CURSOS, true)); if (sv.equipe.lia > 0) sv.equipe.lia = on ? STAFF.lia.levels.length - 1 : 1;   // v12.5: os cursos da Lia e o nível que vem com eles
    this.devSegueCursos(); sv.cursoDia = sv.daniCursoDia = sv.jocaCursoDia = sv.camiCursoDia = sv.anselmoCursoDia = sv.liaCursoDia = 0;
    this.kitchen.reset(); this.dani.reset(); this.joca.reset(); this.cami.reset();
    writeSave(sv); return true;
  }
  devSegueCursos(){
    const sv = this.save, up = this.up;
    if (sv.daniCursos.confCaseira) up.confCaseira = true; else delete up.confCaseira;
    if (sv.daniCursos.confGourmet && sv.daniCursos.confCaseira) up.confGourmet = true; else delete up.confGourmet;
    if (sv.daniCursos.confAlta && sv.daniCursos.confGourmet && sv.daniCursos.confCaseira) up.confAlta = true; else delete up.confAlta;
    if (sv.jocaCursos.espresso) up.espresso = true; else delete up.espresso;
    if (sv.jocaCursos.espresso && sv.jocaCursos.cafesEsp) up.cafesEsp = true; else delete up.cafesEsp;   // v10.3
    if (sv.anselmoCursos.festa) up.coqFesta = true; else delete up.coqFesta;   // v12.13.3
    if (sv.anselmoCursos.classica) up.coqClassica = true; else delete up.coqClassica;
    if (sv.anselmoCursos.autor) up.coqAutor = true; else delete up.coqAutor;
    if (sv.anselmoCursos.autor && this.ponto.bebida === 'coquetel') up.maquina = true;
  }
  devMelhorias(on){
    if (!DEV.on) return false;
    return this.melhoriasTodas(on);
  }
  melhoriasTodas(on){   // v12: o miolo (sem a trava do modo dev), usado também pela montaCap
    Object.keys(this.up).forEach(k => { if (['confCaseira', 'confGourmet', 'confAlta', 'espresso', 'cafesEsp', 'coqFesta', 'coqClassica', 'coqAutor'].indexOf(k) < 0 && !(k === 'maquina' && this.up.coqAutor) && !(on && ['tvs', 'fogaoInd', 'assento'].indexOf(k) >= 0)) delete this.up[k]; });
    if (!on) this.save.equipe.tvs = 0;
    if (on) UPGRADES.forEach(u => { this.up[u.id] = u.multi ? 1 : true; });
    this.kitchen.slots = cozinhaSlots(this);
    writeSave(this.save); return true;
  }
  devCaixa(v){ if (!DEV.on) return false; this.save.bank = Math.max(0, Math.round(+v) || 0); writeSave(this.save); return true; }
  devReal(on){
    if (!DEV.on) return false;
    DEV.real = !!on; lsSet(LS.devReal, DEV.real ? '1' : '0');
    if (!DEV.real && this.save.bank < DEV.bank){ this.save.bank = DEV.bank; writeSave(this.save); }
    return true;
  }
  /* v10.2.1: dinheiro à mão (soma ao caixa, piso 0) */
  devDinheiro(v){
    if (!DEV.on) return false;
    this.save.bank = Math.max(0, this.save.bank + (Math.round(+v) || 0)); writeSave(this.save); return true;
  }
  /* v10.2.1: o banco à mão: 'quitar', 'pegar' (uma dívida de R$ 1.000, sem o dinheiro) ou 'atrasar' (a parcela) */
  devBanco(acao){
    if (!DEV.on) return false;
    const sv = this.save;
    if (acao === 'quitar') sv.emp = normEmprestimo({});
    else if (acao === 'pegar') sv.emp = normEmprestimo({ resto:1000, amort:200, j:BANCO.juros, ini:sv.dia });
    else if (acao === 'atrasar'){ if (!sv.emp.resto) return false; sv.emp = normEmprestimo(Object.assign({}, sv.emp, { atr:true })); }
    else return false;
    writeSave(sv); return true;
  }
  /* v10.2.1: sobe ou desce um nível da pessoa (tonhao, dani, joca, cami, anselmo ou lia), só nos níveis que existem para ela */
  /* v10.4: no Terraço, passa por sem música → trio → pianista (de graça; fora do Terraço não faz nada) */
  devMusica(){
    if (!DEV.on || !musicaOk(this.ponto)) return false;
    const eq = this.save.equipe; eq.musica = ((eq.musica || 0) + 1) % TERRACO.musica.length;
    writeSave(this.save); return true;
  }
  devNivel(quem, delta){
    const NIV = { tonhao:[0, 1, 2, 3, 4, 5, 6, 7, 8], dani:[0, 1, 2, 3, 4], joca:[0, 2, 3, 4], cami:[0, 1, 2, 3, 4, 5], anselmo:[0, 2, 3], lia:[0, 1, 2, 3] };   // v12.5: a Lia de 0 a 3
    if (!DEV.on || !NIV[quem]) return false;
    const sv = this.save, l = NIV[quem], at = l.indexOf(sv.equipe[quem]);
    if (at < 0) return false;
    const i = clamp(at + (delta < 0 ? -1 : 1), 0, l.length - 1);
    sv.equipe[quem] = l[i];
    sv.equipe = normEquipe(sv.equipe, this.ponto);
    if (quem === 'lia'){ const n = sv.equipe.lia; sv.liaCursos = normLiaCursos({ praca:n >= 2, autor:n >= 3 }); sv.liaCursoDia = 0; }   // v12.5: o nível 2 traz a praça e o 3, o risoto
    if (!devLivre() && sv.equipe[quem] > 0 && sv.libera && quem in sv.libera) sv.libera[quem] = 2;   // no De verdade, a pessoa também fica com o cartão aberto
    if (quem === 'cami') this.camiMarca();   // v12.15: no nível 3 ou mais, sem mesa marcada, as duas primeiras
    writeSave(sv); this.devRecarrega(); return true;
  }
  /* v10.2.1: toda a decoração do ponto ou nenhuma (a espada da dona Cida fica se a conversa dela já passou) */
  devDecor(on){
    if (!DEV.on) return false;
    const sv = this.save, d = {};
    DECOR.forEach(x => { if (on && decorCombina(x, this.ponto)) d[x.id] = 1; });
    if (sv.convPlanta === 1 && sv.decor.espada && this.ponto.nivel <= 2) d.espada = 1;   // v12.9.1: na Avenida, a espada já foi para a casa da mãe da Bia
    sv.decor = normDecor(d); writeSave(sv); return true;
  }
  /* v10.7: todo o luxo do ponto de graça: os enfeites, o jogo de mesas e a toalha em todas as mesas (sem mexer no caixa) */
  devLuxoTudo(){
    if (!DEV.on) return false;
    const sv = this.save, mv = {};
    this.devDecor(true);
    MOVEIS.forEach(m => { if (m.nivel <= this.ponto.nivel) mv[m.id] = 1; });
    sv.moveis = normMoveis(mv);
    sv.salao.mesas.concat(this.estoque).forEach(m => { m.t = 1; });
    writeSave(sv); this.devRecarrega();
    return true;
  }
  /* v10.2.1: manutenção de tudo "nova" (1) ou "gasta" (0,2: para testar as quebras) */
  devManut(v){
    if (!DEV.on) return false;
    MANUT.equip.forEach(q => { this.save.manut[q.id] = v; }); writeSave(this.save); return true;
  }
  /* v10.2.1: pula para o começo do capítulo n (1 a 11; 12 = o Fim, depois do último): liga o jeito De verdade, guarda o save dev de antes
     (devDesfaz volta a ele) e monta o save pela tabela DEV_CAPS. A tela toca a conversa de antes e abre a lojinha */
  devCapitulo(n){
    const D = DEV_CAPS[clamp(Math.round(+n) || 1, 1, DEV_CAPS.length) - 1];
    if (!DEV.on || !D) return false;
    this.sairTreino();   // v12.14.2: num Desafio, volta antes ao save dev
    this.devReal(true);
    lsSet(LS.devBak, JSON.stringify(this.save));
    const sv = this.montaCap(D.n);
    this.save = sv; this.up = sv.up;
    writeSave(sv);
    this.kitchen.slots = cozinhaSlots(this);
    this.devRecarrega();
    return true;
  }
  /* v12.4, o máximo do ponto: põe no save sv (o que está sendo montado: this.save e this.up) tudo o que a campanha dá até o ponto e o capítulo cap, no nível mais alto. Só filtra por `nivel` e `cap`; não passa pelo
     equipeModo('max'), cursosTodos(true) nem melhoriasTodas(true) (o "Tudo no máximo" do dev segue igual, sem olhar o ponto) e não depende do normEquipe (no Livre, ele não corta quem o ponto não tem) */
  maxDoPonto(sv, cap){
    const P = this.ponto, nv = P.nivel, up = this.up, e = sv.equipe, pad = TESTE_EQ_PADRAO[P.id] || {}, ger = nv >= 4 && cap >= 12;
    // a equipe
    ['tonhao', 'dani', 'joca', 'cami', 'anselmo', 'lia'].forEach(q => { e[q] = testeNivelMax(q, nv, cap); });
    e.daniTasks = (pad.dani ? pad.dani.tasks : []).slice(); e.jocaTasks = (pad.joca ? pad.joca.tasks : []).slice(); e.camiTasks = (pad.cami ? pad.cami.tasks : []).slice(); e.camiFila = true;
    e.tv = e.som = nv < 2; e.tvs = nv === 2 ? 2 : 0; e.couvert = e.taxa = nv === 3; e.musica = nv === 4 ? 1 : 0;   // a TV e o som da Garagem, as TVs sem anúncios da área industrial, o couvert com a taxa da Avenida, o trio de cordas do Terraço
    sv.rosa = ger ? 1 : 0;   // o molho da Rosa: do capítulo 12 em diante
    // os cursos até o ponto e o capítulo (o Tonhão no 2; a equipe, só de quem o ponto tem)
    const ate = (l, tem) => { const o = {}; if (tem) l.forEach(c => { if ((c.nivel || 1) <= nv && (!c.cap || c.cap <= cap)) o[c.id] = true; }); return o; }, cs = {};
    sv.cursos = cursosAte(P); sv.daniCursos = normDaniCursos(ate(DANI_CURSOS, true)); sv.jocaCursos = normJocaCursos(ate(JOCA_CURSOS, e.joca > 0)); sv.camiCursos = normCamiCursos(ate(CAMI_CURSOS, e.cami > 0)); sv.anselmoCursos = normAnselmoCursos(ate(ANSELMO_CURSOS, e.anselmo > 0)); sv.liaCursos = normLiaCursos(ate(LIA_CURSOS, e.lia > 0));
    sv.cursoDia = sv.daniCursoDia = sv.jocaCursoDia = sv.camiCursoDia = sv.anselmoCursoDia = sv.liaCursoDia = 0;
    // as melhorias e as compras do ponto
    Object.keys(up).forEach(k => delete up[k]);
    UPGRADES.forEach(u => { if ((u.nivel && u.nivel > nv) || (u.id === 'maquina' && !(P.bebida && P.bebida !== 'coquetel'))) return; up[u.id] = u.multi ? 1 : true; });   // o Jogo de pratos acumula sem teto na lojinha: 1, como sempre; no Terraço o carrinho vem do curso do Anselmo
    this.devSegueCursos();
    if (nv >= 2) up.fogaoInd = true;   // o fogão industrial vale do nível 2 em diante e vai junto na mudança
    if (nv === 2){ up.tvs = true; up.assento = 'banco'; } else if (nv === 3) up.assento = 'sofa'; else if (nv === 4) up.assento = 'poltrona';
    // a decoração, o jogo de mesas e o enfeite das mesas
    const dec = {}; DECOR.forEach(d => { if (decorCombina(d, nv)) dec[d.id] = 1; });
    sv.decor = normDecor(dec);
    const mv = {}; MOVEIS.forEach(m => { if (m.nivel <= nv) mv[m.id] = 1; });
    sv.moveis = normMoveis(mv);
    sv.salao.mesas.forEach(m => { m.t = 1; });
    sv.equipe = normEquipe(e, P);
    this.kitchen.slots = cozinhaSlots(this);
  }
  /* v12: o save do começo do capítulo n (DEV_CAPS), montado à parte: devolve o save, sem trocar o do jogo (this.save e this.up ficam trocados só durante a montagem, porque os
     ajudantes do modo dev trabalham neles) e sem mexer no modo dev nem no save guardado; quem chama põe o save onde quiser (o devCapitulo no jogo; o Desafio, como save de mentira).
     opt: marca (campos postos logo depois do normSave, como { _desafio:true }, que impede o writeSave); conversa:false (sem a conversa de antes);
     maximo ("Tudo no máximo" por cima: equipe, cursos, melhorias, salão cheio e Redes sociais);
     sem (pessoas da equipe a pôr em 0); up (melhorias a mais); equipe (campos da equipe a pôr, como { tvs:1 }) */
  montaCap(n, opt){
    opt = opt || {};
    const D = DEV_CAPS[clamp(Math.round(+n) || 1, 1, DEV_CAPS.length) - 1];
    n = D.n;
    const salvoSave = this.save, salvoUp = this.up;
    const sv = Object.assign(normSave({ treino:true }), opt.marca || {}), ativo = n <= HISTORIA.length && opt.conversa !== false;
    try {
      sv.histV = 1; sv.cap = n; sv.dia = D.dia; sv.capDia = D.dia; sv.capAzul = 0; sv.capFeito = 0; sv.capVezes = 0; sv.conversa = ativo ? 'antes' : null; sv.bank = D.caixa;
      this.save = sv; this.up = sv.up;
      for (let i = 1; i <= PONTOS.findIndex(p => p.id === D.ponto); i++) this.trocaPonto(PONTOS[i]);
      sv.pontoDia = D.pdia; sv.conversa = ativo ? 'antes' : null; sv.capDia = D.dia;
      const r = REFORMA, resto = n === 1 ? r.valor : n === 2 ? 700 : n === 3 ? 400 : 0;
      sv.emp = normEmprestimo(resto ? { resto, amort:r.amort, j:r.juros, ini:r.ini, ref:true } : {});
      sv.convPlanta = D.dia > HIST_PLANTA.dia ? 1 : 0; if (sv.convPlanta && PONTOS.find(p => p.id === D.ponto).nivel <= 2) sv.decor = normDecor({ espada:1 });
      sv.convCard = D.dia > HIST_CARDAPIO.dia ? 1 : 0; sv.convDiv = D.dia >= DIVULGA_DIA ? 1 : 0; sv.convEnt = D.dia >= HIST_ENTREGA.dia ? 1 : 0;
      sv.vontDoce = sv.vontCafe = sv.vontDoceV = sv.vontCafeV = 0;   // v10.5.3: a vontade recomeça no capítulo
      sv.convCrit = n > CRITICO.cap ? 1 : 0; if (n === CRITICO.cap) this.comecaCritico(); else if (n > CRITICO.cap) sv.guia = normGuia({ n:2, prox:0, v:[{ d:D.dia - 8, it:[2, 2, 2, 1, 1] }, { d:D.dia - 4, it:[2, 2, 2, 1, 1] }] });   // v10.10: do 14 em diante, duas fichas de 8   // v10.9: o capítulo 13 começa com o sorteio da 1ª visita
      if (D.guiaEst && sv.guia){ sv.guia.est = D.guiaEst; sv.guia.visto = D.guiaVisto || 0; }   // v11: o Fim já com a estrela e a cena final vista
      sv.convExig = n >= 10 ? 1 : 0; sv.socorro = 0; sv.convSocorro = 0; sv.convQuit = sv.convTeto = n > 3 ? 1 : 0;
      sv.efoodNota = D.dia > HIST_ENTREGA.dia ? 1 : 0; sv.vipVisto = D.dia > 5 ? 1 : 0;
      // equipe, cursos e melhorias pela tabela (o Fim: tudo no máximo, com a Lia)
      if (D.eq){
        const e = sv.equipe, top = { tonhao:STAFF.tonhao.levels.length - 1, dani:STAFF.dani.levels.length - 1, joca:STAFF.joca.levels.length - 1, cami:STAFF.cami.levels.length - 1, anselmo:STAFF.anselmo.levels.length - 1, lia:STAFF.lia.levels.length - 1 };
        Object.keys(D.eq).forEach(q => { e[q] = Math.min(D.eq[q], top[q]); });
        sv.equipe = normEquipe(e, this.ponto);
        const lista = (ids, ok) => { const o = {}; ids.forEach(id => { if (ok.some(x => x.id === id)) o[id] = true; }); return o; };
        const cs = {}; Object.keys(D.cursos).forEach(id => { if (CURSOS.some(c => c.id === id)) cs[id] = D.cursos[id]; });
        sv.cursos = normCursos(cs); sv.daniCursos = normDaniCursos(lista(D.dani, DANI_CURSOS)); sv.jocaCursos = normJocaCursos(lista(D.joca, JOCA_CURSOS)); sv.camiCursos = normCamiCursos(lista(D.cami, CAMI_CURSOS)); sv.anselmoCursos = normAnselmoCursos(lista(D.anselmo || [], ANSELMO_CURSOS));
        Object.keys(this.up).forEach(k => delete this.up[k]);
        D.up.forEach(id => { const u = UPGRADES.find(x => x.id === id); if (u) this.up[id] = u.multi ? 1 : true; });
        this.devSegueCursos();
      } else {
        this.equipeModo('max'); this.melhoriasTodas(true); sv.equipe.lia = STAFF.lia.levels.length - 1; sv.equipe.anselmo = STAFF.anselmo.levels.length - 1;
        if (D.semRosa){ sv.rosa = 0; delete sv.camiCursos.gerente; sv.equipe.cami = 4; }   // v10.8: o capítulo 12 começa sem o molho e sem a gerência
        sv.equipe = normEquipe(sv.equipe, this.ponto);
      }
      // cartões da lojinha: os de antes do ponto, vistos; os do ponto, só no 2º capítulo dele e com a pessoa contratada
      this.devLibera(n, false);
      // Manual: o Básico e as fichas dos pontos visitados
      sv.manual = MANUAL.filter(f => f.aba === 'basico' || PONTOS.slice(0, PONTOS.findIndex(p => p.id === D.ponto) + 1).some(p => f.id === 'p-' + p.id)).map(f => f.id);
      sv.manualNovo = [];
      if (opt.maximo){   // v12, o Desafio; v12.4: o máximo do ponto (maxDoPonto: o que a campanha dá até o ponto e o capítulo, tudo no nível mais alto), o salão cheio (mesas de 4, arrumação automática, com o enfeite da mesa) e as Redes sociais
        const P = this.ponto; let m4 = Math.floor(P.lugares / 4), cheio = null;
        while (m4 > 0 && !cheio){ cheio = salaoAuto(Array.from({ length:m4 }, (_, c) => ({ x:0, y:0, seats:4, c:c % 4 })), P); if (!cheio) m4--; }
        if (cheio) sv.salao = normSalao({ ponto:P.id, mesas:cheio, estoque:[] });
        sv.divulga = 'redes';
        this.maxDoPonto(sv, n);
        if (opt.eq) this.testeEquipe(sv, opt.eq);   // v12.4: a equipe escolhida na tela da fase (Teste)
      }
      (opt.sem || []).forEach(q => { sv.equipe[q] = 0; });   // v12: o Desafio tira pessoas da equipe e põe melhorias a mais (por cima do "Tudo no máximo")
      (opt.up || []).forEach(id => { const u = UPGRADES.find(x => x.id === id); if (u) this.up[id] = u.multi ? 1 : true; else if (INDUSTRIAL[id]) this.up[id] = true; });   // v12.1: as melhorias da área industrial (as TVs) não estão na UPGRADES
      if (opt.equipe) Object.assign(sv.equipe, opt.equipe);   // v12.1: valores da equipe a mais (o Desafio do jogo: as TVs ligadas com anúncios, equipe.tvs)
      sv.equipe = normEquipe(sv.equipe, this.ponto);
      this.notaSave(D.nota);
    } finally { this.save = salvoSave; this.up = salvoUp; }
    return sv;
  }
  /* v10.2.1: desfaz o último pulo de capítulo (volta o save dev guardado e apaga a cópia) */
  devDesfaz(){
    const bak = lsGet(LS.devBak);
    if (!DEV.on || !bak) return false;
    lsSet(LS.devSave, bak); lsSet(LS.devBak, '');
    this.save = loadSave(); this.up = this.save.up; if (this.state === 'shop') this.shopNext = this.proxDia;
    this.devRecarrega(); return true;
  }
  /* ---------- v10.2.2: a aba História (cumprir, revelar, conversas soltas) e a aba Hoje (forçar o imprevisto do próximo dia) ---------- */
  /* o objetivo do capítulo conta como cumprido: a conversa de depois toca no fluxo normal (no dia em andamento, no fim dele) */
  devCumpre(){
    const sv = this.save;
    if (!DEV.on || !histLiga() || sv.cap > HISTORIA.length) return false;
    sv.conversa = 'depois'; writeSave(sv);
    if (this.mode === 'carreira' && (this.state === 'playing' || this.state === 'paused')) this.devFimDia();
    return true;
  }
  devManual(todas){
    if (!DEV.on) return false;
    const sv = this.save, D = DEV_CAPS[clamp(sv.cap, 1, DEV_CAPS.length) - 1], i = PONTOS.findIndex(p => p.id === D.ponto);
    sv.manual = MANUAL.filter(f => todas || f.aba === 'basico' || PONTOS.slice(0, i + 1).some(p => f.id === 'p-' + p.id)).map(f => f.id);
    sv.manualNovo = []; writeSave(sv); return true;
  }
  devLojinha(todos){
    if (!DEV.on) return false;
    this.devLibera(clamp(this.save.cap, 1, DEV_CAPS.length), todos); return true;
  }
  /* v10.5.2: os cartões da lojinha no capítulo n: os de antes do ponto, abertos; os do ponto, nos capítulos seguintes ao 1º dele (5, 8, 9, 11, 12), com a pessoa
     contratada, e o da Cami no cap. 7 e o da Lia no 10 (o objetivo é contratá-las) */
  devLibera(n, todos){
    const sv = this.save, pn = this.ponto.nivel, seg = n === 5 || n === 8 || n === 9 || n === 11 || n === 12 || n === 13;
    LIBERA.forEach(L => { sv.libera[L.id] = todos || !L.nivel || L.nivel < pn ? 2 : (L.nivel === pn && (seg && (L.id === 'confeitaria' || sv.equipe[L.id] > 0) || (n === 7 && L.id === 'cami') || (n === 10 && L.id === 'lia'))) ? 2 : 0; });
    writeSave(sv);
  }
  devConversas(modo){
    if (!DEV.on) return false;
    const sv = this.save, d = sv.dia;
    if (modo === 'vistas'){ ARCO.forEach(A => { sv.arco[A.id] = 1; }); sv.convPlanta = sv.convCard = sv.convDiv = sv.convEnt = sv.convExig = sv.convQuit = sv.convTeto = sv.convNota = 1; sv.vontDoce = sv.vontCafe = Math.max(1, d - 1); sv.vontDoceV = sv.vontCafeV = 1; }
    else {
      if (d > HIST_PLANTA.dia && sv.convPlanta !== 1) sv.convPlanta = 'pend';
      if (d >= HIST_CARDAPIO.dia && sv.convCard !== 1) sv.convCard = 'pend';
      if (d >= DIVULGA_DIA && sv.convDiv !== 1) sv.convDiv = 'pend';
      if (d >= HIST_ENTREGA.dia - 1 && sv.convEnt !== 1) sv.convEnt = 'pend';
      if (this.ponto.exigente && sv.convExig !== 1) sv.convExig = 'pend';
      if (sv.convQuit !== 1) sv.convQuit = 'pend';   // v10.5.2: as do cap. 3
      if (sv.convTeto !== 1) sv.convTeto = 'pend';
      if (sv.convNota !== 1) sv.convNota = 'pend';   // v11.11.1
      if (vontadeDia(sv, this.ponto, 'doce', d - 1) > 0) sv.vontDoce = 'pend';   // v10.5.3
      if (vontadeDia(sv, this.ponto, 'cafe', d - 1) > 0) sv.vontCafe = 'pend';
    }
    writeSave(sv); return true;
  }
  /* DEV.forca[k] = v (v vazio ou 'sorteio' volta ao sorteio); vale a partir do próximo dia que começar */
  /* v10.7: o nível de luxo forçado (0 a 5; null volta ao normal): vale no VIP, no exigente da Avenida e na nota de Ambiente */
  devLuxo(n){
    if (!DEV.on) return false;
    if (n == null || n === '') delete DEV.forca.luxo; else DEV.forca.luxo = clamp(Math.round(+n) || 0, 0, 5);
    if (this.state === 'shop') this.resetDay(this.shopNext);
    return true;
  }
  /* v11.7: a roupa da Bia forçada (1 a 4; null volta à roupa do ponto), só na memória */
  devRoupa(n){
    if (!DEV.on) return false;
    if (n == null || n === '') delete DEV.forca.roupa; else DEV.forca.roupa = clamp(Math.round(+n) || 1, 1, 4);
    return true;
  }
  /* v11.16.1: a verificação de atualização simulada ('nova' ou 'erro'; null volta ao normal), só na memória */
  devAtu(v){
    if (!DEV.on) return false;
    if (v === 'nova' || v === 'erro') DEV.forca.atu = v; else delete DEV.forca.atu;
    return true;
  }
  /* v11.16.1: chega um entregador do eFood agora, na fila de retirada (nada onde não há retirada ou se a fila está cheia) */
  devEntregador(){
    if (!DEV.on || (this.state !== 'playing' && this.state !== 'paused') || this.ponto.semRetirada || this.retirada.length >= MARMITA.fila) return false;
    this.spawn({ type:'entregador', color:0, vip:false }); return true;
  }
  /* v11.8: dispara a reação da Bia ('mesa', 'bravo' ou 'meta') do ponto de agora, na hora */
  devReacao(tipo){
    if (!DEV.on || !BIA_REACAO.por[tipo]) return false;
    return this.bia.reage(tipo);
  }
  devRelampago(){ if (!DEV.on) return false; DEV.relampago = this.anim; return true; }   // v12.11.1
  /* v12.13.4: mostra o aviso de chegada na hora, alternando Bráulio e crítico (modo dev) */
  devChegada(){
    if (!DEV.on) return false;
    const quem = DEV.chegada === 'braulio' ? 'critico' : 'braulio', p = makePeople(CRITICO.tipo, 1)[0];
    if (quem === 'braulio'){ p.bigode = true; p.blazer = true; p.gravata = '#F2C23D'; p.paleto = AB_COR.aurora; }
    else { p[EXIGENTE.acc[0]] = true; p.accC = EXIGENTE.cores[0]; }
    DEV.chegada = quem; this.chegada = { quem, pessoa:p, t:CHEGADA.dur };
    return true;
  }
  devForca(k, v){
    if (!DEV.on) return false;
    if (!v || v === 'sorteio') delete DEV.forca[k]; else DEV.forca[k] = v;
    return true;
  }
  /* quebra o equipamento já (no dia em andamento, pausado ou não) */
  devQuebraAgora(id){
    if (!DEV.on || this.mode !== 'carreira' || !manutOf(id)) return false;
    let q = this.quebras.find(x => x.id === id);
    if (!q){ q = { id, t:0, on:false, fixed:false }; this.quebras.push(q); }
    else if (!q.on || q.fixed){ q.t = 0; q.on = false; q.fixed = false; }
    return true;
  }
  devFimDia(){
    if (!DEV.on || this.mode !== 'carreira' || (this.state !== 'playing' && this.state !== 'paused')) return false;
    if (this.state === 'paused') this.setState('playing');
    if (this.tm) this.tm.dev = true;   // v12.2: o relatório do teste diz que o dia foi encerrado pelo modo dev
    this.fechaPorta(); this.fechadoT = FECHA.max; return true;   // v9.6.4: o botão do modo dev encerra o dia na hora (sem esperar o salão esvaziar)
  }
  /* liga ou desliga uma melhoria de graça; os Tênis de corrida andam junto com os Tênis novos */
  /* liga ou desliga de graça um item da área industrial (fogão industrial) no modo dev */
  devInd(id){
    if (!DEV.on || this.ponto.nivel < 2) return false;
    if (this.up[id]) delete this.up[id]; else this.up[id] = true;
    this.kitchen.slots = cozinhaSlots(this);
    writeSave(this.save); return true;
  }
  devToggle(id){
    const u = UPGRADES.find(x => x.id === id);
    if (!DEV.on || !u || (id === 'maquina' && (!this.ponto.bebida || this.ponto.bebida === 'coquetel'))) return false;
    if (this.up[id]){ delete this.up[id]; UPGRADES.forEach(v => { if (v.req === id) delete this.up[v.id]; }); }
    else { this.up[id] = u.multi ? 1 : true; if (u.req) this.up[u.req] = true; (u.de || []).forEach(d => { this.up[d] = true; }); }
    writeSave(this.save);
    return true;
  }

  /* ---------- entrada ----------
     pad: folga em px lógicos para o dedo (0 no mouse). Um toque que cai fora
     de tudo vai para o alvo mais próximo dentro da folga; acerto exato vence. */
  pickAt(x, y, pad){
    let best = null, bd = Infinity;
    const take = (r, hit) => { const d = rectDist(x, y, r); if (d <= (pad || 0) && d < bd){ bd = d; best = hit; } };
    // conserto (v8): a plaquinha do equipamento quebrado vence o que está embaixo dela
    for (const q of this.quebras){
      if (!q.on || q.fixed) continue;
      const b = manutOf(q.id).badge, R = MANUT.badge;
      if (rectDist(x, y, { x:b.x - R, y:b.y - R, w:2 * R, h:2 * R }) <= (pad || 0)) return { k:'conserto', id:q.id };
    }
    for (const g of this.queue) take(queueRect(g), { k:'queue', g });
    for (const t of this.tables) take(tableRect(t), { k:'table', t });
    for (const k of STATION_KEYS){ if (this.estacaoOn(k)) take(STATIONS[k].rect, { k:'station', st:k }); }
    return best;
  }
  /* a bebida da espera só com a melhoria; o balcão de retirada (v8.6), só no dia com entregador */
  estacaoOn(k){ return k === 'maquina' ? this.maquinaOn : k === 'doces' ? !!this.up.confCaseira : k === 'espresso' ? !!this.up.espresso : k === 'drinks' ? this.anselmoAtivo : k === 'adiantar' ? MARMITA.adiantar && this.marmitaOk : k === 'retirada' || k === 'marmj' ? this.marmitaOk : k === 'rosas' ? !!this.save.rosa && this.ponto.id === 'terraco' : true; }
  tableAt(x, y, pad){
    let best = null, bd = Infinity;
    for (const t of this.tables){ const d = rectDist(x, y, tableRect(t)); if (d <= (pad || 0) && d < bd){ bd = d; best = t; } }
    return best;
  }
  stationAt(x, y){
    for (const k of STATION_KEYS){
      if (!this.estacaoOn(k)) continue;
      const r = STATIONS[k].rect;
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return k;
    }
    return null;
  }
  /* HUD na tela larga (v7.6): a fila de ações anda HUDX.fila e a pausa e o som, HUDX.dir */
  hudHit(x, y){
    if (y < 540) return null;
    const xd = x - HUDX.dir;
    if (xd >= 832 && xd <= 891 && y >= 542) return { k:'pause' };
    if (xd >= 891 && xd <= 952 && y >= 542) return { k:'sound' };
    for (let i=0;i<filaMax(this.up);i++){
      const sx = 358 + i*52 + HUDX.fila;
      if (x >= sx && x < sx + 52 && y >= 542) return { k:'slot', i };
    }
    return { k:'hud' };
  }
  /* v12.2: o toque aceito é ação; o recusado, toque perdido; e o 1º toque aceito na mesa que pede o pedido, a conta ou a limpeza dá a reação (os segundos que ela esperou) */
  tapTable(t){
    const ok = this.tapTable0(t);
    if (this.tm){
      this.tmAcao(ok);
      const g = ok && t.group;
      if (g && g.state === 'wantOrder' && !g.tmP){ g.tmP = true; this.tm.pedido.push(g.stateT); }
      else if (g && g.state === 'wantBill' && !g.tmC){ g.tmC = true; this.tm.conta.push(g.stateT); }
      else if (ok && !t.group && t.dirty && !t.tmS){ t.tmS = true; this.tm.suja.push(t.sujaT); }
    }
    return ok;
  }
  tapTable0(t){
    if (!t.open) return false;
    if ((t.group || t.dirty) && this.bia.enqueue({ type:'table', id:t.id })){ Sfx.tap(); this.addGlow(t); return true; }
    return false;
  }
  /* v12.2: o toque na janela que pega um prato pronto para um grupo à espera dele dá a reação ao prato (a idade do prato no balcão) */
  tapStation(k, x, y){
    const ok = this.tapStation0(k, x, y);
    if (this.tm){
      this.tmAcao(ok);
      if (ok && k === 'plates'){
        const a = this.bia.acts[this.bia.acts.length - 1], p = a && a.type === 'plate' ? this.kitchen.plates.find(q => q && q.id === a.pid) : null;
        if (p && p.group && p.group.state === 'ordered' && !p.tmF){ p.tmF = true; this.tm.prato.push(p.age); }
      }
    }
    return ok;
  }
  tmAcao(ok){ if (ok) this.tm.ac++; else this.tm.perd++; }
  /* v12.2, a cada quadro do turno (ou do fechamento com gente dentro): o relógio, a fila média, a espera de quem tem mesa livre que caiba (o exigente, também sem salão bagunçado) e a Bia parada
     (a fila de ações vazia, sem andar, e alguma coisa à espera dela: um grupo com mesa que caiba, uma mesa pedindo o pedido ou a conta, uma mesa suja ou um prato no balcão para grupo à espera dele) */
  tmAnda(dt){
    const m = this.tm, b = this.bia;
    m.t += dt; m.filaS += b.acts.length * dt;
    const livres = this.tables.filter(t => t.free), bag = this.salaoBagunca();
    let espera = false;
    this.queue.forEach(g => {
      if (g.state !== 'queue' || (g.exigente && bag) || !livres.some(t => t.seats >= g.size)) return;
      g.tmQ = (g.tmQ || 0) + dt; espera = true;
    });
    this.tables.forEach(t => { if (!t.dirty) t.tmS = false; });
    if (!espera) espera = this.tables.some(t => t.open && ((t.group && (t.group.state === 'wantOrder' || t.group.state === 'wantBill')) || (t.dirty && !t.group))) || this.kitchen.plates.some(p => p && p.group && p.group.state === 'ordered');
    if (espera && !b.acts.length && !b.moving) m.par += dt;
  }
  tapStation0(k, x, y){
    if (k === 'rosas'){   // v10.8: o vaso de rosas: com as 2 pétalas na mão, só o aviso, sem andar
      if (this.bia.petalas >= ROSA.max){ this.bia.fail('Já tenho pétalas'); return false; }
      if (this.bia.enqueue({ type:'rosas' })){ Sfx.tap(); this.addGlow('rosas'); return true; }
      return false;
    }
    if (k === 'marmj'){   // v9.6.11: a mesinha das marmitas: a de entregador esperando primeiro, depois a mais antiga
      const ms = this.kitchen.marmJ.filter(p => p && !this.bia.acts.some(a => a.type === 'plate' && a.pid === p.id));
      const p = ms.filter(m => m.dono && m.dono.state === 'retirada').sort((a, b) => b.age - a.age)[0] || ms.sort((a, b) => b.age - a.age)[0];
      if (p && this.bia.enqueue({ type:'plate', pid:p.id })){ Sfx.tap(); this.addGlow(p); return true; }
      return false;
    }
    if (k === 'plates'){
      // o toque na janela pega o prato pronto há mais tempo, primeiro o das outras mesas e depois o das mesas da Cami (v12.15); o que ela já foi buscar, não
      const k2 = this.kitchen, livre = p => p && !this.bia.acts.some(a => a.type === 'plate' && a.pid === p.id);
      const dela = p => +this.mesaCami(p.group && p.group.table);
      const p = k2.plates.filter(livre).filter(q => !this.daCami(q)).sort((a, b) => dela(a) - dela(b) || b.age - a.age)[0];
      if (!p){
        const cami = k2.plates.find(q => livre(q) && this.daCami(q));
        if (cami){ const s = PLATE_SLOTS[cami.slot]; this.addText(s.x, s.y - 34, 'É da Cami!', PAL.alerta, 14); Sfx.boing(); }
        return false;
      }
      if (this.bia.enqueue({ type:'plate', pid:p.id })){ Sfx.tap(); this.addGlow(p); return true; }
      return false;
    }
    if (k === 'drinks' && this.drinkPronto.length && this.drinkPronto.every(o => o.camiVai)){ const r = STATIONS.drinks.rect; this.addText(r.x + r.w / 2, r.y - 6, 'É da Cami!', PAL.alerta, 14); Sfx.boing(); return false; }
    if (k === 'coffee' && this.quebrado('cafeteira')){ this.addText(STATIONS.coffee.ap.x + 50, STATIONS.coffee.rect.y + 14, 'Cafeteira parada!', PAL.perigo, 14); Sfx.boing(); return false; }
    if (this.bia.enqueue({ type:k })){ Sfx.tap(); this.addGlow(k); return true; }
    return false;
  }
  /* entrada: x e y chegam na tela (HUD na tela; o resto vira mundo, x - cam) */
  onDown(sx, y, pad){
    if (this.state !== 'playing') return;
    pad = pad || 0;
    dicaToque(this);   // v9.6.12: o toque apaga a dica na hora
    const h = this.hudHit(sx, y);
    // Missão zero: "Pular tutorial" (em todos os balões) volta direto ao menu principal
    const pu = this.treino && this.treino.pular;
    if (pu && sx >= pu.x && sx <= pu.x + pu.w && y >= pu.y && y <= pu.y + pu.h){ this.pularTreino(); return; }
    // Missão zero: com o pop-up de explicação, qualquer toque (menos a pausa e o som) segue para o próximo passo
    if (this.treino && this.treino.para && !(h && (h.k === 'pause' || h.k === 'sound'))){ this.treino.seguir(); return; }
    if (h){
      if (h.k === 'pause') this.pause();
      else if (h.k === 'sound'){ somTroca(); this.addGlow('som'); }
      else if (h.k === 'slot') { if (h.i < this.bia.acts.length){ this.bia.remove(h.i); Sfx.tap(); this.addGlow('acao' + h.i); } }
      return;
    }
    const x = sx - this.cam;
    // v12.12: a cabeça do Tonhão e da Lia, na janela dos pedidos: com a fila vazia o toque conta para a dancinha; com comanda na mão da Bia, vai para a janela (e zera a conta)
    const cab = this.eggAt(x, y), adi = STATIONS.adiantar.rect;
    if (cab === 'campainha'){ this.eggTap('campainha'); return; }   // v12.12.1: a campainha do balcão, antes de tudo (é pequena e fica fora das estações)
    if ((cab === 'tonhao' || cab === 'lia') && !(this.estacaoOn('adiantar') && x >= adi.x && x <= adi.x + adi.w && y >= adi.y && y <= adi.y + adi.h)){
      if (!this.bia.hands.some(h => h.kind === 'ticket') && !this.bia.acts.some(a => a.type === 'order' || (a.type === 'table' && (t => t && t.group && t.group.state === 'wantOrder')(this.tables[a.id - 1])))){ this.eggTap(cab); return; }
      if (this.eggs[cab]) this.eggs[cab].n = 0;
    }
    const folga = pad ? this.pickAt(x, y, pad) : null;
    let hit = folga && folga.k === 'conserto' ? folga : this.pickAt(x, y, 0);   // a plaquinha de conserto com a folga do dedo vence o que está embaixo dela, como sempre
    if (!hit){   // sem acerto exato num alvo do jogo: o personagem tocado conta para a dancinha (não é toque perdido); depois, a folga do dedo
      const q = this.eggAt(x, y);
      if (q){ this.eggTap(q); return; }
      hit = folga;
    }
    if (hit && hit.k === 'queue'){
      this.drag = { g:hit.g, sx:x, sy:y, x, y, moved:false, pad };
      return;
    }
    if (hit && hit.k === 'table'){
      if (this.sel){ const s = this.sel; this.sel = null; this.seatGroup(s, hit.t); }
      else this.tapTable(hit.t);
      return;
    }
    this.sel = null;
    if (hit && hit.k === 'conserto') this.consertar(hit.id);
    else if (hit) this.tapStation(hit.st, x, y);
    else { if (this.tm) this.tm.perd++; if (pad) this.fx.push({ k:'tap', x, y, life:0, max:0.3 }); }   // v12.2: o toque no salão que não acerta nada é toque perdido
  }
  /* ---------- v12.12, as dancinhas escondidas (docs/spec-v12.12.md) ---------- */
  eggOn(q){
    if (q === 'bia' || q === 'tonhao' || q === 'campainha') return true;
    if (q === 'anselmo') return this.anselmoAtivo;
    if (q === 'lia') return this.liaAtiva;
    if (q === 'fiscal') return !!(this.fiscal && this.fiscal.ativo);   // v12.12.1: o fiscal no salão
    if (q === 'musico') return this.state !== 'menu' && !!this.save.equipe.couvert;   // o do couvert
    if (q === 'trio' || q === 'pianista') return this.state !== 'menu' && terraco(this) && this.save.equipe.musica === (q === 'trio' ? 1 : 2);   // a música ao vivo do Terraço
    if (q === 'biaMenu') return this.state === 'menu';
    return !!(this[q] && this[q].active);
  }
  /* quem está sob o ponto (x, y no salão): o retângulo de cada um; se dois se cruzam, o de cima no desenho (o de maior y nos pés) */
  eggAt(x, y){
    const E = EGG, g = E.gente, A = ANSELMO_HOME, L = LIA_HOME, C = E.campainha;
    if ((x - C.x) * (x - C.x) + (y - C.y) * (y - C.y) <= C.r * C.r) return 'campainha';   // v12.12.1: o círculo dela vence quem estiver por perto (a Bia no balcão dos pratos)
    const pes = { bia:this.bia, dani:this.dani, joca:this.joca, cami:this.cami, anselmo:A };
    let best = null, by = -Infinity;
    const vale = (q, x0, x1, y0, y1, py) => { if (this.eggOn(q) && x >= x0 && x <= x1 && y >= y0 && y <= y1 && py > by){ best = q; by = py; } };
    for (const q in pes){ const p = pes[q]; vale(q, p.x - g.x, p.x + g.x, p.y - g.cima, p.y + g.baixo, p.y); }
    vale('tonhao', E.tonhao.x0, E.tonhao.x1, E.tonhao.y0, E.tonhao.y1, 172);
    vale('lia', L.x - E.lia.x * L.s, L.x + E.lia.x * L.s, L.y - E.lia.cima * L.s, L.y - E.lia.baixo * L.s, L.y);
    const f = this.fiscal, F = E.fiscal; if (f) vale('fiscal', f.x - F.x, f.x + F.x, f.y - F.cima, f.y + F.baixo, f.y);   // v12.12.1
    const M = E.musico; vale('musico', M.x - M.lx, M.x + M.lx, M.y0, M.y1, 528);
    TRIO.forEach(q => vale('trio', q.x - E.trio.lx, q.x + E.trio.lx, E.trio.y0, E.trio.y1, E.trio.y1));
    const P = TERRACO.piano, Q = E.pianista, px = P.x0 + Q.dx, py = P.y0 + Q.dy; vale('pianista', px - Q.lx, px + Q.lx, py - Q.cima, py, py);
    return best;
  }
  eggTap(q){
    const e = this.eggs[q] || (this.eggs[q] = { n:0, t:0, p:0 });
    if (q === 'campainha'){   // v12.12.1: cada toque toca o plim e afunda a cúpula; o 5º seguido chama o Tonhão
      e.n = e.n > 0 && e.t <= EGG.folga ? e.n + 1 : 1; e.t = 0; e.af = 0.15; Sfx.plim();
      if (e.n >= EGG.toques){ e.n = 0; this.campainhaResposta(); }
      return;
    }
    if (e.p > 0) return;   // dançando: o toque não conta
    e.n = e.n > 0 && e.t <= EGG.folga ? e.n + 1 : 1; e.t = 0;
    if (e.n >= EGG.toques) this.danca(q);
  }
  campainhaResposta(){ this.addText(900, 104, 'Já vai, já vai!', '#fff', 15); }   // o Tonhão responde à campainha (5º toque seguido; o botão do modo dev chama direto)
  /* o toque na tela do menu (só no #ov-menu, fora dos botões; 43-telas.js): a Bia grande que dá tchau */
  menuToque(x, y){
    const M = EGG.menu, cx = TW - 170;
    if (this.state !== 'menu' || this.conversa) return;
    if (x >= cx - M.lx && x <= cx + M.lx && y >= M.y0 && y <= M.y1) this.eggTap('biaMenu');
  }
  /* a pirueta da Bia grande pedida no modo dev durante o dia: vista ao voltar ao menu (o resetDay zera as dancinhas) */
  devBiaMenu(){ this.menuDanca = true; }
  menuEgg(){ if (this.menuDanca){ this.menuDanca = false; this.danca('biaMenu'); } }
  /* a dancinha de q (o 5º toque e o botão do modo dev): só o tempo; o desenho lê g.eggs[q].p */
  danca(q){
    const e = this.eggs[q] || (this.eggs[q] = { n:0, t:0, p:0 });
    e.n = 0; e.t = 0; e.p = 1e-6; this.dancou.add(q);
    if (q === 'tonhao' && this.day && this.day.gripe){ e.at = 0; e.pa = 0; this.atchimAnda(e); }   // v12.12.1: gripado, ele espirra no lugar da touca que pula (três "Atchim!")
    else Sfx.tiriri();
    if (q === 'bia' && !RM) this.addSparks(this.bia.x, this.bia.y - 40, 8, PAL.mostarda);
  }
  /* o Tonhão gripado dançando: o espirro (som) de cada terço da dancinha (0, 0,4 e 0,8 s de 1,2); na festa, a volta de 1 s recomeça a conta */
  atchimAnda(e){
    const k = Math.min(2, Math.floor(e.p * 3));
    if (e.p < (e.pa || 0)) e.at = 0;
    e.pa = e.p;
    while ((e.at || 0) <= k){ Sfx.atchim(); e.at = (e.at || 0) + 1; }
  }
  eggAnda(dt){
    for (const q in this.eggs){
      const e = this.eggs[q]; e.t += dt;
      if (e.af > 0) e.af = Math.max(0, e.af - dt);   // a cúpula da campainha afundada
      if (e.p > 0){
        e.p += dt / EGG.dura;
        if (e.p >= 1){ e.p = 0; e.n = 0; e.t = 0; }
        else if (q === 'tonhao' && this.day && this.day.gripe) this.atchimAnda(e);
      }
    }
    if (this.festa > 0) this.festaAnda(dt);
  }
  /* ---------- v12.12.1: todos dançaram ---------- */
  festaQuem(){ return EGG.quem.filter(q => this.eggOn(q)); }   // quem precisa dançar para a festa: a Bia, o Tonhão e os ajudantes que estão no dia
  /* começa a festa se todos dançaram no dia (forcar: o botão do modo dev, sem precisar do fim do dia) */
  festaIni(forcar){
    if (this.festa > 0) return false;
    if (!forcar && !this.festaQuem().every(q => this.dancou.has(q))) return false;
    this.festa = EGG.festa; this.festaI = -1;
    return true;
  }
  festaAnda(dt){
    const quem = this.festaQuem(), s = EGG.festa - this.festa, idx = Math.floor(s / 0.5 + 1e-6);
    if (idx > this.festaI){   // a cada 0,5 s os brilhinhos sobre cada um (movimento reduzido: sem), e o tiriri aos 0 e 1 s
      this.festaI = idx; if (idx % 2 === 0) Sfx.tiriri();
      if (!RM) quem.forEach(q => { const o = this.festaOnde(q); this.festaBrilho(o.x, o.y - 60); });
    }
    quem.forEach(q => {
      const e = this.eggs[q] || (this.eggs[q] = { n:0, t:0, p:0 });
      e.n = 0; e.p = Math.max(1e-6, s % 1); this.dancou.add(q);
      if (q === 'tonhao' && this.day && this.day.gripe) this.atchimAnda(e);
    });
    this.festa = Math.max(0, this.festa - dt);
    if (this.festa <= 0) this.festaFim();
  }
  festaFim(){
    if (!(this.festa > 0) && this.festaI < 0) return;
    this.festa = 0; this.festaI = -1;
    EGG.quem.forEach(q => { const e = this.eggs[q]; if (e) e.p = 0; });
  }
  festaOnde(q){ return q === 'tonhao' ? { x:930, y:172 } : q === 'anselmo' ? ANSELMO_HOME : q === 'lia' ? LIA_HOME : this[q]; }
  /* os brilhinhos da festa: como o addSparks, mas sem sorteio (a festa não mexe no que o jogo sorteia) */
  festaBrilho(x, y){ for (let i = 0; i < 4; i++){ const a = Math.PI * (0.25 + 0.5 * i); this.fx.push({ k:'spark', x, y, vx:Math.cos(a) * 80, vy:Math.sin(a) * 80, life:0, max:0.7, color:PAL.mostarda }); } }
  /* o progresso da dancinha de q para o desenho (0 se não dança) */
  eggP(q){ const e = this.eggs && this.eggs[q]; return e && e.p > 0 ? e.p : 0; }
  /* destaque da mesa sob o grupo arrastado ou escolhido */
  hoverAt(x, y, pad, grp){
    const t = this.tableAt(x, y, pad);
    this.hover = t;
    this.hoverOk = !!(t && t.free && t.seats >= grp.size);
  }
  onMove(sx, y){
    if (this.state !== 'playing') return;
    const x = sx - this.cam, d = this.drag, pad = d ? d.pad : 0;
    if (d){
      d.x = x; d.y = y;
      // no dedo, um tremidinho não vira arrasto (folga ~ a mesma do alvo)
      if (!d.moved && Math.hypot(x-d.sx, y-d.sy) > Math.max(9, pad)) d.moved = true;
    }
    if (d && d.moved) this.hoverAt(x, y, pad, d.g);
    else if (this.sel) this.hoverAt(x, y, 0, this.sel);
    else this.hover = null;
  }
  onUp(sx, y){
    const d = this.drag;
    this.drag = null; this.hover = null;
    if (!d || this.state !== 'playing') return;
    const x = sx - this.cam;
    if (d.moved){
      const t = this.tableAt(x, y, d.pad);
      if (t) this.seatGroup(d.g, t);
      else { d.g.boing = 0.4; if (this.tm) this.tm.perd++; }   // v12.2: soltou o grupo fora de mesa: toque perdido
    } else {
      this.sel = (this.sel === d.g) ? null : d.g;
      Sfx.tap();
      this.addGlow(d.g);
    }
  }
}

