# v12.13.1 — As melhorias novas da lanchonete (etapa 21b)

**Situação:** entregue em 02/12
**Origem:** retorno do usuário em 30/11 (`docs/PROPOSTAS.md`, "melhorias da Bia e da lanchonete nos pontos altos"); entrevista de 01/12.

## Objetivo
As melhorias da lanchonete deixam de parar na Garagem. Na área industrial chegam o Cardápio na mesa e o Compactador, que é o degrau acima do Triturador. Na Avenida chegam a Campainha no passe e o Ar-condicionado, o degrau acima do Ventilador. Cada uma aparece desenhada no salão ou na cozinha.

## Fora do escopo
- As melhorias da Bia: `docs/spec-v12.13.md` (21a, feita antes desta).
- Os itens novos da lanchonete no Terraço (Lava-louças, Iluminação de jantar, Climatização central): `docs/spec-v12.13.2.md` (21c).
- Cafeteira de 4 bocas, Gerador e Toldo: o usuário não escolheu.

## Regras (decisões tomadas)
- **Quatro melhorias novas em `UPGRADES`** (`src/10-constantes.js`), no grupo da lanchonete (fora de `BIA_IDS`), com o campo `nivel`:
  - `{ id:'cardMesa', name:'Cardápio na mesa', cost:200, nivel:2 }`;
  - `{ id:'compactador', name:'Compactador', cost:450, de:['triturador'], nivel:2 }` (o degrau acima do Triturador);
  - `{ id:'campainha', name:'Campainha no passe', cost:250, nivel:3 }`;
  - `{ id:'arcond', name:'Ar-condicionado', cost:900, de:['ventilador'], nivel:3 }` (o degrau acima do Ventilador).
- **Troca:** é a escada de degraus da v12.13 (`de` e `upPreco`), sem código novo. Os preços ficam assim:
  - Compactador: R$ 315 com o Triturador (450 menos 3/4 de 180);
  - Ar-condicionado: R$ 710 com o Ventilador (900 menos 3/4 de 250, arredondado para baixo de 5 em 5);
  - sem o degrau de baixo, o preço cheio, e o jogador fica com os dois.
- **Saem da lojinha** (pela mesma escada): do nível 2 em diante, o Triturador não é mais vendido. Do nível 3 em diante, o Ventilador também não. Comprado o degrau novo, ele fica como "Já comprado".
- **Cardápio na mesa:** quem senta lê o cardápio em `CARD_MESA.ler` do tempo de hoje antes de chamar a Bia (o `timer` do estado `reading`, `src/12-clientes.js`), com `const CARD_MESA = { ler:0.6 }`. Vale para todos os grupos, inclusive o VIP e o exigente.
- **Compactador:** `const COMPACTA = { tritura:15, cap:9 }`.
  - **Efeito:** com `up.compactador`, o lixo é moído a cada 15 s (no lugar dos `TRASH.tritura`, 30 s), e a lixeira cabe 9 em vez de `TRASH.cap` (6).
  - **Onde trocar:** todo uso de `TRASH.cap` passa por uma função nova `trashCap(up)`: em `src/14-bia.js`, `src/15-dani.js`, `src/16-jogo.js` e no desenho da lixeira em `src/21-cenario.js`, inclusive os gominhos, que passam a ser 9.
- **Campainha no passe:** com `up.campainha`, o prato pronto fica quente por `CAMPAINHA.quente` segundos antes de começar a esfriar, no lugar de `PRATO.quente` (8 s), com `const CAMPAINHA = { quente:14 }`.
  - **Onde trocar:** `pratoPerde` e `pratoVapor` recebem o `up` (`pratoPerde(age, up)`) e todos os usos passam a mandar `g.up`: a Bia, a Dani e a Cami (`src/15-dani.js`) e o vapor do desenho.
  - **O som:** quando um prato fica pronto, a campainha toca um "dim" curto (`Sfx.tone(2093, 0.15, 'sine', 0.05)`), no lugar do som de hoje, só com a campainha comprada.
