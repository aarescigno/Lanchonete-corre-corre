# v12.14 — Uma ficha para cada item da lojinha (etapa 23b)

**Situação:** entregue em 23/12
**Origem:** retorno do usuário em 23/12 (`docs/PROPOSTAS.md`, "o Terraço, as explicações e os clientes marcantes"); decisões fechadas na mesma conversa.

## Objetivo
O "?" de qualquer cartão da lojinha explica aquele item, e não o grupo. Onde há mais de uma opção (o trio e o pianista, por exemplo), dá para comparar as duas pelas bolinhas, sem números.

## Fora do escopo
- Mudar preço ou efeito de qualquer item.
- Textos nos cartões da lojinha: eles seguem só com nome, preço e "?".

## Regras (decisões tomadas)

### Como funciona
- **Uma ficha por item**, com desenho, nome, uma linha curta e bolinhas (`manualBolas`). Sem números, como manda a regra do Manual.
- **Duas abas novas** em `MANUAL_ABAS`, depois de Lojinha: `['cursos', 'Cursos']` e `['luxo', 'Luxo']`. Nelas só aparecem as fichas já abertas (sem "???"), e a aba some enquanto não tiver nenhuma. Se as 10 abas não couberem no `menu_fit`, `#manual-abas` quebra em duas linhas em toda largura.
- **Fichas geradas:** as de cursos e de enfeites saem de `CURSOS`, dos cursos da equipe, de `DECOR` e de `MOVEIS`, para acompanhar o jogo sozinhas. Os textos fixos ficam nas tabelas abaixo.
- **Campo `grupo`:** a ficha de uma opção aponta para a ficha do cartão (ex.: `grupo:'l-musica'`) e vem logo depois dela na aba. O "?" do cartão rola até a ficha do grupo e destaca ela e as opções juntas (`abrirManual`).
- **Bolinhas:** `manualTracosItem(f)`, usada pelo `manualTracosDe`, calcula a posição do valor entre os valores diferentes da mesma família, do pior para o melhor (a regra de `manualTracosEquipe`). Valor zero: nenhuma bolinha cheia.
- **Revelação:** a ficha abre quando o cartão aparece na lojinha (`manualVer`). As de `cursos` e `luxo` e as que têm `grupo` abrem **sem** a marca de "novo" (não entram em `manualNovo`), para não encher o Manual de bolinhas.
- **Modo dev:** "todas as fichas" já percorre o `MANUAL`; conferir que inclui as geradas.
- **Save:** nada muda; as fichas novas abrem na próxima visita à lojinha.

### Opções dentro de um cartão (aba Lojinha)
| id | grupo | nome | linha | bolinhas (de onde vem) |
|---|---|---|---|---|
| `l-musica-trio` | `l-musica` | Trio de cordas | Violinos e violoncelo ao vivo no salão. | Calma (`effect`), Mais uma rodada (`rodada.chance`), Luxo (`LUXO.musica`) |
| `l-musica-piano` | `l-musica` | Pianista | Toca no piano da casa. | as mesmas |
| `l-couvert-livre` | `l-couvert` | Sem cobrar | A música é por conta da casa. | Calma (`couvertEffect`), Dinheiro (0 de 1) |
| `l-couvert-pago` | `l-couvert` | Cobrando | Cada pessoa paga pela música na conta. | Calma, Dinheiro (1 de 1) |
| `l-tvs-com` | `l-tvs` | Com anúncios | Sertanejo com propaganda no meio. | Calma (`effect`), Luxo (`LUXO.tvs`) |
| `l-tvs-sem` | `l-tvs` | Sem anúncios | Sertanejo direto, sem propaganda. | as mesmas |
| `l-assento-cadeira` | `l-assento` | Cadeirinhas de plástico | Para ninguém esperar de pé. | Calma na espera (`assentoSlow`, 4 níveis), Luxo (`LUXO.assento`) |
| `l-assento-banco` | `l-assento` | Banquinhos de madeira | Mais firmes e mais bonitos. | as mesmas |
| `l-assento-sofa` | `l-assento` | Sofás com almofadas | Espera macia na Avenida. | as mesmas |
| `l-assento-poltrona` | `l-assento` | Poltronas do foyer | Veludo para quem espera no Terraço. | as mesmas |

O "?" do assento destaca o grupo e só as opções do ponto atual. A linha do `l-couvert` passa a "Música ao vivo: a freguesia espera na mesa com mais calma. Dá para cobrar de cada pessoa." (a de hoje diz que toda mesa paga, e isso só vale com a cobrança ligada). As linhas de `l-musica`, `l-tvs` e `l-assento` ficam como estão.

