/* ---------- Lojinha ---------- */
/* v10.8: o ícone do molho da Rosa: um vaso branco com rosas e duas pétalas caindo (c já está em translate(32,32) e escala 1,5) */
function drawVasoRosa(c){
  rr(c,-8,2,16,13,4); fs(c,'#F4F0E6',2);
  c.strokeStyle = '#3E7B4F'; c.lineWidth = 2; c.lineCap = 'round';
  [[-8,-12],[0,-16],[8,-11]].forEach(f => { c.beginPath(); c.moveTo(0,2); c.lineTo(f[0],f[1]); c.stroke(); });
  [[-8,-12,AB_COR.petala],[0,-16,'#F06A98'],[8,-11,'#D2356A']].forEach(f => { circ(c,f[0],f[1],5); fs(c,f[2],1.6); circ(c,f[0],f[1],1.6); c.fillStyle = '#FFF3C9'; c.fill(); });
  drawPetala(c,-14,6,0.9,-0.8); drawPetala(c,14,9,0.8,0.6);
}
/* v12.14.5: o ícone pronto fica guardado (função, id, nível do ponto; o tamanho é sempre o do tipCanvas) e o mesmo canvas volta na tela refeita;
   o que já está na tela, ou já saiu nesta montagem, não serve: desenha outro. Some tudo ao mudar de ponto (e quando as fontes chegam) */
