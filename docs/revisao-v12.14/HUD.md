# Achados da área HUD (22-salao-hud, 23-render, 24-treino, 26-conversa) e a varredura de 17/11 reconferida

Base: v12.14. Provas em `/tmp/claude-0/s/621181760904/scratchpad/prova/HUD/`. `python3 monta.py jogo_v.html p_visual.py` monta a cópia do jogo com todos os consertos daqui (`p_visual.py` traz a troca exata de cada um); `node shot.js <pasta> <jogo.html> cenas1.js [filtro]` tira as capturas (cenas dos 4 pontos com tudo comprado, nos 5 climas e eventos). As capturas foram vistas em recortes e apagadas.

### HUD-1 · Os textos que sobem saem um em cima do outro (item C3 da varredura)
- **Tipo:** bug
- **Gravidade:** média (é o retorno do dinheiro e do acerto, e não dá para ler; acontece dezenas de vezes por dia)
- **Onde:** src/16-jogo.js:620-624 (`addText`); src/23-render.js:203
- **O que acontece:** o desvio só tenta 3 vezes, só olha textos a menos de 60 px e só nos primeiros instantes (`life > 0.7`), e compara com `Math.max(f.y,170)`, mas o texto novo ainda pode nascer entre 170 e 191 e subir até parar em 170, em cima do outro. O jogador vê "+R$ 32 na conta", "Couvert", "Gorjeta" e "Corrente ×3!" borrados num só.
- **Prova:** CONFIRMADO. `node textos.js jogo_h.html <ponto>` (um dia inteiro com o bot, a 60 fps): textos cobertos por outro: Garagem 44 de 358, área industrial 109 de 365, Avenida 163 de 628, Terraço 229 de 736. Com o conserto: 0, 0, 1 e 1.
- **Conserto:** em `addText`, antes do laço, `y = Math.max(y, 191);` (o texto sobe ~21 px e para em 170) e o laço vira `for (let n=0;n<7 && this.fx.some(f => f.k === 'text' && !f.box && f.life > 0.35 && Math.abs(f.x - x) < 90 && Math.abs(f.y - y) < 20);n++) y += 20;`. Capturas do antes e do depois conferidas na Avenida e no Terraço: ficam em coluna, legíveis. Alternativa de design (maior): juntar conta, couvert e gorjeta num texto só.
- **Teste:** 4 `addText` seguidos no mesmo x, com y 175: nenhum par a menos de 18 px depois de 1 s.

### HUD-2 · Com 5 ou 6 lugares na espera, os corações, o relógio, o pedido e o VIP aparecem ao lado do grupo de cima (itens A2 e I3)
- **Tipo:** bug
- **Gravidade:** média (o jogador lê a paciência e o VIP do grupo errado; em 3 dos 4 pontos)
- **Onde:** src/23-render.js:162-169 e src/22-salao-hud.js:620 (`drawPedidoEspera`)
- **O que acontece:** tudo é desenhado 64 px acima dos pés, mas com 5 lugares as linhas ficam a 60 px e com 6 a 51 px. O VIP do lugar 1 aparece na linha 2, o do lugar 2 na linha 3; o lugar 1 fica sem nada ao lado; e o relógio de "aguardando mesa" tapa 3 dos 5 corações.
- **Prova:** CONFIRMADO por captura (`cenas1.js`, industrial, avenida e terraco) e pelos números (QUEUE.ys com 6 lugares: 492 a 236).
- **Conserto:** com `QUEUE.max >= 5`, na própria linha do grupo (testado e conferido nos 3 pontos):
  - 23-render.js:165: `drawHearts(ctx,grp,grp.x + 78,grp.y - 6,tm,0.75)`; :166: `drawVipBadge(ctx,grp.x - 50,grp.y - 4,...)`
  - 23-render.js:169: com `QUEUE.max >= 5`, `drawWaitBadge(ctx,grp.x + 64,grp.y - 29,tm,grp.piso)`; senão o de hoje com `66 : 53` no lugar de `63 : 50` (na Garagem ele encosta no 5º coração)
  - 22-salao-hud.js:620: `x = QUEUE.x + 96`, `y = QUEUE.ys[grp.slot] - (QUEUE.max >= 5 ? 29 : 64)`. O toque não muda: a área de quem espera já é a própria linha (`queueRect`, 12-clientes.js:69), e hoje quem toca no balão do lugar 1 acerta o grupo do lugar 2; com o conserto, os dois passam a bater.
