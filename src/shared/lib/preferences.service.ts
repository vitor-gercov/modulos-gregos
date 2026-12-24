import { Injectable, computed, signal } from '@angular/core';
import { DominantHand } from 'shared/types/preferences.type';
import { persistState } from './persisted-state';

const STORAGE_KEY = 'preferences';

/** Volume padrão dos sons do site, em % (0 = mudo). */
export const DEFAULT_VOLUME = 100;

/**
 * Preferências do usuário comuns a várias páginas (mão dominante e volume dos sons).
 * Ficam no localStorage: persistem entre abas e entre visitas.
 */
@Injectable({ providedIn: 'root' })
export class PreferencesService {
  readonly dominantHand = signal<DominantHand>('right_handed');
  /** Volume dos sons (jingles, treino de ouvido e metrônomo), de 0 a 100. */
  readonly volume = signal(DEFAULT_VOLUME);
  /** Ganho de 0 a 1 para aplicar nos sons. Curva quadrática: o ouvido percebe o volume em escala logarítmica, então 50% soa como "metade". */
  readonly volumeGain = computed(() => (this.volume() / 100) ** 2);
  /** `true` para canhotos: os diagramas de braço espelham. Use no lugar de comparar `dominantHand()` com texto. */
  readonly isLeftHanded = computed(() => this.dominantHand() === 'left_handed');

  constructor() {
    persistState({
      key: STORAGE_KEY,
      snapshot: () => ({ dominantHand: this.dominantHand(), volume: this.volume() }),
      restore: stored => {
        if (typeof stored !== 'object' || stored === null) return;
        const { dominantHand, volume } = stored as Record<string, unknown>;
        if (dominantHand === 'right_handed' || dominantHand === 'left_handed') {
          this.dominantHand.set(dominantHand);
        }
        if (typeof volume === 'number' && Number.isFinite(volume)) {
          this.volume.set(Math.min(100, Math.max(0, Math.round(volume))));
        }
      }
    });
  }
}
