# v12.14.5: as cenas (CENAS-1, 2, 3, 5 e 7); o CENAS-4, o 6 e o 8 ficam pela spec
F = ['src/25-abertura.js','src/28-final.js','src/28-final.js','src/27-abertura-nova.js','src/28-final.js','src/18-abertura.js','src/28-final.js','src/28-final.js']
D = [
('  const x = clamp(ax + (dx || 0) - w/2,16,TW - 16 - w), y = Math.max(10,ay - 22 - h);\n  const bx = clamp(ax,x + 22,x + w - 22);\n  c.beginPath(); c.moveTo(bx - 12,y + h - 2);', '  const y = Math.max(10,ay - 22 - h), lim = 990 + 214 * clamp((y - 84) / 40,0,1), x = clamp(ax + (dx || 0) - w/2,16,lim - w);\n  const bx = clamp(ax,x + 22,x + w - 22);\n  c.beginPath(); c.moveTo(bx - 12,y + h - 2);'),
('abBia(cc,bx,Y,{ roupa:1,t:T,olha:-1.8 * virou', 'abBia(cc,bx,Y,{ s:sb,roupa:1,t:T,olha:-1.8 * virou'),
('return { bia:[bx,Y - AB_ALT.bia * K - 8,-180] };', 'return { bia:[bx,Y - AB_ALT.bia * K - 8,-230] };'),
('if (o.foto && tarde) ab2FotoParede(c,1,o.fotoHalo || 0); }', 'if (o.foto && tarde){ c.save(); c.translate(0,-50); ab2FotoParede(c,1,o.fotoHalo || 0); c.restore(); } }'),
('return { dani:[AB2_ES.dani,Yc - AB_ALT.dani * 0.7 - 6,0] };', 'return { dani:[AB2_ES.dani,Yc - AB_ALT.dani * AB2.k * 0.7 + 4,110] };'),
("{ id:'placa', t:8,", "{ id:'placa', t:8, pRM:0.95,"),
('c.beginPath(); c.rect(0,0,TW,H); c.clip(); ab2EqQuadro(c,cf,0.6,0); c.restore();\n      c.strokeStyle = PAL.tinta; c.lineWidth = 2.4; c.strokeRect(px,py,pw,ph);', 'ab2EqFoto(c,cf,sf); c.restore();\n      c.strokeStyle = PAL.tinta; c.lineWidth = 2.4; c.strokeRect(px,py,pw,ph);'),
('function ab2EqQuadro(c,cam,p,T){\n', "// a foto (o quadro de p 0,6, parado) é desenhada uma vez numa folha à parte, do tamanho em que aparece\nlet ab2EqCv = null;\nfunction ab2EqFoto(c,cf,sf){\n  const w = Math.max(1,Math.round(canvas.width * sf)), h = Math.max(1,Math.round(canvas.height * sf));\n  if (!ab2EqCv || ab2EqCv.width !== w || ab2EqCv.height !== h){\n    if (!ab2EqCv) ab2EqCv = document.createElement('canvas');\n    ab2EqCv.width = w; ab2EqCv.height = h;\n    const g = ab2EqCv.getContext('2d'); g.setTransform(w / TW,0,0,h / H,0,0); ab2EqQuadro(g,cf,0.6,0);\n  }\n  c.drawImage(ab2EqCv,0,0,TW,H);\n}\nfunction ab2EqQuadro(c,cam,p,T){\n"),
("else if ((k === 'Enter' || k === ' ' || k === 'Spacebar' || k === 'ArrowRight') && !(e.target && e.target.tagName === 'BUTTON'))","else if (k === 'ArrowRight' || ((k === 'Enter' || k === ' ' || k === 'Spacebar') && !(e.target && e.target.tagName === 'BUTTON')))"),
]
for f,(a,b) in zip(F + ['src/43-telas.js'],D): T(f,a,b,2 if f == 'src/43-telas.js' else 1)
# CENAS-8: o que nada mais usa na abertura e no final (os 7,6 milhões de comandos de desenho saem iguais)
T('src/25-abertura.js',"const AB_COR = { rosa:'#C8506A', petala:'#E8457A', noite:'#1E2A4A', noite2:'#3A3F6E', aurora:'#7A2E3A', ouro:'#F2C23D', molho:'#C2362B', segredo:'#F2A53A' };\n","const AB_COR = { rosa:'#C8506A', petala:'#E8457A', noite:'#1E2A4A', noite2:'#3A3F6E', aurora:'#7A2E3A', ouro:'#F2C23D', molho:'#C2362B' };\n")
T('src/25-abertura.js',"  if (o.braco === 'aceno') abBraco(c,[[19,-76],abLerp([25,-44],[36,-112 + Math.sin((o.t || 0) * 9) * 5],g)],roupa,pele);\n  else if (o.braco === 'flex'){\n","  if (o.braco === 'flex'){\n")
T('src/25-abertura.js',"  else if (o.braco === 'mexe') abBraco(c,[[19,-76],[36,-70],o.mao || [44,-58]],roupa,pele);\n",'')
T('src/25-abertura.js',"  if (o.semPlaca){ c.restore(); return; }   // v11.13: a abertura nova posa os braços e a placa por fora\n  const up = (o.ergue || 0) * 5;\n  abBraco(c,[[-18,-78],[-22,-56 - up]],'#fff',pele);\n  abBraco(c,[[18,-78],[22,-56 - up]],'#fff',pele);\n  rr(c,-24,-80 - up,48,40,5); fs(c,'#5A3A22',2.4);\n  rr(c,-19,-75 - up,38,30,3); fs(c,'#7A5232',1.6);\n  star(c,0,-60 - up,12,AB_COR.ouro);\n",'')
T('src/25-abertura.js','function abPanela(c,x,y,w,T,vapor,cor,brilho){\n','function abPanela(c,x,y,w,T,vapor,cor){\n')
T('src/25-abertura.js',"  if (brilho){\n    const gl = c.createRadialGradient(x,y - 54,4,x,y - 54,w * 0.7); gl.addColorStop(0,'rgba(255,214,110,' + (0.6 * brilho) + ')'); gl.addColorStop(1,'rgba(255,214,110,0)');\n    c.fillStyle = gl; c.fillRect(x - w * 0.7,y - 54 - w * 0.7,w * 1.4,w * 0.7);\n    c.globalAlpha = brilho * (RM ? 0.8 : 0.6 + Math.sin(T * 5) * 0.3);\n    c.fillStyle = '#FFF4C2'; ell(c,x - w * 0.12,y - 53,w * 0.16,2); c.fill(); ell(c,x + w * 0.16,y - 52,w * 0.08,1.5); c.fill();\n    c.globalAlpha = 1;\n  }\n",'')
T('src/27-abertura-nova.js','  abBraulio(c,bx + tre,by,sb,{ semPlaca:true });\n','  abBraulio(c,bx + tre,by,sb,{});\n')
T('src/27-abertura-nova.js',"    const A = AB2_AUR, Y = AB2.chao, sr = abEsc('rosa',AB2.k), st = abEsc('tonhao',AB2.k), tx = 492, px = A.panela[0], rim = A.panela[1] - 53;\n","    const A = AB2_AUR, Y = AB2.chao, sr = abEsc('rosa',AB2.k), st = abEsc('tonhao',AB2.k), tx = 492, rim = A.panela[1] - 53;\n")
T('src/27-abertura-nova.js','        abBraulio(cc,bx,by,sbr,{ semPlaca:true });\n','        abBraulio(cc,bx,by,sbr,{});\n')
T('src/27-abertura-nova.js',"    const Z = AB2_COZ, P = Z.porta, sb0 = abEsc('biaCrianca',AB2.k);\n","    const Z = AB2_COZ, sb0 = abEsc('biaCrianca',AB2.k);\n")
T('src/27-abertura-nova.js',"    const Z = AB2_COZ, sb = abEsc('biaCrianca',AB2.k), sa = abEsc('bia',AB2.k), bx = AB2_BANCO[0], Y = AB2.chao;\n","    const sb = abEsc('biaCrianca',AB2.k), sa = abEsc('bia',AB2.k), bx = AB2_BANCO[0], Y = AB2.chao;\n")
T('src/27-abertura-nova.js',"  if (tr.tipo === 'flash'){\n    if (k > 0.5) desenhaProxima();\n    c.fillStyle = 'rgba(255,255,255,' + (k < 0.5 ? k * 2 : (1 - k) * 2).toFixed(3) + ')'; c.fillRect(0,0,TW,H);\n  } else if (tr.tipo === 'passa'){\n","  if (tr.tipo === 'passa'){\n")
T('src/28-final.js',"    const R = AB2_TE, Y = AB2.chao, K = AB2.k, sb = abEsc('bia',K);\n","    const Y = AB2.chao, K = AB2.k, sb = abEsc('bia',K);\n")
T('src/28-final.js',"    const R = AB2_TE, Y = AB2.chao, K = AB2.k, st = abEsc('tonhao',K), sbi = abEsc('bia',K), est = AB_VIVO.est || 1, pl = R.placa;\n","    const R = AB2_TE, Y = AB2.chao, K = AB2.k, st = abEsc('tonhao',K), est = AB_VIVO.est || 1, pl = R.placa;\n")
T('src/28-final.js','  abBraulio(c,x,base,s,{ semPlaca:true, triste:true });\n','  abBraulio(c,x,base,s,{ triste:true });\n')
T('src/28-final.js',"            const k = senta, em = L(L([30,-62],[26,-62],0),[22,-48],k);\n            ab2BracoDe(cc,bx,base,s,[[18,-78],[30,-62],L(L([22,-110],[40,-80],0),[24,-46],k)],'#fff',pele);\n","            const k = senta;\n            ab2BracoDe(cc,bx,base,s,[[18,-78],[30,-62],L([22,-110],[24,-46],k)],'#fff',pele);\n")
T('src/28-final.js','          abBraulio(cc,bx,by,s,{ semPlaca:true, triste:p >= 0.38 });\n','          abBraulio(cc,bx,by,s,{ triste:p >= 0.38 });\n')
T('src/28-final.js','      abTonhao(cc,tx,ty,sc,{ flip:corre > 0 ? 1 : -1,t,andando:corre > 0.001 && corre < 0.999,ph:T * 14,olha:corre > 0 ? 1 : 1,\n','      abTonhao(cc,tx,ty,sc,{ flip:corre > 0 ? 1 : -1,t,andando:corre > 0.001 && corre < 0.999,ph:T * 14,olha:1,\n')
T('src/28-final.js','    const Y = AB2.chao, K = AB2.k, pq = Math.min(p,0.6), Tq = p >= 0.6 ? 0 : T;   // a partir do clique, tudo para (o quadro de p 0,6)\n','    const K = AB2.k, pq = Math.min(p,0.6), Tq = p >= 0.6 ? 0 : T;   // a partir do clique, tudo para (o quadro de p 0,6)\n')
T('src/28-final.js',"    const K = AB2_CASA, Y = AB2.chao, Yc = AB2_ES.chao, sk = abEsc('biaCrianca',1.38 * 0.7), sf = abEsc('biaCrianca',1.38 * 0.85), sd = abEsc('dani',1.38 * 0.7), Pn = AB2_ES.panela;\n","    const Y = AB2.chao, Yc = AB2_ES.chao, sk = abEsc('biaCrianca',1.38 * 0.7), sf = abEsc('biaCrianca',1.38 * 0.85), sd = abEsc('dani',1.38 * 0.7), Pn = AB2_ES.panela;\n")
T('src/28-final.js','    hand = abLerp(hand,alvoPanela,Math.max(mex,palmas > 0 ? 0 : 0));\n','    hand = abLerp(hand,alvoPanela,mex);\n')
T('src/28-final.js','    const guarda = p > 0.56 && p < 0.58 ? 0 : 0;\n','')
T('src/28-final.js','  const T = o.T || 0, V = AB2_VA;\n','  const T = o.T || 0;\n')
# CENAS-4: quem fecha o jogo no meio do final ainda vê o cartão "Fim da história"
S='src/43-telas.js'
T(S,"      const cont = () => { contFim = () => fluxoHistoria(fim, n); contTexto(); showOnly(['ov-continua']); };\n","")
T(S,"      return tocaFinal(gs.est, 0, true, () => { gs.visto = gs.est; writeSave(sv); gs.ver === 1 ? abreBoletim(() => { gs.ver = 0; writeSave(sv); cont(); }) : cont(); });","      return tocaFinal(gs.est, 0, true, fimFinal);")
T(S,"    return tocaFinal(gs.est, 0, true, () => { gs.visto = gs.est; writeSave(sv); fluxoHistoria(fim, n); });","    return tocaFinal(gs.est, 0, true, gs.ver === 1 ? fimFinal : () => { gs.visto = gs.est; writeSave(sv); fluxoHistoria(fim, n); });")
T(S,"  const sv = game.save, gs = sv.guia; n = n || 0;\n","  const sv = game.save, gs = sv.guia; n = n || 0;\n  const cont = () => { contFim = () => fluxoHistoria(fim, n); contTexto(); showOnly(['ov-continua']); };\n  const fimFinal = () => { gs.visto = gs.est; writeSave(sv); gs.ver === 1 ? abreBoletim(() => { gs.ver = 0; writeSave(sv); cont(); }) : cont(); };   // v12.14.5: quem fechou o jogo no meio do final também vê o cartão do fim\n")
# funções que nada mais chama (e o comentário de uma linha logo acima)
import re
for f,nome in (('src/10-constantes.js','movelOf'),('src/10-constantes.js','arcoOf'),('src/21-cenario.js','drawGeladeira'),('src/25-abertura.js','abPessoaFoto')):
    c=ler(f); m=re.search(r'(?m)^(?:/\*[^\n]*\*/\n|//[^\n]*\n)?function '+nome+r'\((?:[^\n]*\}\n|[^\n]*\{\s*\n(?:(?!\}).*\n)*\}\n)',c); assert m,nome; P[f]=c[:m.start()]+c[m.end():]; n_=nome
T('src/28-final.js',"a abPessoaFoto com os gestos","a pessoa inteira, com os gestos")
c=ler(S); i=c.index('window.__lcc = {'); j=c.index('};',i); b=c[i:j]
for k in ('AVAL_BRAVO','drawDish','falar'):
    q=[m.start() for m in re.finditer(r'(?<=[ ,{])'+k+r'(?=[ ,])',b)]; assert len(q)==2,(k,q); b=b[:q[1]]+re.sub(r'^'+k+r',? ?','',b[q[1]:],count=1)
b,q=re.subn(r'(?<=[ ,{])movelOf, ?','',b); assert q==1
P[S]=c[:i]+b+c[j:]
