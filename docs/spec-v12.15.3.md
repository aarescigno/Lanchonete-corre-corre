# v12.15.3 — A estrela no menu da Equipe e o banquinho do trio (etapa 28)

**Situação:** entregue em 30/12
**Origem:** a conferência da v12.15.2 na tela e o pedido do usuário de 30/12 ("Mostrar o banquinho") e "a estrelinha quero nesse menu aqui" (o menu da Equipe na lojinha).

## Objetivo
Quem chegou ao máximo se vê já no menu da Equipe, e os músicos de cordas aparecem sentados.

## Fora do escopo
- O pianista (já lê como sentado) e o músico do couvert.
- As falas pelo estado do jogo: v12.15.4.

## Regras (decisões tomadas)
- No `drawTrio`, o assento tem meia largura `TRIO_BANCO` 19 (era 12; o quadril tem 13) e 5,5 de altura, cor `#8A5A34`; os pés saem de x ±13 para ±17.
- No menu da Equipe da lojinha (`shopCartoes`), a mesma ★ da ficha ao lado do nome, pela mesma regra (`fichaNoMax`, v12.15.2). A do Manual continua.
- **Modo dev / Manual / Save:** nada muda.
- **Texto da lista de Versões:** "A estrela de quem chegou ao máximo aparece também no menu da Equipe, na lojinha. E os três músicos de cordas agora aparecem sentados no banquinho."

## Critérios de aceite
- **CA1** O assento do trio passa do quadril dos dois lados → `smoke147`
- **CA2** O banquinho se vê → captura recortada do trio, conferida e apagada
- **CA3** No menu da Equipe, quem está no máximo tem a estrela, e um nível abaixo não → `smoke147`

## Testes
- Novo: `smoke147`. Muda: `smoke86` (63 linhas nas Versões).

## Decisões em aberto
Nenhuma.

## Desvios
Nenhum.

**Modelo:** Sonnet, esforço médio (pequeno, feito na própria sessão)
