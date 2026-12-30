# v12.15 — A Bia no centro do salão (etapa 26)

**Situação:** entregue em 30/12
**Origem:** o retorno do usuário de 30/12 (`docs/PROPOSTAS.md`): com a Cami "fazendo de tudo", a Bia só servia drinks no Terraço; as decisões do mesmo dia.

## Objetivo
Pegar o pedido, levar à cozinha, servir e cobrar voltam a ser da Bia. A Cami cresce um passo por curso: a casa, os pratos de 2 mesas, os drinks delas e, por fim, a porta, onde ela recebe e leva cada grupo à mesa.

## Fora do escopo
- Preços, diárias, rapidez e nomes dos cursos da Cami, e as conversas da História ("deixa a porta comigo" já combina): nada muda.
- Mais de 2 mesas da Cami (`CAMI_MESAS_MAX` segue 2). Suco, café e doce seguem com quem faz hoje.
- Desafios: a Cami segue sem mesas marcadas neles.
- Metas do Terraço e da Avenida: não mudam nesta versão.

## Regras (decisões tomadas)
**1. O que a Cami faz em cada nível** (`STAFF.cami.levels`; vale somado, sem escolha de modo)
| Nível | Vem de | Faz |
|---|---|---|
| 1 e 2 | contratar; Atendimento ágil | as tarefas da casa, como hoje |
| 3 | Atendimento de mesa | a casa **e** os pratos das mesas dela (`mesas:true`, como hoje) |
| 4 | Atendimento de salão | mais os drinks das mesas dela (`drinks:true`, novo) |
| 5 | Gerência de salão | mais a porta (`gerente:true`, como hoje; também `drinks:true`) |
- **Ela nunca** anota pedido, leva comanda nem cobra, em mesa nenhuma. Saem `CAMI_TUDO`, `tudo`, `camiModoTudo`, `setCamiModo`, `equipe.camiModo`, `thinkMesas` e as ações `anota`, `pedidos` e `conta` do `Helper`.
- `camiModoMesas(save)` vira `camiComMesas(save)`: a Cami no nível com `mesas` e pelo menos 1 mesa marcada. `game.camiMesasOn` usa ela (o avental no tampo).
- `donoBasico`: com a Cami no dia, a casa é sempre dela (o Joca fica com o café). `Helper.tasks` da Cami: sempre as `camiTasks`, até `spec.tasks`.

**2. A ordem de decisão dela** (`Helper.think`, só para a Cami, antes do que já existe para as tarefas da casa)
1. Drink na mão: leva à mesa do grupo (`servedrink`, `game.entregaDrinks`). Se o grupo saiu ou já tem todos, larga.
2. Prato na mão: leva à mesa (`entrega`), se o grupo está em `ordered`. Se está comendo a entrada, espera com ele na mão e segue para o passo 3. Se o grupo saiu, o prato vai para a pia, como hoje.
3. A porta (regra 3).
4. Com mão livre, drinks prontos das mesas dela (`pegaDrink`, na `STATIONS.drinks`): até 2, os que couberem.
5. Com mão livre, o prato pronto mais antigo das mesas dela (`pegaPrato`, como hoje): só de grupo em `ordered`, e nunca o prato da casa quando há o molho da Rosa.
6. A casa: o `think` de sempre.
- O que ela já está indo buscar fica reservado: `p.camiVai` no prato, como hoje, e `o.camiVai` no copo do `drinkPronto`. Ela não reserva o que a Bia já vai pegar.
- Os tempos: 0,35 s por ação, como as outras dela.

**3. A porta** (nível 5, com "Organiza a fila: Sim")
- Sai o `gerenteUpdate` do `Game` (sentar de longe); `gerenteOn` e `gerenteMesa` ficam. `GERENTE = { espera:2 }`.
- O primeiro grupo da fila parado há 2 s ou mais, que não está sendo arrastado e tem mesa (`gerenteMesa`: a menor em que cabe, depois a cor, depois a mais perto da porta): ela anda até ele (`leva`, no `esperaAp(grp.slot)`).
- Ao chegar, confere tudo de novo (na fila, não arrastado, mesa livre), sobe o texto "Mesa N!" em cima do grupo, senta com `seatGroup(grp, t, true)` e anda junto até a mesa (`junto`, na `nearestAp(t)`); depois volta a decidir. Se algo mudou no caminho, não faz nada.
- Quem joga pode sentar qualquer grupo a qualquer hora. A corrente e a contagem do Teste seguem só da Bia.

