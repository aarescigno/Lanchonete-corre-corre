/* ============================================================
   MESAS E CLIENTES
   ============================================================ */
/* v10.7: o jogo de mesas: da cadeira acolchoada (mv 2 em diante) em almofada no assento e no encosto, e, no mármore (mv 4), cadeira de veludo
   (cor escura da cadeira, com botões e pregos dourados) */
function drawAlmofada(ctx,x,y,c,mv,plast,estof){
  const veludo = mv >= 4, cor = veludo ? mixCor(c.d,'#2A0F2E',0.45) : mixCor(c.c,'#FFFFFF',0.32);
  const bx = x - (estof ? 11 : plast ? 10 : 12), by = estof ? y - 35 : plast ? y - 30 : y - 29, bw = estof ? 22 : plast ? 20 : 24, bh = estof ? 28 : plast ? 19 : 21;
  rr(ctx,bx,by,bw,bh,6); fs(ctx,cor,1.6);
  ell(ctx,x,y - 0.5,veludo ? 15 : 14,4.8); fs(ctx,cor,1.6);
  if (veludo){
    ctx.fillStyle = '#E8C46A'; [[0.3,0.3],[0.7,0.3],[0.5,0.62]].forEach(p => { circ(ctx,bx + bw * p[0],by + bh * p[1],1.5); ctx.fill(); });
    ctx.strokeStyle = 'rgba(232,196,106,.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx + 3,by + bh - 3); ctx.lineTo(bx + bw - 3,by + bh - 3); ctx.stroke();
  } else { ctx.strokeStyle = 'rgba(34,32,28,.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx + bw / 2,by + 3); ctx.lineTo(bx + bw / 2,by + bh - 3); ctx.stroke(); }
}
function drawChair(ctx,x,y,ci,front,plast,estof,mv){
  drawChairBase(ctx,x,y,ci,front,plast,estof);
  if (mv >= 2) drawAlmofada(ctx,x,y,CHAIRS[ci],mv,plast,estof);
}
function drawChairBase(ctx,x,y,ci,front,plast,estof){
  const c = CHAIRS[ci];
  if (estof){
    // v10, Terraço Suíça: cadeira estofada de encosto alto, na cor da cadeira, com pregos dourados e pés de madeira escura
    ctx.strokeStyle = '#2B1A10'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(x-12,y+3); ctx.lineTo(x-13,y+12); ctx.moveTo(x+12,y+3); ctx.lineTo(x+13,y+12); ctx.stroke();
    rr(ctx,x-16,y-40,32,42,9); fs(ctx,c.c,2.5);
    ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(x-12,y-36,4,26);
    ctx.save(); ctx.strokeStyle = TE_OURO_CL; ctx.lineWidth = 1.6; ctx.setLineDash([1.2,4]); rr(ctx,x-12,y-36,24,34,6); ctx.stroke(); ctx.restore();
    ell(ctx,x,y+2,18,6); fs(ctx,c.d,2.2);
    return;
  }
  if (plast){
    // cadeira de plástico de bar (Garagem, v7.4): pernas da mesma cor, abertas, e encosto de aro com frisos
    // verticais vazados, que abre para cima
    ctx.strokeStyle = c.d; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(x-11,y+2); ctx.lineTo(x-15,y+13); ctx.moveTo(x+11,y+2); ctx.lineTo(x+15,y+13); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x-13,y); ctx.lineTo(x-17,y-26); ctx.quadraticCurveTo(x,y-40,x+17,y-26); ctx.lineTo(x+13,y); ctx.closePath(); fs(ctx,c.c,2.5);
    ctx.fillStyle = c.d;
    [-1,0,1].forEach(i => { ctx.beginPath(); ctx.moveTo(x+i*7-1.6,y-4); ctx.lineTo(x+i*9-2.2,y-26+Math.abs(i)*2); ctx.lineTo(x+i*9+2.2,y-26+Math.abs(i)*2); ctx.lineTo(x+i*7+1.6,y-4); ctx.closePath(); ctx.fill(); });
    ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(x-14,y-26,2.5,18);
    ell(ctx,x,y+2,18,6); fs(ctx,c.d,2.2);
    return;
  }
  ctx.strokeStyle = PAL.cromoEsc; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x-12,y+3); ctx.lineTo(x-13,y+12); ctx.moveTo(x+12,y+3); ctx.lineTo(x+13,y+12); ctx.stroke();
  rr(ctx,x-17,y-34,34,36,7); fs(ctx,c.c,2.5);
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(x-13,y-30,4,24);
  ell(ctx,x,y+2,18,6); fs(ctx,c.d,2.2);
}

/* v10.7: o jogo de mesas fora da Garagem (as mesas retangulares): madeira clara (mv 1 e 2), toalha de linho (3) ou mármore (4); fora do Terraço,
   o tampo de formica some; (a madeira escura do Terraço já é madeira: só o linho e o mármore mudam) */
