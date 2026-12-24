# Achados — área DADOS (v12.14, commit b3790bb)

Scripts: `/tmp/claude-0/s/621181760904/scratchpad/prova/DADOS/` (`h.js` é cópia do harness; `game.js`, cópia do `tests/game.js` com as constantes internas à mostra). Os consertos de DADOS-1 a 4 foram testados numa cópia (`game-conserto.js`, gerada por `conserta.py`; roda com `GAMEJS=game-conserto.js node provaN.js`). O repositório não foi tocado.

### DADOS-1 · A lojinha promete "contas R$ 42" e o dia cobra até R$ 1.242: a linha esquece o aluguel
- **Tipo:** bug
- **Gravidade:** média (o jogador decide o que gastar por essa linha; no Terraço a diferença é de R$ 1.200 por dia)
- **Onde:** src/41-lojinha.js:1506 (`buildShop`): `contasDia(game.tables)` sem o 2º argumento. `contasDia` (src/10-constantes.js:2140) usa `ponto || PONTOS[0]`, a Garagem, com aluguel 0
- **O que acontece:** fora da Garagem, "No fim do dia saem: folha..., contas..." mostra só luz e gás. O cartão "Contas do dia" (1184), o editor do salão (959) e o próprio dia (src/16-jogo.js:563) passam o ponto e somam o aluguel
- **Prova:** CONFIRMADO, `aluguel.js` (a mesma casa: a linha da lojinha e o resultado do dia jogado até o fim):
  ```
  industrial  lojinha: folha R$ 50, contas R$ 42   fim do dia: contas 162 (aluguel 120)
  avenida     lojinha: folha R$ 50, contas R$ 42   fim do dia: contas 442 (aluguel 400)
  terraco     lojinha: folha R$ 50, contas R$ 42   fim do dia: contas 1242 (aluguel 1200)
  ```
- **Conserto:** `contasDia(game.tables, game.ponto)`. Testado na cópia: 162, 442 e 1242. Sugestão: separar, `aluguel R$ 1.200, contas R$ 42`, como já faz o resultado do dia (src/42-resultados.js:131). Para não repetir o erro, tirar o padrão `|| PONTOS[0]` do `contasDia` (os 4 usos têm o ponto à mão)
- **Teste:** em cada ponto, o valor de contas (e aluguel) lido do `shop-folha` é igual ao `result.contas` do dia seguinte com as mesmas mesas

### DADOS-2 · "Cursos: 1 por dia." na Avenida e no Terraço, onde são 2
- **Tipo:** texto (regra antiga)
- **Gravidade:** média (quem lê deixa de fazer o 2º curso do dia, que é o ritmo planejado para esses pontos)
- **Onde:** src/41-lojinha.js:1502 e o texto inicial em src/02-telas.html:195
- **O que acontece:** a v12.10.3 passou a `CURSO_DIA = { 1:1, 2:1, 3:2, 4:2 }` (docs/spec-v12.10.3.md:29), mas o aviso ficou fixo
- **Prova:** CONFIRMADO, `provas.js` (2), na Avenida:
  ```
  texto: Melhorias à vontade, se o dinheiro der. Cursos: 1 por dia.
  compra 1 true, trava false | compra 2 true, trava true | compra 3 false
  ```
- **Conserto:** `'... Cursos do Tonhão: ' + (CURSO_DIA[game.ponto.nivel] || 1) + ' por dia.'` ("do Tonhão" porque a Dani, o Joca, a Cami, o Anselmo e a Lia têm cada um a sua trava, à parte). Testado na cópia
- **Teste:** o número do `shop-limit` é o `CURSO_DIA` do ponto, nos 4 pontos

### DADOS-3 · No Terraço, a vontade de espresso não baixa a nota do Cardápio
- **Tipo:** bug (o código diverge da spec)
- **Gravidade:** baixa
- **Onde:** src/16-jogo.js:1260 (`avaliar`): `menos = g.tempos ? A + B : 0 + (doce) + (cafe)`. O `+` liga antes do `? :`, então a perda da vontade só vale para quem não tem a refeição completa
- **O que acontece:** a mesa mostra a xícara apagada e pode comentar "Nem um espresso pra fechar o almoço?", mas a nota não cai. docs/spec-v10.5.3.md:19 e 21: na refeição completa não há vontade de doce, "só de espresso", e a vontade não atendida perde 0,3
- **Prova:** CONFIRMADO, `provas4.js` (Terraço, confeitaria e Anselmo em dia, sem o espresso; do 5º dia no ponto em diante a chance é 1 para negócios e casal):
  ```
  refeicao completa: cardapio sem vontade 5 | com vontade de espresso 5
  mesa comum com a mesma vontade: 4.7
  ```
