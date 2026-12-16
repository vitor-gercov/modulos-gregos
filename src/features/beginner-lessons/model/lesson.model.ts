import { Type } from '@angular/core';
import { IconName } from 'shared/ui/icon/icon.component';

/** Ícone exibido no card da lição na trilha: nome de um arquivo em `src/assets/icons` (ver `IconName`). */
export type LessonIcon = IconName;

export type LessonGroupId = 'instrument' | 'theory';

export interface LessonGroup {
  id: LessonGroupId;
  title: string;
}

export interface Lesson {
  slug: string;
  group: LessonGroupId;
  icon: LessonIcon;
  title: string;
  /** Resumo curto exibido na trilha. */
  summary: string;
  /** Parágrafo de abertura exibido no topo da lição. */
  intro: string;
  /** Seções de conteúdo, na ordem em que aparecem. */
  sections: Type<unknown>[];
}

/** Grupo da trilha já com as lições que pertencem a ele. */
export interface LessonGroupWithLessons extends LessonGroup {
  lessons: Lesson[];
}