function drawMesaLuxo(ctx,t,open,mv,te){
  const hw = t.hx - 4;
  if (mv === 3){
    rr(ctx,t.cx-hw,t.cy-15,hw*2,36,9); fs(ctx,'#CFC9BB',2.6);
    drawToalha(ctx,t.cx - hw,t.cy,hw * 2,true);
    drawToalhaEnfeites(ctx,t.cx,t.cy,hw);
    return;
  }
  const mar = mv >= 4;
  rr(ctx,t.cx-hw,t.cy-15,hw*2,36,9); fs(ctx,mar ? '#BDB6AA' : '#7A4B22',2.6);
  rr(ctx,t.cx-hw,t.cy-18,hw*2,34,9); fs(ctx,mar ? (open ? '#F4F1EC' : '#CFCBC4') : (open ? '#C99A5B' : '#A98558'),2.6);
  rr(ctx,t.cx-hw+4,t.cy-14,hw*2-8,26,6); fs(ctx,mar ? (open ? '#ECE8E1' : '#C4C0B9') : (open ? '#B98749' : '#9A774C'),1.6);
  if (mar){
    ctx.strokeStyle = 'rgba(120,125,140,.35)'; ctx.lineWidth = 1.1;
    [[-0.7,-8,-0.2,-2,0.3,-9,0.8,-3],[-0.5,6,0,0,0.5,8,0.9,2]].forEach(v => { ctx.beginPath(); ctx.moveTo(t.cx + v[0] * hw,t.cy + v[1]); ctx.bezierCurveTo(t.cx + v[2] * hw,t.cy + v[3],t.cx + v[4] * hw,t.cy + v[5],t.cx + v[6] * hw,t.cy + v[7]); ctx.stroke(); });
    ctx.strokeStyle = TE_OURO; ctx.lineWidth = 1.4; rr(ctx,t.cx-hw+2,t.cy-16,hw*2-4,30,8); ctx.stroke();
    drawToalhaEnfeites(ctx,t.cx,t.cy,hw,!!t.toalha);   // v11.16.1: a mesa com o enfeite do ponto troca a florzinha por ele
  } else {
    ctx.strokeStyle = 'rgba(90,50,20,.28)'; ctx.lineWidth = 1.1;
    [-6,0,6].forEach(dy => { ctx.beginPath(); ctx.moveTo(t.cx-hw+9,t.cy-1+dy); ctx.quadraticCurveTo(t.cx,t.cy-3+dy,t.cx+hw-9,t.cy-1+dy); ctx.stroke(); });
  }
  ctx.fillStyle = 'rgba(255,255,255,.22)'; rr(ctx,t.cx-hw+8,t.cy-11,hw*2-30,4,2); ctx.fill();
}
function drawTableBody(ctx,t,open,g,tm){
  const hw = t.hx - 4, mv = movelNivel(g);
  shadowEll(ctx,t.cx,t.cy+24,hw+8,12,0.2);
  if (!garagem(g) && (terraco(g) ? mv >= 3 : mv >= 1)){   // v10.7: o jogo de mesas
    drawMesaLuxo(ctx,t,open,mv,terraco(g));
    if (open) drawBrilhoLuminaria(ctx,g,t,hw);
    drawEnfeiteMesa(ctx,g,t,tm);
    if (t.id === '') return;
    circ(ctx,t.cx-hw+14,t.cy-1,8.5); fs(ctx,terraco(g) ? TE_OURO_CL : '#fff',2);
    txt(ctx,String(t.id),t.cx-hw+14,t.cy,12,PAL.tinta,'center',FD);
    return;
  }
  if (garagem(g)){
    // mesa quadrada de plástico de bar (Garagem, v7.4): cantos chanfrados, furo do guarda-sol no meio e pernas
    // que afinam para baixo. A mesa de 4 são 2 mesas quadradas juntas, como no bar
    const n = t.seats === 4 ? 2 : 1, w = hw * 2 / n, top = mv >= 4 ? (open ? '#F4F1EC' : '#cfcbc4') : mv >= 1 ? (open ? '#C99A5B' : '#a98558') : open ? '#F7F4EB' : '#d6d2c8', side = mv >= 4 ? '#BDB6AA' : mv >= 1 ? '#8F6535' : open ? '#D3CCBB' : '#b9b4a8';   // v10.7: madeira e mármore
    const leg = (x, y0, y1, d) => { ctx.beginPath(); ctx.moveTo(x-4*d,y0); ctx.lineTo(x+4*d,y0); ctx.lineTo(x+2,y1); ctx.lineTo(x-2,y1); ctx.closePath(); fs(ctx,side,2); };
    const oct = (x, y, ww, h, c) => { ctx.beginPath(); ctx.moveTo(x+c,y); ctx.lineTo(x+ww-c,y); ctx.lineTo(x+ww,y+c*0.6); ctx.lineTo(x+ww,y+h-c*0.6); ctx.lineTo(x+ww-c,y+h); ctx.lineTo(x+c,y+h); ctx.lineTo(x,y+h-c*0.6); ctx.lineTo(x,y+c*0.6); ctx.closePath(); };
    for (let k=0;k<n;k++){
      const x0 = t.cx - hw + k*w;
      leg(x0+9,t.cy+8,t.cy+22,0.8); leg(x0+w-9,t.cy+8,t.cy+22,0.8);       // pernas de trás
      oct(x0,t.cy-14,w,30,8); fs(ctx,side,2.6);                              // espessura do tampo
      leg(x0+7,t.cy+14,t.cy+32,1); leg(x0+w-7,t.cy+14,t.cy+32,1);          // pernas da frente
      oct(x0,t.cy-18,w,30,8); fs(ctx,top,2.6);                               // tampo
      ctx.strokeStyle = 'rgba(34,32,28,.12)'; ctx.lineWidth = 1.2; oct(x0+5,t.cy-14,w-10,22,5); ctx.stroke();
      if (mv === 3) drawToalha(ctx,x0,t.cy,w,true);   // v10.7: o linho cobre todas as mesas, no lugar da xadrez; no mármore, sem toalha
      else if (t.toalha && mv < 4) drawToalha(ctx,x0,t.cy,w);
      else if (mv >= 4){ ctx.strokeStyle = 'rgba(120,125,140,.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0+8,t.cy-10); ctx.bezierCurveTo(x0+w*0.4,t.cy-2,x0+w*0.6,t.cy-12,x0+w-8,t.cy-4); ctx.stroke(); ctx.strokeStyle = TE_OURO; ctx.lineWidth = 1.2; oct(x0+2,t.cy-16,w-4,26,6); ctx.stroke(); }
      else if (mv >= 1){ ctx.strokeStyle = 'rgba(90,50,20,.28)'; ctx.lineWidth = 1; [-5,2].forEach(dy => { ctx.beginPath(); ctx.moveTo(x0+8,t.cy-6+dy); ctx.quadraticCurveTo(x0+w/2,t.cy-8+dy,x0+w-8,t.cy-6+dy); ctx.stroke(); }); }
      else { ell(ctx,x0+w/2,t.cy-3,3,1.8); ctx.fillStyle = 'rgba(34,32,28,.35)'; ctx.fill(); }
    }
    if ((t.toalha && mv < 4) || mv >= 3) drawToalhaEnfeites(ctx,t.cx,t.cy,hw);
    if (t.id === '') return;   // mesa no estoque do editor (v8.3.5): sem número
    circ(ctx,t.cx-hw+14,t.cy-1,8.5); fs(ctx,PAL.mostarda,2);
    txt(ctx,String(t.id),t.cx-hw+14,t.cy,12,PAL.tinta,'center',FD);
    return;
  }
  if (terraco(g)){   // v10: mesa de madeira escura, com o veio, a borda mais escura e a plaquinha dourada do número
    rr(ctx,t.cx-hw,t.cy-15,hw*2,36,9); fs(ctx,'#2B1A10',2.6);
    rr(ctx,t.cx-hw,t.cy-18,hw*2,34,9); fs(ctx,open ? '#6A4630' : '#8A7B70',2.6);
    rr(ctx,t.cx-hw+4,t.cy-14,hw*2-8,26,6); fs(ctx,open ? '#5A3A26' : '#7A6C62',1.8);
    ctx.strokeStyle = 'rgba(255,225,180,.12)'; ctx.lineWidth = 1.2;
    [-7,0,7].forEach(dy => { ctx.beginPath(); ctx.moveTo(t.cx-hw+10,t.cy-1+dy); ctx.quadraticCurveTo(t.cx,t.cy-4+dy,t.cx+hw-10,t.cy-1+dy); ctx.stroke(); });
    ctx.fillStyle = 'rgba(255,255,255,.14)'; rr(ctx,t.cx-hw+8,t.cy-11,hw*2-30,4,2); ctx.fill();
    if (open) drawBrilhoLuminaria(ctx,g,t,hw);
    drawEnfeiteMesa(ctx,g,t,tm);
    if (t.id === '') return;
    circ(ctx,t.cx-hw+14,t.cy-1,8.5); fs(ctx,TE_OURO_CL,2);
    txt(ctx,String(t.id),t.cx-hw+14,t.cy,12,PAL.tinta,'center',FD);
    return;
  }
  rr(ctx,t.cx-hw,t.cy-15,hw*2,36,9); fs(ctx,'#A8321F',2.6);
  rr(ctx,t.cx-hw,t.cy-18,hw*2,34,9); fs(ctx,open ? PAL.cromo : '#aeb4ba',2.6);
  rr(ctx,t.cx-hw+4,t.cy-14,hw*2-8,26,6); fs(ctx,open ? PAL.formica : '#b7867e',2);
  ctx.fillStyle = 'rgba(255,255,255,.22)'; rr(ctx,t.cx-hw+8,t.cy-11,hw*2-30,5,2.5); ctx.fill();
  if (open) drawBrilhoLuminaria(ctx,g,t,hw);
  drawEnfeiteMesa(ctx,g,t,tm);
  // plaquinha do número
  if (t.id === '') return;
  circ(ctx,t.cx-hw+14,t.cy-1,8.5); fs(ctx,'#fff',2);
  txt(ctx,String(t.id),t.cx-hw+14,t.cy,12,PAL.tinta,'center',FD);
}

/* toalha xadrez (v8.6.5, aba Decoração): por cima do tampo da mesa quadrada (x0 é a borda esquerda, w a largura),
   com a aba da frente caindo em ondas */
function drawToalha(ctx,x0,cy,w,linho){
  const a = x0 - 3, b = x0 + w + 3, y0 = cy - 20, y1 = cy + 12, yb = cy + 19;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(a+5,y0); ctx.lineTo(b-5,y0); ctx.quadraticCurveTo(b,y0,b,y0+5); ctx.lineTo(b+1,yb-3);
  const n = 4, d = (b - a + 2) / n;
  for (let i=0;i<n;i++){ const xa = b + 1 - i*d; ctx.quadraticCurveTo(xa - d/2,yb + (i % 2 ? 3 : -1),xa - d,yb - (i === n-1 ? 3 : 0)); }
  ctx.lineTo(a,y0+5); ctx.quadraticCurveTo(a,y0,a+5,y0); ctx.closePath();
  ctx.fillStyle = linho ? '#FFFFFF' : '#FFFDF7'; ctx.fill();
  ctx.save(); ctx.clip();
  const q = 7;
  if (linho){   // v10.7: a toalha de linho, branca, com a barra azul-clara perto da borda e o brilho do tecido
    ctx.fillStyle = 'rgba(140,170,200,.45)'; ctx.fillRect(a,y1 - 2,b - a + 2,2.4); ctx.fillRect(a,y0 + 3,b - a + 2,1.6);
    ctx.fillStyle = 'rgba(190,205,225,.35)'; for (let x = a + 6; x < b; x += 11) ctx.fillRect(x,y0 + 6,1,y1 - y0 - 10);
  } else {
    ctx.fillStyle = 'rgba(200,60,50,.55)';
    for (let x = a; x < b + 2; x += q*2) ctx.fillRect(x,y0,q,yb - y0 + 4);
    for (let y = y0; y < yb + 4; y += q*2) ctx.fillRect(a,y,b - a + 2,q);
  }
  ctx.fillStyle = 'rgba(34,32,28,.12)'; ctx.fillRect(a,y1,b - a + 2,yb - y1 + 4);   // a aba da frente, na sombra
  ctx.restore();
  ctx.strokeStyle = PAL.tinta; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(34,32,28,.3)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a+1,y1); ctx.lineTo(b+1,y1); ctx.stroke();
  ctx.restore();
}
/* na mesa com toalha: o porta-guardanapo no canto de trás, à direita, e a florzinha num copinho, no meio de trás */
function drawToalhaEnfeites(ctx,cx,cy,hw,semFlor){
  const px = cx + hw - 13, py = cy - 13;
  ctx.beginPath(); ctx.moveTo(px-6,py); ctx.lineTo(px-4,py-10); ctx.lineTo(px+4,py-10); ctx.lineTo(px+6,py); ctx.closePath(); fs(ctx,'#fff',1.4);
  rr(ctx,px-7,py-6,14,7,1.5); fs(ctx,PAL.cromo,1.6);
  if (semFlor) return;   // v11.16.1: no mármore, a mesa com o enfeite do ponto não leva a florzinha
  const fx = cx + (hw > 60 ? -hw*0.15 : 4), fy = cy - 13;
  ctx.strokeStyle = '#3E8A47'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(fx,fy-4); ctx.quadraticCurveTo(fx-2,fy-12,fx+1,fy-18); ctx.stroke();
  ell(ctx,fx+3,fy-11,3,1.5); ctx.fillStyle = '#4E9F52'; ctx.fill();
  for (let i=0;i<5;i++){ const a = i*TAU/5; ell(ctx,fx+1+Math.cos(a)*3,fy-19+Math.sin(a)*3,2.4,2.4); ctx.fillStyle = '#F7F4EB'; ctx.fill(); }
  circ(ctx,fx+1,fy-19,1.8); fs(ctx,PAL.mostarda,1);
  rr(ctx,fx-4,fy-6,8,8,2); ctx.fillStyle = 'rgba(191,227,242,.8)'; ctx.fill(); ctx.strokeStyle = PAL.tinta; ctx.lineWidth = 1.4; ctx.stroke();
}
/* v11.16.1: o brilho quente da luminária no tampo da mesa aberta (no lugar do cone de luz que descia até o chão) */
function drawBrilhoLuminaria(ctx,g,t,hw){
  if (!decorOn(g,'luminaria') || edDesenho) return;
  ell(ctx,t.cx,t.cy - 2,hw * 0.62,8); ctx.fillStyle = 'rgba(255,233,166,.18)'; ctx.fill();
}
/* v11.16.1: o enfeite da mesa por ponto (o upgrade 'toalha', t.toalha): fora da Garagem, um enfeite pequeno no meio de trás do tampo, onde fica a
   florzinha da toalha: a violeta na área industrial, o galheteiro na Avenida e a vela no Terraço (na noite da estrela, só a vela da noite). No linho, nada */
