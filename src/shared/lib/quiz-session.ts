import { computed, signal } from '@angular/core';
import { ScoredAnswer, summarizeAnswers } from './quiz-draw';

/**
 * Estado de uma sessão de quiz em andamento: perguntas, pergunta atual, respostas, progresso e tempo de resposta.
 * Cada componente de quiz cria a sua (`new QuizSession<Pergunta, Resposta>()`); sortear, avaliar e tocar sons
 * continuam com quem usa. Uma pergunta está respondida quando já existe a resposta de mesmo índice.
 */
export class QuizSession<Question, Answer extends ScoredAnswer> {
  private readonly questionList = signal<readonly Question[]>([]);
  private readonly currentIndex = signal(0);
  private readonly answerList = signal<readonly Answer[]>([]);
  private shownAt = 0;

  readonly questions = this.questionList.asReadonly();
  readonly index = this.currentIndex.asReadonly();
  readonly answers = this.answerList.asReadonly();

  readonly current = computed(() => this.questions()[this.index()]);
  /** Resposta da pergunta atual; `undefined` enquanto ela não foi respondida. */
  readonly lastAnswer = computed<Answer | undefined>(() => this.answers()[this.index()]);
  readonly answered = computed(() => this.lastAnswer() !== undefined);
  readonly isLast = computed(() => this.index() === this.questions().length - 1);
  /** De 0 a 100, contando a pergunta atual quando já respondida. */
  readonly progress = computed(() => {
    const total = this.questions().length;
    return total ? ((this.index() + (this.answered() ? 1 : 0)) / total) * 100 : 0;
  });

  readonly summary = computed(() => summarizeAnswers(this.answers()));
  readonly correctCount = computed(() => this.summary().correctCount);
  /** Gabaritou: todas as respostas certas (e há ao menos uma). */
  readonly perfect = computed(() => this.answers().length > 0 && this.correctCount() === this.answers().length);

  start(questions: readonly Question[]): void {
    this.questionList.set(questions);
    this.currentIndex.set(0);
    this.answerList.set([]);
    this.shownAt = performance.now();
  }

  /** Segundos desde que a pergunta atual apareceu. */
  elapsedSeconds(): number {
    return (performance.now() - this.shownAt) / 1000;
  }

  /** Guarda a resposta da pergunta atual; uma segunda resposta à mesma pergunta é ignorada. */
  answer(answer: Answer): void {
    if (!this.answered()) this.answerList.update(list => [...list, answer]);
  }

  /** Passa para a próxima pergunta. `false` se não há resposta ainda ou se a atual é a última. */
  advance(): boolean {
    if (!this.answered() || this.isLast()) return false;
    this.currentIndex.update(index => index + 1);
    this.shownAt = performance.now();
    return true;
  }
}
