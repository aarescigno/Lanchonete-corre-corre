# Achados — área EQUIPE (v12.14, commit b3790bb)

Scripts: `/tmp/claude-0/s/621181760904/scratchpad/prova/equipe/`. Os consertos de EQUIPE-1 a 6 e 9 foram testados numa cópia (`game-conserto.js`, gerada por `conserta.py`); o repositório não foi tocado.

### EQUIPE-1 · A Dani (e o Joca) perde uma tarefa marcada na mudança de ponto e ao recarregar a página (é o relato de 27/11)
- **Tipo:** bug
- **Gravidade:** média (o jogador percebe; já reclamou)
- **Onde:** src/12-clientes.js:137 (`normEquipe`, `daniTasks ... .slice(0,3)`, `jocaTasks ... .slice(0,3)`, `camiTasks ... .slice(0,4)`), junto com src/16-jogo.js:1775 (`toggleDaniTask`), 1784 (`toggleJocaTask`) e 1821 (`toggleCamiTask`)
- **O que acontece:** quando o Joca é contratado, as tarefas básicas passam para ele, mas `pratos` e `lavar` continuam guardadas na lista da Dani, escondidas (os botões ficam desabilitados, o jogador não tem como tirar). O limite de vagas conta só o que ela faz de fato, então ele marca cafezinho e doce e a lista guardada vai a 4: `pratos, lavar, cafe, doce`. O `normEquipe` corta em 3 e apaga a última, o doce. Ele roda na mudança de ponto (`trocaPonto`) e em toda carga da página (`normSave`). A investigação de 27/11 não reproduziu porque partiu da lista limpa `[cafe, doce]`.
- **Prova:** CONFIRMADO, `dani1.js` (só com as ações do jogo: curso, contratar, marcar):
  ```
  início (Dani nível 2, padrão)     guardadas ["pratos","lavar"]               faz ["pratos","lavar"]
  com o Joca                        guardadas ["pratos","lavar"]               faz []
  marcou cafezinho e doce           guardadas ["pratos","lavar","cafe","doce"] faz ["cafe","doce"]
  A) recarregou a página:           guardadas ["pratos","lavar","cafe"]        faz ["cafe"]
  B) mudou para a Avenida           guardadas ["pratos","lavar","cafe"]        faz ["cafe"]
  ```
  O mesmo com o Joca, `joca.js`: nível 4 com `suco,lixo,lavar`; na Avenida o suco se esconde (a máquina fica para trás), o jogador marca Recolher (4 guardadas) e, ao recarregar, o Recolher some.
- **Conserto:** tirar os três `.slice(...)` do `normEquipe`. A lista já sai sem repetição e só com ids válidos, e o getter `tasks` (src/15-dani.js:35) já corta nas vagas do nível. Testado na cópia: os dois casos passam a manter tudo. Quem já perdeu a tarefa precisa marcar de novo.
- **Teste:** com o Joca contratado e a Dani com `['pratos','lavar','cafe','doce']`, `g.dani.tasks` é igual antes e depois de `normSave(JSON.parse(JSON.stringify(save)))` e de `trocaPonto`; idem para o Joca com 4 guardadas.

**Os caminhos testados (tarefa extra)**, `dani3.js`, `dani5.js`, `dani6.js` e `dani2.js` (2.208 equipes sorteadas com as próprias funções dos botões). Dani nos níveis 2 e 4, partindo de cafezinho e doce marcados:

| Caminho | Lista limpa | Com `pratos, lavar` escondidos (Joca contratado depois) |
|---|---|---|
| mudança para a Avenida | mantém | **perde o doce** |
| recarregar a página (antes ou depois da mudança) | mantém | **perde o doce** |
| curso gourmet (já na Avenida) | mantém | sem perda nova (o doce já caiu na mudança) |
| Cami na equipe (posta direto; o `setStaff` recusou no meu save montado) | mantém | mantém |
| curso de espresso do Joca | perde o cafezinho | perde o cafezinho (e o doce já caiu na mudança) |
| cafeteira nova (comprada na lojinha) | mantém | mantém |
| dispensar o Joca, baixar o nível da Dani | o jogo não deixa (o nível pago é definitivo) | idem |
| folha cortada, o Joca não vem | mantém | no dia ela volta a `pratos, lavar` (no nível 4, também o cafezinho); a lista guardada não muda |