**4. A Bia e as mesas da Cami**
- A Bia pode pegar prato e drink de qualquer mesa, menos o que a Cami já está indo buscar ("É da Cami!"). Sai a marca `group.cami`; `daCami(p)` é só `p.camiVai`.
- Toque na janela dos pratos: o mais antigo das outras mesas; se só há de mesa da Cami, o mais antigo deles.
- Toque no balcão de drinks: a Bia pega primeiro os das outras mesas, na ordem; os de mesa da Cami só entram se não há outro pronto. Se só há copo reservado, "É da Cami!".
- Uniforme de gala: o coração e a gorjeta do VIP valem em toda mesa (é sempre a Bia que anota).

**5. Marcar as mesas**
- No editor do salão, como hoje (`camiMesa`, até 2).
- Ao comprar o Atendimento de mesa, ou o de salão, sem nenhuma mesa marcada, as duas primeiras mesas do salão ficam com ela.

**6. O cartão da Cami** (`buildCami`): saem o "Modo:" e os botões. Do nível 3 em diante aparecem as tarefas da casa e, embaixo, "Mesas da Cami: N de 2" ou, sem mesa, "Marque as mesas dela no Salão.". "Organiza a fila: Sim / Não" fica.

**7. Teste de habilidade**: sai o "Modo" da Cami (`TESTE_EQ_PADRAO`, `testeEqNorm`, a tela da fase); com ela no dia, na Avenida e no Terraço, as duas primeiras mesas são dela, e `testeDono` é ela. A linha do relatório, com os rótulos curtos das tarefas, como já saíam: "Cami (lixo, lavar, recolher, água; 2 mesas)" (no Terraço, "coquetel" no lugar de "água"). `TESTE_FORMATO` segue 3.

- **Manual** (sem números):
  - `e-cami`: "Garçonete de rodízio: cuida da casa e, com cursos, das mesas dela e da porta."
  - `k-cami-mesa`: "A Cami também leva os pratos das mesas que você marcar no Salão."
  - `k-cami-salao`: "A Cami também leva os drinks das mesas dela."
  - `l-gerente`: "A Cami recebe quem chega e leva até a melhor mesa. Dá para desligar no cartão dela."
- **Modo dev:** nada novo; o nível e os cursos da Cami já se ligam no painel. Subir por ali ao nível 3 ou mais sem mesa marcada marca as duas primeiras.
- **Save:** `equipe.camiModo` sai. Save antigo em `'tudo'` sem mesa marcada: ganha as duas primeiras. Em `'mesas'` ou `'tarefas'`: as mesas marcadas seguem marcadas, e as `camiTasks` também.
- **Texto da lista de Versões:** "A Bia volta ao centro do salão: anota, serve e cobra. A Cami cuida da casa, das entregas em duas mesas e, como gerente, leva a freguesia da porta até a mesa."

