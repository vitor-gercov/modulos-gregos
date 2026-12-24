import { Component, OnDestroy, computed, effect, inject, output, signal } from '@angular/core';
import { ChordShapeBoardComponent } from 'entities/theory/ui/chord-shape-board/chord-shape-board.component';
import { FeedbackSoundService } from 'shared/lib/feedback-sound.service';
import { QuizSession } from 'shared/lib/quiz-session';
import { XpService } from 'shared/lib/xp.service';
import { IconComponent } from 'shared/ui/icon/icon.component';
import { QuizAnswerBarComponent } from 'shared/ui/quiz/quiz-answer-bar.component';
import { QuizResultComponent } from 'shared/ui/quiz/quiz-result.component';
import { QuizTopComponent } from 'shared/ui/quiz/quiz-top.component';
import { ChordAudioService } from '../model/chord-audio.service';
import { ChordQuizSetupService } from '../model/chord-quiz-setup.service';
import { ChordQuizAnswer, ChordQuizQuestion } from '../model/chord-quiz.model';
import { ChordQuizService } from '../model/chord-quiz.service';

export type ChordQuizPhase = 'setup' | 'playing' | 'result';

/** O acorde toca depois do jingle de acerto ou erro. */
const CHORD_DELAY_SECONDS = 1.3;

/** Como cada grau aparece nos textos: no singular (pergunta) e no plural (revisão). */
const DEGREE_TEXT = {
  T: { one: 'a tônica', many: 'Tônicas' },
  '3M': { one: 'a terça maior', many: 'Terças maiores' },
  '3m': { one: 'a terça menor', many: 'Terças menores' },
  '5J': { one: 'a quinta', many: 'Quintas' }
} as const;

@Component({
  selector: 'app-chord-quiz',
  imports: [ChordShapeBoardComponent, IconComponent, QuizTopComponent, QuizAnswerBarComponent, QuizResultComponent],
  templateUrl: './chord-quiz.component.html',
  styleUrls: ['../../../shared/ui/quiz/quiz.css', './chord-quiz.component.css']
})
export class ChordQuizComponent implements OnDestroy {
  private readonly quiz = inject(ChordQuizService);
  private readonly audio = inject(ChordAudioService);
  private readonly feedback = inject(FeedbackSoundService);
  private readonly xp = inject(XpService);
  private readonly setup = inject(ChordQuizSetupService);

  protected readonly isPlayingSound = this.audio.isPlaying;
  protected readonly canStart = this.setup.canStart;
  protected readonly showFretNumbers = this.setup.showFretNumbers;
  protected readonly phase = signal<ChordQuizPhase>('setup');

  /** Avisa a página em que fase a sessão está (ela esconde o título durante as perguntas). */
  readonly phaseChange = output<ChordQuizPhase>();

  protected readonly session = new QuizSession<ChordQuizQuestion, ChordQuizAnswer>();
  /** Cordas marcadas na pergunta atual. */
  protected readonly selected = signal<readonly number[]>([]);
  /** Depois de responder: primeiro a correção; os graus, quando a pessoa pede. */
  protected readonly showDegrees = signal(false);
  protected readonly boardView = computed(() =>
    !this.session.answered() ? 'answer' : this.showDegrees() ? 'degrees' : 'correction'
  );

  constructor() {
    effect(() => this.phaseChange.emit(this.phase()));
  }

  protected start(): void {
    if (!this.canStart()) return;
    this.session.start(
      this.quiz.generateQuestions(this.setup.chosenChords(), this.setup.chosenShapes(), this.setup.chosenDegrees())
    );
    this.resetQuestion();
    this.phase.set('playing');
  }

  protected toggle(string: number): void {
    if (this.session.answered()) return;
    this.selected.update(list => (list.includes(string) ? list.filter(s => s !== string) : [...list, string]));
  }

  protected check(): void {
    if (this.session.answered() || !this.selected().length) return;
    const question = this.session.current();
    const result = this.quiz.evaluate(question, this.selected());
    this.session.answer(result);
    if (result.correct) {
      this.xp.addCorrectAnswer();
      this.feedback.playCorrect();
    } else {
      this.feedback.playWrong();
    }
    this.audio.play(question.form, CHORD_DELAY_SECONDS);
  }

  protected listen(): void {
    this.audio.play(this.session.current().form);
  }

  protected next(): void {
    if (!this.session.answered()) return;
    this.audio.stop();
    if (this.session.advance()) {
      this.resetQuestion();
      return;
    }
    this.phase.set('result');
    this.feedback.playResult();
  }

  protected backToSetup(): void {
    this.audio.stop();
    this.phase.set('setup');
  }

  protected degreeText(question: ChordQuizQuestion): (typeof DEGREE_TEXT)[keyof typeof DEGREE_TEXT] {
    return DEGREE_TEXT[question.degree];
  }

  protected chordQuality(question: ChordQuizQuestion): string {
    return question.chord.quality === 'major' ? 'maior' : 'menor';
  }

  /** "Faltaram 2 e 1 marcada errada." */
  protected explain(answer: ChordQuizAnswer): string {
    const parts: string[] = [];
    const missed = answer.missed.length;
    const wrong = answer.wrong.length;
    if (missed) parts.push(missed === 1 ? 'faltou 1' : `faltaram ${missed}`);
    if (wrong) parts.push(wrong === 1 ? '1 marcada errada' : `${wrong} marcadas erradas`);
    const text = parts.join(' e ');
    return text ? `${text[0].toUpperCase()}${text.slice(1)}.` : '';
  }

  private resetQuestion(): void {
    this.selected.set([]);
    this.showDegrees.set(false);
  }

  ngOnDestroy(): void {
    this.audio.stop();
  }
}
