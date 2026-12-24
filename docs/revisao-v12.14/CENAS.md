# CENAS: a abertura e o final (`src/18`, `25`, `27`, `28`)

As trocas de texto abaixo foram testadas em cópia (página montada das partes de `src/` no scratchpad, com `TROCAS=...json`); scripts em `/tmp/claude-0/s/621181760904/scratchpad/prova/cenas/`. As linhas são as da v12.14.

### CENAS-1 · Na última cena do final, a mão da Bia fica solta do braço
- **Tipo:** bug
- **Gravidade:** média (é a cena do "Fim"; aparece em todo final, com 1, 2 ou 3 estrelas, por uns 6 dos 9 s)
- **Onde:** src/28-final.js:803 (`AB2_CENAS.roda`); junto, a linha 813 e src/27-abertura-nova.js:471
- **O que acontece:** a Bia é desenhada sem o `s`, então sai no tamanho padrão do `abBia` (`abEsc('bia')` = 2,86), mas a mão, a colher e o balão são calculados com `sb = abEsc('bia',AB2.k)` = 3,94. Resultado: de p 0 a 0,6 há uma segunda mão com a colher flutuando acima da panela, longe do braço (em p 0,62 é uma bola marrom no ar); a Bia fica 28% menor do que na mesma cozinha da cena 8 da abertura; e o balão "Comida boa é carinho..." sai ~80 px acima da cabeça dela, com o bico em cima do retrato da Rosa, como se a foto falasse.
- **Prova:** CONFIRMADO. Todas as outras chamadas passam o `s` (`s:sa` em 27:1570, 1619 e 1662; `ab2TeBia` em 28:238); capturas de `folha.js fin roda` com e sem `troca_roda.json`: com o `s`, a mão encosta no braço em todos os instantes.
- **Conserto:** três trocas (testadas juntas, a foto fica inteira à vista com o halo e o balão aponta para a Bia):
  1. 28:803: `abBia(cc,bx,Y,{ roupa:1,` → `abBia(cc,bx,Y,{ s:sb,roupa:1,`
  2. 28:813: `-180] };` → `-230] };`
  3. 27:471 (a Bia no tamanho certo cobriria metade da foto): `if (o.foto && tarde) ab2FotoParede(c,1,o.fotoHalo || 0);` → `if (o.foto && tarde){ c.save(); c.translate(0,-50); ab2FotoParede(c,1,o.fotoHalo || 0); c.restore(); }`. Só a `roda` usa `o.foto`.
- **Teste:** no smoke, trocar `ctx.ellipse`/`arc` não basta; o mais simples é conferir no fonte montado que toda chamada `abBia(cc` das cenas leva `s:` (regex em `game.js`: nenhuma `abBia\(cc,bx,Y,\{(?!\s*s:)`), e que `AB2_CENAS.roda(ctx,0.5,5,cam).bia[2] === -230`.

### CENAS-2 · Balões passam por baixo dos botões Voltar e Pular
- **Tipo:** bug
- **Gravidade:** média (a 1ª fala do final, "Alô?... É do Michelzão?!", some justamente no nome do guia)
- **Onde:** src/25-abertura.js:325-335 (`abBalao`)
- **O que acontece:** o balão só respeita a borda da tela (`TW - 16`), mas os botões ficam por cima do canvas, no alto à direita (x 994 a 1210, até y 83 nas telas de celular). Falas cobertas (segundos em que os botões tapam texto; largura tapada em px do canvas):

  | Fala | 1220x600 | 844x390 | 740x360 | 667x375 |
  |---|---|---|---|---|
  | final, telefone: "Alô?... É do Michelzão?!" (213 px) | 1,1 s, 57 px | 1,55 s, 70 px | 1,7 s, 82 px | 1,0 s, 81 px |
  | abertura, aurora: "Bem-vinda, maninha!" (198 px) | 1,05 s, 29 px | 2,1 s, 45 px | 2,9 s, 56 px | 1,6 s, 51 px |
  | abertura, despedida: "Cozinha sempre com carinho, filha." | — | 0,5 s | 2,05 s, 12 px | 1,95 s, 24 px |
  | abertura, tio: "Dinheiro eu não tenho, Bia..." | 0,15 s | 0,15 s | 0,2 s | 0,25 s |

  Com movimento reduzido, a da aurora encosta no Voltar em 1220x600.