const ICONES = new Map();   // chave -> [canvas]
let iconeVez = 0, iconePonto = null;
function iconeGuardado(chave, faz){
  const pt = game.ponto ? game.ponto.id : '';
  if (pt !== iconePonto){ ICONES.clear(); iconePonto = pt; }
  let l = ICONES.get(chave); if (!l){ l = []; ICONES.set(chave, l); }
  let cv = l.find(x => x._vez !== iconeVez && !x.isConnected);
  if (!cv){ cv = faz(); l.push(cv); }
  cv._vez = iconeVez; return cv;
}
try { document.fonts.addEventListener('loadingdone', () => ICONES.clear()); } catch(e) {}
function upgradeIcon(id){ return iconeGuardado('upgrade|' + id, () => pintaUpgradeIcon(id)); }
function pintaUpgradeIcon(id){
  return tipCanvas(c => {
    c.translate(32,32); c.scale(1.5,1.5);
    if (id === 'tenis'){
      c.beginPath(); c.moveTo(-14,6); c.lineTo(-14,-8); c.lineTo(-6,-10); c.lineTo(0,-2); c.lineTo(12,2); c.quadraticCurveTo(15,4,14,8); c.lineTo(-14,8); c.closePath(); fs(c,'#fff',2);
      c.fillStyle = PAL.formica; c.fillRect(-14,5,28,3); c.strokeStyle = PAL.faixa; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-3,-3); c.lineTo(1,-6); c.moveTo(1,0); c.lineTo(5,-3); c.stroke();
    } else if (id === 'barraca' && game.ponto.id === 'avenida'){   // v12.8: o Arraiá da Avenida: toldo verde e amarelo, bandeirinhas na frente e a fatia de bolo no balcão
      rr(c,-15,2,30,11,2); fs(c,'#D9B77C',2);
      c.beginPath(); c.moveTo(-17,-3); c.lineTo(17,-3); c.lineTo(14,-14); c.lineTo(-14,-14); c.closePath(); fs(c,'#2E8B3E',2);
      c.fillStyle = '#F2C23D'; [-9,-1,7].forEach(x => { c.beginPath(); c.moveTo(x,-14); c.lineTo(x+4,-14); c.lineTo(x+4.6,-3); c.lineTo(x+0.6,-3); c.closePath(); c.fill(); });
      c.strokeStyle = '#22201C'; c.lineWidth = 1; c.beginPath(); c.moveTo(-16,-3); c.quadraticCurveTo(0,3,16,-3); c.stroke();
      for (let i = 0; i < 5; i++){ const x = -12 + i * 6, y = -3 + 6 * (1 - Math.pow((x / 16), 2)) * 0.5; c.beginPath(); c.moveTo(x - 2.4,y); c.lineTo(x + 2.4,y); c.lineTo(x,y + 5); c.closePath(); fs(c,BAND_JUNINA[i],1); }
      c.save(); c.translate(0,8.4); c.scale(0.42,0.42); drawJunino(c,'bolo'); c.restore();
    } else if (id === 'barraca' && game.ponto.id === 'terraco'){   // v12.8: o Arraiá do Terraço: toldo creme de listras douradas e borda em ondas, luzinhas no alto e a taça de canjica no balcão
      rr(c,-15,2,30,11,2); fs(c,'#5A3A24',2);
      c.beginPath(); c.moveTo(-17,-3); c.lineTo(17,-3); c.lineTo(14,-14); c.lineTo(-14,-14); c.closePath(); fs(c,'#F4EEDD',2);
      c.strokeStyle = '#C9A24A'; c.lineWidth = 1; [-9,-3,3,9].forEach(x => { c.beginPath(); c.moveTo(x * 0.85,-14); c.lineTo(x * 1.15,-3); c.stroke(); });
      for (let i = 0; i < 5; i++){ c.beginPath(); c.arc(-13.6 + i * 6.8,-3,3.4,0,Math.PI); c.closePath(); fs(c,'#F4EEDD',1.6); }
      c.strokeStyle = '#22201C'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-14,-17); c.quadraticCurveTo(0,-13,14,-17); c.stroke();
      for (let i = 0; i < 5; i++){ const x = -11 + i * 5.5, y = -17 + 4 * (1 - Math.pow(x / 14, 2)) * 0.5 + 1; circ(c,x,y,2.4); c.fillStyle = 'rgba(255,224,102,.35)'; c.fill(); circ(c,x,y,1.2); fs(c,'#FFE066',0.8); }
      c.save(); c.translate(0,3); c.scale(0.5,0.5); drawJunino(c,'canjicaCoco'); c.restore();
    } else if (id === 'barraca'){   // v10.6: o balcão da barraca com o toldo listrado e uma espiga de milho
      rr(c,-15,2,30,11,2); fs(c,PAL.madeira,2);
      c.beginPath(); c.moveTo(-17,-3); c.lineTo(17,-3); c.lineTo(14,-14); c.lineTo(-14,-14); c.closePath(); fs(c,'#E2574C',2);
      c.fillStyle = '#fff'; [-9,-1,7].forEach(x => { c.beginPath(); c.moveTo(x,-14); c.lineTo(x+4,-14); c.lineTo(x+4.6,-3); c.lineTo(x+0.6,-3); c.closePath(); c.fill(); });
      c.save(); c.translate(0,0); c.scale(0.55,0.55); drawJunino(c,'milho'); c.restore();
    } else if (id === 'balcaoDrinks'){   // v12.13.3: o balcão do Anselmo com dois copos de drink em cima
      rr(c,-16,2,32,11,2); fs(c,'#8A5A34',2); rr(c,-18,-1,36,5,2); fs(c,'#B8814F',2);
      drawIcon(c,'drink',-7,-6,0.62,0); drawIcon(c,'drink',7,-6,0.62,1);
    } else if (id === 'noite'){   // v10.10: a noite da estrela: o céu escuro, uma lua e a estrela do Michelzão
      rr(c,-17,-15,34,30,5); fs(c,AB_COR.noite,2);
      c.beginPath(); c.arc(-6,-3,8,0,TAU); c.fillStyle = '#F7E6A8'; c.fill(); c.beginPath(); c.arc(-2,-5,7,0,TAU); c.fillStyle = AB_COR.noite; c.fill();
      star(c,8,-2,7.5,PAL.mostarda); c.fillStyle = '#fff'; [[-12,-11],[12,-11],[-12,8],[9,10]].forEach(p => c.fillRect(p[0],p[1],1.6,1.6));
    } else if (id === 'rosa'){   // v10.8: o vaso de rosas com três pétalas soltas
      drawVasoRosa(c);
    } else if (id === 'corrida'){
      // tênis de corrida: perfil baixo e esticado, solado alto em gomos, cadarço e linhas de velocidade
      c.strokeStyle = PAL.faixa; c.lineWidth = 2; c.lineCap = 'round';
      [[-22,-4,-15],[-24,1,-16],[-21,6,-15]].forEach(l => { c.beginPath(); c.moveTo(l[0],l[1]); c.lineTo(l[2],l[1]); c.stroke(); });
      c.beginPath(); c.moveTo(-12,4); c.lineTo(-11,-6); c.quadraticCurveTo(-9,-9,-5,-8); c.lineTo(1,-3); c.quadraticCurveTo(9,-1,15,2); c.quadraticCurveTo(18,4,16,6); c.lineTo(-12,6); c.closePath(); fs(c,PAL.alerta,2);
      c.beginPath(); c.moveTo(-9,-1); c.quadraticCurveTo(0,-1,6,4); c.lineWidth = 2.2; c.strokeStyle = '#fff'; c.stroke();
      rr(c,-13,5,31,5,2.5); fs(c,'#fff',1.8);
      c.strokeStyle = PAL.tinta; c.lineWidth = 1; for (let x=-8;x<=12;x+=5){ c.beginPath(); c.moveTo(x,6); c.lineTo(x-1,10); c.stroke(); }
      c.lineWidth = 1.4; c.beginPath(); c.moveTo(-3,-6); c.lineTo(0,-8); c.moveTo(0,-4); c.lineTo(3,-6); c.stroke();
    } else if (id === 'bia'){
      c.scale(1/1.5,1/1.5); drawBia(c,{},0,27,{ s:0.62, roupa:roupaBia(game) });   // v8.9.1: a figura inteira, sem corte
    } else if (id === 'tonhao'){
      c.scale(1/1.5,1/1.5); abTonhao(c,0,27,0.42,{ t:0, mood:0, g:1 });
    } else if (id === 'dani'){
      c.scale(1/1.5,1/1.5); drawPerson(c,DANI_LOOK,0,27,{ shirt:'#F7EFD8', mood:0, s:0.74 });
      c.beginPath(); c.moveTo(-4.2,5.6); c.lineTo(4.2,5.6); c.lineTo(6,18.1); c.lineTo(-6,18.1); c.closePath(); fs(c,'#7B4FB5',1.4);
    } else if (id === 'joca'){
      c.scale(1/1.5,1/1.5); drawPerson(c,JOCA_LOOK,0,27,{ shirt:'#B9BDC4', mood:0, s:0.74 });
      c.beginPath(); c.moveTo(-4.2,5.6); c.lineTo(4.2,5.6); c.lineTo(6,18.1); c.lineTo(-6,18.1); c.closePath(); fs(c,'#243B63',1.4);
    } else if (id === 'cami'){
      c.scale(1/1.5,1/1.5); drawPerson(c,CAMI_LOOK,0,27,{ shirt:'#8A1F3D', mood:0, s:0.74 });
      c.beginPath(); c.moveTo(-4.2,7.4); c.lineTo(4.2,7.4); c.lineTo(5.6,18.1); c.lineTo(-5.6,18.1); c.closePath(); fs(c,'#1E1D21',1.4);
    } else if (id === 'anselmo'){
      c.scale(1/1.5,1/1.5); drawPerson(c,ANSELMO_LOOK,0,27,{ shirt:'#FFFFFF', mood:0, s:0.74 });
      c.beginPath(); c.moveTo(-4.2,5.6); c.lineTo(4.2,5.6); c.lineTo(6,18.1); c.lineTo(-6,18.1); c.closePath(); fs(c,'#1E1D21',1.4);
      c.beginPath(); c.moveTo(0,5); c.lineTo(-3.4,3); c.lineTo(-3.4,7); c.closePath(); fs(c,'#8E3B46',1); c.beginPath(); c.moveTo(0,5); c.lineTo(3.4,3); c.lineTo(3.4,7); c.closePath(); fs(c,'#8E3B46',1);
    } else if (id === 'lia'){
      c.scale(1/1.5,1/1.5); drawPerson(c,LIA_LOOK,0,27,{ shirt:'#FFFFFF', mood:0, s:0.74 });
      c.beginPath(); c.moveTo(-4.2,5.6); c.lineTo(4.2,5.6); c.lineTo(6,18.1); c.lineTo(-6,18.1); c.closePath(); fs(c,'#8E939B',1.4);
      c.beginPath(); c.arc(0,-13,9.4,Math.PI * 1.08,Math.PI * 1.92); c.closePath(); fs(c,'#D9A21B',1.4);   // o lenço amarelo-mostarda
    } else if (id === 'couvert'){
      c.rotate(-0.5); ell(c,0,4,10,8); fs(c,'#B5733A',2); circ(c,0,4,3); c.fillStyle = PAL.tinta; c.fill(); rr(c,8,1,20,4,1); fs(c,PAL.madeiraEsc,1.4); c.rotate(0.5);
      txt(c,'♪',-12,-12,14,PAL.faixa,'center',FB);
    } else if (id === 'musica'){
      c.rotate(-0.6); ell(c,0,5,9,6.5); fs(c,'#B5733A',2); ell(c,0,-3,6.5,5); fs(c,'#B5733A',2); rr(c,-1.6,-26,3.2,22,1); fs(c,'#3B2416',1.2); c.strokeStyle = PAL.tinta; c.lineWidth = 1; c.beginPath(); c.moveTo(-3,4); c.lineTo(-3,9); c.moveTo(3,4); c.lineTo(3,9); c.stroke(); c.rotate(0.6); c.strokeStyle = '#D9C9A0'; c.lineWidth = 2; c.beginPath(); c.moveTo(-14,-2); c.lineTo(12,12); c.stroke(); txt(c,'♪',12,-10,14,TE_OURO,'center',FB);
    } else if (id === 'ambiente'){
      drawTv(c,6,2,0,0.48); drawSom(c,-6,17,0,0.42); txt(c,'♪',-16,-12,12,PAL.faixa,'center',FB);
    } else if (id === 'maquina'){
      drawTorneira(c,12,0,1.15); drawIcon(c,'agua',12,14,0.65);
    } else if (id === 'div-boca'){
      drawPerson(c,{skin:2,hair:1,hairC:'#2F1D12',pants:'#4A4036'},-8,18,{ shirt:CHAIRS[1].c, mood:0, s:0.6 });
      drawPerson(c,{skin:4,hair:4,hairC:'#1B1512',pants:'#2F3E5C'},10,18,{ shirt:CHAIRS[3].c, mood:0, s:0.6 });
      txt(c,'…',1,-16,14,PAL.tinta,'center',FB);
    } else if (id === 'div-panfleto'){
      c.rotate(-0.15); rr(c,-11,-14,22,28,2); fs(c,'#fff',2);
      rr(c,-7,-10,14,7,2); fs(c,PAL.formica,1.2); for (let i=0;i<3;i++){ c.fillStyle = PAL.cromoEsc; c.fillRect(-7,1+i*4,14 - i*3,1.8); }
      c.rotate(0.15);
    } else if (id === 'div-redes'){
      rr(c,-10,-16,20,32,4); fs(c,PAL.tinta,2); rr(c,-7,-12,14,22,2); fs(c,'#E8F1FB',1);
      c.beginPath(); c.moveTo(0,4); c.bezierCurveTo(-7,-1,-4,-8,0,-4); c.bezierCurveTo(4,-8,7,-1,0,4); c.closePath(); c.fillStyle = PAL.perigo; c.fill();
      txt(c,'+',13,-14,13,PAL.ok,'center',FD);
    } else if (id === 'banco'){
      drawBanco(c);   // v8.3
    } else if (id === 'negativo'){
      // caixa no negativo (v8.3): a moeda e o sinal de menos vermelho
      circ(c,-3,3,12); fs(c,PAL.mostarda,2); txt(c,'$',-3,4,14,PAL.tinta,'center',FD);
      rr(c,5,-15,13,6,2); c.fillStyle = PAL.perigo; c.fill(); c.strokeStyle = PAL.tinta; c.lineWidth = 1.6; c.stroke();
    } else if (id === 'contas'){
      rr(c,-11,-15,22,30,2); fs(c,'#fff',2);
      for (let i=0;i<4;i++){ c.fillStyle = PAL.cromoEsc; c.fillRect(-7,-10+i*5,10,1.8); c.fillRect(5,-10+i*5,3,1.8); }
      c.strokeStyle = PAL.perigo; c.lineWidth = 2; c.beginPath(); c.moveTo(-7,11); c.lineTo(8,11); c.stroke();
    } else if (id === 'm-fogao'){
      // fogão de 4 bocas visto de cima, com os botões na frente
      rr(c,-15,-14,30,28,3); fs(c,PAL.inox,2);
      [[-7,-7],[7,-7],[-7,5],[7,5]].forEach(p => { circ(c,p[0],p[1],5); fs(c,'#555',1.6); circ(c,p[0],p[1],2); fs(c,PAL.alerta,1); });
      for (let i=0;i<4;i++){ circ(c,-9 + i*6,11.5,1.4); fs(c,PAL.cromoEsc,1); }
      drawWrench(c,14,-12,0.8,0.78);
    } else if (id === 'm-geladeira'){
      rr(c,-9,-16,18,32,3); fs(c,'#F3F6F8',2); c.strokeStyle = PAL.tinta; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-9,-4); c.lineTo(9,-4); c.stroke();
      rr(c,4,-13,2,6,1); fs(c,PAL.cromoEsc,1); rr(c,4,-1,2,10,1); fs(c,PAL.cromoEsc,1);
      ell(c,0,16,11,2.6); c.fillStyle = '#8EC5E8'; c.fill();
      drawWrench(c,13,-11,0.8,0.78);
    } else if (id === 'm-cafeteira'){
      drawIcon(c,'coffee',-8,2,0.8); drawIcon(c,'coffee',6,4,0.8);
      drawWrench(c,14,-11,0.8,0.78);
    } else if (id === 'cafeteira'){
      drawIcon(c,'coffee',-8,0,0.8); drawIcon(c,'coffee',8,2,0.8);
    } else if (id === 'bandeja'){
      ell(c,0,6,17,5); fs(c,PAL.inox,2);
      drawIcon(c,'juice',-8,-4,0.55); drawIcon(c,'juice',0,-5,0.55); drawIcon(c,'coffee',9,-1,0.5);
    } else if (id === 'luvas'){   // v12.13: o par de luvas de borracha amarelas, com o punho
      [[-9,-1],[9,1]].forEach(([x,r]) => { c.save(); c.translate(x,2); c.rotate(r * 0.1); rr(c,-5.5,6,11,8,2); fs(c,'#E9B72E',1.8); rr(c,-7,-6,14,14,5); fs(c,'#F2C84B',2);
        [[-6,-4],[-2,-6],[2,-6],[6,-4]].forEach(f => { rr(c,f[0]-1.8,f[1]-9,3.6,9,1.8); fs(c,'#F2C84B',1.5); });
        c.restore(); });
      c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-13,-4,2,5); c.fillRect(5,-3,2,5);
    } else if (id === 'bandejaG'){   // v12.13: a bandeja de inox, maior, com 3 pratinhos
      ell(c,0,7,22,6); fs(c,PAL.inox,2);
      [-12,0,12].forEach((x,i) => { ell(c,x,1 - (i === 1 ? 1 : 0),8.5,3); fs(c,'#fff',1.6); ell(c,x,0 - (i === 1 ? 1 : 0),4.6,1.6); fs(c,'#f2f0e8',1); });
    } else if (id === 'amortece'){   // v12.13: o tênis branco com a faixa verde-água e o solado de gel
      c.beginPath(); c.moveTo(-14,4); c.lineTo(-14,-9); c.lineTo(-6,-11); c.lineTo(0,-3); c.lineTo(12,1); c.quadraticCurveTo(16,3,14,7); c.lineTo(-14,7); c.closePath(); fs(c,'#fff',2);
      c.fillStyle = '#3FB8A8'; c.beginPath(); c.moveTo(-14,-1); c.lineTo(-2,-1); c.lineTo(2,3); c.lineTo(-14,3); c.closePath(); c.fill();
      rr(c,-15,6,30,5,2.5); fs(c,'#BFE9E2',1.8); c.strokeStyle = '#3FB8A8'; c.lineWidth = 1; [-8,-2,4,10].forEach(x => { c.beginPath(); c.moveTo(x,7); c.lineTo(x,10); c.stroke(); });
      c.strokeStyle = PAL.tinta; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-3,-6); c.lineTo(0,-8); c.moveTo(0,-3.5); c.lineTo(3,-5.5); c.stroke();
    } else if (id === 'pochete'){   // v12.13: a pochete vinho: a bolsinha, o zíper e a cinta
      c.strokeStyle = '#4E1B26'; c.lineWidth = 3; c.beginPath(); c.moveTo(-19,-9); c.lineTo(-11,-8); c.moveTo(11,-8); c.lineTo(19,-9); c.stroke();
      rr(c,-12,-9,24,17,6); fs(c,'#7A2E3B',2); c.strokeStyle = '#4E1B26'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-9,-3); c.lineTo(9,-3); c.stroke();
      rr(c,5,-5,5,3.4,1.2); fs(c,PAL.mostarda,1.2); rr(c,-8,0,16,6,3); fs(c,'#8E3A49',1.4);
    } else if (id === 'gala'){   // v12.13: a gravata-borboleta vinho
      c.beginPath(); c.moveTo(0,0); c.lineTo(-15,-9); c.lineTo(-15,9); c.closePath(); fs(c,'#7A2E3B',2);
      c.beginPath(); c.moveTo(0,0); c.lineTo(15,-9); c.lineTo(15,9); c.closePath(); fs(c,'#7A2E3B',2);
      rr(c,-4,-5,8,10,2.5); fs(c,'#9A3C4C',1.8); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-12,-3); c.lineTo(-5,-1); c.moveTo(12,-3); c.lineTo(5,-1); c.stroke();
    } else if (id === 'cardMesa'){   // v12.13.1: o cardapinho em pé: o triângulo creme com a borda e a linha de texto
      c.beginPath(); c.moveTo(-11,12); c.lineTo(11,12); c.lineTo(0,-14); c.closePath(); fs(c,PAL.creme,2.2);
      c.fillStyle = PAL.cromoEsc; c.fillRect(-4,-1,8,1.8); c.fillRect(-6,4,12,1.8);
    } else if (id === 'compactador'){   // v12.13.1: a caixa de inox com a faixa amarela
      rr(c,-14,-15,28,30,4); fs(c,PAL.inox,2); c.fillStyle = PAL.alerta; c.fillRect(-13,-11,26,6); circ(c,0,6,6); fs(c,PAL.tinta,1.4);
      c.strokeStyle = PAL.ok; c.lineWidth = 2.4; c.beginPath(); c.arc(0,6,4.6,-Math.PI/2,Math.PI*0.7); c.stroke();
    } else if (id === 'campainha'){   // v12.13.1: a campainha dourada de balcão
      c.beginPath(); c.moveTo(-17,10); c.lineTo(17,10); c.lineTo(17,14); c.lineTo(-17,14); c.closePath(); fs(c,'#8B6A12',1.8);
      c.beginPath(); c.arc(0,10,13,Math.PI,0); c.closePath(); fs(c,PAL.mostarda,2); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-8,0,3,5);
      rr(c,-2,-7,4,6,1.5); fs(c,'#8B6A12',1.4);
    } else if (id === 'arcond'){   // v12.13.1: o split branco com a grade e os tracinhos de vento
      rr(c,-18,-13,36,16,4); fs(c,'#F4F6F7',2); rr(c,-14,-3,28,4,1.5); fs(c,'#B9C0C6',1.2);
      c.strokeStyle = '#8EC5E8'; c.lineWidth = 2; c.lineCap = 'round'; [-10,0,10].forEach(x => { c.beginPath(); c.moveTo(x,7); c.quadraticCurveTo(x+3,11,x,15); c.stroke(); }); c.lineCap = 'butt';
    } else if (id === 'lavaLoucas'){   // v12.13.2: a máquina de inox com a luzinha verde
      rr(c,-15,-13,30,28,4); fs(c,PAL.inox,2); rr(c,-11,-1,22,12,3); fs(c,PAL.cromoEsc,1.4); circ(c,9,-8,2.4); fs(c,PAL.ok,1);
    } else if (id === 'luzJantar'){   // v12.13.2: a luminária pendente âmbar
      c.strokeStyle = PAL.tinta; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0,-18); c.lineTo(0,-6); c.stroke();
      c.beginPath(); c.moveTo(-14,8); c.quadraticCurveTo(-14,-6,0,-6); c.quadraticCurveTo(14,-6,14,8); c.closePath(); fs(c,'#E8A33D',2); circ(c,0,10,3.4); fs(c,'#FFE9A6',1.2);
    } else if (id === 'clima'){   // v12.13.2: o painel comprido com os tracinhos de vento
      rr(c,-20,-12,40,13,3); fs(c,'#F7F8F9',2); c.strokeStyle = '#B9C0C6'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-16,-8); c.lineTo(16,-8); c.moveTo(-16,-4); c.lineTo(16,-4); c.stroke();
      c.strokeStyle = '#8EC5E8'; c.lineWidth = 2; c.lineCap = 'round'; [-12,0,12].forEach(x => { c.beginPath(); c.moveTo(x,6); c.quadraticCurveTo(x+3,10,x,14); c.stroke(); }); c.lineCap = 'butt';
    } else if (id === 'triturador'){
      rr(c,-11,-14,22,16,3); fs(c,'#8E99A6',2); rr(c,-13,-17,26,5,2); fs(c,PAL.cromo,1.6);
      rr(c,-10,2,20,12,3); fs(c,PAL.inox,1.8);
      for (let i=0;i<3;i++){ c.save(); c.translate(0,8); c.rotate(i*TAU/3); rr(c,-1.2,-5,2.4,5,1); fs(c,PAL.cromoEsc,1); c.restore(); }
    } else if (id === 'sudoku'){
      // livrinho de Sudoku: capa azul com a lombada, a página com a grade 3×3 e alguns números
      rr(c,-13,-16,26,32,3); fs(c,'#2F5D8C',2); c.fillStyle = '#244A70'; c.fillRect(-13,-16,5,32);
      rr(c,-6,-12,16,16,1.5); fs(c,'#fff',1.4);
      c.strokeStyle = PAL.tinta; c.lineWidth = 0.9;
      for (let i=1;i<3;i++){ const d = -6 + i*5.33; c.beginPath(); c.moveTo(d,-12); c.lineTo(d,4); c.moveTo(-6,-12 + i*5.33); c.lineTo(10,-12 + i*5.33); c.stroke(); }
      [[-3.3,-9,'5'],[7.4,-3.7,'3'],[2,1.7,'8']].forEach(n => txt(c,n[2],n[0],n[1],5.5,PAL.tinta,'center',FB));
      txt(c,'SUDOKU',3,10,5,'#fff','center',FD);
    } else if (id === 'd-espada'){   // decoração (v8.6.5): os próprios enfeites, menores
      c.scale(0.42,0.42); drawVasoEspada(c,0,50);
    } else if (id === 'd-lata'){
      c.scale(0.8,0.8); drawTemperos(c,0,14);
    } else if (id === 'd-samambaia'){
      c.scale(0.78,0.78); drawSamambaia(c,0,-4,1);
    } else if (id === 'd-foto'){
      drawFotoRosa(c,0,3,0.8,game.ponto.nivel >= 3);
    } else if (id === 'd-giz'){
      c.scale(0.68,0.68); drawGiz(c,0,30,1,game);
    } else if (id === 'd-placa'){
      c.rotate(-0.12); c.strokeStyle = 'rgba(34,32,28,.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-12,-6); c.lineTo(0,-16); c.lineTo(12,-6); c.stroke();
      rr(c,-19,-7,38,18,3); fs(c,'#F4E2C0',2);
      c.beginPath(); c.moveTo(0,8); c.bezierCurveTo(-11,0,-6,-9,0,-3); c.bezierCurveTo(6,-9,11,0,0,8); c.closePath(); c.fillStyle = PAL.perigo; c.fill();
    } else if (id === 'd-toalha'){
      if (game.ponto.id === 'garagem'){ drawToalha(c,-17,6,34); drawToalhaEnfeites(c,0,6,17); }
      else { rr(c,-19,-4,38,14,5); fs(c,PAL.formica,2); drawEnfeiteMesa(c,game,{ cx:0, cy:14, hx:27, toalha:true, id:'' },0); }   // v11.16.1: o enfeite do ponto de agora
    } else if (id === 'd-violeta'){
      c.scale(0.9,0.9); drawCactos(c,0,12,1);
    } else if (id === 'd-anturio'){
      c.scale(0.8,0.8); drawAnturio(c,0,22,1);
    } else if (id === 'd-pendente'){
      c.scale(0.78,0.78); drawJiboia(c,0,-4,1);
    } else if (id === 'd-orqArranjo'){
      c.scale(0.46,0.46); drawBonsai(c,0,44,1);
    } else if (id === 'd-espelho'){
      c.scale(0.9,0.9); drawEspelho(c,0,2,1);
    } else if (id === 'd-palmeira'){
      c.scale(0.34,0.34); drawPalmeira(c,0,60,1);
    } else if (id === 'd-vinhos'){
      c.scale(0.4,0.4); drawEstanteVinhos(c,0,52,1);
    } else if (id === 'd-cortina'){
      drawCortinaLinho(c,{ x0:-10, x1:10, y0:-8, y1:14 });
    } else if (id === 'd-arandela'){
      c.scale(1.6,1.6); drawArandela(c,0,0);
    } else if (id === 'jarra'){
      c.scale(0.8,0.8); drawJarraSuco(c,0,22,1);
    } else if (id === 'tvs'){
      [[-14,-6],[0,-6],[14,-6]].forEach((p,i) => { rr(c,p[0]-7,p[1]-5,14,10,2); fs(c,PAL.tinta,1.4); rr(c,p[0]-5.5,p[1]-3.5,11,7,1.5); fs(c,['#1E4FA8','#3E9B4F','#E8A0B4'][i],1); });
      txt(c,'♪',-2,14,14,PAL.faixa,'center',FB);
    } else if (id === 'fogao-ind'){
      rr(c,-18,-14,36,28,3); fs(c,PAL.inox,2);
      [[-10,-7],[0,-7],[10,-7],[-10,4],[0,4],[10,4]].forEach(p => { circ(c,p[0],p[1],4.2); fs(c,'#555',1.5); circ(c,p[0],p[1],1.6); fs(c,PAL.alerta,1); });
      for (let i=0;i<5;i++){ circ(c,-12 + i*6,11,1.3); fs(c,PAL.cromoEsc,1); }
    } else if (id === 'assento'){
      drawCadeirinha(c,-9,14,0.9); drawBanquinho(c,12,14,0.9);
    } else if (id === 'mudanca'){   // a fábrica: galpão com a chaminé e a faixa de carga
      rr(c,-16,-4,32,20,2); fs(c,'#B9B4A6',2); rr(c,8,-18,7,16,1); fs(c,PAL.inox,1.6);
      c.beginPath(); c.moveTo(-16,-4); c.lineTo(-8,-12); c.lineTo(0,-4); c.lineTo(8,-12); c.lineTo(16,-4); c.fillStyle = '#9AA0A6'; c.fill(); c.strokeStyle = PAL.tinta; c.lineWidth = 1.6; c.stroke();
      rr(c,-6,6,12,10,1); fs(c,PAL.cromo,1.6); c.fillStyle = PAL.mostarda; c.fillRect(-16,16,32,2.5);
    } else if (id === 'mudanca-av'){   // v9.1: o restaurante da avenida: fachada com o toldo listrado vinho e creme
      rr(c,-16,-6,32,22,2); fs(c,'#EDE3CF',2); rr(c,-6,4,12,12,1.5); fs(c,'#BFE3F2',1.6); rr(c,-14,-1,7,8,1); fs(c,'#BFE3F2',1.2); rr(c,7,-1,7,8,1); fs(c,'#BFE3F2',1.2);
      for (let i=0;i<6;i++){ c.beginPath(); c.moveTo(-17 + i*5.7,-14); c.lineTo(-17 + (i+1)*5.7,-14); c.lineTo(-17 + (i+1)*5.7,-6); c.quadraticCurveTo(-17 + (i+0.5)*5.7,-2,-17 + i*5.7,-6); c.closePath(); fs(c,i % 2 ? '#F6EBD3' : '#7A1F3A',1.2); }
      circ(c,13,-17,4); c.fillStyle = '#F2C230'; c.fill();
    } else if (id === 'mudanca-te'){   // v10: o prédio alto com o terraço iluminado no topo
      rr(c,-9,-12,18,30,1.5); fs(c,'#4B5563',2);
      for (let r=0;r<4;r++) for (let k=0;k<2;k++){ c.fillStyle = (r + k) % 3 ? '#F2D27A' : '#9AA7B8'; c.fillRect(-6 + k*7,-6 + r*6,4,3.4); }
      rr(c,-13,-17,26,6,1.5); fs(c,'#F4E8D0',1.8);   // o terraço
      c.strokeStyle = '#C9953A'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-12,-17); c.lineTo(-12,-21); c.moveTo(12,-17); c.lineTo(12,-21); c.moveTo(-12,-20); c.lineTo(12,-20); c.stroke();
      c.fillStyle = 'rgba(255,214,110,.5)'; c.beginPath(); c.arc(0,-14,11,Math.PI,0); c.fill();
      rr(c,-3,11,6,7,1); fs(c,'#D9A93A',1.4);
    } else if (id === 'poltronas'){   // v10: a poltrona de veludo verde-garrafa do foyer
      rr(c,-11,-14,22,17,6); fs(c,'#2F5D45',2); rr(c,-14,-4,28,12,5); fs(c,'#3C7358',2);
      rr(c,-17,-6,7,15,3); fs(c,'#2F5D45',1.6); rr(c,10,-6,7,15,3); fs(c,'#2F5D45',1.6);
      c.fillStyle = '#C9953A'; c.fillRect(-12,9,3,5); c.fillRect(9,9,3,5);
      c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(-8,-11,4,10);
    } else if (id === 'aguas'){   // v9.1: as águas saborizadas: três garrafas numa mesinha redonda
      ell(c,0,10,17,5); fs(c,PAL.madeira,1.8);
      SABORES.forEach((s,i) => drawGarrafa(c,-10 + i*10,12 + (i === 1 ? 1 : 0),s.cor,i));
    } else if (id === 'sofas'){   // v9.1: o sofá verde-musgo com as almofadas
      rr(c,-17,-8,34,15,5); fs(c,'#4C683F',2); rr(c,-13,-1,26,10,3); fs(c,'#6E8E5B',1.6);
      rr(c,-19,-3,7,14,3); fs(c,'#58774A',1.6); rr(c,12,-3,7,14,3); fs(c,'#58774A',1.6);
      c.save(); c.translate(-6,-5); c.rotate(-0.18); rr(c,-4,-4,8,8,2); fs(c,'#E8B43A',1.2); c.restore();
      c.save(); c.translate(7,-5); c.rotate(0.18); rr(c,-4,-4,8,8,2); fs(c,'#D9644A',1.2); c.restore();
      c.fillStyle = PAL.madeiraEsc; c.fillRect(-14,9,3,4); c.fillRect(11,9,3,4);
    } else if (id === 'luxo'){   // v10.7: o brilhante da aba Luxo
      c.beginPath(); c.moveTo(-14,-6); c.lineTo(-8,-14); c.lineTo(8,-14); c.lineTo(14,-6); c.lineTo(0,14); c.closePath(); fs(c,'#BFE9F6',2);
      c.strokeStyle = PAL.tinta; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-14,-6); c.lineTo(14,-6); c.moveTo(-8,-14); c.lineTo(-4,-6); c.lineTo(0,14); c.moveTo(8,-14); c.lineTo(4,-6); c.lineTo(0,14); c.moveTo(-4,-6); c.lineTo(0,-14); c.lineTo(4,-6); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(-10,-7); c.lineTo(-7,-12); c.lineTo(-3,-7); c.closePath(); c.fill();
      c.fillStyle = '#F2C94C'; [[15,-12],[-16,-13]].forEach(p => { c.beginPath(); c.moveTo(p[0],p[1] - 4); c.lineTo(p[0] + 1.2,p[1] - 1.2); c.lineTo(p[0] + 4,p[1]); c.lineTo(p[0] + 1.2,p[1] + 1.2); c.lineTo(p[0],p[1] + 4); c.lineTo(p[0] - 1.2,p[1] + 1.2); c.lineTo(p[0] - 4,p[1]); c.lineTo(p[0] - 1.2,p[1] - 1.2); c.closePath(); c.fill(); });
    } else if (id === 'd-pisca'){
      c.strokeStyle = '#2B2A26'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-18,-6); c.quadraticCurveTo(-9,10,0,-4); c.quadraticCurveTo(9,10,18,-6); c.stroke();
      [[-14,0,'#FF6B5B'],[-8,4,'#FFD84A'],[-2,1,'#5BC27A'],[6,3,'#5AA9F2'],[13,-1,'#FFB347']].forEach(b => { circ(c,b[0],b[1] + 2,3); fs(c,b[2],1); });
    } else if (id === 'd-chita'){
      c.save(); c.beginPath(); c.moveTo(-14,-14); c.lineTo(14,-14); c.lineTo(14,9); c.quadraticCurveTo(9,15,5,9); c.quadraticCurveTo(0,15,-5,9); c.quadraticCurveTo(-9,15,-14,9); c.closePath(); c.fillStyle = '#F8E7B8'; c.fill(); c.clip(); pintaChita(c,-14,-14,28,30); c.restore();
      c.beginPath(); c.moveTo(-14,-14); c.lineTo(14,-14); c.lineTo(14,9); c.quadraticCurveTo(9,15,5,9); c.quadraticCurveTo(0,15,-5,9); c.quadraticCurveTo(-9,15,-14,9); c.closePath(); c.strokeStyle = PAL.tinta; c.lineWidth = 1.6; c.stroke();
      rr(c,-17,-17,34,4,1.5); fs(c,'#5B3A21',1.2);
    } else if (id === 'd-luminaria'){
      c.scale(0.8,0.8); drawLuminaria(c,0,2); c.fillStyle = 'rgba(255,255,255,0)';
    } else if (id === 'd-quadros'){
      c.save(); c.translate(0,0); drawQuadro(c,0,0,30,36,0); c.restore();
    } else if (id === 'd-lustre'){
      c.scale(0.55,0.55); drawLustre(c,0,-4,0);
    } else if (id === 'm-madeira' || id === 'm-linho' || id === 'm-marmore'){   // o degrau do jogo de mesas: o tampo e as pernas
      c.fillStyle = id === 'm-marmore' ? '#9A948A' : PAL.madeiraEsc; c.fillRect(-13,6,3,10); c.fillRect(10,6,3,10);
      if (id === 'm-linho'){
        c.beginPath(); c.moveTo(-17,-6); c.lineTo(17,-6); c.lineTo(18,12); c.quadraticCurveTo(12,15,6,12); c.quadraticCurveTo(0,15,-6,12); c.quadraticCurveTo(-12,15,-18,12); c.closePath(); fs(c,'#FFFFFF',2);
        c.fillStyle = 'rgba(140,170,200,.5)'; c.fillRect(-17,6,35,2);
      } else {
        rr(c,-18,-4,36,11,3); fs(c,id === 'm-marmore' ? '#BDB6AA' : '#7A4B22',2); rr(c,-18,-8,36,11,3); fs(c,id === 'm-marmore' ? '#F4F1EC' : '#C99A5B',2);
        c.strokeStyle = id === 'm-marmore' ? 'rgba(120,125,140,.5)' : 'rgba(90,50,20,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-13,-4); c.quadraticCurveTo(0,-7,13,-4); c.stroke();
        if (id === 'm-marmore'){ c.strokeStyle = '#C9953A'; c.lineWidth = 1.2; rr(c,-16,-6.5,32,6,2); c.stroke(); }
      }
    } else if (id === 'm-acolch'){   // a cadeira acolchoada
      c.strokeStyle = PAL.cromoEsc; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-9,6); c.lineTo(-10,16); c.moveTo(9,6); c.lineTo(10,16); c.stroke();
      rr(c,-12,-16,24,24,6); fs(c,'#D9644A',2); rr(c,-8,-12,16,15,5); fs(c,'#F0987F',1.4);
      ell(c,0,6,13,4.5); fs(c,'#F0987F',1.8); c.strokeStyle = 'rgba(34,32,28,.3)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0,-10); c.lineTo(0,0); c.stroke();
    } else if (id === 'd-tulipa'){
      c.scale(0.62,0.62); drawTulipas(c,0,12,1);
    } else if (id === 'd-copo'){
      c.scale(0.62,0.62); drawCopoLeite(c,0,26,1);
    } else if (id === 'd-orquidea'){
      c.scale(0.62,0.62); drawOrquidea(c,0,26,1);
    } else if (id === 'g-salao'){   // v8.6.15: cartão Salão (mesa redonda com duas cadeiras)
      ell(c,0,4,15,8); fs(c,PAL.formica,2); rr(c,-3,10,6,8,1); fs(c,PAL.madeiraEsc,1.4);
      [-1,1].forEach(d => { rr(c,d*19-5,-6,10,10,2); fs(c,CHAIRS[d > 0 ? 3 : 1].c,1.6); });
    } else if (id === 'cardapio'){   // v9.0.1: um pastel e uma coxinha lado a lado
      c.scale(0.55,0.55); drawDish(c, 'pastel', -26, 4, 1.7, false, 'frango', false); drawDish(c, 'coxinha', 26, 4, 1.7, false, 'frango', false);
    } else if (id === 'ventilador'){
      for (let i=0;i<4;i++){ c.save(); c.rotate(i*Math.PI/2 + 0.4); ell(c,0,-8,4.5,9); fs(c,i%2?PAL.cromo:'#e8edf1',1.8); c.restore(); }
      circ(c,0,0,3.5); fs(c,PAL.mostarda,1.8);
    } else if (id === 'louca'){   // v10.1: o prato fino, com a borda dourada e a estrela
      circ(c,0,0,15); fs(c,'#fff',2); circ(c,0,0,10.5); c.strokeStyle = PAL.mostarda; c.lineWidth = 2; c.stroke();
      star(c,0,0.5,5.2,PAL.mostarda);
    } else {
      for (let i=0;i<5;i++){ ell(c,0,8-i*4,15,4.5); fs(c,i%2?'#f2f0e8':'#fff',1.8); }
      ell(c,0,-8,9,2.2); c.strokeStyle = PAL.cromo; c.lineWidth = 1.2; c.stroke();
    }
  });
}
/* v8.6.15: a lojinha tem 4 grupos; cada um mostra cartões (ícone e nome) e o cartão abre a seção. shopTab = a seção aberta (null = os cartões do grupo) */
let shopGrupo = 'lanchonete', shopTab = null;
const SHOP_GRUPOS = [
  { id:'lanchonete', nome:'Lanchonete', secoes:['cardapio', 'melhorias', 'salao', 'luxo', 'manut', 'divulga'] },
  { id:'equipe', nome:'Equipe', secoes:['bia', 'tonhao', 'dani', 'joca', 'cami', 'anselmo', 'lia'] },
  { id:'dinheiro', nome:'Dinheiro', secoes:['banco', 'mudanca', 'caixa'] },
  { id:'gurugol', nome:'Gúgou', secoes:['gurugol'] }];
