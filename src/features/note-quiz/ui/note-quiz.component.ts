import { Component, computed, effect, inject, output, signal } from '@angular/core';
import { Note } from 'entities/theory/model/fretboard.const';
import { FretboardPositionComponent, FretboardPositionMark } from 'entities/theory/ui';
import { FeedbackSoundService } from 'shared/lib/feedback-sound.service';
import { QuizSession } from 'shared/lib/quiz-session';
import { QuizAnswerBarComponent } from 'shared/ui/quiz/quiz-answer-bar.component';
import { QuizResultComponent } from 'shared/ui/quiz/quiz-result.component';
import { QuizTopComponent } from 'shared/ui/quiz/quiz-top.component';
import { RecordBadgeComponent } from 'shared/ui/record-badge/record-badge.component';
import { QuizAnswer, QuizQuestion } from '../model/note-quiz.model';
import { NoteQuizRecordService, QuizRecordOutcome } from '../model/note-quiz-record.service';
import { NoteQuizSetupService } from '../model/note-quiz-setup.service';
import { NoteQuizService } from '../model/note-quiz.service';

export type QuizPhase = 'setup' | 'playing' | 'result';

@Component({
  selector: 'app-note-quiz',
  imports: [FretboardPositionComponent, RecordBadgeComponent, QuizTopComponent, QuizAnswerBarComponent, QuizResultComponent],
  templateUrl: './note-quiz.component.html',
  styleUrls: ['../../../shared/ui/quiz/quiz.css', './note-quiz.component.css']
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
  protected readonly session = new QuizSession<QuizQuestion, QuizAnswer>();
  /** Nota escolhida na pergunta atual; enquanto nula, o feedback não é exibido. */
  protected readonly chosen = computed<Note | null>(() => this.session.lastAnswer()?.chosen ?? null);
  /** Valor de `recordsEnabled` quando a sessão começou: só então o recorde conta e aparece. */
  private recordsOnSession = false;

  /** Posição da corda da pergunta entre as cordas exibidas no braço de apoio. */
  protected readonly currentStringIndex = computed(() =>
    this.availableStrings().findIndex(s => s.id === this.session.current().string.id)
  );
  /** Perguntas "onde fica a nota?": a resposta é tocar numa casa do braço, não escolher uma nota (RN-QZ-15). */
  protected readonly isPosition = computed(() => this.session.current().kind === 'position');
  /** Casas da corda onde soa a nota pedida (só em `position`; 0 e 12 são a mesma nota). */
  protected readonly correctFrets = computed(() => {
    const question = this.session.current();
    return question.kind === 'position' ? this.quiz.fretsOfNote(question.string, question.answer) : [];
  });
  /** Depois de responder, o braço revela as casas certas e, se errou, a casa tocada. */
  protected readonly marks = computed<FretboardPositionMark[]>(() => {
    const last = this.session.lastAnswer();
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

  // ── Resultado ─────────────────────────────────────────────────
  /** Como a sessão concluída se saiu frente ao recorde salvo; `null` fora da tela de resultado. */
  protected readonly record = signal<QuizRecordOutcome | null>(null);

  protected start(): void {
    if (!this.canStart()) return;
    this.session.start(
      this.quiz.generateQuestions(this.chosenStrings(), this.chosenFrets(), this.quiz.questionsPerSession, this.setup.chosenKinds())
    );
    this.record.set(null);
    this.recordsOnSession = this.setup.recordsEnabled();
    this.phase.set('playing');
  }

  protected answer(note: Note): void {
    if (this.session.answered()) return;
    const result = this.quiz.evaluate(this.session.current(), note, this.session.elapsedSeconds());
    this.session.answer(result);
    this.playFeedback(result.correct);
  }

  /** Toque numa casa da corda da pergunta (tipo `position`). */
  protected pickFret(fret: number): void {
    if (this.session.answered() || !this.isPosition()) return;
    const result = this.quiz.evaluatePosition(this.session.current(), fret, this.session.elapsedSeconds());
    this.session.answer(result);
    this.playFeedback(result.correct);
  }

  /** Jingle de guitarra do acerto ou do erro (vem de um clique, então o navegador libera o áudio). */
  private playFeedback(correct: boolean): void {
    if (correct) this.feedback.playCorrect();
    else this.feedback.playWrong();
  }

  protected next(): void {
    if (!this.session.answered()) return;
    if (this.session.advance()) return;
    const session = this.session;
    this.record.set(this.recordsOnSession ? this.records.submit(session.summary(), session.answers().length) : null);
    this.phase.set('result');
    this.feedback.playResult();
  }

  protected backToSetup(): void {
    this.phase.set('setup');
  }

  protected optionState(note: Note): 'correct' | 'wrong' | 'dimmed' | null {
    const chosen = this.chosen();
    if (!chosen) return null;
    if (note === this.session.current().answer) return 'correct';
    return note === chosen ? 'wrong' : 'dimmed';
  }

  /** Estado do botão de casa (mobile) depois da resposta: as casas certas, a tocada por engano e as demais. */
  protected fretState(fret: number): 'correct' | 'wrong' | 'dimmed' | null {
    if (!this.chosen()) return null;
    if (this.correctFrets().includes(fret)) return 'correct';
    return fret === this.session.lastAnswer()?.chosenFret ? 'wrong' : 'dimmed';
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
