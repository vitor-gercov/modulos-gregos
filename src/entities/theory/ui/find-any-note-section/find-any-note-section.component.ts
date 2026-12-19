import { Component, input } from '@angular/core';
import { HelpModalLinkComponent } from 'shared/ui/help-modal-link/help-modal-link.component';
import { FretboardMark } from '../../model/fretboard-shortcuts.model';
import { FretboardHighlightComponent } from '../fretboard-highlight/fretboard-highlight.component';

@Component({
  selector: 'app-find-any-note-section',
  imports: [FretboardHighlightComponent, HelpModalLinkComponent],
  templateUrl: './find-any-note-section.component.html',
  styleUrl: './find-any-note-section.component.css'
})
export class FindAnyNoteSectionComponent {
  /** Mostra o convite e o link "Pratique no quiz" no fim; desligue onde o usuário já está no quiz. */
  readonly showPracticeLink = input(true);

  /** Exemplo 1: F# na 3ª corda, um semitom antes da casa 12. */
  protected readonly sharpOnThird: FretboardMark[] = [
    { string: 3, fret: 0, role: 'neutral' },
    { string: 3, fret: 12, role: 'neutral' },
    { string: 3, fret: 11, role: 'target' }
  ];

  /** Exemplo 2: F# na 2ª corda, duas casas depois da casa 5 (que é a nota da 1ª corda solta). */
  protected readonly sharpOnSecond: FretboardMark[] = [
    { string: 1, fret: 0, role: 'neutral' },
    { string: 2, fret: 5, role: 'neutral' },
    { string: 2, fret: 7, role: 'target' }
  ];
}
