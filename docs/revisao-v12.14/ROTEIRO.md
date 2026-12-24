# Roteiro da revisão (leia inteiro antes de começar)

Projeto: /home/user/Lanchonete-corre-corre, jogo de navegador (canvas 2D, HTML único) em português do Brasil, v12.14. Código em `src/`, montado em `lanchonete.html`. O objetivo é achar **bugs reais** e **melhoras que valem a pena** em todo o código; os achados viram uma spec que outro modelo, mais barato, executa sem decidir nada.

## Limites
- **Só leitura no repositório.** Não edite nada em /home/user/Lanchonete-corre-corre, não rode git que mude estado, não faça commit, push, PR, publicação. Outros revisores usam a mesma pasta ao mesmo tempo.
- Não leia `lanchonete.html`, `versoes/**` nem `capturas/**` (bloqueados por regra do usuário; não contorne).
- Scripts de prova: em `/tmp/claude-0/s/621181760904/scratchpad/prova/<area>/`. Se precisar testar um conserto, copie `tests/game.js` para lá e edite a cópia (`GAMEJS=...` é lido relativo a `tests/`; use `../../../tmp/...` ou faça uma cópia do harness).
- Não rode `tests/run_all.sh`, `montar.py`, `balance.js` nem `carreira.js` (o coordenador roda).
- Não crie outros agentes.

## Como conferir
- `tests/harness.js` carrega o jogo no Node sem navegador: `const H=require('/home/user/Lanchonete-corre-corre/tests/harness.js')({historia:true}); const {g,L,els,store}=H;` `g` = `window.__game` (classe Game, `src/16-jogo.js`), `L` = `window.__lcc` (quase todas as constantes e funções). Opções: `historia`, `imprevistos`, `notaBaixa`, `store`, `saveAntigo`, `rm`, `app`. Veja um smoke recente (`tests/smoke133.js` a `136.js`) para o jeito de montar um save num ponto (`L.normSave({...,salao:{ponto:'avenida'}})`, `g.begin()`, `g.update(dt)`).
- No navegador (só se o achado for visual): `require('playwright')` já funciona; veja `tests/shot_v12_13_4.js`. Apague as capturas no fim.
- `tests/mapa.sh [filtro]` lista seções, classes e funções com a linha.
- **Todo bug tem de ser provado**: ou um script que mostra o comportamento errado (cole a saída), ou, se não der para rodar, a sequência exata de linhas que leva a ele. Diga qual dos dois. Não reporte suspeita como bug: se não conseguiu confirmar, marque `SUSPEITA` e diga o que falta.
- Antes de chamar de bug, confira se é decisão do projeto: comentários no código citam a versão (`v12.8.4: ...`), e a spec dela está em `docs/spec-vN.md` (grep). Comportamento descrito na spec não é bug. Se a spec e o código divergem, é achado.

## O que procurar
1. **Bugs**: estado que não zera entre dias, pontos ou saves; dinheiro que entra ou sai errado; `NaN`/`undefined`; exceções no `update`/`render`; divisão por zero; índice fora; toque que atinge a coisa errada; corrida entre ajudantes (dois pegam a mesma tarefa, item que some ou duplica); grupo, prato ou ajudante presos para sempre; pausa, treino, desafio, teste ou modo dev que vazam para o save de verdade; `normSave` que aceita save corrompido ou perde campo; conversa ou capítulo que trava ou se repete; efeito que não respeita `prefers-reduced-motion`.
2. **Regras do projeto quebradas** (`CLAUDE.md`): preço maior tem de dar benefício maior no mesmo ponto; nada inútil à venda; pouco texto e sem números nos cartões e no Manual; palavras do dia a dia; todo recurso tem gancho no modo dev; clientes diversos, sem estereótipo; não citar jogos existentes.
3. **Código que não se usa mais ou repetido** (função nunca chamada, constante morta, CSS sem elemento, o mesmo cálculo em dois lugares que podem divergir). Só se for claro e a remoção for segura.
4. **Desempenho** no celular: trabalho pesado por quadro no `render`/`update` (gradientes, alocação, `measureText`, DOM), vazamento de ouvintes ou de timers.
5. **Texto**: erro de português, concordância, fala que não combina com quem fala, texto que diz o que o jogo não faz mais.
6. **Acessibilidade e celular**: alvo de toque pequeno, botão sem nome, foco, contraste.

Não entram: gosto pessoal, reescrita de arquitetura, "poderia ter mais comentários", trocar estilo de código, balanceamento por achismo.

## Já conhecidos (não reporte de novo; se confirmar ou desmentir, diga)
- Cursos da Dani e do Joca: "Atendimento ao cliente" (R$ 120) e "Organização da cozinha" (R$ 150) dão a mesma experiência.
- Dani: na chegada à Avenida, uma das tarefas (cafezinho ou doce) apareceu desmarcada; nunca reproduzido (27/11).
- As sobreposições visuais listadas em `docs/VARREDURA.md`.

## Formato da entrega
Escreva em `/tmp/claude-0/s/621181760904/scratchpad/achados/<area>.md`, do mais grave ao menos, um bloco por achado:

```
### <AREA>-<n> · <título curto>
- **Tipo:** bug | regra | morto | desempenho | texto | acesso
- **Gravidade:** alta (perde dinheiro, save ou dia; trava; tela quebrada) | média (o jogador percebe) | baixa
- **Onde:** src/arquivo.js:linha (função)
- **O que acontece:** entrada ou estado → resultado errado (o que o jogador vê)
- **Prova:** script e saída, ou a sequência de linhas; CONFIRMADO ou SUSPEITA
- **Conserto:** o mais simples, com valores e linhas; se houver escolha de design, diga as opções e a sugerida
- **Teste:** o que um smoke confere
```
No fim do arquivo: `## Lido` (que faixas leu inteiras) e `## Não conferido` (o que ficou de fora). Seja honesto na cobertura.
Leia a sua área **inteira**, linha a linha (use Read em faixas grandes). Poucos achados certos valem mais do que muitos duvidosos; zero achado numa faixa é resposta válida.
Na mensagem final, devolva só: número de achados por gravidade, os títulos com a gravidade, e o que não foi conferido (até 25 linhas).
