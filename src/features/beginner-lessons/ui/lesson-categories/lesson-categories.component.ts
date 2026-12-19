import { Component, inject } from '@angular/core';
import { lessonCategoryPath } from 'shared/config';
import { NavCardComponent } from 'shared/ui/nav-card/nav-card.component';
import { LessonsService } from '../../model/lessons.service';

/** Cards de categorias de aulas: a segunda escolha depois de "Leituras" na Home. */
@Component({
  selector: 'app-lesson-categories',
  imports: [NavCardComponent],
  templateUrl: './lesson-categories.component.html',
  styleUrl: './lesson-categories.component.css'
})
export class LessonCategoriesComponent {
  protected readonly groups = inject(LessonsService).groups;
  protected readonly pathOf = lessonCategoryPath;
}
