# v12.15.5 — As falas seguem a situação do jogo (etapa 30)

**Situação:** rascunho
**Origem:** retorno do usuário em 30/12 (`docs/PROPOSTAS.md`): "a bia disse nota 4.5 no terraço, mas a nota estava em 4.8. as falas precisam ter relação com a situação do jogo".

## Objetivo
O que as personagens dizem bate com o que o jogador acabou de viver: a nota que está na tela, quem já foi contratado, o que já foi comprado e como o dia terminou.

## Fora do escopo
- Comentários dos clientes no Gúgou (`AVAL_*`, `reclama`): não são falas das personagens.
- Acontecidos que o jogo não mostra e não desmente (o prato quebrado da Dani, o pudim devolvido, a dona Lurdes, a parcela no depois do cap. 1): ficam.
- Conferidos e sem mudança: abertura, final (já segue as estrelas), Missão zero, `DICAS`, avisos dos Desafios, falas do Bráulio na mesa, `HIST_SOCORRO`, `HIST_EXIGENTE`, `HIST_RECOMENDA`, `HIST_PLANTA`, `HIST_DIVULGA`, `HIST_CARDAPIO` e `HIST_VONTADE_*` (já têm versão por estado ou só tocam na hora certa).

## Regras (decisões tomadas)
As linhas são as do `src/10-constantes.js` em 30/12, na v12.15.4 em andamento; ache pelo texto. O que não está citado (quem fala, `e`, `nota`, outras falas) não muda.

### R1. A nota falada é a do save
Numa fala, `{nota}` vira a nota geral com uma casa e vírgula (`fmtNota(avalGeral(sv.aval).nota)`), a mesma do fim do dia. Sem nota no save (só ao assistir no modo dev), vale o `n0` da fala. Dinheiro não entra em número: a fala diz "o dinheiro da mudança".

| Onde (linha) | Quando toca | Por que contradiz | Texto novo |
|---|---|---|---|
| Cap. 2, depois (1410), Bia | nota 2,4 ou mais | a nota pode ser maior | "O Gúgou subiu, tio! Já tá em {nota}." (`n0` 2.4) |
| Cap. 3, depois (1420), Bia | R$ 800 ou mais no caixa | o caixa pode ter bem mais | "Reforma quitada e o dinheiro da mudança guardado. Fui eu que juntei, tio!" |
| Cap. 5, depois (1440), Bia | R$ 2.000 ou mais | idem | "Juntei o dinheiro da mudança, tio! Agora é a Avenida Brasil." |
| Cap. 8, depois (1485), Bia | nota 3,9 e R$ 5.000 ou mais | os dois números | "Nota {nota}, e o dinheiro da mudança guardado!" (`n0` 3.9) |
| Cap. 11, depois (1527), Bia | nota 4,5 ou mais | o caso do retorno | "Nota {nota}, tio! No Terraço Suíça!" (`n0` 4.5) |
| `HIST_TETO` (1752), Dani | nota 2,7 ou mais | a nota pode ser maior | "Bi, olha o Gúgou! Nota {nota}!" (`n0` 2.7) |