- **Teste:** com 6 lugares, o y dos corações do lugar i fica entre `ys[i] - 40` e `ys[i] + 4` para todo i.

### HUD-3 · O balão da avaliação cobre o relógio e o cardápio
- **Tipo:** bug
- **Gravidade:** média (o relógio do dia some por quase 3 s a cada mesa de cima que paga)
- **Onde:** src/23-render.js:200-201 (textos `box`); nasce em src/16-jogo.js:730 (`t.cy - 146`)
- **O que acontece:** nas mesas da fileira de cima (cy ~210) o balão nasce em y ~64 e sobe. Os outros textos param em y 170 desde a v9.6.9, mas o balão ficou de fora. Com a mesa da direita e um comentário comprido ("A sobremesa da casa é uma delícia!"), ele tapa metade do relógio (712,44), os preços e as TVs.
- **Prova:** CONFIRMADO. `cenas3.js`, cenas `*_aval`, nos 4 pontos.
- **Conserto:** `const by = Math.max(f.y,108);` e usar `by` no lugar de `f.y` nas linhas 200 e 201. Depois: o balão fica entre a parede e os corações, e o relógio e o cardápio ficam livres.
- **Teste:** com um texto `box` em y 40, o retângulo desenhado começa em y >= 95.

### HUD-4 · "Lotado!" e "VIP chegou!" saem por cima dos entregadores (item C1)
- **Tipo:** bug
- **Gravidade:** média
- **Onde:** src/16-jogo.js:1073 (`bounce`) e :1045 (`VIP chegou!`)
- **O que acontece:** o texto nasce em `DOOR.y + 12` = 118 e a tela o segura em 170, em cima dos entregadores, dos corações do último lugar e do balão da bebida dele.
- **Prova:** CONFIRMADO. `cenas2.js`, cenas `*_lotado` (chama `g.bounce`), Garagem e Avenida.
- **Conserto:** `this.addText(QUEUE.x - 34, 526, 'Lotado!', PAL.perigo, 24);` (o vão embaixo do lugar 1, à esquerda da bebida self-service). Conferido nos 4 pontos. O "VIP chegou!" vai ao mesmo lugar, com tamanho 20 (o VIP entra no lugar 1, logo acima); também conferido nos 4 pontos. Na industrial os dois encostam de leve no vaso da espada.
- **Teste:** `bounce` com a espera cheia cria o texto com y > 500.

### HUD-5 · Campainha do passe: só trocar o nome da função não basta
- **Tipo:** bug (complemento do achado já registrado por outra área)
- **Gravidade:** baixa
- **Onde:** src/21-cenario.js:124
- **O que acontece:** com o nome trocado, a campainha na Avenida e no Terraço cai em (771,270) e fica meio escondida pela parede e pelo 1º prato. Além disso, a janela de prontos já tem um sininho fixo (942,220), com ou sem a melhoria.
- **Prova:** CONFIRMADO por captura (`cenas2.js`, `avenida_passe`, com os 6 pratos no balcão).
- **Conserto:** `const x = 790, y = 238` nos dois pontos: entre a palavra PRONTOS e os pratos, inteira à vista. Alternativa: não desenhar outra e fazer o sininho de (942,220) aparecer só com a melhoria (e pular com ela).
- **Teste:** o do achado da campainha.

### HUD-6 · Rótulos das mãos encavalados com a Bandeja grande
- **Tipo:** texto
- **Gravidade:** baixa
- **Onde:** src/22-salao-hud.js:560 e 562
- **O que acontece:** "BANDEJA GRANDE · MÃO" (x 695,9 a 802,1) encosta em "POCHETE" (799 a 835), e a 2ª pétala da Rosa (696 ± 5) cobre o "B".
- **Prova:** CONFIRMADO. `node hud.js` (medidas com a fonte de verdade) e capturas da Avenida e do Terraço.
- **Conserto:** sempre `tray ? 'BANDEJA · MÃO' : 'MÃOS'`, tamanho 10, e pétalas em `690 + i*13`. A bandeja grande já se vê pelas vagas a mais.
- **Teste:** largura do rótulo medida menor que 80 px.

