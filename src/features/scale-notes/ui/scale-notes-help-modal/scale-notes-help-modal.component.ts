import { Component, computed, signal } from '@angular/core';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';
import { HelpModalLinkComponent } from 'shared/ui/help-modal-link/help-modal-link.component';
import {
  IntervalsTableSectionComponent,
  ScaleIntervalsSectionComponent,
  TonesSemitonesSectionComponent
} from 'entities/theory/ui';
import { IntervalShapesSectionComponent } from 'entities/scale/ui/interval-shapes-section/interval-shapes-section.component';
import { LESSON_SLUGS, lessonPath } from 'shared/config';

const INTERVAL_SYMBOLS = ['T', '2m', '2M', '3m', '3M', '4J', 'TT', '5J', '6m', '6M', '7m', '7M'] as const;
type IntervalSymbol = typeof INTERVAL_SYMBOLS[number];

// Strings in display order (high → low), offset in semitones from low E (6th string tonic)
const GUITAR_STRINGS = [
  { label: 'e', offset: 0 }, // 1st string (E4)
  { label: 'B', offset: 7 }, // 2nd string (B3)
  { label: 'G', offset: 3 }, // 3rd string (G3)
  { label: 'D', offset: 10 }, // 4th string (D3)
  { label: 'A', offset: 5 }, // 5th string (A2)
  { label: 'E', offset: 0 }, // 6th string (E2) — tonic
] as const;

@Component({
  selector: 'app-scale-notes-help-modal',
  imports: [
    HelpModalComponent,
    HelpModalLinkComponent,
    TonesSemitonesSectionComponent,
    IntervalsTableSectionComponent,
    ScaleIntervalsSectionComponent,
    IntervalShapesSectionComponent
  ],
  templateUrl: './scale-notes-help-modal.component.html',
  styleUrl: './scale-notes-help-modal.component.css'
})
export class ScaleNotesHelpModalComponent {
  readonly lessonPath = lessonPath(LESSON_SLUGS.intervals);

  // Estado abaixo: usado apenas pela seção comentada "Guia no instrumento" do template.
  readonly dominantHand = signal<'right_handed' | 'left_handed'>('right_handed');

  readonly fretboard = computed(() => {
    const isLeft = this.dominantHand() === 'left_handed';
    return GUITAR_STRINGS.map(s => {
      const frets = Array.from({ length: 13 }, (_, fret) =>
        INTERVAL_SYMBOLS[(s.offset + fret) % 12] as IntervalSymbol
      );
      return { label: s.label, frets: isLeft ? [...frets].reverse() : frets };
    });
  });

  readonly fretLabels = computed<number[]>(() => {
    const labels = Array.from({ length: 13 }, (_, i) => i);
    return this.dominantHand() === 'left_handed' ? [...labels].reverse() : labels;
  });
}
