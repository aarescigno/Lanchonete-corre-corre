# Achados: LOJA (v12.14)

Scripts em `/tmp/claude-0/s/621181760904/scratchpad/prova/LOJA/`. `game-ok.js` é a cópia do `tests/game.js` com os consertos de LOJA-1, 2, 3, 4 e 5 (só o rodapé, na 3) aplicados: as provas passam a dar certo e, dos 29 smokes que tocam nessas funções, só o `smoke42` falhou, uma vez em duas (ele também falha às vezes sem os consertos: LOJA-13).

**Preço do cartão × caixa: sem divergência.** `precos.js` tocou 538 botões com preço (4 pontos, 3 saves, 15 seções, com o 2º toque): saiu do caixa sempre o valor escrito, e o botão apagado nunca cobrou.

### LOJA-4 · "Desfazer" apaga a toalha comprada e o dinheiro não volta
- **Tipo:** bug
- **Gravidade:** alta pela régua do roteiro (perde dinheiro), mas pequena: R$ 12 por mesa
- **Onde:** src/16-jogo.js:2182 (`buyToalha`) e 2194 (`buyToalhas`)
- **O que acontece:** mover (ou arrumar, ou pintar) uma mesa, comprar o enfeite da mesa (R$ 12 cada) e tocar em "Desfazer": o arranjo guardado não tem a toalha comprada depois, ela some das mesas mexidas e o dinheiro não volta. Compra e venda de mesa já zeram o Desfazer; a toalha, não.
- **Prova:** CONFIRMADO. `node a1.js` → `buyToalhas true gastou 48 com toalha 4` / `desfazer true com toalha 3 bank 952` (com o "Arrumar", que copia todas as mesas, somem mais).
- **Conserto:** `this.salaoUndo = [];` logo depois do `m.t = 1` nas duas funções, como nas outras compras. Testado.
- **Teste:** mover, `buyToalhas()`, `desfazerSalao()`: o número de mesas com `t` não cai.

### LOJA-1 · "Precisa do curso de undefined." no curso Vegetariano
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/41-lojinha.js:1107 e 1116 (`buildCursos`)
- **O que acontece:** na área industrial, sem o curso de Salgados assados (só vendido lá) ou o de fritos, o cartão "Curso de Vegetariano" mostra "Precisa do curso de undefined.". Todo jogador que chega à área industrial vê isso até comprar os assados. Desde a v12.10 o nome fica em `degraus[ponto].nome`, e o código ainda lê `cursoOf(d).nome`.
- **Prova:** CONFIRMADO. `node a2.js` → `industrial / nenhum curso → Curso de Vegetariano Precisa do curso de undefined. Comprar R$ 120 ? [desligado: false]`. Visto também no navegador (1220x700 e 568x320).
- **Conserto:** na 1116, trocar `falta(lis.find(falta)).nome` por `falta(lis.find(falta)).degraus[game.ponto.id].nome` (testado: "Precisa do curso de Salgados assados."). Escolha de texto: o botão Comprar fica aceso (certo: a `spec-v8.6.11.md:11` diz que é o **prato** que depende do outro curso, não o curso), então a frase engana. Opções: (a) só corrigir o nome; (b) `<nome do 1º prato que falta> pede o curso de <nome>.`, ex.: "Empada de palmito pede o curso de Salgados assados.". Sugerida: (b).
- **Teste:** industrial com `cursos:{}`: o cartão tem "Salgados assados"; e nenhum texto, `title` ou `aria-label` da lojinha, nos 4 pontos e em todas as seções, tem `undefined` ou `NaN` (o laço está pronto no `a2.js`).

