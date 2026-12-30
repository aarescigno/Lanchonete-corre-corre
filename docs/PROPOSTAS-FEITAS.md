# Log de propostas — já entregues

Retornos com destino já feito, movidos de `docs/PROPOSTAS.md` em 30/10/2026 sem editar o texto (mais novos no topo). Só para consulta.

---

## 30/12 — usuário: as falas precisam ter relação com a situação do jogo
"precisa revisar a fala das personagens, a bia disse nota 4.5 no terraço, mas a nota estava em 4.8. as falas precisam ter relação com a situação do jogo"
Destino: v12.15.5 (etapa 30, entregue em 30/12). O banquinho do trio ("mostrar o banquinho") e a estrela no menu da Equipe ("a estrelinha quero nesse menu aqui"), 30/12: v12.15.3.

---

## 30/12 — usuário: estrelinha dourada na ficha de quem chegou ao máximo
- "quando um personagem atingir o máximo de upgrades possível, na ficha deles em Equipe aparecer uma estrelinha dourada"
- Depois: a Bia também ganha (os seis itens dela).
- Destino: v12.15.2 (`docs/spec-v12.15.2.md`).

---

## 30/12 — usuário: os músicos sentados sem pernas, e as fichas da Equipe com spoiler
- "os musicos no terraço continuam sem as pernas enquanto sentados"
- "na descrição das personagens tem spoilers do que elas vão conseguir fazer no futuro, a Lia, por exemplo explica tudo o que ela vai conseguir fazer no futuro, não é legal para quem está descobrindo o jogo." Decisão: o texto da ficha cresce aos poucos.
- Destino: v12.15.1 (`docs/spec-v12.15.1.md`).

---

## 30/12 — usuário: no Terraço, a Cami faz tudo e sobra pouco para a Bia
> "outro ponto, achei confuso com a Cami fazendo de tudo... dá impressão que o papel da Bia agora é só servir drinks... isso mata um pouco a graça do jogo nesse último nível"

Conferido no código em 30/12 (`thinkMesas(true)`, `src/15-dani.js`): no modo "Ajuda em tudo" (curso Atendimento de salão), a Cami anota, leva o pedido, serve, cobra e recolhe em qualquer mesa depois de só 3 s de espera (`CAMI_TUDO.espera`); no nível 5 ela também senta a fila. O café é do Joca e os doces, da Dani; os drinks não entram no serviço dela.

> "funções importantes para a Bia (jogador): pegar o pedido, levar à cozinha, servir os pratos e bebidas e cobrar no fim de tudo. a Cami pode ficar de maitre levando as pessoas de forma otimizada para as mesas e assumir o cuidado de 2 mesas no quesito entrega de bebidas e de pratos, que tal? fica pouco para a Cami?"

Medido com o bot no ritmo de gente (`tests/papeis.js`): no "Ajuda em tudo", a Bia servia 1 de 31 pratos. Decidido em 30/12: a Cami de gerente leva o grupo da porta à mesa, entrega em 2 mesas e cuida da casa (só com a porta e as mesas, ficava ocupada 27% do dia); um passo por curso (pratos, drinks, porta); o "Ajuda em tudo" sai.

**Destino:** etapa 26 do `docs/PLANO.md` (v12.15).

---

## 30/12 — usuário: o Anselmo sem upgrade e sem nível máximo
> (com a tela da aba do Anselmo, dia 44, no Terraço: "nível 1 de 2" e "Curso feito") "como isso acontece? ele não tem upgrades aqui e ainda não tem nivel maximo?"

O curso que leva ao nível 2 (Coquetelaria de autor) só aparecia no Cardápio; com a Lia era igual (Cozinha de autor). Decidido em 30/12: os dois cursos aparecem também na aba de cada um; na Avenida, o Anselmo mostra "nível 1 de 1".

**Destino:** feito na v12.14.7 (etapa 25, `docs/spec-v12.14.7.md`).

---

## 27/11 — usuário: a Dani perde uma tarefa na chegada à Avenida
> "ao iniciar a avenida brasil as atividades que a Dani estiver fazendo devem se manter, uma delas se desativou na passagem" (e, na pergunta: "era outra tarefa, ela estava com cafezinho e doce e uma delas estava desmarcada"; a folha estava paga)

Achado (27/11): na mudança (`trocaPonto`), só a tarefa da água/suco da espera some (a jarra fica para trás). Com o cafezinho e o doce, a mudança, a conversa da chegada e três dias na Avenida mantêm as duas marcadas (Dani nos níveis 2 a 4, com o Joca no básico). Não reproduzido. Suspeitas a conferir: o curso de espresso do Joca (nível 3, aparece na 1ª lojinha da Avenida) tira o cafezinho da Dani (v9.3).

**Achada em 24/12**, na revisão da v12.14: o save cortava a lista de tarefas dela em 3 ao recarregar e ao mudar de ponto. Com as básicas guardadas na frente (que já são do Joca), o corte levava o cafezinho ou o doce.

**Destino:** v12.14.1 (`docs/spec-v12.14.1.md`, CA6).

---

## 23/12 — usuário: o Terraço, as explicações e os clientes marcantes
> "Cheguei no terraço e tem alguns problemas. As pessoas sentadas, não aparecem as pernas delas. Não ficou claro a diferença entre as formas de couvert ali, entre os dois tipos. O que cada um faz diferença, tem que ter alguma forma de saber, nem que seja na ajuda. E na ajuda não aparece o que tem diferença entre eles. Mesma coisa para vários upgrades. Então, recheca todos eles se tem alguma explicação dentro do nosso padrão de explicações que a gente delimitou, para todos eles ao clicar na interrogação na ajuda ali."

> "não só no terraço, né? As definições e explicações não aparecem em algumas outras pessoas. Uma outra coisa que eu achei que é interessante de colocar no plano de correção é pessoas específicas, clientes específicos, marcantes, tem que ter alguma forma de destaque para saber. Por exemplo, Bráulio passou e eu nem vi"

Achado: na espera, só as poltronas do Terraço ficam sem pernas; nas mesas, ninguém tem, em nenhum ponto. Nos quatro pontos, os "?" de Luxo, Cardápio, Divulgação e Manutenção e os dos cursos da equipe abrem a ficha geral da seção; a do trio e do pianista não diz a diferença; a Barraca junina e o molho da Rosa mostram "???" até a compra. O Bráulio usa a plaquinha dos exigentes e chega com o mesmo "VIP chegou!".
Decidido em 23/12: uma ficha por item, com níveis em bolinhas; aviso de chegada e plaquinha com nome para o Bráulio e o crítico da Noite da estrela; o crítico disfarçado segue sem nome, com o caderninho maior e por mais tempo; pernas na espera e nas mesas.
**Destino:** Etapas 23a (`docs/spec-v12.13.4.md`) e 23b (`docs/spec-v12.14.md`).

---

## 30/11 — usuário: melhorias da Bia e da lanchonete nos pontos altos
> "Tô sentindo falta de ter upgrades para BIA, de ter upgrades de melhorias do ambiente, do salão, sabe? Não do salão, melhorias da lanchonete. Parece que essas coisas ficaram velhas e se perderam agora que eu cheguei na Avenida Brasil, sabe?"

Conferido no código (v12.12.2): as melhorias da Bia (`BIA_IDS`: Tênis novos, Tênis de corrida, Bandeja, Livrinho de Sudoku) são todas da Garagem; as da lanchonete (`UPGRADES`: Cafeteira, Ventilador, Triturador, Jogo de pratos) também, e só a água troca por ponto (Jarra de suco, Águas saborizadas) e a Louça fina entra no Terraço. Na Avenida, de novo, só a água e os sofás da espera.

**Destino:** Etapa 21 do `docs/PLANO.md`, planejada em 01/12 com entrevista (escolhas: "criar novos e evoluir existentes, Bia e lanchonete podem ir em etapas diferentes"): 21a, `docs/spec-v12.13.md` (Luvas de borracha, Bandeja grande, Tênis de amortecimento, Pochete, Uniforme de gala); 21b, `docs/spec-v12.13.1.md` (Cardápio na mesa, Compactador, Campainha no passe, Ar-condicionado); 21c, `docs/spec-v12.13.2.md` (Lava-louças, Iluminação de jantar, Climatização central).

Na mesma conversa, em 01/12: "Talvez eu queira mais coisas, liberadas a cada nível para bia e lanchonete, pode ser alternado o que recebe em mais quantidade, mas importante que todos recebam pelo menos um pouco a cada nível." (virou a alternância: a lanchonete recebe mais na área industrial e no Terraço, a Bia na Avenida).

---

---

## 27/11 — usuário: easter eggs, os 5 toques nos personagens
> "adicionar easter eggs ao jogo. Um easter egg interessante é quando alguém tocar 5 vezes em algum dos personagens, em cada um dos personagens, tipo na Bia, ou na Dani, ou no Joca, ou no Canhão, etc. Os personagens vão fazer uma coisinha diferentinha. Dá uma dançadinha, uma coisa bem rapidinha assim, com uma giradinha, cada um faz uma coisinha diferente. E é isso por enquanto. Sugira mais easter eggs nesse estilo. Além desse, né?"

Das sugestões, o usuário escolheu (27/11): o fiscal, os músicos e a Bia grande do menu também com a surpresa; a campainha do balcão; o Tonhão gripado; e "Todos dançaram" (a equipe inteira dança no fim do dia).

**Destino:** Etapa 20 do `docs/PLANO.md`: v12.12, `docs/spec-v12.12.md` (a equipe; entregue em 28/11) e v12.12.1, `docs/spec-v12.12.1.md` (os outros e os extras; entregue em 28/11).

---

## 27/11 — usuário: a cabecinha nos cursos do Cardápio
> "o curso de confeitaria gourmet e de barista aparecem no cardápio da avenida brasil, mas como tanto a dani quanto o joca estao em nível máximo, não dá vontade de comprar esses cursos. oculte essa frase de +2 de experiência nesses cards. e coloque a miniatura da cabeça de cada um dos personagens afetados pelos cursos junto do cardzinho de curso, entendeu?"

Na conversa: a frase some sempre, e a cabecinha vai em todos os cursos do Cardápio (Tonhão, Dani, Joca, Anselmo e Lia).

**Destino:** v12.11.2 (etapa 19c), `docs/spec-v12.11.2.md` (entregue em 27/11).

---

## 27/11 — usuário: o couvert cinza antes de contratar
> "o couvert artístico tem um toggle de cobrar ou não antes de ele ser contratado, isso pode confundir. deixe-o cinzinha até que a pessoa contrate o couvert"

**Destino:** v12.11.2 (etapa 19c), `docs/spec-v12.11.2.md` (entregue em 27/11).

---

## 27/11 — usuário: a espera da Avenida na chuva
> "outro ponto é que não tem um telhado na sala de espera da avenida brasil, onde já se viu um restaurante assim que as pessoas esperam na chuva para serem atendidas. coloca um toldo ou restrinja a chuva às janelas do fundo, com chuviscos e relampagos de vez em quando"

Na conversa: a chuva fica só nas janelas do fundo, na Avenida e também no Terraço (o foyer é dentro do prédio).

**Destino:** v12.11.1 (etapa 19b), `docs/spec-v12.11.1.md` (entregue em 27/11).

---

## 27/11 — usuário: as pernas no sofá da Avenida
> "se não for demais, as pessoas na avenida brasil ficam sem pernas na fila de espera também"

Achado (27/11): no sofá da Avenida as pernas ficam de fora de propósito desde a v11.16.1 (só na cadeirinha e no banquinho).

**Destino:** v12.11.1 (etapa 19b), `docs/spec-v12.11.1.md` (entregue em 27/11).

---

## 27/11 — usuário: a troca de lugar das mesas
> "aproveita que vai mexer nas cadeiras do salão e adiciona função de swap entre as mesas, quando arrastar uma mesa em direção a outra, essa outra se desloca para caber a nova, se não tiver espaço no salão, a mesa vai para o estoque."

Na conversa: a outra vai para o lugar livre mais perto; sem lugar, para o estoque.

**Destino:** v12.11 (etapa 19a), `docs/spec-v12.11.md` (entregue em 27/11).

---

---

## 27/11 — usuário: o salão da Avenida não cabe os 24 lugares
> "o salão na avenida brasil não cabe todas as mesas que ele comporta, nem quando toco no arrumação automática, nem quando tento arrastar. se comporta 24 lugares deve caber 24 lugares"

Achado (27/11): a área das mesas (`area` do ponto, 160–684 × 150–500) só tem 2 fileiras (`salaoAuto`: `nRows` = 2 com `MESA.top`+`MESA.bot` = 112 e `SALAO.gap` = 46). Na Avenida os 24 lugares só cabem com 6 mesas de 4; com qualquer mesa de 2, não. Na área industrial e no Terraço (20), não cabem 10 mesas de 2 nem 1 de 4 com 8 de 2. Aproximar as mesas (gap de 46 até 16) e alargar a área (até 120–724, ou 120–528 na altura) não resolve a Avenida: a 3ª fileira não cabe na altura (precisa de ~448 px; o chão útil, `BOUNDS`, vai de 112 a 528). Na escolha, o usuário quis aumentar a área das mesas (e não baixar o teto nem só avisar).

**Destino:** v12.11 (etapa 19a), `docs/spec-v12.11.md` (entregue em 27/11): a folga entre as mesas cai de 46 para 30 px e a área cresce para a esquerda (Avenida desde x 40; área industrial e Terraço desde x 150), com 2 fileiras; o estoque do editor vai para uma faixa no alto.

---

## 21/11 — usuário: a decoração de cada ponto
> "Então temos um problema, porque se eu for no terraço, eu não vou querer comprar samambaias ou espada São Jorge, alguma coisa assim, entendeu? Eu acho que ao se avançar, muitas coisas devem ser compradas de novo do zero. Algumas coisas de luxo podem vir para manter o mesmo nível do anterior, né? Já no salão, então vem já algumas decorações compatíveis, né? Já vem, mas comprar samambaia no terraço surfista lá não vai fazer nenhum sentido, por exemplo. Às vezes faça sentido até a área industrial, os luxos da garagem."

(Veio da conversa sobre a v12.8.4: hoje todo enfeite continua à venda e conta em todos os pontos de cima.)

E, depois: "nessa transição entre a área industrial e a avenida, tem que rolar essa história falando, olha, que é outro nível, passamos de outra questão, agora é mais luxo, ou coisa assim. Isso dentro do perfil psicológico de cada personagem, pensando em conversas assim, né?"

Na escolha: duas famílias de enfeites (simples: Garagem e área industrial; fina: Avenida e Terraço), com ajustes no que se repete; a foto da dona Rosa vai junto, com moldura nova; os simples são vendidos pela metade na mudança para a Avenida; enfeites novos na família fina (proposta aprovada: 6 novos, 3 redesenhados).

Depois, na escolha: o preço de cada enfeite pelo ponto em que se compra (luxo 1: R$ 15, 30, 60, 150; luxo 2: R$ 30, 180, 200, 600; luxo 3: R$ 450 e R$ 1.500), o lustre com 3 de luxo e a estante de vinhos com 2; as 7 falas da chegada à Avenida como propostas; a espada da dona Cida vai para a casa da mãe.

**Destino:** Etapa 17 do `docs/PLANO.md`: 17a em `docs/spec-v12.9.md` (os desenhos) e 17b em `docs/spec-v12.9.1.md` (as regras, a mudança e a conversa), as duas entregues em 22/11 (v12.9 e v12.9.1).

---

