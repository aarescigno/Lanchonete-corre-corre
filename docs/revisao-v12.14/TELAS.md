# Achados: TELAS (v12.14)

Scripts em `/tmp/claude-0/s/621181760904/scratchpad/prova/telas/`. Lá, `repo/` é uma cópia do código de hoje com o app montado; `repoF/` é a mesma cópia com os consertos de TELAS-1 a 5, 10 e 12 já aplicados (`app/sw.template.js`, `app/build.py`, `src/43-telas.js`), e as provas passam nela. Nada foi mexido no repositório original.

### TELAS-1 · Jogar uma versão antiga pelo painel Versões estraga a campanha atual
- **Tipo:** bug
- **Gravidade:** alta (perde save)
- **Onde:** src/02-telas.html:351-361 (links `versoes/vN.html`) e app/build.py (cópia das versões para `app/site/versoes`)
- **O que acontece:** no site e no app, a versão antiga abre no mesmo endereço do jogo e usa a mesma chave `lcc2_save` (v2 a v11, segundo docs/spec-v2.md:39, docs/spec-v3.md:23 e docs/RESUMO.md:16). Ela mostra a campanha atual do jogador; ao começar um dia lá, grava o save por cima no formato antigo. De volta ao jogo de hoje, no exemplo: os 9 cursos do Tonhão sumiram, ele caiu do nível 9 para o 1, e os enfeites novos (espelho e outros) também sumiram. O ranking, o nome e o modo dev são divididos do mesmo jeito.
- **Prova:** CONFIRMADO para o mecanismo, com a v12.7 no lugar da antiga. `node velha2.js` (Chromium, app montado): antes `cursosDoTonhao 9, nivelTonhao 9, espelho 1`; abrir pelo link do painel, começar um dia, voltar: `0, 1, undefined`. `node save_velha.js` lista os campos (38 perdidos). Não rodei a v11 de verdade: `versoes/` é bloqueada para leitura e o git daqui só vai até a v12.7.
- **Conserto (escolha de design):**
  - A, sugerida: no `app/build.py`, ao copiar cada `vN.html`, pôr antes do primeiro `<title>` um `<script>` que troca `window.localStorage` por um que guarda tudo com o prefixo `vN/` (texto pronto na constante `GAVETA` de `prova/telas/repoF/app/build.py`). A versão antiga começa do dia 1 e o save atual fica intacto. Testado: `velha2.js` em `repoF` mantém 9, 9 e 1. Não mexe em `src/` nem nos smokes.
  - B: o jogo atual passar para `lcc3_save`, importando uma vez de `lcc2_save`. Muitos smokes leem `lcc2_save`.
- **Teste:** depois do `app/build.py`, todo `app/site/versoes/*.html` tem a gaveta com o próprio nome.

### TELAS-2 · Toque duplo em "Recomeçar do zero" apaga a campanha; na pausa, sai do dia com multa
- **Tipo:** bug
- **Gravidade:** alta (perde save), mas depende de um toque duplo sem querer
- **Onde:** src/43-telas.js:344-348 (`btn-reset`) e 355-363 (`pausaConfirma`)
- **O que acontece:** o 1º toque só troca o texto do botão, e o 2º, no mesmo lugar, já confirma, sem intervalo mínimo. No celular deitado, dois toques rápidos apagam a carreira (dia 17, R$ 5.000 → dia 1, R$ 0). Na pausa, dois toques em "Menu" saem do dia e cobram a multa dos grupos que estavam na casa.
- **Prova:** CONFIRMADO. `node ultimo.js`, dois toques em 250 ms, em 844×390, 667×375 e 932×430: `Recomecar: 1/0`; `Pausa > Menu: menu/4970` (de 5000). Em 1280×720 e 1920×1080 o botão muda de lugar com o texto novo e o 2º clique cai fora (`duplo.js`).
- **Conserto:** depois do 1º toque, o botão ignora toques por 0,7 s (`style.pointerEvents = 'none'` e um `setTimeout` que devolve), nos dois lugares. Assim os smokes que disparam `click` direto não mudam. Testado em `repoF` (`ultimof.js`): em 250 ms nada acontece; em 900 ms (`u9.js`) confirma. Não rodei os smokes com ele.
- **Teste:** depois do 1º toque, `btn-reset`, `btn-restart` e `btn-pause-menu` ficam com `pointerEvents` `none`, e voltam ao normal em 0,7 s.

