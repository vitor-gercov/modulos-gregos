---
title: Convenções de código, estilo e testes
scope: Como escrever TypeScript, templates, CSS, a11y e testes neste projeto
read_when: Escrever ou revisar componentes, serviços, CSS ou testes
sources: [tsconfig.json, .editorconfig, src/tokens.css, src/styles.css, angular.json]
last_verified: 2026-12-19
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
- **Telas de quiz:** reutilize `shared/ui/quiz` (`app-quiz-top`, `app-quiz-answer-bar`, `app-quiz-result`, e `quiz.css` via `styleUrls` antes do CSS do componente), `QuizSession` (`shared/lib/quiz-session.ts`) e `shared/lib/quiz-draw.ts`. No componente fica só o que é próprio do exercício (pergunta, opções, textos da correção). O mini-quiz das aulas ainda não usa essas peças.
- **Projeção de conteúdo:** `app-card` aceita `[appCardHelp]` (botão de ajuda no cabeçalho) via `CardHelpDirective`.
- **Modais:** `shared/ui/help-modal` (`<dialog>` nativo + `showModal()`); cada tópico de ajuda tem seu `*-help-modal` no slice que o usa. O botão pode ser circular só com ícone de engrenagem (`triggerIcon="settings"` + `[iconOnly]="true"` + `ariaLabel`), como no modal de configurações do quiz.
- **Link da aula no modal:** passe `[lessonPath]="lessonPath"` ao `<app-help-modal>`; o rodapé "Ver aula completa" e o fechamento ao seguir o link já vêm do componente (não use `#modal` nem `app-help-modal-link` à mão para isso).
- **`<dialog>` modal + scroll lock:** `useDialogModal(viewChild)` (`shared/lib/dialog-modal.ts`) concentra `showModal()`, a trava de `overflow` do `<body>`, o clique no backdrop e a liberação ao fechar (`close()`, evento nativo `close`/ESC, backdrop) ou ao destruir o componente aberto. `HelpModalComponent` e `PreferencesSidebarComponent` usam; um novo `<dialog>` deve usar também, ligando `(click)="onBackdropClick($event)"` e `(close)="onDialogClosed()"` no `<dialog>`.

## Textos e idioma

- UI em **pt-BR**, com acentuação correta. Notas: sempre em cifra americana (`C D E F G A B`). Nomes em solfejo (`Dó Ré Mi`) só na aula "Notas naturais" (e no modal de ajuda de notas), onde se explica a correspondência; em qualquer outro texto, use as letras.
- Mensagens de commit: pt-BR, curtas, no estilo do histórico (ex.: "inclusão de metronomo").

## CSS, tokens e temas