## 16/11 — usuário: o final no mesmo tratamento da abertura (planejamento da Etapa 10)
Pedido: "Planeje e implemente a etapa 10" (a sessão só planejou, a pedido do usuário: "Faz só o planejamento").
Decisões do usuário (16/11):
- Roteiro: "Legendas curtas". As 8 cenas, a ordem, as falas e os tempos ficam; só as legendas encurtam para uma linha de até 60 letras, e o que sai do texto passa para a imagem (os nomes da equipe escritos na foto, o "Cozinha da Rosa" no letreiro).
- Créditos: "Sim, uma cena". A rua de casa à noite, a escola acesa e a estrela da Rosa piscando, com os três textos por cima e o tema fechando; 6 s.
- Sessões: "Só planejar agora"; a execução fica para sessões separadas, com o Sonnet. Divisão em três, como a abertura.
Destino: Etapa 10 do `docs/PLANO.md` (10a, 10b e 10c), roteiro em `docs/FINAL.md`, specs aprovadas `docs/spec-v11.16.md`, `docs/spec-v11.17.md` e `docs/spec-v11.18.md`.

---

## 17/11 — Letícia (betatester): verificar atualização, pernas na espera, bandeirinhas e o cabelo da Bia, a área industrial sem sobreposição; e o usuário: o enfeite da mesa por ponto e a buzina do eFood
Texto original (enviado pelo usuário):
"Adicione um botão de verificar atualização no menu para quem joga poder ir para a versão nova, quando nao atualizar sozinho.
Na área industrial quando as pessoas sentam no banquinho, elas perdem as pernas
As bandeirinhas de festa junina estão começando e terminando no nada.
O cabelo da bia na área industrial é alisado? Não deveria, ela tem orgulho de seu cabelo e cada vez mais se sente segura com ele"
O planejamento conferiu nas capturas: quem senta na cadeirinha ou no banquinho da espera fica sem pernas (o `drawPerson` sentado não desenha pernas); os dois fios do salão começam e terminam no ar em todos os pontos, e o da calçada começa solto; o cabelo da Bia das roupas 2, 3 e 4 (rabo, rabo alto e coque) é liso e colado.
Decisões do usuário (17/11):
- Botão: "Só no app e no site" (não no artifact) e "Verifica e pergunta" (painel com "Atualizar agora"; sem aviso automático).
- Cabelo: "Crespo, mesmos penteados" (puff baixo na nuca, puff alto e coque crespo; a Garagem fica com o puff e o lenço).
- Bandeirinhas: "Parede a parede", com um preguinho em cada ponta.
No mesmo dia, o usuário: "As toalhas de mesa funcionam na garagem, mas não aparecem esteticamente na área industrial, precisa ter um adereço na mesa, que tal uma violeta para cada mesa que tem o upgrade adicionado?" O planejamento conferiu: fora da Garagem a toalha é comprada e conta no Ambiente, mas não é desenhada. Decisões: "Se é pra comprar algo para as mesas, precisa aparecer de alguma forma, mas sem deixar poluído, por isso violeta na industrial, algo outro na avenida Brasil e uma vela no terraço"; "Só a violeta, nome novo"; na Avenida, "Galheteiro".
Ainda em 17/11, a Letícia: "com os upgrades na área industrial fica meio poluído com algumas sobreposições de elementos, tipo as luminárias e a jarra de suco". O planejamento conferiu numa captura com todo o luxo e achou também o poste, o antúrio, as plaquinhas do eFood, a muda na lata, a foto da Rosa e a samambaia. Decisões: luminárias "Menores e sem cone"; calçada "Cada um no seu canto" (o poste sai, a jarra encosta na parede do salão, o antúrio muda de lugar); arrumar também as plaquinhas do eFood, a foto e a samambaia. E o usuário acrescentou: "quando chega EFood aparece um brilho no entregador esperando com um som de buzina de moto 'Bibip'".
Destino: `docs/spec-v11.16.1.md` (aprovada em 17/11; planejada como v11.15.1, renumerada porque a v11.16 saiu antes), etapa R1 do `docs/PLANO.md`.

---

## 15/11 — usuário: refazer a abertura para ficar bonita (entrevista e Etapa 9)
Texto original: "Revise o vídeo inicial com objetivo de deixar ele bonito, faça uma revisão minuciosa, para praticamente refazê-lo do zero, pode me entrevistar à vontade para preparar". Sobre o roteiro: "3 [pode reescrever], mas esteja atento a todas as falas jo jogo para criar sinergias e evitar contradições".

- **Entrevista (15/11):** incomodam os cenários vazios, os personagens pequenos, a pouca animação e o texto demais; estilo de cinema com os mesmos bonecos; roteiro reescrito (11 cenas, aprovado); 77 s, como hoje; quadro cheio com legenda de uma linha; a perda da Rosa delicada e simbólica (a cozinha vazia e a estrela na janela); o segredo do molho só como brilho rosado; tema musical e efeitos; só a abertura agora, o final depois; 4 versões, com a nova só no modo dev até a última.
- **Destino:** Etapa 9 do `docs/PLANO.md` (9a a 9d, v11.12 a v11.15), com o roteiro e a direção em `docs/ABERTURA.md` e as specs `docs/spec-v11.12.md` a `docs/spec-v11.15.md`, aprovadas. O final no mesmo tratamento: Etapa 10, a planejar.

---

## 12/11 — usuário: garantia para o Joca e a Cami pela vontade da freguesia
Texto original: "Precisa de garantia para Cami e Joca, e a garantia deve ser uma necessidade dos clientes, coisas que pedem bastante que faça com que os cursos sejam feitos e desencadeiem as histórias"
Decisões do usuário (12/11): balão apagado e nota de Cardápio um pouco menor; a vontade cresce a cada dia sem o curso (até o dobro); começa junto com o cartão do curso; a garantia é uma conversa da equipe sobre a vontade da freguesia, no 3º dia e repetindo curtinha a cada 3 dias.
Destino: `docs/spec-v10.5.3.md` (etapa V).

---

## 12/11/2026 — usuário: o salário da Dani (e do Joca) acompanha a carreira
> "Depois disso temos um ajuste! Dani é pra ser a chef de doces, essa é a progressão dela, lembra? Tem uma "progressão de carreiras" no jogo, isso saiu do plano em algum momento?"

- A progressão não saiu do plano (está no jogo desde a v9.2 até a v10.3); faltava o salário acompanhar. Destino: ajuste na `docs/spec-v10.5.md` (ainda aprovada, sem execução): a diária é a do degrau mais alto. Dani: aprendiz 15 a 40, confeitaria caseira 75, gourmet 105, alta confeitaria 145. Joca: ajudante 65 a 90, espresso 100, cafés especiais 125. O degrau de curso nunca é cortado da folha.

---

## 12/11/2026 — usuário: salários da equipe compatíveis com a vida real
> "Pensando em próximas etapas, os salários dos funcionários estão compatíveis com suas funções pensando na vida real em todos os ambientes? Gostaria que fosse mais próximo possível sem perder jogabilidade"

- Destino: etapa **S — Salários de verdade (v10.5)**, `docs/spec-v10.5.md` (aprovada em 12/11, depois da entrevista) e pesquisa em `docs/pesquisa-salarios.md`. Decisões: Tonhão com salário que cresce (50 a 120), ~80% do custo real, cardápio ×1,2 (PF a R$ 30) e metas pelo bot, sem gorjeta dos 10% para a Cami, Dani com ajuda de custo (15 a 40), música mais cara (o quarteto vira trio de cordas), a base do Tonhão e da Dani nunca é cortada, e a 4b e a 4c passam a v10.6 e v10.7.

---

## 02/11 — Letícia (beta-tester, WhatsApp pelo Arthur): 2ª rodada, Garagem e área industrial (v9.6.9)
> [10:50] Ao fim do primeiro dia não tem nada para fazer de melhoria no jogo, poderia ter algo para a pessoa se sentir feliz e recompensada jogando
> [10:51] A Dani aparece no menu equipe mesmo antes de ter entrado pra equipe
> [10:56] Fala do Tonhão ao introduzir a Dani, colocar um "Eu pedi ajuda"
> [10:57] As falas do Gurugol ao fim do turno precisam de mais evidência do que o cálculo do saldo final, elas deixam divertido o jogo *(com captura do fim do dia 3: os comentários entre aspas ficam numa linha pequena, abaixo das tabelas)*
> [11:01] As histórias que aparecem no dia a dia seria melhor aparecer ao fim do dia, logo antes dos resultados do dia
> [11:02] Uma família foi perdida por tempo de espera por mesa e não desencadeou o menu de upgrade do salão
> [11:03] O menu de melhoras da Bia também não apareceu ainda no dia 5. Tem dinheiro mas não onde gastar
> [11:10] Quando começar a aparecer o efood, aparecer uma seta ou um indicador piscante apontando para as marmitas prontas
> [11:11] Faltou ainda um indicador mais intenso, fazendo as fumaças verdes do lixo se espalharem para o salão
> [11:13] A geladeira é inútil ali, né? Está só ocupando espaço? Poderia ser a saída dos pratos do efood
> [11:15] Dia 6 e nada de upgrade da bia nem do salão
> [11:17] Veio só no dia 7 upgrades da Bia
> [11:18] Quando Dani estiver já em nível máximo, não faz sentido aparecer curso para ela fazer sem que eles agreguem algo ao processo
> [11:21] Perdi uma família ali por não ter salão ainda, no dia 8. Ruim fazer tudo direito e mesmo assim perder
> [11:29] Fica difícil perceber que chegou alguém do EFood, talvez um letreiro brilhante piscando em cima do entregador

**Diagnóstico rápido (02/11, sem mudar código):**
- **Salão e Bia tarde (11:02, 11:03, 11:15, 11:17, 11:21):** o gatilho funciona e põe o cartão como `'pend'`, mas `fluxoHistoria` (`src/43-telas.js`) toca **uma conversa por troca de dia**, e as de capítulo (antes/depois) passam na frente e encerram a vez. Os cartões pendentes ficam numa fila: entregadores → manutenção → cardápio → divulgação → `LIBERA` na ordem (bia, melhorias, salão, decor). Com os capítulos 1–3 e essas conversas, o Salão chega a esperar até o dia 8 ou depois. Além disso, a família perdida no dia 1 não conta (`dia:2`) e não fica guardada.
- **Dani na Equipe antes de chegar (10:51):** conferir o cartão da Dani na lojinha antes de `daniChegou` (não está no `LIBERA`).
- **Cursos da Dani no máximo (11:18):** cursos que não agregam mais nada devem sumir ou dizer que já sabe tudo.
- **Momento das conversas (11:01):** hoje tocam na troca de dia, depois da tela de resultados; o pedido é tocar no fim do turno, antes dos resultados.

**Decisões (entrevista com o usuário, 02/11):** conversas no fim do turno, antes dos resultados, até 2 por dia (as de capítulo não contam); Bia com gatilho no dia 2 e garantia no 3; recompensa do dia 1: a vizinha dá uma espada-de-são-jorge, e um elogio à planta no Gurugol abre a Decoração; comentários do Gurugol em balões no topo do fim do dia; a geladeira some da tela (a manutenção dela continua escondida) e no lugar fica a mesinha das marmitas, de onde a Bia leva ao entregador no balcão; fumaça do lixo que se espalha e dá o cheiro só a quem alcança.
**Destino:** etapa 3g do `docs/PLANO.md` (3g-1, v9.6.10; 3g-2, v9.6.11).

---

## 02/11 — usuário: o Terraço com menos mesas e a refeição completa (revisão da interface, etapa 3e)
- **Contexto:** o levantamento da 3e mediu que o salão comporta só 24 lugares (6 mesas de 4), e o plano da 4a pedia 28.
- **Texto do usuário:** "Menos mesas mais finas tipo a opção 2, mas com rebalanceamento de solicitações então as pessoas vão pedir cardápios inteiros né das pessoas entram e vão comer várias vezes várias coisas vão avaliar cada as coisas e a nota vai ser diferente por conta dos vários recursos né então vai ser entrada prato principal sobremesa bebida e a nota é dada nisso. no tempo dessas coisas acontecer. menos clientes mas mais exigentes que ficam mais tempo"
- **Também aceito:** no Terraço não há marmitas; a coquetelaria lá fora fica no lugar do balcão de retirada, e a espera vira poltronas. As 4 correções de tela (textos flutuantes, selos, espera da Avenida, lojinha no celular) vão para a sessão 3e-1.
- **Destino:** sessão 3e-1 (v9.6.9) e "Mapa do Terraço" na 4a (`docs/PLANO.md`), a detalhar no planejamento da 4a.

---

## 01/11 (noite) — usuário: menos texto explicativo e um Manual que se revela com a história
> Eu percebo que tem tanto no menu de melhorias quanto em novos dias aparecem descrições bem extensas, sabe? E essas descrições são muito enfadonhas de se ler, explicando, por exemplo, a explicação sobre o cliente VIP. Ah, que ele não gosta de prato frio, em compensação ele perde prato especial, perde paciência rápida, sabe? É chato ler essas coisas. Então seria bacana se tivesse tipo como tem os jogos, os bestiário, em que fala as características de cada um e tal, né? Então tem algo que é tipo tipos de clientes, e aí aparece lá o vovô, vovó, VIP, família, estudante, etc, etc. Números, características de cada um, sem colocar números matemáticos, sem colocar tipo números, só coloca paciência curta, paciência longa, demora para escolher, rápido na escolha, sabe? Que o jogo não é para fazer cálculos, o jogo é só para sentir e entender mais ou menos o perfil dos personagens. E a mesma coisa outras definições, né? Outras escritas, tipo... descrições que falam exatamente o que vai acontecer a partir de uma outra... de uma melhoria, por exemplo. Isso é extenso, não precisa. As pessoas conseguem inferir pelo título, sabe? Em suma, o que eu quero dizer é tirar quase todo o texto explicativo que tem por aí. É para o tutorial apresentar e para alguma fala no modo história explicar brevemente. E se a pessoa não entender, ela abre lá o manual. Tem um cantinho de manual que vai ter tipos de clientes, tipos de upgrades que cada um faz, tal, né? E aí, esse manual, ele vai se revelando à medida que vai avançando na história, para não ter spoiler nele. Gostaria disso implementado antes do 4A.

**Decisões (com o usuário, 01/11):** etapa **3f** do `docs/PLANO.md`, em 2 sessões (3f-1, v9.6.7: o Manual; 3f-2, v9.6.8: o corte dos textos), **depois da 3d-3 e antes da 3e**. Cartões da lojinha só com nome, preço e um "?" que abre a ficha no Manual; as tabelas da equipe viram bolinhas. O que ainda não apareceu na história fica como ficha "???" trancada. O Manual entra no lugar do "Como jogar" (menu, pausa e lojinha).
**Destino:** etapa 3f do `docs/PLANO.md`.

---

## 01/11 — usuário: Dani sem curso de barista
> "Tem que tirar esse curso de barista iniciante da Dani, ela vai para o caminho do doce só. E creio que na garagem tínhamos combinado da Dani se especializar somente em atendimentos etc, não em preparos"

Destino: feito em 01/11 (sem versão nova). Saiu o curso "Barista iniciante" (R$ 180) de `DANI_CURSOS`; na Garagem ficam só "Atendimento ao cliente" e "Organização da cozinha" (tarefas da casa: louça, pratos, lixo). Saves com o curso perdem esses 2 de experiência.

---

## 31/10/2026 — Usuário: planejamento da etapa 3b (Avenida Brasil)
Respostas na sessão de planejamento (perguntas de escolha):
> Joca: "O básico; a Dani se especializa (Recomendado)". Sobremesas: "Dani confeiteira + vitrine (Recomendado)". Coquetelaria: "Fica para a 4a (Recomendado)". Conta rachada e fiscal: "Só o fiscal".

