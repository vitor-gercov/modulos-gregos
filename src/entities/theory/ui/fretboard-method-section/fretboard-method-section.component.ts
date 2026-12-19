import { Component } from '@angular/core';
import { FretboardMark } from '../../model/fretboard-shortcuts.model';
import { FretboardHighlightComponent } from '../fretboard-highlight/fretboard-highlight.component';

@Component({
  selector: 'app-fretboard-method-section',
  imports: [FretboardHighlightComponent],
  templateUrl: './fretboard-method-section.component.html',
  styleUrl: './fretboard-method-section.component.css'
})
export class FretboardMethodSectionComponent {
  protected readonly openStrings: FretboardMark[] = [1, 2, 3, 4, 5, 6].map(string => ({ string, fret: 0, role: 'neutral' }));
}
