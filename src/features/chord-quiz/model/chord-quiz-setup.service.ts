import { Injectable, computed, inject, signal } from '@angular/core';
import { persistState } from 'shared/lib/persisted-state';
import { ChordQuizService } from './chord-quiz.service';

const STORAGE_KEY = 'chord-quiz-setup';

/** Shapes escolhidos no quiz "Intervalos nos acordes", salvos no `localStorage`. */
@Injectable({ providedIn: 'root' })
export class ChordQuizSetupService {
  private readonly quiz = inject(ChordQuizService);

  readonly selectedShapes = signal<ReadonlySet<string>>(new Set(this.quiz.shapes.map(shape => shape.name)));
  readonly chosenShapes = computed(() => this.quiz.shapes.filter(shape => this.selectedShapes().has(shape.name)));
  /** Só dá para começar com ao menos um shape. */
  readonly canStart = computed(() => this.chosenShapes().length > 0);

  constructor() {
    persistState({
      key: STORAGE_KEY,
      snapshot: () => ({ shapes: [...this.selectedShapes()] }),
      restore: stored => {
        if (typeof stored !== 'object' || stored === null) return;
        const { shapes } = stored as Record<string, unknown>;
        if (!Array.isArray(shapes)) return;
        const names = this.quiz.shapes.map(shape => shape.name);
        this.selectedShapes.set(new Set(names.filter(name => shapes.includes(name))));
      }
    });
  }

  toggleShape(name: string): void {
    this.selectedShapes.update(current => {
      const next = new Set(current);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  }
}
