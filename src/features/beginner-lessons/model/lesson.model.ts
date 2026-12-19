import { Type } from '@angular/core';
import { IconName } from 'shared/ui/icon/icon.component';

/** Ícone exibido no card da aula na trilha: nome de um arquivo em `src/assets/icons` (ver `IconName`). */
export type LessonIcon = IconName;

export type LessonGroupId = 'instrument' | 'theory' | 'fretboard';

/** Categoria de aulas (grupo): aparece como card na tela de Leituras e agrupa uma trilha própria. */
export interface LessonGroup {
  id: LessonGroupId;
  /** Slug da rota `/leituras/categoria/<slug>`. */
  slug: string;
  icon: LessonIcon;
  title: string;
  /** Resumo curto exibido no card da categoria. */
  description: string;
}

/**
 * Mini-quiz "Teste o que aprendeu" no fim de uma aula de braço (F2). Reaproveita o motor do quiz "Notas no braço"
 * (mostra uma posição, a pessoa diz a nota), só com as cordas e casas que a aula ensinou.
 */
export interface LessonMiniQuiz {
  /** Casas sorteadas (0 = corda solta). */
  frets: readonly number[];
  /** Cordas sorteadas, pelo id da corda (`'1ª'`…`'6ª'`, numeração de 6 cordas); sem isso, todas. */
  stringIds?: readonly string[];
  /** Quantidade de perguntas; padrão 5. */
  total?: number;
}

export interface Lesson {
  slug: string;
  group: LessonGroupId;
  icon: LessonIcon;
  title: string;
  /** Resumo curto exibido na trilha. */
  summary: string;
  /** Parágrafo de abertura exibido no topo da aula. */
  intro: string;
  /** Seções de conteúdo, na ordem em que aparecem. */
  sections: Type<unknown>[];
  /** Mini-quiz no fim da aula (opcional). */
  miniQuiz?: LessonMiniQuiz;
}

/** Categoria já com as aulas que pertencem a ela. */
export interface LessonGroupWithLessons extends LessonGroup {
  lessons: Lesson[];
}
