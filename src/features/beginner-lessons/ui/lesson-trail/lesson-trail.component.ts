import { Component, inject, input } from '@angular/core';
import { lessonPath } from 'shared/config';
import { NavCardComponent } from 'shared/ui/nav-card/nav-card.component';
import { LessonGroupWithLessons } from '../../model/lesson.model';
import { LessonsService } from '../../model/lessons.service';

/** Trilha de aulas de uma categoria. */
@Component({
  selector: 'app-lesson-trail',
  imports: [NavCardComponent],
  templateUrl: './lesson-trail.component.html',
  styleUrl: './lesson-trail.component.css'
})
export class LessonTrailComponent {
  readonly group = input.required<LessonGroupWithLessons>();

  protected readonly lessons = inject(LessonsService);
  protected readonly pathOf = lessonPath;
}
