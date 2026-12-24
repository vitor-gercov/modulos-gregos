import { Component, inject } from '@angular/core';
import { CagedService } from '../../lib/caged.service';
import { ChordService } from '../../lib/chord.service';

interface TriadTable {
  title: string;
  /** Símbolo da terça no tipo de acorde: `3M` no maior, `3m` no menor. */
  third: string;
  rows: readonly { chord: string; notes: readonly string[] }[];
}

/**
 * Cheat sheet dos acordes do CAGED (C, A, G, E e D, maiores e menores): tônica, terça e quinta de cada um. Usada na
 * aula "Como se monta um acorde" e no material de apoio de "Intervalos nos acordes". As notas vêm do
 * `ChordService`, nunca digitadas.
 */
@Component({
  selector: 'app-caged-triads-section',
  templateUrl: './caged-triads-section.component.html',
  styleUrls: ['../intervals-table-section/intervals-table-section.component.css', './caged-triads-section.component.css']
})
export class CagedTriadsSectionComponent {
  private readonly chords = inject(ChordService);
  private readonly roots = inject(CagedService).sequence();

  readonly tables: readonly TriadTable[] = [
    this.table('Maiores', 'major', '3M'),
    this.table('Menores', 'minor', '3m')
  ];

  private table(title: string, type: 'major' | 'minor', third: string): TriadTable {
    return {
      title,
      third,
      rows: this.roots.map(root => ({ chord: this.chords.name(root, type), notes: this.chords.notes(root, type) }))
    };
  }
}