- **Conserto:** parênteses: `menos = (g.tempos ? ... : 0) + (vo.doce ? ...) + (vo.cafe ? ...)`. Testado na cópia: 4,7. Só pesa para quem chega ao Terraço sem o curso de espresso (rodar o `balance.js` com `PONTO=terraco` e `JOCA` sem espresso)
- **Teste:** no Terraço, dois grupos com `tempos` iguais, um com `vontade.cafe`: `s[3]` 0,3 menor

### DADOS-4 · O selo "novo" do Cardápio volta a cada vez que se abre o jogo, no Terraço
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** src/12-clientes.js:246 (`normSave`): `cardVisto ... .slice(0, 40)`
- **O que acontece:** desde a v12.10 as chaves são por técnica, ponto e nível: são 49 no jogo todo. Quem viu tudo até a Avenida tem 31, chega a 40 com os básicos do Terraço, e as chaves dos avançados, que entram no fim da lista, são cortadas ao recarregar. O selo acende de novo até comprar
- **Prova:** CONFIRMADO, `provas2.js` (1b):
  ```
  avancados novos 9 -> abriu o cartao: 0 novos, 49 vistas -> recarregou: 40 vistas,
  "novo" aceso por pastel.terraco.2 chapa.terraco.2 ... alta.terraco.2 (os 9)
  ```
- **Conserto:** `.slice(-80)`. Testado na cópia: 49 vistas, nada aceso
- **Teste:** um save com as 49 chaves volta do `normSave` com as 49

### DADOS-5 · Três textos citam o que o lugar não tem
- **Tipo:** texto
- **Gravidade:** baixa
- **Onde e o que acontece:**
  1. src/10-constantes.js:1255 e 1329: no Terraço, que é no alto de um prédio e tem foyer, a freguesia comenta "Fiquei um tempão na calçada.", "A espera lá fora não andava." e "Que tulipas lindas na calçada!"
  2. src/10-constantes.js:2502 (ficha `x-anturio`): "Vermelho vivo na calçada.". O antúrio só combina com a área industrial desde a v12.9.1, e lá fica dentro do salão desde a v11.16.1 (src/21-cenario.js:990, `drawAnturio(ctx,30,536,0.9)`; docs/spec-v11.16.1.md:79)
  3. src/10-constantes.js:1490 (cap. 8, na Avenida): "O Bráulio veio jantar aqui ontem. Pediu PF.". Desde a v12.7 a Avenida não vende PF (docs/spec-v12.7.md, CA3). A v12.7 trocou o elogio do PF e o `AVAL_POUCO`, mas não esta fala
- **Prova:** CONFIRMADO. `textos.js` e `textos2.js`: com a espera ruim no Terraço, cada uma das duas frases sai em 17% dos comentários; com as tulipas à mostra e o ambiente 5, a da calçada sai em 18%; `anturio combina: industrial`. O item 3, pela leitura das linhas e da spec
- **Conserto:** (1) no nível 4, trocar em `avalComentario`, onde já se troca o PF (linha 1349): "Fiquei um tempão no foyer." e "A espera na entrada não andava."; a tulipa vira "Que tulipas lindas na entrada!" em todo ponto. (2) "Vermelho vivo na entrada.", como já diz o elogio dele. (3) "Pediu o executivo." (o prato da casa ali). É fala aprovada no docs/ARCO.md:198, então o texto novo é decisão do usuário
- **Teste:** 4.000 sorteios de `avalComentario` no nível 4 sem "calçada" nem "lá fora"

### DADOS-6 · Sem o Joca (ou a Dani), o Tonhão diz que ele mesmo vai fazer o curso de barista (ou de confeitaria)
- **Tipo:** texto
- **Gravidade:** baixa (só quem dispensou ou não contratou o ajudante)
- **Onde:** src/10-constantes.js:1795 (`vontadeFalas`) e as falas em `HIST_VONTADE_CAFE` (1782) e `HIST_VONTADE_DOCE`
- **O que acontece:** as falas do ajudante ausente passam para o Tonhão. "Se eu fizer o curso de barista... acho que eu tiro um espresso bom." e "Com o curso de confeitaria, eu resolvo isso!" ficam na boca dele, e esses cursos são só do Joca e da Dani. O campo `s2` (docs/ARCO.md:291) existe para isso, mas só a última fala o usa
- **Prova:** CONFIRMADO, `provas3.js` (8): `tonhao: Se eu fizer o curso de barista...` e `tonhao: Com o curso de confeitaria, eu resolvo isso!`
- **Conserto:** pôr `s2` nas duas. Sugestão, a confirmar com o usuário: "Com alguém que faça o curso de barista, sai espresso daqui também." e "Falta alguém aqui que faça o curso de confeitaria."
- **Teste:** com `equipe.joca` 0 e com `equipe.dani` 0, nenhuma fala do Tonhão tem "eu fizer o curso" nem "eu resolvo"

