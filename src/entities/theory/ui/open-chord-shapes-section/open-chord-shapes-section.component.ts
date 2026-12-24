import { Component, computed, inject, signal } from '@angular/core';
import { CagedService } from '../../lib/caged.service';
import { ChordService } from '../../lib/chord.service';
import { CagedForm, CagedQuality } from '../../model/caged.model';
import { ChordNotesComponent } from '../chord-notes/chord-notes.component';
import { ChordShapeBoardComponent } from '../chord-shape-board/chord-shape-board.component';

interface OpenShape {
  name: string;
  letter: CagedForm['letter'];
  quality: CagedQuality;
  /** Altura da tônica em semitons acima de C. */
  pitch: number;
}

const shape = (letter: CagedForm['letter'], pitch: number, quality: CagedQuality = 'major'): OpenShape => ({
  name: quality === 'major' ? letter : `${letter}m`,
  letter,
  quality,
  pitch
});

/**
 * Os oito shapes abertos (C, A, G, E, D, Am, Em e Dm), um de cada vez: as notas do acorde e, no braço, o grau em
 * cada ponto. Não há Cm nem Gm abertos: são os shapes de Am e Em três casas acima. Usada na aula "Sistema CAGED" e
 * no material de apoio de "Intervalos nos acordes".
 */
@Component({
  selector: 'app-open-chord-shapes-section',
  imports: [ChordNotesComponent, ChordShapeBoardComponent],
  templateUrl: './open-chord-shapes-section.component.html',
  styleUrls: ['../../../../shared/ui/quiz/quiz-settings.css', './open-chord-shapes-section.component.css']
})
export class OpenChordShapesSectionComponent {
  private readonly caged = inject(CagedService);
  private readonly chords = inject(ChordService);

  /** Uma linha de maiores e outra de menores. */
  readonly groups: readonly (readonly OpenShape[])[] = [
    [shape('C', 0), shape('A', 9), shape('G', 7), shape('E', 4), shape('D', 2)],
    [shape('A', 9, 'minor'), shape('E', 4, 'minor'), shape('D', 2, 'minor')]
  ];

  readonly selected = signal<OpenShape>(this.groups[0][0]);
  readonly form = computed(() => {
    const { pitch, quality, letter } = this.selected();
    return this.caged.forms(pitch, quality).find(form => form.letter === letter)!;
  });
  readonly notes = computed(() => this.chords.notes(this.selected().letter, this.selected().quality));
  readonly degrees = computed(() => (this.selected().quality === 'major' ? ['T', '3M', '5J'] : ['T', '3m', '5J']));
}
