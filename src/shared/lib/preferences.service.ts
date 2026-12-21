import { Injectable, computed, signal } from '@angular/core';
import { DominantHand, StringCount } from 'shared/types/preferences.type';
import { persistState } from './persisted-state';

const STORAGE_KEY = 'preferences';

export const STRING_COUNT_OPTIONS: readonly StringCount[] = [6, 5, 4];

/** Volume padrão dos sons do site, em % (0 = mudo). */
export const DEFAULT_VOLUME = 100;

/**
 * Preferências do usuário comuns a várias páginas (mão dominante, quantidade de cordas e volume dos sons).
 * Ficam no localStorage: persistem entre abas e entre visitas.
 */
@Injectable({ providedIn: 'root' })
export class PreferencesService {
  readonly dominantHand = signal<DominantHand>('right_handed');
  readonly stringCount = signal<StringCount>(6);
  /** Volume dos sons (jingles, treino de ouvido e metrônomo), de 0 a 100. */
  readonly volume = signal(DEFAULT_VOLUME);
  /** Ganho de 0 a 1 para aplicar nos sons. Curva quadrática: o ouvido percebe o volume em escala logarítmica, então 50% soa como "metade". */
  readonly volumeGain = computed(() => (this.volume() / 100) ** 2);
  /** `true` para canhotos: os diagramas de braço espelham. Use no lugar de comparar `dominantHand()` com texto. */
  readonly isLeftHanded = computed(() => this.dominantHand() === 'left_handed');

  constructor() {
    persistState({
      key: STORAGE_KEY,
      snapshot: () => ({ dominantHand: this.dominantHand(), stringCount: this.stringCount(), volume: this.volume() }),
      restore: stored => {
        if (typeof stored !== 'object' || stored === null) return;
        const { dominantHand, stringCount, volume } = stored as Record<string, unknown>;
        if (dominantHand === 'right_handed' || dominantHand === 'left_handed') {
          this.dominantHand.set(dominantHand);
        }
        if (STRING_COUNT_OPTIONS.some(option => option === stringCount)) {
          this.stringCount.set(stringCount as StringCount);
        }
        if (typeof volume === 'number' && Number.isFinite(volume)) {
          this.volume.set(Math.min(100, Math.max(0, Math.round(volume))));
        }
      }
    });
  }
}