## Critérios de aceite
- **CA1** `STAFF.cami.levels`: `mesas` nos níveis 3 a 5, `drinks` no 4 e no 5, `gerente` só no 5, nenhum com `tudo`; rapidez, tarefas e diárias iguais às de hoje → `smoke144` (1)
- **CA2** Em 150 s com um grupo numa mesa da Cami e a Bia parada, ele fica em `wantOrder`; e um grupo em `wantBill` não é cobrado → `smoke144` (2)
- **CA3** Nível 3: ela serve o prato pronto de mesa marcada, não toca no de mesa comum nem nos drinks, e no mesmo dia faz a casa (lixo, louça) → `smoke144` (3)
- **CA4** Nível 4: ela pega até 2 copos de mesa marcada e entrega; drink e prato prontos juntos: o drink vai antes → `smoke144` (4)
- **CA5** Nível 5: com um grupo parado há 2 s, ela anda até ele (o grupo segue na fila até ela chegar), senta com "Mesa N!" e vai até a mesa; com menos de 2 s, arrastado, sem mesa, ou com "Não", ninguém é sentado → `smoke144` (5)
- **CA6** Se a Bia senta o grupo enquanto a Cami anda, nada quebra e ela volta a decidir → `smoke144` (6)
- **CA7** A Bia: o toque na janela e no balcão pega primeiro os das outras mesas, depois os da Cami; o que tem `camiVai` responde "É da Cami!" → `smoke144` (7)
- **CA8** Nada se perde: em 20 dias do Teste do Terraço, no fim não sobra prato, copo nem reserva (`camiVai`) presa, e a Cami nunca passa de 2 itens nas mãos → `smoke144` (8)
- **CA9** Comprar o Atendimento de mesa sem mesa marcada marca as duas primeiras; com 1 marcada, não muda → `smoke144` (9)
- **CA10** Save em `'tudo'` sem mesas ganha 2; em `'mesas'` com 2, fica igual; `equipe.camiModo` não existe mais → `smoke144` (10)
- **CA11** O cartão não tem "Modo:", "Minhas mesas" nem "Ajuda em tudo"; do nível 3 em diante mostra as tarefas e as mesas; a tela do Teste também não tem modo, e a linha Equipe traz "2 mesas" → `smoke144` (11)
- **CA12** As quatro fichas do Manual com os textos daqui → `smoke144` (12)
- **CA13** A divisão no Terraço, com a porta só da Cami → `CAMI=5 PORTA=1 node papeis.js 40`: a Cami com 0 pedidos, 0 comandas e 0 contas; de 40% a 60% dos pratos e dos drinks; ocupada de 55% a 78% do tempo; de 265% a 305% da meta. Fora disso, pare e avise o usuário
- **CA14** Cada curso rende mais que o anterior → `node papeis.js 40`: a % da meta da Avenida com `CAMI=3` fica acima da com `CAMI=2`; a do Terraço com `CAMI=4` fica acima da com `CAMI=3`; com `CAMI=5 PORTA=1`, no máximo 5 pontos abaixo da com `CAMI=4`. Se um par ficar a menos de 10 pontos, repita os dois com 120 dias antes de concluir; se não bater, pare e avise o usuário
- **CA15** O bot afiado segue passando → `balance.js`, dias 8 a 10, com os comandos de Testes: 40 de 40 no Terraço (`CAMI=4` e `CAMI=5`) e na Avenida (`CAMI=3`), e a média de lucro de cada dia no máximo 8% abaixo da de hoje
- **CA16** O que se vê → captura `shot_v12_15.js` no Terraço: a Cami junto do grupo na fila, a Cami andando com o grupo até a mesa, a Cami com drink na mão, o avental nas 2 mesas, e o cartão dela nos níveis 3 e 5

## Partes
- `src/10-constantes.js`: `STAFF.cami`, `CAMI_TUDO`, `camiModoMesas` e `camiModoTudo` (300 a 316), `GERENTE`, `TESTE_EQ_PADRAO`, `testeDono`, `testeEqNorm`, `MANUAL` (`e-cami`, `l-gerente`) e as `LINHAS` dos cursos.
- `src/15-dani.js`: `donoBasico`, `tasks`, `mesasModo`, `tudoModo`, `thinkMesas`, `think`, `perform`.
- `src/16-jogo.js`: `gerenteUpdate`, `equipeLinha`, `testeEquipe`, `daCami`, `setCamiModo`, `camiMesasOn`, `camiMesa`, `buyCamiCurso`, `devNivel`, o toque em `plates` e em `drinks` (`tapStation`).
- `src/14-bia.js`: a ação `drinks`, a ação `plate` ("É da Cami!") e o Uniforme de gala (`doTable`).
- `src/12-clientes.js`: `normEquipe` e `normSave`. `src/17-treino.js`: a linha 137 (`group.cami`). `src/40-interface.js`: a tela da fase do Teste. `src/41-lojinha.js`: `buildCami`.
- `tests/bot.js` (`delaCami`), `tests/balance.js` (o `camiModo` e as mesas marcadas).

