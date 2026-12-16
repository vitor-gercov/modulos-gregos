import { Type } from '@angular/core';

/** Ícone exibido no card da lição na trilha (ver `lesson-trail.component.html`). */
export type LessonIcon =
  | 'note' | 'ruler' | 'strings' | 'map' | 'interval' | 'stairs' | 'chips'
  | 'guitar' | 'neck' | 'tuner' | 'pickup' | 'bridge' | 'hand' | 'family' | 'diagram';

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