### LOJA-2 · "Desfazer" continua valendo depois da mudança de ponto
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/16-jogo.js:1682 (`trocaPonto`) e 2208 (`desfazerSalao`)
- **O que acontece:** quem mexe numa mesa e muda de ponto na mesma lojinha acha o "Desfazer" aceso no salão novo. O toque traz o arranjo do ponto antigo. Da Avenida para o Terraço, volta a mesa que a mudança vendeu, com o dinheiro da venda no caixa, e o salão passa do teto (22 lugares de 20). Em outro caso, a mesa volta para fora do salão ("Fora do salão."). O excesso só some ao recarregar a página.
- **Prova:** CONFIRMADO. `node a8.js` → `Avenida: mesas 7 lugares 22` / `Terraço: mesas 6 lugares 18 caixa mudou -4875 (mudança 5000…)` / `Desfazer x1: mesas 7 lugares 22 de 20 | devolveu dinheiro? 0` / `recarregado: lugares 18 mesas 6`. `node a7.js` (pelos botões da tela) → `Desfazer aceso logo depois da mudança: true` nas 3 mudanças; no Terraço, `problema: Fora do salão.`
- **Conserto:** no começo de `trocaPonto`: `this.salaoUndo = []; this.salaoSel = this.estoqueSel = -1;` (cobre também o modo dev). Testado.
- **Teste:** Avenida cheia, `guardarMesa(0)`, `mudarPonto()`: `salaoUndo.length === 0`, `desfazerSalao()` é false, `lugaresTot <= ponto.lugares`.

### LOJA-3 · O rodapé da lojinha esquece o aluguel, e o "Luz e gás" o inclui
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/41-lojinha.js:1506 (`buildShopTela`), 959 (`buildSalao`) e 1184 (`buildDivulga`)
- **O que acontece:** "No fim do dia saem: … contas R$ 42" em todos os pontos, mas o dia cobra R$ 162 (industrial), R$ 442 (Avenida) e R$ 1.242 (Terraço): a chamada não passa o ponto. Ao contrário, no Salão e em Contas do dia aparece "Luz e gás: R$ 1242 por dia (R$ 3 por mesa e R$ 1 por lugar)", com o aluguel somado; o fim do dia (src/42-resultados.js:131) separa os dois. O rodapé some em telas de até 460 px de altura, no Salão e no Caixa.
- **Prova:** CONFIRMADO. `node a1.js` → `terraco aluguel 1200 | rodapé: contas R$ 42 | cartão: Contas do dia 65 Luz e gás: R$ 1242 por dia ? | cobrado no dia: 1242`.
- **Conserto:** na 1506, `contasDia(game.tables, game.ponto)`. Nas 959 e 1184, tirar o aluguel do "Luz e gás": `contasDia(game.tables, p) - p.aluguel`; na 1184, com aluguel, o texto fica "Aluguel e luz: R$ 1242 por dia" ou "Aluguel R$ 1200 · luz e gás R$ 42 por dia" (sugerida: a segunda, igual ao fim do dia).
- **Teste:** nos 4 pontos, o "contas R$ X" do rodapé é igual a `contasDia(g.tables, g.ponto)`, e o "Luz e gás" do Salão é esse valor menos o aluguel.

### LOJA-6 · No celular deitado, o "?" cobre o nome do cartão e o canto do botão Comprar
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/01-estilo.css:264, 384 e 393
- **O que acontece:** em 568x320 o "?" fica em cima do nome de 5 itens (Compactador, Águas saborizadas, Ar-condicionado, Tênis de amortecimento e Climatização central). E, nos cartões com nome de uma linha, ele invade 6 a 7 px do canto do botão Comprar em 568x320 e em 844x390 (uns 45 nomes): o toque ali abre o Manual em vez de comprar.
- **Prova:** CONFIRMADO. `node p6.js` (Playwright, 247 cartões, 4 pontos) e recorte conferido. Medido com a fonte reserva (o Google Fonts fica bloqueado aqui); com a fonte do jogo a lista pode mudar um pouco.
- **Conserto:** no `@media (max-height:460px)`: `#ov-shop .item .qm{top:0;right:0}` e `#ov-shop .item b{padding-right:20px;min-height:26px;font-size:11px}`. Testado nos dois tamanhos: zero nomes e zero botões cobertos. Com 11,5 px sobra o Tênis de amortecimento.
- **Teste:** no `menu_fit.py`, em 568x320 e 844x390, o retângulo do `.qm` não cruza o texto do `b` nem o botão do cartão (o laço está pronto no `p6.js`).