O espresso tirar o cafezinho é decisão da v9.3 (o café passa a ser do Joca). Sem o Joca, a mudança só tira o suco (a máquina fica para trás). Conclusão: o doce some pelo corte do `normEquipe`; se o que sumiu foi o cafezinho, foi o espresso. O que não dá para saber é qual dos dois o jogador viu.

### EQUIPE-2 · Quem come e vai embora bravo leva o prato: a cozinha fica com um prato a menos o resto do dia
- **Tipo:** bug
- **Gravidade:** média (4 vezes no mesmo dia param a cozinha de vez, mas é raro)
- **Onde:** src/16-jogo.js:1196 (`leaveCommon`)
- **O que acontece:** do dia 3 em diante a casa tem 4 pratos (mais os comprados). Se o grupo já recebeu o prato e desiste (esperando a conta, ou o suco, o doce e o café depois de comer), a mesa fica limpa e livre na hora e o prato não vai para a pia nem volta. É a mesma reclamação de 27/10 ("o prato some com quem desiste"), que foi consertada só para o prato no balcão e na mão.
- **Prova:** CONFIRMADO, `prato.js`:
  ```
  pratos no começo: 4
  grupo 1 saiu bravo na hora da conta: mesa suja? false | limpos 3 | na pia 0 | total 3
  ...
  grupo 4 saiu bravo na hora da conta: mesa suja? false | limpos 0 | na pia 0 | total 0
  ```
  Frequência (`pratofreq.js`, Garagem sem ajudantes, 40 dias por linha): bot rápido 0 a 0,07 prato por dia; bot que decide a cada 3 s, 0,5 por dia (14 a 19 dias em 40 com pelo menos 1).
- **Conserto:** escolha de design. (a) **sugerida:** a mesa fica suja, como quando pagam: em `leaveCommon`, dentro do `if (g.table)`, se `g.tempos ? g.principalDado : (g.state === 'eating' || g.state === 'wantBill')` e o dia não está fechando, `dirty = true; dirtyN = g.size; sujaT = 0`. (b) o prato vai sozinho para a pia (`sinkN++` e "Pra pia!"), sem dar trabalho na mesa. A opção (a) testada na cópia: o total fica em 4.
- **Teste:** grupo em `wantBill` com `angryLeave`: a mesa fica suja e, depois de recolher e lavar, `kitchen.clean` volta ao valor do começo.

### EQUIPE-3 · Ajudante fica o dia parada com um cafezinho na mão quando a cafeteira quebra
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/15-dani.js:159 (`think`, café na mão), 76 (`coffeeTarget` devolve null com a cafeteira quebrada) e 281 (`perform`, `coffee`)
- **O que acontece:** a Dani (ou o Joca ou a Cami) já pegou o café, ou está indo pegar, e a cafeteira quebra. Se a mesa do café foi embora, não há destino para ele até o conserto, e com café na mão ninguém lava, tira o lixo, leva suco nem marmita. Se o jogador não chamar o técnico, ela para o resto do dia. Além disso, quem já estava a caminho pega o café mesmo com a cafeteira quebrada.
- **Prova:** CONFIRMADO, `cafe.js` (4 pilhas na pia, lixo 6 de 6):
  ```
  a caminho | depois de 120 s: mão da Dani: coffee | pilhas na pia 4 | lixo 6 de 6 | tarefas feitas 0
  na mão    | depois de 120 s: mão da Dani: coffee | pilhas na pia 4 | lixo 6 de 6 | tarefas feitas 0
  controle  | sem café na mão: pilhas na pia 0 | lixo 0 | tarefas feitas 5
  ```
  O estado foi montado (quebra forçada); não medi com que frequência acontece num dia comum. Com a cafeteira funcionando a espera também existe, mas é curta (média de 4 s por dia, pior 43 s em 120 dias, `cafe2.js`) e segue a regra da v5 e da v9.6.2 ("com café na mão, não lava"): não conto como bug.
- **Conserto:** em `think`, dentro do `if (coffee && !dirty)`, sem alvo e com `g.quebrado('cafeteira')`, tirar o café da mão; em `perform`, só dar o café se `!this.g.quebrado('cafeteira')`. Testado na cópia: a pia e o lixo zeram.
- **Teste:** Dani com café na mão, cafeteira quebrada, ninguém para servir, 2 pilhas na pia: em 30 s as mãos estão vazias e a pia, limpa.