### TELAS-3 · "Atualizar agora" apaga o jogo guardado antes de baixar o novo
- **Tipo:** bug
- **Gravidade:** alta (o app não abre mais sem internet; o save fica)
- **Onde:** src/43-telas.js:314-322 (`atuAplica`)
- **O que acontece:** a função desregistra o service worker, apaga os caches, só então baixa a página (com o erro engolido) e recarrega. Se a internet cair entre "Verificar" e "Atualizar agora", sobra a página de erro do navegador, e o app só volta a abrir com internet.
- **Prova:** CONFIRMADO. `node sw2.js cai` → `chrome-error://chromewebdata/` e, ao abrir de novo sem internet, `net::ERR_INTERNET_DISCONNECTED`. O caminho normal (`node sw2.js`) funciona e mantém o save.
- **Conserto:** baixar primeiro e só com `r.ok` desregistrar, apagar e recarregar; senão `atuMostra('erro')`. O endereço precisa de algo que fure o service worker, senão ele responde com a página guardada: `fetch(location.href.split(/[?#]/)[0] + '?atu=' + Date.now(), { cache:'no-store' })`. Testado em `repoF`: caindo a internet, mostra "Sem internet agora. Tente de novo mais tarde." e o jogo continua guardado; no caminho normal, vai para a versão nova com o save.
- **Teste:** com `fetch` rejeitado (e com `ok:false`), `atuAplica()` não chama `unregister`, `caches.delete` nem `reload` e mostra o texto de erro.

### TELAS-4 · Com sinal ruim o app instalado não abre, mesmo com tudo guardado
- **Tipo:** bug
- **Gravidade:** alta
- **Onde:** app/sw.template.js (`fetch`, ramo `req.mode === 'navigate'`)
- **O que acontece:** a página é "rede primeiro" sem limite de tempo. Sem nenhuma internet, ele abre na hora; com a rede ligada mas muda (metrô, wi-fi sem saída), fica em branco esperando.
- **Prova:** CONFIRMADO. `node sw1.js` (servidor aceita e não responde) → `NAO abriu: Timeout 60000ms`.
- **Conserto:** se a rede não responder em 4 s, abrir a guardada e deixar a rede terminar por trás (`Promise.race` e `e.waitUntil`). Texto pronto em `repoF/app/sw.template.js`; com ele, `node sw1f.js` → `abriu 4.1 s`.
- **Teste:** rodar o `sw.js` no Node com `fetch` que nunca responde e `caches` de mentira: `respondWith` resolve com a página guardada.

### TELAS-5 · Uma página de erro do servidor toma o lugar do jogo guardado
- **Tipo:** bug
- **Gravidade:** média (precisa de uma falha do GitHub Pages na hora de abrir)
- **Onde:** app/sw.template.js (mesmo ramo; o `put` não confere `r.ok`)
- **O que acontece:** se o site responder 503 ou 404 uma vez, o app mostra o erro e guarda essa página; depois, sem internet, abre o erro no lugar do jogo.
- **Prova:** CONFIRMADO. `node sw1.js`: após um 503, sem internet, a tela é `503 fora do ar`.
- **Conserto:** só guardar com `r.ok`; com erro, responder com a guardada. Testado (`sw1f.js`: abre a v12.14 com o 503 e depois sem internet).
- **Teste:** o mesmo do TELAS-4, com `fetch` devolvendo `ok:false`: nenhum `put`, e a resposta é a guardada.

