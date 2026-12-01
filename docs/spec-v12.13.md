# v12.13 — As melhorias novas da Bia (etapa 21a)

**Situação:** aprovada (01/12)
**Origem:** retorno do usuário em 30/11 (`docs/PROPOSTAS.md`, "melhorias da Bia e da lanchonete nos pontos altos"); entrevista de 01/12.

## Objetivo
A Bia volta a ganhar coisas depois da Garagem. Na área industrial ela ganha as Luvas de borracha, na Avenida a Bandeja grande e no Terraço o Uniforme de gala. O jogador sente que ela cresce junto com o ponto, e cada item aparece desenhado nela.

## Fora do escopo
- As melhorias da lanchonete (Ar-condicionado, Compactador, Cardápio na mesa, Campainha no passe): `docs/spec-v12.13.1.md` (21b).
- Tênis acima do de corrida e livrinho acima do Sudoku: o usuário não escolheu.

## Regras (decisões tomadas)
- **Três melhorias novas em `UPGRADES`** (`src/10-constantes.js`), no grupo da Bia (`BIA_IDS` ganha `'luvas'`, `'bandejaG'` e `'gala'`). O campo `nivel` (o mesmo da Louça fina) faz cada uma aparecer só do ponto desse nível em diante, e o modo dev mostra todas:
  - `{ id:'luvas', name:'Luvas de borracha', cost:180, nivel:2 }` (da área industrial em diante);
  - `{ id:'bandejaG', name:'Bandeja grande', cost:600, troca:435, nivel:3 }` (da Avenida em diante);
  - `{ id:'gala', name:'Uniforme de gala', cost:1500, nivel:4 }` (só no Terraço).
- **Luvas de borracha:** quando a Bia lava na pia, cada pilha leva `WASH.perPile × LUVAS.lava` segundos, com `const LUVAS = { lava:0.6 }`. O `WASH.base` não muda. Também valem no laço do `update` que conta as pilhas lavadas (`src/14-bia.js`, perto da linha 184), para a conta bater. Só a Bia ganha: a Dani, o Joca e o Tonhão lavam como hoje.
- **Bandeja grande** (o degrau acima da Bandeja, pela regra "preço maior, benefício maior"):
  - **Capacidade:** com `up.bandejaG`, a bandeja leva, sem louça, até 4 bebidas só de bebida, ou até 3 itens com prato (3 pratos, 2 pratos e 1 bebida, 1 prato e 2 bebidas). Com louça, até 3 pilhas, e nunca louça junto de limpo.
  - **No código:** `trayOk(items, grande)` passa a ser `(d === 0 && k <= 4) || d + k <= 3`, e `s <= 3` com louça. A Bandeja comum fica como hoje.
  - **Comanda:** a mão das comandas segue igual.
  - **Preço:** quem já tem a Bandeja paga a troca, R$ 435 (600 menos 3/4 de 220). Quem não tem paga R$ 600 e ganha as duas (`up.bandeja` e `up.bandejaG`).
  - **Lojinha:** do nível 3 em diante, a Bandeja comum não é mais vendida e sai da lojinha (o cartão mostra só a Bandeja grande). Comprada a grande, ela fica como "Já comprado".
  - **Botão:** "Comprar R$ 435" na troca e "Comprar R$ 600" sem a bandeja. O cartão segue só com nome, preço e "?".
- **Uniforme de gala:**
  - **Quando vale:** só na carreira, em mesa de grupo VIP (`grp.vip`, inclui o exigente) que não está marcada como da Cami (`!t.cami`, ou a Cami fora do modo mesas).
  - **O que dá:** quando a Bia anota o pedido, o grupo ganha 1 coração (`grp.gain(GALA.coracao)`). Na conta, a gorjeta ganha mais `GALA.gorjeta`, somada às outras parcelas da linha da gorjeta em `src/16-jogo.js` (perto da linha 689).
  - **Valores e marca:** `const GALA = { coracao:1, gorjeta:0.05 }`. O grupo guarda `grp.gala = true` ao ganhar, para a conta saber.
  - **Desenho:** com `up.gala` e no Terraço (roupa 4), a Bia ganha uma gravata-borboleta vinho no colarinho, por cima do colete com a rosa (`drawBia`, `src/20-desenho-base.js`). Nos outros pontos o uniforme não aparece.