### LOJA-7 · Pelo teclado, cada compra e cada "?" jogam o foco para o começo da página
- **Tipo:** acesso
- **Gravidade:** média (só para quem usa teclado ou leitor de tela)
- **Onde:** src/41-lojinha.js:1482 (`buildShop`) e src/40-interface.js:735 (`fecharManual`)
- **O que acontece:** a lojinha apaga e refaz a grade a cada toque, e o botão focado deixa de existir. Depois de comprar, abrir o Manual ou voltar dele, o foco vai para o `body`, e a pessoa recomeça o Tab do zero. O Esc não fecha o Manual aberto pelo "?". O texto do 2º toque e o novo saldo também não são anunciados (as únicas regiões `aria-live` são as da Missão zero, da abertura e das conversas).
- **Prova:** CONFIRMADO. `node p1.js` → `"antes":"BUTTON.btn \"Comprar R$ 80\"","depoisCompra":"BODY" … "manualFoco":"BODY" … "escFecha":false … "focoVolta":"BODY"` nos 3 tamanhos. A rolagem volta certa (105 → 103).
- **Conserto:** no `buildShop`, antes de refazer, se `document.activeElement` está dentro de `#shop-grid`, guardar o `data-ficha` do cartão e o índice do botão nele; depois, focar o mesmo (ou o 1º botão aceso do cartão), com `focus({preventScroll:true})`. No Manual: ao abrir, focar o `btn-manual-voltar`; no `fecharManual`, chamar `showOnly` antes e focar o "?" de onde veio; Esc com o Manual aberto chama `fecharManual`. O anúncio do saldo é opcional: `aria-live="polite"` no `#shop-bank`.
- **Teste:** Playwright: focar um Comprar, tocar, `document.activeElement` continua dentro de `#shop-grid`; abrir o "?", Esc, o foco volta ao "?".

### LOJA-5 · No Terraço, o "Balcão de drinks maior" aparece com o desenho das águas saborizadas
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** src/41-lojinha.js:1461 (`upgradeCartoes`)
- **O que acontece:** o código troca o ícone de toda melhoria com `porNivel`, pensando só na `maquina` (água → jarra → águas). Desde a v12.13.3 o `balcaoDrinks` também tem `porNivel` (R$ 550 no Terraço) e ganha três garrafas no lugar do balcão.
- **Prova:** CONFIRMADO por recorte no navegador (Avenida: balcão com dois copos; Terraço: três garrafas) e pela linha 1461.
- **Conserto:** `upgradeIcon(u.id === 'maquina' && pv0 !== u ? (game.ponto.nivel >= 3 ? 'aguas' : 'jarra') : u.id)`.
- **Teste:** com `upgradeIcon` observado (ou pelo `data-` do canvas, se houver), o cartão do Terraço pede `balcaoDrinks`; na industrial e na Avenida, a `maquina` segue com `jarra` e `aguas`.

### LOJA-8 · "Cursos: 1 por dia." na Avenida e no Terraço, onde são 2
- **Tipo:** texto
- **Gravidade:** baixa
- **Onde:** src/41-lojinha.js:1502 e src/02-telas.html:195
- **O que acontece:** desde a v12.10.3 (`CURSO_DIA = { 1:1, 2:1, 3:2, 4:2 }`) o Tonhão faz 2 cursos por lojinha nesses pontos, mas o topo segue dizendo 1; quem lê não tenta o segundo.
- **Prova:** CONFIRMADO. `node a5.js` → `2º curso no mesmo dia ainda aceso na Avenida: 9`, comprou o segundo, com o topo em `Cursos: 1 por dia.`
- **Conserto:** `'… Cursos: ' + CURSO_DIA[game.ponto.nivel] + ' por dia.'` (cada pessoa da equipe continua com o seu, um por dia).
- **Teste:** o topo diz 1 na Garagem e na industrial e 2 na Avenida e no Terraço (`smoke23` e `smoke32` só pedem "à vontade").

