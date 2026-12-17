import { Component, inject } from '@angular/core';
import { FretboardShortcutsService } from '../../lib/fretboard-shortcuts.service';
import { FretboardHighlightComponent } from '../fretboard-highlight/fretboard-highlight.component';

@Component({
  selector: 'app-fret-7-section',
  imports: [FretboardHighlightComponent],
  templateUrl: './fret-7-section.component.html',
  styleUrl: './fret-7-section.component.css'
})
export class Fret7SectionComponent {
  protected readonly shortcuts = inject(FretboardShortcutsService).seventhFret();
}
