import { Component, input } from '@angular/core';

/**
 * Fileira de notas de um acorde (ou de uma escala), cada uma com o grau em cima (`1`, `♭3`, `5`…).
 * Só apresenta: as notas vêm de `ChordService`, nunca digitadas.
 */
@Component({
  selector: 'app-chord-notes',
  templateUrl: './chord-notes.component.html',
  styleUrl: './chord-notes.component.css'
})
export class ChordNotesComponent {
  readonly notes = input.required<readonly string[]>();
  /** Rótulo de cada nota (grau). Sem rótulo, mostra só a nota. */
  readonly labels = input<readonly string[]>([]);
  /** Posições (a partir de 0) das notas em destaque. */
  readonly accent = input<readonly number[]>([]);
}
