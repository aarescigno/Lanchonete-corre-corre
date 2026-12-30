# v12.15.4 — O atalho da Cami e o que falta no Luxo (etapa 29)

**Situação:** entregue em 30/12
**Origem:** o usuário em 30/12: "precisamos ter uma forma de delimitar quais das mesas Cami assume" e "no menu de luxo o que é necessário para atingir nivel 5?"; aprovado com "faça".

## Objetivo
Achar, na própria lojinha, onde escolher as mesas da Cami e o que ainda falta para o Luxo 5.

## Fora do escopo
- As falas pelo estado do jogo: v12.15.5.
- Aviso de Luxo nos outros pontos (o nível 5 não é possível neles).

## Regras (decisões tomadas)
- No cartão da Cami, do nível 3 em diante, o botão "Escolher as mesas" abre a seção Salão (`shopAbrir('salao')`).
- No `luxoQuadro`, só no Terraço e abaixo do Luxo 5: "Falta: " com os nomes das barras não cheias (`luxoFalta`). Na Fama, entre parênteses, "Redes sociais" (se não é a divulgação escolhida) e "nota no Gúgou" (se não vale os 3 pontos).
- Com o nível forçado no modo dev, sem aviso.
- **Modo dev / Manual / Save:** nada muda.
- **Texto da lista de Versões:** "No cartão da Cami, um botão leva ao Salão para escolher as mesas dela. No Terraço, o quadro do Luxo diz o que falta para o nível 5."

## Critérios de aceite
- **CA1** O botão aparece do nível 3 em diante e leva ao Salão → `smoke148`
- **CA2** O aviso cita o que falta na Fama → `smoke148`
- **CA3** Fora do Terraço, sem aviso → `smoke148`

## Testes
- Novo: `smoke148`. Muda: `smoke86` e `menu_fit.py` (64 linhas nas Versões).

## Decisões em aberto
Nenhuma.

## Desvios
Nenhum.

**Modelo:** Sonnet, esforço médio (pequeno, feito na própria sessão)
