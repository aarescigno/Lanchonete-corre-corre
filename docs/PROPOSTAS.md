# Log de propostas

Registro das ideias e dos retornos de quem jogou, com o texto original, e de onde cada proposta foi parar (versão feita, etapa do `docs/PLANO.md` ou ideia guardada). Entradas novas vão no topo (com `python3 ferramentas/anota.py docs/PROPOSTAS.md < texto.md`, sem ler o arquivo). Aqui ficam só os retornos com destino ainda aberto; os já entregues foram para `docs/PROPOSTAS-FEITAS.md` (só para consulta). Índice: `tests/indice.sh PROPOSTAS`.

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

**Destino:** etapa 25 do `docs/PLANO.md` (v12.14.7).

---

## 23/12 — usuário: a revisão completa do código, e os postezinhos
> "Agora que está com opus 5.6 e promoção de reset até natal, prepare um Spec de revisão completa de todo o código por possíveis melhoras e bugs com base em tudo já discutido."

> (24/12, sobre as bandeirinhas presas numa coluna no meio do salão) "Aprovo todos menos a E, na sua sugestão a fixação das bandeirinhas é um nada no meio do salão." E depois: "em vez de bandeirinhas que cruzam o salão, colocar 2 mini postezinhos em algum local do salão que não vai atrapalhar a visão, nem poluir muito a imagem, com um pouquinho de bandeirinha passando entre elas. 2 lugares específicos"

Decidido em 24/12: quem comeu e sai bravo deixa a mesa suja; os quatro cursos de R$ 120 e R$ 150 ficam a R$ 120; saem os links das versões antigas; o som é lembrado e ganha botão no menu e na pausa; o voltar do Android pausa o dia ou fecha o painel; textos e visual aprovados.

> (24/12, sobre as bolinhas da refeição completa em cima do cabelo e o fiscal na Noite da estrela) "Das bolinhas não gostaria de sobreposições, sugira melhorias para tal, e o fiscal não vem nessa noite"

Escolhido entre três imagens: as bolinhas numa plaquinha em cima dos corações, só depois do pedido (v12.14.4). O fiscal não vem na Noite da estrela (v12.14.2).

**Destino:** etapas 24a a 24f do `docs/PLANO.md` (v12.14.1 a v12.14.5); os postezinhos, na v12.14.4.

---

## 03/12 — usuário: o Anselmo lento na Avenida
> "O Anselmo está sendo uma etapa bem lenta na avenida Brasil, perdendo pessoas por conta dele... Sinto falta de um upgrade de ter mais drinks no balcão dele ou outras medidas de upgrade pra ele"

Medido no bot (Avenida, dias 8 a 10, equipe completa, 20 rodadas): ~13 drinks por dia, fila de até 8 drinks, ~0,8 grupo por dia sai com drink faltando; o balcão (2 copos) fica cheio ~7% do tempo. Hoje, na Avenida, o Anselmo faz um drink a cada 5 s (preparo 4 s, velocidade 0,8), o balcão guarda 2 copos e só a Bia leva os drinks às mesas; os upgrades dele (curso de coquetelaria clássica: 4 copos e preparo 20% mais rápido) só existem no Terraço.
Decidido em 04/12: na Avenida, o curso Coquetelaria de festa (R$ 350, preparo mais rápido) e a melhoria Balcão de drinks maior (R$ 400, 4 copos, só com o Anselmo); no Terraço, a Coquetelaria clássica vira o degrau acima (preparo ainda mais rápido, R$ 500 ou R$ 235 com a de festa) e não dá mais os 4 copos. O Anselmo levar os drinks à mesa ficou de fora.
Destino: `docs/PLANO.md`, Etapa 22 (`docs/spec-v12.13.3.md`, v12.13.3).

---

## 28/11 — usuário: os cursos do Joca no nível máximo
> "Esses cursos para o Joca, depois que ele atinge nível máximo, não tem nenhum propósito também. Então seria bom que eles sumissem nessa situação."

**Destino:** v12.12.2, `docs/spec-v12.12.2.md` (entregue em 28/11).

---

## 27/11 — usuário: o couvert sem a porcentagem
> "na avenida brasil, no couvert artístico não precisa aparecer que o efeito cai para 10% quando cobra, pode deixar mais vago que o efeito é menor se cobrar das pessoas, lembra do sdd para jogo sem estimular calculos, apenas escolhas"

**Destino:** v12.10.7, `docs/spec-v12.10.7.md` (entregue em 27/11).

---

## 27/11 — usuário: as tarefas da Dani nos doces
> "dani depois que vai pros doces aparece no card dela que ela faz 3 funções, mas somente 2 são pactuáveis. deixar Tarefas (X de 2) pra ela nessa condição"

**Destino:** v12.10.6, `docs/spec-v12.10.6.md` (entregue em 27/11).

---

## 22/11 — usuário: os níveis do Tonhão e os cursos de cada ponto
> "Um curso que ele faz, que é relativamente básico, né, tipo pastel, essas coisas, quando ele avança de nível, tipo avança para uma Avenida Brasil ou avança para um terraço, ele não tem mais o mesmo impacto para a rotina e para os pratos do cardápio, né? Então, em teoria, ele teria que fazer novos cursos. Mas, se ele já subiu de nível com base nos outros cursos, eu não teria como exigir que o jogador né, comprasse novos cursos para só ser coerente com a história."

> "É importante para mim que ele tenha que fazer novos cursos a cada nível. E fazendo novos cursos ele libera mais cardápio, libera alguma coisa para ser um incentivo e de fato isso é uma coisa que vale a pena fazer novos cursos e não zerar tudo de uma vez na garagem ou na área industrial e o Tonhão ficar meio que paralisado, congelado nos próximos, né? E não ligo de ter que fazer grandes rebalanceamentos se isso for deixar o jogo mais legal."

