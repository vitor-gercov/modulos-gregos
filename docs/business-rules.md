---
title: Regras de negócio
scope: Comportamento do produto verificável no código, com IDs estáveis RN-<ÁREA>-<NN>. Não cobre estrutura de pastas nem estilo de código.
read_when: Alterar ou testar qualquer comportamento (escalas, transposição, preferências, tema, quiz, metrônomo, aulas, navegação)
sources:
  - src/entities/scale/model/scale-state.service.ts
  - src/entities/scale/model/caged.model.ts
  - src/entities/scale/lib/transposition.service.ts
  - src/shared/lib/preferences.service.ts
  - src/shared/lib/theme.service.ts
  - src/entities/theory/lib/cycle.service.ts
  - src/features/note-quiz/model/note-quiz.service.ts
  - src/features/note-quiz/ui/note-quiz.component.ts
  - src/features/metronome/model/metronome.service.ts
  - src/features/beginner-lessons/model/lessons.service.ts
  - src/entities/theory/lib/fretboard-shortcuts.service.ts
  - src/app/app.routes.ts
last_verified: 2026-12-17
---

# Regras de negócio

Convenção: ao mudar uma regra, altere o código **e** a regra aqui na mesma entrega. IDs não são reutilizados. Termos musicais: ver [glossary.md](glossary.md). Divergências conhecidas entre regra e implementação ficam em [known-issues.md](known-issues.md).

## Navegação e rotas (RN-NAV)

- **RN-NAV-01** — A Home (`/`) é um hub de cards, **sem** barra inferior. Cards, na ordem do array `HomeComponent.cards`: Leituras, Shapes, Metrônomo, Notas no braço, Treino de ouvido.
- **RN-NAV-02** — Card sem `path` (hoje só "Treino de ouvido") é exibido com o selo "Em breve" e não é navegável.
- **RN-NAV-03** — Sessões (`/leituras`, `/leituras/categoria/<categoria>`, `/leituras/<slug>`, `/shapes`, `/notas-no-braco`, `/metronomo`) são filhas de `ToolsLayoutComponent`, que mostra a barra inferior no mobile: **Início · Leituras · Shapes · Notas · Metrônomo**. No desktop os links ficam no header (Leituras, Shapes, Notas no braço, Metrônomo) e o logo leva à Home (`/`).
- **RN-NAV-04** — O metrônomo **não** continua tocando fora da própria página: o componente chama `stop()` ao ser destruído. Decisão do dono; não criar mini-player sem pedido.
- **RN-NAV-05** — Ao navegar, a rolagem vai ao topo; ao voltar, é restaurada.
- **RN-NAV-07** — A seção Leituras se chamava "Iniciantes" (`/iniciantes…`). As URLs antigas redirecionam para as novas (ver architecture.md → Rotas).
- **RN-NAV-06** — URLs públicas (`/`, `/leituras`, `/leituras/categoria/<categoria>`, `/leituras/<slug>`, `/shapes`, `/notas-no-braco`, `/metronomo`) não mudam sem atualizar header, footer-nav, Home e links dos dialogs.

## Shapes, escalas e transposição (RN-SHP)

Fluxo: `ScaleStateService` (signals `key`, `scaleSelected`) + `PreferencesService` (`dominantHand`, `stringCount`) → `caged` (computed) → `ShapesComponent` → um `<app-shape>` por shape.

