import { Injectable, WritableSignal, computed, inject, signal } from '@angular/core';
import { persistState } from 'shared/lib/persisted-state';
import { AskedDegree, CagedLetter, ChordQualityFilter } from './chord-quiz.model';
import { ChordQuizService } from './chord-quiz.service';

const STORAGE_KEY = 'chord-quiz-setup';
const QUALITIES: readonly ChordQualityFilter[] = ['major', 'minor', 'both'];
/** C, D, E, G e A: os acordes abertos, que dão perguntas variadas desde a primeira sessão. */
const DEFAULT_PITCHES = [0, 2, 4, 7, 9];

/** Escolhas do quiz "Intervalos nos acordes", salvas no `localStorage`. */
@Injectable({ providedIn: 'root' })
export class ChordQuizSetupService {
  private readonly quiz = inject(ChordQuizService);
  private readonly pitches = Array.from({ length: 12 }, (_, pitch) => pitch);

  readonly quality = signal<ChordQualityFilter>('major');
  /** Tônicas marcadas (0 = C … 11 = B); valem para maiores e menores. */
  readonly selectedPitches = signal<ReadonlySet<number>>(new Set(DEFAULT_PITCHES));
  readonly selectedDegrees = signal<ReadonlySet<AskedDegree>>(new Set<AskedDegree>(['root']));
  readonly selectedShapes = signal<ReadonlySet<CagedLetter>>(new Set<CagedLetter>(['A', 'E']));
  readonly showFretNumbers = signal(true);

  readonly chosenChords = computed(() =>
    this.quiz.chords.filter(
      chord => (this.quality() === 'both' || chord.quality === this.quality()) && this.selectedPitches().has(chord.pitch)
    )
  );
  readonly chosenDegrees = computed(() =>
    this.quiz.degrees.map(degree => degree.id).filter(id => this.selectedDegrees().has(id))
  );
  readonly chosenShapes = computed(() => this.quiz.shapeLetters.filter(letter => this.selectedShapes().has(letter)));
  readonly allPitchesSelected = computed(() => this.selectedPitches().size === this.pitches.length);
  /** Só dá para começar com ao menos um acorde, um grau e uma forma. */
  readonly canStart = computed(
    () => this.chosenChords().length > 0 && this.chosenDegrees().length > 0 && this.chosenShapes().length > 0
  );

  constructor() {
    persistState({
      key: STORAGE_KEY,
      snapshot: () => ({
        quality: this.quality(),
        pitches: [...this.selectedPitches()],
        degrees: [...this.selectedDegrees()],
        shapes: [...this.selectedShapes()],
        showFretNumbers: this.showFretNumbers()
      }),
      restore: stored => {
        if (typeof stored !== 'object' || stored === null) return;
        const { quality, pitches, degrees, shapes, showFretNumbers } = stored as Record<string, unknown>;
        const validQuality = QUALITIES.find(option => option === quality);
        if (validQuality) this.quality.set(validQuality);
        this.restoreSet(this.selectedPitches, pitches, this.pitches);
        this.restoreSet(this.selectedDegrees, degrees, this.quiz.degrees.map(degree => degree.id));
        this.restoreSet(this.selectedShapes, shapes, this.quiz.shapeLetters);
        if (typeof showFretNumbers === 'boolean') this.showFretNumbers.set(showFretNumbers);
      }
    });
  }

  togglePitch(pitch: number): void {
    this.toggle(this.selectedPitches, pitch);
  }

  /** Seleciona os 12 acordes; se já estão todos marcados, limpa a seleção. */
  toggleAllPitches(): void {
    this.selectedPitches.set(new Set(this.allPitchesSelected() ? [] : this.pitches));
  }

  toggleDegree(degree: AskedDegree): void {
    this.toggle(this.selectedDegrees, degree);
  }

  toggleShape(letter: CagedLetter): void {
    this.toggle(this.selectedShapes, letter);
  }

  private toggle<T>(target: WritableSignal<ReadonlySet<T>>, value: T): void {
    target.update(current => {
      const next = new Set(current);
      if (!next.delete(value)) next.add(value);
      return next;
    });
  }

  /** Aplica a lista salva, descartando o que não existe; se não for uma lista, mantém o padrão. */
  private restoreSet<T>(target: WritableSignal<ReadonlySet<T>>, stored: unknown, valid: readonly T[]): void {
    if (Array.isArray(stored)) target.set(new Set(valid.filter(value => stored.includes(value))));
  }
}
