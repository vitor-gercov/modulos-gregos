import { Component, computed, signal } from '@angular/core';
import { DominantHand, HandToggleComponent } from 'shared/ui/hand-toggle/hand-toggle.component';
import { MAJOR_SHAPE, MINOR_SHAPE } from '../../model/intervals.const';

@Component({
  selector: 'app-interval-shapes-section',
  imports: [HandToggleComponent],
  templateUrl: './interval-shapes-section.component.html',
  styleUrl: './interval-shapes-section.component.css'
})
export class IntervalShapesSectionComponent {
  readonly dominantHand = signal<DominantHand>('right_handed');

  readonly scaleShapes = computed(() => {
    const isLeft = this.dominantHand() === 'left_handed';
    const flip = (rows: string[][]) => !isLeft ? rows : rows.map(r => [...r].reverse());
    return [
      { label: 'Maior', rows: flip(MAJOR_SHAPE) },
      { label: 'Menor', rows: flip(MINOR_SHAPE) },
    ];
  });
}