### R2. Textos que passam a valer sempre
| Onde (linha) | Por que contradiz | Texto novo |
|---|---|---|
| Cap. 4, antes (1428), Bia | chega com as mesas da garagem (até 16 lugares); a foto na parede é compra | rubrica "segurando a foto da mãe"; "Olha só, mãe: aqui cabem vinte lugares!" |
| Cap. 5, antes (1438), Bia | a nota pode já estar boa | "E eu tô de olho na nota. Com ela boa, a gente vai pra Avenida Brasil." |
| Cap. 6, antes (1454), Tonhão | a chita e o pisca-pisca podem nunca ter sido comprados | rubrica "olhando as caixas da mudança"; "E as nossas coisinhas da garagem?" |
| Cap. 7, depois (1477), Bia | a nota pode já ter passado da meta | "Agora é cuidar da nota." |
| Cap. 9, antes, última fala, Bia | a foto na parede é compra | rubrica "olhando a foto da mãe" (o texto fica) |
| `HIST_QUITOU` (1747), Bia | pode ter quitado tudo de uma vez, ou dias antes | "A reforma tá paga, tio! Não devo mais nada ao banco." |
| `HIST_ENTREGA` (1801), 1ª e 3ª falas, Bia | toca no fim do dia 3, antes do 1º motoqueiro (dia 4) | 1ª: "Tio, que história é essa de motoqueiro vindo buscar marmita?"; 3ª: "E o moço vai esperar em pé no balcão? Se a gente demorar, ele vai embora bravo..." |
| `LIBERA` bia (1878), Bia | abre também pela garantia do dia, sem reclamação | "Tio, eu corro pra lá e pra cá e não dou conta." |
| `LIBERA` melhorias (1883), Bia | idem; e pode ter chovido | "Tio, quem espera lá fora não tem nem um copo d'água." |
| `LIBERA` salao (1893), Bia | idem, sem família perdida | "Tio, família grande só cabe numa mesa: a de quatro." |
| `ARCO` cozinhaNova2 (1964), Bia | pode ter saído da garagem sem o curso de pastel | "Na garagem o senhor também começou do zero, tio. Tem curso no Cardápio da lojinha." |
| `ARCO` cozinhaNova3 (1991 e a seguinte) | idem (o PF ele sempre soube) | Tonhão: "Coifa, forno de restaurante... Panqueca, Bia? Eu sou de PF."; Bia: "Então faz panqueca do jeito que faz PF: no capricho. Deixa comigo." |
| `ARCO` camiPressa (2020), Bia | o casal só vem no Terraço; a conversa é na Avenida | "Cami, a mesa dos vovós reclamou que o prato chegou antes de eles tirarem o casaco." |

### R3. Conversas com a versão B, conforme o estado do save
Uma fala pode ter `b:{ s, e?, nota?, q? }`, que troca só esses campos quando a conversa está na versão B. Quem decide é uma condição por conversa, `qualB(sv)`, lida na hora em que ela toca (nos capítulos, `antesB(sv)` e `depoisB(sv)`). "Último dia" é a última linha de `sv.caixa` que não é devolução (sem `dev`): `st` (estrelas), `perd` (perdidos) e `av` (a nota do dia × 10).

| Conversa (linha) | Vale a B quando | Falas na B |
|---|---|---|
| Cap. 3, antes (1417) | `!sv.emp.resto` (já quitou) | Bia: "Lugar maior? A gente acabou de pagar a reforma..."; Tonhão: "E pagou. Agora junta pra mudança." |
| Cap. 7, antes (1469) | `sv.libera.cami !== 0` ou `sv.equipe.cami > 0` (a Cami já apareceu) | ver abaixo |
| Cap. 9, depois (1503) | sem `sv.daniCursos.confCaseira` (não vende doce) | Dani: "Hoje uma mesa bateu palma pra gente!" |
| Cap. 13, depois (1556) | a ficha da 2ª visita (`sv.guia.v[1].it`) soma 0, ou `st` 0 no último dia | Cami, `insegura`: "E nem todo mundo saiu feliz."; Bia, `firme`: "Mas ninguém largou o seu canto. Obrigada, gente." |
| Cap. 14, depois (1569) | `sv.guia.bol[5] === 0` (o Bráulio saiu bravo) | Bráulio, `insegura`, rubrica "voltando até a porta": "Eu saí sem me despedir. Mas esse cheiro... é o molho da Rosa." |
| `HIST_NOTA` (1740) | último dia com `perd` 0 e sem nota do dia baixa (`av` ausente ou maior que `HIST_NOTA.ate` × 10) | Bia, rubrica "olhando as estrelas do dia": "Eu me esforcei tanto hoje, tio... e não saiu como eu queria. Por quê?"; Tonhão: "É a vida, Bia. Nem todo dia sai redondo." |
| `HIST_CRITICO` (1731) | a ficha da 1ª visita (`sv.guia.v[0].it`) soma 0 | Dani: "Bi! Aquele freguês que saiu de cara fechada... ele tinha um caderninho!"; Bia, `firme`: "Logo ele! Da próxima vez, ele sai sorrindo." |
| `ARCO` desanimo (1944) | `st` 2 ou 3 no último dia | 1ª, Bia: "Hoje foi bom, tio... Mas e se eu não for como a mãe?"; 2ª, Bia: "Peguei dívida, e todo mundo conta comigo. E se amanhã der tudo errado?" |
| `LIBERA` luxo (1897) | nenhum comentário em `sv.avalCom` com "plantinha" | Bia: "Tio, a plantinha da dona Cida alegrou a entrada!" |
| `ARCO` roda (2090) | `sv.guia.ult > 0` (já teve uma noite) | Bia: "Antes da próxima noite da estrela, eu quero dizer uma coisa a vocês." |

