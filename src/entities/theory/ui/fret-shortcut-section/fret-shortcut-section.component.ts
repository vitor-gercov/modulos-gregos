import { Component, computed, inject, input } from '@angular/core';
import { FretboardShortcutsService } from '../../lib/fretboard-shortcuts.service';
import { FretboardHighlightComponent } from '../fretboard-highlight/fretboard-highlight.component';

/** Qual atalho do braço a seção ensina: casa 5, casa 7 ou casa 12. */
export type FretShortcutKind = 5 | 7 | 12;

/**
 * Seção das aulas de braço sobre os atalhos das casas 5, 7 e 12 (mesmo diagrama e mesma estrutura; muda o texto).
 * As aulas usam os wrappers `app-fret-5-section`, `app-fret-7-section` e `app-fret-12-section`, que só escolhem o atalho.
 */
@Component({
  selector: 'app-fret-shortcut-section',
  imports: [FretboardHighlightComponent],
  templateUrl: './fret-shortcut-section.component.html',
  styleUrl: './fret-shortcut-section.component.css'
})
export class FretShortcutSectionComponent {
  private readonly service = inject(FretboardShortcutsService);

  readonly shortcut = input.required<FretShortcutKind>();

  protected readonly shortcuts = computed(() => {
    switch (this.shortcut()) {
      case 5: return this.service.fifthFret();
      case 7: return this.service.seventhFret();
      case 12: return this.service.twelfthFret();
    }
  });
}
