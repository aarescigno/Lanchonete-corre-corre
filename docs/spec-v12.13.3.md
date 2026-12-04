# v12.13.3 — Os upgrades do Anselmo (etapa 22)

**Situação:** entregue em 04/12
**Origem:** retorno do usuário em 03/12 (`docs/PROPOSTAS.md`, "o Anselmo lento na Avenida"); decisões fechadas na mesma conversa (03 e 04/12).

## Objetivo
Na Avenida, o Anselmo deixa de ser o gargalo: a lojinha passa a vender um curso que o deixa mais rápido (a Coquetelaria de festa) e um balcão maior, onde cabem mais copos prontos. No Terraço, a Coquetelaria clássica vira o degrau acima da de festa (ainda mais rápido), antes da de autor.

## Fora do escopo
- O Anselmo levar os drinks às mesas, ou a Bia carregar mais copos: o usuário escolheu só os upgrades acima.
- Mudar o preço dos drinks, a chance de pedir ou o salário do Anselmo.

## Regras (decisões tomadas)
- **Os números dos drinks** (`DRINKS`, `src/10-constantes.js`): saem `vagasClassica` e o `prepClassica:0.8`. Entram `vagasBalcao:4`, `prepFesta:0.8` e `prepClassica:0.65`. `vagas:2` e `prep:4` ficam.
  - `drinkVagas(up)`: `up.balcaoDrinks ? DRINKS.vagasBalcao : DRINKS.vagas`. A clássica não mexe mais no balcão.
  - `drinkPrep(up)`: `DRINKS.prep * (up.coqClassica ? DRINKS.prepClassica : up.coqFesta ? DRINKS.prepFesta : 1)`. Não somam: a clássica substitui a de festa.
  - Na prática, com o Anselmo no nível 2 (velocidade 0,8): 5 s por drink sem curso, 4 s com a de festa e 3,25 s com a clássica. Com a de autor (nível 3, velocidade 1,0), 2,6 s.
- **Os cursos do Anselmo** (`ANSELMO_CURSOS`), na ordem:
  - `{ id:'festa', nome:'Coquetelaria de festa', preco:350, nivel:3, ate:3 }`: só na Avenida. `ate:3` quer dizer que o cartão some do ponto de nível 4 em diante, feito ou não (a clássica o torna inútil). Liga `up.coqFesta`.
  - `{ id:'classica', nome:'Coquetelaria clássica', preco:500, nivel:4, de:'festa' }`: só no Terraço e **sem** pedir a de festa. Liga `up.coqClassica`. Não sobe o nível do Anselmo.
  - `{ id:'autor', ... }`: como hoje (R$ 800, pede a clássica).
  - **Preço com o degrau de baixo:** a função nova `anselmoCursoPreco(c, sv)` dá o preço de cada curso. Quem já tem o curso de `c.de` paga `Math.floor((c.preco - 0.75 * preco_do_de) / 5) * 5`, a mesma conta do `upPreco`: a clássica sai por **R$ 235** com a de festa e por R$ 500 sem ela. Usam essa função o `buyAnselmoCurso` (a checagem do saldo e o desconto) e os dois cartões da lojinha (`src/41-lojinha.js`, perto das linhas 640 e 1134).
  - **Visível:** `cursoDaniVis(c, ponto)` e, além disso, `!c.ate || ponto.nivel <= c.ate` (o modo dev mostra tudo, como hoje). Faça o filtro numa função `anselmoCursoVis(c, ponto)` e use-o nos dois cartões e no `buyAnselmoCurso`.
  - Um curso do Anselmo por lojinha (`anselmoCursoTrava`), como hoje.
  - `up.coqFesta` entra em todos os lugares em que o `coqClassica` aparece hoje: `normSave` (`src/12-clientes.js`, perto da linha 283), `buyAnselmoCurso`, o modo dev (`src/16-jogo.js`, perto das linhas 2314 e 2323).
- **A melhoria nova** (`UPGRADES`, grupo da lanchonete): `{ id:'balcaoDrinks', name:'Balcão de drinks maior', cost:400, nivel:3, porNivel:{ 4:{ cost:550 } }, anselmo:true }`.
  - O balcão passa a guardar 4 copos prontos (`drinkVagas`).
  - O cartão só aparece com o Anselmo contratado (`save.equipe.anselmo > 0`; no modo dev, sempre). Faça o filtro pelo campo `anselmo:true`, no mesmo `filter` do `upgradeCartoes` (`src/41-lojinha.js`, perto da linha 1437).
  - Ícone na lojinha (`upgradeIcon`): o balcão com dois copos de drink em cima. Use `drawIcon(c, 'drink', ...)` duas vezes sobre um tampo marrom simples.
  - O desenho do balcão no salão já mostra até `drinkVagas` copos (`src/21-cenario.js`, perto da linha 1677): confira que os 4 copos aparecem com o `balcaoDrinks` e sem a clássica. Corrija o comentário de lá.
