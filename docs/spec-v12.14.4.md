# v12.14.4 — Tudo no lugar (etapa 24e)

**Situação:** entregue em 24/12
**Origem:** revisão completa da v12.14, pedida em 23/12 (`docs/revisao-v12.14/`: HUD-1 a 11, S1 a S7, CENARIO-2, 5 e 6) e a varredura de sobreposições de 17/11 (`docs/VARREDURA.md`); visual aprovado pelo usuário em 24/12 por imagens (A a F), com a ideia dele dos postezinhos e, no mesmo dia, as bolinhas da refeição em cima dos corações.

## Objetivo
Nada mais fica em cima de nada: as bolinhas da refeição saem de cima do cabelo, os avisos não se empilham, os corações e balões ficam junto do grupo certo, os enfeites não cobrem placas nem números. Nos dias de festa, dois pares de postezinhos com bandeirinhas enfeitam o salão sem cruzar a tela.

## Fora do escopo
- As marcas dos tempos em cima do cabelo e o selo "NOVO!" atrás da Bia (S8), e a jiboia da área industrial (A1): ficam como estão.
- Nos dias de festa, a plaquinha da refeição pode passar na frente do pé de um postezinho: aceito.
- O Ar e a Climatização encostando de leve nos quadros e na arandela do Terraço: aceito.

## Regras (decisões tomadas)
O código está pronto e testado: `python3 docs/revisao-v12.14/consertos/aplica.py lugar` (78 trocas exatas; depois da v12.14.3).
- **Textos que sobem:** começam no máximo em y 191 e cada um procura lugar 20 px abaixo do anterior (até 7). A subida não depende mais dos quadros por segundo.
- **Espera com 5 ou 6 lugares:** relógio, bebida e balão ao lado do próprio grupo, corações embaixo deles (no lugar 1, embaixo do grupo, para não passar por cima da mesinha da bebida: usuário, 24/12), VIP no pé; o contador da jarra e das garrafas vai para a esquerda da mesinha.
- **Avisos:** o balão da avaliação nunca sobe acima de y 108 (não cobre o relógio nem o cardápio); "Lotado!" sai embaixo da fila; "Mãos cheias!" fica do lado do salão.
- **Balões da mesa de baixo:** a pilha de pendentes não passa do HUD nem da parede da cozinha. O balão da mesa e o da espera continuam à vista quando quem leva é a Cami.
- **Mãos no HUD:** com a Bandeja grande, o rótulo é "BANDEJA · MÃO", como na comum.
- **Refeição completa, no Terraço (escolha do usuário, 24/12):** as 4 bolinhas (bebida, entrada, prato, sobremesa) saem de cima do cabelo e vão para uma plaquinha clara em cima dos corações (70×19, y da mesa menos 88), que só aparece depois do pedido. Na mesa perto do balcão de drinks, a plaquinha chega para o lado dele (`trilhaX`). O tamanho, os desenhos e as cores das bolinhas não mudam.
- **Plaquinha VIP larga** (exigente, crítico, Bráulio): um pouco menor na mesa (0,86) e 6 px para a esquerda; não cobre o primeiro coração.
- **Lustre:** pende no vão entre as mesas de cima (`LUSTRE_VAOS`, `lustreX`; o último vão é o x 300), e não atrás dos corações.
- **Campainha do passe:** aparece na cozinha, em (790,238) (duas funções tinham o mesmo nome; a dela virou `drawCampainhaPasse`).
- **Conversa:** o balão conta a largura da nota entre parênteses.
- **Festa (ideia do usuário):** dois pares de postezinhos de madeira na faixa entre a parede e as mesas, cada um com um fio curto de 6 bandeirinhas (`BAND_POSTES`, `drawPostesFesta`). Saem as bandeirinhas que cruzavam o salão. Festa junina: nos 4 pontos. Jogo do Brasil e feriado: só no Terraço, no lugar do fio que cruzava o letreiro. Nos outros três, o fio da rua continua, mais raso.
- **Casas da equipe:** o Joca espera ao lado da lixeira e a Dani mais perto da parede. A Cami espera no primeiro vão livre da fileira de baixo (`CAMI_VAOS`, `camiCasa`), nunca na frente de quem está sentado; só com a fileira toda cheia fica em `CAMI_HOME`.
- **Plaquinha "Comida é afeto" na Avenida:** 7 px à esquerda (x 235), sem encostar na foto da Rosa (usuário, 24/12).
- **Enfeites:** a cortina de linho não cobre a placa do Michelzão; a foto da Rosa sai de cima do selo da vigilância; a lata, a espada-de-são-jorge, as tulipas, a ikebana, o aparador, as almofadas, a vela, o Ar da Avenida, as luzes de jantar e a palmeira da Avenida nas posições da imagem aprovada; as poças de chuva saem de baixo dos lugares.
- **Música:** o trio toca atrás do piano (x 44, 83 e 122, y 398); o músico do couvert, no vão entre as mesas (x 250). O segredo dos 5 toques acompanha os dois.
- **Crachá do Anselmo:** na frente do balcão, sem cobrir o preço do cafezinho.
- **Pratos finos sem carne** (bruschetta, quiche e os dois risotos) ganham o "v" verde, como os outros.
- **Movimento reduzido:** o aceno, o braço levantado, o último coração, os contornos de brilho e a TV da Garagem ficam parados.
- **Modo dev:** o botão de evento já mostra a festa (junina, jogo, feriado) no ponto.
- **Manual:** nada muda.
- **Save:** nada muda.