## Tarefas
- [x] T1 `smoke144` com CA1 a CA12 (falhando), no `run_all.sh`.
- [x] T2 Regras 1 e 2 (os níveis, a ordem de decisão, os drinks dela).
- [x] T3 Regra 3 (a porta) e regra 4 (a Bia).
- [x] T4 Regras 5, 6 e 7, o Manual e o save.
- [x] T5 `bot.js` e `balance.js`; os smokes antigos de Testes.
- [x] T6 CA13, CA14 e CA15 (em paralelo) e a captura (CA16).
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde (PR e merge ficam com a sessão mãe).

## Avisos para a execução
- Venha depois da v12.14.7 (etapa 25): as duas mexem em `41-lojinha.js` e na lista das Versões.
- `bot.js`: o `delaCami` hoje faz a Bia ignorar a mesa inteira. Passa a pular só os pratos (nível 3 ou mais) e os drinks (4 ou mais) das mesas dela; sem isso a Bia não anota nem cobra ali, e o CA13 cai.
- `buildTables` refaz `t.cami` a partir do save: marque em `sv.salao.mesas[i].cami`, não na mesa.
- O sentar de longe rendia igual ao de andar até a porta (medido): não tente "otimizar" o caminho dela.
- `tests/papeis.js` já existe e serve ao jogo de antes e ao de depois; ele conta as ações pelos nomes `servedrink`, `entrega` e `clear`, então mantenha esses nomes.

## Testes
- Novo: `smoke144`. Ferramenta: `tests/papeis.js` (quem faz o quê; `HUM=1.5` segura o bot num toque a cada 1,5 s).
- Mudam: `smoke48` ("Minhas mesas" do pedido à conta: as seções 2 a 7), `smoke65` ("Ajuda em tudo"), `smoke73` (linhas 57 a 59, 106 e a seção 9), `smoke103` (o modo no Teste), `smoke131` (o VIP em mesa da Cami), `smoke86` e `menu_fit.py` (60 linhas; selo v12.15). O que só provava os modos sai; o que ainda vale (marcar mesas, reserva do prato, prato da casa, "Organiza a fila") fica.
- `balance.js`: `CAMI=3` ou mais marca 2 mesas (`CAMI_MESAS`), na Avenida e no Terraço, sem `camiModo`.
- Hoje (v12.14.6, 30/12), `papeis.js 40`, Bia/Cami por dia:

| Caso | Pedidos | Pratos | Drinks | Contas | Cami ocupada | % da meta |
|---|---|---|---|---|---|---|
| Terraço, nível 5, "Ajuda em tudo" | 8,1/7,3 | 1,4/29,4 | 30,2/0 | 6,7/8,7 | 53% | 275 |
| Avenida, nível 3, "Minhas mesas" | 12,7/9,2 | 11,6/9,2 | 13,7/0 | 10,9/8,4 | 33% | 407 |
| Avenida, nível 3, "Tarefas" | 23,1/0 | 21,2/0 | 13,6/0 | 18,6/0 | 46% | 413 |

- O rascunho destas regras (30/12, 40 a 50 dias, `HUM=1.5`): Avenida com pratos e casa, 442% da meta; Terraço só com pratos, 257%; com pratos e drinks, 286%; com a porta só dela, 285%, a Cami ocupada 71%, pratos 15,9/15,9 e drinks 17,3/15,0. Para quem joga devagar (`HUM=2`), o Terraço vai de 270% para 257%.
- `balance.js` hoje, média de lucro dos dias 8, 9 e 10 (40 de 40 passes em todos):
  - Terraço, `PONTO=terraco BOT=afiado EQUIPE=auto ALTA=1 LIA=1 CAFESESP=1 AUTOR=1 JOCA=4 CONFEITARIA=1 node balance.js 40`: `CAMI=4` 9959, 5796 e 6847; `CAMI=5` 10205, 5838 e 6942.
  - Avenida, `PONTO=avenida BOT=afiado EQUIPE=auto JOCA=4 ESPRESSO=1 ANSELMO=1 GOURMET=1 CAMI=3 node balance.js 40`: 3002, 1833 e 2066.

