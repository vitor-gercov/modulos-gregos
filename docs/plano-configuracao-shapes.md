---
title: Plano para simplificar as configurações de "Intervalos nos acordes"
scope: Deixar só a escolha de shapes nas configurações do exercício.
read_when: Implementar ou revisar essa simplificação
last_verified: 2026-12-24
---

# Plano: só shapes nas configurações

Processo: um passo por vez, com aprovação do dono (ver [`../AGENTS.md`](../AGENTS.md#refinamentos-passo-a-passo-com-aprovação)).

## Pedido (dono, 2026-12-24)

O modal de configurações fica apenas com a seleção dos shapes C, A, Am, G, E, Em, D e Dm, sem nenhuma outra configuração.

## Escolhas propostas (a validar)

- Cada shape é o acorde aberto de mesmo nome (os oito do "Cheat sheet"), sem transposição para outros tons.
- Os três graus (tônica, terça e quinta) são sempre sorteados.
- O diagrama não mostra número de casa: o que se decora é o desenho, não o lugar no braço.
- Padrão: os oito shapes marcados. Sem nenhum marcado, não dá para começar.
- A sessão continua com 10 perguntas; com poucos shapes, as perguntas se repetem.

## Passos

Um passo só, porque modelo, tela e testes precisam mudar juntos para o projeto compilar.

| # | Passo | Arquivos | Situação |
|---|---|---|---|
| 1 | Trocar as escolhas por uma lista de shapes abertos | `features/chord-quiz/` (modelo, serviços, modal, tela, testes), textos do material de apoio que citem as opções, `docs/business-rules.md` (RN-ACD-01, 04, 08) | ✅ aprovado |