## Critérios de aceite
- **CA1** Quatro `addText` seguidos no mesmo x, y 175: depois de 1 s, nenhum par a menos de 18 px; um texto atualizado 1 s com dt 1/60 e com dt 1/20 para a menos de 3 px um do outro → `smoke140` (1)
- **CA2** `bounce` com a espera cheia cria "Lotado!" com y maior que 500; "Mãos cheias!" com a Bia em x 800 sai com x 690 → `smoke140` (2)
- **CA3** Um balão de avaliação (`box`) em y 40 é desenhado a partir de y 95 → `smoke140` (3)
- **CA4** Com 6 lugares na espera, corações, relógio e VIP do lugar N ficam entre o y do lugar N menos 35 e mais 10; só os corações do lugar 1 ficam 15 px abaixo dele → `smoke140` (4)
- **CA5** Com os quatro pendentes na mesa em cy 420, o último balão termina antes de y 540; com o prato só na mão da Cami, `drawTableOverlay` ainda chama `drawDish` → `smoke140` (5)
- **CA6** Com a campainha comprada, `drawCampainhaPasse` desenha em (790,238), e existe uma só função com cada nome em `src/21-cenario.js` → `smoke140` (6)
- **CA7** Para toda fala com nota, a caixa da conversa é pelo menos a largura da nota + 40 + `RETRATO.larg` → `smoke140` (7)
- **CA8** `drawPostesFesta` roda na junina nos 4 pontos e no jogo e no feriado só no Terraço; em dia comum, em nenhum; com movimento reduzido, dois quadros com `tm` diferente saem iguais → `smoke140` (8)
- **CA9** Em toda arrumação automática (`salaoAuto`, de 2 mesas ao teto, nos 4 pontos) com vão livre, `camiCasa` não cruza nenhuma mesa de baixo → `smoke140` (9)
- **CA10** Cinco toques em cada um do trio (y 328 a 398) e no músico (x 250) disparam o floreio → `smoke140` (10)
- **CA11** `drawDish` de todo prato com `veg` chega ao `drawVegSelo` → `smoke140` (11)
- **CA12** Refeição completa: em `reading` e `wantOrder`, `drawTempoTrilha` não desenha nada; depois do pedido, desenha a plaquinha com 4 marcas. Nas arrumações automáticas do Terraço (`salaoAuto`), com o Anselmo: nenhuma plaquinha encosta na vizinha (71 px ou mais entre os centros), e `lustreX` fica a 68 px ou mais de toda mesa de cima, menos nos 2 salões sem vão (190/300/410/520/630 e 200/330/460/590) → `smoke140` (12)
- **CA13** O equilíbrio não muda → `EQUIPE=auto node balance.js 60`: 56 a 60 passes nos dias 1 a 7; `PONTO=avenida EQUIPE=auto node balance.js 40`: 36 ou mais nos dias 8 a 10. Fora disso, pare e avise o usuário
- **CA14** O que se vê → captura `shot_v12_14_4.js`: o Terraço com mesas em todos os tempos da refeição, uma delas exigente e uma perto do balcão de drinks; os 4 pontos na festa junina com tudo comprado e a equipe toda; o Terraço em jogo e em feriado; a espera cheia de cada ponto; a chuva na Garagem

