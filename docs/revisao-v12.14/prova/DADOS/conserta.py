s=open('game.js',encoding='utf8').read()
def t(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
t("'contas ' + fmt(contasDia(game.tables)) + (sv.emp.resto","'contas ' + fmt(contasDia(game.tables, game.ponto)) + (game.ponto.aluguel ? ' (com o aluguel)' : '') + (sv.emp.resto")
t("menos = g.tempos ? (this.up.confCaseira ? 0 : TEMPOS.semSobremesa) + (this.anselmoAtivo ? 0 : TEMPOS.semBar) : 0 + (vo.doce","menos = (g.tempos ? (this.up.confCaseira ? 0 : TEMPOS.semSobremesa) + (this.anselmoAtivo ? 0 : TEMPOS.semBar) : 0) + (vo.doce")
t("s.cardVisto.filter(x => typeof x === 'string').slice(0, 40)","s.cardVisto.filter(x => typeof x === 'string').slice(-80)")
t("'Melhorias à vontade, se o dinheiro der. Cursos: 1 por dia.';","'Melhorias à vontade, se o dinheiro der. Cursos do Tonhão: ' + (CURSO_DIA[game.ponto.nivel] || 1) + ' por dia.';")
open('game-conserto.js','w',encoding='utf8').write(s)
