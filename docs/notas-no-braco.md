---
title: Sessão "Notas no braço" (quiz)
scope: UX, estrutura de arquivos e evoluções futuras do quiz. As regras numeradas estão em business-rules.md (RN-QZ-01…08).
read_when: Trabalhar em src/features/note-quiz ou src/pages/fretboard-notes
sources: [src/features/note-quiz/model/note-quiz.service.spec.ts, src/features/note-quiz/model/note-quiz-record.service.ts, src/features/note-quiz/ui/record-badge/record-badge.component.ts, src/entities/theory/ui/fretboard-position/fretboard-position.component.ts, src/pages/fretboard-notes/ui/fretboard-notes-cheat-sheet-modal/fretboard-notes-cheat-sheet-modal.component.ts, src/pages/fretboard-notes/ui/fretboard-notes-help-modal/fretboard-notes-help-modal.component.ts, src/pages/fretboard-notes/ui/fretboard-notes-find-notes-modal/fretboard-notes-find-notes-modal.component.ts, src/features/note-quiz/model/note-quiz-setup.service.ts, src/features/note-quiz/ui/note-quiz-settings-modal/note-quiz-settings-modal.component.ts, src/features/note-quiz/model/note-quiz.service.ts, src/features/note-quiz/model/note-quiz.model.ts, src/features/note-quiz/ui/note-quiz.component.ts, src/pages/fretboard-notes/ui/fretboard-notes-page.component.ts]
last_verified: 2026-12-17
---

# Sessão "Notas no braço"

Quiz para memorizar a posição das notas no braço da guitarra, inspirado no formato do Duolingo
(aulas curtas, feedback imediato, resultado no final).

Rota: `/notas-no-braco` · Página: `src/pages/fretboard-notes` · Feature: `src/features/note-quiz`

## Como funciona hoje

