---
title: Plano de remoção dos recordes e do tempo médio de resposta
scope: Passos da remoção e situação de cada um. Preparação para o futuro sistema de níveis e XP.
read_when: Executar ou revisar a remoção dos recordes e do tempo médio
last_verified: 2026-12-24
---

# Plano: remover recordes e tempo médio de resposta

Processo: um passo por vez, com aprovação do dono (ver [`../AGENTS.md`](../AGENTS.md#refinamentos-passo-a-passo-com-aprovação)).

Motivo (dono, 2026-12-24): o recorde não incentivou como esperado. Vai entrar depois um sistema de níveis e XP (fora deste plano).

Situação: ✅ feito, aguardando revisão ou aprovado · ⬜ não começado.

| # | Passo | Arquivos principais | Situação |
|---|---|---|---|
| 1 | Remover os recordes: serviços de recorde, selo "Novo recorde!", cartão de "recordes desbloqueados", Plick com troféu, tempo dourado, textos de ajuda e descrições das rotas | `features/{note,interval}-quiz/`, `shared/ui/{record-badge,records-egg,quiz}/`, `pages/ear-training/`, `app/app.routes.ts`, `assets/images/plick/plick-cool-trophy.*`, testes e docs | ✅ commitado |
| 2 | Remover o tempo médio de resposta nos três quizzes: cartão no resultado e a medição de tempo | `shared/lib/{quiz-draw,quiz-session}.ts`, `shared/ui/quiz/`, `features/{note,interval,chord}-quiz/`, testes e docs | ✅ commitado |

## O que fica

- Contagem de acertos, dourada quando gabarita, e a lista "Para revisar".
- Configurações salvas dos quizzes e os jingles (inclusive o de resultado).
- As marcas antigas no `localStorage` (`note-quiz-record`, `interval-quiz-record`) ficam no navegador de quem já usou, sem ser lidas.