### EQUIPE-4 · Na lojinha depois de um dia com gente que "não veio", a folha e o dinheiro livre aparecem errados
- **Tipo:** bug
- **Gravidade:** média (o jogador gasta o que a tela diz que sobra e, no dia seguinte, fica sem a equipe de novo, sem aviso)
- **Onde:** src/16-jogo.js:1573 (`goShop`); as marcas `jocaFora`, `camiFora`, `anselmoFora` e `liaFora` só são zeradas em `payDay` (552), ao abrir o dia seguinte
- **O que acontece:** a v9.2 e a v9.3 dizem que o "não vem hoje" vale só no dia. Na lojinha seguinte as marcas ainda estão ligadas: a folha exclui essas pessoas, o "livre" sai maior e o aviso de corte (`cortesSe`) fica vazio. As tarefas básicas aparecem com a Dani. Recarregar a página corrige.
- **Prova:** CONFIRMADO, `fora.js`:
  ```
  lojinha do dia 41: caixa 500, marcas { joca: true, cami: true, anselmo: true }
  folha mostrada 125, livre mostrado 375 (a folha de verdade é 390, livre de verdade 110)
  gastou o "livre" 375 -> caixa 125, cortes avisados: []
  abriu o dia 41: não vieram: o Anselmo, a Cami, o Joca
  ```
- **Conserto:** zerar as 4 marcas no começo do `goShop`. Tem de ser ali, e não no fim do dia, porque os gatilhos do arco (`camiNome`, `camiPressa`...) leem `camiFora` nas conversas de antes da lojinha. Testado na cópia: folha 390, livre 110, e no dia 41 todos vêm.
- **Teste:** depois de um dia com `camiFora`, `goShop` deixa `payroll` igual ao da equipe completa.

### EQUIPE-5 · O gol do dia de jogo só acontece uma vez enquanto a página está aberta
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/16-jogo.js:136 (`resetDay`)
- **O que acontece:** o `this.golFeito = false; this.golT = 0;` foi parar dentro do comentário da v10.6, na mesma linha, e nunca roda. Depois do primeiro gol (na campanha ou no Desafio do jogo), nenhum outro dia de jogo tem gol: sem letreiro, sem o coração a mais, sem `stats.gol`. Só recarregando a página volta.
- **Prova:** CONFIRMADO, `gol.js` (três dias de jogo seguidos):
  ```
  dia 12 evento jogo stats.gol 1 letreiro 2.5 s
  dia 19 evento jogo stats.gol 0 letreiro 0.0 s
  dia 26 evento jogo stats.gol 0 letreiro 0.0 s
  ```
- **Conserto:** passar o reset para uma linha própria. Testado na cópia: gol nos três dias. O smoke71 e o smoke98 conferem o gol uma vez só cada, por isso não pegam. Vale uma busca por outros comandos engolidos por `//` no meio da linha (não fiz).
- **Teste:** dois dias de jogo seguidos no mesmo `Game`, `stats.gol === 1` nos dois.

### EQUIPE-6 · Com a Cami organizando a fila, um toque numa mesa se perde
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** src/16-jogo.js:1163 (`seatGroup0`) e 2787 (`onDown`)
- **O que acontece:** o jogador toca num grupo da fila para escolher; antes do segundo toque a Cami (nível 5, no Terraço) senta esse grupo. O jogo continua com ele escolhido, e o próximo toque em qualquer mesa (cobrar, anotar, limpar) não faz nada nem avisa.
- **Prova:** CONFIRMADO, `sel.js`:
  ```
  depois de 4.4 s a Cami sentou o grupo: na fila false mesa 2 | ainda selecionado: true
  1º toque na mesa da conta: tarefas criadas 0
  2º toque na mesa da conta: tarefas criadas 1
  ```
- **Conserto:** em `seatGroup0`, ao sentar, `if (this.sel === g) this.sel = null;`. Testado na cópia.
- **Teste:** grupo em `g.sel`, `seatGroup(g, t, true)`, e `g.sel === null`.

