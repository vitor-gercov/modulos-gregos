import { Component, computed, inject } from '@angular/core';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';
import { ChordQuizSetupService } from '../../model/chord-quiz-setup.service';
import { ChordQualityFilter } from '../../model/chord-quiz.model';
import { ChordQuizService } from '../../model/chord-quiz.service';

/**
 * Modal aberto pela engrenagem na tela "Intervalos nos acordes": tipo de acorde, acordes, graus, formas e
 * numeração das casas. As escolhas vivem no `ChordQuizSetupService` (salvas no localStorage).
 */
@Component({
  selector: 'app-chord-quiz-settings-modal',
  imports: [HelpModalComponent],
  templateUrl: './chord-quiz-settings-modal.component.html',
  styleUrls: ['../../../../shared/ui/quiz/quiz-settings.css', './chord-quiz-settings-modal.component.css']
})
export class ChordQuizSettingsModalComponent {
  private readonly quiz = inject(ChordQuizService);
  protected readonly setup = inject(ChordQuizSetupService);

  protected readonly degrees = this.quiz.degrees;
  protected readonly shapes = this.quiz.shapeLetters;
  protected readonly qualities: readonly { id: ChordQualityFilter; label: string }[] = [
    { id: 'major', label: 'Maiores' },
    { id: 'minor', label: 'Menores' },
    { id: 'both', label: 'Todos' }
  ];

  /** Os 12 botões de acorde, com a cifra do tipo escolhido; com "Todos", as duas tônicas quando diferem (`Db/C#`). */
  protected readonly chords = computed(() => {
    const quality = this.setup.quality();
    const name = (kind: 'major' | 'minor', pitch: number) =>
      this.quiz.chords.find(chord => chord.quality === kind && chord.pitch === pitch)!.name;
    return Array.from({ length: 12 }, (_, pitch) => {
      if (quality !== 'both') return { pitch, label: name(quality, pitch) };
      const major = name('major', pitch);
      const minorRoot = name('minor', pitch).slice(0, -1);
      return { pitch, label: major === minorRoot ? major : `${major}/${minorRoot}` };
    });
  });
}
