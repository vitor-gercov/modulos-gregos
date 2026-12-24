import { Component, input, output } from '@angular/core';

/** Topo de um quiz em andamento: botão de encerrar, barra de progresso e "Pergunta N de M". */
@Component({
  selector: 'app-quiz-top',
  templateUrl: './quiz-top.component.html',
  styleUrl: './quiz-top.component.css'
})
export class QuizTopComponent {
  /** Índice da pergunta atual (começa em 0). */
  readonly index = input.required<number>();
  readonly total = input.required<number>();
  /** De 0 a 100. */
  readonly progress = input.required<number>();
  readonly quit = output<void>();
}