- **RN-SHP-01** — Escalas disponíveis (valor interno → rótulo): `major` → "Maior" (7 shapes), `penta` → "Pentatônica" (5 shapes), `penta_blues` → "Penta Blues" (5 shapes). Nos controles de seleção (select/radio) a opção `penta` aparece como "Penta"; `scaleLabel` usa "Pentatônica". Padrão inicial: tom `C`, escala `major`.
- **RN-SHP-02** — Tons disponíveis (`ALL_KEYS`): C, Db, D, Eb, E, F, F#, G, Ab, A, Bb, B.
- **RN-SHP-03** — **Os shapes de `caged.model.ts` estão escritos em C.** Qualquer outro tom é obtido transpondo cada nota (em semitons) por `TranspositionService.transposeShapes`. Para `C` (0 semitons) devolve os shapes sem alterar. Nunca escreva shapes pré-transpostos.
- **RN-SHP-04** — Grafia: tons em `FLAT_KEYS` (F, Bb, Eb, Ab, Db, Gb, Cb) usam bemóis; os demais, sustenidos. Correção enarmônica pontual: em `F#`, a nota `F` vira `E#` (`ENHARMONIC_CORRECTIONS`).
- **RN-SHP-05** — Canhoto (`left_handed`) **inverte** `frets` e `notes` de cada corda (feito em `CAGED`). O `Shape` retornado já vem espelhado.
- **RN-SHP-06** — Quantidade de cordas (6/5/4): `ShapeComponent` renderiza `shape.guitarStrings.slice(-stringCount)`, isto é, descarta as cordas **agudas** do início e mantém as graves. As linhas vão da corda mais aguda (E) à mais grave (E).
- **RN-SHP-07** — `GuitarString = { guitarString: string; notes: string[] }`; `notes` é posicional por casa e `''` significa casa sem nota. Deve ter o mesmo tamanho de `Shape.frets`.
- **RN-SHP-08** — `scaleNotes`: conjunto **único** das notas de todos os shapes, ordenado pela distância em semitons a partir da tônica, cada uma com o nome do intervalo (`T 2m 2M 3m 3M 4J TT 5J 6m 6M 7m 7M`; `?` se desconhecido). A tônica (`T`) é destacada. `ShapeComponent` também destaca a nota (bolinha preenchida) igual à tônica (`tonic`).
- **RN-SHP-09** — Os números de casa (`shape.frets`) sobem junto com as notas: `TranspositionService.transposeFrets` soma os semitons da tonalidade e, se a menor casa passar da 12, volta uma oitava (menor casa entre 1 e 12). `ShapeComponent` exibe os números sob o braço (ordem decrescente no modo canhoto) e as marcações do espelho (3, 5, 7, 9, 12 duplo, 15…) pela casa já transposta.
- **RN-SHP-10** — Notação interna: cifra americana (`C`, `Db`, `F#`). Em toda a UI as notas aparecem só como letras (A–G). A notação latina (Dó, Ré…) só é citada na aula "Notas naturais" e no modal de ajuda de notas; `NOTE_TYPE_RELATIONS` guarda os dados, mas **não** é alternável na UI.

## Preferências do usuário (RN-PRF)

- **RN-PRF-01** — Preferências globais: `dominantHand` (`right_handed` padrão | `left_handed`) e `stringCount` (6 padrão | 5 | 4). Valem para todas as páginas (Shapes e quiz).
- **RN-PRF-02** — Persistem em `localStorage`, chave `preferences`, como JSON `{ dominantHand, stringCount }`. Valores inválidos são ignorados (mantém o padrão); falha de armazenamento é silenciosa (vale só até recarregar).
- **RN-PRF-03** — A leitura do `localStorage` ocorre em `afterNextRender` (evita mismatch de hidratação); só depois de restaurar é que passa a gravar (não sobrescreve o salvo com o padrão).
- **RN-PRF-05** — A aula "Intervalos nas escalas" (`interval-shapes-section`, em `entities/scale/ui`) não tem toggle próprio e desenha os shapes maior/menor com `app-shape` (sem numeração de casas): espelha o shape conforme `dominantHand` da preferência. Outras seções ainda têm toggle local (ver known-issues).
- **RN-PRF-04** — Controle único: sidebar `<dialog>` aberta pelo botão do header ("Sou destro"/"Sou canhoto"; 6/5/4 cordas; tema Escuro/Claro, ver RN-THM-03).

## Tema (RN-THM)

