import { Injectable } from '@angular/core';
import { CagedDegree, CagedForm, CagedNote, CagedQuality } from '../model/caged.model';

const n = (fret: number, degree: CagedDegree): CagedNote => ({ fret, degree });

/**
 * Sistema CAGED: as cinco formas de acorde aberto (C, A, G, E, D) que, movidas pelo braço, encadeiam posições.
 * Os dados são imutáveis e escritos em C maior, como os shapes do site; `forms` leva as formas a outros tons e à
 * versão menor.
 */
@Injectable({ providedIn: 'root' })
export class CagedService {
  /** Formas na ordem em que aparecem subindo o braço a partir da corda solta, em C (notas da 1ª à 6ª corda). Depois da última, volta a primeira (12 casas acima). */
  private readonly cagedForms: readonly CagedForm[] = [
    {
      letter: 'C', rootString: 5, rootFret: 3, fromFret: 0, toFret: 3,
      strings: [n(0, '3M'), n(1, 'T'), n(0, '5J'), n(2, '3M'), n(3, 'T'), null]
    },
    {
      letter: 'A', rootString: 5, rootFret: 3, fromFret: 3, toFret: 5,
      strings: [n(3, '5J'), n(5, '3M'), n(5, 'T'), n(5, '5J'), n(3, 'T'), null]
    },
    {
      letter: 'G', rootString: 6, rootFret: 8, fromFret: 5, toFret: 8,
      strings: [n(8, 'T'), n(5, '3M'), n(5, 'T'), n(5, '5J'), n(7, '3M'), n(8, 'T')]
    },
    {
      letter: 'E', rootString: 6, rootFret: 8, fromFret: 8, toFret: 10,
      strings: [n(8, 'T'), n(8, '5J'), n(9, '3M'), n(10, 'T'), n(10, '5J'), n(8, 'T')]
    },
    {
      letter: 'D', rootString: 4, rootFret: 10, fromFret: 10, toFret: 13,
      strings: [n(12, '3M'), n(13, 'T'), n(12, '5J'), n(10, 'T'), null, null]
    }
  ];

  /** As cinco formas, na ordem em que se encadeiam subindo o braço. */
  all(): readonly CagedForm[] {
    return this.cagedForms;
  }

  /**
   * As cinco formas (na ordem C A G E D) tocando o acorde pedido. `rootPitch` é a altura da tônica em semitons
   * acima de C (0 = C, 7 = G). Cada forma sobe a partir do exemplo em C; no menor, a terça desce uma casa.
   * Forma que precisaria de casa negativa vai uma oitava acima, e forma que começaria na casa 12 ou além desce
   * uma oitava.
   */
  forms(rootPitch: number, quality: CagedQuality): readonly CagedForm[] {
    return this.cagedForms.map(form => this.move(form, rootPitch, quality));
  }

  /** A sequência em letras (C A G E D); é circular: depois do D volta o C, uma oitava acima. */
  sequence(): readonly string[] {
    return this.cagedForms.map(form => form.letter);
  }

  private move(form: CagedForm, rootPitch: number, quality: CagedQuality): CagedForm {
    const moved = form.strings.map(note => {
      if (!note) return null;
      const flatten = quality === 'minor' && note.degree === '3M';
      return { fret: note.fret + rootPitch - (flatten ? 1 : 0), degree: flatten ? ('3m' as const) : note.degree };
    });
    const lowest = Math.min(...moved.flatMap(note => (note ? [note.fret] : [])));
    const octave = lowest < 0 ? 12 : lowest >= 12 ? -12 : 0;
    const strings = moved.map(note => (note ? { fret: note.fret + octave, degree: note.degree } : null));
    const frets = strings.flatMap(note => (note ? [note.fret] : []));
    return {
      letter: form.letter,
      rootString: form.rootString,
      rootFret: strings[form.rootString - 1]!.fret,
      fromFret: Math.min(...frets),
      toFret: Math.max(...frets),
      strings
    };
  }
}
