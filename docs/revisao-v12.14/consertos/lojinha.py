# v12.14.3: a lojinha e os textos certos
import re
K='src/10-constantes.js'; A='src/15-dani.js'; J='src/16-jogo.js'; I='src/40-interface.js'; L='src/41-lojinha.js'; R='src/42-resultados.js'; H='src/02-telas.html'; X='src/01-estilo.css'
# cursos da Dani e do Joca com a mesma experiência, o mesmo preço
T(K,"  { id:'cozinha', nome:'Organização da cozinha', preco:150 },","  { id:'cozinha', nome:'Organização da cozinha', preco:120 },")
T(K,"  { id:'cozinha',  nome:'Organização da cozinha', preco:150, nivel:2 },","  { id:'cozinha',  nome:'Organização da cozinha', preco:120, nivel:2 },")
# LOJA-1
T(L,"'Precisa do curso de ' + falta(lis.find(falta)).nome + '.'","CARDAPIO[lis.find(falta)].nome + ' pede o curso de ' + falta(lis.find(falta)).degraus[game.ponto.id].nome + '.'")
# LOJA-3 (o rodapé); os dois textos "Luz e gás" ficam para a execução
T(L,"'contas ' + fmt(contasDia(game.tables)) + (sv.emp.resto","'contas ' + fmt(contasDia(game.tables, game.ponto)) + (sv.emp.resto")
# LOJA-5
T(L,"upgradeIcon(pv0 !== u ? (game.ponto.nivel >= 3 ? 'aguas' : 'jarra') : u.id)","upgradeIcon(u.id === 'maquina' && pv0 !== u ? (game.ponto.nivel >= 3 ? 'aguas' : 'jarra') : u.id)")
# LOJA-8
T(L,"Cursos: 1 por dia.'","Cursos: ' + CURSO_DIA[game.ponto.nivel] + ' por dia.'")
# LOJA-9
T(L,"r.devK === 'decor' ? 'dos enfeites simples' : 'do salão') + ': +'","r.devK === 'decor' ? 'dos enfeites simples' : r.devK === 'cursos' ? 'dos cursos do Tonhão' : 'do salão') + ': +'")
T(L,"caixaTotais(cx).filter(t => t.v).map(t => t.name.toLowerCase()","caixaTotais(cx).filter(t => t.v > 0).map(t => t.name.toLowerCase()")
T(L,"(eq.dani ? 'Dani nível ' + eq.dani : 'sem Dani')","(eq.dani > 1 ? 'Dani nível ' + (eq.dani - 1) : eq.dani ? 'Dani aprendiz' : 'sem Dani') + (eq.joca > 0 ? ', Joca nível ' + (eq.joca - 1) : '') + (eq.cami > 0 ? ', Cami nível ' + eq.cami : '') + (eq.anselmo > 0 ? ', Anselmo nível ' + (eq.anselmo - 1) : '') + (eq.lia > 0 ? ', Lia nível ' + eq.lia : '')")
# LOJA-10
T(L,"'btn', true, () => game.buyRosa()","'btn', devLivre() || game.save.bank >= ROSA.preco, () => game.buyRosa()")
T(L,"'btn', !own, () => game.buyBarraca()","'btn', !own && (devLivre() || game.save.bank >= p), () => game.buyBarraca()")
# LOJA-11: cada seção só mostra o aviso de quem foi ao curso
c=ler(L); a="  if (game.cursoMsg) grid.appendChild(el('p', 'cursomsg', game.cursoMsg));\n"; assert c.count(a)==6
for f,q in (('buildJoca','Joca'),('buildCami','Cami'),('buildAnselmo','Anselmo'),('buildLia','Lia'),('buildDaniCursos','Dani'),('buildCursos',None)):
    i=c.index('function '+f+'('); k=c.index(a,i); assert k<c.index('\n}',i),f
    c=c[:k]+("  avisoCurso(grid);\n" if q is None else "  avisoCurso(grid, '%s');\n" % q)+c[k+len(a):]
