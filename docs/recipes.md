---
title: Receitas (como fazer X)
scope: Passo a passo de tarefas recorrentes. Cada receita termina lembrando quais docs atualizar.
read_when: Adicionar escala, tom, página, aula, seção didática, modal, preferência ou componente compartilhado
sources: [src/app/app.routes.ts, src/entities/scale/model/caged.model.ts, src/features/beginner-lessons/model/lessons.service.ts, src/shared/lib/preferences.service.ts]
last_verified: 2026-12-17
---

# Receitas

## Adicionar uma nova escala (ex.: menor natural, dórico)

1. Em `caged.model.ts`, adicione um `case` no `switch` com os `Shape`s **em C**, no formato dos existentes (mesmo número de elementos em `frets` e em cada `notes`; `''` = sem nota).
2. Em `scale-state.service.ts`, adicione o rótulo em `SCALE_LABELS`.
3. Em `tone-and-scale.component.html`, adicione a opção **nas duas UIs** (o `<select>` mobile e o radio desktop) com o mesmo `value`.
4. Se houver nota fora da diatônica/penta, confira os intervalos em `scaleNotes` e a grafia em `transposition.service.ts` (enarmonia é incompleta — ver known-issues).
5. Para o texto didático, inclua a escala em `SCALE_INTERVALS` (`entities/theory/model/intervals.const.ts`) e em `scale-concept-section`.
6. Verifique visualmente **os 12 tons**, destro e canhoto, 4/5/6 cordas.
7. Docs: `business-rules.md` (RN-SHP-01), `known-issues.md` se surgir limitação.

## Adicionar um novo tom/chave

Edite `ALL_KEYS` e, se for bemol, `FLAT_KEYS`/`ENHARMONIC_CORRECTIONS` em `transposition.service.ts`. Docs: RN-SHP-02 e RN-SHP-04.

## Adicionar uma nova página/rota (sessão)

1. Crie `src/pages/<nome>/ui/<nome>-page.component.{ts,html,css}` (standalone). Lógica reutilizável vai em `features/<x>` ou `entities/<x>`, não na página.
2. Registre em `app.routes.ts` como **filha** da rota de `ToolsLayoutComponent` (herda a barra inferior), com `loadComponent` (lazy), como `metronomo`.
3. Adicione o card em `HomeComponent.cards` (sem `path` = "Em breve"), o item em `HeaderComponent.navItems` e no `footer-nav`. A barra já tem 5 itens; se crescer, reveja o desenho (ex.: Início + mais usadas).
4. A página é prerenderizada (`**`): precisa renderizar no servidor sem APIs de browser.
5. Docs: `architecture.md` (rotas, mapa de arquivos), `business-rules.md` (RN-NAV), `AGENTS.md`/`README.md` se for rota pública, e crie um doc próprio se a sessão tiver regras (modelo: `notas-no-braco.md`), indexando em `docs/README.md`.

## Adicionar uma aula (Leituras)

1. Se faltar conteúdo, crie a(s) seção(ões) (ver abaixo).
2. Adicione o slug em `LESSON_SLUGS` (`shared/config/lessons.const.ts`) — isso já cria a rota e o prerender.
3. Adicione o item em `catalog` (`LessonsService`) com `group` (a categoria), `icon`, `title`, `summary`, `intro`, `sections`. A posição no array define a ordem **dentro da categoria**. Ícone novo = novo `.svg` em `src/assets/icons` + nome em `IconName` (`shared/ui/icon/icon.component.ts`).
4. Se um dialog de ajuda cobre o tema, adicione `<app-help-modal-link [path]="lessonPath" (click)="modal.close()" />` e `#modal` no `<app-help-modal>`.
5. Docs: tabela do catálogo e RN-LES em `business-rules.md`.

## Adicionar uma categoria de aulas

1. Inclua o id em `LessonGroupId` (`lesson.model.ts`) e o slug em `LESSON_CATEGORY_SLUGS` (`shared/config/lessons.const.ts`, mesma chave do id) — isso já cria a rota `/leituras/categoria/<slug>` e o prerender.
2. Adicione a categoria em `lessonGroups` (`LessonsService`) com `id`, `slug`, `icon`, `title` e `description`. A ordem do array define a ordem dos cards e a numeração das aulas.
3. Cadastre as aulas com `group: '<id>'` (receita acima). Categoria sem aulas não aparece.
4. Docs: RN-LES-09 e a tabela do catálogo em `business-rules.md`.

## Adicionar um atalho de braço (categoria "Se achando no braço")

1. Inclua o atalho (pares `from` → `to`, corda 1–6 e casa) em `FretboardShortcutsService` (`entities/theory/lib`) e no `all()`. Nunca digite a nota no texto da aula: o diagrama calcula.
2. Rode o spec: ele confere que as duas pontas soam a mesma nota (e registra as exceções, como a da corda B).
3. Na seção, use `<app-fretboard-highlight [shortcuts]="…" />` (partida → chegada, com linha) e/ou `[marks]="…"` (referências/âncoras), com `[lastFret]` para limitar as casas exibidas.

## Adicionar uma seção didática

Componente standalone em `entities/theory/ui/<nome>-section/` (teoria) ou `entities/instrument/ui/<nome>-section/` (instrumento), com `:host { display: block }`, um `<section>` com `<h3 class="modal-section-label">`, CSS próprio (BEM) e export no `ui/index.ts`. Se usar `app-shape`, vai em `features/beginner-lessons/ui/sections/` (camada acima). Texto de aula/dialog nunca é duplicado: reutilize a seção.

## Adicionar um modal de ajuda

Novo componente `<tema>-help-modal` no slice que o usa, envolvendo `<app-help-modal>`; dentro de um `app-card`, use o atributo `appCardHelp`. Mantenha os caminhos de liberação do scroll (ver conventions).

## Adicionar uma preferência global

Signal (e validação em `restore()`) em `shared/lib/preferences.service.ts`; tipo em `shared/types/preferences.type.ts`; controle em `features/preferences/ui/preferences-sidebar` (um `<fieldset class="fieldset">` com `radio-option`). Leitura em qualquer slice via `inject(PreferencesService)`. Docs: RN-PRF.

## Adicionar um ícone

Arquivo `src/assets/icons/<nome>.svg` (traço) + nome no tipo `IconName`. Uso: `<app-icon class="…" name="<nome>" />`.

## Adicionar um componente compartilhado

`src/shared/ui/<nome>/`, sem importar nada de `entities`/`features`; entradas via `input()`.

## Adicionar um token de cor

Em `src/tokens.css`, nos **dois** temas; use `var(--nome)` nos componentes.
