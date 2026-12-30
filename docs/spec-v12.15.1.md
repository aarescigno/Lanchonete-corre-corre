# v12.15.1 — As pernas dos músicos e as fichas sem spoiler (etapa 27)

**Situação:** entregue em 30/12
**Origem:** o retorno do usuário de 30/12 (`docs/PROPOSTAS.md`); decisões do usuário no mesmo dia.

## Objetivo
Os músicos sentados têm pernas, e a ficha de cada personagem só conta o que o jogador já viu ela fazer.

## Fora do escopo
- As bolinhas de nível das fichas, as fichas de curso, as conversas e a lojinha: nada muda.

## Regras (decisões tomadas)
**1. As pernas** — trio (3), músico do couvert e pianista: sentados, com os joelhos à frente, as canelas descendo do banquinho até o chão e os sapatos no piso, na cor `look.pants`. No pianista (de costas), as pernas aparecem por baixo da banqueta. Os instrumentos ficam por cima. Parados, mesmo sem `reduced-motion`.

**2. A ficha da Equipe cresce** — o texto é a frase inicial mais uma frase por curso feito (no save da campanha), nesta ordem. No modo dev livre, o texto inteiro.

| Ficha | No começo | Ganha, a cada curso |
|---|---|---|
| Tonhão | O chef: faz os pratos da casa. | 1º curso dele: "Com os cursos, aprende pratos novos, cozinha mais rápido e capricha mais." |
| Dani | Cuida da louça, do lixo e das mesas sujas. | `confCaseira`: "Faz os doces da casa." · `confGourmet`: "Faz também os doces gourmet." · `confAlta`: "Chegou à alta confeitaria." |
| Joca | Dá conta do básico da casa. | `espresso`: "Tira café espresso na máquina." · `cafesEsp`: "Prepara também os cafés especiais." |
| Cami | Garçonete de rodízio: cuida da casa. | `agil`: "Ficou mais rápida." · `mesa`: "Leva os pratos das mesas dela." · `salao`: "Leva também os drinks delas." · `gerente`: "Recebe quem chega e leva até a mesa." |
| Anselmo | Coqueteleiro: cuida só do balcão de drinks. | `festa` ou `classica`: "Aprendeu a preparar mais rápido." · `autor`: "Cria coquetéis de autor." |
| Lia | Cozinheira: ajuda no pré-preparo. | `praca`: "Cuida das entradas, na praça dela." · `autor`: "Criou o próprio prato: o risoto de feijão-manteiguinha." |

A da Bia não muda.
- **Modo dev:** nada novo.
- **Save:** nada muda.
- **Texto da lista de Versões:** "Os músicos sentados ganharam pernas, e as fichas da equipe agora contam as novidades aos poucos, sem adiantar o que vem."

## Critérios de aceite
- **CA1** Cada ficha de Dani, Joca, Cami, Anselmo, Lia e Tonhão, sem curso, tem só a frase inicial → `smoke145` (1)
- **CA2** Cada curso feito acrescenta a sua frase, na ordem da tabela → `smoke145` (2)
- **CA3** No modo dev livre, o texto inteiro → `smoke145` (3)
- **CA4** Trio, músico e pianista desenham as pernas até o chão → `smoke145` (4) e captura `shot_v12_15_1.js` (não dá para olhar aqui: `capturas/**` é bloqueada; o usuário confere no jogo)

## Partes
- `src/21-cenario.js`: `drawTrio`, `drawMusico`, `drawPianista`.
- `src/10-constantes.js`: fichas `e-*` (texto por curso); `src/40-interface.js`: `buildManual`.

## Tarefas
- [x] T1 `smoke145`, no `run_all.sh`.
- [x] T2 Regra 1.
- [x] T3 Regra 2.
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, `docs/PLANO.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Testes
- Novo: `smoke145`. Mudam os que contam as linhas das Versões.

## Decisões em aberto
Nenhuma. (Textos da tabela aprovados pelo usuário em 30/12.)

## Desvios
- CA4: conferido só pelo código (as três funções chamam `drawPernasBanco`); o desenho não foi olhado, porque `capturas/**` é bloqueada, e a captura `shot_v12_15_1.js` não foi escrita.
- Sete checagens antigas com o texto velho das fichas (`smoke62`, `65`, `67`, `106`, `134`, `144`) e a contagem das Versões (`smoke86`, `menu_fit.py`) foram atualizadas.
- `smoke145`: 21 checagens.

**Modelo:** Sonnet, esforço médio (correção pequena, feita na própria sessão)