function drawEnfeiteMesa(ctx,g,t,tm){
  if (garagem(g) || !t.toalha || movelNivel(g) === 3) return;
  const hw = t.hx - 4, x = t.cx + (hw > 60 ? -hw * 0.15 : 4), y = t.cy - 13, id = g.ponto.id;
  if (id === 'industrial') drawVioletaVaso(ctx,x,y,0.75,1);
  else if (id === 'avenida'){
    rr(ctx,x-8,y-2,16,3,1.5); fs(ctx,PAL.cromo,1.4);
    ctx.strokeStyle = PAL.tinta; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x,y-2); ctx.lineTo(x,y-18); ctx.stroke();
    circ(ctx,x,y-19,2); ctx.stroke();
    rr(ctx,x-7,y-13,6,12,2.5); fs(ctx,'rgba(196,170,60,.85)',1.4);
    rr(ctx,x+1,y-13,6,12,2.5); fs(ctx,'rgba(150,40,50,.75)',1.4);
    rr(ctx,x-5.5,y-17,3,4,1); fs(ctx,'#9CA2A8',1.2);
    rr(ctx,x+2.5,y-17,3,4,1); fs(ctx,'#9CA2A8',1.2);
  } else if (id === 'terraco' && !g.noite){
    circ(ctx,x,y-9,7); ctx.fillStyle = 'rgba(255,214,120,.18)'; ctx.fill();
    rr(ctx,x-5,y-9,10,10,2.5); fs(ctx,'rgba(220,235,245,.55)',1.4);
    rr(ctx,x-3.4,y-6,6.8,6,1.2); fs(ctx,'#FFF6DA',1.2);
    const f = RM ? 0 : Math.sin((tm || 0) * 9 + x) * 0.9;
    ctx.save(); ctx.translate(x,y - 0.7); ctx.scale(0.6,0.6);
    ctx.beginPath(); ctx.moveTo(-2.4,-9.6); ctx.quadraticCurveTo(f - 3,-14,f,-18.4); ctx.quadraticCurveTo(f + 3,-14,2.4,-9.6); ctx.closePath(); fs(ctx,'#F7B33C',1.3);
    ctx.restore();
  }
}
/* v9.6: avental vinho pequeno (a mesa é da Cami): babador com bolsinho e a tira do pescoço */
function drawAventalCami(ctx,x,y){
  ctx.beginPath(); ctx.moveTo(x-4,y-9); ctx.quadraticCurveTo(x,y-14,x+4,y-9); ctx.strokeStyle = '#5E1428'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x-4,y-9); ctx.lineTo(x+4,y-9); ctx.lineTo(x+7,y+6); ctx.lineTo(x-7,y+6); ctx.closePath(); fs(ctx,'#8A1F3D',1.8);
  rr(ctx,x-3.5,y,7,4.2,1.2); fs(ctx,'#B4405E',1);
}
function drawTable(ctx,g,t,tm,menu){
  const open = t.open || menu;
  const grp = t.group;
  const seats = seatPositions(t);
  const seatedGroup = grp && grp.seated;
  const showPpl = seatedGroup;
  if (!open){
    drawTableBody(ctx,t,false,g,tm);
    ctx.save(); ctx.translate(t.cx,t.cy+4); ctx.rotate(-0.08);
    rr(ctx,-34,-14,68,28,5); fs(ctx,'#FFF3C9',2.5);
    txt(ctx,'Fechado',0,0,16,PAL.perigo,'center',FD);
    ctx.restore();
    return;
  }
  if (grp && grp.seated) drawMoodRing(ctx,grp.hearts,t.cx,t.cy+66,t.hx+2,10,tm);
  // cadeiras e pessoas de trás
  const plast = garagem(g), estof = terraco(g), mv = movelNivel(g);
  seats.forEach((s,i) => { if (!s.front) drawChair(ctx,s.x,s.y,t.color,false,plast,estof,mv); });
  if (showPpl) seats.forEach((s,i) => { if (!s.front && i < grp.people.length) drawSeatPerson(ctx,g,grp,i,s,tm); });
  drawTableBody(ctx,t,true,g,tm);
  if (g && g.up && g.up.cardMesa && !t.dirty && (!grp || grp.state === 'toTable' || grp.state === 'reading' || grp.state === 'wantOrder')){   // v12.13.1: o cardapinho em pé no centro do tampo (some quando o pedido é anotado, volta com a mesa limpa)
    const cx = t.cx, cy = t.cy + 3;
    ctx.beginPath(); ctx.moveTo(cx-4,cy+5); ctx.lineTo(cx+4,cy+5); ctx.lineTo(cx,cy-5); ctx.closePath(); fs(ctx,PAL.creme,1.4);
  }
  if (grp && grp.critico && grp.caderno > 0 && grp.seated && seats[0]) drawCaderno(ctx,seats[0].x + 13,seats[0].y - 4,tm,RM,1.8);   // v10.9: a pista do crítico (v12.13.4: maior e mais baixo, abaixo do rosto)
  if (g.noite && !menu && t.open) drawVela(ctx,t.cx + (t.hx > 60 ? 0 : 4),t.cy - 14,tm,RM);   // v10.10: a vela de cada mesa aberta na noite da estrela
  if (t.cami && (menu || g.camiMesasOn)) drawAventalCami(ctx,t.cx + t.hx - 22,t.cy - 4);   // v9.6: o avental vinho da Cami no tampo
  // toalhinha da comanda (do pedido até o grupo sair)
  if (grp && grp.cmd >= 0 && grp.seated){
    const hw = t.hx - 4, mx = t.cx - hw + 28, mw = (t.cx + hw - 3) - mx;
    rr(ctx,mx,t.cy-9,mw,22,5); fs(ctx,CMD[grp.cmd].c,2);
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 1.2; rr(ctx,mx+3,t.cy-6,mw-6,16,3); ctx.stroke();
  }
  // louça na mesa
  if (grp && (grp.state === 'eating' || grp.state === 'wantBill')){
    const n = grp.size, hw = t.hx - 4;
    for (let i=0;i<n;i++){
      const px = t.cx - hw + 36 + (i+0.5) * ((hw*2 - 46) / n);
      const ent = grp.tempos && !grp.principalDado;   // v10: na refeição completa, a entrada na mesa e depois o principal
      drawDish(ctx, ent ? (grp.extras[i] || grp.dishes[i]) : grp.dishes[i], px, t.cy + 3, 0.52, grp.state === 'wantBill', !ent && grp.carnes && grp.carnes[i], undefined, grp.rosa && i === 0 && !ent);   // v10.8: o Prato da Rosa na mesa
    }
  }
  if (t.dirty){
    const hw = t.hx - 4;
    for (let i=0;i<Math.min(4,t.dirtyN);i++){
      const px = t.cx - hw + 38 + i*((hw*2-48)/Math.max(1,Math.min(4,t.dirtyN)));
      drawDish(ctx,'pf',px,t.cy+3,0.52,true);
    }
    ctx.fillStyle = '#fff'; ell(ctx,t.cx+hw-10,t.cy+3,5,3); fs(ctx,'#fff',1.5);
  }
  seats.forEach((s,i) => { if (s.front) drawChair(ctx,s.x,s.y,t.color,true,plast,estof,mv); });
  if (showPpl) seats.forEach((s,i) => { if (s.front && i < grp.people.length) drawSeatPerson(ctx,g,grp,i,s,tm); });
}
function drawSeatPerson(ctx,g,grp,i,s,tm){
  const eating = grp.state === 'eating';
  drawPerson(ctx,grp.people[i],s.x,s.y,{
    sit:true, back:s.front, pernas:s.front, mood:grp.mood, shirt:CHAIRS[grp.color].c,
    handUp: grp.state === 'wantOrder' && i === 0, t:tm,
    bob: eating && !RM ? Math.sin(tm*6 + i*1.7) * 1.2 : 0
  });
}

