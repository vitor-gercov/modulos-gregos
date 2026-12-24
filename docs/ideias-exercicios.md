---
title: Ideias de exercícios novos
scope: Brainstorm de exercícios (intervalos, acordes, ciclos) e desenho aprovado de "Intervalos nos acordes".
read_when: Planejar um exercício novo
last_verified: 2026-12-24
---

# Ideias de exercícios novos

Status: só "Intervalos nos acordes" tem desenho aprovado e está **em implementação** ([plano](plano-intervalos-nos-acordes.md)); confirmar prioridade com o dono antes de implementar o resto.

## Ponto de partida

- O site já tem o quiz "Notas no braço", o mini-quiz das aulas, o Treino de ouvido (intervalos ascendentes) e aulas de acordes, ciclos e CAGED.
- Possível reaproveitamento: `NoteQuizService`, `FretboardPositionComponent` (modo `pickable`, hoje com as casas de uma corda), `app-shape`, `CycleService`, `cycle-diagram`, `ChordService`, `CagedService`, `guitar-synth`, jingles e recordes.

## Intervalos nos acordes (desenho aprovado em 2026-12-24)

Descrição sugerida: "Ache a tônica, a terça e a quinta em acordes maiores e menores."

Aparece um shape CAGED de acorde maior ou menor, com as bolinhas sem rótulo. Pergunta: "Onde estão as tônicas?" (ou terças, ou quintas). A pessoa marca **todas** e toca em "Conferir".

**Decidido pelo dono:** escolher tipo de acorde, acordes e graus perguntados; usar apenas as formas CAGED; depois da resposta, tocar o acorde e mostrar os graus em cores diferentes.

| Opção | Escolhas | Padrão sugerido |
|---|---|---|
| Tipo de acorde | Maiores, menores, todos | Maiores |
| Acordes | Os 12, um a um, com "Selecionar todos" | C |
| Graus perguntados | Tônica, terça, quinta | Tônica |
| Formas CAGED | C, A, G, E, D | E e A |
| Modo | Marcar no shape; inverso ("que grau é este?") | Marcar no shape |
| Número das casas | Mostrar ou esconder | Mostrar |

Sugestões ainda não confirmadas (além dos padrões acima):

- Mostrar primeiro a correção (verde = acertou, vermelho = errou, amarelo = faltou) e só então as cores dos graus, para não confundir.
- Seguir o padrão dos quizzes: engrenagem com modal, 10 perguntas, escolhas no `localStorage`. Recorde fica de fora até o dono reformular os recordes.
- Repetir os erros ao final; cronômetro opcional.

Regras e pendências:

- Acorde maior = T, 3M, 5J; menor = T, 3m, 5J. Só perguntar graus que existem no acorde.
- Exemplo: G maior na forma de E tem tônicas na 6ª corda casa 3, 4ª casa 5 e 1ª casa 3.
- `CagedService` (RN-LES-15) tem as cinco formas maiores, escritas em C. `forms(tom, qualidade)` já transpõe e cria as menores; As regras do quiz estão em `features/chord-quiz/model` (RN-ACD); o som do acorde também (RN-ACD-05); o diagrama clicável também (RN-ACD-06); a tela também (RN-ACD-07 e 08); a página e a rota também (`/intervalos-nos-acordes`); falta a revisão final (passo 7).

## "Cadê a terça?" (favorita, proposta a validar)

O braço mostra a tônica (ex.: C na 5ª corda, casa 3) e pede a terça numa corda indicada. Depois da resposta, toca as duas notas e desenha o caminho. 10 perguntas.

Níveis: (1) só 3M na corda vizinha mais aguda, sem o par G–B; (2) 3M e 3m; (3) inclui G–B; (4) corda de resposta variada; (5) braço escondido.

No nível 1 a tônica nunca cai na 1ª corda. Variações: "Cadê a quinta?" e o inverso "De quem eu sou?".

## Outras ideias

| Ideia | Como funciona | Esforço |
|---|---|---|
| Que intervalo é esse? | Duas notas no braço; escolher o intervalo | P |
| Colecionador | Marcar todas as terças ou quintas numa janela de casas | M |
| Monte a tríade | Tocar T, 3 e 5; transformar maior em menor | M |
| Terça da escala | Terça de qualquer grau dentro de um shape | M |
| Raio-X do shape | Estudo sem pontuação: acender T, 3ª ou 5ª | P |
| Complete o relógio | Preencher buracos no ciclo | P |
| Próxima parada | "Quarta de Bb?" contra o tempo | P |
| Caminhada no braço | Achar cada tônica na ordem do ciclo | M |
| Ciclo nos shapes | Mudar de tom sem sair da região (está no roadmap) | G |
| Armadura relâmpago | Sustenidos, bemóis e relativa menor | P |
| Vizinhos do tom | IV, V e relativas no círculo | P |
| Ouça e ache | Ouvir o intervalo e marcar a segunda nota | M |
| Progressão viva | Terça de cada acorde no tempo do metrônomo | G |
| Mapa de domínio | Braço colorido por acertos e erros | M |
| Desafio diário do Plick | Mesmas 10 perguntas por dia, sem backend | M |
| Modo vidas | 5 vidas e tempo cada vez menor | P |
| Toque na guitarra | Reconhecer a nota pelo microfone | G |

Esforço: P pequeno, M médio, G grande (estimativa grosseira).

## Cuidados

- Na afinação padrão, para a corda vizinha mais aguda: 3M = 1 casa para trás; 3m = 2 para trás; 5J = 2 para frente; 4J = mesma casa. Entre G e B, somar 1 casa.
- Grafia: a terça de E é G#, não Ab; decidir se a grafia conta.
- Os shapes de escala atuais são maiores e pentatônica maior.
- Respeitar canhoto e 4/5/6 cordas (RN-PRF-01) e registrar regras novas em `business-rules.md`.

## Perguntas em aberto

1. Qual exercício implementar primeiro?
2. Sessão nova na Home ou modos dentro do "Notas no braço"?
3. Grafia correta (G# ≠ Ab) desde o início?

## Referências

- https://www.stringkick.com/fretboard-interval-trainer/
- https://apps.apple.com/us/app/-/id1537057699 (Solo)
- https://play.google.com/store/apps/details?id=app.fretrush
- https://apps.apple.com/app/id6760045617 (Fretboard Gym)
- https://www.teoria.com/en/help/exercises/ic.php