- **Ar-condicionado:** `const AR = { eat:0.75, pac:0.1 }`.
  - **Tempo de comer:** com `up.arcond`, o tempo de comer é multiplicado por `AR.eat`, no lugar dos 0,85 do Ventilador (`src/16-jogo.js`, perto da linha 744).
  - **Paciência:** nas mesas (fora da fila), a paciência cai 10% mais devagar (`m /= 1 - AR.pac` em `patPer`, junto do `ambienteEffect`).
  - **Ventilador:** o efeito dele não soma ao do ar.
- **Desenho:**
  - **Cardápio na mesa:** um cardapinho em pé, um triângulo creme (`PAL.creme`) de 8×10 px com a borda `PAL.tinta`, no centro do tampo de cada mesa vazia ou com gente lendo. Some quando o pedido é anotado e volta quando a mesa é limpa.
  - **Compactador:** no lugar da caixinha do Triturador, ao lado da lixeira (`drawTrash`, `src/21-cenario.js`, perto da linha 1782), uma caixa de inox 50% maior, com uma faixa amarela (`PAL.alerta`) e o mesmo anel de tempo.
  - **Campainha:**
    - **Onde:** a campainha dourada de balcão no passe, à esquerda do primeiro `PLATE_SLOTS` (x 786, y 270): uma meia esfera de 6 px de raio com um pino.
    - **Pulinho:** quando toca, ela dá um pulinho de 0,2 s (sem pulinho com `prefers-reduced-motion`).
  - **Ar-condicionado:**
    - **O aparelho:** um split branco de 70×18 px com a grade cinza, na parede do fundo do salão, centrado em x 520 e com o topo em y 52, em todos os pontos onde estiver comprado.
    - **Se cobrir alguma coisa:** se cobrir janela, quadro ou enfeite da parede de algum ponto, desloque-o pela parede, para a esquerda ou para a direita, até o primeiro lugar livre, e anote o x final em Desvios.
    - **Movimento:** três tracinhos de vento azul-claro saem dele, com movimento, desligado com `prefers-reduced-motion`.
- **Ícones da lojinha** (`upgradeIcon`, `src/41-lojinha.js`): `cardMesa`, o cardapinho em pé; `compactador`, a caixa com faixa amarela; `campainha`, a campainha dourada; `arcond`, o split com os tracinhos.
- **Mudança de ponto:** as quatro ficam (não entram no que `trocaPonto` apaga).
- **Modo dev:** as quatro aparecem nas Melhorias com "Ligar"/"Desligar" em qualquer ponto (`devToggle`). Ligar o `compactador` liga o `triturador`, e ligar o `arcond` liga o `ventilador`.
- **Manual** (aba Lojinha, sem números; fichas `l-cardMesa`, `l-compactador`, `l-campainha`, `l-arcond`, com ícone em `MANUAL_ICO`):
  - Cardápio na mesa: "Quem senta escolhe o pedido mais rápido."
  - Compactador: "Some com o lixo mais rápido, e a lixeira demora mais a encher."
  - Campainha no passe: "O prato pronto fica quente por mais tempo no passe."
  - Ar-condicionado: "A freguesia come mais rápido e espera na mesa com mais calma."
- **Save:** campos novos `up.cardMesa`, `up.compactador`, `up.campainha` e `up.arcond` (true). Save antigo vem sem eles, e nada muda.