### DADOS-7 · O aplicativo de entrega tem dois nomes: "a Efood" e "o eFood"
- **Tipo:** texto
- **Gravidade:** baixa
- **Onde:** "a Efood" em src/10-constantes.js:1807 e 1809 (conversa), src/16-jogo.js:1030 ("Pedido na Efood!") e src/42-resultados.js:102 ("Efood −"). "o eFood" em src/10-constantes.js:1610, 1611 e 2421 (Desafio e ficha), nos letreiros (src/21-cenario.js:1921, src/23-render.js:38 a 40) e em src/02-telas.html:341 e 342
- **O que acontece:** quando chega um entregador, o texto "Pedido na Efood!" e o letreiro "eFood" aparecem ao mesmo tempo
- **Prova:** CONFIRMADO por busca nas linhas acima. As specs v11.16.1 (linha 89) e v12.4.2 (linha 11) mantiveram "Pedido na Efood!" sem falar do nome
- **Conserto:** escolher um. Sugestão: "o eFood", que é o dos letreiros e o mais recente: trocar 4 textos ("Pus a gente no eFood", "O eFood fica com um pedaço", "Pedido no eFood!", "eFood −")
- **Teste:** nenhum texto de interface com "Efood"

### DADOS-8 · A Bia chama o tio de "você" em três conversas da cozinha nova e de "o senhor" em todas as outras
- **Tipo:** texto
- **Gravidade:** baixa (falas aprovadas na spec: a mudança é decisão do usuário)
- **Onde:** src/10-constantes.js:1969 ("Na garagem você também não sabia pastel, tio"), 2001 ("Foi você que me ensinou.") e 2052 ("Então quem escreve é você, tio.")
- **O que acontece:** nas outras ela diz "o senhor" (1512, 1515, 1703, 1975, 2043, 2045). A 1515, no Terraço, é quase a mesma frase da 2001: "Foi o senhor que me ensinou a pedir ajuda, tio."
- **Prova:** CONFIRMADO por busca. As três vêm como estão em docs/spec-v12.10.2.md:23, 31 e 37; o docs/ARCO.md §2.2 só fixa "tio", não o tratamento
- **Conserto:** "Na garagem o senhor também não sabia pastel, tio, e aprendeu.", "Foi o senhor que me ensinou." e "Então quem escreve é o senhor, tio."
- **Teste:** nenhuma fala da Bia para o Tonhão com "você"

### DADOS-9 · Modo dev: os capítulos 9 a 11 começam com a Cami no nível 2 e o Anselmo no 3 sem os cursos deles
- **Tipo:** bug (só modo dev)
- **Gravidade:** baixa
- **Onde:** src/10-constantes.js:1594 a 1596 (`DEV_CAPS`): `cami:2` com `cami:[]`; `anselmo:3` sem lista de cursos do Anselmo
- **O que acontece:** o nível da Cami vem só dos cursos. Nesses saves, comprar o "Atendimento ágil" cobra R$ 400 e não muda nada, e o Anselmo está no nível de autor sem os coquetéis de autor
- **Prova:** CONFIRMADO, `provas3.js` (5): `cap 10 terraco cami 2 {} anselmo 3 {} autor false`; `compra agil true R$ 400 nivel antes 2 depois 2`
- **Conserto:** `cami:['agil']` nos três. Para o Anselmo, `anselmo:2` nos capítulos 10 e 11 (não precisa de campo novo) ou uma lista `anselmo:['festa','classica','autor']` lida pela `montaCap`. Sugestão: o primeiro
- **Teste:** em todo `DEV_CAPS`, `equipe.cami` é igual a `camiNivelCursos(save)`