As propostas do usuário (pontos de atributo como no Baldur's Gate; o Tonhão regredir um pouco a cada ponto, com história) e as outras discutidas (aprender fazendo, teto por ponto, talentos, nível pela prática, o caderno da Rosa) deram, na entrevista de 22/11: um degrau de curso por técnica em cada ponto (básico e avançado), dois níveis do Tonhão por ponto (9 no total), um prato "que ele estranha" por técnica no ponto novo (mais devagar até o curso), os lanches de estrada na área industrial, o empratamento no nível 7, a conversa da chegada a cada ponto e o Caderno da Rosa no Manual. Na mesma entrevista: o Turno sem fim sai do menu por ora (volta depois como extra).

**Destino:** Etapa 18 do `docs/PLANO.md`: v12.10 (`docs/spec-v12.10.md`), v12.10.1, v12.10.2 e v12.10.3, em rascunho (textos, nomes e preços de partida esperando a aprovação do usuário).

---

## 21/11 — usuário: a espera sentada da área industrial
> "Na área industrial, ficar comprando cadeira de plástico, cadeira de plástico, cadeira de madeira, vai consumindo dinheiro como se comprasse do zero todos eles. Então, vai comprando novos, sabe? Então, por exemplo, se comprar a cadeira de madeira, não deixa eu comprar mais a de plástico. Acho que é isso."

Na escolha: quem tem as cadeirinhas paga pelos banquinhos "a diferença com desvalorização, pagaria 45"; o banquinho dá mais paciência e mais luxo; depois do banquinho, o botão da cadeirinha some.

E, na mesma conversa: "pesquisa se isso acontece em algum outro lugar, em algum outro nível" (achado: o enfeite das mesas depois das toalhas de linho; na escolha, "some e devolve"), e "sempre que eu fizer um upgrade, que seja mais caro, ele tem que ter um benefício a mais [...] não pode ter dois preços diferentes para um retorno igual" (virou regra no `CLAUDE.md`).

**Destino:** v12.8.4, `docs/spec-v12.8.4.md` (entregue em 21/11): a espera sentada vira escada (cadeirinhas R$ 60 → banquinhos R$ 90, ou R$ 45 na troca), banquinho com 20% e 2 de luxo; com o linho, o enfeite sai e volta pela metade. Depois, o usuário esclareceu: "haver diferenças de preços no luxo para diferentes locais, tudo bem [...] uma coisa que adiciona luxo no terraço tem que ser muito mais caro do que uma coisa que adiciona luxo na garagem". Por isso a decoração (o mesmo luxo a preços que sobem com o ponto, e todos os enfeites somam até o teto) fica como está; a regra do `CLAUDE.md` diz isso.

---

## 21/11 — usuário: toque trocado na espera
> "Tem um problema de sobreposição das pessoas que estão entrando na fila do lado de fora. A turma mais abaixo sempre se sobrepõe um pouco à turma de cima. Então, se eu toco nos pés da turma imediatamente acima, eu vou selecionar ainda a área da turma de baixo. E isso faz com que haja erros e manda, por exemplo, pessoas... Tem um grupo de 4 em cima e um grupo de 2 embaixo. Eu acabo mandando o grupo de 2 para a mesa de 4 lugares, sabe?"

Na escolha: a turma de cima fica com a área inteira dela, até os pés; a de baixo começa logo abaixo.

**Destino:** v12.8.3, `docs/spec-v12.8.3.md` (aprovada em 21/11): `queueRect` corta o topo da área da turma quando há turma no lugar de cima.

---

## 20/11 — usuário: o entretenimento nas Melhorias
> "Os itens de entretenimento, como televisão, rádio, sertanejo etc. Tem que ficar nas melhorias, eles destoam no luxo"

E, na escolha: "Continuam somando, e aparece no luxo o card de que esses recursos estão ativados e contribuindo ou desativados. Pode até deixar no luxo também para ativar e desligar também. O objetivo de ter em 2 lugares é para o jogador intuir que ele ajuda tanto na diminuição da velocidade de perda de corações quanto na beleza do ambiente."

**Destino:** v12.8.2, `docs/spec-v12.8.2.md` (aprovada em 20/11): os quatro cartões (TV e som, TVs com sertanejo, Couvert, Música ao vivo) nas Melhorias e também no Luxo.

---

## 19/11 — usuário: preços de verdade e cardápio por ponto
> "Eu acho que os preços têm que ficar mais realistas, então em vez de ser multiplicadores, né? Talvez até mudar uma parte dos produtos. [...] da avenida e depois do terraço, não vende PF, né? Nem pastel, nem coxinha. [...] não necessariamente o realismo é mais importante do que a diversão, mas não pode ficar muito distante do realismo [...] sem PF no terraço, por favor."

**Destino:** Etapa 16 do `docs/PLANO.md`; 16a planejada em `docs/spec-v12.7.md` (aprovada em 19/11), 16b (desenhos) a planejar.

---

## 19/11 — usuário: o Terraço sem marmita
"Eu acho que não faz sentido ter Ifood no terraço. Qual restaurante de luxo tipo terraço Itália tem esse tipo de coisa de marmita?" e "A mesa de marmitas está lá sobrando..., põe no plano para corrigir". Escolhido: aparador de luxo com o vaso em cima.
**Destino:** `docs/spec-v12.5.1.md` (aprovada), Etapa 15a-1 no `docs/PLANO.md`.

---

## 19/11 — usuário: um arco de verdade para a Lia, o tratamento entre as personagens e a revisão das conversas
> "Que eu me lembro, a gente tinha combinado de entrar uma pessoa nova por etapa do jogo [...]"
> "Ah, eu acho importante. Senão ela [a Lia] fica ruim, né? Ela pode ser um ciclo mais curto [...] ela pode ter algum desenvolvimento de curso para ela, de desenvolvimento de história, e ela pode ter uma relação com alguma outra pessoa. [...] pode ter uma indicação da Cami, ou ela pode conhecer outras pessoas do grupo."
> "Eu gostei dessa ideia de misturar a 1 com a 3. Isso faz com que tenha o ciúme, né, uma parte mais intensa por parte do Tonhão, e a indicação da Cami"
> "Não sei se a Cami tem a intimidade de chamar o Tonhão de tio, achei esquisito ali. Preciso do perfil psicológico de cada personagem para poder avaliar"
> "gostei dos perfis, mas não gostei de todo mundo chamando a Bia de chefe. Cada um deve chamá-la de uma forma que lhe seja peculiar. E chamarem-se entre si de formas que sejam condizentes com seus perfis."
> "Lia chama bia de Beatriz. A Cami pode chamar de chefe mesmo. Lia chama as pessoas pela sua praça e depois do liaChef por seus nomes: Beatriz, Antônio, Daniela, José Carlos, Anselmo e Camila"
> "pode registrar e escrever a spec. Depois revise todas as conversas com base nos perfis das personagens pra ver se elas estão encaixando bem. E, depois, veja se o tamanho dos arcos de cada personagem estão proporcionais ao tempo delas dentro da equipe"

**Lembrete (respondido na conversa):** a ideia de "uma pessoa por ponto" (entrevista de 31/10: Dani, Joca, Anselmo, Cami) mudou na mesma noite: a Cami foi para a Avenida, junto com o Anselmo, e o Terraço ganhou a Lia (4a-3).

**Decidido na entrevista (mistura das propostas 1 e 3, "Na minha cozinha, não"):** a Cami indica a Lia, colega dela do rodízio; o Tonhão tem ciúme da cozinha ("Na minha cozinha, não"), a Bia decide e ele faz a prova da cebola; a virada (`liaRosa`) é ele ver a Rosa nela e dar a ela uma boca do fogão; dois cursos: Chefe de praça (R$ 700; as entradas são dela) e Cozinha de autor (R$ 1.000; o Risoto de feijão-manteiguinha); diária 80 → 100 → 120; no nível 1 ela ajuda menos que hoje (15%, o ciúme pesa no jogo). Os perfis psicológicos e a tabela de tratamento (quem chama quem de quê) entram no `docs/ARCO.md` (§2.1 e §2.2).

**Destino:** etapa 15 do `docs/PLANO.md`: 15a, o arco da Lia (v12.5, `docs/spec-v12.5.md`); 15b, o tratamento e a revisão das conversas pelos perfis (v12.6, `docs/spec-v12.6.md`), as duas aprovadas em 19/11. Na 2ª entrevista: o risoto a R$ 58 e bege dourado; a cena dos temperos no cap. 10 `depois` (a Lia com 4 entradas no arco, para a `liaChef` caber antes do fim); os fregueses da `camiNome`, dona Lurdes e seu Jorge.

---

## 17/11 — usuário: semente fixa nos Desafios
> "Os desafios devem ter semente padrão também, não acha? Fica mais fácil de se comparar dessa forma, faça Spec disso também"

**Destino:** 14c do `docs/PLANO.md` (v12.3, `docs/spec-v12.3.md`, aprovada em 17/11). Decisões: semente fixa por desafio; se a semente deixar o desafio fora da faixa, troca-se a semente, não os valores; o "Copiar relatório" no fim do desafio só no modo dev.

---

## 17/11 — usuário: o bot joga bem demais
> "O bot que joga muito bem, eu acho que ele está jogando bem demais. Acho que humanamente melhor do que bem demais, sabe? Eu acho que a gente poderia fazer um benchmark. Faz uma fase padrão de cada nível, e essa fase padrão com um retorno de relatório que eu posso copiar e colar aqui, para que a gente possa nivelar o melhor bot possível com o melhor das minhas habilidades, dos meus beta testers, e aí a gente faz esse bot se limitar a essa habilidade, não uma habilidade robótica, sabe?"

**Destino:** Etapa 14 do `docs/PLANO.md`. A 14a (v12.2, `docs/spec-v12.2.md`, aprovada em 17/11) faz o Teste de habilidade no modo dev: 4 fases com semente fixa e o relatório para copiar. A 14b faz o bot humano (`BOT=humano` e `BOT=medio`), calibrado pelos relatórios.

---

## 17/11 — usuário: o que vem depois do final novo (questionário de planejamento)
Texto original: "Se sobrar limite de sessão já prepare com opus o questionário para planejamento das etapas seguintes" e, depois da v11.18, "Bora esse questionário". O questionário ficou em `docs/QUESTIONARIO-pos-final.md`; as respostas vieram pelo `AskUserQuestion` (17/11):
- Foco: "Ouvir jogadores" e "Pós-história" (sem conteúdo novo de jogo nem preparar lançamento agora).
- Estufa das marmitas: "Descartar". Conta rachada: "Descartar". Preço escolhido pelo jogador: descartar.
- 3ª estrela do Michelzão: "Sim, mas difícil"; ajuste: "Ajustar o crítico" (medir com o bot afiado; ~1 em 3 carreiras dele chega a 3).
- Ouvir jogadores: "Roteiro de perguntas" (até 8, junto do "Copiar resumo") e "Roteiro do celular" (10 checagens que o usuário faz no próprio celular). A lista de conferências do `RESUMO.md` fica.
- Pós-história: "Desafios de dia"; formato: "Botão no menu, dia avulso" (aparece depois do "Fim da história"; o dia não mexe no caixa nem no save da carreira; só a medalha fica); medalha: "Bronze, prata e ouro" (as três faixas das estrelas do dia; a melhor fica); vitrine: "Na tela de Desafios" (cartões com nome, medalha e "?").
- Desafios da 1ª leva (7): Só a Bia (na área industrial), Ninguém bravo (Avenida), Festa junina, Jogo do Brasil, Noite do crítico (Terraço), Hora do eFood e VIPs exigentes.
- Ordem: os roteiros para os jogadores (só docs, em 17/11), a 3ª estrela, os desafios. Specs: todas planejadas agora, aprovadas, para executar em série.
- Arrumação: enviar `versoes/v9.html` e `versoes/v10.html` na próxima publicação; não reescrever o histórico do git.
Destino: `docs/JOGADORES.md` (os dois roteiros); Etapa 12 (`docs/spec-v11.19.md`, a 3ª estrela) e Etapa 13 (`docs/spec-v12.md` e `docs/spec-v12.1.md`, os desafios) do `docs/PLANO.md`; a estufa, a conta rachada e o preço escolhido saíram das Ideias guardadas.

---

## 15/11 — usuário: a conversa da primeira nota baixa
Texto original: "Na primeira vez que a pessoa tirar uma nota 2 estrelas ou menos, aparecer uma conversa da bia com o Tonhão em que ela pergunta por que ela se esforçou tanto e não conseguiu agradar a todo mundo? E Tonhão responde, isso é a vida, Bia, importante é melhorar a cada dia! Ou algo assim."
Retorno de 16/11: "Não só a nota do Gugou, mas a nota de estrelas no fim da fase também".
Destino: entregue na v11.11.1 (`docs/spec-v11.11.1.md`): `HIST_NOTA`, `save.convNota`; dispara com 2 estrelas ou menos no fim da fase ou com nota do dia no Gúgou de 2,0 ou menos (3 ou mais avaliações).

---

## 15/11 — usuário: decisões da Etapa 7 (polimento), no planejamento
Texto original: "Start planning the next phase" e, sobre qual etapa, "8h is already committed, it's the 7th step that needs planning".
A sessão mediu antes de perguntar (v11.8): a lojinha rola em Cardápio, Salão, Luxo e Dani em todo tamanho de tela (até em 1366×768, no Terraço) e em 8 seções em 568×320; o painel Versões tem 114 linhas (de 15 a 20 mil px de altura); em 568×320 passam da tela o Ranking, o Instalar no celular e o fim do Turno sem fim; o "Como jogar" já não existe (é o Manual, desde a v9.6.7); as chamadas do ranking compartilhado ainda batem com o `db` do artifact; com os bots, a Garagem passa 54% das metas sem equipe e 96% com, a área industrial 92%, a Avenida 82% e o Terraço 88%, e a história fecha no dia 63 em 6 de 6 carreiras, sempre com 2 estrelas e nunca com 3.
Respostas do usuário (15/11):
- Lojinha no celular: "Fixed top, cards scroll" (o topo e os botões parados; só os cartões rolam).
- Ranking compartilhado: "Stay offline".
- As conferências com jogadores do `docs/RESUMO.md`: "Keep the list" (ficam pendentes).
- Som e toque num celular de verdade: "Not yet".
- Equilíbrio: "No balance session" (espera o retorno dos jogadores).
- O "Seu nome / Salvar no ranking" de todo fim de dia: "Move to the Ranking screen" (o registro passa a ser automático); sem nome escrito, a linha entra como "Você".
- Painel Versões: "Full versions + v11.x" (uma linha por versão cheia e as da série atual).
- Sobras de outras specs que entram: "Trio with 3 musicians", "Hide Divulgação until it opens" (com o cartão "Contas do dia" escondido junto nos dias 2 e 3: "Yes, hide both") e "Other panels on the small phone". Não entra a revisão de texto do arco.
Destino: `docs/spec-v11.9.md` (etapa 7a: o nome no Ranking, a Divulgação e o trio) e `docs/spec-v11.10.md` (etapa 7b: a lojinha com o topo fixo, os painéis pequenos e as Versões), as duas aprovadas em 15/11; o ranking compartilhado e a revisão de equilíbrio foram para as Ideias guardadas do `docs/PLANO.md`.

---

## 14/11 — usuário: o arco da Bia e da equipe (Etapa 8), no planejamento
> Achei a postura da Bia ao longo do jogo muito parada e passiva nas falas, ela é uma mulher empoderada e esforçada, quero que ela vá crescendo em personalidade e Segurança ao longo da história. Analise todos os eventos de história, pondere caminhos e formas de demonstrar esse crescimento dela. Após isso, monte um cronograma de implementações das histórias para que modelos mais baratos possam fazer as implementações. Pode adicionar mais pontos de história ao longo da carreira para reforçar esse processo de desenvolvimento da personagem. Quero que haja algo similar para as demais personagens também. Me entreviste para qualificar esse processo

- **Entrevista (14/11):** a Bia parte insegura, com medo de errar (quase desiste uma vez na Garagem), e a fala do banco na abertura muda; o Tonhão passa o bastão aos poucos; ela discorda do tio e vence em três pontos (abrir em frente ao Bráulio, servir o molho da Rosa, ligar para o banco), encara o Bráulio duas vezes em cena e cuida da equipe; a foto da Rosa aparece em 4 momentos; arco de 3 batidas para cada ajudante; cerca de 20 conversas novas; retrato com expressão no balão, roupa por ponto (do avental ao colete) e reações durante o dia; texto primeiro, desenho depois; antes do Polimento.
- **Destino:** Etapa 8 do `docs/PLANO.md` (v11.1 a v11.8), com o roteiro inteiro em `docs/ARCO.md`. O Polimento passou para a v11.9.

---

## 13/11 — usuário: decisões do final (etapa 6), no planejamento
> Coordene para se fazer o planejamento do final épico com base na próxima etapa. Deve ser desafiador para gerar a recompensa do fim do jogo com uma finalização de história bela sobre o futuro do restaurante e etc. Não precisa implementar agora, só deixar as próximas etapas bem planejadas

- **Estrelas:** de nenhuma a 3. Com 1 a história fecha e a cena final toca inteira; a 2ª e a 3ª são o desafio duro, cada uma acrescenta um trecho à cena, e dá para tentar de novo.
- **Bráulio:** rival até o fim (atrapalha com boato, manda o crítico em dia ruim e perde a estrela da Casa Aurora quando a Bia ganha a dela).
- **Futuro:** o Terraço segue com a estrela e a garagem da Rosa vira escola de cozinha do bairro; a última cena espelha a primeira da abertura.
- **Crítico:** pista sutil (o caderninho depois de cada prato).
- **Prato da Rosa:** pétala na mão (a Bia pega no vaso, guarda até 2, e o prato da casa sai com a pétala).
- **Créditos:** só o agradecimento, sem nomes.
- **Divisão:** quatro versões, com a v11 no fim.
- Decidido pela sessão de planejar, com o aval de "coordene": a Cami gerente senta sozinha quem espera na porta (dá para desligar); a noite é marcada pelo jogador na lojinha; a pontuação do guia (visitas 45, Gurugol 15, luxo 15, a noite 15, salão 5, Bráulio 5; cortes 50, 72 e 90); visitas surpresa e noites novas depois do final; os textos dos capítulos 12 a 14 e da cena final.
Destino: `docs/spec-v10.8.md` (6a), `docs/spec-v10.9.md` (6b), `docs/spec-v10.10.md` (6c) e `docs/spec-v11.md` (6d), todas aprovadas.

---

## 13/11 — usuário: decisões da 4b (nível de luxo), no planejamento
- **Atributos:** 5 barras somando até 100 pontos (Endereço 40, Decoração 25, Móveis 20, Ambiente 10, Fama 5); o nível sobe a cada 20. Os críticos surpresa entram na Fama com o Michelzão (etapa 6).
- **Gurugol:** a nota de Ambiente é 2 + 3 × (luxo ÷ o que o ponto pede: 20, 40, 60 e 90), mais o que acontece na hora.
- **VIPs:** +10% de chance por nível; na Avenida, do nível 3 em diante, 1 em cada 4 VIPs vem exigente.
- **Itens:** pisca-pisca, cortina de chita, luminárias de fábrica, quadros de artista, lustre de cristal; e a escada de mesas (madeira, cadeiras acolchoadas, toalhas de linho, mármore).
Destino: `docs/spec-v10.7.md`.

---

## 12/11 — usuário: decisões da 4c (eventos de bairro), no planejamento
Respostas às perguntas da sessão de planejar: frequência "1 por semana (Recomendado)"; preparo "Aviso na véspera (Recomendado)"; pratos juninos "Barraca junina na lojinha (Recomendado)"; jogo do Brasil "Gol na TV (Recomendado)".
Destino: `docs/spec-v10.6.md` (aprovada em 12/11).

---

## 12/11 — usuário: revisão do balanceamento e da retenção
Texto original: "Revise o balanceamento do jogo" e "E analise também o quanto o jogo se torna inovador a cada etapa que se passa para a retenção dos jogadores."
Medido na v10.5 com os bots: metas da Garagem no alvo (59% sem equipe, 92% com); área industrial e Avenida acima da faixa (97,8% e 97,5%); a música do Terraço dá prejuízo; o cap. 3 fica do dia 3 ao 16 sem conversa e a mudança da Garagem só sai entre os dias 19 e 27; na Avenida e no Terraço os capítulos fecham em 1 a 3 dias e a história acaba no dia 44.
Decisões do usuário (12/11): a música faz a mesa pedir mais, com o preço mantido; conversas no meio do cap. 3; um capítulo novo na Avenida e outro no Terraço; eventos de bairro (4c) antes do nível de luxo (4b).
Destino: `docs/spec-v10.5.1.md` (etapa R1), `docs/spec-v10.5.2.md` (etapa R2) e a ordem nova na tabela Situação do `docs/PLANO.md`.

---

## 12/11 — usuário: preferências para a 4b (nível de luxo), antes do planejamento
Respostas dadas na sessão da etapa S, para o planejamento da 4b com o Opus partir delas:
- **Efeito do luxo:** mais VIPs e exigentes, e o luxo vira a nota de ambiente do Gurugol.
- **Onde aparece:** aba nova "Luxo" na lojinha, com uma barra por atributo e o nível; os enfeites e móveis são vendidos ali, e a TV, o som e o couvert passam para lá.
- **Enfeites e móveis:** por ponto, 2 ou 3 itens próprios de cada ponto (8 a 12 no total).

---

## 11/11/2026 — usuário: modo dev completo
> "O modo dev precisa açambarcar todos esses recursos novos, tipo poder pular para qualquer etapa, adicionar dinheiro, revelar pontos da história etc. Planeje essa implementação pra já, como está está fraco"

**Destino:** Etapa D do `docs/PLANO.md` (D-1, v10.2.1: jeitos Livre e De verdade com o Modo História, abas, pular para o começo de qualquer capítulo, dinheiro e banco, equipe pessoa por pessoa; D-2, v10.2.2: aba História com cumprir objetivo, assistir conversas e revelar Manual e lojinha; aba Hoje para forçar clima, quebra, fiscal, gripe, VIP e apito). Regra nova: toda etapa traz o seu gancho no painel.

---

## 10/11 — usuário: planejar a 4a com o Fable e decidir por conta
> "Bora de próxima etapa, com Fable mesmo para planejamento, use de agentes para aplicar o planejado, terei pouco tempo para te responder, então tome boa parte das decisões por conta"

**Decisões tomadas na sessão (sem pergunta, a pedido do usuário):**
- A 4a virou 5 sessões: 4a-1 (o Terraço e a refeição completa, v10), 4a-2 (o VIP exigente e a reputação, v10.1), 4a-3 (alta gastronomia, a Lia e a alta confeitaria, v10.2), 4a-4 (a Cami em tudo, cafés especiais e coquetéis de autor, v10.3) e 4a-5 (música, flores e rebalanceamento, v10.4). A 4b passa a v10.5 e a 4c a v10.6.
- **Refeição em tempos:** bebida, entrada, principal e sobremesa com os sistemas que já existem; a cozinha faz a entrada e, entregue ela, o principal; cada tempo tem nota e a trilha de 4 marcas sob os corações mostra o andamento.
- **Números:** cardápio ×2,5, aluguel R$ 1.000, mudança R$ 5.000, 20 lugares, sem entregadores; poltronas do foyer R$ 600; quarteto R$ 150/dia, pianista R$ 120 mais R$ 30 da afinação.
- **Nomes:** o cliente novo é o Casal; a ajudante de cozinha é a Lia; os cursos são Entradas finas, Alta gastronomia, Alta confeitaria, Atendimento de salão, Cafés especiais, Coquetelaria clássica e Coquetelaria de autor.
- **O exigente:** todo VIP do Terraço; plaquinha de duas estrelas e chapéu, lenço ou echarpe; sempre avalia, com peso 2; bravo, tira 10% do movimento do dia seguinte.
- O piano vem com o ponto, fechado, e só ganha quem toque na 4a-5.

**Destino:** `docs/PLANO.md`, "4a — Terraço Suíça: decisões de 10/11" e sessões 4a-1 a 4a-5. Qualquer decisão pode ser revista antes da sessão dela.

---

---

## 31/10 (noite) — usuário: a equipe passa o bastão (Dani → Joca → Cami) e o Anselmo na Avenida
> "É pra Dani começar com doces no meio da área industrial, demonstrando desejo e fazendo cursos, Dani recomenda o Joca, conhecido dela dos tempos de colégio, para seu posto quando termina o curso básico de confeitaria. Joca inicia no nível 2 ou 3 da Dani e progride até mesmo nível máximo da Dani em questão de atendimento. Na avenida, ele passa esse bastão para a Cami, que consegue ir além com cursos especializados que a tornam extremamente ágil. Anselmo entra no nível da avenida também"

Respostas às perguntas da sessão: o Joca **vira barista** na Avenida; entra no **nível 2** da Dani; a Cami chega **nas tarefas**, e os cursos a deixam mais rápida e abrem os modos ("Minhas mesas" na Avenida, "Ajuda em tudo" no Terraço).
Destino: `docs/PLANO.md`, seção "A equipe ponto a ponto" e sessões 3b-2 (Dani confeiteira e Joca, v9.2), 3b-3 (vitrine, Joca barista e Cami, v9.3), 3b-4 (fiscal, v9.4), 3b-5 (Anselmo, v9.5) e 3b-6 (Cami em "Minhas mesas", v9.6); a Cami saiu da 4a, que fica com o "Ajuda em tudo". O Joca deixou de ser primo da Dani (é do colégio dela). Decidido sem pergunta: a conversa da Dani no 4º dia na área industrial, a do Joca no fim do dia do curso dela, a da Cami no fim do dia do espresso, os números e o visual da Cami e a regra de quem faz o básico (o ajudante mais novo do dia).

---

## 31/10 — usuário: entrevista da equipe ponto a ponto (Dani, Joca, Anselmo, Cami e o Tonhão)
Entrevista para planejar as 4 mensagens de 31/10 abaixo (respostas escolhidas pelo usuário):
- **Doces da Dani:** começam na **área industrial** (a Garagem fica como está, a Dani só assistente).
- **Joca:** entra na 3b-2, **já liberado na área industrial** (a ordem das sessões não muda).
- **Anselmo:** **sessão nova 3b-4** (v9.4), depois do fiscal; a 4a fica com os upgrades dele.
- **Cami:** entra **no Terraço (4a)**; pode ter **qualquer das 3 funções** (cuidar de uma parte do salão, tarefas escolhidas como a Dani ou ajudar a Bia em tudo): o jogador escolhe o modo no cartão. **No fim da história (etapa 6) vira gerente de salão.**
- **Café da Dani:** ela faz o cafezinho até o Joca aprender o café na Avenida; daí o café **passa ao Joca** e a Dani fica com os doces (o curso Barista iniciante dela continua valendo como experiência).
- **Café do Joca** (o "grid" do áudio): **Avenida, máquina de espresso** (espresso e cappuccino); **Terraço, cafés de método** (coado no filtro, prensa francesa, cold brew), com etapas.
- **Especialização:** **curso pago por ponto**, como os da Dani hoje; o curso já traz o equipamento (geladeirinha, vitrine, máquina).
- **Doces na área industrial:** na **mesa** (depois do almoço) **e na marmita** ("+ doce").
- **Coquetéis do Anselmo:** pedidos **na mesa, ao sentar** (como o suco); no Terraço soma o balcãozinho da espera. **Nomes inventados, sem dizer se têm álcool.**
- **Tonhão no Terraço:** **cursos de alta gastronomia e um ajudante de cozinha** (nome e visual no planejamento da 4a).
- **Números aprovados como ponto de partida** (o `balance.js` calibra): doces R$ 7 (industrial) / R$ 16 (Avenida) / R$ 30 (Terraço); cafés R$ 8 e R$ 12 (Avenida) / R$ 20 (Terraço); drinks R$ 22 (Avenida) / R$ 35 (Terraço); Anselmo R$ 90/dia; Cami R$ 120/dia (90% da velocidade da Bia); ajudante de cozinha R$ 80/dia (Tonhão 25% mais rápido); cursos de R$ 180 a R$ 800.
- **Ordem aprovada:** 3b-1 Avenida (v9.1) → 3b-2 Joca + Dani confeiteira + café e confeitaria da Avenida (v9.2) → 3b-3 fiscal (v9.3) → 3b-4 Anselmo (v9.4); a 4a junta Cami, ajudante de cozinha, os cursos de topo e o Anselmo lá fora.
Destino: sessões 3b-2 (reescrita) e 3b-4 (nova) do `docs/PLANO.md`; o que é do Terraço, na 4a ("Equipe do Terraço"); a Cami gerente, na etapa 6. As ideias guardadas "Especialização e progressão da equipe", "Bebidas da Dani no Cardápio" e "Cozinheiros da Avenida Brasil e do Terraço Suíça" saíram das Ideias guardadas (viraram etapa).

---

## 31/10 — usuário: progressão ponto a ponto de Dani, Joca e Anselmo
Texto original: "E aí fica nesse esquema, né? A Dani já entrou desde a garagem e ela vai crescendo, né? Assistente, aí ela cresce como confeiteira júnior, com alguns docinhos, né? Bolo de pote, essas coisas assim. E aí sobe para Avenida Brasil. Ali ela vira, faz uns doces diferentes, tipo shortcake e outros docinhos gourmets assim, né? Esses assim mais caros, entremês, sei lá, né? E aí quando ela chega na Terra Suíça, ela faz os doces mais caros de todos, né? É, eu acho que o entremê fica pro terraço Suíça. E a gente vai ponderando isso. Já o Joca, ele entra na área industrial. Depois pro grid, pro café na Avenida Brasil. E vira o mega barista de cafés top no Terra Suíça. O Anselmo entra na Avenida Brasil como coqueteleiro, já com alguma habilidade e tal. É o coqueteleiro antigo do restaurante do Braulio, que saiu de lá e falou: não, era muito difícil trabalhar lá e acho um novo espaço por ter conversado com o Tonhão, sabe? E aí, quando passa por Terra Suíça, ele ganha vários upgrades para virar os melhores coquetéis que tem."
Destino: entrevista de 31/10 (entrada acima): sessões 3b-2 e 3b-4 e a 4a do `docs/PLANO.md`.

---

## 31/10 — usuário: Anselmo, o coqueteleiro
Texto original: "Anselmo. Esse vai ser o nome da pessoa coqueteleira. Porque o especialista em cafés vai ser o Joca, mas o Anselmo vai fazer os melhores coquetéis do mundo. E ele pode entrar já, talvez, na Avenida Brasil e vai receber upgrades para chegar até o nível top, que é o que vai ser o terraço suíça, né?"
Destino: entrevista de 31/10 (entrada acima): sessões 3b-2 e 3b-4 e a 4a do `docs/PLANO.md`.

---

## 31/10 — usuário: Dani confeiteira, Joca coqueteleiro/barista e a Cami (atendimento) no Terraço
Texto original: "Ah tá, então pode deixar a Dani como confeiteira e o Joca mais pra frente entra como coqueteleiro ou como barista, né? Porque a ideia é que no terraço suíça tenha alguém especializado em fazer cafés gourmet especial, etc, né? Vários processos, e alguém para fazer doces muito especiais e tal. E o chef Tonhão, que vai preparar pratos de alto estirpe após vários cursos, etc. E vai ter que ter alguém para ajudar a Bia na pegada do dia a dia ali. Talvez seja um terceiro assistente. A Cami, essa terceira assistente, vai ser especializada em atendimento de pessoas. Então ela vai ser muito rápida. Vai ser mais rápida que a Bia, talvez. Ou tão rápida quanto a Bia, sabe? Coisa que o Joca e a Dani não conseguem ser. Porque a especialidade deles é outra e eles estão descobrindo."
Destino: entrevista de 31/10 (entrada acima): sessões 3b-2 e 3b-4 e a 4a do `docs/PLANO.md`.

---

## 31/10 — usuário: especialização e progressão da equipe (Dani, Joca e assistente)
Texto original: "adiciona aí para mim nas ideias, que assim como a Dani vai progredir de função, né, com alguma outra coisa que ele especialize e tal, o Joca também vai passar por esse processo, né, e ele encontre uma função aí dentro. Não sei se a Dani vira barista, ele vira da doceria ou vice-versa, e aí tem uma outra pessoa entra como assistente, que na última instância, no último momento lá, também pode receber um upgrade ou ficar essa última pessoa aí como assistente só também."
Destino: entrevista de 31/10 (entrada acima): sessões 3b-2 e 3b-4 e a 4a do `docs/PLANO.md`.

---

## 30/10/2026 — Usuário: o "(n)" do Gurugol e a lojinha com abas demais
**Quem:** o usuário (Arthur), no chat:

> As notas do Gurugol após cada dia estão com um número depois da categoria, tipo agilidade (4). Pra que esses números? Da pra tirar.
>
> No menu entre os níveis tem muitas abas em cima, está cansativo de olhar e procurar, melhor fazer agrupamentos e submenus, tipo: melhorias da lanchonete, melhorias dos funcionários (Bia, Tonhão, Dani) etc. Me entreviste para esses ajustes

**Entrevista (30/10):** 4 grupos, Lanchonete (Melhorias, Salão, Decoração, Manutenção e Divulgação: "divulgação não encaixa no grupo dinheiro, está mais para lanchonete mesmo"), Equipe (Bia, Tonhão, Dani), Dinheiro (Banco, Caixa) e Gurugol sozinho; Equipe por pessoa, e "rompa com esse limite de 1 por dia, o limite é o dinheiro só e o número de cursos que dá pra fazer por dia"; submenu em cartões, só ícone e nome; as melhorias que não são de uma pessoa, o músico e a TV ficam na Lanchonete; tirar o limite e só medir o balanço; o "(n)" sai só do fim do dia.

| Ideia | Destino |
|---|---|
| Tirar o "(n)" dos critérios do Gurugol | Sessão 2c-r4a (v8.6.14): só da caixa do fim do dia; fica na aba Gurugol |
| Agrupar as abas da lojinha com submenus | Sessão 2c-r4b (v8.6.15): 4 grupos com cartões |
| Melhorias da Bia, do Tonhão e da Dani por pessoa | Sessão 2c-r4b: Equipe › Bia, Tonhão (aumento e cursos), Dani |
| Sem o limite de 1 melhoria por dia | Sessão 2c-r4a: o limite é o dinheiro; cursos seguem 1 por dia; balanço só medido |

---

## 28/10/2026 — Usuário: revisão do plano e das propostas sem etapa
**Origem:** mensagem do usuário:

> Bora revisar o documento de propostas e o documento de plano para a gente fazer adicionar as propostas que estão só nas propostas em planos de implementação. E aí eu quero revisar isso e revisar a ordem dos planos também.

A sessão listou o que estava só no log ou nas Ideias guardadas, sem etapa, e propôs uma ordem. O usuário respondeu às perguntas assim: marmitas "Antes da área industrial (Recomendado)"; campanha e Modo História "Juntar (Recomendado)"; eventos de bairro "Depois do Terraço (Recomendado)"; nível de luxo "Junto com o Terraço".

**Destino (`docs/PLANO.md`):**

| Proposta | Destino |
|---|---|
| Entregadores com fila própria e marmitas (27/10) | etapa **2e** (v8.6), a próxima |
| Juntar a campanha e o Modo História, com a dívida do banco da abertura, a receita da Casa Aurora e o Bráulio | etapa **2f** (v8.7: estrutura e capítulos da Garagem); um capítulo em cada ponto (3a, 3b, 4a); a etapa **6** fica com o crítico do Michelzão e o final; a antiga etapa 5 deixou de existir |
| Decoração da calçada por nível (22/10), espera e ambiente por nível | dentro da **3a**, da **3b** e da **4a**, cada nível no seu |
| Equipamento melhor (fogão industrial) | o fogão industrial da **3a**, que dá a +1 boca |
| Rebalancear as melhorias ("1 por dia, por enquanto", 23/10) | **3a** |
| Modo dev com os pontos liberados (21/10) | **3a** e **3b** |
| Nível de luxo (21/10) | etapa **4b** (v10.1), junto com o Terraço |
| Eventos de bairro: festa junina, jogo do Brasil | etapa **4c** (v10.2) |
| Pendências de conferir com jogadores (`RESUMO.md`) | etapa **7** |
| Cardápio com preço escolhido pelo jogador | continua guardada ("talvez nunca") |

---

## 23/10/2026 — Usuário: jogo offline por enquanto
**Origem:** mensagem do usuário, depois da v8.3.2 (sobre a pendência de declarar a coleção `ranking-campanha` ao publicar):

> Não precisa de modo online com ranking compartilhado, é pra ser um jogo offline a princípio, onlinização eu prevejo só para os ajustes finais do jogo

**Para onde foi:** **feito na v8.3.3** (`docs/spec-v8.3.3.md`): `Rank.online = false`, o ranking fica só no aparelho e o jogo não usa o `db` nem o `user` do artifact. Religar o compartilhado ficou na etapa 7 (polimento) do `docs/PLANO.md`.

---

## 22/10/2026 — Usuário: revisão da ordem do plano e abertura animada do Modo História
**Origem:** a sessão juntou tudo o que estava planejado e nas ideias guardadas e propôs uma ordem nova (campanha contínua com banco, avaliações, área industrial, Avenida Brasil, Terraço Suíça e, depois, Modo História e polimento). Resposta do usuário:

> Até E tá ótimo, FGH e depois vai precisar rever, aí vemos depois.
> Entre B e C, vamos criar uma animação de abertura do modo história sobre de onde a Bia tirou a ideia é o profundo desejo de ter um restaurante estrela Michelzão

**Para onde foi cada ideia (`docs/PLANO.md`):**
- **Ordem nova até o Terraço Suíça:** etapa **2b** (v8.3, campanha contínua, dinheiro no negativo e empréstimo no banco), **2c** (v8.4, avaliações dos clientes), **2d** (v8.5, abertura animada), **3a** (v9, mudança e área industrial), **3b** (v9.1, Avenida Brasil) e **4** (v10, Terraço Suíça). A campanha, o banco e as avaliações saíram das ideias guardadas e viraram etapas.
- **Modo História (5 e 6), polimento (7) e o que vem depois:** marcados "a rever" com o usuário antes de começar.
- **Abertura animada** sobre de onde a Bia tirou a ideia e o desejo da estrela: etapa **2d**, entre as avaliações e os pontos, com roteiro sugerido de 5 cenas (decisões em aberto lá). Vira o prólogo do Modo História.
- **"Michelzão":** é o nome do guia, que era "Guia Garfo de Ouro" na etapa 6. Como o Terraço Suíça, é uma brincadeira com o nome real, com estrela e plaquinha desenhadas por nós, sem logo nem arte do guia de verdade.
- Na revisão, saiu da etapa 3 a trava "mesa a mais não dá lucro", já resolvida na v7.4.1.

---

## 22/10/2026 — Usuário: decoração por nível e o Joca
**Origem:** mensagem do usuário, logo depois da v7.7 (antes de publicar):

> "E decoração, plantas, essas coisas, né? Decoraçãozinha da casa da Bia, lá da garagem da Bia, né? Nível 1. Pode ser só a espada de São Jorge, né? As plantinhas assim, mais simplinhas, né? No nível 2 pode ter de planta na decoração, talvez uma... violeta. Não sei, alguma planta que seja um pouquinho maior, um pouquinho mais bonita, né? E nível 3, coisas mais rebuscadas, né? Aí pode ser, sei lá, uma tulipa ou uma flor mais rebuscada que você saiba, que eu não conheço tantas. E nível 4, flores muito belas e arranjos bonitos, tipo ikebana, essas coisas assim. E mais uma vez, o que não for para usar nesse nível 1 agora, anota nas ideias para o nível 2. E 3 e 4.
> Ideias para implementar a partir do nível 2 ou 3. É possibilidade de contratar um segundo ajudante. Joca."

**Destino:**

| Nível | Decoração | Destino |
|---|---|---|
| 1, Garagem | espada-de-são-jorge, plantinhas simples | **v7.7, feito** (entrou na mesma versão, que ainda não tinha sido publicada): no vaso de barro e numa lata de tinta reaproveitada |
| 2, área industrial | planta um pouco maior e mais bonita: violetas (sugestões: antúrio, samambaia pendurada) | etapa 3 do `docs/PLANO.md` ("Decoração da calçada por nível", nas Ideias guardadas) |
| 3, Avenida Brasil | flores mais rebuscadas: tulipas (sugestões: orquídeas, copos-de-leite) | etapa 3 (idem) |
| 4, Terraço Suíça | flores muito belas e arranjos: ikebana (sugestão: arranjos de orquídeas) | etapa 4 (idem) |

- **Joca, o 2º ajudante** (do nível 2 ou 3 em diante): guardado no `docs/PLANO.md` (etapa 3, "2º garçom", e nas Ideias guardadas, "Mais funcionários"), com as decisões em aberto (tarefas, salário, níveis, visual).

---

## 22/10/2026 — Usuário: a espera lá fora com a cara de cada nível
**Origem:** mensagem do usuário, depois da v7.6:

> "Eu percebi algumas coisas na fila de espera, que agora tá na tela grande, né, lá de fora, que a estética da fila de espera de fora tem que ser similar aos níveis dos restaurantes, né? Por exemplo, nível 1 não pode ter nada. Tem que ser o lado de fora, a fila de espera, servindo o copo d'água da torneira, sabe? E aí o próximo nível, que tem o jarra de suco, o próximo nível tem... águas saborizadas diferentes, e o nível maior é coquetelaria lá de fora, sabe? Acho que é isso. E também os banquinhos lá de fora, né? É de pé no primeiro, no segundo pode ter esses cadeirinha de plástico, ou banquinho de madeira, assim, né? Essa coisinha assim. No terceiro já põe sofás. E no quarto coloca poltronas individuais e coisa assim. É isso. O que não for para aplicar agora, que a gente só está mexendo no nível 1, guarde nas ideias e propostas para a próxima."

Respostas às dúvidas da sessão (as sugestões aceitas): Torneira: "Melhoria barata (Recomendado)", R$ 80 na lojinha, com R$ 100 de volta para quem já tinha a máquina · Pedido: "Pede no balão (Recomendado)", sem tablet, e a Bia enche os copos na hora (~1 s).

**Destino:**

| Nível | Assento | Bebida da espera | Destino |
|---|---|---|---|
| 1, Garagem | de pé | copo d'água da torneira | **v7.7, feito** (`docs/spec-v7.7.md`): faixa pintada no chão; a Máquina de suco virou a Água da torneira (de graça, R$ 80) |
| 2, área industrial | cadeirinha de plástico ou banquinho de madeira | jarra de suco | etapa 3 do `docs/PLANO.md` (guardado em "Espera lá fora por nível", nas Ideias guardadas) |
| 3, Avenida Brasil | sofás | águas saborizadas diferentes | etapa 3 (idem) |
| 4, Terraço Suíça | poltronas individuais | coquetelaria lá fora | etapa 4 (idem) |

---

## 21/10/2026 — Usuário: ambiente de cada nível do salão
**Origem:** mensagem do usuário, depois da v7.4.4:

> para nivel 1 são esses aí e anote nas propostas o que será para os próximos níveis:
> nivel 2: 3 televisores com playlist de sertanejo versão com anúncios reduz em 10% a perda de paciência, versão sem anúncios com custo de 20 reais por dia com redução de 15% da perda de paciencia
> nível 3: couvert artístico como já conhecemos
> nível 4: Couvert com quarteto de cordas ou pianista, ambos reduzindo em 20%, mas pianista adiciona em luxo do ambiente também e tem custo de manutenção do piano também. guarde nas ideias

**Destino** (guardado nas Ideias do `docs/PLANO.md`, item "Ambiente por nível do salão", e citado nas etapas 3 e 4):

| Nível | Ponto | Ambiente | Paciência nas mesas | Custo |
|---|---|---|---|---|
| 1 | Garagem da mãe da Bia | TV de tubo na Rede Esfera e som na rádio Velha Brasil FM (**feito na v7.4.4**) | 5% cada (10% os dois) | luz: R$ 15 e R$ 10/dia |
| 2 | Lanchonete na área industrial | 3 televisores com playlist de sertanejo, **com anúncios** | 10% | a luz (valor a definir) |
| 2 | | a mesma playlist **sem anúncios** | 15% | R$ 20/dia mais a luz |
| 3 | Restaurante na Avenida Brasil | couvert artístico como o de hoje (músico; taxa opcional de R$ 3 por pessoa, que corta o efeito à metade) | 20% | R$ 80/dia |
| 4 | Terraço Suíça | couvert com **quarteto de cordas** | 20% | diária a definir |
| 4 | | couvert com **pianista**: soma ao **nível de luxo** do ambiente | 20% | diária a definir + manutenção diária do piano |

**Respostas do usuário às decisões em aberto** (21/10, na mesma conversa):
> são trocados, os bonus são perdidos ao avançar
> tem que incluir valor da luz também
> os custos do quarteto e pianista estão a definir, manutenção diária, não estádefinida pontuação do luxo ainda... deixar para o futuro

- **Ao mudar de ponto, o ambiente é trocado:** o do nível de baixo sai (a TV e o som da Garagem não vão para a área industrial), e os bônus dele se perdem. Cada ponto só tem o ambiente do seu nível.
- **Luz das TVs do nível 2:** as duas versões pagam a luz dos 3 televisores. A versão sem anúncios custa R$ 20/dia **mais** a luz. (Leitura da sessão: "incluir a luz também" = somar a luz aos R$ 20; se a ideia era R$ 20 já com a luz, é só ajustar na etapa 3.)
- **Nível 4:** a diária do quarteto e a do pianista ficam a definir; a manutenção do piano é **diária**; quanto o pianista soma ao nível de luxo fica para o futuro (o nível de luxo ainda não tem pontuação).
- Continua em aberto: se os efeitos de um mesmo nível se somam (TV e som somam desde a v7.4.4) e o valor da luz das TVs do nível 2.

---

## 21/10/2026 — Usuário: couvert só no nível 3; TV e som na Garagem
**Origem:** mensagem do usuário:

> couvert artístico é para o nível 3 só, para nível 1 é televisão passando Rede Esfera com redução de 5% de perda de paciência e sistema de som tocando rádio Velha Brasil FM, com redução de mais 5% de perda de paciencia, custo, pode deixar na aba equipe mesmo por enquanto, pra adicionar o custo de energia elétrica de manter eles ativados

**Destino:**
- **Feito na v7.4.4:** na Garagem (nível 1), a aba Equipe tem o card "TV e som": TV de tubo na Rede Esfera (5%, luz R$ 15/dia) e som na rádio Velha Brasil FM (mais 5%, luz R$ 10/dia), ligados e desligados à parte, com a luz na folha do dia. Os dois aparecem numa estante no canto do salão. Valores de luz escolhidos na sessão (com eles, o bot com a equipe completa lucra ~R$ 30 a mais por dia).
- **Couvert artístico:** só do nível 3 do salão (Restaurante na Avenida Brasil) em diante, que chega na etapa 3 do `docs/PLANO.md`; até lá some da lojinha e sai dos saves.
- **"Por enquanto" na aba Equipe:** quando houver um lugar para o ambiente (o nível de luxo, nas Ideias guardadas do plano), TV, som e couvert podem mudar de aba.

---

## 21/10/2026 — Usuário: níveis do salão são os pontos, Garagem da Bia, área de espera lá fora e nível de luxo
**Origem:** mensagem do usuário, respondendo à proposta do editor do salão:

> "O espaço viria de poder arrastar a tela para ver o lado de fora (futuro espaço para implementação estética também, mesinhas, toldo etc, que nos níveis maiores pode virar até um "foyer"/antessala com amenities etc)
> nivel 4 só com 30 lugares, o nível do salão é o mudar-se para regiões mais nobres (mais caras para o aluguel), aliás, o preço do aluguel do salão deve constar nos custos fixos a se ponderar todo dia (menos nivel 1 de salão, que será, futuramente, a garagem da casa da bia).
> * nivel 1: Garagem da Bia e de seu tio Tonhão (a justificativa de ser gratuito no nível 1 é ele ser da família, cozinheiro aposentado que topa voltar à ativa para apoiar a sobrinha em seu sonho)
> * nível 2: Lanchonete na área industrial
> * Nível 3: Restaurante na avenida Brasil
> * Nível 4: Terraço Suíça (piadinha com terraço itália)
> uma das implementações futuras vai ser o nível de luxo, que sobre de 0 a 5, com um somatório dos atributos decorativos + localização da lanchonete + impacto da mídia + avaliação de críticos surpresa + outras coisas a serem ponderadas. a lógica será parecida com o sistema de level up do Kratos no God of War ragnarok, mas isso é bem para frente, depois de tudo que já está na fila"

E, nas perguntas sobre como organizar o plano, o usuário escolheu "1d editor + Garagem; etapas 3 e 4 = pontos" e respondeu sobre a tela:

> "O salão fica mais largo que a tela: arrasta-se o fundo para ver a calçada, o HUD fica fixo, e uma setinha na borda avisa quando uma cadeira de fora precisa de atenção. As mesas de fora não contam nos lugares e enquanto estão fora as pessoas só esperam e tomam suco que solicitam no totem para a bia só ter que levar para entregar."

**Para onde foi (`docs/PLANO.md`):**
- **Etapa 1d** (v7.4): editor do salão, **Garagem da Bia e do tio Tonhão** (nível 1, sem aluguel, 16 lugares), arrastar a tela para ver a calçada (também durante o dia, com o HUD fixo e a setinha na borda) e a **área de espera lá fora** (cadeiras que não contam nos lugares, totem de suco, a Bia só entrega).
- **Etapa 3** (v9): Lanchonete na área industrial (nível 2, 20 lugares) e Restaurante na Avenida Brasil (nível 3, ~26 lugares), com aluguel nas contas fixas do dia. Substitui o "Centro".
- **Etapa 4** (v10): Terraço Suíça (nível 4, 30 lugares) com os VIPs exigentes e a antessala. Substitui a "área nobre".
- **Etapa 5:** a história começa na garagem, e o Tonhão é tio da Bia.
- **Nível de luxo** (0 a 5): em "Ideias guardadas", bem para frente. A referência de progressão (God of War Ragnarök) fica só nos docs, não na interface (regra do `CLAUDE.md`).

---

## 15/10/2026 — Renan e Arthur (WhatsApp): escassez de recursos
**Quem:** Renan Martorelli e Arthur (o usuário). Conversa de 15/10:

> [15/10, 08:14] Renan Martorelli: Pro balanceamento, estou no dia 5 e eu tenho dinheiro de sobra pra fazer tudo, tem que ter uma sensação de escassez de recursos
> [15/10, 10:23] Arthur: Senti isso TBM, mas estou com dificuldade de fazer essa limitação, talvez eu suba o preço das coisas e diminua o preço dos produtos, fica um pouco fora da realidade, ou adicione custos survival tipo iluminação e manutenções do espaço, ou até a opção de alugar espaços maiores com mais mesas e mais funcionários
> [15/10, 10:25] Arthur: Acho que tem que rolar um esquema de visibilidade externa etc
> [15/10, 10:25] Arthur: Gastar com divulgação, espaço etc
> [15/10, 10:26] Arthur: Alugar em área nobre preço alto de aluguel, preço maior de produtos, mais pessoas vips exigentes que entram e pedem pratos especiais
> [15/10, 10:26] Arthur: Divulgar nas redes aumenta chegada de gente, não divulgar diminui a entrada de pessoas, risco de não ter clientes no dia
> [15/10, 10:27] Arthur: Talvez adicionar esse management ajude a dar vazão para o dinheiro
> [15/10, 10:28] Arthur: Aí vai faltar o modo história, talvez o sonho da Bia de ter um restaurante estrela Michelin mas começa do zero, num universo paralelo em que meritocracia é possível

**Para onde foi cada ideia:**

| Ideia | Destino |
|---|---|
| Escassez de recursos | v7, feita: meta em lucro; o bot chega ao dia 5 com R$ 1.319 em vez de R$ 3.410 |
| Subir preço das coisas / baixar preço dos produtos | Descartada pelo próprio Arthur ("fora da realidade"). Ficou guardada como "cardápio com preço escolhido" |
| Iluminação (contas do espaço) | v7, feita: contas do dia, com aluguel, luz e gás por mesa e por lugar |
| Manutenção do espaço | Etapa 2 (manutenção e imprevistos) |
| Divulgação; sem divulgar vem menos gente | v7, feita: boca a boca, panfletos e redes sociais |
| Alugar espaço maior, área nobre | Etapas 3 (Centro) e 4 (área nobre) |
| VIPs exigentes com pratos especiais | Etapa 4 |
| Modo história: o sonho da Bia, do zero até a estrela | Etapas 5 e 6, com um guia gastronômico inventado no lugar do "Michelin" (marca real) |
| "Universo paralelo em que meritocracia é possível" | Etapa 5: o tom da abertura fica para o usuário decidir |