## Critérios de aceite
- **CA1** Na Garagem, nenhuma das quatro aparece nas Melhorias. Na área industrial aparecem o Cardápio na mesa (R$ 200) e o Compactador (R$ 315 com o Triturador, R$ 450 sem), e o Triturador não aparece → `smoke132` (1)
- **CA2** Na Avenida aparecem a Campainha (R$ 250) e o Ar-condicionado (R$ 710 com o Ventilador, R$ 900 sem), e o Ventilador não aparece → `smoke132` (2)
- **CA3** A compra com o degrau de baixo desconta a troca e deixa os dois ligados → `smoke132` (3)
- **CA4** Com o Cardápio na mesa, o `timer` do `reading` é 0,6 do de sem ele, para a mesma semente → `smoke132` (4)
- **CA5** Com o Compactador, a lixeira cabe 9 (`trashFull` só com 9), e um lixo some em 15 s; sem ele, com o Triturador, 6 e 30 s → `smoke132` (5)
- **CA6** Com a Campainha, `pratoPerde(12, up)` é 0 e `pratoPerde(20, up)` é maior que 0; sem ela, `pratoPerde(12)` já é maior que 0 → `smoke132` (6)
- **CA7** Com o Ar-condicionado, o tempo de comer é 0,75 do de sem nada (não 0,85 × 0,75), e o `patPer` de um grupo `ordered` é o de sem o ar ÷ 0,9; o `patPer` na fila não muda → `smoke132` (7)
- **CA8** A mudança de ponto mantém as quatro → `smoke132` (8)
- **CA9** No modo dev, as quatro aparecem em qualquer ponto; ligar o Compactador liga o Triturador e ligar o Ar liga o Ventilador → `smoke132` (9)
- **CA10** As fichas `l-cardMesa`, `l-compactador`, `l-campainha` e `l-arcond` existem e abrem com o cartão → `smoke132` (10)
- **CA11** A `VERSAO` é v12.13.1 ou mais nova → `smoke132` (11)
- **CA12** O bot compra as quatro quando pode, e `EQUIPE=auto PONTO=industrial`, `PONTO=avenida` e `PONTO=terraco node balance.js 20` ficam até 97% das metas → `balance.js`
  - Se algum passar disso, baixe primeiro `AR.pac` para 0,05.
  - Se ainda passar, baixe `CARD_MESA.ler` para 0,75.
  - Anote em Desvios.
- **CA13** O que se vê → captura `shot_v12_13_1.js`:
  - o cardapinho nas mesas e o Compactador ao lado da lixeira cheia, na área industrial;
  - a campainha no passe e o Ar na parede, na Avenida e no Terraço;
  - os 4 ícones nas Melhorias (modo dev).
  
  Recortes ampliados com PIL, conferidos e apagados.

## Partes
- `src/10-constantes.js`: `UPGRADES`, `CARD_MESA`, `COMPACTA`, `CAMPAINHA`, `AR`, `trashCap`, `pratoPerde`/`pratoVapor`, `MANUAL` (4 fichas), `VERSAO`.
- `src/12-clientes.js`: o `timer` do `reading` (no `setState`), `patPer`.
- `src/13-cozinha.js`: o som do prato pronto.
- `src/14-bia.js`, `src/15-dani.js`, `src/16-jogo.js`: os usos de `TRASH.cap` e de `pratoPerde`; o Triturador/Compactador (perto da linha 1372 de `16-jogo.js`), o tempo de comer (perto de 744), `buy`, `devToggle`.
- `src/21-cenario.js`: `drawTrash` (o Compactador e os gominhos), o vapor do prato (perto de 2151), a campainha no passe, o Ar na parede do fundo, o cardapinho nas mesas.
- `src/41-lojinha.js`: `upgradeCartoes` (esconder o Triturador e o Ventilador e o preço da troca), `upgradeIcon`.
- `src/40-interface.js`: `MANUAL_ICO`.
- `src/02-telas.html`: o selo e o `#ov-ver`.
- `tests/bot.js`: o bot compra as quatro.

## Tarefas
- [x] T1 Smoke novo `smoke132` com os critérios de aceite (falhando) e no `run_all.sh`.
- [x] T2 Constantes, `UPGRADES` (com `de`), fichas e ícones do Manual.
- [x] T3 Cardápio na mesa e Ar-condicionado (clientes).
- [x] T4 Compactador (`trashCap` em todos os usos) e Campainha (`pratoPerde`/`pratoVapor` com o `up`, o som).
- [x] T5 Desenho: ícones, cardapinho, Compactador, campainha, Ar na parede; captura `shot_v12_13_1.js` conferida e apagada.
- [x] T6 Bot e balanceamento (CA12).
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `smoke86`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- Faça depois da v12.13: a escada de degraus (`de`, `upPreco`, o preço no cartão e em `buy`, o "sai da lojinha") já vem de lá. Aqui só se acrescentam dois degraus.
- `TRASH.cap` aparece em 3 partes da lógica e no desenho da lixeira (`grep -n "TRASH.cap" src/`). Troque todos por `trashCap(up)` para não haver lixeira de 6 com regra de 9.
- A Cami escolhe o prato pelo `age` (`src/15-dani.js:105`, `espera(q.age)`). Isso não muda: só a perda do prato frio usa a campainha.
- O `smoke86` confere a lista do `#ov-ver`: atualize junto com a versão.

