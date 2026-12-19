import { Component, OnDestroy, computed, effect, inject, output, signal } from '@angular/core';
import { FeedbackSoundService } from 'shared/lib/feedback-sound.service';
import { IconComponent } from 'shared/ui/icon/icon.component';
import { RecordBadgeComponent } from 'shared/ui/record-badge/record-badge.component';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';
import { IntervalAnswer, IntervalOption, IntervalQuestion } from '../model/interval-quiz.model';
import { IntervalAudioService } from '../model/interval-audio.service';
import { IntervalQuizRecordService, IntervalRecordOutcome } from '../model/interval-quiz-record.service';
import { IntervalQuizSetupService } from '../model/interval-quiz-setup.service';
import { IntervalQuizService } from '../model/interval-quiz.service';

export type IntervalQuizPhase = 'setup' | 'playing' | 'result';

@Component({
  selector: 'app-interval-quiz',
  imports: [IconComponent, RecordBadgeComponent, SectionTitleDirective],
  templateUrl: './interval-quiz.component.html',
  styleUrl: './interval-quiz.component.css'
})
export class IntervalQuizComponent implements OnDestroy {
  private readonly quiz = inject(IntervalQuizService);
  private readonly audio = inject(IntervalAudioService);
  private readonly feedback = inject(FeedbackSoundService);
  private readonly setup = inject(IntervalQuizSetupService);
  private readonly records = inject(IntervalQuizRecordService);

  protected readonly total = this.quiz.questionsPerSession;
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
  private shownAt = 0;
  /** Valor de `recordsEnabled` quando a sessão começou: só então o recorde conta e aparece. */
  private recordsOnSession = false;
  protected readonly questions = signal<IntervalQuestion[]>([]);
  protected readonly index = signal(0);
  protected readonly answers = signal<IntervalAnswer[]>([]);
  /** Intervalo escolhido na pergunta atual; enquanto não nulo, o feedback é exibido. */
  protected readonly chosen = signal<IntervalOption | null>(null);

  protected readonly current = computed(() => this.questions()[this.index()]);
  protected readonly lastAnswer = computed(() => (this.chosen() ? this.answers().at(-1) : undefined));
  protected readonly isLast = computed(() => this.index() === this.questions().length - 1);
  protected readonly progress = computed(() => {
    const count = this.questions().length;
    if (!count) return 0;
    return ((this.index() + (this.chosen() ? 1 : 0)) / count) * 100;
  });

  // ── Resultado ─────────────────────────────────────────────────
  /** Como a sessão concluída se saiu frente ao recorde salvo; `null` fora da tela de resultado. */
  protected readonly record = signal<IntervalRecordOutcome | null>(null);
  private readonly summary = computed(() => this.quiz.summarize(this.answers()));
  protected readonly correctCount = computed(() => this.summary().correctCount);
  protected readonly perfect = computed(() => this.answers().length > 0 && this.correctCount() === this.answers().length);
  protected readonly averageSeconds = computed(() => this.summary().averageSeconds);
  protected readonly mistakes = computed(() => this.summary().mistakes);

  /** Começar e "Treinar de novo" vêm de um clique, então o navegador libera o áudio já na primeira pergunta. */
  protected start(): void {
    if (!this.canStart()) return;
    const intervals = this.chosenIntervals();
    this.options.set(intervals);
    this.questions.set(this.quiz.generateQuestions(intervals, this.quiz.questionsPerSession, Math.random, this.setup.varyRoot()));
    this.record.set(null);
    this.recordsOnSession = this.setup.recordsEnabled();
    this.shownAt = performance.now();
    this.index.set(0);
    this.answers.set([]);
    this.chosen.set(null);
    this.phase.set('playing');
    this.listen();
  }

  protected listen(): void {
    const question = this.current();
    if (question) this.audio.play(question.rootMidi, question.interval.semitones);
  }

  protected answer(option: IntervalOption): void {
    if (this.chosen()) return;
    const seconds = (performance.now() - this.shownAt) / 1000;
    const result = this.quiz.evaluate(this.current(), option, seconds);
    this.answers.update(list => [...list, result]);
    this.chosen.set(option);
    this.audio.stop();
    if (result.correct) this.feedback.playCorrect();
    else this.feedback.playWrong();
  }

  protected next(): void {
    if (!this.chosen()) return;
    this.audio.stop();
    if (this.isLast()) {
      this.record.set(this.recordsOnSession ? this.records.submit(this.summary(), this.answers().length) : null);
      this.phase.set('result');
      this.feedback.playResult();
      return;
    }
    this.index.update(i => i + 1);
    this.chosen.set(null);
    this.shownAt = performance.now();
    this.listen();
  }

  protected backToSetup(): void {
    this.audio.stop();
    this.phase.set('setup');
  }

  protected optionState(option: IntervalOption): 'correct' | 'wrong' | 'dimmed' | null {
    const chosen = this.chosen();
    if (!chosen) return null;
    if (option.semitones === this.current().interval.semitones) return 'correct';
    return option.semitones === chosen.semitones ? 'wrong' : 'dimmed';
  }

  protected formatSeconds(value: number): string {
    return value.toFixed(1).replace('.', ',');
  }

  protected label(option: IntervalOption): string {
    return this.quiz.label(option);
  }

  ngOnDestroy(): void {
    this.audio.stop();
  }
}
