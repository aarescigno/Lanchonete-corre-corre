# Achados — área TOQUE (v12.14)

Scripts: `/tmp/claude-0/s/621181760904/scratchpad/prova/TOQUE/`. Todos os consertos abaixo foram testados numa cópia do jogo (`game_fix6.js`; rodar com `GAMEJS=game_fix6.js node pN.js`); o repositório não foi tocado.

### TOQUE-1 · Na mudança para o Terraço, algumas arrumações perdem mais da metade das mesas, sem devolver o dinheiro
- **Tipo:** bug
- **Gravidade:** alta (perde mesas pagas), mas rara: 4 das 465 ordens de mesas de 20 a 24 lugares da Avenida
- **Onde:** src/10-constantes.js:594-610 (`salaoAuto`); a perda acontece em src/16-jogo.js:1692 (`trocaPonto`) seguido do `normSalao` (10-constantes.js:701), que cai no `salaoKit`
- **O que acontece:** a `salaoAuto` divide as mesas em fileiras sem mudar a ordem delas. Com oito mesas de 2 e uma de 4 bem no meio (2222 4 2222), nenhuma divisão cabe no Terraço e ela devolve `null`; o `trocaPonto` ignora o `null` e o `normSalao` troca o salão inteiro pelo kit de 4 mesas (10 lugares). O jogador paga R$ 5.000 pela mudança e chega com 4 mesas no lugar de 9, sem nada no estoque nem no caixa. A `docs/spec-v12.11.md:18` promete que cabe "qualquer mistura".
  O mesmo `null` faz a mesa comprada ir para o estoque ("Não coube no salão") com lugar sobrando: há 1 arranjo assim na área industrial, 1 na Avenida e 1 no Terraço.
- **Prova:** CONFIRMADO, `p9.js` (mudança de verdade, pelo `mudarPonto`) e `p8.js` (todas as ordens):
  ```
  222242222   | Avenida:  9 mesas 20 lugares → Terraço: 2224 4 mesas 10 lugares | voltou por venda R$ 0   | estoque 0
  2222422222  | Avenida: 10 mesas 22 lugares → Terraço: 2224 4 mesas 10 lugares | voltou por venda R$ 75  | estoque 0
  22224222222 | Avenida: 11 mesas 24 lugares → Terraço: 2224 4 mesas 10 lugares | voltou por venda R$ 150 | estoque 0
  ordens de 20 a 24 lugares: 465 | caem no kit: 4 (222242222 2222422222 2222422224 22224222222)
  ```
- **Conserto:** na `salaoAuto`, se nenhuma divisão couber na ordem do salão, tentar de novo com as mesas de 4 primeiro. Linha 599: `let l = salaoOrdena(mesas); const wid = m => 2 * tableHalfW(m);` (era `const l = ..., wid = ...`). Entre as linhas 609 e 610: `if (!best){ l = l.slice().sort((a, b) => b.seats - a.seats); go(0, 0, [], 0); }`. Testado: 0 arranjos sem caber nos 4 pontos e 0 ordens caindo no kit; quem já cabia fica igual.
- **Teste:** para cada ponto, todas as ordens de mesas de 2 e de 4 até o teto de lugares dão `salaoAuto(...)` diferente de `null` (o laço do `p8.js`; o `smoke125` só confere 3 ordens); e o `mudarPonto` da Avenida com 222242222 chega ao Terraço com 9 mesas e 20 lugares.