## Partes
Só para conferir o que o script trocou: `src/21-cenario.js`, `src/22-salao-hud.js`, `src/23-render.js`, `src/20-desenho-base.js`, `src/16-jogo.js` (`addText`, `updateFx`, `bounce`), `src/10-constantes.js` (casas, `EGG`), `src/15-dani.js`, `src/14-bia.js`, `src/26-conversa.js`.

## Tarefas
- [x] T1 `smoke140` com CA1 a CA12 (falhando).
- [x] T2 `aplica.py lugar` e conferir o `git diff`. Tirar a exceção da `drawCampainha` do `ferramentas/confere.py`.
- [x] T3 `smoke55`, `smoke85` e `smoke129` com as posições novas (ver Testes).
- [x] T4 `balance` (CA13) e a captura (CA14), olhada em recorte ampliado.
- [x] T5 `docs/VARREDURA.md`: no alto, uma linha dizendo que os achados saíram na v12.14.4, menos a A1 (jiboia da industrial).
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- As posições vieram de imagens que o usuário aprovou: não ajuste a olho. Se algo encostar numa captura, mostre a ele.
- A captura do modo dev tem o botão "MODO DEV" por cima do cardápio: não é defeito.

## Testes
- Novo: `smoke140`. Mudam: `smoke55` (os textos empilham de 20 em 20), `smoke85` (o `TRIO` em x 44, 83 e 122), `smoke129` (linhas 52 a 60: o músico em x 250 e o trio de y 328 a 398).
- Captura: `shot_v12_14_4.js`.

## Decisões em aberto
Nenhuma.

## Desvios
Decididos pelo usuário em 24/12, sobre imagens, durante a execução:
- **Lustre:** `LUSTRE_VAOS` ganhou o 300. O salão com 1 mesa de 4 e 7 ou 8 de 2 (em cima, x 220/370/500/630) ficava sem vão e não estava entre as 2 exceções do CA12.
- **Lugar 1 da espera:** os corações vão embaixo do grupo (15 px), porque à direita passavam por cima da jarra (área industrial) e das garrafas (Avenida). O CA4 foi ajustado junto.
- **Plaquinha da Avenida:** 7 px à esquerda (encostava na foto da Rosa).
- **Selo da vigilância:** 13% menor em todos os pontos (pedido do usuário, 24/12; `drawSeloVig`).
- **Festa:** a luminária da mesa passa na frente das bandeirinhas na Garagem e na Avenida: aceito.
- **Equilíbrio (CA13):** nas rodadas de 60, o dia 1 deu 54 e 55 algumas vezes (o `claude/main` sem a mudança também). Com 600 jogos por dia, antes → depois: dia 1 93,3% → 93,7%, dia 7 96,2% → 93,7% (95,5% com as casas antigas da Dani e do Joca, que explicam a maior parte); os demais dias quase iguais. Aceito. Dias 8 a 10 na Avenida: 39, 39 e 38 em 40.
- **Captura (CA14):** a sessão não podia ler `capturas/`; `shot_v12_14_4.js` aceita `OUT=` e as imagens foram geradas no scratchpad.
- **Smokes:** `smoke140` tem 56 checagens; mudaram o `smoke55`, o `smoke85` e o `smoke129`.

**Modelo:** Sonnet, esforço médio (código pronto e visual aprovado; o trabalho é o smoke e a captura)
