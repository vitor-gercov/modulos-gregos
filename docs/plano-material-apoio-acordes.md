---
title: Plano do material de apoio de "Intervalos nos acordes"
scope: Passos para criar o material de apoio do exercício e a situação de cada um.
read_when: Implementar ou revisar o material de apoio de /intervalos-nos-acordes
last_verified: 2026-12-24
---

# Plano: material de apoio de "Intervalos nos acordes"

Processo: um passo por vez, com aprovação do dono (ver [`../AGENTS.md`](../AGENTS.md#refinamentos-passo-a-passo-com-aprovação)).

Pedido do dono (2026-12-24): criar o material de apoio do exercício, reaproveitando ao máximo as Leituras; o conteúdo novo entra também nas Leituras. Sugestão dele: uma cheat sheet com os intervalos de cada acorde.

Regra que vale para os três passos: o texto existe uma vez só, numa seção usada pela aula e pelo diálogo (RN-LES-04). Os botões ficam sob "Material de apoio", como nas outras duas páginas de exercício, e só na tela inicial.

| # | Passo | O que faz | Arquivos principais | Situação |
|---|---|---|---|---|
| 1 | Notas dos acordes | Tabela dos acordes C, A, G, E e D, maiores e menores (pedido do dono, no lugar dos 24; em 2026-12-24 passou a ser C, D, E, F, G, A e B, maiores e menores), com tônica, terça e quinta, calculada pelo `ChordService`. Seção nova, usada na aula "Como se monta um acorde" e no botão "Notas dos acordes" | `entities/theory/ui/caged-triads-section/`, `lessons.service.ts`, `pages/chord-intervals/ui/` | ✅ aprovado |
| 2 | Cheat sheet visual | Seletor com os shapes abertos C, A, G, E, D, Am, Em e Dm; acima do braço, as notas do acorde; no braço, o grau em cada ponto. Os demais acordes são esses shapes em outra casa (F, B, Cm, Gm…). Seção nova, usada também na aula "Sistema CAGED" (pedido do dono; substitui o botão "As formas CAGED") | `entities/theory/ui/open-chord-shapes-section/`, `lessons.service.ts`, `pages/chord-intervals/ui/` | ✅ aprovado |
| 3 | Como treinar | Botão "Como treinar": como o exercício funciona e por onde começar, com um roteiro novo para achar cada grau (entra também na aula "Sistema CAGED"), a seção "Maior ou menor" e link para a aula | `pages/chord-intervals/ui/` | ✅ aprovado |

Cada passo inclui testes e documentação (`business-rules.md`, `architecture.md`).

Fora do plano: acordes com sétima, suspensos e diminutos (o exercício só pergunta tríades maiores e menores).