function drawBubble(ctx,x,y,r,fill){
  ctx.beginPath(); ctx.moveTo(x-r*0.75,y+r*0.35); ctx.lineTo(x-r*0.95,y+r*1.35); ctx.lineTo(x-r*0.1,y+r*0.85); ctx.closePath(); fs(ctx,fill,2.4);
  circ(ctx,x,y,r); fs(ctx,fill,2.6);
}
/* "aguardando mesa" (v7.1): balãozinho com mesa e relógio ao lado dos corações de quem está na fila sem
   mesa que sirva (a paciência corre mais devagar). No piso de 1 coração, o relógio fica azul e para */
function drawWaitBadge(ctx,x,y,tm,piso){
  ctx.save(); ctx.translate(x,y);
  drawBubble(ctx,0,0,12,'#fff');
  drawIcon(ctx,'table',-2,3,0.58);
  circ(ctx,6,-5,5.2); fs(ctx,piso ? PAL.faixa : PAL.mostarda,1.6);
  const a = (RM || piso) ? -Math.PI/2 + 1.2 : tm*2.4;
  ctx.strokeStyle = piso ? '#fff' : PAL.tinta; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(6,-5); ctx.lineTo(6 + Math.cos(a)*3.4, -5 + Math.sin(a)*3.4); ctx.moveTo(6,-5); ctx.lineTo(6,-8.2); ctx.stroke();
  ctx.restore();
}
/* v10.3: o desenho da bebida da espera: o coquetel do Terraço é o drink de autor do sabor sorteado (índices 3 a 5 do ícone) */
function bebExtra(g,sabor){ return g.bebida.id === 'coquetel' ? 3 + (sabor || 0) : sabor; }
function drawRing(ctx,x,y,r,frac,col){
  ctx.beginPath(); ctx.arc(x,y,r+4,-Math.PI/2,-Math.PI/2+TAU*clamp(frac,0,1));
  ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.lineCap = 'butt'; ctx.stroke(); ctx.lineCap = 'round';
}
function drawHearts(ctx,grp,x,y,tm,k){
  const n = 5, sp = 15 * (k || 1);   // k: menor (o entregador na fila de retirada, v8.6)
  for (let i=0;i<n;i++){
    const hx = x + (i - 2) * sp;
    if (i < grp.hearts){
      const last = (i === grp.hearts - 1) && grp.patLeft < 2.5 && isFinite(grp.patLeft) && !grp.piso;
      const pulse = last && !RM ? 1 + 0.25*Math.sin(tm*14) : 1;
      heart(ctx,hx,y,6.2*pulse*(k || 1), last && !RM && Math.floor(tm*6)%2 ? '#ff9a8d' : '#E5384A');
    } else heart(ctx,hx,y,5.4*(k || 1),'rgba(255,255,255,.55)','rgba(34,32,28,.45)');
  }
}
/* v12.14.4: o x da plaquinha dos tempos: em cima da mesa; perto do balcão de drinks, ao lado dele (sem encostar na plaquinha da mesa vizinha) */
function trilhaX(g,t){
  const lado = STATIONS.drinks.rect.x - 41;
  if (!g.anselmoAtivo || t.cy > 330 || t.cx <= lado) return t.cx;
  const viz = Math.max(0, ...g.tables.filter(o => o !== t && o.cy < 330 && o.cx < t.cx).map(o => o.cx));
  return Math.min(t.cx, Math.max(lado, viz + 74));
}
/* v10, a trilha dos tempos (a refeição completa, sem texto): 4 marcas numa plaquinha em cima dos corações (v12.14.4), só depois do pedido, na ordem bebida, entrada, principal, sobremesa. Pendente: contorno cinza;
   o que o grupo espera agora: pulsa (parado com prefers-reduced-motion); servido: cheio, verde, amarelo ou vermelho pela nota; o que a casa não serve: um tracinho */
