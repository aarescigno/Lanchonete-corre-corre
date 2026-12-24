# v12.14.5 — As cenas e a leveza (etapa 24f)

**Situação:** entregue em 24/12
**Origem:** revisão completa da v12.14, pedida em 23/12 (`docs/revisao-v12.14/`: CENAS-1 a 8, CENARIO-7 e 8, LOJA-12 e 14, EQUIPE-12, DADOS-10).

## Objetivo
A abertura e o final saem sem defeito: a mão no braço da Bia, os balões longe dos botões e dos rostos, o cartão do fim sempre aparecendo. O jogo e a lojinha ficam mais leves no celular simples.

## Fora do escopo
- Os campos antigos de Ambiente (`AVAL.amb`, `amb` do `DECOR` e das músicas) e os de `PONTOS`, `MARMITA`, `MANUT` e `LIBERA` que ninguém lê: três smokes os conferem, e tirar não muda nada para quem joga.

## Regras (decisões tomadas)
As regras de 1 a 3 estão prontas e testadas: `python3 docs/revisao-v12.14/consertos/aplica.py cenas` (37 trocas; depois da v12.14.4). A 4 a 6 a execução escreve.

**1. As cenas**
- Última cena do final (`roda`): a Bia no tamanho da cozinha, a mão com a colher presa ao braço, o balão nela e a foto da Rosa inteira à vista.
- Balões da abertura e do final (`abBalao`): no alto da tela, param antes dos botões Voltar e Pular (x 990).
- Escola: o balão da Dani sai de cima da cabeça dela e da foto da Rosa.
- Placa, com movimento reduzido: o quadro parado mostra a placa inteira com as estrelas (`pRM:0.95`).
- Fechar o jogo no meio do final: na volta, o final toca de novo e o cartão "Fim da história" aparece depois do boletim.
- Depois de clicar em Voltar, a seta para a direita segue avançando (na abertura e nas conversas).

**2. A foto da equipe** é desenhada uma vez numa folha à parte (`ab2EqFoto`), e não a cada quadro.

**3. Limpeza:** saem os gestos, a plaquinha, as contas e as variáveis que nada usa nas cenas, a transição `'flash'` (e a linha dela no `docs/ABERTURA.md` §3), as funções `movelOf`, `arcoOf`, `drawGeladeira` e `abPessoaFoto`, e as chaves repetidas do `window.__lcc`.

**4. O brilho do toque** (`glowSprite`, `src/22-salao-hud.js`): recebe a caixa do objeto quando conhecida (`tableRect`, `queueRect`, `STATIONS[k].rect`, com 40 px de folga) e limpa e copia só esse pedaço; sem caixa, a tela inteira, como hoje. O desenho não muda.

**5. Cenário parado:** tirada (mudava pixels, ver Desvios). O chão, a pedra portuguesa e o foyer seguem pintados a cada quadro.

**6. Lojinha mais leve:** `upgradeIcon`, `cursoIcon` e `cursoItemIcon` guardam o canvas pronto num `Map` (função, id, nível do ponto, tamanho); se o nó já está na tela, desenham outro. O `Map` esvazia ao mudar de ponto. O "Ver cursos" refaz a tela uma vez só. Saem as sobras do LOJA-14 (constantes calculadas e nunca usadas em `buildTonhao`, `buildDani`, `buildJoca`, `buildCami`, `buildAnselmo` e `buildBanco`, onde o `simulaEmprestimo` rodava à toa) e o item `pote` (EQUIPE-12: `src/14-bia.js:328` e `DRINK_PRICE.pote`).

- **Modo dev:** nada novo; "Ver o final" e "Ver a abertura" mostram as cenas.
- **Manual:** nada muda.
- **Save:** nada muda.