- **Desenho na partida:**
  - **Bandeja grande:** com `up.bandejaG`, a bandeja na mão da Bia (`src/23-render.js`, a elipse da linha 111) fica 30% mais larga. No HUD das mãos (`src/22-salao-hud.js`, linha 553 em diante), o título vira "BANDEJA GRANDE · MÃO".
  - **Luvas:** com `up.luvas`, enquanto a Bia lava (ação `sink` com `wash > 0`), as mãos dela aparecem amarelas (`#F2C84B`), como luvas de borracha.
- **Ícones da lojinha** (`upgradeIcon` em `src/41-lojinha.js`):
  - `luvas`: um par de luvas amarelas;
  - `bandejaG`: a bandeja de inox, maior, com 3 pratinhos;
  - `gala`: a gravata-borboleta vinho.
- **Mudança de ponto:** as três ficam com a Bia ao mudar (não entram no que `trocaPonto` apaga).
- **Modo dev:** as três aparecem na seção Bia com "Ligar"/"Desligar" (`devToggle`, como as outras), em qualquer ponto. Ligar a `bandejaG` também liga a `bandeja`.
- **Manual** (aba Lojinha, sem números; fichas `l-luvas`, `l-bandejaG`, `l-gala`, com ícone em `MANUAL_ICO`):
  - Luvas de borracha: "A Bia lava a louça mais rápido."
  - Bandeja grande: "A Bia leva ainda mais coisas de uma vez."
  - Uniforme de gala: "A mesa VIP atendida pela Bia sai mais feliz e deixa mais gorjeta."
  - Cada ficha abre com o cartão, como as outras (`manualVer('l-' + id)`).
- **Resumo do Caixa:** a linha "com a bandeja, leva mais" (`src/10-constantes.js`, linha 2404) vira "com a bandeja grande, leva ainda mais" quando há `up.bandejaG`.
- **Save:** campos novos `up.luvas`, `up.bandejaG` e `up.gala` (true). Save antigo vem sem eles, e nada muda.

## Critérios de aceite
- **CA1** Na Garagem (nível 1), a seção Bia não mostra Luvas, Bandeja grande nem Uniforme de gala; na área industrial mostra as Luvas por R$ 180 → `smoke131` (1)
- **CA2** Com as Luvas, uma lavagem de 2 pilhas pela Bia dura `WASH.base + 2 × WASH.perPile × 0,6`; sem elas, `WASH.base + 2 × WASH.perPile` → `smoke131` (2)
- **CA3** As Luvas não mudam o tempo de lavar da Dani → `smoke131` (3)
- **CA4** Na Avenida, com a Bandeja, o cartão mostra "Bandeja grande" com "Comprar R$ 435" e não mostra a Bandeja comum; sem a Bandeja, "Comprar R$ 600" → `smoke131` (4)
- **CA5** A compra da grande desconta R$ 435 (troca) e deixa `up.bandeja` e `up.bandejaG` ligados → `smoke131` (5)
- **CA6** Com a grande, `handLayout` aceita 3 pratos, 2 pratos e 1 bebida, 4 bebidas e 3 pilhas de louça; recusa 4 pratos, 5 bebidas e louça junto de prato. Com a comum, os limites de hoje → `smoke131` (6)
- **CA7** No Terraço, mesa VIP da Bia com o Uniforme: anotar o pedido dá 1 coração a mais que sem o uniforme, e a gorjeta da conta fica 5% do valor acima → `smoke131` (7)
- **CA8** Mesa VIP marcada como da Cami (modo mesas) ou mesa não VIP: o uniforme não dá nada → `smoke131` (8)
- **CA9** A mudança de ponto mantém `luvas`, `bandejaG` e `gala` → `smoke131` (9)
- **CA10** No modo dev, as três aparecem em qualquer ponto com "Ligar" e a `bandejaG` ligada liga a `bandeja` → `smoke131` (10)
- **CA11** As fichas `l-luvas`, `l-bandejaG` e `l-gala` existem no `MANUAL` e se abrem ao ver o cartão → `smoke131` (11)
- **CA12** A `VERSAO` é v12.13 ou mais nova → `smoke131` (12)
- **CA13** O bot compra as três quando pode, e `EQUIPE=auto PONTO=avenida node balance.js 20` e `EQUIPE=auto PONTO=terraco node balance.js 20` ficam até 97% das metas. Se o Terraço passar disso, baixe `GALA.gorjeta` para 0. Se a Avenida passar, baixe as bebidas da grande de 4 para 3 e anote em Desvios → `balance.js`
- **CA14** O que se vê → captura `shot_v12_13.js`:
  - a bandeja larga na mão da Bia, com 3 pratos, na Avenida;
  - as luvas amarelas na pia, na área industrial;
  - a gravata-borboleta no Terraço;
  - os 3 ícones na seção Bia (modo dev).
  
  Recortes ampliados com PIL, conferidos e apagados.

