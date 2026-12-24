---
title: Plano de implementação de "Intervalos nos acordes"
scope: Passos da implementação e situação de cada um. O desenho do exercício está em ideias-exercicios.md.
read_when: Continuar a implementação do exercício ou revisar um passo
last_verified: 2026-12-24
---

# Plano: Intervalos nos acordes

Processo: um passo por vez, com aprovação do dono (ver [`../AGENTS.md`](../AGENTS.md#refinamentos-passo-a-passo-com-aprovação)). Desenho do exercício: [ideias-exercicios.md](ideias-exercicios.md).

Situação: ✅ feito, aguardando revisão ou aprovado · ⬜ não começado.

## Preparação (peças comuns, sem mudança visível)

| # | Passo | Situação |
|---|---|---|
| P1 | Testes do comportamento atual dos quizzes de notas e intervalos | ✅ commitado |
| P2 | Sorteio e resumo de sessão em `shared/lib` | ✅ commitado |
| P3 | Estado da sessão (`QuizSession`) em `shared/lib` | ✅ commitado |
| P4 | Progresso, barra de resposta e resultado em `shared/ui/quiz` | ✅ commitado |
| P5 | Player de guitarra em `shared/lib`, usado pelo treino de ouvido | ✅ commitado |

## Exercício

| # | Passo | Arquivos principais | Situação |
|---|---|---|---|
| 1 | Formas CAGED em qualquer tom, maiores e menores | `entities/theory/{lib/caged.service,model/caged.model}.ts` | ✅ aprovado |
| 2 | Regras do quiz (sorteio, correção, escolhas salvas) | `features/chord-quiz/model/` | ✅ aprovado |
| 3 | Som do acorde | `features/chord-quiz/model/chord-audio.service.ts` (usa o player do P5) | ✅ aprovado; removido em 2026-12-24 a pedido do dono |
| 4 | Diagrama clicável | `entities/theory/ui/chord-shape-board/`, `shared/ui/neck/neck-notes.css`, `tokens.css` | ✅ aprovado |
| 5 | Tela do quiz e modal de configurações | `features/chord-quiz/ui/`, `shared/ui/quiz/` | ✅ aprovado |
| 6 | Página, rota e navegação | `pages/chord-intervals/`, `app.routes.ts`, `sections.const.ts` | ✅ aprovado |
| 7 | Revisão final da documentação e conferência em celular e desktop | `docs/`, `AGENTS.md`, `README.md` | ✅ aprovado |

## Depois

- Migrar o mini-quiz das aulas para as peças comuns, onde servirem.
- Repetir os erros, modo inverso e cronômetro.
- **Recordes:** fora deste plano. Os recordes do site foram removidos depois (ver [plano-remover-recordes.md](plano-remover-recordes.md)).

## Decisões adotadas nos passos 2 a 6

- Padrão de acordes C, G, D, A e E (só C gera 2 perguntas diferentes com as formas E e A).
- Sempre 6 cordas neste exercício; só o modo canhoto é respeitado.
- Formas menores de C e G mantêm todas as notas (ocupam 5 colunas e vão até a casa 15).
- Sessão própria em `/intervalos-nos-acordes`.
- Grafia: Db, Eb, F#, Ab, Bb nos maiores; C#m, Ebm, F#m, G#m, Bbm nos menores.
