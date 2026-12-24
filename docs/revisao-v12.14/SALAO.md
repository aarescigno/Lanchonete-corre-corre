# Achados da área SALAO (11-base, 12-clientes, 13-cozinha, 15-fiscal, 17-treino)

Base: v12.14 (`tests/game.js` igual ao usado nas provas). Provas em `/tmp/claude-0/s/621181760904/scratchpad/prova/SALAO/`; rode com `node <script>.js` nessa pasta. `GAMEJS=game.fix.js node <script>.js` roda a mesma prova com os consertos abaixo já aplicados (o `fix.py` mostra cada troca exata).

### SALAO-1 · Com o molho da Rosa, o prato da casa das mesas da Cami fica preso no balcão
- **Tipo:** bug (o código diverge da spec v10.8, linha 24)
- **Gravidade:** alta (o exigente sempre vai embora bravo: perde a conta de cerca de R$ 400, paga multa de R$ 20 e o dia seguinte vem com menos gente)
- **Onde:** src/14-bia.js:252 (`perform`, `type:'plate'`), src/16-jogo.js:2736 e 2739 (`tapStation0`, `k === 'plates'`); do outro lado, src/15-dani.js:105 (`thinkMesas`)
- **O que acontece:** Terraço, `save.rosa = 1`, Cami no modo "Minhas mesas", exigente numa mesa marcada como dela. A Cami não pega prato com `casa` (é da Bia, por causa da pétala), mas a Bia recebe "É da Cami!", porque o grupo tem `group.cami`. Ninguém pode levar: o prato esfria no balcão até o cliente sair bravo ("Inaceitável!"). A spec v10.8 diz que, com `save.rosa`, esse prato "fica para ela" (a Bia).
- **Prova:** CONFIRMADO. `rosacami.js`: com `rosa 1`, "toque da Bia na janela de pratos aceito? false", o prato fica até 0 corações, "saiu bravo: true pagou: false", textos "Hmpf! / -20 / Inaceitável!"; com `rosa 0`, a Cami leva e o grupo paga R$ 409. Com o conserto (`GAMEJS=game.fix.js node rosacami2.js`): toque aceito, a Bia entrega, paga R$ 409.
- **Conserto:** um método só em `Game` (ao lado de `salaoBagunca`, 16-jogo.js:1195), usado nos 3 lugares:
  `daCami(p){ return !!(p.camiVai || (p.group && p.group.cami && !(p.casa && this.save.rosa))); }`
  - 14-bia.js:252: `if (g.daCami(ach.p)) return this.fail('É da Cami!');`
  - 16-jogo.js:2736: em `velho`, trocar `.filter(p => !(p.group && p.group.cami) && !p.camiVai)` por `.filter(p => !this.daCami(p))`
  - 16-jogo.js:2739: `const cami = k2.plates.find(q => livre(q) && this.daCami(q));`
  A entrega na mesa já funciona (o `verbFor` não olha `cami`). As dicas (17-treino.js:137) só existem nos dias 1 a 3: não mudar.
- **Teste:** Terraço, `rosa:1`, mesa da Cami com exigente e prato `casa` pronto: `tapStation('plates')` devolve true e a Bia sai com o prato na mão; com `rosa:0`, devolve false e aparece "É da Cami!"; prato sem `casa` de grupo da Cami continua recusado com `rosa:1`.

