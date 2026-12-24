# CENAS: a abertura e o final (`src/18`, `25`, `27`, `28`)

As trocas de texto abaixo foram testadas em cópia (página montada das partes de `src/` no scratchpad, com `TROCAS=...json`); scripts em `/tmp/claude-0/s/621181760904/scratchpad/prova/cenas/`. As linhas são as da v12.14. Os consertos 1 a 7 foram aplicados juntos numa cópia do `game.js` (`prova/cenas/game_fix.js`): a varredura das 20 cenas segue sem erro, e os `smoke72` a `79`, `82`, `88` e `91` a `95` passam inteiros, sem mudar nenhuma checagem.

### CENAS-1 · Na última cena do final, a mão da Bia fica solta do braço
- **Tipo:** bug
- **Gravidade:** média (é a cena do "Fim"; aparece em todo final, com 1, 2 ou 3 estrelas, por uns 6 dos 9 s)
- **Onde:** src/28-final.js:803 (`AB2_CENAS.roda`); junto, a linha 813 e src/27-abertura-nova.js:471
- **O que acontece:** a Bia é desenhada sem o `s`, então sai no tamanho padrão do `abBia` (`abEsc('bia')` = 2,86), mas a mão, a colher e o balão são calculados com `sb = abEsc('bia',AB2.k)` = 3,94. Resultado: de p 0 a 0,6 há uma segunda mão com a colher flutuando acima da panela, longe do braço (em p 0,62 é uma bola marrom no ar); a Bia fica 28% menor do que na mesma cozinha da cena 8 da abertura; e o balão "Comida boa é carinho..." sai uns 90 px acima da cabeça dela, com o bico em cima do retrato da Rosa, como se a foto falasse.
- **Prova:** CONFIRMADO. Todas as outras chamadas passam o `s` (`s:sa` em 27:1570, 1619 e 1662; `ab2TeBia` em 28:238); capturas de `folha.js fin roda` com e sem `troca_roda.json`: com o `s`, a mão encosta no braço em todos os instantes.
- **Conserto:** três trocas (testadas juntas, a foto fica inteira à vista com o halo e o balão aponta para a Bia):
  1. 28:803: `abBia(cc,bx,Y,{ roupa:1,` → `abBia(cc,bx,Y,{ s:sb,roupa:1,`
  2. 28:813: `-180] };` → `-230] };`
  3. 27:471 (a Bia no tamanho certo cobriria metade da foto): `if (o.foto && tarde) ab2FotoParede(c,1,o.fotoHalo || 0);` → `if (o.foto && tarde){ c.save(); c.translate(0,-50); ab2FotoParede(c,1,o.fotoHalo || 0); c.restore(); }`. Só a `roda` usa `o.foto`.
- **Teste:** no texto do `game.js`, nenhuma chamada `abBia(cc,bx,Y,{` sem `s:` logo depois (regex `/abBia\(cc,bx,Y,\{(?!\s*s:)/`); e `L.AB2_CENAS.roda(ctx,0.5,5,L.ab2Cam(cena,0.5)).bia[2] === -230`.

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
- **Teste:** com `H.ctx.measureText = s => ({ width:s.length * 9.6 })` e um `H.ctx.arcTo` que anota os x e y, `drawAbertura` na cena `telefone` em t 2,5 e na `aurora` em t 5: nenhum ponto de `arcTo` de balão (raio 16) com y < 84 passa de x 990.

### CENAS-3 · Na escola, o balão cobre o cabelo e a testa da Dani e a foto da Rosa
- **Tipo:** bug
- **Gravidade:** média (a fala fica 5,5 s na tela em cima de quem fala)
- **Onde:** src/28-final.js:640 (`AB2_CENAS.escola`, o que ela devolve)
- **O que acontece:** a altura da cabeça da Dani esquece o fator `AB2.k` (1,38): ela é desenhada com `abEsc('dani',1.38 * 0.7)`, mas o balão usa `Yc - AB_ALT.dani * 0.7 - 6`, 53 px abaixo do alto da cabeça. O balão pousa na testa, esconde o cabelo inteiro e a metade de baixo do retrato da Rosa na parede.
- **Prova:** CONFIRMADO: a conta (200 × 1,38 × 0,7 = 193 contra 140) e as capturas de `folha.js fin escola` com e sem `troca_esc.json`, em 1220x600 e 844x390.
- **Conserto:** 28:640: `return { dani:[AB2_ES.dani,Yc - AB_ALT.dani * AB2.k * 0.7 + 4,110] };` (o 110 leva o balão para a direita e deixa a foto livre; testado junto com o CENAS-2).
- **Teste:** `L.AB2_CENAS.escola(ctx,0.5,4,cam).dani`: `[1]` = 496 - 200 × 1,38 × 0,7 + 4 = 306,8 (tolerância 0,1) e `[2]` = 110 (496 é o `AB2_ES.chao`).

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

