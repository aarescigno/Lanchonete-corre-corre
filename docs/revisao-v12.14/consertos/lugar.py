# v12.14.4: tudo no lugar (visual aprovado em 24/12, imagens A a F)
def troca(arq,a,b,n=1): T('src/'+arq,a,b,n)
_P = P
class _Q:   # o texto da parte, pelo nome curto
    def __getitem__(s,k): return ler('src/'+k)
    def __setitem__(s,k,v): _P['src/'+k] = v
P = _Q()
# textos que sobem, sem empilhar (HUD-1)
troca('16-jogo.js',"for (let n=0;n<3 && this.fx.some(f => f.k === 'text' && !f.box && f.life > 0.7 && Math.abs(f.x - x) < 60 && Math.abs(Math.max(f.y,170) - y) < 22);n++) y += 24;",
"y = Math.max(y, 191);   // sobe ~21 px e para em 170, onde a tela o segura\n    for (let n=0;n<7 && this.fx.some(f => f.k === 'text' && !f.box && f.life > 0.35 && Math.abs(f.x - x) < 90 && Math.abs(f.y - y) < 20);n++) y += 20;")
# a altura que o texto sobe não depende mais dos quadros por segundo (HUD-9)
troca('16-jogo.js',"f.y += f.vy*dt; f.vy *= 0.97; }\n      else if (f.k === 'coin')","f.y += f.vy*dt; f.vy *= Math.pow(0.97, dt * 60); }\n      else if (f.k === 'coin')")
C='21-cenario.js'; R='23-render.js'; HU='22-salao-hud.js'
# campainha do passe (nome repetido)
troca(C,"function drawCampainha(ctx,g){","function drawCampainhaPasse(ctx,g){")
troca(C,"if (g.up && g.up.campainha) drawCampainha(ctx,g);","if (g.up && g.up.campainha) drawCampainhaPasse(ctx,g);")
# fila com 5 ou 6 lugares: relogio e bebida ao lado do proprio grupo, coracoes embaixo deles, VIP no pe
troca(R,"drawHearts(ctx,grp,grp.x + 52,grp.y-64,tm,0.75);","drawHearts(ctx,grp,grp.x + 78,grp.y-6,tm,0.75);")
troca(R,"if (grp.vipAberto) drawVipBadge(ctx,grp.x-45,grp.y-63,tm,vipPlaca(grp));\n    } else if","if (grp.vipAberto) drawVipBadge(ctx,grp.x-50,grp.y-4,tm,vipPlaca(grp));\n    } else if")
troca(R,"if (grp.aguarda && !grp.path.length) drawWaitBadge(ctx,grp.x + (grp.vipAberto ? 63 : 50),grp.y-66,tm,grp.piso);","if (grp.aguarda && !grp.path.length){ if (QUEUE.max >= 5) drawWaitBadge(ctx,grp.x + 64,grp.y-29,tm,grp.piso); else drawWaitBadge(ctx,grp.x + (grp.vipAberto ? 66 : 53),grp.y-66,tm,grp.piso); }")
troca(HU,"const x = QUEUE.x + 90, y = QUEUE.ys[grp.slot] - 64, pronto","const x = QUEUE.x + 96, y = QUEUE.ys[grp.slot] - (QUEUE.max >= 5 ? 29 : 64), pronto")
# rotulos das maos no HUD
troca(HU,"txt(ctx,tray === 'grande' ? 'BANDEJA GRANDE · MÃO' : tray ? 'BANDEJA · MÃO' : 'MÃOS',749,553,tray === 'grande' ? 9 : 10,","txt(ctx,tray ? 'BANDEJA · MÃO' : 'MÃOS',749,553,10,")
troca(HU,"(tray === 'grande' ? 683 : 690)","690")
# G1 chita: bando dentro do vao
troca(C,"function drawCortinaChita(ctx,j){\n  const x0 = j.x0 - 6, x1 = j.x1 + 6,","function drawCortinaChita(ctx,j){\n  const x0 = j.x0 - 6, x1 = j.x1 + 1,")
# G4 fio da rua mais raso; T9 no Terraco, o fio vai para o salao
troca(C,"y:2 + 7*4*u*(1 - u) });","y:2 + 3*4*u*(1 - u) });")
troca(C,"ctx.moveTo(-d,0); ctx.lineTo(d,0); ctx.lineTo(0,12); ctx.closePath(); fs(ctx,cores[","ctx.moveTo(-d,0); ctx.lineTo(d,0); ctx.lineTo(0,11); ctx.closePath(); fs(ctx,cores[")
troca(R,"if (g.clima === 'feriado' && !menu) drawBandeirinhas(ctx);","const rua = !terraco(g) && !menu;\n  if (g.clima === 'feriado' && rua) drawBandeirinhas(ctx);")
troca(R,"if (g.evento === 'junina' && !menu) drawBandeirinhas(ctx,BAND_JUNINA,tm); else if (g.evento === 'jogo' && !menu) drawBandeirinhas(ctx,BAND_JOGO,tm);","if (g.evento === 'junina' && rua) drawBandeirinhas(ctx,BAND_JUNINA,tm); else if (g.evento === 'jogo' && rua) drawBandeirinhas(ctx,BAND_JOGO,tm);")
# N1 a lata: entre a placa do numero e o pilar, numa prateleirinha
troca(C,"if (decorOn(g,'lata')){ ctx.save(); ctx.translate(x0 + 78,56);","if (decorOn(g,'lata')){ rr(ctx,-42,57,24,3,1); fs(ctx,PAL.madeira,1.4); ctx.save(); ctx.translate(x0 + 230,56);")
# N3 pocas
troca(C,"[[-190,222,34,7],[-90,306,40,8],[-200,392,30,6],[-70,478,28,6]]","[[-44,232,28,6],[-90,306,40,8],[-46,388,28,6],[-120,520,30,6]]")
# C1 Lotado
troca('16-jogo.js',"this.addText(QUEUE.x, DOOR.y + 12, 'Lotado!', PAL.perigo, 24);","this.addText(QUEUE.x - 34, 526, 'Lotado!', PAL.perigo, 24);")
# C4
troca('14-bia.js',"this.g.addText(this.x, this.y - 82, msg,","this.g.addText(Math.min(this.x, 690), this.y - 82, msg,")
# T3 vaso do aparador
troca(C,"const cx = x + w / 2, by = y + 4;","const cx = x + w / 2, by = y + 4;\n    ctx.save(); ctx.translate(cx,by); ctx.scale(0.72,0.72); ctx.translate(-cx,-by);")
# T4 ikebana menor e tulipas para o lado
troca(C,"drawIkebana(ctx,x0 + 80,106,1);","drawIkebana(ctx,x0 + 80,106,0.85);")
troca(C,"if ((av || te) && decorOn(g,'tulipa')) drawTulipas(ctx,x0 + 112,138,1);","if (te && decorOn(g,'tulipa')) drawTulipas(ctx,x0 + 141,142,0.95); else if (av && decorOn(g,'tulipa')) drawTulipas(ctx,250,128,0.9);")
# T10 vela no lugar do enfeite
troca(HU,"drawVela(ctx,t.cx + t.hx * 0.5,t.cy - 2,tm,RM);","drawVela(ctx,t.cx + (t.hx > 60 ? 0 : 4),t.cy - 14,tm,RM);")
# T7 trio na coluna livre atras do piano; musico do couvert no vao entre as mesas
troca(C,"{ x:227, look","{ x:44, look"); troca(C,"{ x:269, look","{ x:83, look"); troca(C,"{ x:311, look","{ x:122, look")
troca(C,"const yb = 534, K = 0.8","const yb = 398, K = 0.8")
troca(R,"if (mus === 1) items.push({ y:528,","if (mus === 1) items.push({ y:398,")
troca(C,"x = 186, y = 528;","x = 250, y = 528;")
# G2 casas da equipe
troca('10-constantes.js',"const JOCA_HOME = { x:640, y:515 };","const JOCA_HOME = { x:672, y:531 };"); troca('10-constantes.js',"const CAMI_HOME = { x:590, y:515 };","const CAMI_HOME = { x:498, y:530 };")
troca('15-dani.js',"const DANI_HOME = { x:700, y:470 };","const DANI_HOME = { x:712, y:452 };")
# Anselmo: cracha na frente do balcao
troca(C,"rr(ctx,d.x-19,d.y-84,38,12,5); fs(ctx,'#fff',1.6); txt(ctx,'ANSELMO',d.x,d.y-77.5,8,'#8E3B46','center',FD);","rr(ctx,d.x-19,d.y-67,38,12,5); fs(ctx,'#fff',1.6); txt(ctx,'ANSELMO',d.x,d.y-60.5,8,'#8E3B46','center',FD);")
# Michelzao: a cortina de linho do Terraco sai de cima da placa
troca(C,"{ x0:132, x1:190, y0:9, y1:62 } ];","{ x0:162, x1:206, y0:9, y1:62 } ];")
# ar-condicionado da Avenida embaixo do letreiro
troca(C,"drawArCond(ctx,AR_X,52,t);","drawArCond(ctx,avenida(g) ? 242 : AR_X,avenida(g) ? 60 : 52,t);")
# luzes de jantar: penduradas embaixo do cartaz
troca(C,"const LUZ_X = [300, 450, 600];","const LUZ_X = [296, 424, 590];")
troca(C,"function drawLuzPendente(ctx,x){\n  ctx.strokeStyle = PAL.tinta; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,40); ctx.stroke();","function drawLuzPendente(ctx,x){\n  const sob = x > 308 && x < 652;\n  ctx.strokeStyle = PAL.tinta; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x,sob ? 55 : 0); ctx.lineTo(x,sob ? 61 : 40); ctx.stroke(); ctx.save(); if (sob) ctx.translate(0,20);")
troca(C,"circ(ctx,x,51,2.4); fs(ctx,'#FFE9A6',1);\n}","circ(ctx,x,51,2.4); fs(ctx,'#FFE9A6',1); ctx.restore();\n}")
# espada fora do numero 1
troca(C,"drawVasoEspada(ctx,x0 + 40,536);","drawVasoEspada(ctx,garagem(g) ? -24 : x0 + 40,536);")
troca(C,"ctx.fillStyle = 'rgba(47,111,181,.35)'; ctx.fillRect(cx - 6,by - 9,12,3);\n","ctx.fillStyle = 'rgba(47,111,181,.35)'; ctx.fillRect(cx - 6,by - 9,12,3); ctx.restore();\n")
# palmeira da Avenida atras do balcao de retirada
troca(C,"PALMEIRA_POS.forEach(q => drawPalmeira(ctx,q[0],q[1],q[2]));","PALMEIRA_POS.forEach((q,i) => { if (te || i) drawPalmeira(ctx,q[0],q[1],q[2]); });")
troca(C,"const s = PLATE_SLOTS[0], x = s.x - 20, y = 270, hop","const x = 790, y = 238, hop")
troca(R,"rr(ctx,x - w/2,f.y - 13,w,26 + (ls.length - 1)*lh,9);","const by = Math.max(f.y,108); rr(ctx,x - w/2,by - 13,w,26 + (ls.length - 1)*lh,9);")
troca(R,"txt(ctx,l,x,f.y + i*lh,f.size,PAL.tinta,'center',FB));","txt(ctx,l,x,by + i*lh,f.size,PAL.tinta,'center',FB));")
troca('26-conversa.js',"const w = Math.max(220, Math.max.apply(null, lin.map(l => c.measureText(l).width)) + 40) + RW;","let w = Math.max(220, Math.max.apply(null, lin.map(l => c.measureText(l).width)) + 40) + RW;\n  if (f.nota){ c.font = 'italic ' + U.nota + 'px ' + FB; w = Math.max(w, c.measureText('(' + f.nota + ')').width + 40 + RW); }")
# A5 almofadas nas emendas do sofa, entre os numeros
troca(C,"[['#E8B43A',-1],['#D9644A',1],['#F4E8D0',-1]].forEach((c,i) => {   // almofadas\n    const py = yTop + 24 + (i * (h - 48) / 2);","[['#E8B43A',-1],['#D9644A',-1]].forEach((c,i) => {   // almofadas\n    const py = seams[i]; if (py == null) return;")
# baloes empilhados a direita da mesa: nao passam do HUD nem da parede da cozinha
troca(HU,"  if (grp.juiceOpen && grp.juicePending > 0){\n    const jx = bx + 4, jy = t.cy + 2;","  const alt = (grp.juiceOpen && grp.juicePending > 0 ? 34 : 0) + (grp.cafeBalao ? 34 : 0) + (grp.doceBalao ? 52 : 0) + (grp.cafeEspBalao ? 34 : 0) + (grp.drinkOpen ? 34 : 0);\n  const y0 = Math.min(t.cy + 2,554 - alt);\n  if (grp.juiceOpen && grp.juicePending > 0){\n    const jx = bx + 4, jy = y0;")
troca(HU,"cy = t.cy + 2 + (grp.juiceOpen","cy = y0 + (grp.juiceOpen",5)
troca(HU,"ctx.save(); ctx.translate(bx + 4,cy + 6); ctx.scale(dp * 1.4,dp * 1.4);","ctx.save(); ctx.translate(Math.min(bx + 4,752 - (w - 8) * 1.4),cy + 6); ctx.scale(dp * 1.4,dp * 1.4);")
# contador da bebida self-service: com 5 ou 6 lugares, a esquerda da mesinha (os coracoes do lugar 1 passam onde ele estava)
troca(C,"ctx.save(); ctx.translate(x+28,y-50); ctx.scale(p,p);","ctx.save(); ctx.translate(x-40,y-12); ctx.scale(p,p);")
troca(C,"ctx.save(); ctx.translate(x+30,y-50); ctx.scale(p,p);","ctx.save(); ctx.translate(x-34,y-12); ctx.scale(p,p);")
troca(HU,"[g.bia, g.dani, g.joca].some(q => q.hands","[g.bia, g.dani, g.joca, g.cami].some(q => q.hands")
troca(HU,"[g.bia, g.dani, g.joca].some(p => p.hands","[g.bia, g.dani, g.joca, g.cami].some(p => p.hands")