### Cartões com ficha própria (aba Lojinha)
| cartão | id | linha | bolinhas |
|---|---|---|---|
| Boca a boca | `l-div-boca` | De graça: a freguesia conta para os vizinhos. | Movimento (média de `groups`), VIPs (`vip`), Luxo (`LUXO.divulga`) |
| Panfletos | `l-div-panfleto` | Papel na mão de quem passa na rua. | as mesmas |
| Redes sociais | `l-div-redes` | Foto do prato rodando a cidade. | as mesmas |
| Contas do dia | `l-contas` | Luz e gás: quanto mais mesas e lugares, maior a conta. | — |
| Fogão | `l-man-fogao` | Quebrado, o Tonhão cozinha mais devagar. | — |
| Geladeira | `l-man-geladeira` | Quebrada, os ingredientes saem mais caros. | — |
| Cafeteira | `l-man-cafeteira` | Quebrada, fica todo mundo sem cafezinho. | — |
| Caixa no negativo | `l-negativo` | Muitos dias seguidos devendo, e o banco empresta à força. | — |
| Folha sem dinheiro | `l-folha` | Ligado: se faltar dinheiro, a folha do dia encolhe para caber no caixa. | — |

As três de divulgação têm `grupo:'l-divulga'` e as três da manutenção, `grupo:'l-manut'`. "Revisar tudo" segue no `l-manut`; "No cardápio hoje" e "Cursos de cardápio concluídos", no `l-cardapio`. Nestes cartões o "?" destaca só a ficha do item.

### Degraus das melhorias (fichas que já existem ganham bolinhas)
- Rapidez da Bia: `l-tenis` 1 de 3, `l-corrida` 2 de 3, `l-amortece` 3 de 3.
- Carrega: `l-bandeja` 1 de 2, `l-bandejaG` 2 de 2.
- Refeição rápida: `l-ventilador` 1 de 3, `l-arcond` 2 de 3, `l-clima` 3 de 3.
- Calma (`AR.pac`, `LUZ.pac`, `CLIMA_CENTRAL.pac`): `l-arcond` 1 de 3, `l-luzJantar` 2 de 3, `l-clima` 3 de 3.
- Lixeira: `l-triturador` 1 de 2, `l-compactador` 2 de 2.
- `l-fogao` passa a "Uma boca a mais: o Tonhão faz mais pratos ao mesmo tempo. E se gasta mais devagar."

### Cursos do Tonhão (aba Cursos, geradas)
- Uma por degrau à venda: id `k-<técnica>-<ponto>-1` (básico) e `-2` (avançado); nome: o do cartão, sem "Curso de"; desenho: `cursoIcon` com a cabeça do Tonhão.
- Básico: "Ensina: " + os nomes de `pratosCurso(id, ponto, 1)`, com vírgulas e "e" no fim, em minúscula (siglas como PF ficam em maiúscula).
- Avançado: "Os pratos deste curso ficam mais caros e mais caprichados." Se ele também ensina pratos (`pratosCurso(id, ponto, 2)`), começa por "Ensina: ...".
- Bolinhas: Preço do prato e Capricho, 1 de 2 no básico e 2 de 2 no avançado. No vegetariano, também Movimento (1 de 2 e 2 de 2).
- Último traço: "Onde: " + `MANUAL_PONTO_NOME`.
- O "?" do cartão abre a ficha do degrau que está à venda (ou do último feito).