### SALAO-2 · Drink jogado no lixo condena a mesa: o grupo espera para sempre e sai bravo
- **Tipo:** bug
- **Gravidade:** alta (perde a conta inteira da mesa na Avenida e no Terraço, sem conserto possível)
- **Onde:** src/14-bia.js:305-335 (`perform`, `type:'trash'`; o ponto do conserto é a linha 330)
- **O que acontece:** a Bia joga fora um drink do Anselmo que ainda era de um grupo sentado. O drink já saiu da fila (`drinkQ`), e nada o põe de volta: `drinksFalta` nunca chega a 0, o grupo fica em `eating` com `esperaSuco`, não pede a conta, perde os 5 corações e vai embora bravo. Não há como refazer: o balcão do Anselmo fica vazio. Suco, doce, café e marmita não têm isso, porque podem ser pegos de novo. A spec v9.5 (linha 8) só fala da multa de R$ 11 no lixo, não de perder o pedido.
- **Prova:** CONFIRMADO. `drink.js`: "depois da lixeira: mão 0 | drinksFalta 2 fila 0 prontos 0 job false" e "estado final leaving bravo: true pago: false depois de 67s". Aconteceu sozinho com o bot comum da suíte em 1 de 60 dias no Terraço (`drink2.js`: o bot foi à lixeira com `dish6,dish7,drink7` e perdeu o drink do grupo 7) e com 13 grupos em 36 dias de jogador lento e toques a esmo (`fuzz_out.txt`, "drink pedido que não existe mais"; nenhum em 24 dias com o conserto).
- **Conserto:** depois de `g.stats.trash += fora.length;` (14-bia.js:330), o pedido volta para o fim da fila do Anselmo:
  `fora.forEach(h => { if (h.kind === 'drink' && h.group && h.group.seated && h.group.drinksFalta > 0) g.drinkQ.push({ grp:h.group, id:h.id }); });`
  A multa e o custo do ingrediente não mudam.
- **Teste:** Avenida com `anselmo:2`: grupo com 2 drinks prontos, Bia pega os 2 e vai à lixeira: `drinkQ.length === 2` com o grupo certo; depois do preparo, entregar leva o grupo a `wantBill`. Drink de grupo que já foi embora não volta à fila.

### SALAO-3 · "Já vou!" não segura o último coração quando a Bia leva doce, café ou o cafezinho do motorista
- **Tipo:** bug (diverge da spec v9.6.13, item 1)
- **Gravidade:** média (o grupo vai embora bravo com a Bia já andando até ele, com o pedido na mão)
- **Onde:** src/12-clientes.js:563 (`Group.jaVem`)
- **O que acontece:** a regra é "mesa dele com algo para ele nas mãos dela". O código só reconhece itens com `h.group === this` ou suco (`juice`). Doce (`doce`), café da máquina (`cafeesp`) e cafezinho (`coffee`) não guardam o grupo na mão da Bia, então não contam. São justamente os pedidos de fim de refeição, quando a paciência já está no fim.
- **Prova:** CONFIRMADO. `javem.js` (1 coração, 0,3 s de paciência, a Bia com o item e a mesa como tarefa da vez): suco "jaVem = true → recebeu (1.5s), corações 2"; doce, cafeesp e cafezinho "jaVem = false → foi embora bravo 0.3s, com a Bia a 323 px" (351 px no motorista). Com o conserto, os quatro recebem.
- **Conserto:** na linha 563, trocar o fim da condição por:
  `(h.group === this || (h.kind === 'juice' && this.juiceOpen && this.juicePending > 0) || (this.esperaSuco && ((h.kind === 'doce' && this.docesFalta > 0) || (h.kind === 'cafeesp' && this.cafesFalta > 0))) || (h.kind === 'coffee' && this.cafeBalao))`
  O cafezinho fora do balão do motorista não entra (é agrado, não pedido). Conferir o `balance` sem equipe: a v9.6.13 já estreitou essa regra por causa dele; aqui só muda quem está em `esperaSuco`, que não existe na Garagem (sem doce, café ou motorista), então a faixa dos dias 3 a 7 não deve mudar.
- **Teste:** no `smoke59`, uma checagem por item (doce, cafeesp, coffee do motorista): com 1 coração e a mesa como tarefa da vez, o coração não cai; com a mesa em 2º na fila, cai; doce na mão e grupo que não pediu doce, cai.

