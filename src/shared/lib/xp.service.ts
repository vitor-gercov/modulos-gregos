import { Injectable, computed } from '@angular/core';
import { persistedSignal } from './persisted-state';
import { levelProgress } from './xp';

const STORAGE_KEY = 'xp';

/** XP da pessoa, salvo no localStorage. Só o total é guardado; o nível é calculado (RN-XP). */
@Injectable({ providedIn: 'root' })
export class XpService {
  private readonly total = persistedSignal(STORAGE_KEY, 0, {
    parse: stored => (Number.isSafeInteger(stored) && (stored as number) >= 0 ? (stored as number) : undefined)
  });

  readonly totalXp = this.total.asReadonly();
  readonly progress = computed(() => levelProgress(this.totalXp()));

  /** Soma o XP de um acerto em quiz. */
  addCorrectAnswer(): void {
    this.total.update(xp => xp + 1);
  }
}