const SHOP_SECOES = {
  cardapio:{ nome:'Cardápio', icon:'cardapio', build:g => buildCardapio(g) },
  melhorias:{ nome:'Melhorias', icon:'ventilador', build:g => buildMelhorias(g) },
  salao:{ nome:'Salão', icon:'g-salao', build:g => buildSalao(g) },
  luxo:{ nome:'Luxo', icon:'luxo', build:g => buildLuxo(g) },   // v10.7: no lugar da Decoração
  manut:{ nome:'Manutenção', icon:'m-fogao', build:g => buildManut(g) },
  divulga:{ nome:'Divulgação', icon:'div-redes', build:g => buildDivulga(g) },
  bia:{ nome:'Bia', icon:'bia', build:g => buildBia(g) },
  tonhao:{ nome:'Tonhão', icon:'tonhao', build:g => buildTonhao(g) },
  dani:{ nome:'Dani', icon:'dani', build:g => buildDani(g) },
  joca:{ nome:'Joca', icon:'joca', build:g => buildJoca(g) },
  cami:{ nome:'Cami', icon:'cami', build:g => buildCami(g) },
  anselmo:{ nome:'Anselmo', icon:'anselmo', build:g => buildAnselmo(g) },
  lia:{ nome:'Lia', icon:'lia', build:g => buildLia(g) },
  banco:{ nome:'Banco', icon:'banco', build:g => buildBanco(g) },
  mudanca:{ nome:'Mudança', icon:'mudanca', build:g => buildMudanca(g) },
  caixa:{ nome:'Caixa', icon:'contas', build:g => buildCaixa(g) },
  gurugol:{ nome:'Gúgou', icon:'contas', build:g => buildGurugol(g) }};
const SHOP_ANTIGAS = { equipe:'tonhao', cursos:'cardapio', decor:'luxo' };   // nomes das abas antigas, para os testes e capturas
function shopGrupoDe(sec){ const g = SHOP_GRUPOS.find(x => x.secoes.indexOf(sec) >= 0); return g ? g.id : 'lanchonete'; }
let shopTopo = false;   // v11.10: trocar de grupo, abrir seção ou voltar leva o grid ao alto; comprar na mesma seção mantém o lugar
function shopAbrir(sec){ sec = SHOP_ANTIGAS[sec] || sec; shopGrupo = shopGrupoDe(sec); shopTab = game.cartaoAberto(sec) && shopSecoesVis(SHOP_GRUPOS.find(x => x.id === shopGrupo)).indexOf(sec) >= 0 ? sec : null; shopTopo = true; buildShop(); }   // v9.0.4: cartão fechado abre só o grupo
function shopGrupoAbrir(g){ shopGrupo = g; shopTab = g === 'gurugol' ? 'gurugol' : null; shopTopo = true; buildShop(); }
/* as seções do grupo que aparecem agora: a Mudança só depois do cap. 3 (v9) e enquanto há ponto para onde ir */
/* v9.6.12: na História, a Dani só entra na lojinha quando chega (cap. 2): nem o cartão dela no grupo Equipe, nem a seção */
function daniNaLoja(){ return !(HIST.on && game.save.histV === 1) || game.daniChegou; }
function shopSecoesVis(grupo){ return grupo.secoes.filter(id => (id !== 'mudanca' || game.mudancaVisivel) && (id !== 'dani' || daniNaLoja()) && (id !== 'divulga' || divulgaAberta(game.shopNext, game.save)) && game.cartaoAberto(id)); }   // v9.0.4: e o cartão já aberto
/* v9.1, v10: o ícone do cartão Mudança segue o ponto de destino */
function iconeMudanca(p){ return p && p.id === 'avenida' ? 'mudanca-av' : p && p.id === 'terraco' ? 'mudanca-te' : 'mudanca'; }
let mudarPede = false;   // o 1º toque em "Mudar" pede a confirmação
function shopCartoes(grid, grupo){
  shopSecoesVis(grupo).forEach(id => {
    const sc = SHOP_SECOES[id], b = el('button', null); b.type = 'button'; b.setAttribute('data-sec', id);
    b.appendChild(upgradeIcon(id === 'mudanca' ? iconeMudanca(game.proximoPonto) : sc.icon)); const nome = el('b', null, sc.nome); b.appendChild(nome);   // v9.1: o ícone segue o ponto de destino (v10: e o Terraço)
    if (grupo.id === 'equipe' && fichaNoMax(id, game.manualReal)){ const e = el('span', 'estrela', ' ★'); e.setAttribute('role', 'img'); e.setAttribute('aria-label', 'No máximo'); nome.appendChild(e); }   // v12.15.3: a estrela também no cartão da Equipe
    if (id === 'manut'){   // v8.9.1: a cor segue o pior equipamento, com as faixas das barras
      const pior = Math.min.apply(null, MANUT.equip.map(q => game.manut[q.id]));
      if (pior < MANUT.vermelho){ b.classList.add('perigo'); b.setAttribute('aria-label', 'Manutenção: risco de quebra'); }
      else if (pior < MANUT.verde){ b.classList.add('alerta'); b.setAttribute('aria-label', 'Manutenção: precisa de revisão'); }
    }
    if (id === 'cardapio' && game.cardapioNovo.length){ b.classList.add('novo'); b.setAttribute('aria-label', 'Cardápio: tem curso novo que cabe no caixa'); }
    if (game.liberaNovo.indexOf(id) >= 0){ b.classList.add('novo'); b.setAttribute('aria-label', sc.nome + ': novo na lojinha'); }   // v9.0.4
    b.addEventListener('click', () => { Sfx.init(); Sfx.tap(); if (id === 'cardapio') game.cardVer(); game.liberaVer(id); shopTab = id; shopTopo = true; buildShop(); });
    grid.appendChild(b);
  });
}
/* v8.1: compra que usa o dinheiro já reservado para a folha (o que fica de fora ao abrir o dia aumenta): o botão fica
   em alerta e o 1º toque só avisa o que vai ficar de fora; o 2º compra */
function folhaAviso(b, cost, pagaBanco){
  folhaAvisoFolha(b, cost);
  // v9.6.13: depois dos avisos da folha (que têm prioridade; `pagaBanco` = o botão paga o próprio banco, sem aviso), avisa se a compra deixa o caixa abaixo da parcela do banco de hoje
  if (pagaBanco || b.getAttribute('data-aviso') || !(cost > 0) || devLivre() || !(game.devido > 0) || game.save.bank - cost >= game.devido) return;
  b.classList.add('warn');
  b.title = 'Depois desta compra, o caixa fica abaixo da parcela do banco de hoje (' + fmt(game.devido) + '): o lucro do dia precisa cobrir.';
  b.setAttribute('data-aviso', game.save.emp.atr ? 'Confirmar: parcela atrasada!' : 'Confirmar: pode faltar para o banco');
}
function folhaAvisoFolha(b, cost){
  // v8.3: com a chave da folha desligada, nada fica de fora: o aviso é o caixa no negativo no fim do dia
  if (!game.save.corta){
    if (!(cost > 0) || game.livre < 0 || game.livre - cost >= 0) return;
    b.classList.add('warn');
    b.title = 'Usa o dinheiro da folha: o dia ' + game.shopNext + ' paga tudo e o caixa pode fechar no negativo.';
    b.setAttribute('data-aviso', 'Confirmar: caixa no negativo');
    return;
  }
  const corte = cost > 0 ? game.cortesSe(cost) : [];
  if (corte.length <= game.cortesSe(0).length) return;
  b.classList.add('warn');
  b.title = 'Usa o dinheiro da folha: o dia ' + game.shopNext + ' abre sem ' + listaE(corte) + '.';
  b.setAttribute('data-aviso', 'Confirmar: sem ' + listaE(corte));
}
/* 1º toque num botão em alerta: troca o texto pelo aviso e devolve true (a compra fica para o 2º toque) */
function folhaPede(b){
  const t = b.getAttribute('data-aviso');
  if (!t || b.getAttribute('data-ok')) return false;
  b.setAttribute('data-ok', '1'); b.textContent = t; Sfx.tap();
  return true;
}
function shopBtn(text, cls, enabled, fn, cost, pagaBanco){
  const b = el('button', cls || 'btn', text); b.type = 'button';
  if (!enabled) b.disabled = true; else folhaAviso(b, cost, pagaBanco);
  b.addEventListener('click', () => { Sfx.init(); if (folhaPede(b)) return; if (fn()) buildShop(); else Sfx.boing(); });
  return b;
}
/* v9.6.8: o "?" no canto do cartão: abre a ficha dele no Manual */
function maisAjuda(card, ficha, nome){
  if (!ficha) return card;
  const b = el('button', 'qm', '?'); b.type = 'button'; b.setAttribute('aria-label', 'No Manual: ' + nome); b.setAttribute('data-ficha', ficha);
  b.addEventListener('click', () => { Sfx.init(); Sfx.tap(); game.manualVer(ficha); abrirManual(ficha, 'shop'); });   // v12.13.4: o "?" sempre abre a explicação
  card.appendChild(b); return card;
}
/* as linhas do quadro "agora → próximo nível" em bolinhas: defs [rótulo, campo, sentido] sobre a lista de níveis lv; a diária continua em R$ */
function nivRows(lv, defs, a, b){
  const f = (l, k, dir) => {
    if (!l) return null;
    const vals = lv.filter(x => x && x[k]).map(x => x[k]).filter((v, i, t) => t.indexOf(v) === i).sort((p, q) => dir * (p - q));
    return manualBolas(vals.indexOf(l[k]) + 1, vals.length);
  };
  return defs.map(d => [d[0], a ? f(a, d[1], d[2]) : null, f(b, d[1], d[2])]).concat([['Diária', a && fmt(a.pay), fmt(b.pay)]]);
}
function staffCard(icon, title, desc){
  const card = el('div', 'item'); card.appendChild(icon); card.appendChild(el('b', null, title)); if (desc) card.appendChild(el('span', null, desc));
  return card;
}
/* quadro "agora → próximo nível": linhas [rótulo, agora, depois]; agora == null mostra só o depois */
function staffNext(title, rows){
  const box = el('div', 'next');
  box.appendChild(el('b', null, title));
  rows.forEach(r => {
    const line = el('span', null, r[0] + ': ');
    if (r[1] != null && r[2].indexOf(r[1]) !== 0){ line.appendChild(document.createTextNode(r[1] + ' → ')); line.appendChild(el('strong', null, r[2])); }
    else line.appendChild(r[1] == null ? el('strong', null, r[2]) : document.createTextNode(r[2] + ' (igual)'));
    box.appendChild(line);
  });
  return box;
}
function buildBia(grid){ upgradeCartoes(grid, true); }
function buildTonhao(grid){
  const eq = game.save.equipe, bank = game.save.bank, T = STAFF.tonhao.levels;
  const canPay = extra => payroll(eq, cursosPay(game.save)) + extra <= bank;
  // Tonhão
  const tRows = (a, b) => nivRows(T, [['Rapidez', 'cook', -1], ['Capricho', 'crit', 1], ['Pia', 'wash', -1]], a, b);
  // v12.10: o nível ao alcance vem dos cursos do ponto (tonhaoNivelAlc); o aumento de salário só consolida o nível que eles já permitem. A barra: os cursos que faltam para o próximo nível do ponto
  const top = T.length - 1, alc = tonhaoNivelAlc(game.save.cursos, game.ponto), pronto = devLivre() || alc > eq.tonhao, prog = tonhaoProgresso(game.save.cursos, game.ponto);
  let c = staffCard(upgradeIcon('tonhao'), 'Tonhão · nível ' + (eq.tonhao + 1) + ' de ' + T.length);
  const xl = el('div', 'tonxp');
  xl.appendChild(el('span', null, eq.tonhao < top ? (pronto ? 'Pronto para o aumento!' : prog.total ? 'Cursos daqui' : 'Tudo o que tem aqui') : 'Nível máximo'));
  if (eq.tonhao < top){ const bar = el('div', 'tonxp-bar'), fi = el('i'); fi.style.width = Math.round((prog.total ? clamp(prog.feitos / prog.total, 0, 1) : 1) * 100) + '%'; bar.appendChild(fi); xl.appendChild(bar); }
  c.appendChild(xl);
  c.appendChild(eq.tonhao < top ? staffNext('Com o aumento (nível ' + (eq.tonhao + 2) + '):', tRows(T[eq.tonhao], T[eq.tonhao+1])) : staffNext('Nível máximo:', tRows(null, T[top])));
  let duo = el('div', 'duo');
  if (eq.tonhao < top){
    const dif = T[eq.tonhao+1].pay - T[eq.tonhao].pay;
    duo.appendChild(shopBtn('Aumento: +' + fmt(dif) + '/dia', 'btn', pronto && canPay(dif), () => game.setStaff('tonhao', eq.tonhao + 1)));
  }
  c.appendChild(duo); grid.appendChild(c);
  buildCursosFeitos(grid);
}
/* v9.0.1: na seção Tonhão, só a lista dos cursos concluídos; comprar é no Cardápio */
function buildCursosFeitos(grid){
  const cur = game.save.cursos, l = [];
  CURSOS.forEach(c => Object.keys(c.degraus).forEach(d => { const g = c.degraus[d], n = cursoNivel(cur, c.id, d); if (g.preco > 0 && n >= 1) l.push('Curso de ' + g.nome + ' (básico)'); if (g.av && n >= 2) l.push(g.av.nome + ' (avançado)'); }));   // v12.10: os degraus de todos os pontos
  const card = staffCard(upgradeIcon('cardapio'), 'Cursos de cardápio concluídos', l.length ? '' : 'Nenhum ainda.');
  l.forEach(t => card.appendChild(el('span', null, t)));
  card.setAttribute('data-ficha', 'l-cardapio');
  const ver = el('button', 'btn', 'Ver cursos'); ver.type = 'button';   // v12.14.5: o shopAbrir já refaz a tela; o shopBtn refaria de novo
  ver.addEventListener('click', () => { Sfx.init(); shopAbrir('cardapio'); });
  card.appendChild(ver);
  grid.appendChild(card);
}
function buildDani(grid){
  if (!daniNaLoja()) return;   // v9.6.10: na História, o cartão dela só aparece quando ela chega (cap. 2)
  const eq = game.save.equipe, bank = game.save.bank, D = STAFF.dani.levels;
  const canPay = extra => payroll(eq, cursosPay(game.save)) + extra <= bank;
  let c, duo;
  // Dani: só mostra as tarefas que ela já pode exercer (e só depois de contratada)
  const lv = eq.dani, sp = D[lv] || D[1];
  const avail = DANI_TASKS.filter(t => daniTaskOk(t.id, game.up, game.ponto)).map(t => daniTaskDe(t, game.ponto));
  const dRows = (a, b) => nivRows(D, [['Rapidez', 'speed', 1], ['Tarefas', 'tasks', 1]], a, b);
  const cap2 = game.save.cap >= 2 || devLivre() || lv > 0;   // v8.7: a Dani chega no capítulo 2 (no modo dev, desde o início)
  c = staffCard(upgradeIcon('dani'), lv ? 'Dani · ' + (lv === 1 ? 'aprendiz (' + fmt(D[1].pay) + '/dia)' : 'nível ' + (lv - 1) + ' de 3') : 'Dani (ajudante)',
    lv ? '' : (cap2 ? '' : 'Chega no capítulo 2.'));
  if (lv){
    const feitas = game.dani.tasks, sel = feitas.length;   // v9.2: as básicas do Joca não ocupam vaga; v9.6.3: só marca o que ela de fato faz (no nível 1 é 1 tarefa, mesmo com 2 guardadas)
    const tasks = el('div', 'tasks');
    avail.forEach(t => {
      const on = feitas.indexOf(t.id) >= 0;
      const b = el('button', null, t.short); b.type = 'button'; b.title = t.name; b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (!on && sel >= sp.tasks) b.disabled = true;
      if (BASICAS.indexOf(t.id) >= 0 && donoBasico(game) !== 'dani'){ b.disabled = true; b.title = t.name + ' (com ' + (donoBasico(game) === 'cami' ? 'a Cami' : 'o Joca') + ')'; }   // v9.2: o básico é do ajudante mais novo
      b.addEventListener('click', () => { Sfx.tap(); game.toggleDaniTask(t.id); buildShop(); });
      tasks.appendChild(b);
    });
    const livres = avail.filter(t => BASICAS.indexOf(t.id) < 0 || donoBasico(game) === 'dani').length, vagas = Math.min(sp.tasks, livres);   // v12.10.6: nos doces, conta só as que dá para marcar
    c.appendChild(el('span', 'full', 'Tarefas (' + Math.min(sel, vagas) + ' de ' + vagas + '):'));
    c.appendChild(tasks);
    if (donoBasico(game) !== 'dani') c.appendChild(el('span', 'cursos-lista', 'As tarefas da casa ficaram com ' + (donoBasico(game) === 'cami' ? 'a Cami' : 'o Joca') + '.'));
    if (game.up.espresso) c.appendChild(el('span', 'cursos-lista', 'O cafezinho agora é do Joca.'));
  }
  const dMax = D.length - 1;
  if (!lv && !cap2){ grid.appendChild(c); return; }
  // v8.9: o nível vem da experiência (trabalho e cursos); o aumento de salário só consolida o nível que ela já tem
  const xp = daniXp(game.save), pronto = devLivre() || lv < 1 || xp >= (D[lv+1] || D[dMax]).xp;
  if (lv){
    const xl = el('div', 'tonxp');
    xl.appendChild(el('span', null, lv < dMax ? (pronto ? 'Pronto para o aumento!' : 'Experiência') : 'Experiência · nível máximo'));
    if (lv < dMax){ const bar = el('div', 'tonxp-bar'), fi = el('i'); fi.style.width = Math.round(clamp((xp - D[lv].xp) / (D[lv+1].xp - D[lv].xp), 0, 1) * 100) + '%'; bar.appendChild(fi); xl.appendChild(bar); }
    const falta = DANI_XP.tarefas - ((+game.save.daniTar || 0) % DANI_XP.tarefas);
    xl.appendChild(el('small', null, 'Trabalho: ' + falta + (falta > 1 ? ' tarefas' : ' tarefa') + ' até o próximo ponto'));
    c.appendChild(xl);
  }
  const dp = n => n ? Object.assign({}, D[n], { pay:diariaDani({ dani:n }, game.save.daniCursos) }) : null;   // v10.5: a diária da linha já tem o degrau do curso
  c.appendChild(lv < dMax ? staffNext(lv ? 'Com o aumento:' : 'Se contratar (aprendiz):', dRows(dp(lv), dp(lv+1))) : staffNext('Nível máximo:', dRows(null, dp(dMax))));
  duo = el('div', 'duo');
  if (lv < dMax){
    const cd = game.save.daniCursos, dif = diariaDani({ dani:lv + 1 }, cd) - diariaDani({ dani:lv }, cd);   // v10.5: a diferença real na folha (com o degrau do curso)
    duo.appendChild(shopBtn(lv ? (dif > 0 ? 'Aumento: +' + fmt(dif) + '/dia' : 'Aumento: sem custo') : 'Contratar', 'btn', pronto && canPay(dif), () => game.setStaff('dani', lv + 1)));
  }
  c.appendChild(duo); grid.appendChild(c);
  if (game.daniChegou) buildDaniCursos(grid);
}
/* o cartão do Joca (v9.2): o ajudante do básico, níveis 2 a 4 (nível 1 a 3 na tela), com os cursos de atendimento dele */
/* v12.14.3: o aviso do curso do dia, só na seção de quem foi (no Cardápio, o de todos) */
function avisoCurso(grid, nome){ if (game.cursoMsg && (!nome || game.cursoMsg.indexOf(nome) >= 0)) grid.appendChild(el('p', 'cursomsg', game.cursoMsg)); }
function buildJoca(grid){
  const eq = game.save.equipe, sv = game.save, bank = sv.bank, J = STAFF.joca.levels, jMax = J.length - 1;
  const canPay = extra => payroll(eq, cursosPay(game.save)) + extra <= bank;
  const lv = eq.joca, sp = J[lv] || J[2];
  const avail = BASICAS.filter(id => daniTaskOk(id, game.up, game.ponto)).map(id => daniTaskDe(DANI_TASKS.find(d => d.id === id), game.ponto));
  const jRows = (a, b) => nivRows(J, [['Rapidez', 'speed', 1], ['Tarefas', 'tasks', 1]], a, b);
  const c = staffCard(upgradeIcon('joca'), lv ? 'Joca · nível ' + (lv - 1) + ' de 3' : 'Joca (ajudante)',
    lv ? '' : '');
  if (lv){
    const esp = game.up.espresso ? 1 : 0, cami = donoBasico(game) === 'cami', vagas = sp.tasks - esp;   // v9.3: o café (cafezinho e espresso) ocupa 1 vaga fixa
    const sel = game.joca.tasks.filter(id => id !== 'cafe').length, tasks = el('div', 'tasks');
    avail.forEach(t => {
      const on = cami ? eq.jocaTasks.indexOf(t.id) >= 0 : game.joca.tasks.indexOf(t.id) >= 0;
      const b = el('button', null, t.short); b.type = 'button'; b.title = t.name; b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if ((!on && sel >= vagas) || cami) b.disabled = true;
      b.addEventListener('click', () => { Sfx.tap(); game.toggleJocaTask(t.id); buildShop(); });
      tasks.appendChild(b);
    });
    if (!cami){ c.appendChild(el('span', 'full', 'Tarefas (' + Math.min(sel, vagas) + ' de ' + vagas + '):')); c.appendChild(tasks); }
    if (esp) c.appendChild(el('span', 'cursos-lista', 'O café é dele.'));
    if (cami) c.appendChild(el('span', 'cursos-lista', 'As tarefas da casa ficaram com a Cami.'));
    const xp = jocaXp(sv), xl = el('div', 'tonxp');
    xl.appendChild(el('span', null, lv < jMax ? ((devLivre() || xp >= J[lv+1].xp) ? 'Pronto para o aumento!' : 'Experiência') : 'Experiência · nível máximo'));
    if (lv < jMax){ const bar = el('div', 'tonxp-bar'), fi = el('i'); fi.style.width = Math.round(clamp((xp - J[lv].xp) / (J[lv+1].xp - J[lv].xp), 0, 1) * 100) + '%'; bar.appendChild(fi); xl.appendChild(bar); }
    const falta = JOCA_XP.tarefas - ((+sv.jocaTar || 0) % JOCA_XP.tarefas);
    xl.appendChild(el('small', null, 'Trabalho: ' + falta + (falta > 1 ? ' tarefas' : ' tarefa') + ' até o próximo ponto'));
    c.appendChild(xl);
  }
  const xp = jocaXp(sv), pronto = devLivre() || lv < 2 || xp >= (J[lv+1] || J[jMax]).xp;
  const jp = n => n ? Object.assign({}, J[n], { pay:diariaJoca({ joca:n }, sv.jocaCursos) }) : null;   // v10.5: a diária da linha já tem o degrau do curso
  c.appendChild(lv < jMax ? staffNext(lv ? 'Com o aumento:' : 'Se contratar (nível 1):', jRows(jp(lv), jp(lv ? lv+1 : 2))) : staffNext('Nível máximo:', jRows(null, jp(jMax))));
  const duo = el('div', 'duo');
  if (lv < jMax){
    const cj = sv.jocaCursos, dif = diariaJoca({ joca:lv ? lv + 1 : 2 }, cj) - diariaJoca({ joca:lv }, cj);   // v10.5: a diferença real na folha (com o degrau do curso)
    duo.appendChild(shopBtn(lv ? (dif > 0 ? 'Aumento: +' + fmt(dif) + '/dia' : 'Aumento: sem custo') : 'Contratar', 'btn', pronto && canPay(dif), () => game.setStaff('joca', lv ? lv + 1 : 2)));
  }
  c.appendChild(duo); grid.appendChild(c);
  avisoCurso(grid, 'Joca');
  const maxN = jocaNivelXp(sv) === jMax;   // v12.12.2: como a Dani, no nível máximo os cursos sem item (só experiência) que ele não fez somem
  JOCA_CURSOS.filter(q => !q.item && cursoDaniVis(q, game.ponto) && !(maxN && !sv.jocaCursos[q.id])).forEach(q => {
    const feito = !!sv.jocaCursos[q.id], card = el('div', 'item' + (feito ? ' own' : ''));
    card.setAttribute('data-ficha', 'k-joca-' + q.id);
    card.appendChild(upgradeIcon('joca'));
    card.appendChild(el('b', null, 'Curso de ' + q.nome));
    card.appendChild(el('span', 'cursos-lista', '+' + JOCA_XP.curso + ' de experiência'));
    if (!feito && game.jocaCursoTrava) card.appendChild(el('span', 'cursos-lista', 'Em curso'));
    card.appendChild(feito ? shopBtn('Curso feito', 'btn', false, () => false) : shopBtn('Comprar ' + fmt(q.preco), 'btn', lv > 0 && !game.jocaCursoTrava && bank >= q.preco, () => game.buyJocaCurso(q.id), q.preco));
    grid.appendChild(card);
  });
}
/* cursos da Dani (v8.9): três cartões, +2 de experiência cada; um por lojinha, à parte do curso do Tonhão */
/* o cartão da Cami (v9.3): atendimento, chega no nível 1 e sobe só por curso (o salário sobe junto); fica com o básico da casa */
function buildCami(grid){
  const eq = game.save.equipe, sv = game.save, bank = sv.bank, C = STAFF.cami.levels, cMax = (game.ponto.nivel >= 4 || devLivre()) ? C.length - 1 : 3;   // v10.3: o nível 4 é do Terraço (v10.8: e o 5, a gerência)
  const canPay = extra => payroll(eq, cursosPay(game.save)) + extra <= bank;
  const lv = eq.cami, sp = C[lv] || C[1];
  const avail = BASICAS.filter(id => daniTaskOk(id, game.up, game.ponto)).map(id => daniTaskDe(DANI_TASKS.find(d => d.id === id), game.ponto));
  const cRows = (a, b) => nivRows(C, [['Rapidez', 'speed', 1], ['Tarefas', 'tasks', 1]], a, b);
  const c = staffCard(upgradeIcon('cami'), lv ? 'Cami · nível ' + lv + ' de ' + cMax : 'Cami (ajudante)',
    lv ? '' : '');
  if (lv){
    const sel = eq.camiTasks.filter(id => daniTaskOk(id, game.up, game.ponto)).length, tasks = el('div', 'tasks');
    avail.forEach(t => {
      const on = eq.camiTasks.indexOf(t.id) >= 0;
      const b = el('button', null, t.short); b.type = 'button'; b.title = t.name; b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (!on && sel >= sp.tasks) b.disabled = true;
      b.addEventListener('click', () => { Sfx.tap(); game.toggleCamiTask(t.id); buildShop(); });
      tasks.appendChild(b);
    });
    c.appendChild(el('span', 'full', 'Tarefas (' + Math.min(sel, sp.tasks) + ' de ' + sp.tasks + '):'));
    c.appendChild(tasks);
  }
  if (lv && sp.mesas){   // v12.15: do nível 3 em diante, as mesas dela
    const n = camiMesasN(sv);
    c.appendChild(el('span', 'cursos-lista', n ? 'Mesas da Cami: ' + n + ' de ' + CAMI_MESAS_MAX : 'Marque as mesas dela no Salão.'));
    const b = el('button', 'btn alt ir-salao', 'Escolher as mesas'); b.type = 'button';   // v12.15.4: o atalho para o Salão
    b.addEventListener('click', () => { Sfx.init(); Sfx.tap(); shopAbrir('salao'); });
    c.appendChild(b);
  }
  if (sp.gerente){   // v10.8: a gerente de salão leva à mesa quem espera na porta (dá para desligar)
    const fila = el('div', 'tasks'), on = eq.camiFila !== false;
    [['Sim', true], ['Não', false]].forEach(m => {
      const b = el('button', null, m[0]); b.type = 'button'; b.setAttribute('aria-pressed', m[1] === on ? 'true' : 'false');
      b.addEventListener('click', () => { Sfx.tap(); game.setCamiFila(m[1]); buildShop(); });
      fila.appendChild(b);
    });
    c.appendChild(el('span', 'full', 'Organiza a fila:'));
    c.appendChild(fila);
  }
  c.appendChild(lv < cMax ? staffNext(lv ? 'Com o próximo curso:' : 'Se contratar (nível 1):', cRows(C[lv] || null, C[lv ? lv + 1 : 1])) : staffNext('Nível máximo:', cRows(null, C[cMax])));
  const duo = el('div', 'duo');
  if (!lv) duo.appendChild(shopBtn('Contratar', 'btn', canPay(C[1].pay), () => game.setStaff('cami', 1)));
  c.appendChild(duo); grid.appendChild(c);
  avisoCurso(grid, 'Cami');
  CAMI_CURSOS.filter(q => cursoDaniVis(q, game.ponto) && (!q.cap || devLivre() || sv.cap >= q.cap)).forEach(q => {
    const feito = !!sv.camiCursos[q.id], card = el('div', 'item' + (feito ? ' own' : ''));
    card.setAttribute('data-ficha', q.id === 'gerente' ? 'l-gerente' : 'k-cami-' + q.id);
    card.appendChild(upgradeIcon('cami'));
    card.appendChild(el('b', null, 'Curso de ' + q.nome));
    if (!feito && game.camiCursoTrava) card.appendChild(el('span', 'cursos-lista', 'Em curso'));
    if (!feito && q.dep && !sv.camiCursos[q.dep]) card.appendChild(el('span', 'cursos-lista apagado', 'Precisa do curso de ' + CAMI_CURSOS.find(x => x.id === q.dep).nome + '.'));
    card.appendChild(feito ? shopBtn('Curso feito', 'btn', false, () => false) : shopBtn('Comprar ' + fmt(q.preco), 'btn', lv > 0 && !game.camiCursoTrava && (!q.dep || !!sv.camiCursos[q.dep]) && bank >= q.preco, () => game.buyCamiCurso(q.id), q.preco));
    grid.appendChild(card);
  });
}
/* o cartão do Anselmo (v9.5): coqueteleiro, só na Avenida; chega no nível 2 (R$ 105/dia desde a v10.5) e cuida do balcão de drinks; não faz as tarefas da lista */
function buildAnselmo(grid){
  const eq = game.save.equipe, bank = game.save.bank, A = STAFF.anselmo.levels;
  const canPay = extra => payroll(eq, cursosPay(game.save)) + extra <= bank;
  const lv = eq.anselmo, sp = A[lv] || A[2];
  const aMax = Math.max(lv, (game.ponto.nivel >= 4 || devLivre()) ? A.length - 1 : 2);   // v12.14.7: o nível 3 (Coquetelaria de autor) é do Terraço
  const c = staffCard(upgradeIcon('anselmo'), lv ? 'Anselmo · nível ' + (lv - 1) + ' de ' + (aMax - 1) : 'Anselmo (coqueteleiro)',
    lv ? '' : '');
  const rows = (a, b) => nivRows(A.slice(0, aMax + 1), [['Rapidez', 'speed', 1]], a, b);
  c.appendChild(!lv ? staffNext('Se contratar (nível 1):', rows(null, A[2])) : lv < aMax ? staffNext('Com a Coquetelaria de autor:', rows(sp, A[lv + 1])) : staffNext('Nível máximo:', rows(null, sp)));
  const duo = el('div', 'duo');
  if (!lv) duo.appendChild(shopBtn('Contratar', 'btn', canPay(A[2].pay), () => game.setStaff('anselmo', 2)));
  c.appendChild(duo); grid.appendChild(c);
  avisoCurso(grid, 'Anselmo');
  const sv = game.save;   // v10.3: os cursos do Anselmo no Terraço (o de autor, que traz item, fica no Cardápio)
  ANSELMO_CURSOS.filter(q => !q.item && anselmoCursoVis(q, game.ponto)).forEach(q => {
    const feito = !!sv.anselmoCursos[q.id], pr = anselmoCursoPreco(q, sv), card = el('div', 'item' + (feito ? ' own' : ''));
    card.setAttribute('data-ficha', 'k-anselmo-' + q.id);
    card.appendChild(upgradeIcon('anselmo'));
    card.appendChild(el('b', null, 'Curso de ' + q.nome));
    if (!feito && game.anselmoCursoTrava) card.appendChild(el('span', 'cursos-lista', 'Em curso'));
    card.appendChild(feito ? shopBtn('Curso feito', 'btn', false, () => false) : shopBtn('Comprar ' + fmt(pr), 'btn', (lv > 0 || devLivre()) && !game.anselmoCursoTrava && bank >= pr, () => game.buyAnselmoCurso(q.id), pr));
    grid.appendChild(card);
  });
  ANSELMO_CURSOS.filter(q => q.item && anselmoCursoVis(q, game.ponto)).forEach(q => grid.appendChild(cardAnselmoCurso(q)));   // v12.14.7: o de autor também aqui
}
/* o cartão da Lia (v10.2): cozinheira, só no Terraço; contratar é definitivo. v12.5: por nível (1 + cursos feitos): o pré-preparo, as entradas na praça dela e o prato dela; a diária sobe com o nível.
   Os cursos dela: o Chefe de praça aqui; o de Cozinha de autor aqui e no Cardápio (v12.14.7) */
