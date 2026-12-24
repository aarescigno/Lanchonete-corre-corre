# v12.14.1 — A campanha que não se perde (etapa 24b)

**Situação:** entregue em 24/12
**Origem:** revisão completa da v12.14, pedida em 23/12 (`docs/revisao-v12.14/`: TELAS-1 a 11, LOJA-2 e 4, DIA-1, TOQUE-1, EQUIPE-1, DADOS-4); decisões do usuário em 24/12.

## Objetivo
Nada mais apaga a campanha, o salão, as tarefas da equipe ou o dinheiro sem querer. O jogo instalado abre com sinal ruim, lembra que o som está desligado, e o botão voltar do Android não derruba o dia.

## Fora do escopo
- Recarregar a página no meio do dia: continua sem multa (o dia recomeça).
- Arquivos de `versoes/`: continuam guardados no git como registro; só deixam de ir para o site.

## Regras (decisões tomadas)
O código está pronto e testado: `python3 docs/revisao-v12.14/consertos/aplica.py perda` (27 trocas exatas).
- **Versões antigas (decisão do usuário):** o painel Versões vira só a lista do que mudou, sem os 11 links "Abrir". Uma versão antiga aberta no mesmo endereço gravava por cima da campanha atual e apagava cursos e níveis. O `app/build.py` não copia mais `versoes/` para o site. No `CLAUDE.md`, saem o link "Abrir" (item Nova versão) e o envio de `versoes/vN.html` em `files` (item Arquivos extras); no `docs/RESUMO.md`, a linha dos arquivos publicados.
- **Toque duplo:** em "Recomeçar do zero" e nos botões da pausa que pedem confirmação, o botão ignora toques por 0,7 s depois do 1º (`seguraToque`).
- **"Atualizar agora":** baixa a versão nova primeiro; só com ela na mão apaga a guardada e recarrega. Sem internet, aparece o texto de erro de hoje e nada se perde.
- **App instalado** (`app/sw.template.js`): guarda e mostra só resposta boa do servidor; sem resposta em 4 s, abre a versão guardada; ao instalar, baixa os arquivos sem passar pelo cache do navegador.
- **Mudança de ponto e compra de mesa:** `salaoAuto` tenta de novo com as mesas de 4 primeiro quando a ordem do salão não cabe. Antes, algumas misturas iam para o kit de 4 mesas, sem devolver o dinheiro.
- **Tarefas da equipe:** `normEquipe` não corta mais as listas em 3 e 4 (era o relato de 27/11: a Dani perdia uma tarefa na chegada à Avenida e ao recarregar). Quantas tarefas cada um faz continua vindo do nível.
- **Desfazer do salão:** a lista é zerada na mudança de ponto, na compra e na troca de toalhas.
- **Selo "novo" do Cardápio:** o save guarda até 80 cartões vistos (eram 40; o Terraço tem 49).
- **Celular em pé:** os painéis usam a altura toda da tela; o jogo segue no meio, com o aviso "Gire o celular para jogar melhor". Os painéis terminam acima do aviso, sem botão por baixo dele. No menu em pé, os botões podem ficar em até 3 fileiras (deitado, no máximo 2).
- **Som (decisão do usuário):** a escolha fica em `lcc2_mudo` e vale ao abrir de novo. Botão redondo de alto-falante no menu (antes do ícone de instalar) e na pausa (depois de "Menu"), com "Desligar o som" e "Ligar o som" no `title` e no `aria-label`. O botão da barra do dia usa a mesma função (`somTroca`).
- **Voltar do Android (decisão do usuário):** no dia, pausa; na pausa, continua; num painel com botão de voltar ou fechar, faz o que esse botão faz (`VOLTA`); numa seção da lojinha, volta para os grupos; no menu, sai. Na abertura e nas conversas, nada acontece.
- **Teclado:** tecla segurada não repete, e espaço ou P só tiram da pausa com o painel da pausa à vista.
- **Página escondida:** o som para (também na abertura) e volta com a página.
- **Modo dev:** nada novo para ligar. **Manual:** nada muda.
- **Save:** nenhum campo novo; `lcc2_mudo` é chave à parte.

