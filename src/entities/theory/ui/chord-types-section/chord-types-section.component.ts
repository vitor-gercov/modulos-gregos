import { Component, inject } from '@angular/core';
import { ChordService } from '../../lib/chord.service';
import { ChordTypeId } from '../../model/chord.model';
import { ChordNotesComponent } from '../chord-notes/chord-notes.component';

interface ChordGroup {
  title: string;
  description: string;
  chords: readonly {
    tag: string;
    symbol: string;
    formula: string;
    sound: string;
    notes: readonly string[];
    labels: readonly string[];
  }[];
}

@Component({
  selector: 'app-chord-types-section',
  imports: [ChordNotesComponent],
  templateUrl: './chord-types-section.component.html',
  styleUrl: './chord-types-section.component.css'
})
export class ChordTypesSectionComponent {
  private readonly chords = inject(ChordService);

  readonly groups: readonly ChordGroup[] = [
    {
      title: 'Tríades',
      description:
        'Três notas empilhadas em terças. Mudando o tamanho das terças, muda o tipo de acorde.',
      chords: this.build(['major', 'minor', 'dim', 'aug'])
    },
    {
      title: 'Suspensos e power chord',
      description:
        'Acordes sem terça: não são nem maiores nem menores. O suspenso troca a terça por uma nota vizinha; o power chord fica só com a tônica e a quinta.',
      chords: this.build(['sus2', 'sus4', 'power'])
    },
    {
      title: 'Com sétima',
      description:
        'Uma quarta nota é somada à tríade: a sétima. Ela deixa o acorde mais "colorido" e é a base do jazz, do blues e da bossa nova.',
      chords: this.build(['dom7', 'maj7', 'min7', 'm7b5'])
    }
  ];

  private build(ids: readonly ChordTypeId[]): ChordGroup['chords'] {
    return ids.map(id => {
      const type = this.chords.type(id);
      return {
        tag: type.name,
        symbol: this.chords.name('C', id),
        formula: type.tones.map(tone => tone.label).join(' '),
        sound: type.sound,
        notes: this.chords.notes('C', id),
        labels: type.tones.map(tone => tone.label)
      };
    });
  }
}