P[L]=c
T(L,"function buildJoca(grid){\n","/* v12.14.3: o aviso do curso do dia, só na seção de quem foi (no Cardápio, o de todos) */\nfunction avisoCurso(grid, nome){ if (game.cursoMsg && (!nome || game.cursoMsg.indexOf(nome) >= 0)) grid.appendChild(el('p', 'cursomsg', game.cursoMsg)); }\nfunction buildJoca(grid){\n")
# EQUIPE-7: o cartão do Joca acende só o que ele faz
T(L,"    const sel = eq.jocaTasks.filter(id => daniTaskOk(id, game.up)).length, tasks = el('div', 'tasks');","    const sel = game.joca.tasks.filter(id => id !== 'cafe').length, tasks = el('div', 'tasks');")
T(L,"      const on = eq.jocaTasks.indexOf(t.id) >= 0;","      const on = cami ? eq.jocaTasks.indexOf(t.id) >= 0 : game.joca.tasks.indexOf(t.id) >= 0;")
T(J,"    if (i >= 0) eq.jocaTasks.splice(i, 1);\n    else if (BASICAS.indexOf(id) < 0 || !daniTaskOk(id, this.up)) return false;\n    else if (eq.jocaTasks.filter(t => daniTaskOk(t, this.up)).length < max) eq.jocaTasks.push(id);","    if (i >= 0){ if (this.joca.active && donoBasico(this) === 'joca' && this.joca.tasks.indexOf(id) < 0 && daniTaskOk(id, this.up, this.ponto)) return false; eq.jocaTasks.splice(i, 1); }   // v12.14.3: como a Dani na v9.6.3\n    else if (BASICAS.indexOf(id) < 0 || !daniTaskOk(id, this.up, this.ponto)) return false;\n    else if (eq.jocaTasks.filter(t => daniTaskOk(t, this.up, this.ponto)).length < max - (this.up.espresso ? 1 : 0)) eq.jocaTasks.push(id);")
# EQUIPE-8: sem marmita e com coquetel no Terraço
T(K,"function daniTaskOk(id, up){ const t = DANI_TASKS.find(d => d.id === id); return !!t &&","function daniTaskOk(id, up, ponto){ const t = DANI_TASKS.find(d => d.id === id); return !!t && !(id === 'marmita' && ponto && ponto.semRetirada) &&")
T(K,"  return n === 2 ? Object.assign({}, t, { name:'Levar o suco da espera', short:'Suco' })","  if (n === 4) return Object.assign({}, t, { name:'Levar o coquetel', short:'Coquetel' });   // v12.14.3\n  return n === 2 ? Object.assign({}, t, { name:'Levar o suco da espera', short:'Suco' })")
T(K,".filter(id => daniTaskOk(id, up));",".filter(id => daniTaskOk(id, up, PONTOS[nv - 1]));")
for arq in (A,J,L):
    c=ler(arq); c=re.sub(r"daniTaskOk\((t|id|t\.id), (up|this\.up|game\.up)\)",lambda m:"daniTaskOk(%s, %s, %s)" % (m.group(1),m.group(2),{'up':'this.g.ponto','this.up':'this.ponto','game.up':'game.ponto'}[m.group(2)]),c); P[arq]=c
# textos aprovados em 24/12
T(J,"'Pedi um drink e ele nunca veio.'","'O drink demorou demais.'")
T(J,"'Esperava mais de um terraço.'","'Esperava mais deste lugar.'")
T(J,"'Pedido na Efood!'","'Pedido no eFood!'"); T(J,"'Efood −' + taxa","'eFood −' + taxa"); T(R,"' (Efood −'","' (eFood −'")
T(K,"Pus a gente na Efood, o aplicativo de entrega.","Pus a gente no eFood, o aplicativo de entrega."); T(K,"A Efood fica com um pedaço,","O eFood fica com um pedaço,")
T(K,"Na garagem você também não sabia pastel, tio","Na garagem o senhor também não sabia pastel, tio"); T(K,"Foi você que me ensinou.","Foi o senhor que me ensinou."); T(K,"Então quem escreve é você, tio.","Então quem escreve é o senhor, tio.")
T(K,"Que tulipas lindas na calçada!","Que tulipas lindas na entrada!"); T(K,"Pediu PF.","Pediu o executivo.")
T(K,"Vermelho vivo na calçada.","Vermelho vivo na entrada.")
T(K,"  return t === 'O PF estava caprichado!' && (nivel || 1) >= 3 ? 'O prato estava caprichado!' : t;","  if ((nivel || 1) >= 4 && AVAL_TERRACO[t]) return AVAL_TERRACO[t];   // v12.14.3: no alto do prédio não há calçada\n  return t === 'O PF estava caprichado!' && (nivel || 1) >= 3 ? 'O prato estava caprichado!' : t;")
i=ler(K).index("function avalComentario("); P[K]=ler(K)[:i]+"const AVAL_TERRACO = { 'Fiquei um tempão na calçada.':'Fiquei um tempão na entrada.', 'A espera lá fora não andava.':'A fila da entrada não andava.' };\n"+ler(K)[i:]
T(K,"{ q:'dani', s:'Com o curso de confeitaria, eu resolvo isso!' }","{ q:'dani', s:'Com o curso de confeitaria, eu resolvo isso!', s2:'Falta alguém aqui que faça o curso de confeitaria.' }")
T(K,"curta:[ { q:'dani', s:'Pediram sobremesa de novo hoje, Bi...' } ]","curta:[ { q:'dani', s:'Pediram sobremesa de novo hoje, Bi...', s2:'Pediram sobremesa de novo hoje, Bia...' } ]")
T(K,"{ q:'joca', s:'Se eu fizer o curso de barista... acho que eu tiro um espresso bom.' }","{ q:'joca', s:'Se eu fizer o curso de barista... acho que eu tiro um espresso bom.', s2:'Com alguém que faça o curso de barista, sai espresso daqui também.' }")
# "O eFood" na lista do fim do dia e nos comentários não muda; o "?" no celular deitado (LOJA-6)
T(X,"  #ov-shop .item{padding:4px 6px}\n","  #ov-shop .item{padding:4px 6px}\n  #ov-shop .item b{padding-right:20px;min-height:26px;font-size:11px}\n  #ov-shop .item .qm{top:0;right:0}   /* v12.14.3: a interrogação não cobre o nome nem o Comprar */\n")
T(X,".cx-aval{display:flex;flex-direction:column;gap:2px;margin-top:calc(var(--u)*6)}\n","")
# LOJA-3: "Luz e gás" sem o aluguel no meio
T(L,"'Luz e gás: ' + fmt(contasDia(game.tables, p)) + ' por dia ('","'Luz e gás: ' + fmt(contasDia(game.tables, p) - (p.aluguel || 0)) + ' por dia ('")
T(L,"'Luz e gás: ' + fmt(contasDia(game.tables, p)) + ' por dia');","(p.aluguel ? 'Aluguel ' + fmt(p.aluguel) + ' · luz e gás ' : 'Luz e gás: ') + fmt(contasDia(game.tables, p) - (p.aluguel || 0)) + ' por dia');")
