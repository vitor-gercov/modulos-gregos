import { Injectable } from '@angular/core';
import { ChordType, ChordTypeId, FieldDegree, HarmonicFunction } from '../model/chord.model';

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
/** Altura (0–11) de cada nota natural, na mesma ordem de `LETTERS`. */
const NATURAL_PITCH = [0, 2, 4, 5, 7, 9, 11];
/** Distância de cada grau da escala maior até a tônica, em semitons. */
const MAJOR_SCALE = [0, 2, 4, 5, 7, 9, 11];

const ROMANS = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
const FUNCTIONS: readonly HarmonicFunction[] = [
  'tonic', 'subdominant', 'tonic', 'subdominant', 'dominant', 'tonic', 'dominant'
];
const MAIN_DEGREES = [1, 4, 5];

/**
 * Acordes e campo harmônico maior. Tudo é calculado a partir de semitons: as aulas não digitam notas de acorde.
 * As notas são escritas com a letra certa para cada grau (o 3º grau de C é E, o ♭3 é Eb e não D#),
 * como na armadura de clave (ver `CycleService`).
 */
@Injectable({ providedIn: 'root' })
export class ChordService {
  private readonly chordTypes: readonly ChordType[] = [
    {
      id: 'major', name: 'Maior', suffix: '',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 3, semitones: 4, label: '3' }, { degree: 5, semitones: 7, label: '5' }],
      sound: 'Claro, estável e aberto'
    },
    {
      id: 'minor', name: 'Menor', suffix: 'm',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 3, semitones: 3, label: '♭3' }, { degree: 5, semitones: 7, label: '5' }],
      sound: 'Mais sombrio e introspectivo'
    },
    {
      id: 'dim', name: 'Diminuto', suffix: 'dim',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 3, semitones: 3, label: '♭3' }, { degree: 5, semitones: 6, label: '♭5' }],
      sound: 'Tenso e instável, pede para seguir adiante'
    },
    {
      id: 'aug', name: 'Aumentado', suffix: 'aug',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 3, semitones: 4, label: '3' }, { degree: 5, semitones: 8, label: '♯5' }],
      sound: 'Suspenso e flutuante, sem chão'
    },
    {
      id: 'sus2', name: 'Suspenso de 2ª', suffix: 'sus2',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 2, semitones: 2, label: '2' }, { degree: 5, semitones: 7, label: '5' }],
      sound: 'Aberto e indefinido (nem maior, nem menor)'
    },
    {
      id: 'sus4', name: 'Suspenso de 4ª', suffix: 'sus4',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 4, semitones: 5, label: '4' }, { degree: 5, semitones: 7, label: '5' }],
      sound: 'Suspenso, com vontade de voltar para o acorde maior'
    },
    {
      id: 'power', name: 'Power chord', suffix: '5',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 5, semitones: 7, label: '5' }],
      sound: 'Forte e neutro: sem terça, não é maior nem menor'
    },
    {
      id: 'dom7', name: 'Maior com sétima menor (dominante)', suffix: '7',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 3, semitones: 4, label: '3' }, { degree: 5, semitones: 7, label: '5' }, { degree: 7, semitones: 10, label: '♭7' }],
      sound: 'Tenso, com cara de blues; pede resolução'
    },
    {
      id: 'maj7', name: 'Maior com sétima maior', suffix: 'maj7',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 3, semitones: 4, label: '3' }, { degree: 5, semitones: 7, label: '5' }, { degree: 7, semitones: 11, label: '7' }],
      sound: 'Suave e sofisticado'
    },
    {
      id: 'min7', name: 'Menor com sétima menor', suffix: 'm7',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 3, semitones: 3, label: '♭3' }, { degree: 5, semitones: 7, label: '5' }, { degree: 7, semitones: 10, label: '♭7' }],
      sound: 'Menor macio, muito usado no jazz e no soul'
    },
    {
      id: 'm7b5', name: 'Meio-diminuto', suffix: 'm7(b5)',
      tones: [{ degree: 1, semitones: 0, label: '1' }, { degree: 3, semitones: 3, label: '♭3' }, { degree: 5, semitones: 6, label: '♭5' }, { degree: 7, semitones: 10, label: '♭7' }],
      sound: 'Sombrio e instável'
    }
  ];

  /** Todos os tipos de acorde, em ordem didática: tríades, suspensos, power chord e acordes com sétima. */
  types(): readonly ChordType[] {
    return this.chordTypes;
  }

  type(id: ChordTypeId): ChordType {
    return this.chordTypes.find(chord => chord.id === id)!;
  }

  /** Notas do acorde a partir da tônica, na ordem da fórmula. Ex.: `notes('C', 'minor')` → C Eb G. */
  notes(root: string, id: ChordTypeId): readonly string[] {
    return this.type(id).tones.map(tone => this.spell(root, tone.degree, tone.semitones));
  }

  /** Cifra do acorde: `name('D', 'minor')` → `Dm`. */
  name(root: string, id: ChordTypeId): string {
    return root + this.type(id).suffix;
  }

  /** Notas da escala maior da tonalidade, soletradas (C D E F G A B; em F: F G A Bb C D E). */
  majorScale(key: string): readonly string[] {
    return MAJOR_SCALE.map((semitones, index) => this.spell(key, index + 1, semitones));
  }

  /** Campo harmônico maior: um acorde (de 3 e de 4 notas) sobre cada grau da escala. */
  harmonicField(key: string): readonly FieldDegree[] {
    return MAJOR_SCALE.map((_, index) => {
      const at = (step: number) => (MAJOR_SCALE[(index + step) % 7] - MAJOR_SCALE[index] + 12) % 12;
      const quality: FieldDegree['quality'] = at(2) === 4 ? 'major' : at(4) === 7 ? 'minor' : 'dim';
      const triadId: ChordTypeId = quality === 'major' ? 'major' : quality === 'minor' ? 'minor' : 'dim';
      const seventhId: ChordTypeId = quality === 'dim' ? 'm7b5' : quality === 'minor' ? 'min7' : at(6) === 11 ? 'maj7' : 'dom7';
      const root = this.spell(key, index + 1, MAJOR_SCALE[index]);
      return {
        degree: index + 1,
        roman: ROMANS[index],
        triad: this.name(root, triadId),
        triadNotes: this.notes(root, triadId),
        seventh: this.name(root, seventhId),
        seventhNotes: this.notes(root, seventhId),
        quality,
        function: FUNCTIONS[index],
        main: MAIN_DEGREES.includes(index + 1)
      };
    });
  }

  /** Cifras de uma progressão dada pelos graus do campo harmônico (1–7), com tríades ou com acordes de 4 notas. */
  progression(key: string, degrees: readonly number[], withSevenths = false): readonly string[] {
    const field = this.harmonicField(key);
    return degrees.map(degree => (withSevenths ? field[degree - 1].seventh : field[degree - 1].triad));
  }

  /** Escreve a nota que fica `semitones` acima da tônica usando a letra do `degree` (1 = mesma letra, 3 = duas letras depois…). */
  private spell(root: string, degree: number, semitones: number): string {
    const rootLetter = LETTERS.indexOf(root[0]);
    const rootPitch = (NATURAL_PITCH[rootLetter] + this.accidentalOffset(root.slice(1)) + 12) % 12;
    const letter = (rootLetter + degree - 1) % 7;
    const target = (rootPitch + semitones) % 12;
    // Diferença entre a altura desejada e a da letra natural, trazida para o intervalo -6…5.
    const offset = ((target - NATURAL_PITCH[letter] + 18) % 12) - 6;
    return LETTERS[letter] + this.accidental(offset);
  }

  private accidentalOffset(accidental: string): number {
    return [...accidental].reduce((sum, symbol) => sum + (symbol === '#' ? 1 : symbol === 'b' ? -1 : 0), 0);
  }

  private accidental(offset: number): string {
    if (offset === 0) return '';
    return (offset > 0 ? '#' : 'b').repeat(Math.abs(offset));
  }
}
