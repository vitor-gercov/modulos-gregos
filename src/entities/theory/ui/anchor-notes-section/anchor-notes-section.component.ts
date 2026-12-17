import { Component } from '@angular/core';
import { FretboardMark } from '../../model/fretboard-shortcuts.model';
import { FretboardHighlightComponent } from '../fretboard-highlight/fretboard-highlight.component';

@Component({
  selector: 'app-anchor-notes-section',
  imports: [FretboardHighlightComponent],
  templateUrl: './anchor-notes-section.component.html',
  styleUrl: './anchor-notes-section.component.css'
})
export class AnchorNotesSectionComponent {
  /** Casas marcadas do espelho, mais a corda solta, nas duas cordas das notas âncora (6ª e 5ª). */
  protected readonly anchors: FretboardMark[] = [6, 5].flatMap(string =>
    [0, 3, 5, 7, 9, 12].map(fret => ({ string, fret, role: 'neutral' as const }))
  );
}
