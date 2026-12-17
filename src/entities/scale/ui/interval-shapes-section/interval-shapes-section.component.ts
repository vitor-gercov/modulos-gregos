import { Component, computed, inject } from '@angular/core';
import { PreferencesService } from 'shared/lib/preferences.service';
import { Shape } from '../../model/shape.model';
import { ShapeComponent } from '../shape.component';
import { MAJOR_SHAPE, MINOR_SHAPE } from './interval-shapes.const';

const STRING_LABELS = ['e', 'B', 'G'];

@Component({
  selector: 'app-interval-shapes-section',
  imports: [ShapeComponent],
  templateUrl: './interval-shapes-section.component.html',
  styleUrl: './interval-shapes-section.component.css'
})
export class IntervalShapesSectionComponent {
  private readonly preferences = inject(PreferencesService);

  readonly isLeft = computed(() => this.preferences.dominantHand() === 'left_handed');

  /** Mesmo desenho de braço da página Shapes; canhotos veem o shape espelhado. */
  readonly shapes = computed(() => {
    const isLeft = this.isLeft();
    // Completa as linhas curtas até a largura do shape: sem isso, espelhar (canhoto) desalinha as colunas.
    const build = (title: string, rows: string[][]) => {
      const width = Math.max(...rows.map(r => r.length));
      const padded = rows.map(r => [...r, ...Array<string>(width - r.length).fill('')]);
      const ordered = isLeft ? padded.map(r => [...r].reverse()) : padded;
      return new Shape(
        title,
        Array<string>(width).fill(''),
        ordered.map((notes, i) => ({ guitarString: STRING_LABELS[i], notes }))
      );
    };
    return [build('Shape maior', MAJOR_SHAPE), build('Shape menor', MINOR_SHAPE)];
  });
}