**Cap. 7, antes, as duas versões:**
- Bia: A "Olha o tamanho desse salão. Preciso de mais gente, tio."; B "Olha o tamanho desse salão. Com a Cami, dá pra cuidar de todo mundo."
- Tonhão: A "Dizem que tem uma garçonete de rodízio procurando serviço por aqui."; B "Garçonete de rodízio. Essa não cansa."
- Bia: A fica como está; B "E VIP nenhum sai daqui de cara feia."
- Dani: igual nas duas.

### R4. A hora em que tocam
- **`HIST_NOTA`:** o gatilho não muda, mas ela não fica pendente no dia em que o capítulo se cumpre (`sv.conversa === 'depois'`); espera o próximo dia fraco. Hoje a Bia comemora e desanima no mesmo fim de dia.
- **`HIST_QUITOU`:** se o cap. 3 começa com a reforma já quitada, `convQuit` vai a 1 (a versão B do cap. 3 já diz isso).
- **`roda`:** toca logo depois da conversa de antes do cap. 14, sem contar no limite de 2 (`CONV_MAX`), se ainda não foi vista. Hoje ela só entra no fim de um dia do cap. 14: quem marca a noite logo no 1º dia ouve "Antes da noite da estrela" depois da noite, ou até depois do final.
- **`roda`, save que já passou dessa conversa:** segue pelo fim do dia, só com `cap === 14` e sem estrela. Ao fechar o cap. 14 sem ela ter tocado, `sv.arco.roda` vai a 1.

### R5. O aviso do dia não se desmente (depende da decisão 4)
Na introdução, com `d.semana` e um acontecimento no dia (clima, evento de bairro, boato ou noite da estrela), a frase do dia da semana não aparece: ficam o título e o aviso do acontecimento. Hoje sai "Sábado: casa cheia!" junto de "Dia de chuva: vem menos gente".

### Geral
- **Modo dev:** "Assistir" lista a versão A e a B de cada conversa com `b` (a B com o rótulo "(outra versão)"); a escolhida toca sem olhar o save, e `{nota}` usa a nota do save ou o `n0`.
- **Manual:** nada muda.
- **Save:** nenhum campo novo; saves antigos seguem iguais.
- **Texto da lista de Versões:** "As conversas agora acompanham o seu jogo: a nota que a Bia fala é a que está na tela, e o que a turma diz combina com quem já chegou e com o dia que passou."

## Critérios de aceite
- **CA1** Com a nota 4,8, a fala do depois do cap. 11 diz "Nota 4,8"; com 4,5, "Nota 4,5"; idem nos caps. 2 e 8 e no `HIST_TETO`, no balão e no leitor de tela → `smoke149` (1)
- **CA2** Nenhuma fala mostra `{` depois de montada, nas versões A e B de todas as conversas, com e sem nota no save → `smoke149` (2)
- **CA3** Nenhuma fala de `HISTORIA`, `HIST_*`, `LIBERA` e `ARCO` traz "R$" nem nota escrita à mão (algarismo, vírgula, algarismo) → `smoke149` (3)
- **CA4** Os textos de R1, R2 e R3 são os desta spec → `smoke149` (4)
- **CA5** Cada condição de R3 escolhe a versão certa nos dois lados do limite, e save sem `caixa`, `guia` ou `bol` cai na A sem erro → `smoke149` (5)
- **CA6** No dia em que o capítulo se cumpre com 2 estrelas, `convNota` continua 0; no dia fraco seguinte, vai a `'pend'` → `smoke149` (6)
- **CA7** Cap. 3 começando sem dívida: toca a versão B e `HIST_QUITOU` não toca → `smoke149` (7)
- **CA8** A `roda` toca logo depois do antes do cap. 14, uma vez só; com estrela ganha, nunca toca depois do final; num save do cap. 14 com uma noite sem estrela, toca a versão B → `smoke149` (8)
- **CA9** O modo dev lista e toca as duas versões, sem mexer no save → `smoke149` (9)
- **CA10** Sábado com chuva mostra só o aviso da chuva; sábado comum mostra "Sábado: casa cheia!" → `smoke149` (10)
- **CA11** Todas as falas, A e B, cabem no balão, com a rubrica dentro da largura → `smoke149` (11), pela conta do `smoke140` (CA7)