### CENAS-7 · A foto da equipe é redesenhada inteira a cada quadro
- **Tipo:** desempenho
- **Gravidade:** baixa (3 s da cena `equipe`, com 2 ou 3 estrelas; num celular fraco, é onde o final engasga)
- **Onde:** src/28-final.js:534 (`AB2_CENAS.equipe`)
- **O que acontece:** a partir do clique (p 0,6), cada quadro desenha o Terraço e as 7 pessoas duas vezes: o fundo e a foto, que é um quadro parado (p 0,6, T 0). Na troca de cena (`passa`) entra ainda a cena seguinte: até 15.500 comandos de canvas por quadro (16.700 na estrela nova, quando a seguinte é a do céu); as outras ficam entre 1.300 e 8.900 (a `retrato` chega a 12.600 na troca, porque a seguinte é esta).
- **Prova:** CONFIRMADO, `node peso.js` (Chromium, 844x390 a 3x, CPU 4x mais lenta, sem GPU; o menor de 3 passadas): ms por quadro, com o salão do jogo em 44 a 72 no mesmo teste.

  | Cena | p 0,35 | p 0,7 | na troca |
  |---|---|---|---|
  | final `equipe` | 122 a 143 | **303 a 320** | **307 a 384** |
  | final `equipe` com o conserto | 122 | **157 a 176** | **167 a 217** |
  | abertura `aurora` | 114 | 124 | 207 |
  | abertura `promessa` | 164 | 129 | 151 |
  | as outras 17 | 59 a 155 | 74 a 138 | 81 a 189 |

  As três mais pesadas são `equipe`, `aurora` (na troca) e `promessa`; só a primeira foge do resto. Valem as proporções, não os ms (sem GPU). O JS sozinho leva de 1 a 10 ms por quadro mesmo com a CPU 4x mais lenta.
- **Conserto:** guardar a foto numa folha à parte, como o `drawEfoodFlash` (23-render.js) já faz. Antes de `function ab2EqQuadro` (28-final.js):
  ```js
  // a foto (o quadro de p 0,6, parado) é desenhada uma vez numa folha à parte, do tamanho em que aparece
  let ab2EqCv = null;
  function ab2EqFoto(c,cf,sf){
    const w = Math.max(1,Math.round(canvas.width * sf)), h = Math.max(1,Math.round(canvas.height * sf));
    if (!ab2EqCv || ab2EqCv.width !== w || ab2EqCv.height !== h){
      if (!ab2EqCv) ab2EqCv = document.createElement('canvas');
      ab2EqCv.width = w; ab2EqCv.height = h;
      const g = ab2EqCv.getContext('2d'); g.setTransform(w / TW,0,0,h / H,0,0); ab2EqQuadro(g,cf,0.6,0);
    }
    c.drawImage(ab2EqCv,0,0,TW,H);
  }
  ```
  e, na linha 534, `c.beginPath(); c.rect(0,0,TW,H); c.clip(); ab2EqQuadro(c,cf,0.6,0); c.restore();` → `ab2EqFoto(c,cf,sf); c.restore();`. Capturas em 1220x600 e 844x390: igual ao de hoje.
- **Teste:** contar os comandos do canvas em `equipe` p 0,8 duas vezes seguidas: a segunda gasta menos de 60% da primeira.

