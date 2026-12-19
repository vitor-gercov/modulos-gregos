import { NgComponentOutlet } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LESSONS_PATH, lessonCategoryPath, lessonPath } from 'shared/config';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';
import { LessonsService } from 'features/beginner-lessons/model/lessons.service';
import { LessonMiniQuizComponent } from './lesson-mini-quiz/lesson-mini-quiz.component';

@Component({
  selector: 'app-lesson-page',
  imports: [NgComponentOutlet, RouterLink, SectionTitleDirective, LessonMiniQuizComponent],
  templateUrl: './lesson-page.component.html',
  styleUrl: './lesson-page.component.css'
})
export class LessonPageComponent {
  /** Vem de `data: { slug }` da rota (withComponentInputBinding). */
  readonly slug = input.required<string>();

  private readonly lessons = inject(LessonsService);

  protected readonly total = this.lessons.lessons.length;
  protected readonly pathOf = lessonPath;

  protected readonly lesson = computed(() => this.lessons.get(this.slug()));
  protected readonly number = computed(() => this.lessons.numberOf(this.slug()));
  protected readonly next = computed(() => this.lessons.next(this.slug()));
  protected readonly previous = computed(() => this.lessons.previous(this.slug()));
  /** Categoria da aula: a seta e os botões "Voltar à trilha" levam à trilha dela. */
  protected readonly group = computed(() => this.lessons.groupOf(this.slug()));
  protected readonly trailPath = computed(() => {
    const group = this.group();
    return group ? lessonCategoryPath(group.slug) : LESSONS_PATH;
  });
}
