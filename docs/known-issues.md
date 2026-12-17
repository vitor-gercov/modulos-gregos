---
title: Problemas conhecidos, dívidas e armadilhas
scope: O que parece errado mas é intencional, o que está de fato defasado e o que não deve ser "consertado" sem confirmar
read_when: Antes de remover código aparentemente morto, ao ver algo estranho, ou ao planejar refatoração
last_verified: 2026-12-17
---

# Problemas conhecidos

Ao resolver um item, **remova-o daqui**. Ao descobrir um novo, adicione com o arquivo de origem.

## Conteúdo / domínio

- **Penta Blues: nos shapes × na tabela das aulas.** Os shapes `penta_blues` (`caged.model.ts`) são os da pentatônica em C **mais `D#`** (nota entre D e E): em C, intervalos `T 2M 3m 3M 5J 6M`. Já `SCALE_INTERVALS` (`entities/theory/model/intervals.const.ts`, usado em `scale-intervals-section`) lista a Penta Blues como `T 3m 4J TT 5J 7m`, e `scale-concept-section` descreve a blue note como "trítono". **A confirmar com o dono** qual está certa; hoje conteúdo e shapes divergem.
- **Enarmonia incompleta:** só há correção explícita para `F#` (E#). Tons com bemóis/sustenidos duplos ou escalas novas podem gerar grafia incorreta (duas notas com o mesmo nome de letra). Revise ao adicionar escalas/tons.
- **Rótulo da escala:** o controle mostra "Penta" e `scaleLabel` mostra "Pentatônica" (RN-SHP-01).

## Código legado / morto

- `CicleOfFourths` (`cicle-of-fourths.model.ts`), `IntervalsModel` (`intervals.model.ts`), `INTERVALS`, `INTERVALS_STEPS` (`shared/config`) e os tipos `Intervals` **não são usados pela UI atual**. O ciclo das quartas é a base provável de uma futura sessão com shapes: não apague nem tome como referência de padrão sem confirmar com o dono. As aulas de ciclo (16 e 17) **não** usam este modelo: vêm de `CycleService`.
- `NOTE_TYPE_RELATIONS` só é usado pelos modelos legados (sempre com `abc`); a alternância cifra ↔ solfejo ainda não existe na UI.
- **Seção comentada no dialog de Intervalos** ("Guia no instrumento"): mantida no template; o estado que ela usa (`dominantHand`, `fretboard`, `fretLabels`, constantes de cordas) e o CSS `fretboard-guide` continuam em `scale-notes-help-modal`. Se descartada, remova tudo junto; se reativada, considere extrair para uma seção em `entities/theory`.
- **Toggles de mão locais nas aulas:** `scale-notes-help-modal` ainda tem (`interval-shapes-section` e `fretboard-map-section` já usam a preferência global) um `dominantHand` próprio (signal local + `app-hand-toggle`), independente da preferência global. Unificar é decisão pendente.

## Build, tema e configuração

- **`src/styles.css` tem `@use '@angular/material' as mat;`**, mas `@angular/material` **não está** em `package.json` nem em `node_modules` (só `@angular/cdk`), e `mat` não é usado. O target `test` do `angular.json` também referencia `@angular/material/prebuilt-themes/cyan-orange.css`. Pode quebrar em instalação limpa. **A confirmar** antes de mexer (remoção provavelmente segura). O `<body>` ainda tem a classe `mat-typography`.
- **Cores hardcoded (exceções à regra de tokens):** `ThemeService` e o script inline de `index.html` repetem `#1c1c1c`/`#f5f5f5` (fundo anti-flash, devem acompanhar `--bg-base`); `note-quiz.component.css` define `--quiz-correct`/`--quiz-wrong` com hex (e `fretboard-position.component.css` repete o mesmo verde/vermelho em `--position-correct`/`--position-wrong`; não há token de acerto/erro); `metronome.component.css` usa `#fff` em três pontos.
- **`dist/` e `.angular/` ficam defasados:** `dist/.../prerendered-routes.json` lista só `/` e `/metronomo`, mas o prerender atual cobre todas as rotas estáticas (`**`). Confie em `src/`. Existe também `dist/_render/` (SVGs soltos de renderização).
- **README.md** descrevia o Angular CLI genérico (19); foi substituído, mas o projeto roda Angular 20.
- O build completo pode não rodar fora do Windows (esbuild em `node_modules`); `tsc`/`ngc` funcionam.

## Testes

- Só existem specs "should create" (boilerplate do CLI) e alguns `describe` estão desatualizados (`ModuloComponent` em `shape.component.spec.ts`, `ModulosGregosComponent` em `shapes.component.spec.ts`); `app.component.spec.ts` verifica título/"render title" do template original. Não há testes de transposição, CAGED nem metrônomo; do quiz só há o spec de `NoteQuizService` (sorteio de perguntas e avaliação por posição, escrito mas ainda não rodado no Karma).

## Armadilhas de implementação

- Preferências são lidas do `localStorage` só depois da hidratação (`afterNextRender`): no SSR/primeiro paint valem os padrões. Não "otimize" lendo no construtor.
- `HelpModalComponent` e `PreferencesSidebarComponent` travam o scroll do `<body>`; mantenha os caminhos de liberação (ver conventions).
- Diffs de whitespace: `main.ts`, `server.ts` e `cicle-of-fourths.model.ts` já apareceram modificados só por fim de linha (CRLF/LF); `git diff -w` é vazio. Não reformate arquivos inteiros.
- `.claude/settings.local.json` não deve ser commitado.
