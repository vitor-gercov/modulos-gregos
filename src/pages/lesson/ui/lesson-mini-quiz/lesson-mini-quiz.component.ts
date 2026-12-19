import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Note } from 'entities/theory/model/fretboard.const';
import { FretboardPositionComponent } from 'entities/theory/ui';
import { LessonMiniQuiz } from 'features/beginner-lessons/model/lesson.model';
import { QuizAnswer, QuizQuestion } from 'features/note-quiz/model/note-quiz.model';
import { NoteQuizService } from 'features/note-quiz/model/note-quiz.service';
import { SECTIONS } from 'shared/config';
import { FeedbackSoundService } from 'shared/lib/feedback-sound.service';

type MiniQuizPhase = 'idle' | 'playing' | 'result';

/**
 * "Teste o que aprendeu": mini-quiz no fim das aulas de braço (F2). Usa o motor do quiz "Notas no braço"
 * (`NoteQuizService`), só com as cordas e casas da aula, sem tempo, sem recorde e sem salvar nada.
 * Começa parado: as perguntas são sorteadas só ao clicar (nada aleatório no HTML do servidor).
 */
@Component({
  selector: 'app-lesson-mini-quiz',
  imports: [FretboardPositionComponent, RouterLink],
  templateUrl: './lesson-mini-quiz.component.html',
  styleUrl: './lesson-mini-quiz.component.css'
})
export class LessonMiniQuizComponent {
  private readonly quiz = inject(NoteQuizService);
  private readonly feedback = inject(FeedbackSoundService);

  readonly config = input.required<LessonMiniQuiz>();

  protected readonly options = this.quiz.noteOptions;
  protected readonly strings = this.quiz.allStrings;
  protected readonly practicePath = SECTIONS.fretboardNotes.path;

  protected readonly phase = signal<MiniQuizPhase>('idle');
  protected readonly questions = signal<QuizQuestion[]>([]);
  protected readonly index = signal(0);
  protected readonly answers = signal<QuizAnswer[]>([]);
  /** Nota escolhida na pergunta atual; enquanto não nula, o feedback aparece. */
  protected readonly chosen = signal<Note | null>(null);

  protected readonly current = computed(() => this.questions()[this.index()]);
  protected readonly currentStringIndex = computed(() =>
    this.strings.findIndex(string => string.id === this.current().string.id)
  );
  protected readonly lastAnswer = computed(() => (this.chosen() ? this.answers().at(-1) : undefined));
  protected readonly isLast = computed(() => this.index() === this.questions().length - 1);
  protected readonly correctCount = computed(() => this.answers().filter(answer => answer.correct).length);
  protected readonly mistakes = computed(() => this.answers().filter(answer => !answer.correct));

  constructor() {
    // A página da aula reaproveita o componente ao trocar de aula: um quiz novo começa do zero.
    effect(() => {
      this.config();
      untracked(() => this.phase.set('idle'));
    });
  }

  protected start(): void {
    const { frets, stringIds, total = 5 } = this.config();
    const strings = stringIds ? this.strings.filter(string => stringIds.includes(string.id)) : this.strings;
    this.questions.set(this.quiz.generateQuestions(strings, frets, total));
    this.index.set(0);
    this.answers.set([]);
    this.chosen.set(null);
    this.phase.set(this.questions().length ? 'playing' : 'idle');
  }

  protected answer(note: Note): void {
    if (this.chosen()) return;
    const result = this.quiz.evaluate(this.current(), note, 0);
    this.answers.update(list => [...list, result]);
    this.chosen.set(note);
    if (result.correct) this.feedback.playCorrect();
    else this.feedback.playWrong();
  }

  protected next(): void {
    if (!this.chosen()) return;
    if (this.isLast()) {
      this.phase.set('result');
      this.feedback.playResult();
      return;
    }
    this.index.update(i => i + 1);
    this.chosen.set(null);
  }

  protected optionState(note: Note): 'correct' | 'wrong' | 'dimmed' | null {
    const chosen = this.chosen();
    if (!chosen) return null;
    if (note === this.current().answer) return 'correct';
    return note === chosen ? 'wrong' : 'dimmed';
  }

  protected label(note: Note): string {
    return this.quiz.noteLabel(note);
  }

  /** "4ª" → "4". */
  protected stringNumber(number: string): string {
    return number.replace('ª', '');
  }
}
