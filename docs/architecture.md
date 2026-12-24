---
title: Arquitetura e organização do código
scope: Camadas FSD, mapa de pastas/arquivos, rotas, SSR, build e deploy. Não cobre regras de negócio (ver business-rules.md).
read_when: Criar/mover arquivos, mexer em rotas, SSR, config de build ou imports
sources: [src/app/app.routes.ts, src/app/app.routes.server.ts, src/app/app.config.ts, src/server.ts, angular.json, tsconfig.json, package.json]
last_verified: 2026-12-20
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
| app | `src/app/` | Bootstrap, rotas, config, layout raiz | `app.routes.ts`, `app.config.ts`, `page-title.strategy.ts`, `layouts/tools-layout.component.ts` |
| pages | `src/pages/` | Uma página por rota; só compõe | `home`, `shapes`, `metronome`, `fretboard-notes`, `beginners` (Leituras), `lesson`, `not-found` (404) |
| widgets | `src/widgets/` | Blocos de UI grandes presentes em várias páginas | `header`, `footer-nav`, `update-banner` |
| features | `src/features/` | Uma capacidade de usuário (UI + lógica) | `tone-and-scale`, `scale-notes`, `preferences`, `note-quiz`, `interval-quiz`, `chord-quiz`, `metronome`, `beginner-lessons` |
| entities | `src/entities/` | Conceitos de domínio (modelo + serviços + UI da entidade) | `scale`, `theory`, `instrument` |
| shared | `src/shared/` | Reutilizável, sem conhecimento de negócio | `ui/`, `config/`, `types/`, `lib/` |

Estrutura interna de um slice: `ui/` (componentes), `model/` (estado, classes de domínio), `lib/` (helpers/serviços puros), `config/` (constantes). Subcomponentes ficam em subpastas do slice.

Exceção consciente: `features/beginner-lessons/ui/sections/` guarda seções de aula que usam `app-shape` (camada `entities/scale/ui`, acima de `entities/theory`), por isso não podem morar em `entities/theory`. A seção `interval-shapes-section` (também usada no modal de ajuda de notas da escala) mora dentro do próprio slice `entities/scale/ui/`, ao lado do `ShapeComponent`. A seção `caged-system-section` (aula 25, diagramas das cinco formas CAGED) fica em `features/beginner-lessons/ui/sections/` pelo mesmo motivo.

### Path aliases (`tsconfig.json`, `baseUrl: src`)

`@types` → `shared/types`, `@models` → `entities/scale/model`, `@shared`, `@entities`, `@features`, `@widgets`, `@pages`. Também valem imports a partir de `src/` (`shared/ui/card/card.component`). No código existente domina o import por `baseUrl` (sem alias) para camadas e `@types` para tipos; **siga o estilo do arquivo que estiver editando** e evite `../../..`.

## Mapa de arquivos

