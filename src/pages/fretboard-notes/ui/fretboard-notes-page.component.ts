import { Component, signal } from '@angular/core';
import { NoteQuizComponent } from 'features/note-quiz/ui/note-quiz.component';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';

@Component({
  selector: 'app-fretboard-notes-page',
  imports: [NoteQuizComponent, SectionTitleDirective],
  templateUrl: './fretboard-notes-page.component.html',
  styleUrl: './fretboard-notes-page.component.css'
})
export class FretboardNotesPageComponent {
  /** Durante as perguntas o título e o subtítulo somem para dar foco ao exercício. */
  protected readonly playing = signal(false);
}
