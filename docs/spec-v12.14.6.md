# v12.14.6 — Só deitado, e as avaliações que faltavam (etapa 24g)

**Situação:** entregue em 24/12
**Origem:** achados das etapas 24a (o `smoke61`) e 24b (o título cortado no menu em pé); decisões do usuário em 24/12: em vez de arrumar o menu em pé, o jogo só roda deitado (aviso com botão; celular e tablet).

## Objetivo
Com o celular ou o tablet em pé, o jogo para e pede para virar a tela; no Android, um botão vira sozinho. E todo dia tem as avaliações do Gúgou que devia ter, mesmo com pouca gente.

## Fora do escopo
- Computador: a janela estreita segue como hoje, com o aviso pequeno embaixo (`#rotate`) e o menu como está.
- iPhone e iPad: o navegador não deixa o jogo virar a tela; ali fica só o aviso.
- App instalado no Android: já trava deitado (`app/build.py`) e não muda.

## Regras (decisões tomadas)
**1. Aviso de virar a tela**
- Vale quando `matchMedia('(orientation:portrait) and (pointer:coarse)')` bate: aparelho de toque em pé (`emPe()`).
- `#girar`, irmão do `#stage` dentro do `#app`: cobre a tela toda (`position:fixed;inset:0;z-index:40`), fundo `var(--tinta)`, texto `var(--creme)`, tudo no centro. De cima para baixo:
  - o desenho de um celular (SVG, traço `var(--mostarda)`, 72 px) que gira de em pé para deitado em 1,6 s, parando entre as voltas; com movimento reduzido, parado e deitado;
  - o título "Vire a tela para jogar" (`var(--fd)`, 26 px);
  - o botão "Jogar deitado" (`btn go`, `#btn-girar`), só onde existem `document.fullscreenEnabled`, `requestFullscreen` e `screen.orientation.lock`;
  - a dica "Se a tela não virar, ligue a rotação automática." (`#girar-dica`, 14 px), só quando o botão não aparece.
- **O botão** põe a página em tela cheia e trava deitado (`requestFullscreen` no `documentElement`, depois `screen.orientation.lock('landscape')`). Se um dos dois falhar, sai da tela cheia, o botão some e a dica aparece.
- **Enquanto o aviso está na tela** (`girado`): o dia em andamento pausa (`game.pause()`), o som para (`Sfx.suspend()`), o laço (`frame`) não atualiza nem desenha nada (abertura, conversa e final ficam no quadro em que estavam), o teclado não age, e o `#stage` fica `inert`. O foco vai para o botão, se ele aparece.
- **Voltar do Android** com o aviso na tela: no menu, sai, como hoje; fora dele, nada acontece.
- **Ao virar:** o aviso some, o som volta (se a página está à vista) e a tela é a mesma de antes. O dia que estava andando volta na pausa, com o "Continuar", como já acontece quando se sai e volta ao jogo. Abertura, conversa e final seguem sozinhos, sem pular tempo (`last = 0`).
- O `#rotate` não aparece junto com o `#girar`.

**2. Avaliações do dia** (`buildSchedule`, `src/16-jogo.js`): o número de sorteios, `Math.min(AVAL.porDia, idx.length)`, é calculado uma vez, antes do laço. Hoje ele é refeito enquanto a lista encolhe: com 5 ou 6 clientes comuns avaliam 3, e com 3 ou 4 avaliam 2. Passa a ser sempre 4, ou todos, se forem menos de 4.

- **Modo dev:** botão "Ver o aviso de virar", depois dos "Assistir o final" (`src/40-interface.js`, perto da linha 333); mostra o `#girar` em qualquer aparelho, e um toque fora do botão fecha.
- **Manual:** nada muda.
- **Save:** nada muda.

