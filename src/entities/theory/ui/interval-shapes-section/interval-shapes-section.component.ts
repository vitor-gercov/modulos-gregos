import { Component, computed, inject } from '@angular/core';
import { PreferencesService } from 'shared/lib/preferences.service';
import { MAJOR_SHAPE, MINOR_SHAPE } from '../../model/intervals.const';

@Component({
  selector: 'app-interval-shapes-section',
  templateUrl: './interval-shapes-section.component.html',
  styleUrl: './interval-shapes-section.component.css'
})
export class IntervalShapesSectionComponent {
  private readonly preferences = inject(PreferencesService);

  readonly scaleShapes = computed(() => {
    const isLeft = this.preferences.dominantHand() === 'left_handed';
    // Completa as linhas curtas até a largura do shape: sem isso, espelhar (canhoto) desalinha as colunas.
    const mirror = (rows: string[][]) => {
      const width = Math.max(...rows.map(r => r.length));
      const padded = rows.map(r => [...r, ...Array<string>(width - r.length).fill('')]);
      return isLeft ? padded.map(r => r.reverse()) : padded;
    };
    return [
      { label: 'Maior', rows: mirror(MAJOR_SHAPE) },
      { label: 'Menor', rows: mirror(MINOR_SHAPE) },
    ];
  });
}