## Decisões em aberto
Nenhuma.

## Desvios
- **CA16 sem conferência a olho:** as permissões da sessão bloqueiam a leitura de `capturas/**`. A `shot_v12_15.js` confere pelo estado e pelo DOM, em 1000×461 e 1280×720 (a Cami a menos de 3 px do lugar do grupo na fila; o plano `junto` com o "Mesa N!"; 2 drinks na mão; as 2 mesas com o avental; o cartão nos níveis 3 e 5 sem nada cortado). As capturas foram apagadas sem serem olhadas: o desenho não foi visto.
- **A Cami chega antes do grupo:** no `junto` ela vai à mesa na rapidez dela, maior que a dos clientes (1 s depois de sentar, a 215 px deles). A regra 3 dá o destino (`nearestAp(t)`), não o passo; não foi mudado.
- **A linha do relatório** sai com os rótulos curtos das tarefas ("recolher", "água", "coquetel"), e não "pratos, suco" (regra 7 corrigida).
- **Balcão no nível 3:** "primeiro os das outras mesas" (regra 4) vale sempre que ela está no dia com mesa marcada, também no nível 3, em que os drinks ainda não são dela.
- `17-treino.js`: além da linha do prato, saiu o `!t.cami` das dicas de pedido e conta (não muda nada nos dias 1 a 3, sem a Cami).
- Modo dev: além de subir o nível, o "Tudo no máximo" e o "todos os cursos" também marcam as 2 mesas; pular de capítulo não marca.
- Levar o grupo à mesa conta como tarefa feita dela no resumo do dia.
- `bot.js`: além do previsto, pula o prato e o copo reservados (`camiVai`) e espera para servir a entrada do exigente quando o drink está na mão da Cami.
- Smokes antigos mudados além dos listados: `smoke138` (o prato comum da mesa da Cami deixou de ser recusado) e `smoke86`/`menu_fit.py` como previsto (60 linhas).

## Números medidos
- `smoke144`: 79 checagens, 0 falhas (43 falhavam antes).
- CA13 (`CAMI=5 PORTA=1 node papeis.js 40`), por dia, Bia/Cami: porta 0/16,0 · pedido 16,0/0 · comanda 15,1/0 · prato 16,2/15,8 (49% dela) · drink 16,5/16,6 (50%) · conta 16,0/0 · louça 7,7/8,3. Ocupada: Bia 63%, Cami 71% (alvo 55 a 78%). Meta 292% (alvo 265 a 305%); 0 perdidos.
- CA14 (`node papeis.js 40`), % da meta: Avenida `CAMI=2` 419, `CAMI=3` 458; Terraço `CAMI=3` 264, `CAMI=4` 292, `CAMI=5 PORTA=1` 292.
- CA15 (`balance.js`, 40 de 40 em todos), média de lucro dos dias 8, 9 e 10, contra a v12.14.6:

| Caso | v12.15 | v12.14.6 | Diferença |
|---|---|---|---|
| Terraço `CAMI=4` | 9615, 5790, 6507 | 9959, 5796, 6847 | -3,5%, -0,1%, -5,0% |
| Terraço `CAMI=5` | 9746, 6043, 6966 | 10205, 5838, 6942 | -4,5%, +3,5%, +0,3% |
| Avenida `CAMI=3` | 3021, 1817, 2252 | 3002, 1833, 2066 | +0,6%, -0,9%, +9,0% |

**Modelo:** Sonnet, esforço alto (regras fechadas, mas muitas partes juntas: o comportamento da Cami, o bot, o save e cinco smokes antigos)
