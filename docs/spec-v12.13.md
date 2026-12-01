# v12.13 — As melhorias novas da Bia (etapa 21a)

**Situação:** entregue em 01/12
**Origem:** retorno do usuário em 30/11 (`docs/PROPOSTAS.md`, "melhorias da Bia e da lanchonete nos pontos altos"); entrevista de 01/12.

## Objetivo
A Bia volta a ganhar coisas depois da Garagem. Na área industrial ela ganha as Luvas de borracha. Na Avenida, o ponto em que ela recebe mais, ganha a Bandeja grande, o Tênis de amortecimento e a Pochete. No Terraço ganha o Uniforme de gala. O jogador sente que ela cresce junto com o ponto, e cada item aparece desenhado nela.

## Fora do escopo
- As melhorias da lanchonete: área industrial e Avenida em `docs/spec-v12.13.1.md` (21b); Terraço em `docs/spec-v12.13.2.md` (21c).
- Livrinho acima do Sudoku (o Bloquinho de anotações): o usuário não escolheu.

## Regras (decisões tomadas)
- **A alternância** (pedido do usuário em 01/12): a cada ponto, a Bia e a lanchonete recebem ao menos um item novo, e o lado que recebe mais alterna.

  | Ponto | Bia | Lanchonete |
  |---|---|---|
  | Área industrial | 1 | 2 (mais) |
  | Avenida | 3 (mais) | 2 |
  | Terraço | 1 | 3 novos, mais a Louça fina (mais) |
- **Cinco melhorias novas em `UPGRADES`** (`src/10-constantes.js`), no grupo da Bia. `BIA_IDS` ganha `'luvas'`, `'bandejaG'`, `'amortece'`, `'pochete'` e `'gala'`. O campo `nivel` (o mesmo da Louça fina) faz cada uma aparecer só do ponto desse nível em diante, e o modo dev mostra todas:
  - `{ id:'luvas', name:'Luvas de borracha', cost:180, nivel:2 }` (da área industrial em diante);
  - `{ id:'bandejaG', name:'Bandeja grande', cost:600, de:['bandeja'], nivel:3 }` (da Avenida em diante);
  - `{ id:'amortece', name:'Tênis de amortecimento', cost:900, de:['corrida', 'tenis'], nivel:3 }` (da Avenida em diante);
  - `{ id:'pochete', name:'Pochete', cost:450, nivel:3 }` (da Avenida em diante);
  - `{ id:'gala', name:'Uniforme de gala', cost:1500, nivel:4 }` (só no Terraço).
- **A escada de degraus** (regra geral, que a 21b e a 21c reaproveitam):
  - **O campo `de`:** lista os degraus de baixo, do mais alto para o mais baixo.
  - **O preço:** `upPreco(u, up)` (função nova em `src/10-constantes.js`) é o `cost` menos 3/4 do `cost` do degrau mais alto de `de` que o jogador já tem, arredondado para baixo de 5 em 5. Sem nenhum degrau, é o `cost`.
  - **Ao comprar:** o jogador fica com o degrau novo e todos os de baixo ligados.
  - **Sai da lojinha:** um item não é mais vendido no ponto em que um degrau acima dele já é vendido (o `nivel` do de cima chegou). Isso vale também para o que tem `req`, como o Tênis de corrida. O modo dev mostra todos.
  - **Os números desta versão:**
    - Bandeja grande: R$ 435 com a Bandeja;
    - Tênis de amortecimento: R$ 635 com o de corrida, R$ 785 só com os Tênis novos;
    - sem nenhum degrau, o preço cheio.
- **Luvas de borracha:** quando a Bia lava na pia, cada pilha leva `WASH.perPile × LUVAS.lava` segundos, com `const LUVAS = { lava:0.6 }`. O `WASH.base` não muda. Também valem no laço do `update` que conta as pilhas lavadas (`src/14-bia.js`, perto da linha 184), para a conta bater. Só a Bia ganha: a Dani, o Joca e o Tonhão lavam como hoje.
- **Bandeja grande** (o degrau acima da Bandeja, pela regra "preço maior, benefício maior"):
  - **Capacidade:** com `up.bandejaG`, a bandeja leva, sem louça, até 4 bebidas só de bebida, ou até 3 itens com prato (3 pratos, 2 pratos e 1 bebida, 1 prato e 2 bebidas). Com louça, até 3 pilhas, e nunca louça junto de limpo.
  - **No código:** `trayOk(items, grande)` passa a ser `(d === 0 && k <= 4) || d + k <= 3`, e `s <= 3` com louça. A Bandeja comum fica como hoje.
  - **Comanda:** a mão das comandas segue igual.
  - **Preço e lojinha:** pela escada de degraus, R$ 435 com a Bandeja (600 menos 3/4 de 220), R$ 600 sem ela. Do nível 3 em diante, a Bandeja comum sai da lojinha. Comprada a grande, ela fica como "Já comprado".
  - **Botão:** "Comprar R$ 435" na troca e "Comprar R$ 600" sem a bandeja. O cartão segue só com nome, preço e "?".