**Destino:** etapa **3b** do `docs/PLANO.md`, em 3 sessões: **3b-1** (v9.1, o Restaurante na Avenida Brasil, o cliente "Almoço de negócios", o curso Cozinha de restaurante com o Filé à parmegiana, sofás, águas saborizadas, flores, couvert, 6 vagas de prato e os caps. 6 e 7), **3b-2** (v9.2, o Joca com as tarefas básicas, salário e experiência pelo trabalho; a vitrine de sobremesas e o curso de Confeitaria da Dani) e **3b-3** (v9.3, o fiscal da vigilância sanitária). A coquetelaria com o profissional de drinks foi para a **4a**; a conta rachada continua nas Ideias guardadas. Decidido por mim, sem pergunta: os números do ponto (a calibrar), o cliente novo, o prato e o curso, os preços dos itens, os níveis e o visual do Joca, as regras do fiscal e as falas dos capítulos.

---

## 10/11 — usuário: revisão geral do projeto (estética e ensino) e análise de frustração
> Revise todo o projeto e implementações até o momento, pondere otimizações estéticas e de funcionalidade didáticas. Pode me entrevistar para o que precisar, mas estou em viajem e preciso que você faça a maior parte das decisões, com relatório final
> [depois] Pode usar de agentes sonnet ou opus para implementar seus planejamentos, com objetivo de otimizar gastos. Após isso, faça análise de jogabilidade, procurando pontos que jogadores podem se frustrar desnecessariamente, e corrija esses pontos identificados

**Entrevista (10/11):** seguir com o Fable nesta sessão; revisar e já implementar; "didáticas" = ensinar a jogar; ignorar o `docs/REDESENHO.md` (ideia antiga).
**Decisões (10/11, tomadas na sessão):** Missão zero em frases curtas e sem números; dicas na hora só nos dias 1 a 3 e só para quem para; estrelas na barra do lucro no lugar dos rótulos miúdos (saem "pts · grupos" do HUD da carreira); botões do fim do dia sempre à vista; "Já vou!" só no último coração; aviso de 2º toque na compra que come a parcela; segunda chance do banco uma vez por carreira, só na História (`BANCO.socorro`); confirmação na pausa.
**Destino:** v9.6.12 (`docs/spec-v9.6.12.md`) e v9.6.13 (`docs/spec-v9.6.13.md`). O que ficou como recomendação está em "Ideias pendentes" do `docs/RESUMO.md`.

---

## 02/11 — usuário: repensar a interface, a jogabilidade e a estética (3 propostas de redesenho)
> Antes de ir para a próxima etapa, gostaria de repensar toda a forma de interface de usuário, de interface do jogo, de jogabilidade, etc. [...] Então eu queria ver agora, com tudo que está construído, se de interface e tudo mais, isso poderia ser feito de uma forma totalmente diferente e que fosse melhor do que atualmente. Então faça para mim mais 3 propostas de jogabilidade, de organização desse jogo, de estética e de forma de jogo, né? Que abrace todas as funcionalidades que já estão.

**Resposta (02/11, Opus):** `docs/REDESENHO.md`, com diagnóstico, as três propostas e os esboços em `docs/redesenho/`:
1. **A casa é o menu**: o turno quase igual, sem a barra de números; no fim do dia, o salão vira a lojinha (os objetos brilham), o caixa é um caderninho e o Gurugol chega no celular.
2. **Na palma da mão**: o celular em pé, a equipe comandada por arrasto e tudo o que não é turno nos apps do celular da Bia.
3. **O caderno da Bia**: semanas; dia com manhã (quadro do dia e preparo), almoço com gestos e fechamento; domingo de compras no mapa do bairro.

Recomendação: a 1 com o celular da Bia da 2; a 2 inteira se o foco for o celular em pé. Decidir antes da 4a.
**Destino:** descartado pelo usuário em 10/11 ("ideia antiga"); o `docs/REDESENHO.md` e os esboços saíram do repositório (ficam no histórico do git).

---

## 01/11 — Renan (beta-tester, WhatsApp, repassado pelo usuário): 16 retornos de jogo
> [01/11, 15:56] Louça suja deixar a pia mais suja
> [01/11, 15:56] Lixo soltar mais vapores feios
> [01/11, 15:58] Dar pra lavar menos do que todos os pratos de uma vez e ir liberando prato a prato para o Tonhão usar
> [01/11, 16:01] Marmita de entregador que desistiu fica preso na mão, deixar jogar no lixo
> [01/11, 16:04] Recado de número de pratos ficou pequeno e, talvez, desnecessário
> [01/11, 16:06] Famílias chegando várias em fila longa sem ter liberado ainda o salão para comprar mais mesas
> [01/11, 16:07] Quando acaba o timer não deixar mais entrar ninguém, quem está ainda fica até terminar o atendimento
> [01/11, 16:07] Disparador para liberar upgrades de salão com a perda de uma família
> [01/11, 16:08] História do efood muito depois que o efood já iniciou, quando iniciar o efood já aparecer essa história, se não, esperar para iniciar o efood
> [01/11, 16:10] máximo que o jogo envia de grupos de 3 ou 4 pessoas para esperar na fila de 2x o número de mesas de 4
> [01/11, 16:12] Gente vip demais na garagem, é pra ter nenhum, eles devem ser raros, chatos e com frequência crescente ao longo dos níveis
> [01/11, 16:15] Se o entregador desistir, a marmita desaparecer da bancada do Tonhão também
> [01/11, 16:23] Bancada dos doces ficou pequena e difícil de entender que é nova função
> [01/11, 16:26] Os pedidos de marmita do horário de almoço causaram overflood de gente esperando marmita e de marmitas sobrando na bancada, sem deixar sair pratos para quem come nas mesas
> [01/11, 16:28] É como se a UI não se expande de acordo com o gameplay
>
> Depois: "Vc não consegue escolher o prato que está pegando direito quando tem vários prontos, a lógica de coleta quando vc clica de qualquer jeito é sempre pegar o último prato que saiu, quando deveria ser o contrário, pegar sempre o que está esperando a mais tempo. Pq em tese é esse que está mais urgente"

Usuário: "achei todos relevantes, bora agrupar, organizar e planejar correções. Tudo antes da 4a." Entrevista com o usuário em 01/11 (respostas abaixo; o plano está na etapa 3d do `docs/PLANO.md`).

| Retorno | Decidido | Destino |
|---|---|---|
| Fim do timer | A porta fecha; quem está nas mesas (e no balcão de retirada) termina e paga; quem espera lá fora vai embora calmo, sem multa e sem nota | 3d-1 |
| Famílias em fila longa / no máximo 2× as mesas de 4 | Grupo de 3 ou 4 além de 2 por mesa de 4 vira um grupo pequeno do dia | 3d-1 |
| Gatilho do Salão | Abre depois da 1ª família perdida na fila, do dia 2 em diante (garantia no fim do dia 4) | 3d-1 |
| Conversa do Efood | Vem na véspera do 1º dia com motoboy, antes das outras conversas; sem ela, não vem entregador | 3d-1 |
| VIP | Nenhum na Garagem; ~3% por grupo na área industrial, ~30% na Avenida; paciência 0,65 e prato frio custa 1 coração (nenhum cliente senta em mesa suja, regra que já vale para todos) | 3d-1 |
| Marmitas lotando a janela no almoço; "a UI não se expande" | Fileira própria de marmitas na janela, as mesas têm prioridade no fogão, entregadores a 12 s um do outro | 3d-2 |
| Marmita do entregador que desistiu | Some do fogão, da janela e da prateleira; na mão da Bia, vai para o lixo com um toque na lixeira | 3d-2 |
| Pegar o prato | Qualquer toque na janela pega o prato pronto há mais tempo | 3d-2 |
| Pia e lixo mais sujos | Água turva, pratos e manchas na pia, mais fumaça no lixo, moscas | 3d-3 |
| Lavar prato a prato | Cada pilha lavada volta na hora; a Bia para no fim da pilha se houver outra ação na fila | 3d-3 |
| "Recado de número de pratos" | Sai o balão "Não se esqueça de lavar os pratos!" da abertura; o ×4 da janela fica | 3d-3 |
| Bancada dos doces | Maior, placa DOCES, selo NOVO! até 5 doces e balão do pedido na mesa maior | 3d-3 |
| "A UI não se expande" (geral) | Revisão da interface com o Opus antes de planejar a 4a | 3e |

---

## 01/11 — usuário: a Dani espera a pia encher, a conversa dos entregadores e a do Cardápio cedo demais
> "A Dani quando está com a função de lavar pratos parece que fica esperando encher a pia para começar a lavar
> Falta uma história sobre início de vinda de entregadores.
> Não é bom ter história que agrega no menu do primeiro para o segundo dia, as pessoas já vão ter que explorar o menu com poucas coisas pela primeira vez, de nada adianta já colocar coisa nova em algo que é totalmente novo"

Respostas às perguntas da sessão: a Dani estava com **"Retirar pratos" e "Lavar louça"**; a conversa do Cardápio vai para o **fim do dia 2**; a dos entregadores, para o **fim do dia 4**, depois do 1º motoboy. Sobre o "+ marmita": "ainda tem a melhoria da estufa para guardar essas marmitas e elas durarem mais? Se não, tirar esse botão de adiantar pelo menos por ora (deixar inativo o código)". A estufa nunca existiu (era só ideia anotada na v8.6), então o botão fica desligado.
Destino: `docs/PLANO.md`, etapa **3c** (v9.6.2), antes da 4a. Na simulação o bot não mostrou a demora (o bot da Bia recolhe as mesas), mas no código recolher mesa vem antes de lavar a louça que já está na pia, e, voltando ao canto, ela só repensa ao chegar; na 3c, com louça na pia, lavar vem antes. Sem o "+ marmita", o bot da Garagem e da área industrial ficou igual, e o da Avenida, um pouco abaixo (a regra de ajuste está na etapa). A estufa ficou nas Ideias guardadas.

---

## 31/10/2026 — usuário: a lojinha abre aos poucos
> "vamos planejar uma forma de ser gradual a apresentação das abas do mercado, tipo por dias de trabalho aparecer reclamações específicas de clientes que tragam a ideia para a bia de investir em tais coisas. imagino que os que possam ir aparecendo com o tempo são a estética, compra de mais cadeiras etc... tipo o que acontece com o tonhão, mas realmente ir incrementando com o tempo as coisas para poder comprar. Importante separar nesse plano um momento para rebalanceamento e checagem de qual ordem é melhor ir liberando. O objetivo é o menu de melhorias não ficar overwhelming pra quem chega nele de primeira."

**Destino:** etapa **2c-r7** do `docs/PLANO.md`, antes da 3b, em 2 sessões: a (v9.0.4) cartões Bia, Melhorias, Manutenção, Salão e Decoração escondidos até a reclamação (com dia mínimo e garantia) e a conversa da Bia e do Tonhão; b (v9.0.5) comparação de 3 ordens com o `carreira.js` e checagem com o usuário. Decidido na entrevista: gatilho misto, cartão escondido (sem cadeado), só cartões (os itens de dentro aparecem juntos), só no Modo História.

---

## 31/10/2026 — usuário: espalhar as conversas
> "ideal seria espalhar esses diálogos. Estão todos concentrados no dia 3, parece."

**Destino:** feito na v9.0.3 (`docs/spec-v9.0.3.md`): no máximo uma conversa por fim de dia; cardápio no fim do dia 1; a da divulgação espera um fim de dia sem capítulo (e a divulgação só abre depois dela).

---

## 31/10/2026 — usuário: diálogo ao liberar a divulgação
> "Quando libera a divulgação, deveria ter um diálogo (talvez pelo dia 4?) explicando que dá pra divulgar pra aumentar a frequentação, e, por padrão iniciar no modo boca a boca, com história sobre possibilidade de fazer panfletagem etc."

**Destino:** feito na v9.0.2 (`docs/spec-v9.0.2.md`): a divulgação abre no dia 4, começa no boca a boca e, no Modo História, a conversa do fim do dia 3 (Tonhão e Bia) fala do fim da inauguração, dos panfletos e das redes sociais; a lojinha abre na Divulgação.

---

## 30/10/2026 — beta-tester (via usuário): a fala do Tonhão fica embaixo do Pular
**Texto:** "Outro feedback que foi dado é que as falas do Tonhão ficam embaixo do botão de pular. Temos que dar um jeito."
**Conferido (30/10):** o balão do Tonhão sai da janela da cozinha (canto de cima à direita) e fica embaixo do Pular em 1220×600, 1600×800 e no celular deitado (740×360); no celular em pé, não.
**Destino:** feito na v9.0.1 (etapa 2c-r6, `docs/spec-v9.0.1.md`): o botão fica onde está e o balão desvia dele (vai para a esquerda e, se não couber, desce).

---

## 30/10/2026 — beta-tester (via usuário): não achou como aumentar o cardápio
**Texto (resumo do usuário):** "Recebi um feedback de uma beta tester. Ela disse que não fica claro que ela tem que comprar os cursos do Tonhão para aumentar o cardápio. Ela procurou e não achou a opção de melhorar cardápio ou coisa assim." O usuário sugeriu um menu de upgrade só para o cardápio (os cursos do Tonhão e, no futuro, os de barista da Dani) ou uma conversa na história ("Nossa, tio, estão reclamando da falta de cardápio" / "Ah, é verdade, né? Acho que vou fazer alguns cursos"), por volta do dia 2 a 4.
**Entrevista (30/10):** cartão Cardápio (1º do grupo Lanchonete) com os cursos; na seção Tonhão fica só a lista dos cursos de cardápio concluídos; cursos abertos desde o dia 1 (sem trava); conversa no fim do dia 2, com a Rosa ("a Rosa fazia um pastel que era uma beleza"), e uma versão curta para quem já fez curso; depois, a lojinha abre no Cardápio; selo "novo" quando algum curso cabe no caixa; reclamação dos clientes que cita "só PF e coxinha" enquanto não houver curso básico. Os cursos da Dani ficam na Dani por ora. A dica no Gurugol e o aviso no fim do dia ficaram de fora.
**Destino:** feito na v9.0.1 (etapa 2c-r6, `docs/spec-v9.0.1.md`). As bebidas da Dani no Cardápio foram para as Ideias guardadas.

---

## 30/10/2026 — Usuário: ajustes da lojinha (TV e som, toalha, equipe, manutenção)
> "No menu de upgrades, transfira TV e som para a aba melhorias. Quando eu vou em equipe, os sprites da Bia e da Dani estão cortados. Então, no encaixe ali da equipe e o card da Bia e o card da Dani. A manutenção o card da manutenção ele pode mudar de cor se ficar no amarelo ou no vermelho. O próprio card já demonstra se já tem alguma coisa crítica ou não. E a toalha xadrez... que está ali na melhoria melhorias, não. Da decoração, a toalha xadrez tem que ir para o salão para poder comprar no salão."
> "Aproveita e inclua nesse planejamento para o sprite do Tonhão tá esquisito. Coloca um chapéu de cozinheiro ou o rosto dele mesmo com um chapéu. Ou, similar ao como tá da Bia e da Dani."

**Destino:** etapa **2c-r5** (v8.9.1) no `docs/PLANO.md`, antes da 3a, para o Sonnet executar. O couvert fica na Divulgação; o Tonhão vira de corpo inteiro com a touca (o desenho da abertura).

---

## 30/10/2026 — usuário: barras do Gurugol na Garagem
"esse é o relatório do gurugol do nível 1 que fiz com perfeição a espera e a agilidade, achei injusto não ter nota máxima neles, por que isso acontece?" Causa: o teto da Garagem (3 ★) vale para cada critério, e a barra ia até 5. Destino: feito (só o visual) — a barra do card do Gurugol (fim do dia e lojinha) enche pelo teto do ponto, sem mostrar o bônus do encantado; números, movimento e metas sem mudança.

