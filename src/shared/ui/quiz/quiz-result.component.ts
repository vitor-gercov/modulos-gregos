import { Component, input, output } from '@angular/core';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';

/**
 * Tela de resultado de um quiz: mascote, acertos, tempo médio, lista "Para revisar" e botões.
 * Conteúdo projetado: `quizResultBadge` (acima dos números), `quizResultNote` (abaixo deles) e
 * `quizMistake` (os itens `<li class="mistakes__item">` da lista de erros).
 */
@Component({
  selector: 'app-quiz-result',
  imports: [SectionTitleDirective],
  templateUrl: './quiz-result.component.html',
  styleUrls: ['./quiz.css', './quiz-result.component.css']
})
export class QuizResultComponent {
  /** `id` do título, único na página (liga a seção ao título para o leitor de tela). */
  readonly titleId = input.required<string>();
  readonly correctCount = input.required<number>();
  readonly total = input.required<number>();
  readonly averageSeconds = input.required<number>();
  readonly mistakeCount = input.required<number>();
  /** Gabaritou: a contagem de acertos fica dourada. */
  readonly perfect = input(false);
  /** Bateu o recorde: Plick com troféu e tempo dourado. */
  readonly isRecord = input(false);

  readonly restart = output<void>();
  readonly quit = output<void>();

  protected formatSeconds(value: number): string {
    return value.toFixed(1).replace('.', ',');
  }
}
