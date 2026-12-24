import { Component, signal } from '@angular/core';
import { NoteQuizComponent } from 'features/note-quiz/ui/note-quiz.component';
import { NoteQuizSettingsModalComponent } from 'features/note-quiz/ui/note-quiz-settings-modal/note-quiz-settings-modal.component';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';
import { SpeechBubbleComponent } from 'shared/ui/speech-bubble/speech-bubble.component';
import { FretboardNotesCheatSheetModalComponent } from './fretboard-notes-cheat-sheet-modal/fretboard-notes-cheat-sheet-modal.component';
import { FretboardNotesFindNotesModalComponent } from './fretboard-notes-find-notes-modal/fretboard-notes-find-notes-modal.component';
import { FretboardNotesHelpModalComponent } from './fretboard-notes-help-modal/fretboard-notes-help-modal.component';

@Component({
  selector: 'app-fretboard-notes-page',
  imports: [
    NoteQuizComponent,
    NoteQuizSettingsModalComponent,
    FretboardNotesHelpModalComponent,
    FretboardNotesFindNotesModalComponent,
    FretboardNotesCheatSheetModalComponent,
    SectionTitleDirective,
    SpeechBubbleComponent
  ],
  templateUrl: './fretboard-notes-page.component.html',
  styleUrls: ['../../../shared/ui/quiz/quiz-page.css']
})
export class FretboardNotesPageComponent {
  /** Nas perguntas e no resultado o título, o subtítulo e o botão de ajuda somem; só aparecem na configuração. */
  protected readonly inSession = signal(false);
}