---

## 30/10/2026 — Usuário: level up da Dani (e, bem no futuro, do Joca)
> "Beleza, agora vamos pensar num sistema de level up para Dani também. E futuramente a gente pensa num level up pro Joca. Mas bem futuramente, lá só depois que ele entrar, né?"

Respostas na sessão de planejamento. De onde vem a XP: **"Os dois [trabalho e cursos] e, futuramente eu estou pensando para Dani ganhando experiência né ela se tornar a barista ou confeiteira nos níveis mais altos e o Joca assumir tarefas mais basais assim, junto com mais 1 funcionário a planejar"**. Níveis: **"4 níveis e futuramente o upgrade no que ela mais se identifica, café de vários tipos e qualidade, sobremesas de café etc de café"**.

**Destino:** etapa **2h** (v8.9), depois da 2g e antes da 3a, em `docs/PLANO.md` (XP do trabalho a cada 30 tarefas, 3 cursos de +2; mesmas regras do Tonhão para o aumento, o "Reduzir" e os saves antigos). A Dani barista/confeiteira, o Joca com as tarefas básicas e o level up dele, e o funcionário novo foram para as Ideias guardadas.

---

---

## 30/10/2026 — Usuário: clientes novos da área industrial
**Origem:** depois de planejar a 3a, o usuário pediu: "Me ajude a pensar em novos tipos de clientes para frequentarem nessa etapa." A sessão propôs 5 ideias (turma da fábrica com o apito do meio-dia, motorista de caminhão, encomenda do setor, conta rachada, fiscal da vigilância sanitária). Resposta:

> "Planeje a implementação da 1, 2 e 3. E reserve a 4 e a 5 nas ideias para a próxima etapa."

**Destino:** a **turma da fábrica** (com o apito), o **motorista de caminhão** (com o cafezinho no fim) e a **encomenda do setor** (lote de 4 a 6 marmitas, avisada na introdução do dia, prateleira de 4) entraram na sessão **3a** do `docs/PLANO.md`, com valores, visual, testes e alvos decididos pela sessão. O apito substitui o "pico do meio do dia" e o `ponto.tipos` substitui o `mix`. A **conta rachada** e o **fiscal da vigilância sanitária** foram para as Ideias guardadas, citadas no planejamento da 3b.

---

---

## 30/10/2026 — Usuário: o Tonhão sobe de nível com experiência dos cursos
> "Eu quero implementar, antes de avançar para a área industrial, uma modificação no Tonhão. Em vez de eu comprar aumentos de salário para o Tonhão, e isso ser o aumento das habilidades dele, eu quero ter um sistema parecido com um sistema de experiência, né, de XP. Que à medida que ele vai fazendo cursos, ele vai juntando XP e faz um upgrade. E aí, esse upgrade, ele, para consolidar, tem que ter um aumento de salário, entendeu? Então ele precisaria fazer pelo menos 2 cursos para ir para o Tonhão nível 2. E aí, liberar o Tonhão nível 2, que eu pago o salário e ele fica nível 2. E aí tem que fazer mais cursos para chegar no Tonhão nível 3, sabe? E aí talvez a gente tenha que criar mais níveis de Tonhão, pensando até nos cursos avançados, né? Isso por enquanto na etapa da garagem e da industrial, né? Depois Avenida Brasil e Terraço Suíça seria diferente o processo, né? Porque aí não vai vender coxinha nos restaurantes de luxo, né? Mas isso é pro futuro. Guarda aí pro futuro."

Respostas na sessão de planejamento: **5 níveis** (básico +1 XP, avançado +2; níveis 2 a 5 com 2, 5, 9 e 14 de XP; diárias R$ 15, 30, 45 e 60). Sobre o "Reduzir": "cada nível que eu tomei aumenta ele quase que se paga na sua qualidade [...] e ajuda o bot pelo menos a ganhar mais dinheiro, então talvez se isso for verdade esse upgrade dele ser definitivo e não ter retorno, mas precisaria avaliar isso". Saves antigos: **rebaixa ao nível da XP**.

**Destino:** etapa **2g** (v8.8), antes da 3a, em `docs/PLANO.md` (o "Reduzir" sai se o `balance.js` mostrar que cada nível rende a diária dele). Os cozinheiros da Avenida Brasil e do Terraço foram para as Ideias guardadas.

---

## 30/10/2026 — Usuário: entrevista para planejar a 3a (área industrial)
**Origem:** perguntas no chat, com a 2f em execução noutra sessão, para deixar a 3a pronta para o Sonnet. Respostas do usuário:

> Mudança: "Para sempre (Recomendado)". Joca: "Na real deixa sem o Joca por enquanto o Joca entra na na próximo nível que é o nível da da paulista/avenida Brasil etc". Como o Joca entra: "Contratado, com salário (Recomendado)". Capítulos: "2 capítulos (Recomendado)".

> Fogão industrial: "R$ 400, gasta ½ (Recomendado)". Balcão de 5 vagas: "Vem com o ponto (Recomendado)". TVs: "Luz R$ 9 e R$ 20 (Recomendado)". Espera: "Assento segura a paciência (Recomendado)".

> Cardápio: "×1,2 (Recomendado)". Clientela: "Pressa e entrega (Recomendado)". Gurugol: "Mantém e sobe aos poucos (Recomendado)". Liberar a mudança: "Depois do cap. 3 (Recomendado)".

> Objetivos dos caps. 4 e 5: "Proposta (Recomendado)". Trama: "Já cita o Bráulio". Plantas da calçada: "Compra na lojinha", e depois "Um pouco na nota". O que vai na mudança: "Como o plano (Recomendado)". Falas dos caps. 4 e 5: "Aprovo (Recomendado)".

**Destino:** sessão **3a** do `docs/PLANO.md` (v9), com as decisões, os valores, as falas e os alvos. O **Joca** passou para a **3b** (Avenida Brasil), contratado com salário. Decidido por mim, sem pergunta: os valores de Ambiente das TVs (0,5 e 0,75), a mistura exata da clientela (entregador ×2, família ×0,5, vovós ×0,7, VIP ×0,3, paciência ×0,85 para grupos de 1 e 2, pico de ×1,2 no meio do dia), as metas ×1,25, o visual do ponto, o crédito de R$ 2.000 no banco e as regras de calibração do `carreira.js`.

---

---

## 30/10/2026 — Usuário: entrevista para planejar a 2f (a campanha vira o Modo História)
**Origem:** perguntas no chat, para deixar a sessão pronta para o Sonnet. Respostas do usuário (as escolhidas entre as opções e o texto dele):

> Menu: "Só a História (Recomendado)". Objetivo não cumprido: "Continua até cumprir (Recomendado)". Dívida: "R$ 1.000, 10 parcelas (Recomendado)". Trama: "Só uma pista (Recomendado)".

> Objetivos: "Mais difícil" (o cap. 3 pede quitar a reforma, nota 2,7 e R$ 800). Fim do cap. 3: "Segue jogando (Recomendado)". Conversas: "Balões sobre o salão (Recomendado)". Save antigo: "Recomeça". 1ª vez: "Missão zero, depois cap. 1 (Recomendado)". Falas do cap. 1: "Aprovo".

> Cap. 2 (sobre contratar a Dani e pagar 3 parcelas): "Não necessariamente estará com 3 parcelas pagas ao se contratar a Dani né? E se a pessoa escolher contratar a Dani só depois de quitar a dívida?"

> Cap. 3: "Então, e se a Dani não estiver no dia? Talvez a Dani já deva entrar no 3o dia de graça nerfada, mas grátis, tipo o Tonhão que começa funcional, mas fica cada vez melhor conforme upa ele."

> Dani aprendiz de graça, com aumentos de R$ 25, 40 e 55: "Aprovo (Recomendado)". Objetivo do cap. 2: "Nota do Gurugol 2,4". Falas novas dos caps. 2 e 3: "Aprovo".

**Destino:** etapa **2f** do `docs/PLANO.md` (v8.7), com as decisões tomadas, as falas dos 3 capítulos e os alvos do `carreira.js`. A Dani de graça como aprendiz (ideia do usuário) entra nela. Decidido por mim, sem pergunta: as falas de depois do cap. 2 trocadas para combinar com o objetivo da nota; o botão História vira "Ver abertura"; partes novas `19-conversa.js` e `26-conversa.js`; a reforma começa a cobrar no dia 2, com juros de 1% ao dia.

---

## 26/10/2026 — Usuário: a morte da Rosa na abertura e a receita especial
**Origem:** mensagem do usuário depois da v8.5:

> Sobre a morte da mãe, eu acho que pode mostrar a mãe deitada no leito de hospital com a coberta, depois fecha a cortina e depois da fala derradeira da mãe, né, de cozinha com carinho, muda de cena para uma cena da Bia triste, só, sem mostrar nada gráfico, né?
> receita especial era o toque do Tonhão de cominho com açafrão e a pétala de rosa da Dona Rosa. Mas guarda isso para depois.

**Destino:** v8.5.1 (`docs/spec-v8.5.1.md`): a cortina do leito se fecha depois das falas, e entra a cena da saudade (a Bia sozinha e triste no corredor). A receita (cominho com açafrão do Tonhão e a pétala de rosa da Dona Rosa) ficou guardada para o Modo História, nas etapas 5 e 6 do `docs/PLANO.md`.

---

## 26/10/2026 — Usuário: o roteiro da abertura (etapa 2d)
**Origem:** a sessão da etapa 2d perguntou as decisões em aberto. O usuário escolheu o tom só emocionante (sem a piscadela da meritocracia), a Casa Aurora com um chef estrelado à parte e a abertura tocando sozinha uma vez. Depois, contou o roteiro em áudio:

> Vou te descrever o que eu tô pensando, você me ajuda a traduzir em cenas e depois a gente começa a executar, tá bom? A Bia, pequena criança, vendo a mãe cozinhar. Ela gostava muito da mãe cozinhar, a mãe sempre quis ser cozinheira e tal, ela cozinhava sempre muito bem, ela queria ser uma chefe e tal, né? E aí, a mãe conseguiu uma oportunidade, começou a trabalhar num restaurante e aí ficou adoecida. E aí eu pensei numa cena da Bia junto com a mãe, num leito de um hospital, né? E aí a mãe morre. E aí a Bia, que sempre aprendeu que comida era afeto, né? Era carinho e trazia alegria, né? Que seguir esse caminho em homenagem à mãe, com o sonho de ser um restaurante muito condecorado. O irmão dessa mãe, da Bia, né? Que é o Tonhão, o Antônio. Era o irmão mais velho da mãe, né? É o tio mais velho da Bia. Ele trabalhava nesse restaurante que a mãe tinha sido recém-contratada. E o restaurante, pouco depois da chegada da mãe da Bia, ganhou uma estrela Michelin. Pela ajuda do Tonhão e da mãe da Bia. Mas quem recebeu a titulação e a fama foi o cozinheiro-chefe do dia, que disse que ele que tinha usado os temperos, que na verdade foi sugestão do Tonhão e da mãe da Bia. E aí Tonhão desanimou e saiu do restaurante. Sabendo do sonho da Bia, ele decidiu arregaçar as mangas e ajudar como podia, apesar de não terem dinheiro nenhum. E aí Bia resolveu dar a cartada de correr até um banco, pegar um empréstimo e abrir seu estabelecimento na garagem. Algo assim, me ajuda aí.

A sessão propôs as cenas, e o usuário respondeu:

> Pode ser Rosa o nome da mãe. E aí, o chefe do bigode lá, pode chamar Braulio. E o Braulio nunca conseguiu fazer o mesmo molho . Talvez esteja para um momento posterior da história, sabe? O Braulio nunca conseguiu fazer o molho porque ele não sabia exatamente o que tinha sido feito. Porque o segredo da Rosa era uma pétala de rosa na panela toda de molho. Isso mudava completamente e dava nuance perfeita que garantiu o Michelin. O Michelzão, né?

**Destino:** v8.5 (`docs/spec-v8.5.md`), em 9 cenas. A estrela é a do Michelzão, nome inventado no lugar da marca real. O segredo da pétala fica guardado para o Modo História (etapas 5 e 6): na abertura, só aparece a pétala caindo na panela, como pista. O Bráulio nunca conseguir repetir o molho também fica para lá.

---

## 29/10/2026 — Usuário: sabatina para planejar a 2c-r3 (cardápio e cursos do Tonhão)
**Origem:** perguntas no chat, para deixar a sessão pronta para o Sonnet. Respostas do usuário (as escolhidas entre as opções e o texto dele):

> Começo: "PF e coxinha". Pastel: "Curso na Garagem". Save antigo: "Volta para 2", e depois "Recomeça a campanha".

> Cursos: "curso salgados fritos com risolis, kibe e bolinho japonês, curso salgados assados com empada, esfiha aberta e fechada de carne, curso Chapa 1: misto quente, Bauru, pão na chapa." "pastel vira curso de pastel de feira: com esses 3 sabores aí. cada curso tem sua versão avançada para fazer para deixar mais requintadinho". Preço: "R$ 150 a 250".

> Avançado: "em vez de dobrar a chance do nível do tonhão, multiplique por 1,5 a chance do nível". "O avançado aumenta em 15% o preço, mas temos que definir os sabores/receitas \"avançadas\" para a lore do jogo".

> Pedidos: "cada tipo de cliente tem seu estilo, famílias com crianças, por exemplo, tendem a pegar mais PF, idosos gostam mais de coisas assadas ou PF, estudantes gostam de salgados, entregadores pegam salgados no primeiro terço do turno, PF no segundo terço e salgado/frituras no terceiro terço. vamos ponderar para os outros perfis. coisas parecidas". Depois, a tabela de pesos sugerida.

> Diversidade: "Por curso", 2,0 + 0,6 por curso básico; o avançado não conta.

> PF: "o avançado da coxinha entra junto dos salgados fritos avançado. PF tem 2 upgrades: opções vegetarianas como curso básico único que adiciona mais uma opção ao ramo dos PFs (15 pratos total então para nota 5) e um sprite próprio com Proteínas de soja refogada em vez do bife (grumos marronzinhos tipo carne moída refogada mesmo) e curso avançado carnes variadas, que, além dos benefícios do curso avançado, adiciona 3 sprites estéticos de carnes diferentes no prato, selecionados aleatoriamente por quem pede PF (filé de Frango grelhado, peixe frito, bife a cavalo)". Carnes variadas: R$ 400, PF +15%.

> Preços: "Fritos: risoles 6, kibe 7, bolinho japonês 8. Assados: empada 9, esfiha aberta 7, fechada 7. Chapa: misto 10, bauru 12, pão na chapa 7. Pastel: carne 10, queijo 10, pizza 11."

> Vegetariano: "o curso vegetariano pode adicionar opções vegetarianas para salgados como empada de palmito, bolinho japonês e kibe (com um \"v\" estilizado em verde sobre o prato), o que faz ele valer tanto quanto ou até mais é por aumentar atratividade da lanchonete por conta da inclusão de pessoas que não consomem carnes. o curso avançado do vegetariano é curso pratos veganos, que adiciona versão veg em quase todos os pratos (temos que ver quais são possíveis), com uma folhinha verde pequena em cima do prato pronto." PF veg R$ 23, curso R$ 150; clientes vegetarianos (~10%) que, sem o curso, pedem "pão na chapa ou pastel de queijo se a cozinha souber; se não, pede uma coxinha de qualquer jeito e dá Cardápio 1"; Pratos veganos R$ 300.