### TOQUE-2 · Dois dedos: o segundo dedo solta o grupo que o primeiro está arrastando
- **Tipo:** bug
- **Gravidade:** média (celular com as duas mãos)
- **Onde:** src/43-telas.js:392-410 (`pointerdown`, `pointermove`, `pointerup` e `pointercancel` do canvas); a mesma falha no editor do salão, src/41-lojinha.js:854-886 (`edEvents`)
- **O que acontece:** ninguém confere o `pointerId`. Enquanto um dedo arrasta um grupo, um toque rápido do outro dedo (na pia, numa mesa) solta o arrasto no lugar do segundo dedo: o grupo volta para a fila, ou senta na mesa em que o segundo dedo tocou.
- **Prova:** CONFIRMADO, `p5.js` (eventos no canvas com `pointerId` 1 e 2):
  ```
  dedo 1 pega e começa a arrastar: arrastando=true  estado=queue
  dedo 2 sobe da pia:              arrastando=false estado=queue   ações da Bia=1
  dedo 1 solta na mesa 1:          arrastando=false estado=queue   mesa=-      (o grupo não sentou)
  de novo, o dedo 2 toca na mesa 2 enquanto o 1 ainda arrasta:     estado=toTable mesa=2
  ```
  No editor, `p19.js`: o dedo 1 leva a mesa 3 de (300,420) para (360,420) e a palma encosta; a mesa é solta onde a palma saiu, em (320,390).
  Um segundo caso, `p18.js`: grupo já escolhido, dedo 1 parado nele, dedo 2 toca na mesa. O grupo senta, mas ao soltar o dedo 1 ele volta a ser o escolhido (`g.sel`), já sentado, e o próximo toque numa mesa é engolido. O macaco achou este (sementes 15, 35 e 111).
- **Conserto:** o arrasto é só do dedo que o começou; o outro continua podendo tocar. Em 43-telas.js: `let dedoArrasto = null; const outroDedo = e => !!game.drag && e.pointerId !== dedoArrasto;`; no `pointerdown` (linha 400), `const a0 = game.drag;` antes do `onDown` e, depois, `if (game.drag !== a0) dedoArrasto = e.pointerId;`; em `pointermove`, `pointerup` e `pointercancel` (408-410), começar com `if (outroDedo(e)) return;`. No editor: gravar `dedo:e.pointerId` no objeto `edDrag` (linha 861) e começar `pointermove`, `pointerup` e `pointercancel` com `if (edDrag && e.pointerId !== edDrag.dedo) return;` (o `pointerup` e o `pointercancel` passam a receber `e`; no `pointerup`, a checagem vem antes do `edDrag = null`). Para o segundo caso, na `seatGroup0` (16-jogo.js:1170), depois do `this.queue.splice(...)`: `if (this.drag && this.drag.g === g) this.drag = null;`, junto do `if (this.sel === g) this.sel = null;` (ver "Já achados"). Testado nos três casos.
- **Teste:** a sequência do `p5.js`: com o dedo 1 arrastando, `pointerdown` e `pointerup` do dedo 2 não mudam `g.drag`, e o `pointerup` do dedo 1 numa mesa senta o grupo; no caso do `p18.js`, `g.sel` termina `null`; no editor (`p19.js`), a mesa termina em (360,420).

### TOQUE-3 · Tocar na mesa e logo no Tonhão não põe a janela dos pedidos na fila
- **Tipo:** bug (a regra está escrita assim na `docs/spec-v12.12.md:27`, mas ela não previu este caso)
- **Gravidade:** média (o toque some sem aviso e a Bia fica parada com a comanda na mão)
- **Onde:** src/16-jogo.js:2772 (`onDown`)
- **O que acontece:** o jogador toca na mesa que quer pedir e já toca na janela, para a Bia anotar e entregar. Se o segundo toque cai na cabeça do Tonhão (32 × 54 px no meio do alvo, onde o olho vai), a Bia ainda não tem comanda nem ação `order`, e o toque conta para a dancinha. A janela não entra na fila. Na beira da janela, o mesmo gesto funciona.
- **Prova:** CONFIRMADO, `p13.js`:
  ```
  beira da janela   | fila: table → table+order | 20 s depois: comandas na mão 0
  cabeça do Tonhão  | fila: table → table       | 20 s depois: comandas na mão 1   eggs {"tonhao":{"n":1}}
  ```
