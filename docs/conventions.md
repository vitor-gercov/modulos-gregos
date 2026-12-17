---
title: Convenções de código, estilo e testes
scope: Como escrever TypeScript, templates, CSS, a11y e testes neste projeto
read_when: Escrever ou revisar componentes, serviços, CSS ou testes
sources: [tsconfig.json, .editorconfig, src/tokens.css, src/styles.css, angular.json]
last_verified: 2026-12-17
---

# Convenções

## TypeScript e Angular

- **Standalone**, sem NgModules. Selector com prefixo `app-`.
- **Signals primeiro** (`signal`, `computed`, `input()`/`input.required()`, `model()`, `output()`, `viewChild()`, `effect()`). `@Input`/`@Output` ainda existem em `ShapeComponent` e em alguns filtros: em código novo ou ao refatorar, use signals; não migre em massa sem pedido.
- **Templates:** control flow moderno (`@if`, `@for` com `track`, `@else`); nunca `*ngIf`/`*ngFor`. Evite `@`, `{` e `}` literais no texto dos templates.
- **Injeção com `inject()`**, não por construtor. Services `@Injectable({ providedIn: 'root' })`. `protected readonly x = inject(...)` quando só o template usa; `private readonly` caso contrário.
- **Orientação a objetos em vez de funções soltas:** regra de negócio, catálogos e consultas ficam em **classes** (normalmente services). O catálogo é um campo `private readonly` e as consultas são métodos (`LessonsService.get/numberOf/next`). Tipos e interfaces em `*.model.ts` ao lado. No template, chame `service.metodo()` sem guardar o método em campo (perde o `this`). Funções puras pequenas só se forem utilitários sem estado. Dívida conhecida: `lessonPath` em `shared/config/lessons.const.ts`.
- **Strict:** `strict`, `noImplicitReturns`, `noPropertyAccessFromIndexSignature` (use `obj['chave']`), `strictTemplates`. Evite `any` e `!` desnecessário.
- **Formatação** (`.editorconfig`): 2 espaços, UTF-8, aspas simples em `.ts`, newline final. Preserve o fim de linha de cada arquivo (CRLF/LF) e não reformate arquivos inteiros.
- **Estado:** nada de NgRx nem `BehaviorSubject` novo. Features **escrevem** nos signals (`state.key.set(...)`); páginas e componentes de entidade **leem** os computeds. Não duplique estado em componentes.
- **Balão de fala do Plick:** atributo `appSpeechBubble` (`shared/ui/speech-bubble`) no elemento com o texto; `tail="up"` (padrão, mascote acima), `"left"` (mascote ao lado) ou `"responsive"` (acima no mobile, ao lado a partir de 700 px). Fonte 0.95rem, peso 400 (exceção ao `--font-weight`; o `index.html` carrega Nunito 400 para isso). Não crie balões com CSS próprio.
- **Projeção de conteúdo:** `app-card` aceita `[appCardHelp]` (botão de ajuda no cabeçalho) via `CardHelpDirective`.
- **Modais:** `shared/ui/help-modal` (`<dialog>` nativo + `showModal()`); cada tópico de ajuda tem seu `*-help-modal` no slice que o usa. O botão pode ser circular só com ícone de engrenagem (`triggerIcon="settings"` + `[iconOnly]="true"` + `ariaLabel`), como no modal de configurações do quiz.
- **Scroll lock:** `HelpModalComponent` e `PreferencesSidebarComponent` travam o `overflow` do `<body>` ao abrir e liberam em quatro caminhos — `close()`, evento nativo `close` do `<dialog>` (ESC), clique no backdrop e `ngOnDestroy` (navegar por link com o dialog aberto). Mantenha os quatro nos dois.

## Textos e idioma

- UI em **pt-BR**, com acentuação correta. Notas: sempre em cifra americana (`C D E F G A B`). Nomes em solfejo (`Dó Ré Mi`) só na aula "Notas naturais" (e no modal de ajuda de notas), onde se explica a correspondência; em qualquer outro texto, use as letras.
- Mensagens de commit: pt-BR, curtas, no estilo do histórico (ex.: "inclusão de metronomo").