const LIA_LINHAS = ['Ajuda no pré-preparo', 'Cuida das entradas', 'Faz o prato dela'];
function buildLia(grid){
  const sv = game.save, eq = sv.equipe, bank = sv.bank, LV = STAFF.lia.levels, lv = eq.lia, cfg = LV[lv || 1];
  const canPay = extra => payroll(eq, cursosPay(sv)) + extra <= bank;
  const c = staffCard(upgradeIcon('lia'), lv ? 'Lia (cozinheira) · nível ' + lv + ' de ' + (LV.length - 1) : 'Lia', '');
  const box = el('div', 'next');
  box.appendChild(el('b', null, lv ? 'Na cozinha:' : 'Se contratar:'));
  box.appendChild(el('span', null, LIA_LINHAS[(lv || 1) - 1]));
  box.appendChild(el('span', null, 'Diária: ' + fmt(cfg.pay)));
  c.appendChild(box);
  const duo = el('div', 'duo');
  if (!lv) duo.appendChild(shopBtn('Contratar', 'btn', canPay(cfg.pay), () => game.setStaff('lia', 1)));
  c.appendChild(duo); grid.appendChild(c);
  avisoCurso(grid, 'Lia');
  LIA_CURSOS.filter(q => !q.item && game.liaCursoVis(q)).forEach(q => {   // v12.5: o Chefe de praça
    const feito = !!sv.liaCursos[q.id], card = el('div', 'item' + (feito ? ' own' : ''));
    card.setAttribute('data-ficha', 'k-lia-' + q.id);
    card.appendChild(upgradeIcon('lia'));
    card.appendChild(el('b', null, 'Curso de ' + q.nome));
    if (!feito && !(lv > 0) && !devLivre()) card.appendChild(el('span', 'cursos-lista apagado', 'Precisa da Lia contratada.'));
    if (!feito && game.liaCursoTrava) card.appendChild(el('span', 'cursos-lista', 'Em curso'));
    card.appendChild(feito ? shopBtn('Curso feito', 'btn', false, () => false) : shopBtn('Comprar ' + fmt(q.preco), 'btn', (lv > 0 || devLivre()) && !game.liaCursoTrava && bank >= q.preco, () => game.buyLiaCurso(q.id), q.preco));
    grid.appendChild(card);
  });
  LIA_CURSOS.filter(q => q.item && game.liaCursoVis(q)).forEach(q => grid.appendChild(cardLiaCurso(q)));   // v12.14.7: o de autor também aqui
}
function buildDaniCursos(grid){
  const sv = game.save, bank = sv.bank;
  avisoCurso(grid, 'Dani');
  const maxN = daniNivelXp(sv) === STAFF.dani.levels.length - 1;   // v9.6.10: no nível máximo, cursos sem item (só experiência) somem
  const cs = DANI_CURSOS.filter(c => !c.item && cursoDaniVis(c, game.ponto) && !(maxN && !sv.daniCursos[c.id]));
  cs.forEach(c => {   // v9.2: os cursos de item ficam no Cardápio
    const feito = !!sv.daniCursos[c.id], card = el('div', 'item' + (feito ? ' own' : ''));
    card.setAttribute('data-ficha', 'k-dani-' + c.id);
    card.appendChild(upgradeIcon('dani'));
    card.appendChild(el('b', null, 'Curso de ' + c.nome));
    card.appendChild(el('span', 'cursos-lista', '+' + DANI_XP.curso + ' de experiência'));
    if (!feito && game.daniCursoTrava) card.appendChild(el('span', 'cursos-lista', 'Em curso'));
    card.appendChild(feito ? shopBtn('Curso feito', 'btn', false, () => false) : shopBtn('Comprar ' + fmt(c.preco), 'btn', !game.daniCursoTrava && bank >= c.preco, () => game.buyDaniCurso(c.id), c.preco));
    grid.appendChild(card);
  });
}
/* TV e som (Melhorias, v8.9.1) e o couvert (Divulgação) */
function buildTvSom(grid){
  game.manualVer('l-tvsom');
  const eq = game.save.equipe, bank = game.save.bank;
  const canPay = extra => payroll(eq, cursosPay(game.save)) + extra <= bank;
  // TV e som (v7.4.3): cada um liga e desliga à parte; o custo é a conta de luz do dia
  const TV = STAFF.tv, SOM = STAFF.som;
  const c = staffCard(upgradeIcon('ambiente'), 'TV e som'); c.setAttribute('data-ficha', 'l-tvsom');
  [['tv', 'TV de tubo na Rede Esfera'], ['som', 'Som na rádio Velha Brasil FM']].forEach(a => {
    const on = eq[a[0]], b = el('button', 'toggle', (on ? 'Ligado: ' : 'Ligar: ') + a[1] + ' · ' + fmt(STAFF[a[0]].pay) + '/dia'); b.type = 'button';
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (!on && !canPay(STAFF[a[0]].pay)) b.disabled = true;
    b.addEventListener('click', () => { Sfx.init(); if (!game.setStaff(a[0], !on)) Sfx.boing(); buildShop(); });
    c.appendChild(b);
  });
  grid.appendChild(c);
}
function buildCouvert(grid){
  const eq = game.save.equipe, bank = game.save.bank, C = STAFF.couvert;
  const canPay = extra => payroll(eq, cursosPay(game.save)) + extra <= bank;
  let c, duo;
  // Couvert: só do nível 3 do salão em diante
  if (!couvertOk(game.ponto)) return;
  game.manualVer('l-couvert');
  c = staffCard(upgradeIcon('couvert'), 'Couvert artístico'); c.setAttribute('data-ficha', 'l-couvert');
  const tg = el('button', 'toggle', 'Cobrar couvert: ' + fmt(C.fee) + ' por pessoa (o efeito fica menor)'); tg.type = 'button';
  const tem = !!eq.couvert;   // v12.11.2: cinza até contratar; a escolha de cobrar fica guardada
  tg.setAttribute('aria-pressed', tem && eq.taxa ? 'true' : 'false'); tg.disabled = !tem;
  tg.addEventListener('click', () => { if (!tem) return; Sfx.tap(); eq.taxa = !eq.taxa; writeSave(game.save); buildShop(); });
  c.appendChild(tg);
  duo = el('div', 'duo');
  duo.appendChild(eq.couvert ? shopBtn('Dispensar', 'btn alt', true, () => game.setStaff('couvert', false)) : shopBtn('Contratar: ' + fmt(C.pay) + '/dia', 'btn', canPay(C.pay), () => game.setStaff('couvert', true)));
  c.appendChild(duo); grid.appendChild(c);
}
/* v10.4: a música ao vivo do Terraço, no lugar do couvert: sem música, trio de cordas ou pianista (como as TVs da área industrial) */
function buildMusica(grid){
  if (!musicaOk(game.ponto)) return;
  game.manualVer('l-musica');
  const eq = game.save.equipe, bank = game.save.bank, M = TERRACO.musica;
  const c = staffCard(upgradeIcon('musica'), 'Música ao vivo'); c.setAttribute('data-ficha', 'l-musica');
  [[0, 'Sem música'], [1, M[1].nome + ' · ' + fmt(musicaPay(M[1])) + '/dia'], [2, M[2].nome + ' · ' + fmt(musicaPay(M[2])) + '/dia']].forEach(a => {
    const on = (eq.musica || 0) === a[0], b = el('button', 'toggle', (on ? 'Ligado: ' : '') + a[1]); b.type = 'button';
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    const extra = musicaPay(M[a[0]]) - musicaPay(musicaDe(eq));
    if (!on && extra > 0 && payroll(eq, cursosPay(game.save)) + extra > bank) b.disabled = true;
    b.addEventListener('click', () => { Sfx.init(); if (!game.setStaff('musica', a[0])) Sfx.boing(); buildShop(); });
    c.appendChild(b);
  });
  grid.appendChild(c);
}
/* aba Salão (v7.4): o editor (o salão desenhado em escala, sem clientes) e a loja de móveis ao lado.
   Arrastar a mesa muda o lugar dela (encaixe na grade); tocar nela abre a cor das cadeiras, "virar mesa de 4" e "vender".
   v8.3.5: o estoque guarda mesas (pequenas) para rearrumar com folga; v12.11: é uma faixa no alto do editor, por cima da parede do fundo (o lado esquerdo do salão da Avenida é salão), com as mesas em fila */