### SALAO-4 · No Terraço, a vontade de espresso não tira nada da nota
- **Repetido:** é o mesmo achado do DADOS-3, a que cheguei em separado; contar uma vez só.
- **Tipo:** bug (diverge da spec v10.5.3, linhas 19 e 21)
- **Gravidade:** baixa (a nota sai até 0,3 maior no Cardápio; o cliente reclama no comentário e a nota não mostra)
- **Onde:** src/16-jogo.js:1260 (`Game.avaliar`, a variável `menos`)
- **O que acontece:** falta um parêntese. `g.tempos ? A + B : 0 + (vo.doce ? ...) + (vo.cafe ? ...)` só soma as vontades para quem não está na refeição completa. No Terraço, a spec diz que não há vontade de doce, "só de espresso", e que cada vontade vale 0,3; a de espresso é sorteada, aparece no balão e no comentário ("Nem um espresso pra fechar o almoço?"), mas não desconta.
- **Prova:** CONFIRMADO. `vontade.js`: grupo comum, cardápio 3.8 → 3.5 com `{cafe:true}`; refeição completa, 2.8 → 2.8. Com o conserto, 2.8 → 2.5.
- **Conserto:** `menos = (g.tempos ? (this.up.confCaseira ? 0 : TEMPOS.semSobremesa) + (this.anselmoAtivo ? 0 : TEMPOS.semBar) : 0) + (vo.doce ? VONTADE.menos : 0) + (vo.cafe ? VONTADE.menos : 0)`. A vontade de doce segue fora do Terraço porque o sorteio (`sorteiaVontade`) já não a dá a quem tem `tempos`.
- **Teste:** no `smoke70`, dois grupos iguais com `tempos`, um com `vontade.cafe`: `s[3]` do segundo é 0,3 menor.

### SALAO-5 · Dois comentários do Gúgou dizem o que não aconteceu
- **Tipo:** texto
- **Gravidade:** baixa
- **Onde:** src/16-jogo.js:1271 ("Pedi um drink e ele nunca veio.") e 1269 ("A sobremesa demorou mais que o almoço."); a conta de `perdDoce` está em src/12-clientes.js:590
- **O que acontece:** (a) o texto do drink só sai para quem **não** está bravo e perdeu coração esperando o drink. Mas quem não está bravo pagou a conta, e a conta só vem com `drinksFalta === 0` (12-clientes.js:644): o drink sempre veio, só que tarde. (b) `perdDoce` também conta o coração perdido esperando só o **café** (`docesFalta > 0 || cafesFalta > 0`); quem recebeu o doce na hora e esperou o café reclama da sobremesa.
- **Prova:** CONFIRMADO pela sequência de linhas: 12-clientes.js:644 → `wantBill` só sem nada faltando → `collectBill` (16-jogo.js:730) → `avaliar` com `bravo` vazio → 1271. Para (b), 590 → 1269. O texto (a) vem do plano da v9.5 (`docs/PLANO-FEITO.md`, linha 16: "esperou o drink e perdeu coração"), então a condição é a planejada; só a frase não combina com ela.
- **Conserto:** (a) trocar a frase por "O drink demorou demais." (b) separar as contas: na linha 590, `if (this.esperaSuco && this.docesFalta > 0) this.perdDoce++;`. O café sem doce faltando deixa de contar também na nota da sobremesa do Terraço (`notaT[3]`, 16-jogo.js:875), que pela spec é "por coração perdido esperando" a sobremesa. Escolha de texto: a frase nova é do usuário; "O drink demorou demais." é a sugerida.
- **Teste:** grupo com `doces` entregues e `cafesFalta > 0`: um coração perdido deixa `perdDoce` em 0; com `docesFalta > 0`, sobe para 1. Trocar a frase onde o `smoke47` a citar (hoje ele não cita).