## Critérios de aceite
- **CA1** Nenhuma chamada `abBia(cc,bx,Y,{` sem `s:` logo depois; `L.AB2_CENAS.roda(ctx,0.5,5,cam).bia[2] === -230` → `smoke141` (1)
- **CA2** `drawAbertura` na cena `telefone` em t 2,5 e na `aurora` em t 5, com `measureText` de 9,6 px por letra: nenhum ponto de `arcTo` de balão com y menor que 84 passa de x 990 → `smoke141` (2)
- **CA3** `AB2_CENAS.escola(ctx,0.5,4,cam).dani`: `[1]` 306,8 (tolerância 0,1) e `[2]` 110; `new Abertura('menu',true,FINAL,{est:3})` com `i = 1` e movimento reduzido: `p === 0.95` → `smoke141` (3)
- **CA4** Save no cap. 14, `conversa:'depois'`, `guia` com 2 estrelas, visto 0 e ver 1: fechar durante o final, abrir, pular o final e o boletim → `ov-continua` com "Fim da história"; o caminho sem fechar fica igual ao de hoje → `smoke141` (4)
- **CA5** `ArrowRight` com o alvo num botão avança a abertura e a conversa; `Enter` com o mesmo alvo, não → `smoke141` (5)
- **CA6** Cena `equipe` em p 0,8 duas vezes: a segunda gasta menos de 60% dos comandos da primeira → `smoke141` (6)
- **CA7** Com um `fx` de brilho numa mesa, o `drawImage` do `glowSprite` recebe 9 argumentos e largura menor que a da tela → `smoke141` (7)
- **CA9** Dois `buildShop` seguidos no Cardápio não criam canvas novo → `smoke141` (9)
- **CA10** Nenhuma função declarada duas vezes em `src/` e nenhuma chave repetida no `window.__lcc` → `smoke141` (10)
- **CA11** O que se vê → captura `shot_v12_14_5.js`: `roda` em p 0,3 e 0,6, `telefone`, `escola` e `placa` em 844×390; e o salão dos 4 pontos antes e depois da regra 4 (e da 5, enquanto existiu), sem nenhum pixel diferente com o jogo parado

## Partes
- Regra 4: `src/22-salao-hud.js` (`glowSprite`) e `src/23-render.js` (quem a chama).
- Regra 6: `src/40-interface.js` (`tipCanvas`), `src/41-lojinha.js` (os ícones e as funções citadas), `src/14-bia.js`, `src/10-constantes.js`.

## Tarefas
- [x] T1 `smoke141` com CA1 a CA10 (falhando).
- [x] T2 `aplica.py cenas` e conferir o `git diff`; a linha do `'flash'` no `docs/ABERTURA.md`.
- [x] T3 Regra 4 (brilho).
- [x] T4 Regra 5 (camadas).
- [x] T5 Regra 6 (lojinha e sobras).
- [x] T6 A captura e a comparação de pixels (CA11).
- [x] T7 Apagar a pasta `docs/revisao-v12.14/` (as cinco specs já dizem tudo; fica no histórico do git) e as citações dela no `docs/PLANO.md`.
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- Se a regra 5 mudar algum pixel ou passar de duas tentativas, tire-a e registre em Desvios: o ganho dela é de uns 10% por quadro.
- O canvas de mentira dos smokes não desenha de verdade: conte chamadas (`H.ctx`, `document.createElement`).
- O editor de desenhos lê as cenas de `src/27` e `src/28`: rode `python3 ferramentas/editor.py --so-montar` no fim.

## Testes
- Novo: `smoke141` (24 checagens; CA1 a CA7, CA9 e CA10). `tests/run_all.sh` verde. Comparação do CA11: 51 capturas do salão (4 pontos, com brilho, chuva, todas as mesas e a espera cheia, a porta do Terraço; 3 telas) com 0 pixels diferentes; 611 ícones da lojinha e do Manual idênticos.
- Nenhum smoke antigo muda com o `aplica.py cenas`; o `smoke57` confere que o render não usa a `drawGeladeira` e continua passando.
- Captura: `shot_v12_14_5.js` (com `compara_png.py`).

## Decisões em aberto
Nenhuma.

## Desvios
- **Regra 5 (cenário parado) e CA8 tirados**, como o aviso da spec manda: passar o chão, a pedra e o foyer por um canvas à parte mudou pixels em 26 das 51 capturas (1 a 3 níveis de cor; arredondamento nas bordas e no mármore reamostrado). Feito em uma tentativa.
- **Brilho (regra 4):** a caixa vale para mesas, o grupo parado no lugar da espera (`queueRect`, sem o corte pela turma de cima) e a máquina; o entregador, o balcão de retirada, os botões de ação e o som seguem na tela inteira (sem caixa conhecida).
- **Lojinha (regra 6):** o cache também esvazia quando as fontes chegam (há ícones com texto), e o `cursoCabeca` não redesenha a cabecinha num ícone que já a tem. O `menu_fit` não rodou (falta o Playwright de Python); os ícones e os cartões saem iguais.
- **`smoke141`:** CA8 fora, com a regra 5.

**Modelo:** Sonnet, esforço médio (cenas prontas; o cache do cenário e dos ícones é código novo, localizado)
