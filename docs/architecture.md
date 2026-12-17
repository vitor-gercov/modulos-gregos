---
title: Arquitetura e organização do código
scope: Camadas FSD, mapa de pastas/arquivos, rotas, SSR, build e deploy. Não cobre regras de negócio (ver business-rules.md).
read_when: Criar/mover arquivos, mexer em rotas, SSR, config de build ou imports
sources: [src/app/app.routes.ts, src/app/app.routes.server.ts, src/app/app.config.ts, src/server.ts, angular.json, tsconfig.json, package.json]
last_verified: 2026-12-17
---

# Arquitetura

## Stack

Angular 20 (standalone, signals), TypeScript 5.8 strict, SSR com prerender (`@angular/ssr` + Express), deploy Netlify (`@netlify/angular-runtime`; não há `netlify.toml` no repositório). Testes: Karma + Jasmine. Sem backend, API ou banco.

## Feature-Sliced Design

Uma camada só importa das que estão **abaixo** dela:

```
app  →  pages  →  widgets  →  features  →  entities  →  shared
```

| Camada | Pasta | Responsabilidade | Exemplos |
|---|---|---|---|
| app | `src/app/` | Bootstrap, rotas, config, layout raiz | `app.routes.ts`, `app.config.ts`, `layouts/tools-layout.component.ts` |
| pages | `src/pages/` | Uma página por rota; só compõe | `home`, `shapes`, `metronome`, `fretboard-notes`, `beginners` (Leituras), `lesson` |
| widgets | `src/widgets/` | Blocos de UI grandes presentes em várias páginas | `header`, `footer-nav` |
| features | `src/features/` | Uma capacidade de usuário (UI + lógica) | `tone-and-scale`, `scale-notes`, `preferences`, `note-quiz`, `metronome`, `beginner-lessons` |
| entities | `src/entities/` | Conceitos de domínio (modelo + serviços + UI da entidade) | `scale`, `theory`, `instrument` |
| shared | `src/shared/` | Reutilizável, sem conhecimento de negócio | `ui/`, `config/`, `types/`, `lib/` |

Estrutura interna de um slice: `ui/` (componentes), `model/` (estado, classes de domínio), `lib/` (helpers/serviços puros), `config/` (constantes). Subcomponentes ficam em subpastas do slice.

Exceção consciente: `features/beginner-lessons/ui/sections/` guarda seções de aula que usam `app-shape` (camada `entities/scale/ui`, acima de `entities/theory`), por isso não podem morar em `entities/theory`. A seção `interval-shapes-section` (também usada no modal de ajuda de notas da escala) mora dentro do próprio slice `entities/scale/ui/`, ao lado do `ShapeComponent`.

### Path aliases (`tsconfig.json`, `baseUrl: src`)

`@types` → `shared/types`, `@models` → `entities/scale/model`, `@shared`, `@entities`, `@features`, `@widgets`, `@pages`. Também valem imports a partir de `src/` (`shared/ui/card/card.component`). No código existente domina o import por `baseUrl` (sem alias) para camadas e `@types` para tipos; **siga o estilo do arquivo que estiver editando** e evite `../../..`.

## Mapa de arquivos