function drawTempoTrilha(ctx,grp,x,y,tm){
  const ms = tempoMarcas(grp);
  if (!ms || grp.state === 'reading' || grp.state === 'wantOrder') return;
  rr(ctx,x - 35,y - 9.5,70,19,9); fs(ctx,'#FBFAF5',1.6);
  ms.forEach((m,i) => {
    const mx = x + (i - 1.5) * 16;
    if (m.est === 'nao'){ ctx.strokeStyle = 'rgba(34,32,28,.55)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx-4,y); ctx.lineTo(mx+4,y); ctx.stroke(); return; }
    const p = m.est === 'vez' && !RM ? 1 + 0.16*Math.sin(tm*8) : 1, cheio = m.est === 'servida', fill = cheio ? PAL[m.cor] : m.est === 'vez' ? '#fff' : 'rgba(255,255,255,.55)';
    ctx.save(); ctx.translate(mx,y); ctx.scale(p,p);
    circ(ctx,0,0,6.4); fs(ctx,fill,cheio ? 1.8 : 1.6);
    if (!cheio){ ctx.strokeStyle = m.est === 'vez' ? PAL.faixa : 'rgba(34,32,28,.5)'; ctx.lineWidth = m.est === 'vez' ? 2.2 : 1.6; ctx.beginPath(); ctx.arc(0,0,6.4,0,TAU); ctx.stroke(); }
    // o desenhinho de cada tempo: taça, cúpula (entrada), prato e fatia de bolo
    const ink = cheio ? '#fff' : m.est === 'vez' ? PAL.tinta : 'rgba(34,32,28,.5)';
    ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineWidth = 1.3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (m.id === 'beb'){ ctx.beginPath(); ctx.moveTo(-2.6,-3); ctx.lineTo(2.6,-3); ctx.lineTo(0,0.4); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(0,0.4); ctx.lineTo(0,3.2); ctx.moveTo(-1.8,3.2); ctx.lineTo(1.8,3.2); ctx.stroke(); }
    else if (m.id === 'entrada'){ ctx.beginPath(); ctx.arc(0,1.2,3.3,Math.PI,0); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-3.8,2.4); ctx.lineTo(3.8,2.4); ctx.stroke(); }
    else if (m.id === 'principal'){ ctx.beginPath(); ctx.arc(0,0,3.6,0,TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0,0,1.4,0,TAU); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(-3.6,2.6); ctx.lineTo(3.6,2.6); ctx.lineTo(3.6,-0.8); ctx.lineTo(-3.6,-2.6); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  });
}
/* v10.10, a noite da estrela: a vela acesa na mesa (a chama balança; parada com prefers-reduced-motion) */
function drawVela(ctx,x,y,tm,parado){
  ctx.save(); ctx.translate(x,y);
  ell(ctx,0,2,5.5,2.2); ctx.fillStyle = 'rgba(34,32,28,.22)'; ctx.fill();
  rr(ctx,-2.6,-8,5.2,10,1.4); fs(ctx,'#FFF6DA',1.5);
  const f = parado ? 0 : Math.sin(tm * 9 + x) * 0.9;
  ctx.beginPath(); ctx.moveTo(-2.4,-9.6); ctx.quadraticCurveTo(f - 3,-14,f,-18.4); ctx.quadraticCurveTo(f + 3,-14,2.4,-9.6); ctx.closePath(); fs(ctx,'#F7B33C',1.3);
  ctx.beginPath(); ctx.arc(0,-11.2,8,0,TAU); ctx.fillStyle = 'rgba(255,214,120,.2)'; ctx.fill();
  ctx.restore();
}
/* v10.10, a fala do Bráulio: um balão branco curto em cima da mesa (ou de quem anda), com o nome em cima; some devagar no fim */
function drawFala(ctx,grp,tm){
  const a = Math.min(1, grp.falaT / 0.5), x = grp.x, y = grp.y - (grp.seated ? 122 : 78);
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x,y);
  ctx.font = '13px ' + FD; const w = Math.max(38, ctx.measureText(grp.fala).width + 20);
  rr(ctx,-w / 2,-12,w,24,9); fs(ctx,'#fff',2.2);
  ctx.beginPath(); ctx.moveTo(-5,11); ctx.lineTo(0,18); ctx.lineTo(5,11); ctx.closePath(); fs(ctx,'#fff',1.8);
  ctx.fillStyle = '#fff'; ctx.fillRect(-4,9.6,8,3);
  txt(ctx,grp.fala,0,1,13,PAL.tinta,'center',FD);
  txt(ctx,'Bráulio',0,-20,10.5,'#fff','center',FD,3);
  ctx.restore();
}
function drawTableOverlay(ctx,g,t,tm,menu){
  const grp = t.group;
  const bx = t.cx + t.hx + 6, by = t.cy - 44;
  if (t.dirty){
    const p = RM ? 1 : 1 + 0.06*Math.sin(tm*5);
    ctx.save(); ctx.translate(bx,by); ctx.scale(p,p); drawBubble(ctx,0,0,17,'#fff'); drawIcon(ctx,'dirty',0,0,0.85); ctx.restore();
    return;
  }
  if (!grp || grp.state === 'toTable' || grp.state === 'leaving' || !t.open) return;
  drawHearts(ctx,grp,t.cx,t.cy-70,tm);
  if (grp.tempos) drawTempoTrilha(ctx,grp,trilhaX(g,t),t.cy-88,tm);   // v10
  if (grp.vipAberto){ const pl = vipPlaca(grp); ctx.save(); ctx.translate(t.cx - (pl ? 66 : 60),t.cy-70); if (pl) ctx.scale(0.86,0.86); drawVipBadge(ctx,0,0,tm,pl); ctx.restore(); }   // v10.9: o crítico disfarçado não leva plaquinha
  const pul = RM ? 1 : 1 + 0.12*Math.sin(tm*7);
  ctx.save(); ctx.translate(bx,by);
  if (grp.state === 'reading'){
    drawBubble(ctx,0,0,17,'#fff'); drawIcon(ctx,'menu',0,0,0.85);
    drawRing(ctx,0,0,17,1 - grp.timer/Math.max(0.1,grp.T.read[1]),PAL.faixa);
  } else if (grp.state === 'wantOrder'){
    ctx.scale(pul,pul); drawBubble(ctx,0,0,18,PAL.alerta); txt(ctx,'!',0,1,26,'#fff','center',FD,3);
  } else if (grp.state === 'wantBill'){
    ctx.scale(pul,pul); drawBubble(ctx,0,0,18,PAL.mostarda); txt(ctx,'$',0,1,26,PAL.tinta,'center',FD);
  } else if (grp.state === 'ordered'){
    // comida pronta (v8.3.4): o prato do grupo no balão; verde pulsando no balcão, branco na mão da Bia ou da Dani
    const pr = g.kitchen.plates.find(p => p && p.group === grp);
    if (pr || [g.bia, g.dani, g.joca, g.cami].some(q => q.hands.some(h => h.kind === 'dish' && h.group === grp))){
      if (pr) ctx.scale(pul,pul);
      drawBubble(ctx,0,0,18,pr ? PAL.ok : '#fff'); drawDish(ctx,grp.pratoVez,0,0,0.85,false,grp.carnes && grp.carnes[0]);   // v10: o prato do tempo da vez
      if (grp.exigente && grp.tempo !== 0) star(ctx,12,-13,5.5,PAL.mostarda);   // v10.1: o prato da casa
    }
  }
  ctx.restore();
  if (grp.coffee){ drawIcon(ctx,'coffee',t.cx - t.hx - 10,t.cy - 56,0.9); }
  const alt = (grp.juiceOpen && grp.juicePending > 0 ? 34 : 0) + (grp.cafeBalao ? 34 : 0) + (grp.doceBalao ? 52 : 0) + (grp.cafeEspBalao ? 34 : 0) + (grp.drinkOpen ? 34 : 0);
  const y0 = Math.min(t.cy + 2,554 - alt);
  if (grp.juiceOpen && grp.juicePending > 0){
    const jx = bx + 4, jy = y0;
    const jp = (RM || !grp.esperaSuco) ? 1 : 1 + 0.1*Math.sin(tm*9);
    ctx.save(); ctx.translate(jx,jy); ctx.scale(jp,jp);
    rr(ctx,-14,-15,40,28,9); fs(ctx,'#fff',2.2);
    drawIcon(ctx,'juice',-3,0,0.75);
    txt(ctx,'×' + grp.juicePending,14,0,13,PAL.tinta,'center',FD);
    ctx.restore();
  }
  if (grp.doceBalao){   // v9.2: terminou de comer e espera os doces (os que faltam, em ordem)
    const falta = grp.doces.slice(grp.docesDados), dp = RM ? 1 : 1 + 0.1*Math.sin(tm*9), w = 14 + 20 * falta.length;
    const cy = y0 + (grp.juiceOpen && grp.juicePending > 0 ? 34 : 0) + (grp.cafeBalao ? 34 : 0);
    ctx.save(); ctx.translate(Math.min(bx + 4,752 - (w - 8) * 1.4),cy + 6); ctx.scale(dp * 1.4,dp * 1.4);   // v9.6.6: 1,4× maior (o ícone sai em escala 1,0)
    rr(ctx,-14,-15,w + 6,28,9); fs(ctx,'#fff',2.2);
    falta.forEach((id, i) => drawIcon(ctx,'doce',3 + 20 * i,1,0.72,doceIdx(id)));
    ctx.restore();
  }
  if (grp.cafeEspBalao){   // v9.3: terminou de comer e espera os cafés da máquina de espresso (os que faltam, em ordem)
    const falta = grp.cafes.slice(grp.cafesDados), cp = RM ? 1 : 1 + 0.1*Math.sin(tm*9), w = 14 + 20 * falta.length;
    const cy = y0 + (grp.juiceOpen && grp.juicePending > 0 ? 34 : 0) + (grp.cafeBalao ? 34 : 0) + (grp.doceBalao ? 52 : 0);
    ctx.save(); ctx.translate(bx + 4,cy); ctx.scale(cp,cp);
    rr(ctx,-14,-15,w + 6,28,9); fs(ctx,'#fff',2.2);
    falta.forEach((id, i) => drawIcon(ctx,'cafeesp',3 + 20 * i,1,0.72,cafeIdx(id)));
    ctx.restore();
  }
  if (grp.drinkOpen){   // v9.5: os drinks do Anselmo que faltam, em ordem (o balão pulsa depois da refeição)
    const falta = grp.drinks.slice(grp.drinksDados), dp = (RM || !grp.esperaSuco) ? 1 : 1 + 0.1*Math.sin(tm*9), w = 14 + 20 * falta.length;
    const cy = y0 + (grp.juiceOpen && grp.juicePending > 0 ? 34 : 0) + (grp.cafeBalao ? 34 : 0) + (grp.doceBalao ? 52 : 0) + (grp.cafeEspBalao ? 34 : 0);
    ctx.save(); ctx.translate(bx + 4,cy); ctx.scale(dp,dp);
    rr(ctx,-14,-15,w + 6,28,9); fs(ctx,'#fff',2.2);
    falta.forEach((id, i) => drawIcon(ctx,'drink',3 + 20 * i,1,0.72,drinkIdx(id)));
    ctx.restore();
  }
  if (grp.cafeBalao){   // v9: o motorista que acabou de comer espera o cafezinho antes da conta
    const cp = RM ? 1 : 1 + 0.1*Math.sin(tm*9), cy = y0 + (grp.juiceOpen && grp.juicePending > 0 ? 34 : 0);
    ctx.save(); ctx.translate(bx + 4,cy); ctx.scale(cp,cp);
    rr(ctx,-14,-15,34,28,9); fs(ctx,'#fff',2.2);
    drawIcon(ctx,'coffee',3,0,0.75);
    ctx.restore();
  }
  const vb = grp.vontadeBalao;
  if (vb){   // v10.5.3: a vontade da freguesia: o doce ou a xícara de espresso apagados (cinza, meia opacidade); não dá para atender e não se clica
    const cy = y0 + (grp.juiceOpen && grp.juicePending > 0 ? 34 : 0) + (grp.cafeBalao ? 34 : 0) + (grp.doceBalao ? 52 : 0) + (grp.cafeEspBalao ? 34 : 0) + (grp.drinkOpen ? 34 : 0);
    ctx.save(); ctx.translate(bx + 4,cy + 6); ctx.globalAlpha = 0.5;
    const vp = (RM ? 1 : 1 + 0.1*Math.sin(tm*9)) * (vb === 'doce' ? 1.4 : 1); ctx.scale(vp,vp);
    rr(ctx,-14,-15,40,28,9); fs(ctx,'#d8d4cc',2.2);
    try { ctx.filter = 'grayscale(1)'; } catch(e){}
    drawIcon(ctx,vb === 'doce' ? 'doce' : 'cafeesp',3,1,0.72,vb === 'doce' ? doceIcone(g.up) : 0);
    ctx.restore();
  }
}