- **Prova:** CONFIRMADO: `TROCAS=troca_bal.json node baloes.js` (percorre as 20 cenas a cada 0,05 s, com as fontes de verdade, em 6 tamanhos de tela, e cruza cada balão com o retângulo dos dois botões) e captura em 844x390.
- **Conserto:** testado, zera a tabela nas 6 telas e não dá salto (o limite varia com a altura do balão). Em `abBalao`, trocar a linha 329 por:
  `const y = Math.max(10,ay - 22 - h), lim = 990 + 214 * clamp((y - 84) / 40,0,1), x = clamp(ax + (dx || 0) - w/2,16,lim - w);   // no alto, para antes dos botões Voltar e Pular (x 990, y 84)`
- **Teste:** com `ctx.measureText` devolvendo largura de verdade (ex.: 11 px por letra), gravar os `rr`/`arcTo` do balão em `telefone` t 2,4 a 4 e `aurora` t 3,6 a 6,5: nenhum balão com topo acima de y 84 passa de x 990.

### CENAS-3 · Na escola, o balão cobre o cabelo e a testa da Dani e a foto da Rosa
- **Tipo:** bug
- **Gravidade:** média (a fala fica 5,5 s na tela em cima de quem fala)
- **Onde:** src/28-final.js:640 (`AB2_CENAS.escola`, o que ela devolve)
- **O que acontece:** a altura da cabeça da Dani esquece o fator `AB2.k` (1,38): ela é desenhada com `abEsc('dani',1.38 * 0.7)`, mas o balão usa `Yc - AB_ALT.dani * 0.7 - 6`, 53 px abaixo do alto da cabeça. O balão pousa na testa, esconde o cabelo inteiro e a metade de baixo do retrato da Rosa na parede.
- **Prova:** CONFIRMADO: a conta (200 × 1,38 × 0,7 = 193 contra 140) e as capturas de `folha.js fin escola` com e sem `troca_esc.json`, em 1220x600 e 844x390.
- **Conserto:** 28:640: `return { dani:[AB2_ES.dani,Yc - AB_ALT.dani * AB2.k * 0.7 + 4,110] };` (o 110 leva o balão para a direita e deixa a foto livre; testado junto com o CENAS-2).
- **Teste:** `AB2_CENAS.escola(ctx,0.5,4,cam).dani[1] === Yc - 200*1.38*0.7 + 4` (com `Yc = AB2_ES.chao`), e `[2] === 110`.

### CENAS-4 · Fechar o jogo no meio do final faz sumir o cartão "Fim da história"
- **Tipo:** bug
- **Gravidade:** baixa (o dinheiro, o dia e a estrela ficam certos, e o final toca de novo; perde-se só o cartão)
- **Onde:** src/43-telas.js:133-145 (`fluxoHistoria`)
- **O que acontece:** o cap. 14 fecha (`cap` 15 no save) antes de o final tocar. Quem fecha a aba ou o app no meio do final e volta vê o final de novo e o boletim, mas cai direto na lojinha: o cartão `ov-continua` ("Fim da história", o que diz que os dias continuam sem objetivo) nunca mais aparece.
- **Prova:** CONFIRMADO, `node fluxo.js` (harness; "fechar" = carregar de novo com o mesmo localStorage):
  - sem fechar: conversa → final → `ov-guia` → `ov-continua [Fim da história]` → `ov-shop`
  - fechando no final: conversa → final → (fecha; save cap 15, visto 0, ver 1) → final → `ov-guia` → `ov-shop`
  - A estrela nova (2ª e 3ª) está certa: fechada no meio, toca de novo e segue igual.