> Receitas dos avançados: "Fritos: 'coxinha massa de batata com catupiry' (vale para coxinha), risoles de camarão, kibe com coalhada, bolinho japonês com queijo). Assados: 'Massa podre da vó Nilza' (empada de frango com azeitona, esfihas com coalhada e limão). Chapa: 'Pão francês da padaria e requeijão de corte', misto quente de presunto parma e mussarela de búfala, Bauru clássico com rosbife e picles. Pastel: 'Pastel de feira de verdade' (carne com ovo e azeitona, queijo com orégano, pizza com calabresa). PF: 'Carnes variadas'."

> Lojinha: "Aba 'Cursos', 1 curso por dia". Sessões: "3 sessões", "Regras · Desenhos · Veg".

**Destino:** a sessão 2c-r3 do `docs/PLANO.md` virou 3 partes: 2c-r3a (cursos e gostos, v8.6.9), 2c-r3b (desenhos, v8.6.10) e 2c-r3c (vegetarianos e veganos, v8.6.11). Decidido por mim, sem pergunta: a Nilza é a avó da Bia (mãe da Rosa e do Tonhão); o bolinho japonês ficou de fora dos pratos veg (na última resposta, o usuário o tirou da lista); a empada de palmito e o kibe de abóbora só aparecem com o curso de assados e o de fritos; o "+ marmita" continua fazendo PF.

> Correções depois: "bolinho japonês é de carne, é uma massa frita de carne"; "mude o parma com bufala para presunto defumado com queijo minas"; e pediu clareza sobre os salgados vegetarianos no cartão do curso (os que dependem de outro curso aparecem apagados, com "precisa do curso de ...").

---

## 29/10/2026 — Usuário: entrevista sobre o relatório do Gurugol
**Origem:** entrevista no chat sobre o `docs/RELATORIO-GURUGOL.md` (as perguntas da seção 8). Respostas do usuário (as escolhidas entre as opções e o texto dele):

> Bravo: "Cada pessoa pode avaliar só o que experienciou, se não viu o cardápio sua nota não conta pra media. Imagino que isso gere as 5 notas do Gurugol contabilizadas de forma diferente, mas pode ser isso mesmo se for para balancear a pessoas que desistem no caminho"

> Humor: "Terraço pode chegar a 5" (humor proporcional ao teto e, no Terraço, o serviço perfeito com encantados crava 5).

> Cardápio: "Começa de baixo e cresce, com, na garagem, opções de salgados brasileiros clássicos diferentes, evoluindo para pastéis, e para PFs de varias formas clássicas brasileiras, como o arroz feijão bife batata frita etc. A nota por ter coisas no cardápio vai crescendo conforme várias opções vão se adicionando. O preço para adicionar é o curso de tal comida que o Tonhão fará. Com opção de fazer o curso avançado que aumenta a chance de prato ótimo para esse em específico". Começo e preço: "2 itens · R$ 150–250" (o avançado, o dobro).

> Comida: "Prato quente" (o prato que espera no balcão esfria e perde nota).

> Nota mínima para sair da Garagem: "~95% do teto" (~2,9 ★).

> Faixas da caixa do fim do dia: "Mantém absolutas, mas pode adicionar uma nota bronze para acima de 3 ou de 3,25, que tal?"

> Bônus da Agilidade: "Vira chance de encantar" (cor certa, corrente e caprichado aumentam a chance de o cliente sair encantado).

> Depois, as 2 decisões que faltavam: bronze "3,0" e os critérios "Pelo que viveu" (calçada: só Espera; bravo antes do pedido: Espera, Agilidade, Ambiente; bravo depois do pedido: + Cardápio; comeu: os 5; entregador: Espera, Agilidade e Comida).

**Destino:** nova **etapa 2c-r** do `docs/PLANO.md` (3 sessões: as regras da nota, v8.6.7; o prato quente, v8.6.8; e o cardápio com os cursos do Tonhão, v8.6.9). As decisões estão também no fim do `docs/RELATORIO-GURUGOL.md`. Ficaram de fora da entrevista: o peso do Ambiente e a oscilação da nota (4 avaliações por dia, janela de 30).

---

## 29/10/2026 — Usuário: rever o rebalanceamento com a decoração
**Origem:** pedido do usuário no chat, depois do merge da v8.6.5: "Reveja o rebalanceamento agora que entrou um novo Merge de estética", com o resumo da sessão da decoração (a proposta aceita da decoração no Ambiente, adiada para não conflitar com o teto da v8.6.4).

**Destino:** feito na **v8.6.6** (`docs/spec-v8.6.6.md`), com os valores da proposta.

---

## 29/10/2026 — Usuário: decoração da Garagem
**Origem:** pedido do usuário no chat (sugeri 4 opções: plantas, parede e luz, mesas arrumadas e o cantinho da Rosa):

> Precisamos adicionar upgrades de estética no salão da garagem, sugira 4 opções de como fazer isso. Eu pensei em uma que é tirar a planta que já está e dar a opção de colocar ela

> vamos com a 1, 3 e 4, com o critério Ambiente. É, eu já imaginava que tivesse alguma coisa sobre avaliação do ambiente nas notas do Google. Mas se não tem, é importante ter. Porque já tem lá o critério, já tem lá a barrinha que preenche com a nota, né? E ela então dá um número aleatório, né? Ou um número fixo. Isso tem que ser corrigido.

> Guarda essa mudança da nota do Google para depois, porque eu estou numa outra branch trabalhando sobre o geral de avaliações. Eu não quero que interfira um trabalho com o outro. Implementa só a parte estética e a possibilidade de upgrades de estética também. Então, as florzinhas e essas outras coisas bonitinhas, os sprites e o design e o menu de upgrades e a compra dos upgrades. A parte da influência disso segura para uma próxima etapa.

(O critério Ambiente já existia desde a v8.4 e não é sorteado: base 3 e +0,5 por TV, som, torneira, ventilador e cafezinho, +1 o couvert, −1 com a lixeira cheia. Como quase todo mundo tem as mesmas coisas, parece fixo. O rebalanceamento das notas, feito no outro branch, entrou como v8.6.4, logo antes desta.)

| Proposta | Destino |
|---|---|
| Plantas (as espadas viram compra) e samambaia | feito na **v8.6.5** (`docs/spec-v8.6.5.md`) |
| Mesas arrumadas: toalha xadrez, porta-guardanapo e florzinha | feito na **v8.6.5** |
| Cantinho da Rosa: foto, quadro de giz, plaquinha "Comida é afeto" | feito na **v8.6.5** |
| Parede pintada e varal de luz (a opção 2) | não escolhida |
| Decoração conta no Ambiente do Gurugol (base 2 e cada enfeite soma; toalha só para o grupo daquela mesa) | **adiada** a pedido do usuário (ele mexe nas avaliações em outro branch); anotada no `docs/PLANO.md`, na 4b |

---

## 29/10/2026 — Usuário: rebalanceamento das notas do Gurugol
**Origem:** pedido do usuário no chat (falado):

> A gente precisa fazer um rebalanceamento de notas do Guru Gol para esse jogo. Porque receber 4, muito numa garagem me parece algo... uma nota muito alta, né? Porque o que que ele vai receber de upgrade, né? O que que a pessoa que joga vai se sentir satisfeita de ver aumentar se no próximo nível já tem que ser maior que 4.35? E no outro, tipo, o objetivo vai ser sempre atingir o 5? Vai ficar nessa briga por vírgulas, 0, vírgula, pouca coisa? Acho ruim. Eu proponho que um nível máximo e mais difícil de conseguir na garagem seja 3. E assim progride para os outros até o máximo atingível ser 5 ali no terraço suíça lá. Eventualmente, foi uma margenzinha, né, que sobe um pouquinho, abaixa um pouquinho e tal, né? Então, eventualmente, no primeiro nível da garagem ali, pode chegar em 3,5, 3,8, em algum dia muito especial, assim, sei lá. Mas... tem que ter esse senso de progressão, né?

**Destino:** feito na **v8.6.4** (`docs/spec-v8.6.4.md`): teto por ponto (Garagem 3, área industrial 3,7, Avenida Brasil 4,3, Terraço Suíça 5), com o humor do cliente como a "margenzinha" (até 3,8 na Garagem). A nota mínima para sair da Garagem (era 4,5 ★) ficou como sugestão de 2,8 ★ na etapa 3 do `docs/PLANO.md`, a decidir.

---

## 29/10/2026 — Usuário: Livrinho de Sudoku
**Origem:** pedido do usuário no chat:

> Adicione mais um upgrade: livrinho de Sudoku, que aumenta a barra de tarefas em 3 gomos. Para tal, reduza a base de tarefas pré agendadas para 5

**Destino:** feito na **v8.6.3** (`docs/spec-v8.6.3.md`): a fila de ações da Bia passa de 6 para 5 quadrinhos de base e a melhoria nova (R$ 200) acrescenta 3, chegando a 8.

---

## 28/10/2026 — Usuário: inconsistências da abertura
**Origem:** pedido do usuário no chat:

> revise a animação inicial por inconsistências, buscando aspectos visuais ou interrupções que possam prejudicar a estética de quem vê, por exemplo, Rosa na cama não tem corpo

**Destino:** feito na **v8.6.2** (`docs/spec-v8.6.2.md`): a Rosa deitada ganhou o corpo sob o cobertor e abre os olhos enquanto fala; a cortina do leito desce até o chão; o pote de moedas do banco fica no chão em vez de sumir.

---

## 28/10/2026 — Usuário: decisões da etapa 2e (marmitas)
**Origem:** respostas do usuário às decisões em aberto da etapa 2e (escolhas e textos dele):

> Marmita: "Prato em marmita (Recomendado)".
> Adiantar: "dá pra adiantar até 2 por enquanto, mantendo sempre 1 outro espaço (futuramente aumentável) para entregadores retirarem outra encomenda que esteja sendo feita especificamente para eles, e com validade reduzida porque vai esfriando, futuros upgrades de poder adiantar 4 marmitas e colocar elas em estufa que estende a validade quase que para o dia todo. o custo de produção é contabilizado no momento em que a marmita é gerada, se não for pega por um entregador até o fim do dia, fica só o prejuízo de tê-la feito."
> Custo: "2 reais de embalagem e a operadora da entrega, a Efood, fica com 15% do valor pago pelo prato."
> Detalhes: "fazer marmita ocupa boca do fogão, mas não ocupa pratos, ela sai pronta com uma sprite de marmita com o desenho da comida em cima." Também marcou: balcão na calçada, a Dani entrega, ocupa boca do fogão.

**Destino:**

| Proposta | Destino |
|---|---|
| Prato do cardápio em marmita, pelo preço do prato | v8.6, feita |
| Adiantar até 2, com mais 1 vaga para a encomenda de quem espera | v8.6, feita (adiantadas de PF, no botão "+ marmita") |
| Validade curta da adiantada (esfria) | v8.6, feita: 60 s, e vai para o lixo |
| Custo na hora em que a marmita fica pronta; a que sobra é prejuízo | v8.6, feita |
| R$ 2 de embalagem e 15% da Efood | v8.6, feita |
| Ocupa boca do fogão, não usa prato; quentinha com a comida desenhada | v8.6, feita |
| Balcão na calçada; a Dani entrega | v8.6, feita (tarefa "Levar as marmitas") |
| Prateleira de 4 e estufa (upgrades futuros) | guardada no `docs/PLANO.md`, para as melhorias da 3a |

---

## 28/10/2026 — Usuário: revisão estética da abertura
**Origem:** mensagens do usuário:

> reavalie a animação de abertura e gere insights sobre o que está potencialmente inadequado quanto à estética das animações, por exemplo: a dona Rosa é mais baixa que o fogão (erro de proporção) e mexe a panela com uma vareta apontada pra cima (erro da proposta de funcionamento de uma colher de pau)

> Organize um plano de correção para esses pontos. Para fazer por etapas com checagem minha

A sessão revisou as 10 cenas em capturas e no código e achou erros de proporção (fogão, Rosa deitada, escalas soltas), de gesto (as colheres da Rosa e da Bia, o segredo do tempero), de leitura da cena (o banco como ícone, a Bia sentada sem pernas, a Rosa que não entra na Casa Aurora) e de composição (balões, vapor, inauguração).

**Destino:** Etapa 2d-r do `docs/PLANO.md` (v8.5.2), em 5 partes (R1 a R5), cada uma com capturas antes e depois e a aprovação do usuário antes do merge. Em 28/10 o usuário pediu "que tal fazer todas? de r1 a r5?": as 5 partes saíram juntas na **v8.6.1**, com as sugestões do plano nas decisões em aberto (a legenda da `promessa` ficou como estava).

---

## 27/10/2026 — Usuário: fila própria dos entregadores e marmitas
**Origem:** mensagem do usuário:

> Adiciona nas ideias de implementações futuras que os entregadores têm uma fila própria para retirar comida e não para comer no lugar. Deixa eu levar a marmita. E aí preparar algum fluxo de preparação de marmitas para liberar para os entregadores

**Destino:** ideia guardada em `docs/PLANO.md` (Ideias guardadas, "Entregadores: fila própria e marmitas"), sem etapa ainda. Nada mudou no jogo.

---

## 27/10/2026 — Usuário: conta antes do suco
**Origem:** mensagem do usuário:

> as pessoas estão pedindo as contas antes de tomarem o suco, não pode, só o café é opcional o suco elas ficam esperando até ser entregue. Inclusive o faturamento do suco e do café deve ser como o da comida, nada de pagamentos adiantados.

**Destino:** feito sobre a v8.5.1 (sem mudar o número da versão): quem pediu suco e acabou de comer não pede a conta; fica esperando o suco (`Group.esperaSuco`), perdendo a paciência no ritmo de quem espera o prato, e se for embora conta como perdido no prato. Sai o "Faltou o suco!" da conta. O suco e o cafezinho da mesa (da Bia e da Dani) não dão mais dinheiro na hora: vão para a conta do grupo (`bebConta`, "+8 na conta") e entram no valor da conta, pelo preço, fora da gorjeta (como já era o suco da espera). Como jogar e Missão zero com o texto novo. Equilíbrio sem mudança relevante (`balance.js`, dias 3 a 7: sem equipe 59% → 63%, com `EQUIPE=auto` 89% → 92%). Testes: `smoke5`, `smoke9`, `smoke24`.

---

## 27/10/2026 — Usuário: o lembrete dos pratos só nos dias 3 a 5
**Origem:** mensagem do usuário:

> esse aviso de não se esqueça de lavar os pratos aparecer só no dia 3, 4 e 5 do modo história e no modo infinito só no dia 1 e 2.

E, na pergunta sobre o Turno sem fim (que é um turno só, sem dias): "ignore isso sobre o turno sem fim, faça só a implementação no modo história mesmo".

**Destino:** feito sobre a v8.5.1: na campanha, o lembrete aparece só nos dias 3, 4 e 5; no Turno sem fim, continua em toda partida. Teste: `smoke27`.

---

## 27/10/2026 — Usuário: lembrete de lavar os pratos
**Origem:** mensagem do usuário:

> adicione que no dia 3 em diante aparece uma notificação de: Não se esqueça de lavar os pratos! no início

**Destino:** feito sobre a v8.5.1 (sem mudar o número da versão): ao abrir o dia (`Game.begin`), quando os pratos limpos são contados (dia 3 em diante e Turno sem fim), aparece por 3,5 s no centro do salão o balão branco "Não se esqueça de lavar os pratos!". Teste: `smoke27`.

---

## 27/10/2026 — Usuário: o prato some com quem desiste
**Origem:** mensagem do usuário:

> bugíssimo detectado, quando uma pessoa desiste de comer e vai embora com o prato já pronto ou em transporte para a mesa, não só a comida some, mas o prato desaparece também, e vez disso prefiro que o prato, se estiver na mão, se transforme em prato sujo para ser levado para a pia ou, se estiver no balcão, transporte-se para a pia automaticamente para ser lavado

