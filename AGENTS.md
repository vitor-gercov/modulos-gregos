# AGENTS.md — Scales and Shapes (`modulos-gregos`)

Guia para agentes de IA trabalhando neste repositório. Leia a seção **Regras críticas** antes de editar qualquer coisa; use o **Índice** para ir direto ao que precisa.

> Mantenha este arquivo curto e verdadeiro. Se você mudar algo descrito aqui (estrutura, comando, convenção), atualize o arquivo no mesmo commit.

## Índice

1. [Visão geral](#1-visão-geral)
2. [Comandos](#2-comandos)
3. [Regras críticas](#3-regras-críticas)
4. [Arquitetura (FSD)](#4-arquitetura-fsd)
5. [Mapa de arquivos](#5-mapa-de-arquivos)
6. [Domínio musical e fluxo de dados](#6-domínio-musical-e-fluxo-de-dados)
7. [Convenções de código](#7-convenções-de-código)
8. [Estilo, temas e acessibilidade](#8-estilo-temas-e-acessibilidade)
9. [Receitas (como fazer X)](#9-receitas-como-fazer-x)
10. [Armadilhas e dívidas conhecidas](#10-armadilhas-e-dívidas-conhecidas)
11. [Testes e Definition of Done](#11-testes-e-definition-of-done)
12. [Roadmap / ideias de novas sessões](#12-roadmap--ideias-de-novas-sessões)

---

## 1. Visão geral

**Scales and Shapes** é um site de apoio ao estudo de guitarra (idioma da UI: **pt-BR**). Mostra shapes de escalas no braço do instrumento, em qualquer tonalidade, e traz um metrônomo.

| Rota | Página | O que faz |
|---|---|---|
| `/` | `HomeComponent` | Home com cards das sessões (Iniciantes, Shapes, Notas no braço e Metrônomo ativos; "Treino de ouvido" ainda sem página, exibido com selo "Em breve"); **sem** navegação inferior |
| `/iniciantes` | `BeginnersPageComponent` (lazy) | Trilha de lições para iniciantes |
| `/iniciantes/<slug>` | `LessonPageComponent` (lazy) | Uma lição (7 rotas estáticas, uma por slug em `LESSON_SLUGS`) com navegação "Próxima lição" |
| `/shapes` | `ShapesComponent` | Escolha de tom + escala (Maior, Penta, Penta Blues), notas da escala com intervalos (e botões de ajuda de Notas/Intervalos), grade de shapes (diagramas). Mão dominante e nº de cordas vêm da sidebar de preferências do header |
| `/notas-no-braco` | `FretboardNotesPageComponent` (lazy) | Quiz de 10 perguntas ("Corda 4, casa 5") sobre as cordas escolhidas, casas 0–12; resultado com acertos, tempo médio e erros. Regras em `NoteQuizService`; detalhes em `docs/notas-no-braco.md` |
| `/metronomo` | `MetronomePageComponent` (lazy) | Metrônomo: BPM 20–240, compasso, tap tempo, pulso visual |

**Navegação:** a Home (`/`) é um hub de cards. As sessões (`/iniciantes`, `/shapes`, `/notas-no-braco`, `/metronomo`) são rotas filhas de `ToolsLayoutComponent` (`src/app/layouts/`), que renderiza a **barra inferior (mobile) com Início · Iniciantes · Shapes · Notas · Metrônomo**. No desktop, os links ficam no header (Iniciantes, Shapes, Notas no braço, Metrônomo) e o logo/título leva à Home. O header também tem o botão de **preferências**, que abre a sidebar (mão dominante e quantidade de cordas), comum a todas as páginas. O metrônomo **não** continua tocando fora da própria tela (decisão do dono do projeto; não adicionar mini-player sem pedido).

- **Stack:** Angular 20 (standalone, signals), TypeScript 5.8 strict, SSR com prerender (`@angular/ssr` + Express), deploy Netlify (`@netlify/angular-runtime`).
- **Sem backend, sem API, sem banco.** Todo o "dado" é código (constantes e modelos em TypeScript).
- **Persistência:** tema em `localStorage` (`theme`) e preferências (mão dominante, nº de cordas) em `localStorage` (`preferences`).
- **Projeto pessoal em evolução:** histórico de commits em pt-BR, no imperativo/descritivo curto (ex.: "inclusão de metronomo").

## 2. Comandos

Gerenciador: **npm**. Rodar a partir da raiz.

| Tarefa | Comando | Notas |
|---|---|---|
| Dev server | `npm start` | `ng serve`, porta **4200**, config `development` |
| Build prod | `npm run build` | Saída em `dist/modulos-gregos/{browser,server}`; faz prerender de `/` e `/metronomo` |
| Build watch | `npm run watch` | Dev, recompila ao salvar |
| Testes | `npm test` | Karma + Jasmine (precisa de Chrome) |
| Servir SSR build | `npm run serve:ssr:modulos-gregos` | `node dist/.../server.mjs`, porta `PORT` ou 4000 |
| Checagem de tipos rápida | `npx tsc --noEmit -p tsconfig.app.json` | Sem gerar build |

Budgets de produção: bundle inicial warn 500 kB / erro 1 MB; CSS de componente warn 4 kB / erro **8 kB** (cuidado com CSS grande de modais).

## 3. Regras críticas

1. **Respeite a hierarquia de camadas do FSD** (seção 4). Import só "para baixo". Nunca importe `pages` a partir de `features`, nem `features` a partir de `entities`/`shared`.
2. **Código precisa ser SSR-safe.** Qualquer uso de `window`, `document`, `localStorage`, `AudioContext`, `matchMedia` deve ficar atrás de `isPlatformBrowser(inject(PLATFORM_ID))`. Padrão de referência: `ThemeService`, `MetronomeService`, `ScaleNotesComponent`.
3. **Estado compartilhado vive em services com signals** (`providedIn: 'root'`). Não crie estado global em outro formato (sem NgRx, sem BehaviorSubject novo).
4. **Cores só via tokens** de `src/tokens.css` (`var(--...)`). Nunca hex/rgb direto em CSS de componente. Todo token novo precisa existir nos **dois** temas (escuro em `:root`, claro em `[data-theme='light']`).
5. **Nomenclatura CSS: BEM** (`bloco__elemento--modificador`). Classes escopadas por componente; estilos globais reutilizáveis ficam em `src/styles.css`.
6. **Textos de UI em pt-BR**, com acentuação correta. Notas: aceitar notação americana (`C D E`) e latina (`Dó Ré Mi`) — ver `NOTE_TYPE_RELATIONS`.
7. **Não edite artefatos gerados:** `dist/`, `.angular/`, `.netlify/`, `node_modules/`. Não os leia para entender o código-fonte; leia `src/`.
8. **Não remova nem renomeie as rotas** `/`, `/iniciantes[/<slug>]`, `/shapes` e `/metronomo` sem atualizar header, footer-nav, cards da Home, prerender e o Netlify (URLs públicas). Atenção: antes de dez/2026 os Shapes ficavam em `/`.
9. **Fim de linha:** o índice do git é LF e o working tree no Windows é CRLF (autocrlf); alguns arquivos estão em LF. Preserve o fim de linha **de cada arquivo** ao editar; não reformate arquivos inteiros (isso gera diffs enormes só de whitespace — já aconteceu em `main.ts`, `server.ts` e `cicle-of-fourths.model.ts`).

## 4. Arquitetura (FSD)

O projeto segue **Feature-Sliced Design** (referência: feature-sliced.design). Camadas, da mais alta para a mais baixa — uma camada só importa das que estão **abaixo** dela:

```
app  →  pages  →  widgets  →  features  →  entities  →  shared
```

| Camada | Pasta | Responsabilidade | Exemplos |
|---|---|---|---|
| app | `src/app/` | Bootstrap, rotas, config, layout raiz | `app.routes.ts`, `app.config.ts` |
| pages | `src/pages/` | Uma página por rota; só compõe widgets/features/entities | `shapes`, `metronome` |
| widgets | `src/widgets/` | Blocos de UI grandes e autônomos, presentes em várias páginas | `header`, `footer-nav` |
| features | `src/features/` | Uma ação/capacidade de usuário, com UI + lógica | `tone-and-scale`, `preferences`, `scale-notes`, `metronome` |
| entities | `src/entities/` | Conceitos de domínio (modelo + serviços + UI da entidade) | `scale` (shapes, transposição, estado) |
| shared | `src/shared/` | Reutilizável e sem conhecimento de negócio | `ui/` (card, accordion, help-modal), `config/`, `types/`, `lib/` |

Estrutura interna de um slice: `ui/` (componentes), `model/` (estado, classes de domínio), `lib/` (helpers/serviços puros), `config/` (constantes). Subcomponentes ficam em subpastas do slice (ex.: `tone-and-scale/ui/tone-selector/`).

**Path aliases** (`tsconfig.json`, `baseUrl: src`): `@types`, `@models`, `@shared`, `@entities`, `@features`, `@widgets`, `@pages`. Também funcionam imports a partir de `src/` (`shared/ui/card/card.component`, `entities/scale/model`). No código existente a forma dominante é por `baseUrl` (sem alias) para caminhos de camada e `@types` para tipos; **siga o estilo do arquivo que estiver editando** e evite `../../..`.

## 5. Mapa de arquivos

```
src/
├── main.ts / main.server.ts / server.ts     # bootstrap browser, bootstrap SSR, Express
├── index.html                               # script inline de tema (anti-FOUC), fontes
├── tokens.css                               # design tokens (tema escuro/claro)
├── styles.css                               # estilos globais reutilizáveis (fieldset, select-input, radio-option…)
├── app/
│   ├── app.component.*                      # <app-header/> + <main><router-outlet/></main> + <app-footer-nav/>
│   ├── app.routes.ts                        # '' → Home; layout filho: iniciantes[/slug], 'shapes' → Shapes, 'notas-no-braco' e 'metronomo' → lazy
│   ├── layouts/tools-layout.component.ts    # <router-outlet/> + <app-footer-nav/> (barra inferior só nas sessões)
│   ├── app.routes.server.ts                 # RenderMode.Prerender para '**'
│   └── app.config.ts / app.config.server.ts # providers (router, hydration + event replay, animations async)
├── pages/
│   ├── home/ui/                             # hub de cards (array `cards` no componente)
│   ├── beginners/ui/                        # trilha de iniciantes (compõe features/beginner-lessons)
│   ├── lesson/ui/                           # página de uma lição (slug vem de `data` da rota)
│   ├── shapes/ui/                           # página principal + shapes-help-modal
│   ├── fretboard-notes/ui/                  # página "Notas no braço" (hospeda o quiz)
│   └── metronome/ui/                        # página do metrônomo
├── widgets/
│   ├── header/ui/                           # logo, nav, toggle de tema, botão da sidebar de preferências
│   └── footer-nav/ui/                       # navegação inferior (mobile): Início, Iniciantes, Shapes, Notas, Metrônomo
├── features/
│   ├── tone-and-scale/ui/                   # seletor de tom (tone-selector) + escala + help-modal
│   ├── preferences/ui/                      # preferences-sidebar: <dialog> lateral com mão dominante e nº de cordas
│   ├── scale-notes/ui/                      # notas da escala + intervalos (card no desktop, accordion no mobile) + help-modals de Notas e Intervalos
│   ├── beginner-lessons/                    # model/lessons.service.ts (catálogo das lições), model/lesson.model.ts, ui/lesson-trail
│   ├── note-quiz/{model,ui}/                # NoteQuizService (regras) + componente do quiz "Notas no braço"
│   └── metronome/{model,ui}/                # MetronomeService (Web Audio) + componente
├── entities/theory/                         # ★ conteúdo didático (fonte única do texto das lições e dos dialogs)
│   ├── model/                               # dados: fretboard.const.ts, intervals.const.ts
│   └── ui/*-section/                        # 11 seções (cada uma = um <section> reutilizável) + index.ts
├── entities/scale/
│   ├── model/
│   │   ├── scale-state.service.ts           # ★ estado central (signals) — ponto de entrada do domínio
│   │   ├── caged.model.ts                   # ★ dados dos shapes (Maior / Penta / Penta Blues), base em C
│   │   ├── shape.model.ts                   # classe Shape
│   │   ├── cicle-of-fourths.model.ts        # ⚠ legado, não usado
│   │   └── intervals.model.ts               # ⚠ legado, não usado
│   ├── lib/transposition.service.ts         # ★ transposição + ALL_KEYS + enarmonia
│   └── ui/shape.component.*                 # diagrama de um shape (tabela)
└── shared/
    ├── ui/{card,accordion,help-modal,section-title}
    ├── ui/icon/                             # <app-icon name="…" />: ícone de src/assets/icons (SVG em traço) desenhado como máscara sobre currentColor
    ├── ui/hand-toggle/                      # alternância destro/canhoto (model `hand`)
    ├── ui/help-modal-link/                  # link "Ver lição completa" dentro dos dialogs
    ├── config/{note-type-relations,intervals,intervals-steps}.const.ts
    ├── config/lessons.const.ts              # LESSON_SLUGS, LESSONS_ROUTE/PATH, lessonPath() — slugs em um só lugar
    ├── types/{guitar-string,intervals,preferences}.type.ts
    └── lib/theme.service.ts                 # tema claro/escuro (signal + localStorage)
    └── lib/preferences.service.ts           # preferências globais (mão dominante, nº de cordas) em localStorage
```

Arquivos marcados com ★ são o coração do domínio — leia-os antes de mexer em qualquer comportamento de escala.

## 6. Domínio musical e fluxo de dados

### Fluxo

```
ScaleStateService (entities/scale/model)
  signals de entrada:  key ('C'), scaleSelected ('major'|'penta'|'penta_blues')
  preferências:        dominantHand ('right_handed'|'left_handed'), stringCount (6|5|4) —
                       são os signals do PreferencesService (shared/lib), expostos aqui; gravados pela sidebar
  computed:            caged  = TranspositionService.transposeShapes(new CAGED(scale, hand).shapes, key)
                       scaleLabel, scaleNotes (notas únicas + intervalo ordenados por semitom a partir da tônica)
        ▲ escrita                       │ leitura
  features/* (tone-and-scale, preferences)     pages/shapes → <app-shape> (um por shape)
```

- Componentes de feature **escrevem** nos signals (`state.key.set(...)`); a página e o `ShapeComponent` **leem** os computeds. Não duplique estado em componentes.
- `ShapeComponent` renderiza `shape.guitarStrings.slice(-stringCount)` — para 5/4 cordas descarta as cordas **agudas** do início do array e mantém as graves. As linhas vão da corda mais aguda (E) à mais grave (E).

### Convenções do modelo

- **Base é a tonalidade de C.** Todos os shapes em `caged.model.ts` estão escritos em C (Maior = C D E F G A B; Penta = A C D E G / "C maior penta"). Qualquer outro tom é obtido **transpondo** em `TranspositionService`. Nunca escreva shapes "pré-transpostos".
- `GuitarString = { guitarString: string; notes: string[] }`; `notes` é posicional por casa (`''` = casa sem nota), alinhado a `Shape.frets`.
- Canhoto = **inverter** `frets` e `notes` (feito em `CAGED`). O `Shape` retornado já vem espelhado.
- Intervalos exibidos: `T 2m 2M 3m 3M 4J TT 5J 6m 6M 7m 7M` (`INTERVAL_NAMES` em `scale-state.service.ts`).
- Notação: cifra americana é a interna (`C`, `Db`, `F#`). A latina (`Dó`, `Ré`…) existe em `NOTE_TYPE_RELATIONS` (chaves `abc`, `lasido`, `abclasido`, `lasidoabc`), hoje só usada pelos modelos legados e pelos textos de ajuda.
- Preferência bemol/sustenido por tom: `FLAT_KEYS = F, Bb, Eb, Ab, Db, Gb, Cb`. Correções enarmônicas pontuais em `ENHARMONIC_CORRECTIONS` (hoje só `F#`: `F → E#`).
- Metrônomo: agendamento com **lookahead** do Web Audio (`scheduleAheadTime` 0.1 s, `lookahead` 25 ms), padrão para evitar jitter. Não troque por `setInterval` simples.

### Conteúdo didático: dialogs e lições (fonte única)

O texto explicativo vive **uma vez só**, em seções de `entities/theory/ui/*-section`. Elas são compostas por dois consumidores:

- os **dialogs de ajuda** (`*-help-modal`, ajuda rápida no contexto da tela), que mantêm só a introdução contextual e o link "Ver lição completa" (`app-help-modal-link`, que fecha o dialog antes de navegar);
- as **lições** (`LessonsService`, em `features/beginner-lessons/model/lessons.service.ts`), que listam as seções de cada lição em `sections` e têm `intro`/`summary` próprios.

| Lição (slug) | Seções |
|---|---|
| `notas-e-cifras` | naturais + acidentes |
| `tons-e-semitons` | tons e semitons |
| `cordas-e-trastes` | cordas abertas + trastes e semitons |
| `mapa-do-braco` | mapa do braço |
| `intervalos` | tabela de intervalos |
| `tom-e-escala` | tônica + escala |
| `intervalos-nas-escalas` | intervalos por escala + shape de 3 cordas |

Regras: **nunca copie texto de um dialog para uma lição** — reutilize/crie uma seção. Seção nova = componente standalone em `entities/theory/ui/<nome>-section/` com `:host { display: block }`, um `<section>` com `<h3 class="modal-section-label">`, CSS próprio (BEM) e export em `ui/index.ts`. Estilos de texto compartilhados são **globais** em `styles.css` (`modal-section-label`, `modal-intro`, `modal-intro-section`, `modal-intro-small`, `modal-section-desc`, `text--accent`) — o prefixo "modal" é histórico, valem também nas lições.

**Grupos da trilha:** `lessonGroups` (em `LessonsService`) define os grupos e a ordem — `O instrumento` (8 lições: partes da guitarra, braço e trastes, cordas e afinação, captadores e controles, ponte e mecânicas, postura e mãos, guitarra/violão/baixo, lendo os diagramas) e `Teoria musical` (7 lições). Cada lição declara `group` e `icon`; `LessonsService.lessons` é derivado ordenando por grupo, então a numeração, a trilha e o "Próxima lição" seguem a mesma ordem automaticamente. Grupo sem lições não aparece, e os títulos de grupo só são exibidos quando há mais de um grupo com lições. Conteúdo sobre o instrumento fica em `entities/instrument/ui/*-section` (16 seções, com ilustrações SVG inline estilizadas por tokens); teoria musical fica em `entities/theory`. As seções da lição "Lendo os diagramas" ficam em `features/beginner-lessons/ui/sections/` porque usam o `app-shape` (camada acima de entities). Blocos de conteúdo reutilizáveis estão em `src/styles.css`: `.info-grid` (`--2`/`--3`), `.info-card`, `.info-figure`, `.info-list`, `.info-steps`, `.info-facts`; `.modal-intro-section` serve de destaque. Evite `@`, `{` e `}` no texto dos templates.

Sem progresso do usuário: as lições são conteúdo de leitura, sem estado persistido. Elas **não** são bloqueadas (a ordem é só sugerida) e a página de cada lição oferece "Próxima lição" pela ordem de `LessonsService`.

## 7. Convenções de código

- **Componentes standalone**, sem NgModules. Selector com prefixo `app-` (`app-shape`, `app-card`).
- **Signals primeiro:** `signal`, `computed`, `input()/input.required()`, `model()`, `viewChild()`, `effect()`. O código mais novo usa a API de signals; `@Input`/`@Output` ainda existe em `ShapeComponent` e em alguns filtros. **Em código novo ou ao refatorar, use signals.** Não migre em massa sem pedido.
- **Control flow moderno nos templates:** `@if`, `@for` (com `track`), `@else`. Não use `*ngIf`/`*ngFor`.
- **Orientação a objetos em vez de funções soltas:** regra de negócio, catálogos de dados e consultas sobre eles ficam em **classes** (normalmente services `@Injectable({ providedIn: 'root' })`), não em módulos com `const`s e `function`s exportadas. Dados e comportamento andam juntos: o catálogo é um campo `private readonly` e as consultas são métodos (`LessonsService.get`, `numberOf`, `next`). Tipos e interfaces ficam num arquivo `*.model.ts` ao lado. Consumidores usam `inject()` e chamam `service.metodo()` no template, sem guardar a referência do método em campo (perderia o `this`). Funções puras e pequenas só quando forem realmente utilitárias e sem estado (ex.: formatação). Exemplos: `LessonsService`, `PreferencesService`, `ScaleStateService`. Dívida conhecida no mesmo padrão: `lessonPath` em `shared/config/lessons.const.ts`.
- **Injeção com `inject()`**, não por construtor. Services `@Injectable({ providedIn: 'root' })`, marcados `readonly` nos signals.
- Modificadores: `protected readonly state = inject(...)` quando só o template usa; `private readonly` caso contrário.
- TypeScript **strict** + `noImplicitReturns`, `noPropertyAccessFromIndexSignature` (use `obj['chave']`, não `obj.chave`, em index signatures) e `strictTemplates`. Evite `any` e `!` desnecessário.
- Formatação (`.editorconfig`): 2 espaços, UTF-8, aspas simples em `.ts`, newline final.
- Projeção de conteúdo (`ng-content`): `app-card` aceita `[appCardHelp]` (botão de ajuda no cabeçalho do card) — use `CardHelpDirective`.
- Modais: use `shared/ui/help-modal` (`<dialog>` nativo + `showModal()`); cada tópico de ajuda tem seu próprio componente `*-help-modal` no slice que o usa.

## 8. Estilo, temas e acessibilidade

- **Tema:** `ThemeService.theme` (signal) → `data-theme` em `<html>` + `localStorage`. `index.html` aplica o tema antes do primeiro paint — não remova esse script.
- **Tokens** (grupos): `--bg-*`, `--color-accent*`, `--color-text*`, `--color-border*`, `--color-surface-*`, `--color-backdrop`, `--shadow*`, `--radius`, `--radius-sm`. Acento padrão roxo (`#8b5cf6`).
- **Responsivo:** mobile-first. Padrão recorrente: **mobile = `accordion`/`select`, desktop = `card`/radios** (breakpoint em torno de 700 px; `ScaleNotesComponent` usa `matchMedia('(min-width: 700px)')`; os filtros de escala com `select`+radios alternados por CSS foram substituídos pela sidebar de preferências, que usa só radios).
- **Títulos de seção:** use a diretiva `appSectionTitle` (uppercase, acento) em `<h2>`.
- **A11y:** manter `aria-label`/`aria-live`/`role` como no metrônomo; títulos hierárquicos (`h1`→`h2`); botões como `<button type="button">`; foco visível; não remover feedback de hover só em elementos interativos (elementos não interativos **não** devem ter hover).
- Ícones: Material Icons (fonte carregada em `index.html`). Fonte: Roboto.

## 9. Receitas (como fazer X)

**Adicionar uma nova escala (ex.: menor natural, dórico)**
1. Em `caged.model.ts`, adicione um `case` no `switch` com os `Shape`s **em C**, no mesmo formato dos existentes (mesmo nº de elementos em `frets` e em cada `notes`).
2. Em `scale-state.service.ts`, adicione o rótulo em `SCALE_LABELS`.
3. Em `tone-and-scale.component.html`, adicione a opção **nas duas UIs** (o `<select>` mobile e o radio desktop) com o mesmo `value`.
4. Se houver nota fora da escala diatônica/penta, confira os intervalos em `scaleNotes` e a ortografia em `transposition.service.ts`.
5. Verifique visualmente **todos os 12 tons**, canhoto e destro, e 4/5/6 cordas.

**Adicionar uma nova página/rota (sessão)**
1. Crie `src/pages/<nome>/ui/<nome>-page.component.{ts,html,css}` (standalone).
2. Registre em `app.routes.ts` como **filha** da rota de `ToolsLayoutComponent` (para herdar a barra inferior), com `loadComponent` (lazy), como `metronomo`.
3. Adicione o card em `HomeComponent.cards` (`path` ausente = card "em breve", não navegável; ícone novo = novo arquivo em `src/assets/icons` + nome em `IconName`), o item em `HeaderComponent.navItems` e no `footer-nav`. A barra já tem 5 itens; se crescer, revisar o desenho (ver conversa de navegação: mostrar só Início + mais usadas).
4. As rotas são prerenderizadas (`RenderMode.Prerender` em `**`): a página precisa renderizar no servidor sem APIs de browser.
5. Lógica reutilizável vai em `features/<x>` ou `entities/<x>`, não na página.

**Adicionar um novo tom/chave:** editar `ALL_KEYS` e, se for bemol, `FLAT_KEYS`/enarmonia em `transposition.service.ts`.

**Adicionar uma lição (iniciantes)**
1. Se faltar conteúdo, crie a(s) seção(ões) em `entities/theory/ui/` (ver "Conteúdo didático").
2. Adicione o slug em `LESSON_SLUGS` (`shared/config/lessons.const.ts`) — isso já cria a rota e o prerender.
3. Adicione o item em `catalog` (`LessonsService`, em `features/beginner-lessons/model/lessons.service.ts`) com `group` e `icon`. A posição no array define a ordem **dentro do grupo**. `icon` é o nome de um arquivo de `src/assets/icons` (tipo `IconName`). Ícone novo = novo `.svg` em `src/assets/icons` + nome em `IconName` (`shared/ui/icon/icon.component.ts`).
4. Se um dialog de ajuda cobre o tema, adicione `<app-help-modal-link [path]="lessonPath" (click)="modal.close()" />` e `#modal` no `<app-help-modal>`.

**Adicionar um modal de ajuda:** novo componente `<tema>-help-modal` no slice, envolvendo `<app-help-modal>`; dentro de um `app-card`, use o atributo `appCardHelp`.

**Adicionar uma preferência global (comum a várias páginas):** adicione o signal (e a validação em `restore()`) em `shared/lib/preferences.service.ts`, o tipo em `shared/types/preferences.type.ts` e o controle em `features/preferences/ui/preferences-sidebar` (um `<fieldset class="fieldset">` com `radio-option`). Ela é lida em qualquer slice via `inject(PreferencesService)`. A leitura do `localStorage` acontece em `afterNextRender` (evita mismatch de hidratação), então no SSR/primeiro paint vale o padrão.

**Adicionar um componente compartilhado:** `src/shared/ui/<nome>/`, sem importar nada de `entities`/`features`; entradas via `input()`.

## 10. Armadilhas e dívidas conhecidas

Fatos verificados no código em dez/2026:

- **Código morto/legado:** `CicleOfFourths`, `IntervalsModel`, `INTERVALS`, `INTERVALS_STEPS` e os tipos `Intervals` não são usados pela UI atual (o ciclo das quartas é a base provável de uma futura sessão). Não os apague nem os tome como referência de padrão sem confirmar com o usuário.
- **Números de casa não são transpostos:** `transposeShapes` transpõe as notas, mas mantém `shape.frets` da base em C. Hoje o `ShapeComponent` **não renderiza** os números de casa; se for exibi-los, é preciso calculá-los por tom.
- **Enarmonia incompleta:** só há correção explícita para `F#` (E#). Tons com bemóis/sustenidos duplos ou escalas novas podem gerar grafia incorreta (ex.: dois nomes para a mesma letra). Revise ao adicionar escalas/tons.
- **`src/styles.css` tem `@use '@angular/material' as mat;`**, mas `@angular/material` **não está** em `package.json` nem em `node_modules` (só `@angular/cdk`), e o `mat` não é usado. Pode quebrar o build em instalação limpa; a config de `test` do `angular.json` também referencia um tema do Material. Confirmar antes de mexer; provável remoção segura.
- **Testes são só "should create"** (boilerplate do CLI) e alguns nomes de `describe` estão desatualizados (`ModuloComponent`, `ModulosGregosComponent`). Não há testes de transposição, CAGED nem metrônomo.
- **Diffs de whitespace pendentes:** `main.ts`, `server.ts`, `cicle-of-fourths.model.ts` aparecem modificados só por fim de linha (CRLF/LF) — `git diff -w` é vazio.
- **README.md é o padrão do Angular CLI** (diz CLI 19; o projeto está no 20). Este arquivo (`AGENTS.md`) é a documentação de referência.
- `README`/`dist`/`.angular` podem estar defasados; confie em `src/`.
- `HelpModalComponent` trava o scroll do `<body>` ao abrir e libera em `close()`, no evento nativo `close` do `<dialog>` (ESC) e em `ngOnDestroy` (navegar por link com o dialog aberto). Mantenha esses três caminhos.
- **Seção comentada no dialog de Intervalos** ("Guia no instrumento"): foi mantida no template, e o estado que ela usa (`dominantHand`, `fretboard`, `fretLabels`, constantes de cordas) e o CSS `fretboard-guide` continuam em `scale-notes-help-modal`. Se for descartada, remova tudo isso junto; se for reativada, considere extraí-la para uma seção em `entities/theory`.
- Rolagem: `provideRouter` usa `withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })` (vai ao topo ao navegar, restaura ao voltar) e `withComponentInputBinding()` (a lição recebe `slug` por `data` da rota).
- **Toggles de mão locais nas lições:** `fretboard-map-section`, `interval-shapes-section` e `scale-notes-help-modal` ainda têm um `dominantHand` próprio (signal local + `app-hand-toggle`), independente da preferência global da sidebar. Unificar é uma decisão pendente.
- A sidebar de preferências e o `HelpModalComponent` travam o scroll do `<body>` do mesmo jeito (open/close/evento `close`/`ngOnDestroy`); mantenha os quatro caminhos nos dois.
- Botões de ajuda lado a lado (Notas + Intervalos em `scale-notes`) usam `[alwaysShowLabel]="true"` no `app-help-modal`, senão no mobile ficariam só com o mesmo ícone "?".

## 11. Testes e Definition of Done

Uma tarefa só está pronta quando:

- [ ] `npx tsc --noEmit -p tsconfig.app.json` sem erros e `npm run build` passa (inclui prerender das 2 rotas).
- [ ] Sem acesso a APIs de browser fora de guarda `isPlatformBrowser` (SSR continua funcionando).
- [ ] Verificado no navegador em **mobile (~375 px) e desktop**, nos **dois temas**.
- [ ] Mudanças de domínio (escala/transposição) conferidas em vários tons, destro/canhoto e 4/5/6 cordas; adicione teste unitário para lógica pura (`TranspositionService` e `ScaleStateService` são ótimos candidatos — não dependem de DOM).
- [ ] Sem cores hardcoded, sem import que quebre a hierarquia FSD, textos em pt-BR.
- [ ] Este `AGENTS.md` atualizado se estrutura/comandos/convenções mudaram.
- [ ] Commit no estilo do histórico (pt-BR, curto, descritivo). Não commitar `dist/`, `.angular/`, `.claude/settings.local.json`.

## 12. Roadmap / ideias de novas sessões

- Metrônomo tocando em outras telas / mini-player: **adiado** pelo dono; o `MetronomeService` já é singleton, então a decisão é só de UX.

Capacidades já indicadas pelo código ou pelo histórico (confirme prioridade com o usuário antes de implementar):

- Mini-quiz no fim de cada lição (a sessão "Notas no braço" já existe; "Treino de ouvido" ainda não).
- Ciclo das quartas / ciclo de quintas (modelo legado `CicleOfFourths` com `shape_1` e `shape_5` da penta).
- Alternância de notação cifra ↔ Dó-Ré-Mi na UI (`NOTE_TYPE_RELATIONS` já pronto).
- Intervalos de uma tônica (`IntervalsModel`, `INTERVALS`, `INTERVALS_STEPS`) — o histórico cita uma seção sobre isso.
- Números de casa por tom, mais escalas/modos (nome do repo: *módulos gregos*), i18n (comentário em `index.html` já prevê troca de locale).

---

*Última verificação contra o código: 16/12/2026. Stack: Angular 20.0, TypeScript 5.8, Node/npm. Validação feita com `tsc` e `ngc` (o build completo não roda fora do Windows por causa do esbuild em `node_modules`).*
