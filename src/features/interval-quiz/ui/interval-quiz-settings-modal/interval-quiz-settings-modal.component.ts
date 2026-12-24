import { Component, inject } from '@angular/core';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';
import { RecordsEggComponent } from 'shared/ui/records-egg/records-egg.component';
import { IntervalQuizSetupService } from '../../model/interval-quiz-setup.service';
import { IntervalQuizService } from '../../model/interval-quiz.service';

/**
 * Modal aberto pela engrenagem na tela "Treino de ouvido": escolha dos intervalos do exercício.
 * A escolha vive no `IntervalQuizSetupService` (salva no localStorage), que o quiz lê ao começar.
 */
@Component({
  selector: 'app-interval-quiz-settings-modal',
  imports: [HelpModalComponent, RecordsEggComponent],
  templateUrl: './interval-quiz-settings-modal.component.html',
  styleUrls: ['../../../../shared/ui/quiz/quiz-settings.css', './interval-quiz-settings-modal.component.css']
})
export class IntervalQuizSettingsModalComponent {
  protected readonly setup = inject(IntervalQuizSetupService);
  protected readonly options = inject(IntervalQuizService).options;
  protected readonly questionsPerSession = inject(IntervalQuizService).questionsPerSession;

  protected isSelected(semitones: number): boolean {
    return this.setup.selectedSemitones().has(semitones);
  }
}