# CENARIO-2: a foto da Rosa ao lado do selo da vigilancia
troca(C,"{ samambaia:[630,78,.8], foto:[330,74,.8],","{ samambaia:[630,78,.8], foto:[301,76,.8],")

# E (ideia do usuario, 24/12): dois pares de postezinhos com um pedaco curto de bandeirinhas, na faixa entre a parede e as mesas
a=P[C].index("const BAND_SALAO = {"); b=P[C].index("/* v10.6: o letreiro \"GOOOL!\"")
P[C]=P[C][:a]+"""/* v12.14.4: a festa no salão: dois pares de postezinhos, cada um com um fio curto de bandeirinhas, na faixa entre a parede do fundo e as mesas (nenhuma mesa chega lá) */
const BAND_POSTES = { y:122, alt:36, garagem:[[160,272],[470,582]], industrial:[[150,262],[400,512]], avenida:[[322,434],[470,582]], terraco:[[160,272],[470,582]] };   // y do chão, altura e os pares (x) de cada ponto
function drawPostesFesta(ctx,g,tm,cores){
  const B = BAND_POSTES, y1 = B.y - B.alt + 3;
  B[g.ponto.id].forEach(([x0,x1],k) => {
    [x0,x1].forEach(x => {
      shadowEll(ctx,x,B.y,9,3,0.2);
      rr(ctx,x - 1.8,B.y - B.alt,3.6,B.alt,1.5); fs(ctx,PAL.madeira,1.4);
      rr(ctx,x - 6,B.y - 3,12,4,2); fs(ctx,PAL.madeiraEsc,1.4);
      circ(ctx,x,B.y - B.alt - 1.5,3); fs(ctx,PAL.mostarda,1.4);
    });
    const pt = u => ({ x:x0 + (x1 - x0)*u, y:y1 + 9*4*u*(1 - u) }), n = 6;
    ctx.strokeStyle = PAL.tinta; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let i=0;i<=16;i++){ const p = pt(i/16); i ? ctx.lineTo(p.x,p.y) : ctx.moveTo(p.x,p.y); } ctx.stroke();
    for (let i=0;i<n;i++){
      const p = pt((i + 0.5)/n), sw = RM ? 0 : Math.sin(tm*1.5 + i*0.7 + k*2)*0.12;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(sw);
      ctx.beginPath(); ctx.moveTo(-6,0); ctx.lineTo(6,0); ctx.lineTo(0,12); ctx.closePath(); fs(ctx,cores[(i + k*2) % cores.length],1.5);
      ctx.restore();
    }
  });
}
"""+P[C][b:]
troca(R,"  if (g.evento === 'junina' && !menu) drawBandeirinhasSalao(ctx,g,tm);   // v10.6\n","")
troca(R,"  items.sort((a,c) => a.y - c.y).forEach(it => it.f());\n","  const festa = menu ? null : g.evento === 'junina' ? BAND_JUNINA : !terraco(g) ? null : g.evento === 'jogo' ? BAND_JOGO : g.clima === 'feriado' ? BAND_FERIADO : null;\n  if (festa) items.push({ y:BAND_POSTES.y, f:() => drawPostesFesta(ctx,g,g.evento ? tm : 0,festa) });\n  items.sort((a,c) => a.y - c.y).forEach(it => it.f());\n")

