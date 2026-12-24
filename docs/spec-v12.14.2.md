# v12.14.2 — O dia sem tropeços (etapa 24c)

**Situação:** entregue em 24/12
**Origem:** revisão completa da v12.14, pedida em 23/12 (`docs/revisao-v12.14/`: EQUIPE-2 a 6, 9 e 10, SALAO-1 a 4 e 5b, DIA-2 a 4, TOQUE-2 a 7, DADOS-9); decisões do usuário em 24/12.

## Objetivo
O dia deixa de travar em casos raros: o gol sai em todo dia de jogo, ninguém fica preso com um copo na mão, nenhum prato some ou fica preso no balcão, e dois dedos na tela não se atrapalham.

## Fora do escopo
- A visita surpresa do crítico sorteada de novo ao refazer o dia: fica como está.

## Regras (decisões tomadas)
O código está pronto e testado: `python3 docs/revisao-v12.14/consertos/aplica.py dia` (40 trocas exatas; depois da v12.14.1).
- **O gol** volta a sair em todo dia de jogo do Brasil. A linha que o preparava tinha sido engolida por um comentário, e só o 1º jogo com a página aberta tinha gol.
- **Quem comeu e sai bravo** (decisão do usuário): a mesa fica suja, e o prato volta depois de recolhido e lavado. Antes a cozinha perdia o prato pelo resto do dia.
- **Entrada no Terraço:** não usa prato. Quando a mesa desiste, a entrada some e não vira louça.
- **Prato da casa com o molho da Rosa:** nas mesas da Cami, é da Bia (`Game.daCami(p)`); os outros pratos dessas mesas continuam dela ("É da Cami!").
- **Drink no lixo:** o pedido volta para a fila do Anselmo, se o grupo ainda está na mesa.
- **"Já vou!"** segura o último coração também com o doce, o espresso e o cafezinho do motorista na mão da Bia.
- **Vontade de espresso no Terraço:** tira os 0,3 da nota do Cardápio, como na Avenida.
- **Nota da sobremesa:** só o coração perdido esperando o doce conta; esperar só o café não conta mais.
- **Cafeteira quebrada:** o ajudante sem ninguém para servir larga o café e segue o serviço.
- **"Não veio":** vale só no dia. Na lojinha, a folha e o dinheiro livre já contam a equipe toda.
- **Grupo que senta** deixa de ser o escolhido ou o arrastado, quem quer que o tenha levado.
- **Barraca junina:** não é vendida para o dia da Noite da estrela nem para o do boato; se a noite for marcada depois, o dinheiro volta. Nesses dias não há festa.
- **Exigente bravo:** o castigo do dia seguinte só vale se o dia terminou.
- **Noite da estrela:** não herda chuva, evento nem quebra sorteados antes. O fiscal da vigilância não vem nessa noite, nem forçado no modo dev (decisão do usuário, 24/12).
- **Dois dedos:** o arrasto é do dedo que o começou, no salão e no editor de mesas.
- **Mesa e logo o Tonhão:** com um pedido a caminho, tocar na cozinha leva a comanda (não conta para o segredo dos 5 toques).
- **Turno sem fim:** não corta a equipe da campanha.
- **Modo dev:** mudar a equipe, o ponto ou o luxo com o dia pausado refaz o dia; pular de capítulo num Desafio volta antes ao save dev; "Desfazer o pulo" acerta o dia da lojinha; "Melhorias: Todas" mantém as TVs, o fogão industrial e o assento; "Equipe: máximo" e "zero" incluem o Anselmo; os capítulos 9 a 11 trazem a Cami com o curso do nível 2 e o Anselmo no nível que os cursos dele dão.
- **Manual:** nada muda.
- **Save:** nenhum campo novo.