### Cursos da equipe (aba Cursos)
| id | nome | linha | bolinhas |
|---|---|---|---|
| `k-dani-atend`, `k-dani-cozinha` | o do curso | Dá experiência: a Dani chega mais cedo ao próximo nível. | — |
| `k-dani-confCaseira` | Confeitaria caseira | A Dani passa a fazer doces caseiros para a sobremesa. | Doces 1 de 3 |
| `k-dani-confGourmet` | Confeitaria gourmet | Doces gourmet na vitrine, mais caros. | Doces 2 de 3 |
| `k-dani-confAlta` | Alta confeitaria | Os doces finos do Terraço. | Doces 3 de 3 |
| `k-joca-atend`, `k-joca-cozinha` | o do curso | Dá experiência: o Joca chega mais cedo ao próximo nível. | — |
| `k-joca-espresso` | Barista: espresso | O Joca assume o café e serve espresso. | Cafés 1 de 2 |
| `k-joca-cafesEsp` | Cafés especiais | Coado, prensa francesa e café gelado no cardápio. | Cafés 2 de 2 |
| `k-cami-agil` | Atendimento ágil | A Cami anda mais rápido e cuida de mais tarefas. | Rapidez e Tarefas do nível que o curso dá |
| `k-cami-mesa` | Atendimento de mesa | A Cami cuida sozinha das mesas que você marcar no Salão. | as mesmas |
| `k-cami-salao` | Atendimento de salão | A Cami ajuda em qualquer mesa que ficou esperando. | as mesmas |
| `k-anselmo-festa` | Coquetelaria de festa | O Anselmo prepara os drinks mais rápido. | Rapidez 1 de 2 |
| `k-anselmo-classica` | Coquetelaria clássica | O Anselmo prepara os drinks bem mais rápido. | Rapidez 2 de 2 |
| `k-anselmo-autor` | Coquetelaria de autor | Drinks criados por ele e o coquetel de boas-vindas na espera. | — |
| `k-lia-praca` | Chefe de praça | A Lia cuida das entradas, e a cozinha anda mais rápido. | Cozinha 2 de 2 |
| `k-lia-autor` | Cozinha de autor | A Lia cria um prato só dela, com feijão-manteiguinha. | — |

A Gerência de salão usa a ficha que já existe: o cartão ganha `data-ficha` `l-gerente` (hoje o "?" cai na ficha da Cami). Desenho: o do cartão.

### Equipe (aba Equipe)
- `e-lia`: saem os traços fixos ("cozinha mais rápida") e entram as bolinhas de Nível e Rapidez (`cook`), como os outros. A linha fica.
- As fichas de `e-tonhao`, `e-dani`, `e-joca`, `e-cami` e `e-anselmo` não mudam.

### Enfeites e móveis (aba Luxo)
- Ids `x-<id de DECOR>` e `x-m-<id de MOVEIS>`; desenho e nome do cartão.
- Bolinhas: Luxo (`lux`, 1 a 3) nos enfeites. Nos móveis, Luxo pelo degrau da escada, 1 a 4 (cada degrau soma ao anterior).
- Traço "Onde: " com os pontos em que o enfeite combina (`decorCombina`), só os já revelados. Os móveis não têm "Onde".
- Linhas:

| id | linha | id | linha |
|---|---|---|---|
| `espada` | Protege a entrada, diz a dona Cida. | `foto` | A mãe da Bia, de olho em tudo. |
| `lata` | Cheirinho de tempero na porta. | `giz` | O prato do dia escrito à mão. |
| `samambaia` | Verde pendurado na parede. | `placa` | "Comida é afeto", na parede. |
| `violeta` | Cactos que quase não pedem água. | `pisca` | Luzinhas o ano inteiro. |
| `anturio` | Vermelho vivo na calçada. | `chita` | Pano florido na janela. |
| `pendente` | Folhas caindo do vaso no alto. | `luminaria` | Luz de galpão em cima de cada mesa. |
| `tulipa` | Tulipas coloridas na entrada. | `quadros` | Arte de verdade na parede. |
| `copo` | Flores brancas e elegantes. | `lustre` | Cristal brilhando no meio do salão. |
| `orquidea` | Flor delicada para receber bem. | `espelho` | Deixa o salão parecendo maior. |
| `ikebana` | Arranjo japonês, simples e fino. | `palmeira` | Uma de cada lado da porta. |
| `orqArranjo` | Uma árvore inteira num vasinho. | `vinhos` | Garrafas à vista, casa de respeito. |
| `campo` | Um pedaço do campo no alto da cidade. | `cortina` | Pano leve na janela. |
| | | `arandela` | Luz suave saindo da parede. |

| id | linha |
|---|---|
| `x-m-madeira` | Mesas de madeira no lugar das antigas. |
| `x-m-acolch` | Almofada no assento e no encosto. |
| `x-m-linho` | Toalha fina em todas as mesas. |
| `x-m-marmore` | Tampo de mármore e cadeira de veludo. |

- A ficha geral `l-luxo` continua na aba Lojinha.

