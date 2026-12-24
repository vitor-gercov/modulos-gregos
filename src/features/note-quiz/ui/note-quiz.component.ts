import { Component, computed, effect, inject, output, signal } from '@angular/core';
import { Note } from 'entities/theory/model/fretboard.const';
import { FretboardPositionComponent, FretboardPositionMark } from 'entities/theory/ui';
import { FeedbackSoundService } from 'shared/lib/feedback-sound.service';
import { RecordBadgeComponent } from 'shared/ui/record-badge/record-badge.component';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';
import { QuizAnswer, QuizQuestion } from '../model/note-quiz.model';
import { NoteQuizRecordService, QuizRecordOutcome } from '../model/note-quiz-record.service';
import { NoteQuizSetupService } from '../model/note-quiz-setup.service';
import { NoteQuizService } from '../model/note-quiz.service';

export type QuizPhase = 'setup' | 'playing' | 'result';

@Component({
  selector: 'app-note-quiz',
  imports: [FretboardPositionComponent, RecordBadgeComponent, SectionTitleDirective],
  templateUrl: './note-quiz.component.html',
  styleUrl: './note-quiz.component.css'
})
export class NoteQuizComponent {
  private readonly quiz = inject(NoteQuizService);
  private readonly feedback = inject(FeedbackSoundService);
  private readonly setup = inject(NoteQuizSetupService);
  private readonly records = inject(NoteQuizRecordService);

  protected readonly options = this.quiz.noteOptions;
  /** Casas oferecidas como botões no mobile nas perguntas de posição (0 = corda solta). */
  protected readonly frets = this.quiz.allFrets;
  protected readonly phase = signal<QuizPhase>('setup');

  /** Avisa a página em que fase a sessão está (ela esconde o título durante as perguntas). */
  readonly phaseChange = output<QuizPhase>();

  constructor() {
    effect(() => this.phaseChange.emit(this.phase()));
  }

  // ── Configuração (escolhida no modal da engrenagem; ver NoteQuizSetupService) ──
  protected readonly availableStrings = this.setup.availableStrings;
  protected readonly chosenStrings = this.setup.chosenStrings;
  protected readonly chosenFrets = this.setup.chosenFrets;
  protected readonly chosenKinds = this.setup.chosenKinds;
  protected readonly canStart = this.setup.canStart;
  protected readonly hideNeck = this.setup.hideNeck;

  // ── Sessão ────────────────────────────────────────────────────
  protected readonly questions = signal<QuizQuestion[]>([]);
  protected readonly index = signal(0);
  protected readonly answers = signal<QuizAnswer[]>([]);
  /** Nota escolhida na pergunta atual; enquanto não nula, o feedback é exibido. */
  protected readonly chosen = signal<Note | null>(null);
  private shownAt = 0;
  /** Valor de `recordsEnabled` quando a sessão começou: só então o recorde conta e aparece. */
  private recordsOnSession = false;

  protected readonly current = computed(() => this.questions()[this.index()]);
  protected readonly lastAnswer = computed(() => (this.chosen() ? this.answers().at(-1) : undefined));
  /** Posição da corda da pergunta entre as cordas exibidas no braço de apoio. */
  protected readonly currentStringIndex = computed(() =>
    this.availableStrings().findIndex(s => s.id === this.current().string.id)
  );
  /** Perguntas "onde fica a nota?": a resposta é tocar numa casa do braço, não escolher uma nota (RN-QZ-15). */
  protected readonly isPosition = computed(() => this.current().kind === 'position');
  /** Casas da corda onde soa a nota pedida (só em `position`; 0 e 12 são a mesma nota). */
  protected readonly correctFrets = computed(() => {
    const question = this.current();
    return question.kind === 'position' ? this.quiz.fretsOfNote(question.string, question.answer) : [];
  });
  /** Depois de responder, o braço revela as casas certas e, se errou, a casa tocada. */
  protected readonly marks = computed<FretboardPositionMark[]>(() => {
    const last = this.lastAnswer();
    if (!last || last.question.kind !== 'position') return [];
    const marks: FretboardPositionMark[] = this.correctFrets().map(fret => ({
      fret,
      note: last.question.answer,
      state: 'correct'
    }));
    if (!last.correct && last.chosenFret !== undefined) {
      marks.push({ fret: last.chosenFret, note: last.chosen, state: 'wrong' });
    }
    return marks;
  });
  protected readonly isLast = computed(() => this.index() === this.questions().length - 1);
  protected readonly progress = computed(() => {
    const total = this.questions().length;
    if (!total) return 0;
    return ((this.index() + (this.chosen() ? 1 : 0)) / total) * 100;
  });

