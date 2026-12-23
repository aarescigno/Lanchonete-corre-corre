# v12.13.4 — Pernas, clientes marcantes e o "?" que nunca abre trancado (etapa 23a)

**Situação:** entregue em 23/12
**Origem:** retorno do usuário em 23/12 (`docs/PROPOSTAS.md`, "o Terraço, as explicações e os clientes marcantes"); decisões fechadas na mesma conversa.

## Objetivo
Quem está sentado tem pernas. Quando o Bráulio ou o crítico da Noite da estrela chegam, o jogador percebe na hora e os acha no salão. A pista do crítico disfarçado fica mais fácil de ver. O "?" da lojinha sempre mostra a explicação.

## Fora do escopo
- As fichas por item (Luxo, Cardápio, cursos, música): v12.14, `docs/spec-v12.14.md`.
- Pernas em quem senta atrás da mesa (o tampo cobre).
- Aviso ou plaquinha para o crítico disfarçado: ele continua sem nome, por decisão do usuário.

## Regras (decisões tomadas)
- **Pernas na espera:** em `src/23-render.js`, o `drawCluster` da fila passa a `pernas:parado && g.sentado` (sai o `!terraco(g)`). Vale nos três pontos com assento.
- **Pernas nas mesas:** em `drawSeatPerson` (`src/22-salao-hud.js`), `pernas:s.front`: só quem senta do lado de baixo, nos quatro pontos. O desenho das pernas no `drawPerson` não muda.
- **Aviso de chegada** (só o Bráulio e o crítico sem disfarce, `g.braulio || (g.critico && !g.disfarce)`):
  - Ao entrar na fila, `game.chegada = { quem:'braulio'|'critico', pessoa:g.people[0], t:CHEGADA.dur }`, com `CHEGADA = { dur:3.5 }`; o `update` desconta `t` e zera em `null`. Começar um dia também zera.
  - Desenho no `render`, por cima do salão: caixa creme com borda, centrada na tela em x, topo em y 190, com a cabeça da pessoa à esquerda (`drawPerson` recortado num círculo) e o texto. Não recebe toque nem para o jogo.
  - Textos: "O Bráulio chegou!" e "O crítico do Michelzão chegou!".
  - Entra deslizando em 0,25 s; com `prefers-reduced-motion`, aparece parada.
  - Para os dois, o aviso fica no lugar do texto "VIP chegou!" e do balão do 1º exigente. O balão do 1º exigente continua guardado para o próximo exigente (não gasta o `exigVisto`). O toque de VIP continua.
- **Plaquinha com nome** (`drawVipBadge`), na fila e na mesa, no lugar da atual:
  - Bráulio: fundo bordô (`AB_COR.aurora`), texto creme "BRÁULIO", 64 × 18.
  - Crítico sem disfarce: fundo mostarda, a estrela vermelha de hoje e "CRÍTICO", 72 × 18.
  - A borda direita fica onde está a da plaquinha de exigente (cresce para a esquerda), para não cobrir os corações.
- **Pista do crítico disfarçado:** `CRITICO.caderno` vai de 1,8 para 3,2 s, e o `drawCaderno` na mesa vai da escala 1,25 para 1,8. Os cinco momentos não mudam.
- **O "?" sempre abre a ficha:** o toque no "?" (`maisAjuda`, `src/41-lojinha.js`) chama `game.manualVer(ficha)` antes do `abrirManual`. Hoje a Barraca junina (`l-barraca`) e O molho da Rosa (`l-rosa`) mostram "???" até a compra. Além disso, `buildBarraca` e `buildRosa` chamam `manualVer` ao desenhar o cartão, como os outros.
- **Ficha do Bráulio:** `c-braulio` abre também na chegada dele (hoje, só no fim da noite ou na conversa).
- **Modo dev:** botão "Chegada: Bráulio / crítico" no painel, que alterna e mostra o aviso na hora.
- **Save:** nada muda.