### HUD-7 · Uma nota da conversa passa da borda do balão
- **Tipo:** texto
- **Gravidade:** baixa
- **Onde:** src/26-conversa.js:69 (`drawConversa`); a fala é 10-constantes.js:1547
- **O que acontece:** a largura do balão só conta as linhas da fala. Em "(enxugando o olho no avental)" + "Igualzinho ao dela.", a nota mede 210 px onde cabem 193, e o fecha-parêntese sai do balão.
- **Prova:** CONFIRMADO. `node conversa.js` mediu as 368 falas do jogo (só essa estoura; nenhuma passa de 3 linhas nem sai da tela) e a captura (`nota.js`).
- **Conserto:** `let w = ...` e, na linha seguinte, `if (f.nota){ c.font = 'italic ' + U.nota + 'px ' + FB; w = Math.max(w, c.measureText('(' + f.nota + ')').width + 40 + RW); }`. Captura do depois conferida.
- **Teste:** para toda fala com nota, `caixa.w >= largura da nota + 40 + RETRATO.larg`.

### HUD-8 · Quatro movimentos ignoram o `prefers-reduced-motion`
- **Tipo:** regra (CLAUDE.md, "Diversidade e movimento")
- **Gravidade:** baixa
- **Onde:** src/20-desenho-base.js (`drawPerson`, braço do `handUp`, `sin(t*9)*4`), src/23-render.js:86 (contorno da mesa escolhida, `sin(tm*6)`), os brilhos das estações (`sin(t*8)`) e dos pratos prontos (21-cenario.js, `0.35 + 0.3*Math.sin(t*6 + i)`), e o coração que pisca (`drawHearts`, `Math.floor(tm*6)%2`)
- **O que acontece:** com movimento reduzido, tudo o mais para, mas esses continuam pulsando e o último coração pisca 3 vezes por segundo.
- **Prova:** CONFIRMADO por leitura: nenhuma das linhas consulta `RM`.
- **Conserto:** `RM ? valor fixo : ...` (braço parado levantado, opacidade 0,6; coração sem piscar, em vermelho escuro).
- **Teste:** com `RM`, dois quadros com `tm` diferente dão o mesmo desenho dessas partes.

### HUD-9 · A altura que o texto sobe depende da taxa de quadros do aparelho
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** src/16-jogo.js:649 (`f.y += f.vy*dt; f.vy *= 0.97;`)
- **O que acontece:** em 1,3 s de vida, a 60 quadros por segundo o texto sobe ~19 px; a 20 quadros (celular fraco), ~35 px, e entra no texto de cima; a 120 (celular novo), ~10 px.
- **Prova:** CONFIRMADO por conta (vy −38 e perda de 3% por quadro, não por tempo). Foi por isso que `textos.js` roda a 1/60.
- **Conserto:** `f.vy *= Math.pow(0.97, dt * 60)`.
- **Teste:** um texto atualizado 1 s com dt 1/60 e com dt 1/20 para a menos de 3 px um do outro.

### HUD-10 · Os balões pendentes da mesa de baixo passam por trás do HUD e por cima da parede da cozinha
- **Tipo:** bug
- **Gravidade:** baixa (só com várias coisas pendentes na mesa do canto; o drink que falta fica cortado ao meio)
- **Onde:** src/22-salao-hud.js:384-433 (`drawTableOverlay`, os balões do suco, dos doces, dos cafés e dos drinks à direita da mesa)
- **O que acontece:** os balões descem a partir de `t.cy + 2`, sem limite. Na mesa 6 da Avenida (580,420) ou na 5 do Terraço (590,420), com suco, doces, cafés e drinks pendentes depois da refeição, o dos drinks cai em y 542 e some atrás do HUD (que começa em 540). Com 4 doces, o balão passa ~20 px por cima da parede da cozinha.
- **Prova:** CONFIRMADO. `node shot5.js cap jogo_h.html cenas5.js` (põe os 4 pedidos pendentes nessa mesa). O jogo permite os quatro juntos: todos dependem de `eating` com `esperaSuco`.
- **Conserto:** antes do 1º balão, `const alt = ` soma das alturas dos que vão aparecer (suco 34, cafezinho 34, doces 52, cafés 34, drinks 34) e `const y0 = Math.min(t.cy + 2, 554 - alt)`; usar `y0` no lugar de `t.cy + 2` nas 6 contas. No balão dos doces, x = `Math.min(bx + 4, 752 - (w - 8) * 1.4)`. Depois conferido na Avenida e no Terraço.
- **Teste:** com os 4 pendentes em cy 420, o y do último balão + 14 é menor que 540.