```
src/
├── main.ts / main.server.ts / server.ts   # bootstrap browser, bootstrap SSR, Express
├── index.html                             # script inline de tema (anti-FOUC), fontes (Nunito, Material Icons)
├── tokens.css                             # design tokens (escuro em :root, claro em [data-theme='light'])
├── styles.css                             # estilos globais reutilizáveis (fieldset, select-input, radio-option, modal-*, info-*)
├── app/
│   ├── app.component.*                    # <app-header/> + <main><router-outlet/></main>
│   ├── app.routes.ts                      # rotas (ver abaixo)
│   ├── app.routes.server.ts               # RenderMode.Prerender para '**'
│   ├── app.config.ts / app.config.server.ts
│   └── layouts/tools-layout.component.ts  # <router-outlet/> + <app-footer-nav/> (barra inferior só nas sessões; `data.hideFooterNav` na rota a esconde, ex.: `/notas-no-braco`)
├── pages/
│   ├── home/ui/                           # hub de cards (array `cards` no componente); mascote Plick acenando (`plick-waving.svg`) e o título como balão de fala (`appSpeechBubble`)
│   ├── beginners/ui/                      # Leituras: escolha da categoria de aulas; Plick lendo (`plick-reading.svg`) abaixo do título, com o subtítulo como balão de fala (`appSpeechBubble`)
│   ├── beginner-category/ui/              # trilha de aulas de uma categoria (slug via `data` da rota)
│   ├── lesson/ui/                         # uma aula (slug via `data` da rota)
│   ├── shapes/ui/                         # página Shapes + shapes-help-modal
│   ├── fretboard-notes/ui/                # hospeda o quiz "Notas no braço" + help-modal, find-notes-modal (atalhos da categoria "Se achando no braço") e cheat-sheet-modal e a engrenagem de configurações no canto do cabeçalho; Plick pensativo (`plick-thinking.svg`) abaixo do título, com o subtítulo como balão de fala (`appSpeechBubble`)
│   └── metronome/ui/                      # hospeda o metrônomo
├── widgets/
│   ├── header/ui/                         # logo, navegação desktop, botão da sidebar de preferências
│   └── footer-nav/ui/                     # navegação inferior mobile
├── features/
│   ├── tone-and-scale/ui/                 # seletor de tom (tone-selector) + escala + help-modal
│   ├── scale-notes/ui/                    # notas da escala + intervalos; help-modals de Notas e Intervalos
│   ├── preferences/ui/preferences-sidebar # <dialog> lateral: mão dominante e nº de cordas
│   ├── note-quiz/{model,ui}/              # NoteQuizService (regras) + NoteQuizSetupService (cordas/casas salvas e lógica de seleção) + componente do quiz + `note-quiz-settings-modal` (engrenagem)
│   ├── metronome/{model,ui}/              # MetronomeService (Web Audio) + componente
│   └── beginner-lessons/                  # model/lessons.service.ts (catálogo e categorias), model/lesson.model.ts, ui/lesson-categories (cards de categoria), ui/lesson-trail (aulas de uma categoria), ui/sections/
├── entities/
│   ├── scale/                             # ★ domínio de escalas
│   │   ├── model/scale-state.service.ts   #   estado central (signals) — ponto de entrada
│   │   ├── model/caged.model.ts           #   ★ dados dos shapes (Maior/Penta/Penta Blues), base em C
│   │   ├── model/shape.model.ts           #   classe Shape
│   │   ├── model/cicle-of-fourths.model.ts, intervals.model.ts   # ⚠ legado, não usados
│   │   ├── lib/transposition.service.ts   #   ★ transposição, ALL_KEYS, enarmonia
│   │   ├── ui/shape.component.*           #   diagrama de um shape (braço em CSS grid: trastes, cordas, notas e número das casas; inputs `mirror`, `showFretNumbers`, `alignTop` para shapes de exemplo)
│   │   └── ui/interval-shapes-section/    #   seção da aula 15: shapes maior/menor em intervalos, desenhados com app-shape
│   ├── theory/                            # conteúdo didático de teoria (fonte única dos textos)
│   │   ├── model/{fretboard.const,intervals.const,fretboard-shortcuts.model,cycle.model,chord.model}.ts
│   │   ├── lib/fretboard-shortcuts.service.ts  #   ★ atalhos "se achando no braço" (catálogo + nota de cada posição, afinação padrão, saltos de quarta/quinta) + spec
│   │   ├── lib/cycle.service.ts           #   ★ ciclo das quintas/quartas (12 tonalidades, armaduras, relativas menores) + spec
│   │   ├── lib/chord.service.ts           #   ★ acordes (fórmulas, notas soletradas por letra), campo harmônico maior e progressões por graus + spec
│   │   ├── ui/fretboard-highlight/        #   diagrama estático do braço com posições destacadas e linhas tracejadas entre elas (aulas 20–24 e saltos de quarta/quinta das aulas 18–19)
│   │   ├── ui/cycle-diagram/              #   diagrama circular estático do ciclo (`direction`: quintas ou quartas; aulas 18–19)
│   │   ├── ui/chord-notes/                #   fileira de notas de um acorde/escala com o grau em cima (`notes`, `labels`, `accent`); usada nas aulas 16–17
│   │   └── ui/*-section/                  #   28 seções reutilizáveis + index.ts
│   └── instrument/ui/*-section/           # 16 seções sobre o instrumento + index.ts (SVG inline)
└── shared/
    ├── ui/{card,accordion,help-modal,help-modal-link,section-title,hand-toggle,icon,speech-bubble}
    ├── config/{lessons,note-type-relations,intervals,intervals-steps}.const.ts
    ├── types/{guitar-string,intervals,preferences}.type.ts
    └── lib/{theme,preferences}.service.ts
src/assets/icons/*.svg                     # ícones em traço (ver componente app-icon)
src/assets/images/plick/*.{svg,jpg}        # mascote Plick (palheta roxa): waving, celebrating, thinking, reading, cool-trophy; .svg = vetorizado com fundo transparente (preferir), .jpg = original 1024×1024 com fundo branco
docs/                                      # esta documentação
```

