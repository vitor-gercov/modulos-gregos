import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lessonPath } from 'shared/config';
import { IconComponent } from 'shared/ui/icon/icon.component';
import { LessonsService } from '../../model/lessons.service';

@Component({
  selector: 'app-lesson-trail',
  imports: [RouterLink, IconComponent],
  templateUrl: './lesson-trail.component.html',
  styleUrl: './lesson-trail.component.css'
})
export class LessonTrailComponent {
  protected readonly lessons = inject(LessonsService);
  protected readonly groups = this.lessons.groups;
  /** Só mostra os títulos de grupo quando há mais de um grupo com lições. */
  protected readonly showGroupTitles = this.groups.length > 1;
  protected readonly pathOf = lessonPath;
}
