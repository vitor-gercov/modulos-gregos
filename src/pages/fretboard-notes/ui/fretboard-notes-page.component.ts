import { Component, signal } from '@angular/core';
import { NoteQuizComponent } from 'features/note-quiz/ui/note-quiz.component';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';
import { FretboardNotesCheatSheetModalComponent } from './fretboard-notes-cheat-sheet-modal/fretboard-notes-cheat-sheet-modal.component';
import { FretboardNotesHelpModalComponent } from './fretboard-notes-help-modal/fretboard-notes-help-modal.component';

@Component({
  selector: 'app-fretboard-notes-page',
  imports: [
    NoteQuizComponent,
    FretboardNotesHelpModalComponent,
    FretboardNotesCheatSheetModalComponent,
    SectionTitleDirective
  ],
  templateUrl: './fretboard-notes-page.component.html',
  styleUrl: './fretboard-notes-page.component.css'
})
export class FretboardNotesPageComponent {
  /** Nas perguntas e no resultado o título, o subtítulo e o botão de ajuda somem; só aparecem na configuração. */
  protected readonly inSession = signal(false);
}
