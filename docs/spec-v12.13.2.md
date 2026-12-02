# v12.13.2 — As melhorias novas da lanchonete no Terraço (etapa 21c)

**Situação:** entregue em 02/12
**Origem:** retorno do usuário em 30/11 (`docs/PROPOSTAS.md`); pedido de 01/12, na mesma conversa: "mais coisas, liberadas a cada nível para Bia e lanchonete [...] alternado o que recebe em mais quantidade, mas [...] todos recebam pelo menos um pouco a cada nível".

## Objetivo
No Terraço, o ponto em que a lanchonete recebe mais, chegam três melhorias novas, além da Louça fina que já existe:
- o Lava-louças;
- a Iluminação de jantar;
- a Climatização central, o degrau acima do Ar-condicionado.

A Bia recebe ali o Uniforme de gala (v12.13).

## Fora do escopo
- As melhorias da Bia: `docs/spec-v12.13.md` (21a).
- As da lanchonete na área industrial e na Avenida: `docs/spec-v12.13.1.md` (21b), feita antes desta.
- O Gerador (com a queda de luz): o usuário não escolheu.

## Regras (decisões tomadas)
- **Três melhorias novas em `UPGRADES`** (`src/10-constantes.js`), no grupo da lanchonete, todas com `nivel:4` (só no Terraço; o modo dev mostra em qualquer ponto):
  - `{ id:'lavaLoucas', name:'Lava-louças', cost:1200, nivel:4 }`;
  - `{ id:'luzJantar', name:'Iluminação de jantar', cost:1000, nivel:4 }`;
  - `{ id:'clima', name:'Climatização central', cost:2000, de:['arcond', 'ventilador'], nivel:4 }`.
- **Escada de degraus** (a da v12.13, sem código novo):
  - **Climatização central:** custa R$ 1.325 com o Ar-condicionado (2000 menos 3/4 de 900), R$ 1.810 só com o Ventilador (2000 menos 3/4 de 250, arredondado para baixo de 5 em 5) e R$ 2.000 sem nenhum.
  - **Ar-condicionado:** no Terraço sai da lojinha.
- **Lava-louças:**
  - **Efeito:** com `up.lavaLoucas`, a pia lava sozinha 1 pilha a cada `LAVA.seg` segundos, enquanto houver louça nela (`kitchen.sinkN > 0`), com `const LAVA = { seg:10 }`.
  - **No código:** no modelo do Tonhão com aumento (`src/13-cozinha.js`, o `washT` perto da linha 127), um relógio próprio (`lavaT`) chama `game.washPiles(1)`. O texto "Lava-louças!" aparece em `PAL.faixa`, perto da pia, com o `Sfx.wash()`.
  - **Junto com os outros:** soma com quem estiver lavando (a Bia, a equipe e o Tonhão seguem iguais).
- **Iluminação de jantar:**
  - **Paciência:** nas mesas (fora da fila), a paciência cai 10% mais devagar, com `const LUZ = { pac:0.1 }`.
  - **Luxo:** soma `LUXO.luz = 2` pontos no Ambiente do luxo (`luxoPts`, a parcela `amb`, com o teto `LUXO.max[3]` de hoje).
- **Climatização central:** `const CLIMA = { eat:0.65, pac:0.15 }`. Com `up.clima`, o tempo de comer é multiplicado por 0,65, e a paciência nas mesas cai 15% mais devagar. Substitui o Ar e o Ventilador (não soma com eles).
- **A paciência nas mesas, somada:** em `patPer`, fora da fila, `m /= 1 - pac`, em que `pac` é a soma de:
  - o maior entre a Climatização (0,15) e o Ar (0,1, da v12.13.1);
  - mais a Iluminação (0,1).
  
  Isso fica numa função nova `pacMesa(up)`, que junta as duas partes.
- **Desenho:**
  - **Lava-louças:** uma máquina de inox (`PAL.inox`) de 34×30 px embaixo da bancada da pia, na metade esquerda do `STATIONS.sink.rect`. Tem uma luzinha: verde fixa parada e verde piscando (1 vez por segundo) enquanto lava. Sem piscar com `prefers-reduced-motion`, só acesa.
  - **Iluminação de jantar:**
    - **As luminárias:** três luminárias pendentes no salão, em x 300, 450 e 600: um fio fino `PAL.tinta` do topo (y 0) até y 40 e uma cúpula âmbar (`#E8A33D`) de 16 px de largura.
    - **O halo:** embaixo de cada uma, um halo radial âmbar com alpha 0,18 e raio de 60 px, desenhado por baixo das pessoas.
  - **Climatização central:**
    - **O painel:** no lugar do split do Ar (a v12.13.1), um painel branco comprido de 120×14 px com frisos cinza, centrado no mesmo x do split, com o topo em y 54.
    - **O vento:** três tracinhos de vento azul-claro, como os do Ar, sem movimento com `prefers-reduced-motion`.
    - **Junto com o Ar:** com a Climatização, o split do Ar não é desenhado.