- **Conserto:** a mesa que vai render comanda também conta. Na linha 2772, trocar `!this.bia.acts.some(a => a.type === 'order')` por `!this.bia.acts.some(a => a.type === 'order' || (a.type === 'table' && (t => t && t.group && t.group.state === 'wantOrder')(this.tables[a.id - 1])))`. A dancinha continua valendo com a Bia sem pedido a caminho (CA5 da v12.12). Vale também para a cabeça da Lia, no Terraço. Testado.
- **Teste:** com um grupo em `wantOrder`, tocar na mesa e em (930, 150) do salão deixa `table` e `order` na fila da Bia, e `g.eggs.tonhao` não conta.

### TOQUE-4 · Modo dev: mexer na equipe, no ponto ou no luxo com o dia pausado fecha todas as mesas
- **Tipo:** bug (só no modo dev)
- **Gravidade:** baixa
- **Onde:** src/16-jogo.js:2241 (`devRecarrega`, chamada por `devNivel`, `devPonto` e `devDesfaz`) e 2385-2394 (`devLuxoTudo`, pelo `salaoSaved`)
- **O que acontece:** o `buildTables` cria mesas novas, que nascem com `open = false` (12-clientes.js:352); só o `resetDay` as abre, e ele só roda na lojinha. Com o dia pausado, o "+" da Dani deixa 0 de 4 mesas abertas: ninguém mais senta até o fim do dia, e quem estava sentado fica numa mesa que não existe.
- **Prova:** CONFIRMADO, `p11.js`:
  ```
  sem mexer        | mesas abertas 4 de 4 | grupos em mesas que não existem mais: 0
  Dani + (devNivel)| mesas abertas 0 de 4
  Tudo do luxo     | mesas abertas 0 de 4 | grupos em mesas que não existem mais: 1 de 1
  Ponto: Avenida   | mesas abertas 0 de 4 | grupos em mesas que não existem mais: 2 de 2
  ```
- **Conserto:** recomeçar o dia. No fim do `devRecarrega`, depois do `if (this.state === 'shop') ...`: `else if (this.mode === 'carreira' && (this.state === 'playing' || this.state === 'paused')) this.resetDay(this.day.n);`. No `devLuxoTudo`, trocar `this.salaoSaved();` por `writeSave(sv); this.devRecarrega();`. Testado: 4 de 4 abertas em todos.
- **Teste:** com o dia pausado, depois de `devNivel('dani',1)`, `devLuxoTudo()` e `devPonto('avenida')`, todas as mesas têm `open` e nenhum grupo aponta para mesa fora de `g.tables`.

### TOQUE-5 · Modo dev: pular de capítulo dentro de um Desafio pausado perde o pulo e estraga a cópia do "Desfazer o pulo"
- **Tipo:** bug (só no modo dev; o save de verdade fica intacto)
- **Gravidade:** baixa
- **Onde:** src/16-jogo.js:2402 (`devCapitulo`)
- **O que acontece:** no Desafio, `this.save` é o save de mentira. O pulo guarda esse save como cópia e grava o capítulo novo, mas a volta ao menu devolve o save dev antigo à memória. O pulo some, e "Desfazer o pulo" grava o save de mentira por cima do save dev.
- **Prova:** CONFIRMADO, `p3.js`:
  ```
  após devCapitulo(5): memória dia 17 cap 5 | gravado dia 17 cap 5
  após o menu:         memória dia 12 cap 3 | gravado dia 17 cap 5
  cópia: dia 17 cap 5 _desafio true → desfaz: dia 17 cap 5 (o save dev era dia 12, cap 3)
  ```
- **Conserto:** `this.sairTreino();` no `devCapitulo`, logo depois do `if (!DEV.on || !D) return false;`. Testado: a memória e o gravado ficam no dia 17, cap 5, e o "Desfazer" volta ao dia 12, cap 3.
- **Teste:** com um Desafio pausado no modo dev, `devCapitulo(5)`, `setState('menu')`: `g.save.cap === 5`; `devDesfaz()` volta ao dia e ao capítulo de antes.