### EQUIPE-7 · O cartão do Joca com espresso mostra acesas tarefas que ele não faz
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** src/41-lojinha.js:530 (`on = eq.jocaTasks.indexOf(...)`) e src/16-jogo.js:1784 (`toggleJocaTask`, não desconta a vaga do café)
- **O que acontece:** depois do curso de espresso o café ocupa uma vaga fixa. O Joca nível 2 com Lixo e Lavar marcados mostra "Tarefas (1 de 1)" com os dois botões acesos, mas só faz o lixo. A Dani teve o mesmo conserto na v9.6.3.
- **Prova:** CONFIRMADO, `cartao.js` (lê os botões da lojinha):
  ```
  Joca nível 2 com espresso, guardadas [ 'lixo', 'lavar' ] faz cafe,lixo
  Tarefas (1 de 1):  [x] Lixo  [ ] Recolher (desabilitado)  [x] Lavar  [ ] Marmita (desabilitado)
  ```
- **Conserto:** `on = game.joca.tasks.indexOf(t.id) >= 0`, como na Dani, e `max` do `toggleJocaTask` menos 1 com `up.espresso`. Não testado na cópia. Com o botão Lavar apagado mas ainda guardado, o toque nele hoje o tira da lista: o conserto tem de tratar esse caso como na Dani.
- **Teste:** com espresso, o número de botões acesos é igual às vagas mostradas.

### EQUIPE-8 · No Terraço a lojinha oferece "Marmita", que lá não existe, e chama o coquetel de "Água"
- **Tipo:** regra (nada inútil à venda) e texto
- **Gravidade:** baixa
- **Onde:** src/10-constantes.js:963 (`daniTaskDe`) e 968 (`daniTaskOk`); cartões em src/41-lojinha.js:472, 522 e 575
- **O que acontece:** no Terraço não há entregador (`semRetirada`), mas a tarefa Marmita continua no cartão. Quem chega da Avenida com ela marcada perde uma vaga do ajudante à toa. E a tarefa da bebida da espera aparece como "Levar a água saborizada", quando lá é o coquetel de boas-vindas (v10.3).
- **Prova:** CONFIRMADO, `cartao.js`:
  ```
  Terraço, Cami: semRetirada true | marmita: false | faz marmita,suco
  Tarefas (2 de 3): [ ] Lixo [ ] Recolher [ ] Lavar [x] Água [x] Marmita
  ```
  Nenhuma spec que li (v10, v10.3, v12.6.1) manda manter; a v12.6.1 quer o Terraço sem "nada da marmita".
- **Conserto:** a tarefa `marmita` deixa de valer com `ponto.semRetirada` (`daniTaskOk` precisa receber o ponto; some do cartão e do getter `tasks`, e a guardada volta a valer se um dia voltar a outro ponto); `daniTaskDe` no nível 4: "Levar o coquetel", curto "Coquetel". O texto é decisão do usuário. Conferir `testeTarefas` (Teste de habilidade), que lista as mesmas básicas.
- **Teste:** no Terraço, nenhum cartão tem Marmita, e `daniTaskDe(suco)` fala em coquetel.

### EQUIPE-9 · No Terraço, a entrada de quem desiste vira um prato a mais
- **Tipo:** bug
- **Gravidade:** baixa (ajuda o jogador)
- **Onde:** src/13-cozinha.js:56 (`purge`); a mesma conta em src/14-bia.js:109 (`purgeGroup`), src/15-dani.js:97 e src/16-jogo.js:1209
- **O que acontece:** a entrada não gasta prato limpo (v10), mas, se o grupo vai embora com ela pronta, ela vai para a pia e, lavada, soma um prato limpo.
- **Prova:** CONFIRMADO para o prato no balcão, `entrada.js`: 4 pratos no começo; depois de 3 desistências, 7. Nas mãos da Bia e da Cami é leitura de código (o mesmo `sinkN++` ou louça suja, sem olhar o tempo do prato), não rodei.
- **Conserto:** nos quatro lugares, com `tempo === 0` o prato some sem ir para a pia. Testado na cópia só no `purge`: fica em 4.
- **Teste:** total de pratos igual antes e depois da desistência com a entrada pronta.