- **RN-THM-01** — Temas `dark` (padrão) e `light`; aplicado em `data-theme` no `<html>` e salvo em `localStorage`, chave `theme`.
- **RN-THM-02** — Tema inicial: valor salvo; senão `prefers-color-scheme`; no servidor, `dark`. O script inline de `index.html` aplica o tema **antes do primeiro paint** (anti-FOUC) e não pode ser removido.
- **RN-THM-03** — O tema é escolhido na sidebar de preferências (RN-PRF-04), grupo "Tema" com as opções "Escuro" e "Claro" (radios, `ThemeService.theme.set`). O header não tem mais botão de alternância de tema. Diferente de `dominantHand`/`stringCount`, o tema persiste na chave própria `theme` (RN-THM-01), não em `preferences`.

## Quiz "Notas no braço" (RN-QZ)

Detalhes de UX e roteiro em [notas-no-braco.md](notas-no-braco.md). Regras em `NoteQuizService`; configuração (cordas e casas) em `NoteQuizSetupService`; estado da sessão em `NoteQuizComponent`.

- **RN-QZ-01** — Três fases: `setup` → `playing` → `result`.
- **RN-QZ-02** — Cordas disponíveis = as da preferência `stringCount` (`GUITAR_STRINGS.slice(-N)`), renumeradas da mais aguda (1ª) à mais grave. Cada corda tem `id` fixo (numeração original de 6 cordas) para a seleção sobreviver à mudança da preferência. Inicialmente só a 6ª corda (a mais grave, por onde a dica de prática manda começar) vem selecionada (ou a última escolha salva, RN-QZ-09); só inicia com **≥ 1** corda **e ≥ 1 casa** escolhidas (RN-QZ-04).
- **RN-QZ-03** — Cordas soltas (índice em `ALL_NOTES`): 1ª e = E, 2ª B = B, 3ª G = G, 4ª D = D, 5ª A = A, 6ª E = E. Nota na casa `f` = `ALL_NOTES[(startNote + f) % 12]` (cromática com sustenidos).
- **RN-QZ-04** — Uma sessão tem **10** perguntas (`questionsPerSession`), sorteadas sem repetir a mesma posição (corda + casa), só entre as **cordas e casas escolhidas** na configuração. As casas treináveis são **0–12** (0 = corda solta), selecionáveis uma a uma; inicialmente todas vêm selecionadas (só as cordas começam restritas, RN-QZ-02). O total é limitado pelo nº de posições possíveis (cordas × casas escolhidas).
- **RN-QZ-05** — 12 opções de resposta, na ordem cromática de A a G#/Ab (A, A#/Bb, B, C…); enarmônicos na mesma opção (`C#/Db`), sem solfejo na opção. O acerto compara a nota em sustenido (`chosen === answer`).
- **RN-QZ-06** — Resposta: registra acerto e o tempo (segundos, `performance.now()`) desde a exibição da pergunta até o clique. Feedback imediato (certo/errado + resposta correta), **sem mostrar o tempo**; novo clique na mesma pergunta é ignorado; "Continuar" avança.
- **RN-QZ-07** — Resultado: título "Sessão concluída!" no padrão dos títulos do sistema (`appSectionTitle`: roxo, caixa-alta) e centralizado, seguido do Plick comemorando (`plick-celebrating.svg`, em qualquer pontuação) ou, quando a sessão bateu o recorde pessoal (`record().isRecord`, RN-QZ-13), do Plick com o troféu (`plick-cool-trophy.svg`) no lugar dele; acertos (ex.: 8/10), tempo médio em segundos (0 se não há respostas; exibido com uma casa e vírgula) e lista de erros. O botão X durante as perguntas encerra e volta à configuração (cordas e casas); o título da página e o botão de ajuda (RN-QZ-11) somem durante as perguntas e no resultado, e só aparecem na configuração.
- **RN-QZ-08** — **Histórico e progresso não são persistidos.** Só a configuração (RN-QZ-09) e o recorde de tempo médio (RN-QZ-13) são.
- **RN-QZ-09** — A escolha de cordas e casas persiste em `localStorage`, chave `note-quiz-setup`, JSON `{ stringIds: string[], frets: number[] }` (`NoteQuizSetupService`); as próximas práticas já abrem com ela. Ids/casas inválidos são ignorados; sem valor salvo, vêm só a 6ª corda e todas as casas (assim os recordes, RN-QZ-14, ficam bloqueados até o usuário habilitar tudo). Mesmo padrão de RN-PRF-03: lê em `afterNextRender` e só grava depois de restaurar. Cordas ocultas pela preferência de quantidade mantêm o estado salvo. O serviço também concentra a lógica de seleção (cordas disponíveis, escolhidas, `canStart`, `toggle*`), compartilhada entre o modal de configurações (RN-QZ-14) e o quiz.
- **RN-QZ-10** — Cada grupo (Cordas, Casas) do modal de configurações (RN-QZ-14) tem um botão "Selecionar todas" que vira "Limpar" quando tudo já está marcado. Em Cordas, age só sobre as cordas visíveis.
- **RN-QZ-11** — A página mostra título, o Plick pensativo (`plick-thinking.svg`) e o subtítulo (a fala dele, em balão) só na configuração (somem nas perguntas e no resultado); a tela inicial do quiz não tem título nem texto de apoio próprios: só o botão "Começar" (RN-QZ-14). Abaixo deles, sob a label "Material de apoio", um botão "Como treinar" abre o `FretboardNotesHelpModalComponent`, com a explicação da configuração (10 perguntas, casa 0, numeração das cordas, escolhas salvas) e a dica de prática `StringByStringPracticeSectionComponent` (`entities/theory/ui`, reutilizável em aulas): começar pela 6ª corda e ir adicionando a 5ª, 4ª… até a 1ª quando estiver confortável. Ao lado dele, o botão "Como achar as notas" abre `FretboardNotesFindNotesModalComponent`, que reaproveita, sem texto duplicado, as sete seções da categoria "Se achando no braço" (método, casa 12, casas 5 e 7, oitavas, notas âncora e juntando os atalhos), nessa ordem, e termina com o link "Ver as aulas" para a categoria (`lessonCategoryPath`); nesse modal o `FindAnyNoteSectionComponent` usa `[showPracticeLink]="false"` para não oferecer o link "Pratique no quiz" a quem já está no quiz. Por fim, o botão "Cheat sheet" abre `FretboardNotesCheatSheetModalComponent`, que reaproveita o `FretboardMapSectionComponent` (Mapa do braço, RN-LES-08), sem texto duplicado.
- **RN-QZ-13** — **Recorde de tempo médio** (menor é melhor), uma única marca global (não por cordas/casas), **só registrado e exibido em sessões iniciadas com todas as cordas em uso e todas as casas selecionadas** (`NoteQuizSetupService.recordsEnabled`, RN-QZ-14); nas demais, o resultado não mostra nada de recorde (selo, dourado do tempo médio, hints) e a marca não muda. Fica em `localStorage`, chave `note-quiz-record`, JSON `{ bestAverageSeconds: number }` (`NoteQuizRecordService`; mesmo padrão de leitura de RN-QZ-09, valor inválido é ignorado). Ao concluir a sessão, o tempo médio é arredondado a 0,1 s (como exibido) e só **conta se a sessão teve 100% de acertos**. A primeira sessão assim só define a marca inicial (sem selo). Nas seguintes, se o tempo médio for **estritamente menor** que a marca, ela é substituída e a tela de resultado mostra o selo "Novo recorde!" (`RecordBadgeComponent`) com a mensagem de parabéns e a mudança ("caiu de X s para Y s"), e o cartão do tempo médio ganha o mesmo estilo dourado reluzente da contagem perfeita (`stat--gold`). Quando **todas** as perguntas foram acertadas (≥ 1 resposta), a contagem de acertos ganha o estilo dourado reluzente (`stat--gold`, tokens `--gold-*` nos dois temas; sem animação com `prefers-reduced-motion`). Abaixo dos cartões, um recorde novo mostra "Novo recorde, parabéns!" em verde. Sem recorde novo, o resultado mostra "Seu recorde de tempo médio: X s"; sessões com erro avisam que o recorde só vale sem erros. No mobile (< 700 px), os botões "Treinar de novo" e "Voltar ao início" ficam fixos na base da tela, acima da navegação inferior, como "Começar" e "Continuar".
- **RN-QZ-12** — Cada pergunta mostra, entre o enunciado e as opções, o `FretboardPositionComponent` (`entities/theory/ui`): braço das casas 0–12 no visual dos shapes, com as cordas em uso (RN-QZ-02), o número de cada corda (sem a nota da corda solta) e **só a posição da pergunta marcada** (bolinha com "?"). A corda e a casa da pergunta ficam destacadas; a nota só aparece na bolinha **depois de responder** (acerto ou erro). Segue a mão da preferência global (canhoto espelha o braço).
- **RN-QZ-14** — **Configuração do quiz em modal.** As cordas e as casas (RN-QZ-02, RN-QZ-04, RN-QZ-10) são escolhidas no `NoteQuizSettingsModalComponent` (`features/note-quiz/ui/note-quiz-settings-modal`), aberto por um botão circular só com ícone de **engrenagem** (aria-label "Configurar cordas e casas do exercício") no **canto superior direito do cabeçalho** (os botões das cordas aparecem na ordem 6ª → 1ª) da página, visível só na fase `setup` (RN-QZ-11). A tela inicial do quiz só tem o botão "Começar" (sem resumo nem texto explicando a engrenagem); sem ao menos uma corda e uma casa, "Começar" fica desabilitado com aviso (no modal e na tela). **Easter egg:** quando o usuário deixa todas as cordas em uso e todas as casas marcadas, o modal exibe, no fim, o cartão dourado "Easter egg encontrado!" (recordes desbloqueados), com animação (desligada em `prefers-reduced-motion`); não há dica prévia de que isso existe. O modal usa `HelpModalComponent` com `triggerIcon="settings"` e `[iconOnly]="true"` (mesmo scroll lock e fechamento dos demais modais).