### TELAS-6 · Com o celular em pé, a lojinha fica sem lugar para os produtos
- **Tipo:** bug
- **Gravidade:** média (no app instalado no Android a tela é travada deitada; no navegador, não)
- **Onde:** src/40-interface.js:35 (`fit`)
- **O que acontece:** em pé (390×844) o palco fica com 243 px de altura e sobram 600 vazios. Na lojinha, a grade dos cartões fica com altura zero em Melhorias: não dá para ver nem comprar nada, e o botão "Começar o dia" sai cortado. No menu é preciso rolar para achar os botões. Só aparece o aviso "Gire o celular para jogar melhor".
- **Prova:** CONFIRMADO. `node pe.js` → `palco 243, grade [472,472,0]`, e olhei a captura. O `tests/menu_fit.py` só confere tamanhos deitados.
- **Conserto:** em pé, o palco usar a altura toda: `const sh = vh > vw ? vh : <conta de hoje>`. Simulei no navegador (`pf.js`): a grade passa a 422 px, e menu, grupos e Melhorias cabem; o jogo continua no meio. Falta conferir o dia jogado em pé.
- **Teste:** acrescentar (390,844) e (360,740) à lista do `menu_fit.py`.

### TELAS-7 · O som desligado volta a cada vez que se abre o jogo
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/11-base.js:29 (`Sfx.muted`) e src/16-jogo.js:2763
- **O que acontece:** a escolha só fica na memória, e o único botão de som está na barra do dia: quem desligou ouve a música do começo de novo, e não há como calar no menu, na abertura nem na lojinha.
- **Prova:** CONFIRMADO. `node ui2.js`: desligado → recarregou → ligado; nenhuma chave no localStorage.
- **Conserto:** gravar `lcc2_mudo` ao tocar no botão e ler ao iniciar. Escolha de design: pôr o botão também no menu e na pausa (sugerido: na pausa e no menu, com o mesmo ícone).
- **Teste:** tocar no som, recarregar com o mesmo armazenamento: `Sfx.muted` é true.

### TELAS-8 · O botão voltar do Android sai do jogo no meio do dia
- **Tipo:** bug (ou melhoria: não achei decisão nos docs)
- **Gravidade:** média
- **Onde:** src/43-telas.js (não há `popstate` nem `history` em `src/`)
- **O que acontece:** voltar, em qualquer tela, deixa a página; no dia, perde o dia em andamento. Em painéis como o Manual, o esperado é só fechar o painel.
- **Prova:** CONFIRMADO no navegador: `node resto.js` → jogando, `goBack()` → `about:blank`. SUSPEITA no app instalado (deve fechar); falta um aparelho.
- **Conserto (escolha de design):** guardar uma entrada com `history.pushState` ao sair do menu e, no `popstate`, pausar (no dia) ou fechar o painel, repondo a entrada. Sugerido: no menu, deixar sair.
- **Teste:** disparar `popstate` jogando: o estado vira `paused`.

### TELAS-9 · Espaço, P ou tecla segurada fazem o que não deviam
- **Tipo:** bug
- **Gravidade:** baixa (só com teclado)
- **Onde:** src/43-telas.js:412-435 (`keydown`)
- **O que acontece:** (a) com o Manual aberto pela pausa, espaço ou P fecha o Manual e recomeça o dia por trás; (b) segurar Enter pula a conversa inteira; segurar P liga e desliga a pausa sem parar.
- **Prova:** CONFIRMADO. `node ui1.js` → `espaco com o Manual aberto -> playing`; `node resto.js` → 20 repetições de Enter fecham uma conversa de 4 falas; `P segurado: paused playing paused playing...`.
- **Conserto:** `if (e.repeat) return;` no começo, e só chamar `game.resume()` se `#ov-pause` estiver com a classe `show`. (O Esc que não fecha o Manual já está com outro revisor.)
- **Teste:** pausa → Manual → espaço: continua `paused`. Enter com `repeat:true` não muda a fala.