- **Ícones da lojinha** (`upgradeIcon`, `src/41-lojinha.js`): `lavaLoucas`, a máquina com a luzinha verde; `luzJantar`, uma luminária pendente âmbar; `clima`, o painel comprido com os tracinhos.
- **Mudança de ponto:** as três ficam (não entram no que `trocaPonto` apaga).
- **Modo dev:** as três aparecem nas Melhorias com "Ligar"/"Desligar" em qualquer ponto (`devToggle`). Ligar a `clima` liga o `arcond` e o `ventilador`.
- **Manual** (aba Lojinha, sem números; fichas `l-lavaLoucas`, `l-luzJantar`, `l-clima`, com ícone em `MANUAL_ICO`):
  - Lava-louças: "A louça deixada na pia se lava sozinha, aos poucos."
  - Iluminação de jantar: "Luz baixa e quente: a freguesia espera na mesa com mais calma, e o salão fica mais bonito."
  - Climatização central: "A freguesia come ainda mais rápido e espera na mesa com mais calma."
- **Save:** campos novos `up.lavaLoucas`, `up.luzJantar` e `up.clima` (true). Save antigo vem sem eles, e nada muda.

## Critérios de aceite
- **CA1** Na Avenida, nenhuma das três aparece nas Melhorias. No Terraço → `smoke133` (1):
  - aparecem as três, mais a Louça fina;
  - o Ar-condicionado não aparece;
  - a Climatização mostra "Comprar R$ 1.325" com o Ar, R$ 1.810 só com o Ventilador e R$ 2.000 sem nenhum.
- **CA2** A compra da Climatização com o Ar desconta R$ 1.325 e deixa `clima`, `arcond` e `ventilador` ligados → `smoke133` (2)
- **CA3** Com o Lava-louças e 3 pilhas na pia, sem ninguém lavando: depois de 10 s sobram 2, e depois de 30 s, 0 → `smoke133` (3)
- **CA4** Com a Climatização, o tempo de comer é 0,65 do de sem nada (com ou sem o Ar) → `smoke133` (4)
- **CA5** O `patPer` de um grupo `ordered` fica assim, em relação ao de sem nada (na fila, não muda) → `smoke133` (5):
  - ÷ 0,85 com a Climatização;
  - ÷ 0,9 com a Iluminação;
  - ÷ 0,75 com as duas;
  - ÷ 0,8 com o Ar e a Iluminação.
- **CA6** Com a Iluminação, `luxoPts(g).amb` sobe 2 (abaixo do teto) → `smoke133` (6)
- **CA7** A mudança de ponto mantém as três → `smoke133` (7)
- **CA8** No modo dev, as três aparecem em qualquer ponto; ligar a Climatização liga o Ar e o Ventilador → `smoke133` (8)
- **CA9** As fichas `l-lavaLoucas`, `l-luzJantar` e `l-clima` existem e abrem com o cartão → `smoke133` (9)
- **CA10** A `VERSAO` é v12.13.2 ou mais nova → `smoke133` (10)
- **CA11** O bot compra as três quando pode, e `EQUIPE=auto PONTO=terraco node balance.js 20` fica até 97% das metas → `balance.js`
  - Se passar, baixe primeiro `CLIMA.pac` para 0,12 e depois `LUZ.pac` para 0,05.
  - Anote em Desvios.
- **CA12** O que se vê → captura `shot_v12_13_2.js`, no Terraço:
  - as luminárias com o halo sobre as mesas;
  - o painel da Climatização na parede, sem o split;
  - o Lava-louças sob a pia, com a luz acesa;
  - os 3 ícones nas Melhorias.
  
  Recortes ampliados com PIL, conferidos e apagados.

## Partes
- `src/10-constantes.js`: `UPGRADES`, `LAVA`, `LUZ`, `CLIMA`, `LUXO.luz`, `luxoPts`, `pacMesa`, `MANUAL` (3 fichas), `VERSAO`.
- `src/12-clientes.js`: `patPer` (por `pacMesa`).
- `src/13-cozinha.js`: o relógio do Lava-louças, junto do `washT`.
- `src/16-jogo.js`: o tempo de comer (perto de 744, a ordem Climatização > Ar > Ventilador), `devToggle`.
- `src/21-cenario.js`: as luminárias e o halo, o painel no lugar do split, o Lava-louças na pia.
- `src/41-lojinha.js`: `upgradeIcon`.
- `src/40-interface.js`: `MANUAL_ICO`.
- `src/02-telas.html`: o selo e o `#ov-ver`.
- `tests/bot.js`: o bot compra as três no Terraço.

