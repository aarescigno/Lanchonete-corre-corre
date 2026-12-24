exec(open('p_texto.py').read())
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
troca(R,"if (g.evento === 'junina' && !menu) drawBandeirinhasSalao(ctx,g,tm);","if (g.evento === 'junina' && !menu) drawBandeirinhasSalao(ctx,g,tm); else if (terraco(g) && !menu && (g.evento === 'jogo' || g.clima === 'feriado')) drawBandeirinhasSalao(ctx,g,g.evento ? tm : 0,g.evento ? BAND_JOGO : BAND_FERIADO);")
# I1/N6/N2/T8: fios do salao da lousa (ou adega) ate a mesinha, com vao no lustre
troca(C,"function drawBandeirinhasSalao(ctx,g,tm){\n  const A = g.ponto.area, x0 = BAND_SALAO.x0, x1 = BAND_SALAO.x1;","function drawBandeirinhasSalao(ctx,g,tm,cores){\n  cores = cores || BAND_JUNINA;\n  const A = g.ponto.area, x0 = decorOn(g,'giz') || decorOn(g,'vinhos') ? 89 : BAND_SALAO.x0, x1 = STATIONS.marmj.rect.x - 1, vao = decorOn(g,'lustre') ? [LUXO_LUSTRE.x - 36,LUXO_LUSTRE.x + 36] : null;")
troca(C,"    ctx.strokeStyle = PAL.tinta; ctx.lineWidth = 1.6; ctx.beginPath();\n    for (let i=0;i<=30;i++){ const p = pt(i/30); i ? ctx.lineTo(p.x,p.y) : ctx.moveTo(p.x,p.y); } ctx.stroke();","    ctx.strokeStyle = PAL.tinta; ctx.lineWidth = 1.6; ctx.beginPath();\n    let pena = false; for (let i=0;i<=90;i++){ const p = pt(i/90); if (vao && p.x > vao[0] && p.x < vao[1]){ pena = false; continue; } pena ? ctx.lineTo(p.x,p.y) : ctx.moveTo(p.x,p.y); pena = true; } ctx.stroke();")
troca(C,"      const p = pt((i + 0.5)/n), sw = RM ? 0 : Math.sin(tm*1.5 + i*0.7 + off)*0.12;\n","      const p = pt((i + 0.5)/n), sw = RM ? 0 : Math.sin(tm*1.5 + i*0.7 + off)*0.12;\n      if (vao && p.x > vao[0] - 6 && p.x < vao[1] + 6) continue;\n")
troca(C,"fs(ctx,BAND_JUNINA[(i*2 + off) % BAND_JUNINA.length],1.5);","fs(ctx,cores[(i*2 + off) % cores.length],1.5);")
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
troca(C,"const LUZ_X = [300, 450, 600];","const LUZ_X = [296, 371, 590];")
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
