import { Component, inject } from '@angular/core';
import { ChordService } from '../../lib/chord.service';

@Component({
  selector: 'app-harmonic-field-section',
  templateUrl: './harmonic-field-section.component.html',
  styleUrl: './harmonic-field-section.component.css'
})
export class HarmonicFieldSectionComponent {
  private readonly chords = inject(ChordService);

  readonly key = 'C';
  readonly scale = this.chords.majorScale(this.key);
  readonly field = this.chords.harmonicField(this.key);
}