## Partes
- `src/10-constantes.js`: `HISTORIA`, `HIST_*`, `LIBERA`, `ARCO` (textos, `b`, `n0` e condições).
- `src/19-conversa.js`: `ultimoDia(sv)` e `falasDoEstado(falas, b, sv)`, que monta a lista (aplica `b` e `{nota}`).
- `src/43-telas.js`: `falar`, `fluxoHistoria`, `devCenas`, `devAssistir` e a introdução do dia (R5).
- `src/16-jogo.js`: `finishDay` (`convNota`) e `avancaCap` (`convQuit`, `roda`).

## Tarefas
- [ ] T1 `smoke149` com os critérios de aceite (falhando) e a entrada dele no `run_all.sh`.
- [ ] T2 `ultimoDia` e `falasDoEstado`, ligados no `falar`.
- [ ] T3 Os textos de R1 e R2.
- [ ] T4 As versões B de R3.
- [ ] T5 A hora em que tocam (R4) e o aviso do dia (R5).
- [ ] T6 O modo dev.
- [ ] T7 Smokes antigos com o texto exato (ver Testes) e uma linha no topo do `docs/ARCO.md`: textos e gatilhos trocados na v12.15.5, valem os desta spec.
- [ ] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- `falasDoEstado` devolve a mesma lista quando não há nada a trocar: vários smokes comparam `g.conversa.falas === L.HISTORIA[n].depois`. Onde a lista muda (ex.: `smoke34`, cap. 3), compare pelo texto.
- `braulio1` já tem `falasB` e `qualB`: continua como está; o `b` por fala é para as que trocam só uma ou duas.
- `falar` chama `resetDay`: o resultado do dia tem de vir do save (`sv.caixa`, `sv.guia`), não do jogo.
- O `smoke107` compara tudo com `smoke107_base.json`: acrescente as trocas com `tr(...)` no smoke, sem mexer na base.

## Testes
- Novo: `smoke149`. Smokes com textos que mudam: 41, 60, 69, 77, 78, 79, 80, 82, 107, 116, 139; e 34, 75, 76, 80, 87 e 119, se a ordem ou a lista das falas mudar. `smoke86`: mais uma linha nas Versões.
- `carreira.js`: não precisa de calibração (nada muda no salão nem no dinheiro).

## Decisões em aberto
1. **Número na fala:** a nota sai com o valor da tela ("Nota 4,8, tio!") e o dinheiro sem número ("o dinheiro da mudança guardado"). *Sugestão: assim.* A outra saída é não falar número nenhum ("A nota chegou lá, tio!").
2. **Textos novos:** aprovar os de R1, R2 e R3. Os que mais mexem na história são o Bráulio que saiu bravo e volta até a porta pelo cheiro do molho (cap. 14), a casa que não deu conta no dia do boato (cap. 13) e o cap. 7 com a Cami já conhecida. *Sugestão: aprovar como estão.*
3. **A roda da equipe antes da noite da estrela:** tocar logo na abertura do cap. 14, emendada na conversa do capítulo (14 falas seguidas, contando as duas). *Sugestão: sim, é o único jeito de ela vir sempre antes da noite.* A outra saída é deixar no fim do dia e não tocar para quem marcar a noite logo no 1º dia.
4. **O aviso do dia da semana (R5):** não é fala de personagem, mas se contradiz do mesmo jeito. *Sugestão: incluir nesta versão.*

## Desvios
(No fechamento.)

**Modelo:** planejar com o Opus antes (falta fechar as Decisões em aberto); a execução é da filha Sonnet, esforço médio (textos e condições já dados, 4 partes de `src/` e uns 15 smokes antigos para acertar)
