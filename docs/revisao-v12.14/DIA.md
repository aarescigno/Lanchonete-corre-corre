# DIA — 16-jogo.js, linhas 1000 a 1900 (chegada, avaliação, fim do dia, banco, lojinha, história)

Provas em `/tmp/claude-0/s/621181760904/scratchpad/prova/dia/`. `game_ok.js` é a cópia do jogo com todos os consertos abaixo (feita por `auto3.js` + `conserta.js`): `GAMEJS=game_ok.js node <prova>.js` mostra o comportamento certo.

### DIA-1 · Mudar da Avenida para o Terraço pode trocar o salão do jogador pelo kit de 4 mesas
- **Tipo:** bug
- **Gravidade:** alta (perde dinheiro), mas rara: só com uma arrumação exata
- **Onde:** src/10-constantes.js:594 (`salaoAuto`), chamada em src/16-jogo.js:1692 (`trocaPonto`) e src/10-constantes.js:701 (`normSalao`)
- **O que acontece:** o salão tem 9 mesas, oito de 2 lugares e uma de 4, e a de 4 é a 5ª na ordem do salão (de cima para baixo, da esquerda para a direita: `222242222`). `salaoAuto` devolve `null` no Terraço; o `normSalao` seguinte também não consegue arrumar e cai no `salaoKit`. O jogador chega ao Terraço com 4 mesas (10 lugares) no lugar de 9 (20 lugares), sem as toalhas, sem reembolso e sem aviso.
- **Prova:** CONFIRMADO por script. `auto.js` testa todas as ordens de mesas de 2 e 4 em cada ponto; `auto2.js` faz a mudança:
  ```
  garagem ordens testadas 87 sem arrumação 0
  industrial ordens testadas 231 sem arrumação 1 222242222
  avenida ordens testadas 608 sem arrumação 1 22222422222
  terraco ordens testadas 231 sem arrumação 1 222242222

  antes: mesas 222242222 lugares 20 caixa 20000
  muda para o Terraço true
  depois: mesas 2224 lugares 10 estoque [] caixa 15000 toalhas 0
  ```
- **Conserto:** quando a ordem do salão não couber, tentar de novo com as mesas de 4 primeiro. Em `salaoAuto`:
  - assinatura `function salaoAuto(mesas, ponto, junta)`;
  - `const l = junta ? mesas.slice().sort((p, q) => q.seats - p.seats) : salaoOrdena(mesas)`;
  - `if (!best) return junta ? null : salaoAuto(mesas, ponto, true);`
  - no fim, `return !salaoProblema(res, ponto) ? res : junta ? null : salaoAuto(mesas, ponto, true);`

  Com isso, `auto.js` dá 0 falhas nos 4 pontos e a mudança chega com `422222222`, 20 lugares e 9 toalhas. Nenhuma arrumação que já funcionava muda (a 2ª tentativa só roda quando a 1ª falha).
- **Teste:** todas as sequências de 2 e 4 até `ponto.lugares`, nos 4 pontos: `salaoAuto` nunca devolve `null`; e a mudança para o Terraço com `222242222` mantém 9 mesas e as toalhas.

### DIA-2 · A barraca junina é vendida e perdida na noite da estrela e no dia do boato
- **Tipo:** bug
- **Gravidade:** média (perde R$ 150 no Terraço)
- **Onde:** src/16-jogo.js:64 e 69 (`eventoDe`, `barracaVisivel`), 250 (`marcaNoite`), 354 (`sortear`), 1552 (`amanha` no `finishDay`)
- **O que acontece:** `sortear` zera o evento de bairro na noite da estrela e no dia do boato (2ª visita do crítico), mas a lojinha pergunta só ao sorteio da semana. O cartão da barraca aparece, cobra R$ 150, e o dia começa sem festa e sem comida junina. Também acontece comprando a barraca e marcando a noite depois. Na véspera do boato, a tela de resultados ainda pode prometer "Amanhã: Festa junina". Vale desde a v12.7, que pôs a barraca no Terraço.
- **Prova:** CONFIRMADO por script (`noite.js`, casos A, A2 e B):
  ```
  A) compra a barraca: true caixa 20000 -> 19850 / marca a noite: true / dia: noite true evento "" barracaOn false
  A2) noite já marcada: barracaVisivel true compra true
  B) cap 13 visita {"n":2,"boato":true} barracaVisivel true / compra true 20000 -> 19850 / evento "" barracaOn false
  ```
  A véspera (`amanha.js`):
  ```
  fim do dia 92: amanhã = "junina" | visita do dia 93 {"n":2,"boato":true,"real":true}
  dia 93: evento ""
  ```
