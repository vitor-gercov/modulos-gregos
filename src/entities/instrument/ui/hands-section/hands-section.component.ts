import { Component, computed, inject } from '@angular/core';
import { PreferencesService } from 'shared/lib/preferences.service';

/** Largura útil do diagrama (viewBox 360): espelhar = 380 - x. */
const MIRROR_AXIS = 380;
const FRET_X = [24, 102, 180, 258, 336];
const FINGER_X = [63, 141, 219, 297];
const STRING_Y = [21, 31.8, 42.6, 53.4, 64.2, 75];

@Component({
  selector: 'app-hands-section',
  templateUrl: './hands-section.component.html',
  styleUrls: ['../../../../shared/ui/neck/neck-svg.css', './hands-section.component.css']
})
export class HandsSectionComponent {
  private readonly preferences = inject(PreferencesService);

  readonly isLeft = this.preferences.isLeftHanded;
  /** Mão que pisa nas cordas (a do braço) e mão que toca (a da palheta). */
  readonly armHand = computed(() => (this.isLeft() ? 'direita' : 'esquerda'));
  readonly pickHand = computed(() => (this.isLeft() ? 'esquerda' : 'direita'));

  readonly strings = STRING_Y;

  /** Para canhotos o braço é espelhado: pestana à direita e casas crescendo para a esquerda. */
  readonly frets = computed(() => FRET_X.map(x => this.x(x)));
  readonly fingers = computed(() =>
    FINGER_X.map((x, i) => ({ finger: i + 1, fret: i + 5, x: this.x(x) }))
  );

  private x(value: number): number {
    return this.isLeft() ? MIRROR_AXIS - value : value;
  }
}