**Destino:** feito sobre a v8.5.1 (sem mudar o número da versão): o prato pronto no balcão de quem vai embora vai sozinho para a pia ("Pra pia!", `Kitchen.purge`); o prato na mão da Bia vira louça suja (`Waitress.purgeGroup`) e, só se a louça não couber nas mãos (comandas na mão e cafezinho na bandeja), vai direto para a pia. Lavado, volta como prato limpo. Teste: `smoke27`.

---

## 26/10/2026 — Usuário: a Rosa sem corpo na cama
**Origem:** mensagem do usuário depois da correção dos braços:

> A rosa ainda é uma cabeça flutuante na cama

**Destino:** v8.5.1 (ainda não publicada; `docs/spec-v8.5.1.md`): a Rosa ganhou o corpo de camisola azul-clara saindo do travesseiro, o cobertor cobre do peito aos pés com o volume do corpo e a dobra branca do lençol, e o braço sai de baixo da dobra até a mão da Bia.

---

## 26/10/2026 — Usuário: os braços na cena do hospital
**Origem:** mensagem do usuário na v8.5.1:

> Corrige a cena da rosa no hospital segurando a mão da bia estão estranhos os braços delas

**Destino:** v8.5.1 (ainda não publicada; `docs/spec-v8.5.1.md`): a Bia tinha 3 braços (os 2 do desenho padrão e um a mais esticado) e o braço da Rosa era um bastão cor do cobertor solto em cima da cama. Agora o braço esquerdo da Bia é o que desce até a mão da mãe (`drawPerson` aceita `bracoE`), e a Rosa tem o ombro e a manga da camisola por cima do cobertor e o braço de pele estendido para a Bia.

---

## 26/10/2026 — Usuário: nomes dos critérios e aba Gurugol
**Origem:** mensagem do usuário depois da v8.4.1:

> em vez de "prato" troque por "Qualidade da comida", Cardápio troque por "Diversidade do cardápio" crie um aba no menu entre-partidas só para o Gurugol em que apareça os últimos comentários das pessoas

**Destino:** v8.4.2 (`docs/spec-v8.4.2.md`). O "menu entre-partidas" é a lojinha, que abre entre um dia e outro: a aba Gurugol fica entre Banco e Caixa, e mostra os últimos 30 comentários.

---

## 26/10/2026 — Usuário: caixa animada do Gurugol no fim do dia
**Origem:** mensagem do usuário depois da v8.4, com a captura do fim do dia e de um quadro de atributos de um jogo de corrida (barras amarelas segmentadas, uma por atributo):

> gostaria de uma caixa animada do lado esquerdo dessa com a avaliação gurugol, em vez de texto bruto, tipo essa aqui no print, em que a barrinha vai preenchendo ate´chegar na nota dela e em baixo aparece a nota final numa animação de número que vai aumentando até chegar no valor da nota. números menores que 4 são puros, de 4 a 4,5 são prateados e metalizados, 4,5 a 4,8 são dourados e soltam um brilhinho de estrelinha, >4,8 fica reluzente e brilhante como diamante e soltam mais brilhos.

**Destino:** v8.4.1 (`docs/spec-v8.4.1.md`). As faixas valem pela nota com uma casa: 4,0 a 4,4 prata, 4,5 a 4,8 ouro, 4,9 e 5,0 diamante. A arte é original (barras no estilo do jogo, sem copiar a do print).

---

## 26/10/2026 — Usuário: etapa 2c, decisões e a média das 100 últimas
**Origem:** a sessão da etapa 2c (avaliações) perguntou as decisões em aberto, e o usuário escolheu as sugestões: a nota mexe no movimento (−10% a +10%), pesos iguais, os pontos de atendimento como bônus na agilidade e os comentários no fim do dia e num balãozinho ao sair. Durante a sessão, mandou:

> em vez de ser a media das 200 últimas avaliações, faça ser das 100 últimas avaliações, começando a contar a partir da 20 mesmo

**Destino:** v8.4 (`docs/spec-v8.4.md`): `AVAL.max` = 100 e `AVAL.min` = 20.

---

## 24/10/2026 — Usuário: desgaste sem risco de quebrar
**Origem:** mensagem do usuário, depois da v8.3.10:

> O desgaste dos equipamentos da cozinha tem que ser em valores absolutos, né? Essa questão de ser um risco de quebrar no dia é bem ruim, porque o jogo não é sobre ponderar riscos. É um jogo sobre ponderar custos e coisas assim. Então tira essa parte de riscos e pode ter uma progressão para a quebra do produto, né? Que se deixar muito para depois, ele quebra mesmo. E aí pode ter só um... Ah, quando chega no vermelho, assim, e coloca lá, 50% de chance de quebrar nesse próximo turno, sabe? Alguma coisa assim. Mas até ele, quando ele tá no verde, no amarelo, é só o desgaste que vai acumulando mesmo.

**Destino:** v8.3.11 (`docs/spec-v8.3.11.md`): verde e amarelo só desgastam; vermelho (< 40%) 50% de quebrar no dia; no limite (≤ 15%, escolha minha) quebra com certeza, para "deixar para depois" sempre acabar quebrando.

---

## 24/10/2026 — Usuário: Triturador de lixo
**Origem:** mensagem do usuário, depois da v8.3.9:

> Nova ideia de upgrade! Adicionar a melhoria triturador, que drena 1 Gominho de lixo a cada 6 segundos, acha que é boa essa velocidade? Não isenta ter que esvaziar ainda de vez em quando

**O que os números dizem** (bot comum, 10 rodadas por dia, lixeira de 6 gominhos, `TRASH.cap`): entra 1 gominho a cada ~20 s sem equipe e a cada ~14 s com a equipe completa (cada pilha lavada e cada copo jogado fora vale 1). Esvaziadas por dia, nos dias 3 a 7:

| Triturador | Sem equipe | Com equipe (a Dani também esvazia) |
|---|---|---|
| sem | 0,8 a 1,7 (cheia 3–10% do dia) | 2,0 a 2,6 |
| 1 a cada 6 s | 0 | 0 |
| 1 a cada 12 s | 0 | — |
| 1 a cada 15 s | — | 0,7 a 1,1 |
| 1 a cada 20 s | 0 a 0,4 | — |
| 1 a cada 30 s | 0,3 a 1,1 | 1,5 a 1,9 |

Com 6 s, o triturador tira o lixo 2 a 3 vezes mais rápido do que ele entra: a lixeira nunca enche e a tarefa some, ao contrário do que o pedido quer. Sugestão: **1 a cada 30 s** (a lixeira enche quase na metade das vezes e ainda é preciso esvaziar ~1 vez por dia sem equipe); 20 s se a ideia for quase tirar a tarefa.

**Decisão do usuário (24/10):**

> faz o triturador com 30 s e muda o ventilador para só fazer as pessoas comerem mais rápido. Também adicione mais evidência de que a lixeira está cheia, fazendo-a variar de cor entre a lata cinza e ela esverdeada, mude o sprite dela quando cheia para uma com saco de lixo preto ao lado com fumacinha verde saindo dele

**Para onde foi:** **feito na v8.3.10** (`docs/spec-v8.3.10.md`): Triturador por R$ 180, 1 gominho a cada 30 s; Ventilador sem o efeito do cheiro; lixeira do cinza ao verde e, cheia, com saco preto e fumacinha verde.

---

## 23/10/2026 — Usuário: dia 1 perfeito e só 1 estrela
**Origem:** mensagem do usuário, depois da v8.3.8:

> Joguei nível 1 do zero totalmente flawless e tirei 1 estrela só ein

**Para onde foi:** as metas da v8.3.8 vinham do bot comum, e o lucro dos primeiros dias varia muito com a sorte (no dia 1, de R$ 44 a 174 para o bot perfeito, sem perder ninguém). **Feito na v8.3.9** (`docs/spec-v8.3.9.md`): metas e 3 estrelas recalculadas pelo jogo perfeito (dia 1: meta R$ 30, 2 estrelas R$ 50, 3 estrelas R$ 60). O bot afiado leva 3 estrelas em ~93% dos dias 1 a 3. A regra não muda.

---

## 23/10/2026 — Usuário: ganho demais na Garagem
**Origem:** mensagens do usuário, depois da v8.3.7:

> Então, fui jogando joguinho e acumulo muito dinheiro ainda assim. Tô no nível garagem, tô juntando muito dinheiro por dia. Ali no... Isso é ruim, né? O que que tá acontecendo? Acho que as pessoas estão pagando demais. Cada pessoa tá comendo e gastando demais ali. Digo, a arrecadação tá muito grande por dia. Talvez seja uma questão de ajustar nesse sentido. Porque é 10 reais só de sentar, 5 do café, mas não sei quanto, sabe? Acho que esses ganhos marginais assim não estão sendo corretos, né? O que você acha?

> Então, eu acho que a proposta é ser relativamente realista, né, esse jogo. Então, os valores também pagos, os valores do restaurante também tem que ser compatíveis com a localização dele, né? Então, não tem como alguém gastar 100 reais numa lanchonete na garagem de alguém, né?

Respostas às perguntas (23/10): as ações "rendem pontos e contam para o marcador de qualidade do restaurante, pois funciona como uma forma das pessoas se sentirem bem atendidas, uma das metas para upgrade, ser garagem avaliada 4,5+ estrelas no Gurugol para poder avançar para próximo nível"; a conta "por prato do cardápio, mas some que uma pessoa pode pedir mais de um prato se quiser comer e beber mais. Máximo de 2 pedidos por pessoa pra não ficar travando a mesa"; gorjeta de até +10%; "pesquise como seriam preços na vida real e me traga para decidirmos ajustes para jogabilidade". Depois da pesquisa: juntar os R$ 800 em ~10 dias; Bandeja, Jogo de pratos e juros ficam caros; meta só de lucro, mais baixa; primeiro os preços e depois a nota.

**Para onde foi:** o bot mostrou ~R$ 1.870 de lucro por dia contra metas de ~R$ 600, e 36% do faturamento vinha das ações. **Feito na v8.3.8** (`docs/spec-v8.3.8.md`): cardápio com preços de 2026 (PF R$ 25), 2º item na mesma comanda, gorjeta de até 10%, ações viram pontos de atendimento, e custos e metas de garagem. A nota do Gurugol, com 4,5★ para subir de ponto, foi anotada na etapa 2c do `docs/PLANO.md`.

---

## 23/10/2026 — Usuário: a 3ª estrela não veio
**Origem:** mensagem do usuário, com a captura do fim do dia 7 (lucro de R$ 1583, expert R$ 1250, 1 perdido, 2 estrelas):

> Olha só, tive lucro suficiente para 3 estrelas e o jogo me deu 2 só.

**Para onde foi:** a regra estava certa (3ª estrela = lucro da expert **e** nenhum cliente perdido), mas a tela não deixava isso claro. **Feito na v8.3.7** (`docs/spec-v8.3.7.md`): "expert" vira "3 estrelas ... sem perder ninguém" na introdução, na barra de lucro e no fim do dia; a barra mostra "3ª estrela perdida" depois da 1ª perda, e o fim do dia diz quantos clientes foram embora. A regra não mudou.

---

## 23/10/2026 — Usuário: Jogo de pratos sem limite
**Origem:** mensagem do usuário, depois da v8.3.5:

> pratos devem ser melhorias sempre disponíveis para compra de quantas vezes a pessoa quiser, as demais melhorias ainda limitadas a 1 por dia (por enquanto até rebalanceamento financeiro)

**Para onde foi:** **feito na v8.3.6** (`docs/spec-v8.3.6.md`): o Jogo de pratos fica sempre à venda (R$ 300 cada, +1 prato limpo por compra) e não conta como a melhoria do dia; as outras seguem 1 por dia. O preço e o limite das outras ficam para o rebalanceamento financeiro.

---

## 23/10/2026 — Usuário: estoque no editor do salão
**Origem:** mensagem do usuário, depois da v8.3.4:

> no editor de posições das cadeiras do menu entre níveis, importante ter um espaço de "estoque" para deixar as cadeiras para mais fácil reorganização, quando o salão está cheio fica difícil de remanejar as cadeiras só com a área do salão mesmo.

**Para onde foi:** **feito na v8.3.5** (`docs/spec-v8.3.5.md`): o editor do salão (lojinha, aba Salão) ganhou o estoque, na faixa à esquerda do salão. Arrastar a mesa até ele a guarda; arrastar de volta (ou "Pôr no salão") a recoloca. A mesa guardada não abre no dia nem paga luz e gás, mas conta no teto de lugares (para não virar um jeito de comprar além do teto).

---

## 23/10/2026 — Usuário: balão de comida pronta
**Origem:** mensagem do usuário, depois da v8.3.3:

> quando a comida estiver pronta, aparecer balão com a imagem dela no grupo que a pediu

**Para onde foi:** **feito na v8.3.4** (`docs/spec-v8.3.4.md`): com o prato no balcão, a mesa que pediu mostra um balão verde pulsando com o desenho do prato; na mão da Bia ou da Dani, o balão fica branco até a entrega. Enquanto cozinha, continua sem balão (a panelinha que saiu na v8.1.1, a pedido de jogador, não volta).

---

## 23/10/2026 — Usuário: amortização e empréstimo que não valha sempre a pena
**Origem:** mensagem do usuário, depois da v8.3.1:

> Aproveita e inclui a dinâmica de amortização de empréstimo também.
> Fiquei preocupado de essa dinâmica ficar muito vantajosa, tipo pegar empréstimo sempre valer a pena pelo lucro proporcional que o empréstimo traria, está balanceado isso? Deve ter risco pegar empréstimo e ser relativamente neutro ou pelo menos um pouco desvantajoso pegar empréstimo no longo prazo na maioria dos casos

**Para onde foi:** **feito na v8.3.2** (`docs/spec-v8.3.2.md`): tabela SAC com juros de 3% ao dia sobre o saldo, amortizar e quitar na aba Banco. Medido com `tests/emprestimo.js`: no melhor caso empata, na maioria perde R$ 200 a R$ 500 em 14 dias; o risco é o atraso que fecha a lanchonete (v8.3.1).

---

## 23/10/2026 — Usuário: atrasar o banco é game over
**Origem:** mensagem do usuário, depois da v8.3 (campanha contínua e banco):

> Se atrasar de pagar o banco, ele autua e game over

Decisões confirmadas na mesma conversa (as sugeridas): prazo de 1 dia (a parcela que não cabe no caixa fica atrasada, com aviso; se no fim do dia seguinte não der para pagar a atrasada e a do dia, o banco toma a lanchonete); o empréstimo à força do 4º dia no negativo continua; no game over, a carreira acaba e o único caminho é recomeçar do zero.

**Para onde foi:** **feito na v8.3.1** (`docs/spec-v8.3.1.md`).

---

## 22/10/2026 — Usuário: largar o dia com clientes na porta ou na mesa é penalizado
**Origem:** mensagem do usuário, depois da v8.2.2 (citando o resumo da v8.2.1):

> Quando a pessoa encerrar o dia no meio e tiver clientes na porta ou na mesa, a pessoa deve ser penalizada como se as pessoas tivessem desistido por zerar corações.

**Para onde foi:** **feito na v8.2.3** (`docs/spec-v8.2.3.md`): ao Reiniciar ou sair pelo Menu no meio do dia, cada grupo na espera ou nas mesas vai embora bravo e paga a multa de quem zera os corações (R$ 30, mais R$ 30 se VIP), direto do dinheiro acumulado. O resto da v8.2.2 continua (o dia largado não rende nada).

---