## Critérios de aceite
- **CA1** Nos quatro pontos e em todas as seções, cada cartão com item próprio aponta para a ficha dele; só "Revisar tudo", "No cardápio hoje", "Cursos de cardápio concluídos", Salão, Empréstimo e Mudança usam a ficha da seção → `smoke136` (1)
- **CA2** Todo "?" abre uma ficha já aberta, sem "???", num save sem nenhuma compra → `smoke136` (2)
- **CA3** Música: o trio tem Calma ●●, Mais uma rodada ●● e Luxo ●○; o pianista, Calma ●○, Mais uma rodada ●○ e Luxo ●●; o "?" destaca as três fichas → `smoke136` (3)
- **CA4** Couvert, TVs, assento e divulgação: bolinhas conforme as constantes; mudar a constante no teste muda a bolinha → `smoke136` (4)
- **CA5** Cada curso à venda (os do Tonhão e os da equipe) tem ficha; a dos básicos cita os pratos de `pratosCurso` → `smoke136` (5)
- **CA6** Cada `DECOR` e cada `MOVEIS` tem ficha com linha própria e as bolinhas de Luxo → `smoke136` (6)
- **CA7** Nenhuma linha nem traço das fichas novas tem número, e nenhuma linha fixa passa de 80 caracteres → `smoke136` (7)
- **CA8** As abas Cursos e Luxo só mostram fichas abertas e somem quando vazias; as fichas novas não entram em `manualNovo` → `smoke136` (8)
- **CA9** A ficha da Lia mostra Nível e Rapidez em bolinhas; o "?" da Gerência abre `l-gerente` → `smoke136` (9)
- **CA10** O Manual cabe nos 14 tamanhos de tela com as 10 abas → `menu_fit`
- **CA11** O que se vê → captura `shot_v12_14.js`: as três fichas de música destacadas, a aba Cursos e a aba Luxo no computador e no celular deitado

## Partes
- `src/10-constantes.js`: `MANUAL_ABAS`, `MANUAL`, os textos novos, a geração das fichas (depois de `CURSOS`, `DECOR` e `MOVEIS`), `manualTracos` (Lia), `manualTracosItem`.
- `src/16-jogo.js`: `manualVer` (sem "novo" para as fichas de item).
- `src/40-interface.js`: `manualIcone`, `manualCanvas`, `manualTracosDe`, `buildManual`, `abrirManual`.
- `src/41-lojinha.js`: o `data-ficha` e o `manualVer` de cada cartão.
- `src/01-estilo.css`: `#manual-abas`, se precisar.

## Tarefas
- [x] T1 `smoke136` com CA1 a CA9 (falhando).
- [x] T2 As fichas geradas, os textos e `manualTracosItem`.
- [x] T3 As duas abas, o destaque do grupo e a revelação sem "novo".
- [x] T4 O `data-ficha` de cada cartão; a Lia e a Gerência.
- [x] T5 Smokes antigos (ver Testes), `menu_fit` e `shot_v12_14.js`.
- [x] Fechamento: `VERSAO`, `vtag`, `#ov-ver`, `docs/RESUMO.md`, `docs/TESTES.md`, esta spec como entregue, `tests/run_all.sh` verde, PR e merge.

## Avisos para a execução
- `TERRACO.musica[].amb` e `DECOR[].amb` não entram mais na conta do Gúgou (é o luxo, desde a v10.7): use `LUXO.musica` e `lux`.
- Um cartão ainda sem ficha própria cai em `SEC_FICHA` calado: foi essa a origem do problema. O CA1 tem de pegar isso.
- `cursoIcon` e `upgradeIcon` ficam em `41-lojinha.js` e só existem na hora de desenhar, não ao montar o `MANUAL`.

## Testes
- Novo: `smoke136`. Mudam: `smoke53` (a contagem de 98 fichas), `smoke54` (o "?" de Luxo, Divulgação e Cardápio) e `smoke62` (os traços da Lia). Os textos de `l-musica` nos `smoke66`, `smoke67` e `smoke68` ficam.
- Captura: `shot_v12_14.js`.

## Decisões em aberto
Nenhuma.

## Desvios
- Medido: 114 fichas novas (212 no total); `smoke136` 26 de 26; `menu_fit` sem falha no Manual.
- `l-contas`, `l-negativo` e `l-folha`, sem grupo, também abrem sem "novo" (CA8: "as fichas novas não entram em `manualNovo`").
- "Croquete de costela de 12 horas" é o nome do curso no cartão; `smoke53` o aceita como a única ficha com algarismo.
- Mudaram `smoke53` (212 fichas), `smoke54` (o "?" aponta para o item), `smoke62` (a Lia em bolinhas), `smoke86` (versão) e `menu_fit` (as abas Cursos e Luxo; a contagem das Versões, que estava parada em 45).
- CA11: a sessão não pôde abrir as imagens (`capturas/**` fora da leitura no modo automático); a conferência visual é do usuário.

**Modelo:** Sonnet, esforço médio (muitas fichas, mas com textos, ids e fontes dos valores dados)