## Vereditos da varredura de 17/11 (`docs/VARREDURA.md`)

Todos os consertos abaixo estão no `p_visual.py`, foram montados numa cópia do jogo e tiveram antes e depois conferidos em recortes. As posições são do mundo (tela = mundo + 260). Linhas de `src/21-cenario.js`, salvo indicação.

| Item | Veredito | Conserto testado |
|---|---|---|
| **G1** bandô da chita no letreiro | CONTINUA (1 a 2 px sobre a placa LANCHES; na industrial, encosta) | `drawCortinaChita` (:1089): `x1 = j.x1 + 1` no lugar de `+ 6` |
| **G2** equipe parada sobre a cadeira da mesa de baixo | CONTINUA (Joca e Cami em cima da mesa 5/6 nos 3 pontos grandes) | casas novas, nos vãos: `JOCA_HOME {672,531}`, `CAMI_HOME {498,530}` (10-constantes.js:269 e 273), `DANI_HOME {712,452}` (15-dani.js:8). Muda alguns passos da equipe: rodar o `balance` depois |
| **G3** samambaia na moldura da foto | RESOLVIDO (folga de ~2 px) | nada a fazer |
| **G4** bandeirinhas da rua na placa do número | CONTINUA (encosta ~1 px na placa Nº 27 e cruza a janela) | `drawBandeirinhas` (:2039): barriga `3*4*u*(1-u)` no lugar de `7*4*...` e bandeira de 11 px no lugar de 12 |
| **A1** plantas atrás dos entregadores | samambaia e espada RESOLVIDO (v12.9.1); as tulipas da Avenida CONTINUAM; na industrial a jiboia (:991) também some atrás deles | tulipas da Avenida dentro do salão: `drawTulipas(ctx,250,128,0.9)`. Jiboia da industrial: sem conserto testado (sugestão: não desenhar com a retirada aberta, ou na divisa, x −30) |
| **A2** marcas da espera no grupo de cima | MUDOU, para pior com 5 e 6 lugares | HUD-2 |
| **A3** samambaia no Anselmo | RESOLVIDO (v12.9.1); o espelho (630,70) encosta de leve no lado da cabeça dele | nada a fazer |
| **A4** | RESOLVIDO (v12.9.1) | nada a fazer |
| **A5** almofadas sob os números do sofá | CONTINUA (sob 6, 4, 3 e 1, e uma sob o relógio) | `drawSofaAv` (:445): duas almofadas, `[['#E8B43A',-1],['#D9644A',-1]]`, com `py = seams[i]` (nas emendas do sofá, entre os números) |
| **T1, T2** | RESOLVIDO (v12.9.1) | nada a fazer |
| **T3** flores do aparador no relógio | CONTINUA (encostam na borda de baixo) | vaso (:1908): `translate(cx,by); scale(0.72,0.72); translate(-cx,-by)` em volta do vaso e das flores. Ficam ~4 px de folga |
| **T4** enfeites no letreiro "Terraço Suíça" | MUDOU: espada e pendente saíram, mas a flor de cima da ikebana cobre a borda da placa e os pés da mesinha cruzam as tulipas | ikebana em escala 0,85 (:994) e, no Terraço, `drawTulipas(ctx,x0 + 141,142,0.95)` (:992) |
| **T5** Lia sobre "PEDIDOS" | RESOLVIDO (folga de ~5 px) | nada a fazer |
| **T6** banqueta do piano | RESOLVIDO | nada a fazer |
| **T7** trio sobre a mesa 3 | CONTINUA (cabeças sobre as cadeiras e banquinhos além da borda do chão) | o trio na coluna livre atrás do piano: x 44, 83 e 122 (`TRIO`, :731), `yb = 398` (:747), `y:398` na ordenação (23-render.js:141) e `EGG.trio` com `y0:328, y1:398` (10-constantes.js:1870) |
| **T8** bandeirinhas no lustre | CONTINUA | `drawBandeirinhasSalao` (:2055): com o lustre, pular o fio e as bandeiras entre `LUXO_LUSTRE.x - 36` e `+ 36` |
| **T9** fio da rua sobre o elevador e o letreiro | CONTINUA | 23-render.js:75-76: no Terraço não desenhar o fio da rua; na :149, no jogo e no feriado, usar o fio do salão com as cores do evento (`drawBandeirinhasSalao(ctx,g,tm,cores)`) |
| **T10** vela no porta-guardanapo | CONTINUA | 22-salao-hud.js:238: `drawVela(ctx,t.cx + (t.hx > 60 ? 0 : 4),t.cy - 14,tm,RM)` (no meio de trás do tampo, onde fica o enfeite nos outros dias) |
| **I1, N6** fio do salão sobre a mesinha das marmitas e o aparador | CONTINUA | fio até `STATIONS.marmj.rect.x - 1` no lugar de `BAND_SALAO.x1` (766) |
| **I2** TVs | RESOLVIDO (v11.16.1) | nada a fazer |
| **I3** relógio sobre os corações | MUDOU (tapa 3 dos 5) | HUD-2 |
| **N1** lata de temperos na janela da rua | CONTINUA na Garagem e na industrial; RESOLVIDO na Avenida e no Terraço | numa prateleirinha à direita da placa do número: `rr(ctx,-42,57,24,3,1)` de madeira e `translate(x0 + 230,56)` (:989) |
| **N2** fio junino na lousa | MUDOU: passa nos pés da lousa e, na Avenida e no Terraço, no pé da estante de vinhos | fio a partir de x 89 quando há lousa ou estante |
| **N3** poças sob os números | CONTINUA (cobre o 2 e encosta no 4 na Garagem) | poças (:1982) em `[[-44,232,28,6],[-90,306,40,8],[-46,388,28,6],[-120,520,30,6]]` |
| **N4, N5** | RESOLVIDO (v12.11.1, a chuva só na janela) | nada a fazer |
| **C1** "Lotado!" sobre os entregadores | CONTINUA | HUD-4 |
| **C2** | continua sem problema | nada a fazer |
| **C3** textos empilhados | CONTINUA | HUD-1 |
| **C4** "Mãos cheias!" sobre PRONTOS | CONTINUA (passa da parede quando a Bia está em x ~744) | 14-bia.js:210 (`fail`): `Math.min(this.x, 690)` no x do texto |
| **C5** equipe andando | continua sem problema; o defeito é a casa (G2) | G2 |