## Partes
- `src/10-constantes.js`: `UPGRADES`, `BIA_IDS`, `LUVAS` e `GALA` novos, `MANUAL` (3 fichas), a linha do resumo (perto de 2404), `VERSAO`.
- `src/14-bia.js`: `trayOk`/`handLayout` (o parâmetro `grande`), `layout`, `duration` (`sink`), o laço das pilhas em `update`, a anotação do pedido (verbo `take`) para o uniforme.
- `src/16-jogo.js`: a linha da gorjeta (perto de 689), `buy` (a troca da `bandejaG`), `devToggle`.
- `src/41-lojinha.js`: `upgradeCartoes` (esconder a Bandeja comum do nível 3 em diante e o preço da troca), `upgradeIcon`.
- `src/40-interface.js`: `MANUAL_ICO`.
- `src/20-desenho-base.js` (`drawBia`: a gravata e as luvas), `src/23-render.js` (a bandeja larga), `src/22-salao-hud.js` (o título do HUD das mãos).
- `src/02-telas.html`: o selo e o `#ov-ver`.
- `tests/bot.js`: o bot compra as três (as Luvas na área industrial, a grande na Avenida e o uniforme no Terraço) como as outras melhorias da Bia.

## Tarefas
- [ ] T1 Smoke novo `smoke131` com os critérios de aceite (falhando) e no `run_all.sh`.
- [ ] T2 Constantes, `UPGRADES`, `BIA_IDS`, fichas do Manual e ícones do Manual.
- [ ] T3 As Luvas (tempo da pia da Bia) e a Bandeja grande (`trayOk`, a troca em `buy`, o cartão na lojinha).
- [ ] T4 O Uniforme de gala (coração na anotação, gorjeta na conta).
- [ ] T5 Desenho: ícones, bandeja larga, luvas amarelas, gravata-borboleta e o título do HUD; captura `shot_v12_13.js` conferida e apagada.
- [ ] T6 Bot e balanceamento (CA13).
- [ ] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `smoke86`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- A Louça fina já usa o campo `nivel` em `UPGRADES` e o filtro em `upgradeCartoes`. As Luvas e o Uniforme só precisam dele. A troca é a novidade, e segue o modelo do banquinho (`INDUSTRIAL.assento.banco.troca`).
- `upgradeCartoes` esconde o item que tem `req` apontando para ele quando já foi comprado (é assim que os Tênis novos somem). Não dê `req:'bandeja'` à grande: ela deve ser comprável sem a comum. Esconda a comum pelo nível.
- O tempo de lavar da Dani está em `src/15-dani.js:184` (`WASH.perPile / this.spec.speed`). Não mexa nele.
- O `smoke86` confere a lista do `#ov-ver`: atualize junto com a versão.

## Testes
- Novo: `smoke131`. Muda: `smoke86` (o `#ov-ver` com a v12.13).
- `balance.js` com `EQUIPE=auto` na Avenida e no Terraço, antes e depois (CA13). Anotar os dois números no fechamento.
- Captura `shot_v12_13.js` (CA14), apagada no fim.

## Decisões em aberto
Nenhuma.

## Desvios
(no fechamento)

**Modelo:** Sonnet, esforço médio (três itens com regras e valores dados; desenho pequeno; balanceamento só de conferência)