  // ── Resultado ─────────────────────────────────────────────────
  /** Como a sessão concluída se saiu frente ao recorde salvo; `null` fora da tela de resultado. */
  protected readonly record = signal<QuizRecordOutcome | null>(null);
  private readonly summary = computed(() => this.quiz.summarize(this.answers()));
  protected readonly correctCount = computed(() => this.summary().correctCount);
  /** Gabaritou: todas as perguntas certas (a contagem de acertos ganha o estilo dourado). */
  protected readonly perfect = computed(() => this.answers().length > 0 && this.correctCount() === this.answers().length);
  protected readonly averageSeconds = computed(() => this.summary().averageSeconds);
  protected readonly mistakes = computed(() => this.summary().mistakes);

  protected start(): void {
    if (!this.canStart()) return;
    this.questions.set(
      this.quiz.generateQuestions(this.chosenStrings(), this.chosenFrets(), this.quiz.questionsPerSession, this.setup.chosenKinds())
    );
    this.index.set(0);
    this.answers.set([]);
    this.chosen.set(null);
    this.record.set(null);
    this.recordsOnSession = this.setup.recordsEnabled();
    this.phase.set('playing');
    this.shownAt = performance.now();
  }

  protected answer(note: Note): void {
    if (this.chosen()) return;
    const seconds = (performance.now() - this.shownAt) / 1000;
    const question = this.current();
    const result = this.quiz.evaluate(question, note, seconds);
    this.answers.update(list => [...list, result]);
    this.chosen.set(note);
    this.playFeedback(result.correct);
  }

  /** Toque numa casa da corda da pergunta (tipo `position`). */
  protected pickFret(fret: number): void {
    if (this.chosen() || !this.isPosition()) return;
    const seconds = (performance.now() - this.shownAt) / 1000;
    const result = this.quiz.evaluatePosition(this.current(), fret, seconds);
    this.answers.update(list => [...list, result]);
    this.chosen.set(result.chosen);
    this.playFeedback(result.correct);
  }

  /** Jingle de guitarra do acerto ou do erro (vem de um clique, então o navegador libera o áudio). */
  private playFeedback(correct: boolean): void {
    if (correct) this.feedback.playCorrect();
    else this.feedback.playWrong();
  }

  protected next(): void {
    if (!this.chosen()) return;
    if (this.isLast()) {
      this.record.set(this.recordsOnSession ? this.records.submit(this.summary(), this.answers().length) : null);
      this.phase.set('result');
      this.feedback.playResult();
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

  /** Estado do botão de casa (mobile) depois da resposta: as casas certas, a tocada por engano e as demais. */
  protected fretState(fret: number): 'correct' | 'wrong' | 'dimmed' | null {
    if (!this.chosen()) return null;
    if (this.correctFrets().includes(fret)) return 'correct';
    return fret === this.lastAnswer()?.chosenFret ? 'wrong' : 'dimmed';
  }

  /** Converte 4ª em 4. */
  protected stringNumber(number: string): string {
    return number.replace('ª', '');
  }

  protected label(note: Note): string {
    return this.quiz.noteLabel(note);
  }

  /** Casas certas de uma pergunta `position` (para a lista de erros no resultado). */
  protected fretsOf(question: QuizQuestion): number[] {
    return this.quiz.fretsOfNote(question.string, question.answer);
  }

  /** "casa 5", "casas 0 e 12"; a casa 0 é a corda solta. */
  protected fretsText(frets: readonly number[]): string {
    const text = frets.map(fret => (fret === 0 ? '0 (solta)' : String(fret)));
    return frets.length === 1 ? `casa ${text[0]}` : `casas ${text.join(' e ')}`;
  }

  protected formatSeconds(value: number): string {
    return value.toFixed(1).replace('.', ',');
  }
}
