import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lessonPath } from 'shared/config';
import { IconComponent } from 'shared/ui/icon/icon.component';
import { LessonGroupWithLessons } from '../../model/lesson.model';
import { LessonsService } from '../../model/lessons.service';

/** Trilha de aulas de uma categoria. */
@Component({
  selector: 'app-lesson-trail',
  imports: [RouterLink, IconComponent],
  templateUrl: './lesson-trail.component.html',
  styleUrl: './lesson-trail.component.css'
})
export class LessonTrailComponent {
  readonly group = input.required<LessonGroupWithLessons>();

  protected readonly lessons = inject(LessonsService);
  protected readonly pathOf = lessonPath;
}
