import { Component, computed, inject } from '@angular/core';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';
import { RecordsEggComponent } from 'shared/ui/records-egg/records-egg.component';
import { QuizQuestionKind } from '../../model/note-quiz.model';
import { NoteQuizSetupService } from '../../model/note-quiz-setup.service';
import { NoteQuizService } from '../../model/note-quiz.service';

/**
 * Modal aberto pela engrenagem na tela "Notas no braço": escolha das cordas e das casas do exercício.
 * A escolha vive no `NoteQuizSetupService` (salva no localStorage), que o quiz lê ao começar.
 */
@Component({
  selector: 'app-note-quiz-settings-modal',
  imports: [HelpModalComponent, RecordsEggComponent],
  templateUrl: './note-quiz-settings-modal.component.html',
  styleUrls: ['../../../../shared/ui/quiz/quiz-settings.css']
})
export class NoteQuizSettingsModalComponent {
  protected readonly setup = inject(NoteQuizSetupService);
  protected readonly allFrets = inject(NoteQuizService).allFrets;

  /** Botões na ordem da 6ª (mais grave) à 1ª, a mesma da dica de prática. */
  protected readonly stringsLowToHigh = computed(() => [...this.setup.availableStrings()].reverse());
  protected readonly chosenStrings = this.setup.chosenStrings;
  protected readonly chosenFrets = this.setup.chosenFrets;
  protected readonly recordsEnabled = this.setup.recordsEnabled;
  protected readonly chosenKinds = this.setup.chosenKinds;
  protected readonly kinds = inject(NoteQuizService).questionKinds;

  protected isKindSelected(kind: QuizQuestionKind): boolean {
    return this.setup.selectedKinds().has(kind);
  }

  protected isStringSelected(id: string): boolean {
    return this.setup.selectedStringIds().has(id);
  }

  protected isFretSelected(fret: number): boolean {
    return this.setup.selectedFrets().has(fret);
  }

  /** Converte 4ª em 4. */
  protected stringNumber(number: string): string {
    return number.replace('ª', '');
  }
}
