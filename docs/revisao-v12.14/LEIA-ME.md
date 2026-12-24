# Revisão completa do código (v12.14)

Pedido do usuário em 23/12; terminada em 24/12. Dez áreas lidas, com os achados conferidos um a um, e as decisões fechadas com ele. **O que fazer está nas specs** (`docs/spec-v12.14.1.md` a `docs/spec-v12.14.5.md`) e na etapa 24a do `docs/PLANO.md`: para executar, não é preciso ler esta pasta.

- `consertos/`: os consertos prontos, um arquivo por versão. Na raiz do repositório, nesta ordem: `python3 docs/revisao-v12.14/consertos/aplica.py perda` (v12.14.1), `dia` (v12.14.2), `lojinha` (v12.14.3), `lugar` (v12.14.4), `cenas` (v12.14.5). Cada troca é exata: se um texto mudou desde 24/12, o script diz qual e não grava nada. `--ver` só confere.
- `<AREA>.md`: o que acontece, a prova, o conserto e o teste de cada achado (`EQUIPE`, `LOJA`, `DADOS`, `SALAO`, `DIA`, `TELAS`, `HUD`, `TOQUE`, `CENARIO`, `CENAS`). Busque pelo código, ex.: `grep -A9 "SALAO-1 " docs/revisao-v12.14/SALAO.md`. Onde um relatório e a spec divergem, vale a spec.
- `ROTEIRO.md`: como os achados foram procurados.

**Conferido em 24/12** com os cinco conjuntos aplicados numa cópia: os 137 smokes passam, menos os que cada spec lista como "mudam"; os quatro pontos rodam sem erro de página no computador e no celular, deitado e em pé; o `balance.js` fica dentro da variação de hoje.

A pasta sai na v12.14.5, quando a última spec for entregue.