## 22/10/2026 — Usuário: só dias completos rendem; progresso por experiência e dinheiro
**Origem:** mensagem do usuário, depois da v8.2.1:

> E aí o processo vai ser através, o progresso, né? Vai ser através do acúmulo de experiências, dinheiro, etc., para progredir para novos restaurantes.
>
> Cobrar o salário ao fim do dia só e, quando a pessoa interromper no meio de um dia, não ganha nada, só dias completos rendem

**Para onde foi cada ideia:**
- **Feito na v8.2.2** (`docs/spec-v8.2.2.md`): a folha e a divulgação são pagas no fim do dia (ao abrir, só ficam reservadas); Reiniciar ou Menu na pausa não pagam nem ganham nada. Substitui a regra da v8.2.1.
- **Ideia guardada** no `docs/PLANO.md`, junto com a "Carreira como campanha contínua": o progresso vem do acúmulo de experiência e dinheiro, que levam a novos restaurantes (combina com os pontos das etapas 3 e 4).

---

## 22/10/2026 — Usuário: rejogar o dia mantendo o dinheiro; depois, campanha contínua
**Origem:** mensagem do usuário, depois da v8.1.2 (feito sobre a v8.2):

> Outra avaliação. Liberar para, quando a pessoa rejogar o nível, ela manter o dinheiro que ela ganhou. Isso por enquanto, né? Porque depois, anota aí, depois a gente vai abolir esse sistema de níveis para ser uma campanha de novo dia. Novo dia, novo acúmulo, novo serviço, nova vida, e vai seguir com tudo que tinha antes.

**Para onde foi cada ideia:**
- **Feito na v8.2.1** (`docs/spec-v8.2.1.md`): terminar o dia e "Repetir dia" já guardavam o dinheiro; o que se perdia era Reiniciar ou Menu na pausa, no meio do dia. Agora eles também guardam o que o dia rendeu (contas, folha e divulgação só da parte jogada; o resto da folha volta), com linha "interrompido" no caixa.
- **Ideia guardada** no `docs/PLANO.md` ("Carreira como campanha contínua"): acabar com os níveis que se escolhem e rejogam; cada dia é um dia novo, que segue com tudo o que havia antes (dinheiro, móveis, equipe, desgaste).
---

## 22/10/2026 — Usuário: Missão zero, o tutorial com pop-ups
**Origem:** mensagem do usuário, depois da v8.1.1 (a sessão se chamava "Missão zero tutorial com pop-ups"; o primeiro pedido não chegou e ele explicou de novo):

> Boa, tem que ter uma missão tutorial, tipo um dia zero, assim, ou mesmo dia um. E precisa mostrar todo o fluxo de tarefas que a Bia pode fazer. Então, direcionar a pessoa para a mesa, é importante direcionar da mesma cor, que tem bônus. É, esperar o cardápio, pegar o pedido, levar para o Tonhão, esperar, servir a comida, servir o cafezinho, explicar os bônus que tem no cafezinho, de dinheiro e de pontuação. E de coração, né? É, retirar os pratos, lavar os pratos, cobrar, tirar o lixo, lavar os pratos, todo esse ciclo aí.

**Para onde foi cada ideia:**
- **Feito na v8.2:** o dia 0 é a Missão zero, um treino com uma mesa só e 23 pop-ups (`docs/spec-v8.2.md`).
- Levar à mesa da mesma cor, com o bônus: passos "cor" e "sentar" (só a mesa da cor certa aceita o grupo no treino).
- Esperar o cardápio, pegar o pedido, levar ao Tonhão, esperar, servir: passos "cardapio" a "servir".
- Cafezinho e os bônus dele (dinheiro, pontuação e coração): passos "cafe", "cafe2" e "bonus"; o passo "conta" mostra a conta de verdade com os 5 corações ("a conta de R$ 36 virou R$ 54") e que o que entra é a pontuação do ranking.
- Cobrar, recolher os pratos, lavar e tirar o lixo: passos "cobrar" a "lixo". Na ordem do jogo, cobrar vem antes de recolher (a louça só fica na mesa depois que o grupo paga e sai).
- "Dia zero ou mesmo dia um": ficou como dia 0, à parte, que não conta para a carreira (a paciência não acaba); quem nunca treinou já encontra o 0 escolhido no menu, e o dia 1 convida quem pulou.

---

## 22/10/2026 — Retorno de jogador: a ordem da espera lá fora
**Origem:** mensagem do usuário, repassando um retorno da beta tester, depois da v8.1.1:

> Outro feedback que recebi da minha beta tester: a fila de chegada das pessoas, ela acumula de uma forma errada. ela acumula, sendo que o último fica em cima, né? O que está mais tempo fica em cima e deveria estar abaixo. Então deveria acumular na porta embaixo, ser o antigo, e vai acumulando para cima os outros que chegam depois

**Para onde foi cada ideia:**
- **Feito na v8.1.2:** o 1º da fila fica no lugar 1, embaixo, e quem chega depois fica acima dele; quando alguém sai, quem estava acima desce.

---

## 22/10/2026 — Retorno de jogador: só três balões nas mesas
**Origem:** mensagem do usuário, repassando um retorno, depois da v8.1:

> Recebi um feedback aqui. Durante o jogo, cada pessoa sentada, né, cada grupo sentado, vai ter um timerzinho, né, de um círculo fechando ali, de escolher no cardápio. E depois ele vai chamar para você ir lá pegar o pedido. Depois que pega o pedido, fica um símbolo da panelinha. Pode tirar esse balãozinho da panelinha e depois tira o símbolozinho também deles comendo. Pra ficar só o símbolo do lendo cardápio, exclamação pra chamar e dinheirinho pra terminar. Só.

**Para onde foi cada ideia:**
- **Feito na v8.1.1:** sem balão da panelinha (esperando a comida) nem do prato com anel (comendo); ficam só o cardápio com anel, o "!" e o "$". O visto verde de "prato no balcão", que ficava no balão da panela, saiu junto.

---

## 22/10/2026 — Usuário: o dinheiro da folha já estava comprometido
**Origem:** mensagem do usuário, depois da v8:

> Eu tive a oportunidade de começar o jogo e eu tinha R$159 ali, né, no dinheirinho do jogo. E eu falei, vou comprar mais uma cadeira. Comprei mais um kit de cadeiras, duas cadeiras lá. E aí, quando começou o jogo, desativou automaticamente as televisões e a Dani. Eu acho que isso não é bom. Eu fiquei iludido achando que ia ter dinheiro para comprar um upgrade, mas na verdade o dinheiro já estava travado. Então acho que seria bom sinalizar que esse dinheiro da paga da Dani e da televisão já estão sendo contados inicialmente, né? Então eu não tenho 159 livres para gastar. Eu tenho menos que isso, porque boa parte já está comprometido pros custos dos equipamentos e da equipe. Talvez valha a pena até deixar ficar no negativo, sabe? E aí no negativo você tem a opção de não pode ficar negativo mais que 3 dias seguidos, e tem a opção de pegar um empréstimo num banco. Aí o empréstimo no banco aplica-se juros, né? Aliás, uma ideia também para a história é que ela quis começar esse trabalho para começar a pagar tudo, a reforma da garagem, essas coisas, para deixar tudo nos conformes da vigilância sanitária, etc. Ela pegou um empréstimo do banco e tem um prazo para saldar esse empréstimo. Eu acho que seria interessante isso para o futuro, né, na lore. Mas por agora, só essa questão de demonstrar que o dinheiro já... que dá na conta, teoricamente já está comprometido.

**Para onde foi cada ideia:**

| Ideia | Destino |
|---|---|
| Mostrar que o dinheiro da Dani e da TV já está comprometido | **v8.1, feita** (`docs/spec-v8.1.md`): "livre" e "reservados para Dani e TV" no alto da lojinha; em vermelho quando falta; compra que faz algo ficar de fora tem ⚠ e pede um 2º toque |
| Deixar o caixa ficar negativo (no máximo 3 dias seguidos) | Ideia guardada no `docs/PLANO.md`: "Dinheiro no negativo e empréstimo no banco" |
| Empréstimo no banco, com juros | Mesma ideia guardada |
| Na história, a Bia pegou um empréstimo para a reforma da garagem (vigilância sanitária), com prazo para quitar | Etapa 5 (Modo História, parte 1), nas decisões em aberto: a dívida de abertura pode ser essa |

---

## 22/10/2026 — Usuário: "QUEBRADO", não "FORA DE SERVIÇO"
**Origem:** mensagem do usuário, na sessão da v8, sobre a placa da cafeteira quebrada:

> "\"QUEBRADO\" é melhor, usar termos mais comuns no brasil é mais adequado para esse projeto"

**Destino:** v8, feito (placa da cafeteira) e regra nova no `CLAUDE.md` ("Palavras do dia a dia").

---

## 22/10/2026 — Usuário: decisões da etapa 2 (manutenção)
**Origem:** mensagem do usuário, ao começar a sessão da v8, com as 4 sugestões da etapa 2 do `docs/PLANO.md`:

> "Bora dar seguimento nos próximos pontos e propostas?"

**Respostas** (aceitou as 4 sugestões):
1. Equipamentos: fogão, geladeira e cafeteira.
2. Conserto: de emergência, com um toque no equipamento quebrado (plaquinha), além da revisão na lojinha.
3. Chuva e feriado: já na v8.
4. Quebras: só a partir do dia 4 (o desgaste corre desde o dia 1).

**Destino:** v8, feito (`docs/spec-v8.md`).

---

## 22/10/2026 — Retorno de jogador: rolar a tela faz perder o controle
**Origem:** mensagem do usuário, repassando o retorno de um jogador sobre a v7.5:

> "recebi feedback que esse rolar para o lado faz perder o controle sobre o jogo, que deve ser dinâmico e com tudo à vista, será que dá para espremer tudo numa tela só? faça propostas com a fila de espera fora à esquerda, fora acima e fora abaixo do salão ou outras que você compreenda ser útil"

Propostas (com montagens): 1) tela mais larga, sem rolar (recomendada); 2) espera à esquerda, dentro dos 960 px; 3) espera em cima, na faixa da parede; 4) espera embaixo (não recomendada: perto do HUD); 5) mistura da 1 com a 3. O usuário respondeu: "Faça a 1".

**Destino:** v7.6, feito (`docs/spec-v7.6.md`): tela de 1220×600 com a calçada, o salão e a cozinha juntos; saem a rolagem e as abinhas da v7.5.

---

## 21/10/2026 — Usuário: modo dev sem painel à parte
**Origem:** mensagem do usuário, depois da 1ª versão do modo dev (com painel próprio):

> Faltou incluir nesse modo dev a possibilidade de todos os restantes, né? Tipo, a equipe completa, todas as outras coisas que são upgrades ali, estar disponíveis no menu. Eu tinha pensado em ter um menu, como se fosse um menu de upgrades, de ir para o próximo nível, essas coisas, né? Em que todas as coisas estivessem ali, habilitáveis. Em vez de ser um menu à parte do modo dev, sabe? Só põe o modo dev escrito em todo lugar e vira modo dev. Com o jogo praticamente igual.

**Destino:** v7.5.1, refeita antes de publicar (`docs/spec-v7.5.1.md`): saiu o painel; o jogo fica igual, com "Modo dev" no selo e no alto da tela. A lojinha abre antes de qualquer dia (até o 1) com tudo liberado: as 7 melhorias de graça (liga e desliga), equipe completa (o dinheiro volta a R$ 10.000 a cada lojinha), couvert mesmo na Garagem e divulgação desde o dia 1. "Próximo nível" do salão ainda não existe (só a Garagem): quando vierem os pontos das etapas 3 e 4, entram liberados no modo dev.

---

## 21/10/2026 — Usuário: modo dev
**Origem:** mensagem do usuário, depois da v7.5:

> Adicione um dev  mode ao clicar/tocar 10x no ícone com a versão do jogo (p. Ex. v7.5) nesse dev mode quero todos os níveis liberados, 10000 de dinheiro e liberação para ativar ou desativar quaisquer upgrades do jogo

**Destino:** v7.5.1, feito (`docs/spec-v7.5.1.md`): 10 toques seguidos no selo da versão ligam o modo dev, com os 7 dias liberados, R$ 10.000 (e um botão para repor) e todas as melhorias ligadas e desligadas de graça, no painel do modo dev e na lojinha. Para não estragar o progresso nem o ranking, o modo dev usa um save à parte (o de verdade volta ao sair) e não salva no ranking.

---

## 21/10/2026 — Usuário: decisões da etapa 1d-2 (calçada)
**Origem:** respostas do usuário às dúvidas da 1d-2, no começo da sessão (todas as sugestões aceitas):

> Calçada: "Estreita, ~260 px (Recomendado)" · Arrastar: "Arrastar só no vazio + abinha (Recomendado)" · Suco: "R$ 12, igual ao do balcão (Recomendado)" · Dani: "Levar o suco da espera (Recomendado)"

**Destino:** v7.5, feito (`docs/spec-v7.5.md`): a calçada tem 260 px (olhando a calçada, só a cozinha sai da tela); o arrasto do fundo só começa onde nenhum alvo pega o toque, e as abinhas fixas no alto ("◀ Calçada" e "Salão ▶") levam a tela, com a da calçada piscando quando lá fora precisa de atenção; o suco da espera custa R$ 12 na conta; a Dani pode levar o suco da espera.

---

## 21/10/2026 — Usuário: cor das cadeiras
**Origem:** mensagem do usuário, depois da v7.4.2:

> "faltou poder trocar as cores das cadeiras"

**Destino:**
- **Feito na v7.4.3:** no editor do salão (lojinha, aba Salão), o balãozinho da mesa escolhida ganhou a linha "Cadeiras:" com as 4 cores (vermelha, azul, amarela, verde). Tocar numa troca a cor das cadeiras da mesa, de graça; a mesa continua escolhida e o Desfazer volta a cor.

---

## 21/10/2026 — Usuário: título da lojinha
**Origem:** mensagem do usuário:

> "Lojinha do seu zé" não, "Garagem da da mãe da Bia"

**Destino:**
- **Feito (depois da v7.4.2, sem número de versão):** o título do painel da lojinha passou de "Lojinha do Seu Zé" para "Garagem da mãe da Bia". Em seguida, com o "sim" do usuário, o ponto também passou a se chamar "Garagem da mãe da Bia" (era "Garagem da Bia e do tio Tonhão"); o letreiro "LANCHES da Bia e do Tonhão", que é o nome do negócio, ficou.
- Responde em parte à decisão em aberto da etapa 5 ("quem é o Seu Zé"): ele deixa de ser o dono da lojinha.

---

## 21/10/2026 — Usuário: ícone de "aguardando o preparo"
**Origem:** mensagem do usuário:

> "os ícones sobre os grupos de pessoas sentados de: "vendo cardápio" e "aguardando preparo da comida" são muito parecidos, sugiro trocar o segundo por um ícone de panelas quentes e tirar o timer de circunferencia se completando do icone de aguardando preparo"

**Destino:**
- **Feito na v7.4.2:** no estado "pedido feito", o balão da mesa mostra uma panela no fogo com vapor (ícone `pot`), do pedido anotado até o prato sair, no lugar da comanda e do prato com anel de progresso. Sem anel. Quando o prato fica pronto no balcão, aparece um visto verde no canto do balão (era o anel verde cheio). O vapor fica parado com `prefers-reduced-motion`.

---

## 21/10/2026 — Usuário: mesas que valham a pena, pratos, fila e avaliações
**Origem:** mensagens do usuário numa sessão de equilíbrio, depois da v7.4:

> "aumente a quantidade de pratos para 4 logo de início e rode o teste para ver ser dá mais lucro."

> "o objetivo é que valha a pena comprar mais mesas e mais cadeiras no fim das contas"

