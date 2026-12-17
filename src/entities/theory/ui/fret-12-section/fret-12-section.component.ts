import { Component, inject } from '@angular/core';
import { FretboardShortcutsService } from '../../lib/fretboard-shortcuts.service';
import { FretboardHighlightComponent } from '../fretboard-highlight/fretboard-highlight.component';

@Component({
  selector: 'app-fret-12-section',
  imports: [FretboardHighlightComponent],
  templateUrl: './fret-12-section.component.html',
  styleUrl: './fret-12-section.component.css'
})
export class Fret12SectionComponent {
  protected readonly shortcuts = inject(FretboardShortcutsService).twelfthFret();
}
