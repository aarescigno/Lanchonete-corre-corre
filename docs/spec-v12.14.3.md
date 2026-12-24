# v12.14.3 — A lojinha e os textos certos (etapa 24d)

**Situação:** entregue em 24/12
**Origem:** revisão completa da v12.14, pedida em 23/12 (`docs/revisao-v12.14/`: LOJA-1, 3, 5 a 11, EQUIPE-7 e 8, DADOS-5 a 8, SALAO-5a, DIA-5, TELAS-13); textos e preços aprovados pelo usuário em 24/12.

## Objetivo
A lojinha diz a verdade: preços, contas, cursos por dia, quem faz o quê e o que falta para comprar. As falas e os comentários combinam com o lugar. O "?" é fácil de tocar e não cobre nada.

## Fora do escopo
- Aumentar a altura dos botões de tarefa da equipe (28 px): a lojinha não pode crescer.
- Anunciar o saldo no leitor de tela.

## Regras (decisões tomadas)
As regras de 1 a 4 estão prontas e testadas: `python3 docs/revisao-v12.14/consertos/aplica.py lojinha` (39 trocas exatas; depois da v12.14.2). A 5 e a 6 a execução escreve.

**1. Preço (decisão do usuário):** "Atendimento ao cliente" e "Organização da cozinha", da Dani e do Joca, custam os dois R$ 120 (dão a mesma experiência).

**2. A lojinha**
- Curso Vegetariano travado: "<prato> pede o curso de <curso>." com o nome do degrau do ponto (era "undefined"). Ex.: "Empada de palmito pede o curso de Salgados assados."
- Rodapé: "contas" inclui o aluguel. No Salão, "Luz e gás" é só luz e gás. Em Contas do dia, com aluguel: "Aluguel R$ 1200 · luz e gás R$ 42 por dia"; na Garagem fica "Luz e gás: R$ X por dia".
- Topo: "Cursos: N por dia." com o número do ponto (`CURSO_DIA`: 1, 1, 2, 2).
- "Balcão de drinks maior" usa o próprio desenho (saía o das águas).
- O molho da Rosa e a barraca junina ficam apagados sem dinheiro.
- O aviso do curso ("A Dani foi fazer o curso de...") sai só na seção de quem foi e no Cardápio (`avisoCurso`).
- Resumo do Caixa para colar: "dos cursos do Tonhão" na devolução; "Para onde foi" sem valores negativos; Joca, Cami, Anselmo e Lia com o nível do cartão.
- Cartão do Joca com o espresso: acende só o que ele faz de verdade; a tarefa guardada além das vagas não liga nem desliga, como a da Dani.
- No Terraço, a tarefa "Levar as marmitas" some (também no Teste) e a da água vira "Levar o coquetel" (curto: "Coquetel").
- Celular deitado (até 460 px de altura): o "?" encosta no canto do cartão e o nome fica em 11 px, para ele não cobrir o nome nem o Comprar.

**3. Falas e avisos**
- Sempre "o eFood": "Pus a gente no eFood, o aplicativo de entrega.", "O eFood fica com um pedaço, mas...", "Pedido no eFood!", "eFood −", e "(eFood −" no fim do dia.
- A Bia trata o tio por "o senhor": "Na garagem o senhor também não sabia pastel, tio, e aprendeu.", "Foi o senhor que me ensinou.", "Então quem escreve é o senhor, tio."
- Capítulo 8, na Avenida: "O Bráulio veio jantar aqui ontem. Pediu o executivo."
- Sem o Joca ou a Dani na equipe, o Tonhão diz: "Com alguém que faça o curso de barista, sai espresso daqui também.", "Falta alguém aqui que faça o curso de confeitaria.", "Pediram sobremesa de novo hoje, Bia..."

**4. Comentários do Gúgou:** "O drink demorou demais."; do exigente, "Esperava mais deste lugar."; as tulipas, "Que tulipas lindas na entrada!"; a ficha do antúrio, "Vermelho vivo na entrada."; no Terraço, "Fiquei um tempão na entrada." e "A fila da entrada não andava." no lugar das duas da calçada (`AVAL_TERRACO`).

**5. Teclado e leitor de tela (LOJA-7)**
- `buildShop`: se o foco está dentro de `#shop-grid`, guarda o `data-ficha` do cartão e a posição do botão nele; depois de refazer, foca o mesmo botão ou, se estiver apagado, o 1º aceso do cartão, com `focus({ preventScroll:true })`.
- Abrir o Manual foca o `btn-manual-voltar`; fechar foca o "?" de onde veio (o cartão com o mesmo `data-ficha`). Com o Manual aberto, Esc faz o mesmo que "Voltar".

**6. Toque e contraste (TELAS-13)**, em `src/01-estilo.css`:
- `.item .qm::after` e `.dcard .qm::after`: `content:'';position:absolute;inset:-9px` (o "?" segue com 26 px no desenho e fica com 44 de toque).
- Novo `--okesc:#2A7843`, no fundo de `.verlist li .cur` e no `.item .next strong` (hoje, `--ok`).
- `.btn[disabled]` de `opacity:.45` para `.62`; `.item .toggle[disabled]` e `.item .tasks button[disabled]`, de `.4` para `.55`.