- **Tênis de amortecimento:**
  - **Velocidade:** `BIA_SPEED.amortece = 1.3` (o de corrida é 1,2). O getter `speed` de `src/14-bia.js` usa o maior degrau que ela tem.
  - **Lojinha:** do nível 3 em diante, os Tênis novos e os de corrida saem da lojinha.
  - **Desenho:** os tênis da Bia ficam brancos com uma faixa verde-água (`#3FB8A8`) nos pontos em que ela os tem.
- **Pochete:**
  - **Efeito:** com `up.pochete`, as comandas vão na pochete e não ocupam mão. Os outros itens seguem a regra de quando não há comanda: com bandeja, a bandeja e a mão livre (1 item); sem bandeja, as duas mãos (1 item cada). O limite de comandas continua o número de bocas da cozinha.
  - **No código:** `handLayout(items, tray, maxTickets, pochete)`. Com `pochete`, ela devolve `[bandeja ou 1ª mão, outra mão, comandas]`, com a 3ª lista sendo a pochete. Sem a pochete, devolve o mesmo de hoje (2 listas). O getter `layout` passa `this.g.up.pochete`.
  - **HUD das mãos** (`src/22-salao-hud.js`): com a pochete, um terceiro quadrinho menor, "POCHETE", mostra as comandas.
  - **Desenho:** uma pochete vinho (`#7A2E3B`) na cintura da Bia, de lado, por cima do avental, em todas as roupas.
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
  - `amortece`: o tênis branco com a faixa verde-água;
  - `pochete`: a pochete vinho;
  - `gala`: a gravata-borboleta vinho.
- **Mudança de ponto:** as cinco ficam com a Bia ao mudar (não entram no que `trocaPonto` apaga).
- **Modo dev:** as cinco aparecem na seção Bia com "Ligar"/"Desligar" (`devToggle`, como as outras), em qualquer ponto. Ligar um item com `de` liga também os degraus de baixo.
- **Manual** (aba Lojinha, sem números; fichas `l-luvas`, `l-bandejaG`, `l-amortece`, `l-pochete`, `l-gala`, com ícone em `MANUAL_ICO`):
  - Luvas de borracha: "A Bia lava a louça mais rápido."
  - Bandeja grande: "A Bia leva ainda mais coisas de uma vez."
  - Tênis de amortecimento: "A Bia anda ainda mais rápido."
  - Pochete: "As comandas vão na pochete, e as mãos da Bia ficam livres."
  - Uniforme de gala: "A mesa VIP atendida pela Bia sai mais feliz e deixa mais gorjeta."
  - Cada ficha abre com o cartão, como as outras (`manualVer('l-' + id)`).
- **Resumo do Caixa:** a linha "com a bandeja, leva mais" (`src/10-constantes.js`, linha 2404) vira "com a bandeja grande, leva ainda mais" quando há `up.bandejaG`.
- **Save:** campos novos `up.luvas`, `up.bandejaG`, `up.amortece`, `up.pochete` e `up.gala` (true). Save antigo vem sem eles, e nada muda.

## Critérios de aceite
- **CA1** Na Garagem (nível 1), a seção Bia não mostra Luvas, Bandeja grande nem Uniforme de gala; na área industrial mostra as Luvas por R$ 180 → `smoke131` (1)
- **CA2** Com as Luvas, uma lavagem de 2 pilhas pela Bia dura `WASH.base + 2 × WASH.perPile × 0,6`; sem elas, `WASH.base + 2 × WASH.perPile` → `smoke131` (2)
- **CA3** As Luvas não mudam o tempo de lavar da Dani → `smoke131` (3)
- **CA4** Na Avenida, com a Bandeja, o cartão mostra "Bandeja grande" com "Comprar R$ 435" e não mostra a Bandeja comum; sem a Bandeja, "Comprar R$ 600" → `smoke131` (4)
- **CA5** A compra da grande desconta R$ 435 (troca) e deixa `up.bandeja` e `up.bandejaG` ligados → `smoke131` (5)
- **CA6** Com a grande, `handLayout` aceita 3 pratos, 2 pratos e 1 bebida, 4 bebidas e 3 pilhas de louça; recusa 4 pratos, 5 bebidas e louça junto de prato. Com a comum, os limites de hoje → `smoke131` (6)
- **CA7** No Terraço, mesa VIP da Bia com o Uniforme: anotar o pedido dá 1 coração a mais que sem o uniforme, e a gorjeta da conta fica 5% do valor acima → `smoke131` (7)
- **CA8** Mesa VIP marcada como da Cami (modo mesas) ou mesa não VIP: o uniforme não dá nada → `smoke131` (8)
- **CA9** A mudança de ponto mantém `luvas`, `bandejaG`, `amortece`, `pochete` e `gala` → `smoke131` (9)
- **CA10** No modo dev, as cinco aparecem em qualquer ponto com "Ligar"; ligar a `bandejaG` liga a `bandeja`, e ligar o `amortece` liga o `corrida` e o `tenis` → `smoke131` (10)
- **CA11** As fichas `l-luvas`, `l-bandejaG`, `l-amortece`, `l-pochete` e `l-gala` existem no `MANUAL` e se abrem ao ver o cartão → `smoke131` (11)
- **CA12** A `VERSAO` é v12.13 ou mais nova → `smoke131` (12)
- **CA13** Tênis de amortecimento na Avenida → `smoke131` (13):
  - com os de corrida, o cartão mostra "Comprar R$ 635", e só com os Tênis novos, R$ 785;
  - os Tênis novos e os de corrida não aparecem;
  - com o amortecimento, a velocidade da Bia é `BIA_SPEED.base × 1,3`.
