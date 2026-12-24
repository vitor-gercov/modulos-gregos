# AGENTS.md — Scales and Shapes (`modulos-gregos`)

Ponto de entrada para agentes de IA. Este arquivo é um **roteador**: regras críticas, comandos e um índice que leva ao documento certo. Detalhes ficam em [`docs/`](docs/README.md). Leia as **Regras críticas** antes de editar e carregue só os docs que a tarefa exige.

## O que é

Site de apoio ao estudo de guitarra (UI em **pt-BR**): shapes de escalas no braço em qualquer tom, aulas de leitura (instrumento e teoria), quiz de notas no braço, treino de ouvido (quiz de intervalos) e metrônomo. Angular 20 (standalone + signals), TypeScript 5.8 strict, SSR com prerender, deploy Netlify. **Sem backend, API ou banco**: todo dado é código TypeScript. Persistência só em `localStorage` (`theme`, `preferences`, `note-quiz-setup`, `interval-quiz-setup`, `xp`).

## Comandos (npm, a partir da raiz)

| Tarefa | Comando |
|---|---|
| Dev server (porta 4200) | `npm start` |
| Build de produção (inclui prerender) | `npm run build` |
| Checagem de tipos rápida | `npx tsc --noEmit -p tsconfig.app.json` |
| Testes (Karma + Jasmine, precisa de Chrome) | `npm test` |
| Servir o build SSR (`PORT` ou 4000) | `npm run serve:ssr:modulos-gregos` |

Budgets de produção: bundle inicial warn 500 kB / erro 1 MB; CSS de componente warn 4 kB / erro **8 kB**.

## Regras críticas

1. **FSD:** `app → pages → widgets → features → entities → shared`. Import só "para baixo". → [architecture](docs/architecture.md)
2. **SSR-safe:** `window`, `document`, `localStorage`, `AudioContext`, `matchMedia` só atrás de `isPlatformBrowser(inject(PLATFORM_ID))`.
3. **Estado compartilhado = service `providedIn: 'root'` com signals.** Sem NgRx nem `BehaviorSubject` novo.
4. **Cores só por tokens** de `src/tokens.css` (`var(--…)`), definidos nos **dois** temas. CSS em **BEM**.
5. **Textos de UI em pt-BR** com acentuação correta.
6. **Shapes são escritos na tonalidade de C** e transpostos em runtime; nunca escreva shapes pré-transpostos. → [business-rules](docs/business-rules.md)
7. **Não edite nem leia como fonte** `dist/`, `.angular/`, `.netlify/`, `node_modules/` (gerados e podem estar defasados). A verdade está em `src/`.
8. **Não remova nem renomeie rotas públicas** (`/`, `/leituras`, `/leituras/categoria/<categoria>`, `/leituras/<slug>`, `/shapes`, `/notas-no-braco`, `/intervalos-nos-acordes`, `/treino-de-ouvido`, `/metronomo`) sem atualizar header, footer-nav, cards da Home e links dos dialogs.
9. **Fim de linha:** preserve o de **cada arquivo** (o working tree no Windows é CRLF, alguns arquivos são LF). Não reformate arquivos inteiros.
10. **Regra de negócio é código com ID:** ao mudar um comportamento, ache o `RN-…` em `docs/business-rules.md`, altere o código e a regra juntos.

## Índice: onde ler conforme a tarefa

| Se a tarefa é… | Leia |
|---|---|
| Entender camadas, pastas, rotas, SSR, bootstrap | [docs/architecture.md](docs/architecture.md) |
| Mudar comportamento (shapes, transposição, preferências, tema, quiz, treino de ouvido, metrônomo, aulas, navegação) | [docs/business-rules.md](docs/business-rules.md) |
| Escrever componente, CSS, template, a11y, testes | [docs/conventions.md](docs/conventions.md) |
| Adicionar escala, tom, página, aula, modal, preferência, ícone | [docs/recipes.md](docs/recipes.md) |
| Termo de domínio (traste × casa, tônica, shape, CAGED…) | [docs/glossary.md](docs/glossary.md) |
| Antes de "consertar" algo estranho; código legado/morto | [docs/known-issues.md](docs/known-issues.md) |
| Decidir próximo passo / ideias já discutidas | [docs/roadmap.md](docs/roadmap.md) |
| Continuar o exercício "Intervalos nos acordes" | [docs/plano-intervalos-nos-acordes.md](docs/plano-intervalos-nos-acordes.md) |
| Criar o material de apoio desse exercício | [docs/plano-material-apoio-acordes.md](docs/plano-material-apoio-acordes.md) |
| Remover recordes e tempo médio de resposta | [docs/plano-remover-recordes.md](docs/plano-remover-recordes.md) |
| Níveis e XP | [docs/plano-niveis-xp.md](docs/plano-niveis-xp.md) |
| Configurações só com shapes em "Intervalos nos acordes" | [docs/plano-configuracao-shapes.md](docs/plano-configuracao-shapes.md) |
| Usar sempre 6 cordas no site | [docs/plano-so-seis-cordas.md](docs/plano-so-seis-cordas.md) |
| Quiz "Notas no braço" em detalhe | [docs/notas-no-braco.md](docs/notas-no-braco.md) |
| Índice completo, formato dos docs | [docs/README.md](docs/README.md) |