## Já achados por outros revisores (sem repetir; só o que as minhas provas acrescentam)
- **Quem sai bravo depois de comer some com o prato (EQUIPE-2):** `prato.js` mostra o pior caso: na Garagem com 4 pratos, 4 grupos assim e a cozinha **para o resto do dia** ("o prato NUNCA saiu. noPlate= true limpos 0 pia 0"). Com jogador lento, faltou prato em 18 de 60 dias simulados. Conserto testado em `leaveCommon`, antes de `g.table.group = null`: `if (g.state === 'wantBill' || (g.state === 'eating' && !(g.tempos && g.tempo === 0))){ g.table.dirty = true; g.table.dirtyN = g.size; }`. Com ele, 0 de 32 dias.
- **Entrada do Terraço vira prato a mais (EQUIPE-9):** são 4 lugares, não só o `purge`: `Kitchen.purge` (13-cozinha.js:54), `Waitress.purgeGroup` (14-bia.js:109), `leaveCommon` (16-jogo.js:1209) e a Cami "sem destino" (15-dani.js, `thinkMesas`). Regra: só vira louça com `tempo !== 0`. Prova: `prato2.js`.
- **Gol do Brasil só uma vez por página aberta (EQUIPE-5):** `gol.js`: dias 20, 21 e 22 de jogo, `stats.gol` 1, 0, 0. A causa é a linha 136 de 16-jogo.js, onde `this.golFeito = false; this.golT = 0;` ficou depois de um `//`. Com as duas atribuições em linha própria: 1, 1, 1.

## Conferido e sem problema
- **Missão zero:** 7 saídas (pular, concluir, pausa e menu, reiniciar duas vezes, ir ao Turno sem fim ou a um Desafio): o save de verdade volta, só `save.treino` muda, nada do kit de treino sobra (`treino.js`).
- **Fiscal:** 48 visitas com entrada de 30% a 70% do turno na Avenida e no Terraço, com os dois bots: nenhuma cortada pelo fim do dia (`fiscal.js`). O cabeçalho de 15-fiscal.js diz "só na Avenida", mas vale também no Terraço (`FISCAL.nivel` 3 ou mais); o aviso ao jogador é neutro.
- **Dias inteiros:** cerca de 220 dias simulados nos 4 pontos, com os bots e com toques a esmo (`fuzz.js`): nenhuma exceção, dia travado, valor inválido, pedido órfão, prato de quem já foi no balcão ou entregador sem marmita. O `render` rodou sem exceção numa parte deles, com um canvas de mentira (não prova o visual).
- **Save:** nenhum campo gravado se perde no `normSave` (`campos.js`). **Código morto:** nenhum nome das 5 partes sem uso (`mortos.js`).
- **Motorista com a cafeteira quebrada:** quem pediu o cafezinho sai bravo se ninguém consertar (`motor.js`). Há saída (R$ 15 na plaquinha) e aviso ("Cafeteira parada!"); não tratei como bug.
- **Consertos juntos:** com os consertos acima (menos o SALAO-5) numa cópia do jogo, 120 dos 137 smokes passaram, entre eles 47, 59, 61, 66 e 70, os mais ligados a estes achados. Não rodaram até o fim 13 que pedem um arquivo que a cópia não tem (3, 26, 34, 42, 60, 85, 86, 95, 97, 98, 101, 107 e 121) e pulei 4 que gravam arquivo ou chamam outro programa (76, 102, 103 e 135).

## Lido
- Inteiros: src/11-base.js (1–173), src/12-clientes.js (1–674), src/13-cozinha.js (1–145), src/15-fiscal.js (1–68), src/17-treino.js (1–163).
- Para entender quem chama: src/14-bia.js (1–479), src/15-dani.js (1–318), src/24-treino.js (1–113), src/16-jogo.js (1–1615 e 2628–2938), partes de src/10-constantes.js e de src/43-telas.js.

## Não conferido
- src/16-jogo.js 1616–2627 (lojinha e modo dev) e o resto de src/43-telas.js e do desenho: de outros revisores.
- O desenho das mesas, da fila e do pop-up da Missão zero em imagem (não tirei capturas).
- O efeito dos consertos no balanceamento (`balance.js` e `carreira.js` são do coordenador), em especial o do SALAO-3.