- **Modo dev:** os preços e os textos valem lá também; nada novo para ligar.
- **Manual:** a ficha do antúrio (regra 4) e a do eFood, se citar "a Efood".
- **Save:** nada muda.

## Critérios de aceite
- **CA1** Os quatro cursos custam 120 → `smoke139` (1)
- **CA2** Área industrial sem cursos: o cartão Vegetariano diz "Empada de palmito pede o curso de Salgados assados."; nos 4 pontos e em todas as seções, nenhum texto, `title` ou `aria-label` tem `undefined` nem `NaN` → `smoke139` (2)
- **CA3** Nos 4 pontos, o "contas R$ X" do rodapé é `contasDia(g.tables, g.ponto)`; "Luz e gás" do Salão é esse valor menos o aluguel; Contas do dia no Terraço é "Aluguel R$ 1200 · luz e gás R$ 42 por dia" com o kit → `smoke139` (3)
- **CA4** O topo diz 1, 1, 2 e 2 cursos por dia → `smoke139` (4)
- **CA5** Com o caixa em preço − 1, o molho e a barraca têm `disabled`; com o preço exato, compram → `smoke139` (5)
- **CA6** Curso do Tonhão: o aviso só no Cardápio; da Lia: na seção dela e no Cardápio → `smoke139` (6)
- **CA7** Resumo do Caixa com devolução de cursos: "dos cursos do Tonhão", nenhum "-" em "Para onde foi", e os cinco nomes com o nível dos cartões → `smoke139` (7)
- **CA8** Joca com espresso e 4 tarefas guardadas: botões acesos = vagas mostradas; no Terraço, nenhum cartão tem "Marmita" e a tarefa `suco` diz "Coquetel" → `smoke139` (8)
- **CA9** Nenhum texto do jogo tem "Efood" com E maiúsculo; nenhuma das três falas da Bia ao tio tem "você"; os textos da regra 3 e 4 estão no jogo como escritos → `smoke139` (9)
- **CA10** 4.000 `avalComentario` no nível 4 sem "calçada" nem "lá fora"; nenhuma avaliação na Avenida com "terraço" → `smoke139` (10)
- **CA11** Sem o Joca e sem a Dani, nenhuma fala do Tonhão tem "eu fizer o curso", "eu resolvo" nem "Bi" sozinho → `smoke139` (11)
- **CA12** No navegador: comprar com o foco num botão mantém o foco dentro de `#shop-grid`; abrir o "?" e Esc volta ao "?"; em 568×320 e 844×390, o "?" não cruza o nome nem o Comprar → `shot_v12_14_3.js` (conferência com `console.log`)
- **CA13** O que se vê → captura `shot_v12_14_3.js`: um cartão apagado, um "Já comprado", o cartão do Joca no Terraço e o Vegetariano travado

## Partes
`src/41-lojinha.js` (`buildShop`, `maisAjuda`), `src/40-interface.js` (`abrirManual`, `fecharManual`), `src/43-telas.js` (o `keydown`) e `src/01-estilo.css` (264, 279, 280, 283, 359, 507 e o `.btn[disabled]`) para as regras 5 e 6. O resto, só conferir.

## Tarefas
- [x] T1 `smoke139` com CA1 a CA11 (falhando).
- [x] T2 `aplica.py lojinha` e conferir o `git diff`.
- [x] T3 Regra 5 (foco e Esc) e regra 6 (toque e contraste).
- [x] T4 Smokes antigos com os textos novos (ver Testes).
- [x] T5 `menu_fit.py` e a captura.
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- O `docs/ARCO.md` guarda as falas aprovadas: troque lá as três da Bia e a do capítulo 8.
- O `smoke54` limita os textos de cartão a 40 caracteres; o do Vegetariano foi aprovado com 51: ponha a exceção para "pede o curso de".

## Testes
- Novo: `smoke139`. Mudam: `smoke37` (R$ 120 e 120), `smoke54` (a exceção), `smoke70`, `smoke78` e `smoke107` (falas novas).
- Captura: `shot_v12_14_3.js`.

## Decisões em aberto
Nenhuma.

## Desvios
- **Toque do "?" (regra 6):** com `inset:-9px` como escrito, a área mede 42 px (e não 44: o inset conta a partir de dentro da borda de 2 px). No celular deitado ela passa 2 a 3 px (1 a 3% da área) por cima do topo do botão em 35 cartões em 568×320 e 95 em 844×390; o desenho não cruza o nome nem o Comprar (CA12).
- **Foco (regra 5):** o cartão é reconhecido pelo `data-ficha` dele ou, sem ele, pelo do "?"; quando vários cartões têm a mesma ficha, pela ordem. Botão fora de cartão (o Salão), pela posição na grade.
- **`menu_fit.py`:** a contagem do painel Versões estava em 53 e o `claude/main` já tinha 54 (falhava antes desta versão); passou para 55.
- **Smokes antigos:** além dos previstos, o `smoke70` perde a 4ª fala do doce da comparação (ela agora muda sem a Dani) e o `run_all.sh` ganha o `smoke139`; o `smoke86` ganha a linha da v12.14.3.

## Números medidos
`smoke139` 69/69; `run_all.sh --tudo` verde; `shot_v12_14_3.js` 0 falhas em 247 cartões por tamanho; `menu_fit.py` sem falhas.

**Modelo:** Sonnet, esforço médio (quase tudo pronto; o foco e o CSS são localizados)
