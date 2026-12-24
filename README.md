# Scales and Shapes (`modulos-gregos`)

Site de apoio ao estudo de guitarra, em português do Brasil: shapes de escalas no braço em qualquer tom, aulas de leitura (instrumento e teoria), quiz de notas no braço, treino de ouvido (quiz de intervalos) e metrônomo.

**Stack:** Angular 20 (standalone + signals), TypeScript 5.8, SSR com prerender, deploy na Netlify. Sem backend: todo o conteúdo é código.

## Rodando

```bash
npm install
npm start          # http://localhost:4200
npm run build      # build de produção (dist/modulos-gregos)
npm test           # Karma + Jasmine (precisa de Chrome)
```

## Páginas

| Rota | O que é |
|---|---|
| `/` | Home com as sessões |
| `/leituras` | Escolha da categoria de aulas (instrumento e teoria) |
| `/leituras/categoria/<categoria>` | Trilha de aulas da categoria |
| `/leituras/<aula>` | Uma aula |
| `/shapes` | Shapes de escalas (Maior, Pentatônica, Penta Blues) em 12 tons |
| `/notas-no-braco` | Quiz para memorizar as notas no braço |
| `/intervalos-nos-acordes` | Quiz: ache a tônica, a terça ou a quinta no desenho de um acorde maior ou menor |
| `/treino-de-ouvido` | Quiz de intervalos: escute duas notas e descubra o intervalo |
| `/metronomo` | Metrônomo com tap tempo |

## Documentação

- [`AGENTS.md`](AGENTS.md): ponto de entrada para agentes de IA (regras críticas, comandos, índice e regra de manutenção da documentação).
- [`docs/`](docs/README.md): arquitetura, regras de negócio, convenções, receitas, glossário, problemas conhecidos e roadmap.

A documentação é mantida junto com o código: quem muda o comportamento atualiza o doc correspondente na mesma entrega.
