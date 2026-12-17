import { Component } from '@angular/core';
import { LessonCategoriesComponent } from 'features/beginner-lessons/ui/lesson-categories/lesson-categories.component';
import { SpeechBubbleComponent } from 'shared/ui/speech-bubble/speech-bubble.component';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';

@Component({
  selector: 'app-beginners-page',
  imports: [LessonCategoriesComponent, SectionTitleDirective, SpeechBubbleComponent],
  templateUrl: './beginners-page.component.html',
  styleUrl: './beginners-page.component.css'
})
export class BeginnersPageComponent {}