Pontos de entrada do domínio (leia antes de mexer em escalas): `src/entities/scale/model/scale-state.service.ts`, `src/entities/scale/model/caged.model.ts`, `src/entities/scale/lib/transposition.service.ts`.

## Refinamentos: passo a passo com aprovação

Vale para todo refinamento, funcionalidade ou refatoração que não se resolva em uma mudança pequena. Pedido do dono (2026-12-24), para facilitar a revisão.

1. **Antes de codar, divida em passos** e registre o plano em `docs/plano-<nome>.md`: o que cada passo faz, quais arquivos, por quê e a situação. O plano precisa da aprovação do dono.
2. **Um passo por vez.** Cada passo deve ser pequeno o bastante para revisar e deixar o projeto compilando (código, testes e docs juntos).
3. **Ao terminar um passo, pare sem commitar.** Deixe as alterações no working tree, diga o que mudou e como conferir, e peça aprovação.
4. **Só commite depois que o dono aprovar**: um commit por passo. Só então comece o próximo. Liberar vários passos de uma vez ("até o passo X") não autoriza commit.
5. Ajustes pedidos na revisão entram antes do próximo passo. Se algo mudar o plano, avise e atualize o plano antes de seguir.

## Manutenção da documentação (obrigatória, sem precisar ser pedida)

**A documentação faz parte da tarefa.** Código e docs mudam **juntos, no mesmo commit/entrega**. O usuário não vai lembrar você de atualizar; faça por conta própria. Ao terminar qualquer tarefa que altere o repositório, percorra a tabela e atualize o que for afetado:

| Se você… | Atualize |
|---|---|
| Criou/removeu/renomeou pasta, slice, arquivo-chave ou rota | `docs/architecture.md` (mapa de arquivos, rotas) e, se for rota pública, esta página e `README.md` |
| Mudou ou criou uma regra de comportamento (valor, limite, fluxo, texto de UX) | `docs/business-rules.md` (mantenha/crie o ID `RN-…`) |
| Mudou convenção, ferramenta, comando, budget ou config de build | `docs/conventions.md` e/ou a seção **Comandos** daqui |
| Criou um procedimento repetível novo | `docs/recipes.md` |
| Introduziu termo de domínio novo | `docs/glossary.md` |
| Descobriu bug, dívida, armadilha, ou resolveu um item existente | `docs/known-issues.md` (adicione ou **remova** o item resolvido) |
| Implementou ou descartou uma ideia do roadmap | `docs/roadmap.md` |
| Adicionou doc novo | `docs/README.md` (índice) e a tabela **Índice** daqui |

Como atualizar:

- Edite **no ponto exato** (não reescreva o arquivo). Remova o que ficou falso em vez de empilhar avisos.
- Atualize `last_verified` (AAAA-MM-DD) e, se houver, `sources` no front matter do doc tocado, **só depois de conferir o texto contra o código**.
- **Uma informação, um lugar.** Se já está em outro doc, linke; não copie. Este arquivo só resume e aponta.
- Docs descrevem fatos verificáveis no código. Dúvida? Marque `**A confirmar:**` em vez de inventar.
- Se o doc e o código divergirem, **o código vence**: corrija o doc e avise o usuário se a divergência parecer bug.
- Antes de encerrar, confira que links relativos e caminhos de arquivo citados ainda existem.

## Definition of Done

- [ ] `npx tsc --noEmit -p tsconfig.app.json` sem erros; `npm run build` passa.
- [ ] Sem APIs de browser fora de guarda `isPlatformBrowser`.
- [ ] Conferido em mobile (~375 px) e desktop, nos dois temas.
- [ ] Mudança de domínio testada em vários tons, destro/canhoto (ideal: teste unitário em lógica pura).
- [ ] Sem cor hardcoded, sem import que quebre o FSD, textos em pt-BR.
- [ ] **Docs atualizados** conforme a tabela acima.
- [ ] Commit no estilo do histórico (pt-BR, curto, descritivo). Não commitar `dist/`, `.angular/`, `.claude/settings.local.json`.