### LOJA-9 · O resumo do Caixa para colar no chat sai com dados trocados
- **Tipo:** bug
- **Gravidade:** baixa (é o texto que o jogador manda nos retornos)
- **Onde:** src/41-lojinha.js:1334, 1337 e 1340 (`caixaResumo`)
- **O que acontece:** (1) a devolução dos cursos do Tonhão sai como "Devolução do salão", enquanto a tabela diz "dos cursos do Tonhão"; (2) o nível da Dani sai um a mais que na tela ("nível 1 de 3" vira "Dani nível 2", e a aprendiz vira "nível 1"); (3) Joca, Cami, Anselmo e Lia não aparecem; (4) "Para onde foi" lista valor negativo ("salão -60") quando houve venda de mesa.
- **Prova:** CONFIRMADO. `node a3.js` → `Devolução do salão: +120 · saldo 1020` com a tabela em `Devolução dos cursos do Tonhão de outros pontos: +R$ 120`; `Para onde foi (1 dia): … salão -60`. `node a4.js` → `eq.dani 2 → cartão "Dani · nível 1 de 3" | resumo: … Dani nível 2`.
- **Conserto:** incluir `r.devK === 'cursos' ? 'dos cursos do Tonhão'`; Dani: `eq.dani > 1 ? 'Dani nível ' + (eq.dani - 1) : eq.dani ? 'Dani aprendiz' : 'sem Dani'`; depois dela, só quem está contratado: `Joca nível (joca-1)`, `Cami nível cami`, `Anselmo nível (anselmo-1)`, `Lia nível lia` (confira cada número com o título do cartão); filtro `t.v > 0`.
- **Teste:** com o save do `a3.js`: "dos cursos do Tonhão", nenhum "-" no "Para onde foi" e os 5 nomes com o mesmo nível do cartão.

### LOJA-10 · O molho da Rosa e a barraca junina ficam acesos sem dinheiro
- **Tipo:** regra
- **Gravidade:** baixa
- **Onde:** src/41-lojinha.js:1091 (`buildRosa`) e 1100 (`buildBarraca`)
- **O que acontece:** todo cartão da lojinha apaga o Comprar quando falta dinheiro, menos esses dois: o botão fica amarelo e o toque só faz o som de erro.
- **Prova:** CONFIRMADO. `node limite.js` (caixa = preço − 1, 623 casos) → `terraco … "Aprender R$ 800" 1 a menos disabled false saiu 0` e `"Montar R$ 40|80|150" 1 a menos disabled false saiu 0`. São os únicos. As specs v10.6 e v10.8 não falam em deixar aceso.
- **Conserto:** 3º parâmetro do `shopBtn`: na Rosa, `devLivre() || game.save.bank >= ROSA.preco`; na barraca, `!own && (devLivre() || game.save.bank >= p)`.
- **Teste:** com caixa = preço − 1, `disabled` é true nos dois; com o preço exato, compra.

### LOJA-11 · O aviso do curso aparece no cartão de outra pessoa
- **Tipo:** texto
- **Gravidade:** baixa
- **Onde:** src/41-lojinha.js:555, 618, 643, 670, 684 e 1105 (`game.cursoMsg`, um só para todos)
- **O que acontece:** depois de um curso do Tonhão, "O Tonhão foi fazer o curso de Panquecas!" aparece no topo das seções da Dani, do Joca, da Cami e do Anselmo até o dia seguinte. A seção da Lia não mostra aviso nenhum.
- **Prova:** CONFIRMADO. `node a5.js` → `dani/joca/cami/anselmo [ 'O Tonhão foi fazer o curso de Panquecas!' ]`, `lia []`.
- **Conserto:** guardar também de quem é (`this.cursoMsgDe = 'tonhao'|'dani'|…` em cada `buy*Curso`), mostrar em cada seção só o da pessoa, e no Cardápio, qualquer um; pôr a linha também na seção da Lia.
- **Teste:** compra do Tonhão: a mensagem só no Cardápio; compra da Lia: na seção da Lia.

