import { Component, OnDestroy, computed, effect, inject, output, signal } from '@angular/core';
import { FeedbackSoundService } from 'shared/lib/feedback-sound.service';
import { QuizSession } from 'shared/lib/quiz-session';
import { XpService } from 'shared/lib/xp.service';
import { IconComponent } from 'shared/ui/icon/icon.component';
import { QuizAnswerBarComponent } from 'shared/ui/quiz/quiz-answer-bar.component';
import { QuizResultComponent } from 'shared/ui/quiz/quiz-result.component';
import { QuizTopComponent } from 'shared/ui/quiz/quiz-top.component';
import { IntervalAnswer, IntervalOption, IntervalQuestion } from '../model/interval-quiz.model';
import { IntervalAudioService } from '../model/interval-audio.service';
import { IntervalQuizSetupService } from '../model/interval-quiz-setup.service';
import { IntervalQuizService } from '../model/interval-quiz.service';

export type IntervalQuizPhase = 'setup' | 'playing' | 'result';

@Component({
  selector: 'app-interval-quiz',
  imports: [IconComponent, QuizTopComponent, QuizAnswerBarComponent, QuizResultComponent],
  templateUrl: './interval-quiz.component.html',
  styleUrls: ['../../../shared/ui/quiz/quiz.css', './interval-quiz.component.css']
})
export class IntervalQuizComponent implements OnDestroy {
  private readonly quiz = inject(IntervalQuizService);
  private readonly audio = inject(IntervalAudioService);
  private readonly feedback = inject(FeedbackSoundService);
  private readonly xp = inject(XpService);
  private readonly setup = inject(IntervalQuizSetupService);

  protected readonly isPlayingSound = this.audio.isPlaying;
  protected readonly phase = signal<IntervalQuizPhase>('setup');

  /** Avisa a página em que fase a sessão está (ela esconde o título durante as perguntas). */
  readonly phaseChange = output<IntervalQuizPhase>();

  constructor() {
    effect(() => this.phaseChange.emit(this.phase()));
  }

  // ── Configuração (escolhida no modal da engrenagem; ver IntervalQuizSetupService) ──
  protected readonly chosenIntervals = this.setup.chosenIntervals;
  protected readonly canStart = this.setup.canStart;

  // ── Sessão ────────────────────────────────────────────────────
  /** Intervalos oferecidos como resposta: os escolhidos quando a sessão começou. */
  protected readonly options = signal<IntervalOption[]>([]);
  protected readonly session = new QuizSession<IntervalQuestion, IntervalAnswer>();
  /** Intervalo escolhido na pergunta atual; enquanto nulo, o feedback não é exibido. */
  protected readonly chosen = computed<IntervalOption | null>(() => this.session.lastAnswer()?.chosen ?? null);

  /** Começar e "Treinar de novo" vêm de um clique, então o navegador libera o áudio já na primeira pergunta. */
  protected start(): void {
    if (!this.canStart()) return;
    const intervals = this.chosenIntervals();
    this.options.set(intervals);
    this.session.start(this.quiz.generateQuestions(intervals, this.quiz.questionsPerSession, Math.random, this.setup.varyRoot()));
    this.phase.set('playing');
    this.listen();
  }

  protected listen(): void {
    const question = this.session.current();
    if (question) this.audio.play(question.rootMidi, question.interval.semitones);
  }

  protected answer(option: IntervalOption): void {
    if (this.session.answered()) return;
    const result = this.quiz.evaluate(this.session.current(), option);
    this.session.answer(result);
    this.audio.stop();
    if (result.correct) {
      this.xp.addCorrectAnswer();
      this.feedback.playCorrect();
    } else {
      this.feedback.playWrong();
    }
  }

  protected next(): void {
    if (!this.session.answered()) return;
    this.audio.stop();
    if (this.session.advance()) {
      this.listen();
      return;
    }
    this.phase.set('result');
    this.feedback.playResult();
  }

  protected backToSetup(): void {
    this.audio.stop();
    this.phase.set('setup');
  }

  protected optionState(option: IntervalOption): 'correct' | 'wrong' | 'dimmed' | null {
    const chosen = this.chosen();
    if (!chosen) return null;
    if (option.semitones === this.session.current().interval.semitones) return 'correct';
    return option.semitones === chosen.semitones ? 'wrong' : 'dimmed';
  }

  protected label(option: IntervalOption): string {
    return this.quiz.label(option);
  }

  ngOnDestroy(): void {
    this.audio.stop();
  }
}