### TOQUE-6 · Modo dev: três ações deixam a lojinha ou o save fora do lugar
- **Tipo:** bug (só no modo dev)
- **Gravidade:** baixa
- **Onde:** src/16-jogo.js:2505 (`devDesfaz`), 2250 (`devPonto`) e 2460 (`montaCap`)
- **O que acontece:** (a) "Desfazer o pulo" na lojinha volta o save, mas não o `shopNext`: o botão de abrir começa o dia 50 com o save no dia 12. (b) `devPonto` muda o ponto só na memória, e recarregar a página desfaz, embora o comentário da linha 2240 diga que as ações gravam. (c) Pular para o capítulo 6 em diante põe a espada da dona Cida no save da Avenida ou do Terraço, onde ela não existe desde a v12.9.1; ela some ao recarregar.
- **Prova:** CONFIRMADO, `p10.js` e `p12.js`:
  ```
  desfez: save.dia 12 mas a lojinha abre o dia 50 → começou o dia 50
  devPonto: memória garagem, gravado terraco
  cap 6 avenida decor {"espada":1} | depois de recarregar a página: {}
  ```
- **Conserto:** (a) no `devDesfaz`, antes do `this.devRecarrega()`: `if (this.state === 'shop') this.shopNext = this.proxDia;`; (b) no `devPonto`, `writeSave(this.save);` antes do `this.devRecarrega();`; (c) na linha 2460, `if (sv.convPlanta && PONTOS.find(p => p.id === D.ponto).nivel <= 2) sv.decor = normDecor({ espada:1 });`. Os três testados.
- **Teste:** depois de cada ação, `g.shopNext === g.save.dia`, `JSON.parse(store.lcc2_save_dev).salao.ponto === g.ponto.id` e, no cap 6 em diante, `!('espada' in g.save.decor)`.

### TOQUE-7 · Modo dev: "Melhorias: Todas" tira as TVs, o fogão industrial e o assento da espera
- **Tipo:** regra (o modo dev acompanha o jogo)
- **Gravidade:** baixa
- **Onde:** src/16-jogo.js:2329-2331 (`melhoriasTodas`) e 2272-2280 (`equipeModo`)
- **O que acontece:** o botão apaga tudo de `up`, menos os itens de curso, e religa só os `UPGRADES`; as TVs, o fogão industrial e o assento, já comprados, somem. "Tudo no máximo" também chama essa função. E o `equipeModo` não mexe no Anselmo: "Tudo no máximo" o deixa no nível em que estava, e "Do começo" não o tira.
- **Prova:** CONFIRMADO, `p10.js`:
  ```
  antes  {"tvs":true,"fogaoInd":true,"assento":"banco","tenis":true}
  Todas  {"tenis":true,"corrida":true, ... ,"balcaoDrinks":true}   (sem tvs, fogaoInd e assento)
  Avenida, "Tudo no máximo": anselmo 2 | "Do começo": anselmo 3 (estava em 3)
  ```
- **Conserto:** no `melhoriasTodas`, com `on`, não apagar `tvs`, `fogaoInd` nem `assento` (com "Nenhuma", continuar apagando e pôr `this.save.equipe.tvs = 0`). No `equipeModo`, `e.anselmo = STAFF.anselmo.levels.length - 1` no `'max'` e `e.anselmo = 0` no outro caso. Atenção: a linha 2479 (o Fim da `DEV_CAPS`) usa as duas funções e já põe o Anselmo no máximo, então nada muda ali. A `docs/spec-v12.4.md:109` pediu para não mexer nessas funções naquela versão. Testado.
- **Teste:** com as três coisas compradas, `devMelhorias(true)` as mantém e `devMelhorias(false)` as tira; `devEquipe('max')` põe o Anselmo no nível 3 (no Livre o ponto não limita, como já é com a Cami e a Lia) e `devEquipe('zero')` dá 0.