### LOJA-12 · Cada toque refaz e redesenha a seção inteira
- **Tipo:** desempenho
- **Gravidade:** baixa
- **Onde:** src/41-lojinha.js:1482 (`buildShop`) e src/40-interface.js:464 (`tipCanvas`)
- **O que acontece:** com a CPU 4 vezes mais lenta (um celular simples), cada toque leva 224 ms no Cardápio do Terraço (18 desenhos), 210 no Salão e 160 no Luxo. Perto da metade do tempo do Cardápio é criar os canvases dos ícones, que quase nunca mudam. O "Ver cursos" (41:461) refaz a tela duas vezes.
- **Prova:** CONFIRMADO (medido): `node p2.js` e o perfil do `p3.js` (Cardápio: 24,8 de 44,8 ms em `tipCanvas`). SUSPEITA de que o jogador sinta: falta medir num celular de verdade.
- **Conserto:** guardar o canvas pronto num `Map` pela chave (função, id, nível do ponto, tamanho) no `upgradeIcon`, no `cursoIcon` e no `cursoItemIcon`, e reaproveitar o mesmo nó ao refazer (se ele já está na tela, desenhar outro); esvaziar ao mudar de ponto. No "Ver cursos", o callback devolve `false` sem o som de erro, ou usa um botão comum.
- **Teste:** dois `buildShop` seguidos no Cardápio não criam canvas novo (contar `createElement('canvas')`).

### LOJA-13 · `smoke42` falha às vezes sem ninguém ter mexido no código
- **Tipo:** regra (teste)
- **Gravidade:** baixa
- **Onde:** tests/smoke42.js:81 e 86, checagem "VIP ×2 do sorteio (30% dos grupos…)"
- **O que acontece:** 3 falhas em 14 rodadas com o jogo intacto (saiu 38%, 39% e 40%; a checagem aceita de 23% a 37%). A amostra é pequena: 40 agendas de uns 7 grupos.
- **Prova:** CONFIRMADO: 14 rodadas seguidas de `node smoke42.js`; e `node vip.js`: 60 medidas do mesmo tamanho (com um save parecido, não o do smoke) deram média 33,4%, de 28,6% a 40%, 10 delas em 37% ou mais.
- **Conserto:** na linha 81, `k<40` vira `k<400` (a variação cai de uns 3 pontos para 1, e a média de 33% cabe na faixa).
- **Teste:** 30 rodadas seguidas sem falha.

### LOJA-14 · Sobras sem uso na lojinha
- **Tipo:** morto
- **Gravidade:** baixa
- **Onde:** src/41-lojinha.js e src/01-estilo.css
- **O que acontece:** constantes calculadas e nunca usadas: `C`, `D`, `pc`, `sec` em `buildTonhao` (432); `C`, `T`, `pc`, `sec` em `buildDani` (464); `pc` e `sec` em `buildJoca` (517), `buildCami` (570) e `buildAnselmo` (631); `pc` e `sim` em `buildBanco` (1289; o `sim` roda `simulaEmprestimo` a cada desenho para nada). Classe `.cx-aval` do CSS (164) sem uso; comentário repetido (41:966-967).
- **Prova:** CONFIRMADO por busca do nome no corpo de cada função e em `src/`.
- **Conserto:** apagar.
- **Teste:** os smokes da lojinha seguem passando.

## Lido
- `src/40-interface.js` (1-741) e `src/41-lojinha.js` (1-1524), inteiros; `src/02-telas.html`, `src/01-estilo.css` (linhas muito longas cortadas em ~400 caracteres) e `src/30-ranking.js`.
- `src/43-telas.js` 1-471; `src/16-jogo.js` 60-112, 379-424, 1573-2400 (todas as compras); `src/12-clientes.js` 80-175; `src/10-constantes.js` 60-380, 575-800, 1275-1300, 2098-2232.
- Conferido e certo: preço × caixa (acima); ordem e limites de cada degrau; "livre"/"reservado"; rolagem depois do Manual; copiar com e sem `clipboard`; `localStorage` protegido por `try`; ranking e nomes sempre por `textContent` (não há `innerHTML` em `src/`); ouvintes ligados uma vez; as 5 abas do dev nos dois jeitos: 398 botões tocados, sem erro.

## Não conferido
- As telas com a fonte de verdade (o Google Fonts é bloqueado aqui) e num celular real; o arrasto de mesas com dois dedos e o `pointercancel` do editor.
- Os textos das fichas do Manual uma a uma e as `LIBERA` da História nos caps. 1 a 3 (só amostras).
- O dev Livre mostra "Comprar R$" nos cursos em vez de "grátis" como nos outros botões; não achei spec que diga qual vale, por isso não entrou como achado.
