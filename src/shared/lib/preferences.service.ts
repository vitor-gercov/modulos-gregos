import { Injectable, PLATFORM_ID, afterNextRender, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DominantHand, StringCount } from 'shared/types/preferences.type';

const STORAGE_KEY = 'preferences';

export const STRING_COUNT_OPTIONS: readonly StringCount[] = [6, 5, 4];

/**
 * Preferências do usuário comuns a várias páginas (mão dominante e quantidade de cordas).
 * Ficam no localStorage: persistem entre abas e entre visitas.
 */
@Injectable({ providedIn: 'root' })
export class PreferencesService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly dominantHand = signal<DominantHand>('right_handed');
  readonly stringCount = signal<StringCount>(6);

  /** Só persiste depois de ler o que já estava salvo (evita sobrescrever com o padrão). */
  private readonly restored = signal(false);

  constructor() {
    // Lê o localStorage só depois da hidratação, para o HTML do cliente bater com o do servidor.
    afterNextRender(() => {
      this.restore();
      this.restored.set(true);
    });

    effect(() => {
      const preferences = { dominantHand: this.dominantHand(), stringCount: this.stringCount() };
      if (this.isBrowser && this.restored()) this.save(preferences);
    });
  }

  private restore(): void {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
      if (typeof stored !== 'object' || stored === null) return;
      const { dominantHand, stringCount } = stored as Record<string, unknown>;
      if (dominantHand === 'right_handed' || dominantHand === 'left_handed') {
        this.dominantHand.set(dominantHand);
      }
      if (STRING_COUNT_OPTIONS.some(option => option === stringCount)) {
        this.stringCount.set(stringCount as StringCount);
      }
    } catch {
      // armazenamento indisponível ou JSON inválido: mantém os padrões
    }
  }

  private save(preferences: { dominantHand: DominantHand; stringCount: StringCount }): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // armazenamento indisponível (modo privado, cota…): vale só até recarregar
    }
  }
}
