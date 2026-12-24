import { Component, inject } from '@angular/core';
import { ChordService } from '../../lib/chord.service';

/** Só as tônicas naturais: os acordes cuja tônica é um acidente ficam fora da lista. */
const ROOTS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;

interface TriadTable {
  title: string;
  /** Símbolo da terça no tipo de acorde: `3M` no maior, `3m` no menor. */
  third: string;
  rows: readonly { chord: string; notes: readonly string[] }[];
}

/**
 * Cheat sheet dos acordes maiores e menores de C a B, sem tônicas com acidente: tônica, terça e quinta de cada um. Usada na aula "Como se
 * monta um acorde" e no material de apoio de "Intervalos nos acordes". As notas vêm do `ChordService`, nunca digitadas.
 */
@Component({
  selector: 'app-caged-triads-section',
  templateUrl: './caged-triads-section.component.html',
  styleUrls: ['../intervals-table-section/intervals-table-section.component.css', './caged-triads-section.component.css']
})
export class CagedTriadsSectionComponent {
  private readonly chords = inject(ChordService);

  readonly tables: readonly TriadTable[] = [
    this.table('Maiores', 'major', '3M'),
    this.table('Menores', 'minor', '3m')
  ];

  private table(title: string, type: 'major' | 'minor', third: string): TriadTable {
    return {
      title,
      third,
      rows: ROOTS.map(root => ({ chord: this.chords.name(root, type), notes: this.chords.notes(root, type) }))
    };
  }
}
