import { Injectable, computed, inject, signal } from '@angular/core';
import { persistState } from 'shared/lib/persisted-state';
import { IntervalQuizService } from './interval-quiz.service';

const STORAGE_KEY = 'interval-quiz-setup';

/**
 * Intervalos escolhidos e variação da tônica na configuração do quiz de intervalos (modal de engrenagem). Ficam no localStorage
 * para que as próximas práticas já comecem com a última escolha. Quem escolhe (modal) e quem usa (quiz)
 * compartilham este estado.
 */
@Injectable({ providedIn: 'root' })
export class IntervalQuizSetupService {
  private readonly quiz = inject(IntervalQuizService);

  /** Semitons dos intervalos marcados; inicialmente 3m, 3M, 5J e 8J. */
  readonly selectedSemitones = signal<ReadonlySet<number>>(new Set(this.quiz.defaultSemitones));

  /** A nota de partida varia a cada pergunta (padrão) ou é sempre a mesma, C3 (RN-EAR-02). */
  readonly varyRoot = signal(true);

  /** Intervalos marcados, do menor ao maior. */
  readonly chosenIntervals = computed(() => this.quiz.options.filter(option => this.selectedSemitones().has(option.semitones)));
  readonly allSelected = computed(() => this.chosenIntervals().length === this.quiz.options.length);
  /** Só dá para começar com ao menos um intervalo (RN-EAR-07). */
  readonly canStart = computed(() => this.chosenIntervals().length > 0);
  /** Easter egg: recordes só aparecem e são registrados com todos os intervalos marcados e a tônica variando (RN-EAR-09). */
  readonly recordsEnabled = computed(() => this.allSelected() && this.varyRoot());

  constructor() {
    persistState({
      key: STORAGE_KEY,
      snapshot: () => ({ semitones: [...this.selectedSemitones()], varyRoot: this.varyRoot() }),
      restore: stored => {
        if (typeof stored !== 'object' || stored === null) return;
        const { semitones, varyRoot } = stored as Record<string, unknown>;
        if (Array.isArray(semitones)) {
          const valid = new Set(this.quiz.options.map(o => o.semitones));
          this.selectedSemitones.set(new Set(semitones.filter(value => valid.has(value))));
        }
        if (typeof varyRoot === 'boolean') this.varyRoot.set(varyRoot);
      }
    });
  }

  toggle(semitones: number): void {
    this.selectedSemitones.update(current => {
      const next = new Set(current);
      if (next.has(semitones)) next.delete(semitones);
      else next.add(semitones);
      return next;
    });
  }

  setVaryRoot(vary: boolean): void {
    this.varyRoot.set(vary);
  }

  /** Seleciona todos os intervalos; se já estão todos marcados, limpa a seleção. */
  toggleAll(): void {
    this.selectedSemitones.set(this.allSelected() ? new Set() : new Set(this.quiz.options.map(o => o.semitones)));
  }
}