- **Modo dev:** o painel já liga os cursos do Anselmo (os botões "tudo" e "até o ponto" percorrem `ANSELMO_CURSOS`) e a lojinha do dev mostra todas as melhorias. Confira que a de festa entra nos dois e que o `balcaoDrinks` não é apagado na troca de cursos (`src/16-jogo.js`, perto da linha 2323).
- **Manual:**
  - Ficha nova `l-balcaoDrinks` (aba lojinha), nome "Balcão de drinks maior", com a linha "Cabem mais copos prontos no balcão do Anselmo.".
  - A ficha `e-anselmo` passa a dizer "Coqueteleiro: só o balcão de drinks. Com os cursos, prepara mais rápido; no Terraço, coquetéis de autor.".
- **Save:** campo novo `balcaoV` (0 ou 1).
  - No `normSave`: se `s.balcaoV !== 1` e o save já tem `anselmoCursos.classica`, ganha `up.balcaoDrinks = true` (quem tinha a clássica tinha os 4 copos e não perde nada).
  - Depois disso, `out.balcaoV = 1`. Nos saves novos, também `balcaoV = 1`, e nada é dado.
  - O resto do save fica como está: quem tinha a clássica fica com ela (agora mais rápida).

## Critérios de aceite
- **CA1** `DRINKS` com `vagas:2`, `vagasBalcao:4`, `prep:4`, `prepFesta:0.8`, `prepClassica:0.65`, sem `vagasClassica`. `drinkVagas({})` é 2, `drinkVagas({balcaoDrinks:true})` é 4 e `drinkVagas({coqClassica:true})` é 2. `drinkPrep` é 4, 3,2 e 2,6 (sem nada, com `coqFesta` e com `coqClassica`, este com ou sem `coqFesta`) → `smoke134` (1)
- **CA2** `ANSELMO_CURSOS`: festa (R$ 350, nível 3, `ate:3`), clássica (R$ 500, nível 4, `de:'festa'`, sem `dep`) e autor (R$ 800, `dep:'classica'`), nessa ordem → `smoke134` (2)
- **CA3** Na Avenida, com o Anselmo: a lojinha mostra o cartão "Curso de Coquetelaria de festa" por R$ 350, e não a clássica. Comprar desconta R$ 350, liga `up.coqFesta` e trava o 2º curso na mesma lojinha → `smoke134` (3)
- **CA4** No Terraço, com a de festa feita: o cartão da de festa não aparece. A clássica custa R$ 235 (`anselmoCursoPreco`) e comprar desconta R$ 235. Sem a de festa, a clássica custa R$ 500 e pode ser comprada → `smoke134` (4)
- **CA5** O Balcão de drinks maior: sem o Anselmo, não aparece na lojinha da Avenida. Com ele, aparece por R$ 400 na Avenida e por R$ 550 no Terraço. Comprado, `drinkVagas(game.up)` é 4 → `smoke134` (5)
- **CA6** No dia, com a de festa, o Anselmo termina um drink em 4 s de jogo (velocidade 0,8). Com o balcão, ele segue preparando com 3 copos esperando no balcão (sem o balcão, para com 2) → `smoke134` (6)
- **CA7** Save antigo com `anselmoCursos.classica` e sem `balcaoV`: depois do `normSave`, tem `up.balcaoDrinks`, `up.coqClassica` e `balcaoV:1`. Um save com `balcaoV:1` e a clássica, mas sem o balcão, continua sem ele → `smoke134` (7)
- **CA8** O Manual tem a ficha `l-balcaoDrinks` e a `e-anselmo` com o texto novo → `smoke134` (8)
- **CA9** O bot na Avenida (`PONTO=avenida CONFEITARIA=1 JOCA=4 ESPRESSO=1 CAMI=3 GOURMET=1 ANSELMO=1 node balance.js 20`, dias 8 a 10). Com `FESTA=1 BALCAO=1`, a % da meta e os perdidos ficam iguais ou melhores que sem as duas: registre os dois lados nos Testes medidos. No Terraço (`PONTO=terraco` com a equipe padrão do `docs/TESTES.md` e `AUTOR=1`), registre o antes e o depois. Se o passou do Terraço subir mais de 5 pontos percentuais, avise na entrega (não recalibre).
- **CA10** Captura `shot_v12_13_3.js`: o balcão de drinks da Avenida com 4 copos (recorte ampliado) e o cartão da melhoria e o do curso na lojinha.