- **Cores só via tokens** de `src/tokens.css` (`var(--…)`). Grupos: `--bg-*`, `--color-accent*`, `--color-text*`, `--color-border*`, `--color-surface-*`, `--color-success`/`--color-danger` (acerto/erro), `--on-accent` (texto sobre o roxo), `--color-guitar-*` (cores do desenho da aula 1), `--gold-*` (estilo dourado do resultado perfeita do quiz), `--color-backdrop`, `--shadow*`, `--radius`, `--radius-sm`. Token novo precisa existir nos **dois** temas (escuro em `:root`, claro em `[data-theme='light']`). Acento padrão roxo.
- **Braço (`.neck…`):** o CSS comum dos diagramas de braço fica em `src/shared/ui/neck/` e entra nos componentes por `styleUrls: ['…/neck-grid.css', './x.component.css']` (a encapsulação e a especificidade são as mesmas de um CSS do próprio componente; o compartilhado vem antes). `neck-grid.css`: braço em grade (`shape`, `fretboard-highlight`, `fretboard-map-section`, `fretboard-position`); `neck-grid-labeled.css`: o que depende da coluna de rótulos e do espelhamento (todos menos `shape`); `neck-svg.css`: braço em SVG das lições do instrumento. As pequenas diferenças entre componentes são variáveis na regra `.neck` do próprio componente (`--neck-cell-h`, `--neck-inlay`, `--neck-line-left`, `--neck-line-opacity`, `--neck-number-size`, `--neck-numbers-gap`, `--neck-pad`, `--label-w`; lista no cabeçalho de `neck-grid.css`). Regras em `@media` e as exclusivas (marcadores, notas, rótulos) ficam no CSS do componente. Ao mudar o braço, edite o compartilhado e confira os quatro/três componentes.
- **BEM:** `bloco__elemento--modificador`, classes escopadas por componente. Estilos globais reutilizáveis ficam em `src/styles.css`: `fieldset`, `select-input`, `radio-option`, `modal-section-label`, `modal-intro*`, `modal-section-desc`, `text--accent` (o prefixo "modal" é histórico, valem também nas aulas) e blocos de conteúdo `.info-grid` (`--2`/`--3`), `.info-card`, `.info-figure`, `.info-list`, `.info-steps`, `.info-facts`.
- **Budget:** CSS de componente > 8 kB quebra o build de produção (warn em 4 kB).
- **Responsivo, mobile-first.** Padrão: mobile = `accordion`/`select`, desktop = `card`/radios; breakpoint em torno de **700 px** (`ScaleNotesComponent` usa `matchMedia('(min-width: 700px)')`).
- **Títulos de seção:** diretiva `appSectionTitle` em `<h2>`. Exceção: o título da Home é a "fala" do Plick e usa `appSpeechBubble` no lugar da diretiva (que aplica estilo inline).
- **Ícones:** componente `<app-icon name="…" />` (SVG de `src/assets/icons` como máscara sobre `currentColor`). **Tipografia:** estilo Duolingo, uma só fonte em tudo (texto, números, notas). Use sempre `font-family: var(--font-family)` e `font-weight: var(--font-weight)` (800), definidos em `src/styles.css`; nunca escreva família ou peso literais. A pilha é `Feather Bold` (proprietária; só vale se estiver instalada via `local()`), com fallback para Nunito, hospedada em `src/assets/fonts/nunito/` (`@font-face` em `styles.css`; só o subconjunto latin, que cobre o português).
- **Tema:** não remova o script inline de `index.html` (anti-FOUC).
- Elementos **não** interativos não devem ter efeito de hover.
- **Controles em caixa alta:** botões (`button`), `summary`, labels de rádio, links do header/footer-nav, links de aula, `.btn` e títulos de cards de navegação (`.nav-card__title`) ficam em `text-transform: uppercase` por regra global em `src/styles.css`. **Exceção obrigatória:** botões cujo texto é nome de nota (`.tone-selector__key`, `.option` do quiz) e botões com símbolo de intervalo (`.pill--interval` do modal de configurações do Treino de ouvido) usam `text-transform: none`, senão `Bb` vira `BB` e `3m` fica igual a `3M`. Botão novo que mostre nota deve entrar nessa exceção. **Botão principal (roxo) é sempre em caixa alta:** um `<button>` já herda a regra; um `<a>` com cara de botão também (use a classe `.btn`, que já está na lista).

- **Persistência em `localStorage`:** use `persistState` / `persistedSignal` de `shared/lib/persisted-state.ts` (lê só depois da hidratação, só grava depois de ler, tolera SSR, JSON inválido e armazenamento indisponível; `snapshot` devolvendo `undefined` = não gravar). Não chame `localStorage` direto, exceto o `ThemeService`, que precisa ler antes de renderizar e guarda texto puro (o script de `index.html` lê a mesma chave).

## Acessibilidade

- Manter `aria-label`/`aria-live`/`role` como no metrônomo; hierarquia de títulos (`h1`→`h2`); botões como `<button type="button">`; foco visível; ícones decorativos com `aria-hidden` (já feito em `app-icon`).
- **Diagramas:** todo diagrama tem equivalente textual. O `app-shape` usa `role="img"` com `aria-label` gerado (`description`: corda → nota e casa); o mapa do braço e as tabelas feitas de `div`/`span` (intervalos) usam papéis ARIA de tabela (`table`/`row`/`columnheader`/`rowheader`/`cell`); glifos e setas puramente visuais (`#`, `♭`, `›`, `···`, `½T`) levam `aria-hidden="true"` quando o nome ou rótulo vem ao lado.
- Botões de ajuda lado a lado (Notas + Intervalos em `scale-notes`) usam `[alwaysShowLabel]="true"`; sem isso, no mobile ficam só com o mesmo ícone "?".
- Os botões de "Material de apoio" não têm ícone: usam `triggerIcon="none"` junto de `[alwaysShowLabel]="true"` (sem o rótulo sempre visível, ficariam vazios no mobile).
- No mobile (até 768 px), todo modal abre como **bottom sheet**. Um `<dialog>` novo leva a classe `bottom-sheet`, o filho que rola leva `bottom-sheet__content`, e `shared/ui/bottom-sheet/bottom-sheet.css` entra no `styleUrls` depois do CSS do componente.

## Testes

- Karma + Jasmine (`npm test`, precisa de Chrome). Hoje só há specs de "should create" (boilerplate), alguns com `describe` desatualizado — ver [known-issues](known-issues.md).
- Lógica pura sem DOM é o melhor alvo para teste unitário: `TranspositionService`, `ScaleStateService`, `FretboardShortcutsService` (cada atalho soa a mesma nota), `NoteQuizService` (sorteio sem repetição, `stringsFor` com 4/5/6 cordas, `summarize`), `LessonsService` (ordem, `next`), `PreferencesService.restore`.
- Mudanças de domínio: conferir também visualmente em vários tons, destro/canhoto e 4/5/6 cordas, mobile e desktop, dois temas.
