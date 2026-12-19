import { Component, computed, input } from '@angular/core';

/**
 * Nomes dos ícones disponíveis: cada um é um arquivo `src/assets/icons/<nome>.svg`.
 * Para criar um ícone novo, adicione o arquivo e o nome aqui.
 */
export type IconName =
  | 'guitar' | 'guitar-head' | 'neck' | 'pickup' | 'bridge' | 'hand' | 'book'
  | 'note' | 'ruler' | 'strings' | 'shapes' | 'stopwatch' | 'treble-clef'
  | 'metronome' | 'fretboard-diagram' | 'ear' | 'cycle' | 'chevron-right';

/**
 * Ícone em traço vindo de `assets/icons`. É desenhado como máscara sobre `currentColor`,
 * então herda a cor do elemento pai (e acompanha o tema). O tamanho vem de `width`/`height`
 * aplicados pelo pai na classe do elemento (padrão: 1.5rem).
 *
 * O caminho é absoluto (`/assets/...`) de propósito: em `url()` dentro de variável CSS, um caminho relativo
 * pode ser resolvido a partir da folha de estilos do componente (e não da página) e quebrar.
 *
 * Uso: `<app-icon class="meu-icone" name="guitar" />`
 */
@Component({
  selector: 'app-icon',
  template: '',
  styleUrl: './icon.component.css',
  host: {
    'aria-hidden': 'true',
    '[style.--icon-url]': 'url()'
  }
})
export class IconComponent {
  readonly name = input.required<IconName>();
  protected readonly url = computed(() => `url(/assets/icons/${this.name()}.svg)`);
}