Gerados (**não editar nem usar como fonte**): `dist/`, `.angular/`, `.netlify/`, `node_modules/`.

## Rotas

Definidas em `src/app/app.routes.ts`:

| Rota | Componente | Carregamento | Dentro de `ToolsLayout` |
|---|---|---|---|
| `/` | `HomeComponent` | eager | não (sem barra inferior) |
| `/leituras` | `BeginnersPageComponent` (escolha da categoria) | lazy | sim |
| `/leituras/categoria/<categoria>` | `BeginnerCategoryPageComponent` (trilha da categoria) | lazy | sim |
| `/leituras/<slug>` | `LessonPageComponent` | lazy | sim |
| `/shapes` | `ShapesComponent` | eager | sim |
| `/notas-no-braco` | `FretboardNotesPageComponent` | lazy | sim |
| `/metronomo` | `MetronomePageComponent` | lazy | sim |

- Existe **uma rota estática por aula**, gerada de `LESSON_SLUGS`, e **uma por categoria**, gerada de `LESSON_CATEGORY_SLUGS` (ambos em `shared/config/lessons.const.ts`), com `data: { slug }`. Isso as torna prerenderizáveis sem `getPrerenderParams`. As categorias ficam sob `/leituras/categoria/…` para nunca colidir com o slug de uma aula.
- `/iniciantes`, `/iniciantes/categoria/<categoria>` e `/iniciantes/<slug>` (nome antigo da seção, hoje Leituras) são **só redirecionamentos** para as rotas de `/leituras` (`LEGACY_LESSONS_ROUTE`), com `RenderMode.Client` em `app.routes.server.ts`. Não os remova enquanto houver links antigos circulando.
- `provideRouter` usa `withComponentInputBinding()` (a página de aula recebe `slug` como `input`) e `withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })`.
- Antes de dez/2026 os Shapes ficavam em `/`.

## SSR e prerender

- `app.routes.server.ts` prerenderiza **todas** as rotas estáticas (`path: '**'`, `RenderMode.Prerender`).
- `app.config.ts`: hidratação com `withEventReplay()`, `provideZoneChangeDetection({ eventCoalescing: true })`, `provideAnimationsAsync()`.
- `src/server.ts`: Express serve `dist/.../browser` (cache de 1 ano) e delega o resto ao `AngularNodeAppEngine`. Não há endpoints de API.
- Todo código precisa rodar no servidor: APIs de browser só atrás de `isPlatformBrowser` (padrões de referência: `ThemeService`, `MetronomeService`, `ScaleNotesComponent`, `PreferencesService` com `afterNextRender`).
- `dist/modulos-gregos/prerendered-routes.json` pode estar **defasado**; a lista real é consequência de `app.routes.ts` + `app.routes.server.ts`.

## Build, estilos e budgets

- `angular.json`: builder `@angular/build:application`, `outputMode: server`, entrada SSR `src/server.ts`, estilos globais `src/tokens.css` e `src/styles.css`, assets `public/`, `src/assets` e `src/favicon.ico`.
- Budgets de produção: bundle inicial warn 500 kB / erro 1 MB; CSS de componente warn 4 kB / erro **8 kB** (cuidado com CSS de modais grandes).
- `tsconfig.json`: `strict`, `noImplicitReturns`, `noPropertyAccessFromIndexSignature`, `noImplicitOverride`, `strictTemplates`.
- Ambiente local do dono: Windows (CRLF no working tree); `.claude/launch.json` inicia `npm run start` na porta 4200.