## Tarefas
- [x] T1 Smoke novo `smoke133` com os critérios de aceite (falhando) e no `run_all.sh`.
- [x] T2 Constantes, `UPGRADES` (com `de`), `LUXO.luz`, fichas e ícones do Manual.
- [x] T3 Lava-louças (cozinha), Climatização (tempo de comer) e `pacMesa` (paciência nas mesas, junto do Ar da v12.13.1).
- [x] T4 Desenho: ícones, luminárias e halo, painel da Climatização, Lava-louças; captura `shot_v12_13_2.js` conferida e apagada.
- [x] T5 Bot e balanceamento (CA11).
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `smoke86`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- Faça depois da v12.13.1: a escada de degraus (`de`, `upPreco`, o "sai da lojinha") vem da v12.13, e o Ar (o `AR.pac` em `patPer` e o split na parede), da v12.13.1. Aqui `pacMesa` junta o Ar com o resto.
- `game.washPiles(1)` (`src/16-jogo.js:606`) já devolve a pilha limpa e cuida do estoque de pratos. O Lava-louças só precisa chamá-la, como o Tonhão faz.
- O `smoke86` confere a lista do `#ov-ver`: atualize junto com a versão.

## Testes
- Novo: `smoke133`. Muda: `smoke86` (o `#ov-ver` com a v12.13.2).
- `balance.js` com `EQUIPE=auto PONTO=terraco`, antes e depois (CA11). Anotar os números no fechamento.
- Captura `shot_v12_13_2.js` (CA12), apagada no fim.

## Decisões em aberto
Nenhuma.

## Desvios
- **`CLIMA_CENTRAL`, não `CLIMA`:** a constante `CLIMA` já existe (o clima de chuva e feriado, `src/10-constantes.js`), então a nova, com os mesmos valores (`eat:0.65`, `pac:0.15`), chama-se `CLIMA_CENTRAL`.
- **CA5 com o `AR.pac` de hoje:** a spec supôs `AR.pac` 0,1 (÷ 0,8 com o Ar e a Iluminação), mas a 21b baixou para 0,05 (Desvios da v12.13.1). Mantida a regra da spec (`pacMesa`: o maior entre a Climatização e o Ar, mais a Iluminação): com o Ar e a Iluminação sai 0,05 + 0,1 = ÷ 0,85, e o `smoke133` confere por `AR.pac`.
- **CA11 (balanceamento):** `EQUIPE=auto PONTO=terraco node balance.js 20`, dias 8 a 10 ("passou" = metas cumpridas): com as três (e o resto das novas) 1/20, 0/20 e 4/20 (8%); antes (`LOJA_NOVAS=0 BIA_NOVAS=0`) 0/20 nos três. Muito abaixo de 97%, então `CLIMA_CENTRAL.pac` e `LUZ.pac` ficaram em 0,15 e 0,1. O Terraço do bot já era difícil antes.
- **Lava-louças:** a luz pisca enquanto `kitchen.sinkN > 0` (há louça na pia), não só no instante em que lava; fica em x 778, y 492 (34×30), encostando na borda de baixo da cuba. O `lavaT` zera quando a pia esvazia.
- **Halo e luminárias:** o halo tem centro em (x, 62); a cúpula fica em y 40 a 50, com a lâmpada em y 51 (as luminárias entram na ordem por y com y 44). As do Terraço (da decoração) não mudam.
- **Testes:** `smoke133` com 24 checagens; a medição do tempo de comer usa 80 sentadas (a semente não é fixa), tolerância de 0,15. `balance.js` e `carreira.js` compram as três no Terraço (`LOJA_NOVAS=0` desliga; o `balance.js` agora também compra o resto da 21b no Terraço).

**Modelo:** Sonnet, esforço médio (três itens com regras, valores e coordenadas dados; reaproveita a escada da v12.13 e o Ar da v12.13.1)

## Testes medidos
- `smoke133`: 24 checagens (CA1 a CA10), todas verdes; `smoke86` ajustado à lista com a v12.13.2 (49 linhas) e `smoke53` às 97 fichas.
- `balance.js` `EQUIPE=auto PONTO=terraco` 20 rodadas (CA11): 1/20, 0/20 e 4/20 nos dias 8 a 10 (antes 0/20 nos três).
- Captura `shot_v12_13_2.js` (CA12) conferida em recortes ampliados e apagada: as luminárias com o halo, o painel da Climatização sob o cartaz de preços (sem o split), o Lava-louças sob a pia com a luzinha acesa e os 3 ícones nas Melhorias (modo dev).