### TELAS-10 · Logo depois de publicar, o cache novo pode guardar o jogo velho
- **Tipo:** bug
- **Gravidade:** baixa (só sem internet, e some na próxima abertura com internet)
- **Onde:** app/sw.template.js (`install`, `c.addAll(PRECACHE)`) e app/build.py (lista PRECACHE)
- **O que acontece:** o `addAll` aceita a cópia do cache do navegador (o Pages manda guardar 10 minutos). O service worker novo se instala com a página antiga. A lista também tem `./` e `index.html`, que são o mesmo arquivo de 1,58 MB: baixado e guardado duas vezes.
- **Prova:** CONFIRMADO. `node sw3.js` → no cache da v12.99, `./` e `index.html` são v12.14.
- **Conserto:** `c.addAll(PRECACHE.map(u => new Request(u, { cache:'reload' })))`. Testado (`sw3f.js` → v12.99). Se quiser baixar uma vez só, tirar `index.html` da lista e usar `./` como reserva (essa parte não testei).
- **Teste:** ler o `sw.js` montado e conferir o `cache:'reload'`.

### TELAS-11 · O som da abertura continua com o jogo em segundo plano
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** src/43-telas.js:436-437 e src/11-base.js:38 (`Sfx.resume`)
- **O que acontece:** ao esconder a página só se chama `game.pause()`, que age apenas no dia. Na abertura, as notas já marcadas seguem tocando.
- **Prova:** CONFIRMADO que o áudio não para: `node fundo.js`, 2,5 s depois do toque e com a página escondida (evento simulado), o contexto segue `running`, com notas marcadas até 3,8 s à frente. SUSPEITA no iPhone: depois de uma ligação o estado pode ser `interrupted`, que o `Sfx.resume` não trata; falta um aparelho.
- **Conserto:** ao esconder, `Sfx.ctx.suspend()`; ao voltar, `Sfx.resume()`, que passa a aceitar qualquer estado que não seja `running` nem `closed`.
- **Teste:** com `ctx` de mentira, `hidden = true` chama `suspend`, e voltar chama `resume`.

### TELAS-12 · Sem internet, "Abrir a v11" mostra a versão de hoje
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** app/sw.template.js (reserva da navegação)
- **O que acontece:** a versão antiga não está guardada, e a reserva é sempre o `index.html`: o endereço é `versoes/v11.html`, mas a tela é a v12.14.
- **Prova:** CONFIRMADO. `node fundo.js` → `versoes/v11.html sem internet -> versoes/v11.html v12.14`.
- **Conserto:** não usar a reserva quando o caminho tiver `/versoes/` (testado em `repoF`: aparece o erro de sem internet do navegador). Melhor, responder com uma página curta: "Sem internet: esta versão antiga não fica guardada no aparelho." (texto a aprovar).
- **Teste:** navegação para `/versoes/` com a rede falhando não devolve o `index.html`.

### TELAS-13 · Alvos de toque pequenos e textos pouco legíveis no celular deitado
- **Tipo:** acesso
- **Gravidade:** baixa
- **Onde:** src/01-estilo.css (`.qm`, botões das tarefas, `.toggle`, links do painel Versões, `.btn[disabled]`, `strong` dos cartões da equipe)
- **O que acontece:** em 844×390 e 667×375 (referência usual: 44 px): "?" dos cartões com 26 px (22 nos Desafios); tarefas da Dani, do Joca e da Cami, e os modos de TV e música, com 28 px de altura; links "Abrir a vN" com 14 px, um embaixo do outro. Contraste abaixo de 4,5: azul dos valores nos cartões da equipe e do selo "versão atual" (3,48, com 10 e 11 px) e botões desligados que ainda informam algo, como "Já comprado" e "Tem: Banquinhos de madeira" (2,42).
- **Prova:** CONFIRMADO. `node telas.js` (`peq.json`) e `node ultimo.js` (parte CONTRASTE).
- **Conserto (escolha de design):** o mais simples é aumentar só a área de toque, com um `::after` invisível no "?" e nos links, sem mudar o desenho; escurecer o azul desses textos; e, nos botões desligados que informam, menos transparência. A lojinha não pode crescer (`menu_fit.py`), então as tarefas de 28 px podem ficar.
- **Teste:** `menu_fit.py` medir a altura dos links do painel Versões.