```
src/
├── main.ts / main.server.ts / server.ts   # bootstrap browser, bootstrap SSR, Express
├── index.html                             # script inline de tema (anti-FOUC), manifest/theme-color (PWA); a Nunito é @font-face em styles.css
├── tokens.css                             # design tokens (escuro em :root, claro em [data-theme='light'])
├── styles.css                             # estilos globais reutilizáveis (fieldset, select-input, radio-option, modal-*, info-*)
├── app/
│   ├── app.component.*                    # <app-header/> + <main><router-outlet/></main>
│   ├── app.routes.ts                      # rotas (ver abaixo)
│   ├── app.routes.server.ts               # RenderMode.Prerender para '**'
│   ├── app.config.ts / app.config.server.ts
│   ├── page-title.strategy.ts             # título da aba e meta description por rota (RN-NAV-09)
│   └── layouts/tools-layout.component.ts  # <router-outlet/> + <app-footer-nav/> (barra inferior só em `/shapes` e `/metronomo`; `data.hideFooterNav` na rota a esconde: Leituras, `/notas-no-braco`, `/intervalos-nos-acordes` e `/treino-de-ouvido`)
├── pages/
│   ├── home/ui/                           # hub de cards (array `cards` no componente); mascote Plick acenando (`plick-waving.svg`) e o título como balão de fala (`appSpeechBubble`)
│   ├── beginners/ui/                      # Leituras: escolha da categoria de aulas; Plick lendo (`plick-reading.svg`) abaixo do título, com o subtítulo como balão de fala (`appSpeechBubble`)
│   ├── beginner-category/ui/              # trilha de aulas de uma categoria (slug via `data` da rota)
│   ├── lesson/ui/                         # uma aula (slug via `data` da rota)
│   ├── shapes/ui/                         # página Shapes + shapes-help-modal
│   ├── fretboard-notes/ui/                # hospeda o quiz "Notas no braço" + help-modal, find-notes-modal (atalhos da categoria "Se achando no braço") e cheat-sheet-modal e a engrenagem de configurações no canto do cabeçalho; Plick tocando guitarra com o metrônomo (`plick-metronome.svg`) abaixo do título, com o subtítulo como balão de fala (`appSpeechBubble`)
│   ├── not-found/ui/                      # página 404 (rota curinga `**`): Plick confuso com o mapa (`plick-map.svg`), balão de fala e botão "Voltar ao início"
│   ├── chord-intervals/ui/                # Intervalos nos acordes: hospeda o quiz e a engrenagem; Plick com o metrônomo (`plick-metronome.svg`) com balão de fala, ambos ocultos durante a sessão; "Material de apoio" com os modais `chord-intervals-help-modal`, `chord-intervals-notes-modal` e `chord-intervals-cheat-sheet-modal`
│   ├── ear-training/ui/                   # Treino de ouvido: hospeda o quiz de intervalos e a engrenagem de configurações no canto do cabeçalho; Plick ouvindo (`plick-listening.svg`) abaixo do título, com o subtítulo como balão de fala (`appSpeechBubble`); título e balão somem durante as perguntas e o resultado; bloco "Material de apoio" com 3 modais (`ear-training-help-modal` "Como treinar", `ear-training-intervals-modal` "Os intervalos", `ear-training-songs-modal` "Músicas de referência") que reaproveitam seções de `entities/theory/ui` (incl. `interval-songs-section`, nova)
│   └── metronome/ui/                      # hospeda o metrônomo
├── widgets/
│   ├── header/ui/                         # título/link para a Home (sem logo), navegação desktop, botão da sidebar de preferências
│   ├── footer-nav/ui/                     # navegação inferior mobile (itens de `FOOTER_SECTIONS`)
│   └── update-banner/ui/                  # aviso "Nova versão disponível" do PWA (`SwUpdate`)
├── features/
│   ├── tone-and-scale/ui/                 # seletor de tom (tone-selector) + escala + help-modal
│   ├── scale-notes/ui/                    # notas da escala + intervalos; help-modals de Notas e Intervalos
│   ├── preferences/ui/preferences-sidebar # <dialog> lateral: mão dominante, nº de cordas, tema e volume
│   ├── note-quiz/{model,ui}/              # NoteQuizService (regras) + NoteQuizSetupService (cordas/casas salvas e lógica de seleção) + componente do quiz + `note-quiz-settings-modal` (engrenagem)
│   ├── interval-quiz/{model,ui}/          # IntervalQuizService (sorteio e avaliação) + IntervalQuizSetupService (intervalos escolhidos, salvos) + IntervalAudioService (monta o intervalo; toca pelo `GuitarPlayerService` de `shared/lib`) + componente do quiz (usa `QuizSession`) + `interval-quiz-settings-modal`
│   ├── chord-quiz/{model,ui}/             # "Intervalos nos acordes": componente do quiz + `chord-quiz-settings-modal`; ChordQuizService (acordes, sorteio e correção) + ChordQuizSetupService (escolhas salvas) + ChordAudioService (batida do acorde pelo `GuitarPlayerService`) + specs
│   ├── metronome/{model,ui}/              # MetronomeService (Web Audio) + componente
│   └── beginner-lessons/                  # model/lessons.service.ts (catálogo e categorias), model/lesson.model.ts, ui/lesson-categories (cards de categoria), ui/lesson-trail (aulas de uma categoria), ui/sections/
├── entities/
│   ├── scale/                             # ★ domínio de escalas
│   │   ├── model/scale-state.service.ts   #   estado central (signals) — ponto de entrada
│   │   ├── model/caged.model.ts           #   ★ dados dos shapes (Maior/Penta/Penta Blues), base em C
│   │   ├── model/shape.model.ts           #   classe Shape
│   │   ├── lib/transposition.service.ts   #   ★ transposição, ALL_KEYS, enarmonia
│   │   ├── ui/shape.component.*           #   diagrama de um shape (braço em CSS grid: trastes, cordas, notas e número das casas; inputs `mirror`, `showFretNumbers`, `alignTop` para shapes de exemplo)
│   │   └── ui/interval-shapes-section/    #   seção da aula 15: shapes maior/menor em intervalos, desenhados com app-shape
│   ├── theory/                            # conteúdo didático de teoria (fonte única dos textos)
│   │   ├── model/{fretboard.const,intervals.const,fretboard-shortcuts.model,cycle.model,chord.model,caged.model}.ts
│   │   ├── lib/fretboard-shortcuts.service.ts  #   ★ atalhos "se achando no braço" (catálogo + nota de cada posição, afinação padrão, saltos de quarta/quinta) + spec
│   │   ├── lib/cycle.service.ts           #   ★ ciclo das quintas/quartas (12 tonalidades, armaduras, relativas menores) + spec
│   │   ├── lib/chord.service.ts           #   ★ acordes (fórmulas, notas soletradas por letra), campo harmônico maior e progressões por graus + spec
│   │   ├── lib/caged.service.ts           #   ★ sistema CAGED: as 5 formas de acorde (C A G E D) em C, ordem e casas; dados da aula 25 (notas por corda de cada forma) e `forms(tom, qualidade)` para outros tons e menores + spec
│   │   ├── ui/caged-benefits-section/     #   seção da aula 25: benefícios, limites e como estudar
│   │   ├── ui/fretboard-highlight/        #   diagrama estático do braço com posições destacadas e linhas tracejadas entre elas (aulas 20–24 e saltos de quarta/quinta das aulas 18–19)
│   │   ├── ui/cycle-diagram/              #   diagrama circular estático do ciclo (`direction`: quintas ou quartas; aulas 18–19)
│   │   ├── ui/chord-notes/                #   fileira de notas de um acorde/escala com o grau em cima (`notes`, `labels`, `accent`); usada nas aulas 16–17
│   │   ├── ui/caged-triads-section/       #   cheat sheet: tônica, terça e quinta dos acordes maiores e menores de C a B, sem tônicas com acidente (aula "Como se monta um acorde" e material de apoio de "Intervalos nos acordes")
│   │   ├── ui/open-chord-shapes-section/   #   seletor dos oito shapes abertos com notas e graus no braço (aula "Sistema CAGED" e cheat sheet de "Intervalos nos acordes")
│   │   ├── ui/chord-degrees-practice-section/ # roteiro para achar tônica, quinta e terça (aula "Sistema CAGED" e "Como treinar" de "Intervalos nos acordes")
│   │   ├── ui/chord-shape-board/          #   shape de acorde com notas clicáveis (marcar, correção, graus); usado pelo quiz "Intervalos nos acordes"
│   │   └── ui/*-section/                  #   28 seções reutilizáveis + index.ts
│   └── instrument/ui/*-section/           # 16 seções sobre o instrumento + index.ts (SVG inline)
└── shared/
    ├── ui/{card,nav-card,accordion,help-modal,help-modal-link,section-title,hand-toggle,icon,speech-bubble}
    ├── ui/quiz/                          # peças das telas de quiz: quiz-top (encerrar + progresso), quiz-answer-bar, quiz-result, xp-progress (nível e XP no resultado), quiz.css (base comum), quiz-page.css (layout das três páginas de quiz) e quiz-settings.css (base dos modais de configuração)
    ├── ui/neck/{neck-grid,neck-grid-labeled,neck-notes,neck-svg}.css   # CSS compartilhado do braço (carregado via `styleUrls`, ver conventions)
    ├── config/lessons.const.ts
    ├── config/sections.const.ts          # SECTIONS: seções do site (header, barra inferior, Home) e títulos de rota
    ├── types/{guitar-string,preferences}.type.ts
    └── lib/{theme,preferences,feedback-sound}.service.ts + persisted-state.ts (persistState/persistedSignal) + dialog-modal.ts (useDialogModal) + quiz-draw.ts (sorteio e resumo dos quizzes) + quiz-session.ts (QuizSession: estado da sessão) + guitar-synth.ts + guitar-player.service.ts + xp.ts e xp.service.ts (níveis e XP)   # guitar-synth: Karplus-Strong + amplificador (Web Audio); guitar-player: toca notas (SSR-safe), usado pelo treino de ouvido e pelo quiz de acordes; feedback-sound: jingles de public/audio/*.wav (Audio())
src/assets/icons/*.svg                     # ícones em traço (ver componente app-icon)
src/assets/images/plick/*.{svg,jpg}        # mascote Plick (palheta roxa): waving, celebrating, thinking (sem uso no momento), reading, map (confuso com o mapa; usado na 404), metronome (tocando guitarra com metrônomo), listening (ouvindo uma nota), lost (desenhado à mão em SVG, sem .jpg de origem; sem uso no momento); .svg = vetorizado com fundo transparente (preferir), .jpg = original com fundo branco (1024×1024; `plick-map.jpg` é 1152×864)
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
| `/intervalos-nos-acordes` | `ChordIntervalsPageComponent` | lazy | sim |
| `/treino-de-ouvido` | `EarTrainingPageComponent` | lazy | sim |
| `/metronomo` | `MetronomePageComponent` | lazy | sim |
| `**` (qualquer outra URL) | `NotFoundPageComponent` | lazy | não (sem barra inferior) |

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

## PWA e offline

- `@angular/service-worker`: `provideServiceWorker('ngsw-worker.js', { enabled: !isDevMode(), registrationStrategy: 'registerWhenStable:30000' })` em `app.config.ts`. **Só existe no build de produção** (`serviceWorker: "ngsw-config.json"` em `angular.json`, configuração `production`); no `ng serve` ele fica desligado.
- `ngsw-config.json`: `index` é `/index.csr.html` (com `outputMode: server` o build não gera `index.html`) e `navigationRequestStrategy: "freshness"` (navegação tenta o servidor/prerender primeiro e, sem rede, cai no shell em cache). Os grupos `app` (JS, CSS, shell), `audio` e `assets` usam `prefetch`, para o app funcionar offline depois da primeira visita, inclusive em telas nunca abertas. O grupo `assets` cobre só `/assets/**/*.(svg|woff2)` e `/icons/**` (os `.jpg` do Plick ficam de fora pelo peso): **imagem ou fonte em outro formato precisa ser incluída ali**, senão não abre offline.
- `public/manifest.webmanifest` (nome, `display: standalone`, atalhos, ícones) e `public/icons/` (192, 512, maskable 512, apple-touch). `background_color`/`theme_color` e o `<meta name="theme-color">` do `index.html` repetem `--bg-base` escuro (`#1c1c1c`): se mudar o token, mude aqui também.
- Atualização: `UpdateBannerComponent` mostra "Nova versão disponível" (evento `VERSION_READY`) e recarrega ao clicar. Não recarrega sozinho, para não interromper metrônomo ou quiz.
- `public/audio/` (`correct.wav`, `wrong.wav`, `result.wav`): jingles dos quizzes (RN-FBK-05), baixados inteiros com `fetch` e tocados pelo Web Audio (`FeedbackSoundService`). Grupo `audio` do `ngsw-config.json` com `installMode: prefetch` (funcionam offline).
- Cache de `ngsw-worker.js`, `ngsw.json`, `safety-worker.js` e `manifest.webmanifest` precisa ser `no-cache`: `public/_headers` (Netlify). **Não altere `src/server.ts`:** o plugin `@netlify/angular-runtime` só aceita o arquivo no formato padrão do Angular e falha o deploy se ele for modificado (o Express só é usado em `npm run serve:ssr`, sem esse cabeçalho).
- A fonte Nunito é hospedada em `src/assets/fonts/nunito/` (latin 400/700/800/900, OFL), para funcionar offline; não há mais pedido ao Google Fonts.

## Build, estilos e budgets

- `angular.json`: builder `@angular/build:application`, `outputMode: server`, entrada SSR `src/server.ts`, estilos globais `src/tokens.css` e `src/styles.css`, assets `public/`, `src/assets` e `src/favicon.ico`. O favicon é o mascote Plick simplificado: `public/favicon.svg` (principal) e `favicon.ico` 16/32/48 px (fallback; `public/favicon.ico` e `src/favicon.ico` são idênticos), ligados em `src/index.html`.
- Budgets de produção: bundle inicial warn 500 kB / erro 1 MB; CSS de componente warn 4 kB / erro **8 kB** (cuidado com CSS de modais grandes).
- `tsconfig.json`: `strict`, `noImplicitReturns`, `noPropertyAccessFromIndexSignature`, `noImplicitOverride`, `strictTemplates`.
- Ambiente local do dono: Windows (CRLF no working tree); `.claude/launch.json` inicia `npm run start` na porta 4200.
