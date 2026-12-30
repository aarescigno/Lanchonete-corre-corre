# v12.14.7 — O curso de autor na aba de quem faz (etapa 25)

**Situação:** entregue em 30/12
**Origem:** o retorno do usuário de 30/12 (`docs/PROPOSTAS.md`), com a tela do dia 44 no Terraço: "ele não tem upgrades aqui e ainda não tem nivel maximo?"; decisões do usuário no mesmo dia.

## Objetivo
Quem abre a aba do Anselmo ou da Lia vê ali mesmo o curso que leva ao último nível, e compra ali. E o nível do Anselmo diz até onde ele vai no ponto em que a casa está.

## Fora do escopo
- Dani e Joca: os cursos de cardápio deles seguem só no Cardápio (neles o nível também sobe com o trabalho).
- Preços, níveis, diárias, efeitos dos cursos e a regra de um curso por dia de cada um: nada muda.
- O quadro "Na cozinha:" da Lia e as bolinhas da Cami na Avenida: ficam como estão.

## Regras (decisões tomadas)
**1. O curso de autor nos dois lugares**
- O cartão do curso `autor` do Anselmo (R$ 800) e o do `autor` da Lia (R$ 1000) aparecem no Cardápio, como hoje, e também na aba de cada um, depois dos outros cursos dela.
- É o mesmo cartão: ícone, nome, "?" (`k-anselmo-autor`, `k-lia-autor`), avisos ("Precisa do curso de...", "Precisa do Anselmo contratado.", "Precisa da Lia contratada.", "Em curso"), preço, botão e "Curso feito". Sai de uma função só para cada um (`cardAnselmoCurso(c)` e `cardLiaCurso(c)`), chamada nos dois lugares.
- Aparece nas mesmas condições do Cardápio: o do Anselmo com `anselmoCursoVis` (só no Terraço); o da Lia com `game.liaCursoVis` (na História, só depois da conversa `liaPetala`; antes dela, nada aparece na aba).
- O nome fica com maiúscula nos dois lugares, como os outros cursos: "Curso de Coquetelaria de autor" e "Curso de Cozinha de autor" (hoje o Cardápio escreve "coquetelaria" e "cozinha").

**2. O nível do Anselmo** (`buildAnselmo`)
- O nível mais alto do ponto, `aMax`: 3 no Terraço (`game.ponto.nivel >= 4`) e no modo dev livre; 2 na Avenida; nunca menor que o nível que ele já tem.
- Título: `Anselmo · nível X de Y`, com `Y = aMax - 1`. Na Avenida, "nível 1 de 1"; no Terraço, "nível 1 de 2" e "nível 2 de 2".
- O quadro:
  - sem contratar: "Se contratar (nível 1):", como hoje;
  - abaixo de `aMax`: "Com a Coquetelaria de autor:", com "Rapidez: ●○ → ●●" e "Diária: R$ 105 → R$ 150";
  - em `aMax`: "Nível máximo:", só com os valores de agora.
- As bolinhas contam só os níveis do ponto: na Avenida, "Rapidez: ●".

- **Modo dev:** nada novo; no jeito livre os dois cartões aparecem nas abas, como já aparecem no Cardápio.
- **Manual:** nada muda.
- **Save:** nada muda.
- **Texto da lista de Versões:** "O último curso do Anselmo e o da Lia agora também aparecem na aba deles, e o nível do Anselmo mostra até onde ele vai em cada ponto."