## Já achados por outros revisores (confirmo; os consertos não conflitam)
- **Grupo escolhido que continua em `g.sel`:** confirmo e acrescento um caminho que não depende da Cami: tocar no grupo (escolhe) e depois arrastá-lo até a mesa. O próximo toque numa mesa é engolido (`p4.js`: 1º toque, 0 ações; 2º toque, 1 ação). Um conserto só, na `seatGroup0` (16-jogo.js), depois do `this.queue.splice(...)`, cobre os dois: `if (this.sel === g) this.sel = null;`. Se o conserto ficar só na gerente da Cami, este caminho continua com o defeito.
- **Desfazer apaga a toalha comprada:** confirmo (`p1.js`). `this.salaoUndo = []` em `buyToalha`, `buyToalhas` e no ramo do linho do `buyMovel` (a `docs/spec-v7.4.md:29` já diz que compra zera o Desfazer).
- **Desfazer vale depois da mudança de ponto:** confirmo (`p2.js`). Melhor zerar no `trocaPonto` do que no `mudarPonto`, porque o `devPonto` também passa por ele: `this.salaoUndo = []; this.salaoSel = -1; this.estoqueSel = -1; this.salaoMsg = '';`.
- **Gol só uma vez por página:** confirmo (`p7.js`). Os dois resets da linha 136 estão dentro do comentário.

## Lido
- src/16-jogo.js: 1-260, 345-760, 1140-1470, 1530-2938
- src/40-interface.js: 1-741; src/41-lojinha.js: 820-1130 e 1235-1300; src/43-telas.js inteiro (linhas longas cortadas)
- src/12-clientes.js: 78-360; src/10-constantes.js: 480-827 e 1850-1885

## Testes feitos
- **Macaco** (`macaco.js`: toques, botões visíveis e chamadas da lojinha sorteados, com semente): 120 sementes de 1.500 passos no jogo normal e 60 no modo dev, numa cópia que já tinha os consertos do Desfazer, da mudança e do `g.sel`; antes, 24 sementes no jogo sem conserto. Nenhuma exceção, nenhum `NaN`, nenhum caixa negativo indevido na lojinha. No jogo normal sobrou só o corte das tarefas em 3 (EQUIPE-1). O segundo caso do TOQUE-2 saiu daqui e some com o conserto (sementes 15, 35 e 111).
- **Smokes** com todos os consertos juntos (`game_fix6.js`): rodei 48, e o resultado é igual ao do jogo sem conserto, linha por linha. Passam 40. Os outros 8 (34, 60, 76, 78, 95, 121, 132 e 133) param nas duas cópias por falta de arquivos que não copiei (`lanchonete.html`, `versoes/`, `src/`, `app/`), então não dizem nada sobre os consertos. Esses 8 e os smokes que não rodei precisam do `run_all.sh` na execução.
- **Compras e cursos:** comprar o mesmo curso duas vezes, dois do Tonhão no mesmo dia ou um de outro ponto é recusado sem cobrar (`p14.js`, na Garagem, só Tonhão e Dani; os dos outros ajudantes foram recusados lá por não estarem à venda).

## Não conferido
- Toque de verdade num celular ou no navegador: os casos de dois dedos foram feitos com eventos simulados no harness.
- Tamanho dos botões em telas pequenas e leitor de tela no editor do salão.
- Cursos do Joca, da Cami, do Anselmo e da Lia nos pontos em que estão à venda, com tentativa de compra em dobro (só o macaco passou por eles).
- As diferenças "memória × recarregado" que o macaco achou só no modo dev e não separei uma a uma: `pontoDia`, `divulga`, `vipVisto`, `efoodNota`, `convPlanta` e os níveis da Cami e da Lia ao passar de Livre para De verdade. Parecem efeito de voltar o dia ou o ponto à mão; nenhuma apareceu no jogo normal.
- `stationAt` (16-jogo.js:2656) só é usada pelos smokes 5 e 6, não pelo jogo. Não virou achado porque tirar exige mudar os dois.
- A festa do fim do expediente foi só lida, sem script próprio. Ela só acontece quando o dia acaba pelo tempo, e isso é decisão da `docs/spec-v12.12.1.md:40`.