### EQUIPE-10 · Modo dev: abrir o Turno sem fim com pouco dinheiro corta a equipe da campanha de verdade
- **Tipo:** bug
- **Gravidade:** baixa (o botão só aparece com o modo dev ligado, v12.10)
- **Onde:** src/16-jogo.js:551 (`payDay`, chamado pelo `begin` em qualquer modo)
- **O que acontece:** com a folha automática ligada (`save.corta`) e o caixa menor que a folha, o Turno sem fim roda os cortes no save de verdade e grava.
- **Prova:** CONFIRMADO, `semfim.js`: antes `ton 4, joca 4`; depois de abrir o Turno sem fim, no disco `ton 0, joca 2`.
- **Conserto:** no `payDay`, só cortar com `this.mode === 'carreira'`. Não testado.
- **Teste:** `startEndless(); begin()` com caixa 100 deixa `save.equipe` igual.

### EQUIPE-11 · O smoke3 falha à toa em cerca de 2% das vezes
- **Tipo:** bug (de teste, não do jogo)
- **Gravidade:** baixa
- **Onde:** tests/smoke3.js:134
- **O que acontece:** espera alguém na fila em 20 s no Turno sem fim; quando os primeiros a chegar são todos entregadores (vão para o balcão, não para a fila), falha "chegadas contínuas" e o resto do smoke cai com erro.
- **Prova:** CONFIRMADO, `smoke3flaky.js`: 8 de 400 no código atual, todos só com entregadores. O smoke3 de verdade, sem nenhum conserto, falhou 1 vez em 12.
- **Conserto:** contar `g.groups.length` nas chegadas e, para o grupo bravo, esperar alguém na fila sem o limite de 400 passos.
- **Teste:** o próprio smoke3, 50 vezes seguidas.

### EQUIPE-12 · Resto sem uso: o item "pote" na lixeira
- **Tipo:** morto
- **Gravidade:** baixa
- **Onde:** src/14-bia.js:328 e src/10-constantes.js:1062 (`DRINK_PRICE.pote`)
- **O que acontece:** nada no jogo põe um item `pote` na mão da Bia (busca por `'pote'` em `src/`: só a própria linha 328).
- **Prova:** leitura (grep). CONFIRMADO.
- **Conserto:** tirar o caso e o preço, se nenhum teste usar.
- **Teste:** nenhum novo.

## Conferido e sem problema
- **O que vaza dos Desafios e do Teste de habilidade para a campanha:** nada. `desafios.js` rodou os 7 Desafios e as 4 fases do Teste, até o fim e saindo no meio: save na memória e no disco, melhorias, ponto e dia iguais; só a medalha (`desafios`) muda. Sem cortes de folha dentro deles.
- **Missão zero no meio da carreira:** só muda a marca `treino` (`treino.js`).
- **Contagem de itens:** `fuzz.js`, 80 dias inteiros nos 4 pontos com equipes sorteadas e imprevistos ligados: nenhum erro, contagem negativa, mão sem lugar nem dia que não acaba. Achou só o prato que some (EQUIPE-2) e ajudante parado com café (EQUIPE-3, versão curta).

## Lido
- Inteiros: src/14-bia.js, src/15-dani.js, src/15-fiscal.js, src/13-cozinha.js; src/16-jogo.js 1 a 2938 (depois da linha 2376, linhas muito compridas foram lidas cortadas em cerca de 1.100 colunas).
- Faixas: src/12-clientes.js 100 a 674 (linhas compridas cortadas); src/10-constantes.js 280 a 330, 860 a 1075, 1560 a 1720, 2125 a 2138; src/41-lojinha.js 440 a 680; src/43-telas.js 1 a 103 e 380 a 452.

## Não conferido
- O resto do src/43-telas.js e do src/41-lojinha.js; o desenho dos ajudantes; nada foi visto em navegador (tudo no Node, com o DOM de mentira do harness).
- Os cursos "Atendimento ao cliente" e "Organização da cozinha" darem a mesma experiência: não confirmei nem desmenti.
- A frequência do EQUIPE-3 num dia real com a cafeteira gasta.
- A opção (a) do EQUIPE-2 no balanceamento: a mesa suja dá um pouco mais de trabalho; rodar o `balance.js` depois.
- **Os 137 smokes com a cópia consertada** (EQUIPE-1 a 6 e 9 juntos): 135 passaram na 1ª rodada (um deles, o smoke135, lê sempre o `game.js` original, então não vale como prova da cópia). O smoke60 estourou o limite de 170 s com a máquina ocupada e, sozinho, passou (171 de 171). O smoke3 caiu na falha à toa do EQUIPE-11, que também acontece sem os consertos. Não rodei `run_all.sh`, `balance.js` nem `carreira.js` (é do coordenador).