## Sobreposições novas (não estavam na varredura)

| # | O que se vê | Gravidade | Conserto testado |
|---|---|---|---|
| **S1** | A placa do Michelzão (126,36) fica meio escondida pela cortina de linho no Terraço (v12.9.1 por cima da v11): o prêmio da história não se lê | média | `LUXO_JAN[3]` (:1063) com `x0:162, x1:206` |
| **S2** | O crachá "ANSELMO" (primeiros 20 s do dia) cobre o preço do cafezinho no cartaz, na Avenida e no Terraço | baixa | `drawAnselmo` (:1621): `d.y-67` no lugar de `d.y-84` e texto em `d.y-60.5` |
| **S3** | O Ar-condicionado (x 520) tapa os quadros e a arandela da Avenida | baixa | `drawArCond(ctx,avenida(g) ? 242 : AR_X,avenida(g) ? 60 : 52,t)` (:79), embaixo do letreiro |
| **S4** | Os fios e cúpulas da Iluminação de jantar (x 450 e 600) passam por cima do texto do cartaz do cardápio | média | `LUZ_X = [296, 371, 590]` (:105) e, para as que ficam sob o cartaz (x entre 308 e 652), fio de 55 a 61 e cúpula 20 px mais baixa (`drawLuzPendente`, :109) |
| **S5** | O cantor do couvert (186,528) fica sobre a cadeira da mesa 4 na Avenida | baixa | x 250 (`drawMusico`, :1698) e `EGG.musico.x` 250 (10-constantes.js:1869): o vão entre as mesas 4 e 5 |
| **S6** | A espada-de-são-jorge cobre o número 1 da espera na Garagem | baixa | `drawVasoEspada(ctx,garagem(g) ? -24 : x0 + 40,536)` (:988) |
| **S7** | A palmeira de cima da Avenida nasce atrás do balcão de retirada (só a copa aparece, com a vaga tracejada em cima) | baixa | na Avenida, só a palmeira de baixo (:997); no Terraço, as duas |
| **S8** | No Terraço, as marcas dos tempos ficam em cima do cabelo de quem senta atrás; o selo "NOVO!" da geladeirinha fica atrás da Bia parada em (700,300) | baixa | sem conserto testado; é de passagem, dá para deixar |