## Critérios de aceite
- **CA1** Terraço, Anselmo no nível 1 com a clássica feita: a aba dele tem "Curso de Coquetelaria clássica" com "Curso feito" e, depois, "Curso de Coquetelaria de autor" com "Comprar R$ 800" ligado → `smoke143` (1)
- **CA2** Comprar pela aba dele: o caixa cai R$ 800, `anselmoCursos.autor` vira 1, `equipe.anselmo` vira 3, a aba mostra "nível 2 de 2", "Nível máximo:", "R$ 150" e "Curso feito" no de autor, e o Cardápio também mostra "Curso feito" → `smoke143` (2)
- **CA3** Sem a clássica: o de autor diz "Precisa do curso de Coquetelaria clássica." com o botão desligado; com um curso dele já feito no dia: "Em curso" e desligado → `smoke143` (3)
- **CA4** Terraço, nível 1: título "Anselmo · nível 1 de 2" e quadro "Com a Coquetelaria de autor:" com "●○ → ●●" e "R$ 105 → R$ 150" → `smoke143` (4)
- **CA5** Avenida: "Anselmo · nível 1 de 1", "Nível máximo:", uma bolinha cheia e nenhuma vazia no quadro, e nada de "Coquetelaria de autor" na aba; sem contratar, "Se contratar (nível 1):" → `smoke143` (5)
- **CA6** Lia no nível 2, sem História: a aba dela tem "Curso de Cozinha de autor" com "Comprar R$ 1000"; comprar ali leva `equipe.lia` a 3, e a aba mostra "nível 3 de 3" → `smoke143` (6)
- **CA7** Na História, com `liaRosa` e sem `liaPetala`, a aba da Lia não tem "Cozinha de autor"; com as duas, tem → `smoke143` (7)
- **CA8** O Cardápio do Terraço segue com os dois cartões, uma vez cada, com o nome em maiúscula e a mesma ficha → `smoke143` (8)
- **CA9** O que se vê → captura `shot_v12_14_7.js`, no Terraço, em 1000×461 (a tela do retorno) e 1280×720: a aba do Anselmo (nível 1 com a clássica feita, e nível 2) e a da Lia (nível 2); os cartões cabem sem cortar texto nem botão

## Partes
- `src/41-lojinha.js`: `buildAnselmo`, `buildLia` e `buildCursosAjudantes` (os dois últimos blocos, do Anselmo e da Lia).
- `src/02-telas.html` (`vtag`, `#ov-ver`) e `src/10-constantes.js` (`VERSAO`), no fechamento.

## Tarefas
- [x] T1 `smoke143` com CA1 a CA8 (falhando), no `run_all.sh`.
- [x] T2 Regra 1.
- [x] T3 Regra 2.
- [x] T4 Os smokes de Testes e a captura (CA9).
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge (PR e merge ficam com a sessão mãe).

## Avisos para a execução
- Só tela: `buyAnselmoCurso` e `buyLiaCurso` já sobem o nível e guardam o save; não mexa em `16-jogo.js`.
- `nivRows` conta as bolinhas pela lista que recebe: passe `A.slice(0, aMax + 1)`.
- O modelo do `aMax` é o `cMax` do `buildCami`.
- O `smoke134` já monta o jogo na Avenida e no Terraço e abre a aba do Anselmo; sirva-se dele para o `smoke143`.

## Testes
- Novo: `smoke143`.
- Mudam: `smoke106` (linha 136: "Curso de Cozinha de autor"), `smoke47` (linha 40: "Anselmo · nível 1 de 1"), `smoke86` e `menu_fit.py` (a lista das Versões vai a 59 linhas; selo v12.14.7).
- Sem `balance.js` nem `carreira.js`: nenhuma regra do dia muda.

## Decisões em aberto
Nenhuma.

## Desvios
- **CA9 sem conferência a olho:** as permissões da sessão bloqueiam a leitura de `capturas/**`. A `shot_v12_14_7.js` confere pelo DOM, em 1000×461 e 1280×720, que nenhum texto ou botão sai do cartão nem é cortado (0 falhas, sem erros de página); ninguém olhou as imagens.
- A grade da lojinha já tinha 3 px de folga lateral em todas as abas (Bia e Dani também); a captura tolera até 4 px.

## Números medidos
`smoke143`: 20 checagens, 0 falhas (13 falhavam antes).

**Modelo:** Sonnet, esforço baixo (só a tela da lojinha, com textos e valores fechados)
