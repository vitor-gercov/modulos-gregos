import { Component, inject } from '@angular/core';
import { ChordService } from '../../lib/chord.service';
import { ChordNotesComponent } from '../chord-notes/chord-notes.component';

@Component({
  selector: 'app-major-minor-section',
  imports: [ChordNotesComponent],
  templateUrl: './major-minor-section.component.html',
  styleUrl: './major-minor-section.component.css'
})
export class MajorMinorSectionComponent {
  private readonly chords = inject(ChordService);

  readonly majorName = this.chords.name('C', 'major');
  readonly majorNotes = this.chords.notes('C', 'major');
  readonly majorLabels = this.chords.type('major').tones.map(tone => tone.label);
  readonly minorName = this.chords.name('C', 'minor');
  readonly minorNotes = this.chords.notes('C', 'minor');
  readonly minorLabels = this.chords.type('minor').tones.map(tone => tone.label);
}
