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
}

/** Categoria já com as aulas que pertencem a ela. */
export interface LessonGroupWithLessons extends LessonGroup {
  lessons: Lesson[];
}
