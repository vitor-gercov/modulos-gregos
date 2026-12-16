import { Component, computed, effect, inject, output, signal } from '@angular/core';
import { Note } from 'entities/theory/model/fretboard.const';
import { PreferencesService } from 'shared/lib/preferences.service';
import { QuizAnswer, QuizQuestion } from '../model/note-quiz.model';
import { NoteQuizService } from '../model/note-quiz.service';

export type QuizPhase = 'setup' | 'playing' | 'result';

@Component({
  selector: 'app-note-quiz',
  templateUrl: './note-quiz.component.html',
  styleUrl: './note-quiz.component.css'
})
export class NoteQuizComponent {
  private readonly preferences = inject(PreferencesService);
  private readonly quiz = inject(NoteQuizService);

  protected readonly options = this.quiz.noteOptions;
  protected readonly phase = signal<QuizPhase>('setup');

  /** Avisa a página em que fase a sessão está (ela esconde o título durante as perguntas). */
  readonly phaseChange = output<QuizPhase>();

  constructor() {
    effect(() => this.phaseChange.emit(this.phase()));
  }

  // ── Configuração ──────────────────────────────────────────────
  /** Só as cordas da preferência "Quantidade de cordas" (mesma regra dos Shapes), renumeradas. */
  protected readonly availableStrings = computed(() => this.quiz.stringsFor(this.preferences.stringCount()));
  private readonly selectedIds = signal<ReadonlySet<string>>(
    new Set(this.quiz.allStrings.map(s => s.id))
  );
  protected readonly chosenStrings = computed(() =>
    this.availableStrings().filter(s => this.selectedIds().has(s.id))
  );

  // ── Sessão ────────────────────────────────────────────────────
  protected readonly questions = signal<QuizQuestion[]>([]);
  protected readonly index = signal(0);
  protected readonly answers = signal<QuizAnswer[]>([]);
  /** Nota escolhida na pergunta atual; enquanto não nula, o feedback é exibido. */
  protected readonly chosen = signal<Note | null>(null);
  private shownAt = 0;

  protected readonly current = computed(() => this.questions()[this.index()]);
  protected readonly lastAnswer = computed(() => (this.chosen() ? this.answers().at(-1) : undefined));
  protected readonly isLast = computed(() => this.index() === this.questions().length - 1);
  protected readonly progress = computed(() => {
    const total = this.questions().length;
    if (!total) return 0;
    return ((this.index() + (this.chosen() ? 1 : 0)) / total) * 100;
  });

  // ── Resultado ─────────────────────────────────────────────────
  private readonly summary = computed(() => this.quiz.summarize(this.answers()));
  protected readonly correctCount = computed(() => this.summary().correctCount);
  protected readonly averageSeconds = computed(() => this.summary().averageSeconds);
  protected readonly mistakes = computed(() => this.summary().mistakes);

  protected isSelected(id: string): boolean {
    return this.selectedIds().has(id);
  }

  protected toggleString(id: string): void {
    this.selectedIds.update(current => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  protected start(): void {
    const strings = this.chosenStrings();
    if (!strings.length) return;
    this.questions.set(this.quiz.generateQuestions(strings));
    this.index.set(0);
    this.answers.set([]);
    this.chosen.set(null);
    this.phase.set('playing');
    this.shownAt = performance.now();
  }

  protected answer(note: Note): void {
    if (this.chosen()) return;
    const seconds = (performance.now() - this.shownAt) / 1000;
    const question = this.current();
    this.answers.update(list => [...list, this.quiz.evaluate(question, note, seconds)]);
    this.chosen.set(note);
  }

  protected next(): void {
    if (!this.chosen()) return;
    if (this.isLast()) {
      this.phase.set('result');
      return;
    }
    this.index.update(i => i + 1);
    this.chosen.set(null);
    this.shownAt = performance.now();
  }

  protected backToSetup(): void {
    this.phase.set('setup');
  }

  protected optionState(note: Note): 'correct' | 'wrong' | 'dimmed' | null {
    const chosen = this.chosen();
    if (!chosen) return null;
    if (note === this.current().answer) return 'correct';
    return note === chosen ? 'wrong' : 'dimmed';
  }

  /** Converte 4ª em 4. */
  protected stringNumber(number: string): string {
    return number.replace('ª', '');
  }

  protected label(note: Note): string {
    return this.quiz.noteLabel(note);
  }

  protected formatSeconds(value: number): string {
    return value.toFixed(1).replace('.', ',');
  }
}