## Critérios de aceite
- **CA1** Nenhum "Abrir a v" nem `href="versoes/` no `lanchonete.html`, e o `app/build.py` não cita `versoes` → `smoke137` (1)
- **CA2** Depois do 1º toque, `btn-reset`, `btn-restart` e `btn-pause-menu` ficam com `pointerEvents` `none` e voltam ao normal em 0,7 s; o 2º toque depois disso confirma → `smoke137` (2)
- **CA3** `atuAplica()` com `fetch` recusado e com `ok:false`: nenhum `unregister`, `caches.delete` ou `reload`, e o texto de erro aparece → `smoke137` (3)
- **CA4** O `app/sw.template.js` rodado no Node: com `fetch` que nunca responde, a navegação abre a guardada em 4 s; com `ok:false`, nenhum `put` e abre a guardada; o `install` usa `cache:'reload'` → `smoke137` (4)
- **CA5** Em cada ponto, toda ordem de mesas de 2 e de 4 até o teto dá `salaoAuto` diferente de `null`; da Avenida para o Terraço com `222242222`, chegam 9 mesas e 20 lugares, com as toalhas → `smoke137` (5)
- **CA6** Dani com 4 tarefas guardadas e Joca contratado: `g.dani.tasks` igual antes e depois de `normSave` e de `trocaPonto`; idem o Joca com 4 e a Cami com 5 → `smoke137` (6)
- **CA7** Mover uma mesa e comprar toalhas, ou mudar de ponto: `desfazerSalao()` devolve false e o número de toalhas não cai → `smoke137` (7)
- **CA8** Um save com 49 cartões vistos volta do `normSave` com 49 → `smoke137` (8)
- **CA9** Som desligado, `load` de novo com o mesmo armazenamento: `Sfx.muted` é true; ligar grava vazio → `smoke137` (9)
- **CA10** `popstate` com o dia rodando: `state` vira `paused`; com o Manual aberto, volta para a tela de antes; na conversa, nada muda → `smoke137` (10)
- **CA11** Manual aberto pela pausa e espaço: continua `paused`; Enter com `repeat:true` não muda a fala; `hidden` chama `suspend` no `ctx` de mentira e a volta chama `resume` → `smoke137` (11)
- **CA12** O menu cabe nos 14 tamanhos, com e sem o modo dev, e a lojinha em pé (390×844 e 360×740) mostra os cartões → `python3 menu_fit.py`; se o modo dev não couber em 568×320, esconda ali o `btn-app`
- **CA13** O que se vê → captura `shot_v12_14_1.js`: o botão do som no menu e na pausa, ligado e desligado, e a lojinha em 390×844

## Partes
Só para conferir o que o script trocou: `src/43-telas.js` (`atuAplica`, `pausaConfirma`, `somTroca`, `voltaAparelho`, `keydown`), `src/40-interface.js` (`fit`), `src/10-constantes.js` (`salaoAuto`), `src/12-clientes.js` (`normEquipe`), `src/02-telas.html`, `app/`.

## Tarefas
- [x] T1 `smoke137` com CA1 a CA11 (falhando).
- [x] T2 `aplica.py perda` e conferir o `git diff`.
- [x] T3 `smoke76` e `smoke86` sem os links das versões (ver Testes).
- [x] T4 `menu_fit.py`: os dois tamanhos em pé passam da lista `EM_PE` para a principal. A captura.
- [x] T5 `CLAUDE.md` e `docs/RESUMO.md` sem o link "Abrir" e sem o envio das versões.
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- Conferido em 24/12: o som, o voltar e o menu foram testados no navegador com este código, e só `smoke76` e `smoke86` mudaram.
- O DOM de mentira do `harness.js` não tem `classList.toggle`: use `add` e `remove`.
- Provas e explicação de cada item: `docs/revisao-v12.14/` (procure pelo código, ex. `grep -A9 "TELAS-3 " TELAS.md`), só se um critério falhar.

## Testes
- Novo: `smoke137`. Mudam: `smoke86` (a lista sem links) e `smoke76` (linha 129, o link da v10).
- Captura: `shot_v12_14_1.js`.
- Medido em 24/12: `smoke137` 49/49; `menu_fit.py` 870 conferências, 0 falhas; `run_all.sh` verde.

## Decisões em aberto
Nenhuma.

## Desvios
- Fora do script: com os painéis na altura toda, o aviso de girar cobria parte dos botões da lojinha em pé; `.ov` ganhou folga embaixo em pé (`src/01-estilo.css`), e o `menu_fit.py` passou a cobrar que nenhum botão fique sob o aviso (decisão do usuário, 24/12).
- O menu em pé com o botão Desafios já tinha 3 fileiras antes; o `menu_fit.py` aceita 3 só em pé (decisão do usuário, 24/12).
- `harness.js`: `click()`, ouvintes de `window`/`document` e `opts.location`/`opts.history`, para o `smoke137`.
- O `menu_fit.py` confere 53 linhas nas Versões.

**Modelo:** Sonnet, esforço médio (código pronto; o trabalho é o smoke e a conferência)
