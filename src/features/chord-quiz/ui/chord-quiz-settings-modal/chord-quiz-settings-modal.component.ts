import { Component, inject } from '@angular/core';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';
import { ChordQuizSetupService } from '../../model/chord-quiz-setup.service';
import { ChordQuizService } from '../../model/chord-quiz.service';

/**
 * Modal aberto pela engrenagem na tela "Intervalos nos acordes": só a escolha dos shapes. A escolha vive no
 * `ChordQuizSetupService` (salva no localStorage).
 */
@Component({
  selector: 'app-chord-quiz-settings-modal',
  imports: [HelpModalComponent],
  templateUrl: './chord-quiz-settings-modal.component.html',
  styleUrls: ['../../../../shared/ui/quiz/quiz-settings.css', './chord-quiz-settings-modal.component.css']
})
export class ChordQuizSettingsModalComponent {
  protected readonly setup = inject(ChordQuizSetupService);
  protected readonly shapes = inject(ChordQuizService).shapes;
}