# os 5 toques no músico e no trio acompanham o lugar novo (achado ao juntar os consertos)
troca('10-constantes.js',"  musico:{ x:186, lx:16, y0:440, y1:528 },","  musico:{ x:250, lx:16, y0:440, y1:528 },")
troca('10-constantes.js',"  trio:{ lx:14, y0:464, y1:534 },","  trio:{ lx:14, y0:328, y1:398 },")
troca('16-jogo.js',"E.trio.y0, E.trio.y1, 534));","E.trio.y0, E.trio.y1, E.trio.y1));")
# movimento reduzido (HUD-8, CENARIO-6): o que pulsava fica aceso e parado
DB='20-desenho-base.js'
troca(C,"0.55 + 0.4*Math.sin(t*8)","0.55 + (RM ? 0 : 0.4*Math.sin(t*8))",6); troca(C,"0.55 + 0.4 * Math.sin(t * 8)","0.55 + (RM ? 0 : 0.4 * Math.sin(t * 8))")
troca(C,"0.35 + 0.3*Math.sin(t*6 + i)","0.35 + (RM ? 0.25 : 0.3*Math.sin(t*6 + i))",2)
troca(DB,"o.handUp ? -52 + Math.sin((o.t||0)*9) * 4 : -17","o.handUp ? -52 + (RM ? 0 : Math.sin((o.t||0)*9) * 4) : -17")
troca(DB,"o.wave ? Math.sin((o.t||0)*8) * 5 : 0","o.wave && !RM ? Math.sin((o.t||0)*8) * 5 : 0")
troca(HU,"last && Math.floor(tm*6)%2 ? '#ff9a8d'","last && !RM && Math.floor(tm*6)%2 ? '#ff9a8d'")
troca(R,"(0.35+0.25*Math.sin(tm*6))","(RM ? 0.6 : 0.35+0.25*Math.sin(tm*6))")
troca(C,"(jogo && RM ? 6 : Math.sin(tm*1.7)*12)","(RM ? 6 : Math.sin(tm*1.7)*12)"); troca(C,"(jogo && RM ? 4 : Math.sin(tm*2.3)*8)","(RM ? 4 : Math.sin(tm*2.3)*8)")
troca(C,"3.5 + (Math.sin(tm*4) > 0 ? 0.6 : 0)","3.5 + (!RM && Math.sin(tm*4) > 0 ? 0.6 : 0)")
# CENARIO-5: o "v" verde nos pratos finos sem carne
troca(DB,"if (pr && pr.fino){ drawFino(ctx,k,av); return; }","if (pr && pr.fino){ drawFino(ctx,k,av); if (pr.veg) drawVegSelo(ctx, pr.vegano); return; }")
# a casa da Cami: o vão livre mais perto da pia na fileira de baixo (nenhum ponto fixo serve a todo salão; achado ao juntar os consertos)
troca('15-dani.js',"  get home(){ return this.quem === 'cami' ? CAMI_HOME :","  get home(){ return this.quem === 'cami' ? camiCasa(this.g) :")
troca('15-dani.js',"const DANI_HOME = {","/* v12.14.4: a Cami espera no 1º destes vãos que nenhuma mesa de baixo ocupa (com o salão no máximo, no CAMI_HOME) */\nconst CAMI_VAOS = [590,540,500,450,410,360,300,250,200];\nfunction camiCasa(g){\n  if (g.camiCasa && g.camiCasa.de === g.tables) return g.camiCasa;\n  const x = CAMI_VAOS.find(x => !(g.tables || []).some(t => t.cy > 330 && Math.abs(t.cx - x) < t.hx + 16));\n  return g.camiCasa = { x:x || CAMI_HOME.x, y:CAMI_HOME.y, de:g.tables };\n}\nconst DANI_HOME = {")
# a refeição completa (Terraço): as 4 marcas numa plaquinha em cima dos corações, só depois do pedido (opção A do usuário, 24/12)
S2='22-salao-hud.js'
troca(S2,"/* v10, a trilha dos tempos (a refeição completa, sem texto): 4 marcas sob os corações,","""/* v12.14.4: o x da plaquinha dos tempos: em cima da mesa; perto do balcão de drinks, ao lado dele (sem encostar na plaquinha da mesa vizinha) */
function trilhaX(g,t){
  const lado = STATIONS.drinks.rect.x - 41;
  if (!g.anselmoAtivo || t.cy > 330 || t.cx <= lado) return t.cx;
  const viz = Math.max(0, ...g.tables.filter(o => o !== t && o.cy < 330 && o.cx < t.cx).map(o => o.cx));
  return Math.min(t.cx, Math.max(lado, viz + 74));
}
/* v10, a trilha dos tempos (a refeição completa, sem texto): 4 marcas numa plaquinha em cima dos corações (v12.14.4), só depois do pedido,""")
troca(S2,"  const ms = tempoMarcas(grp);\n  if (!ms) return;\n","  const ms = tempoMarcas(grp);\n  if (!ms || grp.state === 'reading' || grp.state === 'wantOrder') return;\n  rr(ctx,x - 35,y - 9.5,70,19,9); fs(ctx,'#FBFAF5',1.6);\n")
troca(S2,"if (grp.tempos) drawTempoTrilha(ctx,grp,t.cx,t.cy-54,tm);","if (grp.tempos) drawTempoTrilha(ctx,grp,trilhaX(g,t),t.cy-88,tm);")
# a plaquinha larga de VIP (exigente, crítico, Bráulio) não cobre o 1º coração
troca(S2,"if (grp.vipAberto) drawVipBadge(ctx,t.cx-60,t.cy-70,tm,vipPlaca(grp));","if (grp.vipAberto){ const pl = vipPlaca(grp); ctx.save(); ctx.translate(t.cx - (pl ? 66 : 60),t.cy-70); if (pl) ctx.scale(0.86,0.86); drawVipBadge(ctx,0,0,tm,pl); ctx.restore(); }")
# o lustre no vão entre as mesas de cima: não fica atrás dos corações nem da plaquinha
troca('21-cenario.js',"const LUXO_LUSTRE = { x:390, y:136 };","""const LUXO_LUSTRE = { x:390, y:136 };
/* v12.14.4: o lustre pende no 1º destes vãos que nenhuma mesa de cima ocupa (sem vão, no lugar de sempre) */
const LUSTRE_VAOS = [390,380,400,370,410,360,420,350,430,340,330,320,310];
function lustreX(g){ return LUSTRE_VAOS.find(x => !(g.tables || []).some(t => t.cy < 330 && Math.abs(t.cx - x) < 68)) || LUXO_LUSTRE.x; }""")
troca('23-render.js',"drawLustre(ctx,LUXO_LUSTRE.x,LUXO_LUSTRE.y,tm)","drawLustre(ctx,lustreX(g),LUXO_LUSTRE.y,tm)")
