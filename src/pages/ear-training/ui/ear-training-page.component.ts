import { Component, signal } from '@angular/core';
import { IntervalQuizSettingsModalComponent } from 'features/interval-quiz/ui/interval-quiz-settings-modal/interval-quiz-settings-modal.component';
import { IntervalQuizComponent } from 'features/interval-quiz/ui/interval-quiz.component';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';
import { SpeechBubbleComponent } from 'shared/ui/speech-bubble/speech-bubble.component';
import { EarTrainingHelpModalComponent } from './ear-training-help-modal/ear-training-help-modal.component';
import { EarTrainingIntervalsModalComponent } from './ear-training-intervals-modal/ear-training-intervals-modal.component';
import { EarTrainingSongsModalComponent } from './ear-training-songs-modal/ear-training-songs-modal.component';

@Component({
  selector: 'app-ear-training-page',
  imports: [
    IntervalQuizComponent,
    IntervalQuizSettingsModalComponent,
    EarTrainingHelpModalComponent,
    EarTrainingIntervalsModalComponent,
    EarTrainingSongsModalComponent,
    SectionTitleDirective,
    SpeechBubbleComponent
  ],
  templateUrl: './ear-training-page.component.html',
  styleUrls: ['../../../shared/ui/quiz/quiz-page.css']
})
export class EarTrainingPageComponent {
  /** Nas perguntas e no resultado o título, o balão e o material de apoio somem; só aparecem antes de começar. */
  protected readonly inSession = signal(false);
}
