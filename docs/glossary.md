---
title: Glossário
scope: Termos musicais e do projeto, com a grafia usada na UI (pt-BR) e o nome no código
read_when: Dúvida de significado, de grafia em pt-BR ou de qual símbolo do código corresponde ao termo
last_verified: 2026-12-19
---

# Glossário

| Termo (pt-BR) | Significado | No código |
|---|---|---|
| Tônica | Nota de partida/referência de uma escala (o "tom") | `ScaleStateService.key`, intervalo `T` |
| Tom / tonalidade | Tônica escolhida pelo usuário | `key`, `ALL_KEYS` |
| Escala | Conjunto de notas a partir da tônica (Maior, Pentatônica, Penta Blues) | `scaleSelected`: `major` / `penta` / `penta_blues` |
| Shape | Desenho de uma escala em uma região do braço (diagrama de um trecho do braço com trastes, cordas e notas) | classe `Shape`, `<app-shape>` |
| CAGED | Sistema de posições do braço baseado nos formatos de acorde C-A-G-E-D; dá nome à classe que gera os shapes. A aula 25 explica o sistema (cinco formas encadeadas) | `CAGED` em `entities/scale/model/caged.model.ts` (shapes); `CagedService` (aula) |
| Penta / Pentatônica | Escala de 5 notas; no projeto, a maior pentatônica (base C: C D E G A) | `penta` |
| Penta Blues | Pentatônica com a nota extra "blue" (3ª menor sobre a pentatônica maior; blues maior) | `penta_blues` |
| Oitava | Mesma nota em registro mais agudo/grave (12 semitons = casa 12 na mesma corda) | `FretboardShortcutsService` |
| Atalho (no braço) | Regra para achar a mesma nota em outra corda/casa (casas 12, 5, 7; oitavas), válida na afinação padrão | `FretboardShortcutsService` |
| Semitom / tom | Menor distância entre notas (1 casa) / dois semitons | `semitoneDistance` |
| Intervalo | Distância entre duas notas; símbolos `T 2m 2M 3m 3M 4J TT 5J 6m 6M 7m 7M` | `INTERVAL_NAMES`, `INTERVALS_LIST` |
| Intervalos nos acordes | Exercício de achar a tônica, a terça ou a quinta no desenho CAGED de um acorde | `features/chord-quiz`, rota `/intervalos-nos-acordes` |
| Treino de ouvido | Exercício de reconhecer intervalos só pelo som (duas notas em sequência, da grave para a aguda) | `features/interval-quiz`, rota `/treino-de-ouvido` |
| Bemol / sustenido (acidentes) | ♭ abaixa / ♯ sobe a nota um semitom | `Db`, `F#` |
| Enarmonia | Mesma altura com nomes diferentes (C# = Db) | `spellMajorDegree`, `FLAT_KEYS` |
| Cifra americana | Notas por letra: C D E F G A B | notação interna |
| Solfejo / notação latina | Dó Ré Mi Fá Sol Lá Si | (só citado na aula "Notas naturais" e no modal de ajuda) |
| Traste | Barra metálica no braço | — (aula "O braço: trastes e casas") |
| Casa | Espaço entre dois trastes (e por onde se conta a posição no braço) | `fret`, `frets` |
| Corda solta | Corda tocada sem pisar em casa nenhuma (casa 0) | `minFret = 0` |
| Cordas 1ª–6ª | Numeradas da mais **aguda** (1ª, "e") à mais **grave** (6ª, "E") | `GUITAR_STRINGS` |
| Mão dominante (destro/canhoto) | Define o espelhamento dos diagramas | `dominantHand`: `right_handed` / `left_handed` |
| Aula / trilha | Conteúdo de leitura (seção Leituras) / lista ordenada de aulas de uma categoria | `LessonsService` |
| Categoria (de aulas) | Agrupamento de aulas escolhido em Leituras (hoje "O instrumento" e "Teoria musical") | `LessonGroup`, `LessonsService.groups` |
| Seção | Bloco de conteúdo didático reutilizável (`*-section`) | `entities/*/ui/*-section` |
| Sessão | Página de estudo (Shapes, Notas no braço, Metrônomo…) dentro de `ToolsLayout` | rotas filhas de `ToolsLayoutComponent` |
| BPM | Batidas por minuto (andamento) | `MetronomeService.bpm` |
| Compasso | Quantidade de pulsos por ciclo (2–7 no app) | `beatsPerMeasure` |
| XP / nível | Pontos ganhos por acerto em quiz / faixa de progresso calculada a partir do total | `XpService`, `levelProgress` |
| Tap tempo | Definir BPM tocando no ritmo | `MetronomeService.tap()` |
| Dialog / modal de ajuda | Janela nativa `<dialog>` com explicação rápida e link para a aula | `app-help-modal`, `*-help-modal` |
| Ciclo das quintas | Círculo das 12 tonalidades em ordem de quinta justa (7 semitons), no sentido horário a partir de C | `CycleService.fifths()` |
| Ciclo das quartas | O mesmo círculo lido no sentido anti-horário: quarta justa (5 semitons) a cada passo | `CycleService.fourths()` |
| Armadura de clave | Sustenidos ou bemóis fixos de uma tonalidade (+1 por passo no círculo) | `CycleKey.signatures` |
| Relativa menor | Tonalidade menor com as mesmas notas do tom maior; começa 3 semitons abaixo da tônica (C ↔ Am) | `CycleKey.minors` |
| Acorde | Três ou mais notas tocadas ao mesmo tempo | `ChordService.notes()` |
| Tríade | Acorde de 3 notas: 1ª, 3ª e 5ª de uma escala maior (ou equivalente), empilhadas em terças | `ChordService` |
| Terça maior / menor | Nota 4 / 3 semitons acima da tônica; decide se o acorde é maior ou menor | `ChordTone.semitones` |
| Tipo de acorde (fórmula) | Receita de graus que vale para qualquer tônica (maior `1 3 5`, menor `1 ♭3 5`, `7`, `maj7`…) | `ChordType`, `ChordService.types()` |
| Power chord | Acorde só com tônica e quinta (cifra `5`), sem terça | `ChordTypeId` `power` |
| Grau | Posição de uma nota na escala (1º, 2º… 7º) e, por extensão, do acorde construído sobre ela; escrito em numeral romano (I, ii, V…) | `FieldDegree.degree`, `.roman` |
| Campo harmônico | Os 7 acordes que nascem de uma escala maior, um por grau (em C: C Dm Em F G Am Bdim) | `ChordService.harmonicField()` |
| Função harmônica | Papel do acorde no tom: tônica (repouso), subdominante (afastamento) ou dominante (tensão) | `HarmonicFunction` |
| Dominante / subdominante | Acordes do 5º grau (uma quinta acima da tônica) e do 4º grau (uma quinta abaixo, ou uma quarta acima) | `FieldDegree.function` |
| Progressão | Sequência de acordes, em geral escrita em graus para valer em qualquer tom (I–V–vi–IV) | `ChordService.progression()` |
| Trítono | Intervalo de 6 semitons (3 tons); forma a tensão do acorde dominante com sétima | — (aula "Campo harmônico e funções") |
