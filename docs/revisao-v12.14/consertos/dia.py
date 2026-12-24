# v12.14.2: o dia sem tropeços
K='src/10-constantes.js'; C='src/12-clientes.js'; Z='src/13-cozinha.js'; B='src/14-bia.js'; A='src/15-dani.js'; J='src/16-jogo.js'; S='src/43-telas.js'; L='src/41-lojinha.js'
# o gol volta em todo dia de jogo (EQUIPE-5)
T(J,"como as fases this.golFeito = false; this.golT = 0;   // o gol do jogo: o segundo do turno em que sai","como as fases\n    this.golFeito = false; this.golT = 0;   // o gol do jogo: o segundo do turno em que sai")
# quem comeu e saiu bravo deixa a mesa suja (EQUIPE-2)
T(J,"  leaveCommon(g){\n    if (g.table){\n","  leaveCommon(g){\n    if (g.table){\n      if (this.mode !== 'treino' && !this.ending && (g.tempos ? g.principalDado : g.state === 'eating' || g.state === 'wantBill')){ g.table.dirty = true; g.table.dirtyN = g.size; g.table.sujaT = 0; }   // v12.14.2: já comeu: a mesa fica suja, e o prato volta depois de lavado\n")
# a entrada (tempo 0) não usa prato: some sem virar louça (EQUIPE-9)
T(Z,"      if (!p || p.group !== group) return p;\n      this.sinkN++;","      if (!p || p.group !== group) return p;\n      if (p.tempo === 0) return null;   // v12.14.2: a entrada não gasta prato limpo\n      this.sinkN++;")
T(B,"this.hands = this.hands.filter(h => h.group !== group || h.kind === 'dish');","this.hands = this.hands.filter(h => h.group !== group || (h.kind === 'dish' && h.tempo !== 0));")
T(J,"a.hands.filter(h => h.kind === 'dish' && h.group === g).forEach","a.hands.filter(h => h.kind === 'dish' && h.group === g && h.tempo !== 0).forEach")
T(A,"      hs.splice(hs.indexOf(dish), 1); k.sinkN++; return;","      hs.splice(hs.indexOf(dish), 1); if (dish.tempo !== 0) k.sinkN++; return;")
# o prato da casa das mesas da Cami é da Bia (SALAO-1)
T(B,"if ((ach.p.group && ach.p.group.cami) || ach.p.camiVai) return this.fail('É da Cami!');","if (g.daCami(ach.p)) return this.fail('É da Cami!');")
T(J,"l.filter(livre).filter(p => !(p.group && p.group.cami) && !p.camiVai).sort","l.filter(livre).filter(p => !this.daCami(p)).sort")
T(J,"const cami = k2.plates.find(q => livre(q) && ((q.group && q.group.cami) || q.camiVai));","const cami = k2.plates.find(q => livre(q) && this.daCami(q));")
T(J,"  salaoBagunca(){","  /* v12.14.2: o prato que é da Cami; com o molho da Rosa, o prato da casa é sempre da Bia */\n  daCami(p){ return !!(p.camiVai || (p.group && p.group.cami && !(p.casa && this.save.rosa))); }\n  salaoBagunca(){")
# o drink jogado no lixo volta para a fila do Anselmo (SALAO-2)
T(B,"      g.stats.trash += fora.length;\n","      g.stats.trash += fora.length;\n      fora.forEach(h => { if (h.kind === 'drink' && h.group && h.group.seated && h.group.drinksFalta > 0) g.drinkQ.push({ grp:h.group, id:h.id }); });   // v12.14.2: o pedido volta para a fila do Anselmo\n")
# "Já vou!" também com doce, café e cafezinho do motorista (SALAO-3)
T(C,"(h.group === this || (h.kind === 'juice' && this.juiceOpen && this.juicePending > 0)));","(h.group === this || (h.kind === 'juice' && this.juiceOpen && this.juicePending > 0) || (this.esperaSuco && ((h.kind === 'doce' && this.docesFalta > 0) || (h.kind === 'cafeesp' && this.cafesFalta > 0))) || (h.kind === 'coffee' && this.cafeBalao)));")
# a vontade de espresso conta também na refeição completa (SALAO-4, DADOS-3)
T(J,"menos = g.tempos ? (this.up.confCaseira","menos = (g.tempos ? (this.up.confCaseira")
T(J,": TEMPOS.semBar) : 0 + (vo.doce",": TEMPOS.semBar) : 0) + (vo.doce")
# a cafeteira quebrada não prende mais o ajudante (EQUIPE-3)
T(A,"t.group.daniCoffee = true; return this.go(this.nearestAp(t), { type:'serve', t }); }\n    }","t.group.daniCoffee = true; return this.go(this.nearestAp(t), { type:'serve', t }); }\n      if (g.quebrado('cafeteira')){ this.hands.splice(this.hands.indexOf(coffee), 1); return; }   // v12.14.2: ninguém para servir e a cafeteira quebrada: larga o café\n    }")
T(A,"      if (this.hands.length < DANI_HANDS) this.hands.push({ kind:'coffee' });","      if (this.hands.length < DANI_HANDS && !this.g.quebrado('cafeteira')) this.hands.push({ kind:'coffee' });")
# "não veio" vale só no dia (EQUIPE-4)
T(J,"    this.salaoSel = -1; this.estoqueSel = -1; this.salaoUndo = []; this.salaoMsg = ''; this.cursoMsg = '';\n    if (this.save.cursoAviso","    { const e = this.save.equipe; e.jocaFora = e.camiFora = e.anselmoFora = e.liaFora = false; }   // v12.14.2: quem não veio hoje já conta na folha de amanhã\n    this.salaoSel = -1; this.estoqueSel = -1; this.salaoUndo = []; this.salaoMsg = ''; this.cursoMsg = '';\n    if (this.save.cursoAviso")
# o grupo que sentou deixa de ser o escolhido (EQUIPE-6, TOQUE-2)
T(J,"    this.queue.splice(this.queue.indexOf(g), 1);\n    this.reslot();\n    this.maqCancela(g);","    this.queue.splice(this.queue.indexOf(g), 1);\n    if (this.sel === g) this.sel = null;\n    if (this.drag && this.drag.g === g) this.drag = null;\n    this.reslot();\n    this.maqCancela(g);")
# a festa junina na noite da estrela e no dia do boato (DIA-2)
T(J,"    return eventoSemana(this.save, n);\n  }","    const v = this.criticoDia(n); if (this.noiteDia(n) || (v && v.boato)) return '';   // v12.14.2: nesses dias não há festa\n    return eventoSemana(this.save, n);\n  }")
T(J,"g.noite = g.noite === this.shopNext ? 0 : this.shopNext; this.manualVer('l-noite');","g.noite = g.noite === this.shopNext ? 0 : this.shopNext;\n    if (g.noite && sv.barraca === g.noite){ const p = this.barracaPreco(); if (!devLivre()){ sv.bank += p; caixaGasto(sv, 'mel', -p); } delete sv.barraca; }   // v12.14.2: a barraca do mesmo dia é devolvida\n    this.manualVer('l-noite');")
T(J,"const amanha = MANUT.on ? eventoSemana(sv, d.n + 1) : '';","const v1 = this.criticoDia(d.n + 1), amanha = MANUT.on && !(v1 && v1.boato) ? eventoSemana(sv, d.n + 1) : '';")
# o exigente bravo só vale se o dia terminar (DIA-3)
T(J,"if (g.exigente && !g.disfarce) this.save.exigBravo = this.day.n;","if (g.exigente && !g.disfarce) this.stats.exigBravo = 1;")
T(J,"    if (this.aprovado) sv.selo = d.n + FISCAL.selo - 1;","    if (this.stats.exigBravo) sv.exigBravo = d.n;   // v12.14.2: só com o dia terminado\n    if (this.aprovado) sv.selo = d.n + FISCAL.selo - 1;")
# a noite da estrela não herda chuva nem quebra (DIA-4)
T(J,"if (m.sorteio && m.sorteio.d === n){ if (","if (m.sorteio && m.sorteio.d === n){ if (this.noiteDia(n)) Object.assign(m.sorteio, { clima:'', ev:'', quebra:[], fiscal:null }); if (")
# o segundo dedo (TOQUE-2)
T(S,"  const p = toLogical(e); game.onDown(p.x, p.y, touchPad(e));","  const p = toLogical(e), a0 = game.drag; game.onDown(p.x, p.y, touchPad(e)); if (game.drag !== a0) dedoArrasto = e.pointerId;")
T(S,"canvas.addEventListener('pointermove', e => { const p = toLogical(e); game.onMove(p.x, p.y); });\ncanvas.addEventListener('pointerup', e => { const p = toLogical(e); game.onUp(p.x, p.y); });\ncanvas.addEventListener('pointercancel', e => { game.drag = null; game.hover = null; });","let dedoArrasto = null;   // v12.14.2: o arrasto é só do dedo que o começou; o outro segue tocando\nconst outroDedo = e => !!game.drag && e.pointerId !== dedoArrasto;\ncanvas.addEventListener('pointermove', e => { if (outroDedo(e)) return; const p = toLogical(e); game.onMove(p.x, p.y); });\ncanvas.addEventListener('pointerup', e => { if (outroDedo(e)) return; const p = toLogical(e); game.onUp(p.x, p.y); });\ncanvas.addEventListener('pointercancel', e => { if (outroDedo(e)) return; game.drag = null; game.hover = null; });")
T(L,"    edDrag = { est:h.est,","    edDrag = { dedo:e.pointerId, est:h.est,")
T(L,"const d = edDrag;\n    if (!d) return;\n","const d = edDrag;\n    if (!d || e.pointerId !== d.dedo) return;\n")
T(L,"  cv.addEventListener('pointerup', () => {\n","  cv.addEventListener('pointerup', e => {\n    if (edDrag && e.pointerId !== edDrag.dedo) return;\n")
T(L,"  cv.addEventListener('pointercancel', () => { edDrag = null; drawEditor(cv); });","  cv.addEventListener('pointercancel', e => { if (edDrag && e.pointerId !== edDrag.dedo) return; edDrag = null; drawEditor(cv); });")
# mesa e logo a janela dos pedidos, mesmo em cima do Tonhão (TOQUE-3)
T(J,"!this.bia.acts.some(a => a.type === 'order')){ this.eggTap(cab); return; }","!this.bia.acts.some(a => a.type === 'order' || (a.type === 'table' && (t => t && t.group && t.group.state === 'wantOrder')(this.tables[a.id - 1])))){ this.eggTap(cab); return; }")
# o Turno sem fim não corta a equipe da campanha (EQUIPE-10)
T(J,"    while (this.save.corta && payroll(","    while (this.mode === 'carreira' && this.save.corta && payroll(")
# modo dev (TOQUE-4 a 7, DADOS-9)
T(J,"if (this.state === 'shop') this.resetDay(this.shopNext); }","if (this.state === 'shop') this.resetDay(this.shopNext); else if (this.mode === 'carreira' && (this.state === 'playing' || this.state === 'paused')) this.resetDay(this.day.n); }")
i=ler(J).index("  devPonto("); f=ler(J)[i:i+1200]; assert f.count("    this.devRecarrega();")==1
P[J]=ler(J)[:i]+f.replace("    this.devRecarrega();","    writeSave(this.save); this.devRecarrega();")+ler(J)[i+1200:]
T(J,"      e.lia = STAFF.lia.levels.length - 1;   // v12.5","      e.anselmo = STAFF.anselmo.levels.length - 1; e.lia = STAFF.lia.levels.length - 1;   // v12.5")
T(J,"e.cami = 0; e.camiTasks = CAMI_PADRAO.slice(); e.lia = 0;","e.cami = 0; e.camiTasks = CAMI_PADRAO.slice(); e.anselmo = 0; e.lia = 0;")
T(J,"&& !(k === 'maquina' && this.up.coqAutor)) delete this.up[k]; });","&& !(k === 'maquina' && this.up.coqAutor) && !(on && ['tvs', 'fogaoInd', 'assento'].indexOf(k) >= 0)) delete this.up[k]; });\n    if (!on) this.save.equipe.tvs = 0;")
i=ler(J).index("  devLuxoTudo("); f=ler(J)[i:i+1500]; assert f.count("    this.salaoSaved();")==1
P[J]=ler(J)[:i]+f.replace("    this.salaoSaved();","    writeSave(sv); this.devRecarrega();")+ler(J)[i+1500:]
i=ler(J).index("  devCapitulo("); f=ler(J)[i:i+600]; a="if (!DEV.on || !D) return false;\n"; assert f.count(a)==1,f
P[J]=ler(J)[:i]+f.replace(a,a+"    this.sairTreino();   // v12.14.2: num Desafio, volta antes ao save dev\n")+ler(J)[i+600:]
T(J,"if (sv.convPlanta) sv.decor = normDecor({ espada:1 });","if (sv.convPlanta && PONTOS.find(p => p.id === D.ponto).nivel <= 2) sv.decor = normDecor({ espada:1 });")
i=ler(J).index("  devDesfaz("); f=ler(J)[i:i+700]; a="    this.save = loadSave(); this.up = this.save.up;"; assert f.count(a)==1
P[J]=ler(J)[:i]+f.replace(a,a+" if (this.state === 'shop') this.shopNext = this.proxDia;")+ler(J)[i+700:]
import re
linhas=ler(K).split('\n'); q=0
for i,l in enumerate(linhas):
    m=re.match(r"  \{ n:(9|10|11), +dia:\d+, ponto:'terraco'",l)
    if m:
        assert l.count("cami:[]")==1; l=l.replace("cami:[]","cami:['agil']")
        if m.group(1)!='9': assert l.count("anselmo:3")==1; l=l.replace("anselmo:3","anselmo:2")
        linhas[i]=l; q+=1
assert q==3; P[K]='\n'.join(linhas)
# a nota da sobremesa conta só a espera do doce (SALAO-5b)
T(C,"if (this.esperaSuco && (this.docesFalta > 0 || this.cafesFalta > 0)) this.perdDoce++;","if (this.esperaSuco && this.docesFalta > 0) this.perdDoce++;")
# o fiscal não vem na Noite da estrela (decisão do usuário, 24/12), nem forçado no modo dev
T(J,"if (this.ponto.nivel >= FISCAL.nivel && diaNoPonto(this.save, n) >= FISCAL.dia && Math.random()","if (!noite && this.ponto.nivel >= FISCAL.nivel && diaNoPonto(this.save, n) >= FISCAL.dia && Math.random()")
T(J,"if (this.noiteDia(so.d)){ so.clima = ''; so.ev = ''; so.quebra = []; }","if (this.noiteDia(so.d)){ so.clima = ''; so.ev = ''; so.quebra = []; delete so.fiscal; }")
