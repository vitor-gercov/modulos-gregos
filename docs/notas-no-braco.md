---
title: Sessão "Notas no braço" (quiz)
scope: UX, estrutura de arquivos e evoluções futuras do quiz. As regras numeradas estão em business-rules.md (RN-QZ-01…08).
read_when: Trabalhar em src/features/note-quiz ou src/pages/fretboard-notes
sources: [src/features/note-quiz/model/note-quiz.service.ts, src/features/note-quiz/model/note-quiz.model.ts, src/features/note-quiz/ui/note-quiz.component.ts, src/pages/fretboard-notes/ui/fretboard-notes-page.component.ts]
last_verified: 2026-12-16
---

# Sessão "Notas no braço"

Quiz para memorizar a posição das notas no braço da guitarra, inspirado no formato do Duolingo
(lições curtas, feedback imediato, resultado no final).

Rota: `/notas-no-braco` · Página: `src/pages/fretboard-notes` · Feature: `src/features/note-quiz`

## Como funciona hoje

Regras formais: [business-rules.md](business-rules.md#quiz-notas-no-braço-rn-qz). Nada é persistido hoje (RN-QZ-08).

1. **Configuração:** o usuário escolhe quais cordas treinar. Só aparecem as cordas da preferência
   "Quantidade de cordas" (4, 5 ou 6), com a mesma regra dos Shapes (`GUITAR_STRINGS.slice(-N)`).
2. **Numeração:** as cordas são numeradas da mais aguda (1ª) à mais grave, conforme a quantidade
   de cordas em uso. Exemplo com 4 cordas: 1ª = G, 2ª = D, 3ª = A, 4ª = E. Internamente cada corda
   tem um `id` fixo (a numeração original da guitarra) para a seleção não se perder ao mudar a preferência.
3. **Perguntas:** exibidas de forma enxuta ("Corda 4, casa 5"). São 10 por sessão, sem repetir a mesma posição (corda + casa), casas de 0 a 12
   (casa 0 = corda solta).
4. **Opções:** as 12 notas, com acidentes equivalentes na mesma opção (`C#/Db`), mostrando também o solfejo.
5. **Resposta:** o acerto é registrado, assim como o tempo desde a exibição da pergunta até o clique.
   O feedback (certo/errado e a resposta correta) aparece na hora, sem mostrar o tempo, e o botão
   "Continuar" avança. O título da página some durante as perguntas, e um botão X ao lado da barra de progresso encerra a sessão e volta à seleção de cordas.
6. **Resultado:** acertos (ex.: 8/10), tempo médio de resposta em segundos e lista dos erros.

## Estrutura

| Arquivo | Responsabilidade |
| --- | --- |
| `features/note-quiz/model/note-quiz.model.ts` | Tipos (`QuizString`, `QuizQuestion`, `QuizAnswer`, `NoteOption`, `QuizSummary`) |
| `features/note-quiz/model/note-quiz.service.ts` | `NoteQuizService`: cordas (`stringsFor`), notas por casa (`noteAt`), opções de resposta, sorteio de perguntas (`generateQuestions`), avaliação (`evaluate`) e resumo (`summarize`) |
| `features/note-quiz/ui/note-quiz.component.*` | Estado da sessão em andamento (signals, cronômetro) e interface das 3 fases: configuração, perguntas, resultado |
| `pages/fretboard-notes/ui/*` | Página que hospeda o quiz |

## Evoluções futuras

Ideias já discutidas, ainda não implementadas, em ordem sugerida de prioridade.

1. **Histórico e recorde.** Salvar as sessões no `localStorage` (como já fazem o tema e as
   preferências globais). Mostrar melhor resultado, evolução do tempo médio
   e, opcionalmente, uma sequência de dias treinados. Guardar por conjunto de cordas treinado.
2. **Prática dos erros.** No fim da sessão, oferecer repetir só as posições erradas, ou dar mais peso
   a elas nas próximas sessões (repetição espaçada simples).
3. **Dificuldade configurável.** Limitar o intervalo de casas (ex.: 0–5, 1–12) e/ou número de
   perguntas por sessão; modo desafio com tempo limite por pergunta.
4. **Pergunta inversa.** "Onde fica o Sol na 3ª corda?", respondendo ao clicar num braço desenhado
   (reaproveitar a lógica de `fretboard-map-section`).
5. **Atalhos de teclado.** Responder com as teclas C, D, E, F, G, A, B (com Shift para sustenido) e
   Enter para continuar, para ganhar velocidade no desktop.
6. **Notação.** Permitir escolher entre notação cifrada (C, D, E), solfejo (Dó, Ré, Mi) ou ambas
   nos botões, como preferência do usuário.
7. **Acessibilidade e mobile.** Revisar o foco após cada resposta (levar o foco ao botão "Continuar")
   e o tamanho dos botões de nota em telas pequenas.
8. **Testes.** Cobrir `NoteQuizService.generateQuestions` (sem repetição, respeita as cordas escolhidas),
   `stringsFor` (numeração com 4, 5 e 6 cordas) e o cálculo de acertos/tempo médio.