const ED = { x:0, y:56, w:800, h:484, k:1.25 };  // pedaço do salão no editor (do pé da parede ao chão, até o balcão) e a resolução do canvas
const EST = { x0:8, y0:60, x1:760, y1:146, top:22, k:0.55, kmin:0.4 };   // o estoque no editor (em px do salão; a área do salão começa em y 150) e a escala das mesas nele (cai até kmin se a fila não couber; top: o rótulo)
let edDrag = null;
function edPt(cv, e){
  const r = cv.getBoundingClientRect(), w = r.width || ED.w, h = r.height || ED.h;
  return { x:ED.x + (e.clientX - r.left) * ED.w / w, y:ED.y + (e.clientY - r.top) * ED.h / h };
}
/* folga do dedo, como no salão do jogo (~14 px de tela) */
function edPad(cv, e){
  if (e.pointerType === 'mouse') return 0;
  return clamp(14 * ED.w / (cv.getBoundingClientRect().width || ED.w), 8, 32);
}
function edRect(m){ const hx = tableHalfW(m); return { x:m.x - hx - 10, y:m.y - 62, w:hx*2 + 20, h:132 }; }
/* casinhas do estoque: uma fila da esquerda para a direita (est: a lista de mesas, ou só quantas, todas de 2 lugares); a escala é EST.k e cai até caber na largura */
function estSlots(est){
  const l = typeof est === 'number' ? Array(est).fill({ seats:2 }) : est, wi = l.map(m => 2 * tableHalfW(m) + 16), tot = wi.reduce((a, b) => a + b, 0);
  const k = l.length ? clamp((EST.x1 - EST.x0 - 16) / tot, EST.kmin, EST.k) : EST.k, h = EST.y1 - EST.y0 - EST.top, out = [];
  let x = EST.x0 + 8;
  l.forEach((m, i) => { const w = wi[i] * k; out.push({ x:x + w / 2, y:EST.y0 + EST.top + h / 2 - k * (6 - 4 * k), w, h, k }); x += w; });
  return out;
}
const naEst = p => p.x >= EST.x0 && p.x <= EST.x1 && p.y >= EST.y0 && p.y <= EST.y1;
/* a mesa sob o toque: { est, i } (est: do estoque) ou null */
function edHit(p, pad){
  const sl = estSlots(game.estoque);
  for (let k = 0; k < sl.length; k++){ const q = sl[k]; if (rectDist(p.x, p.y, { x:q.x - q.w/2, y:q.y - q.h/2, w:q.w, h:q.h }) <= Math.min(pad, 4)) return { est:true, i:k }; }
  let best = -1, bd = Infinity;
  game.save.salao.mesas.forEach((m, i) => { const d = rectDist(p.x, p.y, edRect(m)); if (d <= pad && d < bd){ bd = d; best = i; } });
  return best < 0 ? null : { est:false, i:best };
}
/* contorno da mesa escolhida (amarelo), arrastada (verde), num lugar que não vale (vermelho) ou que vai se mover para dar lugar à arrastada (amarelo tracejado, v12.11) */
function edMarca(c, r, drag, bad, vai){
  c.save(); c.strokeStyle = bad ? PAL.perigo : (drag ? PAL.ok : PAL.mostarda); c.lineWidth = 5; c.setLineDash(drag || vai ? [10,6] : []);
  rr(c,r.x,r.y,r.w,r.h,14); c.stroke();
  if (bad){ c.fillStyle = 'rgba(194,54,43,.25)'; c.fill(); }
  c.restore();
}
function drawEstoque(c){
  const d = edDrag && edDrag.moved ? edDrag : null, est = game.estoque, sl = estSlots(est), alvo = d && d.inEst && !d.est;
  c.save();
  rr(c,EST.x0,EST.y0,EST.x1-EST.x0,EST.y1-EST.y0,12); c.fillStyle = alvo ? (d.ok ? 'rgba(62,155,90,.3)' : 'rgba(194,54,43,.25)') : 'rgba(255,253,245,.7)'; c.fill();
  c.setLineDash([8,6]); c.strokeStyle = alvo ? (d.ok ? PAL.ok : PAL.perigo) : 'rgba(34,32,28,.45)'; c.lineWidth = alvo ? 4 : 2; c.stroke();
  c.restore();
  txt(c,'ESTOQUE',EST.x0+12,EST.y0+16,15,PAL.tinta,'left',FD);
  if (!est.length){
    txt(c,'Arraste uma mesa para cá: aqui ela não abre no dia.',(EST.x0+EST.x1)/2,EST.y0+EST.top+30,16,'rgba(34,32,28,.6)','center',FB);
    return;
  }
  est.forEach((m, i) => {
    if (d && d.est && d.i === i) return;   // a arrastada vai desenhada por cima
    const q = sl[i], t = new Table({ id:'', cx:q.x, cy:q.y - 4 * q.k, seats:m.seats, color:m.c, toalha:m.t });
    t.open = true;
    c.save(); c.translate(q.x, q.y); c.scale(q.k, q.k); c.translate(-q.x, -q.y);
    drawTable(c, game, t, 0, true);
    c.restore();
    if (i === game.estoqueSel) edMarca(c, { x:q.x - q.w/2 + 1, y:q.y - q.h/2 + 1, w:q.w - 2, h:q.h - 2 }, false, false);
  });
}
function drawEditor(cv){
  const c = cv.getContext('2d');
  if (!c) return;
  c.setTransform(ED.k, 0, 0, ED.k, -ED.x * ED.k, -ED.y * ED.k);
  c.lineJoin = 'round'; c.lineCap = 'round';
  drawFloor(c, game); edDesenho = true; drawWall(c, game, 0); edDesenho = false; drawKitchen(c, game, 0);
  const a = game.ponto.area;
  c.save(); c.setLineDash([8,6]); c.strokeStyle = 'rgba(31,79,163,.5)'; c.lineWidth = 2; rr(c,a.x0,a.y0,a.x1-a.x0,a.y1-a.y0,10); c.stroke(); c.restore();
  if (terraco(game)) drawPiano(c, game);   // v10: o piano, obstáculo fixo (por baixo do painel do estoque)
  drawEstoque(c);
  const d = edDrag && edDrag.moved ? edDrag : null;
  game.save.salao.mesas.forEach((m, i) => {
    if (d && !d.est && d.i === i) return;
    const t = new Table({ id:i + 1, cx:m.x, cy:m.y, seats:m.seats, color:m.c, toalha:m.t, cami:m.cami });
    t.open = true;
    drawTable(c, game, t, 0, true);
    if (i === game.salaoSel) edMarca(c, edRect(m), false, false);
  });
  if (d){   // a mesa arrastada, por cima de tudo
    const m = d.est ? game.estoque[d.i] : game.save.salao.mesas[d.i], t = new Table({ id:d.est ? '' : d.i + 1, cx:d.x, cy:d.y, seats:m.seats, color:m.c, toalha:m.t, cami:m.cami });
    t.open = true;
    drawTable(c, game, t, 0, true);
    edMarca(c, edRect({ x:d.x, y:d.y, seats:m.seats }), true, !d.ok);
  }
  if (d && d.troca) d.troca.ids.forEach(k => { const q = game.save.salao.mesas[k]; if (q){ const r = edRect(q); edMarca(c, { x:r.x - 7, y:r.y - 7, w:r.w + 14, h:r.h + 14 }, false, false, true); } });   // v12.11: as que vão se mover (ou para o estoque): contorno tracejado, um pouco maior (a arrastada cobre a mesa)
}
/* botão do editor: o motivo da recusa (salaoMsg) aparece logo abaixo */
function edBtn(text, cls, enabled, fn, cost){
  const b = el('button', cls, text); b.type = 'button';
  if (!enabled) b.disabled = true; else folhaAviso(b, cost);
  b.addEventListener('click', () => { Sfx.init(); if (folhaPede(b)) return; if (fn()) Sfx.tap(); else Sfx.boing(); buildShop(); });
  return b;
}
/* vale soltar a mesa arrastada onde está? (d.why: o motivo, se não) */
function edValida(d){
  const mesas = game.save.salao.mesas;
  d.troca = null;
  if (d.inEst) d.why = d.est || mesas.length > 1 ? '' : 'O salão precisa de pelo menos 1 mesa.';
  else {   // v12.11: solta sobre outra mesa, a outra se desloca (ou vai para o estoque): vale se a troca dá certo
    const r = salaoTroca(mesas, d.est ? -1 : d.i, d.est ? game.estoque[d.i] : mesas[d.i], d.x, d.y, game.ponto);
    d.why = r.why || ''; if (!r.why) d.troca = r;
  }
  d.ok = !d.why;
}
function edEvents(cv){
  cv.addEventListener('pointerdown', e => {
    Sfx.init(); e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch(err) {}
    const p = edPt(cv, e), pad = edPad(cv, e), h = edHit(p, pad);
    if (!h){ if (game.salaoSel >= 0 || game.estoqueSel >= 0 || game.salaoMsg){ game.salaoSel = -1; game.estoqueSel = -1; game.salaoMsg = ''; buildShop(); } return; }
    const m = h.est ? null : game.save.salao.mesas[h.i];
    // do estoque, a mesa sai já no tamanho do salão, presa no dedo
    edDrag = { dedo:e.pointerId, est:h.est, i:h.i, dx:m ? m.x - p.x : 0, dy:m ? m.y - p.y : 0, sx:p.x, sy:p.y, x:m ? m.x : p.x, y:m ? m.y : p.y, moved:false, ok:true, why:'', pad, inEst:h.est };
  });
  cv.addEventListener('pointermove', e => {
    const d = edDrag;
    if (!d || e.pointerId !== d.dedo) return;
    const p = edPt(cv, e);
    // no dedo, um tremidinho não vira arrasto
    if (!d.moved && Math.hypot(p.x - d.sx, p.y - d.sy) > Math.max(9, d.pad)){ d.moved = true; const pop = cv.parentNode && cv.parentNode.querySelector && cv.parentNode.querySelector('.ed-pop'); if (pop) pop.style.display = 'none'; }
    if (!d.moved) return;
    const x = clamp(snapG(p.x + d.dx), ED.x + 40, ED.x + ED.w - 40), y = clamp(snapG(p.y + d.dy), ED.y + 60, ED.y + ED.h - 40), inEst = naEst(p);
    if (x === d.x && y === d.y && inEst === d.inEst && d.vez) return;
    d.x = x; d.y = y; d.inEst = inEst; d.vez = true; edValida(d);
    drawEditor(cv);
  });
  cv.addEventListener('pointerup', e => {
    if (edDrag && e.pointerId !== edDrag.dedo) return;
    const d = edDrag; edDrag = null;
    if (!d) return;
    if (d.moved){
      if (d.inEst && d.est) Sfx.tap();   // voltou para o estoque: nada muda
      else if (d.ok && (d.inEst ? game.guardarMesa(d.i) : d.est ? game.tirarMesa(d.i, d.x, d.y) : game.moverMesa(d.i, d.x, d.y))) Sfx.tap();
      else { Sfx.boing(); game.salaoMsg = 'Aí não dá: ' + (d.why || game.salaoMsg).toLowerCase(); }
    } else if (d.est){ game.estoqueSel = game.estoqueSel === d.i ? -1 : d.i; game.salaoSel = -1; game.salaoMsg = ''; Sfx.tap(); }
    else { game.salaoSel = game.salaoSel === d.i ? -1 : d.i; game.estoqueSel = -1; game.salaoMsg = ''; Sfx.tap(); }
    buildShop();
  });
  cv.addEventListener('pointercancel', e => { if (edDrag && e.pointerId !== edDrag.dedo) return; edDrag = null; drawEditor(cv); });
  cv.addEventListener('contextmenu', e => e.preventDefault());
}
/* cor das cadeiras (v7.4.3, de graça), em bolinhas com o nome da cor no rótulo */
function edCores(m, fn){
  const cores = el('div', 'ed-cores');
  cores.appendChild(el('span', null, 'Cadeiras:'));
  CHAIRS.forEach((ch, k) => {
    const b = edBtn(k === m.c ? '✓' : '', 'ed-cor', true, () => fn(k));
    b.style.background = ch.c; b.title = 'Cadeiras na cor ' + ch.n;
    b.setAttribute('aria-label', 'Cadeiras na cor ' + ch.n); b.setAttribute('aria-pressed', k === m.c ? 'true' : 'false');
    cores.appendChild(b);
  });
  return cores;
}
function buildSalao(grid){
  const p = game.ponto, mesas = game.save.salao.mesas, est = game.estoque, bank = game.save.bank, lug = salaoLugares(mesas), tot = game.lugaresTot;
  if (!est[game.estoqueSel]) game.estoqueSel = -1;
  const sel = game.salaoSel, ks = game.estoqueSel;
  const ed = el('div', 'ed'), box = el('div', 'ed-cv'), cv = el('canvas');
  cv.width = Math.round(ED.w * ED.k); cv.height = Math.round(ED.h * ED.k);
  cv.setAttribute('aria-label', 'Salão: arraste as mesas para mudar de lugar ou para o estoque, no alto, e toque numa mesa para ver as opções');
  box.appendChild(cv); edEvents(cv);
  // mesa escolhida: cor das cadeiras, guardar no estoque, virar mesa de 4 e vender (balãozinho em cima do salão)
  const m = mesas[sel], me = est[ks];
  let pop = null, tops = null;   // tops: o alto do balãozinho aberto para baixo e para cima (em % do editor)
  if (m || me){
    if (m){
      const up = m.y + 230 > ED.y + ED.h;
      pop = el('div', 'ed-pop' + (up ? ' up' : ''));
      pop.style.left = clamp((m.x - ED.x) / ED.w * 100, 18, 82) + '%';
      tops = [m.y + 72, m.y - 66].map(y => (y - ED.y) / ED.h * 100);
      pop.style.top = tops[up ? 1 : 0] + '%';
      pop.appendChild(el('b', null, 'Mesa ' + (sel + 1) + ' · ' + m.seats + ' lugares'));
      pop.appendChild(edCores(m, k => game.pintarMesa(sel, k)));
      if (!m.t && !game.linho) pop.appendChild(edBtn(enfeiteMesa(game).nome + ': ' + fmt(TOALHA.cost), 'btn', bank >= TOALHA.cost, () => game.buyToalha(sel), TOALHA.cost));   // v8.6.5
      if (devLivre() || (game.save.equipe.cami > 0 && STAFF.cami.levels[game.save.equipe.cami].mesas)) pop.appendChild(edBtn(m.cami ? 'Tirar da Cami' : 'Mesa da Cami (' + camiMesasN(game.save) + ' de ' + CAMI_MESAS_MAX + ')', 'btn' + (m.cami ? ' alt' : ''), m.cami || camiMesasN(game.save) < CAMI_MESAS_MAX, () => game.camiMesa(sel)));   // v9.6
      if (m.seats === 2) pop.appendChild(edBtn('Virar mesa de 4: ' + fmt(SALAO.virar), 'btn', tot + 2 <= p.lugares && bank >= SALAO.virar, () => game.virarMesa(sel), SALAO.virar));
      pop.appendChild(edBtn('Guardar no estoque', 'btn alt', mesas.length > 1, () => game.guardarMesa(sel)));
      pop.appendChild(edBtn('Vender por ' + fmt(mesaPreco(m.seats) * SALAO.venda), 'btn alt', mesas.length > 1, () => game.venderMesa(sel)));
    } else {
      // v8.3.5: mesa do estoque; o balãozinho abre logo abaixo da faixa, por cima do salão
      const q = estSlots(est)[ks];
      pop = el('div', 'ed-pop est');
      pop.style.left = (q.x - ED.x) / ED.w * 100 + '%';
      tops = [EST.y1 + 4, EST.y1 + 4].map(y => (y - ED.y) / ED.h * 100);   // v12.11: logo abaixo da faixa, sob a mesa escolhida
      pop.style.top = tops[0] + '%';
      pop.appendChild(el('b', null, 'Mesa no estoque · ' + me.seats + ' lugares'));
      pop.appendChild(edCores(me, k => game.pintarMesa(ks, k, true)));
      if (!me.t && !game.linho) pop.appendChild(edBtn(enfeiteMesa(game).nome + ': ' + fmt(TOALHA.cost), 'btn', bank >= TOALHA.cost, () => game.buyToalha(ks, true), TOALHA.cost));
      pop.appendChild(edBtn('Pôr no salão', 'btn', true, () => game.tirarMesa(ks)));
      if (me.seats === 2) pop.appendChild(edBtn('Virar mesa de 4: ' + fmt(SALAO.virar), 'btn', tot + 2 <= p.lugares && bank >= SALAO.virar, () => game.virarMesa(ks, true), SALAO.virar));
      pop.appendChild(edBtn('Vender por ' + fmt(mesaPreco(me.seats) * SALAO.venda), 'btn alt', true, () => game.venderMesa(ks, true)));
    }
    const x = el('button', 'ed-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Fechar');
    x.addEventListener('click', () => { Sfx.tap(); game.salaoSel = -1; game.estoqueSel = -1; buildShop(); });
    pop.appendChild(x);
    box.appendChild(pop);
  }
  ed.appendChild(box);
  // loja de móveis e arrumação
  const side = el('div', 'ed-side'), nEst = salaoLugares(est);
  side.appendChild(el('b', 'ed-lug', 'Lugares ' + lug + ' de ' + p.lugares));
  if (est.length) side.appendChild(el('span', 'ed-est', 'No estoque: ' + est.length + (est.length > 1 ? ' mesas' : ' mesa') + ' (' + nEst + ' lugares), que não abre' + (est.length > 1 ? 'm' : '') + ' no dia.'));
  side.appendChild(el('span', 'ed-ponto', p.nome + (p.aluguel ? ': aluguel ' + fmt(p.aluguel) + ' por dia.' : ': sem aluguel.')));
  side.appendChild(edBtn('Mesa de 2: ' + fmt(SALAO.mesa2), 'btn', tot + 2 <= p.lugares && bank >= SALAO.mesa2, () => game.buyMesa(2), SALAO.mesa2));
  side.appendChild(edBtn('Mesa de 4: ' + fmt(SALAO.mesa4), 'btn', tot + 4 <= p.lugares && bank >= SALAO.mesa4, () => game.buyMesa(4), SALAO.mesa4));
  // v8.9.1: a toalha xadrez em todas as mesas (antes na Decoração); mesa a mesa, no balãozinho
  const todas = mesas.concat(est), sem = game.semToalha.length, vt = sem * TOALHA.cost;
  if (!game.linho) side.appendChild(edBtn(!sem ? enfeiteMesa(game).nome + ': todas têm' : enfeiteMesa(game).nome + ' em ' + (sem > 1 ? 'todas (' + sem + ')' : '1 mesa') + ': ' + fmt(vt), 'btn', sem > 0 && bank >= vt, () => game.buyToalhas(), vt));
  side.appendChild(edBtn('Arrumação automática', 'btn alt', true, () => game.arrumarSalao()));
  side.appendChild(edBtn('Desfazer', 'btn alt', game.salaoUndo.length > 0, () => game.desfazerSalao()));
  side.appendChild(el('span', game.salaoMsg ? 'msg' : 'ed-dica', game.salaoMsg || (tot >= p.lugares ? (nEst ? 'Salão e estoque estão no teto de ' + p.lugares + ' lugares.' : 'O salão está no teto de ' + p.lugares + ' lugares.') + ' Para rearrumar, arraste mesas para o estoque e de volta.' : 'Arraste as mesas. Toque numa mesa para mais opções.')));
  side.appendChild(el('span', 'ed-contas', 'Luz e gás: ' + fmt(contasDia(game.tables, p) - (p.aluguel || 0)) + ' por dia (' + fmt(CONTAS.mesa) + ' por mesa e ' + fmt(CONTAS.lugar) + ' por lugar).'));
  const mov = Math.round((movimentoSalao(lug) - 1) * 100);
  side.appendChild(el('span', 'ed-contas', 'Cada lugar acima de ' + MOVIMENTO.kit + ' traz ' + Math.round(MOVIMENTO.porLugar * 100) + '% mais clientes' + (mov > 0 ? ' (hoje, +' + mov + '%).' : '.')));
  side.appendChild(el('span', 'ed-contas', game.linho ? 'As toalhas de linho cobrem todas as mesas.' : enfeiteMesa(game).nome + ': ' + fmt(TOALHA.cost) + ' por mesa; melhora o ambiente no Gúgou para quem senta nela. ' + (todas.length - sem) + ' de ' + todas.length + (todas.length > 1 ? ' mesas têm.' : ' mesa tem.')));
  ed.appendChild(side);
  grid.appendChild(ed);
  drawEditor(cv);
  // v8.6.5: o balãozinho que não cabe para o lado escolhido (telas baixas, o botão da toalha) abre para o outro, se
  // lá couber mais dele
  // lá couber mais dele; se não cabe de nenhum jeito, os botões vão em 2 colunas
  if (pop && box.clientHeight){
    const H = box.clientHeight, y = tops.map(t => t / 100 * H);
    const fora = () => { const h = pop.offsetHeight; return [Math.max(0, y[0] + h - H), Math.max(0, h - y[1])]; };   // de fora, para baixo e para cima
    let f = fora();
    if (f[0] && f[1]){ pop.classList.add('largo'); f = fora(); }
    const up = pop.classList.contains('up') ? 1 : 0;
    if (!me && f[up] > f[1 - up]){ pop.classList.toggle('up'); pop.style.top = tops[1 - up] + '%'; }
    const W = box.clientWidth, w = pop.offsetWidth;   // e não passa das bordas (o da mesa do salão fica centrado na mesa; o do estoque, que começa na esquerda, também sob a mesa)
    if (w < W) pop.style.left = me ? clamp(parseFloat(pop.style.left) / 100 * W - w / 2, 4, W - w - 4) / W * 100 + '%' : clamp(parseFloat(pop.style.left) / 100 * W, w / 2 + 4, W - w / 2 - 4) / W * 100 + '%';
  }
}
/* aba Decoração (v8.6.5): os enfeites da Garagem (DECOR), comprados à vontade; comprado, guarda e põe de volta de
   graça. */