## CSS, tokens e temas

- **Cores só via tokens** de `src/tokens.css` (`var(--…)`). Grupos: `--bg-*`, `--color-accent*`, `--color-text*`, `--color-border*`, `--color-surface-*`, `--color-guitar-*` (cores do desenho da aula 1), `--gold-*` (estilo dourado do resultado perfeita do quiz), `--color-backdrop`, `--shadow*`, `--radius`, `--radius-sm`. Token novo precisa existir nos **dois** temas (escuro em `:root`, claro em `[data-theme='light']`). Acento padrão roxo.
- **BEM:** `bloco__elemento--modificador`, classes escopadas por componente. Estilos globais reutilizáveis ficam em `src/styles.css`: `fieldset`, `select-input`, `radio-option`, `modal-section-label`, `modal-intro*`, `modal-section-desc`, `text--accent` (o prefixo "modal" é histórico, valem também nas aulas) e blocos de conteúdo `.info-grid` (`--2`/`--3`), `.info-card`, `.info-figure`, `.info-list`, `.info-steps`, `.info-facts`.
- **Budget:** CSS de componente > 8 kB quebra o build de produção (warn em 4 kB).
- **Responsivo, mobile-first.** Padrão: mobile = `accordion`/`select`, desktop = `card`/radios; breakpoint em torno de **700 px** (`ScaleNotesComponent` usa `matchMedia('(min-width: 700px)')`).
- **Títulos de seção:** diretiva `appSectionTitle` em `<h2>`. Exceção: o título da Home é a "fala" do Plick e usa `appSpeechBubble` no lugar da diretiva (que aplica estilo inline).
- **Ícones:** componente `<app-icon name="…" />` (SVG de `src/assets/icons` como máscara sobre `currentColor`). A fonte Material Icons também está carregada em `index.html`; **Tipografia:** estilo Duolingo, uma só fonte em tudo (texto, números, notas). Use sempre `font-family: var(--font-family)` e `font-weight: var(--font-weight)` (800), definidos em `src/styles.css`; nunca escreva família ou peso literais. A pilha é `Feather Bold` (proprietária; só vale se estiver instalada via `local()`), com fallback para Nunito (Google Fonts, `index.html`). Material Icons mantém `.material-icons`.
- **Tema:** não remova o script inline de `index.html` (anti-FOUC).
- Elementos **não** interativos não devem ter efeito de hover.
- **Controles em caixa alta:** botões (`button`), `summary`, labels de rádio, links do header/footer-nav, links de aula e títulos de cards de navegação ficam em `text-transform: uppercase` por regra global em `src/styles.css`. **Exceção obrigatória:** botões cujo texto é nome de nota (`.tone-selector__key`, `.option` do quiz) usam `text-transform: none`, senão `Bb` vira `BB`. Botão novo que mostre nota deve entrar nessa exceção.

## Acessibilidade

- Manter `aria-label`/`aria-live`/`role` como no metrônomo; hierarquia de títulos (`h1`→`h2`); botões como `<button type="button">`; foco visível; ícones decorativos com `aria-hidden` (já feito em `app-icon`).
- Botões de ajuda lado a lado (Notas + Intervalos em `scale-notes`) usam `[alwaysShowLabel]="true"`; sem isso, no mobile ficam só com o mesmo ícone "?".

## Testes

- Karma + Jasmine (`npm test`, precisa de Chrome). Hoje só há specs de "should create" (boilerplate), alguns com `describe` desatualizado — ver [known-issues](known-issues.md).
- Lógica pura sem DOM é o melhor alvo para teste unitário: `TranspositionService`, `ScaleStateService`, `FretboardShortcutsService` (cada atalho soa a mesma nota), `NoteQuizService` (sorteio sem repetição, `stringsFor` com 4/5/6 cordas, `summarize`), `LessonsService` (ordem, `next`), `PreferencesService.restore`.
- Mudanças de domínio: conferir também visualmente em vários tons, destro/canhoto e 4/5/6 cordas, mobile e desktop, dois temas.