## Critérios de aceite
- **CA1** Toque e em pé: `#girar` aparece e o `#stage` fica `inert`; em pé sem toque, ou deitado com toque, não aparece → `smoke142` (1)
- **CA2** Virar em pé com o dia rodando: `state` vira `paused`, o som recebe `suspend`, e 60 quadros do laço não mudam `g.clock` nem chamam o desenho; virar de volta: o aviso some, o som recebe `resume` e o `state` segue `paused` → `smoke142` (2)
- **CA3** Na abertura e numa conversa: 60 quadros com o aviso não avançam nada; ao virar, o primeiro quadro avança no máximo 0,05 s → `smoke142` (3)
- **CA4** Com o aviso: Enter, espaço, Esc e P não fazem nada; `popstate` fora do menu não fecha painel nem muda o `state`; a volta da página escondida não chama `resume` → `smoke142` (4)
- **CA5** Com tela cheia e `lock`: o botão aparece, a dica não, e o clique chama `requestFullscreen` e `lock('landscape')` nessa ordem; sem o `lock`: só a dica; com o `lock` recusado: sai da tela cheia, o botão some e a dica aparece → `smoke142` (5)
- **CA6** Os três textos estão no `lanchonete.html` como escritos aqui → `smoke142` (6)
- **CA7** O botão do modo dev mostra e fecha o aviso → `smoke142` (7)
- **CA8** Em 2.000 agendas do Terraço, em jogos novos, o número de comuns que avaliam é sempre `Math.min(4, comuns)`, e há dias com menos de 7 comuns na conta → `smoke142` (8)
- **CA9** O equilíbrio não muda → `EQUIPE=auto node balance.js 60`: 56 a 60 passes nos dias 1 a 7. Fora disso, pare e avise o usuário
- **CA10** O que se vê → captura `shot_v12_14_6.js`, com `hasTouch` e `isMobile`: 390×844, 320×640 e 768×1024 em pé, com e sem o botão; e o mesmo jogo deitado, sem o aviso

## Partes
- `src/02-telas.html` (o `#rotate`, no fim, e o painel do modo dev), `src/01-estilo.css` (364 e 365).
- `src/40-interface.js` (`fit` e o botão do modo dev), `src/43-telas.js` (`keydown`, `voltaAparelho`, `visibilitychange`, `frame`), `src/16-jogo.js` (`buildSchedule`, o laço do `AVAL.porDia`).

## Tarefas
- [x] T1 `harness.js`: `matchMedia` que responde por consulta (ver Avisos). `smoke142` com CA1 a CA8 (falhando).
- [x] T2 Regra 1.
- [x] T3 Regra 2, e o `smoke61` sem o corte dos dias com menos de 7 comuns.
- [x] T4 `balance` (CA9) e a captura (CA10).
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- O `matchMedia` do `harness.js` responde o mesmo a tudo (`!!opts.rm`): com `rm:true`, o aviso apareceria em todo smoke. Separe por consulta antes de tudo.
- Quem percebe a virada é o `fit()`, que já roda no `resize` e no `orientationchange`.
- O Playwright sem `hasTouch` é um computador: o `menu_fit.py` em pé segue medindo a janela estreita e não muda.
- O `requestFullscreen` só funciona dentro do clique; não o adie com `setTimeout`.

## Testes
- Novo: `smoke142`. Muda: `smoke61` (linha do `outros.length<7`: sai o corte, e a conta passa a `Math.min(4, comuns)`).
- Captura: `shot_v12_14_6.js`.
- Medido em 24/12, antes do conserto: 8 de 880 jogos com 60 agendas do Terraço tiveram um dia com avaliação a menos.
- Medido no fechamento: `smoke142` 32 checagens, 0 falhas; `run_all.sh` verde; `EQUIPE=auto node balance.js 60`, dias 1 a 7: 58, 60, 60, 60, 59, 59 e 56 passes de 60 (CA9); `menu_fit.py` 870 conferências, 0 falhas; `shot_v12_14_6.js` 28 conferências, 0 falhas (CA10, mais a regra 1 no dia, na abertura e na lojinha).

## Decisões em aberto
Nenhuma.

## Desvios
- Nenhuma regra mudou.
- `harness.js`: além do `matchMedia` por consulta (`opts.retrato`, `opts.toque`, `H.midia`), passou a guardar o `frame` do laço (`win.__frame`) e a aceitar `opts.screen`.
- `smoke61`: sem o corte dos dias com menos de 7 comuns, a checagem exige os 60 dias com `Math.min(4, comuns)`.
- `menu_fit.py`: o painel Versões tem 58 linhas (esperava 56); o `smoke86` (lista das Versões e selo) passou a esperar a v12.14.6.
- O botão do modo dev fica na aba História, depois dos "Assistir o final", numa seção própria ("Aviso de virar"); como essa aba, só no jeito De verdade.
- No Chromium headless o `lock` é aceito sem girar a tela; o caso do `lock` recusado foi conferido trocando a função.

**Modelo:** Sonnet, esforço médio (regras fechadas; o cuidado é parar o laço, o som e o teclado juntos)
