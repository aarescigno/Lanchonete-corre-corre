# v12.15.2 — A estrelinha de quem chegou ao máximo (etapa 28)

**Situação:** entregue em 30/12
**Origem:** o retorno do usuário de 30/12 (`docs/PROPOSTAS.md`); decisões do usuário no mesmo dia: primeiro só a equipe; depois, a Bia também.

## Objetivo
Quem levou uma personagem até o fim vê isso na ficha dela.

## Regras (decisões tomadas)
- Uma estrela dourada (★) ao lado do nome, na ficha da personagem na aba Equipe do Manual (`e-bia`, `e-tonhao`, `e-dani`, `e-joca`, `e-cami`, `e-anselmo`, `e-lia`). A Bia (`e-bia`) ganha com Tênis de amortecimento, Bandeja grande, Livrinho de Sudoku, Pochete, Luvas de borracha e Uniforme de gala (`BIA_MAX`); as outras fichas, não.
- No máximo = o último nível (`STAFF[quem].levels`) e, para a Dani e o Joca, também todos os cursos deles. No Tonhão, o nível 8 já pede os cursos; na Cami, no Anselmo e na Lia, o último nível já vem dos cursos.
- Vale o save da campanha; o modo dev livre não acende a estrela sozinho.
- **Modo dev:** nada novo: "tudo no máximo" acende.
- **Save:** nada muda.
- **Texto da lista de Versões:** "A Bia e quem da equipe chegam ao máximo ganham uma estrela dourada na ficha."

**As pernas dos músicos** (retorno de 30/12, depois da v12.15.1: o corpo flutuava acima delas): o quadril liga o tronco às pernas no trio e no músico do couvert; no pianista, as pernas saem de baixo da banqueta.

## Critérios de aceite
- **CA1** Cada uma das 6 fichas, no máximo, tem a estrela → `smoke146` (1)
- **CA2** Um nível abaixo, ou a Dani e o Joca sem um curso, não tem → `smoke146` (2)
- **CA4** No trio e no músico, não há vão entre o tronco e os sapatos → conferência por pixel (sem olhar captura)
- **CA3** A Bia tem com todos os itens dela, e não tem faltando um → `smoke146` (3)

## Testes
- Novo: `smoke146`. Mudam os que contam as linhas das Versões.

## Decisões em aberto
Nenhuma.

## Desvios
- A estrela não foi conferida por captura (`capturas/**` bloqueada).
- `smoke146`: 22 checagens.

**Modelo:** Sonnet, esforço médio (pequeno, feito na própria sessão)
