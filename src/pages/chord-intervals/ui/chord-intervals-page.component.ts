import { Component, signal } from '@angular/core';
import { ChordQuizSettingsModalComponent } from 'features/chord-quiz/ui/chord-quiz-settings-modal/chord-quiz-settings-modal.component';
import { ChordQuizComponent } from 'features/chord-quiz/ui/chord-quiz.component';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';
import { SpeechBubbleComponent } from 'shared/ui/speech-bubble/speech-bubble.component';
import { ChordIntervalsCheatSheetModalComponent } from './chord-intervals-cheat-sheet-modal/chord-intervals-cheat-sheet-modal.component';
import { ChordIntervalsHelpModalComponent } from './chord-intervals-help-modal/chord-intervals-help-modal.component';
import { ChordIntervalsNotesModalComponent } from './chord-intervals-notes-modal/chord-intervals-notes-modal.component';

@Component({
  selector: 'app-chord-intervals-page',
  imports: [
    ChordQuizComponent,
    ChordQuizSettingsModalComponent,
    ChordIntervalsHelpModalComponent,
    ChordIntervalsNotesModalComponent,
    ChordIntervalsCheatSheetModalComponent,
    SectionTitleDirective,
    SpeechBubbleComponent
  ],
  templateUrl: './chord-intervals-page.component.html',
  styleUrls: ['../../../shared/ui/quiz/quiz-page.css']
})
export class ChordIntervalsPageComponent {
  /** Nas perguntas e no resultado o título e o balão somem; só aparecem antes de começar. */
  protected readonly inSession = signal(false);
}
