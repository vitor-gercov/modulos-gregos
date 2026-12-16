import { Component, computed, signal } from '@angular/core';
import { DominantHand, HandToggleComponent } from 'shared/ui/hand-toggle/hand-toggle.component';
import { ALL_NOTES, GUITAR_STRINGS, Note } from '../../model/fretboard.const';

@Component({
  selector: 'app-fretboard-map-section',
  imports: [HandToggleComponent],
  templateUrl: './fretboard-map-section.component.html',
  styleUrl: './fretboard-map-section.component.css'
})
export class FretboardMapSectionComponent {
  readonly dominantHand = signal<DominantHand>('right_handed');

  readonly fretboard = computed(() => {
    const isLeft = this.dominantHand() === 'left_handed';
    return GUITAR_STRINGS.map(s => {
      const frets = Array.from({ length: 13 }, (_, fret) =>
        ALL_NOTES[(s.startNote + fret) % 12] as Note
      );
      return {
        number: s.number,
        label: s.label,
        frets: isLeft ? [...frets].reverse() : frets,
      };
    });
  });

  readonly fretLabels = computed<number[]>(() => {
    const labels = Array.from({ length: 13 }, (_, i) => i);
    return this.dominantHand() === 'left_handed' ? [...labels].reverse() : labels;
  });

  isNatural(note: Note): boolean {
    return !note.includes('#');
  }
}
