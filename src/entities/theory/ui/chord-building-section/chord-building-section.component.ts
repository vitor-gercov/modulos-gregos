import { Component, inject } from '@angular/core';
import { ChordService } from '../../lib/chord.service';
import { ChordNotesComponent } from '../chord-notes/chord-notes.component';

@Component({
  selector: 'app-chord-building-section',
  imports: [ChordNotesComponent],
  templateUrl: './chord-building-section.component.html',
  styleUrl: './chord-building-section.component.css'
})
export class ChordBuildingSectionComponent {
  private readonly chords = inject(ChordService);

  readonly scale = this.chords.majorScale('C');
  readonly scaleLabels = ['1', '2', '3', '4', '5', '6', '7'];
  readonly triad = this.chords.notes('C', 'major');
  readonly triadLabels = this.chords.type('major').tones.map(tone => tone.label);
}