function drawCluster(ctx,grp,x,y,tm,o){
  o = o || {};
  const n = grp.people.length;
  const sp = 26 * (o.s || 1);
  for (let i=0;i<n;i++){
    const px = x + (i - (n-1)/2) * sp;
    const jig = (grp.hearts <= 2 && !grp.moving && grp.state === 'queue' && !RM) ? Math.sin(tm*14 + i) * 1.2 : 0;
    drawPerson(ctx,grp.people[i],px,y,{
      mood:grp.mood, shirt:CHAIRS[grp.color].c, moving:grp.moving, ph:grp.walkPh + i*0.8, s:o.s, dx:jig, sit:o.sit, pernas:o.pernas
    });
    if (o.bebe && i < grp.sucoN) drawIcon(ctx,grp.game.bebida.icon,px + 12,y - (o.sit ? 14 : 30),0.42,bebExtra(grp.game,grp.sabor));   // bebendo o da espera (sentado ou de pé)
  }
}

/* ============================================================
   HUD
   ============================================================ */
/* estrela pequena, sem contorno (as do Gúgou no HUD, v8.4) */
function starFill(ctx,x,y,r,fill){
  ctx.beginPath();
  for (let i=0;i<10;i++){ const a = -Math.PI/2 + i*Math.PI/5, rad = i%2 ? r*0.45 : r; ctx.lineTo(x+Math.cos(a)*rad, y+Math.sin(a)*rad); }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
/* v9.6.12: a barra do lucro no HUD e onde ficam as 3 estrelas dela (meta, 2ª e 3ª; a 3ª na ponta). Com alvos colados, as
   estrelas guardam uma distância mínima para não se cobrirem */
const HUD_LUCRO = { x:102, y:578, w:208, h:12 };
function hudEstrelas(d){
  const B = HUD_LUCRO, x3 = B.x + B.w, x1 = Math.min(B.x + B.w * d.meta / d.expert, x3 - 34);
  return [x1, clamp(B.x + B.w * bomGoal(d) / d.expert, x1 + 17, x3 - 17), x3];
}
/* estrela do HUD: recortada do fundo escuro (o contorno é da cor da barra de baixo) */
function hudStar(ctx,x,y,r,fill){
  ctx.beginPath();
  for (let i=0;i<10;i++){ const a = -Math.PI/2 + i*Math.PI/5, rad = i%2 ? r*0.45 : r; ctx.lineTo(x+Math.cos(a)*rad, y+Math.sin(a)*rad); }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = '#2B2823'; ctx.lineJoin = 'round'; ctx.stroke();
}
function drawHud(ctx,g,tm){
  ctx.fillStyle = '#2B2823'; ctx.fillRect(0,540,TW,60);
  ctx.fillStyle = PAL.mostarda; ctx.fillRect(0,540,TW,4);
  ctx.strokeStyle = PAL.tinta; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0,544); ctx.lineTo(TW,544); ctx.stroke();
  const m = Math.round(g.money), d = g.day;
  if (g.mode === 'semfim'){
    // modo sem fim: reputação em 5 estrelas no lugar da meta
    rr(ctx,12,552,74,40,10); fs(ctx,PAL.mostarda,2.8);
    txt(ctx,'Sem fim',49,573,15,PAL.tinta,'center',FD,0,64);
    txt(ctx,'R$ ' + m,102,564,24,'#FFF7DC','left',FD,4);
    txt(ctx,Math.round(g.pontos) + ' pts · atendidos ' + g.stats.served,320,562,12,'#cfc7b0','right',FB,0,120);
    const flash = g.starFlash > 0 && !RM && Math.floor(g.starFlash*10)%2 === 0;
    for (let i=0;i<5;i++){
      const on = i < g.stars;
      star(ctx,116 + i*24,582,10.5,on ? (flash ? '#fff' : PAL.mostarda) : '#4a453c');
    }
    txt(ctx,'próxima: ' + g.five + '/8 (5 corações)',232,583,10.5,'#cfc7b0','left',FB,0,104);
  } else if (g.mode === 'treino'){
    // Missão zero (v8.2): o que entrou no treino e o passo do pop-up, no lugar da meta
    rr(ctx,12,552,74,40,10); fs(ctx,PAL.mostarda,2.8);
    txt(ctx,'Treino',49,573,17,PAL.tinta,'center',FD,0,64);
    txt(ctx,'R$ ' + m,102,564,24,'#FFF7DC','left',FD,4);
    const tr = g.treino;
    txt(ctx,'Missão zero' + (tr ? ' · passo ' + Math.min(tr.i + 1, tr.total) + ' de ' + tr.total : ' concluída'),102,587,12,'#cfc7b0','left',FB);
  } else {
    // dia
    rr(ctx,12,552,74,40,10); fs(ctx,PAL.mostarda,2.8);
    txt(ctx,'Dia ' + d.n,49,573,20,PAL.tinta,'center',FD);
    // lucro do dia (v7): começa negativo, com as contas, a folha e a divulgação, e cai com os ingredientes
    const m = Math.round(g.lucro);
    txt(ctx,(m < 0 ? 'R$ −' : 'R$ ') + Math.abs(m),102,564,24,m < 0 ? '#FF9C8A' : '#FFF7DC','left',FD,4);
    // v9.6.12: a barra do lucro com as 3 estrelas marcadas (acendem quando o lucro chega lá; a 3ª fica riscada quando alguém
    // foi embora) e, ao lado do dinheiro, só o próximo alvo, em letra que dá para ler no celular. Saíram os rótulos miúdos de
    // baixo da barra e a linha "pts · grupos" (os pontos seguem no fim do dia; no Turno sem fim, continuam aqui)
    const bom = bomGoal(d), lost = g.stats.lost > 0;
    const bx = HUD_LUCRO.x, bw = HUD_LUCRO.w, by = HUD_LUCRO.y, bh = HUD_LUCRO.h, cy = by + bh / 2;
    rr(ctx,bx,by,bw,bh,6); fs(ctx,'#4a453c',2);
    const frac = clamp(m / d.expert, 0, 1);
    if (frac > 0){ ctx.save(); rr(ctx,bx,by,bw,bh,6); ctx.clip(); ctx.fillStyle = m >= d.expert ? PAL.mostarda : (m >= d.meta ? PAL.ok : PAL.alerta); ctx.fillRect(bx,by,bw*frac,bh); ctx.restore(); }
    hudEstrelas(d).forEach((x, i) => {
      const acesa = i === 0 ? m >= d.meta : i === 1 ? m >= bom : m >= d.expert && !lost, perdida = i === 2 && lost;
      hudStar(ctx,x,cy,9.5,acesa ? PAL.mostarda : perdida ? '#7a3028' : '#6b6457');
      if (perdida){ ctx.strokeStyle = '#FF9C8A'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x-6,cy+6); ctx.lineTo(x+6,cy-6); ctx.stroke(); }
    });
    // o próximo alvo: a meta, depois a 2ª estrela e a 3ª (com as estrelinhas no lugar das palavras)
    const ax = 320, ay = 563;
    const alvo = (n, v) => {
      const t = 'R$ ' + v; ctx.font = '14px ' + FB; const w = ctx.measureText(t).width;
      txt(ctx,t,ax,ay,14,'#FFF7DC','right',FB);
      for (let k=0;k<n;k++) starFill(ctx,ax - w - 9 - k*13,ay - 0.5,6,PAL.mostarda);
    };
    if (m < d.meta) txt(ctx,'meta R$ ' + d.meta,ax,ay,14,'#cfc7b0','right',FB);
    else if (m < bom) alvo(2, bom);
    else if (lost) txt(ctx,'3ª estrela perdida',ax,ay,12.5,'#FF9C8A','right',FB);
    else if (m < d.expert) alvo(3, d.expert);
    else txt(ctx,'3 estrelas!',ax,ay,15,PAL.mostarda,'right',FD);
    // nota do Gúgou (v8.4): a média das últimas avaliações; antes da AVAL.min-ésima, uma bolinha por avaliação que já chegou (v9.6.12)
    const av = g.gurugol;
    rr(ctx,334,550,124,44,9); fs(ctx,'#3b362e',2);
    txt(ctx,'Gúgou',396,561,12,'#cfc7b0','center',FB);
    if (av){
      const fr = avalFrac(av.nota, avalTeto(g.ponto));   // v8.6.4: a cor vai pelo teto do ponto
      txt(ctx,fmtNota(av.nota),366,582,20,fr >= 0.75 ? '#7fd69a' : fr >= 0.5 ? '#FFF7DC' : '#FF9C8A','center',FD,3);
      for (let i=0;i<5;i++){
        const f = clamp(av.nota - i, 0, 1), sx = 396 + i*12;
        starFill(ctx,sx,582,6.2,'#5b554a');
        if (f > 0){ ctx.save(); ctx.beginPath(); ctx.rect(sx - 6.5,574,13*f,16); ctx.clip(); starFill(ctx,sx,582,6.2,PAL.mostarda); ctx.restore(); }
      }
    } else for (let i=0;i<AVAL.min;i++){ circ(ctx,396 + (i - (AVAL.min - 1) / 2) * 13,582,4.5); ctx.fillStyle = i < g.gurugolN ? PAL.mostarda : '#5b554a'; ctx.fill(); }
  }
  // fila de ações (no meio da tela larga)
  ctx.save(); ctx.translate(HUDX.fila, 0);
  ctx.save(); ctx.translate(342,570); ctx.rotate(-Math.PI/2); txt(ctx,'FILA',0,0,11,'#cfc7b0','center',FB); ctx.restore();
  for (let i=0;i<filaMax(g.up);i++){
    const sx = 360 + i*52, a = g.bia.acts[i];
    glowSprite(ctx,g,'acao' + i,ctx => {
      rr(ctx,sx,548,48,46,8); fs(ctx,a ? PAL.creme : '#3b362e',2.4);
      if (i === 0 && a){ rr(ctx,sx-2,546,52,50,9); ctx.strokeStyle = PAL.mostarda; ctx.lineWidth = 3; ctx.stroke(); }
      if (a){ drawActIcon(ctx,g,a,sx+24,571); drawFilaSelo(ctx,i+1,sx+10,554,9,0.75); }
      else { txt(ctx,String(i+1),sx+24,571,14,'#5b554a','center',FB); }
    });
  }
  ctx.restore();
  // mãos, pausa e som (à direita)
  ctx.save(); ctx.translate(HUDX.dir, 0);
  const tray = g.bia.tray;
  const lay = g.bia.layout() || [g.bia.hands.slice(0,1), g.bia.hands.slice(1,2)];
  const poch = !!g.up.pochete;   // v12.13: a Pochete: um 3º quadrinho menor com as comandas
  txt(ctx,tray ? 'BANDEJA · MÃO' : 'MÃOS',749,553,10,'#cfc7b0','center',FB);
  if (poch) txt(ctx,'POCHETE',817,553,8,'#cfc7b0','center',FB);
  if (g.save.rosa) for (let i=0;i<ROSA.max;i++) drawPetala(ctx,690 + i*13,552,0.85,-0.5 + i*0.9,i >= g.bia.petalas);   // v10.8: as pétalas na mão (as que faltam, apagadas), à esquerda do rótulo
  for (let i=0;i<(poch ? 3 : 2);i++){
    const small = i === 2, hx = 700 + i*48, its = lay[i] || [], bw = small ? 34 : 40;
    rr(ctx,hx,558,bw,36,8); fs(ctx,its.length ? PAL.creme : '#3b362e',2.2);
    if (i === 0 && tray){ ctx.fillStyle = its.length ? 'rgba(142,153,166,.45)' : 'rgba(185,194,204,.25)'; ell(ctx,hx+20,586,17,4.5); ctx.fill(); }
    const cx = hx + bw / 2;
    if (its.length === 1) drawHandItem(ctx,its[0],cx,576,small ? 0.7 : 0.85);
    else its.forEach((h,k) => drawHandItem(ctx,h,cx+(k-(its.length-1)/2)*(its.length>2 || small ? 10 : 14),578,its.length>2 || small ? 0.45 : 0.6,true));
  }
  // pausa e som
  rr(ctx,836,546,52,50,10); fs(ctx,PAL.creme,2.6);
  ctx.fillStyle = PAL.tinta; ctx.fillRect(852,560,7,22); ctx.fillRect(866,560,7,22);
  glowSprite(ctx,g,'som',ctx => {
    rr(ctx,894,546,52,50,10); fs(ctx,PAL.creme,2.6);
    ctx.fillStyle = PAL.tinta; ctx.beginPath(); ctx.moveTo(906,566); ctx.lineTo(913,566); ctx.lineTo(922,558); ctx.lineTo(922,584); ctx.lineTo(913,576); ctx.lineTo(906,576); ctx.closePath(); ctx.fill();
    if (!Sfx.muted){ ctx.strokeStyle = PAL.tinta; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(924,571,6,-0.9,0.9); ctx.stroke(); ctx.beginPath(); ctx.arc(924,571,11,-0.9,0.9); ctx.stroke(); }
    else { ctx.strokeStyle = PAL.perigo; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(927,563); ctx.lineTo(939,579); ctx.moveTo(939,563); ctx.lineTo(927,579); ctx.stroke(); }
  });
  ctx.restore();
}
/* selo com a vez na fila (v7.3): etiqueta "1º", "2º"... (ordinal, para não confundir com o número
   da mesa); a ação atual em mostarda, as outras escuras; surge com um pulinho (parado com RM) */