- **Conserto:**
  - em `eventoDe`, antes do `return eventoSemana(...)`: `const v = this.criticoDia(n); if (this.noiteDia(n) || (v && v.boato)) return '';`
  - em `marcaNoite`, logo depois de marcar, devolver a barraca do mesmo dia: `if (g.noite && sv.barraca === g.noite){ const p = this.barracaPreco(); if (!devLivre()){ sv.bank += p; caixaGasto(sv, 'mel', -p); } delete sv.barraca; }`
  - em 1552: `const v1 = this.criticoDia(d.n + 1), amanha = MANUT.on && !(v1 && v1.boato) ? eventoSemana(sv, d.n + 1) : '';`
- **Teste:** com a semana em `junina`: noite marcada ou boato, `barracaVisivel` é falso e `buyBarraca()` devolve falso; barraca comprada e noite marcada depois, o caixa volta ao valor de antes.

### DIA-3 · O exigente que saiu bravo num dia largado castiga o dia seguinte
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/16-jogo.js:1232 (`angryLeave`), lido em 345 (`exigBravoF`)
- **O que acontece:** `save.exigBravo` é gravado no meio do dia, e o resto do dia só vale se ele terminar. No Terraço: um exigente sai bravo, o jogador reinicia e refaz o dia sem perder ninguém. No dia seguinte vêm 10% menos grupos e o aviso "Um cliente exigente saiu bravo ontem", que não aconteceu. No sentido contrário, a gravação apaga a marca de ontem: o dia reiniciado perde o castigo que já tinha.
- **Prova:** CONFIRMADO por script (`exig.js`, que cria o exigente e chama `angryLeave`):
  ```
  dia 92, com o exigente bravo de ontem (91): fator 0.9
  dia 92 de novo: o fator de ontem virou 1 (era 0.9)
  fim do dia 92 refeito: vipLost 0 | dia 93 | exigBravo 92
  dia 93: fator 0.9
  ```
- **Conserto:** em 1232, `this.stats.exigBravo = 1` no lugar de `this.save.exigBravo = this.day.n`; no `finishDay`, antes da linha do `sv.selo`, `if (this.stats.exigBravo) sv.exigBravo = d.n;`.
- **Teste:** o cenário acima dá fator 0,9 no dia 92 refeito e 1 no dia 93. O `smoke61` precisa mudar junto: duas checagens dele leem `save.exigBravo` logo depois do `angryLeave`, sem fechar o dia (falham com o conserto).

### DIA-4 · A noite da estrela herda a chuva e a quebra de um dia já começado
- **Tipo:** bug (diverge da `docs/spec-v10.10.md`: "sem clima, sem evento de bairro, sem quebra nova", CA2)
- **Gravidade:** média
- **Onde:** src/16-jogo.js:353 (`sortear`, a saída antecipada quando o sorteio do dia já existe)
- **O que acontece:** o jogador começa o dia n, sai pelo Menu, volta à lojinha, marca a noite para o mesmo dia n e começa. `sortear` vê que o dia já tem sorteio e não refaz nada: a noite roda com a chuva e o fogão quebrado.
- **Prova:** CONFIRMADO por script (`noite.js`, caso C):
  ```
  1ª vez: clima chuva noite false
  marca a noite true
  2ª vez: noite true clima chuva sorteio {"d":92,"clima":"chuva","ev":"","quebra":[{"id":"fogao","f":0.3}]}
  ```
- **Conserto:** na saída antecipada, antes do `devForcaSorteio`: `if (this.noiteDia(n)) Object.assign(m.sorteio, { clima:'', ev:'', quebra:[] });`.
- **Teste:** com um sorteio de chuva e quebra guardado para o dia e a noite marcada, `startDay` deixa `clima` vazio e `quebras` vazia.

### DIA-5 · Exigente da Avenida reclama de "um terraço"
- **Tipo:** texto
- **Gravidade:** baixa
- **Onde:** src/16-jogo.js, `avaliar` (a linha do `g.exigente`, v10.1)
- **O que acontece:** desde a v10.7 há exigentes na Avenida (luxo 3 ou mais). Com nota baixa, eles comentam "Esperava mais de um terraço." na Avenida Brasil.
- **Prova:** CONFIRMADO por script (`texto.js`, 600 avaliações ruins na Avenida): `ponto avenida exigente true` e 133 vezes `'Esperava mais de um terraço.'`.
- **Conserto:** trocar a frase por "Esperava mais deste lugar.", que serve nos dois pontos (ou manter a do terraço só com `this.ponto.nivel >= 4`). Sugerida: a frase única.
- **Teste:** nenhuma avaliação feita na Avenida contém "terraço".

## Consertos conferidos
Os 34 smokes que citam os trechos mexidos rodaram com `game_ok.js`. Só dois acusam falha: o `smoke61` (as duas checagens do DIA-3, que precisam mudar) e o `smoke103`, que falha igual com o jogo de hoje porque a cópia em `prova/dia` não tem `ferramentas/` nem `balance.js`. O `game_ok.js` inclui também os consertos de dois achados de outros revisores (o gol e as tarefas cortadas).