function decorCard(grupo, icon, title, desc){
  const card = el('div', 'item'); card.appendChild(el('i', 'dgrupo', grupo));
  card.appendChild(icon); card.appendChild(el('b', null, title)); if (desc) card.appendChild(el('span', null, desc));
  return card;
}
function buildDecor(grid){
  const dec = game.save.decor, bank = game.save.bank;
  DECOR.filter(d => decorCombina(d, game.ponto)).forEach(d => {
    const tem = d.id in dec, on = !!dec[d.id], cost = decorPreco(d, game.ponto);
    const c = decorCard(DECOR_GRUPOS.find(x => x.id === d.grupo).nome, upgradeIcon('d-' + d.id), d.name, tem && !on ? 'Guardado' : '');
    if (on) c.classList.add('own');
    c.setAttribute('data-ficha', 'x-' + d.id);
    c.appendChild(!tem ? shopBtn('Comprar ' + fmt(cost), 'btn', bank >= cost, () => game.buyDecor(d.id), cost)
      : shopBtn(on ? 'Guardar' : 'Pôr de volta', on ? 'btn alt' : 'btn', true, () => game.mostraDecor(d.id, !on)));
    grid.appendChild(c);
  });
}
/* aba Luxo (v10.7, no lugar da Decoração): o quadro do luxo (o nível e as cinco barras, sem números) e os cartões: os enfeites,
   o próximo degrau do jogo de mesas e o ambiente do ponto (TV e som, TVs, couvert, música) */
function luxoQuadro(){
  const f = luxoForca(), p = luxoPts(game), tot = f >= 0 ? f * LUXO.passo : p.tot, nv = Math.min(5, Math.floor(tot / LUXO.passo));
  const box = el('div', 'luxo-quadro'); box.setAttribute('data-nivel', String(nv));
  const cab = el('div', 'luxo-cab');
  cab.appendChild(el('b', null, 'Luxo ' + nv));
  const prox = el('div', 'guru-bar'); prox.setAttribute('role', 'meter'); prox.setAttribute('aria-label', 'Luxo até o próximo nível');
  const frac = nv >= 5 ? 1 : (tot - nv * LUXO.passo) / LUXO.passo; prox.setAttribute('aria-valuenow', String(Math.round(frac * 100)));
  const pf = el('i'); pf.style.width = Math.round(frac * 100) + '%'; prox.appendChild(pf); cab.appendChild(prox);
  box.appendChild(cab);
  const barras = el('div', 'luxo-barras');
  [p.end, p.dec, p.mov, p.amb, p.fama].forEach((v, i) => {
    const q = el('div', 'luxo-b'), fr = f >= 0 ? f / 5 : v / LUXO.max[i];
    q.appendChild(el('span', null, LUXO.nomes[i]));
    const b = el('div', 'guru-bar'); b.setAttribute('role', 'meter'); b.setAttribute('aria-label', LUXO.nomes[i]); b.setAttribute('aria-valuenow', String(Math.round(fr * 100)));
    const fi = el('i'); fi.style.width = Math.round(fr * 100) + '%'; b.appendChild(fi); q.appendChild(b); barras.appendChild(q);
  });
  box.appendChild(barras);
  const falta = f < 0 ? luxoFalta(p, nv) : '';
  if (falta) box.appendChild(el('span', 'luxo-falta', falta));
  return box;
}
/* v12.15.4: no Terraço, onde o nível 5 pede as cinco barras cheias, o que ainda falta; na Fama, o que fazer hoje */
function luxoFalta(p, nv){
  if (game.ponto.nivel !== 4 || nv >= 5) return '';
  const nomes = [];
  [p.end, p.dec, p.mov, p.amb, p.fama].forEach((v, i) => {
    if (v >= LUXO.max[i]) return;
    let dica = '';
    if (i === 4){
      const d = [], ge = avalGeral(game.save.aval || []);
      if (divulgaAberta(game.shopNext, game.save) && !(game.div && game.div.id === 'redes')) d.push('Redes sociais');
      if (!ge || Math.round(LUXO.nota * clamp(avalFrac(ge.nota, avalTeto(game.ponto)), 0, 1)) < LUXO.nota) d.push('nota no Gúgou');
      if (d.length) dica = ' (' + listaE(d) + ')';
    }
    nomes.push(LUXO.nomes[i] + dica);
  });
  return nomes.length ? 'Falta: ' + listaE(nomes) + '.' : '';
}
function buildLuxo(grid){
  grid.appendChild(luxoQuadro());
  buildDecor(grid);
  buildMoveis(grid);
  buildEntrete(grid);   // v12.8.2: os mesmos cartões também aparecem nas Melhorias
}
/* v12.8.2: o entretenimento do ponto (TV e som, TVs, couvert, música ao vivo): o mesmo cartão nas abas Melhorias e Luxo */
function buildEntrete(grid){
  if (game.ponto.nivel === 1) buildTvSom(grid);
  if (game.ponto.nivel === 2) buildTvs(grid);
  buildCouvert(grid);   // (só na Avenida; no modo dev, também antes dela)
  buildMusica(grid);    // (só no Terraço)
}
/* o próximo degrau do jogo de mesas (MOVEIS): um cartão só; no fim da escada do ponto, o degrau mais alto comprado */
function buildMoveis(grid){
  const k = movelNivel(game), prox = MOVEIS[k], bank = game.save.bank;
  const vende = prox && (prox.nivel <= game.ponto.nivel || devLivre());
  const m = vende ? prox : MOVEIS[k - 1];
  if (!m) return;
  const c = decorCard('Móveis', upgradeIcon('m-' + m.id), m.name, '');
  if (!vende) c.classList.add('own');
  c.setAttribute('data-ficha', 'x-m-' + m.id);
  c.appendChild(vende ? shopBtn('Comprar ' + fmt(m.cost), 'btn', bank >= m.cost, () => game.buyMovel(m.id), m.cost) : shopBtn('Já comprado', 'btn', false, () => false));
  grid.appendChild(c);
}
/* aba Divulgação (v7): escolha do dia, paga junto com a folha (no fim do dia, desde a v8.2.2); e o resumo das contas do dia */
/* aba Cursos (v8.6.9): um cartão por curso do Tonhão; feito o básico, o cartão vira o do avançado. Um curso por lojinha (dois na Avenida e no Terraço) */
function cursoIcon(c, av, ponto){
  ponto = ponto || game.ponto;
  // v12.7: o desenho é o de um prato da técnica que o ponto vende (o básico; sem ele, o do avançado ou o prato de base)
  const bas = pratosCurso(c.id, ponto, 1)[0], k = bas || pratosCurso(c.id, ponto, 2)[0] || (c.id === 'pf' ? pratoBase(PONTOS[pontoIdx(ponto)]) : Object.keys(CARDAPIO).find(x => tecnicaDe(x) === c.id)) || 'pf';
  return iconeGuardado('curso|' + c.id + '|' + !!av + '|' + pontoIdx(ponto), () => tipCanvas(x => { x.translate(32,32); drawDish(x, k, 0, 4, 1.7, false, 'frango', av || !bas); }));
}
/* v12.11.2: a cabecinha de quem aprende, no canto de baixo à direita do ícone do curso (o retrato das conversas, escala 0,36, borda branca) */
function cursoCabeca(cv, q){
  if (cv.getAttribute && cv.getAttribute('data-cabeca') === q) return cv;   // v12.14.5: o ícone guardado já tem a cabecinha
  const c = cv.getContext('2d'), x = 49, y = 49, k = 0.36;
  c.save(); c.setTransform(2, 0, 0, 2, 0, 0); c.translate(x, y); c.scale(k, k);   // o tipCanvas deixou o translate do ícone: volta à base 64x64
  c.beginPath(); c.arc(0, 0, RETRATO.raio + 6, 0, TAU); c.fillStyle = '#fff'; c.fill();
  drawRetrato(c, q, 'neutra', 0, 0, game);
  c.restore(); cv.setAttribute('data-cabeca', q);
  return cv;
}
/* v12.11.2: o desenho do 1º item que o curso do ajudante abre, o mesmo que o jogo desenha */
function cursoItemIcon(k, extra){
  return iconeGuardado('item|' + k + '|' + extra, () => tipCanvas(x => { x.translate(32,32); if (k === 'dish') drawDish(x, 'liaRisoto', 0, 4, 1.7, false, 'frango', false); else drawIcon(x, k, 0, 0, 1.7, extra); }));
}
/* seção Cardápio (v9.0.1): o que se serve hoje, a diversidade no Gúgou e os cursos do Tonhão */
function buildCardapio(grid){
  if (game.noiteVisivel) buildNoite(grid);   // v10.10: a noite da estrela, no topo do Cardápio (Terraço, cap. 14 em diante)
  if (game.barracaVisivel) buildBarraca(grid);   // v10.6: no dia da festa junina, a barraca vem no topo
  const cur = game.save.cursos, sab = pratosSabidos(cur, game.ponto);
  const c = staffCard(upgradeIcon('cardapio'), 'No cardápio hoje (' + sab.length + ' pratos)');
  grid.appendChild(c);
  buildCursos(grid);
  buildCursosAjudantes(grid);
  if (game.rosaVisivel) buildRosa(grid);   // v10.8: o molho da Rosa (Terraço, a partir do cap. 12)
}
/* v10.10: a noite da estrela: só o nome e o "?"; "É hoje!" marca o dia que vai começar (de novo desmarca); depois de uma noite, o cartão apaga por NOITE.espera dias */
function buildNoite(grid){
  const g = game.save.guia, falta = game.noiteFalta(game.shopNext), marcada = !!g && g.noite === game.shopNext;
  const c = staffCard(upgradeIcon('noite'), 'Noite da estrela');
  c.setAttribute('data-ficha', 'l-noite'); game.manualVer('l-noite');
  if (falta){ c.classList.add('own'); c.appendChild(el('span', 'cursos-lista', 'O crítico volta em ' + falta + (falta === 1 ? ' dia' : ' dias'))); c.appendChild(shopBtn('Em breve', 'btn', false, () => false)); }
  else c.appendChild(shopBtn(marcada ? 'Marcada ✓' : 'É hoje!', 'btn', true, () => game.marcaNoite()));
  grid.appendChild(c);
}
/* v10.8: o molho da Rosa: só o nome, o preço e o "?"; compra única */
function buildRosa(grid){
  const own = !!game.save.rosa, c = staffCard(upgradeIcon('rosa'), 'O molho da Rosa');
  c.setAttribute('data-ficha', 'l-rosa'); game.manualVer('l-rosa');
  if (own) c.classList.add('own');
  c.appendChild(own ? shopBtn('Aprendido', 'btn', false, () => false) : shopBtn(devLivre() ? 'Aprender (grátis)' : 'Aprender ' + fmt(ROSA.preco), 'btn', devLivre() || game.save.bank >= ROSA.preco, () => game.buyRosa(), devLivre() ? 0 : ROSA.preco));
  grid.appendChild(c);
}
/* v10.6: a barraca junina (só no dia da festa; v12.7: em todo ponto, com o nome do arraiá): só o nome, o preço e o "?" */
function buildBarraca(grid){
  const own = game.save.barraca === game.shopNext, p = game.barracaPreco();
  const c = staffCard(upgradeIcon('barraca'), EVENTOS.junina.nomeBarraca[game.ponto.id] || 'Barraca junina');
  c.setAttribute('data-ficha', 'l-barraca'); game.manualVer('l-barraca');
  if (own) c.classList.add('own');
  c.appendChild(shopBtn(own ? 'Montada' : devLivre() ? 'Montar (grátis)' : 'Montar ' + fmt(p), 'btn', !own && (devLivre() || game.save.bank >= p), () => game.buyBarraca(), devLivre() ? 0 : p));
  grid.appendChild(c);
}
function buildCursos(grid){
  const sv = game.save, bank = sv.bank, cur = sv.cursos;
  avisoCurso(grid);
  // v8.6.11: o prato que precisa do básico de outro curso (dep) fica apagado até esse curso ser feito
  const falta = k => { const d = CARDAPIO[k].dep; return d && !tecFeita(cur, d, game.ponto) ? cursoOf(d) : null; };
  // v12.10: só os degraus do ponto atual (um cartão por técnica: o básico e, depois dele, o avançado; no PF da área industrial, só o avançado)
  CURSOS.filter(c => cursoOk(c, game.ponto) && (c.degraus[game.ponto.id].preco > 0 || c.degraus[game.ponto.id].av)).forEach(c => {
    const g = c.degraus[game.ponto.id], n = cursoNivel(cur, c.id, game.ponto), p = game.cursoProx(c.id), av = n >= 1;
    const card = el('div', 'item' + (!p ? ' own' : ''));
    card.setAttribute('data-ficha', 'k-' + c.id + '-' + game.ponto.id + '-' + (av ? 2 : 1));   // v12.14: o degrau à venda (ou o último feito)
    card.appendChild(cursoCabeca(cursoIcon(c, av), 'tonhao'));
    card.appendChild(el('b', null, av ? g.av.nome : 'Curso de ' + g.nome));
    const lis = pratosCurso(c.id, game.ponto, av ? 2 : 1);
    if (c.id === 'veg' && lis.some(falta)) card.appendChild(el('span', 'cursos-lista apagado', CARDAPIO[lis.find(falta)].nome + ' pede o curso de ' + falta(lis.find(falta)).degraus[game.ponto.id].nome + '.'));
    if (p && game.cursoTrava) card.appendChild(el('span', 'cursos-lista', 'Em curso'));
    card.appendChild(p ? shopBtn('Comprar ' + fmt(p.preco), 'btn', !game.cursoTrava && bank >= p.preco, () => game.buyCurso(c.id), p.preco) : shopBtn('Curso completo', 'btn', false, () => false));
    grid.appendChild(card);
  });
}
/* v9.2: os cursos de cardápio dos ajudantes (com o rosto de quem faz): a Confeitaria caseira da Dani na área industrial */
function buildCursosAjudantes(grid){
  const sv = game.save, bank = sv.bank;
  DANI_CURSOS.filter(c => c.item && cursoDaniVis(c, game.ponto) && game.cartaoAberto('confeitaria') && game.daniChegou).forEach(c => {
    const feito = !!sv.daniCursos[c.id], card = el('div', 'item' + (feito ? ' own' : '')), falta = !!c.dep && !sv.daniCursos[c.dep];
    card.setAttribute('data-ficha', 'k-dani-' + c.id);
    card.appendChild(cursoCabeca(cursoItemIcon('doce', c.id === 'confAlta' ? 8 : c.id === 'confGourmet' ? 5 : 1), 'dani'));
    card.appendChild(el('b', null, 'Curso de ' + c.nome));
    if (!feito && falta) card.appendChild(el('span', 'cursos-lista apagado', 'Precisa do curso de ' + cursoDaniNome(c.dep) + '.'));
    if (!feito && game.daniCursoTrava) card.appendChild(el('span', 'cursos-lista', 'Em curso'));
    card.appendChild(feito ? shopBtn('Curso feito', 'btn', false, () => false) : shopBtn('Comprar ' + fmt(c.preco), 'btn', !falta && !game.daniCursoTrava && bank >= c.preco, () => game.buyDaniCurso(c.id), c.preco));
    grid.appendChild(card);
  });
  // v9.3: o espresso do Joca (só na Avenida, com o Joca contratado); v10.3: os cafés especiais (só no Terraço, depois do espresso)
  JOCA_CURSOS.filter(c => c.item && cursoDaniVis(c, game.ponto) && game.cartaoAberto('joca')).forEach(c => {
    const feito = !!sv.jocaCursos[c.id], card = el('div', 'item' + (feito ? ' own' : '')), falta = !!c.dep && !sv.jocaCursos[c.dep];
    card.setAttribute('data-ficha', 'k-joca-' + c.id);
    card.appendChild(cursoCabeca(cursoItemIcon('cafeesp', c.id === 'espresso' ? 0 : 2), 'joca'));
    card.appendChild(el('b', null, 'Curso ' + c.nome.charAt(0).toLowerCase() + c.nome.slice(1)));
    if (!feito && !(sv.equipe.joca > 0) && !devLivre()) card.appendChild(el('span', 'cursos-lista apagado', 'Precisa do Joca contratado.'));
    if (!feito && falta) card.appendChild(el('span', 'cursos-lista apagado', 'Precisa do curso ' + JOCA_CURSOS.find(x => x.id === c.dep).nome.replace('Barista: e', 'de e') + '.'));
    if (!feito && game.jocaCursoTrava) card.appendChild(el('span', 'cursos-lista', 'Em curso'));
    card.appendChild(feito ? shopBtn('Curso feito', 'btn', false, () => false) : shopBtn('Comprar ' + fmt(c.preco), 'btn', (sv.equipe.joca > 0 || devLivre()) && !falta && !game.jocaCursoTrava && bank >= c.preco, () => game.buyJocaCurso(c.id), c.preco));
    grid.appendChild(card);
  });
  // v10.3: a coquetelaria de autor do Anselmo (só no Terraço, depois da clássica); v12.14.7: o mesmo cartão também na aba dele
  ANSELMO_CURSOS.filter(c => c.item && anselmoCursoVis(c, game.ponto) && game.cartaoAberto('anselmo')).forEach(c => grid.appendChild(cardAnselmoCurso(c)));
  // v12.5: a cozinha de autor da Lia (só no Terraço, depois do Chefe de praça; na História, depois da conversa liaPetala); v12.14.7: e na aba dela
  LIA_CURSOS.filter(c => c.item && game.liaCursoVis(c)).forEach(c => grid.appendChild(cardLiaCurso(c)));
}
function cardAnselmoCurso(c){
  const sv = game.save, bank = sv.bank, feito = !!sv.anselmoCursos[c.id], pr = anselmoCursoPreco(c, sv), card = el('div', 'item' + (feito ? ' own' : '')), falta = !!c.dep && !sv.anselmoCursos[c.dep];
  card.setAttribute('data-ficha', 'k-anselmo-' + c.id);
  card.appendChild(cursoCabeca(cursoItemIcon('drink', drinkIdx(DRINKS.autor[0].id)), 'anselmo'));
  card.appendChild(el('b', null, 'Curso de ' + c.nome));
  if (!feito && !(sv.equipe.anselmo > 0) && !devLivre()) card.appendChild(el('span', 'cursos-lista apagado', 'Precisa do Anselmo contratado.'));
  if (!feito && falta) card.appendChild(el('span', 'cursos-lista apagado', 'Precisa do curso de ' + ANSELMO_CURSOS.find(x => x.id === c.dep).nome + '.'));
  if (!feito && game.anselmoCursoTrava) card.appendChild(el('span', 'cursos-lista', 'Em curso'));
  card.appendChild(feito ? shopBtn('Curso feito', 'btn', false, () => false) : shopBtn('Comprar ' + fmt(pr), 'btn', (sv.equipe.anselmo > 0 || devLivre()) && !falta && !game.anselmoCursoTrava && bank >= pr, () => game.buyAnselmoCurso(c.id), pr));
  return card;
}
function cardLiaCurso(c){
  const sv = game.save, bank = sv.bank, feito = !!sv.liaCursos[c.id], card = el('div', 'item' + (feito ? ' own' : '')), falta = !!c.dep && !sv.liaCursos[c.dep];
  card.setAttribute('data-ficha', 'k-lia-' + c.id);
  card.appendChild(cursoCabeca(cursoItemIcon('dish'), 'lia'));
  card.appendChild(el('b', null, 'Curso de ' + c.nome));
  if (!feito && !(sv.equipe.lia > 0) && !devLivre()) card.appendChild(el('span', 'cursos-lista apagado', 'Precisa da Lia contratada.'));
  if (!feito && falta) card.appendChild(el('span', 'cursos-lista apagado', 'Precisa do curso de ' + LIA_CURSOS.find(x => x.id === c.dep).nome + '.'));
  if (!feito && game.liaCursoTrava) card.appendChild(el('span', 'cursos-lista', 'Em curso'));
  card.appendChild(feito ? shopBtn('Curso feito', 'btn', false, () => false) : shopBtn('Comprar ' + fmt(c.preco), 'btn', (sv.equipe.lia > 0 || devLivre()) && !falta && !game.liaCursoTrava && bank >= c.preco, () => game.buyLiaCurso(c.id), c.preco));
  return card;
}
function cursoDaniNome(id){ const c = DANI_CURSOS.find(x => x.id === id); return c ? c.nome : id; }
function buildDivulga(grid){
  const n = game.shopNext, open = divulgaAberta(n, game.save), cur = game.save.divulga;
  DIVULGA.forEach(d => {
    const on = open && cur === d.id;
    const c = staffCard(upgradeIcon('div-' + d.id), d.name, d.cost ? fmt(d.cost) + ' por dia' : 'Grátis');
    if (on) c.classList.add('own');
    c.setAttribute('data-ficha', 'l-div-' + d.id);
    c.appendChild(shopBtn(on ? 'Escolhida' : 'Escolher', 'btn', open && !on && (!d.cost || game.payroll() + d.cost <= game.save.bank), () => game.setDivulga(d.id)));
    grid.appendChild(c);
  });
  const p = game.ponto;
  const c = staffCard(upgradeIcon('contas'), 'Contas do dia ' + n, (p.aluguel ? 'Aluguel ' + fmt(p.aluguel) + ' · luz e gás ' : 'Luz e gás: ') + fmt(contasDia(game.tables, p) - (p.aluguel || 0)) + ' por dia');
  c.setAttribute('data-ficha', 'l-contas'); grid.appendChild(c);
}
/* aba Manutenção (v8): o estado de cada equipamento, o risco de quebrar e a revisão (volta a 100%) */
function buildManut(grid){
  const m = game.manut, n = game.shopNext;
  if (game.ponto.nivel >= 2){   // v9: o fogão industrial (4 bocas, metade do desgaste)
    game.manualVer('l-fogao');
    const F = INDUSTRIAL.fogao, own = !!game.up.fogaoInd;
    const c = staffCard(upgradeIcon('fogao-ind'), 'Fogão industrial');
    c.setAttribute('data-ficha', 'l-fogao');
    if (own) c.classList.add('own');
    c.appendChild(shopBtn(own ? 'Já comprado' : devLivre() ? 'Ligar' : 'Comprar ' + fmt(F.cost), 'btn', devLivre() || (!own && game.save.bank >= F.cost), () => devLivre() ? game.devInd('fogaoInd') : game.comprarInd('fogaoInd'), devLivre() ? 0 : F.cost));
    grid.appendChild(c);
  }
  MANUT.equip.forEach(q => {
    const e = m[q.id], v = manutPreco(q.id, e), risco = n >= MANUT.dia ? manutChance(e) : 0;
    const c = staffCard(upgradeIcon('m-' + q.id), q.name,
      (n < MANUT.dia ? '' : risco >= 1 ? 'Alto risco de quebra!' : risco > 0 ? 'Risco de quebra durante o expediente.' : e < MANUT.verde ? 'Já mostra desgaste.' : ''));
    const bar = el('div', 'mbar'); bar.setAttribute('role', 'meter'); bar.setAttribute('aria-label', q.name); bar.setAttribute('aria-valuenow', String(Math.round(e * 100)));
    const fill = el('i'); fill.style.width = Math.round(e * 100) + '%'; fill.style.background = e >= MANUT.verde ? PAL.ok : e >= MANUT.vermelho ? PAL.mostarda : PAL.perigo; bar.appendChild(fill);
    c.appendChild(bar);
    if (e >= 0.995) c.classList.add('own');
    c.setAttribute('data-ficha', 'l-man-' + q.id);
    c.appendChild(shopBtn(!v ? 'Em dia' : devLivre() ? 'Revisão (grátis)' : 'Revisão: ' + fmt(v), 'btn', !!v && (devLivre() || game.save.bank >= v), () => game.revisar(q.id), devLivre() ? 0 : v));
    grid.appendChild(c);
  });
  const tot = MANUT.equip.reduce((a, q) => a + manutPreco(q.id, m[q.id]), 0);
  const c = staffCard(upgradeIcon('contas'), 'Revisar tudo');
  c.appendChild(shopBtn(!tot ? 'Tudo em dia' : devLivre() ? 'Revisar tudo (grátis)' : 'Revisar tudo: ' + fmt(tot), 'btn', !!tot && (devLivre() || game.save.bank >= tot), () => game.revisarTudo(), devLivre() ? 0 : tot));
  grid.appendChild(c);
}
/* v9, área industrial: as 3 televisões com sertanejo (instalar uma vez; depois, um modo por dia) */
function buildTvs(grid){
  game.manualVer('l-tvs');
  const eq = game.save.equipe, bank = game.save.bank, I = INDUSTRIAL.tvs, own = !!game.up.tvs;
  const c = staffCard(upgradeIcon('tvs'), '3 televisores com sertanejo');
  c.setAttribute('data-ficha', 'l-tvs');
  if (own) c.classList.add('own');
  if (!own) c.appendChild(shopBtn(devLivre() ? 'Instalar (grátis)' : 'Instalar ' + fmt(I.instalar), 'btn', devLivre() || bank >= I.instalar, () => game.comprarInd('tvs'), devLivre() ? 0 : I.instalar));
  else [[0, 'Desligadas'], [1, 'Com anúncios · ' + fmt(I.modos[1].pay) + '/dia'], [2, 'Sem anúncios · ' + fmt(I.modos[2].pay) + '/dia']].forEach(a => {
    const on = (eq.tvs || 0) === a[0], b = el('button', 'toggle', (on ? 'Ligado: ' : '') + a[1]); b.type = 'button';
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    const extra = (a[0] ? I.modos[a[0]].pay : 0) - (eq.tvs ? I.modos[eq.tvs].pay : 0);
    if (!on && extra > 0 && payroll(eq, cursosPay(game.save)) + extra > bank) b.disabled = true;
    b.addEventListener('click', () => { Sfx.init(); if (!game.setStaff('tvs', a[0])) Sfx.boing(); buildShop(); });
    c.appendChild(b);
  });
  grid.appendChild(c);
}
/* v9: onde se espera lá fora: de pé (de graça), cadeirinhas de plástico ou banquinhos de madeira (v12.8.4: uma escada; das cadeirinhas aos banquinhos, só a troca; com os banquinhos,
   o botão das cadeirinhas sai, a não ser com a lojinha de graça do modo dev) */
