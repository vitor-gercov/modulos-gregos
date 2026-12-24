import { Component, input, output } from '@angular/core';

/**
 * Barra de resposta de um quiz: "Correto!" ou "Incorreto." (seguido do conteúdo projetado, que explica a resposta
 * certa) e o botão de continuar, desabilitado enquanto não há resposta.
 */
@Component({
  selector: 'app-quiz-answer-bar',
  templateUrl: './quiz-answer-bar.component.html',
  styleUrl: './quiz-answer-bar.component.css'
})
export class QuizAnswerBarComponent {
  /** Vazio enquanto a pergunta não foi respondida (o `?.` do template devolve `null`). */
  readonly correct = input.required<boolean | null | undefined>();
  readonly isLast = input.required<boolean>();
  readonly next = output<void>();
  /** Para quizzes em que a pessoa monta a resposta e confirma: enquanto não há resposta, o botão é este. */
  readonly checkLabel = input<string>();
  readonly canCheck = input(false);
  readonly check = output<void>();
}
