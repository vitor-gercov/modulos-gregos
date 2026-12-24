---
title: Plano do sistema de níveis e XP
scope: Regras decididas, passos da implementação e situação de cada um.
read_when: Implementar ou revisar o sistema de níveis e XP
last_verified: 2026-12-24
---

# Plano: níveis e XP

Processo: um passo por vez, com aprovação do dono (ver [`../AGENTS.md`](../AGENTS.md#refinamentos-passo-a-passo-com-aprovação)).

## Regras (dono, 2026-12-24)

- XP vem só de acertos nos quizzes: 1 acerto = 1 XP.
- Os primeiros níveis pedem 100 XP para passar; a cada 10 níveis o custo sobe 10 XP.
- O XP só mostra progresso: não desbloqueia nada.
- Ao final de cada sessão: progresso, nível atual e aviso quando a pessoa passa de nível.

| Do nível | XP para passar |
|---|---|
| 1 ao 10 | 100 |
| 11 ao 20 | 110 |
| 21 ao 30 | 120 |

## Escolhas propostas (a validar)

- A pessoa começa no nível 1, com 0 XP.
- Contam "Notas no braço", "Treino de ouvido" e "Intervalos nos acordes" (neste, 1 XP por pergunta certa). O mini-quiz das aulas não conta.
- O XP é salvo a cada acerto: sair no meio da sessão não perde o que já foi ganho.
- Salvo no `localStorage` (chave `xp`), só o total; o nível é calculado.

## Passos

Situação: ✅ feito, aguardando revisão ou aprovado · ⬜ não começado.

| # | Passo | Arquivos principais | Situação |
|---|---|---|---|
| 1 | Regras de nível e XP salvo, com testes (sem mudança visível) | `shared/lib/` | ✅ commitado |
| 2 | Os três quizzes somam XP; o resultado mostra nível, barra de progresso e XP ganho | `features/{note,interval,chord}-quiz/`, `shared/ui/quiz/` | ✅ commitado |
| 3 | Aviso de subida de nível no resultado | `shared/ui/quiz/` | ✅ commitado |