## Critérios de aceite
- **CA1** Com o assento comprado, a fila da área industrial, da Avenida e do Terraço chama `drawPerson` com `sit` e `pernas` → `smoke135` (1)
- **CA2** Na mesa, quem senta do lado de baixo (`front`) tem `pernas`; quem senta atrás, não; nos quatro pontos → `smoke135` (2)
- **CA3** O Bráulio entra na fila: `game.chegada.quem` é `'braulio'`, some depois de 3,5 s, "VIP chegou!" não aparece, o `exigVisto` não muda e a ficha `c-braulio` abre → `smoke135` (3)
- **CA4** O crítico sem disfarce dá `chegada.quem === 'critico'`; o disfarçado e o exigente comum não dão aviso → `smoke135` (4)
- **CA5** A plaquinha escreve "BRÁULIO" e "CRÍTICO" para eles, e "VIP" para os outros → `smoke135` (5)
- **CA6** `CRITICO.caderno` é 3,2 e o caderninho fica à mostra por esse tempo → `smoke135` (6)
- **CA7** Antes da compra, o "?" da Barraca junina e o do molho da Rosa abrem a ficha com o texto, sem "???" → `smoke135` (7)
- **CA8** O que se vê → captura `shot_v12_13_4.js`: as poltronas do Terraço com 1 a 4 pessoas, as mesas dos quatro pontos, o aviso do Bráulio e o do crítico, as duas plaquinhas na fila e na mesa (sem cobrir os corações) e o caderninho (sem cobrir o rosto nem os corações)

## Partes
- `src/22-salao-hud.js`: `drawSeatPerson`, o `drawCaderno` da mesa e a plaquinha na mesa.
- `src/23-render.js`: o `drawCluster` da fila, as plaquinhas da fila e o desenho do aviso.
- `src/20-desenho-base.js`: `drawVipBadge`.
- `src/16-jogo.js`: a entrada na fila (perto da linha 1036), o `update`, o começo do dia e o modo dev.
- `src/10-constantes.js`: `CRITICO.caderno`, `CHEGADA`.
- `src/41-lojinha.js`: `maisAjuda`, `buildBarraca`, `buildRosa`.

## Tarefas
- [x] T1 `smoke135` com CA1 a CA7 (falhando).
- [x] T2 Pernas na espera e nas mesas.
- [x] T3 Aviso de chegada, plaquinhas com nome e o botão do modo dev.
- [x] T4 Caderninho maior e por mais tempo; `smoke74` com os tempos novos.
- [x] T5 O "?" sempre aberto.
- [x] T6 `shot_v12_13_4.js`: escrito e rodado sem erros de página; a conferência visual ficou com o usuário (ver Desvios).
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- As pernas já foram testadas numa cópia em 23/12, com as duas trocas acima: ficaram certas na espera e nas mesas, sem mexer no `drawPerson`.
- A v11.16.1 deixou sofás e poltronas de fora; os sofás já mostram pernas hoje. Um smoke antigo pode cobrar o Terraço sem pernas: atualize.
- O `smoke74` confere o caderninho com 1,8 s e espera 1,9 s entre os tempos.

## Testes
- Novo: `smoke135`. Mudam: `smoke74` e, se cobrarem a plaquinha ou o "VIP chegou!", `smoke75`.
- Captura: `shot_v12_13_4.js`.

## Decisões em aberto
Nenhuma.

## Desvios
- O caderninho maior (1,8) na posição antiga cobria o queixo; desceu de `s.y - 17` para `s.y - 4` (CA8, "sem cobrir o rosto").
- CA8: a sessão não pôde abrir as imagens (`capturas/**` fora da leitura no modo automático); a conferência visual é do usuário.
- Mudaram também `smoke73` (o cartão do molho agora abre a ficha), `smoke75` (a ficha do Bráulio abre na chegada) e `smoke86` (versão).
- Medido: `smoke135` 30 de 30.

**Modelo:** Sonnet, esforço médio (desenho e avisos com valores e textos dados)
