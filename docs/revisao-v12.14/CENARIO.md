# CENARIO (parcial, gravado no meio da revisão)

### CENARIO-1 · Os 4 pratos finos sem carne do Terraço não levam o "v" verde
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** src/20-desenho-base.js:610 (drawComida, o `return` do `drawFino`)
- **O que acontece:** `bruschetta`, `quiche`, `risoto` e `liaRisoto` têm `veg:true` e `fino:true`; `drawComida` sai no `drawFino` antes do `drawVegSelo`. Os outros pratos `veg` do mesmo ponto (dadinho, folhado, ravioli, nhoque...) levam o selo.
- **Prova:** sequência de linhas: 10-constantes.js:62 ("veg:true leva o "v" verde no desenho"), 108, 110, 111, 115; 20-desenho-base.js:610 `if (pr && pr.fino){ drawFino(ctx,k,av); return; }` e as chamadas de `drawVegSelo` só em 470, 598, 632 e 712. CONFIRMADO: `prova/cenario/fuzz3.js` desenha os 74 pratos no ctx falso e conta as chamadas de `drawVegSelo`: "veg:true sem o selo desenhado: bruschetta, quiche, risoto, liaRisoto"; os outros 24 `veg` desenham.
- **Conserto:** `if (pr && pr.fino){ drawFino(ctx,k,av); if (pr.veg) drawVegSelo(ctx, pr.vegano); return; }`
- **Teste:** para todo prato `veg` do CARDAPIO (menos cat junina), `drawDish` desenha o selo.

(em andamento: fuzz, medição e sobreposições na parede)

## Provas gerais já feitas
- fuzz.js (288 combinações ponto x clima x evento x enfeites x noite x rm, 20.746 quadros), fuzz2.js (22 cenas, 2.644 quadros) e fuzz3.js (noite da estrela e visita do crítico de verdade, 556 quadros; 74 pratos): nenhuma exceção, nenhum save/restore desbalanceado, nenhum raio negativo, nenhum globalAlpha/filter/shadow/transform/lineDash vazando; NaN só no drawCampainha (já conhecido). Math.random no desenho: nenhum (grep em src/2*.js).
