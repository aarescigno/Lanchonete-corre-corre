# CENARIO (src/20-desenho-base.js e src/21-cenario.js, v12.14)

Provas em `/tmp/claude-0/s/621181760904/scratchpad/prova/cenario/`. Não repetidos aqui (já na lista do coordenador): o gol (16-jogo.js:136), `drawCampainha` declarada duas vezes, `drawGeladeira` e `abPessoaFoto` sem uso; no fim há a prova em execução dos dois primeiros.

### CENARIO-1 · A cortina de linho cobre a placa do Michelzão no Terraço
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/21-cenario.js:1063 (`LUXO_JAN[3]`, x 132 a 190), :631 e :637 (`drawPlacaGuia`, centro em x 126, ±26), :1127 (`drawCortinaLinho`)
- **O que acontece:** com as Cortinas de linho à mostra, o painel esquerdo (x 126 a 140) é desenhado depois da placa e tapa a estrela do meio e as letras "elz". É o prêmio final do jogo; a spec-v11 (CA12) pede "a placa legível com as estrelas". A cortina veio depois, na v12.9. Não está na VARREDURA (a T2 é a chita sobre o veludo).
- **Prova:** CONFIRMADO. `foto.js`, Terraço com 3 estrelas e `devLuxoTudo`: lê-se "Mich▮ão" e a estrela do meio some. Linhas: `drawParedeTe` chama `drawPlacaGuia` (631); `drawWall` chama `drawLuxoParede` depois.
- **Conserto:** em `LUXO_JAN[3]`, `x0:132, x1:190` → `x0:162, x1:220`. Testado em cópia (`varia.py` + `foto_v.js`): placa inteira, cortina na janela corrida, sem encostar em nada novo.
- **Teste:** `LUXO_JAN[3].x0 - 6 >= 126 + 26` (a cortina começa depois da placa).

### CENARIO-2 · A foto da Rosa cobre o "certinho" do selo da vigilância (Avenida e Terraço)
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/21-cenario.js:1044 (`DECOR_POS[2].foto = [330,74,.8]`), :375 e :630 (`drawSeloVig` em x 356, de 318 a 394)
- **O que acontece:** nos dias com o selo, a foto (x 313 a 347) tapa o círculo verde com o certinho e o V de "VIGILÂNCIA".
- **Prova:** CONFIRMADO. `foto.js`, com `save.selo`, nos dois pontos; a parede é desenhada antes do `drawDecorParede`. Não está na VARREDURA nem nas specs v9.4 e v12.9.
- **Conserto:** `foto:[301,76,.8]`. Testado na cópia: a foto fica ao lado do selo, abaixo do letreiro.
- **Teste:** 301 + 17 <= 356 - 38 (foto e selo não se cruzam).

### CENARIO-3 · O Ar e a Climatização cobrem os quadros e a arandela
- **Tipo:** bug (contraria a spec)
- **Gravidade:** média na Avenida, baixa no Terraço
- **Onde:** src/21-cenario.js:82 (`AR_X = 520`), :1064 (`LUXO_QUADROS`), :78 e :79
- **O que acontece:** na Avenida, o split (x 485 a 555, y 52 a 70) tapa metade de dois quadros e quase toda a 2ª arandela; no Terraço, tapa o alto da arandela. O painel da Climatização (Terraço, x 460 a 580) também tapa a arandela. São enfeites comprados. A spec-v12.13.1 manda: "se cobrir janela, quadro ou enfeite da parede de algum ponto, desloque-o"; o Desvio dela diz que não precisou (a captura foi sem os enfeites).
- **Prova:** CONFIRMADO. `foto.js`, casos `avenida cheio`, `terraco cheio` e `terraco clima`.
- **Conserto:** não há 70 px livres sem mexer nos quadros. Testado na cópia, tudo livre: `AR_X = 565`; quadros em x 407, 450 e 493 (no lugar de 404, 480 e 556) nas duas listas (as arandelas seguem o meio dos vãos sozinhas); espelho `DECOR_POS[2].samambaia` de x 630 para 637. No modo dev, na área industrial, o split passa a tocar a 3ª TV em vez da 2ª (fora do dev o Ar só é vendido da Avenida em diante).
- **Teste:** com `up.arcond` e com `up.clima`, os retângulos do aparelho, dos quadros, das arandelas e do espelho não se cruzam nos níveis 3 e 4.

### CENARIO-4 · A Iluminação de jantar passa por cima do cartaz de preços no Terraço
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** src/21-cenario.js:105 (`LUZ_X = [300, 450, 600]`), src/23-render.js:91
- **O que acontece:** o cartaz vai de x 308 a 652, y 6 a 54; os fios de 450 e 600 o cortam de cima a baixo e as cúpulas (y 40 a 50) caem sobre os nomes dos pratos ("Dadinho", "Cafezinho").
- **Prova:** CONFIRMADO. `foto.js`, caso `terraco clima`. Os x são os da spec-v12.13.2 (linha 43), então mudar pede o OK do usuário.
- **Conserto:** opções: (a, sugerida) os três pendentes juntos à esquerda do cartaz, sobre a janela: `LUZ_X = [244, 268, 292]` (testado na cópia com o CENARIO-1: livre de tudo); (b) deixar como está, por ser da spec.
- **Teste:** nenhum `LUZ_X ± 8` entre 308 e 652.