## Metrônomo (RN-MET)

- **RN-MET-01** — BPM: padrão 120; limitado a **20–240** (`setBpm` faz clamp). Ajustes: slider, botões −5/−1/+1/+5 e tap tempo.
- **RN-MET-02** — Compasso: 2 a 7 pulsos por compasso (padrão 4). Trocar o compasso zera o pulso atual se ele ficar fora do novo limite.
- **RN-MET-03** — Som: primeiro pulso 1000 Hz (ganho 0,9), demais 600 Hz (ganho 0,6), clique de 60 ms (oscilador + rampa exponencial).
- **RN-MET-04** — Agendamento por **lookahead** do Web Audio: verifica a cada 25 ms e agenda pulsos até 0,1 s à frente. Não trocar por `setInterval` simples (jitter). Mudança de BPM vale a partir do próximo pulso.
- **RN-MET-05** — Ao iniciar: retoma o `AudioContext` se suspenso e começa no pulso 1. O pulso visual ativo acompanha o instante do clique; ao parar, nenhum pulso fica ativo.
- **RN-MET-06** — Tap tempo: toques com mais de 2 s do anterior reiniciam a contagem; usa os últimos 5 toques; precisa de ≥ 2 toques; BPM = `round(60000 / intervalo médio)`, sujeito ao clamp de RN-MET-01.
- **RN-MET-07** — Sem estado persistido; no servidor (SSR) não cria `AudioContext`.