> "faça esse ajuste de chegada de pessoas, vá testando se 6% é suficiente ou demais, corrija esse bug que vc achou também, mantenha os 4 pratos"

> "talvez reduzir um pouco a complacência das pessoas esperando na fila quando a casa estiver cheia, lembro que era um valor elevado"

> "guarde para depois essa ideia: uma das metas para conseguir avançar de fase é a meta de avaliações das pessoas, tipo avaliações do google que vão subindo ou descendo de acordo com as últimas 200 avaliações das pessoas que passaram. avaliações compostas por pontuação: tempo de espera para mesa, qualidade do menu, qualidade do prato, agilidade de atendimento, ambiente e amenidades, cada vez que o grupo perde um coração na espera, é um ponto a menos no critério, cada vez que perde um coração esperando a Bia, perde ponto no aspecto agilidade, qualidade do prato teria que gerar uma faixa de qualidade e acerto para o tonhão/ outros cozinheiros, maior qualificação maior a faixa de acerto e maior a taxa de crítico (100% perfeito - pontuação máxima), qualidade do menu são pela quantidade de pratos disponíveis (que os chefs tenham sido treinados para), ambiente e amenidades é estética do espaço, presença de couvert/entretenimentos, cafezinho etc."

**Destino:**
- **v7.4.1, feito:** 4 pratos limpos do dia 3 em diante; cada lugar acima de 10 traz 6% mais grupos (testados 3% a 10%: com 6%, mesas de 4 com equipe se pagam em 1 a 3 dias; mesas de 2 demais e salão grande sem equipe continuam dando prejuízo); fila justa a 60% (era 40%); o salão de 16 lugares do `balance.js`, que voltava ao kit sem avisar, corrigido. Números em `docs/spec-v7.4.1.md`.
- **Avaliações dos clientes:** guardada em `docs/PLANO.md`, "Ideias guardadas" (sem etapa ainda; combina com o nível de luxo, com os pontos das etapas 3 e 4 e com o crítico do guia da etapa 6).

---

## 21/10/2026 — Usuário: mesas de bar na Garagem
**Origem:** mensagem do usuário durante a sessão da 1d-1, com a foto de um conjunto branco de mesa quadrada e 4 cadeiras de plástico de bar:

> "as mesas devem ser quadradas, tipo de bar mesmo, ó"

**Destino:** v7.4, feito. Mesa quadrada de plástico (cantos chanfrados, furo do guarda-sol, pernas que afinam); a mesa de 4 são 2 mesas quadradas juntas; cadeira com encosto de frisos verticais. As cadeiras continuam coloridas por causa do bônus de cor.

---

## 21/10/2026 — Usuário: decisões da etapa 1d e dos pontos
**Origem:** respostas do usuário às dúvidas da 1d (e às perguntas que vieram depois):

> "1. deixe render a mais na garagem, isso é importante para o pé de meia, pois deve ter um custo inicial para mudar de local de trabalho (levar as coisas, montar e reajustar etc), em novos ambientes teremos possibilidade de contratação de mais pessoas, mais espaço para mais pratos etc.
> 2. pessoas pedem no tablet da mesa de espera e o suco sai pronto da maquina
> 3. arrastar até a borda rola a tela sozinha e, se tocar 2x no grupo, automaticamente muda a tela para o salão para escolher onde colocar eles
> 4. garagem com 4 de espera
> 5. boa.
> 6. temos que pesquisar se esses valores são relativamente compatíveis com preços do aluguel de espaço similar em regiões assim, como o 2 na região de subúrbio tipo são bernardo do campo, 3 na avenida brasil, avenida paulista/augusta etc e 4 similar a terraço itália ou outro espaço muito luxuoso de são paulo/rio de janeiro. Manter quantidade de cadeiras: 16, 20, 24, 28 respectivamente para os níveis.
> planeje os passos a serem tomados e anote para eu poder dar o clear antes de iniciar a programação"

Nas perguntas seguintes, o usuário escolheu:
- a máquina de suco **lá fora, ao lado da espera**, com o suco cobrado na conta;
- a **Água saborizada vira a máquina de suco**;
- o que os pontos novos destravam: "poder contratar outro cozinheiro/confeiteiro, um com especialização em sobremesas para o nível 3 e 4. balcão de coquetelaria a partir do nível 3, com necessidade de contratação de profissional de drinks", 2º garçom (área industrial), mais bocas no fogão, mais pratos no cardápio e balcão de pratos maior;
- **sem limite de mesas**: "Só o total de lugares e a área útil limitam (dá para fazer tudo com mesas de 2, se couber), mas isso não muda que clientes em 3 ou em 4 fiquem insatisfeitos e desistam do atendimento";
- aluguel na **proporção real** (R$ 0 · 120 · 400 · 1.000 por dia) e mudança de R$ 800 · 2.000 · 5.000;
- **carreira por pontos, sem fim fixo**;
- inauguração: "O arranjo do jogador vale inteiro desde o início; o movimento menor dos dias 1 e 2 vem só de menos grupos por pouca visibilidade pública e do fato de não ter dinheiro para mais cadeiras";
- móveis: kit de 10 lugares; mesa de 2 por R$ 150, mesa de 4 por R$ 250, 2 cadeiras por R$ 100; "A Garagem vem com mesas quadradas e cadeiras de plástico estilo 'bar', que futuramente serão pontuação bem baixa para upgrade".

**Para onde foi:** `docs/PLANO.md`, etapa 1d em 2 sessões (**1d-1**, v7.4: Garagem, móveis e editor; **1d-2**, v7.5: tela que rola, espera lá fora e máquina de suco), e etapas 3 e 4 com os valores e o que cada ponto destrava. A pesquisa de aluguel ficou em `docs/pesquisa-aluguel.md`.

---

## 21/10/2026 — Usuário: editor do salão (mesas e cadeiras onde o jogador quiser)
**Origem:** mensagem do usuário, logo depois da proposta dos 4 níveis do salão:

> "meu desejo quanto a espaço é que quando clicar na aba do salão/otimização de mesas e cadeiras, o jogador realmente possa ver o salão e redistribuir as mesas e cadeiras como achar melhor dentro da área útil do salão."

**Para onde foi:** a etapa **1d** do `docs/PLANO.md` foi reescrita em volta de um **editor do salão** na aba Salão. O jogador vê o salão desenhado, arrasta as mesas (com encaixe numa grade fina), toca para trocar entre 2 e 4 lugares e guarda ou tira mesas de uma bandeja. Os níveis do espaço continuam dando o total de lugares, o máximo de mesas e a área útil. Ainda sem código; decisões em aberto no plano (área útil dos níveis 3 e 4, posição livre ou por encaixes).

---

## 21/10/2026 — Usuário: como fazer a etapa 1c (Bia, fila e salão)
**Origem:** pedido do usuário ao começar a etapa 1c:

> "para o Bia mais rápida aumente a velocidade base e adicione segundo nível de tênis: o nível 2 parecendo um tênis de corrida - implemente e teste
> para a marca do que já está na fila, adicione um numerinho da ordem em que a Bia vai passar, cancelar somente se tocar na tarefa ali nos quadrinhos de baixo, isso porque se eu quiser fazer 2 coisas na mesma mesa, ficaria cancelando a tarefa anterior ao adicionar a nova.
> para as mesas, proponha 4 níveis de evolução do espaço, que incrementa em quantidade de mesas/cadeiras possíveis no ambiente, mas não implemente ainda, só para nossa discussão e decisão futura"

**Para onde foi:**
- Bia mais rápida e Tênis de corrida: **feito na v7.3** (base 260 → 300; Tênis novos +10%; Tênis de corrida +20% por R$ 350). Metas mantidas por escolha do usuário. Ver `docs/spec-v7.3.md`.
- Número da vez: **feito na v7.3** (etiquetas "1º, 2º...", todas as vezes do mesmo lugar juntas, pulinho ao surgir; mesa pode repetir na fila; cancelar só pelo quadrinho).
- 4 níveis do salão: **proposta na etapa 1d do `docs/PLANO.md`** (16, 20, 26 e 32 lugares; o jogador só escolhe quantas mesas de 4), à espera da decisão do usuário.

---

## 18/10/2026 — Renan (beta-tester): Bia mais rápida, marca do que já está na fila, salão mais simples
**Origem:** retorno do beta-tester Renan Martorelli sobre a v7.2, repassado pelo usuário:

> "Adicione na lista de propostas a serem implementadas mais velocidade para a Bia e/ou deixar alguma forma de check para os locais que já estão na fila para a Bia fazer; o manejo das mesas ficou complexo demais.. talvez fique atrelado somente a número total de cadeiras possiveis para cada tamanho de salão, podendo ser distribuídas em mesas de 4 ou de 2 pessoas. Não mexa em nada do código ainda"

**As propostas:**

| Ideia | Como está hoje (v7.2) |
|---|---|
| Bia mais rápida | Anda a 260 px/s; os Tênis novos (R$ 150) dão +10%. |
| Marca ("check") nos lugares que já estão na fila da Bia | A fila de ações só aparece no HUD, nos 6 quadrinhos de baixo; a mesa, a estação ou o prato que já foi pedido não mostra nada no salão. Mesas e estações podem entrar duas vezes sem o jogador perceber (só o prato pronto já não repete). |
| Salão mais simples: só um total de cadeiras por tamanho de salão, distribuídas em mesas de 4 ou de 2 | Aba Salão da v6: compra de 2 cadeiras (R$ 60, até 24) e de mesa (R$ 300, até 8), botões 2 e 4 em cada mesa e a regra de só 1 mesa de 4 por fileira de 4 mesas. |

**Para onde foi:** etapa **1c** do `docs/PLANO.md` (v7.3), com **prioridade maior** que as outras, por ser retorno do beta-tester (pedido do usuário em 21/10). Velocidade e marca **feitas na v7.3** (21/10); o salão virou a etapa **1d**, em discussão (ver a entrada de 21/10 acima). Pontos que estavam em aberto:
- velocidade: aumento fixo na base, um 2º nível dos Tênis ou os dois; conferir no `balance.js` (sem equipe e `BOT=afiado`) que as metas não ficam fáceis demais;
- marca: um "✓" (ou o número da vez na fila) sobre cada mesa, estação ou prato pedido, que some quando a Bia faz a ação; ver se um 2º toque no mesmo lugar deve tirar o pedido da fila;
- salão: o "tamanho de salão" casa com a etapa 3 (mudar para o Centro, onde o salão vai junto com ajuste se não couber); o total de lugares de cada ponto seria o limite, e o jogador só escolhe quantas mesas de 4 e de 2 cabem nele. Rever as contas do dia (R$ 30 por mesa e R$ 6 por lugar) e o `smoke8`.

---

## 15/10/2026 — Plano de novidades em etapas
**Origem:** pedido do usuário: "Vamos elaborar plano de novidades para implementação, com steps graduais, para fazer de sessão em sessão uma implementação". Depois: "Gostei dos passos, guardemos com carinho no log de propostas".

**Proposta aprovada:** o roteiro em `docs/PLANO.md`, uma etapa por sessão:

| # | Etapa | Versão |
|---|---|---|
| 0 | Contas: lucro, ingredientes, contas do dia, divulgação | v7 (feita) |
| 1a | Jogo justo: dá para não perder ninguém (retorno do Renan, abaixo) | v7.1 (feita) |
| 1b | Livro-caixa e ajuste fino com jogadores | v7.2 |
| 2 | Manutenção e imprevistos | v8 |
| 3 | Ponto: mudar para o Centro | v9 |
| 4 | Área nobre e VIPs exigentes | v10 |
| 5 | Modo História, parte 1: estrutura e primeiros capítulos | v11 |
| 6 | Modo História, parte 2: subir de ponto, crítico do guia e final | v12 |
| 7 | Polimento: celular, ranking da história, ajuste geral | v12.1 |

A etapa 1a entrou depois do plano aprovado, por causa do áudio do Renan.

---

## 15/10/2026 — Renan Martorelli (áudio): "o jogo parece injusto"
**Quem:** Renan Martorelli, que trabalha com design de games. Áudio de 15/10, 08:43, transcrito pelo usuário:

> "Outra coisa que eu pensei para esse tipo de jogo, pelo menos a sensação que eu tive, acho que a partir do nível três, quatro, já já tive um pouco essa sensação.
> Que não é possível você conseguir atender todo mundo. Tipo, você obrigatoriamente vai perder alguém. E aí dá uma sensação de que o jogo é injusto, porque o jogo tá te forçando, tipo assim, nem que você fosse extremamente bom, você conseguiria atender todo mundo, sabe? É tipo, humanamente impossível. Nem que você regule as cadeiras, tal, tudo certinho.
> Então acho que dentro dessa questão de balanceamento também seria legal pensar um cenário, um balanceamento ali de corações, de quantidade de pessoas que aparecem, onde você conseguisse atender... Tipo assim, sabe? Você acabou de botar um monte de gente na mesa, o pessoal tá tudo pensando no pedido ainda e tem, sei lá, seis pessoas esperando na fila e você tem cafezinho e tem tudo o que precisa para esse pessoal não se estressar o menos possível, mas não tem tempo hábil como você botar as seis pessoas porque as outras dez estão estão estão estão comendo ali, né, ainda.
> Então você meio que, querendo ou não, você vai perder alguém ali, sabe? Ainda que você fosse supereficiente. Então acho que tem que achar um lugar onde, de balanceamento, onde se você for tipo extremamente eficiente, você em tese não perde absolutamente ninguém. Pode ser que você não atenda no mesmo nível de corações, mas você não perde ninguém.
> Acho que dá uma sensação de o jogo ser mais justo, de você não é obrigado a perder nenhum cliente. Te dá uma sensação melhor de tipo: 'Cara, se eu perdi um cliente, realmente é porque não era... Tipo assim, falhei em termos de velocidade, falhei em termos de priorização.' Mas se essa curva de tipo: 'Cara, tá faltando muito ainda, né? Assim, tá... Tô muito para trás no que eu devia tá', eu acho que dá essa sensação de que de que seria humanamente impossível, né?"

**A proposta, em uma frase:** quem joga com perfeição pode terminar o dia com menos corações, mas **sem perder nenhum cliente**. Perder alguém tem que ser culpa da velocidade ou da prioridade do jogador, nunca da conta do jogo.

**O que os números dizem:**
- Na v6, com a equipe completa, o bot perdia de 4 a 6 grupos por dia nos dias 4 a 7, e 5 a 13 nem cabiam na fila.
- A v7 baixou o movimento (13 a 17 grupos nos dias 3 a 7) e as perdas caíram para 0,6 a 2,6 por dia. Ainda não é zero.
- A 3ª estrela exige não perder ninguém, então a sensação de "impossível" pesa justamente no objetivo máximo.
- O caso que ele descreve: fila cheia esperando, enquanto todas as mesas estão ocupadas com gente pensando ou comendo. Nessa hora a fila perde paciência sem que o jogador possa fazer nada além do cafezinho e da água.

**Para onde foi:** etapa **1a, Jogo justo**, do `docs/PLANO.md`, antes do livro-caixa. **Feita na v7.1** (`docs/spec-v7.1.md`):
- fila justa: sem mesa que sirva, a paciência na fila corre a 40% e, na carreira, não passa de 1 coração;
- porta que respeita a lotação: com o salão cheio e 3+ grupos na fila, quem chega espera um pouco;
- ícone "aguardando mesa".

Decisão do usuário ao escolher: a fila justa "vale [no Turno sem fim] mas sem a proteção de nunca zerar os corações". O bot afiado, com a equipe completa e o Jogo de pratos comprado primeiro, não perde ninguém em 94% dos dias 3 a 7.
