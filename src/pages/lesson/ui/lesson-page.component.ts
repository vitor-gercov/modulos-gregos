import { NgComponentOutlet } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LESSONS_PATH, lessonPath } from 'shared/config';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';
import { LessonsService } from 'features/beginner-lessons/model/lessons.service';

@Component({
  selector: 'app-lesson-page',
  imports: [NgComponentOutlet, RouterLink, SectionTitleDirective],
  templateUrl: './lesson-page.component.html',
  styleUrl: './lesson-page.component.css'
})
export class LessonPageComponent {
  /** Vem de `data: { slug }` da rota (withComponentInputBinding). */
  readonly slug = input.required<string>();

  private readonly lessons = inject(LessonsService);

  protected readonly trailPath = LESSONS_PATH;
  protected readonly total = this.lessons.lessons.length;
  protected readonly pathOf = lessonPath;

  protected readonly lesson = computed(() => this.lessons.get(this.slug()));
  protected readonly number = computed(() => this.lessons.numberOf(this.slug()));
  protected readonly next = computed(() => this.lessons.next(this.slug()));
  protected readonly previous = computed(() => this.lessons.previous(this.slug()));
}