Dois cuidados ao aplicar: os consertos do trio e do cantor mudam também onde se toca para a dancinha (`EGG.trio` e `EGG.musico`), e as casas da equipe são usadas pelos smokes que conferem posição parada.

## Conferido e sem defeito

- **HUD com números grandes:** meta 4680, expert 6750, −R$ 3024, "Dia 100" e Turno sem fim até R$ 5200 cabem com folga (`node hud.js`).
- **Missão zero:** o maior dos 21 títulos mede 259 px e cabem 316 antes do botão "Pular tutorial" (`node treino.js`).
- **Conversas:** as 368 falas cabem na tela, em até 3 linhas; em 36 falas compridas do Tonhão o balão cobre a cabeça dele, mas o retrato dentro do balão resolve.
- **Custo por quadro** (`node perf2.js`, só o tempo do JS, neste computador, com tudo comprado e fila cheia): Garagem 2,0 ms, Avenida na festa junina 3,7, Terraço 2,9 e noite da estrela 3,5. Não há função que se destaque: as pessoas somam ~20% e o cenário parado (parede, calçada, foyer e enfeites), ~25%. Num celular 5 vezes mais lento seriam 10 a 18 ms, perto do limite de 16,7. Se aparecer retorno de lentidão, o caminho é guardar a parede e a calçada num canvas à parte (como já se faz com o piso) e refazer só quando mudar decoração, clima ou evento; hoje não há motivo para mexer.
- **Erros de página:** nenhum nas 22 cenas de `cenas1.js`, nem no jogo de hoje nem na cópia com os consertos.

## Lido

- Inteiros: 22-salao-hud.js, 23-render.js, 24-treino.js, 26-conversa.js, 17-treino.js, 19-conversa.js e docs/VARREDURA.md.
- Em faixas: 21-cenario.js (60-131, 430-500, 560-765, 880-1330, 1600-1712, 1890-2125, 2180-2250), 20-desenho-base.js, 16-jogo.js (100-175, 340-384, 610-790, 1000-1575, 2380-2822), 12-clientes.js (1-130, 475-540), 10-constantes.js e 43-telas.js (370-470).

## Não conferido

- O efeito das casas novas da equipe (G2) nos tempos de atendimento: pede o `balance`, que este roteiro não deixa rodar.
- Os consertos contra os smokes (só a cópia do jogo foi montada e capturada).
- A lentidão num celular de verdade: a medida é do tempo do JS no computador.
- A tela em pé e o celular deitado: as capturas são todas em 1220×600 (a tela é a mesma, só menor).
- O conserto da jiboia da industrial (A1) e a S8 não têm conserto testado.
- Na HUD-8 (movimento reduzido), só as linhas foram lidas; não houve captura com a preferência ligada.

## Acrescentado pelo coordenador (24/12)

### HUD-11 · O balão da mesa e o da espera somem quando quem leva é a Cami
- **Tipo:** bug
- **Gravidade:** baixa
- **Onde:** src/22-salao-hud.js:376 (`dish`, "Minhas mesas") e :618 (`suco`, o coquetel do Terraço)
- **O que acontece:** o balão branco "a caminho" procura o item na mão da Bia, da Dani e do Joca, e esquece a Cami. Quando ela pega o prato ou o coquetel, o balão desaparece até ela servir.
- **Prova:** CONFIRMADO por leitura das duas linhas (`[g.bia, g.dani, g.joca]`); a Cami leva os dois (15-dani.js:275 e `thinkMesas`).
- **Conserto:** `[g.bia, g.dani, g.joca, g.cami]` nas duas.
- **Teste:** com um `dish` do grupo só na mão da Cami, `drawTableOverlay` chama `drawDish`; idem o `suco` na espera.

### Complemento do HUD-2 · o contador da bebida self-service
Com as marcas na linha do grupo, os corações do lugar 1 cobrem a bolinha verde do contador. Testado e conferido na industrial e na Avenida: em `drawAguasEspera` (21-cenario.js:475), `translate(x-40,y-12)` no lugar de `x+28,y-50`; na jarra (:1364), `translate(x-34,y-12)` no lugar de `x+30,y-50`. A torneira da Garagem não muda.
