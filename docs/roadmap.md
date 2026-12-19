---
title: Roadmap e decisões adiadas
scope: Ideias já discutidas ou indicadas pelo código, não implementadas. Confirme prioridade com o dono antes de implementar.
read_when: Escolher o próximo passo ou checar se algo já foi decidido/adiado
last_verified: 2026-12-19
---

# Roadmap

Ao implementar ou descartar um item, remova-o daqui (e registre a regra nova em [business-rules.md](business-rules.md)).

## Decisões adiadas

- **Metrônomo tocando em outras telas / mini-player:** adiado pelo dono. O `MetronomeService` já é singleton, então a decisão é só de UX (hoje para ao sair da página: RN-NAV-04).

## Ideias

- **Treino de ouvido além dos intervalos ascendentes:** identificar notas, acordes (maior/menor), intervalos descendentes e harmônicos (duas notas juntas), histórico de sessões, e aulas dedicadas em Leituras. O material de apoio do quiz já existe (RN-EAR-10). Hoje só existe o quiz de intervalos melódicos ascendentes, com intervalos configuráveis e recorde (RN-EAR).
- Opção para silenciar os jingles de acerto/erro dos quizzes (RN-FBK-03), guardada em `preferences`.
- Mini-quiz nas demais aulas (hoje só as de braço têm; RN-LES-14): teoria e instrumento precisariam de perguntas próprias (múltipla escolha), pois o motor atual só pergunta notas no braço.
- Diagramas clicáveis em "Se achando no braço" (hoje estáticos): botão para mostrar/esconder as notas ou clicar para testar o atalho.
- Ciclo das quartas/quintas **aplicado aos shapes** (o modelo antigo foi removido em 2026-12-17; a ideia usava `shape_1` e `shape_5` da penta). A parte de leitura já existe: aulas 18 e 19 (RN-LES-11).
- **Macetes nas aulas dos ciclos** (aulas 18 e 19) usando as funções harmônicas, já apresentadas nas aulas 16 e 17 (RN-LES-12 e RN-LES-13); foi o motivo de colocar as aulas de acordes antes dos ciclos.
- Intervalos a partir de uma tônica (modelos antigos removidos em 2026-12-17): o histórico cita uma seção sobre isso.
- Números de casa por tom; mais escalas e modos (o nome do repositório é *módulos gregos*); i18n (comentário em `index.html` já prevê troca de locale).
- Quiz "Notas no braço": histórico de sessões, prática dos erros, dificuldade configurável, atalhos de teclado — detalhes em [notas-no-braco.md](notas-no-braco.md).
- Testes unitários da lógica pura (transposição, estado de escala, quiz, aulas).