### DADOS-10 · Constantes, campos e funções sem uso
- **Tipo:** morto
- **Gravidade:** baixa
- **Onde e prova:** CONFIRMADO, `mortos.py` (nomes) e `campos.js` (campos), sem contar comentários nem a lista do `window.__lcc`:
  - **Sem uso nenhum:** `arcoOf` (src/10-constantes.js:2104), `drawGeladeira` (src/21-cenario.js:1949; o `smoke57` confere que o render não a chama), `abPessoaFoto` (src/25-abertura.js:305)
  - **Só expostas para os testes:** `movelOf` (822), `folhaItens` (1025; `smoke17`, `45` e `47`) e `LAYOUT` (505; usado por muitos testes, deixar)
  - **Campos nunca lidos:** `PONTOS[].traz` e `deixa` (515 a 534), `MARMITA.reserva` (1098), `MANUT.equip[].efeito` (2228 a 2230), `LIBERA.primeiro` (1892), `PAL.branco`
  - **Ambiente antigo:** desde a v10.7 a nota de Ambiente vem do luxo (src/16-jogo.js:1251). Não são mais lidos `AVAL.amb.tv, som, maquina, ventilador, couvert, planta, rosa, toalha, tvs, tvsPlus, louca`, o `amb` de cada enfeite do `DECOR` e o `amb` das músicas (`TERRACO.musica`, 940). Os comentários das linhas 716, 727, 731 e 939 ainda dizem que somam no Ambiente
- **Conserto:** apagar as três funções sem uso, os campos nunca lidos e os do Ambiente antigo, e corrigir os quatro comentários. `smoke38:110`, `smoke61:125` e `smoke95:69` conferem valores mortos de `AVAL.amb` e mudam junto
- **Teste:** os smokes atuais continuam verdes; nenhum novo

## Conferido, sem achado
- **normSave:** 20 mil saves com lixo e 4 mil válidos sorteados (`fuzz.js`): não lança erro, e nada que caiba num JSON gera NaN nem muda na 2ª passada. Exceção só com save impossível de sair do jogo: `stars:{abc:2}` sem `dia` dá `dia` NaN.
- **Jogo com save estragado:** 700 saves com 1 a 3 campos estragados (`fuzzvolta.js`): as 17 seções da lojinha abrem, o dia vai até o fim, sem erro nem NaN, e o save do fim do dia volta igual ao recarregar (só somem zeros do caixa e as faltas do dia, de propósito).
- **Saves antigos:** 960 combinações sem os campos de versão (`antigos.js`): idempotentes; os cursos que caem em outro ponto voltam ao caixa uma vez só.
- **Preço e benefício** (`tabela.js`, tudo o que se vende em cada ponto): nenhum par do mesmo tipo com o mesmo efeito e preço diferente, fora os cursos de Atendimento e Organização (já conhecido); nenhuma troca cobra mais que a diferença; o que foi superado sai da lojinha. O trio (R$ 500) dá menos luxo que o pianista (R$ 305), mas mais calma e mais rodadas: é decisão (spec v10.5.1:72 e v12.14, CA3). No jogo de mesas cada degrau soma ao anterior. Os cursos de experiência da Dani e do Joca somem no nível máximo.
- **Tabelas que se casam** (`ids.js`): DECOR, AVAL_DECOR, UPGRADES, CURSOS, CADERNO, DESAFIOS e MANUAL batem, sem id repetido; os pratos vendidos em cada ponto têm curso naquele ponto; falas e expressões existem. Único número no Manual: "Croquete de costela de 12 horas", que é o nome do curso.
- **Já conhecidos:** Atendimento e Organização com a mesma experiência, confirmado (`DANI_XP.curso` e `JOCA_XP.curso` = 2). Tarefa da Dani que se desmarca: é a área EQUIPE.

## Lido
- src/10-constantes.js: 1 a 2591 (inteiro)
- src/11-base.js: inteiro
- src/12-clientes.js: 60 a 364 e 500 a 520
- src/16-jogo.js: 1236 a 1300, 1530 a 1614, 1676 a 1735, 1826 a 2100, 2145 a 2500
- src/41-lojinha.js: 305 a 420, 464 a 500, 540 a 570, 680 a 700, 1217 a 1300, 1454 a 1524
- src/21-cenario.js: 985 a 1000 e 1036 a 1120
- docs/ARCO.md: 28 a 59 e 518 a 573

## Não conferido
- O equilíbrio dos preços dos cursos entre técnicas do mesmo ponto (no Terraço, "Croquetes" R$ 840 ensina 1 prato e "Folhados" R$ 840 ensina 2): os preços saíram da medição da v12.10.3, e só o `balance.js` ou o `carreira.js` (do coordenador) dizem se compensa
- O efeito do DADOS-3 no equilíbrio do Terraço (idem)
- O aspecto na tela dos textos novos sugeridos (nenhuma captura foi feita)
- Os textos fora do 10-constantes.js: só os ligados aos achados, não a varredura inteira de 02-telas.html, 40 a 43 e 17-treino.js
- A ordem de leitura dos saves da v6 à v7.3 (salão antigo): lida, não testada com save de verdade