Regras formais: [business-rules.md](business-rules.md#quiz-notas-no-braço-rn-qz). Só a configuração de tipos de pergunta, cordas e casas (RN-QZ-09) e o recorde de tempo médio (RN-QZ-13) são persistidos; o histórico de sessões não (RN-QZ-08).

1. **Configuração:** a engrenagem no canto do cabeçalho abre o modal "Configurações" (RN-QZ-14), onde o usuário escolhe os tipos de pergunta (RN-QZ-15: descobrir a nota e/ou a posição) e quais cordas e quais casas (0–12, uma a uma) treinar; inicialmente só a 6ª corda e todas as casas vêm
   marcadas (ou a última escolha salva) e é preciso manter ao menos uma de cada. Cada grupo tem "Selecionar todas"/"Limpar". Só aparecem as cordas da preferência
   "Quantidade de cordas" (4, 5 ou 6), com a mesma regra dos Shapes (`GUITAR_STRINGS.slice(-N)`). A tela inicial só tem o botão "Começar".
2. **Numeração:** as cordas são numeradas da mais aguda (1ª) à mais grave, conforme a quantidade
   de cordas em uso. Exemplo com 4 cordas: 1ª = G, 2ª = D, 3ª = A, 4ª = E. Internamente cada corda
   tem um `id` fixo (a numeração original da guitarra) para a seleção não se perder ao mudar a preferência.
3. **Perguntas:** exibidas de forma enxuta ("Corda 4, casa 5"), com um braço de apoio que marca a posição com "?" (a nota aparece na marcação depois de responder, RN-QZ-12). São 10 por sessão, sem repetir a mesma posição (corda + casa), apenas nas cordas e casas
   escolhidas (casa 0 = corda solta).
4. **Opções:** as 12 notas, com acidentes equivalentes na mesma opção (`C#/Db`). Nas perguntas de posição ("Onde fica a nota A na corda 6?", RN-QZ-15) não há opções: o usuário toca a casa no braço, qualquer casa com a nota acerta, e o braço mostra as casas certas depois da resposta.
5. **Resposta:** o acerto é registrado, assim como o tempo desde a exibição da pergunta até o clique.
   O feedback (certo/errado e a resposta correta) aparece na hora, sem mostrar o tempo, e o botão
   "Continuar" avança. O título da página e o botão de ajuda "Como treinar" (modal com a explicação da configuração e a dica de prática, RN-QZ-11) somem durante as perguntas e no resultado (só aparecem na configuração), e um botão X ao lado da barra de progresso encerra a sessão e volta ao início.
6. **Resultado:** o Plick comemorando (`plick-celebrating.svg`) aparece logo abaixo do título "Sessão concluída!", em qualquer pontuação; quando o usuário bate o recorde pessoal, ele é trocado pelo Plick com o troféu (`plick-cool-trophy.svg`). Em seguida, acertos (ex.: 8/10), tempo médio de resposta em segundos e lista dos erros. Se a sessão foi feita com todas as cordas e casas habilitadas e os dois tipos de pergunta marcados (easter egg do modal, RN-QZ-14), foi sem erros e o tempo médio bateu o recorde salvo, aparece o selo "Novo recorde!" parabenizando o usuário (RN-QZ-13). Com 100% de acertos, a contagem de acertos fica dourada e reluzente; ao bater o recorde, o tempo médio também.

## Estrutura

| Arquivo | Responsabilidade |
| --- | --- |
| `features/note-quiz/model/note-quiz.model.ts` | Tipos (`QuizString`, `QuizQuestion`, `QuizAnswer`, `NoteOption`, `QuizSummary`) |
| `features/note-quiz/model/note-quiz.service.ts` | `NoteQuizService`: cordas (`stringsFor`), casas (`allFrets`), notas por casa (`noteAt`), casas de uma nota (`fretsOfNote`), opções de resposta, sorteio de perguntas (`generateQuestions(strings, frets, total, kinds)`), avaliação (`evaluate`, `evaluatePosition`) e resumo (`summarize`); spec em `note-quiz.service.spec.ts` |
| `features/note-quiz/model/note-quiz-setup.service.ts` | `NoteQuizSetupService`: signals de cordas/casas escolhidas e dos tipos de pergunta (`selectedKinds`), lógica de seleção (`toggle*`, `canStart`) e persistência em `localStorage` (`note-quiz-setup`) |
| `features/note-quiz/ui/note-quiz-settings-modal/*` | `NoteQuizSettingsModalComponent`: modal da engrenagem com os tipos de pergunta, as cordas e as casas (RN-QZ-14, RN-QZ-15) |
| `features/note-quiz/model/note-quiz-record.service.ts` | `NoteQuizRecordService`: recorde de tempo médio com persistência em `localStorage` (`note-quiz-record`) e `submit` da sessão |
| `features/note-quiz/ui/record-badge/*` | `RecordBadgeComponent`: selo "Novo recorde!" da tela de resultado |
| `features/note-quiz/ui/note-quiz.component.*` | Estado da sessão em andamento (signals, cronômetro) e interface das 3 fases: configuração, perguntas, resultado |
| `pages/fretboard-notes/ui/*` | Página que hospeda o quiz e o botão de ajuda |
| `pages/fretboard-notes/ui/fretboard-notes-help-modal/*` | Modal "Como treinar": descrição + `app-string-by-string-practice-section` |
| `pages/fretboard-notes/ui/fretboard-notes-find-notes-modal/*` | Modal "Como achar as notas": as seções da categoria "Se achando no braço" (`entities/theory/ui`) + link "Ver as aulas"; `app-find-any-note-section` sem o link do quiz |
| `pages/fretboard-notes/ui/fretboard-notes-cheat-sheet-modal/*` | Modal "Cheat sheet": reaproveita `app-fretboard-map-section` (mapa das notas, casas 0–12) |
| `entities/theory/ui/fretboard-position/*` | Braço de apoio com uma posição marcada ("?" até revelar a nota) ou, no modo `pickable`, com as casas de uma corda tocáveis e `marks` de acerto/erro; reutilizável em outros exercícios |
| `entities/theory/ui/string-by-string-practice-section/*` | Dica de prática (uma corda por vez, da 6ª à 1ª); reutilizável nas aulas |

## Evoluções futuras

Ideias já discutidas, ainda não implementadas, em ordem sugerida de prioridade.

1. **Histórico.** O recorde de tempo médio já existe (RN-QZ-13). Falta salvar as sessões no `localStorage`
   para mostrar a evolução do tempo médio e, opcionalmente, uma sequência de dias treinados.
   Guardar o recorde por conjunto de cordas treinado.
2. **Prática dos erros.** No fim da sessão, oferecer repetir só as posições erradas, ou dar mais peso
   a elas nas próximas sessões (repetição espaçada simples).
3. **Dificuldade configurável.** Atalhos de intervalo de casas (ex.: 0–5, 1–12) sobre a seleção
   individual já existente e/ou número de perguntas por sessão; modo desafio com tempo limite por pergunta.
4. **Atalhos de teclado.** Responder com as teclas C, D, E, F, G, A, B (com Shift para sustenido) e
   Enter para continuar, para ganhar velocidade no desktop.
5. **Notação.** Permitir escolher entre notação cifrada (C, D, E), solfejo (Dó, Ré, Mi) ou ambas
   nos botões, como preferência do usuário.
6. **Acessibilidade e mobile.** As casas tocáveis do tipo posição são estreitas em telas pequenas (~20 px de largura em 375 px): avaliar. Revisar o foco após cada resposta (levar o foco ao botão "Continuar")
   e o tamanho dos botões de nota em telas pequenas.
7. **Testes.** `generateQuestions` e `evaluatePosition` já têm spec; falta cobrir
   `stringsFor` (numeração com 4, 5 e 6 cordas) e o cálculo de acertos/tempo médio.