## Aulas de leitura (RN-LES)

Catálogo em `LessonsService` (`features/beginner-lessons/model/lessons.service.ts`); slugs em `shared/config/lessons.const.ts`.

- **RN-LES-01** — 22 aulas em 3 categorias (grupos), na ordem de `lessonGroups` (define numeração, ordem dos cards de categoria e "Próxima aula"). A numeração é **global** (não reinicia por categoria) e a "Próxima aula" pode cruzar de uma categoria para a outra. Dentro da categoria vale a ordem do `catalog`.
- **RN-LES-02** — Aulas **não** são bloqueadas (a ordem é só sugerida) e **não** há progresso do usuário: conteúdo de leitura, sem estado persistido.
- **RN-LES-03** — Cada aula declara `slug`, `group`, `icon`, `title`, `summary`, `intro` e `sections` (componentes de seção). Categoria sem aulas não aparece na tela de Leituras (nem ganha rota navegável).
- **RN-LES-04** — O texto didático existe **uma vez só**, em seções reutilizáveis (`entities/theory/ui`, `entities/instrument/ui`, `features/beginner-lessons/ui/sections`), consumidas pelas aulas e pelos dialogs de ajuda. Nunca copie texto de dialog para aula.
- **RN-LES-06** — Rodapé da aula: na **primeira** aula, "Voltar à trilha" + "Próxima aula"; da **segunda** em diante, "Aula anterior" (no lugar de "Voltar à trilha") + "Próxima aula"; na **última**, "Aula anterior" + "Voltar à trilha". "Voltar à trilha" e a seta do cabeçalho levam sempre à trilha **da categoria da própria aula** (RN-LES-09). Ordem vem de `LessonsService` (`previous`/`next`).
- **RN-LES-05** — Dialogs de ajuda mantêm só a introdução contextual e o link "Ver aula completa" (`app-help-modal-link`), que fecha o dialog antes de navegar.
- **RN-LES-07** — Nas aulas 6 (Postura e mãos) e 8 (Lendo os diagramas) não há aviso para canhotos: texto e diagramas se adaptam à preferência `dominantHand` (mão do braço/da palheta, coxa de apoio, braço espelhado no desenho dos dedos, shape de exemplo e sentido das colunas).
- **RN-LES-09** — Leituras tem dois níveis. `/leituras` mostra só os cards de categoria (ícone, título, descrição e nº de aulas; `LessonCategoriesComponent`, dados de `LessonsService.groups`). Cada card leva a `/leituras/categoria/<slug>` (`BeginnerCategoryPageComponent`), que lista as aulas da categoria (`LessonTrailComponent`) e tem seta de volta a `/leituras`. Cada categoria declara `id`, `slug`, `icon`, `title` e `description`; os slugs vivem em `LESSON_CATEGORY_SLUGS` (`shared/config`) e o prefixo `categoria/` evita colisão com slugs de aula. As categorias de hoje: "O instrumento" (`instrumento`), "Teoria musical" (`teoria-musical`) e "Se achando no braço" (`se-achando-no-braco`).
- **RN-LES-10** — Categoria "Se achando no braço" (aulas 18–22): atalhos para encontrar notas **na afinação padrão** (E A D G B E). A aula 18 declara o aviso de que em outras afinações algumas regras mudam, mas o raciocínio (partir da nota da corda solta e seguir dali) não. Regras do catálogo `FretboardShortcutsService`: casa 12 = corda solta (oitava acima, todas as cordas); casa 5 = corda solta da vizinha mais aguda (**3ª corda: casa 4**); casa 7 = corda solta da vizinha mais grave (**2ª corda: casa 8**); oitava = duas cordas acima e **2 casas** à frente (6ª→4ª, 5ª→3ª) ou **3 casas** (4ª→2ª, 3ª→1ª, quando o salto passa entre a G e a B). Os exemplos dos diagramas vêm desse serviço (nota calculada, nunca digitada) e o spec confere que as duas pontas de cada atalho soam a mesma nota. Os diagramas (`app-fretboard-highlight`) são estáticos: partida (roxo), chegada (anel dourado) e referência (neutro), com linha tracejada entre partida e chegada; espelham para canhotos como o Mapa do braço (RN-LES-08). A regra da casa 5 também aparece na aula 3 (afinação por comparação), com texto próprio: lá o foco é afinar, aqui é se localizar.
- **RN-LES-11** — Os ciclos das quintas e das quartas são duas aulas da categoria "Teoria musical" (aulas 16 e 17, ícone `cycle`), logo após "Intervalos nas escalas". É **um só círculo** de 12 tonalidades maiores em ordem de quintas a partir de C (C G D A E B F#/Gb Db Ab Eb Bb F); o ciclo das quartas é o mesmo círculo lido ao contrário (C F Bb Eb Ab Db Gb B E A D G). Dados no `CycleService` (`entities/theory/lib`): tônica, armadura de clave (`0`, `1#`…`6#`/`6b`…`1b`), relativa menor (3 semitons abaixo da tônica), ordem dos sustenidos (F# C# G# D# A# E# B#) e dos bemóis (Bb Eb Ab Db Gb Cb Fb); o F#/Gb tem as duas grafias. Quinta justa = 7 semitons (sentido horário, +1 sustenido por passo); quarta justa = 5 semitons (anti-horário, +1 bemol por passo). Nada é digitado no texto das aulas além da explicação: a ordem das notas e a armadura vêm do serviço. O diagrama `app-cycle-diagram` é estático, com C no topo e as quintas no sentido horário nos dois ciclos (só mudam a seta, o rótulo e a ordem da sequência em texto); as cores vêm de tokens. No braço (seção `cycle-fretboard`), os saltos vêm de `FretboardShortcutsService` e **não** entram em `all()` (as pontas não soam a mesma nota): quarta = corda vizinha mais aguda na **mesma casa** (**3ª→2ª: uma casa a mais**); quinta = corda vizinha mais aguda **duas casas à frente** (**3ª→2ª: três casas**). O spec confere 5 e 7 semitons em cada salto. Valem para a afinação padrão e espelham para canhotos como os demais diagramas de braço (RN-LES-08).
- **RN-LES-08** — O Mapa do braço (aula 12, modal de ajuda de Shapes e cheat sheet de Notas no braço) não tem controle próprio: usa `dominantHand` da preferência global e o mesmo visual de braço dos shapes (casas 0–12, nome das cordas junto à pestana, naturais em destaque, sustenidos discretos, marcações do espelho). Canhoto espelha o braço.

Catálogo atual:

| # | Categoria | Slug | Título | Seções |
|---|---|---|---|---|
| 1 | instrumento | `partes-da-guitarra` | Partes da guitarra | guitar-parts |
| 2 | instrumento | `braco-e-trastes` | O braço: trastes e casas | fret-basics, fret-markers |
| 3 | instrumento | `cordas-e-afinacao` | Cordas e afinação | string-numbers, tuning, tuning-by-ear |
| 4 | instrumento | `captadores-e-controles` | Captadores e controles | pickups, pickup-position, controls |
| 5 | instrumento | `ponte-e-mecanicas` | Ponte e mecânicas | bridge, tuners, setup |
| 6 | instrumento | `postura-e-maos` | Postura e mãos | posture, hands |
| 7 | instrumento | `guitarra-violao-e-baixo` | Guitarra, violão e baixo | instrument-comparison, shared-concepts |
| 8 | instrumento | `lendo-os-diagramas` | Lendo os diagramas | reading-shapes, using-shapes |
| 9 | teoria | `notas-e-cifras` | Notas e cifras | natural-notes, accidentals |
| 10 | teoria | `tons-e-semitons` | Tons e semitons | tones-semitones |
| 11 | teoria | `cordas-e-trastes` | Notas nas cordas | open-strings, frets-semitones |
| 12 | teoria | `mapa-do-braco` | Mapa do braço | fretboard-map |
| 13 | teoria | `intervalos` | Intervalos | intervals-table |
| 14 | teoria | `tom-e-escala` | Tom e escala | tonic, scale-concept |
| 15 | teoria | `intervalos-nas-escalas` | Intervalos nas escalas | scale-intervals, interval-shapes |
| 16 | teoria | `ciclo-das-quintas` | Ciclo das quintas | fifths-cycle, key-signatures |
| 17 | teoria | `ciclo-das-quartas` | Ciclo das quartas | fourths-cycle, cycle-fretboard |
| 18 | braço | `partindo-da-corda-solta` | Partindo da corda solta | fretboard-method, fret-12 |
| 19 | braço | `casas-5-e-7` | Cordas vizinhas: casas 5 e 7 | fret-5, fret-7 |
| 20 | braço | `oitavas-entre-cordas` | Oitavas entre cordas | octave-shapes |
| 21 | braço | `notas-ancora` | Notas âncora | anchor-notes |
| 22 | braço | `juntando-os-atalhos` | Juntando os atalhos | find-any-note |

(Seções são os componentes `*-section`; o numeral reflete a ordem atual e muda se o catálogo mudar.)