- **CA14** Com a Pochete, `handLayout` aceita 3 comandas, mais a bandeja com 2 pratos, mais 1 item na mão livre, e põe as comandas na 3ª lista. Sem a Pochete, a mesma mão recusa → `smoke131` (14)
- **CA15** `upPreco` dá 435, 635, 785 e o `cost` nos casos acima e sem nenhum degrau → `smoke131` (15)
- **CA16** O bot compra as cinco quando pode, e `EQUIPE=auto PONTO=avenida node balance.js 20` e `EQUIPE=auto PONTO=terraco node balance.js 20` ficam até 97% das metas → `balance.js`
  - Se o Terraço passar disso, baixe `GALA.gorjeta` para 0.
  - Se a Avenida passar, baixe primeiro `BIA_SPEED.amortece` para 1,25 e depois as bebidas da grande de 4 para 3.
  - Anote em Desvios.
- **CA17** O que se vê → captura `shot_v12_13.js`:
  - a bandeja larga na mão da Bia, com 3 pratos, na Avenida, com a pochete e os tênis novos;
  - o HUD das mãos com o quadrinho "POCHETE";
  - as luvas amarelas na pia, na área industrial;
  - a gravata-borboleta no Terraço;
  - os 5 ícones na seção Bia (modo dev).
  
  Recortes ampliados com PIL, conferidos e apagados.

## Partes
- `src/10-constantes.js`: `UPGRADES`, `BIA_IDS`, `BIA_SPEED`, `LUVAS`, `GALA` e `upPreco` novos, `MANUAL` (3 fichas), a linha do resumo (perto de 2404), `VERSAO`.
- `src/14-bia.js`: `trayOk`/`handLayout` (os parâmetros `grande` e `pochete`), `layout`, `speed`, `duration` (`sink`), o laço das pilhas em `update`, a anotação do pedido (verbo `take`) para o uniforme.
- `src/16-jogo.js`: a linha da gorjeta (perto de 689), `buy` (o preço por `upPreco` e os degraus de baixo ligados), `devToggle`. Confira com `grep -n "layout(" src/` quem mais lê o resultado de `handLayout` (a Bia ao pegar e entregar, o HUD, o desenho), para a 3ª lista não quebrar ninguém.
- `src/41-lojinha.js`: `upgradeCartoes` (sair da lojinha pela escada e o preço por `upPreco`), `upgradeIcon`.
- `src/40-interface.js`: `MANUAL_ICO`.
- `src/20-desenho-base.js` (`drawBia`: a gravata, as luvas, a pochete e os tênis), `src/23-render.js` (a bandeja larga), `src/22-salao-hud.js` (o título do HUD das mãos).
- `src/02-telas.html`: o selo e o `#ov-ver`.
- `tests/bot.js`: o bot compra as cinco (as Luvas na área industrial, a grande, o amortecimento e a pochete na Avenida, o uniforme no Terraço) como as outras melhorias da Bia.