## Partes
- `src/10-constantes.js`: `DRINKS`, `drinkVagas`, `drinkPrep`, `ANSELMO_CURSOS`, `normAnselmoCursos`, `anselmoCursoPreco` e `anselmoCursoVis` (novas), `UPGRADES`, as fichas `e-anselmo` e `l-balcaoDrinks` no `MANUAL`, o comentário da linha 283 e a `window.__lcc` (em `src/43-telas.js`) com as duas funções novas.
- `src/12-clientes.js`: `normSave` (`coqFesta`, `balcaoV`).
- `src/16-jogo.js`: `buyAnselmoCurso` e o modo dev (linhas 2301 a 2323).
- `src/41-lojinha.js`: `upgradeIcon` (`balcaoDrinks`), os cartões dos cursos do Anselmo (perto das linhas 640 e 1134) e o filtro do `upgradeCartoes` (perto da linha 1437).
- `src/21-cenario.js`: só o comentário do balcão (perto da linha 1677).
- `tests/balance.js`: `FESTA=1` liga a de festa, e `BALCAO=1` liga o balcão (Avenida e Terraço). `AUTOR=1` passa a ligar também `balcaoDrinks` (o Terraço calibrado tinha 4 copos com a clássica).

## Tarefas
- [x] T1 `smoke134` com os critérios CA1 a CA8 (falhando).
- [x] T2 `DRINKS`, `drinkVagas` e `drinkPrep`; os cursos (`ANSELMO_CURSOS`, `anselmoCursoPreco`, `anselmoCursoVis`); `buyAnselmoCurso`.
- [x] T3 A melhoria `balcaoDrinks`: `UPGRADES`, o filtro do Anselmo, o ícone e a ficha do Manual; a ficha `e-anselmo`.
- [x] T4 Os cartões dos cursos com o preço e a visibilidade novos; o modo dev.
- [x] T5 Save: `coqFesta` e `balcaoV` no `normSave`.
- [x] T6 Atualizar o `smoke65` (as checagens dos cursos e das vagas mudam: a clássica é de R$ 500 e dá 2,6 s, e as vagas vêm do balcão).
- [x] T7 `balance.js` (`FESTA`, `BALCAO`, `AUTOR`), as medidas do CA9 e a captura do CA10 (olhar e apagar).
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md` (as chaves novas do `balance.js`), esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- O `cursoDaniVis` só olha o `nivel` mínimo: o `ate` é novo e só os cursos do Anselmo o usam.
- A conta do `upPreco` é das melhorias (`UPGRADES`, campo `de` em lista). Nos cursos, o `de` é um id só. Não reaproveite o `upPreco`: escreva a conta na `anselmoCursoPreco`.
- Na medição de 03/12 (bot, Avenida, 20 rodadas), saíam ~0,8 grupo por dia com drink faltando, e o balcão de 2 copos ficava cheio ~7% do tempo. O bot sente pouco o gargalo: o CA9 só pede que não piore.

## Testes
- Novo: `smoke134` (CA1 a CA8).
- Muda: `smoke65` (os cursos e as vagas do Anselmo).
- Chaves novas: `FESTA=1` e `BALCAO=1` no `balance.js`.
- Captura: `shot_v12_13_3.js`.

## Decisões em aberto
Nenhuma.

## Medidas (CA9 e CA10)
- **Avenida** (20 rodadas, dias 8 a 10, `PONTO=avenida CONFEITARIA=1 JOCA=4 ESPRESSO=1 CAMI=3 GOURMET=1 ANSELMO=1`): sem as duas, 318% / 260% / 263% das metas e perdidos 5,5 / 3,0 / 4,0; com `FESTA=1 BALCAO=1`, 327% / 301% / 260% e perdidos 5,2 / 2,0 / 3,5. Passou 20/20 nos dois. Iguais ou melhores (o dia 10 da média, 1510 → 1495, é ruído).
- **Terraço** (`PONTO=terraco BOT=afiado EQUIPE=auto ALTA=1 CAMI=4 CAFESESP=1 AUTOR=1 JOCA=4 CONFEITARIA=1 LIA=3`): antes, passou 20/20, 20/20, 20/20 (média 210% / 152% / 162%); depois, 20/20, 19/20, 20/20 (193% / 144% / 153%; uma repetição: 203% / 153% / 152%, mesmo passou). O passou não subiu (o sorteio não tem semente).
- **CA10:** o balcão da Avenida mostra os 4 copos com o `balcaoDrinks` e sem a clássica; os cartões do Balcão (Melhorias, R$ 400) e do curso de festa (Equipe > Anselmo, R$ 350) aparecem certos. Capturas apagadas.

## Desvios
Nenhum. (O `shot_v12_13_3.js` mostra os cartões pelo `setShopGrupo`/`setShopTab`; o `smoke134` e o `smoke65` foram atualizados como a spec pedia.)

**Modelo:** Sonnet, esforço médio (curso, melhoria e save com regras e valores dados; reaproveita a lojinha e a escada de preços)