## Achados que outros revisores também têm (confirmo, sem contar aqui)
- **Gol do Brasil só uma vez por sessão** (EQUIPE-5; src/16-jogo.js:136): CONFIRMADO por `gol.js`. Uma varredura em `src/` não achou outro código engolido por comentário.
- **Segundo dedo solta o arrasto** (TOQUE-2; src/43-telas.js:392-410): CONFIRMADO com toques reais do Chromium (`ui2.js dois`; com um dedo, `ui2.js`, senta).
- **Funções sem uso** `arcoOf`, `drawGeladeira` e `abPessoaFoto` (DADOS): mesma conclusão.
- `app-and` e `app-ios` são só marcação: dão nome às seções pelo `aria-labelledby` (02-telas.html:274-284). Devem ficar.
- `endless-msg` (02-telas.html:225) é um parágrafo de texto fixo: o id pode sair, o texto fica.
- Nenhum id usado no JS falta no HTML (`ids.py`).

## Conferido, sem erro
- Toque duplo em Continuar, Lojinha e Começar o dia, em 5 tamanhos de tela (`duplo.js`): nenhum dia pulado nem cobrança dobrada.
- Fim do dia nos 4 pontos sem `undefined` nem `NaN` (`resumo.js`).
- O primeiro toque libera o som no Android emulado; o laço limita o passo a 0,05 s e pede um quadro por vez; esconder a aba durante o dia pausa.
- `prefers-reduced-motion`: as animações do CSS da nota do Gúgou e a transição dos botões têm regra própria.
- Ranking local (só no modo dev) e relatórios guardados (até 200): lidos, sem erro achado.

## Lido
Inteiros: src/43-telas.js, src/42-resultados.js, src/30-ranking.js, src/18-abertura.js, src/19-conversa.js, src/00-topo.html, src/02-telas.html, src/01-estilo.css, montar.py, app/build.py, app/sw.template.js, app/.gitignore, .github/workflows/app.yml.
Em parte, para seguir as chamadas: src/11-base.js (1-173), src/40-interface.js (1-262, 640-741), src/41-lojinha.js (1300-1450), src/12-clientes.js (76-420), src/16-jogo.js (30-622, 1288-1325, 1470-1585, 2215-2240, 2600-2616, 2665-2675, 2740-2937), tests/harness.js (quase todo).

## Não conferido
- **Aparelho de verdade:** iPhone (som depois de ligação, recorte da tela, links das versões antigas no app instalado) e Android (botão voltar no app instalado). Tudo foi no Chromium do Playwright.
- **Versões antigas de verdade:** `versoes/` é bloqueada para leitura; o TELAS-1 foi provado com a v12.7, e não conferi se cada link do painel tem o arquivo.
- **Site no ar:** testei com um servidor local; não abri o GitHub Pages nem rodei o workflow.
- **Limite do localStorage cheio:** `lsSet` falha em silêncio (12-clientes.js:84-91). Pelo tamanho dos dados é improvável; não provei.
- **Dia jogado com o celular em pé** depois do conserto do TELAS-6.
- **CSS que não casa com nada:** a varredura (`telas.js`) não passou por todas as telas, então a lista dela tem falsos; só `.cx-aval` foi confirmado à parte.
- **Smokes com os consertos:** não rodei; `repoF` só passou pelas provas daqui.
