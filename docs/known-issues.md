---
title: Problemas conhecidos, dívidas e armadilhas
scope: O que parece errado mas é intencional, o que está de fato defasado e o que não deve ser "consertado" sem confirmar
read_when: Antes de remover código aparentemente morto, ao ver algo estranho, ou ao planejar refatoração
last_verified: 2026-12-19
---

# Problemas conhecidos

Ao resolver um item, **remova-o daqui**. Ao descobrir um novo, adicione com o arquivo de origem.

## Conteúdo / domínio

- **Blue note sem letra por grau:** só as notas da escala maior são soletradas por letra (RN-SHP-04). A blue note da Penta Blues (3ª menor) usa a grafia cromática do tom (D# em C, A# em G, Ab em F, B em Ab) e não a "letra do 3º grau" (Eb, Bb…). Revise se adicionar escalas com outras notas fora da maior (ex.: blues menor, modos).

## Build, tema e configuração

- **Fundo anti-flash em `index.html`:** o script inline repete `#1c1c1c`/`#f5f5f5` de propósito (roda antes do CSS, então `var()` não existe). Se mudar `--bg-base` em `tokens.css`, atualize o script. O `ThemeService` já usa o token.
- **`dist/` e `.angular/` ficam defasados:** `dist/.../prerendered-routes.json` lista só `/` e `/metronomo`, mas o prerender atual cobre todas as rotas estáticas (`**`). Confie em `src/`. Existe também `dist/_render/` (SVGs soltos de renderização).
- **PWA sem verificação em build real:** o service worker só existe no build de produção. Confirme no Windows (`npm run build` + servir `dist/.../browser` ou o deploy do Netlify) que `ngsw.json` lista `/index.csr.html`, que o app instala, que offline abre uma rota nunca visitada e que o aviso de atualização aparece depois de um novo deploy. Em DevTools > Application > Service Workers, "Update on reload" ajuda nos testes.
- **`src/server.ts` precisa ficar no formato padrão do Angular:** o `@netlify/angular-runtime` compara o arquivo com os modelos conhecidos e falha o build do Netlify ("server.ts doesn't seem to be Netlify compatible") se ele for alterado. Cabeçalhos de cache vão em `public/_headers`.
- **`package-lock.json`:** `@angular/service-worker` foi adicionado com `npm install --package-lock-only`; rode `npm install` uma vez no Windows para sincronizar o `node_modules`.
- O build completo pode não rodar fora do Windows (esbuild em `node_modules`); `tsc`/`ngc` funcionam.

## Testes

- Só existem specs "should create" (boilerplate do CLI) e alguns `describe` estão desatualizados (`ModuloComponent` em `shape.component.spec.ts`, `ModulosGregosComponent` em `shapes.component.spec.ts`); `app.component.spec.ts` verifica título/"render title" do template original. Não há testes de transposição, CAGED nem metrônomo; do quiz só há o spec de `NoteQuizService` (sorteio de perguntas e avaliação por posição, escrito mas ainda não rodado no Karma).

## Armadilhas de implementação

- Preferências são lidas do `localStorage` só depois da hidratação (`afterNextRender`): no SSR/primeiro paint valem os padrões. Não "otimize" lendo no construtor.
- `HelpModalComponent` e `PreferencesSidebarComponent` travam o scroll do `<body>`; mantenha os caminhos de liberação (ver conventions).
- Diffs de whitespace: `main.ts` e `server.ts` já apareceram modificados só por fim de linha (CRLF/LF); `git diff -w` é vazio. Não reformate arquivos inteiros.
- `.claude/settings.local.json` não deve ser commitado.
