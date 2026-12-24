---
title: Índice da documentação
scope: Mapa de todos os documentos e padrão de escrita
read_when: Primeiro contato com o repositório ou ao criar/alterar docs
last_verified: 2026-12-16
---

# Documentação — Scales and Shapes

Ponto de partida para agentes: [`../AGENTS.md`](../AGENTS.md) (regras críticas, comandos, regra de manutenção). Aqui ficam os detalhes.

## Índice

| Doc | Escopo | Leia quando |
|---|---|---|
| [architecture.md](architecture.md) | FSD, pastas, mapa de arquivos, rotas, SSR, build | Mexer em estrutura, rota ou configuração |
| [business-rules.md](business-rules.md) | Regras de negócio com IDs `RN-…` (shapes, transposição, preferências, tema, quiz, metrônomo, aulas, navegação) | Mudar qualquer comportamento |
| [conventions.md](conventions.md) | Código, templates, CSS/tokens, a11y, testes | Escrever ou revisar código |
| [recipes.md](recipes.md) | Passo a passo de tarefas recorrentes | Adicionar escala, tom, página, aula, modal, preferência |
| [glossary.md](glossary.md) | Vocabulário musical e do projeto | Dúvida de termo ou de grafia em pt-BR |
| [known-issues.md](known-issues.md) | Dívidas, código legado, armadilhas | Antes de "consertar" algo estranho |
| [roadmap.md](roadmap.md) | Ideias e decisões adiadas | Escolher próximo passo |
| [notas-no-braco.md](notas-no-braco.md) | Sessão do quiz em detalhe | Trabalhar em `features/note-quiz` |
| [ideias-exercicios.md](ideias-exercicios.md) | Brainstorm de exercícios novos e desenho de "Intervalos nos acordes" | Planejar um exercício novo |
| [plano-intervalos-nos-acordes.md](plano-intervalos-nos-acordes.md) | Passos da implementação de "Intervalos nos acordes" e situação de cada um | Continuar ou revisar essa implementação |
| [plano-material-apoio-acordes.md](plano-material-apoio-acordes.md) | Passos do material de apoio de "Intervalos nos acordes" e situação de cada um | Implementar ou revisar esse material |
| [plano-remover-recordes.md](plano-remover-recordes.md) | Passos da remoção dos recordes e do tempo médio de resposta | Executar ou revisar essa remoção |
| [plano-niveis-xp.md](plano-niveis-xp.md) | Regras e passos do sistema de níveis e XP | Implementar ou revisar níveis e XP |
| [plano-configuracao-shapes.md](plano-configuracao-shapes.md) | Passos para deixar só a escolha de shapes em "Intervalos nos acordes" | Implementar ou revisar essa simplificação |
| [plano-so-seis-cordas.md](plano-so-seis-cordas.md) | Passos para remover a preferência de quantidade de cordas | Implementar ou revisar essa remoção |

## Padrão dos documentos

Cada doc começa com front matter YAML, para ser indexável por ferramentas e agentes:

```yaml
---
title: Título curto
scope: O que o doc cobre (e, se útil, o que NÃO cobre)
read_when: Em que situação ler
sources: [caminhos/de/arquivos/que/são/a/fonte/de/verdade]   # opcional
last_verified: AAAA-MM-DD   # data em que o texto foi conferido contra o código
---
```

Princípios (valem para qualquer doc novo):

1. **Orientado à tarefa:** o título e o `read_when` dizem *quando* ler; o corpo vai direto ao ponto.
2. **Uma informação, um lugar.** Linke em vez de copiar.
3. **Fatos verificáveis, com caminho de arquivo.** Cite o arquivo (e o símbolo) que prova a afirmação. Sem isso, marque `**A confirmar:**`.
4. **Regras com ID estável** (`RN-<ÁREA>-<NN>`): permitem referenciar em commits, testes e conversas. Não reutilize IDs; ao remover uma regra, deixe o número vago.
5. **Tabelas e listas curtas** para consulta; prosa só para o "porquê".
6. **Idioma:** pt-BR (mesmo idioma da UI e do histórico de commits). Nomes de código em inglês/como estão no repositório.
7. **Código vence:** se doc e código divergirem, corrija o doc.

Quem altera o código atualiza o doc na mesma entrega; a tabela "Se você… atualize…" está em [`../AGENTS.md`](../AGENTS.md#manutenção-da-documentação-obrigatória-sem-precisar-ser-pedida).