## Tarefas
- [x] T1 Smoke novo `smoke131` com os critérios de aceite (falhando) e no `run_all.sh`.
- [x] T2 Constantes, `UPGRADES`, `BIA_IDS`, fichas do Manual e ícones do Manual.
- [x] T3 A escada de degraus (`upPreco`, `buy`, sair da lojinha), as Luvas (tempo da pia da Bia), a Bandeja grande (`trayOk`) e o Tênis de amortecimento.
- [x] T3b A Pochete (`handLayout` com a 3ª lista, os usos do layout, o HUD).
- [x] T4 O Uniforme de gala (coração na anotação, gorjeta na conta).
- [x] T5 Desenho: ícones, bandeja larga, luvas amarelas, gravata-borboleta, pochete, tênis e o HUD; captura `shot_v12_13.js` conferida e apagada.
- [x] T6 Bot e balanceamento (CA16).
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `smoke86`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- A Louça fina já usa o campo `nivel` em `UPGRADES` e o filtro em `upgradeCartoes`. As Luvas, a Pochete e o Uniforme só precisam dele. A escada (`de`, `upPreco`) é a novidade, e a 21b e a 21c vão reaproveitá-la: deixe-a genérica.
- `upgradeCartoes` esconde o item que tem `req` apontando para ele quando já foi comprado (é assim que os Tênis novos somem). Não dê `req` aos degraus novos: eles devem ser compráveis sem os de baixo.
- O tempo de lavar da Dani está em `src/15-dani.js:184` (`WASH.perPile / this.spec.speed`). Não mexa nele.
- O `smoke86` confere a lista do `#ov-ver`: atualize junto com a versão.

## Testes
- Novo: `smoke131`. Muda: `smoke86` (o `#ov-ver` com a v12.13).
- `balance.js` com `EQUIPE=auto` na Avenida e no Terraço, antes e depois (CA16). Anotar os dois números no fechamento.
- Captura `shot_v12_13.js` (CA17), apagada no fim.

## Decisões em aberto
Nenhuma.

## Desvios
- **CA6 pelo `trayOk`:** os limites da bandeja (3 pratos, 4 bebidas, 3 pilhas; a recusa de 4 pratos, 5 bebidas e louça junto de prato) são conferidos no `trayOk`, não no `handLayout`: o `handLayout` ainda aceita 1 item a mais na mão livre (como já era com a Bandeja comum: 3 pratos = 2 na bandeja e 1 na mão). O smoke também confere que os 3 pratos vão todos na bandeja grande.
- **`tray` aceita `'grande'`:** a assinatura de `handLayout` ficou `(items, tray, maxTickets, pochete)` como na spec, mas o parâmetro `tray` vale `false`, `true` ou `'grande'` (a Bandeja grande); `Waitress.tray` devolve `'grande'` com `up.bandejaG` (truthy, o HUD, o desenho e o bot seguem como antes).
- **`buy` recusa o que a lojinha não vende:** `buy(id)` devolve `false` para um item que já saiu da lojinha pela escada (`upSai`), como a Bandeja comum na Avenida. O `carreira.js` só compra o que o ponto vende.
- **Desligar no modo dev não cascateia pela escada:** ligar a `bandejaG` liga a `bandeja` e ligar o `amortece` liga o `corrida` e o `tenis`; desligar um degrau de baixo não desliga o de cima (só o `req` antigo, `tenis` → `corrida`, segue).
- **Comandas na Pochete fora do desenho das mãos:** a 3ª lista do `handLayout` aparece só no quadrinho "POCHETE" do HUD; na Bia, as mãos desenham só as duas primeiras listas.
- **Manual:** são 5 fichas novas (a spec dizia "3 fichas" na lista de partes); o `smoke53` agora espera 90 fichas e o `smoke5`, 15 melhorias.
- **HUD:** com a grande, o título ("BANDEJA GRANDE · MÃO") fica em 9 px e as pétalas da Rosa recuam 7 px para não encostar nele.
- **Balanceamento (CA16, `EQUIPE=auto`, 20 rodadas, dias 8 a 10; "passou" = metas cumpridas):** Avenida, sem as cinco (`BIA_NOVAS=0`) 46/60 (77%), com elas 56/60 (93%); Terraço, sem 0/60, com 4/60 (7%). Os dois ficam abaixo de 97%: nenhum ajuste (`GALA.gorjeta`, `BIA_SPEED.amortece` e as bebidas da grande ficaram como na spec).

## Testes medidos
- `smoke131`: 35 checagens (CA1 a CA15), todas verdes; `smoke5`, `smoke15`, `smoke53` e `smoke86` ajustados à nova contagem e à `VERSAO` v12.13.
- Captura `shot_v12_13.js` (CA17) conferida em recortes ampliados e apagada: a bandeja larga com 3 pratos, a pochete e os tênis verde-água na Avenida; o HUD com "BANDEJA GRANDE · MÃO" e o quadrinho "POCHETE"; as luvas amarelas na pia (área industrial); a gravata-borboleta no Terraço; os 5 ícones na seção Bia (modo dev).

**Modelo:** Sonnet, esforço alto (cinco itens com regras e valores dados, mas a Pochete mexe na regra das mãos, que muitas partes usam)