function buildAssento(grid){
  game.manualVer('l-assento');
  if (game.ponto.nivel === 4){   // v10: as poltronas do foyer do Terraço (compra única)
    const S = TERRACO.poltrona, own = game.up.assento === 'poltrona', bank0 = game.save.bank;
    const c0 = staffCard(upgradeIcon('poltronas'), S.nome); c0.setAttribute('data-ficha', 'l-assento');
    if (own) c0.classList.add('own');
    c0.appendChild(shopBtn(own ? 'Já comprado' : devLivre() ? 'Instalar (grátis)' : 'Comprar ' + fmt(S.cost), 'btn', !own && (devLivre() || bank0 >= S.cost), () => game.comprarInd('assento', 'poltrona'), devLivre() ? 0 : S.cost));
    grid.appendChild(c0); return;
  }
  if (game.ponto.nivel === 3){   // v9.1: os sofás da Avenida (compra única)
    const S = AVENIDA.sofa, own = game.up.assento === 'sofa', bank0 = game.save.bank;
    const c0 = staffCard(upgradeIcon('sofas'), S.nome); c0.setAttribute('data-ficha', 'l-assento');
    if (own) c0.classList.add('own');
    c0.appendChild(shopBtn(own ? 'Já comprado' : devLivre() ? 'Instalar (grátis)' : 'Comprar ' + fmt(S.cost), 'btn', !own && (devLivre() || bank0 >= S.cost), () => game.comprarInd('assento', 'sofa'), devLivre() ? 0 : S.cost));
    grid.appendChild(c0); return;
  }
  const A = INDUSTRIAL.assento, bank = game.save.bank, cur = game.up.assento || '';
  const c = staffCard(upgradeIcon('assento'), 'Espera sentada'); c.setAttribute('data-ficha', 'l-assento');
  if (cur) c.classList.add('own');
  const duo = el('div', 'duo');
  ['cadeira', 'banco'].filter(k => !(k === 'cadeira' && cur === 'banco' && !devLivre())).forEach(k => { const v = assentoPreco(cur, k);
    duo.appendChild(shopBtn(cur === k ? 'Tem: ' + A[k].nome : A[k].nome + ' ' + fmt(v), 'btn', devLivre() || (cur !== k && bank >= v), () => game.comprarInd('assento', k), devLivre() ? 0 : v)); });
  c.appendChild(duo); grid.appendChild(c);
}
/* aba Mudança (v9): o próximo ponto, o que falta para mudar e a confirmação (não dá para voltar) */
/* v12.9.1: indo para a Avenida com algum enfeite simples (fora a espada da dona Cida no Modo História, que vai para a casa da mãe da Bia) */
function decorVoltam(p){
  if (!p || p.nivel !== 3) return false;
  const cida = histLiga() && game.save.histV === 1 && game.save.convPlanta === 1;
  return decorSimplesVenda(game.save.decor, cida).ids.some(id => !(cida && id === 'espada'));
}
function buildMudanca(grid){
  const p = game.proximoPonto, f = game.mudancaFalta, de = game.ponto;
  if (!p) return;
  const c = staffCard(upgradeIcon(iconeMudanca(p)), 'Mudança: ' + p.nome,
    'Mudança ' + fmt(p.mudanca) + ' · aluguel ' + fmt(p.aluguel) + '/dia');
  const falta = f ? [f.din ? 'Falta ' + fmt(f.din) : '', f.nota ? 'Nota ' + fmtNota(f.nota) + ' (agora ' + fmtNota(game.notaGurugol) + ')' : ''].filter(Boolean).join(' · ') : '';
  if (!f && mudarPede){
    c.appendChild(el('span', 'full', 'Mudar para ' + (p.art || 'a') + ' ' + p.nome + ' por ' + fmt(p.mudanca) + '? Aluguel de ' + fmt(p.aluguel) + ' por dia.' + (p.lugares < de.lugares ? ' O ' + p.nome.split(' ')[0] + ' tem ' + p.lugares + ' lugares: as mesas que não couberem são vendidas.' : '') + (decorVoltam(p) ? ' Os enfeites simples não combinam com a Avenida: voltam pela metade.' : '') + ' Não dá para voltar.'));
    const duo = el('div', 'duo');
    duo.appendChild(shopBtn(devLivre() ? 'Sim, mudar' : 'Sim, mudar: ' + fmt(p.mudanca), 'btn', true, () => { mudarPede = false; shopTab = null; shopTopo = true; return game.mudarPonto(); }, devLivre() ? 0 : p.mudanca));
    const nao = el('button', 'btn alt', 'Agora não'); nao.type = 'button'; nao.addEventListener('click', () => { Sfx.tap(); mudarPede = false; buildShop(); });
    duo.appendChild(nao); c.appendChild(duo);
  } else {
    if (f) c.appendChild(el('span', 'full', falta + '.'));
    const b = el('button', 'btn', f ? falta : devLivre() ? 'Mudar (modo dev: grátis)' : 'Mudar: ' + fmt(p.mudanca)); b.type = 'button';
    if (f) b.disabled = true;
    b.addEventListener('click', () => { Sfx.init(); Sfx.tap(); mudarPede = true; buildShop(); });
    c.appendChild(b);
  }
  grid.appendChild(c);
}
/* aba Banco (v8.3): o empréstimo (ou o que falta pagar dele), o caixa no negativo e a chave da folha sem dinheiro */
function buildBanco(grid){
  const sv = game.save, e = sv.emp, cr = game.ponto.credito;
  // v8.3.2, amortização: juros ao dia sobre o saldo; cada parcela é a amortização fixa mais os juros do dia
  const vs = BANCO.valores.filter(v => v <= cr);
  let c = staffCard(upgradeIcon('banco'), e.ref ? 'Reforma da garagem' : 'Empréstimo');
  if (e.resto){
    c.classList.add(e.atr ? 'atr' : 'own');
    const tab = tabelaDe(e);
    c.appendChild(el('span', 'full', 'Faltam ' + fmt(e.resto) + (e.j !== BANCO.juros && e.j ? ' (' + Math.round(e.j * 100) + '% ao dia)' : '') + '. ' + (e.atr ? 'Parcela atrasada! No fim do dia ' + game.shopNext + ', o caixa precisa ter ' + fmt(game.devido) + '.' : carencia(e, game.shopNext) ? '1ª parcela no fim do dia ' + e.ini + ': ' + fmt(parcelaDe(e, e.ini)) + ' (' + Math.min(e.resto, e.amort) + ' + ' + jurosDe(e, e.ini) + ' de juros)' : 'Fim do dia ' + game.shopNext + ': ' + fmt(game.parcela) + ' (' + Math.min(e.resto, e.amort) + ' + ' + game.jurosHoje + ' de juros)' + (tab.length > 1 ? '; depois, ' + tab.slice(1).join(', ').replace(/, ([^,]*)$/, ' e $1') : '') + '.')));
    const duo = el('div', 'duo'), a1 = Math.min(e.resto, e.amort);
    if (e.resto > a1) duo.appendChild(shopBtn('Amortizar ' + fmt(a1), 'btn', sv.bank >= a1, () => game.amortizar(a1), a1, true));
    duo.appendChild(shopBtn('Quitar: ' + fmt(e.resto), 'btn', sv.bank >= e.resto, () => game.quitar(), e.resto, true));
    c.appendChild(duo);
  } else {
    const duo = el('div', 'duo');
    vs.forEach(v => {
      const s = simulaEmprestimo(v, BANCO.juros);
      const b = shopBtn(fmt(v), 'btn', game.podeEmprestar(v), () => game.emprestar(v));
      b.setAttribute('aria-label', 'Pegar ' + fmt(v) + ' emprestado: ' + BANCO.parcelas + ' parcelas, de ' + fmt(s.parcelas[0]) + ' a ' + fmt(s.parcelas[s.parcelas.length - 1]) + ', ' + fmt(s.juros) + ' de juros'); b.title = 'Parcelas: ' + s.parcelas.join(', ') + ' (' + fmt(s.juros) + ' de juros)';
      duo.appendChild(b);
    });
    c.appendChild(duo);
  }
  grid.appendChild(c);
  c = staffCard(upgradeIcon('negativo'), 'Caixa no negativo');
  c.setAttribute('data-ficha', 'l-negativo');
  c.appendChild(el('span', 'full', sv.bank < 0 ? 'Agora: ' + fmt(sv.bank) + ', no negativo há ' + sv.neg + (sv.neg === 1 ? ' dia.' : ' dias.') : 'Agora: no positivo.'));
  grid.appendChild(c);
  c = staffCard(upgradeIcon('contas'), 'Folha sem dinheiro');
  c.setAttribute('data-ficha', 'l-folha');
  const tg = el('button', 'toggle', (sv.corta ? 'Ligado' : 'Desligado') + ': cortar a folha se faltar dinheiro'); tg.type = 'button';
  tg.setAttribute('aria-pressed', sv.corta ? 'true' : 'false');
  tg.addEventListener('click', () => { Sfx.tap(); game.setCorta(!sv.corta); buildShop(); });
  c.appendChild(tg);
  grid.appendChild(c);
}
/* aba Caixa (v7.2): os últimos dias da carreira, para onde foi o dinheiro e um resumo para colar no WhatsApp */
const CAIXA_COR = { ingr:'#E26A2C', contas:'#C2362B', folha:'#1F4FA3', div:'#7B4FB5', mel:'#3E9B5A', sal:'#E0B23A', man:'#5B5F6B', mul:'#8A1F1A', jur:'#2B7A78' };
function caixaTotais(cx){
  const s = k => cx.reduce((a, r) => a + (r[k] || 0), 0);
  return [['ingr','Ingredientes'], ['contas','Contas'], ['folha','Equipe'], ['div','Divulgação'], ['mel','Melhorias'], ['sal','Salão'], ['man','Manutenção'], ['mul','Dias largados no meio'], ['jur','Juros do banco']].map(k => ({ id:k[0], name:k[1], v:s(k[0]) }));   // v8.3.2: o que o banco custa são os juros (o resto devolve o empréstimo)
}
function caixaResumo(save){
  const cx = save.caixa, eq = save.equipe, sal = save.salao;
  const out = ['Lanchonete Corre-Corre ' + VERSAO + ' · Caixa (valores em R$)'].concat(game.save.guia && (game.save.guia.est || game.save.guia.rec) ? [NOITE.selo[game.save.guia.est]] : []);   // v10.10: o selo do Michelzão
  cx.forEach(r => out.push(r.int ? 'Dia ' + r.d + ' largado no meio: ' + r.int + (r.int > 1 ? ' grupos foram' : ' grupo foi') + ' embora bravo' + (r.int > 1 ? 's' : '') + ': −' + r.mul + ' · saldo ' + r.saldo : r.dev ? 'Devolução ' + (r.devK === 'maquina' ? 'da máquina de suco' : r.devK === 'decor' ? 'dos enfeites simples' : r.devK === 'cursos' ? 'dos cursos do Tonhão' : 'do salão') + ': +' + r.dev + ' · saldo ' + r.saldo : 'Dia ' + r.d + (r.ok ? ' ✓' : ' ✗') + ': fatura ' + r.fat + ' − ingred. ' + r.ingr + ' − contas ' + r.contas + ' − equipe ' + r.folha + (r.div ? ' − divulg. ' + r.div : '') +
    ' = lucro ' + r.lucro + ' (meta ' + r.meta + ')' + (r.perd ? ' · ' + r.perd + (r.perd > 1 ? ' perdidos' : ' perdido') : '') + (r.mel + r.sal ? ' · compras ' + (r.mel + r.sal) : '') + (r.man ? ' · manutenção ' + r.man : '') + (r.emp ? ' · empréstimo +' + r.emp + (r.forc ? ' (à força)' : '') : '') + (r.par ? ' · banco −' + r.par + (r.jur ? ' (juros ' + r.jur + ')' : '') : '') + (r.atr ? ' · parcela atrasada' : '') + (r.tom ? ' · o banco tomou a lanchonete' : '') + (r.av ? ' · Gúgou ' + fmtNota(r.av / 10) : '') + ' · saldo ' + r.saldo));
  const nd = cx.filter(r => !r.dev && !r.int).length;
  if (nd) out.push('Para onde foi (' + nd + (nd > 1 ? ' dias' : ' dia') + '): ' + caixaTotais(cx).filter(t => t.v > 0).map(t => t.name.toLowerCase() + ' ' + t.v).join(', '));
  const ups = UPGRADES.filter(u => save.up[u.id]).map(u => u.name.toLowerCase() + (u.multi && pratosDe(save.up) > 1 ? ' ×' + pratosDe(save.up) : ''));
  const ga = avalGeral(save.aval);
  out.push('Agora: dia ' + save.dia + ' · ' + fmt(save.bank) + (save.emp.resto ? ' (banco: faltam ' + save.emp.resto + ')' : '') + ' · lucro acumulado ' + save.lucroTot + ' · Tonhão nível ' + (eq.tonhao + 1) + ', ' + (eq.dani > 1 ? 'Dani nível ' + (eq.dani - 1) : eq.dani ? 'Dani aprendiz' : 'sem Dani') + (eq.joca > 0 ? ', Joca nível ' + (eq.joca - 1) : '') + (eq.cami > 0 ? ', Cami nível ' + eq.cami : '') + (eq.anselmo > 0 ? ', Anselmo nível ' + (eq.anselmo - 1) : '') + (eq.lia > 0 ? ', Lia nível ' + eq.lia : '') + (eq.couvert ? ', couvert' : '') + (eq.tv ? ', TV' : '') + (eq.som ? ', som' : '') +
    ' · ' + divulgaOf(save.divulga).name.toLowerCase() + ' · ' + pontoOf(sal.ponto).nome.replace(/ da .*/, '').toLowerCase() + ' com ' + sal.mesas.length + ' mesas e ' + salaoLugares(sal.mesas) + ' lugares · melhorias: ' + (ups.join(', ') || 'nenhuma') +
    ' · Gúgou ' + (ga ? fmtNota(ga.nota) + ' (' + AVAL_CRIT.map((c, i) => c.nome.toLowerCase() + ' ' + fmtNota(ga.crit[i]) + ' em ' + ga.cnt[i]).join(', ') + ')' : 'sem nota (' + save.aval.length + '/' + AVAL.min + ')'));
  return out.join('\n');
}
/* copia para a área de transferência; se o navegador não deixar, devolve false (a aba mostra o texto para copiar à mão) */
function copyText(t){
  return new Promise(res => {
    const velho = () => {
      try {
        const ta = el('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); document.body.removeChild(ta); res(!!ok);
      } catch(e) { res(false); }
    };
    try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(() => res(true), velho); } catch(e) {}
    velho();
  });
}
/* célula de dinheiro do Caixa: o "R$" fica num <small> que some nas telas baixas, para a tabela caber */
function cxTd(v, cls){
  const td = el('td', 'n' + (cls ? ' ' + cls : ''));
  if (Math.round(v) < 0) td.appendChild(el('span', null, '-'));
  td.appendChild(el('small', 'rs', 'R$ ')); td.appendChild(el('span', null, String(Math.abs(Math.round(v)))));
  return td;
}
function buildCaixa(grid){
  const cx = game.save.caixa, pend = normPend(game.save.caixaPend);
  if (!cx.length){ grid.appendChild(el('p', 'rank-empty', 'O caixa começa quando você joga um dia da carreira.')); return; }
  const wrap = el('div', 'rank-wrap cx-wrap'), tb = el('table', 'rank cx');
  const head = el('tr');
  [['Dia'], ['Faturou'], ['Ingred.', 'Ingredientes'], ['Contas', 'Aluguel, luz e gás'], ['Equipe', 'Folha da equipe, luz da TV e do som e divulgação'], ['Lucro', 'Lucro do dia (a meta)'], ['Compras', 'Melhorias e salão comprados antes do dia'], ['Manut.', 'Revisões na lojinha e consertos na hora'], ['Banco', 'Empréstimo recebido (+) e parcelas pagas (−)'], ['Saldo', 'Dinheiro acumulado ao fim do dia']].forEach((h, i) => { const th = el('th', i ? 'n' : null, h[0]); th.setAttribute('scope', 'col'); if (h[1]) th.title = h[1]; head.appendChild(th); });
  tb.appendChild(head);
  cx.slice().reverse().forEach(r => {
    const tr = el('tr');
    if (r.int){
      // v8.2.3: dia largado no meio, com gente na espera ou nas mesas: cada grupo foi embora bravo e pagou a multa
      const td = el('td', 'cx-dev', 'Dia ' + r.d + ' largado no meio: ' + r.int + (r.int > 1 ? ' grupos foram' : ' grupo foi') + ' embora bravo' + (r.int > 1 ? 's' : '') + ': −' + fmt(r.mul)); td.setAttribute('colspan', '9');
      tr.appendChild(td); tr.appendChild(cxTd(r.saldo)); tb.appendChild(tr); return;
    }
    if (r.dev){
      // v7.4: o salão antigo (cadeiras e mesas da v6) foi trocado pela Garagem e o que custou voltou;
      // v7.7: a Máquina de suco virou a Água da torneira, mais barata, e a diferença voltou
      const td = el('td', 'cx-dev', (r.devK === 'maquina' ? 'Devolução da máquina de suco (virou a Água da torneira): +' : r.devK === 'decor' ? 'Devolução dos enfeites simples (não combinam com a Avenida): +' : r.devK === 'cursos' ? 'Devolução dos cursos do Tonhão de outros pontos: +' : 'Devolução do salão antigo: +') + fmt(r.dev)); td.setAttribute('colspan', '9');
      tr.appendChild(td); tr.appendChild(cxTd(r.saldo)); tb.appendChild(tr); return;
    }
    const dia = el('td', null, 'Dia ' + r.d + (r.st ? ' ' + '★'.repeat(r.st) : '')); tr.appendChild(dia);
    if (r.av) dia.title = 'Gúgou no dia: ' + fmtNota(r.av / 10) + ' ★';
    const cs = [r.fat, r.ingr, r.contas, r.folha + r.div].map(v => cxTd(v)); cs.forEach(c => tr.appendChild(c));
    if (r.vig) cs[2].title = 'Inclui a multa da vigilância: ' + fmt(r.vig);   // v9.4
    const lu = cxTd(r.lucro, r.ok ? 'pos' : 'neg'); lu.title = (r.ok ? 'Passou' : 'Não passou') + ' da meta de ' + fmt(r.meta) + (r.perd ? '; ' + r.perd + (r.perd > 1 ? ' perdidos' : ' perdido') : '');
    tr.appendChild(lu);
    tr.appendChild(r.mel + r.sal ? cxTd(r.mel + r.sal) : el('td', 'n', '–'));
    tr.appendChild(r.man ? cxTd(r.man) : el('td', 'n', '–'));
    const ban = (r.emp || 0) - (r.par || 0), bt = r.emp || r.par ? cxTd(ban, ban >= 0 ? 'pos' : 'neg') : el('td', 'n', '–');
    if (r.emp || r.par) bt.title = (r.emp ? 'Empréstimo' + (r.forc ? ' à força' : '') + ': +' + fmt(r.emp) : '') + (r.emp && r.par ? '; ' : '') + (r.par ? 'pago ao banco: ' + fmt(r.par) + (r.jur ? ', ' + fmt(r.jur) + ' de juros' : '') : '');
    if (r.atr || r.tom){ bt.className = 'n neg'; bt.textContent = r.tom ? 'tomou' : 'atrasou'; bt.title = r.tom ? 'O banco tomou a lanchonete' : 'Parcela do banco atrasada'; }   // v8.3.1
    tr.appendChild(bt);
    tr.appendChild(cxTd(r.saldo, r.saldo < 0 ? 'neg' : null));
    tb.appendChild(tr);
  });
  wrap.appendChild(tb); grid.appendChild(wrap);
  // para onde foi o dinheiro: barra empilhada e legenda
  const tot = caixaTotais(cx).filter(t => t.v > 0), soma = tot.reduce((a, t) => a + t.v, 0);
  const onde = el('div', 'cx-onde');
  const nd = cx.filter(r => !r.dev && !r.int).length;
  onde.appendChild(el('b', null, 'Para onde foi o dinheiro ' + (nd > 1 ? 'nos últimos ' + nd + ' dias' : nd ? 'no último dia' : 'até agora') + ': ' + fmt(soma)));
  const bar = el('div', 'cx-bar'); bar.setAttribute('aria-hidden', 'true');
  const leg = el('div', 'cx-leg');
  tot.forEach(t => {
    const seg = el('span'); seg.style.flex = String(t.v); seg.style.background = CAIXA_COR[t.id]; bar.appendChild(seg);
    const li = el('span'), dot = el('i'); dot.style.background = CAIXA_COR[t.id];
    li.appendChild(dot); li.appendChild(el('span', null, t.name + ' ' + fmt(t.v) + ' (' + Math.round(t.v / soma * 100) + '%)'));
    leg.appendChild(li);
  });
  onde.appendChild(bar); onde.appendChild(leg);
  if (pend.mel + pend.sal + pend.man) onde.appendChild(el('span', 'full', 'Compras nesta lojinha: ' + fmt(pend.mel + pend.sal + pend.man) + ' (entram na linha do dia ' + game.shopNext + ').'));
  if (pend.emp || pend.par) onde.appendChild(el('span', 'full', 'Banco nesta lojinha: ' + (pend.emp ? 'empréstimo de ' + fmt(pend.emp) : '') + (pend.emp && pend.par ? ' e ' : '') + (pend.par ? fmt(pend.par) + ' pagos' : '') + ' (entram na linha do dia ' + game.shopNext + ').'));
  // resumo para colar no WhatsApp
  const row = el('div', 'cx-copia'), st = el('span', 'cx-st'); st.setAttribute('role', 'status');
  let ta = null;
  const b = el('button', 'btn', 'Copiar resumo'); b.type = 'button';
  b.addEventListener('click', () => {
    Sfx.init(); const t = caixaResumo(game.save);
    copyText(t).then(ok => {
      if (ok){ Sfx.ok(); st.textContent = 'Copiado! Cole no WhatsApp.'; return; }
      st.textContent = 'Não deu para copiar sozinho: selecione o texto abaixo.';
      if (!ta){ ta = el('textarea', 'cx-txt'); ta.setAttribute('readonly', ''); ta.setAttribute('aria-label', 'Resumo do caixa'); row.appendChild(ta); }
      ta.value = t; if (ta.select) ta.select();
    });
  });
  row.appendChild(b); row.appendChild(st); onde.appendChild(row); grid.appendChild(onde);
}
/* aba Gúgou (v8.4.2): a caixa da nota (a mesma do fim do dia), o efeito no movimento e os últimos comentários, do mais novo */
function buildGurugol(grid){
  const sv = game.save, ga = avalGeral(sv.aval), na = sv.aval.length, com = sv.avalCom.slice().reverse();
  if (!na){ grid.appendChild(el('p', 'rank-empty', 'Ainda ninguém avaliou a lanchonete no Gúgou: cada grupo que sai avalia, e os comentários aparecem aqui.')); return; }
  const esq = el('div', 'guru-lado');
  esq.appendChild(gurugolCaixa({ geral:ga, dia:avalMedias(sv.aval), n:na, teto:avalTeto(game.ponto) }, ga ? 'média das últimas ' + na + ' avaliações' : 'sem nota: ' + na + ' de ' + AVAL.min + ' avaliações'));
  const mv = Math.round((avalMovimento(sv.aval, game.ponto) - 1) * 100), teto = fmtNota(avalTeto(game.ponto));
  esq.appendChild(el('p', 'small', ga ? (mv >= 0 ? 'Nota boa traz mais gente: ' : 'Nota baixa afasta a freguesia: ') + (mv > 0 ? '+' : '') + mv + '% de movimento.' : 'A nota aparece a partir da ' + AVAL.min + 'ª avaliação e mexe no movimento: até +' + Math.round(AVAL.mov * 100) + '% com ' + teto + ' ★.'));
  // v8.6.4: o teto do ponto
  esq.appendChild(el('p', 'small', avalTeto(game.ponto) < 5 ? 'Aqui, o atendimento perfeito vale ' + teto + ' ★ (um cliente encantado dá um pouco mais). Pontos melhores sobem a nota, até 5 ★ no Terraço Suíça.' : 'Aqui, o atendimento perfeito vale 5 ★.'));
  grid.appendChild(esq);
  const lista = el('ul', 'guru-coms'); lista.setAttribute('aria-label', 'Últimos comentários');
  com.forEach(c => {
    const li = el('li'), cab = el('div', 'guru-cab'), n = c.n / 10;
    const est = el('span', 'guru-ests', '★'.repeat(Math.round(n))); est.appendChild(el('i', null, '★'.repeat(5 - Math.round(n)))); est.setAttribute('aria-label', fmtNota(n) + ' estrelas');
    cab.appendChild(est); cab.appendChild(el('b', null, fmtNota(n)));
    cab.appendChild(el('span', 'guru-quem', (c.boato ? 'Anônimo' : CUSTOMER_TYPES[c.k].label + (c.v ? ' (VIP)' : '')) + ' · dia ' + c.d));   // v10.9: o comentário plantado do boato
    li.appendChild(cab); li.appendChild(el('q', null, c.t)); lista.appendChild(li);
  });
  if (!com.length) lista.appendChild(el('li', 'rank-empty', 'Os comentários aparecem depois do próximo dia.'));
  grid.appendChild(lista);
}
function buildMelhorias(grid){ upgradeCartoes(grid, false); if (game.ponto.nivel >= 2) buildAssento(grid); buildEntrete(grid); }   // v12.8.2: a TV, o som, as TVs, o couvert e a música ao vivo aparecem nas Melhorias e no Luxo (desde a v10.7 só no Luxo); o assento da espera fica   // v9.1: as TVs são só da área industrial; na Avenida, os sofás
function upgradeCartoes(grid, bia){
  // os Tênis de corrida (v7.3) só aparecem depois dos Tênis novos, no lugar deles (a grade continua com 6); no modo dev, todas
  UPGRADES.filter(u => (BIA_IDS.indexOf(u.id) >= 0) === bia).filter(u => u.id !== 'maquina' || (game.ponto.bebida && game.ponto.bebida !== 'coquetel')).filter(u => !u.anselmo || devLivre() || game.save.equipe.anselmo > 0).filter(u => !u.nivel || devLivre() || game.ponto.nivel >= u.nivel).filter(u => devLivre() || !upSai(u, game.ponto.nivel)).filter(u => devLivre() || (u.req ? game.up[u.req] : !(game.up[u.id] && UPGRADES.some(v => v.req === u.id)))).forEach(u => {
    game.manualVer('l-' + u.id);   // v9.6.7: a ficha do Manual abre com o cartão
    const own = !!game.up[u.id], tem = u.multi ? pratosDe(game.up) : 0, fecha = !u.multi && own;   // o Jogo de pratos (v8.3.6) segue à venda
    const card = el('div', 'item' + (own && !u.multi ? ' own' : '')); const pv0 = upgradeDe(u, game.ponto), pv = u.de ? Object.assign({}, pv0, { cost:upPreco(u, game.up) }) : pv0;   // v9: a Água da torneira vira a Jarra de suco; v12.13: a escada cobra só a troca
    card.appendChild(upgradeIcon(u.id === 'maquina' && pv0 !== u ? (game.ponto.nivel >= 3 ? 'aguas' : 'jarra') : u.id));
    card.appendChild(el('b', null, pv.name));
    if (tem) card.appendChild(el('span', null, 'Você tem ' + tem));
    card.setAttribute('data-ficha', 'l-' + u.id);
    const b = el('button', 'btn', devLivre() ? (own ? 'Desligar' : 'Ligar') : fecha && own ? 'Já comprado' : ('Comprar ' + fmt(pv.cost)));
    b.type = 'button';
    if (!devLivre() && (fecha || game.save.bank < pv.cost)) b.disabled = true;
    else if (!devLivre()) folhaAviso(b, pv.cost);
    b.addEventListener('click', () => { if (folhaPede(b)) return; if (devLivre() ? game.devToggle(u.id) : game.buy(u.id)) buildShop(); });
    card.appendChild(b);
    grid.appendChild(card);
  });
}
/* v9.6.7: as fichas do Manual abrem com os cartões que a lojinha já mostra (as seções, a equipe e os pontos); as das melhorias, ao desenhar o item */
const FICHA_PADRAO = { tonhao:'e-tonhao', bia:'e-bia' };   // v9.6.8: as seções sem ficha própria em SEC_FICHA
const SEC_FICHA = { cardapio:'l-cardapio', salao:'l-salao', luxo:'l-luxo', manut:'l-manut', divulga:'l-divulga', banco:'l-banco', mudanca:'l-mudanca', caixa:'l-caixa', dani:'e-dani', joca:'e-joca', cami:'e-cami', anselmo:'e-anselmo', lia:'e-lia' };
function manualLoja(){
  SHOP_GRUPOS.forEach(g => shopSecoesVis(g).forEach(id => { if (SEC_FICHA[id]) game.manualVer(SEC_FICHA[id]); }));
  game.manualPontos();
}
/* v12.14.3: pelo teclado, refazer a grade não joga o foco para o começo da página: guarda o cartão (pela ficha) e o botão, e volta nele (ou no 1º aceso do cartão) */
function shopFicha(c){ const q = c.querySelector('.qm'); return c.getAttribute('data-ficha') || (q && q.getAttribute('data-ficha')) || ''; }
function shopFoco(g){
  const a = document.activeElement;
  if (!g || !a || a === g || !g.contains || !g.contains(a)) return null;
  const card = a.closest('.item');
  if (!card) return { i:Array.prototype.indexOf.call(g.querySelectorAll('button'), a) };
  const f = shopFicha(card), todos = Array.prototype.slice.call(g.querySelectorAll('.item'));
  return { f, n:todos.filter(c => shopFicha(c) === f).indexOf(card), c:todos.indexOf(card), i:Array.prototype.indexOf.call(card.querySelectorAll('button'), a) };
}
function shopRefoca(g, foco){
  if (!foco) return;
  let card = g;
  if (foco.f !== undefined){ const todos = Array.prototype.slice.call(g.querySelectorAll('.item')); card = todos.filter(c => shopFicha(c) === foco.f)[foco.n] || todos[foco.c] || g; }
  const bs = Array.prototype.slice.call(card.querySelectorAll('button'));
  const b = bs[foco.i] && !bs[foco.i].disabled ? bs[foco.i] : bs.find(x => !x.disabled);
  if (b) b.focus({ preventScroll:true });
}
function buildShop(){ const g = $('shop-grid'), st = shopTopo || !g ? 0 : (g.scrollTop || 0), foco = shopFoco(g); shopTopo = false; buildShopTela(); if (g){ g.scrollTop = st; shopRefoca(g, foco); } manualBolinha(); }
function buildShopTela(){
  iconeVez++;
  const grid = $('shop-grid');
  clearEl(grid);
  manualLoja();
  segSync('shop-tabs', shopGrupo);
  (function(){ const box = $('shop-tabs'); if (box) Array.prototype.forEach.call(box.querySelectorAll('button'), t => {   // v9.0.1: selo "novo" no grupo fechado; v9.0.4: também por cartão novo da lojinha
    const gid = t.getAttribute('data-v'), g = SHOP_GRUPOS.find(x => x.id === gid);
    t.classList[gid !== shopGrupo && ((gid === 'lanchonete' && game.cardapioNovo.length) || (g && g.secoes.some(id => game.liberaNovo.indexOf(id) >= 0))) ? 'add' : 'remove']('novo'); }); })();
  $('shop-ponto').textContent = game.ponto.nome;   // v9: o nome do ponto
  $('shop-bank').textContent = fmt(game.save.bank);
  $('shop-bank').className = 'bank' + (game.save.bank < 0 ? ' neg' : '');   // v8.3: no negativo, em vermelho
  // v8.1: o que já está comprometido com a abertura do dia não está livre para gastar
  const comp = game.compromisso, corte = game.cortesSe(0), liv = $('shop-livre'), sv = game.save;
  // v8.3: com a chave da folha desligada, falta de dinheiro vira caixa no negativo; e o aviso dos dias no negativo
  const negFim = !sv.corta && comp && game.livre < 0, negAgora = sv.bank < 0;
  liv.className = corte.length || negFim || negAgora || sv.emp.atr ? 'livre falta' : 'livre';
  liv.textContent = (sv.emp.atr ? ' · parcela do banco atrasada: ' + fmt(game.devido) + ' no fim do dia, ou o banco toma a lanchonete' : '') + (negAgora ? ' · no negativo há ' + sv.neg + (sv.neg === 1 ? ' dia' : ' dias') + ' (no ' + (BANCO.neg + 1) + 'º seguido, o banco cobre à força)' : '') + (!comp ? '' : corte.length
    ? ' · faltam ' + fmt(-game.livre) + ' para a folha: o dia ' + game.shopNext + ' abre sem ' + listaE(corte)
    : negFim ? ' · faltam ' + fmt(-game.livre) + ' para a folha: o caixa pode fechar no negativo'
    : ' · livre ' + fmt(game.livre));
  $('shop-limit').textContent = devLivre() ? 'Modo dev: tudo liberado; melhorias de graça, ligue e desligue à vontade.' : 'Melhorias à vontade, se o dinheiro der. Cursos: ' + CURSO_DIA[game.ponto.nivel] + ' por dia.';
  $('btn-shop-go').textContent = 'Começar o dia ' + game.shopNext;
  const f = payroll(game.save.equipe, cursosPay(game.save)), dv = divulgaAberta(game.shopNext, game.save) ? divulgaOf(game.save.divulga) : null;
  // v9.6.12: a linha diz o que sai no fim do dia, em ordem, sem o "que só rende completo" (a pausa já avisa que dia largado não conta)
  $('shop-folha').textContent = 'No fim do dia saem: ' + (f ? 'folha ' + fmt(f) + ', ' : '') + (dv && dv.cost ? dv.name.toLowerCase() + ' ' + fmt(dv.cost) + ', ' : '') + 'contas ' + fmt(contasDia(game.tables, game.ponto)) + (sv.emp.resto ? ', parcela do banco ' + fmt(game.devido) + (sv.emp.atr ? ' (com a atrasada)' : '') : '') + ' e os ingredientes. A meta é o lucro.';
  // v8.6.15: sem seção aberta, os cartões do grupo; com ela, o botão Voltar (o Gúgou abre direto, sem cartões)
  const nav = $('shop-nav'), aberta = shopTab ? SHOP_SECOES[shopTab] : null;
  nav.hidden = !aberta || shopGrupo === 'gurugol'; $('shop-sec').textContent = aberta ? aberta.nome : '';
  ['salao', 'caixa'].forEach(k => $('ov-shop').classList[shopTab === k ? 'add' : 'remove'](k));
  if (shopTab !== 'mudanca') mudarPede = false;
  if (!aberta){ grid.className = 'shopcards'; return shopCartoes(grid, SHOP_GRUPOS.find(x => x.id === shopGrupo)); }
  grid.className = 'shopgrid' + (shopTab === 'tonhao' || shopTab === 'dani' || shopTab === 'joca' || shopTab === 'cami' || shopTab === 'anselmo' || shopTab === 'lia' || shopTab === 'cardapio' ? ' cursos' : ['salao', 'caixa', 'melhorias', 'gurugol', 'luxo'].indexOf(shopTab) >= 0 ? ' ' + shopTab : '');
  aberta.build(grid);
  if (shopTab !== 'caixa' && shopTab !== 'gurugol') Array.prototype.slice.call(grid.children).filter(c => (c.className || '').split(' ').indexOf('item') >= 0).forEach(card => {   // v9.6.8: o "?" no canto de cada cartão
    const f = card.getAttribute('data-ficha') || SEC_FICHA[shopTab] || FICHA_PADRAO[shopTab], t = Array.prototype.find.call(card.children, x => x.tagName === 'B');
    maisAjuda(card, f, t ? t.textContent : aberta.nome);
    game.manualVer(f);   // v12.14: a ficha do item (e as opções dele, as do ponto) abre com o cartão
    MANUAL.filter(x => x.grupo === f && (!x.ponto || x.ponto === game.ponto.nivel)).forEach(x => game.manualVer(x.id));
  });
}
(function(){ const box = $('shop-tabs'); if (box) Array.prototype.forEach.call(box.querySelectorAll('button'), b => b.addEventListener('click', () => { Sfx.init(); Sfx.tap(); shopGrupoAbrir(b.getAttribute('data-v')); }));
  const vo = $('btn-shop-voltar'); if (vo) vo.addEventListener('click', () => { Sfx.init(); Sfx.tap(); shopTab = null; shopTopo = true; buildShop(); }); })();

