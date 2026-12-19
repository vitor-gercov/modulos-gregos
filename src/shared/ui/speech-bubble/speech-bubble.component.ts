import { Component, input } from '@angular/core';

/** Para onde a ponta do balão aponta. `responsive` = para cima no mobile e para a esquerda no desktop (≥ 700 px). */
export type SpeechBubbleTail = 'up' | 'left' | 'responsive';

/**
 * Balão de fala do mascote Plick. Use como atributo no elemento que leva o texto
 * (`<p appSpeechBubble>`, `<h2 appSpeechBubble tail="left">`): o elemento vira o balão.
 */
@Component({
  selector: '[appSpeechBubble]',
  template: '<ng-content />',
  styleUrl: './speech-bubble.component.css',
  host: {
    class: 'speech-bubble',
    '[class.speech-bubble--tail-up]': 'tail() === "up"',
    '[class.speech-bubble--tail-left]': 'tail() === "left"',
    '[class.speech-bubble--tail-responsive]': 'tail() === "responsive"'
  }
})
export class SpeechBubbleComponent {
  readonly tail = input<SpeechBubbleTail>('up');
}