## Critérios de aceite
- **CA1** Dois dias de jogo seguidos no mesmo `Game`: `stats.gol === 1` nos dois → `smoke138` (1)
- **CA2** Grupo em `wantBill` que sai bravo: mesa suja; depois de recolher e lavar, `kitchen.clean` volta ao valor do começo. Grupo que sai em `wantOrder`: mesa limpa → `smoke138` (2)
- **CA3** No Terraço, a mesa desiste com a entrada pronta no balcão, na mão da Bia e na da Cami: o total de pratos não muda → `smoke138` (3)
- **CA4** Terraço, `rosa:1`, mesa da Cami com prato da casa pronto: `tapStation('plates')` é true e a Bia pega; com `rosa:0`, é false; o prato comum dessa mesa é recusado nos dois casos → `smoke138` (4)
- **CA5** Dois drinks de um grupo sentado na lixeira: `drinkQ.length === 2` com o grupo certo; de um grupo que já saiu, 0 → `smoke138` (5)
- **CA6** Com 1 coração e a mesa como tarefa da vez, o coração não cai com doce, espresso ou café do motorista na mão; com doce e grupo que não pediu, cai → `smoke138` (6)
- **CA7** No Terraço, dois grupos iguais com `tempos`, um com `vontade.cafe`: a nota do Cardápio dele é 0,3 menor; coração perdido só pelo café deixa `perdDoce` em 0 → `smoke138` (7)
- **CA8** Dani com café na mão, cafeteira quebrada e louça na pia: em 30 s as mãos estão vazias e a pia, limpa → `smoke138` (8)
- **CA9** Depois de um dia com `camiFora`, `goShop` deixa `payroll` igual ao da equipe completa → `smoke138` (9)
- **CA10** Grupo em `g.sel` sentado por `seatGroup(g, t, true)`: `g.sel === null` → `smoke138` (10)
- **CA11** Semana de festa junina com noite marcada ou boato: `barracaVisivel` é falso; barraca comprada e noite marcada depois: o caixa volta ao de antes → `smoke138` (11)
- **CA12** Exigente bravo em dia largado: fator 1 no dia seguinte; em dia terminado, 0,9 → `smoke138` (12)
- **CA13** Sorteio com chuva e quebra guardado e noite marcada: `clima` e `quebras` vazios. Fiscal: em 300 sorteios da noite no Terraço, nenhum; já guardado antes de a noite ser marcada, some; forçado no modo dev, não vem; num dia comum, segue vindo → `smoke138` (13)
- **CA14** Com o dedo 1 arrastando, `pointerdown` e `pointerup` do dedo 2 não mudam `g.drag`; mesa em `wantOrder` e toque em (930,150) põem `table` e `order` na fila da Bia → `smoke138` (14)
- **CA15** `startEndless(); begin()` com caixa 100 deixa `save.equipe` igual → `smoke138` (15)
- **CA16** Modo dev: com o dia pausado, depois de `devNivel('dani',1)`, `devLuxoTudo()` e `devPonto('avenida')`, toda mesa tem `open` e nenhum grupo aponta para mesa fora de `g.tables`; `devMelhorias(true)` mantém os três itens; nos `DEV_CAPS`, `equipe.cami` é `camiNivelCursos` → `smoke138` (16)
- **CA17** O equilíbrio não muda → `EQUIPE=auto node balance.js 60`: 56 a 60 passes nos dias 1 a 7; `PONTO=avenida EQUIPE=auto node balance.js 40`: 36 ou mais nos dias 8 a 10. Fora disso, pare e avise o usuário

## Partes
Só para conferir o que o script trocou: `src/16-jogo.js`, `src/12-clientes.js` (`tick`), `src/13-cozinha.js`, `src/14-bia.js`, `src/15-dani.js`, `src/43-telas.js` (os ponteiros), `src/41-lojinha.js` (o editor), `src/10-constantes.js` (`DEV_CAPS`).

## Tarefas
- [x] T1 `smoke138` com CA1 a CA16 (falhando).
- [x] T2 `aplica.py dia` e conferir o `git diff`. Tirar a exceção do gol do `ferramentas/confere.py`.
- [x] T3 `smoke45`, `smoke61` e `smoke69` com o comportamento novo (ver Testes).
- [x] T4 `balance` (CA17).
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- Se o `aplica.py` parar, algo mudou em `src/` depois de 24/12: ele diz o trecho e não grava nada. Faça aquela troca à mão, com o mesmo sentido.
- Provas e cenários prontos de cada item: `docs/revisao-v12.14/` (`EQUIPE.md`, `SALAO.md`, `DIA.md`, `TOQUE.md`), só para montar o smoke.

## Testes
- Novo: `smoke138`. Mudam: `smoke45` (linha 94: esperar só o café perde coração, mas não soma `perdDoce`), `smoke61` (duas checagens leem `save.exigBravo` sem terminar o dia), `smoke69` (`DEV_CAPS` 10: Cami `['agil']`, Anselmo 2).
- `smoke138`: 59 checagens (CA1 a CA16), 41 falhando antes do conserto. `run_all.sh` verde.
- CA17, medido no fechamento: com equipe (60 rodadas), dias 1 a 7 passam 59, 60, 60, 60, 59, 60 e 57; Avenida (40), dias 8 a 10 passam 40, 39 e 39.
- Medido em 24/12 (planejamento) com tudo aplicado: sem equipe, dias 1 a 7 (100 rodadas) 92, 100, 59, 73, 66, 61, 56; com equipe (60) 58, 60, 59, 60, 60, 58, 56; área industrial (40) 39, 35, 36; Avenida (40) 40, 37, 39.

## Decisões em aberto
Nenhuma.

## Desvios
Nenhum no jogo: as 40 trocas do `aplica.py dia` entraram como estavam. Nos testes:
- CA16: "`equipe.cami` é `camiNivelCursos`" vale nos capítulos em que a Cami está contratada (sem ela, o nível é 0 e a conta dos cursos dá 1).
- CA13: para forçar o fiscal na noite pelo modo dev livre, o smoke força também a noite (no modo livre a História fica desligada).
- `smoke61`: além das duas checagens, a dos 10% de movimento passou a comparar os dois sorteios depois de o dia terminar.

**Modelo:** Sonnet, esforço médio (código pronto; o smoke tem 16 cenários montados pelo relatório)