### CENAS-8 · Trechos da abertura e do final velhos que nada mais usa
- **Tipo:** morto
- **Gravidade:** baixa
- **Onde e conserto** (apagar; além da `abPessoaFoto`, que já está com outro revisor):
  - src/25-abertura.js:94 e 104: os gestos `braco:'aceno'` e `'mexe'` do `abTonhao` (só o `'flex'` é usado, em `tio`); a linha 95 passa a começar por `if`. Tirar os dois também do comentário das linhas 74-75.
  - src/25-abertura.js:162-169: a plaquinha e os braços do `abBraulio` (`ergue`); todas as chamadas passam `semPlaca:true`. Sai o trecho até antes do `c.restore();` final, e o `semPlaca:true` das 4 chamadas (27:809, 27:1484, 28:359, 28:396). Acertar o comentário da função.
  - src/25-abertura.js:174 e 178-184: o parâmetro `brilho` do `abPanela` (a única chamada, 28:589, não passa).
  - src/25-abertura.js:7: `segredo` no `AB_COR`.
  - src/28-final.js, contas que não mudam nada: 617 `const guarda = ... ? 0 : 0;` (sai a linha); 614 `Math.max(mex,palmas > 0 ? 0 : 0)` → `mex`; 513 `olha:corre > 0 ? 1 : 1` → `olha:1`; 389 `const k = senta, em = L(...)` → `const k = senta;`; 390 `L(L([22,-110],[40,-80],0),[24,-46],k)` → `L([22,-110],[24,-46],k)`.
  - variáveis declaradas e nunca lidas: 27:1423 `px` (cena `molho`), 27:1542 `P` (`janela`), 27:1557 `Z` (`promessa`), 28:243 `R` (`telefone`), 28:282 `sbi` (`placa`), 28:523 `Y` (`equipe`), 28:607 `K` (`escola`), 28:716 `V` (`ab2Varanda`).
  - src/27-abertura-nova.js:1720-1722: a transição `'flash'` do `ab2Trans` (nenhuma cena usa, mas está na lista do `docs/ABERTURA.md` §3, linha 48). Escolha: tirar do código e da linha do doc (sugerida) ou deixar como recurso do motor.
- **Prova:** CONFIRMADO. `node cobertura.js` (cobertura do V8 tocando a abertura e o final inteiros, 1 a 3 estrelas): nenhum desses blocos roda. `node hash.js` com `GAMEJS=game_morto.js` (a cópia sem nada disso, inclusive o `'flash'` e as variáveis soltas): os 7,6 milhões de comandos de canvas da abertura e do final, com e sem movimento reduzido, saem idênticos (mesma soma md5). Nenhum smoke nem `ferramentas/` cita os nomes, e os `smoke76`, `88` e `91` a `94` passam com a cópia.
- **Teste:** os smokes das cenas (`88`, `91` a `94`) continuam passando; não precisa de checagem nova.

## Conferido e certo
- As 11 cenas da abertura e as 8 do final e os créditos, de t 0 ao fim a cada 1/60 s, com e sem movimento reduzido, 1, 2 e 3 estrelas e estrela nova (`fuzz.js`, com um canvas que acusa): nenhuma exceção, NaN, `undefined`, raio negativo, cor ou degradê inválido, `save` sem `restore`, `globalAlpha` ou composição que vaze de uma cena para a outra. O detector foi testado com erros plantados.
- Nenhum `Math.random` nem `Date.now` nas quatro partes.
- Pular, Voltar, rever pelo botão História, estrela nova fechada no meio (toca de novo, inteira) e o save do cap. 14 fechado no meio (`cap` 15, `visto` 0, `ver` 1: o final toca de novo). O único porém é o CENAS-4.
- A equipe do save, o nome do jogador e o nível não entram em nenhuma cena; a foto traz sempre os cinco (decisão, `docs/FINAL.md` §7), e quem fala na escola é a Dani, que já está na equipe desde o cap. 2.
- Falas e legendas: nenhum erro de português; nenhuma legenda cortada.
- São decisão registrada ou gosto, não entram: a foto da equipe mostrar o próprio tripé; os créditos em y 46, 98 e 136; a Bia e o Tonhão da `ceu` entrando por transparência; o balão do Tonhão sobre a moldura da foto; "toque para seguir" pequeno e só na 1ª cena.

## Lido
- `src/18-abertura.js` (1-223), `src/25-abertura.js` (1-335), `src/27-abertura-nova.js` (1-1777) e `src/28-final.js` (1-833), inteiros; `src/43-telas.js` 95-466; `src/11-base.js` 1-110; `src/20-desenho-base.js` 1-140 e, por cima, 960-1312 (`drawPerson`, `drawBia`).
- `docs/FINAL.md` inteiro, `docs/ABERTURA.md` 1-118, os Desvios das specs v11.16, v11.17 e v11.18.
- Capturas vistas (e apagadas): 6 instantes de cada uma das 20 cenas em 1220x600, o quadro parado de cada uma com movimento reduzido, e `telefone`, `escola` e `equipe` em 844x390.

## Não conferido
- Peso num celular de verdade (com GPU): só a proporção entre as cenas, no Chromium sem GPU.
- O som ouvido: só conferi o que é agendado e o corte na troca de cena.
- O Voltar do Android dentro do app durante a abertura ou o final.
- O editor de desenhos (`ferramentas/editor.py`) com as cenas depois destes consertos.
