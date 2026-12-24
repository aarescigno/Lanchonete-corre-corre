# Revisão completa do código (v12.14): pausada em 24/12

Pedido do usuário em 23/12: uma spec de revisão completa, com bugs e melhoras. A revisão é a sessão de planejar (Opus); os achados conferidos viram a spec. Pausada a pedido do usuário, para poupar o limite. Nada em `src/` mudou.

**Para retomar:** leia este arquivo, o `ROTEIRO.md` e os achados prontos. Faltam as áreas abaixo; depois, conferir os achados, fechar as decisões com o usuário e escrever a spec. As pastas de `prova/` das áreas incompletas são rascunho não conferido.

| Área | O que é | Situação |
|---|---|---|
| EQUIPE | 14, 15-dani, 16-jogo 1 a 1000 | pronta (`EQUIPE.md`, 12 achados) |
| LOJA | 40, 41 | pronta (`LOJA.md`, 14 achados) |
| SALAO | 11, 12, 13, 15-fiscal, 17 | interrompida, sem relatório |
| DIA | 16-jogo 1000 a 1900 | interrompida, sem relatório |
| TOQUE | 16-jogo 1840 até o fim | interrompida, sem relatório |
| DADOS | 10-constantes | interrompida, sem relatório |
| TELAS | 42, 43, 30, 18, 19, 00 a 02, app/ | interrompida, sem relatório |
| CENARIO | 20, 21 | interrompida, sem relatório |
| HUD | 22, 23, 24, 26 e o `docs/VARREDURA.md` | interrompida, sem relatório |
| CENAS | 25, 27, 28 | interrompida, sem relatório |

## Achados do coordenador
- **Campainha no passe (R$ 250, v12.13.1) nunca aparece na cozinha** (conferido no código): `drawCampainha` está declarada duas vezes em `src/21-cenario.js` (linhas 123 e 2102); a segunda (v12.12.1, o segredo do balcão) vale nas duas chamadas, e a chamada da linha 2201 passa `(ctx,g)` para `(ctx,x,y,af)`. O efeito no prato funciona. Conserto: outro nome para a do passe.
- **Testes:** nada na bateria acusa função declarada duas vezes nem código engolido por `//` (o gol do jogo, EQUIPE-5, e o feriado do `drawBandeirinhas`, `docs/spec-v12.12.1.md`, a reconferir).
- **Testes:** `run_all.sh --tudo` sai com 0 quando o `menu_fit.py` nem roda (sem o playwright de Python); o código de saída dele é ignorado.
- **Sem uso em `src/`:** `abPessoaFoto`, `arcoOf`, `movelOf`; só nos testes: `drawGeladeira`, `folhaItens`, `devCaixa`, `marks`, `otherWasher`, `stationAt`, `targets`. CSS sem uso: `cx-aval`, `m0` a `m3` (conferir se são montadas por texto).
- Base da v12.14: os 137 smokes passam (em série e com 4 ao mesmo tempo).

## Decisões à espera do usuário
- Cursos da Dani e do Joca de R$ 120 e R$ 150 com a mesma experiência: igualar os preços ou fazer o mais caro render mais.
- EQUIPE-2, EQUIPE-8, LOJA-1 e LOJA-3: opções e sugestão nos arquivos.