### CENARIO-5 · Os 4 pratos finos sem carne não levam o "v" verde
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** src/20-desenho-base.js:610 (`drawComida`)
- **O que acontece:** bruschetta, quiche, risoto de cogumelos e risoto de feijão-manteiguinha têm `veg:true` e `fino:true`; o `return` do `drawFino` vem antes do `drawVegSelo`. Os outros 24 pratos sem carne levam o selo, inclusive os do Terraço. O comentário do `CARDAPIO` (10-constantes.js:62) diz "veg:true leva o "v" verde no desenho"; a spec-v10.2 não fala em exceção.
- **Prova:** CONFIRMADO. `fuzz3.js`: "veg:true sem o selo desenhado: bruschetta, quiche, risoto, liaRisoto".
- **Conserto:** `if (pr && pr.fino){ drawFino(ctx,k,av); if (pr.veg) drawVegSelo(ctx, pr.vegano); return; }`
- **Teste:** `drawDish` de todo prato com `veg` chega ao `drawVegSelo`.

### CENARIO-6 · Movimento que continua com `prefers-reduced-motion`
- **Tipo:** acesso
- **Gravidade:** baixa
- **Onde:** src/20-desenho-base.js:1172 (a Bia grande do menu acena sem parar) e :1039 (`handUp`: o braço do cliente que chama balança); src/22-salao-hud.js:304 (o último coração pisca umas 3 vezes por segundo; o tamanho já para com RM, a cor não); src/21-cenario.js:1734 e :1738 (a bola e o coração na TV da Garagem); contornos pulsando em src/21-cenario.js:480, 1367, 1403, 1452, 1675, 1861, 2120, 2223, 2236 e src/23-render.js:86
- **O que acontece:** a regra do projeto é respeitar o ajuste, e o resto do desenho já respeita; estes ficaram de fora.
- **Prova:** CONFIRMADO para os que apareceram em `rm.js` (jogo parado, RM ligado, 7 instantes de `g.anim`, comparação dos comandos de desenho): só mudam `drawBia` (menu), `drawPerson`, `heart`, `drawKitchen`, `drawRetirada`, as estações da espera e os `circ` da TV. Os demais contornos: pela leitura da linha (mesma fórmula, sem RM).
- **Conserto:** trocar o seno por `RM ? 0 : Math.sin(...)` em 1039, 1172 e nos contornos (ficam acesos, parados); em 304, `last && (RM || Math.floor(tm*6)%2)`; na TV, o mesmo `RM` que o modo jogo já usa.
- **Teste:** o `rm.js` como smoke: com RM, dois `render` com `g.anim` diferente dão os mesmos comandos.

### CENARIO-7 · O brilho do toque custa 3 telas inteiras por objeto
- **Tipo:** desempenho
- **Gravidade:** baixa
- **Onde:** src/22-salao-hud.js:690 (`glowSprite`)
- **O que acontece:** por 0,4 s, cada objeto que brilha limpa um canvas do tamanho da tela e o copia inteiro duas vezes (uma em `lighter`), justo no quadro do toque.
- **Prova:** CONFIRMADO. `perf5.js` (Avenida cheia, CPU 4x, 2 rodadas): sem brilho ~112 ms, 1 brilho ~131, 3 brilhos ~165. Só com a caixa da mesa (`varia2.py`, `perf6.js`): 116 e 137.
- **Conserto:** passar a caixa do objeto (`tableRect`, `queueRect`, `STATIONS[k].rect`, com folga de ~40 px) e usar `clearRect` e `drawImage` só nesse pedaço; sem caixa conhecida, a tela inteira como hoje.
- **Teste:** com um `fx` de brilho numa mesa, o `drawImage` do `glowSprite` recebe 9 argumentos e largura menor que a da tela.

### CENARIO-8 · Chão, calçada e foyer parados são refeitos a cada quadro
- **Tipo:** desempenho
- **Gravidade:** baixa
- **Onde:** src/21-cenario.js: `drawFloor` (:9; `drawCimento`, `drawCimentoInd`, `drawTacoAv`, `drawMarmoreTe`), `drawPedraPort` (:418), `drawFoyerTe` (:773)
- **O que acontece:** o cimento são 60 a 70 elipses por quadro; a pedra portuguesa e os losangos do foyer, centenas de traços. O taco e o mármore já têm canvas próprio, mas em 960x450: são esticados a cada quadro numa tela de DPR 2 (custo e leve borrão).
- **Prova:** CONFIRMADO. `perf4.js` guarda essas camadas num canvas do tamanho da tela: ganha 6 a 10 ms por quadro só com o chão e 10 a 15 ms com a pedra ou o foyer, de 100 a 135 ms (perto de 10%); copiar a tela inteira custa 1,4 a 2,8 ms.
- **Conserto:** uma função `camada(ctx, chave, pinta)` que guarda o canvas do tamanho de `ctx.canvas`, refeito quando muda o ponto ou o tamanho da tela. Tirar do foyer guardado o `drawElevadorTe` (a porta mexe). É opcional: o ganho é modesto e o maior custo é das mesas e pessoas.
- **Teste:** dois `render` seguidos chamam `ell` do cimento só no primeiro; trocar de ponto ou de tamanho refaz.