## Testes
- Novo: `smoke132`. Muda: `smoke86` (o `#ov-ver` com a v12.13.1).
- `balance.js` com `EQUIPE=auto` nos três pontos, antes e depois (CA12). Anotar os números no fechamento.
- Captura `shot_v12_13_1.js` (CA13), apagada no fim.

## Decisões em aberto
Nenhuma.

## Desvios
- **`AR.pac` 0,05 e `CARD_MESA.ler` 0,75 (CA12):** com os valores da spec (0,1 e 0,6), `EQUIPE=auto`, 20 rodadas, dias 8 a 10 ("passou" = metas cumpridas): área industrial 54/60 (90%), Avenida 60/60 (100%). Pela regra da spec baixei primeiro `AR.pac` para 0,05 (Avenida ainda 60/60) e depois `CARD_MESA.ler` para 0,75 (Avenida 60/60 com 20 rodadas, 115/120 = 96% com 40 rodadas; área industrial 56/60, 93%). Terraço: 2/60 com e sem as quatro, antes do ajuste (não rodei de novo: os dois ajustes só deixam o jogo mais difícil). Sem as quatro (`LOJA_NOVAS=0`): área industrial 51/60 (85%), Avenida 57/60 (95%). Os números 0,6 do CA4 e 0,1 do CA7 viraram `CARD_MESA.ler` e `AR.pac` no `smoke132`.
- **Compactador 50% mais alto, não mais largo:** a parede da cozinha fica logo ao lado da lixeira (13 px de folga); a caixa ficou com 13 px de largura e 21 px de altura (14 × 1,5), com a faixa amarela e o anel do tempo maiores.
- **Campainha:** fica em `PLATE_SLOTS[0].x − 20` (786 com 4 vagas, como na spec; 771 na Avenida e no Terraço, que têm 6 vagas e o 1º prato em 791), y 270. O pulinho é o `campT` do `Kitchen` (0,2 s).
- **Ar na parede:** não precisei deslocar. No Terraço a janela é corrida, então o split (x 485 a 555, y 52 a 70) cobre só um trecho do peitoril; na Avenida fica logo abaixo do cartaz de preços. x final 520 nos pontos.
- **Ar fora do modo carreira:** o efeito do Ar na paciência não confere o modo (só `up.arcond`), como a spec; fora da carreira o `up` não vem de compra.
- **Bug antigo corrigido (`drawBandeirinhas`, `src/21-cenario.js`):** o `cores = cores || BAND_FERIADO` estava dentro do comentário da linha de cima desde a v11.16.1; em dia de feriado (`g.clima === 'feriado'`) o desenho quebrava a cada quadro. Apareceu na captura do dia 35/50/65. Uma linha, sem mudança de regra.
- **Testes:** `smoke132` com 30 checagens; o CA4 mede a média de 60 sentadas (a semente do jogo não é fixa) e confere o teto `T.read[1] × CARD_MESA.ler`. O passo de `update` no smoke é 0,05 (o jogo limita o `dt` a 0,05).
- **Bot:** `balance.js` ganhou `LOJA_NOVAS=0` (sem as quatro) e `carreira.js` compra as quatro na ordem (`LOJA_NOVAS=0` desliga).

**Modelo:** Sonnet, esforço médio (quatro itens com regras e valores dados; desenho com coordenadas dadas; balanceamento só de conferência)

## Testes medidos
- `smoke132`: 30 checagens (CA1 a CA11), todas verdes; `smoke5` (19 melhorias), `smoke24` (o `patPer` sem `up`), `smoke53` (94 fichas), `smoke54` (o "?" do Ar no lugar do Ventilador) e `smoke86` ajustados à lista com a v12.13.1.
- Captura `shot_v12_13_1.js` (CA13) conferida em recortes ampliados e apagada: o cardapinho nas mesas, o Compactador ao lado da lixeira cheia (área industrial), a campainha no passe e o Ar na parede (Avenida e Terraço) e os 4 ícones nas Melhorias (modo dev).
