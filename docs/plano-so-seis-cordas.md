---
title: Plano para o site usar sempre 6 cordas
scope: Remover a preferência "Quantidade de cordas" (6/5/4).
read_when: Implementar ou revisar essa remoção
last_verified: 2026-12-24
---

# Plano: sempre 6 cordas

Processo: um passo por vez, com aprovação do dono (ver [`../AGENTS.md`](../AGENTS.md#refinamentos-passo-a-passo-com-aprovação)).

## Pedido (dono, 2026-12-24)

Tirar "Quantidade de cordas" das preferências. O site todo usa sempre 6 cordas.

## Escolhas propostas (a validar)

- O valor `stringCount` já salvo no navegador é ignorado.
- Na aula que compara guitarra, baixo e violão, o texto que manda escolher "4 cordas" passa a ser: "Para estudar no baixo, use só as 4 cordas graves de cada desenho."
- Os diagramas que mostram de propósito só 3 cordas (shape de intervalos) continuam iguais.

## Passos

| # | Passo | Arquivos | Situação |
|---|---|---|---|
| 1 | Remover a preferência: Shapes e "Notas no braço" passam a usar 6 cordas; ajustar os textos que citam a escolha | `features/preferences/`, `shared/lib/preferences.service.ts`, `shared/types/preferences.type.ts`, `pages/shapes/`, `features/note-quiz/`, `entities/instrument/ui/shared-concepts-section/`, `docs/`, `AGENTS.md` | ✅ aprovado |
| 2 | Limpar o que sobrar sem uso (ex.: `stringsFor(quantidade)`) e conferir testes e documentação | `features/note-quiz/`, `docs/` | ✅ aprovado |