function drawFilaSelo(ctx,n,x,y,age,s){
  s = s || 1;
  const p = RM || !(age < 0.3) ? 1 : 1 + 0.45 * Math.sin(Math.PI * Math.min(1, age / 0.3)) * (1 - age / 0.3);
  const cur = n === 1;
  ctx.save(); ctx.translate(x,y); ctx.scale(p*s,p*s);
  rr(ctx,-13,-9,26,18,6); fs(ctx,cur ? PAL.mostarda : PAL.tinta,2); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4; rr(ctx,-11.5,-7.5,23,15,5); ctx.stroke();
  txt(ctx,n + 'º',0.5,0.5,12,cur ? PAL.tinta : '#fff','center',FD);
  ctx.restore();
}
/* onde fica o selo de cada lugar da fila (null se o lugar sumiu, ex.: prato já pego) */
function filaPos(g,a){
  // mesa: à esquerda do tampo, empilhando para baixo; prato: em cima dele; estação: no canto, para a direita
  if (a.type === 'table'){ const t = g.tables[a.id-1]; return t ? { x:t.cx - t.hx - 14, y:t.cy - 10, dy:20 } : null; }
  if (a.type === 'plate'){
    const ac = g.kitchen.achaPronto(a.pid);   // v9.6.5: prato ou marmita
    if (!ac) return null;
    const sl = ac.arr === g.kitchen.marmJ ? MARMJ_SLOTS[ac.i] : PLATE_SLOTS[ac.i];
    return { x:sl.x, y:sl.y - (ac.arr === g.kitchen.marmJ ? 20 : 26), dy:-20 };
  }
  if (a.type === 'maquina' && a.leg === 2){
    const grp = a.group;
    if (!grp) return null;
    if (grp.state === 'queue') return { x:grp.x + 74, y:grp.y - 40, dy:20 };
    return grp.table ? { x:grp.table.cx - grp.table.hx - 14, y:grp.table.cy - 10, dy:20 } : null;
  }
  const st = STATIONS[a.type];
  if (st && (a.type === 'doces' || a.type === 'drinks' || a.type === 'espresso')) return { x:st.rect.x - 16, y:st.rect.y + st.rect.h/2, dy:20 };   // v9.6.9: não cobre a plaquinha
  return st ? { x:st.rect.x + 12, y:st.rect.y + 6, dx:28 } : null;
}
/* pedido de quem espera lá fora (v7.5), ao lado do grupo (em cima do tablet, se houver): preparando (anel),
   pronto na estação (pulsa; a água da Garagem já sai pronta), a caminho (na mão da Bia ou da Dani) */
