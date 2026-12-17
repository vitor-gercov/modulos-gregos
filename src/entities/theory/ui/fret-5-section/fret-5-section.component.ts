import { Component, inject } from '@angular/core';
import { FretboardShortcutsService } from '../../lib/fretboard-shortcuts.service';
import { FretboardHighlightComponent } from '../fretboard-highlight/fretboard-highlight.component';

@Component({
  selector: 'app-fret-5-section',
  imports: [FretboardHighlightComponent],
  templateUrl: './fret-5-section.component.html',
  styleUrl: './fret-5-section.component.css'
})
export class Fret5SectionComponent {
  protected readonly shortcuts = inject(FretboardShortcutsService).fifthFret();
}
