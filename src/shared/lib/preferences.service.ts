import { Injectable, computed, signal } from '@angular/core';
import { DominantHand, StringCount } from 'shared/types/preferences.type';
import { persistState } from './persisted-state';

const STORAGE_KEY = 'preferences';

export const STRING_COUNT_OPTIONS: readonly StringCount[] = [6, 5, 4];

/**
 * Preferências do usuário comuns a várias páginas (mão dominante e quantidade de cordas).
 * Ficam no localStorage: persistem entre abas e entre visitas.
 */
@Injectable({ providedIn: 'root' })
export class PreferencesService {
  readonly dominantHand = signal<DominantHand>('right_handed');
  readonly stringCount = signal<StringCount>(6);
  /** `true` para canhotos: os diagramas de braço espelham. Use no lugar de comparar `dominantHand()` com texto. */
  readonly isLeftHanded = computed(() => this.dominantHand() === 'left_handed');

  constructor() {
    persistState({
      key: STORAGE_KEY,
      snapshot: () => ({ dominantHand: this.dominantHand(), stringCount: this.stringCount() }),
      restore: stored => {
        if (typeof stored !== 'object' || stored === null) return;
        const { dominantHand, stringCount } = stored as Record<string, unknown>;
        if (dominantHand === 'right_handed' || dominantHand === 'left_handed') {
          this.dominantHand.set(dominantHand);
        }
        if (STRING_COUNT_OPTIONS.some(option => option === stringCount)) {
          this.stringCount.set(stringCount as StringCount);
        }
      }
    });
  }
}