function drawPedidoEspera(ctx,g,grp,tm){
  if (!grp.pediu || grp.path.length) return;
  const o = g.maq.find(q => q.group === grp);
  const leva = [g.bia, g.dani, g.joca, g.cami].some(p => p.hands.some(h => h.kind === 'suco' && h.group === grp));
  if (!o && !leva) return;
  const x = QUEUE.x + 96, y = QUEUE.ys[grp.slot] - (QUEUE.max >= 5 ? 29 : 64), pronto = o && o.t <= 0;
  const p = pronto && !RM ? 1 + 0.1 * Math.sin(tm*8) : 1;
  ctx.save(); ctx.translate(x,y); ctx.scale(p,p);
  drawBubble(ctx,0,0,15,pronto ? PAL.ok : g.bebida.id === 'saborizada' ? SABORES[grp.sabor].bal : '#fff');   // v9.1: o balão da água saborizada leva a cor do sabor
  drawIcon(ctx,g.bebida.icon,-2,1,0.62,bebExtra(g,grp.sabor));
  if (o && o.t > 0) drawRing(ctx,0,0,15,1 - o.t / g.bebida.prep,PAL.alerta);
  const n = o ? o.n : 0;
  if (n){ circ(ctx,12,-11,7); fs(ctx,'#fff',1.4); txt(ctx,String(n),12,-10.5,10,PAL.tinta,'center',FD); }
  if (leva && !o){ circ(ctx,12,-11,7); fs(ctx,PAL.mostarda,1.4); txt(ctx,'→',12,-11,10,PAL.tinta,'center',FD); }
  ctx.restore();
}
function drawFilaMarcas(ctx,g,tm){
  const seen = {};
  g.bia.acts.forEach((a,i) => {
    const pos = filaPos(g,a);
    if (!pos) return;
    const k = pos.x + ',' + pos.y, n = seen[k] = (seen[k] || 0) + 1;
    drawFilaSelo(ctx,i+1,pos.x + (n-1)*(pos.dx || 0),pos.y + (n-1)*(pos.dy || 0),tm - (a.t0 == null ? -9 : a.t0));
  });
}
function drawHandItem(ctx,h,x,y,s,noTag){
  if (h.kind === 'dish'){ drawIcon(ctx,'dish',x,y,s,h.dish,cmdColor(h.group),h.group && h.group.carnes && h.group.carnes[0]); if (h.rosa) drawPetala(ctx,x+2*s,y-1*s,0.95*s); if (h.crit) txt(ctx,'★',x-12*s,y-12*s,13*s,PAL.mostarda,'center',FD); if (h.casa) star(ctx,x+12*s,y-12*s,6*s,PAL.mostarda); }
  else if (h.kind === 'ticket') drawIcon(ctx,'ticket',x,y,s,cmdColor(h.group));
  else if (h.kind === 'marmita'){ drawMarmita(ctx,h.dish,x,y,s * 0.95); if (!noTag) drawMarmitaSelo(ctx,h,x + 12*s,y - 11*s); }   // v8.6
  else if (h.kind === 'suco'){ drawIcon(ctx,h.group ? h.group.game.bebida.icon : 'juice',x,y,s,h.group && bebExtra(h.group.game,h.group.sabor)); if (h.group){ circ(ctx,x+8*s,y+9*s,4.5*s); fs(ctx,CHAIRS[h.group.color].c,1.2); } }   // da espera: a cor de quem pediu
  else if (h.kind === 'doce') drawIcon(ctx,'doce',x,y,s,doceIdx(h.id));   // v9.2
  else if (h.kind === 'cafeesp') drawIcon(ctx,'cafeesp',x,y,s,cafeIdx(h.id));   // v9.3
  else if (h.kind === 'drink') drawIcon(ctx,'drink',x,y,s,drinkIdx(h.id));   // v9.5
  else drawIcon(ctx,h.kind,x,y,s);
  if (h.table && noTag){ circ(ctx,x+5,y-9,5.5); fs(ctx,'#fff',1.4); txt(ctx,String(h.table),x+5,y-8.5,8,PAL.tinta,'center',FD); }
  else if (h.table){ circ(ctx,x+12,y-11,8); fs(ctx,'#fff',1.8); txt(ctx,String(h.table),x+12,y-10,11,PAL.tinta,'center',FD); }
}
function drawActIcon(ctx,g,a,x,y){
  let cc = null;
  if (a.type === 'plate'){ const p0 = g.kitchen.achaPronto(a.pid); cc = p0 && p0.p.kind !== 'marmita' ? cmdColor(p0.p.group) : null; }
  else if (a.type === 'table'){ const t0 = g.tables[a.id-1]; cc = t0 ? cmdColor(t0.group) : null; }
  if (cc){ rr(ctx,x-18,550,36,5,2); fs(ctx,cc,1.4); }
  if (a.type === 'order') drawIcon(ctx,'hat',x,y,1.05);
  else if (a.type === 'adiantar'){ drawIcon(ctx,'marmita',x,y,1.0); circ(ctx,x-12,y-10,6.5); fs(ctx,PAL.ok,1.6); txt(ctx,'+',x-12,y-9.5,11,'#fff','center',FD); }   // v8.6
  else if (a.type === 'coffee') drawIcon(ctx,'coffee',x,y,1.05);
  else if (a.type === 'juice') drawIcon(ctx,'juice',x,y+1,1.0);
  else if (a.type === 'doces') drawIcon(ctx,'doce',x,y,1.05,doceIcone(g.up));   // v9.2
  else if (a.type === 'espresso') drawIcon(ctx,'cafeesp',x,y,1.05,cafeIdx(a.item));   // v9.3
  else if (a.type === 'drinks') drawIcon(ctx,'drink',x,y,1.05,g.drinkPronto.length ? drinkIdx(g.drinkPronto[0].id) : 0);   // v9.5
  else if (a.type === 'sink') drawIcon(ctx,'drop',x,y,1.05);
  else if (a.type === 'rosas'){ drawPetala(ctx,x-6,y+1,2,-0.7); drawPetala(ctx,x+7,y-2,1.6,0.5); }   // v10.8
  else if (a.type === 'trash') drawIcon(ctx,'trash',x,y,1.0);
  else if (a.type === 'retirada'){ drawIcon(ctx,'marmita',x,y,1.0); circ(ctx,x+13,y+11,7); fs(ctx,EFOOD_COR,1.6); txt(ctx,'E',x+13,y+11.5,9,'#fff','center',FD); }   // o balcão de retirada (v8.6)
  else if (a.type === 'maquina'){
    drawIcon(ctx,g.bebida.icon,x,y+1,1.0,a.group && bebExtra(g,a.group.sabor));
    if (a.leg === 2 && a.group){ circ(ctx,x+13,y+12,7); fs(ctx,CHAIRS[a.group.color].c,1.8); }   // levando: a cor de quem pediu
    else if (g.bebida.prep){ rr(ctx,x+6,y+5,14,11,2); fs(ctx,PAL.tinta,1.2); ctx.fillStyle = '#FFE0A6'; ctx.fillRect(x+8,y+7,10,7); }   // o tablet
    else drawIcon(ctx,'drop',x+13,y+10,0.55);   // a torneira
  }
  else if (a.type === 'plate'){
    const p = (g.kitchen.achaPronto(a.pid) || {}).p;
    if (p && p.kind === 'marmita'){ drawIcon(ctx,'marmita',x,y,1.0,p.dish); drawMarmitaSelo(ctx,p,x+13,y-12); return; }
    drawIcon(ctx,'dish',x,y,1.0,p ? p.dish : 'pf',cc);
    if (p){ circ(ctx,x+13,y-12,8); fs(ctx,'#fff',1.8); txt(ctx,String(p.table),x+13,y-11,11,PAL.tinta,'center',FD); }
  } else if (a.type === 'table'){
    const t = g.tables[a.id-1], v = g.bia.verbFor(t);
    const k = v === 'deliver' ? 'dish' : v === 'clear' ? 'dirty' : v === 'take' ? 'ticket' : v === 'bill' ? 'coin' : v === 'coffee' ? 'coffee' : v === 'juice' ? 'juice' : v === 'doce' ? 'doce' : v === 'cafeesp' ? 'cafeesp' : v === 'drink' ? 'drink' : 'table';
    drawIcon(ctx,k,x,y-1,k==='table'?1.0:0.95, k === 'ticket' ? cc : (t && t.group ? t.group.dish : 'pf'), k === 'dish' ? cc : null);
    circ(ctx,x+14,y+11,9); fs(ctx,'#fff',1.8); txt(ctx,String(a.id),x+14,y+12,12,PAL.tinta,'center',FD);
  }
}

/* brilho do toque só no desenho do objeto (sem halo em volta): o objeto é desenhado numa camada
   à parte e uma cópia dele é somada por cima ('lighter'), clareando só os pixels dele; some em 0,4 s */
let glowCv = null;
function glowSprite(ctx,g,key,fn,box){
  const f = g && g.fx.find(e => e.k === 'glow' && e.key === key), cv = ctx.canvas;
  if (!f || !cv || !cv.width || typeof ctx.getTransform !== 'function'){ fn(ctx); return; }
  if (!glowCv) glowCv = document.createElement('canvas');
  if (glowCv.width !== cv.width || glowCv.height !== cv.height){ glowCv.width = cv.width; glowCv.height = cv.height; }
  const o = glowCv.getContext('2d'), m = ctx.getTransform();
  // v12.14.5: com a caixa do objeto, só esse pedaço (com 40 px de folga) é limpo e copiado; sem ela, a tela inteira
  let x0 = 0, y0 = 0, w = cv.width, h = cv.height;
  if (box){
    const xs = [box.x - 40, box.x + box.w + 40], ys = [box.y - 40, box.y + box.h + 40], px = [], py = [];
    xs.forEach(x => ys.forEach(y => { px.push(m.a * x + m.c * y + m.e); py.push(m.b * x + m.d * y + m.f); }));
    x0 = clamp(Math.floor(Math.min(...px)),0,cv.width); y0 = clamp(Math.floor(Math.min(...py)),0,cv.height);
    w = clamp(Math.ceil(Math.max(...px)),0,cv.width) - x0; h = clamp(Math.ceil(Math.max(...py)),0,cv.height) - y0;
    if (w <= 0 || h <= 0){ fn(ctx); return; }
  }
  o.setTransform(1,0,0,1,0,0); o.clearRect(x0,y0,w,h);
  o.setTransform(m); o.lineJoin = ctx.lineJoin; o.lineCap = ctx.lineCap; o.globalAlpha = ctx.globalAlpha;
  fn(o);
  const p = clamp(f.life / f.max, 0, 1), a = 1 - p*p;
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha = 1;
  ctx.drawImage(glowCv,x0,y0,w,h,x0,y0,w,h);
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.4*a; ctx.drawImage(glowCv,x0,y0,w,h,x0,y0,w,h);
  ctx.restore();
}

