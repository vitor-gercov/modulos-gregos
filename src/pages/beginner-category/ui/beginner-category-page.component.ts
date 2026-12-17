import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LessonsService } from 'features/beginner-lessons/model/lessons.service';
import { LessonTrailComponent } from 'features/beginner-lessons/ui/lesson-trail/lesson-trail.component';
import { LESSONS_PATH } from 'shared/config';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';

@Component({
  selector: 'app-beginner-category-page',
  imports: [RouterLink, LessonTrailComponent, SectionTitleDirective],
  templateUrl: './beginner-category-page.component.html',
  styleUrl: './beginner-category-page.component.css'
})
export class BeginnerCategoryPageComponent {
  /** Vem de `data: { slug }` da rota (withComponentInputBinding). */
  readonly slug = input.required<string>();

  private readonly lessons = inject(LessonsService);

  protected readonly categoriesPath = LESSONS_PATH;
  protected readonly group = computed(() => this.lessons.getGroup(this.slug()));
}
