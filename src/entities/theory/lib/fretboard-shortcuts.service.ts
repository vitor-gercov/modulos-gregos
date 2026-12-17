import { Injectable } from '@angular/core';
import { ALL_NOTES, GUITAR_STRINGS, Note } from '../model/fretboard.const';
import { FretboardShortcut, FretboardSpot } from '../model/fretboard-shortcuts.model';

/**
 * Atalhos para se achar no braço, **na afinação padrão** (E A D G B E), e a consulta da nota de cada posição.
 * Os exemplos das aulas vêm daqui (nunca digitados à mão nos textos), e o teste unitário garante que
 * as duas pontas de cada atalho soam a mesma nota.
 */
@Injectable({ providedIn: 'root' })
export class FretboardShortcutsService {
  /** Casa 12 = corda solta uma oitava acima, em todas as cordas. */
  private readonly twelfth: readonly FretboardShortcut[] = [1, 2, 3, 4, 5, 6].map(string => ({
    from: { string, fret: 0 },
    to: { string, fret: 12 }
  }));

  /** Casa 5 de uma corda = corda solta da vizinha mais aguda. Exceção: na 3ª corda (G) é a casa 4, pois a B é afinada mais perto. */
  private readonly fifth: readonly FretboardShortcut[] = [
    this.shortcut(6, 5, 5, 0),
    this.shortcut(5, 5, 4, 0),
    this.shortcut(4, 5, 3, 0),
    this.shortcut(3, 4, 2, 0),
    this.shortcut(2, 5, 1, 0)
  ];

  /** Casa 7 de uma corda = corda solta da vizinha mais grave (uma oitava acima). Exceção: na 2ª corda (B) é a casa 8. */
  private readonly seventh: readonly FretboardShortcut[] = [
    this.shortcut(5, 7, 6, 0),
    this.shortcut(4, 7, 5, 0),
    this.shortcut(3, 7, 4, 0),
    this.shortcut(2, 8, 3, 0),
    this.shortcut(1, 7, 2, 0)
  ];

  /** Oitava duas cordas acima e duas casas à frente (pares 6ª→4ª e 5ª→3ª). */
  private readonly octaveTwoFrets: readonly FretboardShortcut[] = [
    this.shortcut(6, 3, 4, 5),
    this.shortcut(5, 3, 3, 5)
  ];

  /** Oitava duas cordas acima e três casas à frente (pares 4ª→2ª e 3ª→1ª: o salto passa entre a G e a B). */
  private readonly octaveThreeFrets: readonly FretboardShortcut[] = [
    this.shortcut(4, 3, 2, 6),
    this.shortcut(3, 2, 1, 5)
  ];

  twelfthFret(): readonly FretboardShortcut[] {
    return this.twelfth;
  }

  fifthFret(): readonly FretboardShortcut[] {
    return this.fifth;
  }

  seventhFret(): readonly FretboardShortcut[] {
    return this.seventh;
  }

  octaveTwoFretsApart(): readonly FretboardShortcut[] {
    return this.octaveTwoFrets;
  }

  octaveThreeFretsApart(): readonly FretboardShortcut[] {
    return this.octaveThreeFrets;
  }

  /** Todos os atalhos do catálogo (usado pelo teste que confere as regras). */
  all(): readonly FretboardShortcut[] {
    return [
      ...this.twelfth,
      ...this.fifth,
      ...this.seventh,
      ...this.octaveTwoFrets,
      ...this.octaveThreeFrets
    ];
  }

  /** Nota (cifra americana) de uma posição, na afinação padrão. */
  noteAt(spot: FretboardSpot): Note {
    const guitarString = GUITAR_STRINGS[spot.string - 1];
    return ALL_NOTES[(guitarString.startNote + spot.fret) % 12];
  }

  /** As duas pontas do atalho soam a mesma nota? */
  connectsSameNote(shortcut: FretboardShortcut): boolean {
    return this.noteAt(shortcut.from) === this.noteAt(shortcut.to);
  }

  private shortcut(fromString: number, fromFret: number, toString: number, toFret: number): FretboardShortcut {
    return { from: { string: fromString, fret: fromFret }, to: { string: toString, fret: toFret } };
  }
}
