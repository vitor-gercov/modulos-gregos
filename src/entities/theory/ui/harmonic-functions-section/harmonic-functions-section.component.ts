import { Component, inject } from '@angular/core';
import { ChordService } from '../../lib/chord.service';
import { FieldDegree, HarmonicFunction } from '../../model/chord.model';

interface FunctionCard {
  tag: string;
  title: string;
  roman: string;
  feeling: string;
  main: string;
  substitutes: string;
  text: string;
}

@Component({
  selector: 'app-harmonic-functions-section',
  templateUrl: './harmonic-functions-section.component.html',
  styleUrl: './harmonic-functions-section.component.css'
})
export class HarmonicFunctionsSectionComponent {
  private readonly chords = inject(ChordService);
  private readonly field = this.chords.harmonicField('C');

  readonly cards: readonly FunctionCard[] = [
    {
      tag: 'T',
      title: 'Tônica',
      roman: 'I',
      feeling: 'Repouso, "estou em casa"',
      main: this.names('tonic', true),
      substitutes: this.names('tonic', false),
      text: 'Onde a música começa e termina. Passa estabilidade e sensação de chegada.'
    },
    {
      tag: 'S',
      title: 'Subdominante',
      roman: 'IV',
      feeling: 'Afastamento, "vou sair de casa"',
      main: this.names('subdominant', true),
      substitutes: this.names('subdominant', false),
      text: 'Leva a música para longe da tônica, com movimento mas sem muita tensão. Prepara o dominante.'
    },
    {
      tag: 'D',
      title: 'Dominante',
      roman: 'V',
      feeling: 'Tensão, "preciso voltar"',
      main: this.names('dominant', true),
      substitutes: this.names('dominant', false),
      text: 'Cria a maior expectativa e pede para resolver na tônica. É o acorde que mais "puxa" para casa.'
    }
  ];

  /** Acorde de G com sétima menor, o dominante clássico do tom de C. */
  readonly dominantSeventh = this.chords.name('G', 'dom7');
  readonly dominantSeventhNotes = this.chords.notes('G', 'dom7');
  readonly tonic = this.field[0].triad;
  readonly tonicNotes = this.field[0].triadNotes;

  private names(role: HarmonicFunction, main: boolean): string {
    const degrees: readonly FieldDegree[] = this.field.filter(
      degree => degree.function === role && degree.main === main
    );
    return degrees.map(degree => `${degree.triad} (${degree.roman})`).join(', ');
  }
}
