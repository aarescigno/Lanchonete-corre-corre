# v12.12.2 — Os cursos do Joca no nível máximo (etapa correção)

**Situação:** entregue em 28/11
**Origem:** retorno do usuário em 28/11 (`docs/PROPOSTAS.md`): os cursos do Joca seguem à venda no nível máximo, sem propósito.

## Objetivo
Quando o Joca já tem toda a experiência que dá, os cursos que só dão experiência (Atendimento ao cliente e Organização da cozinha) somem da lojinha dele, como já acontece com a Dani.

## Fora do escopo
- Os cursos que trazem item (Barista: espresso, Cafés especiais): ficam no Cardápio, como hoje.
- A Cami, o Anselmo e a Lia: os cursos deles sobem o nível ou trazem item, não são só experiência.

## Regras (decisões tomadas)
- Em `buildJoca` (`src/41-lojinha.js`), a regra da Dani (v9.6.10, `buildDaniCursos`): com `jocaNivelXp(sv) === STAFF.joca.levels.length - 1` (a experiência já chega ao nível máximo, com ou sem o aumento pago), os cursos sem item que ele ainda não fez não aparecem; os já feitos ficam ("Curso feito").
- Abaixo do máximo, nada muda.
- **Modo dev:** nada novo (o modo dev já sobe o Joca e dá experiência).
- **Manual:** nada muda.
- **Save:** nada muda.

## Critérios de aceite
- **CA1** Joca no nível máximo (equipe.joca 4, experiência 12), sem cursos feitos: a seção do Joca não tem "Curso de Atendimento ao cliente" nem "Curso de Organização da cozinha" → `smoke130` (1)
- **CA2** Experiência já no máximo, aumento não pago (equipe.joca 3): os cursos não feitos também somem → `smoke130` (2)
- **CA3** Com um curso feito no máximo: ele aparece como "Curso feito" e o outro não aparece → `smoke130` (3)
- **CA4** Abaixo do máximo (equipe.joca 2, experiência 0): os dois cursos aparecem com "Comprar" → `smoke130` (4)
- **CA5** A `VERSAO` é v12.12.2 ou mais nova → `smoke130` (5)

## Partes
- `src/41-lojinha.js`: `buildJoca` (o filtro dos `JOCA_CURSOS`).
- `src/02-telas.html` (selo e `#ov-ver`), `src/10-constantes.js` (`VERSAO`).

## Tarefas
- [x] T1 Smoke novo `smoke130` com os critérios de aceite (falhando).
- [x] T2 O filtro em `buildJoca`.
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `smoke86`, `docs/RESUMO.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Testes
- Novo: `smoke130`. Muda: `smoke86` (o `#ov-ver` com a v12.12.2).
- Medido: `smoke130` com 5 checagens, falhando 4 antes da troca (o CA4 já passava) e todas depois; `smoke86` 15/15. `run_all.sh` ganha o `smoke130`.
- Sem balanceamento (o bot não compra esses cursos no máximo de propósito; nada muda na partida).

## Decisões em aberto
Nenhuma.

## Desvios
Nenhum.

**Modelo:** Opus, esforço baixo (correção de uma linha, planejada e feita na mesma sessão; abrir outra sessão custaria mais)