## Sobre achados já conhecidos
- **"Dani: na chegada à Avenida, uma das tarefas apareceu desmarcada" (27/11, nunca reproduzido): REPRODUZIDO.** É o corte em 3 do `normEquipe` (src/12-clientes.js:137). Com o Joca nas básicas, a lista guardada é `pratos, lavar, cafe, doce`; a mudança (e também só recarregar a página) corta a 4ª, e a Dani chega fazendo só o cafezinho. Fica desmarcada a que foi marcada por último. Prova em `dani.js`: `guardada ["pratos","lavar","cafe","doce"] | faz ["cafe","doce"]` vira `guardada ["pratos","lavar","cafe"] | faz ["cafe"]`. O mesmo corte tira uma tarefa do Joca (`joca.js`). Tirar os três `slice` resolve: o limite de vagas já é aplicado no `Helper.tasks`.
- **O gol só na 1ª vez:** confirmado (`golf.js`): três dias de jogo seguidos dão `stats.gol` 1, 0 e 0; com o conserto, 1, 1 e 1.

## Observações (sem conserto sugerido; são decisão do usuário)
- **Fechar ou recarregar a página no meio do dia não paga a multa** dos grupos na casa; Reiniciar e Menu pagam. A `docs/spec-v8.2.3.md` só fala desses dois. Prova em `amanha.js`: multa de R$ 20 pela pausa, caixa igual ao recarregar. Sugiro deixar como está: no celular a página pode fechar sozinha.
- **O fiscal pode vir na noite da estrela** (302 de 2000 sorteios em `noite.js`). A spec da v10.10 tira clima, evento, quebra e crítico surpresa, e não cita o fiscal.
- **A visita surpresa do crítico** depois da 1ª noite é sorteada só na memória (`sorteioCrit`, src/16-jogo.js:226): recarregar a página sorteia de novo o mesmo dia. Visto só por leitura.

## O que foi conferido e está certo
- **Dinheiro:** cerca de 2.300 dias jogados pelo bot (`sim.js` e `sim2.js`), nos 4 pontos, começando nos capítulos 1, 4, 6, 9, 12, 13 e 14, com imprevistos, empréstimos, dias largados, noites da estrela e compras ao acaso. Depois de cada compra e de cada dia, o caixa bate com o livro-caixa. Nenhum `NaN`, nenhum contador negativo, nenhuma compra que deixe o caixa negativo ou cobre ao falhar, nenhum dia que não acaba. A única diferença entre o save na memória e o recarregado foi a TV, o som ou a taxa do couvert ligados pelo script onde não valem; vem do script, que chama `setStaff` direto.
- **Banco:** 28 carreiras em que o banco tomou a casa, 21 empréstimos à força e mais de 60 parcelas atrasadas, com a linha do dia fechando em todas.
- **Mudança de ponto:** 24 mudanças com mesas, toalhas, enfeites e empréstimo (`mudar.js`): o livro-caixa fecha antes, depois e no fim do dia seguinte.
- **Fim do dia:** `finishDay` tem uma gravação final só, com o dia já fechado; as conversas pendentes ficam no save e tocam ao voltar. Conferido por leitura e recarregando o save ao acaso no `sim.js`.
- **Avaliações do Gúgou:** médias sem divisão por zero, peso do exigente e escala por ponto. Por leitura.

## Lido
- src/16-jogo.js: 1 a 2257 (a área, 1000 a 1900, inteira)
- src/11-base.js, src/15-fiscal.js e src/19-conversa.js: inteiros
- src/12-clientes.js: 60 a 674
- src/10-constantes.js: 215 a 360, 507 a 712, 760 a 870, 888 a 1600, 2146 a 2282; 1700 a 2145 sem as falas
- src/43-telas.js: 1 a 440
- src/42-resultados.js: 48 a 140
- src/15-dani.js: 1 a 80

## Não conferido
- src/16-jogo.js de 2258 ao fim (painel do modo dev e Teste de habilidade).
- O texto das falas dos capítulos.
- Os capítulos em sequência: a simulação parou muito nos capítulos 3, 5, 7 e 10 (não investiguei o motivo; deve ser a nota pedida), não passou pelo 8 e quase não viu o 11. Não achei objetivo impossível, mas isso é leitura, não prova.
- A conta de pratos (limpos, sujos e na pia) quando um grupo sai bravo comendo: já achada por outro revisor.
- `finishEndless`: muda o caixa sem linha no livro, mas o Turno sem fim só aparece no modo dev.
- Nada foi visto no navegador; os achados são de lógica e texto.
