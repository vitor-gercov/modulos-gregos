import { Component, input, output } from '@angular/core';
import { SectionTitleDirective } from 'shared/ui/section-title/section-title.directive';
import { XpProgressComponent } from './xp-progress.component';

/**
 * Tela de resultado de um quiz: mascote, acertos, nível e XP, lista "Para revisar" e botões.
 * Conteúdo projetado: `quizMistake` (os itens `<li class="mistakes__item">` da lista de erros).
 */
@Component({
  selector: 'app-quiz-result',
  imports: [SectionTitleDirective, XpProgressComponent],
  templateUrl: './quiz-result.component.html',
  styleUrls: ['./quiz.css', './quiz-result.component.css']
})
export class QuizResultComponent {
  /** `id` do título, único na página (liga a seção ao título para o leitor de tela). */
  readonly titleId = input.required<string>();
  readonly correctCount = input.required<number>();
  readonly total = input.required<number>();
  readonly mistakeCount = input.required<number>();
  /** Gabaritou: a contagem de acertos fica dourada. */
  readonly perfect = input(false);

  readonly restart = output<void>();
  readonly quit = output<void>();
}
