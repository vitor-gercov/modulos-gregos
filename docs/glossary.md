---
title: Glossário
scope: Termos musicais e do projeto, com a grafia usada na UI (pt-BR) e o nome no código
read_when: Dúvida de significado, de grafia em pt-BR ou de qual símbolo do código corresponde ao termo
last_verified: 2026-12-16
---

# Glossário

| Termo (pt-BR) | Significado | No código |
|---|---|---|
| Tônica | Nota de partida/referência de uma escala (o "tom") | `ScaleStateService.key`, intervalo `T` |
| Tom / tonalidade | Tônica escolhida pelo usuário | `key`, `ALL_KEYS` |
| Escala | Conjunto de notas a partir da tônica (Maior, Pentatônica, Penta Blues) | `scaleSelected`: `major` / `penta` / `penta_blues` |
| Shape | Desenho de uma escala em uma região do braço (diagrama de um trecho do braço com trastes, cordas e notas) | classe `Shape`, `<app-shape>` |
| CAGED | Sistema de posições do braço baseado nos formatos de acorde C-A-G-E-D; dá nome à classe que gera os shapes | `CAGED` em `caged.model.ts` |
| Penta / Pentatônica | Escala de 5 notas; no projeto, a maior pentatônica (base C: C D E G A) | `penta` |
| Penta Blues | Pentatônica com nota extra "blue" | `penta_blues` (ver known-issues sobre qual blue note) |
| Semitom / tom | Menor distância entre notas (1 casa) / dois semitons | `semitoneDistance` |
| Intervalo | Distância entre duas notas; símbolos `T 2m 2M 3m 3M 4J TT 5J 6m 6M 7m 7M` | `INTERVAL_NAMES`, `INTERVALS_LIST` |
| Bemol / sustenido (acidentes) | ♭ abaixa / ♯ sobe a nota um semitom | `Db`, `F#` |
| Enarmonia | Mesma altura com nomes diferentes (C# = Db) | `ENHARMONIC_CORRECTIONS`, `FLAT_KEYS` |
| Cifra americana | Notas por letra: C D E F G A B | notação interna |
| Solfejo / notação latina | Dó Ré Mi Fá Sol Lá Si | `NOTE_TYPE_RELATIONS` (só citado na lição "Notas naturais" e no modal de ajuda) |
| Traste | Barra metálica no braço | — (lição "O braço: trastes e casas") |
| Casa | Espaço entre dois trastes (e por onde se conta a posição no braço) | `fret`, `frets` |
| Corda solta | Corda tocada sem pisar em casa nenhuma (casa 0) | `minFret = 0` |
| Cordas 1ª–6ª | Numeradas da mais **aguda** (1ª, "e") à mais **grave** (6ª, "E") | `GUITAR_STRINGS` |
| Mão dominante (destro/canhoto) | Define o espelhamento dos diagramas | `dominantHand`: `right_handed` / `left_handed` |
| Lição / trilha | Conteúdo de leitura para iniciantes / lista ordenada de lições | `LessonsService` |
| Seção | Bloco de conteúdo didático reutilizável (`*-section`) | `entities/*/ui/*-section` |
| Sessão | Página de estudo (Shapes, Notas no braço, Metrônomo…) dentro de `ToolsLayout` | rotas filhas de `ToolsLayoutComponent` |
| BPM | Batidas por minuto (andamento) | `MetronomeService.bpm` |
| Compasso | Quantidade de pulsos por ciclo (2–7 no app) | `beatsPerMeasure` |
| Tap tempo | Definir BPM tocando no ritmo | `MetronomeService.tap()` |
| Dialog / modal de ajuda | Janela nativa `<dialog>` com explicação rápida e link para a lição | `app-help-modal`, `*-help-modal` |
