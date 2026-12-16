import { Component } from '@angular/core';
import { LessonTrailComponent } from 'features/beginner-lessons/ui/lesson-trail/lesson-trail.component';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';

@Component({
  selector: 'app-beginners-page',
  imports: [LessonTrailComponent, SectionTitleDirective],
  templateUrl: './beginners-page.component.html',
  styleUrl: './beginners-page.component.css'
})
export class BeginnersPageComponent {}