- **Conserto:** o ramo do save da v10.10 (linhas 134-135) passa a fechar como o cap. 14 quando o boletim ainda está pendente (`gs.ver === 1` é a marca de que o app fechou no meio). Tirar o `cont` de dentro do `if (game.avancaCap())` para o começo da função e usar nos dois lugares:
  ```js
  const cont = () => { contFim = () => fluxoHistoria(fim, n); contTexto(); showOnly(['ov-continua']); };
  const fimFinal = () => { gs.visto = gs.est; writeSave(sv); gs.ver === 1 ? abreBoletim(() => { gs.ver = 0; writeSave(sv); cont(); }) : cont(); };
  ```
  e, no 1º ramo: `return tocaFinal(gs.est, 0, true, gs.ver === 1 ? fimFinal : () => { gs.visto = gs.est; writeSave(sv); fluxoHistoria(fim, n); });`; no do cap. 14, `return tocaFinal(gs.est, 0, true, fimFinal);`. Fechar já no boletim ou no próprio cartão continua perdendo o cartão (como nos outros capítulos): não vale um campo novo no save.
- **Teste:** save com cap 14, `conversa:'depois'`, Terraço, `guia` est 2, visto 0, ver 1: Jogar, passar a conversa, recarregar com o mesmo store durante o final, Jogar, pular o final e o boletim → `ov-continua` com "Fim da história"; e o caminho sem fechar igual ao de hoje.

### CENAS-5 · Com movimento reduzido, o quadro da placa esconde as estrelas ganhas
- **Tipo:** acesso
- **Gravidade:** baixa (só com `prefers-reduced-motion`, mas ali é o único quadro da cena)
- **Onde:** src/18-abertura.js:54 (`FINAL`, cena `placa`)
- **O que acontece:** o quadro parado é o de p 0,8, bem quando a Bia passa na frente da placa: a cabeça e o balão "Tá perfeita, tio." cobrem "Michelzão" e duas das três estrelas. Quem joga assim nunca vê a placa inteira.
- **Prova:** CONFIRMADO, captura `grade.js fin 3 rm_fin --rm`.
- **Conserto:** `{ id:'placa', t:8, pRM:0.95, min:1, ...` (o campo já existe na `ABERTURA`). Testado com 1 e 3 estrelas: a placa inteira, as estrelas acesas e o abraço.
- **Teste:** `new Abertura('menu',true,FINAL,{est:3})` com `i = 1`: `p === 0.95`.

### CENAS-6 · Depois de clicar em Voltar, a seta para a direita não avança mais
- **Tipo:** acesso
- **Gravidade:** baixa (teclado)
- **Onde:** src/43-telas.js:420 (a abertura; o mesmo texto na 426, a conversa)
- **O que acontece:** a guarda `e.target.tagName === 'BUTTON'` existe para o Enter e o espaço (que já clicam no botão com foco), mas pega também a `ArrowRight`. Clicou em Voltar uma vez, o foco fica no botão: a seta esquerda volta, a direita não faz nada, e o Enter volta em vez de seguir.
- **Prova:** CONFIRMADO, `node teclado.js` no Chromium: `clique em Voltar → 1:carinho`, `ArrowRight → 1:carinho`, `ArrowRight → 1:carinho`, `ArrowLeft → 0:porta`.
- **Conserto:** nas duas linhas: `else if (k === 'ArrowRight' || ((k === 'Enter' || k === ' ' || k === 'Spacebar') && !(e.target && e.target.tagName === 'BUTTON')))`.
- **Teste:** disparar `keydown` `ArrowRight` com `target:{tagName:'BUTTON'}` durante a abertura: a cena avança; `Enter` com o mesmo alvo: não avança.