## Medição do render
Chromium do Playwright, 844x390, DPR 2, CPU 4x, salão e fila cheios, canvas 1586x780 (`perf3.js`; quadros alternados com e sem cada função, percentil 25, para descontar a máquina dividida). "Com raster" inclui pintar por software, sem placa de vídeo; num celular de verdade essa parte tende a ser menor. Os valores por função incluem o que ela chama (`drawTable` inclui cadeiras e gente).

| ponto | JS (ms) | com raster (ms) | as 5 mais caras, com raster (ms) |
|---|---|---|---|
| garagem | 13,7 | 92,8 | drawTable 25,8 · drawPerson 20,6 · drawWall 13,7 · drawTableBody 10,6 · drawFloor 10,1 |
| industrial | 14,9 | 99,8 | drawTable 27,5 · drawPerson 17,4 · drawFloor 16,5 · drawWall 15,9 · drawKitchen 10,6 |
| avenida | 18,0 | 122,1 | drawTable 33,2 · drawPerson 24,3 · drawFloor 16,4 · drawCalcada 15,1 · drawKitchen 12,6 |
| terraco | 17,1 | 127,8 | drawTable 33,1 · drawPerson 29,5 · drawCalcada 23,8 · drawTableBody 12,7 · drawChair 12,6 |

- O letreiro do eFood soma ~8 ms por quadro enquanto aparece (não vale mexer).
- Com a lojinha ou a pausa aberta, o `render` continua a rodar em todo quadro atrás do painel (43-telas.js, `frame`). Não medi bateria; fica como ideia: desenhar ~10 vezes por segundo nesses estados.

## O que foi testado e está certo
- `fuzz.js`: 288 combinações (ponto x clima x evento x enfeites e melhorias x noite x rm), 20.746 quadros, com o bot jogando; `fuzz2.js`: 22 cenas, 2.644 quadros (espresso, vitrine, carrinho, crítico, dicas dos dias 1 a 3, Missão zero); `fuzz3.js`: noite da estrela com o Bráulio e visita do crítico, 556 quadros, e os 74 pratos.
- Nenhuma exceção, nenhum `save`/`restore` desbalanceado, nenhum raio negativo, nenhum `globalAlpha`, `filter`, sombra, tracejado ou transformação vazando de função. `lineCap`/`lineJoin` mudam dentro de alguns pratos e do acessório do exigente, sempre dentro de um `save` de fora: sem efeito na tela.
- NaN só no `drawCampainha`. O feriado desenha nos 4 pontos sem erro (corrigido na v12.13.1).
- Nenhum `Math.random` nas partes `2x`.

## Prova em execução do que o coordenador já listou
- **Gol:** `gol.js`, três dias de jogo na mesma sessão: 1º dia 1 gol; 2º e 3º, 0 gols, com `golFeito` já `true` no começo do dia. Quebrar a linha antes de `this.golFeito = false` resolve.
- **Campainha do passe:** `drawKitchen > drawCampainha` recebe `arc(object, NaN)` em todo quadro com `up.campainha`. Conserto: renomear a da linha 123 (ex.: `drawCampainhaPasse`) e a chamada da 2201.

## Lido
- Inteiros: src/20-desenho-base.js, src/21-cenario.js, src/23-render.js.
- Em faixas: src/16-jogo.js (dia, sorteio, gol, noite, modo dev), src/22-salao-hud.js (`glowSprite`, `drawHearts`), src/43-telas.js (`frame`), docs/VARREDURA.md, as partes de parede das specs v9.4, v11, v12.13.1 e v12.13.2.

## Não conferido
- Aparelho de verdade, Safari/iOS e placa de vídeo: a medição é só do Chromium, com raster por software.
- O editor do salão (`edDesenho`) e as conversas (`drawConversa`) por cima do salão não entraram no fuzz.
- `drawSetaMesinha` (dias 4 e 5) não foi chamada no fuzz; só lida.
- Olhar visual: os 4 pontos com tudo comprado e salão vazio; não olhei quadro a quadro com gente, junina, jogo e feriado (nesses, só a checagem automática).
- Os consertos 1 a 4 foram vistos em cópia, com os enfeites todos; não com cada enfeite sozinho.
